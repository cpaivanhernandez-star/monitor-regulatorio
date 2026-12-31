// Enrutador por hash y vistas de módulo.
import { h, fmtFecha, hoyISO, store, anunciar, MESES_LARGOS, safeUrl } from './util.js';
import { cargarDatos, indexar } from './datos.js';
import { diasEntre, plazosPlanos, generarCSV, filasChecklist, actualizarEstadoChecklist } from './calc.js';
import { biblioteca, colaPendientes, abrirFicha, insVerif, enlaceFuente } from './vistas.js';
import { ETQ } from './filtros.js';
import { vistaRiesgos } from './riesgos.js';
import { vistaCalendario, salidaExportacion } from './calendario.js';
import { vistaSimuladores } from './simuladores.js';
import { activarProteccion, MARCA_EXPORT, AUTOR } from './proteccion.js';

const RUTAS = [
  ['inicio', 'Resumen'], ['fiscal', 'Fiscal'], ['seguridad-social', 'Seguridad social'], ['laboral', 'Laboral y nómina'],
  ['financiero', 'Sector financiero'], ['pagos', 'Medios de pago'], ['cumplimiento', 'Cumplimiento'], ['contabilidad', 'Contabilidad'],
  ['calendario', 'Calendario'], ['riesgos', 'Índice de exposición'], ['comparativo', '2026 vs 2027'], ['simuladores', 'Simuladores'],
  ['checklist', 'Checklist'], ['fuentes', 'Fuentes y parámetros'], ['historial', 'Historial']
];
const MODULOS = {
  fiscal: { materias: ['FIS', 'INT', 'EST', 'ADU', 'JUR'], titulo: 'Biblioteca fiscal', intro: 'Leyes, artículos y transitorios fiscales con efecto en 2027. Busca por ley, artículo, autoridad, impuesto o tema.' },
  'seguridad-social': { materias: ['SEG', 'VIV', 'RET'], titulo: 'Seguridad social', intro: 'IMSS, INFONAVIT y CONSAR: cuotas, aportaciones y obligaciones patronales.' },
  laboral: { materias: ['LAB', 'NOM'], titulo: 'Laboral y nómina', intro: 'Jornada, horas extra, registro de jornada, salarios mínimos y parámetros de nómina.' },
  financiero: { materias: ['FIN'], titulo: 'Sector financiero', intro: 'Figuras reguladas, autorizaciones, obligaciones y reportes. No se extrapola el régimen de una figura a otra.' },
  pagos: { materias: ['PAG'], titulo: 'Medios de pago', intro: 'SPEI, tarjetas, cámaras de compensación, QR, adquirencia y agregación.' },
  cumplimiento: { materias: ['PLD', 'DAT', 'USF', 'ECO'], titulo: 'Cumplimiento', intro: 'Prevención de lavado (régimen de actividades vulnerables), protección de datos y usuarios.' },
  contabilidad: { materias: ['CNT'], titulo: 'Contabilidad', intro: 'NIF, NIIF completas y NIIF para las PYMES: vigencia y transición. Se sintetiza; las normas están sujetas a derechos de autor.' }
};

const ctx = { D: null, hoy: hoyISO(), filtros: {}, sel: { perfiles: [], supuestos: {} }, checklist: {} };

function rutaActual() { const r = location.hash.slice(1); return RUTAS.some(([id]) => id === r) ? r : 'inicio'; }

