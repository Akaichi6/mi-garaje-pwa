import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [app, index, sw, manifestText, css] = await Promise.all([
  readFile(new URL('../app.js', import.meta.url), 'utf8'),
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../sw.js', import.meta.url), 'utf8'),
  readFile(new URL('../manifest.json', import.meta.url), 'utf8'),
  readFile(new URL('../styles.css', import.meta.url), 'utf8')
]);
const manifest = JSON.parse(manifestText);

const version = app.match(/Mi Garaje (\d+\.\d+\.\d+) · compilación (\d+)/);
assert.ok(version, 'app.js debe declarar versión y compilación');
const [, appVersion, build] = version;
assert.ok(index.includes('<h1>Mi Garaje') && index.includes(`${appVersion} · compilación ${build}`), 'La cabecera debe mostrar la misma versión y compilación');
assert.ok(index.includes(`app.js?v=${build}`), 'index.html debe cargar el JS de la compilación');
assert.equal(manifest.name, `Mi Garaje ${appVersion}`, 'El manifiesto debe coincidir con app.js');
const backupVersion=app.match(/appVersion:'(\d+\.\d+\.\d+)'/);
assert.ok(backupVersion && backupVersion[1]===appVersion, 'El metadato de versión dentro de cada copia debe coincidir con la versión real de la app');
assert.ok(sw.includes(`mi-garaje-shell-v${build}`), 'El Service Worker debe tener caché de la compilación actual');
assert.ok(sw.includes(`app.js?v=${build}`), 'El Service Worker debe cachear el JS actual');
assert.ok(app.includes("const RECOVERY_LOCK_KEY='garage-recovery-lock'"), 'Debe existir un marcador persistente de recuperación');
assert.ok(app.includes('localStorage.getItem(RECOVERY_LOCK_KEY)'), 'El arranque debe detectar un bloqueo de recuperación pendiente');
assert.ok(app.includes("const RECOVERY_DB_NAME='MiGarajeRecovery1'"), 'El bloqueo debe tener un almacén IndexedDB independiente');
assert.ok(app.includes("const RECOVERY_JOURNAL_DB_NAME='MiGarajeRecoveryJournal1'"), 'El diario debe residir en una base IndexedDB independiente');
assert.ok(app.includes("createObjectStore('operations',{keyPath:'id'})"), 'El diario debe guardar operaciones identificables');
assert.ok(app.includes('async function writeRecoveryJournal(') && app.includes('await recoveryJournalWrite(record)'), 'Las fases de restauración deben persistirse en el diario');
assert.ok(app.includes('const journal=await recoveryJournalRead()') && app.includes('if(record||localRecord||journal)'), 'El arranque debe bloquearse también si existe un diario pendiente');
assert.ok(app.includes("await writeRecoveryJournal(protectedCopy.id,'prepared'"), 'El diario debe escribirse antes de activar la restauración');
assert.ok(app.includes("await writeRecoveryJournal(protectedCopy.id,'main-written'"), 'El diario debe registrar la escritura principal');
assert.ok(app.includes("await writeRecoveryJournal(protectedCopy.id,'attachments-written'"), 'El diario debe registrar la sustitución de documentos');
assert.ok(app.includes('try{await recoveryJournalDelete()}catch(journalError){return false}'), 'El bloqueo no debe considerarse retirado si el diario persiste');
assert.ok(app.includes('async function loadRecoveryPayloadById(id)'), 'La recuperación debe localizar la copia preventiva por ID');
assert.ok(app.includes('async function recoveryAction()'), 'La pantalla protegida debe ofrecer recuperación guiada');
assert.ok(app.includes('recoveryPreviewReady'), 'La recuperación debe separar vista previa y confirmación');
assert.ok(app.includes("await writeRecoveryJournal(id,'recovery-prepared'"), 'La recuperación debe registrar su fase inicial antes de escribir datos');
assert.ok(app.includes("await writeRecoveryJournal(id,'recovery-main-written'"), 'La recuperación debe registrar la escritura de datos principales');
assert.ok(app.includes("await writeRecoveryJournal(id,'recovery-attachments-written'"), 'La recuperación debe registrar la sustitución de documentos');
assert.ok(app.includes('crypto.subtle.digest(\'SHA-256\''), 'La verificación debe utilizar huellas criptográficas');
assert.ok(app.includes('async function recoveryBlobsMatch('), 'Los documentos deben compararse íntegramente mediante huellas');
assert.ok(app.includes('recoveryCandidateIds.length===1'), 'La recuperación automática debe evitar referencias ambiguas');


