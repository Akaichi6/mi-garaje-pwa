import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const app=await readFile(new URL('../app.js',import.meta.url),'utf8');
const restoreStart=app.indexOf('async function restoreBackup(');
const restoreEnd=app.indexOf('\nfunction impB()',restoreStart);
const helperStart=app.indexOf('async function activateDataRecoveryProtection(');
const helperEnd=app.indexOf('\n// Archivos adjuntos',helperStart);
const verifyStart=app.indexOf('async function verifyRecoveryLockAtStartup()');
const verifyEnd=app.indexOf('\nconst validStoredRecords=',verifyStart);
assert.ok(restoreStart>=0&&restoreEnd>restoreStart);
assert.ok(helperStart>=0&&helperEnd>helperStart);
assert.ok(verifyStart>=0&&verifyEnd>verifyStart);

const values=new Map([['garage',JSON.stringify({v:[{id:'before'}],r:[],k:[],m:[]})]]);
const locks=new Map();
let journalRecord=null;
let replaceStarted;
const started=new Promise(resolve=>replaceStarted=resolve);
let neverFinish;
const interrupted=new Promise(resolve=>{neverFinish=resolve});
const storage={
 getItem:key=>values.has(key)?values.get(key):null,
 setItem:(key,value)=>values.set(key,String(value)),
 removeItem:key=>values.delete(key)
};
const context={
 Promise,Error,JSON,Date,String,navigator:{locks:{request:(_name,_options,operation)=>Promise.resolve().then(operation)}},localStorage:storage,
 RECOVERY_LOCK_KEY:'garage-recovery-lock',
 dataRecoveryBlocked:false,dataRecoveryReason:'',dataRecoveryLoadValid:true,
 S:{v:[{id:'before'}],r:[],k:[],m:[]},
 recoveryLockWrite:async record=>locks.set(record.id,record),
 recoveryLockDelete:async()=>locks.delete('recovery'),
 recoveryJournalRead:async()=>journalRecord,
 recoveryJournalDelete:async()=>{journalRecord=null;},
 writeRecoveryJournal:async(backupId,state,details={})=>{journalRecord={id:'restore',schema:1,backupId,state,...details};return journalRecord;},
 setRecoveryLock:async(reason,state,metadata={})=>{
  const record={id:'recovery',state,reason,createdAt:new Date().toISOString(),backupId:metadata&&metadata.backupId||''};
  storage.setItem('garage-recovery-lock',JSON.stringify(record));
  locks.set('recovery',record);
  return true;
 },
 clearRecoveryLockStores:async()=>{
  locks.delete('recovery');storage.removeItem('garage-recovery-lock');return true;
 },
 validBackup:()=>true,safeImage:x=>x,normalizeReminder:x=>x,
 dataToBlob:async x=>({data:x}),
 createLocalBackup:async()=>({id:'verified-preventive-copy',createdAt:'2026-12-08T00:00:00.000Z',verified:true}),
 replaceFilesAtomically:async()=>{replaceStarted();return interrupted;},
 notifyReminderChange:()=>{},closeM:()=>{},render:()=>{},toast:()=>{}
};
const lockStart=app.indexOf('async function withGarageWriteLock(operation){');
const lockEnd=app.indexOf('const save=async()=>{',lockStart);
assert.ok(lockStart>=0&&lockEnd>lockStart);
const restoreSource=app.slice(lockStart,lockEnd)+'\n'+app.slice(helperStart,helperEnd)+'\n'+app.slice(restoreStart,restoreEnd);
vm.runInNewContext(restoreSource+'\nglobalThis.runRestore=restoreBackup;',context);
const restorePromise=context.runRestore(JSON.stringify({v:[{id:'after'}],r:[],k:[],m:[],attachments:[]}),true);
await started;
assert.equal(JSON.parse(storage.getItem('garage')).v[0].id,'after','La interrupción se simula después de escribir los datos principales');
assert.ok(storage.getItem('garage-recovery-lock'),'El marcador local debe persistir durante la restauración');
assert.ok(locks.has('recovery'),'El marcador IndexedDB debe persistir durante la restauración');
assert.equal(JSON.parse(storage.getItem('garage-recovery-lock')).backupId,'verified-preventive-copy','El marcador local debe identificar la copia preventiva verificada');
assert.equal(locks.get('recovery').backupId,'verified-preventive-copy','El marcador IndexedDB debe identificar la misma copia preventiva');
assert.equal(journalRecord.state,'main-written','El diario debe registrar la escritura principal antes de sustituir documentos');
assert.equal(journalRecord.backupId,'verified-preventive-copy','El diario debe apuntar a la misma copia preventiva');

