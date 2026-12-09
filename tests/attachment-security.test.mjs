import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('const ATTACHMENT_MIME=');
const end = app.indexOf('\nasync function saveD(', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse la política real de adjuntos');
const implementation = app.slice(start, end);
const context = vm.createContext({ Blob });
vm.runInContext(implementation + '\nglobalThis.checkMime=attachmentMime;globalThis.safeBlob=safeAttachmentBlob;', context);

const file = (name, type='') => ({name,type});
assert.equal(context.checkMime(file('factura.pdf','application/pdf')), 'application/pdf');
assert.equal(context.checkMime(file('foto.PNG','image/png')), 'image/png');
assert.equal(context.checkMime(file('informe.docx','application/octet-stream')), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
assert.equal(context.checkMime(file('malicioso.svg','image/svg+xml')), '');
assert.equal(context.checkMime(file('pagina.html','text/html')), '');
assert.equal(context.checkMime(file('imagen.png','text/html')), '');
assert.equal(context.checkMime(file('documento.pdf','image/svg+xml')), '');
assert.equal(context.checkMime(file('sin-extension','application/pdf')), '');

const svg = new Blob(['<svg onload="alert(1)"></svg>'], {type:'image/svg+xml'});
const safe = context.safeBlob(svg);
assert.equal(safe.type, 'application/octet-stream', 'SVG heredado debe servirse como descarga, no como imagen activa');
const html = new Blob(['<script>alert(1)</script>'], {type:'text/html'});
assert.equal(context.safeBlob(html).type, 'application/octet-stream', 'HTML heredado debe descargarse como octet-stream');
const png = new Blob(['PNG'], {type:'image/png'});
assert.equal(context.safeBlob(png).type, 'image/png', 'Las imágenes rasterizadas seguras conservan su MIME');

assert.ok(app.includes("<h2>'+esc(fmt(sel))+'</h2>"), 'La fecha del encabezado del calendario debe escaparse');
assert.ok(app.includes("H=t=>'<h2 class=\"sec\">'+esc(t)+'</h2>'"), 'Los títulos dinámicos de estadísticas deben escaparse');
assert.ok(app.includes("SAFE_IMAGE_MIME.has(safeBlob.type)"), 'Las previsualizaciones deben limitarse a imágenes rasterizadas');
console.log('OK: MIME y extensiones permitidas, SVG/HTML bloqueados como contenido activo, compatibilidad de adjuntos existentes y escape de títulos/fechas.');


// Las URL temporales de adjuntos deben revocarse al cerrar/reconstruir la vista.
const revoked = [];
let created = 0;
const lifecycle = vm.createContext({Blob, URL:{
  createObjectURL(){const url='blob:test-'+(++created);return url},
  revokeObjectURL(url){revoked.push(url)}
}});
vm.runInContext(implementation + '\nglobalThis.makeUrl=createAttachmentUrl;globalThis.releaseUrls=releaseAttachmentUrls;globalThis.activeUrls=activeAttachmentUrls;', lifecycle);
const pngForUrl = new Blob(['PNG'], {type:'image/png'});
const firstUrl=lifecycle.makeUrl(pngForUrl);
const secondUrl=lifecycle.makeUrl(pngForUrl);
assert.equal(lifecycle.activeUrls.size,2,'Las URL creadas deben quedar registradas');
lifecycle.releaseUrls();
assert.deepEqual(revoked,[firstUrl,secondUrl],'Todas las URL deben revocarse al liberar la vista');
assert.equal(lifecycle.activeUrls.size,0,'El registro de URL debe quedar vacío');
lifecycle.releaseUrls();
assert.equal(revoked.length,2,'La liberación repetida debe ser segura');
console.log('OK: ciclo de vida de URL blob para adjuntos y revocación segura.');
assert.ok(app.includes('blob.size>BACKUP_LIMITS.attachmentBytes'), 'La lectura de Blob debe imponer el límite individual de copia');
assert.ok(app.includes('files.length>BACKUP_LIMITS.attachments'), 'La copia debe limitar la cantidad de adjuntos');
assert.ok(app.includes('totalBytes>BACKUP_LIMITS.totalAttachmentBytes'), 'La copia debe limitar el tamaño total de adjuntos');


// saveD de producción: si falla el rollback tras guardar adjuntos, se activa protección.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('async function saveD(id){');
 const end=source.indexOf('\nasync function delD',start);
 assert.ok(start>=0&&end>start,'Debe localizarse saveD de producción');
 const implementation=source.slice(start,end);
 const events=[];
 const selectors={
  '#df':{files:[{name:'permiso.pdf',size:128,type:'application/pdf'}]},
  '#dk':{value:'Documento'},
  '#dd':{value:'2026-12-07'},
  '#dx':{value:'2027-01-07'},
  '#dr':{value:''},
  '#dn':{value:''}
 };
 const context=vm.createContext({
  Blob,Array,Date,String,Number,Math,
  attachmentMime:()=> 'application/pdf',
  $:selector=>selectors[selector],
  today:()=> '2026-12-07',
  uid:(()=>{let n=0;return()=> 'test-'+(++n)})(),
  S:{m:[]},
  normalizeReminder:value=>value,
  writeFilesAtomically:async operation=>{
   events.push(operation);
   if(operation.put) return;
   throw new Error('Fallo simulado al retirar lote');
  },
  save:()=>false,
  activateDataRecoveryProtection:reason=>events.push({protected:reason}),
  toast:message=>events.push(message),
  closeM:()=>events.push('close'),
  viewVehicle:()=>events.push('view')
 });
 vm.runInContext(implementation+String.fromCharCode(10)+'globalThis.runSave=saveD;',context);
 await context.runSave('vehicle-1');
 assert.equal(events.filter(x=>x&&x.put).length,1,'Primero debe intentar guardar el adjunto');
 assert.equal(events.filter(x=>x&&x.deleteIds).length,1,'Después debe intentar retirar el lote');
 assert.ok(events.some(x=>x&&x.protected),'Si también falla la compensación debe activar protección');
 assert.equal(context.S.m.length,0,'No debe dejar recordatorios temporales en memoria tras fallar el guardado');
 assert.ok(events.some(x=>x&&x.deleteIds),'Debe intentar compensar la escritura de adjuntos aunque el estado en memoria ya se haya revertido');
 assert.ok(events.some(x=>String(x).includes('Protección de datos activada')),'Debe avisar de la protección activada');
 assert.ok(!events.includes('close'),'No debe cerrar el formulario como si se hubiera guardado');
 console.log('OK: saveD real activa protección si falla el rollback de adjuntos y recordatorios.');
}


// loadVehiclePhoto de producción: solo formatos rasterizados admitidos y tamaño acotado.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('function loadVehiclePhoto(file){');
 const end=source.indexOf('\nasync function saveV',start);
 assert.ok(start>=0&&end>start,'Debe localizarse loadVehiclePhoto');
 const implementation=source.slice(start,end);
 const events=[];
 const context=vm.createContext({
  String,Number,Math,
  toast:message=>events.push(message),
  FileReader:function(){events.push('reader-created');this.readAsDataURL=()=>events.push('read')}
 });
 vm.runInContext(implementation+String.fromCharCode(10)+'globalThis.loadPhoto=loadVehiclePhoto;',context);
 context.loadPhoto({type:'image/svg+xml',size:128});
 assert.equal(events.length,1,'SVG debe rechazarse antes de leer el archivo');
 assert.match(String(events[0]),/Formato de imagen no permitido/i);
 events.length=0;
 context.loadPhoto({type:'image/png',size:0});
 assert.equal(events.length,1,'Una imagen vacía debe rechazarse antes de leerla');
 assert.match(String(events[0]),/más de 0 bytes/i);
 events.length=0;
 context.loadPhoto({type:'image/png',size:10*1024*1024+1});
 assert.equal(events.length,1,'Una imagen superior al límite debe rechazarse');
 assert.match(String(events[0]),/10 MB/i);
 events.length=0;
 context.loadPhoto({type:'image/jpeg',size:128});
 assert.deepEqual(events,['reader-created','read'],'Una imagen JPEG válida debe iniciar la lectura');
 console.log('OK: loadVehiclePhoto real limita formatos, rechaza SVG/archivos vacíos y aplica máximo de 10 MB.');
}


