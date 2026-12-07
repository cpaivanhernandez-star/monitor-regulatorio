// Calendario: lista y vista mensual; vigencia frente a vencimiento; exportación ICS (verificados) y CSV.
import { h, fmtFecha, MESES_LARGOS, descargar, copiar, anunciar } from './util.js';
import { plazosPlanos, generarICS, generarCSV } from './calc.js';
import { MARCA_EXPORT } from './proteccion.js';
import { abrirFicha } from './vistas.js';
import { ETQ } from './filtros.js';

const CLASE = { entrada_vigor: 'vigencia', inicio_aplicacion: 'vigencia', publicacion: 'vigencia', cumplimiento: 'vencimiento', presentacion: 'vencimiento', implementacion: 'vencimiento', periodo: 'periodo' };
const CLASE_TXT = { vigencia: 'Vigencia o inicio de aplicación', vencimiento: 'Vencimiento o entrega', periodo: 'Periodo' };

export function salidaExportacion(nombre, texto, tipo) {
  if (descargar(nombre, texto, tipo)) { anunciar(`Descarga de ${nombre} iniciada`); }
  const area = h('textarea', { class: 'export', readonly: true, rows: 6, 'aria-label': `Contenido de ${nombre}` });
  area.value = texto;
  return h('div', { class: 'exportado' }, h('p', { class: 'nota' }, `Si la descarga no inicia (por ejemplo, dentro de una vista incrustada), copia el contenido de ${nombre}:`), area,
    h('button', { class: 'btn sec', type: 'button', onclick: async () => anunciar((await copiar(texto)) ? 'Copiado' : 'No se pudo copiar; selecciona el texto manualmente') }, 'Copiar contenido'));
}

const COLS_CSV = (ctx) => [{ titulo: 'fecha', valor: 'fecha' }, { titulo: 'registro', valor: 'registro' }, { titulo: 'tipo', valor: 'tipo' }, { titulo: 'descripcion', valor: 'descripcion' }, { titulo: 'fundamento', valor: 'fundamento' }, { titulo: 'localizador', valor: 'localizador' }, { titulo: 'naturaleza', valor: 'naturaleza' }, { titulo: 'sujetos', valor: 'sujetos' }, { titulo: 'perfiles', valor: (p) => (p.perfiles || []).join(' | ') }, { titulo: 'condicion', valor: 'condicion' }, { titulo: 'verificado', valor: (p) => (p.verificado ? 'si' : 'no') }, { titulo: 'derivado', valor: (p) => (p.derivado ? 'si' : 'no') }, { titulo: 'fuente', valor: (p) => ctx.D.fuentesMap.get(p.fuente)?.url || p.fuente }];

