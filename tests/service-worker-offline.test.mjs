import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
const listeners = new Map();
const offlineIndex = { name: 'cached-index' };
const offlineScript = { name: 'cached-app-script' };
const cache = { addAll: async () => {}, put: async () => {} };
let networkFetch = async () => { throw new Error('offline'); };

const caches = {
  open: async () => cache,
  keys: async () => [],
  delete: async () => true,
  match: async request => {
    if (request === './index.html') return offlineIndex;
    if (request && request.url && request.url.includes('/app.js')) return offlineScript;
    return null;
  }
};
const self = {
  location: { origin: 'https://example.test' },
  registration: { scope: 'https://example.test/' },
  clients: { claim: async () => {} },
  skipWaiting: async () => {},
  addEventListener: (type, callback) => listeners.set(type, callback)
};
vm.runInNewContext(source, {
  self,
  caches,
  URL,
  fetch: (...args) => networkFetch(...args)
}, { filename: 'sw.js' });

async function intercepted(request) {
  let responsePromise;
  listeners.get('fetch')({
    request,
    respondWith(promise) { responsePromise = promise; },
    waitUntil() {}
  });
  return responsePromise;
}

const offlinePage = await intercepted({
  url: 'https://example.test/',
  method: 'GET',
  mode: 'navigate'
});
assert.equal(offlinePage, offlineIndex, 'La navegación debe recurrir al index cacheado sin conexión');

const offlineScriptResponse = await intercepted({
  url: 'https://example.test/app.js?v=81',
  method: 'GET',
  mode: 'cors'
});
assert.equal(offlineScriptResponse, offlineScript, 'El código debe usar la versión cacheada si falla la red');

assert.equal(await intercepted({
  url: 'https://example.test/upload',
  method: 'POST',
  mode: 'cors'
}), undefined, 'Las operaciones POST no deben ser interceptadas');

assert.equal(await intercepted({
  url: 'https://outside.example/resource.js',
  method: 'GET',
  mode: 'cors'
}), undefined, 'Los recursos externos no deben ser interceptados');

assert.equal(await intercepted({
  url: 'https://example.test/private-data.json',
  method: 'GET',
  mode: 'cors'
}), undefined, 'Las rutas fuera del shell no deben ser interceptadas');

console.log('OK: fallback offline del shell y exclusión de POST, externos y rutas no declaradas.');
