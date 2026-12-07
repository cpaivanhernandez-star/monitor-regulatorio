# Informe de auditoría independiente R3 y de regresión — Monitor Regulatorio México v0.3.0

**Fecha:** 7 de diciembre de 2026. **Dictamen:** NO LIBERAR PARA PUBLICACIÓN. Se admite como candidata técnica interna para remediación. No se modifica ni publica el ZIP. Evaluador ChatGPT GPT-6.2; nivel de esfuerzo interno no certificable. Este informe no es opinión jurídica profesional ni certificación de seguridad.

## 1. Integridad, ambiente y ejecución

- Archivo: `monitor-regulatorio-mexico-v0.3.0.zip`; 416,312 bytes. SHA-256 esperado y calculado antes de abrir: `73bc645360491d8e6543c00a698141d237df520fb1917f2372fa4e4c84d3b5d3`. Recalculado al final: idéntico. CRC: 90 entradas sin error. Extracción en directorio temporal; sin rutas absolutas ni `..`.
- Node v22.16.0, npm 10.9.2. Sin dependencias instaladas inicialmente.

| Comando | Exit code | Resultado real |
|---|---:|---|
| npm run validate | 0 | 29 registros, 25 verificados declarados, 4 revisión, 19 pendientes activos + 4 incorporados, 33 fuentes, 35 parámetros, 0 términos privados cargados |
| npm test | 0 | 119 total, 117 aprobadas, 0 fallidas, 2 omitidas, 0 canceladas, 0 todo |
| npm run verify:standalone | 0 | SHA HTML, 18 fuentes del manifiesto, 2 hashes CSP, 6 JSON y 4 comprobaciones de atribución/versión correctas |
| npm ci --fetch-retries=0 --fetch-timeout=8000 | no disponible | invocación interrumpida por timeout externo de 15 s; no hay código natural registrado |
| curl -IsS https://registry.npmjs.org/ajv | 6 | DNS: Could not resolve host |
| npm run build:standalone | no ejecutado | no se obtuvo instalación npm; no se atribuye aprobación |
| navegador Chromium 144.0.7559.96 | 1 | intento de navegación local rechazado por ERR_BLOCKED_BY_ADMINISTRATOR; 0 rutas certificadas en R3 |

Omisiones: prueba 58 (esbuild); prueba 119 (Ajv instalado). 117/117 ejecutadas aprobadas, 117/119 universo. `docs/evidencia/03-pruebas.txt` contiene 119/119 de Claude; `03b` contiene 117/119 y 2 omitidas. No son ejecución R3. `04` y `05` documentan navegador y axe de Claude; no reproducidos aquí. `06` prueba negativa CSP y atribución de Claude; `07` verifica build; `08` npm audit de Claude; `09` hosts de Claude. `02` declara 12 términos del titular y cero coincidencias; la lista no se adjunta y R3 cargó cero. No se declara privacidad específica certificada. La build preexistente corresponde a las fuentes listadas, no prueba reproducibilidad desde cero.

## 2. Matriz de los 67 identificadores históricos

E = corroborado mediante ejecución técnica y/o inspección específica; C = cotejo primario en alcance definido; P = parcial/abierto; L = limitado por falta de ejecución/evidencia; H = histórico R2 preservado, no recertificado de forma individual. Los códigos no equivalen a 67 cierres. No se contó una evidencia de Claude como prueba independiente. Las observaciones originales sin descripción suficiente no se inventan. No se dispone en este expediente del ZIP íntegro v0.2.0 ni del prompt maestro original para contrastar todas las expectativas históricas.

**Conteos R3:** E: 35, C: 3, P: 13, L: 4, H: 12. Total 67.

