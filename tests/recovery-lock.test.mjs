import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf("const RECOVERY_LOCK_KEY='garage-recovery-lock';");
const end = app.indexOf('const validStoredRecords=', start);
assert.ok(start >= 0 && end > start, 'Deben localizarse los helpers reales del bloqueo de recuperación');
const productionHelpers = app.slice(start, end);

function createIndexedDB(shared = new Map(), faults = {}) {
  const state = { databases: shared, faults };
  return {
    open(name) {
      const request = {};
      queueMicrotask(() => {
        if (state.faults.blocked) {
          request.error = new Error('IndexedDB bloqueado por otra pestaña');
          request.onblocked?.();
          return;
        }
        if (state.faults.open) {
          request.error = new Error('IndexedDB open simulado como fallido');
          request.onerror?.();
          return;
        }
        let db = state.databases.get(name);
        const fresh = !db;
        if (!db) {
          db = { stores: new Map(), version: 1 };
          state.databases.set(name, db);
        }
        const names = { contains: store => db.stores.has(store) };
        const handle = {
          objectStoreNames: names,
          createObjectStore(store, options = {}) {
            if (db.stores.has(store)) throw new Error('El almacén ya existe');
            db.stores.set(store, { records: new Map(), keyPath: options.keyPath || 'id' });
            return {};
          },
          transaction(store, mode) {
            if (!db.stores.has(store)) throw new Error('Almacén inexistente');
            const tx = { error: null, oncomplete: null, onerror: null, onabort: null };
            const records = db.stores.get(store).records;
            const fail = operation => {
              if (state.faults[operation]) {
                state.faults[operation] = false;
                throw new Error('IndexedDB '+operation+' simulado como fallido');
              }
            };
            tx.objectStore = () => ({
              put(record) {
                if (mode !== 'readwrite') throw new Error('Transacción de solo lectura');
                return requestFor(() => { fail('put'); records.set(record.id, structuredClone(record)); return record.id; }, tx);
              },
              get(key) {
                return requestFor(() => { fail('get'); const value=records.get(key); return value===undefined?undefined:structuredClone(value); }, tx);
              },
              delete(key) {
                if (mode !== 'readwrite') throw new Error('Transacción de solo lectura');
                return requestFor(() => { fail('delete'); records.delete(key); }, tx);
              }
            });
            return tx;
          },
          close() {}
        };
        request.result = handle;
        if (fresh) request.onupgradeneeded?.();
        request.onsuccess?.();
      });
      return request;
    }
  };
}

function requestFor(action, tx) {
  const request = {};
  queueMicrotask(() => {
    try {
      request.result = action();
      request.onsuccess?.();
      queueMicrotask(() => tx.oncomplete?.());
    } catch (error) {
      request.error = error;
      tx.error = error;
      request.onerror?.();
      tx.onerror?.();
      tx.onabort?.();
    }
  });
  return request;
}

function makeStorage({ setFails = false, removeFails = false } = {}) {
  const values = new Map();
  return {
    values,
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) {
      if (setFails && key === 'garage-recovery-lock') throw new Error('localStorage setItem fallido');
      values.set(key, String(value));
    },
    removeItem(key) {
      if (removeFails && key === 'garage-recovery-lock') throw new Error('localStorage removeItem fallido');
      values.delete(key);
    }
  };
}

function context({ db = createIndexedDB(), storage = makeStorage() } = {}) {
  const sandbox = {
    indexedDB: db, localStorage: storage, Promise, Error, Date, String, JSON,
    dataRecoveryBlocked: true,
    dataRecoveryReason: 'Comprobación pendiente',
    dataRecoveryLoadValid: true
  };
  vm.runInNewContext(productionHelpers + `
    globalThis.setLock = setRecoveryLock;
    globalThis.readLock = recoveryLockRead;
    globalThis.clearLock = clearRecoveryLockStores;
    globalThis.verifyLock = verifyRecoveryLockAtStartup;
  `, sandbox);
  return sandbox;
}

