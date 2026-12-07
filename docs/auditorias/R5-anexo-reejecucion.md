# Anexo de reejecución R5

Comandos propios, no evidencia de Claude. ZIP sin modificación.

## validate.log

```text

> monitor-regulatorio-mexico@0.5.0 validate
> node scripts/validate-data.mjs

Registros: 29 (verificados 26, en revisión 3); cola activa: 18 (+5 incorporados); fuentes: 33; parámetros: 35
Términos privados cargados: 0
Validación OK

```

## test.log

```text

> monitor-regulatorio-mexico@0.5.0 test
> node --test tests/*.test.mjs

TAP version 13
# Subtest: parámetros: el simulador toma los factores de parametros.json
ok 1 - parámetros: el simulador toma los factores de parametros.json
  ---
  duration_ms: 2.5429
  type: 'test'
  ...
# Subtest: parámetros: un parámetro faltante detiene el simulador
ok 2 - parámetros: un parámetro faltante detiene el simulador
  ---
  duration_ms: 0.622275
  type: 'test'
  ...
# Subtest: DAT-007: modificar un parámetro cambia el resultado del simulador
ok 3 - DAT-007: modificar un parámetro cambia el resultado del simulador
  ---
  duration_ms: 46.596312
  type: 'test'
  ...
# Subtest: num: vacío y texto no numérico no equivalen a cero (TEC-006)
ok 4 - num: vacío y texto no numérico no equivalen a cero (TEC-006)
  ---
  duration_ms: 0.582035
  type: 'test'
  ...
# Subtest: jornada: regresión v0.1 (25 personas, $18,000, 48→46 = $234,782.61 anual)
ok 5 - jornada: regresión v0.1 (25 personas, $18,000, 48→46 = $234,782.61 anual)
  ---
  duration_ms: 1.59355
  type: 'test'
  ...
# Subtest: jornada: fronteras 48/46/44/42/40 según parámetros
ok 6 - jornada: fronteras 48/46/44/42/40 según parámetros
  ---
  duration_ms: 0.400025
  type: 'test'
  ...
# Subtest: jornada: vacíos, negativos, decimales y fuera de rango se rechazan
ok 7 - jornada: vacíos, negativos, decimales y fuera de rango se rechazan
  ---
  duration_ms: 0.437481
  type: 'test'
  ...
# Subtest: Capítulo X: umbral de ingresos exacto, inferior y superior (art. 78-A: "superiores a")
ok 8 - Capítulo X: umbral de ingresos exacto, inferior y superior (art. 78-A: "superiores a")
  ---
  duration_ms: 1.013767
  type: 'test'
  ...
# Subtest: Capítulo X: requisitos concurrentes (residencia y Título II)
ok 9 - Capítulo X: requisitos concurrentes (residencia y Título II)
  ---
  duration_ms: 0.583027
  type: 'test'
  ...
# Subtest: Capítulo X: caso I (deducciones ≤ factor de comparación) aplica el factor límite
ok 10 - Capítulo X: caso I (deducciones ≤ factor de comparación) aplica el factor límite
  ---
  duration_ms: 0.535186
  type: 'test'
  ...
# Subtest: Capítulo X: frontera exacta del factor de comparación cae en caso I; un centavo más, caso II
ok 11 - Capítulo X: frontera exacta del factor de comparación cae en caso I; un centavo más, caso II
  ---
  duration_ms: 0.33645
  type: 'test'
  ...
# Subtest: Capítulo X: caso II topa al monto de comparación y limita pérdidas al factor
ok 12 - Capítulo X: caso II topa al monto de comparación y limita pérdidas al factor
  ---
  duration_ms: 0.137515
  type: 'test'
  ...
# Subtest: Capítulo X: deducciones pendientes suman al total sujeto a límite
ok 13 - Capítulo X: deducciones pendientes suman al total sujeto a límite
  ---
  duration_ms: 0.092938
  type: 'test'
  ...
# Subtest: Capítulo X: PTU disminuye la utilidad (TEC-002)
ok 14 - Capítulo X: PTU disminuye la utilidad (TEC-002)
  ---
  duration_ms: 0.128291
  type: 'test'
  ...
# Subtest: Capítulo X: pérdida fiscal conserva su signo y no aplica pérdidas (TEC-001)
ok 15 - Capítulo X: pérdida fiscal conserva su signo y no aplica pérdidas (TEC-001)
  ---
  duration_ms: 0.298304
  type: 'test'
  ...
# Subtest: Capítulo X: escenario exacto de la auditoría TEC-001 (ingresos 100 mdp, deducciones 110 mdp)
ok 16 - Capítulo X: escenario exacto de la auditoría TEC-001 (ingresos 100 mdp, deducciones 110 mdp)
  ---
  duration_ms: 0.1209
  type: 'test'
  ...
# Subtest: Capítulo X: escenarios A y B difieren cuando sin límites hay pérdida (interpretación del art. 78-A)
ok 17 - Capítulo X: escenarios A y B difieren cuando sin límites hay pérdida (interpretación del art. 78-A)
  ---
  duration_ms: 0.279475
  type: 'test'
  ...
# Subtest: Capítulo X: causales del art. 78-E (total, parcial, condicionada, desconocida)
ok 18 - Capítulo X: causales del art. 78-E (total, parcial, condicionada, desconocida)
  ---
  duration_ms: 0.202171
  type: 'test'
  ...
# Subtest: Capítulo X: entradas vacías, negativas o no numéricas se rechazan
ok 19 - Capítulo X: entradas vacías, negativas o no numéricas se rechazan
  ---
  duration_ms: 0.135661
  type: 'test'
  ...
# Subtest: coeficiente: factor A cuando deducciones ≤ comparación, factor B cuando la superan
ok 20 - coeficiente: factor A cuando deducciones ≤ comparación, factor B cuando la superan
  ---
  duration_ms: 0.217974
  type: 'test'
  ...
# Subtest: coeficiente: no aplica en el umbral exacto, a no residentes ni con causal total
ok 21 - coeficiente: no aplica en el umbral exacto, a no residentes ni con causal total
  ---
  duration_ms: 0.236191
  type: 'test'
  ...
# Subtest: coeficiente: valor sin redondear (la regla de redondeo no está verificada, TEC-004)
ok 22 - coeficiente: valor sin redondear (la regla de redondeo no está verificada, TEC-004)
  ---
  duration_ms: 0.272735
  type: 'test'
  ...
# Subtest: coeficiente: entradas inválidas
ok 23 - coeficiente: entradas inválidas
  ---
  duration_ms: 0.115512
  type: 'test'
  ...
# Subtest: CEAV: rango 1 hasta 1 SM inclusive; un centavo más pasa al rango 2
ok 24 - CEAV: rango 1 hasta 1 SM inclusive; un centavo más pasa al rango 2
  ---
  duration_ms: 0.535606
  type: 'test'
  ...
# Subtest: CEAV: cada frontera superior pertenece a su rango y la siguiente centésima al rango siguiente
ok 25 - CEAV: cada frontera superior pertenece a su rango y la siguiente centésima al rango siguiente
  ---
  duration_ms: 0.875541
  type: 'test'
  ...
# Subtest: CEAV: porcentaje según el ejercicio elegido (TEC-007)
ok 26 - CEAV: porcentaje según el ejercicio elegido (TEC-007)
  ---
  duration_ms: 0.135832
  type: 'test'
  ...
# Subtest: CEAV: ejercicio no soportado y unidades inválidas se rechazan
ok 27 - CEAV: ejercicio no soportado y unidades inválidas se rechazan
  ---
  duration_ms: 0.116123
  type: 'test'
  ...
# Subtest: CEAV: SBC mayor a 1 SM pero no mayor a 1 UMA genera nota de mezcla de unidades
ok 28 - CEAV: SBC mayor a 1 SM pero no mayor a 1 UMA genera nota de mezcla de unidades
  ---
  duration_ms: 1.442645
  type: 'test'
  ...
# Subtest: ISN: cálculo y validación
ok 29 - ISN: cálculo y validación
  ---
  duration_ms: 1.343257
  type: 'test'
  ...
# Subtest: bandas: 0 no aplica, null indeterminado y fronteras 4/5, 9/10, 16/17, 25
ok 30 - bandas: 0 no aplica, null indeterminado y fronteras 4/5, 9/10, 16/17, 25
  ---
  duration_ms: 0.13493
  type: 'test'
  ...
# Subtest: exposición: el índice alcanza 25 (impacto 5 × directa 5, TEC-012)
ok 31 - exposición: el índice alcanza 25 (impacto 5 × directa 5, TEC-012)
  ---
  duration_ms: 1.050422
  type: 'test'
  ...
# Subtest: exposición: perfiles simultáneos toman el mayor y desglosan cada uno
ok 32 - exposición: perfiles simultáneos toman el mayor y desglosan cada uno
  ---
  duration_ms: 0.138026
  type: 'test'
  ...
# Subtest: exposición: cada entrada evalúa sus propios supuestos (TEC-011)
ok 33 - exposición: cada entrada evalúa sus propios supuestos (TEC-011)
  ---
  duration_ms: 0.128851
  type: 'test'
  ...
# Subtest: exposición: no aplicable, no determinada, perfil sin documentar y registro pendiente
ok 34 - exposición: no aplicable, no determinada, perfil sin documentar y registro pendiente
  ---
  duration_ms: 0.592521
  type: 'test'
  ...
# Subtest: índice: sustento provisional en registros en revisión (TEC-009)
ok 35 - índice: sustento provisional en registros en revisión (TEC-009)
  ---
  duration_ms: 0.372323
  type: 'test'
  ...
# Subtest: urgencia: próximo con escalas 30/90/180/365 días
ok 36 - urgencia: próximo con escalas 30/90/180/365 días
  ---
  duration_ms: 0.458241
  type: 'test'
  ...
# Subtest: urgencia: vencido, sin plazo y plazos sin verificar
ok 37 - urgencia: vencido, sin plazo y plazos sin verificar
  ---
  duration_ms: 0.333807
  type: 'test'
  ...
# Subtest: estado temporal: usa vigencia verificada (TEC-014)
ok 38 - estado temporal: usa vigencia verificada (TEC-014)
  ---
  duration_ms: 2.114174
  type: 'test'
  ...
# Subtest: diasEntre: años bisiestos y cambio de año
ok 39 - diasEntre: años bisiestos y cambio de año
  ---
  duration_ms: 0.103253
  type: 'test'
  ...
# Subtest: checklist: el modelo y el mapa de estados se sincronizan (TEC-015)
ok 40 - checklist: el modelo y el mapa de estados se sincronizan (TEC-015)
  ---
  duration_ms: 7.651537
  type: 'test'
  ...
# Subtest: CSV: neutraliza fórmulas (=, +, -, @, tabulador, retorno)
ok 41 - CSV: neutraliza fórmulas (=, +, -, @, tabulador, retorno)
  ---
  duration_ms: 0.284463
  type: 'test'
  ...
# Subtest: CSV: comillas, comas, punto y coma, saltos de línea y Unicode
ok 42 - CSV: comillas, comas, punto y coma, saltos de línea y Unicode
  ---
  duration_ms: 0.358373
  type: 'test'
  ...
# Subtest: ICS: plegado por octetos UTF-8 sin partir caracteres (TEC-017)
ok 43 - ICS: plegado por octetos UTF-8 sin partir caracteres (TEC-017)
  ---
  duration_ms: 0.501395
  type: 'test'
  ...
# Subtest: ICS: eventos = plazos verificados con fecha expresa; UID únicos; fechas válidas
ok 44 - ICS: eventos = plazos verificados con fecha expresa; UID únicos; fechas válidas
  ---
  duration_ms: 47.261686
  type: 'test'
  ...
# Subtest: ICS: fin de mes y fin de año (DTEND al día siguiente)
ok 45 - ICS: fin de mes y fin de año (DTEND al día siguiente)
  ---
  duration_ms: 0.431131
  type: 'test'
  ...
# Subtest: plazosPlanos: orden cronológico con sin fecha al final
ok 46 - plazosPlanos: orden cronológico con sin fecha al final
  ---
  duration_ms: 0.439373
  type: 'test'
  ...
# Subtest: validate-data.mjs termina sin errores
ok 47 - validate-data.mjs termina sin errores
  ---
  duration_ms: 303.951742
  type: 'test'
  ...
# Subtest: búsqueda sin acentos y con palabras vacías
ok 48 - búsqueda sin acentos y con palabras vacías
  ---
  duration_ms: 3.780671
  type: 'test'
  ...
# Subtest: filtros combinables
ok 49 - filtros combinables
  ---
  duration_ms: 0.41742
  type: 'test'
  ...
# Subtest: ningún valor desconocido representado con 0 en parámetros pendientes
ok 50 - ningún valor desconocido representado con 0 en parámetros pendientes
  ---
  duration_ms: 0.576887
  type: 'test'
  ...
# Subtest: regresión: los 20 registros de v0.1.0 siguen presentes
ok 51 - regresión: los 20 registros de v0.1.0 siguen presentes
  ---
  duration_ms: 0.265685
  type: 'test'
  ...
# Subtest: regresión: parámetros de v0.1.0 conservados (P-CEAV-2027 renombrado a P-CEAV-TABLA con ejercicios)
ok 52 - regresión: parámetros de v0.1.0 conservados (P-CEAV-2027 renombrado a P-CEAV-TABLA con ejercicios)
  ---
  duration_ms: 0.476559
  type: 'test'
  ...
# Subtest: regresión: los 15 módulos de la navegación siguen declarados
ok 53 - regresión: los 15 módulos de la navegación siguen declarados
  ---
  duration_ms: 0.413725
  type: 'test'
  ...
# Subtest: reglas 5 y 7: ningún registro en revisión con todos sus elementos marcados como verificados sin pendientes declarados
ok 54 - reglas 5 y 7: ningún registro en revisión con todos sus elementos marcados como verificados sin pendientes declarados
  ---
  duration_ms: 0.300016
  type: 'test'
  ...
# Subtest: regla 8: cada aplicabilidad usa un tipo de la taxonomía v0.2.0 y las condicionadas declaran condición
ok 55 - regla 8: cada aplicabilidad usa un tipo de la taxonomía v0.2.0 y las condicionadas declaran condición
  ---
  duration_ms: 0.581885
  type: 'test'
  ...
# Subtest: regresión v0.2.0: los 29 registros y todos sus plazos siguen presentes (ninguno se eliminó)
ok 56 - regresión v0.2.0: los 29 registros y todos sus plazos siguen presentes (ninguno se eliminó)
  ---
  duration_ms: 0.685629
  type: 'test'
  ...
# Subtest: build incluida: corresponde a las fuentes actuales, CSP por hash, datos idénticos y autoría (sin red)
ok 57 - build incluida: corresponde a las fuentes actuales, CSP por hash, datos idénticos y autoría (sin red)
  ---
  duration_ms: 21.390594
  type: 'test'
  ...
# Subtest: reconstrucción con esbuild en directorio temporal
ok 58 - reconstrucción con esbuild en directorio temporal # SKIP esbuild no está instalado (requiere npm ci con acceso al registro)
  ---
  duration_ms: 0.132396
  type: 'test'
  ...
# Subtest: TEC-006: jornada objetivo 1e-320 (caso del auditor) se rechaza y no produce Infinity
ok 59 - TEC-006: jornada objetivo 1e-320 (caso del auditor) se rechaza y no produce Infinity
  ---
  duration_ms: 1.588572
  type: 'test'
  ...
# Subtest: TEC-006: jornada fuera de 1-168 h se rechaza; 1 y 168 se aceptan
ok 60 - TEC-006: jornada fuera de 1-168 h se rechaza; 1 y 168 se aceptan
  ---
  duration_ms: 21.437519
  type: 'test'
  ...
# Subtest: TEC-008: S=200.49, U=100, M=100 (caso del auditor) ya no se redondea a 2.00 UMA
ok 61 - TEC-008: S=200.49, U=100, M=100 (caso del auditor) ya no se redondea a 2.00 UMA
  ---
  duration_ms: 0.654574
  type: 'test'
  ...
# Subtest: TEC-008: intervalos continuos en cada frontera, sin huecos
ok 62 - TEC-008: intervalos continuos en cada frontera, sin huecos
  ---
  duration_ms: 0.200067
  type: 'test'
  ...
# Subtest: TEC-008/DAT-004: con la tabla verificada el resultado ya no se rotula como no oficial; en revisión, sí
ok 63 - TEC-008/DAT-004: con la tabla verificada el resultado ya no se rotula como no oficial; en revisión, sí
  ---
  duration_ms: 0.555306
  type: 'test'
  ...
# Subtest: Cotejo 07/12/2026: los 16 porcentajes CEAV 2026 y 2027 coinciden con la tabla oficial del Segundo transitorio
ok 64 - Cotejo 07/12/2026: los 16 porcentajes CEAV 2026 y 2027 coinciden con la tabla oficial del Segundo transitorio
  ---
  duration_ms: 0.8272
  type: 'test'
  ...
# Subtest: JUR-018: NIF B-1 y B-3 verificadas con la carta del CINIF; ya no afirman aplicación "conjunta"
ok 65 - JUR-018: NIF B-1 y B-3 verificadas con la carta del CINIF; ya no afirman aplicación "conjunta"
  ---
  duration_ms: 0.322049
  type: 'test'
  ...
# Subtest: DAT-004: el simulador rechaza parámetros no verificados o de tipo inválido
ok 66 - DAT-004: el simulador rechaza parámetros no verificados o de tipo inválido
  ---
  duration_ms: 1.274425
  type: 'test'
  ...
# Subtest: JUR-003: sin revisar causales el resultado no es concluyente; "ninguna" sí lo es
ok 67 - JUR-003: sin revisar causales el resultado no es concluyente; "ninguna" sí lo es
  ---
  duration_ms: 0.94808
  type: 'test'
  ...
# Subtest: JUR-003: fr. VIII (parcial) y fr. IX (alcance indeterminado) no producen resultado concluyente
ok 68 - JUR-003: fr. VIII (parcial) y fr. IX (alcance indeterminado) no producen resultado concluyente
  ---
  duration_ms: 0.699019
  type: 'test'
  ...
# Subtest: JUR-003: coeficiente también marca no concluyente
ok 69 - JUR-003: coeficiente también marca no concluyente
  ---
  duration_ms: 0.263722
  type: 'test'
  ...
# Subtest: TEC-013: un vencido no se oculta cuando existe un plazo futuro (caso del auditor)
ok 70 - TEC-013: un vencido no se oculta cuando existe un plazo futuro (caso del auditor)
  ---
  duration_ms: 0.841251
  type: 'test'
  ...
# Subtest: TEC-013: marcar el plazo vencido como "Hecho" en el checklist lo pasa a cumplido
ok 71 - TEC-013: marcar el plazo vencido como "Hecho" en el checklist lo pasa a cumplido
  ---
  duration_ms: 1.604315
  type: 'test'
  ...
# Subtest: TEC-013: plazos de autoridad, facultades y vigencias no generan urgencia de obligación
ok 72 - TEC-013: plazos de autoridad, facultades y vigencias no generan urgencia de obligación
  ---
  duration_ms: 0.145857
  type: 'test'
  ...
# Subtest: TEC-013: checklist incluye un renglón por plazo de obligación y plazosCumplidos lo reconoce
ok 73 - TEC-013: checklist incluye un renglón por plazo de obligación y plazosCumplidos lo reconoce
  ---
  duration_ms: 2.173101
  type: 'test'
  ...
# Subtest: JUR-021: la urgencia solo considera plazos dirigidos a los perfiles elegidos
ok 74 - JUR-021: la urgencia solo considera plazos dirigidos a los perfiles elegidos
  ---
  duration_ms: 0.668784
  type: 'test'
  ...
# Subtest: JUR-011: los plazos del transitorio Tercero llevan la condición de operar sin Clave de Registro
ok 75 - JUR-011: los plazos del transitorio Tercero llevan la condición de operar sin Clave de Registro
  ---
  duration_ms: 0.22176
  type: 'test'
  ...
# Subtest: JUR-011: cada evento cita un solo transitorio; no se agrupan destinatarios distintos
ok 76 - JUR-011: cada evento cita un solo transitorio; no se agrupan destinatarios distintos
  ---
  duration_ms: 0.204094
  type: 'test'
  ...
# Subtest: JUR-011: topes de 2028 a 2030 individualizados y convalidación de 180 días como plazo de autoridad
ok 77 - JUR-011: topes de 2028 a 2030 individualizados y convalidación de 180 días como plazo de autoridad
  ---
  duration_ms: 0.209792
  type: 'test'
  ...
# Subtest: JUR-011/TEC-016: el ICS incluye la naturaleza de cada evento y no duplica UID
ok 78 - JUR-011/TEC-016: el ICS incluye la naturaleza de cada evento y no duplica UID
  ---
  duration_ms: 44.213464
  type: 'test'
  ...
# Subtest: JUR-006: FIS-2027-010 localiza el párrafo quinto del art. 153 y distingue PM y PF
ok 79 - JUR-006: FIS-2027-010 localiza el párrafo quinto del art. 153 y distingue PM y PF
  ---
  duration_ms: 0.189121
  type: 'test'
  ...
# Subtest: R2-001: FIS-2027-009 usa el texto legal ("parte efectivamente recibida u otorgada") y la excepción del art. 27 fr. XVIII
ok 80 - R2-001: FIS-2027-009 usa el texto legal ("parte efectivamente recibida u otorgada") y la excepción del art. 27 fr. XVIII
  ---
  duration_ms: 0.192466
  type: 'test'
  ...
# Subtest: R2-002: ADU-2026-001 en revisión; el plazo de la autoridad no se asigna al importador; multas del art. 185 acotadas
ok 81 - R2-002: ADU-2026-001 en revisión; el plazo de la autoridad no se asigna al importador; multas del art. 185 acotadas
  ---
  duration_ms: 0.169933
  type: 'test'
  ...
# Subtest: JUR-020: la consulta del art. 23 Quáter 1 y los nuevos avisos son facultades; el Décimo incluye entidades financieras
ok 82 - JUR-020: la consulta del art. 23 Quáter 1 y los nuevos avisos son facultades; el Décimo incluye entidades financieras
  ---
  duration_ms: 0.1613
  type: 'test'
  ...
# Subtest: TEC-020: salto de línea, espacios o caracteres de control antes de una fórmula también se neutralizan
ok 83 - TEC-020: salto de línea, espacios o caracteres de control antes de una fórmula también se neutralizan
  ---
  duration_ms: 0.395698
  type: 'test'
  ...
# Subtest: captura: separador de miles con coma, decimales conservados y lectura de "$" y comas
ok 84 - captura: separador de miles con coma, decimales conservados y lectura de "$" y comas
  ---
  duration_ms: 0.4978
  type: 'test'
  ...
# Subtest: R3-001: un plazo condicionado se evalúa como aplica / no aplica / no determinado
ok 85 - R3-001: un plazo condicionado se evalúa como aplica / no aplica / no determinado
  ---
  duration_ms: 2.241513
  type: 'test'
  ...
# Subtest: R3-001: un participante con Clave de Registro no recibe alertas del transitorio Tercero
ok 86 - R3-001: un participante con Clave de Registro no recibe alertas del transitorio Tercero
  ---
  duration_ms: 9.790307
  type: 'test'
  ...
# Subtest: R3-001: sin confirmar la condición, el plazo aparece como condicionado, no como incumplimiento
ok 87 - R3-001: sin confirmar la condición, el plazo aparece como condicionado, no como incumplimiento
  ---
  duration_ms: 0.222911
  type: 'test'
  ...
# Subtest: R3-001: perfiles vacíos ya no equivalen a "todos": se usan los perfiles directos o condicionados del registro
ok 88 - R3-001: perfiles vacíos ya no equivalen a "todos": se usan los perfiles directos o condicionados del registro
  ---
  duration_ms: 0.559863
  type: 'test'
  ...
# Subtest: R3-001 / JUR-020: condiciones de los transitorios Tercero y Décimo Segundo de las Reglas LFPIORPI
ok 89 - R3-001 / JUR-020: condiciones de los transitorios Tercero y Décimo Segundo de las Reglas LFPIORPI
  ---
  duration_ms: 0.35
  type: 'test'
  ...
# Subtest: JUR-011 (R3): el titular de marca ya no recibe la alerta de reportes del art. 67 (caso del auditor)
ok 90 - JUR-011 (R3): el titular de marca ya no recibe la alerta de reportes del art. 67 (caso del auditor)
  ---
  duration_ms: 0.455998
  type: 'test'
  ...
# Subtest: JUR-011 (R3): P10 es el inicio de la obligación de reportes; la primera entrega vence el 29/02/2028 (P23)
ok 91 - JUR-011 (R3): P10 es el inicio de la obligación de reportes; la primera entrega vence el 29/02/2028 (P23)
  ---
  duration_ms: 0.512522
  type: 'test'
  ...
# Subtest: JUR-011 (R3): P5 incluye darlos a conocer a las autoridades; P12 es el régimen de registro; P15 tiene destinatario y condición
ok 92 - JUR-011 (R3): P5 incluye darlos a conocer a las autoridades; P12 es el régimen de registro; P15 tiene destinatario y condición
  ---
  duration_ms: 1.192113
  type: 'test'
  ...
# Subtest: JUR-011 (R3): eventos para todos los participantes incluyen empresas especializadas
ok 93 - JUR-011 (R3): eventos para todos los participantes incluyen empresas especializadas
  ---
  duration_ms: 1.016912
  type: 'test'
  ...
# Subtest: R3-003: un plazo futuro de entrega marcado "Hecho" deja de ser el próximo (caso del auditor)
ok 94 - R3-003: un plazo futuro de entrega marcado "Hecho" deja de ser el próximo (caso del auditor)
  ---
  duration_ms: 0.729665
  type: 'test'
  ...
# Subtest: R3-003: una obligación continua marcada "Hecho" se reporta como implementada, no como cumplida y olvidada
ok 95 - R3-003: una obligación continua marcada "Hecho" se reporta como implementada, no como cumplida y olvidada
  ---
  duration_ms: 0.618629
  type: 'test'
  ...
# Subtest: R3-002: SBC entre dos rangos publicados → clasificación no determinada con ambas tasas (caso del auditor)
ok 96 - R3-002: SBC entre dos rangos publicados → clasificación no determinada con ambas tasas (caso del auditor)
  ---
  duration_ms: 0.879949
  type: 'test'
  ...
# Subtest: R2-001 (R3): la excepción exige el CFDI del anticipo y el de la totalidad de la operación, sin heredar el plazo del párrafo segundo
ok 97 - R2-001 (R3): la excepción exige el CFDI del anticipo y el de la totalidad de la operación, sin heredar el plazo del párrafo segundo
  ---
  duration_ms: 0.17462
  type: 'test'
  ...
# Subtest: JUR-020 (R3): Reglamento LFPIORPI con articulado leído y evidencia; periodos y plazo de la SHCP en las Reglas
ok 98 - JUR-020 (R3): Reglamento LFPIORPI con articulado leído y evidencia; periodos y plazo de la SHCP en las Reglas
  ---
  duration_ms: 0.288739
  type: 'test'
  ...
# Subtest: R3-001 (validador): condiciones inexistentes, de tipo equivocado, en plazos que no son obligación y con valor inicial
ok 99 - R3-001 (validador): condiciones inexistentes, de tipo equivocado, en plazos que no son obligación y con valor inicial
  ---
  duration_ms: 375.949361
  type: 'test'
  ...
# Subtest: PRO-002 (R3): la build incluida es de publicación y verificar-build rechaza una build de revisión
ok 100 - PRO-002 (R3): la build incluida es de publicación y verificar-build rechaza una build de revisión
  ---
  duration_ms: 90.701194
  type: 'test'
  ...
# Subtest: R4-001: P10 enumera los cinco reportes del art. 67 con periodicidad y destinatarios
ok 101 - R4-001: P10 enumera los cinco reportes del art. 67 con periodicidad y destinatarios
  ---
  duration_ms: 1.769201
  type: 'test'
  ...
# Subtest: R4-001: primeras entregas derivadas por reporte, destinatario y periodicidad
ok 102 - R4-001: primeras entregas derivadas por reporte, destinatario y periodicidad
  ---
  duration_ms: 0.475617
  type: 'test'
  ...
# Subtest: R4-001: un emisor no recibe el reporte trimestral de adquirentes ni a la inversa
ok 103 - R4-001: un emisor no recibe el reporte trimestral de adquirentes ni a la inversa
  ---
  duration_ms: 10.671907
  type: 'test'
  ...
# Subtest: R4-001: las fechas derivadas no se exportan al ICS
ok 104 - R4-001: las fechas derivadas no se exportan al ICS
  ---
  duration_ms: 36.811494
  type: 'test'
  ...
# Subtest: R4-001: P15 conserva el alcance literal del transitorio Quinto
ok 105 - R4-001: P15 conserva el alcance literal del transitorio Quinto
  ---
  duration_ms: 0.252476
  type: 'test'
  ...
# Subtest: R4-001: evidencia por afirmación de las fracciones I y II del art. 67 y pendiente de interpretación declarado
ok 106 - R4-001: evidencia por afirmación de las fracciones I y II del art. 67 y pendiente de interpretación declarado
  ---
  duration_ms: 0.281158
  type: 'test'
  ...
# Subtest: R4-002: una obligación continua marcada "Hecho" sigue implementada antes, el día y después de su fecha (caso del auditor)
ok 107 - R4-002: una obligación continua marcada "Hecho" sigue implementada antes, el día y después de su fecha (caso del auditor)
  ---
  duration_ms: 0.499012
  type: 'test'
  ...
# Subtest: R4-002: una entrega única marcada "Hecho" es anticipada antes de su fecha y cumplida después
ok 108 - R4-002: una entrega única marcada "Hecho" es anticipada antes de su fecha y cumplida después
  ---
  duration_ms: 0.325354
  type: 'test'
  ...
# Subtest: R4-002: los periodos y el manual de PLD se modelan como obligaciones continuas
ok 109 - R4-002: los periodos y el manual de PLD se modelan como obligaciones continuas
  ---
  duration_ms: 1.868318
  type: 'test'
  ...
# Subtest: R4-003: ninguna documentación activa afirma que el art. 153 fija la fecha de entero
ok 110 - R4-003: ninguna documentación activa afirma que el art. 153 fija la fecha de entero
  ---
  duration_ms: 6.702165
  type: 'test'
  ...
# Subtest: R4-004: el art. 41 del Reglamento se atribuye a las entidades colegiadas
ok 111 - R4-004: el art. 41 del Reglamento se atribuye a las entidades colegiadas
  ---
  duration_ms: 0.476719
  type: 'test'
  ...
# Subtest: R4-004: el manual del transitorio Tercero debe existir desde el 01/03/2027; el requerimiento solo condiciona ponerlo a disposición
ok 112 - R4-004: el manual del transitorio Tercero debe existir desde el 01/03/2027; el requerimiento solo condiciona ponerlo a disposición
  ---
  duration_ms: 0.177003
  type: 'test'
  ...
# Subtest: R4-005: con un próximo plazo, se avisa del condicionado que vence antes (caso del auditor)
ok 113 - R4-005: con un próximo plazo, se avisa del condicionado que vence antes (caso del auditor)
  ---
  duration_ms: 1.016211
  type: 'test'
  ...
# Subtest: R4-005: vencidos y condicionados se muestran a la vez; sin condicionados no hay aviso
ok 114 - R4-005: vencidos y condicionados se muestran a la vez; sin condicionados no hay aviso
  ---
  duration_ms: 0.430871
  type: 'test'
  ...
# Subtest: R4-005: la tabla de riesgos pinta todos los avisos del motor, no una versión abreviada
ok 115 - R4-005: la tabla de riesgos pinta todos los avisos del motor, no una versión abreviada
  ---
  duration_ms: 0.214419
  type: 'test'
  ...
# Subtest: Revisión: ninguna documentación activa extiende el segundo semestre de 2027 a todos los reportes ni usa la redacción vaga del Quinto
ok 116 - Revisión: ninguna documentación activa extiende el segundo semestre de 2027 a todos los reportes ni usa la redacción vaga del Quinto
  ---
  duration_ms: 5.116047
  type: 'test'
  ...
# Subtest: Revisión: FIS-2027-010 verificado no conserva la observación de que el párrafo del art. 153 no se confirmó
ok 117 - Revisión: FIS-2027-010 verificado no conserva la observación de que el párrafo del art. 153 no se confirmó
  ---
  duration_ms: 0.320576
  type: 'test'
  ...
# Subtest: Revisión: una obligación continua iniciada y no confirmada está "en vigor", no "vencida"
ok 118 - Revisión: una obligación continua iniciada y no confirmada está "en vigor", no "vencida"
  ---
  duration_ms: 0.24204
  type: 'test'
  ...
# Subtest: Revisión: un condicionado marcado "Hecho" deja de pedir confirmación; uno ya transcurrido lo dice
ok 119 - Revisión: un condicionado marcado "Hecho" deja de pedir confirmación; uno ya transcurrido lo dice
  ---
  duration_ms: 0.155711
  type: 'test'
  ...
# Subtest: Revisión: la entidad colegiada tiene exposición condicionada al art. 41, no directa a toda la reforma
ok 120 - Revisión: la entidad colegiada tiene exposición condicionada al art. 41, no directa a toda la reforma
  ---
  duration_ms: 0.084025
  type: 'test'
  ...
# Subtest: safeUrl: solo https sin credenciales y anclas internas simples
ok 121 - safeUrl: solo https sin credenciales y anclas internas simples
  ---
  duration_ms: 2.104329
  type: 'test'
  ...
# Subtest: h: los atributos on* en texto se descartan; solo se aceptan funciones como listener
ok 122 - h: los atributos on* en texto se descartan; solo se aceptan funciones como listener
  ---
  duration_ms: 1.089991
  type: 'test'
  ...
# Subtest: h: bloquea srcdoc, formaction, action, src, xlink:href; filtra href y style peligrosos
ok 123 - h: bloquea srcdoc, formaction, action, src, xlink:href; filtra href y style peligrosos
  ---
  duration_ms: 0.715925
  type: 'test'
  ...
# Subtest: h: el contenido de datos entra como nodo de texto, nunca como HTML
ok 124 - h: el contenido de datos entra como nodo de texto, nunca como HTML
  ---
  duration_ms: 0.377281
  type: 'test'
  ...
# Subtest: hostOficial: coincidencia exacta o subdominio; rechaza suplantaciones
ok 125 - hostOficial: coincidencia exacta o subdominio; rechaza suplantaciones
  ---
  duration_ms: 0.792278
  type: 'test'
  ...
# Subtest: almacenamiento: sin "Recordar" no se guardan datos; el tema sí
ok 126 - almacenamiento: sin "Recordar" no se guardan datos; el tema sí
  ---
  duration_ms: 0.70669
  type: 'test'
  ...
# Subtest: almacenamiento: con "Recordar" se guardan; al desactivarlo se borran de inmediato salvo el tema
ok 127 - almacenamiento: con "Recordar" se guardan; al desactivarlo se borran de inmediato salvo el tema
  ---
  duration_ms: 1.435525
  type: 'test'
  ...
# Subtest: almacenamiento: "Borrar datos locales" elimina todo, incluido el tema
ok 128 - almacenamiento: "Borrar datos locales" elimina todo, incluido el tema
  ---
  duration_ms: 0.39037
  type: 'test'
  ...
# Subtest: almacenamiento: no toca claves ajenas al prefijo de la herramienta
ok 129 - almacenamiento: no toca claves ajenas al prefijo de la herramienta
  ---
  duration_ms: 0.363791
  type: 'test'
  ...
# Subtest: hostAutorizado: coincidencia exacta; ya no acepta cualquier subdominio de github.io
ok 130 - hostAutorizado: coincidencia exacta; ya no acepta cualquier subdominio de github.io
  ---
  duration_ms: 0.425923
  type: 'test'
  ...
# Subtest: hostAutorizado: hosts de revisión del titular por sufijo de dominio y no por subcadena (build de revisión)
ok 131 - hostAutorizado: hosts de revisión del titular por sufijo de dominio y no por subcadena (build de revisión)
  ---
  duration_ms: 0.232225
  type: 'test'
  ...
# Subtest: PRO-002 (R3): la build de publicación NO acepta hosts de revisión de Claude
ok 132 - PRO-002 (R3): la build de publicación NO acepta hosts de revisión de Claude
  ---
  duration_ms: 0.167799
  type: 'test'
  ...
# Subtest: index.html: CSP restrictiva y sin scripts en línea
ok 133 - index.html: CSP restrictiva y sin scripts en línea
  ---
  duration_ms: 0.794401
  type: 'test'
  ...
# Subtest: proteccion.js: declara expresamente que no proporciona confidencialidad (PRO-001)
ok 134 - proteccion.js: declara expresamente que no proporciona confidencialidad (PRO-001)
  ---
  duration_ms: 0.234028
  type: 'test'
  ...
# Subtest: datos reales: sin errores
ok 135 - datos reales: sin errores
  ---
  duration_ms: 141.886574
  type: 'test'
  ...
# Subtest: esquema: campo obligatorio ausente y enumeración inválida
ok 136 - esquema: campo obligatorio ausente y enumeración inválida
  ---
  duration_ms: 127.945771
  type: 'test'
  ...
# Subtest: DAT-006: fechas imposibles y posteriores al corte
ok 137 - DAT-006: fechas imposibles y posteriores al corte
  ---
  duration_ms: 243.548681
  type: 'test'
  ...
# Subtest: referencias: fuente, perfil y supuesto inexistentes
ok 138 - referencias: fuente, perfil y supuesto inexistentes
  ---
  duration_ms: 114.583629
  type: 'test'
  ...
# Subtest: DAT-003: fuente oficial con dominio no oficial; URL con credenciales o http
ok 139 - DAT-003: fuente oficial con dominio no oficial; URL con credenciales o http
  ---
  duration_ms: 111.756947
  type: 'test'
  ...
# Subtest: DAT-001: registro verificado con vigencia no verificada o con plazo sin verificar
ok 140 - DAT-001: registro verificado con vigencia no verificada o con plazo sin verificar
  ---
  duration_ms: 83.105181
  type: 'test'
  ...
# Subtest: DAT-002: plazo verificado sin localizador
ok 141 - DAT-002: plazo verificado sin localizador
  ---
  duration_ms: 43.96897
  type: 'test'
  ...
# Subtest: DAT-005: aplicabilidad duplicada, plazo anterior a publicación e historial desordenado
ok 142 - DAT-005: aplicabilidad duplicada, plazo anterior a publicación e historial desordenado
  ---
  duration_ms: 89.048247
  type: 'test'
  ...
# Subtest: IDs duplicados de registros y plazos
ok 143 - IDs duplicados de registros y plazos
  ---
  duration_ms: 49.347653
  type: 'test'
  ...
# Subtest: DAT-004: tipo de valor incoherente con la unidad; pendiente con valor inventado
ok 144 - DAT-004: tipo de valor incoherente con la unidad; pendiente con valor inventado
  ---
  duration_ms: 141.601536
  type: 'test'
  ...
# Subtest: cola de pendientes: incorporado sin destino válido
ok 145 - cola de pendientes: incorporado sin destino válido
  ---
  duration_ms: 38.871211
  type: 'test'
  ...
# Subtest: SEG-005: el escaneo detecta correos y términos privados en un repositorio de prueba
ok 146 - SEG-005: el escaneo detecta correos y términos privados en un repositorio de prueba
  ---
  duration_ms: 44.230995
  type: 'test'
  ...
# Subtest: DAT-001 (R2): un registro verificado no puede tener un pendiente sustantivo
ok 147 - DAT-001 (R2): un registro verificado no puede tener un pendiente sustantivo
  ---
  duration_ms: 32.348778
  type: 'test'
  ...
# Subtest: DAT-001 (R2): un registro en revisión debe declarar qué elemento sustantivo falta
ok 148 - DAT-001 (R2): un registro en revisión debe declarar qué elemento sustantivo falta
  ---
  duration_ms: 26.862481
  type: 'test'
  ...
# Subtest: DAT-002 (R2): verificado sin evidencia por afirmación, evidencia con fuente ajena o no oficial
ok 149 - DAT-002 (R2): verificado sin evidencia por afirmación, evidencia con fuente ajena o no oficial
  ---
  duration_ms: 127.853269
  type: 'test'
  ...
# Subtest: DAT-004 (R2): filas de tabla mal formadas, rangos traslapados, límites no crecientes y efecto desconocido
ok 150 - DAT-004 (R2): filas de tabla mal formadas, rangos traslapados, límites no crecientes y efecto desconocido
  ---
  duration_ms: 233.615517
  type: 'test'
  ...
# Subtest: DAT-006 (R2): fechas imposibles en historiales y fecha de corte inconsistente
ok 151 - DAT-006 (R2): fechas imposibles en historiales y fecha de corte inconsistente
  ---
  duration_ms: 122.176919
  type: 'test'
  ...
# Subtest: JUR-021 (R2): plazo con perfil inexistente, plazo de autoridad asignado a particulares y fecha derivada sin explicación
ok 152 - JUR-021 (R2): plazo con perfil inexistente, plazo de autoridad asignado a particulares y fecha derivada sin explicación
  ---
  duration_ms: 124.445978
  type: 'test'
  ...
# Subtest: SEG-005 (R2): el escaneo cubre package-lock.json, .py, .jsonl y cualquier archivo de texto
ok 153 - SEG-005 (R2): el escaneo cubre package-lock.json, .py, .jsonl y cualquier archivo de texto
  ---
  duration_ms: 38.456744
  type: 'test'
  ...
# Subtest: vendor/ajv2020.mjs coincide con el SHA-256 declarado en vendor/README.md
ok 154 - vendor/ajv2020.mjs coincide con el SHA-256 declarado en vendor/README.md
  ---
  duration_ms: 1.900686
  type: 'test'
  ...
# Subtest: la versión incluida es la misma que fija package-lock.json
ok 155 - la versión incluida es la misma que fija package-lock.json
  ---
  duration_ms: 1.122659
  type: 'test'
  ...
# Subtest: Ajv incluido compila y valida un esquema 2020-12
ok 156 - Ajv incluido compila y valida un esquema 2020-12
  ---
  duration_ms: 82.706162
  type: 'test'
  ...
# Subtest: si node_modules está instalado, su ajv es la misma versión
ok 157 - si node_modules está instalado, su ajv es la misma versión # SKIP node_modules no instalado
  ---
  duration_ms: 0.225966
  type: 'test'
  ...
1..157
# tests 157
# suites 0
# pass 155
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 2545.721038

```

