# Informe de auditoría independiente R5 — Monitor Regulatorio México v0.5.0

**Fecha:** 7 de diciembre de 2026. **Auditor:** ChatGPT GPT-6.2. **Ronda:** final integral; no se solicita otra ronda integral. **Dictamen: NO LIBERAR v0.5.0 para publicación; remediación focalizada y verificación de cierre de R5-001.**

## 1. Dictamen, alcance y custodia

El ZIP coincide en tamaño (532,483 bytes) y SHA-256 (`0c5fc7a5c8d1f35e18d14c5e47fe1d82839dec3c128878d26ddc1a07301bf343`) antes de abrirlo. No se modifica el original. Se audita el candidato, no se certifica exhaustividad del derecho mexicano. Se concilian los 76 IDs (64 originales + 3 R2 + 4 R3 + 5 R4); no hay duplicados. Hay un defecto jurídico bloqueante nuevo, que afecta cuatro IDs históricos por una misma causa; no se cuentan como cuatro defectos nuevos. Dos pendientes históricos no bloqueantes (TEC-004, QA-004); mejoras menores abajo. Las filas H conservan antecedentes, no son nueva recertificación literal; L evidencia de Claude aceptada con alcance limitado, no ejecución independiente. Se revisan especialmente las 15 filas Ejecutada y los 12 parciales R4. No se exige nueva ronda integral; se exige exclusivamente control focalizado de cierre y condiciones de publicación.

### Expedientes históricos presentes y leídos/contrastados por identificación y criterios

- `R1-auditoria-v0.1.0.md` — 665 líneas; SHA-256 local `0cd006fa239b9c4f1f979a8055e68fbf7cba33c9856f8c4e8386250565849820`.
- `R2-anexo-reejecucion.md` — 119 líneas; SHA-256 local `7c0a0178c82ddc4204ff30c880bfb712d566d4621b2bebe270d60634eca37c73`.
- `R2-auditoria-v0.2.0.md` — 822 líneas; SHA-256 local `fb167ea188ba62ef91faedd4717cbeca96afc351e5ad0d04c5a14abda0c1766a`.
- `R3-auditoria-v0.3.0.md` — 289 líneas; SHA-256 local `97923e6f0248b7eae3ce585528b445c6dacb0a302477b71e1cecc4a90eed2d23`.
- `R4-anexo-reejecucion.md` — 911 líneas; SHA-256 local `aff44eceeb6664c95d7f22b38f6ee62c97991732caeae3bf6c80185035997f36`.
- `R4-auditoria-v0.4.0.md` — 711 líneas; SHA-256 local `b8311b0025417e3b70946d3a6d7309d030321129ea9cfb6759ded0f08e9675c6`.
- `README.md` — 11 líneas; SHA-256 local `b600b224c8f0e4f0e1df50aec2e1bd7f6b69d40516db26651dc22a821cecb4ce`.
- `prompt-maestro-v0.1.md` — 180 líneas; SHA-256 local `ec36ae182143f52144609f116f02d032bb7f0575b985acfa0a4c91c5975a93a1`.

Los hashes de las copias históricas identifican los archivos recibidos, no acreditan por sí solos su identidad con originales externos. R4: 42 E, 2 C, 12 P, 11 H y 4 L de 71 IDs; cinco nuevos incorporados. La matriz candidata tiene 15 Ejecutada, 44 Verificada, 11 Histórica, 4 Limitada y 2 Pendiente. No se adopta automáticamente la autoevaluación.

## 2. Ejecución propia

Node v22.16.0, npm 10.9.2. Antes de instalar dependencias (sin red):

| Comando | Exit code | Resultado |
|---|---:|---|
| npm run validate | 0 | 29 registros: 26 verificados, 3 en revisión; 18 pendientes activos + 5 incorporados; 33 fuentes; 35 parámetros; 0 términos privados cargados |
| npm test | 0 | 157 total, 155 pass, 0 fail, 2 skip, 0 cancelados |
| npm run verify:standalone | 0 | HTML y manifiesto coinciden; 18 fuentes, seis JSON, CSP de dos scripts, host de publicación, versión y autoría |
| npm ping (timeout 5 s, sin reintentos) | 1 | EAI_AGAIN registry.npmjs.org; no se ejecuta npm ci ni reconstrucción con dependencias |
| Chromium 144.0.7559.96 / Playwright | 1 | Arranque posible; navegación a servidor local bloqueada por ERR_BLOCKED_BY_ADMINISTRATOR; no se completó E2E propio |

