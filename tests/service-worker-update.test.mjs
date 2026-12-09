import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const listeners = new Map();
let skipWaitingCalls = 0;
let claimCalls = 0;
const deletedCaches = [];
const cache = { addAll: async () => {}, put: async () => {} };
const caches = {
  open: async () => cache,
  keys: async () => ['mi-garaje-shell-v80', 'mi-garaje-shell-v81', 'mi-garaje-shell-v82', 'mi-garaje-shell-v83', 'mi-garaje-shell-v84', 'mi-garaje-shell-v85', 'unrelated-cache'],
  delete: async key => { deletedCaches.push(key); return true; },
  match: async () => null
};
const self = {
  location: { origin: 'https://example.test' },
  registration: { scope: 'https://example.test/' },
  clients: { claim: async () => { claimCalls++; } },
  skipWaiting: async () => { skipWaitingCalls++; },
  addEventListener: (type, callback) => listeners.set(type, callback)
};
const context = { self, caches, URL, fetch: async () => ({ ok: true, clone(){ return this; } }) };
vm.runInNewContext(source, context, { filename: 'sw.js' });

assert.ok(listeners.has('install'), 'Debe registrar el evento install');
assert.ok(listeners.has('message'), 'Debe escuchar la confirmación explícita de actualización');
assert.ok(listeners.has('activate'), 'Debe registrar el evento activate');

let installPromise;
listeners.get('install')({ waitUntil(promise) { installPromise = promise; } });
await installPromise;
assert.equal(skipWaitingCalls, 0, 'La instalación no debe activar la nueva versión automáticamente');

listeners.get('message')({ data: { type: 'OTHER_MESSAGE' } });
assert.equal(skipWaitingCalls, 0, 'Los mensajes no autorizados no deben saltar la espera');

listeners.get('message')({ data: { type: 'SKIP_WAITING' } });
assert.equal(skipWaitingCalls, 1, 'La confirmación explícita debe activar skipWaiting');

let activationPromise;
listeners.get('activate')({ waitUntil(promise) { activationPromise = promise; } });
await activationPromise;
assert.deepEqual(deletedCaches, ['mi-garaje-shell-v80', 'mi-garaje-shell-v81', 'mi-garaje-shell-v82', 'mi-garaje-shell-v83', 'mi-garaje-shell-v84', 'mi-garaje-shell-v85'], 'Debe eliminar todas las cachés antiguas de la app y conservar la actual');
assert.equal(claimCalls, 1, 'Tras activar debe reclamar los clientes');

assert.doesNotMatch(source, /indexedDB\.deleteDatabase|localStorage\.clear|caches\.delete\([^)]*garage/i,
  'El Service Worker no debe borrar bases de datos ni almacenamiento de usuario');

console.log('OK: actualización en espera, confirmación explícita y limpieza limitada de caché.');