// La foto se rechaza si su resolución supera el límite antes de crear el canvas.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('function loadVehiclePhoto(file){');
 const end=source.indexOf('\nasync function saveV',start);
 const implementation=source.slice(start,end);
 const events=[];
 const context=vm.createContext({
  String,Number,Math,
  toast:message=>events.push(message),
  FileReader:function(){
   events.push('reader-created');
   this.readAsDataURL=()=>{events.push('read');this.onload({target:{result:'data:image/jpeg;base64,AA=='}})};
  },
  Image:function(){
   this.width=6000;this.height=5000;this.naturalWidth=6000;this.naturalHeight=5000;
   Object.defineProperty(this,'src',{set:()=>{if(this.onload)this.onload()}});
  },
  document:{createElement:()=>{throw new Error('No debe crearse canvas para una imagen sobredimensionada')}}
 });
 vm.runInContext(implementation+String.fromCharCode(10)+'globalThis.loadPhoto=loadVehiclePhoto;',context);
 context.loadPhoto({type:'image/jpeg',size:128});
 assert.equal(events.length,3,'Debe leer la imagen y detenerse en la comprobación de resolución');
 assert.match(String(events[2]),/25 megapíxeles/i);
 console.log('OK: loadVehiclePhoto rechaza imágenes de más de 25 megapíxeles antes de crear el canvas.');
}