const persistentDB = createIndexedDB();
const first = context({ db: persistentDB });
await first.setLock('Restauración en curso', 'restore-in-progress');
assert.equal(first.localStorage.getItem('garage-recovery-lock') !== null, true, 'El marcador local debe guardarse');
const second = context({ db: persistentDB });
await second.verifyLock();
assert.equal(second.dataRecoveryBlocked, true, 'Una nueva instancia debe detectar el marcador IndexedDB');
assert.match(second.dataRecoveryReason, /recuperación pendiente/);
assert.equal(await second.clearLock(), true, 'La retirada debe completar ambos almacenes');
const third = context({ db: persistentDB });
await third.verifyLock();
assert.equal(third.dataRecoveryBlocked, false, 'Solo se desbloquea cuando ambos marcadores han desaparecido');

const dbWriteFaults = { put: true };
const dbWriteDB = createIndexedDB(new Map(), dbWriteFaults);
const dbWriteStorage = makeStorage();
const dbWrite = context({ db: dbWriteDB, storage: dbWriteStorage });
await assert.rejects(dbWrite.setLock('No se pudo guardar'), /ambos almacenes/);
assert.ok(dbWriteStorage.getItem('garage-recovery-lock'), 'Si falla IndexedDB, debe quedar el marcador local');
const dbWriteCheck = context({ db: dbWriteDB, storage: dbWriteStorage });
await dbWriteCheck.verifyLock();
assert.equal(dbWriteCheck.dataRecoveryBlocked, true, 'El arranque debe bloquearse por el marcador local residual');

const localWriteStorage = makeStorage({ setFails: true });
const localWriteDB = createIndexedDB();
const localWrite = context({ db: localWriteDB, storage: localWriteStorage });
await assert.rejects(localWrite.setLock('No se pudo guardar'), /ambos almacenes/);
const localWriteCheck = context({ db: localWriteDB, storage: localWriteStorage });
await localWriteCheck.verifyLock();
assert.equal(localWriteCheck.dataRecoveryBlocked, true, 'Si falla localStorage, el marcador IndexedDB debe bloquear el arranque');

const deleteFaults = { delete: true };
const deleteDB = createIndexedDB(new Map(), deleteFaults);
const deleteStorage = makeStorage();
const deleteCtx = context({ db: deleteDB, storage: deleteStorage });
await deleteCtx.setLock('Pendiente');
assert.equal(await deleteCtx.clearLock(), false, 'Un fallo al borrar IndexedDB debe impedir retirar el bloqueo local');
assert.ok(deleteStorage.getItem('garage-recovery-lock'), 'El marcador local debe conservarse si falla IndexedDB');

const removeStorage = makeStorage({ removeFails: true });
const removeDB = createIndexedDB();
const removeCtx = context({ db: removeDB, storage: removeStorage });
await removeCtx.setLock('Pendiente');
assert.equal(await removeCtx.clearLock(), false, 'Un fallo al borrar localStorage debe informar que no se completó la limpieza');
assert.ok(removeStorage.getItem('garage-recovery-lock'), 'El marcador local debe permanecer si no se puede borrar');
const removeCheck = context({ db: removeDB, storage: removeStorage });
await removeCheck.verifyLock();
assert.equal(removeCheck.dataRecoveryBlocked, true, 'El arranque debe seguir bloqueado por el marcador local');

const openFaultDB = createIndexedDB(new Map(), { open: true });
const unavailable = context({ db: openFaultDB });
await assert.rejects(unavailable.verifyLock(), /abrir|IndexedDB/);
assert.equal(unavailable.dataRecoveryBlocked, true, 'Si IndexedDB no se puede consultar, no se desbloquea');

const blockedDB = createIndexedDB(new Map(), { blocked: true });
const blocked = context({ db: blockedDB });
await assert.rejects(blocked.verifyLock(), /bloqueado/);
assert.equal(blocked.dataRecoveryBlocked, true, 'Si otra pestaña bloquea la base, se mantiene la protección');

const getFaults = { get: true };
const getDB = createIndexedDB(new Map(), getFaults);
const getCtx = context({ db: getDB });
await getCtx.setLock('Pendiente');
const getCheck = context({ db: getDB, storage: getCtx.localStorage });
await assert.rejects(getCheck.verifyLock(), /leer|IndexedDB/);
assert.equal(getCheck.dataRecoveryBlocked, true, 'Un error al leer el marcador debe fallar de forma cerrada');

console.log('OK: helpers reales de recuperación con IndexedDB simulado; persistencia entre instancias, fallos parciales y arranque fail-closed.');
console.log('Alcance: se ejecutan las funciones reales de producción contra un doble IndexedDB determinista; no sustituye una prueba en navegadores reales.');