| ID | R3 | Contraste y evidencia |
|---|---|---|
| JUR-001 | E | calc.test: requisitos, umbral, escenarios A/B, 100/110; calc.js simCapituloX; DOF 5803758 art. 78-A. Interpretación A/B sigue declarada. |
| JUR-002 | E | calc.test y parametros.json; DOF 5803758 arts. 78-B/C y Segundo transitorio: factores; no certifica cada parámetro del proyecto. |
| JUR-003 | C | DOF 5803758 art. 78-E V, VIII, IX; parametros.json P-LISR-78E-CAUSALES; regresion-r2 3 pruebas; calc.js: no concluyente. |
| JUR-004 | H | Matriz no describe el supuesto original; validate exit 0 y datos presentes, sin prueba específica identificada; mantener resultado R2 sin nueva certificación. |
| JUR-005 | E | DOF 5803758 arts. 113-E/F, 206, 28 XXXII; evidencia-juridica anexo C y data; prueba DAT-002 verifica estructura, no todas las tablas jurídicas. |
| JUR-006 | P | FIS-2027-010, regresion-r2 y DOF 5803758 arts. 27 V, 147 VII, 153 quinto: distinguir cantidad a retener en primer hecho de plazo procedimental de entero. |
| JUR-007 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-008 | E | validador y datos: fechas derivadas explicadas; no calendario bancario cotejado independientemente. |
| JUR-009 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-010 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-011 | P | PAG-2026-006: 22 fechas coinciden; P5/P10/P12/P15 incompletos o erróneos. Arts. 66-67 y transitorios Banxico; ejecución urgencia() confirma falso positivo. Crítico histórico abierto. |
| JUR-012 | H | PAG-2026-001 y anexo C: 15 días hábiles de SHCP; clasificación autoridad inspeccionada documentalmente; no nuevo cotejo de fuente. |
| JUR-013 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-014 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-015 | H | LAB-2026-003, fecha de STPS como vigencia; anexo A; fuente laboral no recotejada íntegramente. |
| JUR-016 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-017 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-018 | C | CINIF PDF 18/12/2025 p.1, CNT-2025-004 y prueba específica: vigencia 2028, anticipada 2027, sin afirmar requisitos no leídos. |
| JUR-019 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| JUR-020 | P | DOF 5795797 transitorios Quinto/Décimo corroborados. Tercero y Décimo Segundo incompletos en P4/P7; Décimo Primero sin evento; Reglamento PLD-2026-002 no cotejado íntegro. |
| JUR-021 | P | calc.js plazoParaPerfiles/urgencia y filasChecklist; prueba por perfil pasa, pero perfiles vacíos equivalen a todos y no se evalúan condiciones; P10 asignado a titular de marca. Véase JUR-011 y R3-001. |
| TEC-001 | E | calc.test pérdida conserva signo y caso 100/110; calc.js simCapituloX. |
| TEC-002 | E | calc.test PTU disminuye utilidad; calc.js simCapituloX. |
| TEC-003 | E | calc.js parametrosSimulador, data/parametros.json y pruebas de parámetros. |
| TEC-004 | P | calc.test coeficiente sin redondear; falta regla aplicable; mantener nota, no afirmar determinación definitiva. |
| TEC-005 | H | Matriz indica sin cambio confirmado en R2 pero no describe el contenido específico original; revisión de la evidencia general y pruebas disponibles, sin nueva certificación individual. |
| TEC-006 | E | regresion-r2: 1e-320 rechazado; fronteras 1–168; calc.js resultadoFinito. |
| TEC-007 | E | calc.test CEAV porcentaje por ejercicio; data/parametros.json coincide con DOF. |
| TEC-008 | P | 16/16 tasas corroboradas; regresion-r2 pasa, asignación huecos al rango siguiente no acreditada; R3-002 distingue estado de tabla de resultado. |
| TEC-009 | E | calc.test índice provisional; calc.js riesgo. |
| TEC-010 | E | calc.test perfiles simultáneos y desglose; calc.js exposicion. |
| TEC-011 | E | calc.test evaluación de supuestos por entrada; calc.js exposicion. |
| TEC-012 | E | calc.test bandas, máximo 25; calc.js BANDAS/ESCALA_EXPOSICION. |
| TEC-013 | P | 4 regresiones pasan: vencido y futuro, hecho vencido, naturaleza, checklist. Nuevo caso hecho anticipado sigue alertando (R3-003). |
| TEC-014 | E | calc.test estado temporal con vigencia verificada; calc.js estadoTemporal. |
| TEC-015 | E | calc.test sincronización estado/modelo; filasChecklist y actualizarEstadoChecklist; interfaz no reproducida. |
| TEC-016 | P | regresion-r2 y calc.test ICS, 68 eventos según generación/evidencia; naturaleza/condición presentes, pero hereda errores P10/P15. |
| TEC-017 | E | calc.test plegado UTF-8 ≤75 octetos, calc.js plegar. |
| TEC-018 | E | calc.test ICS DTEND al día siguiente, fin de mes/año; orden cronológico. |
| TEC-019 | L | CSV/ICS código y pruebas puras; 04/05 muestran descarga y fallback; navegador R3 bloqueado, no se ratifica descarga. |
| TEC-020 | E | regresion-r2 y calc.test CSV prefijos control/espacios, Unicode, escape; calc.js csvCelda. |
| DAT-001 | P | validador prueba pendiente sustantivo; regla formal funciona, pero P15 y condiciones PLD no se clasifican como sustantivos. |
| DAT-002 | P | validador prueba evidencia ausente, ajena o no oficial; anexo C existe; cobertura semántica insuficiente para FIS-009/PAG-006/PLD-003. |
| DAT-003 | E | validador.test fuente oficial/dominio, credenciales, HTTP; ejecutado con Ajv vendor. |
| DAT-004 | E | validador.test tabla mal formada, límites, efectos; parametrosSimulador; distinguir R3-002. |
| DAT-005 | E | validador.test duplicados, referencias, orden historial, fechas anteriores. |
| DAT-006 | E | validador.test historial y corte/cotejo consistentes, fechas imposibles. |
| DAT-007 | E | datos.test parámetros pendientes no se representan con cero; calc.js rechaza parámetros faltantes. |
| SEG-001 | E | seguridad.test safeUrl y h: filtros URLs/atributos y texto no HTML; inspección util.js. |
| SEG-002 | E | seguridad.test h atributos on*, srcdoc, formaction, src, style; util.js. |
| SEG-003 | E | seguridad.test hostOficial, URLs, nodos texto; código estático. |
| SEG-004 | E | seguridad.test almacenamiento opt-in, borrado/prefijo; docs 04/05 evidencia ajena, navegador R3 no reproducido. |
| SEG-005 | L | validador.test escaneo sintético y extensiones pasa; 02 afirma 12 términos y 0 coincidencias; R3 0 términos privados cargados, no ratifica lista real. |
| SEG-006 | E | verify:standalone e integración sin red: dos hashes CSP exactos; negativa navegador en 06 no reproducida. |
| SEG-007 | E | seguridad.test CSP restrictiva sin inline en index.html; verificación build y código; no pentest. |
| PRO-001 | E | seguridad.test y proteccion.js: no confidencialidad; licencia y autoría, disuasión solamente. |
| PRO-002 | P | proteccion.js y seguridad.test sufijos Claude; 09 confirma hosts; falta ratificación expresa o retirar excepciones. |
| PRO-003 | L | 06 reporta copia con atribución y bloqueo, código proteccion.js; no navegador R3 ni lector de pantalla. |
| PRO-004 | E | integracion.test y verificar-build: autoría, LinkedIn, derechos, versión. |
| QA-001 | E | 119 tests registrados, 117 pasan, 2 skip; 25 regresiones R2; no se dispone de ZIP original v0.2.0 para diff de expectativas completo. |
| QA-002 | L | vendor.test hash, versión lock, compilación pasan; comparación instalado omitida; 08 npm audit de Claude no reproducido, registro inaccesible. |
| QA-003 | E | qa-report separa A/B/C y autoría de corridas; 03/03b contrastados; ver salvedad R3-004. |
| QA-004 | P | workflow existe, no ejecución GitHub Actions ni autorización de publicación; no liberar. |
| QA-005 | E | verify:standalone exit 0; HTML, 18 archivos y 6 JSON; reconstrucción omitida. |
| R2-001 | P | FIS-2027-009 y regresion-r2; DOF 5803758 art. 27 XVIII último párrafo mantiene CFDI total, omitido expresamente en después/evidencia. No cerrar. |
| R2-002 | C | ADU-2026-001 en revisión; DOF 5802077 arts. 144,151,153,154,177,185 y transitorios; 31/12 autoridad, 20%/50–100% corroborados. Pendientes de ficha siguen. |
| R2-003 | E | 03 119/119; 03b 117/119 y 2 omitidas; R3 117/119, no confundir corridas. |

