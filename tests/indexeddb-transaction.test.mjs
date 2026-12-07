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

console.log('OK: escritura atómica, aborto y error síncrono simulados sobre un adaptador IndexedDB controlado.');
console.log('Límite: el adaptador es un doble de prueba; no sustituye pruebas en IndexedDB de navegador.');
