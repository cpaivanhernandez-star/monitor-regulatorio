# Monitor Regulatorio México 2027 — Auditoría independiente R2 y regresión

**Candidata:** v0.2.0 · **Autor:** Héctor I. Hernández C. · **Auditor:** ChatGPT (GPT-6.2) · **Corte:** 06/12/2026.

## 1. Dictamen de liberación

**NO LIBERAR COMO VERSIÓN DEFINITIVA. Remediación focalizada adicional requerida.** La candidata mejora materialmente la v0.1.0, pero no ratifico la declaración de cero críticos abiertos: JUR-011 permanece parcialmente atendido por destinatarios y condiciones de plazos. Persisten limitaciones legales, de cálculo y de validación. La indisponibilidad del registro npm impide certificar la batería completa y el artefacto standalone. No reconstruir el proyecto. Conservar la línea base y corregir solo lo documentado.

La decisión es una recomendación de auditoría; la autorización de publicación corresponde al titular. No se modificó el ZIP ni se publicó nada.

## 2. Custodia, metodología y reproducibilidad

- Expediente: `monitor-regulatorio-mexico-v0.2.0.zip`, 179,660 bytes. SHA-256 verificado antes de abrir y al cierre: `b4218b5dbab214e3ba67fb213fa6155cc4c49a2612522b0e461ec1b57925b872`. Coincidencia con valor autorizado; CRC correcto. Extracción en copia aislada temporal.
- Fuentes de comparación: informe R1, prompt maestro v0.1, matriz de hallazgos, evidencia jurídica, código, esquemas, pruebas, archivos de evidencia 01–08, no-resueltos y matriz sección 11. Los registros históricos de Claude se distinguen de la ejecución R2.
- Inspección estática y pruebas disponibles; fuentes primarias consultadas selectivamente por hallazgo. No constituye certificación exhaustiva de todos los artículos de 29 fichas ni dictamen profesional vinculante. Los hallazgos técnicos no requieren fuente jurídica si se sustentan en código; las referencias técnicas externas son identificadas.
- Node.js 22.16.0 / npm 10.9.2. Se ejecutó `npm ci --fetch-retries=0 --fetch-timeout=8000` (misma instalación, con límite de espera y sin reintentos por conectividad). No se sustituyeron dependencias ni alteró código.

| Comando | R2 efectivo | Evidencia aportada por Claude |
|---|---|---|
| npm ci | Bloqueado: EAI_AGAIN, resolución DNS registro npm | Instalación histórica |
| npm run validate | Bloqueado: módulo Ajv ausente | 01, validación satisfactoria histórica |
| npm test | 67 pruebas aprobadas, 3 entradas no cargaron/ejecutaron por dependencias; 70 entradas registradas, exit 1 | 03: 84 pruebas, 84 pass, 0 fail |
| npm run build:standalone | Bloqueado: esbuild ausente | 05 y QA: build y navegador históricos |
| Navegador, accesibilidad, CSP dinámica y GitHub | No reproducidos en R2 | 04–07; no despliegue real autorizado |
| npm audit | No reproducido | 08: sin vulnerabilidades en corrida histórica |

El total de 70 entradas Node no es comparable como denominador de las 84 pruebas históricas: archivos dependientes de Ajv/esbuild no pudieron cargarse. No se interpreta como 3 defectos lógicos ni como 84/84. Ver extractos al final. No se alteraron entradas.

## 3. Matriz de atención individual de los 64 IDs originales

Claude declara 56 corregidos y probados, 1 corroborado y 7 parciales. Clasificación independiente: **36 confirmaciones en el alcance comprobado**, **1 corroborado**, **21 parciales o no cerrados**, **6 no certificables integralmente**. C no significa que se haya ejecutado Ajv, navegador o build, sino que la evidencia independiente disponible permite confirmar la modificación en el alcance descrito. Las limitaciones transversales de QA permanecen. Se conserva severidad original (— para control corroborado); no se renumeran ni duplican defectos previos. Cada ID se contrasta con la modificación y validación declaradas en la matriz candidata. Las fuentes S1–S20 se desarrollan en sección 8.

| Familia | C | B | P | N | Total |
|---|---:|---:|---:|---:|---:|
| JUR | 14 | 1 | 6 | 0 | 21 |
| TEC | 13 | 0 | 6 | 1 | 20 |
| DAT | 1 | 0 | 4 | 2 | 7 |
| SEG | 5 | 0 | 1 | 1 | 7 |
| PRO | 2 | 0 | 1 | 1 | 4 |
| QA | 1 | 0 | 3 | 1 | 5 |
| Total | 36 | 1 | 21 | 6 | 64 |

### 3.1. JUR

#### JUR-001 — Crítica

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Simulador evalúa por separado residencia, Título II, umbral "superiores a" y causal del art. 78-E. Ante la cuestión de "determinen utilidad fiscal", muestra escenario A (límite sobre el total) y B (solo con utilidad sin límites) y avisa cuando difieren. FIS-2027-001 declara la interpretación como elemento pendiente.
- **Validación declarada:** `calc.test`: "umbral de ingresos exacto…", "requisitos concurrentes…", "escenarios A y B difieren…"; navegador `capx_escenarios_difieren`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:147–208; FIS-2027-001. La prueba 100/110 mdp y los escenarios A/B se ejecutaron: se conserva el signo y se distingue no aplicación en B. El art. 78-A exige residencia, Título II, ingresos superiores al umbral y utilidad. La interpretación sigue abierta, correctamente advertida. No equivale a criterio vinculante. Véase S1. Mantener ambos escenarios hasta aclaración.

#### JUR-002 — —

- **Estado declarado por Claude:** Corroborado.
- **Remediación declarada:** Valores sin cambio (50 mdp; 0.9667; 0.99; 0.50; 1.0658; 2.6162). Se agregó localizador por parámetro y ahora el simulador los lee de `parametros.json` (TEC-003).
- **Validación declarada:** `calc.test`: "el simulador toma los factores de parametros.json".
- **Resultado R2 (B):** Corroborado.
- **Evidencia, alcance y acción:** P-LISR-*: 50 millones, 0.9667, 0.99, 0.50, 1.0658 y 2.6162 coinciden con arts. 78-A a 78-D y Segundo transitorio I (S1). Prueba de cambio de parámetro ejecutada. Sin cambio de valores.

#### JUR-003 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Casilla única sustituida por selector de causal. Nuevo parámetro `P-LISR-78E-CAUSALES` con efecto total, parcial (fr. V) o condicionado (frs. III, VI, VII).
- **Validación declarada:** `calc.test`: "causales del art. 78-E…"; navegador `capx_causal_total`, `capx_causal_parcial_aviso`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:147–208; P-LISR-78E-CAUSALES. Se comprueba selector y aviso de excepción parcial/condicionada, pero no cuantifica el beneficio parcial ni verifica sus condiciones; no debe ofrecerse un resultado indistinguible de uno definitivamente aplicable. Revisar fracciones VIII (operaciones propias de aseguradoras) y IX del art. 78-E, y bloquear cálculo definitivo cuando falte determinar causal o alcance (S1).

