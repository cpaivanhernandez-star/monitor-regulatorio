# Monitor Regulatorio México 2027 — Informe de auditoría independiente

**Versión auditada:** 0.1.0  
**Autor y titular:** Héctor I. Hernández C.  
**Plataforma desarrolladora:** Claude  
**Plataforma auditora:** ChatGPT — GPT-6.2  
**Fecha de corte normativo:** 6 de diciembre de 2026  
**Alcance:** jurídico-fiscal, técnico y funcional.

**Nota de custodia:** este documento consolida el informe de auditoría emitido anteriormente en la conversación, en formato Markdown portable. Conserva los 64 identificadores originales de hallazgos y controles (incluidos los corroborados), sus severidades cuando fueron asignadas, evidencias, correcciones y limitaciones. No constituye una nueva ejecución de pruebas ni un nuevo cotejo de fuentes. Las referencias web del informe se presentan como URLs directas cuando estaban disponibles. Las afirmaciones de la auditoría deben contrastarse con las fuentes primarias antes de aceptar una corrección; la falta de una verificación completa no equivale a inexistencia de una norma. No se modifica el ZIP original.

## 1. Dictamen preliminar

**No liberar todavía como versión definitiva.** Arquitectura adecuada; integridad jurídica y calidad técnica requieren remediación. La separación de código y datos, la clasificación normativa y la trazabilidad planteada son apropiadas. Existen inconsistencias jurídicas y técnicas que afectan simuladores y clasificación de riesgos. No se recomienda reconstruir el proyecto; se propone remediación focalizada sobre la base existente.

### 1.1 Integridad del expediente (resultado reportado en la auditoría original)

| Control | Resultado |
|---|---|
| Archivo | `monitor-regulatorio-mexico-v0.1.0.zip` |
| Tamaño | 93,780 bytes |
| CRC | Correcto |
| Registros normativos | 20 |
| Marcados como verificados por Claude | 12 |
| Marcados como requiere revisión | 8 |
| Pendientes | 23 |
| Fuentes | 26 |
| Parámetros | 25 |
| Perfiles empresariales | 21 |
| Supuestos de riesgo | 10 |
| Modificación del original | Ninguna |

SHA-256 del expediente recibido: `0dd5e4181b1098b6fe6cf572efb64dfc20d01c115e3847e7801bdeb444a808f0`.

### 1.2 Documentación examinada

La auditoría original reportó la lectura inicial de `README.md`, `docs/informe-alcance.md`, `docs/qa-report.md` y la recuperación del prompt maestro v0.1 para el contraste de su sección 11. Distingue las pruebas declaradas por Claude de las reproducidas independientemente. No certifica pruebas de navegador, compilación o validación solamente por estar descritas en QA.

## 2. Auditoría jurídica y fiscal

### 2.1 Cotejo de los 12 registros clasificados como verificados

- Corroborado: el contenido principal coincide con la fuente oficial consultada.
- Parcial: existe fundamento oficial, pero quedan elementos incompletos o pendientes.
- No verificado: evidencia insuficiente para una conclusión independiente.

| Registro | Resultado | Observación |
|---|---|---|
| FIS-2027-001 | Parcial | Factores correctos según el cotejo previo; defecto de aplicabilidad en simulador. |
| FIS-2027-004 | Corroborado con observaciones | Arts. 11 y 24 y transitorio Primero. |
| PAG-2026-001 | Parcial | Publicación corroborada; falta regulación derivada. |
| PAG-2026-002 | Corroborado con observaciones | Circular y plazo; completar fundamento. |
| PAG-2026-003 | Parcial | Destinatarios exactos identificados. |
| PAG-2026-004 | Corroborado con observaciones | Fechas transitorias; individualizar. |
| LAB-2026-001 | Corroborado | Jornada gradual; alcance incompleto de artículos. |
| LAB-2026-002 | Corroborado con observaciones | Jornada, horas extraordinarias y sanción. |
| PLD-2025-001 | No verificado integralmente | No se recuperó íntegramente el decreto. |
| PLD-2026-003 | Parcial | Disposiciones específicas, no todos los transitorios. |
| CNT-2024-001 | Parcial | Fuente oficial NIIF 18; cotejo detallado pendiente. |
| CNT-2025-003 | Parcial | Fuente oficial tercera edición NIIF PYMES; cotejo detallado pendiente. |

La clasificación parcial no significa necesariamente que la ficha sea incorrecta. Véase la ampliación del cotejo de la sección 3.1.

### 2.2 Hallazgos jurídicos: fiscal

#### JUR-001 — Crítica — Aplicabilidad incompleta del Capítulo X de la LISR