function nav() {
  const actual = rutaActual();
  for (const a of document.querySelectorAll('#menu a')) {
    if (a.getAttribute('href') === `#${actual}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}

function render() {
  const cont = document.getElementById('vista');
  const r = rutaActual();
  nav();
  if (MODULOS[r]) biblioteca(cont, ctx, { ...MODULOS[r], clave: r });
  else ({ inicio: vistaInicio, calendario: vistaCalendario, riesgos: vistaRiesgos, comparativo: vistaComparativo, simuladores: vistaSimuladores, checklist: vistaChecklist, fuentes: vistaFuentes, historial: vistaHistorial }[r])(cont, ctx);
  document.title = `${RUTAS.find(([id]) => id === r)[1]} · Monitor Regulatorio México 2027`;
}

// ---------- Resumen ----------
function vistaInicio(cont) {
  const R = ctx.D.reformas;
  const verif = R.filter((r) => r.estado_verificacion === 'verificada');
  const rev = R.filter((r) => r.estado_verificacion === 'requiere_revision');
  const plazos = plazosPlanos(R).filter((p) => p.fecha && p.fecha >= ctx.hoy);
  const plazosV = plazos.filter((p) => p.verificado);
  const prox = plazosV[0];
  const en90 = plazosV.filter((p) => diasEntre(ctx.hoy, p.fecha) <= 90);
  const reg = new Map(R.map((r) => [r.id, r]));
  const colaActiva = ctx.D.pendientes.filter((p) => p.estado_analisis !== 'incorporado');

  // Línea de plazos: 13 meses desde el mes actual
  const meses = [];
  const [y0, m0] = ctx.hoy.split('-').map(Number);
  for (let i = 0; i < 13; i++) { const d = new Date(y0, m0 - 1 + i, 1); meses.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`); }
  const linea = h('div', { class: 'linea', role: 'list', 'aria-label': 'Plazos verificados en los próximos 13 meses' },
    meses.map((mes) => {
      const ps = plazosV.filter((p) => p.fecha.startsWith(mes));
      return h('div', { class: `lm${ps.length ? '' : ' sin'}`, role: 'listitem' },
        h('div', { class: 'lm-pila' }, [...new Set(ps.map((p) => p.registro))].map((id) => {
          const delReg = ps.filter((p) => p.registro === id);
          return h('button', { type: 'button', class: 'lm-p', title: delReg.map((p) => `${fmtFecha(p.fecha)}: ${p.descripcion}`).join('\n'), 'aria-label': `${id}, ${delReg.length} plazo(s) en el mes; primero el ${fmtFecha(delReg[0].fecha)}`, onclick: () => abrirFicha(reg.get(id), ctx) },
            h('span', { class: 'lm-d' }, delReg[0].fecha.slice(8)), id, delReg.length > 1 ? h('span', { class: 'lm-n' }, ` ×${delReg.length}`) : null);
        })),
        h('span', { class: 'lm-m' }, `${MESES_LARGOS[+mes.slice(5) - 1].slice(0, 3)} ${mes.slice(2, 4)}`));
    }));

  const conteo = (campo, etq) => {
    const c = {};
    for (const r of R) c[r[campo]] = (c[r[campo]] || 0) + 1;
    return h('ul', { class: 'barras' }, Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => h('li', {}, h('span', { class: 'b-et' }, etq[k] || k), h('span', { class: 'b-bar' }, h('span', { style: `width:${(n / R.length) * 100}%` })), h('span', { class: 'b-n' }, String(n)))));
  };

  cont.replaceChildren(
    h('section', { class: 'hero' },
      h('div', { class: 'hero-txt' },
        h('h2', {}, prox ? `El próximo plazo verificado vence el ${fmtFecha(prox.fecha)}` : 'No hay plazos verificados próximos'),
        prox ? h('p', { class: 'hero-sub' }, h('button', { type: 'button', class: 'enlace', onclick: () => abrirFicha(reg.get(prox.registro), ctx) }, `${prox.registro}: ${prox.descripcion}`), ` (${diasEntre(ctx.hoy, prox.fecha)} días)`) : null,
        h('dl', { class: 'cifras' },
          h('div', {}, h('dt', {}, 'Registros verificados'), h('dd', {}, String(verif.length))),
          h('div', {}, h('dt', {}, 'Requieren revisión'), h('dd', {}, String(rev.length))),
          h('div', {}, h('dt', {}, 'En cola de investigación'), h('dd', {}, String(colaActiva.length))),
          h('div', { class: 'acento' }, h('dt', {}, 'Plazos verificados en 90 días'), h('dd', {}, String(en90.length))))),
      h('figure', { class: 'hero-fig' }, h('figcaption', {}, 'Plazos verificados por mes. Toca uno para ver su ficha.'), linea)),
    h('div', { class: 'dos-col' },
      h('section', { class: 'panel' }, h('h3', {}, 'Por estado de verificación'), conteo('estado_verificacion', ETQ.verificacion), h('h3', {}, 'Por estado jurídico'), conteo('estado_juridico', ETQ.juridico)),
      h('section', { class: 'panel' }, h('h3', {}, 'Alertas'),
        h('ul', { class: 'alertas' },
          en90.map((p) => h('li', {}, h('strong', {}, fmtFecha(p.fecha)), ' ', h('button', { type: 'button', class: 'enlace', onclick: () => abrirFicha(reg.get(p.registro), ctx) }, `${p.registro}: ${p.descripcion}`))),
          rev.map((r) => h('li', {}, insVerif('requiere_revision'), ' ', h('button', { type: 'button', class: 'enlace', onclick: () => abrirFicha(r, ctx) }, `${r.id}: ${r.titulo}`)))))),
    colaPendientes(colaActiva.filter((p) => p.prioridad === 'alta'), 'Fuentes pendientes de prioridad alta'),
    h('section', { class: 'panel' }, h('h3', {}, 'Últimas actualizaciones'), h('ul', {}, ctx.D.historial.slice(-5).reverse().map((e) => h('li', {}, `${fmtFecha(e.fecha)} · v${e.version} · ${e.registro === '*' ? 'Dataset' : e.registro}: ${e.descripcion}`)))));
}

