# Auditoría independiente R4 — Monitor Regulatorio México

**Versión candidata:** v0.4.0  
**Fecha de evaluación:** 7 de diciembre de 2026  
**Plataforma evaluadora:** ChatGPT — GPT-6.2  
**Alcance:** auditoría independiente, regresión funcional, integridad documental, validación jurídica y condiciones de liberación.

> Nota de exportación: este documento reproduce el informe R4 emitido en la conversación, con sus determinaciones, salvedades y propuestas de remediación. Se han convertido los componentes visuales en Markdown. Las referencias jurídicas se acompañan de las URL oficiales identificadas en `docs/evidencia-juridica.md` del paquete y los identificadores de cita del informe original se preservan como referencias históricas. No se ha realizado un nuevo cotejo jurídico integral durante la exportación. Los resultados de ejecución reproducidos en esta sesión están en el anexo separado; los restantes resultados se conservan como declaraciones del informe original, no como nuevas ejecuciones. Véase la comprobación aritmética de la sección 6.9.

## 1. Verificación criptográfica del expediente

| Control | Resultado |
|---|---|
| Archivo | monitor-regulatorio-mexico-v0.4.0.zip |
| Tamaño real | 509,465 bytes |
| Coincidencia criptográfica | 100 % |
| SHA-256 esperado | `7890448f95fde26d61544ee6e65a158d44e8980db9288eb8eaaef4758a057ad2` |
| SHA-256 calculado independientemente por ChatGPT | `7890448f95fde26d61544ee6e65a158d44e8980db9288eb8eaaef4758a057ad2` |

**Resultado: APROBADO.** El expediente coincide exactamente con el autorizado. La verificación se realizó sobre los bytes del archivo antes de abrirlo, sin depender de los resultados declarados por Claude.

Esta comprobación acredita la identidad e integridad del paquete, pero no implica la aprobación de su contenido ni su autorización para publicación.

## 2. Ejecución independiente de pruebas

Se comprobó el CRC del ZIP sin detectar errores. El paquete contiene 98 entradas, incluidos directorios.

Las siguientes pruebas fueron ejecutadas directamente por ChatGPT, sin instalar dependencias y con npm configurado en modo offline.

| Comando | Exit code | Resultado R4 |
|---|---:|---|
| `npm run validate` | 0 | Aprobado |
| `npm test` | 0 | Aprobado con 2 omisiones |
| `npm run verify:standalone` | 0 | Aprobado |
| `npm ci && npm test` | — | Sin certificación por el momento |

| Pruebas | Aprobadas | Fallidas | Omitidas |
|---:|---:|---:|---:|
| 137 | 135 | 0 | 2 |

98.54 % del total aprobado; 100 % de las pruebas efectivamente ejecutadas aprobado.

### Pruebas omitidas

| Prueba | Motivo |
|---|---|
| 58 | Reconstrucción con esbuild: dependencia no instalada. |
| 137 | Comparación entre Ajv incluido y Ajv de `node_modules`: dependencias no instaladas. |

Los conteos coinciden exactamente con los esperados. **No se contabilizan las pruebas omitidas como aprobadas.**

### Validación de datos

| Control | Resultado real |
|---|---:|
| Registros regulatorios | 29 |
| Clasificados como verificados | 26 |
| En revisión | 3 |
| Pendientes activos | 18 |
| Pendientes incorporados | 5 |
| Fuentes | 33 |
| Parámetros | 35 |
| Términos privados cargados | 0 |

La validación estructural fue exitosa. La ausencia de términos privados cargados significa que esta ejecución no acredita por sí sola la ausencia de información privada conforme a la lista reservada del titular.

### Verificación del build de publicación

El comando confirmó:

- SHA-256 del HTML coincidente con el manifiesto.
- Integridad de los 18 archivos fuente utilizados en la compilación.
- CSP con autorización exacta para los dos scripts incrustados.
- Correspondencia de los seis archivos de datos incorporados.
- Presencia de autoría, LinkedIn, derechos y versión 0.4.0.
- Identificación del build como publicación, sin autorización de los hosts de revisión de Claude.

El último punto acredita el resultado del verificador incluido en el proyecto; debe distinguirse de una prueba independiente de ejecución en navegador.

### 2.1. Acceso al registro npm y navegador

Se efectuó una comprobación adicional de conectividad con `npm ping`.

| Control | Resultado independiente informado en R4 |
|---|---|
| `npm ping` | Exit code 1 |
| Error | `EAI_AGAIN` |
| Registro npm | No accesible desde este entorno |
| `npm ci && npm test` | No ejecutado |
| Reconstrucción con esbuild | No certificada |
| Navegador Chromium mediante Playwright | Intentado; navegación bloqueada por el entorno (`ERR_BLOCKED_BY_ADMINISTRATOR`) |

El resultado de **137/137 pruebas aprobadas con dependencias instaladas** consta en la evidencia de Claude, pero no queda certificado como ejecución propia de R4.

## 3. Cotejo jurídico independiente contra fuentes primarias

El informe original declara que se recuperaron los textos oficiales mediante rutas alternativas del DOF y el SIDOF, así como el documento normativo publicado por Banco de México.

