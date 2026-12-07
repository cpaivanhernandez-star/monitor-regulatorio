// Ajv incluido en vendor/ (reproducibilidad sin red): integridad y correspondencia con la versión bloqueada.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const R = (p) => new URL(`../${p}`, import.meta.url);
test('vendor/ajv2020.mjs coincide con el SHA-256 declarado en vendor/README.md', () => {
  const declarado = readFileSync(R('vendor/README.md'), 'utf8').match(/SHA-256: `([0-9a-f]{64})`/)[1];
  assert.equal(createHash('sha256').update(readFileSync(R('vendor/ajv2020.mjs'))).digest('hex'), declarado);
});
test('la versión incluida es la misma que fija package-lock.json', () => {
  const lock = JSON.parse(readFileSync(R('package-lock.json'), 'utf8'));
  assert.equal(lock.packages['node_modules/ajv'].version, '8.20.0');
  assert.match(readFileSync(R('vendor/README.md'), 'utf8'), /Ajv 8\.20\.0/);
});
test('Ajv incluido compila y valida un esquema 2020-12', async () => {
  const { default: Ajv2020 } = await import('../vendor/ajv2020.mjs');
  const v = new Ajv2020({ strict: false }).compile({ $schema: 'https://json-schema.org/draft/2020-12/schema', type: 'object', required: ['a'], properties: { a: { type: 'number' } } });
  assert.equal(v({ a: 1 }), true); assert.equal(v({ a: 'x' }), false); assert.equal(v({}), false);
});
test('si node_modules está instalado, su ajv es la misma versión', { skip: existsSync(R('node_modules/ajv/package.json')) ? false : 'node_modules no instalado' }, () => {
  assert.equal(JSON.parse(readFileSync(R('node_modules/ajv/package.json'), 'utf8')).version, '8.20.0');
});