## verify_standalone.log

```text

> monitor-regulatorio-mexico@0.5.0 verify:standalone
> node scripts/verificar-build.mjs

OK: SHA-256 del HTML coincide con el manifiesto
OK: 18 archivos fuente idénticos a los usados en la build
OK: CSP: script-src autoriza exactamente los 2 scripts incrustados
OK: Build de publicación: no acepta hosts de revisión de Claude
OK: Datos incrustados idénticos a data/ (6 archivos)
OK: Contiene autoría
OK: Contiene LinkedIn
OK: Contiene aviso de derechos
OK: Contiene versión 0.5.0
Build 0.5.0 generada 2026-12-07T17:42:36.429Z con node v22.23.5, esbuild 0.28.2, ofuscada: true
Verificación de la build OK

```

## npm-ping.log

```text
npm notice PING https://registry.npmjs.org/
npm error code EAI_AGAIN
npm error syscall getaddrinfo
npm error errno EAI_AGAIN
npm error request to https://registry.npmjs.org/-/ping failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org
npm error A complete log of this run can be found in: /home/oai/.npm/_logs/2026-12-07T17_46_43_101Z-debug-0.log

```

## probe.mjs

```text
import {urgencia,avisosUrgencia,plazoParaPerfiles,generarICS} from './monitor-regulatorio-mexico/js/calc.js';
import fs from 'node:fs';
const rr=JSON.parse(fs.readFileSync(new URL('./monitor-regulatorio-mexico/data/reformas.json',import.meta.url))).reformas;
const r=rr.find(x=>x.id==='PLD-2026-003'); const p=r.plazos.find(p=>p.id.endsWith('-P4')); const one={...r,plazos:[p]};
for(const hoy of ['2027-02-28','2027-03-01','2027-03-02']) for(const hecho of [false,true]) {const u=urgencia(one,hoy,{perfiles:['actividad_vulnerable'],supuestos:{pld_alta_90_dias:true},cumplidos:new Set(hecho?[p.id]:[])}); console.log(JSON.stringify({hoy,hecho,estado:u.estado,nombre:u.nombre,implementadas:u.implementadas.length,cumplidos:u.cumplidos.length,vencidos:u.vencidos.length,enVigor:u.enVigor.length}));}
const pag=rr.find(x=>x.id==='PAG-2026-006'); const p24=pag.plazos.find(p=>p.id.endsWith('-P24'));
for(const perfiles of [['emisor_tarjetas'],['emisor_tarjetas','ifpe'],['adquirente'],['agregador']]) console.log(JSON.stringify({perfiles,p24:plazoParaPerfiles(p24,perfiles,pag),urgencia:urgencia({...pag,plazos:[p24]},'2028-02-01',{perfiles}).estado}));
console.log('AVISOS',JSON.stringify(avisosUrgencia(urgencia(pag,'2027-02-01',{perfiles:['emisor_tarjetas']}))));
console.log('ICS P23-P26',/PAG-2026-006-P2[3-6]/.test(generarICS(rr,new Map(),'20261207T000000Z').texto));

```

