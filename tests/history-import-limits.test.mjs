import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('function parseHistoryText(text){');
const end = app.indexOf('\nasync function readImportFile', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse el parser real de historiales');

const limits = { records: 10000, textChars: 5000 };
const context = vm.createContext({
  BACKUP_LIMITS: limits,
  uid: (() => { let id = 0; return () => 'import-' + (++id); })(),
  importType: () => 'Mantenimiento',
  parseImportDate: () => '',
  parseImportKm: () => ''
});
vm.runInContext(app.slice(start, end) + '\nglobalThis.parse= parseHistoryText;', context);

const records = Array.from({length: 10000}, (_, i) => 'Mantenimiento cambio ' + i);
const parsed = context.parse(records.join('\n'));
assert.equal(parsed.length, 10000, 'Debe aceptar el máximo de 10.000 registros');
assert.equal(parsed[0].x, 'Mantenimiento cambio 0');
assert.equal(parsed[9999].x, 'Mantenimiento cambio 9999');

assert.throws(
  () => context.parse(records.concat('Mantenimiento extra').join('\n')),
  /máximo de 10.000 registros/i,
  'Debe rechazar el registro 10.001'
);
assert.throws(
  () => context.parse('Mantenimiento ' + 'x'.repeat(5000)),
  /máximo de 5.000 caracteres/i,
  'Debe rechazar una descripción que supera el límite de copia'
);

const merged = context.parse('Mantenimiento cambio de aceite\n12.000 km');
assert.equal(merged.length, 1, 'Debe conservar la unión de la línea de kilometraje');
assert.match(merged[0].x, /12\.000 km/);
console.log('OK: importación limitada a 10.000 registros y 5.000 caracteres por descripción; conserva la unión de kilometraje.');
