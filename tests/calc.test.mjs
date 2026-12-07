// Pruebas unitarias de la lógica pura (v0.2.0). Factores siempre desde data/parametros.json (TEC-003, DAT-007).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  simJornada, simCapituloX, simCoeficiente, simCEAV, simISN, banda, exposicion, riesgo, urgencia, estadoTemporal,
  diasEntre, generarICS, generarCSV, csvCelda, plegar, marcaTiempoICS, parametrosSimulador, num,
  filasChecklist, actualizarEstadoChecklist, plazosPlanos, ESCALA_EXPOSICION
} from '../js/calc.js';

const leer = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const reformas = leer('reformas').reformas;
const params = leer('parametros').parametros;
const fuentes = leer('fuentes').fuentes;
const pm = new Map(params.map((p) => [p.id, p]));
const P = parametrosSimulador(pm);
const F = P.capx;
const CAUS = P.causales78E;
const TABLA = P.ceav.valor;
const R = (id) => reformas.find((r) => r.id === id);
const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);
const MDP = 1e6;

// ---------------- Parámetros centralizados (TEC-003 / DAT-007) ----------------
test('parámetros: el simulador toma los factores de parametros.json', () => {
  assert.equal(F.umbralIngresos, pm.get('P-LISR-UMBRAL-78A').valor);
  assert.equal(F.comparacion, pm.get('P-LISR-78B-UMBRAL').valor);
  assert.equal(F.limite, pm.get('P-LISR-78B-FACTOR').valor);
  assert.equal(F.perdidas, pm.get('P-LISR-78C-FACTOR').valor);
  assert.equal(F.cuA, pm.get('P-LISR-CU-FACTOR-A').valor);
  assert.equal(F.cuB, pm.get('P-LISR-CU-FACTOR-B').valor);
  assert.deepEqual(Object.keys(P.jornada), ['2026', '2027', '2028', '2029', '2030']);
});
test('parámetros: un parámetro faltante detiene el simulador', () => {
  const m = new Map(pm); m.delete('P-LISR-78C-FACTOR');
  assert.throws(() => parametrosSimulador(m), /P-LISR-78C-FACTOR/);
  const m2 = new Map(pm); m2.set('P-LISR-CU-FACTOR-A', { ...pm.get('P-LISR-CU-FACTOR-A'), valor: null });
  assert.throws(() => parametrosSimulador(m2), /P-LISR-CU-FACTOR-A/);
});
test('DAT-007: modificar un parámetro cambia el resultado del simulador', () => {
  const ent = { ingresos: 100 * MDP, deducciones: 90 * MDP, ptu: 0, deduccionesPendientes: 0, perdidas: 0 };
  const base = simCapituloX(ent, F, CAUS).escenarios.A.deducible;
  const m = new Map(pm); m.set('P-LISR-78B-FACTOR', { ...pm.get('P-LISR-78B-FACTOR'), valor: 0.98 });
  const otro = simCapituloX(ent, parametrosSimulador(m).capx, CAUS).escenarios.A.deducible;
  close(base, 90 * MDP * 0.99); close(otro, 90 * MDP * 0.98);
  assert.notEqual(base, otro);
});
test('num: vacío y texto no numérico no equivalen a cero (TEC-006)', () => {
  assert.ok(Number.isNaN(num(''))); assert.ok(Number.isNaN(num('  '))); assert.ok(Number.isNaN(num(null)));
  assert.ok(Number.isNaN(num('abc'))); assert.equal(num('1,234.5'), 1234.5); assert.equal(num(0), 0);
});

