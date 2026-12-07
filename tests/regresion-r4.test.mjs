// Regresiones de la auditoría R4 (v0.5.0). Cada prueba reproduce el caso reportado o el criterio de cierre pedido.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { urgencia, avisosUrgencia, generarICS, plazoParaPerfiles } from '../js/calc.js';

const leer = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const reformas = leer('reformas').reformas;
const perfiles = leer('perfiles');
const R = (id) => reformas.find((r) => r.id === id);
const PZ = (id) => reformas.flatMap((r) => r.plazos).find((p) => p.id === id);
const texto = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

// ---------- R4-001: todos los reportes del art. 67 ----------
test('R4-001: P10 enumera los cinco reportes del art. 67 con periodicidad y destinatarios', () => {
  const p = PZ('PAG-2026-006-P10');
  for (const c of ['I-2493', 'I-2494', 'A-2701', 'I-2491', 'I-2492']) assert.match(p.descripcion, new RegExp(c), c);
  assert.match(p.descripcion, /mensuales/);
  assert.match(p.descripcion, /trimestrales/);
  assert.equal(p.naturaleza, 'vigencia');
  assert.equal(p.fecha, '2028-01-03');
  assert.deepEqual([...p.perfiles].sort(), ['adquirente', 'agregador', 'emisor_tarjetas']);
});

test('R4-001: primeras entregas derivadas por reporte, destinatario y periodicidad', () => {
  const casos = [
    ['PAG-2026-006-P23', '2028-02-29', ['adquirente', 'agregador', 'emisor_tarjetas'], /I-2493 e I-2494/],
    ['PAG-2026-006-P24', '2028-02-29', ['adquirente', 'agregador', 'emisor_tarjetas'], /A-2701/],
    ['PAG-2026-006-P25', '2028-04-30', ['adquirente', 'agregador'], /I-2491/],
    ['PAG-2026-006-P26', '2028-04-30', ['emisor_tarjetas'], /I-2492/],
  ];
  for (const [id, fecha, perf, re] of casos) {
    const p = PZ(id);
    assert.ok(p, id);
    assert.equal(p.fecha, fecha, id);
    assert.equal(p.derivado, true, `${id} es un cómputo derivado`);
    assert.match(p.condicion, /Fecha derivada/, id);
    assert.equal(p.naturaleza, 'obligacion', id);
    assert.deepEqual([...p.perfiles].sort(), perf, id);
    assert.match(p.descripcion, re, id);
  }
  // El segundo semestre de 2027 solo se exige en I-2493 e I-2494.
  assert.match(PZ('PAG-2026-006-P23').descripcion, /segundo semestre de 2027/);
  assert.match(PZ('PAG-2026-006-P24').condicion, /no aplica a este reporte/);
  for (const id of ['PAG-2026-006-P25', 'PAG-2026-006-P26']) assert.doesNotMatch(PZ(id).descripcion, /segundo semestre/);
});

test('R4-001: un emisor no recibe el reporte trimestral de adquirentes ni a la inversa', () => {
  const r = R('PAG-2026-006');
  assert.equal(plazoParaPerfiles(PZ('PAG-2026-006-P25'), ['emisor_tarjetas'], r), false);
  assert.equal(plazoParaPerfiles(PZ('PAG-2026-006-P26'), ['adquirente'], r), false);
  assert.equal(plazoParaPerfiles(PZ('PAG-2026-006-P24'), ['titular_marca'], r), false, 'el titular de marca no presenta A-2701');
  // Emisor sin Clave de Registro pendiente: tras las entregas de febrero, su siguiente plazo del art. 67 es el trimestral.
  const u = urgencia(r, '2028-03-01', { perfiles: ['emisor_tarjetas'], supuestos: { redes_sin_clave: false } });
  assert.equal(u.plazo.id, 'PAG-2026-006-P26');
});

