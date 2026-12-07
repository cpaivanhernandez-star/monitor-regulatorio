// Índice de exposición regulatoria: perfiles + supuestos ON/OFF, recalculable y explicable.
// No es riesgo residual: no conoce los controles internos de la organización (recomendación 7.2 de la auditoría).
import { h, store, anunciar } from './util.js';
import { riesgo, plazosCumplidos, avisosUrgencia } from './calc.js';
import { abrirFicha, insVerif } from './vistas.js';
import { ETQ } from './filtros.js';

export function guardarSeleccion(ctx) {
  store.set('seleccion', { perfiles: ctx.sel.perfiles, supuestos: ctx.sel.supuestos }); // solo persiste si el usuario activó "Recordar"
}

export function panelPerfiles(ctx, onCambio) {
  const grupos = [...new Set(ctx.D.perfiles.map((p) => p.grupo))];
  return h('fieldset', { class: 'perfiles' }, h('legend', {}, 'Perfiles sectoriales (puedes elegir varios)'),
    h('p', { class: 'nota' }, 'Perfiles genéricos. Elegir uno no acredita autorización ni implica incumplimiento; el resultado se calcula por perfil y se conserva la incertidumbre de cada uno.'),
    grupos.map((g) => h('div', { class: 'grupo' }, h('span', { class: 'grupo-t' }, g),
      ctx.D.perfiles.filter((p) => p.grupo === g).map((p) => {
        const cb = h('input', { type: 'checkbox', id: `pf-${p.id}`, value: p.id, onchange: (e) => {
          const set = new Set(ctx.sel.perfiles); e.target.checked ? set.add(p.id) : set.delete(p.id);
          ctx.sel.perfiles = [...set]; guardarSeleccion(ctx); onCambio();
        } });
        cb.checked = ctx.sel.perfiles.includes(p.id);
        return h('label', { class: 'chk', for: `pf-${p.id}`, title: p.condicion_legal ? `${p.descripcion} Condición de la figura: ${p.condicion_legal}` : p.descripcion }, cb, p.nombre);
      }))));
}

function panelSupuestos(ctx, onCambio) {
  return h('fieldset', { class: 'supuestos' }, h('legend', {}, 'Supuestos (activar o desactivar)'),
    h('p', { class: 'nota' }, 'Cada supuesto afecta solo a las entradas de aplicabilidad que dependen de él.'),
    ctx.D.supuestos.filter((s) => s.tipo !== 'condicion').map((s) => {
      const cb = h('input', { type: 'checkbox', role: 'switch', id: `sp-${s.id}`, onchange: (e) => { ctx.sel.supuestos[s.id] = e.target.checked; guardarSeleccion(ctx); onCambio(); } });
      cb.checked = ctx.sel.supuestos[s.id] !== false;
      return h('label', { class: 'chk', for: `sp-${s.id}` }, cb, s.nombre);
    }),
    // R3-001: condiciones jurídicas de plazos concretos, con tres estados. "No sé" deja el plazo como condicionado, no como incumplimiento.
    h('h3', { class: 'sub' }, 'Condiciones de plazos específicos'),
    h('p', { class: 'nota' }, 'Solo afectan a los plazos que dependen de ellas. "No sé" muestra el plazo como condicionado; "No" lo excluye.'),
    ctx.D.supuestos.filter((s) => s.tipo === 'condicion').map((s) => {
      const val = ctx.sel.supuestos[s.id];
      const sel = h('select', { id: `sp-${s.id}`, onchange: (e) => { const v = e.target.value; ctx.sel.supuestos[s.id] = v === 'si' ? true : v === 'no' ? false : null; guardarSeleccion(ctx); onCambio(); } },
        [['nd', 'No sé'], ['si', 'Sí'], ['no', 'No']].map(([v, t]) => { const o = h('option', { value: v }, t); if ((val === true && v === 'si') || (val === false && v === 'no') || (val == null && v === 'nd')) o.selected = true; return o; }));
      return h('label', { class: 'campo condicion', for: `sp-${s.id}` }, s.nombre, sel);
    }));
}

const BANDA_TXT = { bajo: 'Bajo', medio: 'Medio', alto: 'Alto', critico: 'Crítico', indeterminado: 'No determinado', no_aplicable: 'No aplica' };

