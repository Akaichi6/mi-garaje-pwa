import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const verifyStart=app.indexOf('async function verifyRecoveryLockAtStartup()');
const verifyEnd=app.indexOf('\nconst validStoredRecords=',verifyStart);
const lockStart=app.indexOf('async function withGarageWriteLock(operation){');
const lockEnd=app.indexOf('const save=async()=>{',lockStart);
const actionStart=app.indexOf('async function recoveryAction()');
const actionEnd=app.indexOf('\nasync function createLocalBackup',actionStart);
assert.ok(lockStart>=0&&lockEnd>lockStart,'Debe existir el bloqueo Web Locks compartido');
assert.ok(verifyStart>=0&&verifyEnd>verifyStart,'Debe existir la comprobación de arranque');
assert.ok(actionStart>=0&&actionEnd>actionStart,'Debe existir la acción guiada de recuperación');
const verifySource=app.slice(verifyStart,verifyEnd);
const lockSource=app.slice(lockStart,lockEnd);
const actionSource=app.slice(actionStart,actionEnd);

const storage=new Map([['garage',JSON.stringify({v:[{id:'partial'}],r:[],k:[],m:[]})]]);
const locks=new Map([['recovery',{id:'recovery',backupId:'preventive-001',state:'recovery-required'}]]);
let journal={id:'restore',schema:1,backupId:'preventive-001',state:'main-written'};
let fileRecords=[];
let failNextFiles=true;
const payload={v:[{id:'vehicle-1',brand:'Ford',model:'Fusion',type:'car'}],r:[],k:[],m:[],attachments:[
 {id:'doc-1',v:'vehicle-1',r:'',name:'test.pdf',kind:'Documento',date:'',expiryDate:'',note:'',data:'data:application/pdf;base64,JVBERi0xLjQK'}
]};
const nextS={v:payload.v,r:[],k:[],m:[]};
const blob={size:8,type:'application/pdf'};
const recovered={payload,nextS,attachments:[{id:'doc-1',v:'vehicle-1',r:'',name:'test.pdf',kind:'Documento',date:'',expiryDate:'',note:'',blob}]};
const context={
 Promise,Error,JSON,Date,String,Number,Array,Set,Map,
 RECOVERY_LOCK_KEY:'garage-recovery-lock',
 dataRecoveryBlocked:true,dataRecoveryReason:'Pendiente',dataRecoveryLoadValid:true,
 recoveryCandidateId:'',recoveryCandidateIds:[],recoveryPreviewReady:false,recoveryBusy:false,recoveryStatus:'',
 navigator:{locks:{request:(_name,_options,operation)=>Promise.resolve().then(operation)}},
 localStorage:{
  getItem:key=>storage.has(key)?storage.get(key):null,
  setItem:(key,value)=>storage.set(key,String(value)),
  removeItem:key=>storage.delete(key)
 },
 recoveryLockRead:async()=>locks.get('recovery')||null,
 recoveryJournalRead:async()=>journal,
 recoveryLockWrite:async record=>locks.set(record.id,record),
 recoveryLockDelete:async()=>locks.delete('recovery'),
 recoveryJournalDelete:async()=>{journal=null},
 clearRecoveryLockStores:async()=>{locks.delete('recovery');storage.delete('garage-recovery-lock');return true},
 writeRecoveryJournal:async(id,state,details={})=>{journal={id:'restore',schema:1,backupId:id,state,...details};return journal},
 setRecoveryLock:async(reason,state,meta={})=>{const record={id:'recovery',reason,state,backupId:meta.backupId};locks.set('recovery',record);storage.set('garage-recovery-lock',JSON.stringify(record));return true},
 loadRecoveryPayloadById:async id=>{assert.equal(id,'preventive-001');return recovered},
 recoverySummary:payload=>'Vehículos: '+payload.v.length+' · Documentos: '+(payload.attachments||[]).length,
 recoveryDigestText:async value=>'sha256:'+String(value).length,
 replaceFilesAtomically:async records=>{if(failNextFiles){failNextFiles=false;throw new Error('simulated interruption during files replacement')}fileRecords=records},
 allFiles:async()=>fileRecords,
 recoveryBlobsMatch:async()=>true,
 activateDataRecoveryProtection:async reason=>{
  context.dataRecoveryBlocked=true;context.dataRecoveryReason=reason;
  const record={id:'recovery',state:'recovery-required',backupId:journal&&journal.backupId};
  locks.set('recovery',record);storage.set('garage-recovery-lock',JSON.stringify(record));
 },
 notifyReminderChange:()=>{},render:()=>{},toast:()=>{}
};
vm.runInNewContext(verifySource+'\n'+lockSource+'\n'+actionSource+'\nglobalThis.verify=verifyRecoveryLockAtStartup;globalThis.runRecovery=recoveryAction;',context);
await context.verify();
assert.equal(context.dataRecoveryBlocked,true);
assert.equal(context.recoveryCandidateId,'preventive-001','El arranque debe resolver la copia preventiva inequívoca');