## probe.log

```text
{"hoy":"2027-02-28","hecho":false,"estado":"proximo","nombre":"Este mes","implementadas":0,"cumplidos":0,"vencidos":0,"enVigor":0}
{"hoy":"2027-02-28","hecho":true,"estado":"cumplido","nombre":"Obligaciones continuas marcadas como implementadas (la implementación no acredita cumplimiento permanente)","implementadas":1,"cumplidos":0,"vencidos":0,"enVigor":0}
{"hoy":"2027-03-01","hecho":false,"estado":"proximo","nombre":"Este mes","implementadas":0,"cumplidos":0,"vencidos":0,"enVigor":0}
{"hoy":"2027-03-01","hecho":true,"estado":"cumplido","nombre":"Obligaciones continuas marcadas como implementadas (la implementación no acredita cumplimiento permanente)","implementadas":1,"cumplidos":0,"vencidos":0,"enVigor":0}
{"hoy":"2027-03-02","hecho":false,"estado":"en_vigor","nombre":"Obligación continua en vigor desde el 2027-03-01: confirma su implementación en el checklist","implementadas":0,"cumplidos":0,"vencidos":0,"enVigor":1}
{"hoy":"2027-03-02","hecho":true,"estado":"cumplido","nombre":"Obligaciones continuas marcadas como implementadas (la implementación no acredita cumplimiento permanente)","implementadas":1,"cumplidos":0,"vencidos":0,"enVigor":0}
{"perfiles":["emisor_tarjetas"],"p24":true,"urgencia":"proximo"}
{"perfiles":["emisor_tarjetas","ifpe"],"p24":true,"urgencia":"proximo"}
{"perfiles":["adquirente"],"p24":true,"urgencia":"proximo"}
{"perfiles":["agregador"],"p24":true,"urgencia":"proximo"}
AVISOS [{"tipo":"condicional","texto":"5 plazo(s) condicionado(s) sin confirmar; 1 vence(n) antes del próximo, el primero el 2027-03-30. Confírmalos en \"Condiciones de plazos específicos\"."}]
ICS P23-P26 false

```