test('R4-001: las fechas derivadas no se exportan al ICS', () => {
  const { texto: ics } = generarICS(reformas, new Map(), '20261207T000000Z');
  for (const id of ['P23', 'P24', 'P25', 'P26']) assert.doesNotMatch(ics, new RegExp(`PAG-2026-006-${id}`), id);
});

test('R4-001: P15 conserva el alcance literal del transitorio Quinto', () => {
  const p = PZ('PAG-2026-006-P15');
  assert.match(p.descripcion, /gestiones necesarias para obtener los nuevos registros/);
  assert.match(p.condicion, /no equivale a obtener el registro/);
  assert.deepEqual(p.condiciones, ['redes_cobros_registrados']);
});

test('R4-001: evidencia por afirmación de las fracciones I y II del art. 67 y pendiente de interpretación declarado', () => {
  const r = R('PAG-2026-006');
  assert.ok(r.evidencia.some((e) => /fr\. I incisos a y b/.test(e.localizador) && /A-2701/.test(e.afirmacion)));
  assert.ok(r.evidencia.some((e) => /fr\. II/.test(e.localizador) && /I-2491/.test(e.afirmacion) && /I-2492/.test(e.afirmacion)));
  assert.ok(r.elementos_pendientes.some((e) => e.alcance === 'interpretacion' && /cuarto trimestre de 2027/.test(e.descripcion)));
});

// ---------- R4-002: obligaciones continuas antes, durante y después de su fecha inicial ----------
const continua = { id: 'X-P1', fecha: '2027-07-01', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: [], continua: true };
const unica = { id: 'X-P2', fecha: '2027-07-01', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: [], continua: false };
const reg = (p) => ({ id: 'X', plazos: [p], aplicabilidad: [{ perfil: 'pm_general', tipo: 'directa' }] });

test('R4-002: una obligación continua marcada "Hecho" sigue implementada antes, el día y después de su fecha (caso del auditor)', () => {
  for (const hoy of ['2027-02-01', '2027-07-01', '2027-07-02', '2030-01-01']) {
    const u = urgencia(reg(continua), hoy, { perfiles: ['pm_general'], cumplidos: new Set(['X-P1']) });
    assert.deepEqual(u.implementadas.map((p) => p.id), ['X-P1'], hoy);
    assert.equal(u.cumplidos.length, 0, `${hoy}: no pasa a cumplida`);
    assert.equal(u.anticipados.length, 0, hoy);
    assert.match(u.nombre, /no acredita cumplimiento permanente/, hoy);
  }
});

test('R4-002: una entrega única marcada "Hecho" es anticipada antes de su fecha y cumplida después', () => {
  const antes = urgencia(reg(unica), '2027-02-01', { perfiles: ['pm_general'], cumplidos: new Set(['X-P2']) });
  assert.deepEqual(antes.anticipados.map((p) => p.id), ['X-P2']);
  const despues = urgencia(reg(unica), '2027-07-02', { perfiles: ['pm_general'], cumplidos: new Set(['X-P2']) });
  assert.deepEqual(despues.cumplidos.map((p) => p.id), ['X-P2']);
  assert.equal(despues.implementadas.length, 0);
});

test('R4-002: los periodos y el manual de PLD se modelan como obligaciones continuas', () => {
  assert.equal(PZ('PLD-2026-003-P4').continua, true);
  const r = R('PLD-2026-003');
  const u = urgencia(r, '2027-06-01', { perfiles: ['actividad_vulnerable'], supuestos: { pld_alta_90_dias: true }, cumplidos: new Set(['PLD-2026-003-P4']) });
  assert.ok(u.implementadas.some((p) => p.id === 'PLD-2026-003-P4'));
  assert.ok(!u.cumplidos.some((p) => p.id === 'PLD-2026-003-P4'));
});

