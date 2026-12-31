// v0.5.5: RGCE 2027 (DOF 29/12/2026, SIDOF 5809155) cotejadas; RMF 2027 (SIDOF 5809324) localizada sin cotejo de su texto.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const J = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const R = (id) => J('reformas').reformas.find((r) => r.id === id);
const F = Object.fromEntries(J('fuentes').fuentes.map((f) => [f.id, f]));
// v0.5.6: las expectativas de 50%, ADU verificada y RMF sin cotejar quedaron superadas por la reforma del 31/12/2026 y el cotejo de la RMF; ver regresion-v056.
test('v0.5.5: la sustitución del embargo se apoya en la regla 3.7.36 de las RGCE 2027', () => {
  const r = R('ADU-2026-001');
  assert.ok(r.evidencia.some((e) => /3\.7\.36/.test(e.localizador) && e.fuente === 'F-SIDOF-5809155'));
});
test('v0.5.5: el plazo de la autoridad (31/12/2026) sigue sin asignarse al importador', () => {
  const p1 = R('ADU-2026-001').plazos.find((p) => p.id === 'ADU-2026-001-P1');
  assert.equal(p1.naturaleza, 'autoridad'); assert.deepEqual(p1.perfiles, []);
});
test('v0.5.5: la RMF 2027 está registrada con su publicación del 29/12/2026', () => {
  assert.equal(F['F-SIDOF-5809324'].fecha_publicacion, '2026-12-29');
});
