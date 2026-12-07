import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { filtrar, FILTRO_VACIO } from '../js/filtros.js';

const reformas = JSON.parse(readFileSync(new URL('../data/reformas.json', import.meta.url))).reformas;

test('validate-data.mjs termina sin errores', () => {
  const out = execFileSync(process.execPath, [new URL('../scripts/validate-data.mjs', import.meta.url).pathname], { encoding: 'utf8' });
  assert.match(out, /Validación OK/);
});

test('búsqueda sin acentos y con palabras vacías', () => {
  assert.ok(filtrar(reformas, { ...FILTRO_VACIO, q: 'camara compensacion' }).some((r) => r.id === 'PAG-2026-004'));
  assert.ok(filtrar(reformas, { ...FILTRO_VACIO, q: 'artículo 78-A' }).some((r) => r.id === 'FIS-2027-001'));
  assert.equal(filtrar(reformas, { ...FILTRO_VACIO, q: 'xyzxyz' }).length, 0);
});

test('filtros combinables', () => {
  const r = filtrar(reformas, { ...FILTRO_VACIO, materia: 'PAG', verificacion: 'verificada', autoridad: 'Banxico' });
  assert.ok(r.length >= 3);
  assert.ok(r.every((x) => x.materias.includes('PAG') && x.estado_verificacion === 'verificada' && x.autoridades.includes('Banxico')));
  const p = filtrar(reformas, { ...FILTRO_VACIO, perfil: 'pf_empresarial' });
  assert.ok(!p.some((x) => x.id === 'FIS-2027-001'), 'no_aplicable se excluye del filtro de perfil');
});

test('ningún valor desconocido representado con 0 en parámetros pendientes', () => {
  const params = JSON.parse(readFileSync(new URL('../data/parametros.json', import.meta.url))).parametros;
  for (const p of params.filter((x) => x.estado === 'pendiente')) assert.equal(p.valor, null, p.id);
});

// ---------------- Regresión v0.1.0 → v0.2.0 (regla 3: no eliminar funcionalidad) ----------------
const V01_REGISTROS = ['CNT-2024-001', 'CNT-2024-002', 'CNT-2025-003', 'CNT-2025-004', 'FIS-2027-001', 'FIS-2027-002', 'FIS-2027-003', 'FIS-2027-004', 'FIS-2027-005', 'LAB-2026-001', 'LAB-2026-002', 'NOM-2025-001', 'PAG-2026-001', 'PAG-2026-002', 'PAG-2026-003', 'PAG-2026-004', 'PLD-2025-001', 'PLD-2026-002', 'PLD-2026-003', 'RET-2020-001'];
const V01_PARAMETROS_CONSERVADOS = ['P-HEXTRA-LIM-2026', 'P-HEXTRA-LIM-2027', 'P-HEXTRA-LIM-2028', 'P-HEXTRA-LIM-2030', 'P-ISN-NL-2027', 'P-ISR-NOMINA-2027', 'P-JORNADA-MAX-2026', 'P-JORNADA-MAX-2027', 'P-JORNADA-MAX-2028', 'P-JORNADA-MAX-2029', 'P-JORNADA-MAX-2030', 'P-LFT-MULTA-REGISTRO', 'P-LIF-RECARGO-PRORROGA-2027', 'P-LIF-RET-INTERESES-2027', 'P-LISR-78B-FACTOR', 'P-LISR-78B-UMBRAL', 'P-LISR-78C-FACTOR', 'P-LISR-CU-FACTOR-A', 'P-LISR-CU-FACTOR-B', 'P-LISR-UMBRAL-78A', 'P-SM-2026-GENERAL', 'P-SM-2026-ZLFN', 'P-SM-2027-GENERAL', 'P-UMA-2027'];

test('regresión: los 20 registros de v0.1.0 siguen presentes', () => {
  const ids = new Set(reformas.map((r) => r.id));
  for (const id of V01_REGISTROS) assert.ok(ids.has(id), id);
  assert.ok(reformas.length >= 29);
});
test('regresión: parámetros de v0.1.0 conservados (P-CEAV-2027 renombrado a P-CEAV-TABLA con ejercicios)', () => {
  const params = JSON.parse(readFileSync(new URL('../data/parametros.json', import.meta.url))).parametros;
  const ids = new Set(params.map((p) => p.id));
  for (const id of V01_PARAMETROS_CONSERVADOS) assert.ok(ids.has(id), id);
  const ceav = params.find((p) => p.id === 'P-CEAV-TABLA');
  assert.ok(ceav.valor.every((f) => f.por_ejercicio['2026'] != null && f.por_ejercicio['2027'] != null));
});
test('regresión: los 15 módulos de la navegación siguen declarados', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const rutas = ['inicio', 'fiscal', 'seguridad-social', 'laboral', 'financiero', 'pagos', 'cumplimiento', 'contabilidad', 'calendario', 'riesgos', 'comparativo', 'simuladores', 'checklist', 'fuentes', 'historial'];
  assert.equal(rutas.length, 15);
  for (const r of rutas) assert.ok(app.includes(`['${r}',`), r);
});
test('reglas 5 y 7: ningún registro en revisión con todos sus elementos marcados como verificados sin pendientes declarados', () => {
  for (const r of reformas.filter((x) => x.estado_verificacion !== 'verificada'))
    assert.ok((r.elementos_pendientes || []).length > 0 || r.plazos.some((p) => !p.verificado) || !r.vigencia_verificada, `${r.id} debe declarar qué falta verificar`);
});
test('regla 8: cada aplicabilidad usa un tipo de la taxonomía v0.2.0 y las condicionadas declaran condición', () => {
  const tipos = new Set(['directa', 'condicionada', 'indirecta_contractual', 'indirecta', 'no_aplicable', 'no_determinada']);
  for (const r of reformas) for (const a of r.aplicabilidad) {
    assert.ok(tipos.has(a.tipo), `${r.id}/${a.perfil}: ${a.tipo}`);
    if (a.tipo === 'condicionada') assert.ok(a.condicion, `${r.id}/${a.perfil}`);
  }
});

