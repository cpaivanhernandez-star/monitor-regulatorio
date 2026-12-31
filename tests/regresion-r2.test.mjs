// Regresiones de la auditoría R2 (v0.3.0). Cada prueba reproduce el caso que el auditor reportó o la corrección pedida.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  simJornada, simCapituloX, simCoeficiente, simCEAV, urgencia, csvCelda, parametrosSimulador, filasChecklist, plazosCumplidos,
  generarICS, plazoParaPerfiles, riesgo
} from '../js/calc.js';

const leer = (n) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url)));
const reformas = leer('reformas').reformas;
const params = leer('parametros').parametros;
const pm = new Map(params.map((p) => [p.id, p]));
const P = parametrosSimulador(pm);
const R = (id) => reformas.find((r) => r.id === id);
const MDP = 1e6;
const cx = (o) => simCapituloX({ ptu: 0, deduccionesPendientes: 0, perdidas: 0, ingresos: 100 * MDP, deducciones: 90 * MDP, ...o }, P.capx, P.causales78E);

// ---------- TEC-006 ----------
test('TEC-006: jornada objetivo 1e-320 (caso del auditor) se rechaza y no produce Infinity', () => {
  const r = simJornada({ N: 1, S: 18000, H0: 48, H1: '1e-320' });
  assert.equal(r.ok, false);
  assert.equal(JSON.stringify(r).includes('Infinity'), false);
});
test('TEC-006: jornada fuera de 1-168 h se rechaza; 1 y 168 se aceptan', () => {
  assert.equal(simJornada({ N: 1, S: 1, H0: 48, H1: 0.5 }).ok, false);
  assert.equal(simJornada({ N: 1, S: 1, H0: 168, H1: 1 }).ok, true);
  assert.equal(simJornada({ N: 1, S: 1e308, H0: 48, H1: 46 }).ok, false, 'sueldo fuera de rango');
});

// ---------- TEC-008 ----------
const T = P.ceav.valor;
const ce = (sbc, U = 100, M = 100) => simCEAV({ sbc, uma: U, sm: M, anio: '2027' }, T, { oficial: P.ceav.oficial });
test('TEC-008: S=200.49, U=100, M=100 (caso del auditor) ya no se redondea a 2.00 UMA', () => {
  const r = ce(200.49);
  assert.equal(r.fila, '2.01 a 2.50 UMA');
  assert.equal(r.vecesUMA, 2.0049);
  assert.ok(r.notas.some((n) => /no fija regla de redondeo/.test(n)), 'avisa que cae entre dos rangos publicados');
});
test('TEC-008: intervalos continuos en cada frontera, sin huecos', () => {
  assert.equal(ce(200).fila, '1.51 a 2.00 UMA');
  assert.equal(ce(150).fila, '1.01 SM a 1.50 UMA');
  assert.equal(ce(150.004).fila, '1.51 a 2.00 UMA');
  assert.equal(ce(400).fila, '3.51 a 4.00 UMA');
  assert.equal(ce(400.0001).fila, '4.01 UMA en adelante');
  assert.equal(ce(100, 100, 100).fila, '1.00 SM', 'SBC igual a 1 SM: fila 1');
});
test('TEC-008/DAT-004: con la tabla verificada el resultado ya no se rotula como no oficial; en revisión, sí', () => {
  // Desde el 07/12/2026 la tabla CEAV está cotejada contra el decreto oficial (estado "verificado").
  assert.equal(P.ceav.oficial, true);
  assert.equal(ce(300).notas.some((n) => /Estimación no oficial/.test(n)), false);
  const m = new Map(pm); m.set('P-CEAV-TABLA', { ...pm.get('P-CEAV-TABLA'), estado: 'requiere_revision' });
  const Pr = parametrosSimulador(m);
  assert.equal(Pr.ceav.oficial, false);
  const r = simCEAV({ sbc: 300, uma: 100, sm: 100, anio: '2027' }, Pr.ceav.valor, { oficial: Pr.ceav.oficial });
  assert.equal(r.oficial, false);
  assert.ok(r.notas.some((n) => /Estimación no oficial/.test(n)));
});
test('Cotejo 07/12/2026: los 16 porcentajes CEAV 2026 y 2027 coinciden con la tabla oficial del Segundo transitorio', () => {
  const oficial = { '1.00 SM': [3.15, 3.15], '1.01 SM a 1.50 UMA': [3.676, 3.807], '1.51 a 2.00 UMA': [4.851, 5.276], '2.01 a 2.50 UMA': [5.556, 6.157],
    '2.51 a 3.00 UMA': [6.026, 6.745], '3.01 a 3.50 UMA': [6.361, 7.164], '3.51 a 4.00 UMA': [6.613, 7.479], '4.01 UMA en adelante': [7.513, 8.603] };
  for (const f of T) assert.deepEqual([f.por_ejercicio['2026'], f.por_ejercicio['2027']], oficial[f.rango], f.rango);
});
test('JUR-018: NIF B-1 y B-3 verificadas con la carta del CINIF; ya no afirman aplicación "conjunta"', () => {
  const r = R('CNT-2025-004');
  assert.equal(r.estado_verificacion, 'verificada'); assert.equal(r.fecha_publicacion, '2025-12-18'); assert.equal(r.fecha_vigencia, '2028-01-01');
  assert.equal(/conjunta/i.test(r.plazos[0].descripcion), false);
  assert.ok(r.elementos_pendientes.every((e) => e.alcance !== 'sustantivo'));
});