#### JUR-004 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** FIS-2027-003 con tres eventos: 01/01, 31/03 y 31/12/2027, cada uno con localizador del Segundo transitorio fr. V. Lo que el texto no precisa queda como pendiente.
- **Validación declarada:** Validador DAT-001/002; ICS los incluye (57 eventos).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** FIS-2027-003.P1–P3: 01/01, 31/03 y 31/12/2027; Segundo transitorio V (S1). P3 ya contiene actualización y referencia al impuesto de 2026; no adjudicar un ejercicio concreto a la frase tercer ejercicio inmediato anterior sin análisis. Se cotejaron fechas; ejecución de validador bloqueada.

#### JUR-005 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Nuevos FIS-2027-006 (RESICO PF, art. 113-E, tablas mensual y anual del 113-F), FIS-2027-007 (art. 206, 50 mdp) y FIS-2027-008 (art. 28 fr. XXXII, 20% de la utilidad fiscal ajustada). Parámetros con localizador. Se indica que el umbral no basta para la elegibilidad.
- **Validación declarada:** Validador (tipos por unidad, localizador); `datos.test`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** FIS-2027-006–008 y parámetros asociados: umbrales 5 y 50 millones, tasas RESICO PF y límite del 20% corroborados con S1. Correcta advertencia de requisitos adicionales. No interpretar los límites como elegibilidad automática ni el 20% como deducción de cualquier interés. Validación integral bloqueada.

#### JUR-006 — Alta

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** FIS-2027-009 (anticipos, arts. 25 y 27) y FIS-2027-010 (pagos al extranjero, arts. 27 fr. V, 147 fr. VII y 153). FIS-2027-002 se acotó a los artículos que no tienen ficha propia. FIS-2027-010 sigue en revisión: no se ubicó con certeza el párrafo reformado del art. 153.
- **Validación declarada:** Validador; `datos.test` regla 5/7. Remanente en `no-resueltos.md`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** FIS-2027-009/010. La fuente S1 identifica expresamente quinto párrafo del art. 153; el motivo del pendiente se supera. Retención al primero de exigibilidad, devengo o pago; conversión al momento de retención; art.147 VII remite al art.76 VI. La ficha debe conservar estos matices, no solo la conversión. Ver R2-001 por nueva ficha de anticipos.

#### JUR-007 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** FIS-2027-004: art. 11 fr. I (1.38% prórroga) y fr. II (1.42/1.63/1.97% parcialidades y diferido), art. 24 (0.68%), Primero transitorio. Parámetros de recargos separados de mora.
- **Validación declarada:** Validador; comparativo muestra fila de recargos.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** FIS-2027-004 y parámetros LIF. Art.11 I, 1.38% prórroga; art.24, 0.68%; las tasas 1.42/1.63/1.97 de parcialidades se mantienen según cotejo anterior y texto disponible; transitorio Primero 01/01 y excepción art.25 XIX 01/07. No confundir con mora. S2; acceso visual parcial al PDF; no se certifica nuevamente cada cifra mediante captura.

#### JUR-008 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** PAG-2026-002: reglas 2a., 7a., 9a. Bis, 9a. Bis 10., 10a., 71a., 98a.; vigencia 18/06/2026 marcada como derivada del día hábil bancario siguiente.
- **Validación declarada:** Validador DAT-002 (localizador).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** PAG-2026-002: reglas 2a., 7a., 9a. Bis, 9a. Bis 10., 10a., 71a., 98a.; transitorias Primera y Segunda (S3). 14/12/2026 confirmado. 18/06 es fecha derivada del siguiente día hábil bancario, no fecha literal; no se comprobó independientemente el calendario bancario. Mantener etiqueta derivada.

#### JUR-009 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** PAG-2026-003: destinatarios exactos del encabezado; arts. 2, 17 y 17 Ter; IFPE y transmisores `no_aplicable`.
- **Validación declarada:** `datos.test` regla 8; navegador (ficha).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** PAG-2026-003. Encabezado de S4: instituciones de crédito, SOFOM reguladas vinculadas patrimonialmente y Financiera Nacional de Desarrollo; arts.2,17,17 Ter; 14/12/2026. IFPE y transmisor no son destinatarios por esa sola figura; si otra calidad concurre, evaluar esa calidad. Prueba de datos ejecutada en alcance disponible.

#### JUR-010 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** PAG-2026-004: ordinal de cada transitoria; el 23/07/2027 se separa en Octava y Novena.
- **Validación declarada:** ICS sin UID duplicados (`calc.test`, navegador).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** PAG-2026-004: fuente S5 pp.338–339 impresas. Fechas y ordinales separados, incluido 23/07/2027 (Octava y dos supuestos Novena). Revisión visual de transitorios; ICS prueba ejecutada. Mantener condiciones específicas por evento.

#### JUR-011 — Crítica

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Nuevo PAG-2026-006: disposiciones de redes de medios de disposición (DOF 02/12/2026, vigor 03/12/2026), plazos de 2027 y 2028 individualizados, cuotas máximas de 2027. Topes 2028-2030 declarados como pendientes de individualizar.
- **Validación declarada:** Validador; ICS; `datos.test`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** PAG-2026-006 existe y se cotejó S6 pp.39–41. P2 confunde presentación con convalidación; la autoridad dispone de 180 días naturales; P5/P9/P11 omiten condición inicial del Tercero (operar sin Clave de Registro al entrar en vigor). P8 une Tercero III, Octavo y Décimo con destinatarios distintos. P10 omite periodo del primer reporte; P12 une dos fechas. Emisores y titulares de marca no aparecen en aplicabilidad de la ficha. Separar eventos, sujetos y condiciones; no liberar calendario como verificado íntegramente. Véase sección jurídica detallada.

#### JUR-012 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Nuevo PAG-2026-005: Acuerdo 177/2026 SHCP (DOF 27/11/2026), sectores gasolinas, diésel y peajes. PEN-PAG-001 marcado como incorporado.
- **Validación declarada:** Validador (pendiente incorporado con destino válido).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** PAG-2026-005 y PEN-PAG-001: S7, Acuerdo publicado y vigente 27/11/2026, gasolinas, diésel y peajes; plazo relativo de 15 días hábiles de autoridad, no prohibición inmediata de efectivo para comercios. Conservar distinción.

#### JUR-013 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** LAB-2026-001 con fracciones IV y XI del apartado A del art. 123.
- **Validación declarada:** Validador.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** LAB-2026-001.articulos identifica art.123 apartado A IV y XI, cotejo S8. Corrección presente.

#### JUR-014 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Nuevo `P-HEXTRA-LIM-2029` = 11 horas.
- **Validación declarada:** `datos.test` (regresión de parámetros).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** P-HEXTRA-LIM-2029=11 horas, transitorio Cuarto de S9. Prueba de regresión disponible. No confundir con totalidad de reglas de tiempo extraordinario.

#### JUR-015 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Nuevo LAB-2026-003 (registro electrónico, art. 132 fr. XXXIV, sanción 250-5,000 UMA del art. 994 fr. IV Bis) con aplicabilidad `condicionada` a las disposiciones de la STPS.
- **Validación declarada:** `datos.test` regla 8 (las condicionadas declaran condición).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** LAB-2026-003: art.132 XXXIV, 994 IV Bis, 250 a 5,000 UMA, transitorio Quinto de S9. Condicionada a disposiciones STPS; 01/01/2027 no debe interpretarse como obligación universal de registro sin reglas. Corrección presente.

#### JUR-016 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** NOM-2025-001 verificada: $315.04 general y $440.87 ZLFN (resolutivo Tercero, CONASAMI).
- **Validación declarada:** Validador (localizador).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** NOM-2025-001 y parámetros 2026: $315.04 general y $440.87 ZLFN (S10 resolutivo Tercero). Confirmados solo para 2026.

