import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('async function replaceFilesAtomically(');
const end = app.indexOf('\nasync function restoreBackup(', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse replaceFilesAtomically de producción');
const source = app.slice(start, end);

function makeDb({ failOnPut = false } = {}) {
  const committed = new Map([['old', { id: 'old', name: 'documento anterior' }]]);
  let staged;
  const tx = {
    error: new Error('Transacción abortada'),
    objectStore() {
      return {
        clear() { staged.clear(); },
        put(record) {
          if (failOnPut && record.id === 'second') throw new Error('Fallo síncrono de put');
          staged.set(record.id, record);
        }
      };
    },
    abort() {
      queueMicrotask(() => tx.onabort?.());
    }
  };
  return {
    transaction(_store, mode) {
      assert.equal(mode, 'readwrite');
      staged = new Map(committed);
      queueMicrotask(() => {
        if (!failOnPut) {
          committed.clear();
          for (const [id, value] of staged) committed.set(id, value);
          tx.oncomplete?.();
        }
      });
      return tx;
    },
    snapshot() { return new Map(committed); }
  };
}

async function operation(db) {
  const context = { Promise, Error, dbFiles: () => Promise.resolve(db), queueMicrotask };
  vm.runInNewContext(source + '\nglobalThis.run = replaceFilesAtomically;', context);
  return context.run;
}

{
  const db = makeDb();
  await (await operation(db))([{ id: 'new' }]);
  assert.deepEqual([...db.snapshot().keys()], ['new'], 'La restauración correcta sustituye el conjunto de documentos');
}
{
  const db = makeDb({ failOnPut: true });
  await assert.rejects((await operation(db))([{ id: 'first' }, { id: 'second' }]), /Fallo síncrono de put/);
  assert.deepEqual([...db.snapshot().keys()], ['old'], 'El error síncrono debe abortar y conservar los documentos anteriores');
}

console.log('OK: sustitución atómica de documentos y aborto explícito ante fallo síncrono.');
console.log('Alcance: implementación real con adaptador IndexedDB simulado; no usa datos del usuario.');