// ---------------- Jornada ----------------
test('jornada: regresión v0.1 (25 personas, $18,000, 48→46 = $234,782.61 anual)', () => {
  const r = simJornada({ N: 25, S: 18000, H0: 48, H1: 46 });
  assert.equal(r.ok, true); assert.equal(r.horasReducidas, 50);
  assert.equal(Math.round(r.anual * 100) / 100, 234782.61);
});
test('jornada: fronteras 48/46/44/42/40 según parámetros', () => {
  const j = P.jornada;
  for (const [a, b] of [[2026, 2027], [2027, 2028], [2028, 2029], [2029, 2030]]) {
    const r = simJornada({ N: 10, S: 10000, H0: j[a], H1: j[b] });
    assert.equal(r.ok, true); assert.equal(r.horasReducidas, 10 * (j[a] - j[b]));
    close(r.equivalentes, 10 * (j[a] - j[b]) / j[b]);
  }
  assert.equal(simJornada({ N: 10, S: 10000, H0: 40, H1: 40 }).anual, 0, 'misma jornada: sin costo');
  assert.equal(simJornada({ N: 10, S: 10000, H0: 46, H1: 48 }).horasReducidas, 0, 'aumento de jornada: sin costo');
});
test('jornada: vacíos, negativos, decimales y fuera de rango se rechazan', () => {
  assert.equal(simJornada({ N: '', S: 1, H0: 48, H1: 46 }).ok, false, 'vacío ya no equivale a 0');
  assert.equal(simJornada({ N: -1, S: 1, H0: 48, H1: 46 }).ok, false);
  assert.equal(simJornada({ N: 1.5, S: 1, H0: 48, H1: 46 }).ok, false);
  assert.equal(simJornada({ N: 1, S: -5, H0: 48, H1: 46 }).ok, false);
  assert.equal(simJornada({ N: 1, S: 1, H0: 48, H1: 0 }).ok, false);
  assert.equal(simJornada({ N: 1, S: 1, H0: 169, H1: 46 }).ok, false);
  assert.equal(simJornada({ N: 1, S: 'abc', H0: 48, H1: 46 }).ok, false);
  assert.equal(simJornada({ N: 0, S: 1, H0: 48, H1: 46 }).anual, 0);
});

