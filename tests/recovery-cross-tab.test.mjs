import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const saveStart=app.indexOf('const save=async()=>{');
const saveEnd=app.indexOf(';\nasync function activateDataRecoveryProtection',saveStart)+1;
const blockStart=app.indexOf('function blockForConcurrentRecovery()');
const blockEnd=app.indexOf('\nfunction dateDues',blockStart);
assert.ok(saveStart>=0&&saveEnd>saveStart,'Debe localizarse save() de producción');
assert.ok(blockStart>=0&&blockEnd>blockStart,'Debe localizarse el bloqueo entre pestañas de producción');
const lockStart=app.indexOf('async function withGarageWriteLock(operation){');
const lockEnd=saveStart;
assert.ok(lockStart>=0&&lockEnd>lockStart,'Debe localizarse el bloqueo Web Locks de producción');
const lockSource=app.slice(lockStart,lockEnd);
const saveSource=app.slice(saveStart,saveEnd);
const blockSource=app.slice(blockStart,blockEnd);

function makeContext({marker=null,readFails=false}={}){
 const values=new Map([['garage',JSON.stringify({v:[{id:'stored'}],r:[],k:[],m:[]})]]);
 const writes=[];
 let renders=0;
 const storage={
  getItem(key){if(readFails)throw new Error('storage unavailable');return values.has(key)?values.get(key):null},
  setItem(key,value){writes.push([key,String(value)]);values.set(key,String(value))},
  removeItem(key){values.delete(key)}
 };
 if(marker!==null)values.set('garage-recovery-lock',marker);
 const context={
  Promise,JSON,Error,String,
  navigator:{locks:{request:(_name,_options,operation)=>Promise.resolve().then(operation)}},
  RECOVERY_LOCK_KEY:'garage-recovery-lock',
  dataRecoveryBlocked:false,dataRecoveryReason:'',
  recoveryPreviewReady:true,
  persistedStateSnapshot:values.get('garage'),
  S:{v:[{id:'new'}],r:[],k:[],m:[]},
  localStorage:storage,
  render(){renders++},
  toast(){},
  window:{addEventListener(){}}
 };
 vm.runInNewContext(blockSource+'\n'+lockSource+'\n'+saveSource+'\nglobalThis.runSave=save;globalThis.block=blockForConcurrentRecovery;',context);
 return {context,values,writes,get renders(){return renders}};
}

// Una sesión antigua no puede sobrescribir los datos si otra pestaña ha activado el bloqueo.
{
 const t=makeContext({marker:JSON.stringify({id:'recovery',state:'restore-in-progress'})});
 const before=t.values.get('garage');
 assert.equal(await t.context.runSave(),false);
 assert.equal(t.context.dataRecoveryBlocked,true);
 assert.match(t.context.dataRecoveryReason,/Otra pestaña/i);
 assert.equal(t.values.get('garage'),before,'El almacenamiento principal debe permanecer intacto');
 assert.equal(t.writes.length,0,'No debe ejecutarse ninguna escritura');
 assert.ok(t.renders>0,'La sesión debe mostrar la pantalla de protección');
}

// Si no hay marcador, el guardado normal continúa funcionando.
{
 const t=makeContext();
 assert.equal(await t.context.runSave(),true);
 assert.equal(JSON.parse(t.values.get('garage')).v[0].id,'new');
 assert.equal(t.context.dataRecoveryBlocked,false);
}

// Si otra pestaña cambia garage sin marcador (por ejemplo, un guardado normal), esta sesión antigua no debe sobrescribirlo.
{
 const t=makeContext();
 const external=JSON.stringify({v:[{id:'updated-in-other-tab'}],r:[],k:[],m:[]});
 t.values.set('garage',external);
 assert.equal(await t.context.runSave(),false);
 assert.equal(t.context.dataRecoveryBlocked,true);
 assert.match(t.context.dataRecoveryReason,/han cambiado/i);
 assert.equal(t.values.get('garage'),external,'No debe sobrescribirse el estado escrito por otra pestaña');
 assert.equal(t.writes.length,0);
}

// Si no se puede consultar el marcador, el guardado falla de forma cerrada.
{
 const t=makeContext({readFails:true});
 assert.equal(await t.context.runSave(),false);
 assert.equal(t.context.dataRecoveryBlocked,true);
 assert.match(t.context.dataRecoveryReason,/comprobar la integridad/i);
 assert.equal(t.writes.length,0);
}

// La notificación storage de otra pestaña bloquea la sesión y nunca la desbloquea automáticamente.
{
 let listener=null;
 const t=makeContext();
 t.context.window.addEventListener=(name,fn)=>{if(name==='storage')listener=fn};
 vm.runInNewContext(blockSource+'\nglobalThis.install=()=>{};',t.context);
 assert.equal(typeof listener,'function','Debe registrarse el evento storage');
 listener({key:'garage-recovery-lock',newValue:'{}'});
 assert.equal(t.context.dataRecoveryBlocked,true);
 assert.match(t.context.dataRecoveryReason,/Otra pestaña/i);
 listener({key:'garage-recovery-lock',newValue:null});
 assert.equal(t.context.dataRecoveryBlocked,true,'La retirada del marcador no debe desbloquear una sesión con estado antiguo');
}

console.log('OK: guardado entre pestañas, detección storage y bloqueo fail-closed con funciones reales de producción.');
