// Integración del archivo único (QA-005, SEG-006).
// 1) Siempre, sin dependencias ni red: verifica la build incluida en dist/ contra las fuentes actuales.
// 2) Solo si esbuild está instalado: reconstruye en un directorio temporal y repite las comprobaciones.
//    Sin esbuild, esa parte se marca como OMITIDA (skip) con su motivo; no se cuenta como aprobada.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verificarBuild } from '../scripts/verificar-build.mjs';

const ROOT = new URL('..', import.meta.url).pathname;

test('build incluida: corresponde a las fuentes actuales, CSP por hash, datos idénticos y autoría (sin red)', () => {
  const { errores, ok } = verificarBuild();
  assert.deepEqual(errores, []);
  assert.ok(ok.length >= 8);
});

let esbuild = true;
try { await import('esbuild'); } catch { esbuild = false; }
test('reconstrucción con esbuild en directorio temporal', { skip: esbuild ? false : 'esbuild no está instalado (requiere npm ci con acceso al registro)' }, () => {
  const tmp = mkdtempSync(join(tmpdir(), 'mrm-build-'));
  try {
    execFileSync(process.execPath, [join(ROOT, 'scripts/build-standalone.mjs')], { env: { ...process.env, OBFUSCATE: '0', MRM_OUT: join(tmp, 'monitor-regulatorio-2027.html') }, encoding: 'utf8' });
    const { errores } = verificarBuild(tmp);
    assert.deepEqual(errores, []);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});