- **Ubicación:** `data/reformas.json → FIS-2027-001.aplicabilidad`; `js/calc.js`, líneas 97–117.
- **Evidencia:** el artículo 78-A contempla conjuntamente residencia fiscal, ingresos acumulables superiores a $50 millones y determinación de utilidad fiscal. El simulador evalúa únicamente ingresos y una casilla de exclusión: `const aplica = I > f.umbralIngresos && !excluido;`. Puede aplicar el mecanismo a contribuyentes con pérdidas previas. El propio registro reconoce una cuestión interpretativa abierta, pero la función adopta una interpretación y entrega un resultado numérico.
- **Corrección:** evaluación expresa de aplicabilidad; para interpretaciones controvertidas, mostrar escenarios diferenciados sin presentar ninguno como determinación fiscal definitiva.
- **Fuente citada:** artículos 78-A y 78-E, [decreto LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-002 — Corroborado (sin severidad de defecto asignada) — Factores de deducciones y pérdidas

**Ubicación:** `data/parametros.json → P-LISR-*`; `js/calc.js`, línea 94.

| Concepto | Claude | Fuente oficial según auditoría |
|---|---:|---:|
| Umbral de ingresos | $50,000,000 | $50,000,000 |
| Factor de comparación | 0.9667 | 0.9667 |
| Factor deducciones caso I | 0.9900 | 0.9900 |
| Límite de pérdidas | 0.5000 | 0.5000 |
| Factor CU caso I | 1.0658 | 1.0658 |
| Factor CU caso II | 2.6162 | 2.6162 |

- **Evidencia:** coincidencia reportada con arts. 78-A a 78-D y Segundo transitorio, fr. I.
- **Corrección:** ninguna sobre los valores; revisar implementación y alcance.
- **Fuente:** [decreto LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-003 — Alta — Exclusiones del artículo 78-E no siempre absolutas

- **Ubicación:** `js/simuladores.js`, líneas 64 y 82; `js/calc.js`, líneas 106–107 y 127.
- **Evidencia:** una casilla desactiva completamente el mecanismo, aunque la fr. V excluye exclusivamente el beneficio fiscal correspondiente y hay condiciones especiales en las fracciones III, VI y VII.
- **Corrección:** selección de causal específica con exclusión total, parcial o condicionada; documentar cláusulas antiabuso.
- **Fuente:** [art. 78-E LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-004 — Alta — Desintegración de grupos: individualizar plazos

- **Ubicación:** `data/reformas.json → FIS-2027-003.plazos`.
- **Evidencia:** Segundo transitorio, fr. V: desintegración el 01/01/2027; pago ISR diferido del tercer ejercicio inmediato anterior el 31/03/2027; pago restante conforme al transitorio el 31/12/2027. El 31 de marzo estaba incluido en la descripción del 31 de diciembre sin evento separado.
- **Corrección:** tres eventos independientes, condiciones específicas, estados verificados y actualización del impuesto diferido conforme al transitorio.
- **Fuente:** [Segundo transitorio, fr. V](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-005 — Alta — RESICO y deducibilidad de intereses

- **Ubicación:** `FIS-2027-002`, `PEN-FIS-002`.
- **Evidencia reportada:** art. 113-E, RESICO PF hasta $5 millones; art. 206, RESICO PM elegibles hasta $50 millones; art. 28 fr. XXXII, intereses netos deducibles al 20% de utilidad fiscal ajustada. Art. 113-F, tabla anual:

| Ingresos anuales hasta | Tasa |
|---:|---:|
| $300,000 | 1.00% |
| $600,000 | 1.10% |
| $1,000,000 | 1.50% |
| $2,500,000 | 2.00% |
| $5,000,000 | 2.50% |

- **Corrección:** incorporar valores con fundamentos específicos; el umbral no basta para ser elegible. Completar tabla mensual y demás requisitos por separado.
- **Fuente:** [decreto LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-006 — Alta — Pagos al extranjero y anticipos

- **Ubicación:** `data/reformas.json → FIS-2027-002`.
- **Evidencia:** modificaciones sobre deducción de anticipos, pago efectivo de contraprestaciones al extranjero, entero de retenciones y conversión monetaria.
- **Corrección:** dividir registro agregado en fichas específicas de arts. 25, 27, 147, 153; distinguir momento de deducción, retención y conversión monetaria.
- **Fuente:** [decreto LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

#### JUR-007 — Media — Fundamento incompleto de LIF 2027

- **Ubicación:** `FIS-2027-004.articulos`, `P-LIF-RECARGO-PRORROGA-2027`.
- **Evidencia:** art. 11 fr. I, recargos por prórroga 1.38% mensual; art. 24, retención anual sobre intereses 0.68%; Primero transitorio, vigencia general 01/01/2027 y art. 25 fr. XIX desde 01/07/2027.
- **Corrección:** reemplazar referencia «artículo por confirmar»; no confundir prórroga con mora. El reporte inicial dejó pendientes tasas de parcialidades, posteriormente cotejadas en 3.1.
- **Fuente:** [LIF 2027, Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LIF_2027.pdf).

### 2.3 Medios de pago y regulación financiera

#### JUR-008 — Alta — Circular 9/2026, fundamento incompleto

- **Ubicación:** `PAG-2026-002.articulos`, `fecha_vigencia`, `plazos`.
- **Evidencia:** participantes SPEI y participantes indirectos en términos previstos; plazo 14/12/2026; vigencia día hábil bancario siguiente a publicación. Lista de reglas vacía pese a reglas modificadas 2a., 7a., 9a. Bis, 9a. Bis 10., 10a., 71a., 98a.
- **Corrección:** incorporar reglas y transitorias Primera y Segunda; documentar determinación del día hábil bancario.
- **Fuente:** [Circular 9/2026 SIDOF](https://sidof.segob.gob.mx/notas/docFuente/5790862).

#### JUR-009 — Alta — Circular 10/2026, destinatarios

- **Ubicación:** `PAG-2026-003.sujetos`, `aplicabilidad`, `articulos`, `observaciones`.
- **Evidencia:** publicación 17/06/2026 dirigida a instituciones de crédito, SOFOM reguladas vinculadas patrimonialmente con instituciones de crédito y Financiera Nacional de Desarrollo Agropecuario, Rural, Forestal y Pesquero, conforme al encabezado. No genéricamente a IFPE, transmisores o fintech.
- **Corrección:** universo exacto, artículos 2, 17 y 17 Ter; separar de Circular 9/2026. El plazo inicialmente pendiente se amplía en 3.1.
- **Fuente:** [Circular 10/2026 Banxico](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/circular-3-2012/%7B00CCCF12-909C-D2F7-D9A6-80162EAAAD19%7D.pdf).

#### JUR-010 — Corroborado; corrección media — Circular 15/2026, calendario

**Ubicación:** `PAG-2026-004.plazos`. El informe original reportó cotejo visual de transitorias, páginas impresas 338–339.

| Fecha | Transitoria |
|---|---|
| 02/02/2027 | Tercera |
| 01/03/2027 | Segunda |
| 31/05/2027 | Cuarta |
| 02/06/2027 | Quinta |
| 23/07/2027 | Octava y Novena |
| 30/08/2027 | Novena |
| 30/09/2027 | Sexta |
| 17/12/2027 | Séptima |
| 31/03/2028 | Décima |
| 29/12/2028 | Décima Primera |

- **Evidencia:** fechas coincidentes con archivo Claude, según informe previo.
- **Corrección:** ordinal exacto de cada transitoria, separar obligaciones del 23 de julio según contratación de tercero y enlaces previos entre cámaras.
- **Fuente:** [Circular 15/2026 Banxico](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/circular-15-2026/%7B57ADA222-8B3D-545D-AB18-3FC3366B2B7E%7D.pdf).

#### JUR-011 — Crítica — Omisión de disposiciones de redes de medios de disposición

- **Ubicación:** `data/pendientes.json → PEN-PAG-003`.
- **Evidencia:** índice oficial DOF 02/12/2026 confirma publicación antes del corte; instrumento distinto de Circular 15/2026 de cámaras de compensación.
- **Corrección:** registro independiente; cotejo de obligaciones, sujetos, condiciones contractuales, comisiones, interoperabilidad y transitorios antes de marcar verificado.
- **Fuente:** [DOF, edición 02/12/2026](https://dof.gob.mx/index.php?day=02&edicion=MAT&month=12&year=2026).
- **Límite:** publicación corroborada, texto íntegro no recuperado para certificar plazos.

#### JUR-012 — Alta — Acuerdo SHCP de sectores estratégicos publicado

- **Ubicación:** `PAG-2026-001.despues`, `observaciones`, `PEN-PAG-001`.
- **Evidencia:** acuerdo 27/11/2026 en términos del art. 13 de la Ley de Economía Digital para Pagos Digitales y Electrónicos; no corresponde tratarlo como futura publicación desconocida.
- **Corrección:** dar de alta, vincular con ley y verificar contenido íntegro; separar sectores de entrada en vigor de obligaciones específicas.
- **Fuente:** [SIDOF](https://sidof.segob.gob.mx/notas/5805731).

### 2.4 Laboral y seguridad social

| ID | Severidad | Ubicación | Evidencia | Corrección |
|---|---|---|---|---|
| JUR-013 | Media | `LAB-2026-001.articulos` | Reforma constitucional modifica fr. IV y XI del apartado A del art. 123; ficha sólo IV. | Incorporar ambas. |
| JUR-014 | Media | `data/parametros.json` | Falta parámetro de horas extraordinarias 2029: 11 horas semanales. | Completar secuencia. |
| JUR-015 | Alta | `LAB-2026-002.aplicabilidad` | Registro electrónico tiene ámbito y excepciones sujetos a disposiciones STPS. | Distinguir del régimen general de jornada. |
| JUR-016 | Media | `NOM-2025-001`, parámetros salariales 2026 | Resolución CONASAMI oficial recuperada para resolver conflicto de fuentes. | Cotejar parámetros y resolver conflicto (véase 3.1). |

Fuentes: [reforma constitucional art. 123](https://dof.gob.mx/nota_detalle_popup.php?codigo=5781417) (JUR-013); [reforma LFT](https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537) (JUR-014, 015); [resolución CONASAMI](https://dof.gob.mx/nota_detalle_popup.php?codigo=5775534) (JUR-016).

Calendario gradual corroborado en el informe original (transitorios Segundo y Cuarto de reforma LFT 01/05/2026):

| Año | Jornada máxima ordinaria semanal | Límite art. 66 |
|---|---:|---:|
| 2026 | 48 | 9 |
| 2027 | 46 | 9 |
| 2028 | 44 | 10 |
| 2029 | 42 | 11 |
| 2030 | 40 | 12 |

El límite del art. 66 debe interpretarse con demás reglas de tiempo extraordinario. También se reportó corroboración de sanción de 250 a 5,000 UMA, art. 994 fr. IV Bis, por incumplimiento del art. 132 fr. XXXIV para empleadores obligados. Fuente: [reforma LFT](https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537).

### 2.5 Normas de información financiera

#### JUR-017 — Media — NIIF 19

- **Ubicación:** `CNT-2024-002`.
- **Evidencia:** emisión 09/05/2024, periodos anuales iniciados desde 01/01/2027, aplicación anticipada permitida.
- **Corrección:** fuente directa de norma, separar modificaciones posteriores y preservar elegibilidad de subsidiarias.
- **Fuente:** [IFRS Foundation NIIF 19](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-19-subsidiaries-without-public-accountability-disclosures/).

#### JUR-018 — Media — NIF B-1 y B-3

- **Ubicación:** `CNT-2025-004`.
- **Evidencia:** carta de promulgación CINIF 18/12/2025; ambas normas con aplicación ordinaria 01/01/2028 y anticipada 2027.
- **Corrección:** incorporar fecha y fuente; clasificar 2027 como aplicación anticipada, no obligación general; verificar requisitos de aplicación conjunta en texto definitivo.
- **Fuente:** [carta de promulgación CINIF](https://www.cinif.org.mx/uploads/NIF_2026_Carta_PROMULGACION.pdf).

## 3. Ocho registros que requieren revisión

| Registro | Resultado original | Acción |
|---|---|---|
| FIS-2027-002 | Confirmación parcial | Umbrales RESICO, tabla anual, intereses; completar artículos. |
| FIS-2027-003 | Confirmación sustantiva | Separar tres fechas de desintegración. |
| FIS-2027-005 | Publicación confirmada | No certificar vigencias y cuotas sin decreto íntegro. |
| PLD-2026-002 | No verificado | Leer reglamento y transitorios completos. |
| RET-2020-001 | Confirmación parcial | Existe decreto; cotejar columna oficial 2027. |
| CNT-2024-002 | Confirmación sustantiva | Fuente IFRS; distinguir modificaciones posteriores. |
| CNT-2025-004 | Confirmación sustantiva | Fuente, promulgación y fechas. |
| NOM-2025-001 | Confirmación parcial | Cotejar cifras y resolver conflictos CONASAMI. |

Fuentes adicionales: [Ley Federal de Derechos, publicación 13/11/2026](https://sidof.segob.gob.mx/notas/5803759); [decreto CEAV 16/12/2020](https://sidof.segob.gob.mx/notas/docFuente/5607729). No confundir tabla definitiva art. 168 con tabla transitoria 2027. No cambiar masivamente registros a `verificada` sin comprobar las afirmaciones restantes.

### 3.1 Ampliación del cotejo reportada

| Parámetro | Valor corroborado en auditoría | Fundamento |
|---|---:|---|
| Recargos parcialidades hasta 12 meses | 1.42% mensual | LIF 2027 art. 11 fr. II |
| Recargos parcialidades más de 12 hasta 24 meses | 1.63% mensual | LIF 2027 art. 11 fr. II |
| Recargos parcialidades mayores de 24 meses y pago diferido | 1.97% mensual | LIF 2027 art. 11 fr. II |
| Salario mínimo general 2026 | $315.04 diarios | CONASAMI |
| Salario mínimo ZLFN 2026 | $440.87 diarios | CONASAMI |

Las tasas de parcialidades incluyen actualización prevista en LIF; salarios corresponden exclusivamente a 2026. Fuentes: [LIF 2027](https://www.diputados.gob.mx/LeyesBiblio/pdf/LIF_2027.pdf), [CONASAMI](https://dof.gob.mx/nota_detalle_popup.php?codigo=5775534).

- Circular 10/2026: transitorias, vigencia día hábil bancario siguiente y cumplimiento 14/12/2026. [Fuente Banxico](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/circular-3-2012/%7B00CCCF12-909C-D2F7-D9A6-80162EAAAD19%7D.pdf).
- NIIF 18: periodos anuales iniciados desde 01/01/2027 y aplicación anticipada. [IFRS Foundation](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/).
- NIIF PYMES, tercera edición: misma fecha y aplicación anticipada. [Comunicado IASB](https://www.ifrs.org/news-and-events/news/2025/02/iasb-issues-major-update-smes-accounting-standard/).

## 4. Cola de investigación: `data/pendientes.json`

| ID | Materia | Resultado |
|---|---|---|
| PEN-FIS-001 | RMF 2027 | No verificada |
| PEN-FIS-002 | Reforma integral LISR | Parcialmente resuelto |
| PEN-FIS-003 | CFF, IVA e IEPS | Investigación específica |
| PEN-NOM-001 | Salario mínimo 2027 | No verificado |
| PEN-NOM-002 | UMA 2027 | No verificada |
| PEN-NOM-003 | Tarifas ISR y subsidio empleo | No verificados |
| PEN-NOM-004 | UMI e INFONAVIT | No verificado |
| PEN-LAB-001 | Disposiciones STPS | No verificadas |
| PEN-SEG-001 | Cuotas CEAV 2027 | Decreto publicado; tabla pendiente |
| PEN-PAG-001 | Sectores estratégicos SHCP | Publicación confirmada |
| PEN-PAG-002 | QR y homologación aplicaciones | Disposiciones específicas no verificadas |
| PEN-PAG-003 | Redes medios disposición | Publicación confirmada |
| PEN-FIN-001 | IFPE, transmisores y remesas | Investigación sectorial |
| PEN-FIN-002 | Activos virtuales | Nueva regulación no verificada |
| PEN-PLD-001 | Formatos avisos | No verificados integralmente |
| PEN-USF-001 | CONDUSEF y PROFECO | No verificado |
| PEN-DAT-001 | Protección datos | Investigación específica |
| PEN-ECO-001 | Inversión extranjera | No verificada |
| PEN-EST-001 | Contribuciones estatales | No verificadas |
| PEN-ADU-001 | Reforma aduanera | Publicación confirmada |
| PEN-JUR-001 | Jurisprudencias | Investigación específica |
| PEN-INT-001 | Fiscalidad internacional | Investigación específica |
| PEN-CNT-001 | Mejoras NIF 2027 | Etapa de auscultación localizada |

### 4.1 Publicaciones confirmadas en el informe previo

| Disposición | Publicación | Fuente |
|---|---|---|
| Sectores estratégicos SHCP | 27/11/2026 | [SIDOF](https://sidof.segob.gob.mx/notas/5805731) |
| Redes de medios de disposición | 02/12/2026 | [DOF](https://dof.gob.mx/index.php?day=02&edicion=MAT&month=12&year=2026) |
| Reforma Ley Aduanera | 23/10/2026 | [DOF](https://dof.gob.mx/index_113.php?day=23&month=10&year=2026) |
| Transición cuotas CEAV | 16/12/2020 | [SIDOF](https://sidof.segob.gob.mx/notas/docFuente/5607729) |

#### JUR-019 — Alta — Estado de publicaciones y análisis

- **Ubicación:** `data/pendientes.json`.
- **Evidencia:** la cola mezcla futuras publicaciones con normas existentes cuyo contenido falta estudiar; véase tabla anterior.
- **Corrección:** estados independientes de publicación localizada y disposición completamente analizada.
- **Fuentes:** URLs de la tabla 4.1.

### 4.2 PLD

#### JUR-020 — Alta — Distinguir plazos de reglas y formatos

- **Ubicación:** `PLD-2026-002`, `PLD-2026-003`, `PEN-PLD-001`.
- **Evidencia:** publicación identificada del reglamento LFPIORPI 27/03/2026 y modificación reglas generales 07/08/2026. No se verificaron íntegramente todos los transitorios; no confundir implementación de obligaciones con formatos de avisos.
- **Corrección:** identificar obligación, fundamento, transitorio, publicación de formatos y fecha aplicable por supuesto.
- **Fuentes:** [Reglamento](https://sidof.segob.gob.mx/notas/5783547), [Reglas](https://dof.gob.mx/nota_detalle_popup.php?codigo=5795797).

### 4.3 Figuras regulatorias

#### JUR-021 — Alta — Riesgo de extrapolación entre figuras

- **Ubicación:** `data/perfiles.json`, aplicabilidad de `data/reformas.json`, lógica `js/calc.js`.
- **Evidencia:** perfiles diferenciados, pero falta una determinación sistemática de obligación directa frente a exposición económica. No se demostró que todas las fichas atribuyan obligaciones indebidamente.
- **Corrección:** valores `directa`, `indirecta_contractual`, `condicionada`, `no_aplicable`, `no_determinada`; perfil genérico no sustituye requisitos legales.
- **Fuentes:** [LGOAAC art. 95 Bis](https://www.diputados.gob.mx/LeyesBiblio/pdf/LGOAAC.pdf), [LRITF art. 58](https://www.diputados.gob.mx/LeyesBiblio/pdf/LRITF.pdf), regímenes sectoriales PLD distintos del de actividades vulnerables.

| Figura | Condición a comprobar |
|---|---|
| IFPE | Autorización y régimen LRITF |
| Transmisor de dinero | Registro y régimen LGOAAC |
| Participante SPEI | Carácter y servicios autorizados |
| Participante indirecto SPEI | Condiciones de participación indirecta |
| Agregador | Actividades y relaciones en redes de medios de disposición |
| Adquirente | Carácter específico en red |
| Cámara de compensación | Régimen de organización y operación |
| Actividad vulnerable | Supuesto legal LFPIORPI |
| Proveedor tecnológico | Obligación propia o contractual; no presumir autorización financiera |

### 4.4 Cobertura

Veinte registros no cubren suficientemente IMSS, INFONAVIT, transmisores, IFPE, CONDUSEF, protección de datos y contribuciones estatales. Una cola de investigación no equivale a investigación concluida.

## 5. Auditoría técnica

### 5.1 Resultados de pruebas reportados en la auditoría original

Node.js 22.16: 21 pruebas superadas, 0 fallos lógicos detectados por la suite y 1 prueba bloqueada por falta de Ajv. La prueba bloqueada no constituye fallo funcional confirmado, pero impide certificar el resultado integral. Escenarios adicionales identificaron defectos que la batería existente no detectó. Superar la suite no garantiza la corrección de todas las fórmulas ni supuestos legales.

## 6. Simuladores — `js/calc.js`

### 6.1 Capítulo X LISR

#### TEC-001 — Crítica — Pérdida previa transformada en base positiva sin resolver aplicabilidad

- **Ubicación:** `js/calc.js`, líneas 97–117.
- **Evidencia reportada:** `const util0 = Math.max(0, I - D);` elimina el signo de la pérdida previa. Escenario: ingresos $100,000,000, deducciones $110,000,000, diferencia original −$10,000,000; deducciones admitidas por simulador $96,670,000; base resultante $3,330,000. El código aplica mecanismo sin determinar suficientemente supuesto art. 78-A.
- **Corrección:** conservar resultado con signo; comprobar aplicabilidad; distinguir escenarios interpretativos y no presentar el resultado como determinación fiscal concluyente.
- **Fuente:** [LISR art. 78-A y correlativos](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758). Vinculado con JUR-001.

#### TEC-002 — Alta — Resultado fiscal incompleto

- **Ubicación:** `js/calc.js`, función del Capítulo X.
- **Evidencia:** no incorpora PTU pagada ni comprueba exhaustivamente condiciones de amortización de pérdidas. El nombre del resultado puede interpretarse como determinación completa pese a advertencias.
- **Corrección:** agregar variables correspondientes o denominar resultado «base fiscal simplificada antes de PTU y otros ajustes aplicables».
- **Fuente:** [LISR art. 9](https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf), y [Capítulo X](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

### 6.2 Coeficiente de utilidad 2027

| ID | Severidad | Ubicación | Evidencia | Corrección |
|---|---|---|---|---|
| TEC-003 | Alta | `js/calc.js`, línea 94; `data/parametros.json` | Factores duplicados en código y JSON; riesgo de divergencia. | Una sola fuente de verdad. |
| TEC-004 | Media | `js/calc.js`, líneas 119–131 | Distinguir coeficiente matemático y fiscal, precisión y redondeo. | Documentar e implementar precisión aplicable. |
| TEC-005 | Media | `js/simuladores.js`, líneas 83–88 | Interfaz menciona disminución de pérdidas sin cálculo completo de pagos provisionales. | Aclarar alcance. |

Los factores 1.0658 y 2.6162 coinciden con la fuente cotejada según informe previo; el problema es su implementación y mantenimiento. Fuente: [Segundo transitorio, fr. I, reforma LISR](https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758).

### 6.3 Jornada laboral

Fórmula de costo equivalente por reposición de capacidad correcta bajo los supuestos declarados. Escenario de 25 trabajadores, $18,000 de sueldo mensual promedio, jornada previa 48 h y nueva 46 h: 50 horas semanales a reponer, 1.0869565 trabajadores equivalentes adicionales, $19,565.22 mensuales y $234,782.61 anuales. Cálculo: trabajadores × (horas previas − 46, mínimo cero) / 46 × sueldo × 12. No es obligación de contratar y excluye cuotas y prestaciones.

#### TEC-006 — Media — Campos vacíos tratados como cero

- **Ubicación:** `js/calc.js`, función `simJornada` y función de conversión numérica.
- **Evidencia:** una entrada vacía puede convertirse en cero, sin diferenciar ausencia de información.
- **Corrección:** validación de campos obligatorios, límites razonables, números finitos y errores visibles.
- **Naturaleza:** técnica; no corresponde a una tasa legal.

### 6.4 Cesantía en edad avanzada y vejez

#### TEC-007 — Alta — Año de cálculo incorrecto

- **Ubicación:** `js/calc.js`, líneas 133–150.
- **Evidencia:** el código usa factores de 2026 para ese año y de 2027 para cualquier otro. En escenario 2029 devolvió 8.603% utilizando tabla implementada de 2027, según prueba reportada.
- **Corrección:** tabla explícita por ejercicio; rechazar años no soportados; añadir tablas sólo tras verificar fuente oficial.
- **Fuente contextual:** [decreto 16/12/2020](https://sidof.segob.gob.mx/notas/docFuente/5607729). El defecto de selección no depende de que la tasa sea correcta.

#### TEC-008 — Alta — Rangos expresados en unidades distintas

- **Ubicación:** `js/calc.js`, líneas 133–150; `data/parametros.json`; descripción del simulador.
- **Evidencia:** tramos combinan salario mínimo y UMA; faltan verificaciones de límites inferiores y superiores, redondeo y fronteras. La interfaz debe precisar unidades.
- **Corrección:** intervalos explícitos, pruebas en cada frontera y cotejo de tabla 2027 completa contra Segundo transitorio.
- **Fuente:** [decreto de pensiones 16/12/2020](https://sidof.segob.gob.mx/notas/docFuente/5607729).
- **Limitación jurídica:** no se completó cotejo visual de todas las tasas de 2027; no se certifica la tabla de Claude. Mantener simulador pendiente de validación.

## 7. Riesgo, urgencia y aplicabilidad

### 7.1 Hallazgos reproducibles reportados

| ID | Severidad | Archivo/ubicación | Evidencia | Corrección |
|---|---|---|---|---|
| TEC-009 | Alta | `js/calc.js`, líneas 36–50 | Registros `requiere_revision` pueden generar puntuaciones numéricas. | Distinguir riesgo estimado de sustentado jurídicamente. |
| TEC-010 | Alta | `js/calc.js`, líneas 36–50 | Desactivar un supuesto puede reducir riesgo aunque exista otra condición aplicable. | Evaluar condiciones individualmente por obligación y perfil. |
| TEC-011 | Alta | `js/calc.js`, cálculo de aplicabilidad | Combinar perfiles conocidos y desconocidos puede ocultar incertidumbre. | Resultados por perfil; conservar estado indeterminado. |
| TEC-012 | Media | `js/calc.js`, fórmula riesgo | Escala anunciada llega a 25, combinación implementada máximo 20. | Homologar escala, fórmula y clasificación. |
| TEC-013 | Alta | `js/calc.js`, líneas 53–65 | Fechas vencidas dejan de generar alerta de proximidad sin distinguir atención de obligación. | Estados vencido, cumplido, cumplimiento no comprobado. |
| TEC-014 | Media | `js/calc.js`, líneas 17–24 | Fecha no verificada puede intervenir en clasificación temporal. | Separar fechas oficiales, estimadas e indeterminadas. |

Severidades técnicas propias del monitor; no corresponden a escala regulatoria oficial.

### 7.2 Recomendación metodológica (no nuevo hallazgo con ID)

Separar: 1) existencia y verificación de disposición jurídica, 2) aplicabilidad al sujeto, 3) exposición e impacto, 4) cumplimiento, 5) riesgo residual. La puntuación actual aproxima exposición regulatoria y no conoce los controles internos de una organización. Se recomienda llamarla «Índice de exposición regulatoria».

## 8. Calendario, ICS, CSV y checklist

| ID | Severidad | Archivo/ubicación | Evidencia | Corrección |
|---|---|---|---|---|
| TEC-015 | Alta | `js/app.js`, líneas 126–144 | Checklist actualiza almacenamiento pero filas usadas por exportación pueden conservar estado previo hasta renderizar. | Actualizar modelo antes de CSV/JSON. |
| TEC-016 | Media | `js/calc.js`, exportador ICS | Genera 32 eventos; algunos omiten condiciones jurídicas de aplicabilidad. | Agregar sujeto, supuesto y transitorio a descripción. |
| TEC-017 | Media | `js/calc.js`, plegado ICS | Plegado usa unidades de texto JS en vez de octetos UTF-8; líneas de 76 octetos. | Plegado conforme iCalendar. |
| TEC-018 | Baja | `js/calc.js`, `DTSTAMP` | Fecha fija asociada al corte normativo. | Momento efectivo de generación del archivo. |
| TEC-019 | Media | `js/calendario.js`, exportación | ICS base completa verificada mientras CSV puede responder a filtros. | Aclarar alcance o proporcionar ambas opciones. |
| TEC-020 | Media | `js/calc.js`, líneas 189–193 | Campo `=1+1` conserva prefijo de fórmula en CSV. | Neutralizar fórmulas. |

### 8.1 Referencias técnicas

- TEC-017: [RFC 5545 §3.1](https://www.rfc-editor.org/rfc/rfc5545#section-3.1) recomienda hasta 75 octetos por línea, sin salto. No es obligación fiscal mexicana.
- TEC-020: [OWASP CSV Injection](https://community.owasp.org/attacks/CSV_Injection). No se identificó explotación activa en datos actuales; proteger frente a modificaciones o entradas no confiables.

## 9. Esquemas JSON y validador

La validación estructural y relaciones entre registros no prueban que todas las afirmaciones normativas coincidan con legislación. Un enlace oficial tampoco demuestra cotejo completo.

| ID | Severidad | Ubicación | Evidencia | Corrección |
|---|---|---|---|---|
| DAT-001 | Alta | `scripts/validate-data.mjs`, líneas 63–87 | Registro puede permanecer verificado con elementos pendientes. | Verificación por campo. |
| DAT-002 | Alta | `schemas/reformas.schema.json` | No exige evidencia individual de cada afirmación sustantiva. | Referencias por plazo, parámetro y sanción. |
| DAT-003 | Alta | `scripts/validate-data.mjs`, fuentes | Clasificación oficial depende de metadatos y URL válida; identidad del dominio insuficientemente comprobada. | Validar dominio emisor. |
| DAT-004 | Media | `schemas/otros.schema.json` | Campos con estructuras permisivas. | Restringir tipos y unidades. |
| DAT-005 | Media | `scripts/validate-data.mjs`, líneas 92–102 | Faltan comprobaciones completas de historial, duplicidad de aplicabilidad y consistencia temporal. | Incorporarlas. |
| DAT-006 | Media | `schemas/` | Fechas requieren validación semántica además de formato. | Verificar fechas reales y consistencia. |
| DAT-007 | Alta | `tests/`, pruebas de parámetros | Comparar JSON contra constantes esperadas no prueba que simulador use parámetros. | Probar vinculación efectiva y fuente única. |

### 9.2 Ejemplo de trazabilidad sugerido (no modificación efectuada)

```json
{
  "id": "PARAMETRO-001",
  "valor": null,
  "unidad": "porcentaje",
  "estado_verificacion": "pendiente",
  "evidencia": {
    "fuente_id": null,
    "url_oficial": null,
    "articulo": null,
    "fraccion": null,
    "transitorio": null,
    "pagina": null,
    "fecha_cotejo": null
  },
  "vigencia": { "desde": null, "hasta": null }
}
```

Rechazar parámetros obligatorios verificados sin evidencia suficiente. Separar clasificación oficial de disponibilidad y resultado de cotejo.

## 10. Seguridad y protección

### 10.1 Evaluación general

Buenas bases de inserción de contenido mediante nodos de texto y construcción DOM. No se identificó XSS explotable confirmado en flujos revisados; no se realizó prueba dinámica de penetración completa.

| ID | Severidad | Archivo | Evidencia | Corrección |
|---|---|---|---|---|
| SEG-001 | Media | `js/util.js`, `safeUrl` | Admite esquemas o referencias adicionales a HTTPS, `blob:` y anclas. | Separar fuentes oficiales, enlaces internos y descargas. |
| SEG-002 | Media | `js/util.js` | HTTPS puede pertenecer a dominio no oficial/engañoso. | Validar hostname exacto y evitar credenciales embebidas. |
| SEG-003 | Media | `js/util.js`, constructor elementos | Conviene restringir atributos de eventos y sensibles si provienen de datos externos; sin flujo explotable demostrado. | Restringir atributos. |
| SEG-004 | Media | `js/app.js`, `js/simuladores.js` | Algunos datos persisten localmente pese a descripción de almacenamiento opcional. | Homologar persistencia con opción de usuario. |
| SEG-005 | Media | `scripts/validate-data.mjs`, privacidad | Escaneo no cubre todos los archivos publicables. | Ampliar alcance. |
| SEG-006 | Baja | `index.html`, configuración | Recomendación de endurecimiento, no vulnerabilidad comprobada. | CSP compatible con arquitectura. |

#### SEG-007 — Alta — Persistencia de datos

- **Ubicación:** `js/app.js`, `js/simuladores.js`, almacenamiento local y preferencias (el informe no especificó líneas).
- **Evidencia:** recordar datos no está homologado con persistencia de valores de simuladores, selecciones, checklist y preferencias visuales. Desactivar recordar información no implica necesariamente eliminar valores ya guardados. Riesgo en equipos compartidos.
- **Corrección:** política única, autorización para conservar datos económicos y eliminación correspondiente al desactivar; preferencias visuales separables.

### 10.3 `js/proteccion.js`

| ID | Severidad | Ubicación | Evidencia | Corrección/recomendación |
|---|---|---|---|---|
| PRO-001 | Alta | `js/proteccion.js`; arquitectura GitHub Pages | Aplicación estática entrega código al navegador; protección JS no proporciona confidencialidad. | No atribuir capacidad de confidencialidad; asumir código cliente accesible. |
| PRO-002 | Media | `js/proteccion.js`, comprobación hostname | Admite genéricamente dominios terminados `.github.io`, no un único dominio autorizado. | Revisar alcance de comprobación; si se requiere, restringir a dominio exacto. |
| PRO-003 | Media | `js/proteccion.js`, eventos de copia, selección y atajos | Pueden interferir con consulta legítima y accesibilidad. | Revisar compatibilidad y preservar funciones legítimas. |
| PRO-004 | Baja | `js/proteccion.js`, avisos de derechos | Declaración jurídica no equivale a control de acceso. | Conservar avisos de autoría; distinguirlos de protección técnica. |

Conservar avisos y condiciones de uso decididos por titular. Acceso técnico a código y datos no concede automáticamente derechos de reproducción, distribución o reutilización. La auditoría estaba autorizada expresamente. No modificar protección ni reconstruir aplicación por el mero hecho de auditarla.

## 11. Pruebas, dependencias y reproducibilidad

| Control | Resultado reportado originalmente |
|---|---|
| Unitarias cálculo | 21 superadas |
| Validación integral Ajv | Bloqueada por dependencia no disponible |
| Casos frontera adicionales | Identificaron defectos |
| Navegador dinámico | No certificado |
| Accesibilidad automatizada | No certificada |
| Construcción standalone | No certificada independientemente |
| Despliegue GitHub Pages | No realizado |
| ZIP original | Conservado |

| ID | Severidad | Archivo | Evidencia/limitación | Corrección |
|---|---|---|---|---|
| QA-001 | Alta | `package.json`, `tests/` | Suite no cubre casos frontera y supuestos combinados que revelaron defectos. | Ampliar pruebas: pérdidas, años no soportados, supuestos combinados. |
| QA-002 | Media | Raíz proyecto | Falta archivo de bloqueo de dependencias. | Incorporar `package-lock.json` para reproducibilidad. |
| QA-003 | Alta | `docs/qa-report.md` | Necesidad de distinguir lo declarado de lo efectivamente reproducido. | Separar unitarias, inspecciones manuales, navegador y resultados reproducidos. |
| QA-004 | Media | `.github/workflows/` | Ejecución real de CI no verificada. | Ejecutar/verificar y documentar artefacto generado. |
| QA-005 | Media | `README.md`, `scripts/build-standalone.mjs` | Instrucciones de publicación modular y standalone requieren homologación. | Homologar ambas rutas. |

### Batería mínima adicional recomendada

| Grupo | Casos indispensables |
|---|---|
| Capítulo X | Umbral exacto, superior e inferior; pérdidas; PTU; excepciones parciales |
| Coeficiente | Ambos factores, entradas inválidas, precisión |
| Jornada | 40, 46, 48 horas; vacíos; negativos |
| CEAV | Límites de cada rango, años no soportados, unidades |
| Riesgo | Perfiles simultáneos y supuestos contradictorios |
| Urgencia | Vencidas, cumplidas, futuras, indeterminadas |
| CSV | Fórmulas, comillas, saltos de línea, Unicode |
| ICS | UTF-8, plegado, duplicidad, fechas |
| Privacidad | Activación, desactivación, eliminación |
| Navegador | Navegación, filtros, exportación, accesibilidad, móvil |
| Validador | Datos incompletos, fuentes incorrectas, fechas imposibles |
| Publicación | Carga modular, rutas relativas, standalone |

## 12. Auditoría funcional contra prompt maestro v0.1

### 12.1 Criterios de aceptación de sección 11 — evaluación original

| Criterio | Evaluación |
|---|---|
| Ausencia de información empresarial interna | Parcialmente comprobado |
| Fundamentos jurídicos sustentados | No cumple |
| Fechas, tasas y parámetros verificables | Cumplimiento parcial |
| Arquitectura, navegación y filtros | Implementados; falta prueba dinámica |
| Reevaluación interactiva de riesgos | Implementada con defectos |
| Calendario de obligaciones verificadas | Cumplimiento parcial |
| Simuladores y pruebas matemáticas | Implementados con defectos |
| Validación de datos y esquemas | No certificada integralmente |
| Ausencia de errores críticos en consola | No verificado |
| Compatibilidad móvil y GitHub Pages | No verificada dinámicamente |
| Accesibilidad | No certificada |
| Fuentes, limitaciones y trazabilidad | Cumplimiento parcial |
| Cobertura integral de materias | No cumple todavía |

No procede aprobar definitivamente criterios que exigen pruebas dinámicas revisados sólo estáticamente. Esta tabla conserva la evaluación original; no sustituye el texto de la sección 11 del prompt maestro. No se asignaron IDs adicionales en el informe previo.

### 12.2 Los 15 módulos

| Módulo | Estado |
|---|---|
| Dashboard ejecutivo | Implementado |
| Biblioteca fiscal | Implementada; cobertura parcial |
| Seguridad social | Cobertura insuficiente |
| Laboral y nómina | Implementado parcialmente |
| Sector financiero | Cobertura insuficiente |
| Medios de pago | Implementado; requiere actualización |
| Cumplimiento | Parcial |
| Contabilidad | Parcial |
| Calendario | Implementado; requiere correcciones |
| Matriz de riesgos | Implementada; requiere remediación |
| Comparativo 2026 vs. 2027 | Implementado para registros disponibles |
| Simuladores | Implementados; requieren remediación |
| Checklist | Implementado; defecto sincronización |
| Biblioteca jurídica | Implementada; requiere trazabilidad |
| Historial | Estructura disponible |

No todos los módulos requieren páginas independientes. Conservar arquitectura si permite acceso a materias y cobertura solicitada.

### 12.3 Aspectos a conservar

Separación JS/JSON, IDs únicos, perfiles genéricos, clasificación de normas verificadas/pendientes, calendario, simuladores independientes, esquemas, documentación, historial y capacidad standalone. No existe justificación técnica para desechar v0.1.0.

## 13. Plan de remediación v0.2.0

Conservar versión original congelada. Corregir hallazgos sobre arquitectura existente sin cambios visuales innecesarios.

| Bloque | Alcance |
|---|---|
| A — Integridad jurídica | Aplicabilidad Capítulo X, excepciones, fuentes, plazos, estados; incorporar publicaciones localizadas. |
| B — Simuladores | Capítulo X, CEAV, entradas, parámetros únicos, casos frontera. |
| C — Matriz de riesgos | Separar aplicabilidad, exposición, incertidumbre, urgencia, cumplimiento. |
| D — Datos y validación | Trazabilidad por campo, restricciones semánticas, parámetros únicos. |
| E — Exportación y seguridad | Checklist, CSV, ICS, URL, almacenamiento local. |
| F — Cobertura | Investigación pendiente, sobre todo financiera, PLD, IMSS e INFONAVIT. |
| G — Evaluación independiente | Repetir batería, pruebas navegador y sección 11. |

### 13.1 Criterios de liberación recomendados (calidad, no obligación legal)

| Criterio | Mínimo |
|---|---|
| Críticos abiertos | 0 |
| Altos abiertos | 0 |
| Parámetros verificados sin evidencia | 0 |
| Obligaciones indebidamente extrapoladas | 0 |
| Pruebas cálculo | 100% |
| Regresión | 100% |
| Validación esquemas | 100% |
| Información privada | 0 |
| Navegador | Aprobado |
| Trazabilidad oficial | 100% de afirmaciones verificadas |

No es necesario concluir todas las investigaciones futuras para publicar un observatorio; sí identificar pendientes claramente y evitar resultados jurídicos o matemáticos incorrectos en módulos activos.

## 14. Orden de remediación para Claude (incluida para contexto)

Autor y titular: Héctor I. Hernández C. Utilizar exclusivamente expediente original `monitor-regulatorio-mexico-v0.1.0.zip` e informe de auditoría independiente de ChatGPT como base de desarrollo. Remediar hallazgos jurídicos, fiscales, técnicos, funcionales, seguridad y calidad, preservando arquitectura, identidad visual, autoría y funcionalidades.

1. Conservar íntegra v0.1.0.
2. No reconstruir desde cero.
3. No eliminar funciones para resolver errores.
4. Atender individualmente todos los hallazgos de auditoría.
5. No inventar artículos, tasas, fechas, sanciones, transitorios ni circulares.
6. Cotejar afirmaciones jurídicas contra fuentes oficiales primarias.
7. No cambiar pendientes a verificados sin evidencia suficiente.
8. Distinguir obligaciones directas, indirectas, contractuales y condicionadas por figura.
9. Centralizar parámetros de simuladores.
10. Pruebas frontera y regresión.
11. Excluir nombres e información privada de empresas reales relacionadas con autor.
12. Conservar avisos de autoría y derechos; no atribuir confidencialidad a protección JS.
13. No publicar en GitHub sin autorización expresa del titular.

Entregables: ZIP candidato v0.2.0; CHANGELOG; matriz de atención por ID original; evidencia oficial de cada corrección jurídica; reportes unitarios, integración, navegador, regresión, seguridad y privacidad; matriz sección 11; dependencias bloqueadas; SHA-256; lista expresa de hallazgos no resueltos y motivos. No declarar corregido sin evidencia de modificación y validación. Segunda auditoría independiente antes de publicación definitiva.

## 15. Dictamen final y limitaciones originales

**Remediación requerida.** Conservar arquitectura, diseño y estructura; ampliar/corregir investigación; remediar simuladores y matriz de riesgos; fortalecer seguridad y privacidad. Publicación definitiva no autorizada mediante auditoría.

- No se cotejó íntegramente cada afirmación de los 20 registros contra la totalidad de fuentes.
- Fuentes y transitorios pendientes de recuperación o lectura completa, particularmente PLD y seguridad social.
- No se certificaron todas las tasas de CEAV 2027.
- Falta de Ajv impidió validación integral de esquemas.
- No se certificó dinámicamente navegador, accesibilidad ni despliegue.
- No se asignó calificación global por insuficiencia de alcance verificado.
- No se modificó, reconstruyó ni publicó proyecto.

**Intervención:** titular autoriza remediación y comparte informe; Claude ejecuta correcciones y entrega v0.2.0 candidata; ChatGPT realiza segunda auditoría y regresión; Gemini no requerido en esta etapa.

## Anexo A. Control de IDs para la matriz de Claude

Los siguientes son los IDs de la auditoría original. No confundir los identificadores PEN/FIS/PAG/etc. de los datos con IDs de hallazgo. Los puntos corroborados, recomendaciones de diseño y pruebas bloqueadas no equivalen a defectos confirmados. Registrar por ID el estado aceptado, no aceptado con evidencia, parcialmente atendido, corregido y probado, o pendiente según corresponda. Esta clasificación de seguimiento es sugerida para la entrega de Claude, no un resultado nuevo de auditoría.

| Familia | Rango | Cantidad |
|---|---|---:|
| Jurídica | JUR-001 a JUR-021 | 21 |
| Técnica | TEC-001 a TEC-020 | 20 |
| Datos | DAT-001 a DAT-007 | 7 |
| Seguridad | SEG-001 a SEG-007 | 7 |
| Protección | PRO-001 a PRO-004 | 4 |
| Calidad | QA-001 a QA-005 | 5 |
| Total | | 64 |

**Nota sobre evidencia:** los hallazgos técnicos se sustentan en el código y resultados reportados en la auditoría original, no en una disposición jurídica salvo donde se indica. Las referencias oficiales en los hallazgos jurídicos son las citadas originalmente; no se ha repetido su consulta al generar este archivo. Las precisiones de presentación o correcciones explicadas en las tablas no agregan IDs ni cambian severidades. Las recomendaciones de endurecimiento y diseño deben evaluarse como tales. El informe no incluye logs crudos de las pruebas ni capturas de navegador; estos no estaban incluidos en la respuesta de auditoría y no se han fabricado.
