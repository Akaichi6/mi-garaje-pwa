import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const validationStart = app.indexOf('const BACKUP_LIMITS=');
const previewStart = app.indexOf('function backupPreview(', validationStart);
const previewEnd = app.indexOf('\nasync function replaceFilesAtomically', previewStart);
assert.ok(validationStart >= 0 && previewStart > validationStart && previewEnd > previewStart,
  'Deben localizarse el validador y el resumen reales de importación');

const context = vm.createContext({ atob, Date, Number, String, Set, Math, JSON, Object, Array, RegExp,
  fileSize: n => String(n) + ' bytes' });
vm.runInContext(app.slice(validationStart, previewEnd) +
  '\nglobalThis.validate=validBackup;globalThis.preview=backupPreview;globalThis.failure=()=>backupValidationFailure;', context);

const payload = '"><svg/onload=alert(1)>';
const backup = {
  v: [{id:'vehicle_1',brand:payload,model:'Modelo',notes:payload,photo:''}],
  r: [], k: [],
  m: [{id:'reminder_1',v:'vehicle_1',title:payload,notes:payload,dueDate:'',type:'custom',repeatUnit:'none'}],
  attachments: [{id:'doc_1',v:'vehicle_1',name:'documento.pdf',kind:payload,note:payload,
    date:'',expiryDate:'',data:'data:application/pdf;base64,JVBERg=='}]
};
const raw = JSON.stringify(backup);
assert.equal(context.validate(backup, raw.length), true,
  'La copia debe admitir texto hostil como dato sin tratarlo como marcado');
const preview = context.preview(backup);
assert.equal(preview.includes(payload), false,
  'El resumen de importación no debe insertar campos de usuario o importados');
assert.equal(preview.includes('<svg'), false,
  'El resumen no debe permitir insertar elementos SVG');
assert.ok(preview.includes('Vehículos: 1') && preview.includes('Documentos: 1'),
  'El resumen debe seguir mostrando los recuentos correctos');

const badMime = structuredClone(backup);
badMime.attachments[0].data = 'data:text/html;base64,PHNjcmlwdD4=';
assert.equal(context.validate(badMime, JSON.stringify(badMime).length), false,
  'Una copia no debe admitir HTML disfrazado de documento permitido');
assert.match(context.failure(), /B14a/,
  'El validador debe rechazar MIME/extensión no permitidos');

console.log('OK: importación de copia con payloads XSS en campos de texto, resumen sin reflexión y rechazo de HTML como adjunto.');
console.log('Alcance: validador y resumen reales ejecutados en VM aislada; sin datos de usuario ni navegador real.');