// ---------- DAT-004 ----------
test('DAT-004: el simulador rechaza parámetros no verificados o de tipo inválido', () => {
  const m = new Map(pm); m.set('P-LISR-78B-FACTOR', { ...pm.get('P-LISR-78B-FACTOR'), estado: 'requiere_revision' });
  assert.throws(() => parametrosSimulador(m), /no verificado/);
  const m2 = new Map(pm); m2.set('P-LISR-78B-FACTOR', { ...pm.get('P-LISR-78B-FACTOR'), valor: '0.99' });
  assert.throws(() => parametrosSimulador(m2), /tipo inválido/);
  const m3 = new Map(pm); m3.set('P-LISR-78E-CAUSALES', { ...pm.get('P-LISR-78E-CAUSALES'), valor: [] });
  assert.throws(() => parametrosSimulador(m3), /tipo inválido/);
});

// ---------- JUR-003 ----------
test('JUR-003: sin revisar causales el resultado no es concluyente; "ninguna" sí lo es', () => {
  assert.equal(cx({}).concluyente, false);
  assert.match(cx({}).advertencias.join(' '), /No se indicó/);
  assert.equal(cx({ causal: 'ninguna' }).concluyente, true);
  assert.equal(cx({ causal: 'ninguna' }).advertencias.length, 0);
});
test('JUR-003: fr. VIII (parcial) y fr. IX (alcance indeterminado) no producen resultado concluyente', () => {
  const c = Object.fromEntries(P.causales78E.map((x) => [x.fraccion, x.efecto]));
  assert.equal(c.VIII, 'parcial'); assert.equal(c.IX, 'indeterminado'); assert.equal(c.V, 'parcial');
  for (const fr of ['III', 'V', 'VI', 'VII', 'VIII', 'IX']) {
    const r = cx({ causal: fr });
    assert.equal(r.concluyente, false, fr); assert.equal(r.aplica, true, fr);
  }
  const t = cx({ causal: 'I' });
  assert.equal(t.aplica, false); assert.equal(t.concluyente, true);
});
test('JUR-003: coeficiente también marca no concluyente', () => {
  const r = simCoeficiente({ cu: 0.05, ingresosUltimaAnual: 100 * MDP, deduccionesUltimaAnual: 90 * MDP, causal: 'IX' }, P.capx, P.causales78E);
  assert.equal(r.concluyente, false);
  assert.equal(simCoeficiente({ cu: 0.05, ingresosUltimaAnual: 100 * MDP, deduccionesUltimaAnual: 90 * MDP, causal: 'ninguna' }, P.capx, P.causales78E).concluyente, true);
});

// ---------- TEC-013 ----------
const pz = (id, fecha, extra = {}) => ({ id, fecha, verificado: true, tipo: 'cumplimiento', naturaleza: 'obligacion', perfiles: [], ...extra });
test('TEC-013: un vencido no se oculta cuando existe un plazo futuro (caso del auditor)', () => {
  const r = { plazos: [pz('X-P1', '2026-10-01'), pz('X-P2', '2027-03-01')] };
  const u = urgencia(r, '2026-12-06');
  assert.equal(u.estado, 'proximo_y_vencido');
  assert.equal(u.vencidos.length, 1); assert.equal(u.plazo.id, 'X-P2');
  assert.match(u.nombre, /vencido/);
});
test('TEC-013: marcar el plazo vencido como "Hecho" en el checklist lo pasa a cumplido', () => {
  const r = { plazos: [pz('X-P1', '2026-10-01'), pz('X-P2', '2027-03-01')] };
  assert.equal(urgencia(r, '2026-12-06', { cumplidos: new Set(['X-P1']) }).estado, 'proximo');
  const solo = { plazos: [pz('X-P1', '2026-10-01')] };
  assert.equal(urgencia(solo, '2026-12-06').estado, 'vencido');
  assert.equal(urgencia(solo, '2026-12-06', { cumplidos: new Set(['X-P1']) }).estado, 'cumplido');
});
test('TEC-013: plazos de autoridad, facultades y vigencias no generan urgencia de obligación', () => {
  const r = { plazos: [pz('X-P1', '2027-01-15', { naturaleza: 'autoridad' }), pz('X-P2', '2027-01-15', { naturaleza: 'facultad' }), pz('X-P3', '2027-01-15', { naturaleza: 'vigencia' })] };
  assert.equal(urgencia(r, '2026-12-06').estado, 'sin_plazo');
});
test('TEC-013: checklist incluye un renglón por plazo de obligación y plazosCumplidos lo reconoce', () => {
  const estado = {};
  const filas = filasChecklist(reformas, estado, '2026-12-06');
  const plazos = filas.filter((f) => f.tipo === 'plazo');
  const esperado = reformas.flatMap((r) => r.plazos).filter((p) => p.naturaleza === 'obligacion' && p.verificado && p.fecha).length;
  assert.equal(plazos.length, esperado);
  estado['PAG-2026-006-P2'] = 'hecho'; estado['PAG-2026-006-A1'] = 'hecho';
  assert.deepEqual([...plazosCumplidos(estado)], ['PAG-2026-006-P2'], 'solo los plazos, no las acciones');
});

