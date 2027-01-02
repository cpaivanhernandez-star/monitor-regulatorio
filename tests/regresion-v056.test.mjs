// v0.5.6: regla 3.7.37 reformada (DOF 31/12/2026, 5809989) y RMF 2027 cotejada contra el PDF del DOF en el Portal del SAT.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const R = (id) => J('reformas').reformas.find((r) => r.id === id);
const par = Object.fromEntries(J('parametros').parametros.map((p) => [p.id, p]));
const pen = Object.fromEntries(J('pendientes').pendientes.map((e) => [e.id, e]));
test('v0.5.6: umbral vigente de 30% para actos del SAT, con la reforma del 31/12/2026 como fuente', () => {
  const r = R('ADU-2026-001');
  assert.match(r.resumen, /inferior en 30% o más/); assert.doesNotMatch(r.resumen, /inferior en 50%/);
  assert.match(r.despues, /inferior en 30% o más \(el texto original del 29\/12\/2026 decía 50%\)/);
  const e = r.evidencia.filter((x) => /3\.7\.37/.test(x.localizador));
  assert.ok(e.length >= 4 && e.every((x) => x.fuente === 'F-SIDOF-5809989'));
  assert.ok(!e.some((x) => /50%/.test(x.afirmacion)));
});
test('v0.5.6: ADU-2026-001 solo se verifica con evidencia de la ANAM (v0.7.0)', () => {
  const r = R('ADU-2026-001');
  // v0.7.0: antes se exigía la revisión; ahora, que la verificación se apoye en el Acuerdo de la ANAM.
  assert.equal(r.estado_verificacion, 'verificada');
  assert.ok(r.evidencia.filter((e) => e.fuente === 'F-SIDOF-5810082').length >= 4);
});
test('v0.5.6: FIS-2027-001 incorpora las reglas 3.9.1 a 3.9.4 y ya no espera la RMF', () => {
  const r = R('FIS-2027-001');
  for (const n of ['3.9.1', '3.9.2', '3.9.3', '3.9.4']) assert.ok(r.evidencia.some((e) => e.localizador.includes(n) && e.fuente === 'F-SIDOF-5809324'), n);
  assert.ok(!r.elementos_pendientes.some((e) => /78-F/.test(e.descripcion)));
  assert.match(r.plazos.find((p) => p.id === 'FIS-2027-001-P2').condicion, /no excede de 50 mdp.*3\.9\.3/);
});
test('v0.5.6: recargos por mora 2.07%, distintos de los de prórroga', () => {
  assert.equal(par['P-RMF-RECARGO-MORA-2027'].valor, 2.07); assert.equal(par['P-LIF-RECARGO-PRORROGA-2027'].valor, 1.38);
});
test('v0.5.6: RESICO trimestral y opción de IVA al 7% con su regla', () => {
  assert.match(R('FIS-2027-006').despues, /624,999\.99 \(2\.00%\)/);
  for (const id of ['FIS-2027-006', 'FIS-2027-007']) assert.ok(R(id).evidencia.some((e) => /3\.13\.38/.test(e.localizador)), id);
});
test('v0.5.6: la RMF queda como análisis parcial', () => {
  assert.equal(pen['PEN-FIS-001'].estado_analisis, 'incorporado'); // v0.9.0: cerrado con texto oficial; ver regresion-v090. // v0.5.7: PEN-NOM-003 pasa a incorporado; ver regresion-v057.
});
