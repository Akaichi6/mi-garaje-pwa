import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const helpersStart = app.indexOf('const a=(n,...p)');
const helpersEnd = app.indexOf('const V=id=>', helpersStart);
const recStart = app.indexOf('function rec(r){');
const recEnd = app.indexOf('\nfunction rC()', recStart);
assert.ok(helpersStart >= 0 && helpersEnd > helpersStart, 'Debe localizarse el escape y serializador de acciones reales');
assert.ok(recStart >= 0 && recEnd > recStart, 'Debe localizarse el renderizador real de registros');

const context = {
  String, JSON, Number, Math,
  eur: n => String(n),
  fmt: s => String(s),
  vn: s => String(s),
  today: () => '2026-12-08'
};
vm.runInNewContext(
  app.slice(helpersStart, helpersEnd) +
  app.slice(recStart, recEnd) +
  '\nglobalThis.renderRecord = rec; globalThis.makeAction = a; globalThis.escapeText = esc;',
  context
);

const payload = '"><img src=x onerror=alert(1)><script>alert(2)</script>';
const escaped = context.escapeText(payload);
assert.equal(escaped.includes('<'), false, 'El texto dinámico debe neutralizar etiquetas');
assert.equal(escaped.includes('>'), false, 'El texto dinámico debe neutralizar cierres de etiquetas');

const action = context.makeAction('openR', payload);
assert.equal(action.includes('<img'), false, 'Los parámetros de acciones no deben poder insertar HTML');
assert.equal(action.includes('onerror='), false, 'Los parámetros no deben crear atributos ejecutables');
assert.ok(action.includes('&quot;'), 'Las comillas deben escaparse en atributos');

const rendered = context.renderRecord({
  id: payload, t: payload, d: '2026-12-08', v: payload,
  k: '', c: 0, l: 0, f: payload, x: payload, n: ''
});
assert.equal(rendered.includes('<img'), false, 'El registro no debe insertar etiquetas desde datos importados');
assert.equal(rendered.includes('<script>'), false, 'El registro no debe insertar scripts desde datos importados');
assert.ok(rendered.includes('&lt;img'), 'El texto del registro debe aparecer escapado');
assert.ok(rendered.includes('data-p='), 'La acción del registro debe conservar su serialización segura');

console.log('OK: escape HTML, parámetros de acciones y renderizado de registros frente a payloads XSS.');
console.log('Alcance: funciones reales extraídas de app.js ejecutadas en VM aislada; sin perfil ni datos reales.');