Omitidas: #58 reconstrucción esbuild en directorio temporal (dependencia no instalada); #157 comparación Ajv instalado con vendor (node_modules ausente). No se cuentan como aprobadas. Se acepta evidencia 03 de Claude (157/157, exit 0), 08 (0 vulnerabilidades reportadas), 07 (verificación de build), 04/05 (navegadores, móvil, axe), 06 (CSP/protección), 02 (privacidad 12 términos, exit 0). No se certifica reconstrucción independiente ni auditoría npm ni acceso real GitHub Pages; no se dispone de lista reservada. Aceptación de evidencia de ejecutor es documental, no sustituye certificación independiente. Las pruebas ejecutadas no validan por sí mismas el significado de la norma.

## 3. Cotejo jurídico independiente

### R4-001 / JUR-011 / DAT-002 / TEC-016

Fuente primaria: [Banxico, DOF 02/12/2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf), páginas PDF 21–22, 24, 40–41 (numeración humana; índices 20, 21, 23, 39, 40). Art. 66: R24 y R27, información a CNBV según servicios y Anexo 1; también envío vacío si no hay datos conforme al sistema, calidad y consistencia. Art. 67 I a: I-2493 adquirentes/agregadores, I-2494 emisores, mensual; I b A-2701 mensual, sujeto a excepción del Anexo 1. II a: I-2491 adquirentes/agregadores, I-2492 emisores, trimestral. Entrega último día del mes siguiente al mes/trimestre correspondiente. Décimo Primero: inicio 03/01/2028; solo I-2493 e I-2494 de enero incluyen al menos segundo semestre de 2027. Quinto: art. 65 entra 03/07/2028; para cobros ya registrados, gestiones para nuevos registros a más tardar 31/01/2029 y solicitud con soporte probatorio. No confundir solicitud y registro otorgado.

| Plazo | Cotejo R5 |
|---|---|
| P10 | Inicio correcto 03/01/2028 y cinco reportes; A-2701 sujeto incorrecto por Anexo 1 (R5-001). |
| P15 | 31/01/2029, gestiones y solicitud con soporte; condición cobros registrados correcta. |
| P23 | 29/02/2028 (bisiesto), fecha derivada de enero; semestre 2027 solo para I-2493/2494. |
| P24 | 29/02/2028 aritméticamente correcto bajo interpretación declarada; sujeto incorrecto R5-001. |
| P25 | 30/04/2028 derivada primer trimestre, adquirentes/agregadores; interpretación declarada. |
| P26 | 30/04/2028 derivada primer trimestre, emisores; interpretación declarada. |

No se resuelve definitivamente si diciembre o cuarto trimestre 2027 deben reportarse 31/01/2028; registro y no-resueltos declaran la cuestión. Se acepta como hipótesis, no como fecha expresa ni criterio vinculante. P23–P26 excluidos del ICS (prueba propia). R5-001 permanece bloqueante. R5-002 abajo mejora visibilidad de hipótesis.

### R4-003 / JUR-006 — cerrado

