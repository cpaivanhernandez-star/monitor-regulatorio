// Validación de datos: JSON Schema + integridad referencial + reglas de evidencia por campo + privacidad.
// Uso: node scripts/validate-data.mjs   (exporta validar() para las pruebas)
// Términos privados opcionales: archivo local .privacy-terms.local (excluido de git)
// o variable de entorno PRIVACY_TERMS separada por comas. Nunca se versionan.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
// Ajv 8.20.0 incluido en vendor/ (empaquetado desde package-lock.json; ver vendor/README.md):
// la validación funciona sin acceso al registro npm.
import Ajv2020 from '../vendor/ajv2020.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Dominios aceptados como emisores oficiales (DAT-003). Un alcance "oficial_*" fuera de esta lista es error.
export const DOMINIOS_OFICIALES = ['dof.gob.mx', 'sidof.segob.gob.mx', 'diputados.gob.mx', 'banxico.org.mx', 'ifrs.org', 'cinif.org.mx', 'gob.mx', 'sat.gob.mx', 'imss.gob.mx', 'infonavit.org.mx', 'inegi.org.mx', 'scjn.gob.mx', 'tfja.gob.mx', 'condusef.gob.mx', 'nl.gob.mx', 'hcnl.gob.mx', 'cnbv.gob.mx'];
const hostOficial = (u) => { try { const h = new URL(u).hostname; return DOMINIOS_OFICIALES.some((d) => h === d || h.endsWith('.' + d)); } catch { return false; } };

// DAT-004: estructura de cada fila de las tablas que consumen los simuladores u otras vistas.
const numero = (x) => typeof x === 'number' && Number.isFinite(x);
export const FILAS_TABLA = {
  'P-CEAV-TABLA': (f) => typeof f.rango === 'string' && ['SM', 'UMA'].includes(f.base) && (f.desde === null || numero(f.desde)) && (f.hasta === null || numero(f.hasta))
    && f.por_ejercicio && typeof f.por_ejercicio === 'object' && Object.entries(f.por_ejercicio).every(([y, v]) => /^\d{4}$/.test(y) && numero(v) && v >= 0 && v <= 100),
  'P-ISR-NOMINA-2027': (f) => ['7', '10', '15', 'mensual'].includes(f.periodo) && numero(f.limite_inferior) && (f.limite_superior === null || numero(f.limite_superior)) && numero(f.cuota_fija) && numero(f.porcentaje) && f.porcentaje > 0 && f.porcentaje < 100,
  'P-RESICO-PF-MENSUAL': (f) => numero(f.hasta) && numero(f.tasa) && f.tasa > 0 && f.tasa < 100,
  'P-RESICO-PF-ANUAL': (f) => numero(f.hasta) && numero(f.tasa) && f.tasa > 0 && f.tasa < 100,
  'P-LISR-78E-CAUSALES': (f) => /^[IVX]+$/.test(f.fraccion) && typeof f.descripcion === 'string' && ['total', 'parcial', 'condicionado', 'indeterminado'].includes(f.efecto)
    && (f.efecto === 'total' || (typeof f.nota === 'string' && f.nota.length > 0))
};
// Correos que forman parte de avisos de copyright de licencias MIT de terceros (deben conservarse por la licencia).
const CORREOS_LICENCIA = ['floatdrop' + String.fromCharCode(64) + 'gmail.com'];
const UNIDADES_NUMERICAS = new Set(['horas/semana', 'MXN', 'factor', '% anual', '% mensual', 'MXN/día', '%']);

