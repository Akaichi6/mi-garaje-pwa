import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { extname, resolve, sep, join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';

const root = resolve('.');
const chrome = process.env.CHROME_BIN;
assert.ok(chrome, 'CHROME_BIN debe apuntar al ejecutable de Chromium/Chrome');
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.png':'image/png', '.svg':'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    const file = resolve(root, '.' + pathname);
    assert.ok(file === root || file.startsWith(root + sep), 'Ruta fuera del repositorio');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream', 'cache-control':'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const address = server.address();
const url = `http://127.0.0.1:${address.port}/tests/recovery-lock-browser.html`;
const profile = await mkdtemp(join(tmpdir(), 'mi-garaje-chromium-'));
let browser;
let browserStderr='';
let socket;
let nextId = 0;
const pending = new Map();
try {
  browser = spawn(chrome, [
    '--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage',
    '--disable-background-networking','--disable-default-apps','--disable-extensions',
    '--disable-sync','--no-first-run','--remote-allow-origins=*',
    '--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'
  ], { stdio:['ignore','ignore','pipe'] });
  browser.stderr.setEncoding('utf8');
  browser.stderr.on('data',chunk=>{browserStderr=(browserStderr+chunk).slice(-6000)});
  const activePortFile = join(profile, 'DevToolsActivePort');
  let portText = '';
  for (let i=0;i<200;i++) {
    try { portText = await readFile(activePortFile,'utf8'); break; } catch {}
    if (browser.exitCode !== null) throw new Error('Chromium terminó antes de abrir DevTools (código '+browser.exitCode+'). '+browserStderr);
    await new Promise(resolveWait=>setTimeout(resolveWait,100));
  }
  assert.ok(portText, 'Chromium no publicó DevToolsActivePort tras 20 segundos. '+browserStderr);
  const port = Number(portText.split(/\r?\n/)[0]);
  const versionResponse = await fetch(`http://127.0.0.1:${port}/json/version`);
  assert.ok(versionResponse.ok, 'No se pudo consultar DevTools de Chromium');
  const version = await versionResponse.json();
  socket = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolveOpen,rejectOpen)=>{
    socket.addEventListener('open',resolveOpen,{once:true});
    socket.addEventListener('error',()=>rejectOpen(new Error('No se pudo conectar al protocolo DevTools')),{once:true});
  });
  socket.addEventListener('message',event=>{
    const message=JSON.parse(event.data);
    if(message.id&&pending.has(message.id)){
      const item=pending.get(message.id);pending.delete(message.id);
      if(message.error)item.reject(new Error(message.error.message));
      else item.resolve(message.result);
    }
  });
  const send=(method,params={},sessionId)=>new Promise((resolveCommand,rejectCommand)=>{
    const id=++nextId;pending.set(id,{resolve:resolveCommand,reject:rejectCommand});
    socket.send(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})}));
  });
  const target=await send('Target.createTarget',{url});
  const attached=await send('Target.attachToTarget',{targetId:target.targetId,flatten:true});
  const sessionId=attached.sessionId;
  const evaluate=async expression=>{
    const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true},sessionId);
    if(result.exceptionDetails)throw new Error(result.exceptionDetails.text||'Error JavaScript en Chromium');
    return result.result?.value;
  };
  let status='running', detail='';
  for(let i=0;i<300;i++){
    status=await evaluate("document.getElementById('result')?.dataset.status || 'loading'");
    if(status==='passed'||status==='failed'){
      detail=await evaluate("document.getElementById('result')?.textContent || ''");
      break;
    }
    await new Promise(resolveWait=>setTimeout(resolveWait,100));
  }
  assert.equal(status,'passed','La prueba real de navegador no terminó correctamente: '+detail);
  assert.match(detail,/BROWSER_TEST_PASS/);
  console.log('OK: Chromium real ha ejecutado los helpers de producción con IndexedDB real y ha comprobado el arranque protegido y normal de la PWA.');
  console.log('Alcance: navegador Chromium headless en CI; no sustituye la validación final en Chrome Android/Firefox del usuario.');
} finally {
  try { socket?.close(); } catch {}
  if (browser && browser.exitCode === null) {
    await new Promise(resolveExit => {
      browser.once('exit', resolveExit);
      browser.kill('SIGKILL');
    });
  }
  await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  await new Promise(resolveClose=>server.close(resolveClose));
}
