# Reporte de QA — v0.5.3 (R5-001 cerrado; actualización de la cola)

**Fecha:** 7 de diciembre de 2026 · **Entorno de Claude:** Node 22, npm, Google Chrome sin interfaz vía Playwright, axe-core 4.10.2.

Este reporte separa (QA-003):
- **A. Ejecutado por Claude con registro crudo:** el resultado está en `docs/evidencia/` y puede repetirse con los comandos indicados.
- **B. Inspección manual:** revisión visual o de código, sin registro automatizado.
- **C. No ejecutado.**

Son corridas de Claude, no de la verificación focalizada posterior a R5. R5 reprodujo por su cuenta, sin dependencias, la validación, 155 de 157 pruebas (2 omitidas) y `verify:standalone` de v0.5.0 (`docs/auditorias/R5-anexo-reejecucion.md`). R4 reprodujo por su cuenta, sin dependencias, la validación, 135 de 137 pruebas (2 omitidas) y `verify:standalone` de v0.4.0 (`docs/auditorias/R4-anexo-reejecucion.md`). La evidencia de v0.2.0 se conserva en `docs/evidencia/v0.2.0/`.

## A. Ejecutado con registro crudo

| Prueba | Comando | Resultado | Registro |
|---|---|---|---|
| Validación de esquemas, integridad y reglas de evidencia | `npm run validate` | OK: 29 registros (28 verificados, 1 en revisión), 19 pendientes activos y 5 incorporados, 33 fuentes, 35 parámetros | `01-validacion-datos.txt` |
| Escaneo de privacidad de **todo** el proyecto con la lista del titular (69 términos por variable de entorno, ampliada el 07/12/2026), ejecutado al final | `PRIVACY_TERMS=… npm run validate` | 0 coincidencias; sin RFC, CURP ni correos fuera de la excepción de licencia documentada | `02-escaneo-privacidad.txt` |
| Suite completa con dependencias instaladas | `npm test` | **168 pruebas: 168 aprobadas, 0 fallidas, 0 omitidas** | `03-pruebas.txt` |
| Suite completa **sin `node_modules` ni `npm ci`** (entorno del auditor) | `npm run validate`, `npm test`, `npm run verify:standalone` | Validación OK. **168 pruebas: 166 aprobadas, 0 fallidas, 2 omitidas con su motivo** (n.º 58, reconstrucción con esbuild: no instalado; n.º 168, versión de Ajv de `node_modules`: no instalado). Verificación OK. `build:standalone` falla como se espera sin esbuild. | `03b-sin-dependencias.txt` |
| Navegador, versión modular: 15 módulos, escritorio claro (1280×900) y móvil oscuro (390×844) | `python3 docs/evidencia/scripts/e2e_v051.py <url> <carpeta>` | 30 cargas; 0 errores o advertencias de consola; 0 violaciones de CSP; 0 desbordes; 0 violaciones axe (WCAG 2.0/2.1/2.2 A y AA) | `04-navegador-modular.json` |
| Navegador, archivo único (build de publicación) | ídem | Mismos resultados | `05-navegador-build-autocontenida.json` |
| CSP negativa, copia con atribución y host no autorizado | `csp_neg.py` | El script inyectado no se ejecuta y se reporta el bloqueo; al copiar se añade la atribución; en un host no autorizado aparece "Copia no autorizada" | `06-csp-y-proteccion.json` |
| Build frente a fuentes | `npm run verify:standalone` | 18 archivos fuente idénticos (SHA-256); CSP con 2 hashes exactos; datos idénticos; **build de publicación (no acepta hosts de Claude)**; versión 0.5.1 | `07-verificar-build.txt` |
| Dependencias | `npm audit` | 0 vulnerabilidades | `08-npm-audit.txt` |
| Hosts autorizados, build de publicación (PRO-002) | `prot.py` | Bloquea `evil-copia.example.com`, `otro-usuario.github.io`, `cpaivanhernandez-star.github.io.evil.example`, `abc123.claudeusercontent.com` y `claude.ai`; permite solo el dominio del titular | `09-dominios-autorizados.jsonl` |

### Desglose de las 168 pruebas (salida real de `node --test`)

