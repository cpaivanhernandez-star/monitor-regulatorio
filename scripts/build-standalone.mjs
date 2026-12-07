// Genera dist/monitor-regulatorio-2027.html: mismo código y mismos datos en un solo archivo.
// Uso: node scripts/build-standalone.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import JsObfuscator from 'javascript-obfuscator';

// OBFUSCATE=0 genera una build legible (para depurar); por defecto se ofusca para proteger la autoría.
const OFUSCAR = process.env.OBFUSCATE !== '0';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = (p) => readFileSync(join(root, p), 'utf8');
const nombres = ['reformas', 'pendientes', 'fuentes', 'perfiles', 'parametros', 'historial'];
const datos = Object.fromEntries(nombres.map((n) => [n, JSON.parse(leer(`data/${n}.json`))]));
// JSON seguro dentro de <script>: escapa '<' y separadores de línea Unicode.
const LS = new RegExp(String.fromCharCode(0x2028), 'g');
const PS = new RegExp(String.fromCharCode(0x2029), 'g');
const json = JSON.stringify(datos).replace(/</g, '\\u003c').replace(LS, '\\u2028').replace(PS, '\\u2029');

const res = await build({ entryPoints: [join(root, 'js/app.js')], bundle: true, format: 'iife', write: false, minify: OFUSCAR, target: 'es2020', legalComments: 'none' });
let js = res.outputFiles[0].text;
if (OFUSCAR) {
  js = JsObfuscator.obfuscate(js, {
    compact: true, controlFlowFlattening: true, controlFlowFlatteningThreshold: 0.6,
    deadCodeInjection: true, deadCodeInjectionThreshold: 0.3, stringArray: true,
    stringArrayEncoding: ['base64'], stringArrayThreshold: 0.75, splitStrings: true,
    splitStringsChunkLength: 8, identifierNamesGenerator: 'mangled',
    selfDefending: true, disableConsoleOutput: false, target: 'browser'
  }).getObfuscatedCode();
}
js = js.replace(/<\/script/gi, '<\\/script');
const css = leer('css/styles.css').replace(/<\/style/gi, '<\\/style');

let html = leer('index.html');
html = html.replace('<link rel="stylesheet" href="css/styles.css">', () => `<style>\n${css}\n</style>`);
// PRO-002: la build de publicación no acepta los hosts de revisión de Claude. MRM_REVISION=1 genera una build solo para revisión privada.
const REVISION = process.env.MRM_REVISION === '1';
const scriptDatos = `window.__MONITOR_DATA__ = ${json};window.__MRM_PROTECT__ = true;${REVISION ? 'window.__MRM_REVISION__ = true;' : ''}`;
const scriptApp = `\n${js}\n`;
html = html.replace('<script type="module" src="js/app.js"></script>', () => `<script>${scriptDatos}</script>\n<script>${scriptApp}</script>`);
// SEG-006: el archivo único no puede cargar 'self' (file:// u otro origen); se autorizan solo los dos scripts
// incrustados mediante su hash SHA-256 (CSP nivel 2). Cualquier otro script en línea queda bloqueado.
const hash = (t) => `'sha256-${createHash('sha256').update(t, 'utf8').digest('base64')}'`;
const cspAntes = "script-src 'self';";
if (!html.includes(cspAntes)) throw new Error('No se encontró la directiva script-src del CSP.');
html = html.replace(cspAntes, () => `script-src ${hash(scriptDatos)} ${hash(scriptApp)};`);
if (html.includes('src="js/app.js"') || html.includes('href="css/styles.css"')) throw new Error('No se pudo incrustar CSS o JS.');
// MRM_OUT permite a las pruebas de integración generar la build en un directorio temporal.
const salida = process.env.MRM_OUT || join(root, 'dist/monitor-regulatorio-2027.html');
mkdirSync(dirname(salida), { recursive: true });
writeFileSync(salida, html);
// Manifiesto de la build (QA-005 / SEG-006): permite verificar sin red, con scripts/verificar-build.mjs, que el archivo
// único corresponde exactamente a las fuentes actuales y que su CSP autoriza solo sus dos scripts.
const sha = (b) => createHash('sha256').update(b).digest('hex');
const fuentes = ['index.html', 'css/styles.css', ...readdirSync(join(root, 'js')).filter((n) => n.endsWith('.js')).sort().map((n) => `js/${n}`), ...nombres.map((n) => `data/${n}.json`)];
const pkg = (n) => JSON.parse(readFileSync(join(root, `node_modules/${n}/package.json`), 'utf8')).version;
const manifiesto = {
  version: JSON.parse(leer('package.json')).version, generado: new Date().toISOString(), node: process.version,
  revision: REVISION, herramientas: { esbuild: pkg('esbuild'), 'javascript-obfuscator': OFUSCAR ? pkg('javascript-obfuscator') : null }, ofuscado: OFUSCAR,
  salida: { archivo: 'monitor-regulatorio-2027.html', sha256: sha(html), bytes: Buffer.byteLength(html) },
  csp_script_src: [hash(scriptDatos), hash(scriptApp)],
  fuentes: Object.fromEntries(fuentes.map((f) => [f, sha(readFileSync(join(root, f)))]))
};
writeFileSync(join(dirname(salida), 'build-manifest.json'), JSON.stringify(manifiesto, null, 2) + '\n');
console.log(`Generado ${salida} (${(html.length / 1024).toFixed(1)} KB) y build-manifest.json`);
