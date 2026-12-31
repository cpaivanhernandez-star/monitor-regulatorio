// Simuladores con fórmula, unidades, supuestos, fuente y vigencia visibles. Ejemplos ficticios.
// Todos los factores provienen de data/parametros.json mediante parametrosSimulador() (TEC-003).
import { h, fmtMXN, fmtNum, fmtFecha, store } from './util.js';
import { simJornada, simCapituloX, simCoeficiente, simCEAV, simISN, simISRNomina, parametrosSimulador, formatearEntrada } from './calc.js';
import { enlaceFuente } from './vistas.js';

// Campos de captura en texto para mostrar separadores de miles (1,234,567). Los importes (MXN) llevan el signo de pesos
// como prefijo visual; las cantidades (personas, horas, porcentajes, coeficientes) no. El valor se reformatea al salir del campo.
function campo(id, etiqueta, valor, { unidad = '', paso = 'any', ayuda = '' } = {}) {
  const moneda = unidad === 'MXN';
  const inp = h('input', { id, type: 'text', inputmode: paso === 1 ? 'numeric' : 'decimal', autocomplete: 'off', spellcheck: 'false', value: formatearEntrada(valor), required: true, 'aria-describedby': ayuda ? `${id}-a` : null });
  inp.addEventListener('blur', () => { inp.value = formatearEntrada(inp.value); });
  const control = moneda ? h('span', { class: 'campo-moneda' }, h('span', { class: 'prefijo', 'aria-hidden': 'true' }, '$'), inp) : inp;
  const etiquetaTxt = `${etiqueta}${unidad ? ` (${unidad})` : ''}`;
  return { inp, el: h('label', { class: 'campo', for: id }, etiquetaTxt, control, ayuda ? h('small', { id: `${id}-a` }, ayuda) : null) };
}
function casilla(id, etiqueta, marcado = false) {
  const inp = h('input', { id, type: 'checkbox' });
  inp.checked = marcado;
  return { inp, el: h('label', { class: 'chk', for: id }, inp, etiqueta) };
}
function selector(id, etiqueta, opciones, valor = '', ayuda = '') {
  const inp = h('select', { id, 'aria-describedby': ayuda ? `${id}-a` : null }, opciones.map(([v, t]) => { const o = h('option', { value: v }, t); if (v === valor) o.selected = true; return o; }));
  return { inp, el: h('label', { class: 'campo', for: id }, etiqueta, inp, ayuda ? h('small', { id: `${id}-a` }, ayuda) : null) };
}

function tarjetaSim({ id, titulo, estado, campos, calcular, formula, supuestos, fuentes, vigencia, ctx }) {
  const salida = h('div', { class: 'sim-res', 'aria-live': 'polite' });
  const guardado = store.get(`sim-${id}`, null); // solo existe si el usuario activó "Recordar"
  if (guardado) for (const c of campos) if (guardado[c.inp.id] != null) { if (c.inp.type === 'checkbox') c.inp.checked = guardado[c.inp.id]; else c.inp.value = guardado[c.inp.id]; }
  const correr = () => {
    const vals = Object.fromEntries(campos.map((c) => [c.inp.id, c.inp.type === 'checkbox' ? c.inp.checked : c.inp.value]));
    store.set(`sim-${id}`, vals);
    let res;
    try { res = calcular(vals); } catch (e) { res = err([String(e.message || e)]); }
    salida.replaceChildren(...res.filter((x) => x != null)); // evita que un elemento opcional vacío se pinte como el texto "null"
  };
  for (const c of campos) { c.inp.addEventListener('input', correr); c.inp.addEventListener('change', correr); }
  const etiquetaEstado = { oficial: ['Parámetros verificados', 'v-verificada'], revision: ['Parámetros en revisión: resultado no oficial', 'v-requiere_revision'], supuesto: ['Tasa capturada por el usuario: resultado no oficial', 'v-requiere_revision'], tabla_verificada: ['Tabla verificada; UMA y salario mínimo son supuestos', 'v-requiere_revision'], isr: ['Enero verificado; desde febrero la UMA es supuesto', 'v-verificada'] }[estado];
  const art = h('article', { class: 'sim', id: `sim-${id}`, 'aria-labelledby': `sim-${id}-t` },
    h('header', {}, h('h3', { id: `sim-${id}-t` }, titulo), h('span', { class: `ins ${etiquetaEstado[1]}` }, etiquetaEstado[0])),
    h('div', { class: 'sim-cuerpo' }, h('form', { class: 'sim-campos', onsubmit: (e) => e.preventDefault() }, campos.map((c) => c.el)), salida),
    h('details', { class: 'sim-det' }, h('summary', {}, 'Fórmula, supuestos y fuentes'),
      h('p', {}, h('strong', {}, 'Fórmula: '), formula),
      h('ul', {}, supuestos.map((s) => h('li', {}, s))),
      h('p', {}, h('strong', {}, 'Vigencia de parámetros: '), vigencia),
      h('ul', { class: 'fuentes' }, fuentes.map((f) => h('li', {}, enlaceFuente(ctx.D.fuentesMap.get(f)))))));
  correr();
  return art;
}

