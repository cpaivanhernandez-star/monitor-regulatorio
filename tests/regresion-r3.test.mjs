// Regresiones de la auditoría R3 (v0.4.0). Cada prueba reproduce el caso reportado o la corrección pedida.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { urgencia, simCEAV, parametrosSimulador, estadoCondiciones, perfilesDelPlazo, plazoParaPerfiles, generarICS } from '../js/calc.js';
import { validar, cargar } from '../scripts/validate-data.mjs';

const leer = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const reformas = leer('reformas').reformas;
const pm = new Map(leer('parametros').parametros.map((p) => [p.id, p]));
const R = (id) => reformas.find((r) => r.id === id);
const PZ = (id) => reformas.flatMap((r) => r.plazos).find((p) => p.id === id);
const ROOT = new URL('..', import.meta.url).pathname;

// ---------- R3-001: condiciones por plazo ----------
test('R3-001: un plazo condicionado se evalúa como aplica / no aplica / no determinado', () => {
  const p = PZ('PAG-2026-006-P2');
  assert.deepEqual(p.condiciones, ['redes_sin_clave']);
  assert.equal(estadoCondiciones(p, {}), 'no_determinado');
  assert.equal(estadoCondiciones(p, { redes_sin_clave: null }), 'no_determinado');
  assert.equal(estadoCondiciones(p, { redes_sin_clave: true }), 'aplica');
  assert.equal(estadoCondiciones(p, { redes_sin_clave: false }), 'no_aplica');
});
test('R3-001: un participante con Clave de Registro no recibe alertas del transitorio Tercero', () => {
  const r = R('PAG-2026-006');
  const u = urgencia(r, '2027-03-01', { perfiles: ['adquirente'], supuestos: { redes_sin_clave: false } });
  const tercero = r.plazos.filter((p) => /Tercero/.test(p.fundamento)).map((p) => p.id);
  assert.ok(!tercero.includes(u.plazo.id), u.plazo.id);
  assert.ok(u.condicionales.every((p) => !tercero.includes(p.id)), 'ningún plazo del Tercero queda como condicionado');
  // v0.5.1 (R5-001): P24 (A-2701) depende ahora de la condición del Anexo 1, Serie R27. Lo probado no cambia: ningún plazo del
  // Tercero queda como condicionado; solo quedan plazos que dependen de otras condiciones (P15 y P24).
  assert.ok(u.condicionales.every((p) => ['PAG-2026-006-P15', 'PAG-2026-006-P24'].includes(p.id)), 'solo quedan P15 y P24, que dependen de otras condiciones');
});
test('R3-001: sin confirmar la condición, el plazo aparece como condicionado, no como incumplimiento', () => {
  const r = { aplicabilidad: [], plazos: [{ id: 'X-P1', fecha: '2026-10-01', verificado: true, naturaleza: 'obligacion', perfiles: [], condiciones: ['redes_sin_clave'], continua: false }] };
  const u = urgencia(r, '2026-12-06');
  assert.equal(u.estado, 'condicional'); assert.equal(u.vencidos.length, 0); assert.equal(u.condicionales.length, 1);
  assert.equal(urgencia(r, '2026-12-06', { supuestos: { redes_sin_clave: true } }).estado, 'vencido');
});
test('R3-001: perfiles vacíos ya no equivalen a "todos": se usan los perfiles directos o condicionados del registro', () => {
  const r = R('PLD-2026-002');
  const p = r.plazos.find((x) => x.perfiles.length === 0 && x.naturaleza === 'obligacion') || { ...r.plazos[0], perfiles: [] };
  // v0.5.0 (R4-004): el registro también se dirige a las entidades colegiadas (art. 41 del Reglamento); la expectativa
  // incluye ese perfil. Lo que se prueba no cambia: perfiles vacíos usan la aplicabilidad del registro, no "todos".
  assert.deepEqual([...perfilesDelPlazo(p, r)].sort(), ['actividad_vulnerable', 'entidad_colegiada']);
  assert.equal(plazoParaPerfiles(p, ['emisor_tarjetas'], r), false);
  assert.equal(plazoParaPerfiles(p, ['actividad_vulnerable'], r), true);
});
test('R3-001 / JUR-020: condiciones de los transitorios Tercero y Décimo Segundo de las Reglas LFPIORPI', () => {
  assert.deepEqual(PZ('PLD-2026-003-P4').condiciones, ['pld_alta_90_dias']);
  assert.deepEqual(PZ('PLD-2026-003-P7').condiciones, ['pld_fraccion_xvi']);
  assert.match(PZ('PLD-2026-003-P4').condicion, /No abre un nuevo plazo de 90 días/);
});

