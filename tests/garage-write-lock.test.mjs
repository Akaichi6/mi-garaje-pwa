import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const lockStart=app.indexOf('async function withGarageWriteLock(operation){');
const lockEnd=app.indexOf('const save=async()=>{',lockStart);
assert.ok(lockStart>=0&&lockEnd>lockStart,'Debe localizarse el bloqueo compartido de producción');
const lockSource=app.slice(lockStart,lockEnd);
const saveStart=lockEnd;
const saveEnd=app.indexOf(';\nasync function activateDataRecoveryProtection',saveStart)+1;
assert.ok(saveEnd>saveStart,'Debe localizarse save() de producción');
const saveSource=app.slice(saveStart,saveEnd);

const saveCalls=[...app.matchAll(/\bif\(!await save\(\)\)/g)];
assert.equal(saveCalls.length,13,'Las 13 rutas normales deben esperar el guardado protegido');
assert.equal((app.match(/\bif\(!save\(\)\)/g)||[]).length,0,'No deben quedar llamadas síncronas a save()');
for(const name of ['saveV','commitImport','saveR','delR','saveReminder','completeReminder','deleteReminder','saveK','kdone','delK']){
 assert.match(app,new RegExp('async function '+name+'\\('),name+' debe ser asíncrona');
}
assert.match(app,/withGarageWriteLock\(\(\)=>recoveryActionUnderLock\(\)\)/,'La recuperación guiada debe usar el mismo bloqueo');
assert.match(app,/withGarageWriteLock\(\(\)=>restoreBackupUnderLock\(txt,confirmed\)\)/,'La restauración debe usar el mismo bloqueo');

function deferred(){let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve}}
function lockManager(){
 let tail=Promise.resolve();
 return {request(_name,options,callback){
  assert.equal(options.mode,'exclusive');
  const current=tail.then(callback);
  tail=current.catch(()=>{});
  return current;
 }};
}
const locks=lockManager();
const sandbox={navigator:{locks},Promise,Error};
vm.runInNewContext(lockSource+'globalThis.runLock=withGarageWriteLock;',sandbox);
const gate=deferred();
const events=[];
let active=0,maxActive=0;
const first=sandbox.runLock(async()=>{active++;maxActive=Math.max(maxActive,active);events.push('first-start');await gate.promise;events.push('first-end');active--});
const second=sandbox.runLock(async()=>{active++;maxActive=Math.max(maxActive,active);events.push('second-start');active--;return 'second'});
await Promise.resolve();
await Promise.resolve();
assert.deepEqual(events,['first-start'],'La segunda operación debe esperar a que termine la primera');
gate.resolve();
assert.equal(await second,'second');
await first;
assert.equal(maxActive,1,'Nunca deben ejecutarse dos escrituras simultáneas');
assert.deepEqual(events,['first-start','first-end','second-start']);

const unavailable={navigator:{},Promise,Error};
vm.runInNewContext(lockSource+'globalThis.runLock=withGarageWriteLock;',unavailable);
await assert.rejects(unavailable.runLock(async()=>true),/no ofrece bloqueo seguro/,'Sin Web Locks debe fallar de forma cerrada');

console.log('OK: 13 guardados asíncronos, recuperación/restauración bajo el mismo Web Lock, exclusión mutua y fallo cerrado sin API.');
