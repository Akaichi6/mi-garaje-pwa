import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const start=app.indexOf('async function diagnoseLocalBackups(){');
const end=app.indexOf('async function listLocalBackups()',start);
assert.ok(start>=0&&end>start,'Debe localizarse el diagnóstico de copias de producción');
const source=app.slice(start,end);

const entries=[
 ['backup-good.mgbak',{format:'MIGARAJE-LOCAL',version:1,id:'good'}],
 ['backup-missing.mgbak',{format:'MIGARAJE-LOCAL',version:1,id:'missing'}],
 ['backup-broken.mgbak','{'],
 ['backup-wrong.mgbak',{format:'MIGARAJE-LOCAL',version:1,id:'other'}]
];
const handles=entries.map(([name,value])=>[name,{kind:'file',getFile:async()=>({size:20,text:async()=>typeof value==='string'?value:JSON.stringify(value)})}]);
const output={textContent:'',innerHTML:''};
const context={
 document:{getElementById:()=>output},
 backupDirectory:async()=>({async *entries(){for(const entry of handles)yield entry}}),
 backupKeyListIds:async()=>['good','other','broken','orphan'],
 BACKUP_LIMITS:{envelopeBytes:1000,idChars:128},
 readLocalBackup:async handle=>{
  const file=await handle.getFile(),env=JSON.parse(await file.text());
  if(env.id==='other')throw new Error('No se encuentra la clave de esta copia en este dispositivo');
  return JSON.stringify({v:[],r:[],k:[],m:[],attachments:[]});
 },
 validBackup:()=>true,backupValidationFailure:'',
 esc:value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
};
vm.runInNewContext(source+'\nglobalThis.runDiagnostic=diagnoseLocalBackups;',context);
await context.runDiagnostic();
assert.ok(output.innerHTML.includes('4 archivo(s) de copia'));
assert.match(output.innerHTML,/Correcta/);
assert.match(output.innerHTML,/Clave ausente/);
assert.match(output.innerHTML,/nombre del archivo no coincide|Unexpected end/);
assert.match(output.innerHTML,/Claves sin archivo asociado: 1/);
assert.match(output.innerHTML,/orphan/);
assert.match(output.innerHTML,/Solo lectura/);
console.log('OK: diagnóstico identifica copia válida, clave ausente, archivo dañado y clave residual sin modificar archivos ni claves.');