## 3. Cotejo jurídico independiente

Fuentes primarias consultadas:
- [DOF LISR 5803758](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758), arts. 25, 27, 78-A–F, 147, 153, Segundo transitorio. SIDOF inicialmente no accesible; se obtuvo el DOF alternativo.
- [Banxico, disposiciones redes 02/12/2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf), PDF pp. 21, 39–41 (índices 20,38–40) inspeccionados visualmente.
- [SIDOF Ley Aduanera 5802077](https://sidof.segob.gob.mx/notas/docFuente/5802077), accesible desde enlace de nota principal.
- [SIDOF Reglas LFPIORPI 5795797](https://sidof.segob.gob.mx/notas/docFuente/5795797), transitorios Primero–Décimo Segundo.
- [DOF 16/12/2020, copia oficial Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/ref/lss/LSS_ref25_16dic20.pdf), página impresa 32, PDF página 7 (imagen).
- [CINIF carta promulgación](https://www.cinif.org.mx/uploads/NIF_2026_Carta_PROMULGACION.pdf), 18/12/2025, página 1, imagen inspeccionada.

### 3.1 PAG-2026-006 — 22 eventos cotejados

22 fechas corresponden a los transitorios. No equivale a 22 eventos semánticamente correctos. La condición de Tercero I–V y los topes escalonados sí se corroboran. La naturaleza y sujetos deben conservarse en alertas y checklist, no solo en textos.

| Evento (PAG-2026-006) | Fecha | R3 |
|---|---|---|
| P1 | 2026-12-03 | Fecha derivada correcta; vigencia, no vencimiento. |
| P2 | 2027-03-30 | Fecha y condición correctas; 180 días de CNBV, no del particular. |
| P3 | 2027-03-30 | Correcto: adquirentes/agregadores. |
| P4 | 2027-05-03 | Correcto: emisores, registro. |
| P5 | 2027-06-01 | Incompleto: comunicar a autoridades también antes del 01/06. |
| P6 | 2027-06-30 | Correcto: titulares ya operando, art. 52. |
| P7 | 2027-07-01 | Correctos ambos topes. |
| P8 | 2027-09-30 | Correcta fecha y condición. |
| P13 | 2027-09-30 | Fecha correcta; todos los participantes, falta perfil empresas especializadas. |
| P14 | 2027-09-30 | Fecha correcta; todos los participantes, falta perfil empresas especializadas. |
| P9 | 2027-12-31 | Correctos fecha y destinatarios. |
| P10 | 2028-01-03 | Incorrecto: art. 67 solo adquirentes/agregadores/emisores; 03/01 es inicio, no vencimiento de entrega. Reportes enero a más tardar fin de febrero según art. 67. |
| P11 | 2028-03-31 | Correcto con condición del Tercero. |
| P16 | 2028-05-31 | Correcto: emisores. |
| P20 | 2028-06-30 | Correctos 0.40% y 1.25%. |
| P17 | 2028-07-01 | Correctos $11.80 y 1.40%. |
| P12 | 2028-07-03 | Fecha correcta; antes se rige el registro de cobros, no todos los cobros. |
| P15 | 2029-01-31 | Condición sustantiva omitida: registros previos ante Banxico, documentación probatoria. |
| P18 | 2029-05-31 | Correcto: emisores. |
| P21 | 2029-06-29 | Correctos 0.35% y 1.10%. |
| P19 | 2029-07-01 | Correcto: art. 56. |
| P22 | 2030-06-28 | Correctos 0.30% y 1.00%. |

El art. 67 identifica directamente a los obligados: I-2493 adquirentes/agregadores; I-2494 emisores; periodicidad mensual con entrega a fin del siguiente mes. P10 incluye indebidamente titulares de marca. El Quinto segundo supuesto se refiere a participantes con cobros registrados previamente; requiere prueba documental y nuevo registro. La falta de perfil de empresas especializadas es limitación operativa. El Segundo transitorio preserva temporalmente obligaciones y actos jurídicos de 2014, dato relevante para implementación; no se exige inventar una fecha adicional. No cerrar JUR-011. El plazo de 180 días naturales de CNBV está bien identificado en texto P2, no como vencimiento del particular.

### 3.2 FIS-2027-009 — R2-001

Art. 25 tercer párrafo: deducción del servicio/uso en ejercicio efectivamente prestado u otorgado; no fija método de prorrateo. Art. 27 XVIII conserva CFDI del anticipo en ejercicio del pago y CFDI de la totalidad de operación también en excepción del último párrafo. `despues` y evidencia omiten el segundo requisito en la excepción (aunque acciones sí mencionan ambos). No extender automáticamente plazo de fin del siguiente ejercicio a la excepción. Conservar R2-001 abierto; agregar requisito explícito y prueba semántica. No inventar método de asignación plurianual.

### 3.3 FIS-2027-010 — JUR-006

Arts. 27 V (PM), 147 VII (PF) y art. 76/76 VI corroborados; deducción ligada a pago y entero en ejercicio. Art. 153 quinto ordena enterar cantidad equivalente a la que debió retenerse al primer hecho entre exigibilidad, devengo y pago; conversión en momento de retención. No confundir cuantificación de la retención con un plazo procedimental de entero automáticamente coincidente; la frase de la ficha debe ajustarse al texto y, si se pretende fijar plazo, citar norma adicional. No extender 147 a PM. Estado parcial por precisión.

### 3.4 ADU-2026-001 — R2-002

Corroborados: art. 144 XII comprobación de oficio; 151 VII embargo por valor inferior (según disposiciones de autoridad); 154 diferencia <20% depósito efectivo o cuenta de garantía, >=20% solo efectivo; solicitud dentro de 10 días hábiles desde notificación, mercancía no sujeta a precios estimados. 177 XII régimen que determina sin pagar, diferencia >=20% y omisión en hipótesis de importación definitiva. 185 I–III agravante 50–100% solo hidrocarburos/petrolíferos. Art. 153 prevé resolución sin sanción y devolución/liberación si se acredita supuesto; conviene incorporar en ficha en revisión. Transitorios: vigencia 01/01/2027, publicación disposiciones hasta 31/12/2026 por autoridad. El decreto no reproduce las infracciones originales I–III; consultar art. 184/185 consolidado vigente y reglas cuando existan. R2-002 corrección de clasificación corroborada, no certificar ficha completa.

### 3.5 PLD-2026-003 — JUR-020/JUR-021

Transitorios Primero (30/11/26), Quinto y Décimo (facultades y cómputo), Noveno (01/06/27) corroborados. Segundo EBR: previo requerimiento, excepción de información incompleta desde inicio de actividad. Tercero P4: alta/registro y 90 días ya concluidos; condición ausente. Décimo Segundo P7: actividad fr. XVI y alta en portal; falta condición de alta. Séptimo/Octavo fijan periodos de capacitación/auditoría, no entregas el primer día; distinguir fecha de inicio de vencimiento. Décimo Primero plazo de SHCP (8 meses) no inventariado; agregar como autoridad sin convertir a obligación particular. P7/P9 derivadas no exportan ICS; distinguir cálculo estimado de fecha expresa. PLD-2026-002 sigue en revisión sin lectura íntegra; no cerrar JUR-020. Los perfiles vacíos P4/P7 agravan aplicabilidad (R3-001).

### 3.6 Art. 78-E LISR — JUR-003

VIII: excepción de instituciones de seguros en operaciones de su objeto; no exclusión global. IX: actividad y permiso correspondiente art. 76 II b) Ley Sector Hidrocarburos, sin determinar alcance por contribuyente/actividad; tratamiento no concluyente prudente. Cláusula antiabuso en VI, no después de IX. Confirmado contra DOF y regresiones ejecutadas. No inferir interpretación vinculante.

### 3.7 CEAV — TEC-008

| SBC | 2026 % | 2027 % | Resultado |
|---|---:|---:|---|
| 1.00 SM | 3.150 | 3.150 | coincide |
| 1.01 SM–1.50 UMA | 3.676 | 3.807 | coincide |
| 1.51–2.00 UMA | 4.851 | 5.276 | coincide |
| 2.01–2.50 UMA | 5.556 | 6.157 | coincide |
| 2.51–3.00 UMA | 6.026 | 6.745 | coincide |
| 3.01–3.50 UMA | 6.361 | 7.164 | coincide |
| 3.51–4.00 UMA | 6.613 | 7.479 | coincide |
| >=4.01 UMA | 7.513 | 8.603 | coincide |

16/16 tasas oficiales; la certificación de porcentajes no certifica clasificación de huecos ni supuestos capturados. R3 reprodujo SBC 200.49, UMA 100, SM 100, 2027: 2.0049 UMA, 6.157%, cuota diaria 12.3441693, `oficial:true` y nota de asignación al siguiente rango sin regla de redondeo. El UI ya dice estimada y supuestos; precisar indicador de clasificación no determinada (R3-002).

### 3.8 CINIF — JUR-018

Carta oficial fechada 18/12/2025, NIF B-1 Bases para preparación de estados financieros y B-3 Estado de resultado integral: vigencia 01/01/2028, anticipada 2027, Libro NIF 2026. 100% corroborado dentro de alcance de carta. Requisitos de aplicación anticipada no contenidos en la carta: no certificar. JUR-018 cerrado.

## 4. Hallazgos nuevos R3 (no renumeran antecedentes)

| ID | Severidad propuesta | Evidencia, impacto y remediación |
|---|---|---|
| R3-001 | Alta | `js/calc.js` plazoParaPerfiles retorna true para perfiles vacíos y urgencia no evalúa condición del plazo; un perfil con registro previo puede recibir alertas de Tercero sin Clave. P4/P7 de PLD no delimitan condición. Incorporar estados aplica/no aplica/no determinado por plazo; si falta dato, alertar como condicional, no incumplimiento; prueba de perfiles con/sin registro y actividad XVI. Relacionado JUR-021, no reemplaza JUR-011. |
| R3-002 | Media | `simCEAV` devuelve oficial:true para clasificación en hueco sin norma, ahora que la tabla está verificada. La UI sí advierte supuesto y estimación; separar `tablaVerificada` de `clasificacionDeterminada` y rotular la incertidumbre específica; no alterar las 16 tasas. |
| R3-003 | Media | `urgencia()` excluye cumplidos solo de pasados, no futuros. Reproducción: P2 aislado, hoy 01/02/2027, cumplidos Set([PAG-2026-006-P2]), perfil adquirente => estado proximo. Si cumplimiento anticipado permitido, excluir el plazo del próximo; distinguir obligaciones continuas/no adelantables. Prueba independiente del caso futuro. |
| R3-004 | Baja | Documentación contradictoria tras actualización: `informe-alcance.md` dice tabla CEAV no transcrita, `matriz-hallazgos.md` DAT-004 indica no oficial, comentario calc.js dice tabla sigue en revisión, pero los datos la marcan verificada; sincronizar versiones, preservar evidencia histórica con fecha. |

Los hallazgos de sujetos/reportes, anticipos y PLD se registran bajo JUR-011, R2-001 y JUR-020/JUR-021, respectivamente, sin duplicar IDs históricos. Severidades nuevas son criterio de auditor, no autorización de cambios.

## 5. Cuatro pendientes declarados

| ID | Dictamen R3 | Cierre requerido |
|---|---|---|
| JUR-020 | Abierto alta | Lectura íntegra del Reglamento y correcciones de condiciones en reglas; evidencia artículo por artículo. |
| TEC-004 | Abierto media, limitación documentada | Fuente vinculante para redondeo, o mantener cálculo sin redondear con aviso y no certificar resultado fiscal definitivo. |
| PRO-002 | Abierto media | Titular ratifica por escrito sufijos de Claude o se retiran de la build de publicación; no es garantía de confidencialidad. |
| QA-004 | Abierto media | Ejecutar CI en entorno autorizado, revisar logs y reconstrucción, sin publicar por cuenta del auditor. |

Otros pendientes de cobertura no son cierres: ADU-2026-001, FIS-2027-002/005, parámetros 2027 y cobertura sectorial. No se revalidó toda publicación posterior al corte ni los 33 enlaces individualmente.

## 6. Sección 11 — reevaluación

Matriz de la candidata utilizada como referencia; prompt maestro original no adjunto. No equivalen cumplimiento de entrega y aceptación de contenido.

| Entregable | R3 |
|---|---|
| 1 alcance y fuentes | Parcial: fuentes específicas corroboradas; JUR-011/R2-001/JUR-020 y docs contradictorios. |
| 2 JSON y pendientes | Parcial: esquema aprobado, exactitud y completitud semántica no. |
| 3 aplicación y código | Parcial: pruebas puras y build incluida verificadas; navegador bloqueado. |
| 4 README local y Pages | Presente; Pages no desplegado ni verificado. |
| 5 CHANGELOG, esquemas, pruebas, workflow | Parcial: existen y ejecutan sin red; dos omisiones, CI y rebuild sin certificar. |
| 6 ZIP sin datos internos/secretos | Parcial: pruebas sintéticas sí; lista del titular no disponible en R3. |
| 7 QA y evidencia | Cumple documentalmente separación y conteos; no convierte corridas ajenas en propias. |

| Criterio | R3 |
|---|---|
| Cero datos internos | No certificado: lista privada no cargada. |
| Cero afirmaciones confirmadas sin evidencia suficiente | No cumple: P10/P15, FIS-009 y PLD. |
| Cero fechas/tasas inventadas | Parcial: tasas CEAV y 22 fechas corroboradas, otras no recotejadas; clasificación huecos es estimación. |
| Filtros/navegación | Parcial: pruebas unitarias sí, navegador bloqueado. |
| Matriz recalculable | Parcial: cálculo pasa, falsos positivos/condiciones y hecho futuro. |
| Calendario verificado | Parcial: ICS estructura pasa, sujetos y naturaleza deficientes. |
| Simuladores | Parcial: cálculo y casos límite reproducidos; clasificación CEAV/redondeo/causales limitan. |
| JSON validado | Cumple técnico: exit 0. |
| Sin errores críticos de consola | No certificado R3; 04/05 son de Claude. |
| Móvil y GitHub Pages | No certificado R3; Pages no desplegado. |
| Accesibilidad | No certificado R3; axe ajeno, lector de pantalla pendiente. |
| Trazabilidad y limitaciones | Parcial: localizadores presentes; faltan condiciones y consistencia documental. |
| Cobertura y pendientes explícitos | Parcial: cola existe, cobertura integral no alcanzada. |

## 7. Dictamen y ruta de liberación

**NO LIBERAR PARA PUBLICACIÓN.** Mejora técnica real: ejecución offline reproducida con 117 aprobadas, sin fallas. JUR-011 crítico histórico aún abierto; R2-001 y JUR-020 pendientes sustantivos. Cuatro nuevos hallazgos (1 alta, 2 media, 1 baja), sin duplicar IDs anteriores. No afirmar 63/67 cerrados ni 25 verificados jurídicamente por R3.

Condiciones de reauditoría: (1) corregir P5/P10/P12/P15 y condiciones/poblaciones PLD; (2) completar requisitos de comprobantes y precisar art. 153; (3) remediar R3-001–004; (4) repetir pruebas sin red y con dependencias en ambiente autorizado, navegador, accesibilidad y lista privada del titular; (5) decisión expresa PRO-002 y CI autorizado. Mantener las tasas CEAV y NIF verificadas; no publicar sin autorización expresa. La severidad y el dictamen son criterios de auditoría conservadores, no aprobación profesional o del titular.

## 8. Evidencia de ejecución independiente (extractos)

### validate

```text
> monitor-regulatorio-mexico@0.3.0 validate
> node scripts/validate-data.mjs

Registros: 29 (verificados 25, en revisión 4); cola activa: 19 (+4 incorporados); fuentes: 33; parámetros: 35
Términos privados cargados: 0
Validación OK
```

### test

```text
  type: 'test'
  ...
# Subtest: si node_modules está instalado, su ajv es la misma versión
ok 119 - si node_modules está instalado, su ajv es la misma versión # SKIP node_modules no instalado
  ---
  duration_ms: 0.127508
  type: 'test'
  ...
1..119
# tests 119
# suites 0
# pass 117
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 1842.892563
```

### verify:standalone

```text
> monitor-regulatorio-mexico@0.3.0 verify:standalone
> node scripts/verificar-build.mjs

OK: SHA-256 del HTML coincide con el manifiesto
OK: 18 archivos fuente idénticos a los usados en la build
OK: CSP: script-src autoriza exactamente los 2 scripts incrustados
OK: Datos incrustados idénticos a data/ (6 archivos)
OK: Contiene autoría
OK: Contiene LinkedIn
OK: Contiene aviso de derechos
OK: Contiene versión 0.3.0
Build 0.3.0 generada 2026-12-07T16:08:21.367Z con node v22.23.5, esbuild 0.28.2, ofuscada: true
Verificación de la build OK
```

Pruebas adicionales reproducidas directamente (no incluidas en las 119): titular_marca P10 => proximo, 33 días, valor 4; P2 hecho anticipado => proximo; CEAV 2.0049 UMA => 6.157%, oficial:true. El intento de navegador terminó por política del entorno, no por fallo demostrado del código. El acceso npm falló por DNS; el timeout no se presenta como código de salida del proceso npm. El ZIP original conserva SHA-256 inicial.
