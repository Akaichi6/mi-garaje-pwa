import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('function writeFilesAtomically');
const end = app.indexOf('function deleteFile', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse la implementación real de writeFilesAtomically');
const implementation = app.slice(start, end);

function makeDatabase(mode = 'success') {
  const committed = new Map([['existing', { id: 'existing', name: 'conservar' }]]);
  let staged;
  const tx = {
    error: new Error('Abortado en prueba'),
    objectStore() {
      return {
        put(record) {
          if (mode === 'throw-on-put' && record.id === 'second') throw new Error('Fallo simulado de escritura');
          staged.set(record.id, record);
        },
        delete(id) { staged.delete(id); }
      };
    },
    abort() {
      queueMicrotask(() => {
        if (typeof tx.onabort === 'function') tx.onabort();
      });
    }
  };
  const db = {
    transaction(_store, kind) {
      assert.equal(kind, 'readwrite');
      staged = new Map(committed);
      if (mode === 'abort') {
        queueMicrotask(() => {
          if (typeof tx.onabort === 'function') tx.onabort();
        });
      } else if (mode !== 'throw-on-put') {
        queueMicrotask(() => {
          for (const [key, value] of staged) committed.set(key, value);
          for (const key of [...committed.keys()]) if (!staged.has(key)) committed.delete(key);
          if (typeof tx.oncomplete === 'function') tx.oncomplete();
        });
      }
      return tx;
    },
    snapshot() { return new Map(committed); }
  };
  return db;
}

async function loadOperation(db) {
  const context = { Promise, Error, dbFiles: () => Promise.resolve(db) };
  vm.runInNewContext(implementation + '\nglobalThis.operation = writeFilesAtomically;', context);
  return context.operation;
}

{
  const db = makeDatabase('success');
  const operation = await loadOperation(db);
  await operation({ put: [{ id: 'first' }, { id: 'second' }] });
  const result = db.snapshot();
  assert.ok(result.has('first') && result.has('second'), 'El lote completo debe quedar guardado');
  assert.ok(result.has('existing'), 'Los registros previos deben conservarse');
}

{
  const db = makeDatabase('abort');
  const operation = await loadOperation(db);
  await assert.rejects(operation({ put: [{ id: 'first' }] }), /Abortado en prueba/);
  const result = db.snapshot();
  assert.deepEqual([...result.keys()], ['existing'], 'Un aborto no debe confirmar escrituras parciales');
}

{
  const db = makeDatabase('throw-on-put');
  const operation = await loadOperation(db);
  await assert.rejects(operation({ put: [{ id: 'first' }, { id: 'second' }] }), /Fallo simulado de escritura/);
  const result = db.snapshot();
  assert.deepEqual([...result.keys()], ['existing'], 'Un error síncrono debe dejar intactos los registros previos');
}


const replaceStart = app.indexOf('async function replaceFilesAtomically(');
const replaceEnd = app.indexOf('async function restoreBackup(', replaceStart);
assert.ok(replaceStart >= 0 && replaceEnd > replaceStart, 'Debe localizarse replaceFilesAtomically de producción');
const replaceImplementation = app.slice(replaceStart, replaceEnd);

function makeReplaceDatabase(mode = 'success') {
  const committed = new Map([['old-doc', { id: 'old-doc', name: 'documento anterior' }]]);
  let staged;
  const tx = {
    error: new Error('Fallo de restauración simulado'),
    objectStore() {
      return {
        clear() { staged.clear(); },
        put(record) {
          if (mode === 'throw-on-put' && record.id === 'bad-doc') throw new Error('Fallo al insertar documento');
          staged.set(record.id, record);
        }
      };
    },
    abort() {
      queueMicrotask(() => {
        if (typeof tx.onabort === 'function') tx.onabort();
      });
    }
  };
  const db = {
    transaction(_store, kind) {
      assert.equal(kind, 'readwrite');
      if (mode === 'transaction-fails') throw new Error('No se pudo abrir transacción');
      staged = new Map(committed);
      if (mode === 'abort') {
        queueMicrotask(() => tx.onabort?.());
      } else if (mode !== 'throw-on-put') {
        queueMicrotask(() => {
          committed.clear();
          for (const [key, value] of staged) committed.set(key, value);
          tx.oncomplete?.();
        });
      }
      return tx;
    },
    snapshot() { return new Map(committed); }
  };
  return db;
}

async function loadReplace(db) {
  const context = { Promise, Error, dbFiles: () => Promise.resolve(db) };
  vm.runInNewContext(replaceImplementation + '\\nglobalThis.replace = replaceFilesAtomically;', context);
  return context.replace;
}

{
  const db = makeReplaceDatabase('success');
  const replace = await loadReplace(db);
  await replace([{ id: 'new-doc' }]);
  assert.deepEqual([...db.snapshot().keys()], ['new-doc'], 'Una restauración correcta sustituye el conjunto de documentos');
}
{
  const db = makeReplaceDatabase('throw-on-put');
  const replace = await loadReplace(db);
  await assert.rejects(replace([{ id: 'first-doc' }, { id: 'bad-doc' }]), /Fallo al insertar documento/);
  assert.deepEqual([...db.snapshot().keys()], ['old-doc'], 'Un fallo síncrono debe abortar la sustitución y conservar los documentos anteriores');
}
{
  const db = makeReplaceDatabase('abort');
  const replace = await loadReplace(db);
  await assert.rejects(replace([{ id: 'new-doc' }]), /Fallo de restauración simulado/);
  assert.deepEqual([...db.snapshot().keys()], ['old-doc'], 'Un aborto debe conservar el conjunto anterior');
}
{
  const db = makeReplaceDatabase('transaction-fails');
  const replace = await loadReplace(db);
  await assert.rejects(replace([{ id: 'new-doc' }]), /No se pudo abrir transacción/);
  assert.deepEqual([...db.snapshot().keys()], ['old-doc']);
}

console.log('OK: escritura por lotes y sustitución atómica; abortos y fallos síncronos conservan los documentos anteriores.');
console.log('Límite: el adaptador es un doble de prueba; no sustituye pruebas en IndexedDB de navegador.');