// Primera pulsación: descifra, valida y prepara el resumen sin escribir ningún dato.
await context.runRecovery();
assert.equal(context.recoveryPreviewReady,true);
assert.equal(JSON.parse(storage.get('garage')).v[0].id,'partial','La vista previa no debe modificar los datos');
assert.equal(journal.state,'main-written');

// Segunda pulsación: la simulación falla al sustituir documentos; debe mantener el bloqueo y el diario.
await context.runRecovery();
assert.equal(context.dataRecoveryBlocked,true,'Un fallo durante la sustitución debe mantener la protección');
assert.ok(journal,'El diario debe conservarse tras el fallo');
assert.equal(journal.backupId,'preventive-001');
assert.equal(JSON.parse(storage.get('garage')).v[0].id,'vehicle-1','El estado principal puede haber cambiado y debe seguir protegido');

// Simular un nuevo arranque. Debe recuperar la referencia y permitir reintentar la misma operación.
context.recoveryCandidateId='';context.recoveryCandidateIds=[];context.recoveryPreviewReady=false;context.recoveryBusy=false;
await context.verify();
assert.equal(context.recoveryCandidateId,'preventive-001','El nuevo arranque debe recuperar el ID desde el diario');
await context.runRecovery();
assert.equal(context.recoveryPreviewReady,true);
await context.runRecovery();
assert.equal(context.dataRecoveryBlocked,false,'Solo se desbloquea tras completar la recuperación');
assert.equal(journal,null,'El diario solo se retira al final');
assert.equal(locks.has('recovery'),false);
assert.equal(storage.has('garage-recovery-lock'),false);
assert.equal(JSON.parse(storage.get('garage')).v[0].id,'vehicle-1');
assert.equal(fileRecords.length,1);
assert.equal(fileRecords[0].id,'doc-1');

// Si falla la retirada del diario después de limpiar los bloqueos, la protección debe reactivarse.
storage.set('garage',JSON.stringify({v:[{id:'partial-again'}],r:[],k:[],m:[]}));
locks.set('recovery',{id:'recovery',state:'recovery-required',backupId:'preventive-001'});
storage.set('garage-recovery-lock',JSON.stringify({id:'recovery',state:'recovery-required',backupId:'preventive-001'}));
journal={id:'restore',schema:1,backupId:'preventive-001',state:'main-written'};
fileRecords=[];
context.dataRecoveryBlocked=true;
context.recoveryCandidateId='preventive-001';
context.recoveryCandidateIds=['preventive-001'];
context.recoveryPreviewReady=true;
context.recoveryBusy=false;
context.recoveryJournalDelete=async()=>{throw new Error('simulated journal cleanup failure')};
await context.runRecovery();
assert.equal(context.dataRecoveryBlocked,true,'Un fallo al retirar el diario no debe desbloquear la aplicación');
assert.ok(journal,'El diario debe conservarse si falla su retirada');
assert.ok(locks.has('recovery'),'El bloqueo IndexedDB debe reactivarse si falla la limpieza del diario');
assert.ok(storage.has('garage-recovery-lock'),'El bloqueo local debe reactivarse si falla la limpieza del diario');

// Si hay varias copias candidatas, la acción no debe modificar ninguno de los almacenes.
const beforeAmbiguous=storage.get('garage');
context.recoveryCandidateId='';
context.recoveryCandidateIds=['copy-a','copy-b'];
context.recoveryPreviewReady=false;
await context.runRecovery();
assert.equal(storage.get('garage'),beforeAmbiguous,'La ambigüedad no debe modificar los datos principales');
assert.equal(context.dataRecoveryBlocked,true,'La ambigüedad debe mantener la protección');
assert.match(context.recoveryStatus,/varias copias candidatas/i);

console.log('OK: recuperación guiada, fallo en sustitución de documentos, reanudación tras nuevo arranque y desbloqueo solo tras completar.');