## browser.log

```text
Chromium 144.0.7559.96

```

## browser.err

```text
Traceback (most recent call last):
  File "/mnt/data/r5work/browser.py", line 14, in <module>
    pg.goto(base+path+'#'+route,wait_until='domcontentloaded'); pg.locator('main h2').first.wait_for(timeout=5000); out['routes'][route]=[pg.locator('main h2').first.inner_text(),pg.evaluate('document.documentElement.scrollWidth > innerWidth + 1')]
    ~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/sync_api/_generated.py", line 9050, in goto
    self._sync(
    ~~~~~~~~~~^
        self._impl_obj.goto(
        ^^^^^^^^^^^^^^^^^^^^
            url=url, timeout=timeout, waitUntil=wait_until, referer=referer
            ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        )
        ^
    )
    ^
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ~~~~~~~~~~~^^
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/_impl/_page.py", line 552, in goto
    return await self._main_frame.goto(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/_impl/_frame.py", line 153, in goto
    await self._channel.send(
        "goto", self._navigation_timeout, locals_to_params(locals())
    )
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/_impl/_connection.py", line 69, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    ...<3 lines>...
    )
    ^
  File "/opt/pyvenv/lib/python3.13/site-packages/playwright/_impl/_connection.py", line 559, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at http://127.0.0.1:41353/index.html#inicio
Call log:
  - navigating to "http://127.0.0.1:41353/index.html#inicio", waiting until "domcontentloaded"


```