// ---------- Comparativo ----------
function vistaComparativo(cont) {
  const con = ctx.D.reformas.filter((r) => r.antes || r.despues);
  const P = ctx.D.parametrosMap;
  const tabla = P.get('P-CEAV-TABLA');
  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Comparativo 2026 vs 2027'), h('p', {}, 'Antes y después con artículos, transitorios y fuentes. "Sin dato verificado" indica que no se cuenta con el texto previo o posterior confirmado.')),
    h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Registro', 'Antes', 'Después', 'Artículos y transitorios', 'Verificación'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, con.map((r) => h('tr', {}, h('td', {}, h('button', { class: 'enlace', type: 'button', onclick: () => abrirFicha(r, ctx) }, `${r.id} — ${r.titulo}`)), h('td', {}, r.antes || 'Sin dato verificado'), h('td', {}, r.despues || 'Sin dato verificado'), h('td', {}, [...r.articulos, ...r.transitorios].join('; ') || '—'), h('td', {}, insVerif(r.estado_verificacion))))))),
    h('h3', {}, 'Parámetros'),
    h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Parámetro', '2026', '2027', 'Estado', 'Fuente'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {},
        [['Jornada máxima semanal (h)', 'P-JORNADA-MAX-2026', 'P-JORNADA-MAX-2027'], ['Límite semanal de horas extra (h)', 'P-HEXTRA-LIM-2026', 'P-HEXTRA-LIM-2027'], ['Salario mínimo general (MXN/día)', 'P-SM-2026-GENERAL', 'P-SM-2027-GENERAL'], ['Salario mínimo frontera norte (MXN/día)', 'P-SM-2026-ZLFN', 'P-SM-2027-ZLFN'], ['UMA diaria (MXN)', 'P-UMA-2026-DIARIA', 'P-UMA-2027'], ['Subsidio para el empleo: límite de ingresos mensuales (MXN)', null, 'P-SUBEMP-LIMITE-2027'], ['Subsidio para el empleo: % de la UMA desde febrero', null, 'P-SUBEMP-PCT-2027'], ['Recargos por prórroga (% mensual)', null, 'P-LIF-RECARGO-PRORROGA-2027'], ['Recargos por mora (% mensual)', null, 'P-RMF-RECARGO-MORA-2027']].map(([n, a, b]) => {
          const pa = a ? P.get(a) : null, pb = P.get(b);
          return h('tr', {}, h('td', {}, n), h('td', { class: 'num' }, pa ? pa.valor ?? 'Pendiente' : 'Sin parámetro cargado'), h('td', { class: 'num' }, pb.valor ?? 'Pendiente'), h('td', {}, pa ? `${pa.estado} / ${pb.estado}` : pb.estado), h('td', {}, ctx.D.fuentesMap.get(pb.fuente || pa?.fuente)?.titulo || '—'));
        }),
        tabla.valor.map((t) => h('tr', {}, h('td', {}, `Cesantía y vejez patronal: ${t.rango} (%)`), h('td', { class: 'num' }, t.por_ejercicio['2026'].toFixed(3)), h('td', { class: 'num' }, t.por_ejercicio['2027'].toFixed(3)), h('td', {}, tabla.estado), h('td', {}, ctx.D.fuentesMap.get(tabla.fuente)?.titulo || '—')))))));
}

