import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const start = app.indexOf('async function unzipText(file,wanted){');
const end = app.indexOf('\nfunction xmlParagraphs', start);
assert.ok(start >= 0 && end > start, 'Debe localizarse el lector ZIP real');

const context = vm.createContext({ Blob, TextDecoder, Uint8Array, DataView, window: {} });
vm.runInContext(app.slice(start, end) + '\nglobalThis.unzip=unzipText;', context);

function makeZip({name='word/document.xml', data='contenido', method=0, declaredSize, localOffset=0}={}) {
  const nameBytes = new TextEncoder().encode(name);
  const dataBytes = new TextEncoder().encode(data);
  const size = declaredSize ?? dataBytes.length;
  const local = new Uint8Array(30 + nameBytes.length + dataBytes.length);
  const lv = new DataView(local.buffer);
  lv.setUint32(0, 0x04034b50, true);
  lv.setUint16(4, 20, true);
  lv.setUint16(8, method, true);
  lv.setUint32(18, dataBytes.length, true);
  lv.setUint32(22, size, true);
  lv.setUint16(26, nameBytes.length, true);
  local.set(nameBytes, 30);
  local.set(dataBytes, 30 + nameBytes.length);

  const centralOffset = local.length;
  const central = new Uint8Array(46 + nameBytes.length);
  const cv = new DataView(central.buffer);
  cv.setUint32(0, 0x02014b50, true);
  cv.setUint16(4, 20, true);
  cv.setUint16(6, 20, true);
  cv.setUint16(10, method, true);
  cv.setUint32(20, dataBytes.length, true);
  cv.setUint32(24, size, true);
  cv.setUint16(28, nameBytes.length, true);
  cv.setUint32(42, localOffset, true);
  central.set(nameBytes, 46);

  const eocdOffset = centralOffset + central.length;
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, 1, true);
  ev.setUint16(10, 1, true);
  ev.setUint32(12, central.length, true);
  ev.setUint32(16, centralOffset, true);

  const all = new Uint8Array(eocdOffset + eocd.length);
  all.set(local, 0);
  all.set(central, centralOffset);
  all.set(eocd, eocdOffset);
  return all;
}
const asFile = bytes => ({size:bytes.byteLength,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)});

const valid = makeZip({data:'<w:document>OK</w:document>'});
assert.equal(await context.unzip(asFile(valid),'word/document.xml'),'<w:document>OK</w:document>');

const oversized = makeZip({data:'x',declaredSize:30*1024*1024+1});
await assert.rejects(() => context.unzip(asFile(oversized),'word/document.xml'),/límites de seguridad/i,
  'Debe rechazar una entrada cuyo tamaño declarado supera 30 MiB');

let cancelled = false, released = false;
const fakeReader = {
  read: async () => ({done:false,value:new Uint8Array(11)}),
  cancel: async () => {cancelled = true},
  releaseLock: () => {released = true}
};
class FakeBlob {
  constructor(parts) { this.parts = parts; }
  stream() { return {pipeThrough:() => ({getReader:() => fakeReader})}; }
}
class FakeDecompressionStream { constructor(format) { assert.equal(format,'deflate-raw'); } }
const compressedContext = vm.createContext({
  Blob:FakeBlob,TextDecoder,Uint8Array,DataView,DecompressionStream:FakeDecompressionStream,
  window:{DecompressionStream:FakeDecompressionStream}
});
vm.runInContext(app.slice(start,end) + String.fromCharCode(10) + 'globalThis.unzip=unzipText;', compressedContext);
const compressed = makeZip({data:'x',method:8,declaredSize:10});
await assert.rejects(() => compressedContext.unzip(asFile(compressed),'word/document.xml'),
  /descomprimido supera los límites declarados/i,
  'Debe detener la descompresión si los bytes superan el tamaño declarado');
assert.equal(cancelled,true,'Debe cancelar el stream al detectar exceso de bytes');
assert.equal(released,true,'Debe liberar el reader incluso al cancelar');

const wrongSize = makeZip({data:'abc',declaredSize:4});
await assert.rejects(() => context.unzip(asFile(wrongSize),'word/document.xml'),/Tamaño del contenido ZIP no válido/i,
  'Debe comprobar que el tamaño real coincide con el declarado en entradas sin compresión');

const badOffset = makeZip({data:'x',localOffset:999999});
await assert.rejects(() => context.unzip(asFile(badOffset),'word/document.xml'),/límites de seguridad/i,
  'Debe rechazar referencias a cabeceras locales fuera del archivo');

const tooLargeFile = {size:15*1024*1024+1,arrayBuffer:async()=>{throw new Error('No debe leerse')}};
await assert.rejects(() => context.unzip(tooLargeFile,'word/document.xml'),/15 MB/i,
  'Debe rechazar el archivo completo antes de leerlo');

const manyEntries = new Uint8Array(22);
const mv = new DataView(manyEntries.buffer);
mv.setUint32(0,0x06054b50,true);
mv.setUint16(8,10001,true);
mv.setUint16(10,10001,true);
await assert.rejects(() => context.unzip(asFile(manyEntries),'word/document.xml'),/estructura ZIP/i,
  'Debe rechazar más de 10.000 entradas');

console.log('OK: lector ZIP limita tamaño de archivo, tamaño descomprimido, cantidad de entradas y offsets; acepta DOCX/XLSX ZIP simple válido.');
