import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('// PWA: comprobación activa de actualizaciones');
assert.notEqual(start, -1, 'Debe existir el módulo de actualización PWA');
const source = app.slice(start);

async function createTab() {
  const windowListeners = new Map();
  const swListeners = new Map();
  let reloads = 0;
  let postedMessage = null;
  let updateChecks = 0;
  let button = null, elementCount = 0;

  const waiting = { postMessage(message) { postedMessage = message; } };
  const registration = {
    waiting,
    installing: null,
    addEventListener(type, callback) { this['on_' + type] = callback; },
    async update() { updateChecks++; }
  };
  const serviceWorker = {
    controller: {},
    addEventListener(type, callback) { swListeners.set(type, callback); },
    async register() { return registration; }
  };
  const document = {
    readyState: 'complete',
    body: { appendChild() {} },
    createElement() {
      const element = {
        style: {},
        listeners: {},
        setAttribute() {},
        addEventListener(type, callback) { this.listeners[type] = callback; },
        append() {}
      };
      elementCount++;
      if (elementCount === 3) button = element;
      return element;
    },
    addEventListener() {}
  };
  const window = {
    location: { reload() { reloads++; } },
    addEventListener(type, callback) { windowListeners.set(type, callback); },
    setInterval() {}
  };
  const navigator = { serviceWorker, onLine: true };
  vm.runInNewContext(source, { navigator, document, window, location: { protocol: 'https:', hostname: 'example.test' } });
  await new Promise(resolve => setImmediate(resolve));
  return {
    click() { button.listeners.click(); },
    controllerChange() { swListeners.get('controllerchange')(); },
    get reloads() { return reloads; },
    get postedMessage() { return postedMessage; },
    get updateChecks() { return updateChecks; }
  };
}

const tabA = await createTab();
const tabB = await createTab();

// Un cambio del controlador no debe recargar ninguna pestaña por sí solo.
tabA.controllerChange();
tabB.controllerChange();
assert.equal(tabA.reloads, 0);
assert.equal(tabB.reloads, 0);

// Solo la pestaña que confirma la actualización solicita la recarga.
tabA.click();
assert.deepEqual(tabA.postedMessage, { type: 'SKIP_WAITING' });
tabA.controllerChange();
tabB.controllerChange();
assert.equal(tabA.reloads, 1, 'La pestaña que confirmó debe recargarse');
assert.equal(tabB.reloads, 0, 'Las otras pestañas no deben recargarse inesperadamente');

console.log('OK: la actualización solo recarga la pestaña que la confirma.');
