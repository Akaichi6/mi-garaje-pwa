import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('const BACKUP_LIMITS=');
const endMarker = '\n}\n';
const end = app.indexOf(endMarker, app.indexOf('function validBackup(', start));
assert.ok(start >= 0 && end > start, 'Debe localizarse la validación real de copias en app.js');

const productionValidation = app.slice(start, end + 2);
const context = vm.createContext({});
vm.runInContext(
  productionValidation + '\nglobalThis.checkBackup = validBackup; globalThis.failure = () => backupValidationFailure;',
  context
);

const base = () => ({
  v: [{ id: 'vehiculo123abc', brand: 'Marca', model: 'Modelo' }],
  r: [],
  k: [],
  m: [],
  attachments: []
});
const check = value => context.checkBackup(value, 0);

assert.equal(check(base()), true, 'Debe aceptar identificadores generados con el formato histórico base36');
assert.equal(check({ ...base(), v: [{ ...base().v[0], id: 'Vehiculo_123-ABC' }] }), true, 'Debe aceptar letras, números, guion y guion bajo');
assert.equal(check({ ...base(), v: [{ ...base().v[0], id: 'vehiculo"><img src=x onerror=alert(1)>' }] }), false, 'Debe rechazar HTML en el ID del vehículo');
assert.match(context.failure(), /B02/, 'Debe identificar el rechazo estructural del identificador');

const movement = { id: 'mov-123', v: 'vehiculo123abc', t: 'Mantenimiento', x: 'Cambio', f: '', d: '', n: '' };
assert.equal(check({ ...base(), r: [{ ...movement, id: 'mov"><svg onload=alert(1)>' }] }), false, 'Debe rechazar HTML en ID de movimiento');

const reminder = { id: 'aviso-123', v: 'vehiculo123abc', title: 'Aviso', notes: '', dueDate: '', type: 'custom', repeatUnit: 'none', sourceDocId: '' };
assert.equal(check({ ...base(), m: [reminder] }), true, 'Debe aceptar sourceDocId vacío');
assert.equal(check({ ...base(), m: [{ ...reminder, sourceDocId: 'doc"><svg onload=alert(1)>' }] }), false, 'Debe rechazar una referencia sourceDocId manipulada');
assert.equal(check({ ...base(), m: [{ ...reminder, sourceDocId: undefined }] }), true, 'Debe aceptar recordatorios antiguos sin sourceDocId');

const attachment = { id: 'doc-123', v: 'vehiculo123abc', name: 'documento.pdf', kind: 'application/pdf', note: '', date: '', expiryDate: '', r: '', data: 'data:application/pdf;base64,JVBERg==' };
assert.equal(check({ ...base(), attachments: [attachment] }), true, 'Debe aceptar un PDF con contenido válido');
assert.equal(check({ ...base(), attachments: [{ ...attachment, data: 'data:application/pdf;base64,' }] }), false, 'Debe rechazar adjuntos vacíos en copias');
assert.match(context.failure(), /B16/, 'Debe identificar el rechazo de adjunto vacío');
assert.equal(check({ ...base(), attachments: [{ ...attachment, data: 'data:text/html;base64,PGgxPk5vPC9oMT4=' }] }), false, 'Debe rechazar HTML disfrazado de PDF');
assert.match(context.failure(), /B14a/, 'Debe identificar MIME no permitido');
assert.equal(check({ ...base(), attachments: [{ ...attachment, name: 'documento.txt' }] }), false, 'Debe rechazar MIME PDF con extensión TXT');
assert.match(context.failure(), /B14a/, 'Debe identificar discrepancia MIME/extensión');
assert.equal(check({ ...base(), attachments: [{ ...attachment, name: 'documento.txt', data: 'data:text/plain;base64,SG9sYQ==' }] }), true, 'Debe aceptar TXT con MIME coherente');
assert.equal(check({ ...base(), attachments: [{ ...attachment, id: 'doc"><svg onload=alert(1)>' }] }), false, 'Debe rechazar HTML en ID de adjunto');
assert.equal(check({ ...base(), attachments: [{ ...attachment, r: 'mov"><svg onload=alert(1)>' }] }), false, 'Debe rechazar HTML en la referencia de movimiento del adjunto');

assert.equal(check({ ...base(), v: [{ ...base().v[0], id: 'a'.repeat(129) }] }), false, 'Debe rechazar IDs que superan 128 caracteres');
console.log('OK: validación real de copias: IDs históricos, IDs manipulados, referencias opcionales vacías y longitud máxima.');
