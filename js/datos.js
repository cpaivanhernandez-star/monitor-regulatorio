// Cargador de datos. Usa window.__MONITOR_DATA__ (versión autocontenida) o fetch() de data/*.json (servido por HTTP).
const ARCHIVOS = ['reformas', 'pendientes', 'fuentes', 'perfiles', 'parametros', 'historial'];

export async function cargarDatos(base = 'data/') {
  if (typeof window !== 'undefined' && window.__MONITOR_DATA__) return window.__MONITOR_DATA__;
  const res = await Promise.all(ARCHIVOS.map(async (n) => {
    const r = await fetch(`${base}${n}.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`No se pudo cargar ${n}.json (HTTP ${r.status}).`);
    return [n, await r.json()];
  }));
  return Object.fromEntries(res);
}

export function indexar(d) {
  return {
    fecha_corte: d.reformas.fecha_corte,
    reformas: d.reformas.reformas,
    pendientes: d.pendientes.pendientes,
    fuentes: d.fuentes.fuentes,
    fuentesMap: new Map(d.fuentes.fuentes.map((f) => [f.id, f])),
    perfiles: d.perfiles.perfiles,
    perfilesMap: new Map(d.perfiles.perfiles.map((p) => [p.id, p])),
    supuestos: d.perfiles.supuestos,
    parametros: d.parametros.parametros,
    parametrosMap: new Map(d.parametros.parametros.map((p) => [p.id, p])),
    historial: d.historial.entradas
  };
}