// ---------- JUR-011 (R3) ----------
test('JUR-011 (R3): el titular de marca ya no recibe la alerta de reportes del art. 67 (caso del auditor)', () => {
  const r = R('PAG-2026-006');
  const u = urgencia(r, '2027-12-01', { perfiles: ['titular_marca'], supuestos: { titular_marca_operando: true } });
  assert.notEqual(u.plazo?.id, 'PAG-2026-006-P10'); assert.notEqual(u.plazo?.id, 'PAG-2026-006-P23');
  assert.deepEqual(PZ('PAG-2026-006-P10').perfiles, ['adquirente', 'agregador', 'emisor_tarjetas']);
});
test('JUR-011 (R3): P10 es el inicio de la obligación de reportes; la primera entrega vence el 29/02/2028 (P23)', () => {
  assert.equal(PZ('PAG-2026-006-P10').naturaleza, 'vigencia');
  const p23 = PZ('PAG-2026-006-P23');
  assert.equal(p23.fecha, '2028-02-29'); assert.equal(p23.derivado, true); assert.match(p23.condicion, /último día del mes inmediato siguiente/);
  const u = urgencia(R('PAG-2026-006'), '2028-01-10', { perfiles: ['emisor_tarjetas'] });
  assert.equal(u.plazo.id, 'PAG-2026-006-P23');
});
test('JUR-011 (R3): P5 incluye darlos a conocer a las autoridades; P12 es el régimen de registro; P15 tiene destinatario y condición', () => {
  assert.match(PZ('PAG-2026-006-P5').descripcion, /darlos a conocer a las autoridades/);
  assert.match(PZ('PAG-2026-006-P12').descripcion, /registro de comisiones, tasas de descuento y otros cobros/);
  assert.deepEqual(PZ('PAG-2026-006-P15').condiciones, ['redes_cobros_registrados']);
  assert.match(PZ('PAG-2026-006-P15').descripcion, /documentación probatoria/);
  // v0.5.0 (R4-001): se declara un pendiente de interpretación sobre el art. 67 (reportes con información anterior a la
  // entrada en vigor). Lo que se prueba no cambia: ningún pendiente trata como incierto al destinatario del Quinto.
  const pend = R('PAG-2026-006').elementos_pendientes;
  assert.ok(!pend.some((e) => /Quinto/.test(e.descripcion)), 'el destinatario del Quinto ya no se trata como incertidumbre');
  assert.ok(pend.every((e) => e.alcance !== 'sustantivo'));
});
test('JUR-011 (R3): eventos para todos los participantes incluyen empresas especializadas', () => {
  for (const id of ['PAG-2026-006-P13', 'PAG-2026-006-P14']) assert.ok(PZ(id).perfiles.includes('empresa_especializada'), id);
});

// ---------- R3-003: cumplimiento anticipado ----------
test('R3-003: un plazo futuro de entrega marcado "Hecho" deja de ser el próximo (caso del auditor)', () => {
  const r = R('PAG-2026-006');
  const u = urgencia(r, '2027-02-01', { perfiles: ['adquirente'], supuestos: { redes_sin_clave: true }, cumplidos: new Set(['PAG-2026-006-P2']) });
  assert.notEqual(u.plazo.id, 'PAG-2026-006-P2');
  assert.ok(u.anticipados.some((p) => p.id === 'PAG-2026-006-P2'));
});
test('R3-003: una obligación continua marcada "Hecho" se reporta como implementada, no como cumplida y olvidada', () => {
  const r = { aplicabilidad: [], plazos: [{ id: 'X-P1', fecha: '2027-07-01', verificado: true, naturaleza: 'obligacion', perfiles: [], condiciones: [], continua: true }] };
  const u = urgencia(r, '2027-02-01', { cumplidos: new Set(['X-P1']) });
  assert.equal(u.estado, 'cumplido'); assert.equal(u.implementadas.length, 1); assert.match(u.nombre, /implementadas/);
});

