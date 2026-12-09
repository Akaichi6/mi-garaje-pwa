import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const workflow = await readFile(new URL('../.github/workflows/validate.yml', import.meta.url), 'utf8');
const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const packageLock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));

// Every external GitHub Action must be pinned to an immutable full commit SHA.
const actionRefs = [...workflow.matchAll(/^\s*uses:\s*([^\s]+)\s*$/gm)].map(match => match[1]);
assert.ok(actionRefs.length > 0, 'El workflow debe declarar acciones externas');
for (const ref of actionRefs) {
  const match = ref.match(/^([^@]+)@([0-9a-f]{40})$/i);
  assert.ok(match, `La acción debe fijarse a un SHA completo e inmutable: ${ref}`);
}

// Keep the CI runtime and browser automation dependency explicit and non-floating.
assert.match(workflow, /^\s*node-version:\s*22\.16\.0\s*$/m, 'Node.js debe mantener una versión exacta');
assert.match(workflow, /npm ci --ignore-scripts --no-audit --no-fund/, 'CI debe instalar desde el lockfile sin ejecutar scripts de instalación');
assert.match(workflow, /npx playwright install --with-deps firefox/, 'CI debe instalar explícitamente Firefox');
assert.equal(packageJson.private, true, 'El manifiesto de herramientas CI no debe publicarse como paquete');
assert.deepEqual(Object.keys(packageJson.dependencies || {}), [], 'No se deben introducir dependencias de ejecución en la PWA');
assert.equal(packageJson.devDependencies?.playwright, '1.65.2', 'Playwright debe fijarse como dependencia exclusiva de desarrollo');
assert.equal(packageLock.lockfileVersion, 3, 'El lockfile debe usar el formato moderno de npm');
assert.equal(packageLock.packages?.['node_modules/playwright']?.version, '1.65.2', 'El lockfile debe fijar Playwright');
assert.equal(packageLock.packages?.['node_modules/playwright-core']?.version, '1.65.2', 'El lockfile debe fijar también playwright-core');
assert.match(packageLock.packages?.['node_modules/playwright']?.integrity || '', /^sha512-/, 'Playwright debe tener hash de integridad');
assert.match(packageLock.packages?.['node_modules/playwright-core']?.integrity || '', /^sha512-/, 'playwright-core debe tener hash de integridad');
assert.match(workflow, /^permissions:\s*\n\s+contents:\s*read\s*$/m, 'El workflow debe conservar permisos mínimos de solo lectura');
assert.match(workflow, /^on:\s*\n\s+push:\s*\n\s+branches:\s*\[main\]/m, 'La validación debe ejecutarse al actualizar main');

// Every test file must be part of the CI workflow, so new tests cannot silently remain local.
const testFiles = (await readdir(new URL('.', import.meta.url))).filter(name => name.endsWith('.test.mjs'));
for (const file of testFiles) {
  assert.ok(workflow.includes(`tests/${file}`), `La prueba debe estar conectada a CI: ${file}`);
}

console.log('OK: acciones fijadas por SHA, runtime explícito, permisos mínimos y cobertura de pruebas CI.');
