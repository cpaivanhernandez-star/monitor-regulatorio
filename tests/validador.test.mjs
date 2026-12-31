// Pruebas negativas del validador (QA-002, DAT-001 a DAT-006, SEG-005).
// Cada caso parte de una copia de los datos reales y le introduce un solo defecto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, cpSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validar, cargar } from '../scripts/validate-data.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const base = cargar(ROOT);
const copia = () => structuredClone(base);
const errores = (d) => validar(d, { root: ROOT, escanear: false }).errors;
const verificado = (d) => d.reformas.reformas.find((r) => r.estado_verificacion === 'verificada' && r.plazos.some((p) => p.verificado && p.fecha));
const espera = (d, re) => { const e = errores(d); assert.ok(e.some((x) => re.test(x)), `se esperaba ${re}; obtuvo:\n${e.join('\n')}`); };

test('datos reales: sin errores', () => assert.deepEqual(errores(copia()), []));

test('esquema: campo obligatorio ausente y enumeración inválida', () => {
  const d = copia(); delete d.reformas.reformas[0].titulo; espera(d, /reformas\.json/);
  const d2 = copia(); d2.reformas.reformas[0].aplicabilidad[0].tipo = 'probable'; espera(d2, /reformas\.json/);
});
test('DAT-006: fechas imposibles y posteriores al corte', () => {
  const d = copia(); d.reformas.reformas[0].fecha_publicacion = '2026-02-30'; espera(d, /Fecha inválida/);
  // v0.3.0: la verificación se limita por la fecha de cotejo y la publicación por el corte normativo; se prueban ambas.
  const d2 = copia(); d2.reformas.reformas[0].fecha_ultima_verificacion = '2099-01-01'; espera(d2, /posterior a la fecha de cotejo/);
  // v0.5.4: fechas relativas al corte vigente (día siguiente / día anterior), para que el caso frontera no dependa de un corte fijo.
  const dia = (s, n) => { const x = new Date(s + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const d2b = copia(); d2b.reformas.reformas[0].fecha_publicacion = dia(d2b.reformas.fecha_corte, 1); espera(d2b, /posterior a la fecha de corte/);
  const d2c = copia(); d2c.reformas.fecha_cotejo = dia(d2c.reformas.fecha_corte, -1); espera(d2c, /fecha_cotejo inválida o anterior al corte/);
  const d3 = copia(); const r = verificado(d3); r.plazos.find((p) => p.fecha).fecha = '2027-13-01'; espera(d3, /fecha inválida/);
});
test('referencias: fuente, perfil y supuesto inexistentes', () => {
  const d = copia(); d.reformas.reformas[0].fuentes.push('F-NO-EXISTE'); espera(d, /fuente inexistente/);
  const d2 = copia(); d2.reformas.reformas[0].aplicabilidad[0].perfil = 'perfil_fantasma'; espera(d2, /perfil inexistente/);
  const d3 = copia(); d3.reformas.reformas[0].aplicabilidad[0].supuestos = ['supuesto_fantasma']; espera(d3, /supuesto inexistente/);
});
test('DAT-003: fuente oficial con dominio no oficial; URL con credenciales o http', () => {
  const d = copia(); const f = d.fuentes.fuentes.find((x) => x.alcance_probatorio.startsWith('oficial')); f.url = 'https://ejemplo-no-oficial.com/doc'; espera(d, /dominio no reconocido/);
  const d2 = copia(); d2.fuentes.fuentes[0].url = 'https://usuario:clave' + '@www.dof.gob.mx/'; espera(d2, /URL no permitida/);
  const d3 = copia(); d3.fuentes.fuentes[0].url = 'http://www.dof.gob.mx/'; espera(d3, /URL no permitida|fuentes\.json/);
});
test('DAT-001: registro verificado con vigencia no verificada o con plazo sin verificar', () => {
  const d = copia(); verificado(d).vigencia_verificada = false; espera(d, /vigencia no verificada/);
  const d2 = copia(); verificado(d2).plazos.find((p) => p.fecha).verificado = false; espera(d2, /plazo sin verificar dentro de un registro verificado/);
});
test('DAT-002: plazo verificado sin localizador', () => {
  const d = copia(); verificado(d).plazos.find((p) => p.verificado).localizador = null; espera(d, /sin localizador|reformas\.json/);
});
test('DAT-005: aplicabilidad duplicada, plazo anterior a publicación e historial desordenado', () => {
  const d = copia(); const r = d.reformas.reformas[0]; r.aplicabilidad.push(structuredClone(r.aplicabilidad[0])); espera(d, /aplicabilidad duplicada/);
  const d2 = copia(); const r2 = verificado(d2); r2.plazos.find((p) => p.fecha).fecha = '2000-01-03'; espera(d2, /anterior a la publicación/);
  const d3 = copia(); const r3 = d3.reformas.reformas.find((x) => x.historial.length >= 2);
  if (r3) { r3.historial.reverse(); if (r3.historial[0].fecha !== r3.historial[1].fecha) espera(d3, /historial desordenado/); }
});
test('IDs duplicados de registros y plazos', () => {
  const d = copia(); d.reformas.reformas[1].id = d.reformas.reformas[0].id; espera(d, /ID duplicado|no corresponde/);
});
test('DAT-004: tipo de valor incoherente con la unidad; pendiente con valor inventado', () => {
  const d = copia(); const p = d.parametros.parametros.find((x) => x.unidad === 'MXN' && x.valor != null); p.valor = '50 millones'; espera(d, /exige valor numérico|parametros\.json/);
  const d2 = copia(); const t = d2.parametros.parametros.find((x) => x.unidad === 'tabla'); t.valor = 5; espera(d2, /exige una tabla|parametros\.json/);
  const d3 = copia(); const pe = d3.parametros.parametros.find((x) => x.estado === 'pendiente');
  if (pe) { pe.valor = 0; espera(d3, /pendiente con valor/); }
  const d4 = copia(); const v = d4.parametros.parametros.find((x) => x.estado === 'verificado'); v.localizador = null; espera(d4, /verificado sin localizador|parametros\.json/);
});
test('cola de pendientes: incorporado sin destino válido', () => {
  const d = copia(); const p = d.pendientes.pendientes.find((x) => x.estado_analisis !== 'incorporado'); p.estado_analisis = 'incorporado'; p.incorporado_en = 'ZZZ-2099-999'; espera(d, /incorporado sin registro destino/);
});

test('SEG-005: el escaneo detecta correos y términos privados en un repositorio de prueba', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'mrm-priv-'));
  try {
    cpSync(join(ROOT, 'schemas'), join(tmp, 'schemas'), { recursive: true });
    mkdirSync(join(tmp, 'docs'));
    writeFileSync(join(tmp, 'docs', 'nota.md'), `Contacto: persona${'@'}dominio-ficticio.mx. Cliente: Empresa Ficticia Zeta.`);
    const { errors } = validar(copia(), { root: tmp, terms: ['Empresa Ficticia Zeta'], escanear: true });
    assert.ok(errors.some((e) => /Posible correo/.test(e)));
    assert.ok(errors.some((e) => /Término privado en docs/.test(e)));
    assert.ok(!errors.some((e) => e.includes('Empresa Ficticia Zeta')), 'el reporte no repite el término privado');
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});

