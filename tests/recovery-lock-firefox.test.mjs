import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { firefox } from 'playwright';

const root=resolve('.');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    const file=resolve(root,'.'+pathname);
    assert.ok(file===root||file.startsWith(root+sep),'Ruta fuera del repositorio');
    const body=await readFile(file);
    res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream','cache-control':'no-store'});
    res.end(body);
  }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(resolveListen=>server.listen(0,'127.0.0.1',resolveListen));
const address=server.address();
let browser;
try{
  browser=await firefox.launch({headless:true});
  const context=await browser.newContext();
  const page=await context.newPage();
  page.setDefaultTimeout(20000);
  await page.goto(`http://127.0.0.1:${address.port}/tests/recovery-lock-browser.html`,{waitUntil:'load'});
  await page.waitForFunction(()=>['passed','failed'].includes(document.querySelector('#result')?.dataset.status),null,{timeout:30000});
  const result=await page.locator('#result').evaluate(el=>({status:el.dataset.status,text:el.textContent}));
  assert.equal(result.status,'passed','Firefox no superó la prueba de IndexedDB/arranque: '+result.text);
  assert.match(result.text,/BROWSER_TEST_PASS/);
  console.log('OK: Firefox headless real ha ejecutado la prueba de recuperación con IndexedDB nativo.');
  console.log('Alcance: perfil temporal aislado de CI; no sustituye la validación final en Firefox/Android del usuario.');
}finally{
  if(browser)await browser.close();
  await new Promise(resolveClose=>server.close(resolveClose));
}