// ---------- R4-003: art. 153 sin contradicciones en la documentación activa ----------
test('R4-003: ninguna documentación activa afirma que el art. 153 fija la fecha de entero', () => {
  const activos = ['README.md', ...readdirSync(new URL('../docs/', import.meta.url)).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`), 'data/reformas.json'];
  const prohibidas = [/el retenedor entera en la fecha/i, /entera en la fecha de exigibilidad/i, /lo que ocurra primero/i];
  for (const f of activos) for (const re of prohibidas) assert.doesNotMatch(texto(f), re, `${f}: ${re}`);
  const ev = texto('docs/evidencia-juridica.md').split('\n').filter((l) => l.startsWith('| JUR-006') || l.startsWith('| R4-003'));
  assert.ok(ev.length >= 3, 'filas de JUR-006 y R4-003');
  for (const l of ev) assert.match(l, /no fija el día límite de entero/);
  assert.match(R('FIS-2027-010').despues, /no fija el día límite de entero/);
});

// ---------- R4-004: sujeto obligado del art. 41 y transitorio Tercero ----------
test('R4-004: el art. 41 del Reglamento se atribuye a las entidades colegiadas', () => {
  assert.ok(perfiles.perfiles.some((p) => p.id === 'entidad_colegiada'));
  const r = R('PLD-2026-002');
  assert.match(r.despues, /para las entidades colegiadas[^;]*\(art\. 41 fr\. III; no es una obligación general/);
  assert.doesNotMatch(r.despues, /; capacitación anual y selección de personal \(art\. 41/);
  assert.ok(r.aplicabilidad.some((a) => a.perfil === 'entidad_colegiada' && /Art\. 41/.test(a.fundamento)));
  assert.ok(r.evidencia.some((e) => /^Art\. 41/.test(e.localizador) && /entidad colegiada/.test(e.afirmacion)));
  assert.deepEqual(PZ('PLD-2026-002-P2').perfiles, ['actividad_vulnerable'], 'el aviso de 24 horas no se extiende a la entidad colegiada');
});

test('R4-004: el manual del transitorio Tercero debe existir desde el 01/03/2027; el requerimiento solo condiciona ponerlo a disposición', () => {
  const p = PZ('PLD-2026-003-P4');
  assert.equal(p.fecha, '2027-03-01');
  assert.match(p.descripcion, /a partir del 01\/03\/2027/);
  assert.match(p.descripcion, /previo requerimiento/);
  assert.match(p.condicion, /no su elaboración/);
  assert.deepEqual(p.condiciones, ['pld_alta_90_dias']);
});

// ---------- R4-005: condiciones no determinadas visibles junto al próximo vencimiento ----------
test('R4-005: con un próximo plazo, se avisa del condicionado que vence antes (caso del auditor)', () => {
  const r = R('PAG-2026-006');
  const u = urgencia(r, '2027-02-01', { perfiles: ['emisor_tarjetas'], supuestos: {} });
  assert.equal(u.estado, 'proximo');
  assert.equal(u.plazo.id, 'PAG-2026-006-P4');
  const av = avisosUrgencia(u);
  const c = av.find((a) => a.tipo === 'condicional');
  assert.ok(c, 'aviso de condicionados');
  assert.match(c.texto, /vence\(n\) antes del próximo, el primero el 2027-03-30/);
});

test('R4-005: vencidos y condicionados se muestran a la vez; sin condicionados no hay aviso', () => {
  const p1 = { id: 'Y-P1', fecha: '2027-01-10', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: [], continua: false };
  const p2 = { id: 'Y-P2', fecha: '2027-03-01', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: ['redes_sin_clave'], continua: false };
  const p3 = { id: 'Y-P3', fecha: '2027-06-01', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: [], continua: false };
  const r = { id: 'Y', plazos: [p1, p2, p3], aplicabilidad: [{ perfil: 'pm_general', tipo: 'directa' }] };
  const u = urgencia(r, '2027-02-01', { perfiles: ['pm_general'], supuestos: {} });
  assert.equal(u.estado, 'proximo_y_vencido');
  assert.deepEqual(avisosUrgencia(u).map((a) => a.tipo), ['vencido', 'condicional']);
  const u2 = urgencia(r, '2027-02-01', { perfiles: ['pm_general'], supuestos: { redes_sin_clave: false } });
  assert.deepEqual(avisosUrgencia(u2).map((a) => a.tipo), ['vencido']);
});

test('R4-005: la tabla de riesgos pinta todos los avisos del motor, no una versión abreviada', () => {
  const js = texto('js/riesgos.js');
  assert.match(js, /avisosUrgencia\(k\.urgencia\)\.map/);
  // Limitación: la prueba unitaria cubre la función que alimenta la celda; el renderizado real se evidencia en el navegador de Claude (04, 05).
  assert.match(js, /alerta-\$\{/);
});

// ---------- Revisión cruzada previa a R5 (revisor independiente de Claude) ----------
test('Revisión: ninguna documentación activa extiende el segundo semestre de 2027 a todos los reportes ni usa la redacción vaga del Quinto', () => {
  const activos = ['README.md', ...readdirSync(new URL('../docs/', import.meta.url)).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`), 'data/reformas.json'];
  const prohibidas = [/los de enero de 2028 incluyen/, /registros pendientes a más tardar el 31\/01\/2029/, /primer (mes|trimestre|periodo) completo/];
  for (const f of activos) for (const re of prohibidas) assert.doesNotMatch(texto(f), re, `${f}: ${re}`);
});