// Simular un cierre abrupto: no se ejecuta finally/rollback; una nueva instancia solo verifica los marcadores.
const boot={Promise,Error,localStorage:storage,RECOVERY_LOCK_KEY:'garage-recovery-lock',
 dataRecoveryBlocked:true,dataRecoveryReason:'',dataRecoveryLoadValid:true,
 recoveryLockRead:async()=>locks.get('recovery')||null,
 recoveryJournalRead:async()=>journalRecord};
vm.runInNewContext(app.slice(verifyStart,verifyEnd)+'\nglobalThis.verify=verifyRecoveryLockAtStartup;',boot);
await boot.verify();
assert.equal(boot.dataRecoveryBlocked,true,'El nuevo arranque debe permanecer protegido tras una restauración interrumpida');
assert.ok(boot.dataRecoveryReason);
assert.equal(JSON.parse(storage.getItem('garage')).v[0].id,'after','La verificación no debe sobrescribir los datos intermedios');
assert.ok(locks.has('recovery'),'El marcador de IndexedDB no debe retirarse automáticamente');
assert.equal(journalRecord.state,'main-written','El diario debe sobrevivir a un cierre abrupto');


// Si un fallo posterior refuerza el modo protegido, debe conservar el ID preventivo ya registrado.
const retainedStorage=new Map([['garage-recovery-lock',JSON.stringify({id:'recovery',state:'restore-in-progress',backupId:'verified-preventive-copy'})]]);
const retainedLocks=new Map([['recovery',{id:'recovery',state:'restore-in-progress',backupId:'verified-preventive-copy'}]]);
const retainedContext={
 Promise,Error,JSON,Date,String,
 RECOVERY_LOCK_KEY:'garage-recovery-lock',
 localStorage:{
  getItem:key=>retainedStorage.has(key)?retainedStorage.get(key):null,
  setItem:(key,value)=>retainedStorage.set(key,String(value))
 },
 recoveryLockRead:async()=>retainedLocks.get('recovery')||null,
 recoveryJournalRead:async()=>null,
 recoveryLockWrite:async record=>retainedLocks.set(record.id,record),
 dataRecoveryBlocked:false,dataRecoveryReason:'',
 render:()=>{}
};
vm.runInNewContext(app.slice(helperStart,helperEnd)+'\nglobalThis.protect=activateDataRecoveryProtection;',retainedContext);
await retainedContext.protect('Fallo al completar la restauración');
assert.equal(JSON.parse(retainedStorage.get('garage-recovery-lock')).backupId,'verified-preventive-copy','La protección reforzada debe conservar el ID en localStorage');
assert.equal(retainedLocks.get('recovery').backupId,'verified-preventive-copy','La protección reforzada debe conservar el ID en IndexedDB');

// Si los marcadores discrepan, no se elige arbitrariamente una copia: se conservan ambos candidatos.
retainedStorage.set('garage-recovery-lock',JSON.stringify({id:'recovery',state:'restore-in-progress',backupId:'copy-local'}));
retainedLocks.set('recovery',{id:'recovery',state:'restore-in-progress',backupId:'copy-indexeddb'});
await retainedContext.protect('Marcadores divergentes');
const conflictLocal=JSON.parse(retainedStorage.get('garage-recovery-lock'));
const conflictDb=retainedLocks.get('recovery');
assert.equal(conflictLocal.backupId,'','No debe seleccionarse una copia cuando los marcadores discrepan');
assert.deepEqual([...conflictLocal.backupIds].sort(),['copy-indexeddb','copy-local'],'Se deben conservar ambos candidatos para revisión');
assert.equal(conflictDb.backupId,'','IndexedDB tampoco debe señalar una copia arbitraria');
assert.deepEqual([...conflictDb.backupIds].sort(),['copy-indexeddb','copy-local']);
await retainedContext.protect('Segundo fallo durante la protección');
assert.deepEqual([...JSON.parse(retainedStorage.get('garage-recovery-lock')).backupIds].sort(),['copy-indexeddb','copy-local'],'Los candidatos deben sobrevivir a refuerzos sucesivos del bloqueo');
assert.deepEqual([...retainedLocks.get('recovery').backupIds].sort(),['copy-indexeddb','copy-local'],'IndexedDB debe conservar los candidatos tras refuerzos sucesivos');


// Dejar que la promesa simulada se resuelva para evitar tareas pendientes.
neverFinish();
await restorePromise;
console.log('OK: una interrupción tras escribir los datos principales conserva ambos bloqueos y el siguiente arranque permanece protegido.');
console.log('La prueba no afirma recuperación automática: verifica el cierre seguro y la preservación del estado para intervención posterior.');