// ---------------- Capítulo X ----------------
const cx = (o) => simCapituloX({ ptu: 0, deduccionesPendientes: 0, perdidas: 0, ...o }, F, CAUS);
test('Capítulo X: umbral de ingresos exacto, inferior y superior (art. 78-A: "superiores a")', () => {
  assert.equal(cx({ ingresos: F.umbralIngresos, deducciones: 1 }).aplica, false);
  assert.equal(cx({ ingresos: F.umbralIngresos - 0.01, deducciones: 1 }).aplica, false);
  assert.equal(cx({ ingresos: F.umbralIngresos + 0.01, deducciones: 1 }).aplica, true);
});
test('Capítulo X: requisitos concurrentes (residencia y Título II)', () => {
  const r1 = cx({ ingresos: 80 * MDP, deducciones: 70 * MDP, residente: false });
  assert.equal(r1.aplica, false); assert.match(r1.motivo, /residente/);
  const r2 = cx({ ingresos: 80 * MDP, deducciones: 70 * MDP, tituloII: false });
  assert.equal(r2.aplica, false); assert.match(r2.motivo, /Título II/);
  assert.equal(r2.escenarios, null); assert.ok(r2.sin, 'muestra el cálculo sin límites');
});
test('Capítulo X: caso I (deducciones ≤ factor de comparación) aplica el factor límite', () => {
  const r = cx({ ingresos: 100 * MDP, deducciones: 90 * MDP });
  const A = r.escenarios.A;
  assert.equal(A.caso, 'I'); close(A.deducible, 90 * MDP * F.limite);
  close(A.utilidad, 100 * MDP - 90 * MDP * F.limite); close(A.noDisminuidas, 90 * MDP * (1 - F.limite));
});
test('Capítulo X: frontera exacta del factor de comparación cae en caso I; un centavo más, caso II', () => {
  const I = 100 * MDP;
  assert.equal(cx({ ingresos: I, deducciones: I * F.comparacion }).escenarios.A.caso, 'I');
  assert.equal(cx({ ingresos: I, deducciones: I * F.comparacion + 0.01 }).escenarios.A.caso, 'II');
});
test('Capítulo X: caso II topa al monto de comparación y limita pérdidas al factor', () => {
  const r = cx({ ingresos: 120 * MDP, deducciones: 118 * MDP, perdidas: 5 * MDP });
  const A = r.escenarios.A;
  assert.equal(A.caso, 'II'); close(A.deducible, 120 * MDP * F.comparacion);
  close(A.perdidaAplicada, Math.min(5 * MDP, A.utilidad * F.perdidas));
  close(A.perdidasPendientes, 5 * MDP - A.perdidaAplicada);
  close(A.base, A.utilidad - A.perdidaAplicada);
});
test('Capítulo X: deducciones pendientes suman al total sujeto a límite', () => {
  const r = cx({ ingresos: 100 * MDP, deducciones: 80 * MDP, deduccionesPendientes: 10 * MDP });
  close(r.escenarios.A.deducible, 90 * MDP * F.limite);
});
test('Capítulo X: PTU disminuye la utilidad (TEC-002)', () => {
  const r = cx({ ingresos: 100 * MDP, deducciones: 80 * MDP, ptu: 2 * MDP });
  close(r.escenarios.A.utilidad, 100 * MDP - 80 * MDP * F.limite - 2 * MDP);
  close(r.sin.utilidad, 18 * MDP);
});
test('Capítulo X: pérdida fiscal conserva su signo y no aplica pérdidas (TEC-001)', () => {
  const r = cx({ ingresos: 60 * MDP, deducciones: 70 * MDP, perdidas: 3 * MDP });
  assert.ok(r.sin.utilidad < 0, 'sin límites: pérdida negativa');
  assert.equal(r.sin.perdidaAplicada, 0);
  // Escenario A: el tope del art. 78-B puede convertir la pérdida en utilidad; las pérdidas se aplican hasta el factor.
  const A = r.escenarios.A;
  assert.ok(A.utilidad > 0);
  close(A.perdidaAplicada, Math.min(3 * MDP, A.utilidad * F.perdidas));
  assert.equal(r.escenarios.B.aplica, false, 'escenario B: sin utilidad fiscal no aplica');
  close(r.escenarios.B.perdidasPendientes, 3 * MDP);
  const neg = cx({ ingresos: 60 * MDP, deducciones: 50 * MDP, ptu: 20 * MDP });
  assert.ok(neg.escenarios.A.utilidad < 0, 'la PTU puede dejar utilidad negativa: se conserva el signo');
  assert.equal(neg.escenarios.A.perdidaAplicada, 0);
});
test('Capítulo X: escenario exacto de la auditoría TEC-001 (ingresos 100 mdp, deducciones 110 mdp)', () => {
  const r = cx({ ingresos: 100 * MDP, deducciones: 110 * MDP });
  close(r.sin.utilidad, -10 * MDP, 1e-3);
  assert.equal(r.escenarios.B.aplica, false, 'escenario B: con pérdida sin límites el mecanismo no aplica');
  assert.equal(r.difieren, true, 'la interfaz advierte la diferencia de interpretación');
  close(r.escenarios.A.deducible, 96.67 * MDP, 1e-3); close(r.escenarios.A.utilidad, 3.33 * MDP, 1e-3);
});
test('Capítulo X: escenarios A y B difieren cuando sin límites hay pérdida (interpretación del art. 78-A)', () => {
  const r = cx({ ingresos: 60 * MDP, deducciones: 60.5 * MDP });
  assert.equal(r.escenarios.B.aplica, false);
  assert.equal(r.escenarios.A.aplica, true);
  assert.equal(r.difieren, true);
  const r2 = cx({ ingresos: 100 * MDP, deducciones: 90 * MDP });
  assert.equal(r2.difieren, false, 'con utilidad sin límites ambos escenarios coinciden');
});
test('Capítulo X: causales del art. 78-E (total, parcial, condicionada, desconocida)', () => {
  const base = { ingresos: 100 * MDP, deducciones: 90 * MDP };
  const tot = CAUS.find((c) => c.efecto === 'total'); const par = CAUS.find((c) => c.efecto === 'parcial'); const con = CAUS.find((c) => c.efecto === 'condicionado');
  const rt = cx({ ...base, causal: tot.fraccion });
  assert.equal(rt.aplica, false); assert.match(rt.motivo, /Exclusión total/);
  const rp = cx({ ...base, causal: par.fraccion });
  assert.equal(rp.aplica, true); assert.equal(rp.advertencias.length, 1); assert.match(rp.advertencias[0], /parcial/);
  const rc = cx({ ...base, causal: con.fraccion });
  assert.equal(rc.aplica, true); assert.match(rc.advertencias[0], /condicionado/);
  assert.equal(cx({ ...base, causal: 'XCIX' }).ok, false);
});
test('Capítulo X: entradas vacías, negativas o no numéricas se rechazan', () => {
  assert.equal(cx({ ingresos: '', deducciones: 1 }).ok, false);
  assert.equal(cx({ ingresos: 100, deducciones: -1 }).ok, false);
  assert.equal(cx({ ingresos: 100, deducciones: 'x' }).ok, false);
  assert.equal(simCapituloX({ ingresos: 100, deducciones: 1 }, F, CAUS).ok, false, 'PTU/pendientes/pérdidas son obligatorios');
  assert.throws(() => simCapituloX({}, null));
});