// ---------- Checklist ----------
const ESTADOS_CK = [['pendiente', 'Pendiente'], ['en_curso', 'En curso'], ['hecho', 'Hecho'], ['no_aplica', 'No aplica']];
function vistaChecklist(cont) {
  const recordar = store.recordar();
  const estado = recordar ? store.get('checklist', {}) : ctx.checklist; // sin "Recordar", el estado vive solo en memoria
  const filas = filasChecklist(ctx.D.reformas, estado, ctx.hoy);
  const salida = h('div');
  const guardar = (id, v) => {
    actualizarEstadoChecklist(filas, estado, id, v); // modelo y mapa a la vez: las exportaciones ven el estado vigente
    if (recordar) { store.set('checklist', estado); anunciar('Estado guardado en este navegador'); } else anunciar('Estado actualizado (no se guarda al cerrar)');
  };
  const cols = [{ titulo: 'id', valor: 'id' }, { titulo: 'tipo', valor: 'tipo' }, { titulo: 'registro', valor: 'registro' }, { titulo: 'obligacion', valor: 'obligacion' }, { titulo: 'sujeto', valor: 'sujeto' }, { titulo: 'accion', valor: 'accion' }, { titulo: 'plazo', valor: 'plazo' }, { titulo: 'responsable_generico', valor: 'responsable' }, { titulo: 'evidencia_sugerida', valor: 'evidencia' }, { titulo: 'verificacion_registro', valor: 'verificacion' }, { titulo: 'estado', valor: 'estado' }];
  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Checklist de cumplimiento'), h('p', {}, `Un renglón por plazo de obligación verificado (marca "Hecho" para que deje de alertar como vencido) y acciones sugeridas por registro. ${recordar ? 'El estado se guarda en este navegador y puedes borrarlo.' : 'El estado solo se conserva mientras la página esté abierta; para guardarlo activa "Recordar mis datos en este navegador" al pie.'} Las acciones son orientativas y no constituyen asesoría.`)),
    h('div', { class: 'acciones' },
      h('button', { class: 'btn', type: 'button', onclick: () => salida.replaceChildren(salidaExportacion('checklist-2027.csv', generarCSV(filas, cols), 'text/csv')) }, 'Exportar CSV'),
      h('button', { class: 'btn sec', type: 'button', onclick: () => salida.replaceChildren(salidaExportacion('checklist-2027.json', JSON.stringify({ _aviso: MARCA_EXPORT, autor: AUTOR.nombre, linkedin: AUTOR.linkedin, items: filas }, null, 2), 'application/json')) }, 'Exportar JSON'),
      h('button', { class: 'btn sec', type: 'button', onclick: () => { for (const k of Object.keys(estado)) delete estado[k]; store.set('checklist', {}); vistaChecklist(cont); anunciar('Estados borrados'); } }, 'Borrar estados')),
    salida,
    h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Obligación', 'Acción o plazo', 'Fecha', 'Responsable genérico', 'Evidencia sugerida', 'Estado'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, filas.map((f) => {
        const s = h('select', { id: `ck-${f.id}`, 'aria-label': `Estado de ${f.accion}`, onchange: (e) => guardar(f.id, e.target.value) }, ESTADOS_CK.map(([v, t]) => { const o = h('option', { value: v }, t); if (v === f.estado) o.selected = true; return o; }));
        return h('tr', {}, h('td', {}, h('code', {}, f.registro), ' ', f.obligacion, f.verificacion !== 'verificada' ? h('small', { class: 'bloque' }, 'Registro en revisión') : null), h('td', {}, f.tipo === 'plazo' ? h('strong', {}, 'Plazo: ') : null, f.accion, f.tipo === 'plazo' ? h('small', { class: 'bloque' }, f.sujeto) : null), h('td', { class: 'nw' }, f.plazo), h('td', {}, f.responsable), h('td', {}, f.evidencia), h('td', {}, s));
      })))));
}

