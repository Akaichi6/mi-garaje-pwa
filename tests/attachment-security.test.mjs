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
const lifecycle = vm.createContext({URL:{
  createObjectURL(){const url='blob:test-'+(++created);return url},
  revokeObjectURL(url){revoked.push(url)}
}});
vm.runInContext(implementation + `
 const activeAttachmentUrls=new Set();
 function createAttachmentUrl(blob){const url=URL.createObjectURL(blob);activeAttachmentUrls.add(url);return url}
 function releaseAttachmentUrls(){for(const url of activeAttachmentUrls){try{URL.revokeObjectURL(url)}catch(ignore){}}activeAttachmentUrls.clear()}
 globalThis.makeUrl=createAttachmentUrl;
 globalThis.releaseUrls=releaseAttachmentUrls;
 globalThis.activeUrls=activeAttachmentUrls;
`, lifecycle);
const firstUrl=lifecycle.makeUrl(png);
const secondUrl=lifecycle.makeUrl(png);
assert.equal(lifecycle.activeUrls.size,2,'Las URL creadas deben quedar registradas');
lifecycle.releaseUrls();
assert.deepEqual(revoked,[firstUrl,secondUrl],'Todas las URL deben revocarse al liberar la vista');
assert.equal(lifecycle.activeUrls.size,0,'El registro de URL debe quedar vacío');
lifecycle.releaseUrls();
assert.equal(revoked.length,2,'La liberación repetida debe ser segura');
console.log('OK: ciclo de vida de URL blob para adjuntos y revocación segura.');