export function vistaRiesgos(cont, ctx) {
  const tabla = h('div', { class: 'scroll' });
  const mapa = h('div', { class: 'mapa', role: 'img' });
  const resumen = h('p', { class: 'conteo', 'aria-live': 'polite' });
  const pintar = () => {
    const cumplidos = plazosCumplidos(store.recordar() ? store.get('checklist', {}) : ctx.checklist); // plazos marcados "Hecho" en el checklist
    const filas = ctx.D.reformas.map((r) => ({ r, k: riesgo(r, ctx.sel.perfiles, ctx.sel.supuestos, ctx.hoy, cumplidos) }))
      .sort((a, b) => (b.k.valor ?? -1) - (a.k.valor ?? -1) || (b.k.urgencia.valor ?? 0) - (a.k.urgencia.valor ?? 0));
    const cuenta = {};
    for (const f of filas) cuenta[f.k.banda.id] = (cuenta[f.k.banda.id] || 0) + 1;
    const prov = filas.filter((f) => f.k.valor > 0 && f.k.sustento === 'provisional').length;
    resumen.textContent = Object.entries(BANDA_TXT).filter(([k]) => cuenta[k]).map(([k, t]) => `${t}: ${cuenta[k]}`).join(' · ') + (prov ? ` · ${prov} con sustento provisional` : '');
    const celdas = [];
    for (let imp = 5; imp >= 1; imp--) for (let ex = 1; ex <= 5; ex++) {
      const n = filas.filter((f) => f.k.impacto === imp && f.k.exposicion.valor === ex).length;
      const v = imp * ex;
      const b = v <= 4 ? 'bajo' : v <= 9 ? 'medio' : v <= 16 ? 'alto' : 'critico';
      celdas.push(h('div', { class: `celda b-${b}`, title: `Impacto ${imp} × exposición ${ex} = ${v} (${BANDA_TXT[b]}): ${n} registro(s)` }, n ? String(n) : ''));
    }
    mapa.setAttribute('aria-label', `Mapa de impacto por exposición. ${resumen.textContent}`);
    mapa.replaceChildren(h('span', { class: 'eje-y' }, 'Impacto ↑'), h('div', { class: 'celdas' }, celdas), h('span', { class: 'eje-x' }, 'Exposición →'));
    tabla.replaceChildren(h('table', { class: 'stack riesgos' },
      h('caption', {}, 'Índice = impacto × exposición. La urgencia, el sustento y la incertidumbre se muestran aparte.'),
      h('thead', {}, h('tr', {}, ['Registro', 'Verificación', 'Impacto', 'Exposición', 'Índice', 'Urgencia', 'Explicación'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, filas.map(({ r, k }) => h('tr', {},
        h('td', {}, h('button', { class: 'enlace', type: 'button', onclick: () => abrirFicha(r, ctx) }, `${r.id} — ${r.titulo}`)),
        h('td', {}, insVerif(r.estado_verificacion)),
        h('td', { class: 'num' }, String(k.impacto)),
        h('td', { class: 'num' }, k.exposicion.valor == null ? 'No det.' : String(k.exposicion.valor)),
        h('td', {}, h('span', { class: `ins b-${k.banda.id}` }, k.valor == null ? 'No determinado' : k.valor === 0 ? 'No aplica' : `${k.valor} · ${BANDA_TXT[k.banda.id]}${k.sustento === 'provisional' ? ' (provisional)' : ''}`),
          k.exposicion.incertidumbre.length && k.valor ? h('small', { class: 'bloque' }, `Sin determinar: ${k.exposicion.incertidumbre.length} perfil(es)`) : null),
        h('td', {}, k.urgencia.estado.startsWith('proximo') ? `${k.urgencia.valor} · ${k.urgencia.dias} días (${k.urgencia.plazo.fecha})` : k.urgencia.nombre,
          avisosUrgencia(k.urgencia).map((a) => h('small', { class: `bloque alerta-${a.tipo === 'en_vigor' ? 'en-vigor' : a.tipo}` }, a.texto))),
        h('td', {}, h('details', {}, h('summary', {}, 'Por qué'),
          h('p', {}, k.exposicion.motivo),
          k.exposicion.porPerfil.length > 1 ? h('ul', {}, k.exposicion.porPerfil.map((p) => h('li', {}, `${ctx.D.perfilesMap.get(p.perfil)?.nombre || p.perfil}: ${ETQ.aplic[p.tipo] || 'Sin documentar'} → ${p.valor == null ? 'no determinada' : p.valor}`))) : null,
          h('p', {}, `Impacto ${k.impacto}/5 según la severidad documentada del registro.`),
          k.sustento === 'provisional' ? h('p', {}, 'Sustento provisional: el registro tiene elementos en revisión; el índice es una estimación, no una conclusión jurídica.') : null)))))));
  };
  const reset = () => {
    ctx.sel.perfiles = []; ctx.sel.supuestos = Object.fromEntries(ctx.D.supuestos.map((s) => [s.id, s.default]));
    guardarSeleccion(ctx); vistaRiesgos(cont, ctx); anunciar('Selección restablecida');
  };
  cont.replaceChildren(
    h('header', { class: 'vista-cab' }, h('h2', {}, 'Índice de exposición regulatoria'),
      h('p', {}, 'Impacto (1-5, severidad de la consecuencia) × exposición (directa 5, condicionada 3, indirecta contractual 2, indirecta económica 1; 1 si los supuestos de esa entrada están desactivados). Bandas: 1-4 bajo, 5-9 medio, 10-16 alto, 17-25 crítico. Un registro sin evidencia o con aplicabilidad no determinada aparece como no determinado, nunca como cero. Los registros en revisión muestran un índice provisional. No mide cumplimiento ni riesgo residual: no conoce los controles internos de la organización. No incluye oportunidades comerciales.')),
    h('div', { class: 'dos-col' }, panelPerfiles(ctx, pintar), h('div', {}, panelSupuestos(ctx, pintar),
      h('div', { class: 'acciones' }, h('button', { class: 'btn sec', type: 'button', onclick: reset }, 'Restablecer selección'),
        h('p', { class: 'nota' }, 'Para conservar tu selección entre visitas, activa "Recordar mis datos en este navegador" al pie de la página. La urgencia usa solo plazos de obligación dirigidos a los perfiles elegidos; un plazo vencido deja de alertar únicamente si lo marcas como "Hecho" en el checklist.')),
      mapa)),
    resumen, tabla);
  pintar();
}
