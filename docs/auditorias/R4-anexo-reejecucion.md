# Anexo — Reejecución técnica independiente R4

**Fecha:** 7 de diciembre de 2026.

Este anexo contiene las salidas completas de una nueva ejecución realizada por ChatGPT durante la exportación del informe. No es una reconstrucción de los logs originales de la auditoría ni evidencia generada por Claude. No se repitió el cotejo jurídico ni la navegación, ni se ejecutó `npm ci` o `npm ping` en esta sesión. Se configuró `npm_config_offline=true`; no se estableció aislamiento de red adicional. Se trabajó sobre una extracción temporal, sin modificar el ZIP.

## 1. Integridad y entorno

- Archivo: `monitor-regulatorio-mexico-v0.4.0.zip`
- Tamaño: 509,465 bytes
- SHA-256 esperado, inicial y final: `7890448f95fde26d61544ee6e65a158d44e8980db9288eb8eaaef4758a057ad2`
- CRC: sin errores (`unzip -t` y comprobación ZIP)
- Entradas: 98
- Node.js: v22.16.0
- npm: 10.9.2
- IDs de matriz: 71; IDs exportados: 71; coincidencia de conjuntos: exacta.

## 2. Resumen de resultados

| Comando | Exit code | Resultado |
|---|---:|---|
| `npm run validate` | 0 | Validación OK |
| `npm run test` (equivalente a `npm test`) | 0 | 137 pruebas: 135 aprobadas, 0 fallidas, 2 omitidas |
| `npm run verify:standalone` | 0 | Build de publicación verificada por el script del proyecto |

Omisiones: prueba 58 (esbuild no instalado), prueba 137 (`node_modules` no instalado). No se contabilizan como aprobadas.

## 3. Salidas completas de la reejecución

### `npm run validate`

Exit code: `0`. Salida estándar y error estándar combinadas.

```text

> monitor-regulatorio-mexico@0.4.0 validate
> node scripts/validate-data.mjs

Registros: 29 (verificados 26, en revisión 3); cola activa: 18 (+5 incorporados); fuentes: 33; parámetros: 35
Términos privados cargados: 0
Validación OK
```

### `npm run test`

Exit code: `0`. Salida estándar y error estándar combinadas.

