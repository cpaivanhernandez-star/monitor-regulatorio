// Filtros combinables y búsqueda sin acentos.
import { h, normalizar } from './util.js';

// Palabras que no discriminan en la búsqueda (p. ej. "artículo 78-A" debe encontrar "arts. 78-A").
const VACIAS = new Set(['articulo', 'articulos', 'art', 'art.', 'arts', 'arts.', 'de', 'del', 'la', 'el', 'los', 'las', 'y', 'en', 'ley', 'fraccion', 'fr', 'fr.']);

export const FILTRO_VACIO = { q: '', materia: '', autoridad: '', verificacion: '', juridico: '', perfil: '', tipo: '' };

export function textoBuscable(r) {
  return normalizar([r.id, r.titulo, r.resumen, r.ordenamiento, r.articulos.join(' '), r.autoridades.join(' '), r.materias.join(' '), r.sujetos.join(' '), r.acciones.join(' ')].join(' '));
}

/** Filtro puro: aplica criterios a una lista de reformas. */
export function filtrar(reformas, f) {
  const tokens = normalizar(f.q).split(/[\s,;]+/).filter((t) => t && !VACIAS.has(t));
  return reformas.filter((r) => {
    if (f.materia && !r.materias.includes(f.materia)) return false;
    if (f.autoridad && !r.autoridades.includes(f.autoridad)) return false;
    if (f.verificacion && r.estado_verificacion !== f.verificacion) return false;
    if (f.juridico && r.estado_juridico !== f.juridico) return false;
    if (f.tipo && r.tipo !== f.tipo) return false;
    if (f.perfil && !r.aplicabilidad.some((a) => a.perfil === f.perfil && a.tipo !== 'no_aplicable')) return false;
    if (tokens.length) { const t = textoBuscable(r); if (!tokens.every((k) => t.includes(k))) return false; }
    return true;
  });
}

export const ETQ = {
  verificacion: { verificada: 'Verificada', requiere_revision: 'Requiere revisión', pendiente: 'Pendiente' },
  juridico: { iniciativa: 'Iniciativa', consulta: 'Consulta', aprobada_sin_publicacion: 'Aprobada sin publicar', publicada: 'Publicada', vigente: 'Vigente', derogada: 'Derogada', sustituida: 'Sustituida', indeterminado: 'Indeterminado' },
  tipo: { reforma_nueva: 'Reforma nueva', obligacion_recurrente: 'Obligación recurrente', transicion_escalonada: 'Transición escalonada', norma_contable: 'Norma contable', parametro: 'Parámetro', reforma_o_transicion_por_confirmar: 'Por confirmar' },
  aplic: { directa: 'Directa', condicionada: 'Condicionada', indirecta_contractual: 'Indirecta (contractual)', indirecta: 'Indirecta (exposición económica)', no_aplicable: 'No aplicable', no_determinada: 'No determinada' },
  materia: { FIS: 'Fiscal', PAG: 'Medios de pago', FIN: 'Sector financiero', PLD: 'Prevención de lavado', SEG: 'Seguridad social', VIV: 'Vivienda', RET: 'Retiro', LAB: 'Laboral', NOM: 'Nómina', USF: 'Usuarios', DAT: 'Datos', ECO: 'Economía', EST: 'Estatal', CNT: 'Contabilidad', JUR: 'Jurisprudencia', INT: 'Internacional', ADU: 'Aduanas' }
};

function selector(id, etiqueta, opciones, valor, onChange) {
  return h('label', { class: 'campo', for: id }, etiqueta,
    h('select', { id, onchange: (e) => onChange(e.target.value) },
      h('option', { value: '' }, 'Todas'),
      opciones.map(([v, t]) => { const o = h('option', { value: v }, t); if (v === valor) o.selected = true; return o; })));
}

/** Construye la barra de filtros. materiaFija limita la vista de un módulo. */
export function barraFiltros({ reformas, perfiles, estado, onChange, materiaFija = null, prefijo = 'f' }) {
  // estado es un objeto mutable compartido con la vista; onChange(reconstruir) refresca resultados.
  const set = (k) => (v) => { estado[k] = v; onChange(false); };
  const autoridades = [...new Set(reformas.flatMap((r) => r.autoridades))].sort();
  const materias = [...new Set(reformas.flatMap((r) => r.materias))].sort();
  const busq = h('input', { id: `${prefijo}-q`, type: 'search', value: estado.q, placeholder: 'Ley, artículo, autoridad o tema', autocomplete: 'off' });
  let t;
  busq.addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { estado.q = e.target.value; onChange(false); }, 180); });
  return h('form', { class: 'filtros', role: 'search', onsubmit: (e) => e.preventDefault(), 'aria-label': 'Filtros' },
    h('label', { class: 'campo campo-q', for: `${prefijo}-q` }, 'Buscar', busq),
    materiaFija ? null : selector(`${prefijo}-materia`, 'Materia', materias.map((m) => [m, `${ETQ.materia[m] || m} (${m})`]), estado.materia, set('materia')),
    selector(`${prefijo}-autoridad`, 'Autoridad', autoridades.map((a) => [a, a]), estado.autoridad, set('autoridad')),
    selector(`${prefijo}-verif`, 'Verificación', Object.entries(ETQ.verificacion), estado.verificacion, set('verificacion')),
    selector(`${prefijo}-jur`, 'Estado jurídico', Object.entries(ETQ.juridico).filter(([k]) => reformas.some((r) => r.estado_juridico === k)), estado.juridico, set('juridico')),
    selector(`${prefijo}-perfil`, 'Perfil', perfiles.map((p) => [p.id, p.nombre]), estado.perfil, set('perfil')),
    selector(`${prefijo}-tipo`, 'Tipo', Object.entries(ETQ.tipo).filter(([k]) => reformas.some((r) => r.tipo === k)), estado.tipo, set('tipo')),
    h('button', { type: 'button', class: 'btn sec', onclick: () => { Object.assign(estado, FILTRO_VACIO); onChange(true); } }, 'Restablecer filtros'));
}
