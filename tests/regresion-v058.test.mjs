// Regresión v0.5.8: registro electrónico de jornada, estímulos fiscales y RMF 2027 frente a RMF 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url), 'utf8'));
const { reformas } = J('reformas'); const R = (id) => reformas.find((r) => r.id === id);
const P = J('pendientes').pendientes; const S = J('perfiles').supuestos;

test('v0.5.8: calendario del registro de jornada por tamaño de empresa, condicionado con tres estados', () => {
  const pl = Object.fromEntries(R('LAB-2026-003').plazos.filter((p) => p.condiciones.length).map((p) => [p.condiciones[0], p.fecha]));
  assert.deepEqual(pl, { plantilla_251_mas: '2027-05-01', plantilla_51_250: '2029-01-01', plantilla_11_50: '2030-01-01' });
  for (const id of Object.keys(pl)) assert.equal(S.find((s) => s.id === id).default, null);
});
test('v0.5.8: las micro empresas (1 a 10) quedan exceptuadas, sin plazo propio, y la excepción no libera de la jornada', () => {
  const r = R('LAB-2026-003');
  assert.ok(r.excepciones.some((e) => /1 a 10/.test(e)));
  assert.ok(!r.plazos.some((p) => /1 a 10/.test(p.descripcion)));
  assert.match(r.resumen, /límites de jornada, descansos y horas extra siguen aplicando/);
  assert.ok(!/no se localizaron|por publicar/i.test(r.observaciones));
});
test('v0.5.8: estímulos condicionados, nunca directos; lineamientos como plazo de la autoridad', () => {
  const r = R('FIS-2027-011');
  assert.ok(r.aplicabilidad.every((a) => a.tipo === 'condicionada'));
  const l = r.plazos.find((p) => p.fecha === '2027-01-31'); assert.equal(l.naturaleza, 'autoridad');
  assert.equal(r.plazos.find((p) => p.fecha === '2030-09-30').naturaleza, 'facultad');
});
test('v0.5.8: balanza de cierre — 20 de abril general y 31 de mayo solo si dictamina', () => {
  const p = R('FIS-2027-012').plazos;
  assert.deepEqual(p.find((x) => x.fecha === '2027-04-20').condiciones, []);
  assert.deepEqual(p.find((x) => x.fecha === '2027-05-31').condiciones, ['dictamina_ef']);
});
test('v0.5.8: las cuotas del IEPS no se incorporan sin cotejo oficial y la cola declara alcance', () => {
  const e = P.find((x) => x.id === 'PEN-FIS-003'); assert.equal(e.incorporado_en, 'FIS-2027-016'); // v0.7.0: cotejado con el texto oficial (SIDOF 5808625)
  assert.ok(!J('parametros').parametros.some((x) => /IEPS/i.test(x.id)));
  assert.match(P.find((x) => x.id === 'PEN-FIS-001').motivo, /Fuera de alcance/);
});
test('v0.5.9: las Mejoras a las NIF 2027 no se dan por incorporadas con el proyecto en auscultación', () => {
  const e = P.find((x) => x.id === 'PEN-CNT-001');
  assert.equal(e.estado_analisis, 'parcial'); assert.match(e.motivo, /no es el texto definitivo/); assert.match(e.motivo, /2027 o el 1\/01\/2028/);
  assert.ok(!reformas.some((r) => r.plazos.some((p) => p.fecha === '2027-01-01' && /Mejoras a las NIF 2027/.test(p.descripcion))));
});