#### JUR-017 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** CNT-2024-002 verificada con la página de la IFRS Foundation; modificaciones posteriores declaradas como pendientes.
- **Validación declarada:** Validador.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** CNT-2024-002: S11 confirma NIIF 19 emitida mayo 2024 y periodos desde 01/01/2027 con aplicación anticipada, para subsidiarias elegibles. No se certifica fecha exacta diaria desde esa página ni modificaciones posteriores; conservar pendiente.

#### JUR-018 — Media

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** Se agregó la fuente CINIF; CNT-2025-004 sigue en revisión porque el PDF del emisor no tiene texto legible por máquina.
- **Validación declarada:** `no-resueltos.md`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** CNT-2025-004. S12 carta visualmente legible: promulgación 18/12/2025; NIF B-1 y B-3 desde 01/01/2028, anticipada 2027. Motivo de no leer por máquina ya superado para fechas. Requisitos de aplicación conjunta no confirmados por carta: cotejar texto final. No confundir vigencia obligatoria 2028 con anticipación 2027.

#### JUR-019 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Cola con `estado_publicacion` y `estado_analisis` separados e `incorporado_en`. 4 líneas incorporadas; cola activa de 19.
- **Validación declarada:** `validador.test`: "incorporado sin destino válido"; navegador.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** pendientes.json separa estado_publicacion y estado_analisis, incorporado_en; 4 incorporados/19 activos. Comprobación estática de modelo y registros; validador negativo no reproducido. Publicación localizada no equivale a análisis completo; conservar ADU con revisión de fondo (R2-002).

#### JUR-020 — Alta

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** PLD-2026-003: localizador por plazo; el plazo que depende de formatos queda condicionado a su publicación. PLD-2026-002: transitorios y vigencia cotejados (SIDOF 5783547); el articulado completo sigue sin leerse.
- **Validación declarada:** `no-resueltos.md`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** PLD-2026-002/003: S13 y S14. Reglamento 28/03/2026; reglas y localizadores presentes. P11 depende de entrada en vigor de Resolución de formatos, no solo publicación. P9 requiere distinguir que el Décimo transitorio también contempla entidades financieras en el alcance correspondiente. P7/P9 fechas derivadas, no literales; cotejar cómputo antes de exportarlas como definitivas. Pendiente lectura integral del Reglamento y todos los transitorios.

#### JUR-021 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Taxonomía `directa`, `condicionada`, `indirecta_contractual`, `indirecta`, `no_aplicable`, `no_determinada`; supuestos por entrada; `condicion_legal` por perfil (IFPE, transmisor, participante SPEI, agregador, etc.).
- **Validación declarada:** `datos.test` regla 8; `calc.test` exposición.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** perfiles.json, reformas.aplicabilidad y calc.js:41–67. Taxonomía y condiciones por perfil implementadas; pruebas de exposición ejecutadas. PAG-2026-006 aún no diferencia sujetos de cada transitorio; PLD-2026-003 requiere precisión sectorial. S15/S16 son referencias legales pertinentes, no se completó lectura integral en R2. No extrapolar régimen por perfil; determinar aplicabilidad por obligación y calidad jurídica.

### 3.2. TEC

#### TEC-001 — Crítica

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** La utilidad conserva su signo; no se aplican pérdidas sobre utilidad negativa; aplicabilidad explícita y escenarios A/B. El caso de la auditoría (100/110 mdp) ahora muestra la pérdida sin límites y el escenario B "no aplica".
- **Validación declarada:** `calc.test`: "pérdida fiscal conserva su signo…" y "escenario exacto de la auditoría (100/110 mdp)".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:155–208; prueba original 100/110 mdp ejecutada: pérdida original -10m, escenario A base 3.33m hipotética y B no aplica; interpretación visible. Corrección técnica confirmada, no criterio fiscal definitivo.

#### TEC-002 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Entrada de PTU pagada y de deducciones pendientes; resultado renombrado "base fiscal simplificada".
- **Validación declarada:** `calc.test`: "PTU disminuye la utilidad…".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:155–208, simuladores.js. PTU y deducciones pendientes incorporadas, denominación base simplificada. Prueba PTU ejecutada; no sustituye verificación de caducidad/actualización de pérdidas.

#### TEC-003 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Se eliminó `FACTORES_CAPX`; `parametrosSimulador()` lee y valida todo desde `parametros.json`.
- **Validación declarada:** `calc.test` DAT-007 y "parámetro faltante detiene el simulador".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:100–117: constantes centralizadas; get() detiene si valor ausente; prueba de cambio ejecutada. La falta de comprobación de estado y tipo en consumo queda bajo DAT-004/DAT-001, no duplica ID.

#### TEC-004 — Media

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** Se muestra el valor sin redondear y una nota de que la regla de redondeo no está verificada. No se implementó un redondeo fiscal por falta de fuente.
- **Validación declarada:** `calc.test`: "valor sin redondear…".
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:209–230 y simuladores.js. Valor sin redondear y advertencia; prueba ejecutada. No se verificó regla de precisión aplicable; no implementar redondeo arbitrario. Mantener como estimador.

#### TEC-005 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** El simulador declara que solo ajusta el coeficiente y no calcula el pago provisional ni la disminución de pérdidas.
- **Validación declarada:** Inspección de `js/simuladores.js` (supuestos de la tarjeta); navegador (captura).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** simuladores.js, tarjeta coeficiente. Alcance de ajuste del coeficiente, no cálculo integral del provisional; inspección estática confirma. No se reprodujo captura de navegador.

#### TEC-006 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `num()` devuelve NaN para vacíos; `exigir()` valida rango y entero; errores visibles.
- **Validación declarada:** `calc.test` "vacíos, negativos…"; navegador `jornada_error_negativo`, `capx_vacio_error`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:119–144. Validaciones de vacío, rango, entero y finitud de entrada existen y pruebas pasan. Caso adicional simJornada({N:1,S:18000,H0:48,H1:'1e-320'}) devuelve ok:true y resultados Infinity: validar rango mínimo realista o conjunto admitido, y finitud de salida. No hay obligación laboral que permita interpretar ese valor como jornada válida.

#### TEC-007 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Tabla `P-CEAV-TABLA` con columnas por ejercicio (2026, 2027); otro año se rechaza.
- **Validación declarada:** `calc.test`: "ejercicio no soportado…", "porcentaje según el ejercicio".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:232–252, P-CEAV-TABLA. Años disponibles explícitos, 2029 rechazado; pruebas ejecutadas. Correcto mecanismo, no certificación de tasas.

#### TEC-008 — Alta

- **Estado declarado por Claude:** Corregido y probado (cálculo).
- **Remediación declarada:** Intervalos explícitos `desde`/`hasta` y unidad (SM o UMA) por fila; nota de mezcla de unidades. Los porcentajes 2027 siguen sin certificar (ver RET-2020-001).
- **Validación declarada:** `calc.test`: fronteras de cada rango.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:232–252. El redondeo Math.round(S/U*100)/100 altera tramo antes de clasificar; S=200.49 U=100 M=100 año 2027 devuelve 2 UMA y 5.276%. Es un resultado del código, no tasa certificada. Además S<=M cae en fila 1 SM. Verificar límites, redondeo y tasas del Segundo transitorio S17; hasta entonces no usar como cálculo oficial.

