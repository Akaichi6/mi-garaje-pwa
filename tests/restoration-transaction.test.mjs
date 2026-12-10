import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const restoreStart = app.indexOf('async function restoreBackup(');
const restoreEnd = app.indexOf('\nfunction impB()', restoreStart);
const helperStart = app.indexOf('async function activateDataRecoveryProtection(');
const helperEnd = app.indexOf('\n// Archivos adjuntos', helperStart);
assert.ok(restoreStart >= 0 && restoreEnd > restoreStart, 'Debe localizarse restoreBackup de producción');
assert.ok(helperStart >= 0 && helperEnd > helperStart, 'Debe localizarse el bloqueo de recuperación de producción');
assert.ok(app.includes('await activateDataRecoveryProtection('), 'Las rutas de recuperación deben esperar la persistencia del bloqueo');
assert.ok(app.includes('if(!await clearRecoveryLock()){'), 'La restauración debe esperar el resultado asíncrono al retirar el bloqueo');
assert.ok(app.includes("if(dataRecoveryBlocked){e.preventDefault();return}"), 'Los cambios genéricos deben quedar bloqueados durante la recuperación');
assert.ok(app.includes("document.addEventListener('pointerdown',e=>{\n if(dataRecoveryBlocked)return;"), 'La reorganización por arrastre también debe quedar bloqueada');
assert.ok(app.includes('orderPointer=null;if(!dataRecoveryBlocked)saveBlockOrder(group,container)'), 'El arrastre iniciado antes de activar la protección no debe persistir el nuevo orden');
const lockStart=app.indexOf('async function withGarageWriteLock(operation){');
const lockEnd=app.indexOf('const save=async()=>{',lockStart);
assert.ok(lockStart>=0&&lockEnd>lockStart,'Debe localizarse el bloqueo Web Locks compartido');
const source = app.slice(lockStart,lockEnd) + '\n' + app.slice(helperStart, helperEnd) + '\n' + app.slice(restoreStart, restoreEnd);

async function scenario({
  setFails = false, rollbackSetFails = false, removeFails = false,
  replaceFails = false, backupFails = false, storageUnavailable = false, initialNull = false,
  lockSetFails = false, lockRemoveFails = false
} = {}) {
  const events = [];
  const recoveryLocks = new Map();
  let journalRecord = null;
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
    Promise, Error, JSON, Date, String, navigator: { locks:{request:(_name,_options,operation)=>Promise.resolve().then(operation)}, storage: storageUnavailable ? undefined : { getDirectory: () => true } },
    RECOVERY_LOCK_KEY: 'garage-recovery-lock',
    dataRecoveryBlocked: false, dataRecoveryReason: '',
    S: { v: [{ id: 'old' }], r: [], k: [], m: [] },
    localStorage: storage,
    recoveryLockWrite: async record => { recoveryLocks.set(record.id, record); },
    recoveryJournalRead: async () => journalRecord,
    recoveryJournalDelete: async () => { journalRecord = null; },
    writeRecoveryJournal: async (backupId, state, details = {}) => { journalRecord = { id: 'restore', schema: 1, backupId, state, ...details }; return journalRecord; },
    recoveryLockDelete: async () => { recoveryLocks.delete('recovery'); },
    setRecoveryLock: async (reason, state, metadata = {}) => {
      const record = { id: 'recovery', state, reason, createdAt: new Date().toISOString(), backupId: metadata.backupId || '' };
      storage.setItem('garage-recovery-lock', JSON.stringify(record));
      recoveryLocks.set('recovery', record);
      return true;
    },
    clearRecoveryLockStores: async () => {
      let localCleared = false, dbCleared = false;
      try {
        if (lockRemoveFails) throw new Error('No se puede retirar el marcador IndexedDB');
        recoveryLocks.delete('recovery'); dbCleared = true;
      } catch (error) {}
      if (!dbCleared) return false;
      try { storage.removeItem('garage-recovery-lock'); localCleared = true; } catch (error) {}
      return localCleared && dbCleared;
    },
    validBackup: () => true,
    safeImage: value => value,
    normalizeReminder: value => value,
    dataToBlob: async value => ({ blobData: value }),
    replaceFilesAtomically: async () => { events.push('replace'); if (replaceFails) throw new Error('IndexedDB no disponible'); },
    createLocalBackup: async () => !backupFails && !storageUnavailable ? { id: 'verified-preventive-copy', verified: true } : false,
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
    lock: storage.getItem('garage-recovery-lock'), recoveryLock: recoveryLocks.get('recovery')||null, garageWrites
  };
}

