// Lógica pura (sin DOM): estados, índice de exposición, urgencia, simuladores, checklist y exportaciones.
// Todos los parámetros normativos llegan desde data/parametros.json (fuente única, TEC-003).

/** Escala de exposición (TEC-012): con impacto 1-5 el índice alcanza 25, igual que las bandas publicadas. */
export const ESCALA_EXPOSICION = { directa: 5, condicionada: 3, indirecta_contractual: 2, indirecta: 1 };
export const EXPOSICION_RESIDUAL = 1;
export const BANDAS = [
  { max: 4, id: 'bajo', nombre: 'Bajo' },
  { max: 9, id: 'medio', nombre: 'Medio' },
  { max: 16, id: 'alto', nombre: 'Alto' },
  { max: 25, id: 'critico', nombre: 'Crítico' }
];

export function diasEntre(desdeISO, hastaISO) {
  const a = Date.UTC(...desdeISO.split('-').map((n, i) => (i === 1 ? n - 1 : +n)));
  const b = Date.UTC(...hastaISO.split('-').map((n, i) => (i === 1 ? n - 1 : +n)));
  return Math.round((b - a) / 86400000);
}

/** Estado temporal con fechas verificadas únicamente (TEC-014). */
export function estadoTemporal(r, hoy) {
  if (r.estado_juridico === 'derogada' || r.estado_juridico === 'sustituida') return { id: 'sin_efectos', nombre: 'Sin efectos' };
  if (['iniciativa', 'consulta', 'aprobada_sin_publicacion'].includes(r.estado_juridico)) return { id: 'en_proceso', nombre: 'En proceso' };
  if (!r.fecha_vigencia) return { id: 'sin_fecha', nombre: 'Vigencia sin confirmar' };
  if (!r.vigencia_verificada) return { id: 'vigencia_estimada', nombre: 'Vigencia sin confirmar (fecha estimada)' };
  if (r.fecha_vigencia > hoy) return { id: 'por_entrar', nombre: 'Por entrar en vigor' };
  const futuros = r.plazos.some((p) => p.verificado && p.fecha && p.fecha > hoy);
  return futuros ? { id: 'vigente_parcial', nombre: 'Vigente con plazos pendientes' } : { id: 'vigente', nombre: 'Vigente' };
}

export function banda(valor) {
  if (valor == null) return { id: 'indeterminado', nombre: 'Indeterminado' };
  if (valor === 0) return { id: 'no_aplicable', nombre: 'No aplicable' };
  return BANDAS.find((b) => valor <= b.max);
}

/**
 * Exposición por perfil (TEC-010, TEC-011). Cada entrada de aplicabilidad evalúa sus propios supuestos.
 * Devuelve {valor, tipo, motivo, porPerfil, incertidumbre}. valor: 1-5, 0 (no aplicable) o null (no determinado).
 */
export function exposicion(r, perfilesSel = [], supuestos = {}) {
  if (r.estado_verificacion === 'pendiente') return { valor: null, tipo: 'no_determinada', motivo: 'Registro sin evidencia oficial: no se estima exposición.', porPerfil: [], incertidumbre: [] };
  const entradas = perfilesSel.length
    ? perfilesSel.map((id) => r.aplicabilidad.find((a) => a.perfil === id) || { perfil: id, tipo: 'sin_documentar', supuestos: [], explicacion: 'Sin aplicabilidad documentada para este perfil.' })
    : r.aplicabilidad;
  const porPerfil = entradas.map((a) => {
    if (a.tipo in ESCALA_EXPOSICION) {
      const apagados = (a.supuestos || []).filter((s) => supuestos[s] === false);
      return apagados.length
        ? { perfil: a.perfil, tipo: a.tipo, valor: EXPOSICION_RESIDUAL, motivo: `Supuesto desactivado (${apagados.join(', ')}): exposición residual.` }
        : { perfil: a.perfil, tipo: a.tipo, valor: ESCALA_EXPOSICION[a.tipo], motivo: a.explicacion };
    }
    if (a.tipo === 'no_aplicable') return { perfil: a.perfil, tipo: a.tipo, valor: 0, motivo: a.explicacion };
    return { perfil: a.perfil, tipo: a.tipo, valor: null, motivo: a.explicacion };
  });
  const incertidumbre = porPerfil.filter((p) => p.valor == null).map((p) => p.perfil);
  const positivos = porPerfil.filter((p) => p.valor > 0);
  if (!porPerfil.length) return { valor: null, tipo: 'no_determinada', motivo: 'Sin aplicabilidad documentada.', porPerfil, incertidumbre };
  if (positivos.length) {
    const mejor = positivos.reduce((m, p) => (p.valor > m.valor ? p : m));
    const base = perfilesSel.length ? `Mayor exposición entre los perfiles elegidos: ${mejor.perfil} (${mejor.tipo})` : `Sin perfil seleccionado; peor caso documentado: ${mejor.perfil} (${mejor.tipo})`;
    const extra = incertidumbre.length ? ` Perfiles sin determinar: ${incertidumbre.join(', ')}.` : '';
    return { valor: mejor.valor, tipo: mejor.tipo, motivo: `${base}. ${mejor.motivo}${extra}`, porPerfil, incertidumbre };
  }
  if (!incertidumbre.length) return { valor: 0, tipo: 'no_aplicable', motivo: 'No aplicable a los perfiles seleccionados.', porPerfil, incertidumbre };
  return { valor: null, tipo: 'no_determinada', motivo: `Aplicabilidad no determinada para: ${incertidumbre.join(', ')}.`, porPerfil, incertidumbre };
}