#### TEC-009 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Registros en revisión muestran índice "provisional".
- **Validación declarada:** `calc.test`: "sustento provisional…".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:91 y render de matriz; índice provisional para revisión. Pruebas ejecutadas. Etiqueta no equivale a riesgo legal residual.

#### TEC-010 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Los supuestos se evalúan por entrada de aplicabilidad; desactivarlos deja exposición residual (1), no cero.
- **Validación declarada:** `calc.test`: "cada entrada evalúa sus propios supuestos".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:41–67. Evaluación por entrada y supuesto, exposición residual explícita; pruebas ejecutadas. Ponderaciones son modelo propio, no autoridad.

#### TEC-011 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Desglose por perfil e `incertidumbre` para perfiles no documentados.
- **Validación declarada:** `calc.test`: "perfiles simultáneos…", "perfil sin documentar…".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:41–67. porPerfil e incertidumbre conservan perfiles indeterminados; pruebas ejecutadas. No ocultar incertidumbre en resumen.

#### TEC-012 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Escala de exposición 5/3/2/1/1; el índice llega a 25; bandas 1-4/5-9/10-16/17-25.
- **Validación declarada:** `calc.test`: "el índice alcanza 25", bandas.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:5–12,91–98. Escala máximo 25 alcanzable; pruebas ejecutadas. Metodología propia.

#### TEC-013 — Alta

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** Estados `proximo`, `vencido` y `sin_plazo`. El estado "cumplido / cumplimiento no comprobado" por plazo no se implementó: el checklist registra avance por obligación, no por plazo.
- **Validación declarada:** `calc.test` urgencia. Remanente en `no-resueltos.md`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:69–89. Detecta vencido solo si no existe plazo futuro: si r tiene un cumplimiento pasado y uno futuro, devuelve próximo y oculta vencimiento. No solo falta estado cumplido por plazo: debe mostrar ambos simultáneamente. No-posponer alerta de vencimiento; añadir checklist por plazo o separar aviso de estado de cumplimiento.

#### TEC-014 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `estadoTemporal` usa `vigencia_verificada`; nuevo estado "vigencia estimada".
- **Validación declarada:** `calc.test`: "estado temporal…".
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:21–29,69–74. Vigencia estimada separada, próximos filtrados por verificado. Pruebas ejecutadas. Fechas derivadas marcadas verificadas dependen de calidad jurídica (JUR-020), no del algoritmo.

#### TEC-015 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `actualizarEstadoChecklist` actualiza modelo y mapa antes de exportar.
- **Validación declarada:** `calc.test` checklist; navegador.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:264–282 y js/app.js. Actualiza modelo y mapa antes de exportar; prueba de función ejecutada. No se reprodujo interacción de navegador.

#### TEC-016 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Descripción ICS con sujetos, condición y localizador. 57 eventos verificados.
- **Validación declarada:** `calc.test` ICS; navegador `ics`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:299–317. Genera 57 eventos; describe sujetos/condición/localizador; prueba ejecutada. No se puede certificar contenido jurídico cuando el dato agrupa sujetos/plazos (JUR-011). Separar eventos en JSON, luego repetir ICS.

#### TEC-017 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Plegado por octetos UTF-8 (≤75) sin partir caracteres.
- **Validación declarada:** `calc.test` plegado; navegador `max_octetos: 75`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:285–294. Plegado UTF-8, prueba de octetos ejecutada. RFC5545 §3.1 (S18).

#### TEC-018 — Baja

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `DTSTAMP` = momento de generación.
- **Validación declarada:** `calc.test` `marcaTiempoICS`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:296. DTSTAMP usa tiempo de generación; prueba ejecutada.

#### TEC-019 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Botones "ICS completo (verificados)", "CSV de la vista" y "CSV completo".
- **Validación declarada:** Navegador (descargas).
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** calendario.js. Se observan controles ICS completo, CSV de vista y CSV completo. Archivos 04/05 aportan evidencia histórica; descarga dinámica no reproducida. Confirmación estática, cierre funcional pendiente.

#### TEC-020 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `csvCelda` neutraliza `= + - @ \t \r` (OWASP) y respeta RFC 4180.
- **Validación declarada:** `calc.test` CSV; navegador `formula_sin_neutralizar: false`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** calc.js:320–325. Neutraliza prefijos = + - @ tab CR; prueba existente pasa. Caso adicional con salto LF antes de =1+1 conserva LF y fórmula sin prefijo de neutralización. Riesgo depende de importador, no explotación demostrada; probar controles/espacios iniciales y aplicaciones soportadas. S19.

### 3.3. DAT

#### DAT-001 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Un registro verificado exige `vigencia_verificada` y todos sus plazos con fecha verificados; `elementos_pendientes` por registro.
- **Validación declarada:** `validador.test` DAT-001.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** validate-data.mjs:96–108. Controla vigencia y plazos con fecha, pero texto sustantivo sigue sin evidencia por afirmación; elementos_pendientes puede coexistir con verificada. JUR-011 demuestra falso cierre semántico. Separar afirmaciones verificadas de parciales; validar metadatos por campo. Ajv no ejecutado.

#### DAT-002 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `localizador` obligatorio en plazo y parámetro verificados; sanciones con fundamento y fuente propios.
- **Validación declarada:** `validador.test` DAT-002 y DAT-004.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** schemas/reformas.schema.json y validate-data.mjs. Localizador exigido para plazo y parámetro; no para cada afirmación del resumen/artículo; R2-001/R2-002 ilustran límite. Ampliar evidencia por afirmación y comprobar referencias cruzadas. Ajv bloqueado.

#### DAT-003 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Lista de dominios oficiales; coincidencia exacta o subdominio; https sin credenciales.
- **Validación declarada:** `validador.test` DAT-003; `seguridad.test` hostOficial.
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** validate-data.mjs:13,54–60; util.js hostOficial/safeUrl. Allowlist, HTTPS y credenciales; pruebas puras de seguridad ejecutadas, validador de integración bloqueado. El dominio no prueba veracidad del contenido. Confirmación de implementación, falta prueba integral.

#### DAT-004 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Enumeración de unidades y tipo de valor exigido por unidad; pendiente sin valor.
- **Validación declarada:** `validador.test` DAT-004.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** validate-data.mjs:122–139, otros.schema.json. Tabla solo exige Array, no estructura de fila ni por_ejercicio/rangos/valores; parametrosSimulador:get solo comprueba no null, no tipo ni estado. Probar tablas malformadas y rechazar parámetros no verificados salvo modo explícito de simulación. Ajv bloqueado.

#### DAT-005 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Aplicabilidad duplicada, historial ordenado, plazo no anterior a la publicación, IDs únicos.
- **Validación declarada:** `validador.test` DAT-005.
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** validate-data.mjs:35–50,72–80,106–120. IDs, aplicabilidad duplicada, historial ordenado y destino de incorporación presentes. Pruebas negativas no ejecutadas por Ajv. Confirmación estática, no cierre probado.

#### DAT-006 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Fechas de calendario reales y no posteriores al corte.
- **Validación declarada:** `validador.test` DAT-006.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** validate-data.mjs:35–39,54,70,110. fechaReal valida varias fechas pero historial usa noFutura y orden sin fechaReal. Una fecha imposible lexicográficamente anterior al corte puede pasar ese control; extender a todos los campos de fecha, incluido historial y corte. Ajv bloqueado; hallazgo por inspección.

