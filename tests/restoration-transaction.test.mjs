import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const restoreStart = app.indexOf('async function restoreBackup(');
const restoreEnd = app.indexOf('\nfunction impB()', restoreStart);
const helperStart = app.indexOf('function activateDataRecoveryProtection(');
const helperEnd = app.indexOf('\n// Archivos adjuntos', helperStart);
assert.ok(restoreStart >= 0 && restoreEnd > restoreStart, 'Debe localizarse restoreBackup de producción');
assert.ok(helperStart >= 0 && helperEnd > helperStart, 'Debe localizarse el bloqueo de recuperación de producción');
const source = app.slice(helperStart, helperEnd) + '\n' + app.slice(restoreStart, restoreEnd);

async function scenario({
  setFails = false, rollbackSetFails = false, removeFails = false,
  replaceFails = false, backupFails = false, storageUnavailable = false, initialNull = false,
  lockSetFails = false, lockRemoveFails = false
} = {}) {
  const events = [];
  const original = initialNull ? null : JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] });
  const values = new Map();
  if (original !== null) values.set('garage', original);
  let garageWrites = 0;
  const storage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) {
      if (key === 'garage') {
        garageWrites++;
        if (setFails || (rollbackSetFails && garageWrites > 1)) throw new Error('localStorage lleno');
      }
      if (key === 'garage-recovery-lock' && lockSetFails) throw new Error('no se puede activar el bloqueo');
      values.set(key, String(value));
    },
    removeItem(key) {
      if (key === 'garage' && removeFails) throw new Error('no se puede borrar');
      if (key === 'garage-recovery-lock' && lockRemoveFails) throw new Error('no se puede retirar el bloqueo');
      values.delete(key);
    }
  };
  const context = {
    Promise, Error, JSON, Date, String, navigator: { storage: storageUnavailable ? undefined : { getDirectory: () => true } },
    RECOVERY_LOCK_KEY: 'garage-recovery-lock',
    dataRecoveryBlocked: false, dataRecoveryReason: '',
    S: { v: [{ id: 'old' }], r: [], k: [], m: [] },
    localStorage: storage,
    validBackup: () => true,
    safeImage: value => value,
    normalizeReminder: value => value,
    dataToBlob: async value => ({ blobData: value }),
    replaceFilesAtomically: async () => { events.push('replace'); if (replaceFails) throw new Error('IndexedDB no disponible'); },
    createLocalBackup: async () => !backupFails && !storageUnavailable,
    notifyReminderChange: () => events.push('notify'),
    closeM: () => events.push('close'),
    render: () => events.push('render'),
    toast: message => events.push(message)
  };
  vm.runInNewContext(source + '\nglobalThis.runRestore = restoreBackup;', context);
  await context.runRestore(JSON.stringify({ v: [{ id: 'new' }], r: [], k: [], m: [], attachments: [] }), true);
  return {
    events, values, state: context.S, blocked: context.dataRecoveryBlocked,
    reason: context.dataRecoveryReason, garage: storage.getItem('garage'),
    lock: storage.getItem('garage-recovery-lock'), garageWrites
  };
}

const old = JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] });

{
  const result = await scenario();
  assert.equal(result.state.v[0].id, 'new', 'Solo debe cambiar memoria tras completar ambos almacenes');
  assert.equal(result.lock, null, 'El bloqueo temporal se retira al completar la restauración');
  assert.ok(result.events.includes('Copia restaurada correctamente'));
}
{
  const result = await scenario({ replaceFails: true });
  assert.equal(result.garage, old, 'Si falla IndexedDB, localStorage vuelve al estado anterior');
  assert.equal(result.state.v[0].id, 'old');
  assert.equal(result.lock, null, 'El bloqueo se retira tras un rollback confirmado');
  assert.ok(result.events.some(x => String(x).includes('datos principales se han recuperado')));
  assert.equal(result.blocked, false);
}
{
  const result = await scenario({ setFails: true });
  assert.equal(result.events.includes('replace'), false, 'No debe tocar IndexedDB si falla localStorage');
  assert.equal(result.state.v[0].id, 'old');
  assert.equal(result.lock, null);
}
{
  const result = await scenario({ replaceFails: true, rollbackSetFails: true });
  assert.equal(result.blocked, true, 'Si también falla el rollback, debe activar el modo protegido');
  assert.ok(result.lock, 'El marcador persistente debe quedar guardado');
  assert.ok(result.events.some(x => String(x).includes('Protección de datos activada')));
  assert.ok(result.events.some(x => String(x).includes('no se ha podido garantizar la recuperación')));
}
{
  const result = await scenario({ initialNull: true, replaceFails: true, removeFails: true });
  assert.equal(result.blocked, true, 'Si no se puede retirar la clave creada durante el rollback, debe bloquearse');
  assert.ok(result.lock);
}
{
  const result = await scenario({ backupFails: true });
  assert.equal(result.garage, old, 'Si falla la copia preventiva no debe modificar localStorage');
  assert.equal(result.events.includes('replace'), false);
  assert.equal(result.lock, null);
}
{
  const result = await scenario({ storageUnavailable: true });
  assert.equal(result.garage, old, 'Sin OPFS no se debe restaurar sin copia preventiva');
  assert.equal(result.events.includes('replace'), false);
  assert.equal(result.lock, null);
}
{
  const result = await scenario({ lockSetFails: true });
  assert.equal(result.garage, old, 'Si no puede activarse el bloqueo preventivo no debe tocar los datos');
  assert.equal(result.events.includes('replace'), false);
}
{
  const result = await scenario({ lockRemoveFails: true });
  assert.equal(result.blocked, true, 'Si no puede retirarse el bloqueo tras restaurar, la app queda protegida');
  assert.ok(result.lock);
  assert.equal(result.state.v[0].id, 'new', 'Los datos restaurados no se revierten por un fallo al limpiar el marcador');
}
{
  const bootGuard = app.slice(app.indexOf("const RECOVERY_LOCK_KEY="), app.indexOf("S.k=S.k||[];"));
  assert.ok(bootGuard.includes('localStorage.getItem(RECOVERY_LOCK_KEY)'), 'Una recarga debe detectar el marcador y entrar en protección');
}

console.log('OK: restauración, copia preventiva, rollback confirmado/fallido y bloqueo persistente.');
console.log('Alcance: funciones reales de producción con localStorage/IndexedDB simulados; no se usa el perfil ni los datos del usuario.');
