// Regresión v0.6.0: regularización fiscal, retorno de recursos y cantidades del CFF 2027.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const { reformas } = JSON.parse(readFileSync(new URL('../data/reformas.json', import.meta.url), 'utf8'));
const R = (id) => reformas.find((r) => r.id === id);
test('v0.6.0: regularización — fechas por vía y todas opcionales', () => {
  const p = R('FIS-2027-013').plazos;
  assert.deepEqual(p.map((x) => x.fecha), ['2027-01-01', '2027-10-31', '2027-11-30', '2027-12-31']);
  assert.ok(p.slice(1).every((x) => x.naturaleza === 'facultad'));
  assert.match(R('FIS-2027-013').resumen, /contribución no se perdona/);
});
test('v0.6.0: retorno de recursos — 7.5%, condicionado y con avisos en 2028', () => {
  const r = R('FIS-2027-014');
  assert.match(r.resumen, /7\.5%/); assert.ok(r.aplicabilidad.every((a) => a.tipo === 'condicionada'));
  assert.ok(['2028-01-31', '2028-06-30', '2028-07-31'].every((f) => r.plazos.some((p) => p.fecha === f)));
});
test('v0.6.0: multas CFF 2027 con mínimo menor que máximo y fundamento', () => {
  const s = R('FIS-2027-015').sanciones; assert.equal(s.length, 10);
  assert.ok(s.every((x) => x.minimo < x.maximo && x.unidad === 'MXN' && /CFF/.test(x.fundamento)));
  assert.deepEqual([s.find((x) => /86-D/.test(x.fundamento)).minimo, s.find((x) => /86-D/.test(x.fundamento)).maximo], [4340, 13010]);
});
test('v0.6.0: cada registro nuevo cita ley y regla oficiales', () => {
  for (const id of ['FIS-2027-013', 'FIS-2027-014']) for (const f of ['F-CD-LIF2027', 'F-SIDOF-5809324']) assert.ok(R(id).evidencia.some((e) => e.fuente === f));
});