// ---------------- Coeficiente ----------------
const co = (o) => simCoeficiente({ residente: true, ...o }, F, CAUS);
test('coeficiente: factor A cuando deducciones ≤ comparación, factor B cuando la superan', () => {
  const a = co({ cu: 0.05, ingresosUltimaAnual: 100 * MDP, deduccionesUltimaAnual: 100 * MDP * F.comparacion });
  assert.equal(a.factor, F.cuA); close(a.cuAjustado, 0.05 * F.cuA);
  const b = co({ cu: 0.05, ingresosUltimaAnual: 100 * MDP, deduccionesUltimaAnual: 100 * MDP * F.comparacion + 1 });
  assert.equal(b.factor, F.cuB); close(b.cuAjustado, 0.05 * F.cuB);
});
test('coeficiente: no aplica en el umbral exacto, a no residentes ni con causal total', () => {
  assert.equal(co({ cu: 0.05, ingresosUltimaAnual: F.umbralIngresos, deduccionesUltimaAnual: 1 }).aplica, false);
  assert.equal(co({ cu: 0.05, ingresosUltimaAnual: 80 * MDP, deduccionesUltimaAnual: 1, residente: false }).aplica, false);
  const tot = CAUS.find((c) => c.efecto === 'total');
  assert.equal(co({ cu: 0.05, ingresosUltimaAnual: 80 * MDP, deduccionesUltimaAnual: 1, causal: tot.fraccion }).aplica, false);
  const par = CAUS.find((c) => c.efecto === 'parcial');
  assert.equal(co({ cu: 0.05, ingresosUltimaAnual: 80 * MDP, deduccionesUltimaAnual: 1, causal: par.fraccion }).advertencias.length, 1);
});
test('coeficiente: valor sin redondear (la regla de redondeo no está verificada, TEC-004)', () => {
  const r = co({ cu: 0.0333, ingresosUltimaAnual: 100 * MDP, deduccionesUltimaAnual: 99 * MDP });
  assert.equal(r.cuAjustado, 0.0333 * F.cuB);
});
test('coeficiente: entradas inválidas', () => {
  assert.equal(co({ cu: '', ingresosUltimaAnual: 1, deduccionesUltimaAnual: 1 }).ok, false);
  assert.equal(co({ cu: 1.2, ingresosUltimaAnual: 1, deduccionesUltimaAnual: 1 }).ok, false);
  assert.equal(co({ cu: -0.1, ingresosUltimaAnual: 1, deduccionesUltimaAnual: 1 }).ok, false);
});

// ---------------- CEAV ----------------
const UMA = 100, SM = 80; // supuestos de prueba (no son valores oficiales)
const ce = (sbc, anio = '2027', sm = SM) => simCEAV({ sbc, uma: UMA, sm, anio }, TABLA);
test('CEAV: rango 1 hasta 1 SM inclusive; un centavo más pasa al rango 2', () => {
  assert.equal(ce(SM).fila, TABLA[0].rango);
  assert.equal(ce(SM + 0.01).fila, TABLA[1].rango);
});
test('CEAV: cada frontera superior pertenece a su rango y la siguiente centésima al rango siguiente', () => {
  for (let i = 1; i < TABLA.length - 1; i++) {
    const t = TABLA[i];
    assert.equal(ce(UMA * t.hasta).fila, t.rango, `hasta ${t.hasta}`);
    assert.equal(ce(UMA * (t.hasta + 0.01)).fila, TABLA[i + 1].rango, `después de ${t.hasta}`);
  }
  assert.equal(ce(UMA * 25).fila, TABLA.at(-1).rango, 'rango abierto');
});
test('CEAV: porcentaje según el ejercicio elegido (TEC-007)', () => {
  const r26 = ce(UMA * 3, '2026'), r27 = ce(UMA * 3, '2027');
  assert.equal(r26.pct, TABLA[4].por_ejercicio['2026']); assert.equal(r27.pct, TABLA[4].por_ejercicio['2027']);
  close(r27.cuotaDiaria, UMA * 3 * r27.pct / 100);
});
test('CEAV: ejercicio no soportado y unidades inválidas se rechazan', () => {
  assert.equal(ce(UMA * 2, '2028').ok, false);
  assert.equal(ce(UMA * 2, '').ok, false);
  assert.equal(simCEAV({ sbc: 0, uma: UMA, sm: SM, anio: '2027' }, TABLA).ok, false);
  assert.equal(simCEAV({ sbc: 100, uma: 0, sm: SM, anio: '2027' }, TABLA).ok, false);
  assert.equal(simCEAV({ sbc: 100, uma: UMA, sm: '', anio: '2027' }, TABLA).ok, false);
  assert.equal(simCEAV({ sbc: 100, uma: UMA, sm: SM, anio: '2027' }, []).ok, false);
});
test('CEAV: SBC mayor a 1 SM pero no mayor a 1 UMA genera nota de mezcla de unidades', () => {
  const r = ce(90);
  // v0.3.0: además se añade la nota de estimación no oficial; la expectativa original (nota de mezcla) se conserva.
  assert.equal(r.fila, TABLA[1].rango); assert.equal(r.notas.filter((n) => /mezcla de unidades/.test(n)).length, 1);
});