// saveD de producción: rechaza archivos vacíos antes de escribir en IndexedDB.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('async function saveD(id){');
 const end=source.indexOf('\nasync function delD',start);
 const implementation=source.slice(start,end);
 const events=[];
 const selectors={
  '#df':{files:[{name:'vacio.pdf',size:0,type:'application/pdf'}]},
  '#dk':{value:'Documento'},
  '#dd':{value:'2026-12-08'},
  '#dx':{value:''},
  '#dr':{value:''},
  '#dn':{value:''}
 };
 const context=vm.createContext({
  Blob,Array,Date,String,Number,Math,
  $:selector=>selectors[selector],
  toast:message=>events.push(message),
  writeFilesAtomically:async operation=>events.push(operation),
  attachmentMime:()=> 'application/pdf'
 });
 vm.runInContext(implementation+'\nglobalThis.runSave=saveD;',context);
 await context.runSave('vehicle-1');
 assert.equal(events.length,1,'Debe detenerse antes de escribir el archivo vacío');
 assert.match(String(events[0]),/archivos vacíos/i,'Debe explicar por qué se rechaza');
 console.log('OK: saveD real rechaza adjuntos vacíos antes de tocar IndexedDB.');
}


// delD de producción: un rollback fallido debe restaurar también los recordatorios en memoria.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('async function delD(fileId,vehicleId){');
 const end=source.indexOf('\nasync function delV',start);
 assert.ok(start>=0&&end>start,'Debe localizarse delD de producción');
 const implementation=source.slice(start,end);
 const events=[];
 const file={id:'doc-1',v:'vehicle-1',name:'permiso.pdf',blob:new Blob(['PDF'],{type:'application/pdf'})};
 const originalReminder={id:'rem-1',sourceDocId:'doc-1'};
 const context=vm.createContext({
  Blob,Array,Date,String,Number,Math,
  sure:()=>true,
  allFiles:async()=>[file],
  S:{m:[originalReminder]},
  writeFilesAtomically:async operation=>{
   events.push(operation);
   if(operation.deleteIds) return;
   throw new Error('Fallo simulado al recuperar adjunto');
  },
  save:()=>false,
  activateDataRecoveryProtection:reason=>events.push({protected:reason}),
  toast:message=>events.push(message),
  viewVehicle:()=>events.push('view')
 });
 vm.runInContext(implementation+'\nglobalThis.runDelete=delD;',context);
 await context.runDelete('doc-1','vehicle-1');
 assert.equal(context.S.m.length,1,'Los recordatorios anteriores deben restaurarse en memoria');
 assert.equal(context.S.m[0].id,'rem-1','Debe conservarse el recordatorio original');
 assert.ok(events.some(x=>x&&x.deleteIds),'Debe eliminar primero el adjunto');
 assert.ok(events.some(x=>x&&x.put),'Debe intentar recuperar el adjunto');
 assert.ok(events.some(x=>x&&x.protected),'Si falla la recuperación debe activar protección');
 assert.ok(!events.includes('view'),'No debe refrescar la vista como si el borrado hubiese terminado');
 console.log('OK: delD real restaura recordatorios en memoria y activa protección si falla el rollback.');
}


// delV de producción: si falla el rollback de documentos, los registros en memoria vuelven al estado previo.
{
 const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
 const start=source.indexOf('async function delV(id){');
 const end=source.indexOf('\n// Importador local de historiales',start);
 assert.ok(start>=0&&end>start,'Debe localizarse delV de producción');
 const implementation=source.slice(start,end);
 const events=[];
 const vehicle={id:'vehicle-1',brand:'Ford',model:'Fusion'};
 const movement={id:'movement-1',v:'vehicle-1'};
 const reminder={id:'reminder-1',v:'vehicle-1'};
 const file={id:'doc-1',v:'vehicle-1',blob:new Blob(['PDF'],{type:'application/pdf'})};
 const context=vm.createContext({
  Blob,Array,Date,String,Number,Math,
  sure:()=>true,
  allFiles:async()=>[file],
  S:{v:[vehicle],r:[movement],k:[],m:[reminder]},
  writeFilesAtomically:async operation=>{
   events.push(operation);
   if(operation.deleteIds)return;
   throw new Error('Fallo simulado al recuperar documentos del vehículo');
  },
  save:()=>false,
  activateDataRecoveryProtection:reason=>events.push({protected:reason}),
  toast:message=>events.push(message),
  gv:'',fv:'',
  localStorage:{removeItem(){}},
  closeM:()=>events.push('close'),
  render:()=>events.push('render')
 });
 vm.runInContext(implementation+'\nglobalThis.runDeleteVehicle=delV;',context);
 await context.runDeleteVehicle('vehicle-1');
 assert.equal(context.S.v.length,1,'El vehículo debe restaurarse en memoria');
 assert.equal(context.S.r.length,1,'Los movimientos deben restaurarse en memoria');
 assert.equal(context.S.m.length,1,'Los recordatorios deben restaurarse en memoria');
 assert.ok(events.some(x=>x&&x.deleteIds),'Debe intentar retirar los adjuntos antes de eliminar el vehículo');
 assert.ok(events.some(x=>x&&x.put),'Debe intentar recuperar los adjuntos al fallar save');
 assert.ok(events.some(x=>x&&x.protected),'Si falla la recuperación debe activar protección');
 assert.ok(!events.includes('render'),'No debe redibujar como si el borrado hubiese concluido');
 console.log('OK: delV real restaura registros en memoria y activa protección si falla el rollback de adjuntos.');
}
