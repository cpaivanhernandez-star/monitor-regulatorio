// Pruebas de seguridad y privacidad (SEG-001 a SEG-007, PRO-002). DOM y localStorage simulados en memoria.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// --- DOM mínimo para h() ---
class FakeNode {}
class FakeEl extends FakeNode {
  constructor(tag) { super(); this.tag = tag; this.attrs = {}; this.listeners = {}; this.children = []; this.className = ''; }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(t, f) { this.listeners[t] = f; }
  append(c) { this.children.push(c); }
}
class FakeText extends FakeNode { constructor(t) { super(); this.text = t; } }
globalThis.Node = FakeNode;
globalThis.document = { createElement: (t) => new FakeEl(t), createTextNode: (t) => new FakeText(t) };

// --- localStorage en memoria ---
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k),
  clear: () => mem.clear(), key: (i) => [...mem.keys()][i] ?? null, get length() { return mem.size; }
};
// Object.keys(localStorage) en el navegador devuelve las claves; aquí se emula con un Proxy.
globalThis.localStorage = new Proxy(globalThis.localStorage, { ownKeys: () => [...mem.keys()], getOwnPropertyDescriptor: (t, k) => (mem.has(k) ? { enumerable: true, configurable: true, value: mem.get(k) } : Reflect.getOwnPropertyDescriptor(t, k)) });

const { h, safeUrl, store, hostOficial } = await import('../js/util.js');
const { hostAutorizado, HOSTS_PERMITIDOS, SUFIJOS_REVISION } = await import('../js/proteccion.js');

// ---------- safeUrl (SEG-001) ----------
test('safeUrl: solo https sin credenciales y anclas internas simples', () => {
  assert.equal(safeUrl('https://www.dof.gob.mx/nota.php?x=1'), 'https://www.dof.gob.mx/nota.php?x=1');
  assert.equal(safeUrl('#ficha-FIS-2027-001'), '#ficha-FIS-2027-001');
  for (const u of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,<b>', 'blob:https://x/y', 'http://www.dof.gob.mx', 'https://u:p' + '@dof.gob.mx',
    'vbscript:x', '//evil.example', '#"><img', '#a b', '', ' ', null, 42, 'file:///etc/passwd']) assert.equal(safeUrl(u), null, String(u));
});

// ---------- h() (SEG-003) ----------
test('h: los atributos on* en texto se descartan; solo se aceptan funciones como listener', () => {
  const el = h('a', { onclick: 'alert(1)', onmouseover: 'x()', ONLOAD: 'y()' });
  assert.deepEqual(el.attrs, {}); assert.deepEqual(el.listeners, {});
  const f = () => {}; const b = h('button', { onClick: f });
  assert.equal(b.listeners.Click ?? b.listeners.click, f);
});
test('h: bloquea srcdoc, formaction, action, src, xlink:href; filtra href y style peligrosos', () => {
  const el = h('iframe', { srcdoc: '<script>', formaction: 'x', action: 'y', src: 'https://a', 'xlink:href': 'javascript:x', innerHTML: '<b>' });
  assert.deepEqual(el.attrs, {});
  assert.equal(h('a', { href: 'javascript:alert(1)' }).attrs.href, undefined);
  assert.equal(h('a', { href: 'https://www.sat.gob.mx' }).attrs.href, 'https://www.sat.gob.mx/');
  assert.equal(h('div', { style: 'background:url(javascript:x)' }).attrs.style, undefined);
  assert.equal(h('div', { style: 'width:10px' }).attrs.style, 'width:10px');
});
test('h: el contenido de datos entra como nodo de texto, nunca como HTML', () => {
  const el = h('p', {}, '<img src=x onerror=alert(1)>');
  assert.ok(el.children[0] instanceof FakeText); assert.equal(el.children[0].text, '<img src=x onerror=alert(1)>');
});

// ---------- hostOficial (SEG-002) ----------
test('hostOficial: coincidencia exacta o subdominio; rechaza suplantaciones', () => {
  assert.equal(hostOficial('https://www.dof.gob.mx/x'), true);
  assert.equal(hostOficial('https://sidof.segob.gob.mx/x'), true);
  assert.equal(hostOficial('https://dof.gob.mx.evil.example/x'), false);
  assert.equal(hostOficial('https://evildof.gob.mx.example/x'), false);
  assert.equal(hostOficial('https://notbanxico.org.mx/'), false);
  assert.equal(hostOficial('no es url'), false);
});