// ---------- Fuentes y parámetros ----------
function vistaFuentes(cont) {
  const usos = (fid) => ctx.D.reformas.filter((r) => r.fuentes.includes(fid) || r.plazos.some((p) => p.fuente === fid)).map((r) => r.id);
  const fmtValor = (p) => (p.valor == null ? 'Pendiente' : Array.isArray(p.valor) ? (typeof p.valor[0] === 'object' ? `Tabla de ${p.valor.length} rangos` : p.valor.join(' a ')) : String(p.valor));
  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Biblioteca jurídica: fuentes y parámetros'), h('p', {}, 'Las fuentes secundarias sirven solo para localizar o contextualizar; nunca son el único fundamento de un registro verificado. Fecha de consulta de todas las fuentes: ' + fmtFecha(ctx.D.fecha_corte) + '.')),
    h('ul', { class: 'fuentes lista-fuentes' }, ctx.D.fuentes.map((f) => h('li', {}, enlaceFuente(f), f.url_alterna ? h('a', { class: 'bloque', href: safeUrl(f.url_alterna), rel: 'noopener noreferrer', target: '_blank' }, 'Enlace alterno') : null, h('small', { class: 'bloque' }, `Usada en: ${usos(f.id).join(', ') || 'parámetros'}`)))),
    h('h3', {}, 'Parámetros económicos'),
    h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Parámetro', 'Valor', 'Unidad', 'Vigencia', 'Estado', 'Fundamento'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, ctx.D.parametros.map((p) => h('tr', {}, h('td', {}, p.nombre, p.observaciones ? h('small', { class: 'bloque' }, p.observaciones) : null), h('td', { class: 'num' }, fmtValor(p)), h('td', {}, p.unidad), h('td', { class: 'nw' }, `${fmtFecha(p.inicio_vigencia)} – ${p.fin_vigencia ? fmtFecha(p.fin_vigencia) : 'sin fin'}`), h('td', {}, insVerif(p.estado === 'verificado' ? 'verificada' : p.estado)), h('td', {}, p.localizador || '—')))))));
}

// ---------- Historial ----------
function vistaHistorial(cont) {
  const porReg = ctx.D.reformas.flatMap((r) => r.historial.map((e) => ({ ...e, registro: r.id })));
  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Historial de cambios'), h('p', {}, 'Las correcciones se registran sin borrar entradas previas. Cambios posteriores a la fecha de corte se identifican como tales.')),
    h('h3', {}, 'Dataset'), h('ul', {}, ctx.D.historial.map((e) => h('li', {}, `${fmtFecha(e.fecha)} · v${e.version} · ${e.tipo} · ${e.registro === '*' ? 'Dataset' : e.registro}: ${e.descripcion} Motivo: ${e.motivo}`))),
    h('h3', {}, 'Por registro'), h('ul', {}, porReg.map((e) => h('li', {}, h('code', {}, e.registro), ` ${fmtFecha(e.fecha)} · ${e.tipo}: ${e.descripcion}`))));
}

