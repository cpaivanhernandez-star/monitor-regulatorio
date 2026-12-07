// Regresiones de la auditoría R5 (v0.5.1): R5-001, excepción del Anexo 1, Serie R27, para el reporte A-2701.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { urgencia, plazoParaPerfiles, estadoCondiciones, generarICS, filasChecklist } from '../js/calc.js';
import { validar, cargar } from '../scripts/validate-data.mjs';

const leer = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const reformas = leer('reformas').reformas;
const perfiles = leer('perfiles');
const R = (id) => reformas.find((r) => r.id === id);
const PZ = (id) => reformas.flatMap((r) => r.plazos).find((p) => p.id === id);
const pag = R('PAG-2026-006');
const P24 = PZ('PAG-2026-006-P24');
const SUP = 'redes_a2701_no_exceptuada';
const CINCO = [/instituciones de crédito/, /sociedades financieras populares/, /sociedades financieras de objeto múltiple entidades reguladas/, /instituciones de fondos de pago electrónico/, /sociedades cooperativas de ahorro y crédito/];

test('R5-001: P10, P24 y la evidencia nombran las cinco figuras exceptuadas del A-2701', () => {
  for (const re of CINCO) {
    assert.match(PZ('PAG-2026-006-P10').descripcion, re);
    assert.match(P24.sujetos, re);
    assert.ok(pag.evidencia.some((e) => /^Anexo 1, Serie R27/.test(e.localizador) && re.test(e.afirmacion)), String(re));
  }
  assert.match(PZ('PAG-2026-006-P10').condicion, /regulación financiera aplicable/);
  assert.match(PZ('PAG-2026-006-P10').condicion, /no alcanza a los reportes de la Serie R24/);
});

test('R5-001: la condición del A-2701 es ternaria (sí, no, no sé)', () => {
  const s = perfiles.supuestos.find((x) => x.id === SUP);
  assert.ok(s && s.tipo === 'condicion' && s.default === null);
  assert.deepEqual(P24.condiciones, [SUP]);
  assert.equal(estadoCondiciones(P24, { [SUP]: true }), 'aplica', 'sujeto no exceptuado');
  assert.equal(estadoCondiciones(P24, { [SUP]: false }), 'no_aplica', 'entidad exceptuada');
  assert.equal(estadoCondiciones(P24, {}), 'no_determinado', 'figura desconocida');
});

test('R5-001: una IFPE que también actúa como emisor no recibe el A-2701 (caso del auditor)', () => {
  assert.equal(plazoParaPerfiles(P24, ['emisor_tarjetas', 'ifpe'], pag), false);
  const u = urgencia({ ...pag, plazos: [P24] }, '2028-02-01', { perfiles: ['emisor_tarjetas', 'ifpe'] });
  assert.equal(u.estado, 'sin_plazo');
});

test('R5-001: un emisor, adquirente o agregador no exceptuado sí lo recibe; con figura desconocida queda condicionado', () => {
  for (const perf of [['emisor_tarjetas'], ['adquirente'], ['agregador']]) {
    assert.equal(plazoParaPerfiles(P24, perf, pag), true, perf.join());
    const si = urgencia({ ...pag, plazos: [P24] }, '2028-02-01', { perfiles: perf, supuestos: { [SUP]: true } });
    assert.equal(si.estado, 'proximo', perf.join());
    const nose = urgencia({ ...pag, plazos: [P24] }, '2028-02-01', { perfiles: perf });
    assert.equal(nose.estado, 'condicional', perf.join());
    const no = urgencia({ ...pag, plazos: [P24] }, '2028-02-01', { perfiles: perf, supuestos: { [SUP]: false } });
    assert.equal(no.estado, 'sin_plazo', perf.join());
  }
});

test('R5-001: la excepción no se extiende a la Serie R24 ni es una exención general', () => {
  for (const id of ['PAG-2026-006-P23', 'PAG-2026-006-P25', 'PAG-2026-006-P26']) {
    const p = PZ(id);
    assert.deepEqual(p.condiciones, [], id);
    assert.ok(!(p.perfiles_exceptuados || []).length, id);
  }
  // Una IFPE emisora sigue recibiendo I-2494 (P23) e I-2492 (P26).
  assert.equal(plazoParaPerfiles(PZ('PAG-2026-006-P23'), ['emisor_tarjetas', 'ifpe'], pag), true);
  assert.equal(plazoParaPerfiles(PZ('PAG-2026-006-P26'), ['emisor_tarjetas', 'ifpe'], pag), true);
  // Solo el A-2701 lleva la excepción en todo el dataset.
  const conExc = reformas.flatMap((r) => r.plazos).filter((p) => (p.perfiles_exceptuados || []).length || p.condiciones.includes(SUP)).map((p) => p.id);
  assert.deepEqual(conExc, ['PAG-2026-006-P24']);
});

test('R5-001: el ICS de P10 y el checklist llevan la excepción', () => {
  const { texto } = generarICS(reformas, new Map(), '20261207T000000Z');
  const ev = texto.replace(/\r\n /g, '').split('BEGIN:VEVENT').find((b) => b.includes('PAG-2026-006-P10'));
  assert.ok(ev, 'P10 en el ICS');
  assert.match(ev, /no sean instituciones de crédito/);
  assert.doesNotMatch(texto, /PAG-2026-006-P24/, 'P24 es fecha derivada y no se exporta');
  const filas = filasChecklist(reformas, {}, '2026-12-07');
  const f = filas.find((x) => JSON.stringify(x).includes('PAG-2026-006-P24') || JSON.stringify(x).includes('A-2701 (Serie R27'));
  assert.ok(f && /no exceptuados/.test(JSON.stringify(f)));
});

test('R5-001 (validador): perfil exceptuado inexistente o que también es destinatario se rechaza', () => {
  const ROOT = new URL('..', import.meta.url).pathname;
  const d = structuredClone(cargar(ROOT));
  const p = d.reformas.reformas.find((r) => r.id === 'PAG-2026-006').plazos.find((x) => x.id === 'PAG-2026-006-P24');
  p.perfiles_exceptuados = ['no_existe', 'emisor_tarjetas'];
  const errores = validar(d, { root: ROOT, escanear: false }).errors;
  assert.ok(errores.some((e) => /perfil exceptuado inexistente no_existe/.test(e)), errores.join('\n'));
  assert.ok(errores.some((e) => /emisor_tarjetas no puede ser destinatario y exceptuado/.test(e)));
});
