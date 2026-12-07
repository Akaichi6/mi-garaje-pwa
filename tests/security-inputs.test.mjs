import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('const BACKUP_LIMITS=');
const end = app.indexOf('function backupPreview(', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse el validador real de copias');
const validationSource = app.slice(start, end);
const context = { atob, Date, Number, String, Set, Math, JSON, Object, Array, RegExp };
vm.runInNewContext(validationSource + '\nglobalThis.checkBackup = validBackup; globalThis.getFailure = () => backupValidationFailure;', context);

const valid = {
  v: [{ id: 'vehiculo_01', brand: 'Marca', model: 'Modelo' }],
  r: [], k: [], m: [], attachments: []
};
assert.equal(context.checkBackup(valid, JSON.stringify(valid).length), true, 'Debe aceptar identificadores normales');

for (const id of ['x\" onmouseover=\"alert(1)', '<img src=x onerror=alert(1)>', 'id con espacios', 'a/b', 'a.b']) {
  const malicious = structuredClone(valid);
  malicious.v[0].id = id;
  assert.equal(context.checkBackup(malicious, JSON.stringify(malicious).length), false, 'Debe rechazar ID manipulado: ' + id);
}

const optionalRef = structuredClone(valid);
optionalRef.attachments = [{
  id: 'doc_1', v: 'vehiculo_01', name: 'Documento.pdf', kind: 'Documento',
  date: '', expiryDate: '', data: 'data:application/pdf;base64,JVBERg=='
}];
assert.equal(context.checkBackup(optionalRef, JSON.stringify(optionalRef).length), true, 'Debe seguir aceptando adjuntos sin referencia a movimiento');

const badRef = structuredClone(optionalRef);
badRef.attachments[0].r = 'x\" autofocus onfocus=\"alert(1)';
assert.equal(context.checkBackup(badRef, JSON.stringify(badRef).length), false, 'Debe rechazar referencias de adjunto manipuladas');

assert.ok(app.includes("value=\"'+esc(r.id)+'\""), 'El ID del movimiento debe escaparse al insertarlo en atributos HTML');
assert.ok(app.includes("value=\"'+esc(v.id)+'\""), 'El ID del vehículo debe escaparse al insertarlo en atributos HTML');
console.log('OK: IDs válidos, rechazo de IDs y referencias manipulados, adjuntos opcionales y escape de atributos.');
console.log('Alcance: se ejecuta validBackup de producción en VM aislada; no se carga el perfil del navegador.');