const old = JSON.stringify({ v: [{ id: 'old' }], r: [], k: [], m: [] });

{
  const result = await scenario();
  assert.equal(result.state.v[0].id, 'new', 'Solo debe cambiar memoria tras completar ambos almacenes');
  assert.equal(result.lock, null, 'El bloqueo temporal se retira al completar la restauración');
  assert.equal(result.recoveryLock, null, 'El marcador IndexedDB también se retira tras restaurar');
  assert.equal(result.events.some(x => String(x).includes('verified-preventive-copy')), false, 'El identificador de copia solo se conserva en el marcador durante la operación');
  assert.ok(result.events.includes('Copia restaurada correctamente'));
}
{
  const result = await scenario({ replaceFails: true });
  assert.equal(result.garage, old, 'Si falla IndexedDB, localStorage vuelve al estado anterior');
  assert.equal(result.state.v[0].id, 'old');
  assert.equal(result.lock, null, 'El bloqueo se retira tras un rollback confirmado');
  assert.equal(result.recoveryLock, null, 'El marcador IndexedDB se retira tras un rollback confirmado');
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
  assert.ok(result.recoveryLock, 'El marcador de IndexedDB debe permanecer al fallar la limpieza');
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
  const bootGuard = app.slice(app.indexOf("let S={"), app.indexOf("S.k=S.k||[];"));
  assert.ok(bootGuard.includes('dataRecoveryBlocked=true'), 'El arranque debe comenzar bloqueado hasta verificar el estado');
  assert.ok(bootGuard.includes('dataRecoveryLoadValid=false'), 'Los datos deben considerarse no validados hasta completar la lectura');
  assert.ok(app.includes('dataRecoveryBlocked=false;'), 'Solo se debe desbloquear tras validar los dos almacenes');
  assert.ok(app.includes('await verifyRecoveryLockAtStartup()'), 'La comprobación asíncrona debe preceder al render inicial');
}

console.log('OK: restauración, copia preventiva, rollback confirmado/fallido y bloqueo persistente.');
console.log('Alcance: funciones reales de producción con localStorage/IndexedDB simulados; no se usa el perfil ni los datos del usuario.');


