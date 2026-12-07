// Utilidades de DOM y formato. Todo el texto de datos entra con textContent (nunca innerHTML).

// Atributos que nunca se aceptan desde código de vistas (SEG-003).
const ATRIBUTOS_BLOQUEADOS = new Set(['srcdoc', 'formaction', 'action', 'xlink:href', 'src', 'innerhtml']);

/** Crea un elemento. attrs: on* = listener (solo funciones), class, aria-*, data-*, resto como atributo. */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    const kl = k.toLowerCase();
    if (kl.startsWith('on')) { if (typeof v === 'function') el.addEventListener(k.slice(2), v); continue; } // nunca como texto
    if (ATRIBUTOS_BLOQUEADOS.has(kl)) continue;
    if (kl === 'class') el.className = v;
    else if (kl === 'href') { const u = safeUrl(v); if (u) el.setAttribute('href', u); }
    else if (kl === 'style') { const st = String(v); if (!/url\(|expression|javascript:|@import/i.test(st)) el.setAttribute('style', st); }
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  append(el, children);
  return el;
}

export function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

/**
 * Enlaces permitidos (SEG-001/SEG-002): anclas internas simples (#nombre) o https sin credenciales.
 * Las descargas usan blob: internamente en descargar(), nunca por este camino.
 */
export function safeUrl(u) {
  if (typeof u !== 'string') return null;
  if (u.startsWith('#')) return /^#[A-Za-z0-9-]*$/.test(u) ? u : null;
  try {
    const url = new URL(u);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.href;
  } catch { return null; }
}

/** Dominios de emisores oficiales: el enlace se marca como oficial solo si el host coincide (SEG-002). */
export const DOMINIOS_OFICIALES = ['dof.gob.mx', 'sidof.segob.gob.mx', 'diputados.gob.mx', 'banxico.org.mx', 'ifrs.org', 'cinif.org.mx', 'gob.mx', 'sat.gob.mx', 'imss.gob.mx', 'infonavit.org.mx', 'inegi.org.mx', 'scjn.gob.mx', 'tfja.gob.mx', 'condusef.gob.mx', 'nl.gob.mx', 'hcnl.gob.mx', 'cnbv.gob.mx'];
export function hostOficial(u) {
  try { const h = new URL(u).hostname; return DOMINIOS_OFICIALES.some((d) => h === d || h.endsWith('.' + d)); } catch { return false; }
}

export const normalizar = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** 'YYYY-MM-DD' -> '1 ene 2027'. Sin conversión de zona horaria. */
export function fmtFecha(iso) {
  if (!iso) return 'Sin fecha';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MESES[m - 1]} ${y}`;
}

export const fmtMXN = (n) => n == null || !Number.isFinite(n) ? '—' : n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 2 });
export const fmtNum = (n, dec = 2) => n == null || !Number.isFinite(n) ? '—' : n.toLocaleString('es-MX', { minimumFractionDigits: dec, maximumFractionDigits: dec });

/** Fecha local de hoy como 'YYYY-MM-DD' (no usa toISOString, que es UTC). */
export function hoyISO(d = new Date()) {
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * Política única de almacenamiento local (SEG-004/SEG-007):
 * - 'tema' es una preferencia visual sin datos económicos: se guarda siempre que el usuario la cambia.
 * - Todo lo demás (selección de perfiles, supuestos, checklist, valores de simuladores) solo se guarda si
 *   el usuario activa "Recordar mis datos en este navegador". Al desactivarlo se borra de inmediato.
 */
const PREFIJO = 'mrm27:';
const PREFERENCIAS = new Set(['tema']);
const crudo = {
  get(k) { try { const v = localStorage.getItem(PREFIJO + k); return v == null ? undefined : JSON.parse(v); } catch { return undefined; } },
  set(k, v) { try { localStorage.setItem(PREFIJO + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(PREFIJO + k); } catch { /* vacío */ } },
  claves() { try { return Object.keys(localStorage).filter((k) => k.startsWith(PREFIJO)).map((k) => k.slice(PREFIJO.length)); } catch { return []; } }
};
export const store = {
  recordar() { return crudo.get('recordar') === true; },
  setRecordar(on) {
    if (on) crudo.set('recordar', true);
    else { for (const k of crudo.claves()) if (!PREFERENCIAS.has(k)) crudo.del(k); }
    return on;
  },
  get(k, def) { if (!PREFERENCIAS.has(k) && !this.recordar()) return def; const v = crudo.get(k); return v === undefined ? def : v; },
  set(k, v) { if (!PREFERENCIAS.has(k) && !this.recordar()) return false; return crudo.set(k, v); },
  clear() { for (const k of crudo.claves()) crudo.del(k); return true; },
  claves: () => crudo.claves()
};

/** Descarga un archivo; si el entorno la bloquea (iframe sandbox), devuelve false para ofrecer copiar. */
export function descargar(nombre, contenido, tipo) {
  try {
    const blob = new Blob([contenido], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombre; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch { return false; }
}

export async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); return true; } catch { return false; }
}

export function anunciar(msg) {
  const live = document.getElementById('aviso-vivo');
  if (live) { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); }
}
