// Componentes compartidos: insignias, tarjetas, ficha detallada y biblioteca filtrable.
import { h, fmtFecha, safeUrl, hostOficial } from './util.js';
import { estadoTemporal, proximoPlazo, NATURALEZA } from './calc.js';
import { filtrar, barraFiltros, FILTRO_VACIO, ETQ } from './filtros.js';

const ICONO = { verificada: '✓', requiere_revision: '!', pendiente: '?' };

export function insVerif(estado) {
  return h('span', { class: `ins v-${estado}` }, h('span', { 'aria-hidden': 'true', class: 'ico' }, ICONO[estado] || '?'), ETQ.verificacion[estado] || estado);
}
export const insMateria = (m) => h('span', { class: `ins mat mat-${m}`, title: ETQ.materia[m] || m }, m);
export const insTexto = (t, cls = '') => h('span', { class: `ins ${cls}` }, t);

export function enlaceFuente(f) {
  if (!f) return h('span', {}, 'Fuente no localizada');
  const oficial = f.alcance_probatorio.startsWith('oficial') && hostOficial(f.url);
  return h('span', { class: 'fuente' },
    h('a', { href: safeUrl(f.url), rel: 'noopener noreferrer', target: '_blank' }, f.titulo),
    ' ', insTexto(oficial ? 'Oficial' : 'Secundaria (solo localización)', oficial ? 'of' : 'sec'),
    h('small', {}, ` ${f.emisor}. Publicación: ${fmtFecha(f.fecha_publicacion)}. Consulta: ${fmtFecha(f.fecha_consulta)}. ${f.localizador}`));
}

export function tarjeta(r, ctx) {
  const et = estadoTemporal(r, ctx.hoy);
  const pp = proximoPlazo(r, ctx.hoy, false);
  return h('article', { class: 'tarjeta', 'aria-labelledby': `t-${r.id}` },
    h('div', { class: 'tarjeta-cab' }, h('code', { class: 'rid' }, r.id), r.materias.map(insMateria), insVerif(r.estado_verificacion), insTexto(et.nombre, `t-${et.id}`)),
    h('h3', { id: `t-${r.id}` }, r.titulo),
    h('p', { class: 'resumen' }, r.resumen),
    h('dl', { class: 'meta' },
      h('div', {}, h('dt', {}, 'Publicación'), h('dd', {}, fmtFecha(r.fecha_publicacion))),
      h('div', {}, h('dt', {}, 'Vigencia'), h('dd', {}, fmtFecha(r.fecha_vigencia))),
      h('div', {}, h('dt', {}, 'Próximo plazo'), h('dd', {}, pp ? `${fmtFecha(pp.fecha)}${pp.verificado ? '' : ' (sin verificar)'}` : 'Ninguno con fecha'))),
    h('button', { class: 'btn', type: 'button', onclick: () => abrirFicha(r, ctx) }, 'Ver ficha completa'));
}

function seccion(titulo, ...contenido) {
  const items = contenido.flat().filter((x) => x != null && x !== '');
  if (!items.length) return null;
  return h('section', { class: 'f-sec' }, h('h3', {}, titulo), items);
}
const lista = (arr) => (arr && arr.length ? h('ul', {}, arr.map((x) => h('li', {}, x))) : null);