export function vistaCalendario(cont, ctx) {
  const st = ctx.cal || (ctx.cal = { modo: 'lista', soloVerif: false, clase: '', materia: '', mes: ctx.hoy.slice(0, 7) < '2027-01' ? '2027-01' : ctx.hoy.slice(0, 7) });
  const todos = plazosPlanos(ctx.D.reformas);
  const reg = new Map(ctx.D.reformas.map((r) => [r.id, r]));
  const zona = h('div', { class: 'cal-zona' });
  const salida = h('div');
  const filtrados = () => todos.filter((p) => (!st.soloVerif || p.verificado) && (!st.clase || CLASE[p.tipo] === st.clase) && (!st.materia || p.materias.includes(st.materia)));

  const item = (p) => h('li', { class: `pz c-${CLASE[p.tipo]}` },
    h('span', { class: 'pz-f' }, p.fecha ? fmtFecha(p.fecha) : 'Sin fecha'),
    h('span', { class: 'pz-c' }, CLASE_TXT[CLASE[p.tipo]]),
    h('button', { type: 'button', class: 'enlace', onclick: () => abrirFicha(reg.get(p.registro), ctx) }, `${p.registro}: ${p.descripcion}`),
    h('span', { class: `ins ${p.verificado ? 'v-verificada' : 'v-requiere_revision'}` }, p.verificado ? (p.derivado ? 'Verificado · fecha derivada' : 'Verificado') : 'Sin verificar'));

  const pintarLista = () => {
    const lista = filtrados();
    const grupos = new Map();
    for (const p of lista) { const k = p.fecha ? p.fecha.slice(0, 7) : 'sin'; if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(p); }
    zona.replaceChildren(lista.length ? h('div', {}, [...grupos].map(([k, ps]) => h('section', { class: 'mes' },
      h('h3', {}, k === 'sin' ? 'Plazos sin fecha determinable' : `${MESES_LARGOS[+k.slice(5) - 1]} ${k.slice(0, 4)}`), h('ul', { class: 'pzs' }, ps.map(item)))))
      : h('div', { class: 'vacio' }, h('p', {}, 'No hay plazos con estos filtros.')));
  };

  const pintarMes = () => {
    const [y, m] = st.mes.split('-').map(Number);
    const primero = new Date(y, m - 1, 1);
    const dias = new Date(y, m, 0).getDate();
    const offset = (primero.getDay() + 6) % 7; // lunes primero
    const delMes = filtrados().filter((p) => p.fecha && p.fecha.startsWith(st.mes));
    const celdas = [];
    for (let i = 0; i < offset; i++) celdas.push(h('div', { class: 'dia vacio-dia', 'aria-hidden': 'true' }));
    for (let d = 1; d <= dias; d++) {
      const iso = `${st.mes}-${String(d).padStart(2, '0')}`;
      const ps = delMes.filter((p) => p.fecha === iso);
      celdas.push(h('div', { class: `dia${iso === ctx.hoy ? ' hoy' : ''}${ps.length ? ' con' : ''}` }, h('span', { class: 'num-dia' }, String(d)),
        ps.map((p) => h('button', { type: 'button', class: `ev c-${CLASE[p.tipo]}`, title: p.descripcion, onclick: () => abrirFicha(reg.get(p.registro), ctx) }, `${p.registro}${p.verificado ? '' : ' (s/v)'}`))));
    }
    const mover = (delta) => { const d = new Date(y, m - 1 + delta, 1); st.mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; pintarMes(); };
    zona.replaceChildren(
      h('div', { class: 'mes-nav' }, h('button', { class: 'btn sec', type: 'button', onclick: () => mover(-1) }, 'Mes anterior'), h('h3', { 'aria-live': 'polite' }, `${MESES_LARGOS[m - 1]} ${y}`), h('button', { class: 'btn sec', type: 'button', onclick: () => mover(1) }, 'Mes siguiente')),
      h('div', { class: 'semana', 'aria-hidden': 'true' }, ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map((d) => h('span', {}, d))),
      h('div', { class: 'meses-grid' }, celdas),
      delMes.length ? h('ul', { class: 'pzs' }, delMes.map(item)) : h('p', { class: 'nota' }, 'Sin plazos con fecha en este mes.'));
  };
  const pintar = () => (st.modo === 'mes' ? pintarMes() : pintarLista());

  const sel = (id, label, opts, val, on) => { const s = h('select', { id, onchange: (e) => { on(e.target.value); pintar(); } }, opts.map(([v, t]) => { const o = h('option', { value: v }, t); if (v === val) o.selected = true; return o; })); return h('label', { class: 'campo', for: id }, label, s); };
  const chk = h('input', { type: 'checkbox', id: 'cal-verif', onchange: (e) => { st.soloVerif = e.target.checked; pintar(); } }); chk.checked = st.soloVerif;
  const materias = [...new Set(todos.flatMap((p) => p.materias))].sort();

  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Calendario de plazos'),
      h('p', {}, 'Distingue la fecha de vigencia o inicio de aplicación de la fecha límite de cumplimiento. El ICS siempre incluye todos los plazos verificados con fecha expresa en la fuente oficial (sin fechas derivadas) y no aplica filtros. El CSV puede exportarse de la vista filtrada o completo.')),
    h('form', { class: 'filtros', onsubmit: (e) => e.preventDefault() },
      sel('cal-modo', 'Vista', [['lista', 'Lista'], ['mes', 'Mensual']], st.modo, (v) => { st.modo = v; }),
      sel('cal-clase', 'Tipo de fecha', [['', 'Todas'], ['vigencia', CLASE_TXT.vigencia], ['vencimiento', CLASE_TXT.vencimiento], ['periodo', 'Periodos']], st.clase, (v) => { st.clase = v; }),
      sel('cal-mat', 'Materia', [['', 'Todas'], ...materias.map((m) => [m, `${ETQ.materia[m]} (${m})`])], st.materia, (v) => { st.materia = v; }),
      h('label', { class: 'chk', for: 'cal-verif' }, chk, 'Solo verificados'),
      h('button', { class: 'btn', type: 'button', onclick: () => { const { texto, eventos } = generarICS(ctx.D.reformas, ctx.D.fuentesMap, undefined, MARCA_EXPORT); salida.replaceChildren(h('p', {}, `${eventos} eventos: todos los plazos verificados con fecha expresa. No aplica los filtros de la vista.`), salidaExportacion('plazos-verificados-2027.ics', texto, 'text/calendar')); } }, 'Exportar ICS completo (verificados)'),
      h('button', { class: 'btn sec', type: 'button', onclick: () => { const filas = filtrados(); salida.replaceChildren(h('p', {}, `${filas.length} plazos de la vista filtrada.`), salidaExportacion('plazos-2027-filtrados.csv', generarCSV(filas, COLS_CSV(ctx)), 'text/csv')); } }, 'Exportar CSV de la vista'),
      h('button', { class: 'btn sec', type: 'button', onclick: () => { salida.replaceChildren(h('p', {}, `${todos.length} plazos (todos, sin filtros).`), salidaExportacion('plazos-2027-completo.csv', generarCSV(todos, COLS_CSV(ctx)), 'text/csv')); } }, 'Exportar CSV completo')),
    salida, zona);
  pintar();
}
