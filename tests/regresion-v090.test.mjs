// Regresión v0.9.0: cierre de temas con texto oficial disponible.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url), 'utf8'));
const { reformas } = J('reformas'); const R = (id) => reformas.find((r) => r.id === id); const P = J('pendientes').pendientes;
test('v0.9.0: la cola solo conserva lo no publicado o de pago', () => {
  assert.deepEqual(P.filter((p) => p.estado_analisis !== 'incorporado').map((p) => p.id).sort(), ['PEN-CNT-001', 'PEN-EST-001', 'PEN-NOM-002', 'PEN-NOM-004', 'PEN-PAG-002']);
  assert.ok(!P.some((p) => /No investigado/i.test(p.motivo)));
});
test('v0.9.0: fintech — R24 en 10 días hábiles y trimestrales dentro del mes siguiente', () => {
  const p = R('FIN-2018-002').plazos; assert.equal(p[0].fecha, '2027-01-15'); assert.ok(p[0].derivado);
  assert.deepEqual(p.slice(2, 6).map((x) => x.fecha), ['2027-01-31', '2027-04-30', '2027-07-31', '2027-10-31']);
  assert.match(R('FIN-2018-002').despues, /500,000 UDI.*700,000 UDI/);
});
test('v0.9.0: transmisores — registro cada tres años; la IFPE no requiere ese registro', () => {
  const r = R('FIN-2011-001'); assert.match(r.resumen, /cada tres años/); assert.equal(r.aplicabilidad.find((a) => a.perfil === 'ifpe').tipo, 'no_aplicable');
});
test('v0.9.0: antilavado — multas cotejadas y beneficiario controlador para toda sociedad mercantil', () => {
  const r = R('PLD-2025-001'); assert.deepEqual(r.sanciones.map((s) => [s.minimo, s.maximo]), [[200, 2000], [2000, 10000], [10000, 65000]]);
  assert.equal(r.aplicabilidad.find((a) => a.perfil === 'pm_general').tipo, 'directa'); assert.equal(r.elementos_pendientes.length, 0);
});
test('v0.9.0: subsidio para el empleo — el criterio se presenta como posición del SAT, no como ley', () => {
  assert.match(R('FIS-2027-018').observaciones, /no son ley/);
});
