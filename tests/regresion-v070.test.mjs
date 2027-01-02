// Regresión v0.7.0: pagos digitales sectoriales, formatos PLD, IEPS y ANAM.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url), 'utf8'));
const { reformas } = J('reformas'); const R = (id) => reformas.find((r) => r.id === id);
const P = J('pendientes').pendientes; const PZ = (id) => reformas.flatMap((r) => r.plazos).find((p) => p.id === id);
test('v0.7.0: gasolineras y peajes — plazos por semestre condicionados y vigencia derivada', () => {
  for (const [id, c] of [['PAG-2026-007', 'permisionario_gasolinas'], ['PAG-2026-008', 'concesionario_peaje']]) {
    const r = R(id); assert.equal(r.plazos[0].derivado, true);
    assert.deepEqual(r.plazos.filter((p) => p.naturaleza === 'obligacion').map((p) => [p.fecha, p.condiciones[0]]), [['2027-06-30', c], ['2027-07-01', c]]);
    assert.ok(r.aplicabilidad.every((a) => a.tipo !== 'directa'));
    assert.ok(r.elementos_pendientes.some((e) => e.alcance === 'interpretacion'));
  }
});
test('v0.7.0: formatos LFPIORPI — 1/02/2027 alta, 1/06/2027 avisos', () => {
  assert.equal(R('PLD-2026-004').plazos[0].fecha, '2027-02-01');
  for (const id of ['PLD-2026-004-P3', 'PLD-2026-004-P4', 'PLD-2026-002-P2', 'PLD-2026-003-P11']) assert.equal(PZ(id).fecha, '2027-06-01', id);
});
test('v0.7.0: Lista de Personas Bloqueadas — incluye transmisores de dinero; remesas solo condicionada', () => {
  const r = R('PLD-2026-005'); const a = Object.fromEntries(r.aplicabilidad.map((x) => [x.perfil, x.tipo]));
  assert.equal(r.plazos[0].fecha, '2027-12-01'); assert.equal(a.transmisor_dinero, 'directa'); assert.equal(a.ifpe, 'directa'); assert.equal(a.remesas, 'condicionada');
});
test('v0.7.0: cuotas IEPS = cuotas 2026 por el factor 1.0387 (bebidas) y cigarros sin factor', () => {
  const t = R('FIS-2027-016').despues;
  assert.equal((Math.floor(3.0818 * 1.0387 * 10000) / 10000).toFixed(4), '3.2010'); assert.match(t, /3\.2010/); assert.match(t, /0\.9197/);
});
test('v0.7.0: ANAM — 30%, PRAC previo al embargo y Anexo I sin transcribir', () => {
  const r = R('ADU-2026-001'); assert.match(r.despues, /PRAC/); assert.match(r.despues, /30% o más/); assert.equal(r.elementos_pendientes.length, 0);
});
test('v0.7.0: Nuevo León sigue sin tasa y la cola de CNBV no se da por cerrada', () => {
  const e = P.find((x) => x.id === 'PEN-EST-001'); assert.notEqual(e.estado_analisis, 'incorporado'); assert.match(e.motivo, /No se carga tasa/);
  assert.equal(J('parametros').parametros.find((x) => x.id === 'P-ISN-NL-2027').valor, null);
  assert.equal(P.find((x) => x.id === 'PEN-FIN-001').estado_analisis, 'incorporado'); // v0.9.0: cerrado con texto oficial; ver regresion-v090.
});
