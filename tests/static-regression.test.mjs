import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [app, index, sw, manifestText] = await Promise.all([
  readFile(new URL('../app.js', import.meta.url), 'utf8'),
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../sw.js', import.meta.url), 'utf8'),
  readFile(new URL('../manifest.json', import.meta.url), 'utf8')
]);
const manifest = JSON.parse(manifestText);

const version = app.match(/Mi Garaje (\d+\.\d+\.\d+) · compilación (\d+)/);
assert.ok(version, 'app.js debe declarar versión y compilación');
const [, appVersion, build] = version;
assert.ok(index.includes('<h1>Mi Garaje') && index.includes(`${appVersion} · compilación ${build}`), 'La cabecera debe mostrar la misma versión y compilación');
assert.ok(index.includes(`app.js?v=${build}`), 'index.html debe cargar el JS de la compilación');
assert.equal(manifest.name, `Mi Garaje ${appVersion}`, 'El manifiesto debe coincidir con app.js');
assert.ok(sw.includes(`mi-garaje-shell-v${build}`), 'El Service Worker debe tener caché de la compilación actual');
assert.ok(sw.includes(`app.js?v=${build}`), 'El Service Worker debe cachear el JS actual');

const dbOpen = app.slice(app.indexOf('function dbFiles()'), app.indexOf('function fileReq'));
assert.ok(dbOpen.includes('req.onblocked='), 'La apertura de IndexedDB debe gestionar bloqueos');
assert.ok(dbOpen.includes('db.onversionchange='), 'IndexedDB debe cerrar conexiones ante versionchange');
const atomic = app.slice(app.indexOf('function writeFilesAtomically'), app.indexOf('function deleteFile'));
assert.ok(atomic.includes("db.transaction('files','readwrite')"), 'Las escrituras de adjuntos deben usar transacción readwrite');
assert.ok(atomic.includes('tx.onabort='), 'La transacción debe gestionar abortos');

const delStart = app.indexOf('async function delD(fileId,vehicleId)');
const delEnd = app.indexOf('\nasync function delV', delStart);
assert.ok(delStart >= 0 && delEnd > delStart, 'Debe existir delD');
const delDoc = app.slice(delStart, delEnd);
assert.ok(delDoc.indexOf('await allFiles()') < delDoc.indexOf('writeFilesAtomically({deleteIds:'), 'Debe comprobarse el archivo antes de borrarlo');
assert.ok(delDoc.indexOf('writeFilesAtomically({deleteIds:') < delDoc.indexOf('if(!save())'), 'El archivo se borra antes de persistir los recordatorios');
assert.ok(delDoc.includes('writeFilesAtomically({put:[file]})'), 'Debe existir recuperación compensatoria del archivo');
assert.ok(delDoc.includes('S.m=previousReminders'), 'Debe restaurarse el estado anterior de recordatorios si falla el guardado');

assert.ok(!app.includes('document.write('), 'No debe usarse document.write');
assert.ok(app.includes('MAX_ENTRIES=10000'), 'El lector ZIP debe mantener el límite de entradas');
assert.ok(app.includes('reader.cancel()'), 'La descompresión debe cancelarse al superar límites');

console.log('OK: coherencia PWA, ciclo IndexedDB, borrado recuperable y límites de importación.');
console.log('Nota: estas son pruebas estáticas de regresión; no simulan IndexedDB real ni fallos del navegador.');