// createLocalBackup/readLocalBackup de producción: cifrado AES-GCM real en memoria,
// sin acceder al perfil del usuario ni al OPFS/IndexedDB del navegador.
{
  const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  const readStart = source.indexOf('async function readLocalBackup(');
  const createStart = source.indexOf('async function createLocalBackup(', readStart);
  const createEnd = source.indexOf('async function listLocalBackups', createStart);
  assert.ok(readStart >= 0 && createStart > readStart && createEnd > createStart);
  const implementation = source.slice(readStart, createStart) + source.slice(createStart, createEnd);

  async function runBackup({ corruptReadback = false, failHandle = false } = {}) {
    let storedText = '';
    let removed = 0, keyDeleted = 0, pruned = 0, rendered = 0;
    const keys = new Map();
    const handle = {
      async createWritable() {
        return {
          async write(value) { storedText = String(value); },
          async close() {}
        };
      },
      async getFile() {
        return {
          size: storedText.length,
          async text() {
            if (!corruptReadback) return storedText;
            const envelope = JSON.parse(storedText);
            envelope.data = (envelope.data[0] === 'A' ? 'B' : 'A') + envelope.data.slice(1);
            return JSON.stringify(envelope);
          }
        };
      }
    };
    const dir = {
      async getFileHandle() { if (failHandle) throw new Error('Simulación: OPFS no pudo crear la entrada'); return handle; },
      async removeEntry() {
        removed++;
        if (failHandle) throw new Error('Simulación: no existe entrada OPFS que retirar');
        if (corruptReadback) throw new Error('Simulación: no se pudo confirmar la eliminación del archivo');
        storedText = '';
      }
    };
    const context = {
      crypto: webcrypto, TextEncoder, TextDecoder, Uint8Array, JSON, Date, Error,
      Buffer, btoa, atob,
      BACKUP_LIMITS: { envelopeBytes: 1024 * 1024, idChars: 128, jsonChars: 1024 * 1024 },
      backupValidationFailure: '',
      backupId: () => 'test-backup-id',
      backupDirectory: async () => dir,
      buildBackupPayload: async () => ({ v: [], r: [], k: [], m: [], attachments: [], appVersion: '4.7.49', backupSchema: 1 }),
      bytesToB64: bytes => Buffer.from(bytes).toString('base64'),
      b64ToBytes: value => new Uint8Array(Buffer.from(value, 'base64')),
      backupKeyPut: async (id, key) => keys.set(id, key),
      backupKeyGet: async id => keys.get(id) || null,
      backupKeyDelete: async id => { keyDeleted++; keys.delete(id); },
      validBackup: () => true,
      pruneLocalBackups: async () => { pruned++; throw new Error('La eliminación automática de copias está desactivada'); },
      renderLocalBackups: async () => { rendered++; },
      toast: () => {}
    };
    vm.runInNewContext(implementation + '\nglobalThis.runBackup = createLocalBackup;', context);
    const ok = await context.runBackup(true);
    return { ok, removed, keyDeleted, pruned, rendered, storedText, keyCount: keys.size };
  }

  const good = await runBackup();
  assert.equal(good.ok, true, 'La copia debe considerarse creada tras descifrarla y validarla');
  assert.equal(good.pruned, 0, 'No se deben eliminar copias anteriores automáticamente');
  assert.equal(good.rendered, 1);
  assert.equal(good.keyCount, 1);

  const handleFailure = await runBackup({ failHandle: true });
  assert.equal(handleFailure.ok, false, 'Si OPFS no permite crear la entrada, la copia debe fallar');
  assert.equal(handleFailure.keyCount, 0, 'Un fallo al crear la entrada OPFS no debe dejar una clave huérfana');
  assert.equal(handleFailure.keyDeleted, 0, 'No debe intentarse borrar una clave que nunca se almacenó');
  assert.equal(handleFailure.pruned, 0, 'Un fallo de creación no debe afectar a copias anteriores');

  const corrupt = await runBackup({ corruptReadback: true });
  assert.equal(corrupt.ok, false, 'Una copia que no se puede descifrar al releer debe fallar');
  assert.equal(corrupt.removed, 1, 'Debe intentar retirar solo el archivo recién creado');
  assert.equal(corrupt.keyDeleted, 0, 'No debe borrar la clave si la retirada del archivo no se confirma');
  assert.equal(corrupt.pruned, 0, 'No debe eliminar copias anteriores si falla la verificación');
  assert.equal(corrupt.keyCount, 1, 'Si no se confirma la retirada del archivo, se conserva su clave por seguridad');
  console.log('OK: createLocalBackup de producción verifica lectura/descifrado AES-GCM y no poda si la verificación falla.');
}