#### DAT-007 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Prueba que cambia un parámetro y verifica que cambia el resultado.
- **Validación declarada:** `calc.test` DAT-007.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** calc.js:100–117 y calc.test. Mutación de parámetro en prueba cambia resultado; ejecutada. No modifica dataset original.

### 3.4. SEG

#### SEG-001 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `safeUrl` acepta solo https sin credenciales y anclas internas simples; se quitó `blob:`.
- **Validación declarada:** `seguridad.test` safeUrl.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** util.js safeUrl; pruebas de HTTPS, ancla y credenciales ejecutadas. No se demostró XSS en esta revisión; mantener separación de URL y descarga.

#### SEG-002 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Enlaces de fuente usan `hostOficial` por nombre de host.
- **Validación declarada:** `seguridad.test` hostOficial.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** util.js hostOficial; pruebas de hostname ejecutadas. HTTPS y sin credenciales se verifican en safeUrl/validador. No equivale a certificación jurídica.

#### SEG-003 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `h()` descarta `on*` en texto, `srcdoc`, `formaction`, `action`, `src`, `xlink:href`, `innerHTML` y estilos con `url()`/`expression`.
- **Validación declarada:** `seguridad.test` h.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** util.js h; pruebas de atributos peligrosos ejecutadas. Construcción DOM restringida. No se efectuó prueba de penetración dinámica.

#### SEG-004 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Política única de almacenamiento (ver SEG-007).
- **Validación declarada:** `seguridad.test`; navegador.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** util.js almacenamiento y app/simuladores; pruebas puras ejecutadas de consentimiento y borrado. Evidencia navegador histórica, no reproducida; comprobar en navegador antes de liberación.

#### SEG-005 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** El escaneo cubre index, README, LICENSE, CHANGELOG, package.json, css, js, data, docs, schemas, scripts, tests, workflow y dist.
- **Validación declarada:** `validador.test` SEG-005; `02-escaneo-privacidad.txt`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** validate-data.mjs:141–160. Escaneo ampliado pero objetivos omiten package-lock.json y filtro omite .py/.jsonl (presentes en docs/evidencia). No se dispone aquí de lista externa completa del titular para repetir escaneo. Extender a todo archivo publicable y documentar exclusiones; ejecutar lista privada solo en entorno autorizado. No se afirma filtración efectiva.

#### SEG-006 — Baja

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** CSP en `index.html`; en la build única, `script-src` con hash SHA-256 de sus dos scripts.
- **Validación declarada:** `seguridad.test`, `integracion.test`; navegador: 0 violaciones; `06`: script inyectado bloqueado.
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** index.html CSP, scripts/build-standalone.mjs. Política modular presente; prueba estática ejecutada. Hashes y CSP de artefacto único no reproducidos por falta de esbuild; 06 aportado no equivale a prueba R2.

#### SEG-007 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Solo el tema persiste siempre. Selección, simuladores y checklist se guardan solo con "Recordar mis datos en este navegador"; al desactivarlo se borran; "Borrar datos locales" elimina todo.
- **Validación declarada:** `seguridad.test` almacenamiento; navegador `checklist_*`, `storage_*`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** util.js almacenamiento, app y simuladores. Consentimiento para datos, revocación borra, tema separado; pruebas de almacenamiento ejecutadas. No se reprodujo navegador/equipo compartido.

### 3.5. PRO

#### PRO-001 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `proteccion.js`, README y documentos declaran que la capa no da confidencialidad y que el código del cliente es accesible.
- **Validación declarada:** `seguridad.test` PRO-001.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** proteccion.js, README e informe seguridad. Declaran expresamente que no garantiza confidencialidad. Código en cliente accesible; prueba estática ejecutada.

#### PRO-002 — Media

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** Lista exacta de hosts (`cpaivanhernandez-star.github.io`, localhost). Por decisión del titular se conservan los sufijos de revisión `.claudeusercontent.com` y `.claude.ai`, evaluados como sufijo de dominio y no como subcadena.
- **Validación declarada:** `seguridad.test` hostAutorizado; `07-dominios-autorizados.jsonl`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** proteccion.js:28–40, pruebas de host. Lista exacta GitHub y sufijos Claude; pruebas ejecutadas. Excepción documentada como decisión del titular, no pude verificar esa autorización histórica en esta ejecución; pedir confirmación antes de publicación. No es frontera de seguridad.

#### PRO-003 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Copia permitida con atribución añadida; menú contextual en enlaces, campos y selecciones; arrastre bloqueado solo en imágenes.
- **Validación declarada:** `06-csp-y-proteccion.json` (portapapeles con atribución).
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** proteccion.js:59 y ss. Copia con atribución, excepciones de menú y arrastre; subsisten restricciones de atajos. Evidencia 06 aportada; no se comprobó navegador, teclado ni lector de pantalla. Validación funcional pendiente; no certificar accesibilidad.

#### PRO-004 — Baja

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** Avisos de autoría y derechos conservados y descritos como declaración jurídica, distinta de la protección técnica.
- **Validación declarada:** `integracion.test` (autoría y derechos en la build).
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** proteccion.js y LICENSE.md. Avisos presentes y separados de confidencialidad; autoría preservada. Build no reproducida: no se certifica la salida compilada.

### 3.6. QA

#### QA-001 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** De 22 a 83 pruebas: frontera, regresión, validador negativo, seguridad e integración. Cubre toda la batería mínima del informe.
- **Validación declarada:** `03-pruebas-…txt`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** tests/ y evidencia 03: 84 históricos según registro, 67 pasan aquí; 3 entradas fallan por carga de dependencias. Los casos adicionales TEC-006/013/020 muestran cobertura incompleta. Añadir regresiones, repetir 100% sin sustitución de pruebas.

#### QA-002 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `package-lock.json` y versiones exactas (ajv 8.20.0, esbuild 0.28.2, javascript-obfuscator 4.2.2). `npm audit`: 0 vulnerabilidades.
- **Validación declarada:** `08-npm-audit.txt`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** package-lock.json y package.json fijan versiones; npm ci bloqueado por DNS, npm audit histórico 0 vulnerabilidades no reproducido. Repetir instalación limpia, audit y suite antes de cierre.

#### QA-003 — Alta

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** `docs/qa-report.md` separa pruebas reproducidas con registro crudo de inspecciones manuales y de lo no ejecutado.
- **Validación declarada:** `docs/qa-report.md`.
- **Resultado R2 (C):** Confirma remediación en el alcance comprobado.
- **Evidencia, alcance y acción:** qa-report.md separa pruebas históricas, manuales y no realizadas; evidencia cruda existe. No se equipara a R2; inconsistencia de conteo se registra R2-003.

#### QA-004 — Media

- **Estado declarado por Claude:** Parcialmente atendido.
- **Remediación declarada:** Workflow con `npm ci`, caché y pruebas completas. No se ejecutó en GitHub porque no hay autorización para publicar; los mismos comandos se ejecutaron localmente.
- **Validación declarada:** `no-resueltos.md`.
- **Resultado R2 (P):** Parcial / no ratifica cierre.
- **Evidencia, alcance y acción:** .github/workflows/validate.yml presente; no se ejecutó en GitHub ni se publica sin autorización. Motivo suficiente para no hacerlo ahora; no certifica despliegue.

#### QA-005 — Media

