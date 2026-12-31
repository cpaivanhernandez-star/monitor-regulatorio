// Cotejo v0.5.3 con documentos oficiales aportados por el titular (LFD, LISR vigente, Ley Aduanera vigente).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const D = JSON.parse(readFileSync(new URL('../data/reformas.json', import.meta.url))).reformas;
const P = JSON.parse(readFileSync(new URL('../data/pendientes.json', import.meta.url))).pendientes;
const R = (id) => D.find((r) => r.id === id);

test('v0.5.3: FIS-2027-005 (LFD) verificado con vigencia del transitorio Primero y evidencia del decreto', () => {
  const r = R('FIS-2027-005');
  assert.equal(r.estado_verificacion, 'verificada');
  assert.equal(r.fecha_vigencia, '2027-01-01');
  assert.equal(r.vigencia_verificada, true);
  assert.equal(r.plazos[0].verificado, true);
  assert.equal(r.plazos[0].localizador, 'Transitorio Primero');
  assert.ok(r.evidencia.every((e) => e.fuente === 'F-DOF-5803759'));
  assert.ok(r.evidencia.some((e) => /\$1,158\.00/.test(e.afirmacion)));
  assert.ok(r.elementos_pendientes.every((e) => e.alcance !== 'sustantivo'));
});

test('v0.5.3: FIS-2027-002 (LISR) verificado; cada artículo de la ficha tiene evidencia', () => {
  const r = R('FIS-2027-002');
  assert.equal(r.estado_verificacion, 'verificada');
  for (const a of ['Art. 22', 'Art. 77', 'Art. 78', 'Art. 209', 'Art. 214', 'Artículo Segundo fr. IV', 'Artículo Segundo fr. VI', 'transitorio Único'])
    assert.ok(r.evidencia.some((e) => e.localizador.includes(a)), a);
  assert.doesNotMatch(r.acciones.join(' '), /RESICO|pagos al extranjero/, 'las acciones ya no mezclan temas de otras fichas');
});

test('v0.5.3: ADU-2026-001 completa el art. 185 pero sigue en revisión por el transitorio Segundo', () => {
  const r = R('ADU-2026-001');
  // v0.5.6: expectativa original restaurada; lo pendiente son las disposiciones de la ANAM.
  assert.equal(r.estado_verificacion, 'requiere_revision');
  assert.ok(r.evidencia.some((e) => /185/.test(e.localizador) && /50% al 100% del valor comercial/.test(e.afirmacion)));
  assert.ok(!r.elementos_pendientes.some((e) => /art\. 185/.test(e.descripcion)));
  assert.ok(r.elementos_pendientes.some((e) => e.alcance === 'sustantivo' && /transitorio Segundo/.test(e.descripcion)));
});

// v0.5.8: el análisis se completó; la expectativa original (sin_analizar) queda superada.
test('v0.5.3/v0.5.8: los estímulos del Artículo Tercero del decreto LISR se incorporan solo con registro propio y evidencia', () => {
  const e = P.find((x) => x.id === 'PEN-FIS-004');
  assert.ok(e && e.estado_publicacion === 'localizada' && e.estado_analisis === 'incorporado' && e.incorporado_en === 'FIS-2027-011');
  assert.ok(R('FIS-2027-011').evidencia.length >= 9);
});
