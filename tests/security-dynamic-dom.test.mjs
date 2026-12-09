import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');

// Ejecuta el helper real que limita fotos a data URLs rasterizadas.
const imageStart = app.indexOf('const safeImage=value=>');
const imageEnd = app.indexOf('\n', imageStart);
assert.ok(imageStart >= 0 && imageEnd > imageStart, 'Debe localizarse safeImage');
const imageContext = vm.createContext({String});
vm.runInContext(app.slice(imageStart, imageEnd + 1) + '\nglobalThis.safeImage=safeImage;', imageContext);
for (const type of ['png','jpeg','webp','gif']) {
  const valid = 'data:image/' + type + ';base64,QUJDRA==';
  assert.equal(imageContext.safeImage(valid), valid, 'Debe admitir imagen rasterizada ' + type);
}
for (const value of [
  'data:image/svg+xml;base64,PHN2Zy8+',
  'data:text/html;base64,PHNjcmlwdD4=',
  'javascript:alert(1)',
  'data:image/png;base64,not base64!',
  'https://attacker.example/payload.png'
]) {
  assert.equal(imageContext.safeImage(value), '', 'Debe rechazar URL o imagen activa: ' + value);
}

// Ejecuta showImportPreview de producción con datos hostiles como datos, no como DOM.
const previewStart = app.indexOf('function showImportPreview(fileName){');
const previewEnd = app.indexOf('\nasync function commitImport', previewStart);
assert.ok(previewStart >= 0 && previewEnd > previewStart, 'Debe localizarse showImportPreview');
const previewSource = app.slice(previewStart, previewEnd);
const payload = '"><svg/onload=alert(1)><script>alert(2)</script>';
const elements = {'#ipreview': {innerHTML: ''}};
const previewContext = vm.createContext({
  String, Number, Math, Array,
  $: selector => elements[selector] || null,
  esc: value => String(value == null ? '' : value).replace(/[&<>"]/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'
  }[c])),
  fmt: value => String(value || '').split('-').reverse().join('/'),
  importDraft: [{
    t: payload,
    k: '12345',
    d: '2026-12-09',
    x: payload
  }]
});
vm.runInContext(previewSource + '\nglobalThis.renderPreview=showImportPreview;', previewContext);
previewContext.renderPreview(payload);
const html = elements['#ipreview'].innerHTML;
assert.equal(html.includes(payload), false, 'El nombre de archivo y los campos importados deben escaparse');
assert.equal(html.includes('<svg'), false, 'La vista previa no debe crear elementos SVG desde el CSV');
assert.equal(html.includes('<script>'), false, 'La vista previa no debe crear scripts desde el CSV');
assert.ok(html.includes('&lt;svg'), 'El texto hostil debe seguir visible como texto escapado');
assert.ok(html.includes('data-import-check="0"'), 'La vista previa debe conservar el selector del registro');

console.log('OK: safeImage solo admite data URLs rasterizadas y showImportPreview escapa nombres de archivo y campos CSV.');
console.log('Alcance: funciones reales extraídas de app.js y ejecutadas en VM aislada; sin perfil ni datos reales.');

// La ficha HTML descargable debe escapar todos los campos del vehículo y del historial.
const printPayload = '"><img src=x onerror=alert(1)><script>alert(2)</script>';
const printStart = app.indexOf('function printVehicle(id){');
const printEnd = app.indexOf('\nconst ACT=', printStart);
assert.ok(printStart >= 0 && printEnd > printStart, 'Debe localizarse printVehicle');
const printSource = app.slice(printStart, printEnd);
const captured = {blob: null};
const vehicle = {
  id:'vehicle_1', type:'car', brand:printPayload, model:printPayload, plate:printPayload,
  year:'2005', cc:'', fuel:printPayload, power:'', engine:printPayload, color:printPayload,
  vin:printPayload, purchaseDate:'', purchasePrice:'', photo:'data:image/svg+xml;base64,PHN2Zy8+',
  notes:printPayload
};
const movement = {id:'record_1',v:'vehicle_1',t:printPayload,d:'2026-12-09',x:printPayload,k:12345,c:12};
const printContext = vm.createContext({
  String, Number, Math, Array, Date, Blob,
  V: id => id === 'vehicle_1' ? vehicle : null,
  S: {r:[movement]},
  km: () => 12345,
  nf: value => String(value),
  eur: value => String(value),
  safeImage: value => imageContext.safeImage(value),
  URL: {
    createObjectURL(blob){captured.blob=blob;return 'blob:exported-ficha'},
    revokeObjectURL(){}
  },
  document: {
    createElement(){return {style:{},click(){},remove(){}}},
    body:{appendChild(){}}
  },
  setTimeout(){},
  toast(){}
});
vm.runInContext(printSource + '\nglobalThis.exportVehicle=printVehicle;', printContext);
printContext.exportVehicle('vehicle_1');
assert.ok(captured.blob instanceof Blob, 'Debe generar el archivo HTML de la ficha');
const exportedHtml = await captured.blob.text();
assert.equal(exportedHtml.includes(printPayload), false, 'La ficha descargable debe escapar los campos hostiles');
assert.equal(exportedHtml.includes('<script>alert(2)</script>'), false, 'La ficha no debe crear scripts desde datos del vehículo');
assert.equal(exportedHtml.includes('<img src=x'), false, 'La ficha no debe crear imágenes desde datos importados');
assert.ok(exportedHtml.includes('&lt;img'), 'El texto hostil debe seguir visible como texto escapado');
assert.equal(exportedHtml.includes('data:image/svg+xml'), false, 'Una foto SVG no debe incorporarse a la ficha descargable');
console.log('OK: la ficha HTML exportada escapa datos del vehículo/historial y excluye fotos SVG.');