assert.ok(app.includes("createObjectStore('locks',{keyPath:'id'})"), 'El almacén independiente debe guardar marcadores por ID');
assert.ok(app.includes('async function verifyRecoveryLockAtStartup()'), 'El arranque debe verificar el bloqueo persistente antes de renderizar');
assert.ok(app.includes('await verifyRecoveryLockAtStartup()'), 'La interfaz debe esperar la comprobación de recuperación');
assert.ok(app.includes('await setRecoveryLock('), 'La restauración debe guardar el bloqueo redundante antes de modificar datos');
assert.ok(app.includes('await clearRecoveryLockStores()'), 'La restauración debe retirar el bloqueo de ambos almacenes');
assert.ok(app.includes('async function activateDataRecoveryProtection(reason)'), 'El bloqueo global debe esperar la persistencia en los almacenes');
assert.ok(app.includes('await recoveryLockWrite(record)'), 'La protección debe esperar la escritura IndexedDB del marcador completo');
assert.ok(app.includes('...(Array.isArray(localPrevious&&localPrevious.backupIds)?localPrevious.backupIds:[])') && app.includes('backupIds'), 'La protección debe conservar todos los candidatos de copia cuando los marcadores discrepan');
assert.ok(app.includes('const verifiedText=await readLocalBackup(handle)'), 'La copia interna debe releerse y descifrarse antes de considerarse válida');
assert.ok(app.includes('let protectedCopy=null;') && app.includes('protectedCopy.verified!==true') && app.includes("{backupId:protectedCopy.id}"), 'La restauración debe exigir una copia preventiva verificada y asociarla al bloqueo');
assert.ok(app.includes("No se pudo crear y verificar una copia preventiva"), 'La restauración debe cancelarse si no se verifica la copia preventiva');
assert.ok(!app.includes('pruneLocalBackups'), 'La creación de copias no debe borrar automáticamente copias anteriores');
assert.ok(app.includes("if(!sure('backup'+id))return;"), 'La eliminación manual de copias exige confirmación');
assert.ok(app.includes('no se pudo limpiar su clave residual'), 'Un fallo de limpieza de clave debe informarse con precisión');
assert.ok(app.includes('if(newFileRemoved)try{await backupKeyDelete(id)}'), 'La clave no debe borrarse si no se confirma la retirada del archivo nuevo');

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
assert.ok(delDoc.indexOf('writeFilesAtomically({deleteIds:') < delDoc.indexOf('if(!await save())'), 'El archivo se borra antes de persistir los recordatorios');
assert.ok(delDoc.includes('writeFilesAtomically({put:[file]})'), 'Debe existir recuperación compensatoria del archivo');
assert.ok(delDoc.includes('S.m=previousReminders'), 'Debe restaurarse el estado anterior de recordatorios si falla el guardado');