- **Estado declarado por Claude:** Corregido y probado.
- **Remediación declarada:** README homologa la ruta modular y la de un solo archivo, con la misma CSP y la misma prueba de navegador para ambas.
- **Validación declarada:** `04` y `05` (resultados equivalentes).
- **Resultado R2 (N):** No certificable integralmente (prueba bloqueada o no realizada).
- **Evidencia, alcance y acción:** README y build-standalone.mjs homologan modos; evidencia 04/05 histórica; no se reprodujo build ni browser. Verificar ambas rutas y paridad antes de liberar.

## 4. Cotejo jurídico prioritario de los nueve registros nuevos

La publicación, vigencia y norma se contrastan con las fuentes primarias indicadas; separamos confirmación literal, interpretación y falta de cierre. Todos los valores citados son de la norma identificada o del código auditado, según se indica.

| Registro | Fecha publicación / vigencia | Fundamento y resultado independiente |
|---|---|---|
| FIS-2027-006 | 13/11/2026; 01/01/2027 | S1 arts. 113-E/113-F. Límite anual 5 mdp; tabla mensual y anual concordantes (véase abajo). No implica elegibilidad automática. |
| FIS-2027-007 | 13/11/2026; 01/01/2027 | S1 art.206: 50 mdp; PM residentes constituidas únicamente por PF, requisitos y exclusiones legales. |
| FIS-2027-008 | 13/11/2026; 01/01/2027 | S1 art.28 XXXII: 20% de utilidad fiscal ajustada para intereses netos en los supuestos previstos. No es regla universal para todo interés. |
| FIS-2027-009 | 13/11/2026; 01/01/2027 | S1 arts.25 y 27: regla general localizada, pero faltan precisión de prorrateo multiejercicio y excepción de CFDI. R2-001. |
| FIS-2027-010 | 13/11/2026; 01/01/2027 | S1 art.27 V, 147 VII, 153 quinto párrafo: ya localizado. Requiere completar obligación y momento; JUR-006. |
| PAG-2026-005 | 27/11/2026; 27/11/2026 | S7 Acuerdo 177/2026. Gasolinas/diésel al público y peajes. No impone por sí solo el pago digital inmediato en todos los sectores. |
| PAG-2026-006 | 02/12/2026; 03/12/2026 | S6. Se confirman publicación, transitorios y topes 2027, no la exactitud de todas las descripciones o sujetos. JUR-011. |
| LAB-2026-003 | 01/05/2026; transitorio Quinto 01/01/2027 para disposiciones STPS | S9. Art.132 XXXIV y 994 IV Bis, sanción 250–5,000 UMA al obligado. Distinguir disposiciones de STPS y ámbito concreto. |
| ADU-2026-001 | 23/10/2026; 01/01/2027 | S20. Art.151 VII, 177 XII y 185, transitorios Primero/Segundo. Fecha correcta, condiciones materiales incompletas: R2-002. |

### 4.1. RESICO personas físicas (S1)

| Límite mensual MXN | Límite anual MXN | Tasa % |
|---:|---:|---:|
| 25,000 | 300,000 | 1.00 |
| 50,000 | 600,000 | 1.10 |
| 83,333.33 | 1,000,000 | 1.50 |
| 208,333.33 | 2,500,000 | 2.00 |
| 5,000,000 | 5,000,000 | 2.50 |

Las cifras corresponden al texto cotejado y a `P-RESICO-PF-MENSUAL`/`ANUAL`. No aplicar a base distinta de la prevista legalmente: ingresos efectivamente cobrados, sin IVA, bajo requisitos del régimen. No inferir tasas de salario ni de retención de estas tablas.

### 4.2. Redes de medios de disposición — JUR-011 (crítica, abierta)

Se revisaron visualmente las páginas 39–41 del PDF oficial S6 (índices 38–40). No confundir la Circular 15/2026 de cámaras con las disposiciones conjuntas.

| Evento en JSON | Fecha | Resultado / corrección |
|---|---|---|
| P1 | 03/12/2026 | Vigencia corroborada. |
| P2 | 30/03/2027 | Presentación de documentación de participantes sin clave; convalidación por autoridad en plazo de 180 días naturales, no fecha de entrega simultánea. |
| P3 | 30/03/2027 | Cronograma de infraestructura de adquirentes y agregadores, Octavo; no generalizar al resto. |
| P4 | 03/05/2027 | Solicitud de registro de cuotas de emisores, Cuarto. |
| P5 | 01/06/2027 | Tercero II: incorporar condición del encabezado del Tercero. |
| P6 | 30/06/2027 | Noveno: titulares de marca en operación, convenios. |
| P7 | 01/07/2027 | Cuarto: hasta $12.80 por pago con tarjeta sin crédito y 1.65% con tarjeta de crédito. No confundir cuota de intercambio con comisión a comercio. |
| P8 | 30/09/2027 | Desagregar Tercero III, Octavo y Décimo, cada uno con su destinatario y condición. |
| P9 | 31/12/2027 | Tercero IV: padrón y condición de participantes sin clave al entrar en vigor. |
| P10 | 03/01/2028 | Décimo Primero: primeros reportes incluyen periodo del segundo semestre de 2027; añadir condición y alcance exacto. |
| P11 | 31/03/2028 | Tercero V: interoperabilidad bajo supuesto inicial del transitorio. |
| P12 | 03/07/2028 | Quinto: separar vigencia art.65 de fecha 31/01/2029 de registros. |

El dataset no presenta perfiles de emisor/titular de marca en la aplicabilidad de esta ficha; no puede calcular obligaciones por plazo con un único bloque de aplicabilidad. Recomiendo incorporar un modelo sujeto/condición por evento y repetir matriz, checklist, ICS y CSV. Los demás topes de 2028–2030 están pendientes de individualizar en candidata; no se certifica aquí la serie completa ni se mezclan topes por operación con promedios de periodos. No elevar el estado completo a verificada solo por coincidir las fechas.

### 4.3. Otras comprobaciones

- LISR: la fuente identifica el quinto párrafo de 153. Su regla de momento de retener no es solo conversión monetaria; distinguir exigibilidad/devengo/pago y entero de retención, y evitar generalizar el art.147 VII a personas morales.
- CINIF: carta visualmente legible, promulgada el 18/12/2025. NIF B-1 y B-3 obligatorias desde periodos iniciados 01/01/2028, anticipación 2027. La carta no basta para confirmar los requisitos de aplicación conjunta.
- LFPIORPI: no se certifica íntegramente articulado ni cómputos derivados del Reglamento y reglas. La exigibilidad de avisos dependiente de formatos debe mantenerse relativa a entrada en vigor de la Resolución correspondiente.
- CEAV: no se recuperó visualmente la columna 2027 del Segundo transitorio para cotejo independiente íntegro. Las tasas de la tabla del dataset continúan en revisión y no se autorizan como parámetros oficiales. La simulación debe indicarlo de forma inequívoca o quedar inactiva para cálculo oficial.
- Las publicaciones futuras y la cobertura sectorial faltante permanecen en cola. No se declara que no existan cambios no recuperados.

## 5. Nuevos hallazgos (solo R2; no duplican los 64 originales)

### R2-001 — Alta — Nueva ficha de anticipos incompleta

**Archivo:** `data/reformas.json`, FIS-2027-009, `despues` y `articulos` (registrada como verificada).

