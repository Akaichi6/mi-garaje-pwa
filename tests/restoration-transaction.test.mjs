import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('async function restoreBackup(');
const end = app.indexOf('\nfunction impB()', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse restoreBackup de producción');
const source = app.slice(start, end);

async function scenario({ setFails = false, rollbackSetFails = false, removeFails = false, replaceFails = false, backupFails = false, initialNull = false } = {}) {
  const events = [];
  const original = initialNull ? null : JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] });
  let writes = 0;
  const storage = { value: original, getItem() { return this.value; }, setItem(_key, value) { writes++; if (setFails || (rollbackSetFails && writes > 1)) throw new Error('localStorage lleno'); this.value = value; }, removeItem() { if (removeFails) throw new Error('no se puede borrar'); this.value = null; } };
  const context = {
    Promise, Error, JSON, navigator: { storage: backupFails ? { getDirectory: () => true } : undefined }, dataRecoveryBlocked: false,
    S: { v: [{ id: 'old' }], r: [], k: [], m: [] },
    localStorage: storage,
    validBackup: () => true,
    safeImage: value => value,
    normalizeReminder: value => value,
    dataToBlob: async value => ({ blobData: value }),
    replaceFilesAtomically: async () => { events.push('replace'); if (replaceFails) throw new Error('IndexedDB no disponible'); },
    createLocalBackup: async () => !backupFails,
    notifyReminderChange: () => events.push('notify'),
    closeM: () => events.push('close'),
    render: () => events.push('render'),
    toast: message => events.push(message)
  };
  vm.runInNewContext(source + '\nglobalThis.runRestore = restoreBackup;', context);
  await context.runRestore(JSON.stringify({ v: [{ id: 'new' }], r: [], k: [], m: [], attachments: [] }), true);
  return { events, storage, state: context.S };
}

{
  const result = await scenario({ replaceFails: true });
  assert.equal(result.storage.value, JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] }), 'Si falla IndexedDB, localStorage debe volver al estado anterior');
  assert.equal(result.state.v[0].id, 'old', 'El estado en memoria no debe cambiar si falla IndexedDB');
  assert.ok(result.events.some(x => String(x).includes('datos principales se han recuperado')), 'Debe informar que el rollback sí se completó');
}
{
  const result = await scenario({ setFails: true });
  assert.equal(result.events.includes('replace'), false, 'No debe tocar IndexedDB si falla localStorage');
  assert.equal(result.state.v[0].id, 'old');
}
{
  const result = await scenario();
  assert.equal(result.state.v[0].id, 'new', 'Solo debe cambiar el estado en memoria tras completar ambos almacenes');
  assert.ok(result.events.includes('Copia restaurada correctamente'));
}
{
  const result = await scenario({ replaceFails: true, rollbackSetFails: true });
  assert.ok(result.events.some(x => String(x).includes('también la recuperación')), 'Debe advertir si falla también el rollback');
}
{
  const result = await scenario({ backupFails: true });
  assert.equal(result.storage.value, JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] }), 'Si falla la copia preventiva no debe modificar localStorage');
  assert.equal(result.events.includes('replace'), false, 'Si falla la copia preventiva no debe sustituir documentos');
}
{
  const result = await scenario({ initialNull: true, replaceFails: true, removeFails: true });
  assert.ok(result.events.some(x => String(x).includes('también la recuperación')), 'Debe advertir si no puede eliminar la clave creada durante el rollback');
}

console.log('OK: restauración con éxito, fallo localStorage, fallo IndexedDB y fallo de rollback.');
console.log('Alcance: funciones reales de restoreBackup con almacenamiento simulado; no se usa el perfil ni los datos del usuario.');
