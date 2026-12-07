// Verificación SIN DEPENDENCIAS NI RED del archivo único dist/monitor-regulatorio-2027.html (QA-005, SEG-006).
// Comprueba: 1) las fuentes actuales coinciden con las usadas en la build (manifiesto); 2) el HTML coincide con su SHA-256;
// 3) la CSP autoriza exactamente los dos scripts incrustados; 4) los datos incrustados son idénticos a data/*.json;
// 5) autoría, versión y ausencia de referencias externas. Uso: node scripts/verificar-build.mjs [carpeta-dist]
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export function verificarBuild(dist = join(ROOT, 'dist'), root = ROOT) {
  const errores = [];
  const ok = [];
  const archivo = join(dist, 'monitor-regulatorio-2027.html');
  const manPath = join(dist, 'build-manifest.json');
  if (!existsSync(archivo) || !existsSync(manPath)) return { errores: ['No existe dist/monitor-regulatorio-2027.html o su build-manifest.json'], ok };
  const html = readFileSync(archivo, 'utf8');
  const man = JSON.parse(readFileSync(manPath, 'utf8'));
  const sha = (b) => createHash('sha256').update(b).digest('hex');
  const b64 = (t) => `'sha256-${createHash('sha256').update(t, 'utf8').digest('base64')}'`;

  if (sha(html) === man.salida.sha256) ok.push('SHA-256 del HTML coincide con el manifiesto');
  else errores.push('El HTML no coincide con el SHA-256 del manifiesto');
  const distintas = Object.entries(man.fuentes).filter(([f, h]) => !existsSync(join(root, f)) || sha(readFileSync(join(root, f))) !== h).map(([f]) => f);
  if (distintas.length) errores.push(`Fuentes modificadas después de la build: ${distintas.join(', ')}`);
  else ok.push(`${Object.keys(man.fuentes).length} archivos fuente idénticos a los usados en la build`);

  const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '';
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const hashes = [...csp.matchAll(/'sha256-[^']+'/g)].map((m) => m[0]);
  if (scripts.length === 2 && hashes.length === 2 && scripts.every((s) => hashes.includes(b64(s)))) ok.push('CSP: script-src autoriza exactamente los 2 scripts incrustados');
  else errores.push(`CSP: ${scripts.length} scripts y ${hashes.length} hashes no coinciden`);
  if (/script-src[^;]*('self'|'unsafe-inline'|'unsafe-eval')/.test(csp)) errores.push("CSP: script-src no debe incluir 'self', 'unsafe-inline' ni 'unsafe-eval' en el archivo único");
  for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]) if (!csp.includes(d)) errores.push(`CSP sin ${d}`);

  // PRO-002: la build de publicación no debe aceptar los hosts de revisión de Claude.
  const revision = html.includes('window.__MRM_REVISION__ = true;');
  if (revision !== Boolean(man.revision)) errores.push('El manifiesto y el HTML no coinciden en el modo de revisión');
  if (revision) errores.push('Build de REVISIÓN (acepta hosts de Claude): no es apta para publicación');
  else ok.push('Build de publicación: no acepta hosts de revisión de Claude');
  const m = html.match(/window\.__MONITOR_DATA__ = (\{[\s\S]*?\});window\.__MRM_PROTECT__ = true;/);
  if (!m) errores.push('No se encontraron los datos incrustados');
  else {
    const datos = JSON.parse(m[1]);
    const dif = Object.keys(datos).filter((n) => JSON.stringify(datos[n]) !== JSON.stringify(JSON.parse(readFileSync(join(root, `data/${n}.json`), 'utf8'))));
    if (dif.length) errores.push(`Datos incrustados distintos de data/: ${dif.join(', ')}`); else ok.push(`Datos incrustados idénticos a data/ (${Object.keys(datos).length} archivos)`);
  }
  const version = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
  for (const [re, t] of [[/Héctor I\. Hernández C\./, 'autoría'], [/linkedin\.com\/in\/ivanhernandezcerda/, 'LinkedIn'], [/Todos los derechos reservados/, 'aviso de derechos'], [new RegExp(`Versión ${version.replace(/\./g, '\\.')}`), `versión ${version}`]])
    if (re.test(html)) ok.push(`Contiene ${t}`); else errores.push(`Falta ${t}`);
  if (html.includes('src="js/app.js"') || html.includes('href="css/styles.css"')) errores.push('Quedan referencias externas a js/ o css/');
  if (man.version !== version) errores.push(`Manifiesto de la versión ${man.version}, proyecto ${version}`);
  return { errores, ok, manifiesto: man };
}

if (import.meta.url === pathToFileURL(resolve(process.argv[1] || '')).href) {
  const { errores, ok, manifiesto } = verificarBuild(process.argv[2] ? resolve(process.argv[2]) : undefined);
  for (const o of ok) console.log('OK:', o);
  if (manifiesto) console.log(`Build ${manifiesto.version} generada ${manifiesto.generado} con node ${manifiesto.node}, esbuild ${manifiesto.herramientas.esbuild}, ofuscada: ${manifiesto.ofuscado}`);
  if (errores.length) { for (const e of errores) console.error('ERROR:', e); process.exit(1); }
  console.log('Verificación de la build OK');
}