/**
 * Perfiles destinatarios efectivos de un plazo (R3-001). Si el plazo no los declara, se toman los perfiles con aplicabilidad
 * directa o condicionada del registro (ya no "todos"). r es opcional para compatibilidad.
 */
export function perfilesDelPlazo(p, r = null) {
  if (p.perfiles && p.perfiles.length) return p.perfiles;
  return r ? r.aplicabilidad.filter((a) => a.tipo === 'directa' || a.tipo === 'condicionada').map((a) => a.perfil) : [];
}
/** ¿El plazo se dirige a alguno de los perfiles elegidos? Sin perfiles elegidos no se filtra (vista general). */
export function plazoParaPerfiles(p, perfilesSel = [], r = null) {
  if (!perfilesSel.length) return true;
  // R5-001: si la entidad declaró un perfil que la norma exceptúa del plazo (p. ej., IFPE en el A-2701), el plazo no le aplica,
  // aunque también haya elegido un perfil destinatario (una misma entidad con varios papeles en la red).
  if ((p.perfiles_exceptuados || []).some((x) => perfilesSel.includes(x))) return false;
  const dest = perfilesDelPlazo(p, r);
  return dest.length === 0 ? false : dest.some((x) => perfilesSel.includes(x));
}
/** Estado de las condiciones jurídicas de un plazo según los supuestos del usuario: aplica, no_aplica o no_determinado. */
export function estadoCondiciones(p, supuestos = {}) {
  const c = p.condiciones || [];
  if (!c.length) return 'aplica';
  if (c.some((id) => supuestos[id] === false)) return 'no_aplica';
  if (c.every((id) => supuestos[id] === true)) return 'aplica';
  return 'no_determinado';
}

export function proximoPlazo(r, hoy, soloVerificados = true) {
  return r.plazos
    .filter((p) => p.fecha && p.fecha >= hoy && (!soloVerificados || p.verificado))
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0] || null;
}

const ESCALA_URGENCIA = ['', 'Más de un año', 'En el año', 'Seis meses', 'Trimestre', 'Este mes'];
/**
 * Urgencia por obligación (TEC-013, R3-001, R3-003). Considera plazos de obligación verificados, con fecha y dirigidos a los
 * perfiles elegidos. Las condiciones de cada plazo se evalúan con los supuestos: "no aplica" lo excluye; "no determinado" lo
 * separa como condicional (no se presenta como incumplimiento). Un plazo marcado "Hecho" deja de alertar, sea pasado o
 * futuro; si es una obligación continua se reporta como implementada.
 */