// ---------- Arranque ----------
function aplicarTema(t) {
  const root = document.documentElement;
  if (t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
  const btn = document.getElementById('tema');
  if (btn) btn.textContent = (t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark' ? 'Tema claro' : 'Tema oscuro';
}

function etiquetarTablas() {
  // Etiqueta las celdas de tablas apiladas (vista móvil) con el encabezado de su columna.
  new MutationObserver(() => {
    for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
      let i = 0, p = c;
      while ((p = p.previousElementSibling)) i += p.colSpan;
      c.dataset.l = c.closest('table').tHead?.rows[0]?.cells[i]?.textContent || '';
    }
    for (const s of document.querySelectorAll('.scroll:not([tabindex])')) {
      s.tabIndex = 0; s.setAttribute('role', 'region'); s.setAttribute('aria-label', 'Contenido desplazable horizontalmente');
    }
  }).observe(document.body, { childList: true, subtree: true });
}

async function iniciar() {
  // protegerDominio solo cuando la build publicada lo activa (window.__MRM_PROTECT__). En desarrollo queda apagado.
  if (activarProteccion({ protegerDominio: typeof window !== 'undefined' && window.__MRM_PROTECT__ === true })) return;
  etiquetarTablas();
  aplicarTema(store.get('tema', null));
  document.getElementById('tema').addEventListener('click', () => {
    const actual = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nuevo = actual === 'dark' ? 'light' : 'dark';
    store.set('tema', nuevo); aplicarTema(nuevo);
  });
  document.getElementById('borrar-local').addEventListener('click', () => { store.clear(); ctx.checklist = {}; const r = document.getElementById('recordar-global'); if (r) r.checked = false; aplicarTema(null); anunciar('Datos y preferencias guardados en este navegador eliminados'); render(); });
  const rec = document.getElementById('recordar-global');
  rec.checked = store.recordar();
  rec.addEventListener('change', (e) => {
    store.setRecordar(e.target.checked);
    if (e.target.checked) { store.set('seleccion', { perfiles: ctx.sel.perfiles, supuestos: ctx.sel.supuestos }); store.set('checklist', ctx.checklist); anunciar('Tus datos se recordarán en este navegador'); }
    else anunciar('Se dejaron de recordar y se borraron tus datos guardados');
    render();
  });
  const dlg = document.getElementById('ficha');
  dlg.querySelector('.cerrar').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  const menu = document.getElementById('menu');
  menu.replaceChildren(...RUTAS.map(([id, t]) => h('li', {}, h('a', { href: `#${id}` }, t))));
  try {
    ctx.D = indexar(await cargarDatos());
  } catch (e) {
    document.getElementById('vista').replaceChildren(h('div', { class: 'error', role: 'alert' }, h('h2', {}, 'No se pudieron cargar los datos'), h('p', {}, String(e.message || e)),
      h('p', {}, 'Si abriste index.html directamente desde el disco, sírvelo por HTTP: ejecuta python -m http.server 8000 en la carpeta del proyecto y abre http://localhost:8000.')));
    return;
  }
  document.getElementById('corte').textContent = fmtFecha(ctx.D.fecha_corte);
  const guard = store.get('seleccion', null);
  ctx.sel.supuestos = Object.fromEntries(ctx.D.supuestos.map((s) => [s.id, s.default]));
  if (guard) { ctx.sel.perfiles = guard.perfiles || []; Object.assign(ctx.sel.supuestos, guard.supuestos || {}); }
  window.addEventListener('hashchange', () => { render(); document.getElementById('vista').focus({ preventScroll: false }); });
  render();
}

iniciar();