| Archivo | Pruebas | Cubre |
|---|---:|---|
| `tests/calc.test.mjs` | 46 | Cálculo y casos frontera de v0.2.0. |
| `tests/regresion-r2.test.mjs` | 26 | Un caso por hallazgo de R2. En v0.4.0 se ajustaron dos expectativas por cambio de comportamiento pedido en R3 (CHANGELOG 0.4.0). |
| `tests/regresion-r3.test.mjs` | 16 | **Nuevo.** R3-001 (condiciones con tres estados, perfiles vacíos, PLD por actividad vulnerable), JUR-011 (P5, P10, P12, P15, P23, empresas especializadas, titular de marca), R3-002 (SBC 200.49 sin clasificación determinada), R3-003 (cumplimiento anticipado y obligación continua), R2-001, JUR-020, negativas del validador para condiciones y build de revisión rechazada (PRO-002). |
| `tests/regresion-r4.test.mjs` | 20 | **Nuevo.** 15 por los hallazgos de R4 y 5 por la revisión cruzada previa a R5 (redacción del Décimo Primero y del Quinto, observación de FIS-2027-010, obligaciones continuas en vigor, condicionados marcados o transcurridos, exposición de la entidad colegiada). R4-001 (cinco reportes del art. 67, destinatarios, periodicidad, fechas derivadas fuera del ICS, alcance del Quinto, evidencia y pendiente de interpretación), R4-002 (obligación continua antes, el día y después de su fecha; entrega única anticipada y cumplida; manual de PLD), R4-003 (consistencia documental del art. 153), R4-004 (art. 41 y transitorio Tercero), R4-005 (aviso de condicionados con próximo plazo, vencidos y condicionados a la vez, interfaz). |
| `tests/regresion-r5.test.mjs` | 7 | **Nuevo.** R5-001: cinco figuras exceptuadas del A-2701 en P10, P24 y evidencia; condición ternaria; IFPE que actúa como emisor; emisor, adquirente y agregador no exceptuados (Sí / No sé / No); Serie R24 sin cambio; ICS de P10 y checklist; validador de perfiles exceptuados. |
| `tests/regresion-v053.test.mjs` | 4 | **Nuevo (v0.5.3).** FIS-2027-005 y FIS-2027-002 verificados con evidencia; ADU-2026-001 con art. 185 y aún en revisión; PEN-FIS-004 en la cola. |
| `tests/validador.test.mjs` | 19 | Negativas del validador. |
| `tests/seguridad.test.mjs` | 14 | +1: el modo de publicación rechaza los hosts de Claude. |
| `tests/datos.test.mjs` | 10 | Regresión de v0.1.0 y v0.2.0 (29 registros y todos sus plazos conservados). |
| `tests/vendor.test.mjs` | 4 | Integridad de Ajv incluido. |
| `tests/integracion.test.mjs` | 2 | Build incluida frente a las fuentes y reconstrucción con esbuild. |

**Prueba existente ajustada en v0.5.1:** `regresion-r3` R3-001 (participante con Clave de Registro): los condicionados restantes pueden ser P15 o P24, porque P24 depende ahora de la condición del Anexo 1. Lo probado no cambia: ningún plazo del Tercero queda como condicionado.

**Pruebas existentes ajustadas en v0.5.0** (ninguna se eliminó; cada cambio está comentado en el código):
1. `regresion-r3` R3-001 (perfiles vacíos): la aplicabilidad de PLD-2026-002 incluye ahora a las entidades colegiadas (R4-004). La expectativa pasa de `['actividad_vulnerable']` a `['actividad_vulnerable', 'entidad_colegiada']`; lo probado no cambia (perfiles vacíos usan la aplicabilidad del registro, no "todos").
2. `regresion-r3` JUR-011 (P15): PAG-2026-006 declara un pendiente de interpretación sobre el art. 67 (R4-001). La prueba deja de exigir cero pendientes y exige que ninguno trate como incierto al destinatario del Quinto y que ninguno sea sustantivo.

Los ajustes de v0.4.0 siguen documentados en el CHANGELOG.

### Interacciones verificadas en navegador (ambas versiones)

