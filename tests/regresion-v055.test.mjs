// v0.5.5: RGCE 2027 (DOF 29/12/2026, SIDOF 5809155) cotejadas; RMF 2027 (SIDOF 5809324) localizada sin cotejo de su texto.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const R = (id) => J('reformas').reformas.find((r) => r.id === id);
const F = Object.fromEntries(J('fuentes').fuentes.map((f) => [f.id, f]));
test('v0.5.5: ADU-2026-001 verificada con las reglas 3.7.36 y 3.7.37 de las RGCE 2027', () => {
  const r = R('ADU-2026-001');
  assert.equal(r.estado_verificacion, 'verificada');
  assert.ok(r.fuentes.includes('F-SIDOF-5809155'));
  assert.ok(!r.elementos_pendientes.some((e) => e.alcance === 'sustantivo'));
  assert.ok(r.evidencia.some((e) => /3\.7\.37/.test(e.localizador) && /50 a 64/.test(e.afirmacion)));
  assert.ok(r.evidencia.some((e) => /3\.7\.36/.test(e.localizador)));
});
test('v0.5.5: el umbral para mercancías distintas de los capítulos 50 a 64 es 50% (no 30%)', () => {
  const r = R('ADU-2026-001');
  assert.match(r.despues, /inferior en 50% o más/);
  assert.doesNotMatch(r.despues + r.resumen, /30%/);
});
test('v0.5.5: el plazo de la autoridad (31/12/2026) sigue sin asignarse al importador', () => {
  const p1 = R('ADU-2026-001').plazos.find((p) => p.id === 'ADU-2026-001-P1');
  assert.equal(p1.naturaleza, 'autoridad'); assert.deepEqual(p1.perfiles, []);
});
test('v0.5.5: RMF 2027 localizada con fuente oficial de emisor, sin contenido incorporado', () => {
  const pen = Object.fromEntries(J('pendientes').pendientes.map((e) => [e.id, e]));
  assert.equal(pen['PEN-FIS-001'].estado_publicacion, 'localizada');
  assert.equal(pen['PEN-FIS-001'].estado_analisis, 'sin_analizar');
  assert.equal(F['F-SIDOF-5809324'].alcance_probatorio, 'oficial_emisor');
  assert.ok(!J('reformas').reformas.some((r) => r.evidencia.some((e) => e.fuente === 'F-SIDOF-5809324')));
});