// ---------- R3-002: CEAV ----------
test('R3-002: SBC entre dos rangos publicados → clasificación no determinada con ambas tasas (caso del auditor)', () => {
  const P = parametrosSimulador(pm);
  const r = simCEAV({ sbc: 200.49, uma: 100, sm: 100, anio: '2027' }, P.ceav.valor, { oficial: P.ceav.oficial });
  assert.equal(r.tablaVerificada, true); assert.equal(r.clasificacionDeterminada, false); assert.equal(r.oficial, false);
  assert.equal(r.alternativa.pct, 5.276); assert.equal(r.pct, 6.157);
  assert.ok(r.notas.some((n) => /Clasificación no determinada/.test(n)));
  const d = simCEAV({ sbc: 230, uma: 100, sm: 100, anio: '2027' }, P.ceav.valor, { oficial: true });
  assert.equal(d.clasificacionDeterminada, true); assert.equal(d.oficial, true); assert.equal(d.alternativa, null);
});

// ---------- JUR-006, R2-001, JUR-020 (R3) ----------
test('R2-001 (R3): la excepción exige el CFDI del anticipo y el de la totalidad de la operación, sin heredar el plazo del párrafo segundo', () => {
  const r = R('FIS-2027-009');
  assert.match(r.despues, /CFDI que ampare la totalidad de la operación/);
  assert.match(r.despues, /no se extiende a la excepción/);
  assert.ok(r.evidencia.some((e) => /totalidad de la operación/.test(e.afirmacion)));
});
test('JUR-020 (R3): Reglamento LFPIORPI con articulado leído y evidencia; periodos y plazo de la SHCP en las Reglas', () => {
  const r = R('PLD-2026-002');
  assert.equal(r.estado_verificacion, 'verificada'); assert.ok(r.articulos.length >= 50); assert.ok(r.evidencia.length >= 5);
  assert.equal(PZ('PLD-2026-003-P12').fecha, '2027-12-31'); assert.equal(PZ('PLD-2026-003-P13').fecha, '2028-12-31');
  assert.equal(PZ('PLD-2026-003-P14').naturaleza, 'autoridad'); assert.equal(PZ('PLD-2026-003-P2').naturaleza, 'vigencia');
});

// ---------- Validador ----------
const base = cargar(ROOT);
const errores = (d) => validar(d, { root: ROOT, escanear: false }).errors;
const espera = (d, re) => { const e = errores(d); assert.ok(e.some((x) => re.test(x)), `${re}\n${e.join('\n')}`); };
test('R3-001 (validador): condiciones inexistentes, de tipo equivocado, en plazos que no son obligación y con valor inicial', () => {
  const c = () => structuredClone(base);
  const plazo = (d, id) => d.reformas.reformas.flatMap((r) => r.plazos).find((p) => p.id === id);
  let d = c(); plazo(d, 'PAG-2026-006-P2').condiciones = ['no_existe']; espera(d, /condición inexistente/);
  d = c(); plazo(d, 'PAG-2026-006-P2').condiciones = ['usa_tarjetas']; espera(d, /no es un supuesto de tipo condición/);
  d = c(); plazo(d, 'PAG-2026-006-P1').condiciones = ['redes_sin_clave']; espera(d, /solo los plazos de obligación/);
  d = c(); d.perfiles.supuestos.find((s) => s.id === 'redes_sin_clave').default = true; espera(d, /inicia como no determinada/);
  d = c(); d.reformas.reformas[0].aplicabilidad[0].supuestos = ['redes_sin_clave']; espera(d, /es condición de plazo/);
});

// ---------- PRO-002 ----------
test('PRO-002 (R3): la build incluida es de publicación y verificar-build rechaza una build de revisión', () => {
  const html = readFileSync(join(ROOT, 'dist/monitor-regulatorio-2027.html'), 'utf8');
  assert.equal(html.includes('__MRM_REVISION__'), false);
  const tmp = mkdtempSync(join(tmpdir(), 'mrm-rev-'));
  try {
    const man = JSON.parse(readFileSync(join(ROOT, 'dist/build-manifest.json'), 'utf8'));
    const mod = html.replace('window.__MRM_PROTECT__ = true;', 'window.__MRM_PROTECT__ = true;window.__MRM_REVISION__ = true;');
    require_write(join(tmp, 'monitor-regulatorio-2027.html'), mod);
    require_write(join(tmp, 'build-manifest.json'), JSON.stringify(man));
    let salida = '';
    try { execFileSync(process.execPath, [join(ROOT, 'scripts/verificar-build.mjs'), tmp], { encoding: 'utf8', stdio: 'pipe' }); } catch (e) { salida = e.stderr; }
    assert.match(salida, /Build de REVISIÓN/);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
});
import { writeFileSync as require_write } from 'node:fs';