| Interacción | Resultado |
|---|---|
| Capítulo X con datos de ejemplo | Base $1,998,000.00 con aviso "no concluyente" hasta revisar causales; desaparece con "ninguna aplica"; vuelve con la fr. IX. |
| Jornada objetivo `1e-320` | Error visible; ningún "Infinity". |
| **CEAV con SBC 200.49, UMA 100, SM 100 (R3-002)** | "rango no determinado"; aviso: "Clasificación no determinada: el SBC cae entre dos rangos publicados. Cuota posible: $10.58 (5.276%) o $12.34 (6.157%)". |
| **Índice con perfil "Emisor de tarjetas" (R3-001, R4-005)** | Con "No sé", PAG-2026-006 muestra el 03/05/2027 (P4) **y el aviso**: "6 plazo(s) condicionado(s) sin confirmar (incluye el A-2701, R5-001); 1 vence(n) antes del próximo, el primero el 2027-03-30". Con "Sí", muestra el 30/03/2027 (P2) y el aviso del condicionado restante (P15, 2029-01-31). |
| Checklist | 53 renglones de plazo (+3: P24 a P26) además de las acciones. Persistencia solo con "Recordar"; "Borrar" deja 0 claves. |
| ICS completo | 70 eventos; P23 a P26 son fechas derivadas y no se exportan. Líneas ≤ 75 octetos; UID únicos. |
| CSV completo | 92 filas (+3); ninguna celda empieza con fórmula. |
| Simuladores | Ninguna tarjeta muestra "null". |
| Formato de captura | Importes con "$" y comas ("120,000,000"); cantidades sin "$"; "1234567.5" se muestra "1,234,567.5" al salir del campo. |

## B. Inspección manual

- Capturas revisadas: simuladores (escritorio claro) y el índice de exposición.
- Lectura de los transitorios de las fuentes oficiales para los hallazgos jurídicos (`evidencia-juridica.md`).

## C. No ejecutado

- GitHub Actions y despliegue en GitHub Pages (regla 13).
- Safari, Firefox y lectores de pantalla reales.
- Prueba de penetración.

## Cotejos cerrados el 07/12/2026

- Tabla CEAV del Segundo transitorio (decreto del 16/12/2020): coinciden los 16 porcentajes 2026 y 2027.
- Carta de promulgación del CINIF del 18/12/2025: NIF B-1 y B-3 verificadas (JUR-018).
- Reglamento LFPIORPI (DOF 27/03/2026): lectura del articulado reformado; PLD-2026-002 verificado (JUR-020).
- R4: arts. 66 y 67 y transitorios Quinto y Décimo Primero de las disposiciones de redes; art. 41 del Reglamento LFPIORPI; transitorio Tercero de las Reglas (`evidencia-juridica.md`, sección 1).

## Defectos encontrados por Claude durante esta remediación (v0.5.0)

1. Los eventos P24 a P26 citaban "transitorio" en minúscula; la prueba de JUR-011 (un transitorio por evento) lo detectó. Se corrigió el dato, no la prueba.
2. Al añadir el perfil de entidad colegiada, el aviso de 24 horas (PLD-2026-002-P2, sin perfiles propios) se habría extendido a ese perfil. Se le asignó explícitamente `actividad_vulnerable`.

## Revisión cruzada previa a R5

Un revisor separado (otro agente de Claude, sin participación en la remediación y sin modificar archivos) revisó la candidata contra el informe R4. Encontró 6 puntos medios y 5 menores; se atendieron así:

| Punto | Resultado |
|---|---|
| Evidencia jurídica, secciones 2 y 3: el segundo semestre de 2027 parecía aplicar a todos los reportes y el Quinto usaba "registros pendientes" | Corregido; prueba de consistencia documental |
| FIS-2027-010: la observación decía que el párrafo del art. 153 no se confirmó | Corregido; prueba |
| P24 a P26 y pendiente: el cómputo trataba enero y el primer trimestre de 2028 como periodos íntegros posteriores al 03/01/2028 | Corregido: primer mes o trimestre de 2028, por analogía con el Décimo Primero; prueba |
| Una obligación continua iniciada y no confirmada se mostraba como "vencida" | Corregido: estado "en vigor" y aviso propio; prueba |
| Matriz de la sección 11 decía "corregidos" | Corregido: "corrección ejecutada; pendiente de verificación R5" |
| R4-005 pedía una prueba de interfaz | Limitación declarada: la prueba unitaria cubre `avisosUrgencia()`; el renderizado se evidencia en el navegador de Claude (04, 05) |
| Condicionado transcurrido mostraba una fecha pasada sin explicarlo; condicionado marcado "Hecho" seguía pidiendo confirmación; aviso duplicado en estado vencido | Corregidos; pruebas |
| Entidad colegiada con exposición directa a toda la reforma | Corregido: condicionada al art. 41; prueba |
| Inciso de I-2492 en el art. 67 fr. II | Sin cambio: el texto oficial coloca I-2491 e I-2492 en el inciso a de la fr. II |