// ---------------- v0.3.0: reglas añadidas por la auditoría R2 ----------------
const reg = (d, id) => d.reformas.reformas.find((r) => r.id === id);
test('DAT-001 (R2): un registro verificado no puede tener un pendiente sustantivo', () => {
  const d = copia(); reg(d, 'FIS-2027-001').elementos_pendientes.push({ descripcion: 'Dato usado sin verificar', alcance: 'sustantivo' }); espera(d, /verificada con elemento pendiente sustantivo/);
});
test('DAT-001 (R2): un registro en revisión debe declarar qué elemento sustantivo falta', () => {
  // v0.4.0: PLD-2026-002 pasó a verificada (JUR-020); se usa otro registro en revisión con la misma regla.
  // v0.5.3: FIS-2027-002 pasó a verificada (cotejo con la LISR vigente); se usa ADU-2026-001, que sigue en revisión.
  // v0.5.5: ya no quedan registros en revisión; se pone uno en revisión sin pendiente sustantivo para probar la misma regla.
  const d = copia(); const r = reg(d, 'ADU-2026-001'); r.estado_verificacion = 'requiere_revision'; r.elementos_pendientes = []; espera(d, /en revisión sin declarar/);
});
test('DAT-002 (R2): verificado sin evidencia por afirmación, evidencia con fuente ajena o no oficial', () => {
  const d = copia(); reg(d, 'FIS-2027-008').evidencia = []; espera(d, /verificada sin evidencia por afirmación/);
  const d2 = copia(); reg(d2, 'FIS-2027-008').evidencia[0].fuente = 'F-BANXICO-C15-2026'; espera(d2, /evidencia con fuente ajena/);
  const d3 = copia(); const r3 = reg(d3, 'PAG-2026-001'); r3.evidencia[0].fuente = 'F-SEC-GTLAW-LEDPDE'; espera(d3, /evidencia con fuente no oficial/);
  const d4 = copia(); delete reg(d4, 'FIS-2027-008').evidencia[0].localizador; espera(d4, /reformas\.json/);
});
test('DAT-004 (R2): filas de tabla mal formadas, rangos traslapados, límites no crecientes y efecto desconocido', () => {
  const t = (id) => (d) => d.parametros.parametros.find((p) => p.id === id);
  const d = copia(); t('P-CEAV-TABLA')(d).valor[3].por_ejercicio['2027'] = '5%'; espera(d, /P-CEAV-TABLA: fila 4 mal formada/);
  const d2 = copia(); t('P-CEAV-TABLA')(d2).valor[4].desde = 2.4; espera(d2, /rangos traslapados/);
  const d3 = copia(); delete t('P-CEAV-TABLA')(d3).valor[2].por_ejercicio['2026']; espera(d3, /ejercicios distintos entre filas/);
  const d4 = copia(); t('P-RESICO-PF-ANUAL')(d4).valor[2].hasta = 100; espera(d4, /límites no crecientes/);
  const d5 = copia(); t('P-LISR-78E-CAUSALES')(d5).valor[0].efecto = 'quizas'; espera(d5, /P-LISR-78E-CAUSALES: fila 1 mal formada/);
  const d6 = copia(); t('P-LISR-78E-CAUSALES')(d6).valor.find((c) => c.efecto === 'parcial').nota = ''; espera(d6, /mal formada/);
});
test('DAT-006 (R2): fechas imposibles en historiales y fecha de corte inconsistente', () => {
  const d = copia(); reg(d, 'FIS-2027-001').historial[0].fecha = '2026-02-31'; espera(d, /historial\[0\]: fecha inválida/);
  const d2 = copia(); d2.historial.entradas[0].fecha = '2025-13-01'; espera(d2, /historial\.json\[0\]: fecha inválida/);
  const d3 = copia(); d3.fuentes.fecha_corte = '2026-12-05'; espera(d3, /fecha_corte distinta/);
  const d4 = copia(); d4.historial.entradas[0].registro = 'ZZZ-2099-999'; espera(d4, /registro inexistente/);
});
test('JUR-021 (R2): plazo con perfil inexistente, plazo de autoridad asignado a particulares y fecha derivada sin explicación', () => {
  const d = copia(); reg(d, 'PAG-2026-006').plazos[1].perfiles.push('perfil_fantasma'); espera(d, /perfil inexistente perfil_fantasma/);
  const d2 = copia(); reg(d2, 'ADU-2026-001').plazos[0].perfiles = ['internacional']; espera(d2, /plazo de autoridad no debe asignarse/);
  const d3 = copia(); const p = reg(d3, 'PAG-2026-006').plazos[0]; p.condicion = null; espera(d3, /fecha derivada sin explicación/);
  const d4 = copia(); reg(d4, 'PAG-2026-006').plazos[1].naturaleza = 'tal_vez'; espera(d4, /reformas\.json/);
});
test('SEG-005 (R2): el escaneo cubre package-lock.json, .py, .jsonl y cualquier archivo de texto', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'mrm-priv2-'));
  try {
    cpSync(join(ROOT, 'schemas'), join(tmp, 'schemas'), { recursive: true });
    mkdirSync(join(tmp, 'docs', 'evidencia'), { recursive: true });
    writeFileSync(join(tmp, 'package-lock.json'), '{"x":"Empresa Ficticia Zeta"}');
    writeFileSync(join(tmp, 'docs', 'evidencia', 'a.py'), '# Empresa Ficticia Zeta');
    writeFileSync(join(tmp, 'docs', 'evidencia', 'b.jsonl'), '{"t":"Empresa Ficticia Zeta"}');
    writeFileSync(join(tmp, 'otro.cfg'), 'Empresa Ficticia Zeta');
    const { errors } = validar(copia(), { root: tmp, terms: ['Empresa Ficticia Zeta'], escanear: true });
    for (const f of ['package-lock.json', 'a.py', 'b.jsonl', 'otro.cfg']) assert.ok(errors.some((e) => e.includes('Término privado') && e.includes(f)), f);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});
