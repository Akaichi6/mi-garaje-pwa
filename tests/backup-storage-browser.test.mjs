import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium, firefox } from 'playwright';

const root=resolve('.');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8'};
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
const url=`http://127.0.0.1:${address.port}/tests/backup-storage-browser.html`;
const results=[];
async function runBrowser(name,browserType,options={}){
  const browser=await browserType.launch({headless:true,...options});
  try{
    const context=await browser.newContext();
    const page=await context.newPage();
    page.setDefaultTimeout(20000);
    await page.goto(url,{waitUntil:'load'});
    await page.waitForFunction(()=>['passed','failed'].includes(document.querySelector('#result')?.dataset.status),null,{timeout:30000});
    const result=await page.locator('#result').evaluate(el=>({status:el.dataset.status,text:el.textContent}));
    assert.equal(result.status,'passed',name+' no superó la prueba de almacenamiento: '+result.text);
    assert.match(result.text,/BROWSER_TEST_PASS/);
    results.push(name);
  }finally{await browser.close();}
}
try{
  const chromePath=process.env.CHROME_BIN;
  assert.ok(chromePath,'CHROME_BIN debe señalar el Chromium del runner');
  await runBrowser('Chromium',chromium,{executablePath:chromePath});
  await runBrowser('Firefox',firefox);
  console.log('OK: IndexedDB conserva CryptoKey no exportables y OPFS conserva archivos en Chromium y Firefox.');
  console.log('Alcance: perfil temporal aislado de CI; no se han usado ni modificado datos reales del garaje.');
}finally{
  await new Promise(resolveClose=>server.close(resolveClose));
}