**Evidencia:** S1, arts.25 y 27, en particular art.27 fr.XVIII último párrafo. La ficha enuncia dos reglas generales, pero omite el tratamiento proporcional cuando la prestación o uso abarca más de un ejercicio y la excepción pertinente a la regla de CFDI/anticipos para los supuestos del art.25 reformado. La omisión es material porque el lector puede aplicar una deducción en el periodo incorrecto. Es una deficiencia del registro nuevo, no un nuevo ID por la ausencia de fichas del original JUR-006.

**Corrección:** reproducir con precisión alcance de la regla del art.25, incluir excepción del 27 XVIII y un ejemplo interejercicios contrastado con el texto; no presentar el resumen como completo. Separar anticipos por servicios, uso temporal y demás gastos. Cotejar antes de ratificar verificación.

### R2-002 — Alta — Nueva ficha aduanera generaliza supuestos sancionatorios

**Archivo:** `data/reformas.json`, ADU-2026-001, `despues`, `aplicabilidad` y plazos P1/P2.

**Evidencia:** S20, art.151 VII y Segundo transitorio (mercancías y procedimiento conforme a disposiciones de autoridad); art.177 XII, supuesto de valor inferior en 20% o más y condición de omisión hipotética de contribuciones; art.185 I–III, multas en supuestos tipificados, no multa universal por operar con hidrocarburos/petrolíferos. El resumen de Claude omite estas condiciones. Fechas 31/12/2026 (autoridad) y 01/01/2027 corroboradas.

**Corrección:** detallar elementos de cada supuesto, destinatarios y condiciones; no trasladar plazo de autoridad al importador. Incorporar referencias por afirmación y cambiar estado a revisión hasta confirmar alcance. Es un defecto de una ficha incorporada en v0.2.0, no del inventario/cola inicial.

### R2-003 — Baja — Inconsistencia nueva en número de pruebas documentadas

**Archivo:** `docs/matriz-hallazgos.md`, encabezado y QA-001; `docs/qa-report.md`, `docs/evidencia/03-pruebas-unitarias-integracion-regresion.txt`, `docs/matriz-seccion-11.md`.

**Evidencia:** matriz de hallazgos dice 83; el log histórico dice 84 tests, 84 pass, 0 fail; QA y matriz sección 11 dicen 84. No es evidencia de fallo de prueba ni de manipulación; es discrepancia documental.

**Corrección:** unificar conteo desde salida real y distinguir corridas históricas y R2. No declarar 84 reproducidas por ChatGPT; en R2 fueron 67 aprobadas y tres entradas bloqueadas.

## 6. Evaluación de los siete pendientes declarados

| ID | Motivo de Claude | Dictamen R2 | Acción |
|---|---|---|---|
| JUR-006 | No ubicó párrafo art.153 | Insuficiente ahora; fuente primaria lo identifica | Completar quinto párrafo, momentos y alcance; mantener parcial hasta corrección. |
| JUR-018 | PDF no legible automáticamente | Insuficiente para fechas; suficiente para requisitos no incluidos en carta | Cotejo visual resuelve fechas; obtener norma definitiva para aplicación conjunta. |
| JUR-020 | Falta lectura integral del Reglamento | Suficiente como limitación honesta, no como cierre | Cotejar articulado, transitorios y condiciones por sujeto. |
| TEC-004 | Regla redondeo no localizada | Suficiente; no inventar | Mantener sin redondeo fiscal y explícitamente estimativo. |
| TEC-013 | Checklist por obligación, no por plazo | Insuficiente como motivo de liberación | Corregir alerta simultánea de vencidos/futuros; estado por plazo o advertencia inequívoca. |
| PRO-002 | Sufijos Claude por decisión del titular | Condicionalmente suficiente para revisión, no confidencialidad; no se verificó autorización histórica | Ratificar excepción y limitarla a revisión, o eliminar antes de publicar. |
| QA-004 | No autorización de publicar | Suficiente | Preservar prohibición; ejecutar CI/despliegue solo con autorización. Pruebas locales tampoco completas en R2. |

No se exige concluir una publicación futura para un monitor informativo. Sí se exige que los datos activos no generen resultados falsamente definitivos. JUR-011 y otros cierres refutados en esta R2 deben añadirse a no-resueltos, sin renumerar.

## 7. Sección 11 del prompt maestro: evaluación independiente

### 7.1 Entregables

| # | Entregable | Resultado R2 |
|---|---|---|
| 1 | Informe alcance / fuentes | Existe; parcial por JUR-011 y R2-001/002, no equivalente a cotejo completo. |
| 2 | Inventario JSON y pendientes | Existe (29 fichas; 23 verificadas según candidato y 6 en revisión; 19 activos y 4 incorporados); no se ratifican todos los estados. |
| 3 | Aplicación y código | Presentes; ejecución funcional integral no reproducida. |
| 4 | README local / GitHub Pages | Presente, instrucciones homologadas; no desplegado. |
| 5 | CHANGELOG, esquemas, pruebas y workflow | Presentes; instalación limpia, validador, build y CI no certificados. |
| 6 | ZIP sin secretos ni información privada | Integridad confirmada. Privacidad solo parcial: SEG-005; no se repitió lista privada completa. |
| 7 | QA y evidencias | Presentes; separación de histórico y no ejecutado; corregir R2-003. |

### 7.2 Criterios de aceptación

| Criterio | Resultado R2 | Dependencia / motivo |
|---|---|---|
| Cero nombres/datos internos | Parcial | SEG-005: alcance y lista privada no comprobada integralmente. No se demuestra filtración. |
| Cero afirmaciones confirmadas sin evidencia suficiente | No cumple | JUR-011, DAT-001/002, R2-001/002. |
| Cero fechas/tasas inventadas | Parcial | Valores revisados concordantes; no se certifica CEAV ni fechas derivadas; no se afirma fabricación deliberada. |
| Filtros y navegación | No certificado dinámicamente | 04/05 evidencia histórica, código presente. |
| Matriz recalculable | Parcial | Pruebas puras pasan; aplicabilidad jurídica y urgencia incompletas. |
| Calendario con fechas verificadas | Parcial | 57 eventos en suite; condiciones de JUR-011 y PLD pendientes. |
| Simuladores con fórmulas y pruebas | Parcial | TEC-006/008; redondeo y aplicabilidad. |
| JSON validado | No certificado | Ajv ausente; inspección estructural no sustituye validación. |
| Sin errores críticos de consola | No certificado | Navegador no repetido. |
| Compatibilidad móvil y GitHub Pages | No certificado | Evidencia histórica móvil; despliegue no autorizado. |
| Accesibilidad básica | No certificado | No se repitió axe/lector de pantalla; PRO-003. |
| Trazabilidad y limitaciones | Parcial | Mejoró localizadores; faltan afirmaciones y condiciones específicas. |
| Cobertura y pendientes explícitos | Parcial | Cola visible documentada; no exhaustiva. IMSS, INFONAVIT, IFPE, transmisores, CONDUSEF, datos y estados insuficientemente investigados. |

Reglas adicionales: documentación distingue histórico/no ejecutado, inventario no exhaustivo, parámetros futuros pendientes. No se exige completar publicaciones futuras; no se autoriza presentar cobertura total. No se asigna porcentaje global porque criterios dinámicos bloqueados y cobertura jurídica parcial.

### 7.3 Condiciones de liberación y siguiente paso