const err = (errores) => [h('div', { class: 'error', role: 'alert' }, h('p', {}, 'Revisa los datos:'), h('ul', {}, errores.map((e) => h('li', {}, e))))];
const grande = (etq, val, sub) => h('div', { class: 'cifra' }, h('span', { class: 'cifra-e' }, etq), h('span', { class: 'cifra-v' }, val), sub ? h('span', { class: 'cifra-s' }, sub) : null);
const avisos = (arr) => (arr && arr.length ? h('ul', { class: 'avisos' }, arr.map((a) => h('li', {}, a))) : null);
const fmtBase = (n) => (n < 0 ? `${fmtMXN(n)} (pérdida)` : fmtMXN(n));

/** Aviso visible cuando el resultado no puede tomarse como determinación (JUR-003). */
const noConcluyente = (r) => (r.concluyente ? null : h('p', { class: 'aviso-fuerte', role: 'note' }, 'Resultado no concluyente: falta determinar si aplica una causal del art. 78-E o su alcance. Úsalo solo como referencia.'));

export function vistaSimuladores(cont, ctx) {
  let prm;
  try { prm = parametrosSimulador(ctx.D.parametrosMap); } catch (e) {
    cont.replaceChildren(h('div', { class: 'error', role: 'alert' }, h('h2', {}, 'Simuladores no disponibles'), h('p', {}, String(e.message || e))));
    return;
  }
  const P = ctx.D.parametrosMap;
  const causalesOpc = [['', 'Sin revisar (resultado no concluyente)'], ['ninguna', 'Revisé las causales: ninguna aplica'], ...prm.causales78E.map((c) => [c.fraccion, `Fr. ${c.fraccion} — ${c.descripcion} (${c.efecto})`])];

  // 1. Capítulo X
  const xR = casilla('x-res', 'Persona moral residente en México', true);
  const xT = casilla('x-t2', 'Tributa en el Título II de la LISR', true);
  const xI = campo('x-i', 'Ingresos acumulables del ejercicio', 120000000, { unidad: 'MXN' });
  const xD = campo('x-d', 'Deducciones autorizadas del ejercicio', 118000000, { unidad: 'MXN' });
  const xPTU = campo('x-ptu', 'PTU pagada en el ejercicio', 0, { unidad: 'MXN', ayuda: 'Se resta para determinar la utilidad fiscal (art. 9 LISR). Captura 0 si no aplica.' });
  const xDP = campo('x-dp', 'Deducciones de ejercicios anteriores no disminuidas', 0, { unidad: 'MXN', ayuda: 'Ya actualizadas. Captura 0 si no aplica.' });
  const xP = campo('x-p', 'Pérdidas fiscales pendientes', 5000000, { unidad: 'MXN', ayuda: 'Ya actualizadas. Captura 0 si no aplica.' });
  const xC = selector('x-c', 'Causal del art. 78-E', causalesOpc, '', 'Total: no aplica el mecanismo. Parcial, condicionada, indeterminada o sin revisar: el resultado se marca como no concluyente.');
  const fila = (k, a, b) => h('tr', {}, h('th', { scope: 'row' }, k), h('td', { class: 'num' }, fmtBase(a)), h('td', { class: 'num' }, b == null ? '—' : fmtBase(b)));
  const simX = tarjetaSim({ id: 'capx', titulo: 'ISR 2027: límite a deducciones y pérdidas (Capítulo X LISR)', estado: 'oficial', ctx, campos: [xR, xT, xI, xD, xPTU, xDP, xP, xC],
    calcular: (v) => {
      const r = simCapituloX({ ingresos: v['x-i'], deducciones: v['x-d'], ptu: v['x-ptu'], deduccionesPendientes: v['x-dp'], perdidas: v['x-p'], residente: v['x-res'], tituloII: v['x-t2'], causal: v['x-c'] }, prm.capx, prm.causales78E);
      if (!r.ok) return err(r.errores);
      if (!r.aplica) return [noConcluyente(r), grande('Base fiscal simplificada', fmtBase(r.sin.base), 'Sin efecto del Capítulo X'), h('p', {}, r.motivo), avisos(r.advertencias)];
      const { A, B } = r.escenarios;
      return [
        noConcluyente(r),
        grande(`Base fiscal simplificada con límites (escenario A)${r.concluyente ? '' : ' — no concluyente'}`, fmtBase(A.base), r.difieren ? `Escenario B: ${fmtBase(B.base)}` : 'Ambos escenarios coinciden'),
        h('p', { class: 'nota' }, 'Resultado ilustrativo, no una determinación fiscal: base antes de ISR, sin actualización, caducidad ni otros ajustes.'),
        h('div', { class: 'scroll' }, h('table', { class: 'num-t' },
          h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Concepto'), h('th', { scope: 'col' }, 'Sin límites'), h('th', { scope: 'col' }, 'Escenario A'))),
          h('tbody', {}, fila('Deducciones aplicadas', r.sin.deducible, A.deducible), fila('Utilidad (o pérdida) fiscal', r.sin.utilidad, A.utilidad), fila('Pérdidas aplicadas', r.sin.perdidaAplicada, A.perdidaAplicada), fila('Base fiscal simplificada', r.sin.base, A.base)))),
        h('p', {}, `Caso ${A.caso} del art. 78-B. Deducciones no disminuidas: ${fmtMXN(A.noDisminuidas)}. Pérdidas que quedan pendientes: ${fmtMXN(A.perdidasPendientes)}.`),
        r.difieren ? h('p', { class: 'nota' }, `Escenario B: ${B.motivo}`) : null,
        avisos(r.advertencias)];
    },
    formula: 'Requisitos concurrentes del art. 78-A: residente, Título II, ingresos > umbral y utilidad fiscal. Si deducciones totales ≤ ingresos × factor de comparación, límite = deducciones × factor de límite (caso I); si no, límite = ingresos × factor de comparación (caso II). Utilidad = ingresos − deducción limitada − PTU pagada. Pérdidas aplicables = mín(pérdidas, utilidad × factor de pérdidas), solo si hay utilidad. Factores en data/parametros.json.',
    supuestos: ['Escenario A: el límite opera antes de determinar la base. Escenario B: el mecanismo solo aplica si, sin límites, se determina utilidad fiscal. El art. 78-A admite ambas lecturas; ninguna se presenta como definitiva.', 'Las exclusiones parciales, condicionadas o de alcance indeterminado del art. 78-E (fr. III, V, VI, VII, VIII y IX) no se cuantifican: el resultado se marca como no concluyente. Mientras no indiques que revisaste las causales, también.', 'La PTU para el reparto se determina sin estos límites (art. 78-A); aquí solo se resta la PTU pagada.', 'No calcula actualización ni caducidad (20 ejercicios). Datos de ejemplo ficticios.'],
    fuentes: ['F-DOF-5803758'], vigencia: `Ejercicios a partir del ${fmtFecha(P.get('P-LISR-UMBRAL-78A').inicio_vigencia)}` });

  // 2. Coeficiente de utilidad
  const cR = casilla('c-res', 'Persona moral residente en México', true);
  const cC = campo('c-cu', 'Coeficiente de utilidad según art. 14 fr. I LISR', 0.035, { paso: '0.0001' });
  const cI = campo('c-i', 'Ingresos acumulables de la última anual presentada', 120000000, { unidad: 'MXN' });
  const cD = campo('c-d', 'Deducciones autorizadas de la última anual presentada', 118000000, { unidad: 'MXN' });
  const cK = selector('c-k', 'Causal del art. 78-E', causalesOpc, '');
  const simC = tarjetaSim({ id: 'cu', titulo: 'Pagos provisionales 2027: coeficiente de utilidad ajustado', estado: 'oficial', ctx, campos: [cR, cC, cI, cD, cK],
    calcular: (v) => {
      const r = simCoeficiente({ cu: v['c-cu'], ingresosUltimaAnual: v['c-i'], deduccionesUltimaAnual: v['c-d'], residente: v['c-res'], causal: v['c-k'] }, prm.capx, prm.causales78E);
      if (!r.ok) return err(r.errores);
      return [noConcluyente(r), grande(`Coeficiente ajustado${r.concluyente ? '' : ' — no concluyente'}`, fmtNum(r.cuAjustado, 4), r.aplica ? `Factor ${r.factor} · sin redondeo: ${r.cuAjustado}` : r.motivo),
        h('p', { class: 'nota' }, 'Se muestra con cuatro decimales solo para lectura; la regla de redondeo aplicable no se verificó y debe confirmarse antes de usar el coeficiente.'),
        avisos(r.advertencias)];
    },
    formula: 'Si deducciones ≤ ingresos × factor de comparación: coeficiente × factor A; si son mayores: coeficiente × factor B (factores en data/parametros.json).',
    supuestos: ['Solo ajusta el coeficiente. No calcula el pago provisional ni la disminución de pérdidas (limitada al 50% de la utilidad del periodo por el mismo transitorio).', 'Aplica a personas morales residentes con ingresos acumulables superiores al umbral en su última declaración anual; no aplica a los contribuyentes del art. 78-E.', 'Datos de ejemplo ficticios.'],
    fuentes: ['F-DOF-5803758'], vigencia: 'Pagos provisionales del ejercicio 2027' });

  // 3. Jornada
  const hDe = (y) => P.get(`P-JORNADA-MAX-${y}`);
  const jN = campo('j-n', 'Número de empleados', 25, { paso: 1 });
  const jS = campo('j-s', 'Sueldo mensual promedio', 18000, { unidad: 'MXN' });
  const jH0 = campo('j-h0', 'Jornada inicial', prm.jornada[2026], { unidad: 'h/semana', ayuda: `Parámetro verificado 2026: ${prm.jornada[2026]} h` });
  const jH1 = campo('j-h1', 'Jornada objetivo', prm.jornada[2027], { unidad: 'h/semana', ayuda: `Parámetro verificado: 2027 ${prm.jornada[2027]} h, 2028 ${prm.jornada[2028]} h, 2029 ${prm.jornada[2029]} h, 2030 ${prm.jornada[2030]} h. Editable como supuesto.` });
  const simJ = tarjetaSim({ id: 'jornada', titulo: 'Jornada: costo de mantener capacidad', estado: 'oficial', ctx, campos: [jN, jS, jH0, jH1],
    calcular: (v) => {
      const r = simJornada({ N: v['j-n'], S: v['j-s'], H0: v['j-h0'], H1: v['j-h1'] }); if (!r.ok) return err(r.errores);
      const legal = Object.values(prm.jornada).includes(+v['j-h1']);
      return [grande('Costo anual equivalente', fmtMXN(r.anual), `${fmtMXN(r.mensual)} al mes`),
        h('p', {}, `Horas semanales reducidas: ${fmtNum(r.horasReducidas)} h · Equivalentes de tiempo completo adicionales: ${fmtNum(r.equivalentes, 3)}`),
        legal ? null : h('p', { class: 'nota' }, 'La jornada objetivo no coincide con ningún parámetro legal 2026-2030: escenario del usuario.')];
    },
    formula: 'Horas reducidas = N × max(0, H0 − H1); equivalentes = horas reducidas ÷ H1; costo mensual = S × equivalentes; anual = mensual × 12.',
    supuestos: ['Escenario de mantenimiento de capacidad mediante contratación proporcional; no es una obligación de contratar ni un incremento salarial obligatorio.', 'Excluye cuotas de seguridad social, prestaciones, ISN y cambios de productividad.', 'La reducción de jornada no puede disminuir sueldos ni prestaciones.', 'Campos obligatorios; los vacíos no se toman como cero. Datos de ejemplo ficticios.'],
    fuentes: ['F-DOF-5786537'], vigencia: `${prm.jornada[2027]} h desde ${fmtFecha(hDe(2027).inicio_vigencia)} hasta ${fmtFecha(hDe(2027).fin_vigencia)}` });

  // 4. CEAV (tabla verificada desde v0.3.0; UMA y salario mínimo 2027 siguen siendo supuestos del usuario)
  const ceav = prm.ceav;
  const anios = Object.keys(ceav.valor[0].por_ejercicio);
  const eA = selector('e-anio', 'Ejercicio', anios.map((y) => [y, y]), anios[anios.length - 1], 'Solo ejercicios con tabla cargada; cualquier otro se rechaza.');
  const eS = campo('e-sbc', 'SBC diario del trabajador', 900, { unidad: 'MXN' });
  const eU = campo('e-uma', 'UMA diaria (supuesto)', '', { unidad: 'MXN', ayuda: `UMA 2026 (hasta el 31/01/2027): ${fmtMXN(P.get('P-UMA-2026-DIARIA').valor)}. La UMA 2027 no está publicada; captura el valor que quieras suponer.` });
  const eM = campo('e-sm', 'Salario mínimo diario (supuesto)', '', { unidad: 'MXN', ayuda: `Publicado para 2027: ${fmtMXN(P.get('P-SM-2027-GENERAL').valor)} general; ${fmtMXN(P.get('P-SM-2027-ZLFN').valor)} en la frontera norte.` });
  const simE = tarjetaSim({ id: 'ceav', titulo: 'Cuota patronal de cesantía y vejez', estado: ceav.oficial ? 'tabla_verificada' : 'revision', ctx, campos: [eA, eS, eU, eM],
    calcular: (v) => {
      const r = simCEAV({ sbc: v['e-sbc'], uma: v['e-uma'], sm: v['e-sm'], anio: v['e-anio'] }, ceav.valor, { oficial: ceav.oficial }); if (!r.ok) return err(r.errores);
      return [r.tablaVerificada ? null : h('p', { class: 'aviso-fuerte', role: 'note' }, 'Estimación no oficial. Los porcentajes no están cotejados con la tabla oficial; no lo uses para determinar cuotas.'),
        r.clasificacionDeterminada ? null : h('p', { class: 'aviso-fuerte', role: 'note' }, `Clasificación no determinada: el SBC cae entre dos rangos publicados. Cuota posible: ${fmtMXN(r.alternativa.cuotaDiaria)} (${fmtNum(r.alternativa.pct, 3)}%) o ${fmtMXN(r.cuotaDiaria)} (${fmtNum(r.pct, 3)}%).`),
        grande(`Cuota patronal diaria estimada ${r.anio}${r.tablaVerificada ? '' : ' (no oficial)'}${r.clasificacionDeterminada ? '' : ' — rango no determinado'}`, fmtMXN(r.cuotaDiaria), `${fmtNum(r.pct, 3)}% del SBC · rango ${r.fila} · ${fmtNum(r.vecesUMA, 4)} veces la UMA`),
        h('p', { class: 'nota' }, r.tablaVerificada ? 'Porcentaje de la tabla oficial del Segundo transitorio (DOF 16/12/2020). La UMA y el salario mínimo que capturas son supuestos: si no son los vigentes, el rango y la cuota cambian. Excluye retiro, cuota obrera y demás ramos.' : 'Porcentaje pendiente de cotejo con la tabla oficial. No usar como cálculo oficial. Excluye retiro, cuota obrera y demás ramos.'), avisos(r.notas)];
    },
    formula: 'Rango 1: SBC ≤ 1 salario mínimo. Rango 2: SBC > 1 SM y hasta 1.50 UMA. Rangos siguientes: intervalos continuos (límite superior del rango anterior, límite superior del rango] en veces la UMA, sin redondear el cociente. Cuota diaria = SBC × porcentaje del rango y del ejercicio.',
    supuestos: ['Los dos primeros rangos mezclan salario mínimo y UMA: inconsistencia documentada; el simulador aplica el criterio descrito en la fórmula.', 'No aplica una tasa única: usa el rango del SBC y el ejercicio elegido.', 'Solo costo patronal de cesantía y vejez; no incluye retenciones al trabajador.'],
    fuentes: ['F-DOF-5607729'], vigencia: `Ejercicios ${anios.join(' y ')}${ceav.oficial ? '' : ' (porcentajes en revisión)'}` });

  // 5. ISN
  const iB = campo('i-b', 'Base gravable de remuneraciones del mes', 500000, { unidad: 'MXN' });
  const iT = campo('i-t', 'Tasa (supuesto del usuario)', '', { unidad: '%', ayuda: 'La tasa de Nuevo León 2027 está pendiente de verificación. Captura la tasa de tu entidad desde su ley vigente.' });
  const simI = tarjetaSim({ id: 'isn', titulo: 'Impuesto sobre nóminas (entidad federativa)', estado: 'supuesto', ctx, campos: [iB, iT],
    calcular: (v) => { if (String(v['i-t']).trim() === '') return [h('p', { class: 'nota' }, 'Captura una tasa para calcular. No se generaliza ninguna tasa estatal.')]; const r = simISN({ base: v['i-b'], tasa: v['i-t'] }); if (!r.ok) return err(r.errores); return [grande('Impuesto estimado del mes', fmtMXN(r.impuesto), 'Con la tasa capturada')]; },
    formula: 'ISN = base gravable × tasa ÷ 100.',
    supuestos: ['No contempla exenciones, conceptos excluidos ni estímulos estatales.', 'La base y la tasa dependen de la ley de cada entidad.'],
    fuentes: [], vigencia: 'Según la ley estatal que captures' });

  // 6. ISR de nómina (habilitado en v0.5.7)
  const nM = selector('n-mes', 'Mes', [['enero', 'Enero de 2027'], ['feb-dic', 'Febrero a diciembre de 2027']], 'enero');
  const nP = selector('n-per', 'Periodo de pago', [['mensual', 'Mensual'], ['15', '15 días'], ['10', '10 días'], ['7', '7 días']], 'mensual');
  const nB = campo('n-b', 'Ingreso gravable del periodo', 12000, { unidad: 'MXN', ayuda: 'Sin la parte exenta.' });
  const nI = campo('n-i', 'Ingreso gravable total del mes', '', { unidad: 'MXN', ayuda: `Solo para 7, 10 o 15 días. Define el derecho al subsidio: hasta ${fmtMXN(prm.isr.limite)} al mes.` });
  const nU = campo('n-u', 'UMA mensual 2027 (supuesto)', '', { unidad: 'MXN', ayuda: 'Solo de febrero en adelante. El INEGI la publica en enero de 2027.' });
  const isr = tarjetaSim({ id: 'isr', titulo: 'ISR de nómina 2027', estado: 'isr', ctx, campos: [nM, nP, nB, nI, nU],
    calcular: (v) => {
      const r = simISRNomina({ mes: v['n-mes'], periodo: v['n-per'], base: v['n-b'], ingresoMes: v['n-i'], uma: v['n-u'] }, prm.isr); if (!r.ok) return err(r.errores);
      return [r.umaSupuesta ? h('p', { class: 'aviso-fuerte', role: 'note' }, 'Resultado no oficial: usa la UMA 2027 que capturaste.') : null,
        grande('ISR a retener en el periodo', fmtMXN(r.retencion), `ISR según tarifa ${fmtMXN(r.isr)} menos subsidio aplicado ${fmtMXN(r.aplicado)}`),
        h('p', {}, r.conDerecho ? `Subsidio del periodo: ${fmtMXN(r.subsidio)} (${fmtNum(r.pct)}% de la UMA mensual de ${fmtMXN(r.uma)}).` : `Sin subsidio: el ingreso del mes es cero o rebasa ${fmtMXN(prm.isr.limite)}.`),
        r.tramo ? h('p', { class: 'nota' }, `Tramo: desde ${fmtMXN(r.tramo.limite_inferior)}; cuota fija ${fmtMXN(r.tramo.cuota_fija)}; ${fmtNum(r.tramo.porcentaje)}% sobre el excedente.`) : null];
    },
    formula: 'ISR = cuota fija + (ingreso gravable − límite inferior) × porcentaje. Subsidio mensual = UMA mensual × 17.82% (enero) o 17.13% (desde febrero); por periodo = subsidio mensual ÷ 30.4 × días, sin exceder el mensual. Retención = máximo entre 0 e ISR − subsidio.',
    supuestos: ['No se retiene a quien en el mes solo perciba el salario mínimo general de su área geográfica (art. 96 LISR): el simulador no aplica esa regla.', 'No calcula exenciones, pagos por separación, aguinaldo, PTU, pagos catorcenales ni el ajuste anual.', 'En pagos de 7, 10 o 15 días no controla el subsidio ya aplicado en el mes; la suma no debe exceder el máximo mensual.', 'Datos de ejemplo ficticios.'],
    fuentes: ['F-SAT-RMF2027-A8', 'F-SIDOF-5809124', 'F-INEGI-UMA-2026', 'F-CD-LISR-2026'], vigencia: 'Tarifas: ejercicio 2027. Factor de 17.82%: enero de 2027; 17.13%: desde el 1 de febrero de 2027' });

  cont.replaceChildren(h('header', { class: 'vista-cab' }, h('h2', {}, 'Simuladores'),
    h('p', {}, 'Cada cálculo muestra fórmula, unidades, supuestos, fuentes y vigencia. Los factores provienen de la tabla única de parámetros. Los ejemplos son ficticios. Resultados informativos; no sustituyen un cálculo profesional.')),
    h('div', { class: 'sims' }, simX, simC, simJ, simE, simI, isr));
}
