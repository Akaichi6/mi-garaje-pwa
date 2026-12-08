import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { spawnSync } from 'node:child_process';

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
try {
  const result = spawnSync(chrome, [
    '--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage',
    '--disable-background-networking','--disable-default-apps','--disable-extensions','--disable-sync','--no-first-run',
    '--user-data-dir=/tmp/mi-garaje-recovery-browser-test',
    '--timeout=15000','--dump-dom',url
  ], { encoding:'utf8', timeout:35000, maxBuffer:12*1024*1024 });
  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, 0, (result.stderr || result.stdout || 'Chromium terminó con error').slice(-5000));
  assert.match(result.stdout, /BROWSER_TEST_PASS/, 'La prueba real de navegador no terminó correctamente. Salida: ' + result.stdout.slice(-6000));
  console.log('OK: Chromium real ha ejecutado los helpers de producción con IndexedDB real y ha comprobado el arranque protegido y normal de la PWA.');
  console.log('Alcance: navegador Chromium headless en CI; no sustituye la validación final en Chrome Android/Firefox del usuario.');
} finally {
  await new Promise(resolveClose => server.close(resolveClose));
}