test('ISN: cálculo y validación', () => {
  close(simISN({ base: 100000, tasa: 3 }).impuesto, 3000);
  assert.equal(simISN({ base: '', tasa: 3 }).ok, false);
  assert.equal(simISN({ base: 1, tasa: 101 }).ok, false);
});

// ---------------- Índice de exposición ----------------
const reg = (aplic, extra = {}) => ({ id: 'T-1', impacto: 4, estado_verificacion: 'verificada', estado_juridico: 'publicada', plazos: [], aplicabilidad: aplic, ...extra });
test('bandas: 0 no aplica, null indeterminado y fronteras 4/5, 9/10, 16/17, 25', () => {
  assert.equal(banda(0).id, 'no_aplicable'); assert.equal(banda(null).id, 'indeterminado');
  assert.equal(banda(4).id, 'bajo'); assert.equal(banda(5).id, 'medio'); assert.equal(banda(9).id, 'medio');
  assert.equal(banda(10).id, 'alto'); assert.equal(banda(16).id, 'alto'); assert.equal(banda(17).id, 'critico'); assert.equal(banda(25).id, 'critico');
});
test('exposición: el índice alcanza 25 (impacto 5 × directa 5, TEC-012)', () => {
  const r = riesgo(reg([{ perfil: 'a', tipo: 'directa', supuestos: [] }], { impacto: 5 }), ['a'], {}, '2026-12-06');
  assert.equal(r.valor, 25); assert.equal(r.banda.id, 'critico'); assert.equal(ESCALA_EXPOSICION.directa, 5);
});
test('exposición: perfiles simultáneos toman el mayor y desglosan cada uno', () => {
  const r = reg([{ perfil: 'a', tipo: 'indirecta', supuestos: [] }, { perfil: 'b', tipo: 'condicionada', supuestos: [] }, { perfil: 'c', tipo: 'no_aplicable' }]);
  const e = exposicion(r, ['a', 'b', 'c'], {});
  assert.equal(e.valor, ESCALA_EXPOSICION.condicionada); assert.equal(e.porPerfil.length, 3);
  assert.deepEqual(e.porPerfil.map((p) => p.valor), [1, 3, 0]);
});
test('exposición: cada entrada evalúa sus propios supuestos (TEC-011)', () => {
  const r = reg([{ perfil: 'a', tipo: 'directa', supuestos: ['s1'] }, { perfil: 'b', tipo: 'directa', supuestos: ['s2'] }]);
  const e = exposicion(r, ['a', 'b'], { s1: false, s2: true });
  assert.deepEqual(e.porPerfil.map((p) => p.valor), [1, 5]); assert.equal(e.valor, 5);
  const e2 = exposicion(r, ['a', 'b'], { s1: false, s2: false });
  assert.equal(e2.valor, 1, 'supuestos contradictorios: exposición residual, no cero');
});
test('exposición: no aplicable, no determinada, perfil sin documentar y registro pendiente', () => {
  assert.equal(exposicion(reg([{ perfil: 'a', tipo: 'no_aplicable' }]), ['a']).valor, 0);
  assert.equal(exposicion(reg([{ perfil: 'a', tipo: 'no_determinada' }]), ['a']).valor, null);
  const s = exposicion(reg([{ perfil: 'a', tipo: 'directa', supuestos: [] }]), ['zzz']);
  assert.equal(s.valor, null); assert.deepEqual(s.incertidumbre, ['zzz']);
  const mix = exposicion(reg([{ perfil: 'a', tipo: 'indirecta', supuestos: [] }]), ['a', 'zzz']);
  assert.equal(mix.valor, 1); assert.deepEqual(mix.incertidumbre, ['zzz']);
  assert.equal(exposicion(reg([], { estado_verificacion: 'pendiente' }), []).valor, null);
});
test('índice: sustento provisional en registros en revisión (TEC-009)', () => {
  assert.equal(riesgo(reg([{ perfil: 'a', tipo: 'directa', supuestos: [] }], { estado_verificacion: 'requiere_revision' }), ['a'], {}, '2026-12-06').sustento, 'provisional');
  assert.equal(riesgo(R('FIS-2027-001'), ['pm_general'], {}, '2026-12-06').sustento, 'verificado');
});