export function urgencia(r, hoy, { perfiles = [], cumplidos = new Set(), supuestos = {} } = {}) {
  const enAlcance = r.plazos.filter((p) => p.verificado && p.fecha && p.naturaleza === 'obligacion' && plazoParaPerfiles(p, perfiles, r));
  const conEstado = enAlcance.map((p) => ({ p, cond: estadoCondiciones(p, supuestos) })).filter((x) => x.cond !== 'no_aplica');
  // Un plazo condicionado que el usuario marcó "Hecho" deja de pedir confirmación: haberlo cumplido implica que le aplicaba.
  const condicionales = conEstado.filter((x) => x.cond === 'no_determinado' && !cumplidos.has(x.p.id)).map((x) => x.p);
  const obligaciones = conEstado.filter((x) => x.cond === 'aplica' || cumplidos.has(x.p.id)).map((x) => x.p);
  const hechos = obligaciones.filter((p) => cumplidos.has(p.id));
  const pendientes = obligaciones.filter((p) => !cumplidos.has(p.id));
  const futuros = pendientes.filter((p) => p.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
  // Revisión v0.5.0: una obligación continua ya iniciada y no confirmada está "en vigor", no "vencida" (no hay entrega omitida).
  const vencidos = pendientes.filter((p) => p.fecha < hoy && !p.continua).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const enVigor = pendientes.filter((p) => p.fecha < hoy && p.continua).sort((a, b) => a.fecha.localeCompare(b.fecha));
  // R4-002: la naturaleza continua no depende de la fecha. Una obligación continua marcada "Hecho" se reporta como
  // implementada antes, durante y después de su fecha inicial; solo las entregas únicas se separan en cumplidas y anticipadas.
  const cumplidosPasados = hechos.filter((p) => !p.continua && p.fecha < hoy);
  const anticipados = hechos.filter((p) => !p.continua && p.fecha >= hoy);
  const implementadas = hechos.filter((p) => p.continua);
  const base = { vencidos, enVigor, cumplidos: cumplidosPasados, anticipados, implementadas, condicionales };
  // Los condicionados y las obligaciones en vigor se avisan aparte con avisosUrgencia() (R4-005), para no duplicarlos en la celda.
  if (futuros.length) {
    const p = futuros[0];
    const dias = diasEntre(hoy, p.fecha);
    const valor = dias <= 30 ? 5 : dias <= 90 ? 4 : dias <= 180 ? 3 : dias <= 365 ? 2 : 1;
    const aviso = vencidos.length ? ` · además ${vencidos.length} vencido(s) sin cumplimiento comprobado` : '';
    return { ...base, estado: vencidos.length ? 'proximo_y_vencido' : 'proximo', valor, nombre: `${ESCALA_URGENCIA[valor]}${aviso}`, plazo: p, dias };
  }
  if (vencidos.length) return { ...base, estado: 'vencido', valor: null, nombre: `Vencido el ${vencidos[0].fecha}: cumplimiento no comprobado${vencidos.length > 1 ? ` (${vencidos.length} plazos)` : ''}`, plazo: vencidos[0], dias: diasEntre(hoy, vencidos[0].fecha) };
  if (enVigor.length) return { ...base, estado: 'en_vigor', valor: null, nombre: `Obligación continua en vigor desde el ${enVigor[0].fecha}: confirma su implementación en el checklist`, plazo: enVigor[0], dias: diasEntre(hoy, enVigor[0].fecha) };
  if (condicionales.length) {
    const fut = condicionales.filter((p) => p.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
    const pas = condicionales.filter((p) => p.fecha < hoy).sort((a, b) => b.fecha.localeCompare(a.fecha));
    const prox = fut[0] || pas[0];
    const nombre = fut.length
      ? `Plazo condicionado (${prox.fecha}): confirma en "Condiciones de plazos específicos" si cumples la condición`
      : `Plazo condicionado ya transcurrido (${prox.fecha}): confirma si te aplicaba y, en su caso, si lo cumpliste`;
    return { ...base, estado: 'condicional', valor: null, nombre, plazo: prox, dias: diasEntre(hoy, prox.fecha) };
  }
  if (hechos.length) return { ...base, estado: 'cumplido', valor: null, nombre: implementadas.length && !cumplidosPasados.length && !anticipados.length ? 'Obligaciones continuas marcadas como implementadas (la implementación no acredita cumplimiento permanente)' : 'Plazos marcados como cumplidos en el checklist', plazo: hechos[0], dias: null };
  return { ...base, estado: 'sin_plazo', valor: null, nombre: 'Sin plazo de obligación verificado para los perfiles elegidos', plazo: null, dias: null };
}

/**
 * Avisos que la interfaz debe mostrar junto a la urgencia (R4-005): vencidos sin cumplimiento comprobado y plazos
 * condicionados sin confirmar, aunque exista un próximo vencimiento. Señala si un condicionado vence antes del próximo.
 */
export function avisosUrgencia(u) {
  const avisos = [];
  if (u.vencidos.length && u.estado !== 'vencido') avisos.push({ tipo: 'vencido', texto: `${u.vencidos.length} plazo(s) vencido(s) sin cumplimiento comprobado` });
  if (u.enVigor?.length && u.estado !== 'en_vigor') avisos.push({ tipo: 'en_vigor', texto: `${u.enVigor.length} obligación(es) continua(s) en vigor sin implementación confirmada` });
  if (u.condicionales.length && u.estado !== 'condicional') {
    const c = [...u.condicionales].sort((a, b) => a.fecha.localeCompare(b.fecha));
    const antes = u.plazo && u.estado.startsWith('proximo') ? c.filter((p) => p.fecha < u.plazo.fecha) : [];
    avisos.push({ tipo: 'condicional', texto: `${c.length} plazo(s) condicionado(s) sin confirmar${antes.length ? `; ${antes.length} vence(n) antes del próximo, el primero el ${antes[0].fecha}` : `; el primero el ${c[0].fecha}`}. Confírmalos en "Condiciones de plazos específicos".` });
  }
  return avisos;
}

/** Índice de exposición regulatoria (no es riesgo residual: no conoce controles internos). */
export function riesgo(r, perfilesSel, supuestos, hoy, cumplidos = new Set()) {
  const ex = exposicion(r, perfilesSel, supuestos);
  const valor = ex.valor == null ? null : ex.valor === 0 ? 0 : r.impacto * ex.valor;
  const sustento = r.estado_verificacion === 'verificada' ? 'verificado' : 'provisional'; // TEC-009
  return { impacto: r.impacto, exposicion: ex, valor, banda: banda(valor), sustento, urgencia: urgencia(r, hoy, { perfiles: perfilesSel, cumplidos, supuestos }) };
}

// ---------- Parámetros (fuente única) ----------
/** Construye los parámetros de los simuladores desde parametros.json. Falla si falta alguno. */
export function parametrosSimulador(pm) {
  const get = (id, tipo = 'number') => {
    const p = pm.get(id);
    if (!p || p.valor == null) throw new Error(`Parámetro faltante: ${id}`);
    if (p.estado !== 'verificado') throw new Error(`Parámetro no verificado: ${id} (${p.estado})`);
    const ok = tipo === 'tabla' ? Array.isArray(p.valor) && p.valor.length > 0 : typeof p.valor === 'number' && Number.isFinite(p.valor);
    if (!ok) throw new Error(`Parámetro con tipo inválido: ${id}`);
    return p;
  };
  // CEAV: se entrega con su estado; "oficial" indica si la tabla está verificada (lo está desde el 07/12/2026). Si vuelve a revisión, el simulador la rotula como no oficial.
  const ceav = pm.get('P-CEAV-TABLA');
  if (!ceav || !Array.isArray(ceav.valor) || !ceav.valor.length) throw new Error('Parámetro faltante: P-CEAV-TABLA');
  return {
    capx: {
      umbralIngresos: get('P-LISR-UMBRAL-78A').valor, comparacion: get('P-LISR-78B-UMBRAL').valor, limite: get('P-LISR-78B-FACTOR').valor,
      perdidas: get('P-LISR-78C-FACTOR').valor, cuA: get('P-LISR-CU-FACTOR-A').valor, cuB: get('P-LISR-CU-FACTOR-B').valor
    },
    causales78E: get('P-LISR-78E-CAUSALES', 'tabla').valor,
    jornada: Object.fromEntries([2026, 2027, 2028, 2029, 2030].map((y) => [y, get(`P-JORNADA-MAX-${y}`).valor])),
    ceav: { ...ceav, oficial: ceav.estado === 'verificado' },
    isr: {
      tarifas: get('P-ISR-NOMINA-2027', 'tabla').valor, limite: get('P-SUBEMP-LIMITE-2027').valor, pctEnero: get('P-SUBEMP-PCT-ENE-2027').valor,
      pct: get('P-SUBEMP-PCT-2027').valor, uma2026: get('P-UMA-2026-MENSUAL').valor
    }
  };
}

// ---------- Simuladores ----------
/** Convierte a número. Vacío, nulo o texto no numérico -> NaN (TEC-006: vacío no equivale a cero). */
export const num = (x) => {
  if (typeof x === 'number') return x;
  // Acepta separadores de miles, signo de pesos y espacios tal como los muestra la interfaz ("$1,234.50").
  const s = String(x ?? '').trim().replace(/[,\s$]/g, '');
  return s === '' ? NaN : Number(s);
};

/**
 * Formato de captura: separa miles con coma y conserva los decimales tal como se escribieron ("1234567.5" → "1,234,567.5").
 * El signo de pesos no se escribe en el valor: la interfaz lo muestra como prefijo solo en los campos de importe (MXN).
 * Un texto que no es un número decimal simple se devuelve sin cambios para que la validación lo reporte.
 */
export function formatearEntrada(x) {
  const crudo = String(x ?? '').trim();
  const limpio = crudo.replace(/[,\s$]/g, '');
  const m = /^(-)?(\d+)(\.\d*)?$/.exec(limpio);
  if (!m) return crudo;
  const entero = m[2].replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${m[1] || ''}${entero}${m[3] || ''}`;
}
const valido = (x) => Number.isFinite(x);
function exigir(errores, etiqueta, v, { min = 0, max = Infinity, entero = false, minExclusivo = false } = {}) {
  if (!valido(v)) { errores.push(`${etiqueta}: campo obligatorio; captura un número.`); return; }
  if (minExclusivo ? v <= min : v < min) errores.push(`${etiqueta}: debe ser ${minExclusivo ? 'mayor a' : 'mayor o igual a'} ${min}.`);
  if (v > max) errores.push(`${etiqueta}: valor fuera de rango (máximo ${max.toLocaleString('es-MX')}).`);
  if (entero && !Number.isInteger(v)) errores.push(`${etiqueta}: debe ser un número entero.`);
}

/** Garantiza que ningún resultado numérico sea Infinity o NaN (TEC-006). */
function resultadoFinito(res) {
  const malos = Object.entries(res).filter(([, v]) => typeof v === 'number' && !Number.isFinite(v)).map(([k]) => k);
  return malos.length ? { ok: false, errores: [`Resultado no finito (${malos.join(', ')}): revisa los datos capturados.`] } : res;
}

/** Escenario de mantenimiento de capacidad mediante contratación proporcional. */
export function simJornada({ N, S, H0, H1 }) {
  const n = num(N), s = num(S), h0 = num(H0), h1 = num(H1);
  const errores = [];
  exigir(errores, 'Número de empleados', n, { max: 1000000, entero: true });
  exigir(errores, 'Sueldo mensual promedio', s, { max: 100000000 });
  // TEC-006: jornada semanal entre 1 y 168 horas; valores como 1e-320 se rechazan en lugar de producir Infinity.
  exigir(errores, 'Jornada inicial', h0, { min: 1, max: 168 });
  exigir(errores, 'Jornada objetivo', h1, { min: 1, max: 168 });
  if (errores.length) return { ok: false, errores };
  const horasReducidas = n * Math.max(0, h0 - h1);
  const equivalentes = horasReducidas / h1;
  const mensual = s * equivalentes;
  return resultadoFinito({ ok: true, horasReducidas, equivalentes, mensual, anual: mensual * 12 });
}

// '' = causales del art. 78-E sin revisar (resultado no concluyente); 'ninguna' = el usuario confirmó que ninguna aplica.
function efectoCausal(causal, causales = []) {
  if (!causal) return { efecto: 'sin_revisar', causal: null };
  if (causal === 'ninguna') return { efecto: 'ninguno', causal: null };
  const c = causales.find((x) => x.fraccion === causal);
  if (!c) return { efecto: 'desconocido', causal: null };
  return { efecto: c.efecto, causal: c };
}

/** Cálculo con límites (arts. 78-B y 78-C) sobre importes ya validados. Conserva el signo de la pérdida (TEC-001). */
function conLimites(I, D, DP, PTU, P, f) {
  const total = D + DP;
  const tope = I * f.comparacion;
  const caso = total <= tope ? 'I' : 'II';
  const limite = caso === 'I' ? total * f.limite : tope;
  const deducible = Math.min(total, limite);
  const utilidad = I - deducible - PTU;
  const perdidaAplicada = utilidad > 0 ? Math.min(P, utilidad * f.perdidas) : 0;
  return { caso, tope, limite, deducible, utilidad, perdidaAplicada, base: utilidad - perdidaAplicada, noDisminuidas: total - deducible, perdidasPendientes: P - perdidaAplicada };
}

/**
 * Capítulo X LISR (arts. 78-A a 78-E). Base fiscal simplificada antes de ISR (TEC-002).
 * Requisitos concurrentes del art. 78-A (JUR-001) y efecto de la causal del art. 78-E (JUR-003).
 * Escenario A: el límite opera antes de determinar la base. Escenario B: solo aplica si sin límites hay utilidad fiscal.
 */
export function simCapituloX({ ingresos, deducciones, ptu, deduccionesPendientes, perdidas, residente = true, tituloII = true, causal = '' }, f, causales = []) {
  if (!f) throw new Error('Faltan los parámetros del Capítulo X.');
  const I = num(ingresos), D = num(deducciones), PTU = num(ptu), DP = num(deduccionesPendientes), P = num(perdidas);
  const errores = [];
  const MAX = 1e13;
  exigir(errores, 'Ingresos acumulables', I, { max: MAX });
  exigir(errores, 'Deducciones autorizadas', D, { max: MAX });
  exigir(errores, 'PTU pagada en el ejercicio', PTU, { max: MAX });
  exigir(errores, 'Deducciones pendientes de ejercicios anteriores', DP, { max: MAX });
  exigir(errores, 'Pérdidas fiscales pendientes', P, { max: MAX });
  if (errores.length) return { ok: false, errores };

  const utilSin = I - D - PTU;
  const perdSin = utilSin > 0 ? Math.min(P, utilSin) : 0;
  const sin = { deducible: D, utilidad: utilSin, perdidaAplicada: perdSin, base: utilSin - perdSin };

  const requisitos = [
    { id: 'residente', ok: !!residente, texto: 'Persona moral residente en México' },
    { id: 'tituloII', ok: !!tituloII, texto: 'Tributa en el Título II de la LISR' },
    { id: 'ingresos', ok: I > f.umbralIngresos, texto: `Ingresos acumulables superiores a ${f.umbralIngresos.toLocaleString('es-MX')} pesos` }
  ];
  const { efecto, causal: c } = efectoCausal(causal, causales);
  const advertencias = [];
  if (efecto === 'desconocido') return { ok: false, errores: ['Causal del art. 78-E no reconocida.'] };
  if (efecto === 'sin_revisar') advertencias.push('No se indicó si aplica alguna causal del art. 78-E. Revísalas antes de usar el resultado.');
  if (['parcial', 'condicionado', 'indeterminado'].includes(efecto)) advertencias.push(`Causal fr. ${c.fraccion} (${efecto}): ${c.nota} El simulador no cuantifica la parte excluida ni verifica las condiciones; el resultado no es concluyente.`);
  const concluyente = efecto === 'ninguno' || efecto === 'total';

  const fallan = requisitos.filter((x) => !x.ok);
  if (fallan.length || efecto === 'total') {
    const motivo = efecto === 'total' ? `Exclusión total por el art. 78-E, fr. ${c.fraccion} (${c.descripcion}).` : `No se cumple: ${fallan.map((x) => x.texto).join('; ')}.`;
    return { ok: true, aplica: false, motivo, requisitos, sin, escenarios: null, advertencias, concluyente: efecto === 'total' || concluyente };
  }
  const calc = conLimites(I, D, DP, PTU, P, f);
  const A = { aplica: true, ...calc };
  const B = utilSin > 0 ? { aplica: true, ...calc } : { aplica: false, motivo: 'Sin límites el contribuyente no determina utilidad fiscal; bajo esta lectura del art. 78-A no aplica el mecanismo.', base: sin.base, deducible: D, utilidad: utilSin, perdidaAplicada: perdSin, noDisminuidas: 0, perdidasPendientes: P - perdSin };
  return { ok: true, aplica: true, requisitos, sin, escenarios: { A, B }, difieren: A.base !== B.base, advertencias, concluyente };
}

/** Coeficiente de utilidad para pagos provisionales 2027 (Segundo transitorio, fr. I, inciso a). */
export function simCoeficiente({ cu, ingresosUltimaAnual, deduccionesUltimaAnual, residente = true, causal = '' }, f, causales = []) {
  if (!f) throw new Error('Faltan los parámetros del Capítulo X.');
  const c = num(cu), I = num(ingresosUltimaAnual), D = num(deduccionesUltimaAnual);
  const errores = [];
  exigir(errores, 'Coeficiente de utilidad', c, { max: 1 });
  exigir(errores, 'Ingresos acumulables de la última anual', I, { max: 1e13 });
  exigir(errores, 'Deducciones autorizadas de la última anual', D, { max: 1e13 });
  if (errores.length) return { ok: false, errores };
  const { efecto, causal: ca } = efectoCausal(causal, causales);
  if (efecto === 'desconocido') return { ok: false, errores: ['Causal del art. 78-E no reconocida.'] };
  const concluyente = efecto === 'ninguno' || efecto === 'total';
  const base = { factor: 1, cuAjustado: c, advertencias: [], concluyente };
  if (!residente) return { ok: true, aplica: false, ...base, motivo: 'Solo aplica a personas morales residentes en México.' };
  if (I <= f.umbralIngresos) return { ok: true, aplica: false, ...base, motivo: `Ingresos de la última anual no superiores a ${f.umbralIngresos.toLocaleString('es-MX')} pesos.` };
  if (efecto === 'total') return { ok: true, aplica: false, ...base, motivo: `Excluido por el art. 78-E, fr. ${ca.fraccion}.` };
  const advertencias = ['parcial', 'condicionado', 'indeterminado'].includes(efecto) ? [`Causal fr. ${ca.fraccion} (${efecto}): ${ca.nota} Verifica si la exclusión alcanza al pago provisional; resultado no concluyente.`]
    : efecto === 'sin_revisar' ? ['No se indicó si aplica alguna causal del art. 78-E; resultado no concluyente.'] : [];
  const factor = D <= I * f.comparacion ? f.cuA : f.cuB;
  return { ok: true, aplica: true, factor, cuAjustado: c * factor, advertencias, concluyente };
}

/**
 * Cuota patronal CEAV por ejercicio (TEC-007). Clasificación sin redondeo previo (TEC-008): el SBC se compara contra
 * intervalos continuos. Fila 1: SBC ≤ 1 salario mínimo. Fila k (k ≥ 2): (hasta de la fila anterior, hasta] en veces la UMA;
 * la última fila es abierta. Desde el 07/12/2026 la tabla está cotejada (tablaVerificada); un cociente entre dos rangos
 * publicados se reporta como clasificación no determinada (R3-002). UMA y salario mínimo son supuestos del usuario.
 */
export function simCEAV({ sbc, uma, sm, anio }, tabla, { oficial = false } = {}) {
  const S = num(sbc), U = num(uma), M = num(sm), Y = String(anio ?? '');
  const errores = [];
  exigir(errores, 'SBC diario', S, { min: 0, minExclusivo: true, max: 1e6 });
  exigir(errores, 'UMA diaria (supuesto)', U, { min: 0, minExclusivo: true, max: 1e5 });
  exigir(errores, 'Salario mínimo diario (supuesto)', M, { min: 0, minExclusivo: true, max: 1e5 });
  if (!Array.isArray(tabla) || tabla.length < 2) errores.push('No hay tabla de porcentajes disponible.');
  if (errores.length) return { ok: false, errores };
  const soportados = Object.keys(tabla[0].por_ejercicio).filter((y) => tabla.every((t) => t.por_ejercicio[y] != null));
  if (!soportados.includes(Y)) return { ok: false, errores: [`Ejercicio no soportado: ${Y || 'sin dato'}. Disponibles: ${soportados.join(', ')}.`] };
  const veces = S / U; // sin redondear
  let fila;
  if (S <= M) fila = tabla[0];
  else {
    for (let i = 1; i < tabla.length; i++) {
      const t = tabla[i];
      if (t.hasta == null || veces <= t.hasta) { fila = t; break; }
    }
  }
  if (!fila) return { ok: false, errores: [`No hay rango para ${veces} veces la UMA.`] };
  const pct = fila.por_ejercicio[Y];
  const notas = [];
  if (S > M && veces <= 1) notas.push('El SBC supera 1 SM pero no 1 UMA: caso afectado por la mezcla de unidades SM/UMA de la tabla.');
  // R3-002: un cociente entre dos rangos publicados (p. ej. 2.0049, entre 2.00 y 2.01) no tiene clasificación normativa;
  // se muestran ambas tasas posibles y el resultado no se presenta como determinado.
  let clasificacionDeterminada = true, alternativa = null;
  const i = tabla.indexOf(fila);
  if (i > 1 && fila.desde != null && veces < fila.desde) {
    clasificacionDeterminada = false;
    const ant = tabla[i - 1];
    alternativa = { fila: ant.rango, pct: ant.por_ejercicio[Y], cuotaDiaria: S * ant.por_ejercicio[Y] / 100 };
    notas.push(`Clasificación no determinada: el cociente (${veces.toFixed(4)}) cae entre ${ant.hasta} y ${fila.desde}, y la tabla no fija regla de redondeo. Puede corresponder a ${ant.rango} (${ant.por_ejercicio[Y]}%) o a ${fila.rango} (${pct}%).`);
  }
  if (!oficial) notas.push('Estimación no oficial: los porcentajes siguen en revisión contra la tabla oficial del Segundo transitorio.');
  const tablaVerificada = oficial;
  return resultadoFinito({ ok: true, fila: fila.rango, pct, vecesUMA: veces, cuotaDiaria: S * pct / 100, anio: Y, notas, tablaVerificada, clasificacionDeterminada, alternativa, oficial: tablaVerificada && clasificacionDeterminada });
}

export function simISN({ base, tasa }) {
  const B = num(base), T = num(tasa);
  const errores = [];
  exigir(errores, 'Base gravable', B, { max: 1e12 });
  exigir(errores, 'Tasa', T, { max: 100 });
  if (errores.length) return { ok: false, errores };
  return { ok: true, impuesto: B * T / 100 };
}

const centavos = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
/**
 * Retención de ISR por salarios 2027 (art. 96 LISR; Anexo 8 RMF 2027) y subsidio para el empleo (decreto DOF 28/12/2026).
 * Enero usa 17.82% de la UMA 2026; desde febrero, 17.13% de la UMA 2027 que capture el usuario mientras no se publique.
 */
export function simISRNomina({ mes, periodo, base, ingresoMes, uma }, f) {
  const B = num(base), mensual = periodo === 'mensual', enero = mes === 'enero';
  const M = mensual ? B : num(ingresoMes), U = enero ? f.uma2026 : num(uma);
  const errores = [];
  if (!['enero', 'feb-dic'].includes(mes)) errores.push('Mes: elige enero o febrero a diciembre.');
  const tramos = f.tarifas.filter((t) => t.periodo === periodo);
  if (!tramos.length) errores.push('Periodo de pago: sin tarifa cargada.');
  exigir(errores, 'Ingreso gravable del periodo', B, { max: 1e9 });
  if (!mensual) exigir(errores, 'Ingreso gravable total del mes', M, { max: 1e9 });
  if (!enero) exigir(errores, 'UMA mensual 2027 (supuesto)', U, { minExclusivo: true, max: 1e6 });
  if (!errores.length && M < B) errores.push('Ingreso gravable total del mes: no puede ser menor que el del periodo.');
  if (errores.length) return { ok: false, errores };
  const bc = centavos(B);
  const tramo = [...tramos].reverse().find((t) => bc >= t.limite_inferior) || null;
  const isr = tramo ? centavos(tramo.cuota_fija + (bc - tramo.limite_inferior) * tramo.porcentaje / 100) : 0;
  const pct = enero ? f.pctEnero : f.pct, maximo = U * pct / 100, conDerecho = bc > 0 && centavos(M) <= f.limite;
  const subsidio = conDerecho ? centavos(mensual ? maximo : Math.min(maximo, maximo / 30.4 * Number(periodo))) : 0;
  return resultadoFinito({ ok: true, isr, subsidio, aplicado: Math.min(isr, subsidio), retencion: centavos(Math.max(0, isr - subsidio)), pct, uma: U, conDerecho, tramo, umaSupuesta: !enero });
}

// ---------- Checklist (TEC-015) ----------
export function filasChecklist(reformas, estado, hoy) {
  return reformas.flatMap((r) => {
    const acciones = r.acciones.map((a, i) => {
      const id = `${r.id}-A${i + 1}`;
      const pp = r.plazos.filter((p) => p.fecha && p.fecha >= hoy).sort((x, y) => x.fecha.localeCompare(y.fecha))[0];
      return { id, tipo: 'accion', registro: r.id, obligacion: r.titulo, sujeto: r.sujetos.join('; '), accion: a,
        plazo: pp ? `${pp.fecha}${pp.verificado ? '' : ' (sin verificar)'}` : 'Sin plazo con fecha', responsable: r.responsables_sugeridos.join(', '),
        evidencia: `Documento, registro o acta que acredite: ${a.charAt(0).toLowerCase()}${a.slice(1)}`, verificacion: r.estado_verificacion, estado: estado[id] || 'pendiente', perfiles: [] };
    });
    // Un renglón por plazo de obligación verificado con fecha: permite marcar cada vencimiento como cumplido (TEC-013).
    const plazos = r.plazos.filter((p) => p.naturaleza === 'obligacion' && p.verificado && p.fecha).map((p) => ({
      id: p.id, tipo: 'plazo', registro: r.id, obligacion: r.titulo, sujeto: p.condicion ? `${p.sujetos}. ${p.condicion}` : p.sujetos, accion: p.descripcion,
      plazo: `${p.fecha}${p.fecha < hoy ? ' (vencido)' : ''}${p.derivado ? ' (fecha derivada)' : ''}`, responsable: r.responsables_sugeridos.join(', '),
      evidencia: `Acuse o constancia del cumplimiento: ${p.localizador}`, verificacion: r.estado_verificacion, estado: estado[p.id] || 'pendiente', perfiles: p.perfiles }));
    return [...plazos, ...acciones];
  });
}
/** IDs de plazos marcados como hechos (para la urgencia). */
export const plazosCumplidos = (estado) => new Set(Object.entries(estado || {}).filter(([k, v]) => v === 'hecho' && /-P\d+$/.test(k)).map(([k]) => k));
/** Actualiza el modelo y el mapa de estados a la vez, para que cualquier exportación posterior los vea. */
export function actualizarEstadoChecklist(filas, estado, id, valor) {
  estado[id] = valor;
  const f = filas.find((x) => x.id === id);
  if (f) f.estado = valor;
  return f;
}

// ---------- Exportaciones ----------
const icsEsc = (s) => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const octetos = (s) => new TextEncoder().encode(s).length;
/** Plegado RFC 5545 §3.1: líneas de hasta 75 octetos UTF-8, sin partir caracteres (TEC-017). */
export function plegar(linea) {
  const out = [];
  let actual = '';
  let limite = 75;
  for (const ch of linea) {
    if (octetos(actual + ch) > limite) { out.push(actual); actual = ' ' + ch; limite = 75; }
    else actual += ch;
  }
  out.push(actual);
  return out.join('\r\n');
}
export const marcaTiempoICS = (d = new Date()) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); // TEC-018

export const NATURALEZA = { obligacion: 'Obligación', facultad: 'Facultad', autoridad: 'Plazo de la autoridad', vigencia: 'Vigencia' };

/** ICS solo con plazos verificados, con fecha expresa (no derivada). Incluye sujeto, condición y localizador (TEC-016). */
export function generarICS(reformas, fuentesMap, stamp = marcaTiempoICS(), marca = '') {
  const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Monitor Regulatorio Mexico 2027 - Hector I. Hernandez C.//ES', 'CALSCALE:GREGORIAN', plegar('X-WR-CALNAME:Monitor Regulatorio México 2027 (plazos verificados)'), 'X-WR-TIMEZONE:America/Monterrey'];
  if (marca) lineas.push(plegar(`X-WR-CALDESC:${icsEsc(marca)}`));
  let n = 0;
  for (const r of reformas) for (const p of r.plazos) {
    if (!p.verificado || p.derivado || !p.fecha) continue;
    const d = p.fecha.replace(/-/g, '');
    const fin = new Date(Date.UTC(+p.fecha.slice(0, 4), +p.fecha.slice(5, 7) - 1, +p.fecha.slice(8, 10) + 1));
    const d2 = fin.toISOString().slice(0, 10).replace(/-/g, '');
    const f = fuentesMap.get(p.fuente);
    const desc = [r.titulo, `Naturaleza: ${NATURALEZA[p.naturaleza] || p.naturaleza}`, `Fundamento: ${p.fundamento}${p.localizador && p.localizador !== p.fundamento ? ` (${p.localizador})` : ''}`, `Sujetos: ${p.sujetos}`, p.condicion ? `Condición: ${p.condicion}` : null,
      'La obligación aplica solo si la entidad está en el supuesto; revisa la aplicabilidad en la ficha.', `Fuente: ${f ? f.url : p.fuente}`, 'Informativo; no es asesoría.'].filter(Boolean).join('\n');
    lineas.push('BEGIN:VEVENT', `UID:${p.id}@monitor-regulatorio-mx`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${d2}`,
      plegar(`SUMMARY:${icsEsc(`[${r.id}]${p.naturaleza === 'obligacion' ? '' : ` (${NATURALEZA[p.naturaleza]})`} ${p.descripcion}`)}`), plegar(`DESCRIPTION:${icsEsc(desc)}`), 'END:VEVENT');
    n++;
  }
  lineas.push('END:VCALENDAR');
  return { texto: lineas.join('\r\n') + '\r\n', eventos: n };
}

/** Celda CSV con neutralización de fórmulas (TEC-020, OWASP CSV Injection). */
export function csvCelda(v) {
  if (typeof v === 'number') return String(v);
  let s = Array.isArray(v) ? v.join(' | ') : String(v ?? '');
  // TEC-020: se neutraliza también si el disparador va precedido de espacios o caracteres de control (p. ej. "\n=1+1").
  if (/^[\s\u0000-\u001f\u007f\u00a0\u2000-\u200b\ufeff]*[=+\-@]/.test(s) || /^[\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
export function generarCSV(filas, columnas) {
  const enc = columnas.map((c) => csvCelda(c.titulo)).join(',');
  const cuerpo = filas.map((f) => columnas.map((c) => csvCelda(typeof c.valor === 'function' ? c.valor(f) : f[c.valor])).join(','));
  return '\uFEFF' + [enc, ...cuerpo].join('\r\n') + '\r\n';
}

export function plazosPlanos(reformas) {
  return reformas.flatMap((r) => r.plazos.map((p) => ({ ...p, registro: r.id, titulo: r.titulo, materias: r.materias, estado_verificacion: r.estado_verificacion })))
    .sort((a, b) => (a.fecha || '9999').localeCompare(b.fecha || '9999'));
}