// ---------- JUR-021 / JUR-011 ----------
test('JUR-021: la urgencia solo considera plazos dirigidos a los perfiles elegidos', () => {
  const r = R('PAG-2026-006');
  const hoy = '2026-12-06';
  const emisor = urgencia(r, hoy, { perfiles: ['emisor_tarjetas'] });
  const marca = urgencia(r, hoy, { perfiles: ['titular_marca'] });
  // v0.4.0 (R3-001): P2 depende de la condición "operaba sin Clave de Registro". Sin confirmarla, el emisor ve primero su plazo
  // incondicional (P4) y P2 aparece como condicionado; al confirmarla, P2 vuelve a ser el próximo.
  assert.equal(emisor.plazo.id, 'PAG-2026-006-P4');
  assert.ok(emisor.condicionales.some((p) => p.id === 'PAG-2026-006-P2'));
  assert.equal(urgencia(r, hoy, { perfiles: ['emisor_tarjetas'], supuestos: { redes_sin_clave: true } }).plazo.id, 'PAG-2026-006-P2', 'el emisor sin Clave tiene el plazo del Tercero fr. I');
  assert.ok(r.plazos.find((p) => p.id === 'PAG-2026-006-P3').perfiles.every((x) => ['adquirente', 'agregador'].includes(x)));
  assert.equal(plazoParaPerfiles(r.plazos.find((p) => p.id === 'PAG-2026-006-P3'), ['emisor_tarjetas']), false);
  assert.ok(marca.plazo);
  assert.ok(riesgo(r, ['emisor_tarjetas'], {}, hoy).valor > 0);
});
test('JUR-011: los plazos del transitorio Tercero llevan la condición de operar sin Clave de Registro', () => {
  const r = R('PAG-2026-006');
  for (const p of r.plazos.filter((x) => /Tercero/.test(x.fundamento))) assert.match(p.condicion, /sin Clave de Registro/, p.id);
});
test('JUR-011: cada evento cita un solo transitorio; no se agrupan destinatarios distintos', () => {
  for (const p of R('PAG-2026-006').plazos) assert.equal((p.fundamento.match(/Transitorio/g) || []).length, 1, p.id);
  const sep = R('PAG-2026-006').plazos.filter((p) => p.fecha === '2027-09-30').map((p) => p.fundamento).sort();
  assert.deepEqual(sep, ['Transitorio Décimo', 'Transitorio Octavo, primer supuesto', 'Transitorio Tercero, fr. III']);
});
test('JUR-011: topes de 2028 a 2030 individualizados y convalidación de 180 días como plazo de autoridad', () => {
  const r = R('PAG-2026-006');
  const fechas = r.plazos.map((p) => p.fecha);
  for (const f of ['2028-05-31', '2028-06-30', '2028-07-01', '2029-05-31', '2029-06-29', '2029-07-01', '2030-06-28', '2029-01-31']) assert.ok(fechas.includes(f), f);
  assert.match(r.plazos.find((p) => p.id === 'PAG-2026-006-P2').condicion, /180 días naturales/);
  assert.ok(!r.elementos_pendientes.some((e) => /Topes de cuotas de 2028/.test(e.descripcion)));
});
test('JUR-011/TEC-016: el ICS incluye la naturaleza de cada evento y no duplica UID', () => {
  const { texto, eventos } = generarICS(reformas, new Map(), '20261206T000000Z');
  const uids = texto.match(/^UID:.*$/gm);
  assert.equal(new Set(uids).size, eventos);
  assert.match(texto, /Naturaleza: Plazo de la autoridad/);
});

