import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const mime = {
  '.html':'text/html; charset=utf-8',
  '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8',
  '.png':'image/png',
  '.svg':'image/svg+xml',
  '.ttf':'font/ttf'
};
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = resolve(root, relative);
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403);res.end('Forbidden');return;
    }
    const body = await readFile(file);
    const ext = file.slice(file.lastIndexOf('.')).toLowerCase();
    res.writeHead(200, {'Content-Type':mime[ext]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(body);
  } catch {
    res.writeHead(404);res.end('Not found');
  }
});
await new Promise((resolveListen,reject) => {
  server.once('error',reject);
  server.listen(0,'127.0.0.1',resolveListen);
});
const address = server.address();
const errors = [];
const requests = [];
let browser;
try {
  assert.ok(process.env.CHROME_BIN, 'CI debe proporcionar el ejecutable Chromium/Chrome');
  browser = await chromium.launch({
    executablePath:process.env.CHROME_BIN,
    headless:true,
    args:['--no-sandbox','--disable-dev-shm-usage']
  });
  const page = await browser.newPage();
  page.on('pageerror',error=>errors.push(String(error)));
  page.on('request',request=>requests.push(request.url()));
  await page.goto('http://127.0.0.1:'+address.port+'/',{waitUntil:'domcontentloaded'});
  await page.waitForSelector('#m .panel',{timeout:15000});
  await page.evaluate(async()=>{await document.fonts.ready;});
  assert.ok(await page.evaluate(()=>document.fonts.check('16px Barlow')),'La fuente Barlow local debe cargarse en Chromium');
  assert.ok(await page.evaluate(()=>document.fonts.check('700 23px "Barlow Semi Condensed"')),'Barlow Semi Condensed local debe cargarse en Chromium');
  assert.ok(requests.some(url=>url.endsWith('/fonts/Barlow-Regular.ttf')),'Debe solicitarse la fuente Barlow local');
  assert.ok(requests.some(url=>url.endsWith('/fonts/BarlowSemiCondensed-Bold.ttf')),'Debe solicitarse Barlow Semi Condensed local');
  assert.ok(!requests.some(url=>/fonts\.(?:googleapis|gstatic)\.com/i.test(url)),'La PWA no debe realizar solicitudes a Google Fonts');
  assert.ok(requests.every(url=>new URL(url).origin===new URL(page.url()).origin),'La PWA no debe realizar solicitudes HTTP a terceros');

  const heading = await page.locator('header h1').innerText();
  assert.match(heading,/Mi Garaje\s+4\.7\.62 · compilación 86/);
  assert.equal(await page.locator('nav button').count(),5,'La navegación principal debe mostrar sus cinco secciones');
  assert.equal(await page.locator('#garage-runtime-error').count(),0,'No debe aparecer el panel de error de arranque');

  await page.locator('nav button[data-v="v"]').click();
  await page.getByRole('button',{name:'Añadir vehículo'}).click();
  await page.getByRole('dialog').waitFor();
  assert.equal(await page.locator('#vphotoFile').getAttribute('accept'),
    'image/png,image/jpeg,image/webp,image/gif',
    'El formulario debe publicar los formatos de foto permitidos');
  await page.getByRole('button',{name:'Cancelar'}).click();
  await page.waitForFunction(()=>!document.querySelector('#md .sh'));

  await page.waitForFunction(async()=>{
    const registration=await navigator.serviceWorker.getRegistration();
    return !!registration?.active&&!!navigator.serviceWorker.controller;
  },null,{timeout:10000});
  const cachedFonts=await page.evaluate(async()=>{
    const cache=await caches.open('mi-garaje-shell-v86');
    const keys=await cache.keys();
    return keys.filter(request=>new URL(request.url).pathname.includes('/fonts/')).length;
  });
  assert.equal(cachedFonts,6,'El Service Worker debe conservar las seis fuentes en su caché');
  await page.context().setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForSelector('#m .panel',{timeout:15000});
  await page.evaluate(async()=>{await document.fonts.ready;});
  assert.ok(await page.evaluate(()=>document.fonts.check('16px Barlow')),'Barlow debe seguir disponible sin conexión');
  assert.ok(await page.evaluate(()=>document.fonts.check('700 23px "Barlow Semi Condensed"')),'Barlow Semi Condensed debe seguir disponible sin conexión');
  await page.context().setOffline(false);
  assert.deepEqual(errors,[],'La navegación básica no debe producir excepciones JavaScript');
  console.log('OK: arranque, navegación, fuentes locales, caché de seis fuentes y recarga offline real en Chromium.');
} finally {
  if (browser) await browser.close();
  await new Promise(resolveClose=>server.close(resolveClose));
}