assert.ok(!app.includes('document.write('), 'No debe usarse document.write');
assert.doesNotMatch(app, /navigator\.geolocation|navigator\.mediaDevices|\bgetUserMedia\s*\(/, 'La app no debe acceder a ubicación, cámara ni micrófono');
assert.equal((app.match(/Notification\.requestPermission\s*\(/g)||[]).length, 1, 'El permiso de notificaciones debe solicitarse desde un único flujo controlado');
const notificationStart=app.indexOf('async function enableNotifications(){');
const notificationEnd=app.indexOf('\nfunction toggleNotifications()',notificationStart);
assert.ok(notificationStart>=0&&notificationEnd>notificationStart, 'Debe existir el flujo explícito de activación de notificaciones');
assert.ok(app.slice(notificationStart,notificationEnd).includes('Notification.requestPermission()'), 'La solicitud de permiso debe quedar dentro del flujo de activación');

for (const [pattern, description] of [
  [/\bfetch\s*\(/, 'fetch'],
  [/\bXMLHttpRequest\b/, 'XMLHttpRequest'],
  [/\bnavigator\.sendBeacon\b/, 'sendBeacon'],
  [/\bWebSocket\b/, 'WebSocket'],
  [/\bEventSource\b/, 'EventSource'],
  [/\bwindow\.open\s*\(/, 'window.open'],
  [/\beval\s*\(/, 'eval'],
  [/\bnew\s+Function\s*\(/, 'new Function']
]) assert.doesNotMatch(app, pattern, 'La app local no debe añadir comunicaciones ni ejecución dinámica mediante ' + description);
assert.ok(!/target\s*=\s*["']_blank/i.test(app), 'La app no debe abrir enlaces en nuevas ventanas sin revisión de seguridad');
assert.ok(app.includes('MAX_ENTRIES=10000'), 'El lector ZIP debe mantener el límite de entradas');
assert.ok(app.includes('reader.cancel()'), 'La descompresión debe cancelarse al superar límites');


const safeIdLine = app.match(/const safeId=value=>[^\\n]+/);
assert.ok(safeIdLine && safeIdLine[0].includes("^[a-z0-9_-]{1,128}$"), 'Los IDs importados deben limitarse a caracteres seguros');
assert.ok(app.includes("value=\"'+esc(r.id)+'\""), 'El ID del registro debe escaparse al insertarse en un atributo HTML');
assert.ok(app.includes("value=\"'+esc(v.id)+'\""), 'Los IDs de vehículo deben escaparse en atributos HTML');
assert.ok(app.includes("String(f.r).length>BACKUP_LIMITS.idChars||!safeId(f.r)"), 'Las referencias de adjuntos deben validarse cuando están presentes');
assert.ok(app.includes("m.sourceDocId!==''&&!safeId(m.sourceDocId)"), 'La referencia opcional del documento en recordatorios debe validarse');


const cspTag = index.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/i);
assert.ok(cspTag, 'index.html debe declarar la CSP');
const csp = Object.fromEntries(cspTag[1].split(';').map(part => part.trim()).filter(Boolean).map(part => {
  const [name, ...values] = part.split(/\s+/);
  return [name, values];
}));
assert.deepEqual(csp['default-src'], ["'self'"], 'La política debe restringir por defecto al mismo origen');
assert.deepEqual(csp['object-src'], ["'none'"], 'La política debe bloquear objetos incrustados');
assert.deepEqual(csp['frame-src'], ["'none'"], 'La política debe bloquear marcos');
assert.deepEqual(csp['script-src'], ["'self'"], 'No debe permitirse JavaScript inline ni eval');
assert.ok(csp['style-src']?.includes("'unsafe-inline'"), 'Los estilos inline dinámicos actuales requieren esta excepción documentada');
assert.deepEqual(csp['style-src'], ["'self'", "'unsafe-inline'"], 'Las hojas de estilo deben servirse desde el mismo origen');
assert.deepEqual(csp['font-src'], ["'self'"], 'Las tipografías deben servirse exclusivamente desde el mismo origen');
assert.doesNotMatch(index, /fonts\.(?:googleapis|gstatic)\.com/i, 'index.html no debe contactar con Google Fonts');
assert.doesNotMatch(css, /(?:@import\s+url\s*\(|url\s*\()\s*['\"]?https?:\/\//i, 'styles.css no debe incorporar recursos externos');
for (const font of ['Barlow-Regular.ttf','Barlow-Medium.ttf','Barlow-SemiBold.ttf','Barlow-Bold.ttf','BarlowSemiCondensed-SemiBold.ttf','BarlowSemiCondensed-Bold.ttf']) {
  assert.ok(css.includes('./fonts/'+font), 'Debe declararse la fuente local '+font);
  assert.ok(sw.includes('./fonts/'+font), 'El Service Worker debe cachear la fuente '+font);
}
const backupUiStart=app.indexOf('function openB(){');
const backupUiEnd=app.indexOf('\nasync function diagnoseFiles',backupUiStart);
assert.ok(backupUiStart>=0&&backupUiEnd>backupUiStart, 'Debe existir el panel de copias de seguridad');
const backupUi=app.slice(backupUiStart,backupUiEnd);
assert.ok(backupUi.includes('el cifrado protege las copias de seguridad, no los datos activos ni los documentos adjuntos'), 'El panel debe distinguir el cifrado de copias del almacenamiento activo sin cifrar');
assert.ok(csp['img-src']?.includes('blob:') && csp['img-src']?.includes('data:'), 'Las previsualizaciones locales deben conservar blob: y data:');
assert.ok(csp['connect-src']?.includes("'self'"), 'Las conexiones deben limitarse al mismo origen');
assert.ok(Object.hasOwn(csp,'upgrade-insecure-requests'), 'La CSP debe actualizar solicitudes de recursos HTTP a HTTPS');
assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(index), 'index.html no debe contener scripts inline');
assert.ok(!/\son[a-z]+\s*=/i.test(index), 'index.html no debe contener manejadores de eventos inline');

console.log('OK: coherencia PWA, ciclo IndexedDB, borrado recuperable y límites de importación.');
console.log('Nota: estas son pruebas estáticas de regresión; no simulan IndexedDB real ni fallos del navegador.');

assert.ok(app.includes('async function backupKeyListIds()'), 'El diagnóstico debe enumerar las claves internas en modo de solo lectura');
assert.ok(app.includes('async function diagnoseLocalBackups()'), 'Debe existir el diagnóstico no destructivo de copias internas');
assert.ok(app.includes("data-a=\"diagnoseLocalBackups\""), 'El panel de copias debe ofrecer el diagnóstico manual');