// ---------- JUR-006, JUR-020, R2-001, R2-002 ----------
test('JUR-006: FIS-2027-010 localiza el párrafo quinto del art. 153 y distingue PM y PF', () => {
  const r = R('FIS-2027-010');
  assert.equal(r.estado_verificacion, 'verificada');
  assert.ok(r.articulos.includes('153 párr. quinto'));
  // v0.4.0 (R3, JUR-006): redacción literal del art. 153 ("lo que suceda primero") y sin afirmar día límite de entero.
  assert.match(r.despues, /exigibilidad, devengo o pago, lo que suceda primero/);
  assert.match(r.despues, /no fija el día límite de entero/);
  assert.match(r.resumen, /no se extiende a personas morales/);
});
test('R2-001: FIS-2027-009 usa el texto legal ("parte efectivamente recibida u otorgada") y la excepción del art. 27 fr. XVIII', () => {
  const r = R('FIS-2027-009');
  assert.match(r.despues, /parte efectivamente recibida u otorgada/);
  assert.match(r.despues, /Excepción \(art\. 27 fr\. XVIII último párrafo\)/);
  assert.equal(/proporcional/i.test(r.despues), false, 'la ley no dice "proporcional"');
  assert.ok(r.elementos_pendientes.some((e) => e.alcance === 'interpretacion'));
});
test('R2-002: ADU-2026-001 en revisión; el plazo de la autoridad no se asigna al importador; multas del art. 185 acotadas', () => {
  const r = R('ADU-2026-001');
  // v0.5.6: vuelve a revisión (expectativa original): la regla 3.7.37 reformada remite a disposiciones de la ANAM no localizadas.
  assert.equal(r.estado_verificacion, 'requiere_revision');
  const p1 = r.plazos.find((p) => p.id === 'ADU-2026-001-P1');
  assert.equal(p1.naturaleza, 'autoridad'); assert.deepEqual(p1.perfiles, []);
  assert.match(r.despues, /solo para hidrocarburos y petrolíferos/);
  assert.match(r.despues, /20% o más inferior y omitió/);
});
test('JUR-020: la consulta del art. 23 Quáter 1 y los nuevos avisos son facultades; el Décimo incluye entidades financieras', () => {
  const r = R('PLD-2026-003');
  const p9 = r.plazos.find((p) => p.id === 'PLD-2026-003-P9'); const p11 = r.plazos.find((p) => p.id === 'PLD-2026-003-P11');
  assert.equal(p9.naturaleza, 'facultad'); assert.equal(p11.naturaleza, 'facultad');
  assert.match(p9.sujetos, /entidades financieras/); assert.match(p11.condicion, /entrada en vigor \(no la publicación\)/);
  assert.equal(p9.derivado, true);
});

// ---------- TEC-020 ----------
test('TEC-020: salto de línea, espacios o caracteres de control antes de una fórmula también se neutralizan', () => {
  for (const s of ['\n=1+1', ' =1+1', ' +SUMA(A1)', '\r\n@cmd', '​=HYPERLINK("x")', '\t-2']) {
    const c = csvCelda(s);
    assert.ok(c.replace(/^"/, '').startsWith("'"), JSON.stringify(s));
  }
  assert.equal(csvCelda('  texto normal'), '  texto normal');
  assert.equal(csvCelda('a\n=b'), '"a\n=b"', 'la fórmula en una línea posterior de la misma celda no se evalúa');
});

// ---------- Formato de captura (v0.3.0, solicitud del titular) ----------
import { formatearEntrada, num } from '../js/calc.js';
test('captura: separador de miles con coma, decimales conservados y lectura de "$" y comas', () => {
  assert.equal(formatearEntrada(120000000), '120,000,000');
  assert.equal(formatearEntrada('18000'), '18,000');
  assert.equal(formatearEntrada('1234567.5'), '1,234,567.5');
  assert.equal(formatearEntrada('$1,234,567.50'), '1,234,567.50', 'el signo de pesos es prefijo visual, no parte del valor');
  assert.equal(formatearEntrada('0.035'), '0.035');
  assert.equal(formatearEntrada('25'), '25');
  assert.equal(formatearEntrada(''), '');
  assert.equal(formatearEntrada('-1500'), '-1,500');
  assert.equal(formatearEntrada('1e-320'), '1e-320', 'texto no decimal simple: se deja para que la validación lo reporte');
  assert.equal(formatearEntrada('abc'), 'abc');
  assert.equal(num('$120,000,000'), 120000000);
  assert.equal(num(' $ 1,234.50 '), 1234.5);
  assert.equal(simJornada({ N: '25', S: '18,000', H0: '48', H1: '46' }).anual, simJornada({ N: 25, S: 18000, H0: 48, H1: 46 }).anual);
});
