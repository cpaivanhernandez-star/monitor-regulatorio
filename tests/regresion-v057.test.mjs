// v0.5.7: ISR de nómina 2027 (Anexo 8 RMF 2027) y subsidio para el empleo (DOF 28/12/2026, 5809124).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parametrosSimulador, simISRNomina } from '../js/calc.js';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const pm = new Map(J('parametros').parametros.map((p) => [p.id, p]));
const f = parametrosSimulador(pm).isr;
const s = (o) => simISRNomina({ mes: 'enero', periodo: 'mensual', base: 0, ...o }, f);
const cerca = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
test('v0.5.7: tarifas con 11 tramos por periodo, contiguos y con cuota fija congruente con el tramo anterior', () => {
  for (const per of ['7', '10', '15', 'mensual']) {
    const t = f.tarifas.filter((x) => x.periodo === per);
    assert.equal(t.length, 11); assert.equal(t[0].limite_inferior, 0.01); assert.equal(t[10].limite_superior, null);
    assert.deepEqual(t.map((x) => x.porcentaje), [1.92, 6.4, 10.88, 16, 17.92, 21.36, 23.52, 30, 32, 34, 35]);
    for (let i = 1; i < 11; i++) cerca(t[i].cuota_fija, t[i - 1].cuota_fija + (t[i - 1].limite_superior - t[i - 1].limite_inferior) * t[i - 1].porcentaje / 100, per === 'mensual' ? 0.05 : 0.2);
  }
});
test('v0.5.7: enero mensual — subsidio de 635.50 (17.82% de la UMA 2026) contra el ISR', () => {
  const r = s({ base: 12000 });
  cerca(r.isr, 946.62); cerca(r.subsidio, 635.5); cerca(r.retencion, 311.12); assert.equal(r.umaSupuesta, false);
});
test('v0.5.7: frontera del límite de ingresos 12,699.39 / 12,699.40', () => {
  cerca(s({ base: 12699.39 }).subsidio, 635.5); assert.equal(s({ base: 12699.4 }).subsidio, 0); assert.equal(s({ base: 12699.4 }).retencion, s({ base: 12699.4 }).isr);
});
test('v0.5.7: fronteras de tramo mensual y retención nunca negativa', () => {
  assert.equal(s({ base: 844.59 }).tramo.porcentaje, 1.92); assert.equal(s({ base: 844.6 }).tramo.porcentaje, 6.4);
  assert.equal(s({ base: 5000 }).retencion, 0); assert.equal(s({ base: 0 }).retencion, 0); assert.equal(s({ base: 0 }).subsidio, 0);
  cerca(s({ base: 500000 }).isr, 159513.84);
});
test('v0.5.7: periodos menores a un mes — ÷ 30.4 × días y derecho según el ingreso del mes', () => {
  const r = s({ periodo: '15', base: 6000, ingresoMes: 12000 });
  cerca(r.subsidio, 313.57); cerca(r.isr, 475.71); cerca(r.retencion, 162.14);
  assert.equal(s({ periodo: '15', base: 6000, ingresoMes: 13000 }).subsidio, 0);
  assert.equal(s({ periodo: '15', base: 6000 }).ok, false); assert.equal(s({ periodo: '15', base: 6000, ingresoMes: 5000 }).ok, false);
  cerca(s({ periodo: '7', base: 2500, ingresoMes: 10000 }).subsidio, 146.33); cerca(s({ periodo: '10', base: 4000, ingresoMes: 12000 }).subsidio, 209.05);
});
test('v0.5.7: desde febrero usa 17.13% y exige la UMA 2027 capturada; no reutiliza la de 2026', () => {
  assert.equal(s({ mes: 'feb-dic', base: 12000 }).ok, false);
  const r = s({ mes: 'feb-dic', base: 12000, uma: '3,700' }); assert.equal(r.pct, 17.13); cerca(r.subsidio, 633.81); assert.equal(r.umaSupuesta, true);
  assert.equal(pm.get('P-UMA-2027').valor, null);
});
test('v0.5.7: entradas inválidas', () => {
  for (const o of [{ base: '' }, { base: -1 }, { base: 'x' }, { base: 1, mes: 'marzo' }, { base: 1, periodo: '14' }]) assert.equal(s(o).ok, false, JSON.stringify(o));
});
test('v0.5.7: PEN-NOM-003 incorporado en NOM-2026-002 y textos obsoletos retirados', () => {
  const p = J('pendientes').pendientes.find((e) => e.id === 'PEN-NOM-003');
  assert.equal(p.estado_analisis, 'incorporado'); assert.equal(p.incorporado_en, 'NOM-2026-002');
  const ui = readFileSync(new URL('../js/simuladores.js', import.meta.url), 'utf8') + readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.doesNotMatch(ui, /salario mínimo 2027 no está publicado|tabla oficial en imagen|sim deshabilitado/);
});