### 3.1. PAG-2026-006 — Redes de medios de disposición

**Fuente primaria:** [Disposiciones de carácter general aplicables a las redes de medios de disposición, publicadas el 2 de diciembre de 2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf).

Se cotejaron directamente los artículos 2, 65, 66 y 67 y los transitorios Tercero, Quinto, Octavo, Noveno, Décimo y Décimo Primero, incluyendo las páginas originales del documento oficial. Referencias históricas de la conversación: `turn505591view3`, `turn298470view0`, `turn298470view2`.

| Elemento | Resultado R4 | Determinación |
|---|---|---|
| P5 | Aprobado | Incluye acordar los términos y comunicarlos a las autoridades. Fecha: 01/06/2027. |
| P10 | Parcial | Fecha correcta: 03/01/2028. La descripción no contempla todos los reportes del artículo 67. |
| P12 | Aprobado | Entrada en vigor del artículo 65 el 03/07/2028. |
| P15 | Parcial | Fecha, condición y documentación correctas; debe precisarse el alcance de obtener los nuevos registros. |
| P23 | Aprobado | 29/02/2028, correctamente derivado del artículo 67, fracción I. |
| `redes_sin_clave` | Aprobado | Corresponde al supuesto del transitorio Tercero. |
| `redes_cobros_registrados` | Aprobado | Corresponde al supuesto del transitorio Quinto. |
| `empresa_especializada` | Aprobado | Figura reconocida en el artículo 2, fracciones XI y XV. |
| P13 y P14 | Aprobado | Incorporan a las empresas especializadas entre los participantes destinatarios. |

**Observación jurídica adicional:** el artículo 67 no se limita a los reportes I-2493 e I-2494. También comprende el reporte mensual A-2701 y los reportes trimestrales I-2491 e I-2492.

La corrección de P10 resuelve la confusión entre entrada en vigor y vencimiento, pero todavía presenta una cobertura incompleta de la obligación de reportar. Se documenta como R4-001.

Asimismo, el transitorio Quinto contempla las gestiones necesarias para obtener los nuevos registros a más tardar el 31 de enero de 2029. La ficha P15 se concentra en presentar la solicitud; recomiendo conservar el alcance literal de la disposición para no equiparar automáticamente solicitud con cumplimiento definitivo. Referencias históricas: `turn664487view1`, `turn664487view3`, `turn664487view4`.

### 3.2. FIS-2027-010 — Retenciones por pagos al extranjero

**Corrección principal aprobada.**