```text

> monitor-regulatorio-mexico@0.4.0 test
> node --test tests/*.test.mjs

TAP version 13
# Subtest: parámetros: el simulador toma los factores de parametros.json
ok 1 - parámetros: el simulador toma los factores de parametros.json
  ---
  duration_ms: 2.102764
  type: 'test'
  ...
# Subtest: parámetros: un parámetro faltante detiene el simulador
ok 2 - parámetros: un parámetro faltante detiene el simulador
  ---
  duration_ms: 0.643464
  type: 'test'
  ...
# Subtest: DAT-007: modificar un parámetro cambia el resultado del simulador
ok 3 - DAT-007: modificar un parámetro cambia el resultado del simulador
  ---
  duration_ms: 18.466509
  type: 'test'
  ...
# Subtest: num: vacío y texto no numérico no equivalen a cero (TEC-006)
ok 4 - num: vacío y texto no numérico no equivalen a cero (TEC-006)
  ---
  duration_ms: 0.379565
  type: 'test'
  ...
# Subtest: jornada: regresión v0.1 (25 personas, $18,000, 48→46 = $234,782.61 anual)
ok 5 - jornada: regresión v0.1 (25 personas, $18,000, 48→46 = $234,782.61 anual)
  ---
  duration_ms: 0.366335
  type: 'test'
  ...
# Subtest: jornada: fronteras 48/46/44/42/40 según parámetros
ok 6 - jornada: fronteras 48/46/44/42/40 según parámetros
  ---
  duration_ms: 1.719805
  type: 'test'
  ...
# Subtest: jornada: vacíos, negativos, decimales y fuera de rango se rechazan
ok 7 - jornada: vacíos, negativos, decimales y fuera de rango se rechazan
  ---
  duration_ms: 0.418795
  type: 'test'
  ...
# Subtest: Capítulo X: umbral de ingresos exacto, inferior y superior (art. 78-A: "superiores a")
ok 8 - Capítulo X: umbral de ingresos exacto, inferior y superior (art. 78-A: "superiores a")
  ---
  duration_ms: 0.329108
  type: 'test'
  ...
# Subtest: Capítulo X: requisitos concurrentes (residencia y Título II)
ok 9 - Capítulo X: requisitos concurrentes (residencia y Título II)
  ---
  duration_ms: 0.689164
  type: 'test'
  ...
# Subtest: Capítulo X: caso I (deducciones ≤ factor de comparación) aplica el factor límite
ok 10 - Capítulo X: caso I (deducciones ≤ factor de comparación) aplica el factor límite
  ---
  duration_ms: 0.51493
  type: 'test'
  ...
# Subtest: Capítulo X: frontera exacta del factor de comparación cae en caso I; un centavo más, caso II
ok 11 - Capítulo X: frontera exacta del factor de comparación cae en caso I; un centavo más, caso II
  ---
  duration_ms: 0.404012
  type: 'test'
  ...
# Subtest: Capítulo X: caso II topa al monto de comparación y limita pérdidas al factor
ok 12 - Capítulo X: caso II topa al monto de comparación y limita pérdidas al factor
  ---
  duration_ms: 0.196578
  type: 'test'
  ...
# Subtest: Capítulo X: deducciones pendientes suman al total sujeto a límite
ok 13 - Capítulo X: deducciones pendientes suman al total sujeto a límite
  ---
  duration_ms: 0.143277
  type: 'test'
  ...
# Subtest: Capítulo X: PTU disminuye la utilidad (TEC-002)
ok 14 - Capítulo X: PTU disminuye la utilidad (TEC-002)
  ---
  duration_ms: 0.150298
  type: 'test'
  ...
# Subtest: Capítulo X: pérdida fiscal conserva su signo y no aplica pérdidas (TEC-001)
ok 15 - Capítulo X: pérdida fiscal conserva su signo y no aplica pérdidas (TEC-001)
  ---
  duration_ms: 0.262057
  type: 'test'
  ...
# Subtest: Capítulo X: escenario exacto de la auditoría TEC-001 (ingresos 100 mdp, deducciones 110 mdp)
ok 16 - Capítulo X: escenario exacto de la auditoría TEC-001 (ingresos 100 mdp, deducciones 110 mdp)
  ---
  duration_ms: 0.155566
  type: 'test'
  ...
# Subtest: Capítulo X: escenarios A y B difieren cuando sin límites hay pérdida (interpretación del art. 78-A)
ok 17 - Capítulo X: escenarios A y B difieren cuando sin límites hay pérdida (interpretación del art. 78-A)
  ---
  duration_ms: 0.145971
  type: 'test'
  ...
# Subtest: Capítulo X: causales del art. 78-E (total, parcial, condicionada, desconocida)
ok 18 - Capítulo X: causales del art. 78-E (total, parcial, condicionada, desconocida)
  ---
  duration_ms: 0.262227
  type: 'test'
  ...
# Subtest: Capítulo X: entradas vacías, negativas o no numéricas se rechazan
ok 19 - Capítulo X: entradas vacías, negativas o no numéricas se rechazan
  ---
  duration_ms: 0.243158
  type: 'test'
  ...
# Subtest: coeficiente: factor A cuando deducciones ≤ comparación, factor B cuando la superan
ok 20 - coeficiente: factor A cuando deducciones ≤ comparación, factor B cuando la superan
  ---
  duration_ms: 0.3239
  type: 'test'
  ...
# Subtest: coeficiente: no aplica en el umbral exacto, a no residentes ni con causal total
ok 21 - coeficiente: no aplica en el umbral exacto, a no residentes ni con causal total
  ---
  duration_ms: 0.233234
  type: 'test'
  ...
# Subtest: coeficiente: valor sin redondear (la regla de redondeo no está verificada, TEC-004)
ok 22 - coeficiente: valor sin redondear (la regla de redondeo no está verificada, TEC-004)
  ---
  duration_ms: 0.182827
  type: 'test'
  ...
# Subtest: coeficiente: entradas inválidas
ok 23 - coeficiente: entradas inválidas
  ---
  duration_ms: 0.18471
  type: 'test'
  ...
# Subtest: CEAV: rango 1 hasta 1 SM inclusive; un centavo más pasa al rango 2
ok 24 - CEAV: rango 1 hasta 1 SM inclusive; un centavo más pasa al rango 2
  ---
  duration_ms: 0.426706
  type: 'test'
  ...
# Subtest: CEAV: cada frontera superior pertenece a su rango y la siguiente centésima al rango siguiente
ok 25 - CEAV: cada frontera superior pertenece a su rango y la siguiente centésima al rango siguiente
  ---
  duration_ms: 0.500047
  type: 'test'
  ...
# Subtest: CEAV: porcentaje según el ejercicio elegido (TEC-007)
ok 26 - CEAV: porcentaje según el ejercicio elegido (TEC-007)
  ---
  duration_ms: 0.151509
  type: 'test'
  ...
# Subtest: CEAV: ejercicio no soportado y unidades inválidas se rechazan
ok 27 - CEAV: ejercicio no soportado y unidades inválidas se rechazan
  ---
  duration_ms: 0.180834
  type: 'test'
  ...
# Subtest: CEAV: SBC mayor a 1 SM pero no mayor a 1 UMA genera nota de mezcla de unidades
ok 28 - CEAV: SBC mayor a 1 SM pero no mayor a 1 UMA genera nota de mezcla de unidades
  ---
  duration_ms: 0.143447
  type: 'test'
  ...
# Subtest: ISN: cálculo y validación
ok 29 - ISN: cálculo y validación
  ---
  duration_ms: 0.175586
  type: 'test'
  ...
# Subtest: bandas: 0 no aplica, null indeterminado y fronteras 4/5, 9/10, 16/17, 25
ok 30 - bandas: 0 no aplica, null indeterminado y fronteras 4/5, 9/10, 16/17, 25
  ---
  duration_ms: 0.184529
  type: 'test'
  ...
# Subtest: exposición: el índice alcanza 25 (impacto 5 × directa 5, TEC-012)
ok 31 - exposición: el índice alcanza 25 (impacto 5 × directa 5, TEC-012)
  ---
  duration_ms: 0.615542
  type: 'test'
  ...
# Subtest: exposición: perfiles simultáneos toman el mayor y desglosan cada uno
ok 32 - exposición: perfiles simultáneos toman el mayor y desglosan cada uno
  ---
  duration_ms: 0.175055
  type: 'test'
  ...
# Subtest: exposición: cada entrada evalúa sus propios supuestos (TEC-011)
ok 33 - exposición: cada entrada evalúa sus propios supuestos (TEC-011)
  ---
  duration_ms: 0.248466
  type: 'test'
  ...
# Subtest: exposición: no aplicable, no determinada, perfil sin documentar y registro pendiente
ok 34 - exposición: no aplicable, no determinada, perfil sin documentar y registro pendiente
  ---
  duration_ms: 0.316269
  type: 'test'
  ...
# Subtest: índice: sustento provisional en registros en revisión (TEC-009)
ok 35 - índice: sustento provisional en registros en revisión (TEC-009)
  ---
  duration_ms: 0.578066
  type: 'test'
  ...
# Subtest: urgencia: próximo con escalas 30/90/180/365 días
ok 36 - urgencia: próximo con escalas 30/90/180/365 días
  ---
  duration_ms: 0.393646
  type: 'test'
  ...
# Subtest: urgencia: vencido, sin plazo y plazos sin verificar
ok 37 - urgencia: vencido, sin plazo y plazos sin verificar
  ---
  duration_ms: 0.321057
  type: 'test'
  ...
# Subtest: estado temporal: usa vigencia verificada (TEC-014)
ok 38 - estado temporal: usa vigencia verificada (TEC-014)
  ---
  duration_ms: 0.238572
  type: 'test'
  ...
# Subtest: diasEntre: años bisiestos y cambio de año
ok 39 - diasEntre: años bisiestos y cambio de año
  ---
  duration_ms: 0.104979
  type: 'test'
  ...
# Subtest: checklist: el modelo y el mapa de estados se sincronizan (TEC-015)
ok 40 - checklist: el modelo y el mapa de estados se sincronizan (TEC-015)
  ---
  duration_ms: 2.561119
  type: 'test'
  ...
# Subtest: CSV: neutraliza fórmulas (=, +, -, @, tabulador, retorno)
ok 41 - CSV: neutraliza fórmulas (=, +, -, @, tabulador, retorno)
  ---
  duration_ms: 0.440747
  type: 'test'
  ...
# Subtest: CSV: comillas, comas, punto y coma, saltos de línea y Unicode
ok 42 - CSV: comillas, comas, punto y coma, saltos de línea y Unicode
  ---
  duration_ms: 0.355779
  type: 'test'
  ...
# Subtest: ICS: plegado por octetos UTF-8 sin partir caracteres (TEC-017)
ok 43 - ICS: plegado por octetos UTF-8 sin partir caracteres (TEC-017)
  ---
  duration_ms: 0.570734
  type: 'test'
  ...
# Subtest: ICS: eventos = plazos verificados con fecha expresa; UID únicos; fechas válidas
ok 44 - ICS: eventos = plazos verificados con fecha expresa; UID únicos; fechas válidas
  ---
  duration_ms: 34.849062
  type: 'test'
  ...
# Subtest: ICS: fin de mes y fin de año (DTEND al día siguiente)
ok 45 - ICS: fin de mes y fin de año (DTEND al día siguiente)
  ---
  duration_ms: 0.384412
  type: 'test'
  ...
# Subtest: plazosPlanos: orden cronológico con sin fecha al final
ok 46 - plazosPlanos: orden cronológico con sin fecha al final
  ---
  duration_ms: 0.380546
  type: 'test'
  ...
# Subtest: validate-data.mjs termina sin errores
ok 47 - validate-data.mjs termina sin errores
  ---
  duration_ms: 325.908862
  type: 'test'
  ...
# Subtest: búsqueda sin acentos y con palabras vacías
ok 48 - búsqueda sin acentos y con palabras vacías
  ---
  duration_ms: 1.844574
  type: 'test'
  ...
# Subtest: filtros combinables
ok 49 - filtros combinables
  ---
  duration_ms: 0.533999
  type: 'test'
  ...
# Subtest: ningún valor desconocido representado con 0 en parámetros pendientes
ok 50 - ningún valor desconocido representado con 0 en parámetros pendientes
  ---
  duration_ms: 5.095949
  type: 'test'
  ...
# Subtest: regresión: los 20 registros de v0.1.0 siguen presentes
ok 51 - regresión: los 20 registros de v0.1.0 siguen presentes
  ---
  duration_ms: 0.532667
  type: 'test'
  ...
# Subtest: regresión: parámetros de v0.1.0 conservados (P-CEAV-2027 renombrado a P-CEAV-TABLA con ejercicios)
ok 52 - regresión: parámetros de v0.1.0 conservados (P-CEAV-2027 renombrado a P-CEAV-TABLA con ejercicios)
  ---
  duration_ms: 0.362118
  type: 'test'
  ...
# Subtest: regresión: los 15 módulos de la navegación siguen declarados
ok 53 - regresión: los 15 módulos de la navegación siguen declarados
  ---
  duration_ms: 0.531575
  type: 'test'
  ...
# Subtest: reglas 5 y 7: ningún registro en revisión con todos sus elementos marcados como verificados sin pendientes declarados
ok 54 - reglas 5 y 7: ningún registro en revisión con todos sus elementos marcados como verificados sin pendientes declarados
  ---
  duration_ms: 0.134724
  type: 'test'
  ...
# Subtest: regla 8: cada aplicabilidad usa un tipo de la taxonomía v0.2.0 y las condicionadas declaran condición
ok 55 - regla 8: cada aplicabilidad usa un tipo de la taxonomía v0.2.0 y las condicionadas declaran condición
  ---
  duration_ms: 0.346165
  type: 'test'
  ...
# Subtest: regresión v0.2.0: los 29 registros y todos sus plazos siguen presentes (ninguno se eliminó)
ok 56 - regresión v0.2.0: los 29 registros y todos sus plazos siguen presentes (ninguno se eliminó)
  ---
  duration_ms: 0.584325
  type: 'test'
  ...
# Subtest: build incluida: corresponde a las fuentes actuales, CSP por hash, datos idénticos y autoría (sin red)
ok 57 - build incluida: corresponde a las fuentes actuales, CSP por hash, datos idénticos y autoría (sin red)
  ---
  duration_ms: 36.202318
  type: 'test'
  ...
# Subtest: reconstrucción con esbuild en directorio temporal
ok 58 - reconstrucción con esbuild en directorio temporal # SKIP esbuild no está instalado (requiere npm ci con acceso al registro)
  ---
  duration_ms: 0.30392
  type: 'test'
  ...
# Subtest: TEC-006: jornada objetivo 1e-320 (caso del auditor) se rechaza y no produce Infinity
ok 59 - TEC-006: jornada objetivo 1e-320 (caso del auditor) se rechaza y no produce Infinity
  ---
  duration_ms: 1.548876
  type: 'test'
  ...
# Subtest: TEC-006: jornada fuera de 1-168 h se rechaza; 1 y 168 se aceptan
ok 60 - TEC-006: jornada fuera de 1-168 h se rechaza; 1 y 168 se aceptan
  ---
  duration_ms: 23.160469
  type: 'test'
  ...
# Subtest: TEC-008: S=200.49, U=100, M=100 (caso del auditor) ya no se redondea a 2.00 UMA
ok 61 - TEC-008: S=200.49, U=100, M=100 (caso del auditor) ya no se redondea a 2.00 UMA
  ---
  duration_ms: 0.676564
  type: 'test'
  ...
# Subtest: TEC-008: intervalos continuos en cada frontera, sin huecos
ok 62 - TEC-008: intervalos continuos en cada frontera, sin huecos
  ---
  duration_ms: 0.185541
  type: 'test'
  ...
# Subtest: TEC-008/DAT-004: con la tabla verificada el resultado ya no se rotula como no oficial; en revisión, sí
ok 63 - TEC-008/DAT-004: con la tabla verificada el resultado ya no se rotula como no oficial; en revisión, sí
  ---
  duration_ms: 0.360446
  type: 'test'
  ...
# Subtest: Cotejo 07/12/2026: los 16 porcentajes CEAV 2026 y 2027 coinciden con la tabla oficial del Segundo transitorio
ok 64 - Cotejo 07/12/2026: los 16 porcentajes CEAV 2026 y 2027 coinciden con la tabla oficial del Segundo transitorio
  ---
  duration_ms: 0.727702
  type: 'test'
  ...
# Subtest: JUR-018: NIF B-1 y B-3 verificadas con la carta del CINIF; ya no afirman aplicación "conjunta"
ok 65 - JUR-018: NIF B-1 y B-3 verificadas con la carta del CINIF; ya no afirman aplicación "conjunta"
  ---
  duration_ms: 0.318993
  type: 'test'
  ...
# Subtest: DAT-004: el simulador rechaza parámetros no verificados o de tipo inválido
ok 66 - DAT-004: el simulador rechaza parámetros no verificados o de tipo inválido
  ---
  duration_ms: 2.265621
  type: 'test'
  ...
# Subtest: JUR-003: sin revisar causales el resultado no es concluyente; "ninguna" sí lo es
ok 67 - JUR-003: sin revisar causales el resultado no es concluyente; "ninguna" sí lo es
  ---
  duration_ms: 3.184724
  type: 'test'
  ...
# Subtest: JUR-003: fr. VIII (parcial) y fr. IX (alcance indeterminado) no producen resultado concluyente
ok 68 - JUR-003: fr. VIII (parcial) y fr. IX (alcance indeterminado) no producen resultado concluyente
  ---
  duration_ms: 0.697587
  type: 'test'
  ...
# Subtest: JUR-003: coeficiente también marca no concluyente
ok 69 - JUR-003: coeficiente también marca no concluyente
  ---
  duration_ms: 0.286514
  type: 'test'
  ...
# Subtest: TEC-013: un vencido no se oculta cuando existe un plazo futuro (caso del auditor)
ok 70 - TEC-013: un vencido no se oculta cuando existe un plazo futuro (caso del auditor)
  ---
  duration_ms: 0.606739
  type: 'test'
  ...
# Subtest: TEC-013: marcar el plazo vencido como "Hecho" en el checklist lo pasa a cumplido
ok 71 - TEC-013: marcar el plazo vencido como "Hecho" en el checklist lo pasa a cumplido
  ---
  duration_ms: 0.461439
  type: 'test'
  ...
# Subtest: TEC-013: plazos de autoridad, facultades y vigencias no generan urgencia de obligación
ok 72 - TEC-013: plazos de autoridad, facultades y vigencias no generan urgencia de obligación
  ---
  duration_ms: 0.095414
  type: 'test'
  ...
# Subtest: TEC-013: checklist incluye un renglón por plazo de obligación y plazosCumplidos lo reconoce
ok 73 - TEC-013: checklist incluye un renglón por plazo de obligación y plazosCumplidos lo reconoce
  ---
  duration_ms: 2.111247
  type: 'test'
  ...
# Subtest: JUR-021: la urgencia solo considera plazos dirigidos a los perfiles elegidos
ok 74 - JUR-021: la urgencia solo considera plazos dirigidos a los perfiles elegidos
  ---
  duration_ms: 0.615803
  type: 'test'
  ...
# Subtest: JUR-011: los plazos del transitorio Tercero llevan la condición de operar sin Clave de Registro
ok 75 - JUR-011: los plazos del transitorio Tercero llevan la condición de operar sin Clave de Registro
  ---
  duration_ms: 0.178139
  type: 'test'
  ...
# Subtest: JUR-011: cada evento cita un solo transitorio; no se agrupan destinatarios distintos
ok 76 - JUR-011: cada evento cita un solo transitorio; no se agrupan destinatarios distintos
  ---
  duration_ms: 0.288267
  type: 'test'
  ...
# Subtest: JUR-011: topes de 2028 a 2030 individualizados y convalidación de 180 días como plazo de autoridad
ok 77 - JUR-011: topes de 2028 a 2030 individualizados y convalidación de 180 días como plazo de autoridad
  ---
  duration_ms: 0.203088
  type: 'test'
  ...
# Subtest: JUR-011/TEC-016: el ICS incluye la naturaleza de cada evento y no duplica UID
ok 78 - JUR-011/TEC-016: el ICS incluye la naturaleza de cada evento y no duplica UID
  ---
  duration_ms: 39.771809
  type: 'test'
  ...
# Subtest: JUR-006: FIS-2027-010 localiza el párrafo quinto del art. 153 y distingue PM y PF
ok 79 - JUR-006: FIS-2027-010 localiza el párrafo quinto del art. 153 y distingue PM y PF
  ---
  duration_ms: 0.207354
  type: 'test'
  ...
# Subtest: R2-001: FIS-2027-009 usa el texto legal ("parte efectivamente recibida u otorgada") y la excepción del art. 27 fr. XVIII
ok 80 - R2-001: FIS-2027-009 usa el texto legal ("parte efectivamente recibida u otorgada") y la excepción del art. 27 fr. XVIII
  ---
  duration_ms: 0.270179
  type: 'test'
  ...
# Subtest: R2-002: ADU-2026-001 en revisión; el plazo de la autoridad no se asigna al importador; multas del art. 185 acotadas
ok 81 - R2-002: ADU-2026-001 en revisión; el plazo de la autoridad no se asigna al importador; multas del art. 185 acotadas
  ---
  duration_ms: 0.202176
  type: 'test'
  ...
# Subtest: JUR-020: la consulta del art. 23 Quáter 1 y los nuevos avisos son facultades; el Décimo incluye entidades financieras
ok 82 - JUR-020: la consulta del art. 23 Quáter 1 y los nuevos avisos son facultades; el Décimo incluye entidades financieras
  ---
  duration_ms: 0.165801
  type: 'test'
  ...
# Subtest: TEC-020: salto de línea, espacios o caracteres de control antes de una fórmula también se neutralizan
ok 83 - TEC-020: salto de línea, espacios o caracteres de control antes de una fórmula también se neutralizan
  ---
  duration_ms: 0.420207
  type: 'test'
  ...
# Subtest: captura: separador de miles con coma, decimales conservados y lectura de "$" y comas
ok 84 - captura: separador de miles con coma, decimales conservados y lectura de "$" y comas
  ---
  duration_ms: 0.577785
  type: 'test'
  ...
# Subtest: R3-001: un plazo condicionado se evalúa como aplica / no aplica / no determinado
ok 85 - R3-001: un plazo condicionado se evalúa como aplica / no aplica / no determinado
  ---
  duration_ms: 1.373149
  type: 'test'
  ...
# Subtest: R3-001: un participante con Clave de Registro no recibe alertas del transitorio Tercero
ok 86 - R3-001: un participante con Clave de Registro no recibe alertas del transitorio Tercero
  ---
  duration_ms: 7.133645
  type: 'test'
  ...
# Subtest: R3-001: sin confirmar la condición, el plazo aparece como condicionado, no como incumplimiento
ok 87 - R3-001: sin confirmar la condición, el plazo aparece como condicionado, no como incumplimiento
  ---
  duration_ms: 0.170178
  type: 'test'
  ...
# Subtest: R3-001: perfiles vacíos ya no equivalen a "todos": se usan los perfiles directos o condicionados del registro
ok 88 - R3-001: perfiles vacíos ya no equivalen a "todos": se usan los perfiles directos o condicionados del registro
  ---
  duration_ms: 0.492295
  type: 'test'
  ...
# Subtest: R3-001 / JUR-020: condiciones de los transitorios Tercero y Décimo Segundo de las Reglas LFPIORPI
ok 89 - R3-001 / JUR-020: condiciones de los transitorios Tercero y Décimo Segundo de las Reglas LFPIORPI
  ---
  duration_ms: 0.453757
  type: 'test'
  ...
# Subtest: JUR-011 (R3): el titular de marca ya no recibe la alerta de reportes del art. 67 (caso del auditor)
ok 90 - JUR-011 (R3): el titular de marca ya no recibe la alerta de reportes del art. 67 (caso del auditor)
  ---
  duration_ms: 0.245762
  type: 'test'
  ...
# Subtest: JUR-011 (R3): P10 es el inicio de la obligación de reportes; la primera entrega vence el 29/02/2028 (P23)
ok 91 - JUR-011 (R3): P10 es el inicio de la obligación de reportes; la primera entrega vence el 29/02/2028 (P23)
  ---
  duration_ms: 0.346985
  type: 'test'
  ...
# Subtest: JUR-011 (R3): P5 incluye darlos a conocer a las autoridades; P12 es el régimen de registro; P15 tiene destinatario y condición
ok 92 - JUR-011 (R3): P5 incluye darlos a conocer a las autoridades; P12 es el régimen de registro; P15 tiene destinatario y condición
  ---
  duration_ms: 0.434689
  type: 'test'
  ...
# Subtest: JUR-011 (R3): eventos para todos los participantes incluyen empresas especializadas
ok 93 - JUR-011 (R3): eventos para todos los participantes incluyen empresas especializadas
  ---
  duration_ms: 0.54776
  type: 'test'
  ...
# Subtest: R3-003: un plazo futuro de entrega marcado "Hecho" deja de ser el próximo (caso del auditor)
ok 94 - R3-003: un plazo futuro de entrega marcado "Hecho" deja de ser el próximo (caso del auditor)
  ---
  duration_ms: 0.897759
  type: 'test'
  ...
# Subtest: R3-003: una obligación continua marcada "Hecho" se reporta como implementada, no como cumplida y olvidada
ok 95 - R3-003: una obligación continua marcada "Hecho" se reporta como implementada, no como cumplida y olvidada
  ---
  duration_ms: 0.269948
  type: 'test'
  ...
# Subtest: R3-002: SBC entre dos rangos publicados → clasificación no determinada con ambas tasas (caso del auditor)
ok 96 - R3-002: SBC entre dos rangos publicados → clasificación no determinada con ambas tasas (caso del auditor)
  ---
  duration_ms: 1.114908
  type: 'test'
  ...
# Subtest: R2-001 (R3): la excepción exige el CFDI del anticipo y el de la totalidad de la operación, sin heredar el plazo del párrafo segundo
ok 97 - R2-001 (R3): la excepción exige el CFDI del anticipo y el de la totalidad de la operación, sin heredar el plazo del párrafo segundo
  ---
  duration_ms: 0.164008
  type: 'test'
  ...
# Subtest: JUR-020 (R3): Reglamento LFPIORPI con articulado leído y evidencia; periodos y plazo de la SHCP en las Reglas
ok 98 - JUR-020 (R3): Reglamento LFPIORPI con articulado leído y evidencia; periodos y plazo de la SHCP en las Reglas
  ---
  duration_ms: 0.222377
  type: 'test'
  ...
# Subtest: R3-001 (validador): condiciones inexistentes, de tipo equivocado, en plazos que no son obligación y con valor inicial
ok 99 - R3-001 (validador): condiciones inexistentes, de tipo equivocado, en plazos que no son obligación y con valor inicial
  ---
  duration_ms: 387.013787
  type: 'test'
  ...
# Subtest: PRO-002 (R3): la build incluida es de publicación y verificar-build rechaza una build de revisión
ok 100 - PRO-002 (R3): la build incluida es de publicación y verificar-build rechaza una build de revisión
  ---
  duration_ms: 98.475211
  type: 'test'
  ...
# Subtest: safeUrl: solo https sin credenciales y anclas internas simples
ok 101 - safeUrl: solo https sin credenciales y anclas internas simples
  ---
  duration_ms: 1.83503
  type: 'test'
  ...
# Subtest: h: los atributos on* en texto se descartan; solo se aceptan funciones como listener
ok 102 - h: los atributos on* en texto se descartan; solo se aceptan funciones como listener
  ---
  duration_ms: 1.159456
  type: 'test'
  ...
# Subtest: h: bloquea srcdoc, formaction, action, src, xlink:href; filtra href y style peligrosos
ok 103 - h: bloquea srcdoc, formaction, action, src, xlink:href; filtra href y style peligrosos
  ---
  duration_ms: 0.611536
  type: 'test'
  ...
# Subtest: h: el contenido de datos entra como nodo de texto, nunca como HTML
ok 104 - h: el contenido de datos entra como nodo de texto, nunca como HTML
  ---
  duration_ms: 0.369409
  type: 'test'
  ...
# Subtest: hostOficial: coincidencia exacta o subdominio; rechaza suplantaciones
ok 105 - hostOficial: coincidencia exacta o subdominio; rechaza suplantaciones
  ---
  duration_ms: 0.651147
  type: 'test'
  ...
# Subtest: almacenamiento: sin "Recordar" no se guardan datos; el tema sí
ok 106 - almacenamiento: sin "Recordar" no se guardan datos; el tema sí
  ---
  duration_ms: 0.605918
  type: 'test'
  ...
# Subtest: almacenamiento: con "Recordar" se guardan; al desactivarlo se borran de inmediato salvo el tema
ok 107 - almacenamiento: con "Recordar" se guardan; al desactivarlo se borran de inmediato salvo el tema
  ---
  duration_ms: 1.168449
  type: 'test'
  ...
# Subtest: almacenamiento: "Borrar datos locales" elimina todo, incluido el tema
ok 108 - almacenamiento: "Borrar datos locales" elimina todo, incluido el tema
  ---
  duration_ms: 0.576924
  type: 'test'
  ...
# Subtest: almacenamiento: no toca claves ajenas al prefijo de la herramienta
ok 109 - almacenamiento: no toca claves ajenas al prefijo de la herramienta
  ---
  duration_ms: 0.626118
  type: 'test'
  ...
# Subtest: hostAutorizado: coincidencia exacta; ya no acepta cualquier subdominio de github.io
ok 110 - hostAutorizado: coincidencia exacta; ya no acepta cualquier subdominio de github.io
  ---
  duration_ms: 0.396911
  type: 'test'
  ...
# Subtest: hostAutorizado: hosts de revisión del titular por sufijo de dominio y no por subcadena (build de revisión)
ok 111 - hostAutorizado: hosts de revisión del titular por sufijo de dominio y no por subcadena (build de revisión)
  ---
  duration_ms: 0.15867
  type: 'test'
  ...
# Subtest: PRO-002 (R3): la build de publicación NO acepta hosts de revisión de Claude
ok 112 - PRO-002 (R3): la build de publicación NO acepta hosts de revisión de Claude
  ---
  duration_ms: 0.149757
  type: 'test'
  ...
# Subtest: index.html: CSP restrictiva y sin scripts en línea
ok 113 - index.html: CSP restrictiva y sin scripts en línea
  ---
  duration_ms: 0.71305
  type: 'test'
  ...
# Subtest: proteccion.js: declara expresamente que no proporciona confidencialidad (PRO-001)
ok 114 - proteccion.js: declara expresamente que no proporciona confidencialidad (PRO-001)
  ---
  duration_ms: 0.250179
  type: 'test'
  ...
# Subtest: datos reales: sin errores
ok 115 - datos reales: sin errores
  ---
  duration_ms: 132.956832
  type: 'test'
  ...
# Subtest: esquema: campo obligatorio ausente y enumeración inválida
ok 116 - esquema: campo obligatorio ausente y enumeración inválida
  ---
  duration_ms: 105.77015
  type: 'test'
  ...
# Subtest: DAT-006: fechas imposibles y posteriores al corte
ok 117 - DAT-006: fechas imposibles y posteriores al corte
  ---
  duration_ms: 173.060398
  type: 'test'
  ...
# Subtest: referencias: fuente, perfil y supuesto inexistentes
ok 118 - referencias: fuente, perfil y supuesto inexistentes
  ---
  duration_ms: 117.970679
  type: 'test'
  ...
# Subtest: DAT-003: fuente oficial con dominio no oficial; URL con credenciales o http
ok 119 - DAT-003: fuente oficial con dominio no oficial; URL con credenciales o http
  ---
  duration_ms: 90.817478
  type: 'test'
  ...
# Subtest: DAT-001: registro verificado con vigencia no verificada o con plazo sin verificar
ok 120 - DAT-001: registro verificado con vigencia no verificada o con plazo sin verificar
  ---
  duration_ms: 58.192331
  type: 'test'
  ...
# Subtest: DAT-002: plazo verificado sin localizador
ok 121 - DAT-002: plazo verificado sin localizador
  ---
  duration_ms: 33.758585
  type: 'test'
  ...
# Subtest: DAT-005: aplicabilidad duplicada, plazo anterior a publicación e historial desordenado
ok 122 - DAT-005: aplicabilidad duplicada, plazo anterior a publicación e historial desordenado
  ---
  duration_ms: 71.546092
  type: 'test'
  ...
# Subtest: IDs duplicados de registros y plazos
ok 123 - IDs duplicados de registros y plazos
  ---
  duration_ms: 31.248943
  type: 'test'
  ...
# Subtest: DAT-004: tipo de valor incoherente con la unidad; pendiente con valor inventado
ok 124 - DAT-004: tipo de valor incoherente con la unidad; pendiente con valor inventado
  ---
  duration_ms: 124.331572
  type: 'test'
  ...
# Subtest: cola de pendientes: incorporado sin destino válido
ok 125 - cola de pendientes: incorporado sin destino válido
  ---
  duration_ms: 26.937993
  type: 'test'
  ...
# Subtest: SEG-005: el escaneo detecta correos y términos privados en un repositorio de prueba
ok 126 - SEG-005: el escaneo detecta correos y términos privados en un repositorio de prueba
  ---
  duration_ms: 31.389937
  type: 'test'
  ...
# Subtest: DAT-001 (R2): un registro verificado no puede tener un pendiente sustantivo
ok 127 - DAT-001 (R2): un registro verificado no puede tener un pendiente sustantivo
  ---
  duration_ms: 24.792063
  type: 'test'
  ...
# Subtest: DAT-001 (R2): un registro en revisión debe declarar qué elemento sustantivo falta
ok 128 - DAT-001 (R2): un registro en revisión debe declarar qué elemento sustantivo falta
  ---
  duration_ms: 24.904574
  type: 'test'
  ...
# Subtest: DAT-002 (R2): verificado sin evidencia por afirmación, evidencia con fuente ajena o no oficial
ok 129 - DAT-002 (R2): verificado sin evidencia por afirmación, evidencia con fuente ajena o no oficial
  ---
  duration_ms: 107.123091
  type: 'test'
  ...
# Subtest: DAT-004 (R2): filas de tabla mal formadas, rangos traslapados, límites no crecientes y efecto desconocido
ok 130 - DAT-004 (R2): filas de tabla mal formadas, rangos traslapados, límites no crecientes y efecto desconocido
  ---
  duration_ms: 165.355797
  type: 'test'
  ...
# Subtest: DAT-006 (R2): fechas imposibles en historiales y fecha de corte inconsistente
ok 131 - DAT-006 (R2): fechas imposibles en historiales y fecha de corte inconsistente
  ---
  duration_ms: 104.13212
  type: 'test'
  ...
# Subtest: JUR-021 (R2): plazo con perfil inexistente, plazo de autoridad asignado a particulares y fecha derivada sin explicación
ok 132 - JUR-021 (R2): plazo con perfil inexistente, plazo de autoridad asignado a particulares y fecha derivada sin explicación
  ---
  duration_ms: 97.108161
  type: 'test'
  ...
# Subtest: SEG-005 (R2): el escaneo cubre package-lock.json, .py, .jsonl y cualquier archivo de texto
ok 133 - SEG-005 (R2): el escaneo cubre package-lock.json, .py, .jsonl y cualquier archivo de texto
  ---
  duration_ms: 29.018775
  type: 'test'
  ...
# Subtest: vendor/ajv2020.mjs coincide con el SHA-256 declarado en vendor/README.md
ok 134 - vendor/ajv2020.mjs coincide con el SHA-256 declarado en vendor/README.md
  ---
  duration_ms: 4.038166
  type: 'test'
  ...
# Subtest: la versión incluida es la misma que fija package-lock.json
ok 135 - la versión incluida es la misma que fija package-lock.json
  ---
  duration_ms: 2.030856
  type: 'test'
  ...
# Subtest: Ajv incluido compila y valida un esquema 2020-12
ok 136 - Ajv incluido compila y valida un esquema 2020-12
  ---
  duration_ms: 106.989766
  type: 'test'
  ...
# Subtest: si node_modules está instalado, su ajv es la misma versión
ok 137 - si node_modules está instalado, su ajv es la misma versión # SKIP node_modules no instalado
  ---
  duration_ms: 0.267015
  type: 'test'
  ...
1..137
# tests 137
# suites 0
# pass 135
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 2122.740492
```

### `npm run verify:standalone`

Exit code: `0`. Salida estándar y error estándar combinadas.

```text

> monitor-regulatorio-mexico@0.4.0 verify:standalone
> node scripts/verificar-build.mjs

OK: SHA-256 del HTML coincide con el manifiesto
OK: 18 archivos fuente idénticos a los usados en la build
OK: CSP: script-src autoriza exactamente los 2 scripts incrustados
OK: Build de publicación: no acepta hosts de revisión de Claude
OK: Datos incrustados idénticos a data/ (6 archivos)
OK: Contiene autoría
OK: Contiene LinkedIn
OK: Contiene aviso de derechos
OK: Contiene versión 0.4.0
Build 0.4.0 generada 2026-12-07T16:40:02.858Z con node v22.23.5, esbuild 0.28.2, ofuscada: true
Verificación de la build OK
```

## 4. Limitaciones

La verificación de la build corresponde a la ejecución del verificador suministrado por el proyecto, no a una reconstrucción ni prueba de navegador. El registro npm, pruebas con dependencias instaladas, npm audit, privacidad reservada, CI y cotejo jurídico no se certifican en esta reejecución. Los resultados anteriores de R4 y la evidencia de Claude se distinguen en el informe principal.