// ---------------- Urgencia y estado temporal ----------------
// v0.3.0: el modelo exige 'naturaleza' y 'perfiles' en cada plazo; el accesorio se adapta al esquema sin cambiar las fechas ni las expectativas.
const pl = (fecha, extra = {}) => ({ id: 'p', fecha, verificado: true, tipo: 'cumplimiento', naturaleza: 'obligacion', perfiles: [], ...extra });
test('urgencia: próximo con escalas 30/90/180/365 días', () => {
  const hoy = '2027-01-01';
  const u = (d) => urgencia({ plazos: [pl(d)] }, hoy);
  assert.equal(u('2027-01-31').valor, 5); assert.equal(u('2027-02-01').valor, 4);
  assert.equal(u('2027-04-01').valor, 4); assert.equal(u('2027-04-02').valor, 3);
  assert.equal(u('2027-12-31').valor, 2); assert.equal(u('2028-01-02').valor, 1);
  assert.equal(u(hoy).estado, 'proximo', 'el mismo día cuenta como próximo');
});
test('urgencia: vencido, sin plazo y plazos sin verificar', () => {
  assert.equal(urgencia({ plazos: [pl('2026-01-01')] }, '2026-12-06').estado, 'vencido');
  assert.equal(urgencia({ plazos: [pl('2026-01-01', { tipo: 'entrada_vigor', naturaleza: 'vigencia' })] }, '2026-12-06').estado, 'sin_plazo');
  assert.equal(urgencia({ plazos: [pl('2027-03-01', { verificado: false })] }, '2026-12-06').estado, 'sin_plazo');
  assert.equal(urgencia({ plazos: [] }, '2026-12-06').estado, 'sin_plazo');
});
test('estado temporal: usa vigencia verificada (TEC-014)', () => {
  const b = { estado_juridico: 'publicada', fecha_vigencia: '2027-01-01', vigencia_verificada: true, plazos: [] };
  assert.equal(estadoTemporal(b, '2026-12-06').id, 'por_entrar');
  assert.equal(estadoTemporal(b, '2027-01-01').id, 'vigente');
  assert.equal(estadoTemporal({ ...b, vigencia_verificada: false }, '2027-02-01').id, 'vigencia_estimada');
  assert.equal(estadoTemporal({ ...b, fecha_vigencia: null }, '2027-02-01').id, 'sin_fecha');
  assert.equal(estadoTemporal({ ...b, plazos: [pl('2027-06-01')] }, '2027-02-01').id, 'vigente_parcial');
  assert.equal(estadoTemporal({ ...b, estado_juridico: 'derogada' }, '2027-02-01').id, 'sin_efectos');
});
test('diasEntre: años bisiestos y cambio de año', () => {
  assert.equal(diasEntre('2028-02-28', '2028-03-01'), 2);
  assert.equal(diasEntre('2026-12-31', '2027-01-01'), 1);
});

// ---------------- Checklist ----------------
test('checklist: el modelo y el mapa de estados se sincronizan (TEC-015)', () => {
  const estado = {};
  const filas = filasChecklist(reformas, estado, '2026-12-06');
  assert.ok(filas.length > 0);
  assert.equal(new Set(filas.map((f) => f.id)).size, filas.length, 'IDs únicos');
  const id = filas[0].id;
  actualizarEstadoChecklist(filas, estado, id, 'completado');
  assert.equal(estado[id], 'completado'); assert.equal(filas[0].estado, 'completado');
  assert.equal(filasChecklist(reformas, estado, '2026-12-06')[0].estado, 'completado');
});