Se verificó el artículo 153, párrafo quinto, de la LISR contra el [decreto oficial](https://sidof.segob.gob.mx/notas/docFuente/5803758).

La ficha JSON distingue correctamente:

- El momento de exigibilidad, devengo o pago que determina la cantidad correspondiente a la retención.
- La conversión de contraprestaciones en moneda extranjera.
- La ausencia de un día límite de entero expresamente establecido en ese párrafo.

La interpretación del dato corregido es consistente con el texto oficial. Referencia histórica: `turn359343view2`.

**Sin embargo**, encontré una contradicción en la sección 2 de `docs/evidencia-juridica.md`, que todavía afirma que el retenedor entera en la fecha de exigibilidad, devengo o pago.

La ficha fue corregida, pero parte de su documentación conserva la interpretación anterior. Por ello, JUR-006 recibe aprobación jurídica del dato con salvedad documental.

### 3.3. FIS-2027-009 — Deducción de anticipos

**Aprobado.**

El artículo 27, fracción XVIII, último párrafo, fue cotejado directamente con el [decreto de reforma de la LISR](https://sidof.segob.gob.mx/notas/docFuente/5803758).

La versión 0.4.0 incorpora correctamente los dos comprobantes fiscales exigibles para la excepción correspondiente al artículo 25, párrafo tercero:

1. CFDI del anticipo en el ejercicio en que se pagó.
2. CFDI que ampare la totalidad de la operación.

También distingue que el último párrafo no establece expresamente para el segundo comprobante el plazo previsto en el párrafo segundo. Esto no significa que el comprobante carezca de otras obligaciones temporales conforme al marco fiscal aplicable. Referencia histórica: `turn359343view3`.

**R2-001: cerrado en R4.**

### 3.4. PLD-2026-002 — Reglamento de la LFPIORPI

Se recuperó el articulado del [decreto del 27 de marzo de 2026](https://sidof.segob.gob.mx/notas/docFuente/5783547). Ya no existe el impedimento documental que había limitado la revisión anterior.

| Fundamento | Materia | Resultado R4 |
|---|---|---|
| Art. 7 | Acumulación de operaciones hasta seis meses | Corroborado |
| Art. 7 Bis | Aviso de 24 horas, aun sin concretarse la operación | Corroborado |
| Art. 12 | Alta, registro, RFC y e.firma | Corroborado |
| Art. 12 Bis | Dictamen de auditoría y conservación | Corroborado |
| Art. 20 | Conservación mínima de diez años | Corroborado |
| Art. 21 Bis | Operaciones vinculadas: 325 UMA en 24 horas | Corroborado |
| Art. 41, fr. III | Capacitación y selección de personal | Requiere precisión del sujeto obligado |
| Arts. 45 Bis a 45 Quinquies | Personas políticamente expuestas | Corroborado en lo esencial |
| Transitorio Séptimo | Operaciones comprendidas desde el 17/07/2025 | Corroborado |

Fuentes: texto oficial del Reglamento y su decreto modificatorio. Referencias históricas: `turn193574view1`, `turn226327view0`, `turn226327view1`, `turn226327view2`, `turn226327view3`.

**Salvedad:** el artículo 41 regula obligaciones específicas de las entidades colegiadas. La descripción general de la ficha no identifica suficientemente ese destinatario al mencionar la capacitación y selección de personal.

El cambio de estado a verificado tiene mayor sustento que en R3, pero requiere acotar este aspecto para evitar extrapolaciones.

### 3.5. PLD-2026-003 — Reglas de carácter general

**Fuente:** [decreto oficial de las Reglas de carácter general](https://sidof.segob.gob.mx/notas/docFuente/5795797).

| Transitorio | Resultado jurídico |
|---|---|
| Tercero | Correcta incorporación de alta y registro y conclusión del plazo de 90 días. |
| Séptimo | Correcto periodo de capacitación: 01/01/2027–31/12/2027. |
| Octavo | Correcto periodo de revisión de auditoría: 01/01/2028–31/12/2028. |
| Décimo Primero | Correcta identificación de la SHCP como responsable. |
| Décimo Segundo | Correcta delimitación a la fracción XVI del artículo 17 y alta en el Portal. |

El cotejo confirma las fechas, periodos y sujetos establecidos por los transitorios solicitados. Referencia histórica: `turn193574view2`.

Debe mantenerse la distinción entre conclusión de un periodo de revisión y fecha de entrega de un dictamen. Los ocho y seis meses utilizados para los transitorios Décimo Primero y Décimo Segundo son cómputos derivados, no fechas expresamente escritas en la norma.

---

## 4. Regresión específica de los cuatro hallazgos R3

### R3-001 — Condiciones jurídicas y perfiles

Se revisaron `tests/regresion-r3.test.mjs`, `js/calc.js`, `js/riesgos.js` y los datos correspondientes.

| Caso | Resultado |
|---|---|
| Condición No sé | Se clasifica como no determinada. |
| Condición Sí | Se incorpora la obligación. |
| Condición No | Se excluye la obligación. |
| Plazo sin perfiles específicos | Utiliza la aplicabilidad del registro. |
| Titular de marca frente a reportes del art. 67 | Excluido correctamente. |
| Condición inexistente | Rechazada por el validador. |
| Condición con valor inicial afirmativo | Rechazada por el validador. |

La lógica central fue aprobada. No obstante, la interfaz de riesgos utiliza una rama de presentación que, cuando existe un próximo plazo, no muestra el texto completo generado por el motor de urgencia y puede ocultar la advertencia sobre otras condiciones no determinadas.

**Estado R4: parcialmente cerrado.** Véase R4-005.

### R3-002 — Clasificación CEAV

| Caso de regresión | Valor |
|---|---|
| SBC | $200.49 |
| UMA de prueba | $100.00 |
| Ejercicio | 2027 |
| Clasificación | No determinada |
| Primera tasa posible | 5.276 %; cuota aproximada $10.58 |
| Segunda tasa posible | 6.157 %; cuota aproximada $12.34 |
| Prueba de regresión | Aprobada |

La prueba ejecutada confirma que `simCEAV()` distingue entre tabla verificada y clasificación individual determinada. No impone una tasa como jurídicamente definitiva cuando el SBC cae entre dos rangos.

Los valores de UMA y salario mínimo son entradas sintéticas de prueba, no parámetros oficiales para 2027.

**Estado R4:** cerrado en el alcance de la regresión solicitada.

### R3-003 — Cumplimiento anticipado y obligaciones continuas

Las dos pruebas incorporadas por Claude pasan correctamente. Sin embargo, ejecuté un caso adicional independiente, no contemplado en esa batería: cambiar la fecha de evaluación de una obligación continua ya marcada como hecha.

| Fecha de evaluación | Fecha de obligación | Clasificación real del motor |
|---|---|---|
| 01/02/2027 | 01/07/2027 | Implementada |
| 01/07/2027 | 01/07/2027 | Implementada |
| 02/07/2027 | 01/07/2027 | Cumplida |

**Resultado: defecto reproducido independientemente.**

El problema está en `js/calc.js`, dentro de `urgencia()`:

```javascript
const cumplidosPasados = hechos.filter(
  (p) => p.fecha < hoy
);

const implementadas = hechos.filter(
  (p) => p.fecha >= hoy && p.continua
);
```

La condición temporal provoca que, al transcurrir la fecha de inicio, la obligación continua deje de clasificarse como implementada y se traslade al grupo de obligaciones cumplidas.

La naturaleza continua no debería desaparecer por el transcurso de esa fecha.

**Estado R4: parcialmente cerrado.** Se abre R4-002.

### R3-004 — Consistencia documental

La revisión de los documentos relativos a CEAV muestra que se actualizó su condición, la cola de investigación y el comentario correspondiente del simulador.

**Estado R4:** cerrado respecto de la contradicción original sobre CEAV.

Se detectó una nueva inconsistencia documental relativa a FIS-2027-010, que se registra separadamente como R4-003.

## 5. PRO-002 — Bloqueo de los dominios de Claude

Ejecuté adicionalmente `hostAutorizado()` desde Node.js, directamente sobre el código fuente de la candidata.

| Host evaluado | Autorización real |
|---|---|
| `claude.ai` | Rechazado |
| `x.claude.ai` | Rechazado |
| `x.claudeusercontent.com` | Rechazado |
| `cpaivanhernandez-star.github.io` | Permitido |

También se confirmó mediante `verify:standalone` que la versión incluida en `dist/` no contiene el indicador de activación del modo de revisión.

El archivo `docs/evidencia/09-dominios-autorizados.jsonl` registra el bloqueo de dominios de Claude en navegador, pero corresponde a ejecuciones de Claude, no a una ejecución exitosa de navegador de ChatGPT.

**Estado R4:** aprobado técnicamente en código fuente y verificación estática del build. La comprobación independiente en navegador queda limitada por el entorno.

No debe interpretarse este mecanismo como una protección criptográfica, de confidencialidad o de control de acceso.

---

## 6. Matriz independiente R4 de los 71 identificadores históricos

Se confirmó la existencia de los 71 identificadores, sin necesidad de renumerar los antecedentes.

Para evitar confundir una corrección técnica con una certificación jurídica integral, utilizo los siguientes estados:

| Clave | Estado |
|---|---|
| E | Corroborado mediante ejecución o inspección técnica independiente. |
| C | Cotejado directamente contra fuente primaria. |
| P | **Parcialmente atendido**; permanece una observación. |
| H | Sustento histórico y documental; sin recertificación jurídica individual completa en R4. |
| L | Validación independiente limitada por el entorno o los insumos. |

### 6.1. Hallazgos jurídicos — 21 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| JUR-001 | E | Requisitos concurrentes del Capítulo X y escenarios aprobados. |
| JUR-002 | E | Factores y parámetros corroborados mediante pruebas. |
| JUR-003 | E | Exclusiones totales, parciales y condicionadas diferenciadas. |
| JUR-004 | C | Tres eventos de desintegración corroborados contra el decreto LISR. |
| JUR-005 | E | Fundamentos y referencias incorporados; validación técnica aprobada. |
| JUR-006 | **P** | Art. 153 correctamente interpretado en JSON; contradicción documental. |
| JUR-007 | H | Fundamentos LIF incorporados; sin nuevo cotejo literal integral. |
| JUR-008 | H | Localizadores de Circular 9/2026 conservados. |
| JUR-009 | H | Destinatarios de Circular 10/2026 diferenciados. |
| JUR-010 | H | Eventos de Circular 15/2026 individualizados. |
| JUR-011 | **P** | Correcciones principales confirmadas; cobertura incompleta del art. 67. |
| JUR-012 | H | Acuerdo SHCP y plazo de autoridad documentados. |
| JUR-013 | H | Fracciones IV y XI incorporadas. |
| JUR-014 | E | Límite de horas extraordinarias de 2029 incorporado. |
| JUR-015 | H | Registro electrónico condicionado a disposiciones STPS. |
| JUR-016 | H | Salarios mínimos 2026 conservados con localizador. |
| JUR-017 | H | Fuente institucional NIIF 19 identificada. |
| JUR-018 | E | Regresión documental NIF B-1 y B-3 aprobada; sin nuevo cotejo CINIF. |
| JUR-019 | E | Estados de publicación, investigación e incorporación diferenciados. |
| JUR-020 | **P** | Articulado y transitorios corroborados; falta precisión de determinados sujetos. |
| JUR-021 | **P** | Perfiles y condiciones corregidos en el motor; advertencia incompleta en interfaz. |

### 6.2. Hallazgos técnicos — 20 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| TEC-001 | E | Pérdida fiscal conserva su signo. |
| TEC-002 | E | PTU considerada en el resultado. |
| TEC-003 | E | Simuladores utilizan parámetros centralizados. |
| TEC-004 | **P** | Regla jurídica de redondeo pendiente. |
| TEC-005 | E | Coeficiente diferenciado del cálculo integral del pago provisional. |
| TEC-006 | E | Entradas vacías, inválidas y extremas controladas. |
| TEC-007 | E | CEAV utiliza el ejercicio seleccionado. |
| TEC-008 | E | Clasificación no determinada entre rangos. |
| TEC-009 | E | Sustento provisional identificado. |
| TEC-010 | E | Los supuestos se evalúan individualmente. |
| TEC-011 | E | Perfiles combinados conservan incertidumbre. |
| TEC-012 | E | Escala de riesgo alcanza 25. |
| TEC-013 | **P** | Cumplimiento anticipado corregido; defecto temporal en obligaciones continuas. |
| TEC-014 | E | Clasificación temporal basada en vigencias verificadas. |
| TEC-015 | E | Sincronización del modelo de checklist aprobada. |
| TEC-016 | **P** | ICS técnicamente correcto; hereda limitaciones semánticas regulatorias. |
| TEC-017 | E | Plegado ICS por octetos UTF-8. |
| TEC-018 | H | Control histórico de DTSTAMP; sin prueba específica adicional R4. |
| TEC-019 | L | Exportaciones en navegador no reproducidas. |
| TEC-020 | E | Neutralización de fórmulas CSV aprobada. |

### 6.3. Datos, esquemas y trazabilidad — 7 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| DAT-001 | E | Clasificación estructural de verificación y pendientes aprobada. |
| DAT-002 | **P** | Evidencia por afirmación incorporada; persisten diferencias semánticas. |
| DAT-003 | E | Validación de dominios y protocolos aprobada. |
| DAT-004 | E | Esquemas y casos negativos aprobados. |
| DAT-005 | E | Duplicados, integridad temporal e historial controlados. |
| DAT-006 | E | Validación semántica de fechas aprobada. |
| DAT-007 | E | Dependencia real del simulador respecto de los parámetros aprobada. |

### 6.4. Seguridad y privacidad — 7 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| SEG-001 | E | Restricciones de `safeUrl()` aprobadas. |
| SEG-002 | E | Suplantación de dominios oficiales controlada. |
| SEG-003 | E | Restricciones de atributos y contenido HTML aprobadas. |
| SEG-004 | E | Persistencia local conforme a pruebas. |
| SEG-005 | L | Escaneo sintético aprobado; lista privada del titular no disponible. |
| SEG-006 | E | CSP y hashes de scripts corroborados estáticamente. |
| SEG-007 | E | Política de persistencia y eliminación aprobada. |

### 6.5. Protección de propiedad intelectual — 4 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| PRO-001 | E | Se reconoce expresamente que la protección no proporciona confidencialidad. |
| PRO-002 | E | Build de publicación y rechazo de hosts de Claude corroborados técnicamente. |
| PRO-003 | L | Copia con atribución y menú contextual: evidencia de Claude. |
| PRO-004 | E | Avisos de propiedad intelectual diferenciados del control de acceso. |

### 6.6. Aseguramiento de calidad — 5 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| QA-001 | **P** | Batería ampliada; persisten casos frontera no cubiertos. |
| QA-002 | L | Lockfile y Ajv incluidos; instalación y auditoría npm no reproducidas. |
| QA-003 | E | Separación entre evidencia declarada y reproducida. |
| QA-004 | **P** | GitHub Actions continúa sin ejecución certificada. |
| QA-005 | E | Correspondencia estática de la build aprobada; reconstrucción pendiente. |

### 6.7. Hallazgos incorporados en R2 — 3 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| R2-001 | C | Excepción fiscal de anticipos corroborada contra fuente primaria. |
| R2-002 | H | Ficha aduanera permanece en revisión; no se declara jurídicamente cerrada. |
| R2-003 | E | Conteos de pruebas consistentes y reproducidos. |

### 6.8. Hallazgos incorporados en R3 — 4 IDs

| ID | R4 | Determinación independiente |
|---|:---:|---|
| R3-001 | **P** | Motor corregido; presentación de incertidumbre mejorable. |
| R3-002 | E | Caso CEAV 200.49 aprobado. |
| R3-003 | **P** | Defecto adicional reproducido al transcurrir la fecha de inicio. |
| R3-004 | E | Inconsistencia histórica CEAV corregida. |

### 6.9. Resultado consolidado de los 71 IDs

| Estado | Total publicado originalmente | Total recalculado de las 71 filas |
|---|---:|---:|
| E — Corroboración técnica | 42 | 42 |
| C — Cotejo jurídico directo | 2 | 2 |
| P — Parcialmente atendido | 12 | 12 |
| H — Sustento histórico | 11 | 11 |
| L — Validación limitada | 4 | 4 |
| Total | 71 | 71 |

**Nota de control de exportación:** el recuento de las 71 filas coincide exactamente con el consolidado original. Se mantienen intactos los estados individuales y se muestran ambos conteos. Los IDs parcialmente atendidos son: JUR-006, JUR-011, JUR-020, JUR-021, TEC-004, TEC-013, TEC-016, DAT-002, QA-001, QA-004, R3-001, R3-003.

Esta clasificación no adopta automáticamente la autoevaluación de Claude, que únicamente reconocía dos identificadores parcialmente atendidos.

Los estados históricos y limitados tampoco equivalen a defectos nuevos demostrados.

---

## 7. Nuevos hallazgos de auditoría R4

Se incorporan cinco identificadores adicionales, sin eliminar ni sustituir los 71 anteriores.

| Nuevo ID | Severidad | Materia | Estado |
|---|---|---|---|
| R4-001 | Alta | Cobertura de reportes regulatorios y nuevos registros | Abierto |
| R4-002 | Media | Clasificación temporal de obligaciones continuas | Abierto |
| R4-003 | Media | Contradicción documental del artículo 153 LISR | Abierto |
| R4-004 | Media | Delimitación del sujeto obligado en PLD | Abierto |
| R4-005 | Media | Visualización incompleta de condiciones no determinadas | Abierto |

### R4-001 — Cobertura incompleta de obligaciones del artículo 67

**Severidad alta · Bloqueante para liberación.**

**Archivos afectados:** `data/reformas.json`, `docs/evidencia-juridica.md`, `tests/regresion-r3.test.mjs`.

**Fundamento:** [Disposiciones de redes de medios de disposición](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf), artículos 66 y 67 y transitorios Décimo Primero y Quinto.

**Evidencia:** P10 y P23 contemplan correctamente los reportes I-2493 e I-2494, pero la entrada en vigor del artículo 67 abarca también otras obligaciones de reporte.

| Reporte | Periodicidad | Primera fecha derivada ordinaria |
|---|---|---|
| I-2493 | Mensual | 29/02/2028 |
| I-2494 | Mensual | 29/02/2028 |
| A-2701 | Mensual | 29/02/2028 |
| I-2491 | Trimestral | 30/04/2028 |
| I-2492 | Trimestral | 30/04/2028 |

Las fechas trimestrales deben documentarse como cómputos derivados del primer trimestre y someterse a las reglas operativas que resulten aplicables, no como fechas expresas del decreto. Referencia histórica: `turn298470view0`.

**Remediación requerida:** ampliar la cobertura de P10 o generar eventos independientes para los reportes faltantes, diferenciar periodicidad y destinatarios, y conservar el tratamiento especial del segundo semestre de 2027 únicamente donde corresponde. Precisar también en P15 las gestiones para obtener los nuevos registros.

**Criterio de cierre:** cotejo jurídico y pruebas por cada reporte, destinatario y periodicidad.

### R4-002 — Obligaciones continuas que pasan a cumplidas

**Severidad media · Defecto funcional reproducido.**

**Archivo:** `js/calc.js`.

**Fundamento:** defecto de lógica transversal, no infracción de un artículo específico. Como ejemplos de obligaciones de naturaleza continua, véanse los transitorios Séptimo y Octavo de las [Reglas de carácter general en materia de PLD](https://sidof.segob.gob.mx/notas/docFuente/5795797), con los periodos de capacitación y revisión indicados en 3.5. Esta referencia contextual no modifica el fundamento técnico del hallazgo.

**Evidencia:** una obligación continua marcada como hecha se clasifica como implementada antes de su fecha de inicio, pero posteriormente se clasifica como cumplida. Véase la reproducción y fragmento de código de la sección 4, R3-003.

La corrección conceptual propuesta es separar la naturaleza de la obligación de su fecha:

```javascript
const cumplidosPasados = hechos.filter(
  (p) => !p.continua && p.fecha < hoy
);

const anticipados = hechos.filter(
  (p) => !p.continua && p.fecha >= hoy
);

const implementadas = hechos.filter(
  (p) => p.continua
);
```

Este fragmento es una propuesta de remediación, no una modificación aplicada ni probada sobre el ZIP.

**Criterio de cierre:** pruebas antes, durante y después de la fecha inicial de una obligación continua, manteniendo su naturaleza y la indicación de que su implementación no acredita cumplimiento permanente.

### R4-003 — Contradicción documental del artículo 153 LISR

**Severidad media · Defecto documental confirmado.**

**Archivo:** `docs/evidencia-juridica.md`, sección 2, fila JUR-006.

**Fundamento:** [artículo 153, párrafo quinto, LISR](https://sidof.segob.gob.mx/notas/docFuente/5803758).

**Evidencia:** la sección 1 y el JSON contienen la interpretación corregida. La sección 2 conserva una redacción que confunde el momento de determinación de la retención con la fecha límite de entero.

**Corrección esperada y criterio de cierre:** homologar la redacción en toda la documentación activa y generar una prueba de consistencia documental, conservando los informes históricos sin alteración.

### R4-004 — Sujeto obligado del artículo 41 del Reglamento LFPIORPI

**Severidad media · Precisión jurídica pendiente.**

**Registro:** PLD-2026-002.

**Fundamento:** [artículo 41, fracción III, Reglamento LFPIORPI](https://sidof.segob.gob.mx/notas/docFuente/5783547); [transitorio Tercero de las Reglas de carácter general](https://sidof.segob.gob.mx/notas/docFuente/5795797).

**Evidencia:** el artículo 41 del Reglamento contiene obligaciones específicas de las entidades colegiadas. La descripción general de capacitación y selección de personal debe identificar expresamente ese sujeto, diferenciándolo de las obligaciones generales derivadas de las reglas de carácter general.

También conviene precisar que el manual del transitorio Tercero debe existir desde la fecha establecida, independientemente de que su puesta a disposición se produzca previo requerimiento.

**Corrección esperada y criterio de cierre:** descripción, evidencia jurídica, perfiles y condiciones congruentes con el sujeto y alcance de cada obligación.

### R4-005 — Condiciones no determinadas omitidas en la presentación del riesgo

**Severidad media · Confirmado mediante inspección de código.**

**Archivo:** `js/riesgos.js`.

**Fundamento:** defecto de interfaz de aplicación transversal; no se atribuye a un artículo específico. Ejemplos de condiciones jurídicas afectadas: transitorios Tercero y Quinto de las [Disposiciones de redes de medios de disposición](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) y transitorios Tercero y Décimo Segundo de las [Reglas PLD](https://sidof.segob.gob.mx/notas/docFuente/5795797), como se describe en 3.1 y 3.5.

**Evidencia:** el motor `urgencia()` incorpora al resultado el número de obligaciones condicionadas pendientes de confirmar. Sin embargo, la interfaz, cuando existe un próximo plazo, utiliza una representación abreviada que prescinde de esa advertencia.

Esto puede provocar que el usuario visualice una obligación posterior sin advertir que existe otra obligación anterior cuya aplicabilidad aún no ha determinado.

**Corrección esperada y criterio de cierre:** mostrar simultáneamente próximo vencimiento, vencimientos anteriores y obligaciones condicionadas sin confirmar. Añadir una prueba de interfaz específica.

La observación está sustentada en el código; su manifestación visual no pudo reproducirse en navegador por las restricciones indicadas.

---

## 8. Matriz de cumplimiento — sección 11 del prompt maestro

### 8.1. Entregables

| N.º | Entregable | Estado R4 |
|---:|---|---|
| 1 | Informe de alcance y fuentes | Parcial: salvedades jurídicas y documentales. |
| 2 | Inventario JSON y pendientes | Cumple estructuralmente; cobertura semántica parcial. |
| 3 | Aplicación funcional y código | Cumple pruebas técnicas; navegador limitado. |
| 4 | README local y GitHub Pages | Documentado; despliegue pendiente. |
| 5 | CHANGELOG, esquemas, pruebas y workflow | Parcial: CI y reconstrucción no certificadas. |
| 6 | ZIP sin secretos ni información privada | Integridad aprobada; privacidad específica no certificada. |
| 7 | Reporte QA y evidencias | Cumple documentalmente. |

### 8.2. Criterios de aceptación

| Criterio | Dictamen R4 |
|---|---|
| Cero nombres o datos internos | No certificado |
| Cero afirmaciones normativas sin evidencia suficiente | Parcial |
| Cero fechas o tasas inventadas | Cumple en los casos prioritarios comprobados |
| Filtros y navegación funcionales | Validación técnica parcial |
| Matriz recalculable | Parcial: R4-002 y R4-005 |
| Calendario con fechas verificadas | Parcial: R4-001 |
| Simuladores con fórmulas y pruebas | Cumple con salvedad de redondeo |
| JSON validado | Cumple |
| Ausencia de errores críticos de consola | Evidencia de Claude; no certificada independientemente |
| Compatibilidad móvil | Evidencia de Claude |
| Compatibilidad GitHub Pages | Pendiente |
| Accesibilidad básica | Evidencia automatizada de Claude |
| Trazabilidad y limitaciones | Parcial: R4-003 y R4-004 |
| Cobertura integral | No alcanzada; pendientes declarados |

---

## 9. Separación de evidencia ChatGPT y Claude

| Evidencia | ChatGPT R4 | Claude |
|---|---|---|
| SHA-256 del ZIP | Verificado | Declarado |
| CRC del ZIP | Verificado | — |
| Validación JSON | Ejecutado | Ejecutado |
| 135 pruebas aprobadas sin dependencias | Ejecutado | Ejecutado |
| 137 pruebas aprobadas con dependencias | No ejecutado | Documentado |
| Verificación de build incluida | Ejecutado | Ejecutado |
| Reconstrucción con esbuild | No ejecutado | Documentado |
| Cotejo jurídico prioritario | Realizado | Documentado |
| Casos adicionales de obligaciones continuas | Ejecutado | No consta |
| Rechazo de hosts mediante Node.js | Ejecutado | Documentado |
| Rechazo de hosts en navegador | Bloqueado | Documentado |
| Navegación móvil y escritorio | No certificado | Documentado |
| Axe-core | No ejecutado | Documentado |
| `npm audit`: cero vulnerabilidades | No certificado | Documentado |
| Escaneo de 12 términos privados | No certificado | Documentado |
| GitHub Actions | No ejecutado | No ejecutado |

**Entorno efectivo R4:** Node.js v22.16.0 y npm 10.9.2. GPT-6.2; el nivel interno de esfuerzo de razonamiento no es técnicamente certificable desde esta conversación.

La revisión histórica se apoyó en la matriz, informes anteriores, pruebas y evidencias incluidas. No constituye un nuevo cotejo literal completo de todas las fuentes normativas de R1 y R2.

**Nota de exportación:** la tabla anterior preserva la atribución de evidencia del informe R4. En el anexo de esta entrega se incorpora una nueva reejecución real de SHA-256, CRC, validación, pruebas offline y verificación estática. No se recuperaron los logs originales de R4 de npm ping, navegador, cotejo jurídico ni casos adicionales; su mención en este documento no equivale a una nueva certificación independiente de dichas actuaciones.

---

## 10. Evolución de las auditorías

Pruebas reproducidas independientemente según los antecedentes del informe. Las ejecuciones no tienen exactamente el mismo alcance ni disponibilidad de dependencias.

| Ronda | Total | Aprobadas | Fallidas | Omitidas |
|---|---:|---:|---:|---:|
| R2 — Reejecución histórica | 70 | 67 | 3 | 0 |
| R3 — Histórica | 119 | 117 | 0 | 2 |
| R4 — Actual | 137 | 135 | 0 | 2 |

La evolución técnica es favorable. La candidata v0.4.0 presenta una mejora verificable respecto de los antecedentes: aumenta la cobertura automatizada, mejora el tratamiento de condiciones regulatorias, corrige el simulador CEAV y distingue adecuadamente la build de revisión de la build de publicación.

No obstante, la aprobación de todas las pruebas ejecutadas no demuestra la inexistencia de defectos fuera de los escenarios contemplados.

## 11. Condiciones para liberar

### Control de liberación R5

- [ ] Remediar R4-001: cobertura completa de reportes del artículo 67.
- [ ] Remediar R4-002: conservar la naturaleza continua de las obligaciones.
- [ ] Remediar R4-003: eliminar contradicciones de documentación activa.
- [ ] Remediar R4-004: precisar sujetos obligados en PLD.
- [ ] Remediar R4-005: mostrar advertencias de condiciones pendientes.
- [ ] Ejecutar la suite completa sin omisiones, incluyendo nuevas regresiones.
- [ ] Reconstruir y verificar el build de publicación.
- [ ] Validar navegador, móvil, accesibilidad y exportaciones.
- [ ] Verificar privacidad con la lista reservada del titular.
- [ ] Ejecutar GitHub Actions en un entorno autorizado.
- [ ] Documentar la aceptación del alcance regulatorio no cubierto.
- [ ] Obtener autorización expresa del titular para publicar.

Checklist de seguimiento. Marcar una condición no constituye evidencia ni autorización de publicación.

TEC-004 podrá permanecer como limitación explícita si no existe fundamento normativo suficiente para implementar una regla de redondeo determinada. No recomiendo introducir una precisión arbitraria exclusivamente para cerrar el identificador.

---

## 12. Dictamen final independiente R4

**NO LIBERAR PARA PUBLICACIÓN.**

Monitor Regulatorio México v0.4.0. Admitido como candidato técnico interno para remediación.

| Indicador | Resultado |
|---|---:|
| Identificadores históricos | 71 |
| Nuevos hallazgos R4 | 5 |
| Inventario acumulado de IDs | 76 |
| Defectos críticos nuevos | 0 |
| Pruebas automatizadas fallidas | 0 |
| Hallazgos nuevos de severidad alta | 1 |

**Conclusión:** la versión v0.4.0 es técnicamente más sólida que la v0.3.0. Sin embargo, no considero procedente su liberación definitiva debido a las observaciones jurídicas y funcionales identificadas.

No se modificó el ZIP original, no se instalaron dependencias alternativas y no se publicó información en GitHub. El SHA-256 se recalculó al finalizar y permanece idéntico al inicial.

---

## 13. Siguiente intervención

| Responsable | Acción |
|---|---|
| Iván | Trasladar el dictamen R4 a Claude. |
| Claude | Remediar los cinco hallazgos y generar v0.5.0. |
| ChatGPT | Ejecutar auditoría independiente R5 sobre la nueva candidata. |
| Gemini | No indispensable en esta etapa. |

### Instrucción para Claude

# MONITOR REGULATORIO MÉXICO — REMEDIACIÓN R4

Genera la candidata v0.5.0 a partir del ZIP v0.4.0 auditado por ChatGPT.

SHA-256 de la base autorizada:

`7890448f95fde26d61544ee6e65a158d44e8980db9288eb8eaaef4758a057ad2`

#### Instrucciones obligatorias

1. Conserva íntegra la versión v0.4.0.
2. Incorpora el informe independiente R4 en docs/auditorias/.
3. Amplía la matriz histórica de 71 a 76 identificadores, sin renumerar ni eliminar antecedentes.
4. Remedia los hallazgos:
   - R4-001: cobertura completa de los reportes del artículo 67, periodicidad, destinatarios, fechas derivadas y alcance del transitorio Quinto.
   - R4-002: clasificación de obligaciones continuas antes, durante y después de su fecha inicial.
   - R4-003: contradicción documental del artículo 153, párrafo quinto, LISR.
   - R4-004: delimitación del sujeto obligado del artículo 41 del Reglamento LFPIORPI y precisión del transitorio Tercero de las Reglas.
   - R4-005: advertencias visibles de condiciones no determinadas cuando existen otros próximos vencimientos.
5. Revisa los 12 identificadores históricos considerados parcialmente atendidos en R4.
6. Agrega pruebas específicas en tests/regresion-r4.test.mjs.
7. No elimines pruebas anteriores para obtener resultados favorables.
8. Ejecuta la suite con y sin dependencias instaladas; reporta conteos reales y motivos de omisión.
9. Regenera exclusivamente la build de publicación.
10. Repite navegador, accesibilidad, seguridad, privacidad, exportaciones y bloqueo de dominios.
11. Actualiza README, CHANGELOG, evidencia jurídica, matriz de hallazgos, matriz de sección 11 y reporte QA.
12. Distingue correcciones ejecutadas, verificadas, pendientes y limitadas.
13. Entrega monitor-regulatorio-mexico-v0.5.0.zip, tamaño real, SHA-256 y prompt de auditoría independiente R5.

No publiques en GitHub. No declares aprobada la liberación definitiva. Preserva la independencia entre ejecutor y auditor.

**Tu intervención sí es requerida en este punto:** entrega el dictamen y la instrucción de remediación a Claude. No corresponde todavía autorizar la publicación.