// El borrado manual de copias exige confirmación y conserva la clave si falla la retirada del archivo.
{
  const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  const start = source.indexOf('async function deleteLocalBackup(');
  const end = source.indexOf('async function loadEncryptedBackupPair', start);
  assert.ok(start >= 0 && end > start, 'Debe localizarse el borrado manual de copias de producción');
  const implementation = source.slice(start, end);
  async function runDelete({ confirmed = true, removeFails = false, keyFails = false } = {}) {
    const events = [];
    const context = {
      sure: () => confirmed,
      backupDirectory: async () => ({ removeEntry: async () => { events.push('remove-file'); if (removeFails) throw new Error('No se pudo retirar el archivo'); } }),
      backupKeyDelete: async () => { events.push('remove-key'); if (keyFails) throw new Error('No se pudo retirar la clave'); },
      renderLocalBackups: async () => { events.push('render'); },
      toast: message => events.push(message)
    };
    vm.runInNewContext(implementation + '\nglobalThis.runDelete = deleteLocalBackup;', context);
    await context.runDelete('test-id');
    return events;
  }
  assert.deepEqual(await runDelete({ confirmed: false }), [], 'Cancelar la confirmación no debe borrar archivo ni clave');
  const failedFile = await runDelete({ removeFails: true });
  assert.ok(failedFile.includes('remove-file'));
  assert.ok(!failedFile.includes('remove-key'), 'Si no se elimina el archivo, la clave debe conservarse');
  const failedKey = await runDelete({ keyFails: true });
  assert.ok(failedKey.includes('remove-file') && failedKey.includes('remove-key'));
  assert.ok(failedKey.some(x => String(x).includes('clave residual')), 'Debe informar que el archivo se eliminó pero la clave residual no');
  const success = await runDelete();
  assert.ok(success.includes('remove-file') && success.includes('remove-key') && success.includes('Copia eliminada'));
  console.log('OK: borrado manual de copias confirmado; fallo de archivo conserva clave; fallo de limpieza informa clave residual.');
}


// Las operaciones reales del almacén de claves deben cerrar la conexión y rechazar si IndexedDB aborta.
{
  const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  const start = source.indexOf('function backupKeyDB(');
  const end = source.indexOf('async function backupDirectory(', start);
  assert.ok(start >= 0 && end > start, 'Deben localizarse las operaciones del almacén de claves de producción');
  const implementation = source.slice(start, end);

  async function createContext(mode = 'complete') {
    const values = new Map();
    let closed = 0;
    const db = {
      objectStoreNames: { contains: () => true },
      createObjectStore() {},
      close() { closed++; },
      transaction() {
        const tx = { error: mode === 'abort' ? new Error('Transacción abortada en prueba') : null };
        const store = {
          put(record) {
            queueMicrotask(() => {
              if (mode === 'abort') tx.onabort?.();
              else { values.set(record.id, record); tx.oncomplete?.(); }
            });
          },
          get(id) {
            const req = {};
            queueMicrotask(() => {
              req.result = values.get(id);
              req.onsuccess?.();
              if (mode === 'abort') tx.onabort?.();
              else tx.oncomplete?.();
            });
            return req;
          },
          delete(id) {
            queueMicrotask(() => {
              if (mode === 'abort') tx.onabort?.();
              else { values.delete(id); tx.oncomplete?.(); }
            });
          }
        };
        tx.objectStore = () => store;
        return tx;
      }
    };
    const indexedDB = {
      open() {
        const req = { result: db };
        queueMicrotask(() => { req.onsuccess?.(); });
        return req;
      }
    };
    const context = { indexedDB, queueMicrotask, Promise, Error, BACKUP_DB: 'MiGarajeBackupKeys1' };
    vm.runInNewContext(implementation + '\nglobalThis.keyApi = {backupKeyPut,backupKeyGet,backupKeyDelete};', context);
    return { api: context.keyApi, values, closed: () => closed };
  }

  const normal = await createContext();
  const key = { opaque: true };
  await normal.api.backupKeyPut('copy-1', key);
  assert.equal(normal.values.get('copy-1').key, key);
  assert.equal(await normal.api.backupKeyGet('copy-1'), key, 'La lectura solo debe resolver tras completar la transacción');
  await normal.api.backupKeyDelete('copy-1');
  assert.equal(normal.values.has('copy-1'), false);
  assert.equal(normal.closed(), 3, 'Cada operación correcta debe cerrar su conexión IndexedDB');

  const aborted = await createContext('abort');
  await assert.rejects(aborted.api.backupKeyPut('copy-2', key), /abortada/, 'Un guardado abortado debe rechazar');
  await assert.rejects(aborted.api.backupKeyGet('copy-2'), /abortada/, 'Una lectura abortada tras request success también debe rechazar');
  await assert.rejects(aborted.api.backupKeyDelete('copy-2'), /abortada/, 'Un borrado abortado debe rechazar');
  assert.equal(aborted.closed(), 3, 'Las conexiones deben cerrarse también tras abortar');
}