// ---------------- Regresión v0.2.0 → v0.3.0 ----------------
const V02_REGISTROS = ["ADU-2026-001", "CNT-2024-001", "CNT-2024-002", "CNT-2025-003", "CNT-2025-004", "FIS-2027-001", "FIS-2027-002", "FIS-2027-003", "FIS-2027-004", "FIS-2027-005", "FIS-2027-006", "FIS-2027-007", "FIS-2027-008", "FIS-2027-009", "FIS-2027-010", "LAB-2026-001", "LAB-2026-002", "LAB-2026-003", "NOM-2025-001", "PAG-2026-001", "PAG-2026-002", "PAG-2026-003", "PAG-2026-004", "PAG-2026-005", "PAG-2026-006", "PLD-2025-001", "PLD-2026-002", "PLD-2026-003", "RET-2020-001"];
const V02_PLAZOS = ["ADU-2026-001-P1", "ADU-2026-001-P2", "CNT-2024-001-P1", "CNT-2024-002-P1", "CNT-2025-003-P1", "CNT-2025-004-P1", "FIS-2027-001-P1", "FIS-2027-001-P2", "FIS-2027-002-P1", "FIS-2027-003-P1", "FIS-2027-003-P2", "FIS-2027-003-P3", "FIS-2027-004-P1", "FIS-2027-004-P2", "FIS-2027-005-P1", "FIS-2027-006-P1", "FIS-2027-007-P1", "FIS-2027-008-P1", "FIS-2027-009-P1", "FIS-2027-010-P1", "LAB-2026-001-P1", "LAB-2026-002-P1", "LAB-2026-002-P2", "LAB-2026-002-P4", "LAB-2026-003-P1", "PAG-2026-001-P1", "PAG-2026-001-P2", "PAG-2026-001-P3", "PAG-2026-002-P1", "PAG-2026-002-P2", "PAG-2026-003-P0", "PAG-2026-003-P1", "PAG-2026-004-P1", "PAG-2026-004-P10", "PAG-2026-004-P11", "PAG-2026-004-P12", "PAG-2026-004-P13", "PAG-2026-004-P2", "PAG-2026-004-P3", "PAG-2026-004-P4", "PAG-2026-004-P5", "PAG-2026-004-P6", "PAG-2026-004-P7", "PAG-2026-004-P8", "PAG-2026-004-P9", "PAG-2026-005-P1", "PAG-2026-005-P2", "PAG-2026-006-P1", "PAG-2026-006-P10", "PAG-2026-006-P11", "PAG-2026-006-P12", "PAG-2026-006-P2", "PAG-2026-006-P3", "PAG-2026-006-P4", "PAG-2026-006-P5", "PAG-2026-006-P6", "PAG-2026-006-P7", "PAG-2026-006-P8", "PAG-2026-006-P9", "PLD-2025-001-P1", "PLD-2025-001-P2", "PLD-2026-002-P1", "PLD-2026-002-P2", "PLD-2026-003-P1", "PLD-2026-003-P10", "PLD-2026-003-P11", "PLD-2026-003-P2", "PLD-2026-003-P3", "PLD-2026-003-P4", "PLD-2026-003-P5", "PLD-2026-003-P6", "PLD-2026-003-P7", "PLD-2026-003-P8", "PLD-2026-003-P9", "RET-2020-001-P1"];
test('regresión v0.2.0: los 29 registros y todos sus plazos siguen presentes (ninguno se eliminó)', () => {
  const ids = new Set(reformas.map((r) => r.id));
  for (const id of V02_REGISTROS) assert.ok(ids.has(id), id);
  const pids = new Set(reformas.flatMap((r) => r.plazos.map((p) => p.id)));
  for (const id of V02_PLAZOS) assert.ok(pids.has(id), id);
});