test('Revisión: FIS-2027-010 verificado no conserva la observación de que el párrafo del art. 153 no se confirmó', () => {
  const r = R('FIS-2027-010');
  assert.equal(r.estado_verificacion, 'verificada');
  assert.doesNotMatch(r.observaciones, /no se confirmó|queda en revisión/);
});

test('Revisión: una obligación continua iniciada y no confirmada está "en vigor", no "vencida"', () => {
  const r = R('PAG-2026-006');
  const u = urgencia(r, '2027-08-01', { perfiles: ['emisor_tarjetas'], supuestos: { redes_sin_clave: false } });
  assert.ok(!u.vencidos.some((p) => p.continua), 'ningún continuo en vencidos');
  assert.ok(u.enVigor.some((p) => p.id === 'PAG-2026-006-P7'));
  assert.ok(avisosUrgencia(u).some((a) => a.tipo === 'en_vigor'));
  const solo = { id: 'Z', plazos: [{ ...continua, id: 'Z-P1' }], aplicabilidad: [{ perfil: 'pm_general', tipo: 'directa' }] };
  const u2 = urgencia(solo, '2027-08-01', { perfiles: ['pm_general'] });
  assert.equal(u2.estado, 'en_vigor');
  assert.match(u2.nombre, /en vigor desde el 2027-07-01/);
});

test('Revisión: un condicionado marcado "Hecho" deja de pedir confirmación; uno ya transcurrido lo dice', () => {
  const p = { id: 'W-P1', fecha: '2027-03-01', verificado: true, naturaleza: 'obligacion', perfiles: ['pm_general'], condiciones: ['redes_sin_clave'], continua: false };
  const r = { id: 'W', plazos: [p], aplicabilidad: [{ perfil: 'pm_general', tipo: 'directa' }] };
  const hecho = urgencia(r, '2027-02-01', { perfiles: ['pm_general'], cumplidos: new Set(['W-P1']) });
  assert.equal(hecho.condicionales.length, 0);
  assert.equal(hecho.estado, 'cumplido');
  const pasado = urgencia(r, '2027-05-01', { perfiles: ['pm_general'] });
  assert.equal(pasado.estado, 'condicional');
  assert.match(pasado.nombre, /ya transcurrido \(2027-03-01\)/);
  assert.equal(avisosUrgencia(pasado).length, 0, 'sin aviso duplicado del mismo condicionado');
});

test('Revisión: la entidad colegiada tiene exposición condicionada al art. 41, no directa a toda la reforma', () => {
  const a = R('PLD-2026-002').aplicabilidad.find((x) => x.perfil === 'entidad_colegiada');
  assert.equal(a.tipo, 'condicionada');
  assert.match(a.condicion, /art\. 41/);
});