export function validar(datos, { root = ROOT, terms = [], escanear = true } = {}) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);
  const load = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));

  const ajv = new Ajv2020({ allErrors: true, strict: false });
  ajv.addSchema(load('schemas/otros.schema.json'), 'otros');
  const esquemas = {
    reformas: load('schemas/reformas.schema.json'), fuentes: load('schemas/fuentes.schema.json'),
    perfiles: { $ref: 'otros#/$defs/perfiles' }, pendientes: { $ref: 'otros#/$defs/pendientes' },
    parametros: { $ref: 'otros#/$defs/parametros' }, historial: { $ref: 'otros#/$defs/historial' }
  };
  for (const [n, schema] of Object.entries(esquemas)) {
    const v = ajv.compile(schema);
    if (!v(datos[n])) for (const e of v.errors) err(`${n}.json: ${e.instancePath} ${e.message}`);
  }
  if (errors.length) return { errors, warnings, resumen: null };

  const corte = datos.reformas.fecha_corte;
  // DAT-006: fechaReal se aplica también al corte y a todos los historiales.
  const fechaRealTop = (s) => { if (s == null) return true; const d = new Date(s + 'T00:00:00Z'); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; };
  if (!fechaRealTop(corte)) err(`Fecha de corte inválida: ${corte}`);
  for (const n of ['fuentes', 'pendientes', 'parametros']) if (datos[n].fecha_corte && datos[n].fecha_corte !== corte) err(`${n}.json: fecha_corte distinta de la de reformas.json`);
  const reformas = datos.reformas.reformas;
  const fuentes = datos.fuentes.fuentes;
  const perfiles = datos.perfiles.perfiles;
  const supuestos = datos.perfiles.supuestos;
  const pendientes = datos.pendientes.pendientes;
  const parametros = datos.parametros.parametros;

  // DAT-006: fecha real (no solo formato) y no posterior al corte cuando así corresponde.
  const fechaReal = (s) => { if (s == null) return true; const d = new Date(s + 'T00:00:00Z'); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; };
  // Publicaciones: no posteriores al corte normativo. Consulta, verificación e historial: no posteriores a la fecha de cotejo
  // (que puede ser posterior al corte: verificar después un documento ya publicado no amplía las publicaciones cubiertas).
  const cotejo = datos.reformas.fecha_cotejo || corte;
  if (!fechaRealTop(cotejo) || cotejo < corte) err(`fecha_cotejo inválida o anterior al corte: ${cotejo}`);
  const noFutura = (s, etq) => { if (s && s > corte) err(`${etq}: fecha ${s} posterior a la fecha de corte ${corte}`); };
  const noPosteriorCotejo = (s, etq) => { if (s && s > cotejo) err(`${etq}: fecha ${s} posterior a la fecha de cotejo ${cotejo}`); };
  const uniq = (arr, label) => { const seen = new Set(); for (const id of arr) { if (seen.has(id)) err(`ID duplicado en ${label}: ${id}`); seen.add(id); } return seen; };

  const fuenteIds = uniq(fuentes.map((f) => f.id), 'fuentes');
  const fmap = new Map(fuentes.map((f) => [f.id, f]));
  const perfilIds = uniq(perfiles.map((p) => p.id), 'perfiles');
  const supuestoIds = uniq(supuestos.map((s) => s.id), 'supuestos');
  const supuestosMap = new Map(supuestos.map((s) => [s.id, s]));
  for (const s of supuestos) {
    if (s.tipo === 'condicion' && s.default !== null) err(`supuesto ${s.id}: una condición inicia como no determinada (null)`);
    if (s.tipo !== 'condicion' && typeof s.default !== 'boolean') err(`supuesto ${s.id}: un supuesto de aplicabilidad requiere default booleano`);
  }
  const reformaIds = uniq(reformas.map((r) => r.id), 'reformas');
  uniq(pendientes.map((p) => p.id), 'pendientes');
  uniq(parametros.map((p) => p.id), 'parametros');
  uniq(reformas.flatMap((r) => r.plazos.map((p) => p.id)), 'plazos');
  const oficial = (fid) => { const f = fmap.get(fid); return !!f && f.alcance_probatorio.startsWith('oficial'); };

  for (const f of fuentes) {
    for (const k of ['fecha_publicacion', 'fecha_consulta']) if (!fechaReal(f[k])) err(`Fecha inválida ${f.id}.${k}: ${f[k]}`);
    noFutura(f.fecha_publicacion, `${f.id}.fecha_publicacion`); noPosteriorCotejo(f.fecha_consulta, `${f.id}.fecha_consulta`);
    for (const u of [f.url, f.url_alterna].filter(Boolean)) {
      try { const x = new URL(u); if (x.protocol !== 'https:' || x.username || x.password) err(`URL no permitida en ${f.id}`); } catch { err(`URL inválida en ${f.id}`); }
    }
    if (f.alcance_probatorio.startsWith('oficial') && !hostOficial(f.url)) err(`${f.id}: alcance oficial con dominio no reconocido como emisor oficial (${new URL(f.url).hostname})`);
    if (f.alcance_probatorio === 'secundaria_localizacion' && hostOficial(f.url)) warn(`${f.id}: dominio oficial clasificado como secundario`);
  }

  for (const r of reformas) {
    for (const k of ['fecha_publicacion', 'fecha_vigencia', 'fecha_ultima_verificacion']) if (!fechaReal(r[k])) err(`Fecha inválida ${r.id}.${k}`);
    noFutura(r.fecha_publicacion, `${r.id}.fecha_publicacion`); noPosteriorCotejo(r.fecha_ultima_verificacion, `${r.id}.fecha_ultima_verificacion`);
    for (const fid of r.fuentes) if (!fuenteIds.has(fid)) err(`${r.id}: fuente inexistente ${fid}`);
    const vistos = new Set();
    for (const a of r.aplicabilidad) {
      if (!perfilIds.has(a.perfil)) err(`${r.id}: perfil inexistente ${a.perfil}`);
      if (vistos.has(a.perfil)) err(`${r.id}: aplicabilidad duplicada para ${a.perfil}`); // DAT-005
      vistos.add(a.perfil);
      for (const s of a.supuestos) if (!supuestoIds.has(s)) err(`${r.id}/${a.perfil}: supuesto inexistente ${s}`); else if (supuestosMap.get(s).tipo === 'condicion') err(`${r.id}/${a.perfil}: ${s} es condición de plazo, no supuesto de aplicabilidad`);
      if (a.tipo === 'condicionada' && !a.condicion) err(`${r.id}/${a.perfil}: aplicabilidad condicionada sin condición`);
    }
    for (const p of r.plazos) {
      if (!p.id.startsWith(r.id + '-P')) err(`${p.id}: no corresponde al registro ${r.id}`);
      for (const pf of p.perfiles) if (!perfilIds.has(pf)) err(`${p.id}: perfil inexistente ${pf}`);
      if (p.naturaleza === 'autoridad' && p.perfiles.length) err(`${p.id}: plazo de autoridad no debe asignarse a perfiles de particulares`);
      // R3-001: condiciones por plazo, solo con supuestos de tipo "condicion".
      for (const c of p.condiciones) { const s = supuestosMap.get(c); if (!s) err(`${p.id}: condición inexistente ${c}`); else if (s.tipo !== 'condicion') err(`${p.id}: ${c} no es un supuesto de tipo condición`); }
      if (p.naturaleza !== 'obligacion' && p.condiciones.length) err(`${p.id}: solo los plazos de obligación llevan condiciones evaluables`);
      // R5-001: una excepción por perfil debe referirse a perfiles existentes y no puede excluir a un destinatario del propio plazo.
      for (const x of p.perfiles_exceptuados || []) { if (!perfilIds.has(x)) err(`${p.id}: perfil exceptuado inexistente ${x}`); if ((p.perfiles || []).includes(x)) err(`${p.id}: ${x} no puede ser destinatario y exceptuado a la vez`); }
      if (p.derivado && !p.condicion) err(`${p.id}: fecha derivada sin explicación del cómputo en 'condicion'`);
      if (!fechaReal(p.fecha)) err(`${p.id}: fecha inválida`);
      if (!fuenteIds.has(p.fuente)) err(`${p.id}: fuente inexistente ${p.fuente}`);
      if (p.verificado && !oficial(p.fuente)) err(`${p.id}: plazo verificado con fuente no oficial`);
      if (p.verificado && !p.localizador) err(`${p.id}: plazo verificado sin localizador (artículo/transitorio)`); // DAT-002
      if (p.fecha && r.fecha_publicacion && p.fecha < r.fecha_publicacion) err(`${p.id}: fecha anterior a la publicación`); // DAT-005
      if (p.fecha == null && !p.condicion && p.tipo !== 'cumplimiento') warn(`${p.id}: plazo sin fecha ni condición explicativa`);
    }
    for (const s of r.sanciones) {
      if (!fuenteIds.has(s.fuente)) err(`${r.id}: sanción con fuente inexistente`);
      if (r.estado_verificacion === 'verificada' && !oficial(s.fuente)) err(`${r.id}: sanción sin fuente oficial`);
    }
    // DAT-001: verificación por campo
    if (r.estado_verificacion === 'verificada') {
      if (!r.fuentes.some(oficial)) err(`${r.id}: verificada sin fuente oficial`);
      if (!r.fecha_ultima_verificacion) err(`${r.id}: verificada sin fecha de última verificación`);
      if (!r.fecha_publicacion) err(`${r.id}: verificada sin fecha de publicación`);
      if (!r.vigencia_verificada) err(`${r.id}: verificada con vigencia no verificada`);
      for (const p of r.plazos) if (p.fecha && !p.verificado) err(`${p.id}: plazo sin verificar dentro de un registro verificado`);
      // DAT-001: un pendiente sustantivo impide marcar el registro como verificado.
      for (const e of r.elementos_pendientes) if (e.alcance === 'sustantivo') err(`${r.id}: verificada con elemento pendiente sustantivo (${e.descripcion.slice(0, 60)}…)`);
      // DAT-002: evidencia por afirmación con localizador y fuente oficial del propio registro.
      if (!r.evidencia.length) err(`${r.id}: verificada sin evidencia por afirmación`);
    }
    for (const e of r.evidencia) {
      if (!r.fuentes.includes(e.fuente)) err(`${r.id}: evidencia con fuente ajena al registro (${e.fuente})`);
      if (!oficial(e.fuente)) err(`${r.id}: evidencia con fuente no oficial (${e.fuente})`);
    }
    if (r.estado_verificacion !== 'verificada' && !r.elementos_pendientes.some((e) => e.alcance === 'sustantivo') && r.plazos.every((p) => p.verificado) && r.vigencia_verificada)
      err(`${r.id}: en revisión sin declarar qué elemento sustantivo falta`);
    if (r.vigencia_verificada && !r.fecha_vigencia) err(`${r.id}: vigencia verificada sin fecha`);
    if (r.fecha_publicacion && r.fecha_vigencia && r.fecha_vigencia < r.fecha_publicacion) err(`${r.id}: vigencia anterior a publicación`);
    // DAT-005: historial ordenado y no posterior al corte
    for (let i = 0; i < r.historial.length; i++) {
      if (!fechaReal(r.historial[i].fecha)) err(`${r.id}.historial[${i}]: fecha inválida`);
      noPosteriorCotejo(r.historial[i].fecha, `${r.id}.historial[${i}]`);
      if (i && r.historial[i].fecha < r.historial[i - 1].fecha) err(`${r.id}: historial desordenado`);
    }
    if (!r.aplicabilidad.length) warn(`${r.id}: sin aplicabilidad`);
  }

  for (const p of pendientes) {
    for (const rel of p.relacionado) if (!reformaIds.has(rel)) err(`${p.id}: relacionado inexistente ${rel}`);
    if (p.estado_analisis === 'incorporado' && !(p.incorporado_en && reformaIds.has(p.incorporado_en))) err(`${p.id}: incorporado sin registro destino válido`);
    if (p.incorporado_en && p.estado_analisis !== 'incorporado') err(`${p.id}: incorporado_en sin estado 'incorporado'`);
  }

  for (let i = 0; i < datos.historial.entradas.length; i++) {
    const h = datos.historial.entradas[i];
    if (!fechaReal(h.fecha)) err(`historial.json[${i}]: fecha inválida`);
    noPosteriorCotejo(h.fecha, `historial.json[${i}]`);
    if (i && h.fecha < datos.historial.entradas[i - 1].fecha) err(`historial.json: entradas desordenadas en ${i}`);
    if (h.registro !== '*' && !reformaIds.has(h.registro)) err(`historial.json[${i}]: registro inexistente ${h.registro}`);
  }

  for (const p of parametros) {
    if (p.fuente && !fuenteIds.has(p.fuente)) err(`${p.id}: fuente inexistente`);
    if (Array.isArray(p.valor) && p.unidad !== 'UMA') {
      const fila = FILAS_TABLA[p.id];
      if (!fila) err(`${p.id}: tabla sin estructura declarada en FILAS_TABLA`);
      else p.valor.forEach((f, i) => { if (!f || typeof f !== 'object' || !fila(f)) err(`${p.id}: fila ${i + 1} mal formada`); });
      if (p.id === 'P-CEAV-TABLA') {
        const anios = Object.keys(p.valor[0]?.por_ejercicio || {});
        if (!p.valor.every((f) => Object.keys(f.por_ejercicio).join() === anios.join())) err(`${p.id}: ejercicios distintos entre filas`);
        for (let i = 2; i < p.valor.length; i++) if (p.valor[i].desde !== null && p.valor[i - 1].hasta !== null && p.valor[i].desde <= p.valor[i - 1].hasta) err(`${p.id}: rangos traslapados en fila ${i + 1}`);
      }
      if (p.id === 'P-ISR-NOMINA-2027') for (let i = 1; i < p.valor.length; i++) { // tramos contiguos dentro de cada periodo
        const a = p.valor[i - 1], b = p.valor[i];
        if (a.periodo === b.periodo && Math.round((b.limite_inferior - a.limite_superior) * 100) !== 1) err(`${p.id}: tramos no contiguos en fila ${i + 1}`);
      }
      if (p.id.startsWith('P-RESICO')) for (let i = 1; i < p.valor.length; i++) if (p.valor[i].hasta <= p.valor[i - 1].hasta) err(`${p.id}: límites no crecientes en fila ${i + 1}`);
    }
    for (const k of ['inicio_vigencia', 'fin_vigencia']) if (!fechaReal(p[k])) err(`${p.id}: fecha inválida ${k}`);
    if (p.inicio_vigencia && p.fin_vigencia && p.fin_vigencia < p.inicio_vigencia) err(`${p.id}: fin de vigencia anterior al inicio`);
    if (p.estado === 'verificado') {
      if (p.valor === null) err(`${p.id}: verificado con valor null`);
      if (!oficial(p.fuente)) err(`${p.id}: verificado sin fuente oficial`);
      if (!p.localizador) err(`${p.id}: verificado sin localizador`);
    }
    if (p.estado === 'pendiente' && p.valor !== null) err(`${p.id}: pendiente con valor (no inventar)`);
    // DAT-004: tipo de valor coherente con la unidad
    if (p.valor !== null) {
      if (UNIDADES_NUMERICAS.has(p.unidad) && typeof p.valor !== 'number') err(`${p.id}: unidad ${p.unidad} exige valor numérico`);
      if (p.unidad === 'UMA' && !(Array.isArray(p.valor) && p.valor.length === 2 && p.valor.every((x) => typeof x === 'number') && p.valor[0] <= p.valor[1])) err(`${p.id}: rango en UMA mal formado`);
      if (['tabla', '% del SBC'].includes(p.unidad) && !Array.isArray(p.valor)) err(`${p.id}: unidad ${p.unidad} exige una tabla`);
    }
  }

  // SEG-005: privacidad en todos los archivos publicables.
  if (escanear) {
    const rfc = /\b[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}\b/;
    const curp = /\b[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d\b/;
    const email = /[A-Za-z0-9._%+-]+@(?!example\.)[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
    // SEG-005: se recorre TODO el proyecto. Exclusiones documentadas: node_modules/ (dependencias de terceros, no se publican),
    // .git/ y el archivo local de términos privados. Todo archivo de texto se revisa; los binarios se reportan como aviso.
    const EXCLUIR = new Set(['node_modules', '.git', '.privacy-terms.local']);
    const walk = (p) => {
      const full = join(root, p);
      if (!existsSync(full)) return [];
      if (statSync(full).isDirectory()) return readdirSync(full).filter((n) => !EXCLUIR.has(n)).flatMap((n) => walk(p ? join(p, n) : n));
      return [p];
    };
    const archivos = walk('');
    for (const file of archivos) {
      const buf = readFileSync(join(root, file));
      if (buf.includes(0)) { warn(`Archivo binario no escaneado: ${file}`); continue; }
      const txt = buf.toString('utf8');
      if (rfc.test(txt)) err(`Posible RFC en ${file}`);
      if (curp.test(txt)) err(`Posible CURP en ${file}`);
      // Única excepción documentada: avisos de copyright de terceros que su licencia obliga a conservar (vendor/LICENSES-terceros.md).
      const permitidoTerceros = (m) => file.replace(/\\/g, '/') === 'vendor/LICENSES-terceros.md' && CORREOS_LICENCIA.includes(m);
      for (const m of txt.match(email) || []) if (!m.endsWith('@users.noreply.github.com') && !permitidoTerceros(m)) err(`Posible correo en ${file}: ${m}`);
      for (const t of terms) if (txt.toLowerCase().includes(t.toLowerCase())) err(`Término privado en ${file}`);
    }
  }

  const resumen = {
    archivos_escaneados: escanear ? 'todos' : 'no',
    registros: reformas.length,
    verificados: reformas.filter((r) => r.estado_verificacion === 'verificada').length,
    en_revision: reformas.filter((r) => r.estado_verificacion === 'requiere_revision').length,
    cola_activa: pendientes.filter((p) => p.estado_analisis !== 'incorporado').length,
    incorporados: pendientes.filter((p) => p.estado_analisis === 'incorporado').length,
    fuentes: fuentes.length, parametros: parametros.length
  };
  return { errors, warnings, resumen };
}

export function cargar(root = ROOT) {
  const n = ['reformas', 'fuentes', 'perfiles', 'pendientes', 'parametros', 'historial'];
  return Object.fromEntries(n.map((x) => [x, JSON.parse(readFileSync(join(root, `data/${x}.json`), 'utf8'))]));
}

if (import.meta.url === pathToFileURL(resolve(process.argv[1] || '')).href) {
  const terms = [];
  const local = join(ROOT, '.privacy-terms.local');
  if (existsSync(local)) terms.push(...readFileSync(local, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean));
  if (process.env.PRIVACY_TERMS) terms.push(...process.env.PRIVACY_TERMS.split(',').map((s) => s.trim()).filter(Boolean));
  const { errors, warnings, resumen } = validar(cargar(), { terms });
  if (resumen) console.log(`Registros: ${resumen.registros} (verificados ${resumen.verificados}, en revisión ${resumen.en_revision}); cola activa: ${resumen.cola_activa} (+${resumen.incorporados} incorporados); fuentes: ${resumen.fuentes}; parámetros: ${resumen.parametros}`);
  console.log(`Términos privados cargados: ${terms.length}`);
  for (const w of warnings) console.warn('AVISO:', w);
  if (errors.length) { for (const e of errors) console.error('ERROR:', e); console.error(`${errors.length} error(es)`); process.exit(1); }
  console.log('Validación OK');
}