// ---------- Política de almacenamiento (SEG-004 / SEG-007) ----------
beforeEach(() => mem.clear());
test('almacenamiento: sin "Recordar" no se guardan datos; el tema sí', () => {
  assert.equal(store.recordar(), false);
  assert.equal(store.set('seleccion', { perfiles: ['pm_general'] }), false);
  assert.equal(store.get('seleccion', 'def'), 'def');
  assert.equal(store.set('tema', 'dark'), true);
  assert.equal(store.get('tema'), 'dark');
  assert.deepEqual(store.claves(), ['tema']);
});
test('almacenamiento: con "Recordar" se guardan; al desactivarlo se borran de inmediato salvo el tema', () => {
  store.setRecordar(true);
  assert.equal(store.set('checklist', { a: 'completado' }), true);
  assert.equal(store.set('sim-capx', { ingresos: 1 }), true);
  store.set('tema', 'light');
  assert.deepEqual(store.get('checklist'), { a: 'completado' });
  store.setRecordar(false);
  assert.equal(store.recordar(), false);
  assert.deepEqual(store.claves(), ['tema']);
  assert.equal(store.get('checklist', null), null);
});
test('almacenamiento: "Borrar datos locales" elimina todo, incluido el tema', () => {
  store.setRecordar(true); store.set('seleccion', 1); store.set('tema', 'dark');
  store.clear();
  assert.deepEqual(store.claves(), []);
});
test('almacenamiento: no toca claves ajenas al prefijo de la herramienta', () => {
  mem.set('otra-app', 'x'); store.setRecordar(true); store.setRecordar(false); store.clear();
  assert.equal(mem.get('otra-app'), 'x');
});

// ---------- Protección de dominio (PRO-002) ----------
test('hostAutorizado: coincidencia exacta; ya no acepta cualquier subdominio de github.io', () => {
  for (const ok of HOSTS_PERMITIDOS) assert.equal(hostAutorizado(ok), true, ok);
  assert.equal(hostAutorizado('CPAIVANHERNANDEZ-STAR.GITHUB.IO'), true, 'sin distinguir mayúsculas');
  for (const no of ['otro-usuario.github.io', 'cpaivanhernandez-star.github.io.evil.example', 'evil-cpaivanhernandez-star.github.io', 'localhost.evil.example', 'github.io'])
    assert.equal(hostAutorizado(no), false, no);
});
// v0.4.0 (PRO-002, R3): los hosts de revisión solo valen en una build de revisión; se prueban ambos modos.
test('hostAutorizado: hosts de revisión del titular por sufijo de dominio y no por subcadena (build de revisión)', () => {
  const rev = { revision: true };
  for (const s of SUFIJOS_REVISION) assert.equal(hostAutorizado('abc' + s, rev), true);
  assert.equal(hostAutorizado('claude.ai', rev), true);
  assert.equal(hostAutorizado('evilclaude.ai', rev), false);
  assert.equal(hostAutorizado('claude.ai.evil.example', rev), false);
  assert.equal(hostAutorizado(''), true, 'file:// u origen opaco no se bloquea');
});

test('PRO-002 (R3): la build de publicación NO acepta hosts de revisión de Claude', () => {
  for (const s of SUFIJOS_REVISION) assert.equal(hostAutorizado('abc' + s, { revision: false }), false, s);
  assert.equal(hostAutorizado('claude.ai'), false, 'sin la marca de revisión, por defecto se rechaza');
  assert.equal(hostAutorizado('cpaivanhernandez-star.github.io'), true);
});

// ---------- CSP y avisos (SEG-006, PRO-001) ----------
test('index.html: CSP restrictiva y sin scripts en línea', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  for (const d of ["default-src 'self'", "script-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]) assert.ok(csp.includes(d), d);
  assert.ok(!/unsafe-eval/.test(csp)); assert.ok(!/script-src[^;]*unsafe-inline/.test(csp));
  assert.equal((html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) || []).length, 0, 'sin <script> en línea en la versión modular');
  assert.match(html, /Héctor I\. Hernández C\./);
});
test('proteccion.js: declara expresamente que no proporciona confidencialidad (PRO-001)', () => {
  const js = readFileSync(new URL('../js/proteccion.js', import.meta.url), 'utf8');
  assert.match(js, /NO proporciona confidencialidad/);
});