Fuente: [SIDOF DOF 13/11/2026, p. 59](https://sidof.segob.gob.mx/notas/getNewsletter/13-11-2026/Matutina/330805#page=59) (enlace directo docFuente/5803758 no respondió; alternativa oficial recuperada). Art. 153 quinto: cantidad equivalente a retención referida al primer evento entre exigibilidad, devengo o pago; conversión al momento de retención; no establece por sí mismo día límite de entero. JSON FIS-2027-010, evidencia jurídica secciones 1–2 y prueba de consistencia de README/docs activos/data conformes. No se altera el histórico de auditorías.

### R4-004 / JUR-020 — cerrado

[Reglamento LFPIORPI, SIDOF 5783547](https://sidof.segob.gob.mx/notas/docFuente/5783547), art. 41 primero y III: sujeto entidad colegiada, capacitación anual del representante y procesos de selección/capacitación del personal que apoya avisos de integrantes. PLD-2026-002 incorpora perfil separado; P2 aviso 24 h solo actividades vulnerables. [Reglas, SIDOF 5795797](https://sidof.segob.gob.mx/notas/docFuente/5795797), Tercero: manual con metodología desde 01/03/2027 para quienes hayan completado alta/registro y concluido 90 días; requerimiento condiciona exhibición, no existencia. P4 corresponde y es continua. Sin nuevo plazo de 90 días para dicho supuesto.

## 4. Regresión R4-002 y R4-005, casos propios

Ejecutado `probe.mjs` fuera del repositorio. Caso real PLD-2026-003-P4, perfil actividad_vulnerable y condición pld_alta_90_dias=true, aislamiento de un único plazo:

| Fecha | Hecho | Estado interno | Implementadas | Cumplidos | Vencidos | En vigor |
|---|---|---|---:|---:|---:|---:|
| 2027-02-28 | No | proximo | 0 | 0 | 0 | 0 |
| 2027-02-28 | Sí | cumplido* | 1 | 0 | 0 | 0 |
| 2027-03-01 | No | proximo (0 días) | 0 | 0 | 0 | 0 |
| 2027-03-01 | Sí | cumplido* | 1 | 0 | 0 | 0 |
| 2027-03-02 | No | en_vigor | 0 | 0 | 0 | 1 |
| 2027-03-02 | Sí | cumplido* | 1 | 0 | 0 | 0 |

*Etiqueta interna genérica; texto visible aclara implementación no acredita cumplimiento permanente. No pasa a arreglo cumplidos. Mejorar etiqueta y aviso en combinaciones (R5-003, no bloqueante). `urgencia` y `avisosUrgencia` devuelven para emisor 01/02/2027 cinco condicionados, uno anterior al próximo, 30/03/2027; `js/riesgos.js` inserta todos los avisos en la celda. Evidencia 04/05 de Claude concuerda. R4-002 y R4-005 cerrados en su criterio específico. 20 pruebas de regresión R4 ejecutadas dentro de 155 aprobadas. La prueba existente R4-001 comprueba lista de códigos, perfiles y periodicidad, pero no exclusiones del Anexo 1.

## 5. Matriz completa de los 76 IDs

E: corroboración técnica en R5 (para filas sin cambio, regresión global más antecedente, no prueba individual nueva de cada artículo); C: fuente primaria actual; C histórico: cotejo previo conservado; H: sustento histórico; L: limitación y evidencia aceptada; P: parcialmente atendido, clasificación explícita. Las filas vinculadas a R5-001 son una única causa. Los resultados históricos se preservan; no se certifican por repetición de una autoevaluación.

| ID | Severidad original | R4 | Autoevaluación Claude | Estado R5 | Determinación |
|---|---|---|---|---|---|
| JUR-001 | Crítica | E | Verificada (R4) | E | Requisitos concurrentes del Capítulo X y escenarios aprobados.; calc.test (requisitos, escenarios A/B, 100/110). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-002 | — | E | Verificada (R4) | E | Factores y parámetros corroborados mediante pruebas.; calc.test (parámetros). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-003 | Alta | E | Verificada (R4) | E | Exclusiones totales, parciales y condicionadas diferenciadas.; regresion-r2 (JUR-003). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-004 | Alta | C | Verificada (R4, cotejo) | C histórico | Tres eventos de desintegración corroborados contra el decreto LISR.; validador; anexo A de evidencia-juridica. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-005 | Alta | E | Verificada (R4) | E | Fundamentos y referencias incorporados; validación técnica aprobada.; validador (DAT-002). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-006 | Alta | P | Ejecutada | C | Fuente SIDOF 13/11/2026 art. 153 quinto; JSON y prueba de documentación activa distinguen monto y fecha de entero. |
| JUR-007 | Media | H | Histórica (sin recertificar) | H — histórico | Fundamentos LIF incorporados; sin nuevo cotejo literal integral.; validador. Sin recertificación literal en R5. |
| JUR-008 | Alta | H | Histórica (sin recertificar) | H — histórico | Localizadores de Circular 9/2026 conservados.; validador. Sin recertificación literal en R5. |
| JUR-009 | Alta | H | Histórica (sin recertificar) | H — histórico | Destinatarios de Circular 10/2026 diferenciados.; datos.test (regla 8). Sin recertificación literal en R5. |
| JUR-010 | Media | H | Histórica (sin recertificar) | H — histórico | Eventos de Circular 15/2026 individualizados.; calc.test (ICS sin UID duplicados). Sin recertificación literal en R5. |
| JUR-011 | Crítica | P | Ejecutada | P — BLOQUEANTE | R5-001: art. 67 y transitorios corroborados; Anexo 1 R27 excluye cinco figuras, P10/P24 no lo modelan. |
| JUR-012 | Alta | H | Histórica (sin recertificar) | H — histórico | Acuerdo SHCP y plazo de autoridad documentados.; validador. Sin recertificación literal en R5. |
| JUR-013 | Media | H | Histórica (sin recertificar) | H — histórico | Fracciones IV y XI incorporadas.; validador. Sin recertificación literal en R5. |
| JUR-014 | Media | E | Verificada (R4) | E | Límite de horas extraordinarias de 2029 incorporado.; datos.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-015 | Alta | H | Histórica (sin recertificar) | H — histórico | Registro electrónico condicionado a disposiciones STPS.; datos.test (regla 8). Sin recertificación literal en R5. |
| JUR-016 | Media | H | Histórica (sin recertificar) | H — histórico | Salarios mínimos 2026 conservados con localizador.; validador. Sin recertificación literal en R5. |
| JUR-017 | Media | H | Histórica (sin recertificar) | H — histórico | Fuente institucional NIIF 19 identificada.; validador. Sin recertificación literal en R5. |
| JUR-018 | Media | E | Verificada (R4) | E | Regresión documental NIF B-1 y B-3 aprobada; sin nuevo cotejo CINIF.; regresion-r2 (JUR-018). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-019 | Alta | E | Verificada (R4) | E | Estados de publicación, investigación e incorporación diferenciados.; validador.test (cola). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| JUR-020 | Alta | P | Ejecutada | C | Art. 41 Reglamento y transitorio Tercero Reglas corroborados; perfil entidad_colegiada y P4 continuo correctos. |
| JUR-021 | Alta | P | Ejecutada | E | Motor y presentación de avisos corregidos; R5-001 se registra en JUR-011 como causa jurídica específica, no se duplica aquí. |
| TEC-001 | Crítica | E | Verificada (R4) | E | Pérdida fiscal conserva su signo.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-002 | Alta | E | Verificada (R4) | E | PTU considerada en el resultado.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-003 | Alta | E | Verificada (R4) | E | Simuladores utilizan parámetros centralizados.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-004 | Media | P | Pendiente (limitación aceptada por R4) | P — NO BLOQUEANTE | Nota visible: cuatro decimales solo de lectura y cálculo sin redondeo normativo; falta fuente; no inventarla. |
| TEC-005 | Media | E | Verificada (R4) | E | Coeficiente diferenciado del cálculo integral del pago provisional.; inspección de js/simuladores.js. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-006 | Media | E | Verificada (R4) | E | Entradas vacías, inválidas y extremas controladas.; regresion-r2. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-007 | Alta | E | Verificada (R4) | E | CEAV utiliza el ejercicio seleccionado.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-008 | Alta | E | Verificada (R4) | E | Clasificación no determinada entre rangos.; regresion-r3 (R3-002). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-009 | Alta | E | Verificada (R4) | E | Sustento provisional identificado.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-010 | Alta | E | Verificada (R4) | E | Los supuestos se evalúan individualmente.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-011 | Alta | E | Verificada (R4) | E | Perfiles combinados conservan incertidumbre.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-012 | Media | E | Verificada (R4) | E | Escala de riesgo alcanza 25.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-013 | Alta | P | Ejecutada | E | Caso real P4 antes/día/después aprobado; implementadas separadas de cumplidos y sin vencimiento artificial. |
| TEC-014 | Media | E | Verificada (R4) | E | Clasificación temporal basada en vigencias verificadas.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-015 | Alta | E | Verificada (R4) | E | Sincronización del modelo de checklist aprobada.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-016 | Media | P | Ejecutada | P — BLOQUEANTE | R5-001: ICS excluye P23–P26 correctamente; P10 exportado conserva generalización de A-2701. |
| TEC-017 | Media | E | Verificada (R4) | E | Plegado ICS por octetos UTF-8.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| TEC-018 | Baja | H | Histórica (sin recertificar) | H — histórico | Control histórico de DTSTAMP; sin prueba específica adicional R4.; calc.test. Sin recertificación literal en R5. |
| TEC-019 | Media | L | Limitada (entorno del auditor) | L — evidencia aceptada | ICS función ejecutada; evidencia 04/05 de exportación y alcance aceptada como complementaria; navegador propio bloqueado. |
| TEC-020 | Media | E | Verificada (R4) | E | Neutralización de fórmulas CSV aprobada.; regresion-r2. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-001 | Alta | E | Verificada (R4) | E | Clasificación estructural de verificación y pendientes aprobada.; regresion-r3; validador. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-002 | Alta | P | Ejecutada | P — BLOQUEANTE | R5-001: 78 afirmaciones contadas, pero afirmación de A-2701 no incorpora excepción del Anexo 1. |
| DAT-003 | Alta | E | Verificada (R4) | E | Validación de dominios y protocolos aprobada.; validador.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-004 | Media | E | Verificada (R4) | E | Esquemas y casos negativos aprobados.; validador.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-005 | Media | E | Verificada (R4) | E | Duplicados, integridad temporal e historial controlados.; validador.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-006 | Media | E | Verificada (R4) | E | Validación semántica de fechas aprobada.; validador.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| DAT-007 | Alta | E | Verificada (R4) | E | Dependencia real del simulador respecto de los parámetros aprobada.; calc.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-001 | Media | E | Verificada (R4) | E | Restricciones de `safeUrl()` aprobadas.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-002 | Media | E | Verificada (R4) | E | Suplantación de dominios oficiales controlada.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-003 | Media | E | Verificada (R4) | E | Restricciones de atributos y contenido HTML aprobadas.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-004 | Media | E | Verificada (R4) | E | Persistencia local conforme a pruebas.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-005 | Media | L | Limitada (entorno del auditor) | L — evidencia aceptada | Escaneo sintético y 0 términos cargados propios; evidencia 02 Claude con 12 términos aceptada condicionada a ratificación del titular, no certificación independiente. |
| SEG-006 | Baja | E | Verificada (R4) | E | CSP y hashes de scripts corroborados estáticamente.; integracion; verify:standalone. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| SEG-007 | Alta | E | Verificada (R4) | E | Política de persistencia y eliminación aprobada.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| PRO-001 | Alta | E | Verificada (R4) | E | Se reconoce expresamente que la protección no proporciona confidencialidad.; seguridad.test. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| PRO-002 | Media | E | Verificada (R4) | E | Build de publicación y rechazo de hosts de Claude corroborados técnicamente.; seguridad.test (PRO-002); regresion-r3 (PRO-002); verify:standalone. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| PRO-003 | Media | L | Limitada (entorno del auditor) | L — evidencia aceptada | Inspección js/proteccion.js; evidencia 06 copia/menú y CSP de Claude aceptada documentalmente. |
| PRO-004 | Baja | E | Verificada (R4) | E | Avisos de propiedad intelectual diferenciados del control de acceso.; integracion. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| QA-001 | Alta | P | Ejecutada | E | 20 pruebas R4 ejecutadas; 155/157 global sin dependencias. Brecha de caso Anexo 1 se registra en R5-001 y requiere regresión. |
| QA-002 | Media | L | Limitada (entorno del auditor) | L — evidencia aceptada | Lockfile/Ajv vendor comprobados por pruebas; npm ping EAI_AGAIN; evidencia 03 y 08 Claude aceptada documentalmente. |
| QA-003 | Alta | E | Verificada (R4) | E | Separación entre evidencia declarada y reproducida.; qa-report. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| QA-004 | Media | P | Pendiente | P — NO BLOQUEANTE | Workflow presente; GitHub Actions no ejecutado ni autorizado. No bloquea técnicamente el candidato, sujeto a autorización de publicación. |
| QA-005 | Media | E | Verificada (R4) | E | Correspondencia estática de la build aprobada; reconstrucción pendiente.; verify:standalone. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| R2-001 | Alta | C | Verificada (R4, cotejo) | C histórico | Excepción fiscal de anticipos corroborada contra fuente primaria.; regresion-r3 (R2-001). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| R2-002 | Alta | H | Histórica (sin recertificar) | H — histórico | Ficha aduanera permanece en revisión; no se declara jurídicamente cerrada.; regresion-r2 (R2-002). Sin recertificación literal en R5. |
| R2-003 | Baja | E | Verificada (R4) | E | Conteos de pruebas consistentes y reproducidos.; 03, 03b. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| R3-001 | Alta | P | Ejecutada | E | Caso propio emisor: condicionado anterior visible; no se duplica defecto de alcance específico R5-001. |
| R3-002 | Media | E | Verificada (R4) | E | Caso CEAV 200.49 aprobado.; regresion-r3 (R3-002). Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| R3-003 | Media | P | Ejecutada | E | Caso real P4 Hecho antes/día/después conserva implementadas; entregas únicas pasan de anticipadas a cumplidas. |
| R3-004 | Baja | E | Verificada (R4) | E | Inconsistencia histórica CEAV corregida.; validador; revisión de búsqueda de textos. Suite/inspección global R5; cotejo jurídico previo no repetido íntegramente. |
| R4-001 | Alta | nuevo | Ejecutada | P — BLOQUEANTE | R5-001: periodicidades, fechas y P15 correctos; excepción de A-2701 omitida. |
| R4-002 | Media | nuevo | Ejecutada | E | Caso real P4 verificado; advertencia de no acreditar cumplimiento permanente. |
| R4-003 | Media | nuevo | Ejecutada | C | Cotejo SIDOF y prueba de consistencia documental activos aprobados. |
| R4-004 | Media | nuevo | Ejecutada | C | Art. 41 y transitorio Tercero corroborados; datos y pruebas conformes. |
| R4-005 | Media | nuevo | Ejecutada | E | Avisos coexistentes y condicionado anterior confirmados por ejecución y código de riesgos; navegador Claude complementario. |

**Conteo de estados R5:** E: 49; C histórico: 2; C: 4; H — histórico: 11; P — BLOQUEANTE: 4; P — NO BLOQUEANTE: 2; L — evidencia aceptada: 4. Total 76.

## 6. Hallazgos nuevos y lista cerrada de mejoras

### R5-001 — Alta — BLOQUEANTE
- Evidencia jurídica: Banxico DOF 02/12/2026, art. 66, 67 I b, Anexo 1 Serie R27, página PDF 24 (índice 23). A-2701 excluye a instituciones de crédito, SOFIPO, SOFOM ER, IFPE y SOCAP, que observan su regulación financiera correspondiente. No extrapolar esta excepción a R24.
- Evidencia de datos: `data/reformas.json` líneas 3817–3819 P10, 3859 ss. P24 (perfiles adquirente, agregador, emisor_tarjetas, condiciones vacías); afirmación en línea 4302 y `docs/evidencia-juridica.md` secc. 1 y anexo C. P10 se exporta ICS. `tests/regresion-r4.test.mjs` líneas 15–76 verifica perfiles indiscriminados, no el régimen de la entidad.
- Reproducción propia: `plazoParaPerfiles(P24,['emisor_tarjetas','ifpe'],pag)` devuelve true; `urgencia` aislando P24 devuelve `proximo` a 01/02/2028. También para emisor solo, adquirente y agregador. Con perfiles múltiples de una misma entidad IFPE/emisor se atribuye obligación que el Anexo remite a su regulación específica. Con perfil genérico sin figura legal no debe inferirse automáticamente la ausencia de excepción.
- Corrección: registrar excepción normativa con fuente y localizador; discriminar figura legal con condición ternaria o mecanismo equivalente que permita Sí/No/No sé, sin excluir a entidades no exceptuadas. Actualizar P10, P24, ficha, evidencia, riesgos, calendario, ICS P10, CSV y checklist según corresponda. Añadir pruebas para cinco exclusiones, sujeto no excluido, figura desconocida, combinación de roles y persistencia de reportes R24; asegurar que no se convierta en exención general de informar reclamaciones. Reejecutar suite completa y build para el parche, verificar hash y consistencia documental. No se requiere otra ronda integral.

### R5-002 — Media — NO BLOQUEANTE
- P24–P26 son cómputos derivados bajo hipótesis declarada, pero calendario los presenta como «Verificado · fecha derivada» y riesgo muestra fecha/días sin distinguir hipótesis de interpretación; `js/calendario.js` item y `js/riesgos.js` celda. La cuestión enero 31 está reconocida en `elementos_pendientes` y no-resueltos; no constituye fecha inventada ni resolución jurídica definitiva. Mejora posterior: advertencia específica en filas, checklist y riesgo, y sugerir confirmación de la autoridad antes de 31/01/2028; mantener fuera del ICS. No transformar interpretación en certeza.

### R5-003 — Baja — NO BLOQUEANTE
- `js/calc.js` urgencia devuelve estado interno `cumplido` para una continua implementada aunque `cumplidos=[]`; cuando coexisten entregas únicas hechas o un futuro próximo, la descripción general deja de repetir la advertencia de cumplimiento permanente. El caso aislado cumple el criterio R4 y el arreglo conserva su naturaleza; no hay evidencia de fecha vencida fabricada. Mejora: estado propio `implementado`, aviso explícito también para escenarios mixtos y prueba combinada. El propio día de inicio pendiente se trata como próximo (0 días); mejorar etiqueta «hoy/en vigor» sin alterar criterio legal.

### Pendientes históricos no bloqueantes
- TEC-004: regla de redondeo no localizada; mantener cálculo sin redondeo normativo y advertencia visible.
- QA-004: CI GitHub no ejecutado por falta de autorización. Registrar ejecución en entorno autorizado, sin publicar automáticamente.
- Ampliación de alcance declarada: 3 fichas en revisión (ADU-2026-001, FIS-2027-002, FIS-2027-005), 18 líneas activas y parámetros futuros sin valor. ADU sigue en revisión; no se certifica su contenido faltante. No constituye nuevo defecto de afirmación verificada; conservar rotulado, no extender cobertura ficticiamente. Cobertura IMSS/INFONAVIT, transmisores, IFPE, CONDUSEF/PROFECO, privacidad y estatales debe ampliarse en mantenimiento. Art. 66: agregar instrucciones operativas de envío vacío y validaciones como mejora de alcance, sin atribuir requisitos no revisados.

## 7. Matriz de la sección 11 del prompt maestro

| # | Entregable | R5 |
|---|---|---|
| 1 | Informe de alcance y fuentes | Parcial: R5-001, alcance declarado |
| 2 | Inventario JSON y pendientes | Estructura validada; R5-001 semántico |
| 3 | Aplicación funcional y código | Pruebas propias 155; R5-001 aplicabilidad; navegador Claude aceptado |
| 4 | README local y GitHub Pages | Documentado; despliegue no autorizado |
| 5 | CHANGELOG, esquemas, pruebas y workflow | Presentes; 155 propias + 2 omitidas, 157 Claude; CI pendiente |
| 6 | ZIP sin secretos ni información privada | Integridad propia; lista privada Claude 12 términos, aceptación documental condicionada al titular |
| 7 | Reporte QA y evidencia | Cumple documentalmente; separación explícita |

| Criterio de aceptación | Estado R5 |
|---|---|
| Cero nombres/datos internos | Evidencia privada de Claude aceptada, ratificación titular; autoría pública intencional no equivale a dato interno |
| Cero afirmaciones normativas sin evidencia suficiente | NO CUMPLE R5-001, excepción del Anexo 1 |
| Cero fechas/tasas inventadas | Cumple en casos cotejados; cómputos derivados e hipótesis, no fecha expresa |
| Filtros y navegación | Evidencia 04/05 aceptada, navegador propio bloqueado |
| Matriz recalculable | Motor y avisos R4 aprobados; R5-001 afecta ámbito A-2701 |
| Calendario fechas verificadas | Cómputos cotejados; R5-001 P10/P24; P23–26 no ICS |
| Simuladores fórmulas/pruebas | Cumple pruebas, salvedad TEC-004 |
| JSON validado | Cumple propio |
| Sin errores críticos consola | 04/05 Claude reportan cero; no reproducción propia |
| Móvil | 04/05 Claude, 390 px; no reproducción propia |
| GitHub Pages | Pendiente QA-004; no autorización |
| Accesibilidad básica | axe 04/05 aceptado; falta lector pantalla, mejora no bloqueante |
| Trazabilidad y limitaciones | R4-003/004 correctos; R5-001 falta excepción y R5-002 mejora visibilidad |
| Cobertura integral | No alcanzada; explícita; aceptación titular indispensable para publicar |

## 8. Condiciones cerradas para liberar

1. Corregir R5-001 en todos los puntos de datos, motor, UI y exportaciones y ejecutar regresiones específicas positivas/negativas, con evidencia normativa del Anexo 1. Verificación focalizada independiente del parche; no abrir R6 integral.
2. Congelar versión corregida y verificar nuevo SHA-256, validate, test sin fallos y verify:standalone. Reconstruir y ejecutar suite con dependencias cuando el ejecutor autorizado tenga registro npm, y presentar evidencia de ejecución completa y navegador de la versión corregida; se admite evidencia de Claude para capacidades no disponibles en R5, identificada como tal. No atribuir 157/157 a ChatGPT.
3. Ratificar por titular el escaneo privado de la versión corregida (lista no debe incorporarse al ZIP); no publicar si aparece dato privado o defecto de seguridad. Aceptar expresamente el alcance no exhaustivo, fichas en revisión, interpretación de primera entrega y limitaciones de simuladores.
4. Obtener autorización expresa del titular antes de desplegar; GitHub Actions se ejecutará en entorno autorizado y se registrará. QA-004 y TEC-004 no son bloqueantes técnicos bajo reglas R5; CI no debe ser confundido con despliegue ya hecho. No se publica ni se cambia permiso durante esta auditoría.

**Siguiente intervención:** Claude remedia R5-001 y entrega paquete/hash y evidencias; ChatGPT solo comprueba cierre focalizado. Titular ratifica privacidad/alcance y autoriza publicación. Las mejoras R5-002/R5-003 y demás pendientes no bloqueantes quedan en backlog, no justifican reabrir ronda integral.

## 9. Separación de evidencia y limitaciones

Propia: SHA previo y posterior; comandos offline; npm ping; intento Chromium local; lectura/contraste de matriz, código, datos, pruebas, evidencia y antecedentes; cotejo directo fuentes oficiales focalizadas R4 y Anexo 1; caso propio PLD y R27; verificación ICS y aviso. Claude: 157/157 con dependencias, 0 vulnerabilidades reportadas, build original, pruebas de navegador, axe, dominios y escaneo de 12 términos; se aceptan documentalmente como evidencia complementaria para las limitaciones descritas, no para subsanar R5-001. No se ha recertificado literalmente cada una de las 78 afirmaciones ni reejecutado las auditorías sobre ZIP de versiones anteriores, ni verificado la lista privada, ni ejecutado GitHub. La evidencia no equivale a garantía de que no existan otros defectos fuera de cobertura revisada. No se puede confirmar técnicamente nivel de razonamiento interno. Este informe no autoriza publicación.

## 10. Anexo de ejecución

Se entrega por separado con salidas y caso de prueba propio.

SHA-256 posterior: `0c5fc7a5c8d1f35e18d14c5e47fe1d82839dec3c128878d26ddc1a07301bf343` (coincidente).
