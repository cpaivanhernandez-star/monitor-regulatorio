// v0.5.4: salario mínimo 2027 publicado en el DOF el 21/12/2026 (código 5808309), cotejado contra el texto publicado.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const par = Object.fromEntries(J('parametros').parametros.map((p) => [p.id, p]));
const fue = Object.fromEntries(J('fuentes').fuentes.map((f) => [f.id, f]));
test('v0.5.4: P-SM-2027-GENERAL = 348.12 verificado con la resolución DOF 21/12/2026', () => {
  const p = par['P-SM-2027-GENERAL'];
  assert.equal(p.valor, 348.12); assert.equal(p.estado, 'verificado'); assert.equal(p.fuente, 'F-DOF-5808309'); assert.equal(p.inicio_vigencia, '2027-01-01');
});
test('v0.5.4: P-SM-2027-ZLFN = 462.91 verificado', () => {
  const p = par['P-SM-2027-ZLFN'];
  assert.equal(p.valor, 462.91); assert.equal(p.estado, 'verificado'); assert.equal(p.unidad, 'MXN/día');
});
test('v0.5.4: incrementos frontera: +10.5% general y +5.0% ZLFN sobre 2026 (redondeo a centavos)', () => {
  assert.equal(Math.round(par['P-SM-2026-GENERAL'].valor * 1.105 * 100) / 100, 348.12);
  assert.equal(Math.round(par['P-SM-2026-ZLFN'].valor * 1.05 * 100) / 100, 462.91);
});
test('v0.5.4: la fuente es texto oficial publicado con fecha 21/12/2026', () => {
  const f = fue['F-DOF-5808309'];
  assert.equal(f.alcance_probatorio, 'oficial_texto_publicado'); assert.equal(f.fecha_publicacion, '2026-12-21');
});
test('v0.5.4: PEN-NOM-001 incorporado; la RMF 2027 no se incorpora sin cotejo', () => {
  const pen = Object.fromEntries(J('pendientes').pendientes.map((e) => [e.id, e]));
  assert.equal(pen['PEN-NOM-001'].estado_analisis, 'incorporado');
  // v0.5.5: la expectativa sobre ADU-2026-001 pasa a regresion-v055 (verificada con las RGCE 2027).
  assert.equal(pen['PEN-FIS-001'].estado_analisis, 'incorporado'); // v0.9.0: cerrado con texto oficial; ver regresion-v090.
});
