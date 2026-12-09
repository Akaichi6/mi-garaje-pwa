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