export function abrirFicha(r, ctx) {
  const dlg = document.getElementById('ficha');
  const cuerpo = dlg.querySelector('.ficha-cuerpo');
  cuerpo.replaceChildren();
  const et = estadoTemporal(r, ctx.hoy);
  const fm = ctx.D.fuentesMap;
  dlg.querySelector('#ficha-titulo').textContent = `${r.id} — ${r.titulo}`;
  cuerpo.append(
    h('div', { class: 'tarjeta-cab' }, r.materias.map(insMateria), insVerif(r.estado_verificacion), insTexto(ETQ.juridico[r.estado_juridico]), insTexto(et.nombre, `t-${et.id}`), insTexto(ETQ.tipo[r.tipo])),
    h('dl', { class: 'meta ancho' },
      ...[['Ordenamiento', r.ordenamiento || 'Sin determinar'], ['Autoridades', r.autoridades.join(', ')], ['Artículos', r.articulos.join(', ') || 'Sin determinar'], ['Transitorios', r.transitorios.join('; ') || 'Sin determinar'], ['Publicación', fmtFecha(r.fecha_publicacion)], ['Vigencia', fmtFecha(r.fecha_vigencia)], ['Última verificación', fmtFecha(r.fecha_ultima_verificacion)], ['Fecha de corte', fmtFecha(ctx.D.fecha_corte)]]
        .map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
    seccion('Resumen jurídico', h('p', {}, r.resumen)),
    (r.antes || r.despues) ? seccion('Antes y después', h('div', { class: 'antes-despues' }, h('div', {}, h('h4', {}, 'Antes'), h('p', {}, r.antes || 'Sin dato verificado')), h('div', {}, h('h4', {}, 'Después'), h('p', {}, r.despues || 'Sin dato verificado')))) : null,
    seccion('Sujetos', lista(r.sujetos)),
    seccion('Excepciones', lista(r.excepciones)),
    r.plazos.length ? seccion('Plazos', h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Fecha', 'Naturaleza', 'Descripción y destinatarios', 'Fundamento y localizador', 'Estado'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, r.plazos.map((p) => h('tr', {}, h('td', { class: 'nw' }, fmtFecha(p.fecha)), h('td', {}, NATURALEZA[p.naturaleza] || p.naturaleza, h('small', { class: 'bloque' }, p.tipo.replace(/_/g, ' '))), h('td', {}, p.descripcion, h('small', { class: 'bloque' }, `Sujetos: ${p.sujetos}${p.perfiles && p.perfiles.length ? ` · Perfiles: ${p.perfiles.map((x) => ctx.D.perfilesMap.get(x)?.nombre || x).join(', ')}` : ''}`), p.condicion ? h('small', { class: 'bloque' }, `Condición: ${p.condicion}`) : null), h('td', {}, p.fundamento, p.localizador && p.localizador !== p.fundamento ? h('small', { class: 'bloque' }, p.localizador) : null), h('td', {}, p.verificado ? (p.derivado ? 'Verificado (fecha derivada)' : 'Verificado') : (p.derivado ? 'Derivado, sin verificar' : 'Sin verificar')))))))) : null,
    seccion('Aplicabilidad por perfil', h('p', { class: 'nota' }, 'Directa: el perfil es destinatario. Condicionada: depende de la condición indicada. Indirecta (contractual): le llega por contrato con un destinatario. Indirecta (exposición económica): efecto económico sin obligación propia. La selección de un perfil no implica incumplimiento ni acredita autorización alguna.'), h('div', { class: 'scroll' }, h('table', { class: 'stack' },
      h('thead', {}, h('tr', {}, ['Perfil', 'Tipo', 'Condición', 'Fundamento', 'Explicación'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, r.aplicabilidad.map((a) => h('tr', {}, h('td', {}, ctx.D.perfilesMap.get(a.perfil)?.nombre || a.perfil, ctx.D.perfilesMap.get(a.perfil)?.condicion_legal ? h('small', { class: 'bloque' }, `Condición de la figura: ${ctx.D.perfilesMap.get(a.perfil).condicion_legal}`) : null), h('td', {}, ETQ.aplic[a.tipo]), h('td', {}, a.condicion || '—'), h('td', {}, a.fundamento), h('td', {}, a.explicacion))))))),
    seccion('Impactos', lista(r.impactos)),
    seccion('Acciones sugeridas', lista(r.acciones), r.responsables_sugeridos.length ? h('p', { class: 'nota' }, `Responsables genéricos: ${r.responsables_sugeridos.join(', ')}`) : null),
    r.sanciones.length ? seccion('Sanciones', lista(r.sanciones.map((s) => `${s.supuesto}: de ${s.minimo?.toLocaleString('es-MX') ?? '—'} a ${s.maximo?.toLocaleString('es-MX') ?? '—'} ${s.unidad} (${s.fundamento})`))) : null,
    r.conflictos.length ? seccion('Conflictos e incertidumbre', lista(r.conflictos)) : null,
    r.evidencia && r.evidencia.length ? seccion('Evidencia por afirmación', h('ul', {}, r.evidencia.map((e) => h('li', {}, e.afirmacion, h('small', { class: 'bloque' }, `${e.localizador} · ${ctx.D.fuentesMap.get(e.fuente)?.titulo || e.fuente}`))))) : null,
    r.elementos_pendientes && r.elementos_pendientes.length ? seccion('Elementos pendientes de verificación', h('p', { class: 'nota' }, 'Accesorio: detalle no transcrito que la ficha no afirma. Interpretación: texto cotejado con lectura abierta. Sustantivo: dato no verificado; impide marcar el registro como verificado.'), h('ul', {}, r.elementos_pendientes.map((e) => h('li', {}, h('strong', {}, `${{ accesorio: 'Accesorio', interpretacion: 'Interpretación', sustantivo: 'Sustantivo' }[e.alcance]}: `), e.descripcion)))) : null,
    r.observaciones ? seccion('Observaciones', h('p', {}, r.observaciones)) : null,
    seccion('Fuentes', h('ul', { class: 'fuentes' }, r.fuentes.map((id) => h('li', {}, enlaceFuente(fm.get(id)))))),
    r.opinion ? h('aside', { class: 'opinion', 'aria-label': 'Opinión editorial' }, h('h3', {}, 'Opinión editorial (no es texto jurídico)'), h('p', {}, r.opinion)) : null,
    seccion('Historial del registro', lista(r.historial.map((e) => `${fmtFecha(e.fecha)} · ${e.tipo}: ${e.descripcion}`)))
  );
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  dlg.querySelector('.cerrar').focus();
}

/** Biblioteca: filtros + lista. materias limita el módulo (p. ej. ['FIS','INT']). */
export function biblioteca(cont, ctx, { materias = null, titulo, intro, clave }) {
  const universo = materias ? ctx.D.reformas.filter((r) => r.materias.some((m) => materias.includes(m))) : ctx.D.reformas;
  const estado = ctx.filtros[clave] || (ctx.filtros[clave] = { ...FILTRO_VACIO });
  const res = h('div', { class: 'resultados', 'aria-live': 'polite' });
  const pintar = () => {
    const filas = filtrar(universo, estado);
    res.replaceChildren(
      h('p', { class: 'conteo' }, `${filas.length} de ${universo.length} registros`),
      filas.length ? h('div', { class: 'rejilla' }, filas.map((r) => tarjeta(r, ctx)))
        : h('div', { class: 'vacio' }, h('p', {}, 'Ningún registro coincide con estos filtros.'), h('button', { class: 'btn sec', type: 'button', onclick: () => { Object.assign(estado, FILTRO_VACIO); montar(); } }, 'Restablecer filtros')));
  };
  const montar = () => {
    cont.replaceChildren(
      h('header', { class: 'vista-cab' }, h('h2', {}, titulo), intro ? h('p', {}, intro) : null),
      barraFiltros({ reformas: universo, perfiles: ctx.D.perfiles, estado, materiaFija: materias && materias.length === 1, prefijo: clave, onChange: (rebuild) => (rebuild ? montar() : pintar()) }),
      res);
    pintar();
  };
  montar();
  const pend = materias ? ctx.D.pendientes.filter((p) => materias.includes(p.materia) && p.estado_analisis !== 'incorporado') : [];
  if (pend.length) cont.append(colaPendientes(pend, 'Pendientes de investigación en esta materia'));
}

export function colaPendientes(pend, titulo = 'Cola de investigación') {
  return h('section', { class: 'cola' }, h('h3', {}, titulo), h('p', { class: 'nota' }, 'Fuera del conteo de reformas verificadas. Sin fechas ni valores confirmados.'),
    h('ul', {}, pend.map((p) => h('li', {}, h('code', {}, p.id), ' ', insTexto(`Prioridad ${p.prioridad}`, `pr-${p.prioridad}`), ' ', h('strong', {}, p.titulo), ' ', insTexto(p.estado_publicacion === 'localizada' ? 'Publicación localizada' : 'Publicación no localizada'), ' ', insTexto(p.estado_analisis === 'parcial' ? 'Análisis parcial' : 'Sin analizar'), h('span', { class: 'bloque' }, `${p.motivo} Esperado: ${p.esperado}.`), h('a', { href: safeUrl(p.fuente_a_consultar), rel: 'noopener noreferrer', target: '_blank' }, 'Portal a consultar')))));
}