1. Conservar v0.2.0 intacta y corregir JUR-011 (crítica) y demás P de severidad alta; verificar fechas, condiciones y sujeto de cada obligación. Atender R2-001/002/003.
2. Remediar entradas no finitas, clasificación CEAV, urgencia simultánea, CSV y validación semántica; ejecutar casos frontera nuevos. No alterar entradas de pruebas existentes para hacerlas pasar.
3. Repetir `npm ci`, `npm run validate`, `npm test`, `npm run build:standalone`, verificación de privacidad completa, navegador modular/standalone, CSP y accesibilidad en entorno con dependencias. Guardar logs reales y SHA-256. No usar resultados históricos como R2.
4. Mantener pendientes normativos no resueltos con advertencias; desactivar cálculo de uso oficial si no está certificado. No publicar en GitHub sin autorización.
5. Entregar candidata remediada, matriz de los 64 IDs + R2-001 a R2-003, evidencia por corrección, lista de pendientes y pruebas. Nueva auditoría independiente de regresión antes de liberación.

**Intervención requerida:** titular autoriza remediación adicional y, si corresponde, excepción de hosts; Claude corrige sobre candidata congelada; ChatGPT verifica nueva candidata. No se requiere Gemini para este paso. No se autoriza publicación mediante este informe.

## 8. Fuentes primarias y referencias técnicas exactas

Las fuentes S1–S14 y S20 se consultaron en alcance específico descrito; no se afirma lectura íntegra de cada ley o PDF. S15/S16 y S17 son referencias de régimen/tabla con cotejo incompleto. S18/S19 son referencias técnicas, no autoridades jurídicas. La fuente oficial no sustituye análisis de aplicabilidad.

- **S1 — Decreto LISR, 13/11/2026:** https://dof.gob.mx/nota_detalle_popup.php?codigo=5803758
- **S2 — LIF 2027, arts. 11, 24 y transitorios:** https://www.diputados.gob.mx/LeyesBiblio/pdf/LIF_2027.pdf
- **S3 — Circular 9/2026:** https://sidof.segob.gob.mx/notas/docFuente/5790862
- **S4 — Circular 10/2026:** https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/circular-3-2012/%7B00CCCF12-909C-D2F7-D9A6-80162EAAAD19%7D.pdf
- **S5 — Circular 15/2026:** https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/circular-15-2026/%7B57ADA222-8B3D-545D-AB18-3FC3366B2B7E%7D.pdf
- **S6 — Disposiciones redes de medios de disposición:** https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf
- **S7 — Acuerdo SHCP sectores estratégicos:** https://sidof.segob.gob.mx/notas/docFuente/5805731
- **S8 — Reforma CPEUM art.123:** https://sidof.segob.gob.mx/notas/docFuente/5781417
- **S9 — Reforma LFT:** https://sidof.segob.gob.mx/notas/docFuente/5786537
- **S10 — CONASAMI salarios 2026:** https://sidof.segob.gob.mx/notas/docFuente/5775534
- **S11 — IFRS Foundation NIIF 19:** https://www.ifrs.org/issued-standards/list-of-standards/ifrs-19-subsidiaries-without-public-accountability-disclosures/
- **S12 — CINIF carta de promulgación:** https://www.cinif.org.mx/uploads/NIF_2026_Carta_PROMULGACION.pdf
- **S13 — Reglamento LFPIORPI:** https://sidof.segob.gob.mx/notas/docFuente/5783547
- **S14 — Reglas LFPIORPI:** https://sidof.segob.gob.mx/notas/docFuente/5795797
- **S15 — LGOAAC, referencia sectorial, no cotejo integral R2:** https://www.diputados.gob.mx/LeyesBiblio/pdf/LGOAAC.pdf
- **S16 — LRITF, referencia sectorial, no cotejo integral R2:** https://www.diputados.gob.mx/LeyesBiblio/pdf/LRITF.pdf
- **S17 — Decreto pensiones, tabla CEAV pendiente cotejo visual:** https://sidof.segob.gob.mx/notas/docFuente/5607729
- **S18 — RFC 5545, referencia técnica:** https://www.rfc-editor.org/rfc/rfc5545#section-3.1
- **S19 — OWASP CSV Injection, referencia técnica:** https://community.owasp.org/attacks/CSV_Injection
- **S20 — Decreto Ley Aduanera, 23/10/2026:** https://sidof.segob.gob.mx/notas/docFuente/5802077

## 9. Anexo de ejecución independiente (extractos)

Los extractos corresponden a salidas reales de esta ejecución. Se omiten rutas de entorno y mensajes repetidos no necesarios.

### r2-ci.log

```text
npm error Exit handler never called!
npm error This is an error with npm itself. Please report this error at:
npm error   <https://github.com/npm/cli/issues>
npm error A complete log of this run can be found in: /home/oai/.npm/_logs/2026-12-07T01_01_18_215Z-debug-0.log
```

### r2-validate.log

```text
node:internal/modules/esm/resolve:275
    throw new ERR_MODULE_NOT_FOUND(
          ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/tmp/monitor-r2/monitor-regulatorio-mexico/node_modules/ajv/dist/2020.js' imported from /tmp/monitor-r2/monitor-regulatorio-mexico/scripts/validate-data.mjs
    at finalizeResolution (node:internal/modules/esm/resolve:275:11)
    at moduleResolve (node:internal/modules/esm/resolve:860:10)
    at defaultResolve (node:internal/modules/esm/resolve:984:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:780:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:704:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:687:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:305:38)
    at ModuleJob._link (node:internal/modules/esm/module_job:137:49) {
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'file:///tmp/monitor-r2/monitor-regulatorio-mexico/node_modules/ajv/dist/2020.js'
}

Node.js v22.16.0
```

### r2-test.log

```text
#   url: 'file:///tmp/monitor-r2/monitor-regulatorio-mexico/node_modules/ajv/dist/2020.js'
# }
# Node.js v22.16.0
# Subtest: tests/validador.test.mjs
not ok 5 - tests/validador.test.mjs
  ---
  duration_ms: 41.206281
  type: 'test'
  location: '/tmp/monitor-r2/monitor-regulatorio-mexico/tests/validador.test.mjs:1:1'
  failureType: 'testCodeFailure'
  exitCode: 1
  signal: ~
  error: 'test failed'
  code: 'ERR_TEST_FAILURE'
  ...
1..70
# tests 70
# suites 0
# pass 67
# fail 3
# cancelled 0
# skipped 0
# todo 0
# duration_ms 220.797866
```

### r2-build:standalone.log

```text
node:internal/modules/esm/resolve:204
  const resolvedOption = FSLegacyMainResolve(pkgPath, packageConfig.main, baseStringified);
                         ^

Error: Cannot find package '/tmp/monitor-r2/monitor-regulatorio-mexico/node_modules/esbuild/index.js' imported from /tmp/monitor-r2/monitor-regulatorio-mexico/scripts/build-standalone.mjs
    at legacyMainResolve (node:internal/modules/esm/resolve:204:26)
    at packageResolve (node:internal/modules/esm/resolve:778:12)
    at moduleResolve (node:internal/modules/esm/resolve:854:18)
    at defaultResolve (node:internal/modules/esm/resolve:984:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:780:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:704:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:687:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:305:38)
    at ModuleJob._link (node:internal/modules/esm/module_job:137:49) {
  code: 'ERR_MODULE_NOT_FOUND'
}

Node.js v22.16.0
```

---
Fin de informe R2. Archivo original preservado.
