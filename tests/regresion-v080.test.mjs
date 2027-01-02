// Regresión v0.8.0: barrido del DOF 2026 y temas que estaban sin investigar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url), 'utf8'));
const { reformas } = J('reformas'); const R = (id) => reformas.find((r) => r.id === id); const P = J('pendientes').pendientes;
test('v0.8.0: ICSOE — enero, mayo y septiembre, condicionado y con fecha declarada como derivada', () => {
  const o = R('SEG-2026-001').plazos.filter((p) => p.naturaleza === 'obligacion');
  assert.deepEqual(o.map((p) => p.fecha), ['2027-01-31', '2027-05-31', '2027-09-30']);
  assert.ok(o.every((p) => p.derivado && p.condiciones.includes('icsoe_contratos') && /fija el mes, no el día/.test(p.condicion)));
});
test('v0.8.0: precios de transferencia — 15 de mayo y 31 de diciembre; reglas 3.8.x', () => {
  const r = R('INT-2027-001'); assert.deepEqual(r.plazos.map((p) => p.fecha), ['2027-05-15', '2027-05-15', '2027-12-31']);
  assert.match(r.resumen, /no cambia el fondo/); assert.ok(r.aplicabilidad.every((a) => a.tipo === 'condicionada'));
});
test('v0.8.0: fintech — segregación solo para instituciones; el agregador no es destinatario', () => {
  const a = Object.fromEntries(R('FIN-2018-001').aplicabilidad.map((x) => [x.perfil, x.tipo]));
  assert.deepEqual(a, { ifpe: 'directa', transmisor_dinero: 'no_aplicable', agregador: 'no_aplicable' });
  assert.deepEqual(R('FIN-2026-001').plazos.map((p) => p.fecha), [null, '2027-04-12', '2027-06-12', '2027-12-13', '2027-12-14']);
});
test('v0.8.0: inversión extranjera — el monto del art. 9o. no se confunde con el de seguridad nacional', () => {
  const r = R('ECO-2026-001'); assert.match(r.despues, /distinto al de seguridad nacional/);
  assert.ok(r.elementos_pendientes.some((e) => /30 Bis/.test(e.descripcion)));
});
test('v0.8.0: cada alta tiene evidencia oficial y la cola no cierra lo que falta', () => {
  for (const id of ['SEG-2026-001', 'VIV-2025-001', 'DAT-2025-001', 'ECO-2026-001', 'FIN-2026-001', 'FIN-2018-001', 'INT-2027-001', 'FIS-2027-017', 'FIS-2026-001']) assert.ok(R(id).evidencia.length >= 4, id);
  for (const id of ['PEN-NOM-004']) assert.equal(P.find((x) => x.id === id).estado_analisis, 'parcial'); // v0.9.0: cerrado con texto oficial; ver regresion-v090.
});