// ---------------- CSV ----------------
test('CSV: neutraliza fórmulas (=, +, -, @, tabulador, retorno)', () => {
  for (const s of ['=1+1', '+SUMA(A1)', '-2', '@cmd', '\tX', '\rY']) assert.ok(csvCelda(s).replace(/^"/, '').startsWith("'"), s);
  assert.equal(csvCelda(-5), '-5', 'los números reales no se alteran');
});
test('CSV: comillas, comas, punto y coma, saltos de línea y Unicode', () => {
  assert.equal(csvCelda('a "b"'), '"a ""b"""', 'RFC 4180: comillas internas se duplican');
  assert.equal(csvCelda('a,"b"'), '"a,""b"""');
  assert.equal(csvCelda('x\ny'), '"x\ny"');
  assert.equal(csvCelda('a;b'), '"a;b"');
  assert.equal(csvCelda('Año fiscal — ñandú'), 'Año fiscal — ñandú');
  assert.equal(csvCelda(['a', 'b']), 'a | b');
  const csv = generarCSV([{ a: '=x', b: 'y' }], [{ titulo: 'A', valor: 'a' }, { titulo: 'B', valor: (f) => f.b.toUpperCase() }]);
  assert.ok(csv.startsWith('﻿')); assert.match(csv, /'=x,Y/);
});

// ---------------- ICS ----------------
const fm = new Map(fuentes.map((f) => [f.id, f]));
const octetos = (s) => new TextEncoder().encode(s).length;
test('ICS: plegado por octetos UTF-8 sin partir caracteres (TEC-017)', () => {
  const larga = 'SUMMARY:' + 'ñ'.repeat(120) + '€'.repeat(30);
  const lineas = plegar(larga).split('\r\n');
  assert.ok(lineas.length > 1);
  for (const l of lineas) assert.ok(octetos(l) <= 75, `${octetos(l)} octetos`);
  assert.equal(lineas.map((l, i) => (i ? l.slice(1) : l)).join(''), larga);
});
test('ICS: eventos = plazos verificados con fecha expresa; UID únicos; fechas válidas', () => {
  const stamp = marcaTiempoICS(new Date(Date.UTC(2026, 11, 6, 12, 0, 0)));
  assert.equal(stamp, '20261206T120000Z');
  const { texto, eventos } = generarICS(reformas, fm, stamp, '© prueba');
  const esperados = reformas.flatMap((r) => r.plazos).filter((p) => p.verificado && !p.derivado && p.fecha).length;
  assert.equal(eventos, esperados);
  const uids = texto.match(/^UID:.*$/gm);
  assert.equal(uids.length, eventos); assert.equal(new Set(uids).size, eventos);
  for (const l of texto.split('\r\n')) assert.ok(octetos(l) <= 75, l);
  for (const m of texto.matchAll(/DTSTART;VALUE=DATE:(\d{8})\r\nDTEND;VALUE=DATE:(\d{8})/g)) assert.ok(m[2] > m[1]);
  assert.ok(texto.endsWith('END:VCALENDAR\r\n'));
  assert.equal(generarICS([], fm, stamp).eventos, 0);
});
test('ICS: fin de mes y fin de año (DTEND al día siguiente)', () => {
  const r = [{ id: 'X', titulo: 'T', plazos: [{ id: 'X-P1', fecha: '2027-12-31', verificado: true, derivado: false, descripcion: 'd', fundamento: 'f', sujetos: 's', fuente: 'F' }] }];
  const t = generarICS(r, new Map(), '20261206T000000Z').texto;
  assert.match(t, /DTSTART;VALUE=DATE:20271231\r\nDTEND;VALUE=DATE:20280101/);
});
test('plazosPlanos: orden cronológico con sin fecha al final', () => {
  const p = plazosPlanos(reformas);
  const conFecha = p.filter((x) => x.fecha).map((x) => x.fecha);
  assert.deepEqual(conFecha, [...conFecha].sort());
  assert.ok(p.slice(conFecha.length).every((x) => !x.fecha));
});
