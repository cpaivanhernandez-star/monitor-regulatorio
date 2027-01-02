# Cambios

Formato basado en "Keep a Changelog". Versionado semántico para el esquema de datos y la aplicación.

## [0.9.0] — 2027-01-01 (cierre de temas con texto oficial disponible)

- **Nuevos:** FIN-2018-002 (reportes y capital de fintech), FIN-2011-001 (transmisores de dinero), FIN-2019-001 (activos virtuales), USF-2026-001 (contratos de adhesión) y FIS-2027-018 (criterio 45/ISR/PI, subsidio para el empleo).
- **Huecos cerrados:** PLD-2025-001 (multas y beneficiario controlador), FIN-2018-001 y FIS-2027-012 (anexos de la RMF 2027).
- **Cola:** solo conserva lo que la autoridad no ha publicado o es de pago. PEN-JUR-001 sale de la cola: la jurisprudencia es una búsqueda por asunto, no una publicación pendiente; queda declarada fuera de alcance en `docs/no-resueltos.md`.
- Pruebas: `tests/regresion-v090.test.mjs`.

## [0.8.0] — 2027-01-01 (barrido del DOF 2026 y temas sin investigar)

- **Nuevos:** SEG-2026-001 (ICSOE y tarjeta patronal digital), VIV-2025-001 (INFONAVIT), DAT-2025-001 (datos personales), ECO-2026-001 (inversión extranjera), FIN-2026-001 (Circular 16/2026 de Banxico), FIN-2018-001 (segregación de recursos en fintech), INT-2027-001 (precios de transferencia), FIS-2027-017 (regiones fronterizas) y FIS-2026-001 (sorteo El Buen Fin).
- **Complementos:** FIS-2027-011 (decretos del 28/12/2026) y PLD-2026-005 (SOFOM no reguladas).
- **Cola:** incorporados PEN-DAT-001, PEN-ECO-001 y PEN-INT-001; parciales PEN-NOM-004 y PEN-USF-001; motivos actualizados con el barrido del índice del DOF.
- Pruebas: `tests/regresion-v080.test.mjs`.

## [0.7.0] — 2027-01-01 (pagos digitales sectoriales, formatos PLD, IEPS y ANAM)

- **PAG-2026-007 y PAG-2026-008 (nuevos):** pago digital en gasolineras (CNE) y en peajes federales (SICT), DOF 31/12/2026 vespertino. Actualizados PAG-2026-005 y PAG-2026-001-P3.
- **PLD-2026-004 (nuevo):** formatos de la LFPIORPI, alta desde el 1/02/2027 y avisos desde el 1/06/2027. Con fecha PLD-2026-002-P2 y PLD-2026-003-P11. PEN-PLD-001 incorporado.
- **PLD-2026-005 (nuevo):** reportes por Lista de Personas Bloqueadas desde el 1/12/2027, para tecnología financiera y transmisores de dinero. PEN-FIN-001 parcial.
- **FIS-2027-016 (nuevo):** cuotas del IEPS 2027 (código SIDOF 5808625). PEN-FIS-003 incorporado.
- **ADU-2026-001:** pasa a verificada con el Acuerdo de la ANAM (DOF 31/12/2026).
- Anexo 1 de la RMF revisado; nota de prensa sobre el paquete fiscal de Nuevo León; registros con vigencia al 1/01/2027 pasan de "publicada" a "vigente".
- Pruebas: `tests/regresion-v070.test.mjs`; expectativas superadas, ajustadas y comentadas.

## [0.6.0] — 2026-12-31 (regularización fiscal, retorno de recursos y multas 2027)

- **FIS-2027-013 (nuevo):** programa de regularización fiscal (LIF 2027, transitorio Vigésimo Primero; RMF, Capítulo 9.2; ficha 9/LIF).
- **FIS-2027-014 (nuevo):** retorno de recursos del extranjero con ISR de 7.5% (transitorio Vigésimo Tercero; Capítulo 9.3).
- **FIS-2027-015 (nuevo):** multas y umbrales del CFF para 2027 (Anexo 5 de la RMF).
- **FIS-2027-004:** seis meses para garantizar el interés fiscal en el recurso de revocación (transitorio Vigésimo Sexto).
- Pruebas: `tests/regresion-v060.test.mjs` (4).

## [0.5.9] — 2026-12-31 (carta de promulgación de las NIF 2027)

- **CNT-2025-004:** cambios consecuenciales a las NIF 2028 (carta del CINIF del 11/12/2026).
- **PEN-CNT-001:** localizada, con análisis parcial. Las Mejoras a las NIF 2027 se aprobaron el 10/12/2026 y cada una entra en vigor en 2027 o 2028; falta el texto definitivo, así que no se afirma su contenido.
- Pruebas: +1 en `tests/regresion-v058.test.mjs`.

## [0.5.8] — 2026-12-31 (registro de jornada, estímulos fiscales y comparación de la RMF 2027)

- **LAB-2026-003:** disposiciones de la STPS (DOF 16/12/2026, 5807804). Calendario: 1/05/2027 (251 o más personas), 1/01/2029 (51 a 250) y 1/01/2030 (11 a 50); excepciones, contenido del registro, requisitos del sistema, conservación y biométricos. PEN-LAB-001 incorporado.
- **FIS-2027-011 (nuevo):** estímulos fiscales 2027-2030 del Artículo Tercero del decreto LISR. PEN-FIS-004 incorporado.
- **FIS-2027-012 (nuevo):** cambios operativos de la RMF 2027 frente a la RMF 2026 (tercera, cuarta y quinta modificaciones), en el alcance autorizado por el titular. Complementos en FIS-2027-002, 003, 004, 006, 007 y 009.
- **PEN-FIS-003:** sin reforma de ley 2027 a CFF, LIVA ni LIEPS según el listado de la Cámara de Diputados. Las cuotas del IEPS no se incorporan: falta leer el acuerdo oficial.
- Cuatro condiciones nuevas con tres estados: tamaño de plantilla (3) y dictamen de estados financieros.
- Pruebas: `tests/regresion-v058.test.mjs` (5); se ajustó, comentada, una expectativa de `regresion-v053`.

## [0.5.7] — 2026-12-31 (ISR de nómina 2027)

- **NOM-2026-002 (nuevo, verificado):** subsidio para el empleo 2027 (DOF 28/12/2026 vespertina, 5809124) y tarifas de retención del Anexo 8 de la RMF 2027. Enero: 17.82% de la UMA mensual 2026 = $635.50; desde febrero: 17.13% de la UMA 2027; límite de ingresos mensuales $12,699.39.
- **Simulador de ISR de nómina habilitado:** mensual, 15, 10 y 7 días. Desde febrero exige capturar la UMA 2027, que sigue pendiente, y rotula el resultado como no oficial.
- Parámetros: P-ISR-NOMINA-2027 pasa a verificado (44 tramos leídos del PDF oficial); se agregan P-SUBEMP-LIMITE-2027, P-SUBEMP-PCT-ENE-2027, P-SUBEMP-PCT-2027, P-UMA-2026-DIARIA y P-UMA-2026-MENSUAL. El validador exige tramos contiguos.
- PEN-NOM-003 pasa a incorporado. PEN-NOM-002 (UMA 2027) registra la fecha de difusión del INEGI: 7/01/2027.
- Comparativo: se corrigen la leyenda obsoleta de la tabla de cesantía y vejez (ya verificada) y la columna 2026 de recargos por prórroga, que mostraba el valor de 2027. Ayudas del simulador de cesantía y vejez actualizadas con el salario mínimo 2027 y la UMA 2026.
- NOM-2025-001 se titula "Salarios mínimos 2026 y 2027".
- Pruebas: 190 (+8 en `tests/regresion-v057.test.mjs`; se ajustó, comentada, una expectativa de `regresion-v056`).

## [0.5.6] — 2026-12-31 (corrección del umbral aduanero y RMF 2027)

- **Corrección, ADU-2026-001:** la v0.5.5 mostró 50% con base en el texto original de la regla 3.7.37 (DOF 29/12/2026). La Primera Resolución de Modificaciones a las RGCE 2027 (DOF 31/12/2026, 5809989) la reformó antes de su entrada en vigor: para actos del SAT el umbral es **30%** en mercancías distintas de los capítulos 50 a 64 de la TIGIE. La afirmación de la v0.5.5 de que el 30% era un error de fuentes secundarias queda sin efecto.
- ADU-2026-001 vuelve a **requiere revisión**: la fracción II de la regla remite a disposiciones de la ANAM que no se localizaron.
- **RMF 2027** cotejada contra el PDF del DOF en el Portal del SAT: reglas 3.9.1 a 3.9.4 (FIS-2027-001), transitorio Octavo (FIS-2027-003), regla 2.1.20 (FIS-2027-004 y parámetro P-RMF-RECARGO-MORA-2027 = 2.07%), reglas 3.13.35 a 3.13.39 (FIS-2027-006 y FIS-2027-007).
- PEN-FIS-001 y PEN-NOM-003 pasan a análisis parcial. Las tarifas de nómina 2027 están en el Anexo 8; falta el subsidio para el empleo, así que el simulador sigue deshabilitado.
- Pruebas: se agrega `tests/regresion-v056.test.mjs` (6). Se ajustaron, comentadas, las expectativas superadas en `regresion-r2`, `regresion-v053` y `regresion-v055`.

## [0.5.5] — 2026-12-31 (RGCE 2027 y RMF 2027)

- **ADU-2026-001 (Ley Aduanera) → verificada.** Las disposiciones del transitorio Segundo se publicaron en las Reglas Generales de Comercio Exterior para 2027 (DOF 29/12/2026, SIDOF 5809155), cotejadas contra el texto publicado. Regla 3.7.37: el embargo del art. 151 fr. VII procede para las mercancías de los capítulos 50 a 64 de la TIGIE sin porcentaje mínimo y, para las demás, cuando el valor declarado sea inferior en 50% o más; la autoridad tiene diez días para confirmar el valor inferior antes del procedimiento. Regla 3.7.36: sustitución del embargo por depósito en cuentas aduaneras de garantía o en efectivo (fichas 150/LA y 151/LA). Algunas fuentes secundarias citan 30%; el texto oficial dice 50%.
- **RMF 2027:** publicada el 29/12/2026 en la edición vespertina (SIDOF 5809324, con anexos 3, 4, 5, 6, 7, 8, 15 y 25). PEN-FIS-001 pasa a localizada; su texto no pudo cotejarse (consulta bloqueada en dof.gob.mx y HTML de SIDOF vacío), así que no se incorpora contenido (reglas 6 y 7). El pendiente de FIS-2027-001 (reglas del art. 78-F) lo registra.
- Cobertura: 29 de 29 registros verificados. Fechas de corte y cotejo: 31/12/2026.
- Pruebas: 177 (+4 en `tests/regresion-v055.test.mjs`). Cuatro expectativas que suponían ADU-2026-001 en revisión se ajustaron, comentadas (`regresion-r2`, `regresion-v053`, `regresion-v054`, `validador` DAT-001, que ahora pone un registro en revisión de forma sintética).

## [0.5.4] — 2026-12-22 (salario mínimo 2027 publicado en el DOF)

- **Salario mínimo 2027:** la resolución de la CONASAMI se publicó en el DOF el 21/12/2026 (código 5808309) y se cotejó contra el texto publicado (SIDOF). Resolutivo Tercero: $348.12 diarios en la zona general (+10.5%) y $462.91 en la ZLFN (+5.0%), desde el 01/01/2027; resolutivo Cuarto: equivalentes mensuales $10,588.65 y $14,080.18.
- P-SM-2027-GENERAL pasa a **verificado** con valor 348.12; se agrega P-SM-2027-ZLFN (462.91). NOM-2025-001 incorpora la evidencia 2027. PEN-NOM-001 pasa a incorporado.
- ADU-2026-001: el resumen dice "deben publicar" (el plazo del 31/12/2026 sigue corriendo). Las reglas del art. 151 fr. VII y la RMF 2027 no se habían publicado al 22/12/2026.
- Fechas de corte y cotejo: 22/12/2026. La prueba DAT-006 usa fechas relativas al corte en lugar de fijas (mismo caso frontera, comentado).
- Pruebas: 173 (+5 en `tests/regresion-v054.test.mjs`).

## [0.5.3] — 2026-12-07 (cotejo de las fichas en revisión con documentos oficiales)

Documentos aportados por el titular: decreto de la Ley Federal de Derechos (SIDOF), LISR y Ley Aduanera vigentes (Cámara de Diputados). El PDF del decreto de la LISR (DOF) llegó incompleto (5 MiB, sin tabla final); se usó el texto vigente, que incluye el decreto y sus transitorios.

- **FIS-2027-005 (LFD) → verificada:** vigencia 01/01/2027 (transitorio Primero); transitorios Segundo (AFORES, art. 31-B) y Tercero (espectro, arts. 244-A y 244-H); cuotas de ejemplo con evidencia. La fecha de publicación (13/11/2026) se confirmó en la Cámara de Diputados.
- **FIS-2027-002 (LISR) → verificada:** arts. 22, 36, 74, 77, 78, 209 y 214 y Artículo Segundo fr. IV y VI cotejados; acciones depuradas (los temas de RESICO y pagos al extranjero están en otras fichas).
- **ADU-2026-001 (Aduanera):** multas del art. 185 fr. I a III y párrafo de hidrocarburos y petrolíferos cotejados; **sigue en revisión** porque las disposiciones del transitorio Segundo no se han publicado (plazo: 31/12/2026).
- **Cola:** nueva línea PEN-FIS-004 por los estímulos del Artículo Tercero del decreto de la LISR (Plan México, economía circular y región sureste), localizados al cotejar y aún no incorporados.
- Cobertura: 28 verificados y 1 en revisión. Pruebas: 168 (+4 en `tests/regresion-v053.test.mjs`); una expectativa de `validador` usa ADU-2026-001 en lugar de FIS-2027-002, comentada.

## [0.5.2] — 2026-12-07 (actualización de la cola de investigación; versión autorizada para publicar)

Base: `monitor-regulatorio-mexico-v0.5.1.zip` (SHA-256 `af1a56f243188490265ae81aa65c53f7e407626673b378eb6b0ebde1cb03c7f5`), con R5-001 cerrado por la verificación focalizada de ChatGPT (`docs/auditorias/R5-cierre-R5-001.md`).

- PEN-NOM-001 y P-SM-2027-GENERAL: la CONASAMI aprobó el 07/12/2026 los salarios mínimos 2027 (general 348.12; ZLFN 462.91 pesos diarios). Se registra en la cola como pendiente de publicación en el DOF; el parámetro sigue sin valor y ningún registro verificado ni simulador cambia (regla 7).
- Escaneo de privacidad ampliado por el titular: 69 términos (empresas, personas e identificadores fiscales), 0 coincidencias. La lista no se incluye en el paquete.
- Sin cambios de código, esquema ni pruebas.

## [0.5.1] — 2026-12-07 (candidata; remediación focalizada de R5-001)

Base: `monitor-regulatorio-mexico-v0.5.0.zip` (SHA-256 `0c5fc7a5c8d1f35e18d14c5e47fe1d82839dec3c128878d26ddc1a07301bf343`) sin cambios y el informe R5 con su anexo. R5 cerró la ronda integral con un solo bloqueante (R5-001). Esta versión corrige solo ese bloqueante; R5-002, R5-003, TEC-004 y QA-004 quedan como mejoras posteriores no bloqueantes. Matriz de 79 IDs.

### Datos
- R5-001 (PAG-2026-006): el A-2701 (Serie R27) se dirige a adquirentes, agregadores y emisores que no sean instituciones de crédito, sociedades financieras populares, SOFOM entidades reguladas, instituciones de fondos de pago electrónico o sociedades cooperativas de ahorro y crédito (Anexo 1); estas observan su regulación financiera aplicable. P10 y P24 lo indican; P24 lleva la condición ternaria `redes_a2701_no_exceptuada` y el perfil exceptuado `ifpe`. Evidencia por afirmación del Anexo 1. La Serie R24 no cambia.

### Aplicación, esquema y validador
- Campo opcional `perfiles_exceptuados` por plazo: si la entidad eligió un perfil exceptuado, el plazo no le aplica aunque también tenga un perfil destinatario. El validador rechaza perfiles exceptuados inexistentes o que también sean destinatarios del plazo.
- La nueva condición aparece en "Condiciones de plazos específicos" (No sé / Sí / No).

### Pruebas
- `tests/regresion-r5.test.mjs` (7 pruebas): cinco figuras exceptuadas, condición ternaria, IFPE emisora, sujetos no exceptuados, figura desconocida, Serie R24 sin cambio, ICS de P10 y checklist, y validador. Total: 164; con dependencias, 164 aprobadas; sin dependencias, 162 aprobadas y 2 omitidas con motivo.
- Una expectativa de `regresion-r3` (R3-001, plazos condicionados restantes) incluye ahora P24; comentada en el código.

## [0.5.0] — 2026-12-07 (candidata; remediación de la auditoría independiente R4)

Base: `monitor-regulatorio-mexico-v0.4.0.zip` (SHA-256 `7890448f95fde26d61544ee6e65a158d44e8980db9288eb8eaaef4758a057ad2`) sin cambios, el informe R4 y su anexo. Matriz de 76 identificadores (`docs/matriz-hallazgos.md`): 15 con corrección ejecutada (pendiente de verificar en R5), 44 verificados por R4, 11 históricos, 4 limitados por el entorno del auditor y 2 pendientes (TEC-004 y QA-004). Ninguno rechazado. No es una versión aprobada para publicar.

### Datos
- R4-001 (PAG-2026-006): P10 enumera los cinco reportes del art. 67 (I-2493, I-2494 y A-2701 mensuales; I-2491 e I-2492 trimestrales) con destinatarios. Primeras entregas derivadas: P24 (A-2701, 29/02/2028), P25 (I-2491) y P26 (I-2492, 30/04/2028); el segundo semestre de 2027 solo se exige en I-2493 e I-2494 (P23). P15 usa el alcance literal del transitorio Quinto ("gestiones necesarias para obtener los nuevos registros"). Pendiente de interpretación declarado sobre reportes con información anterior al 03/01/2028.
- R4-004 (PLD-2026-002): el art. 41 fr. III se atribuye a las entidades colegiadas (perfil nuevo `entidad_colegiada`, aplicabilidad y evidencia); el aviso de 24 horas (P2) queda dirigido a actividades vulnerables. PLD-2026-003 P4: el manual debe existir desde el 01/03/2027; el requerimiento solo condiciona ponerlo a disposición; obligación continua.
- Fuentes F-BANXICO-REDES-2026 y F-DOF-5795797 con fecha de consulta 07/12/2026.

### Aplicación
- R4-002: una obligación continua marcada "Hecho" se reporta como implementada antes, durante y después de su fecha inicial, con la advertencia de que no acredita cumplimiento permanente (`js/calc.js`).
- Revisión cruzada previa a R5: una obligación continua iniciada y no confirmada se muestra "en vigor", no "vencida"; un condicionado marcado "Hecho" deja de pedir confirmación; un condicionado ya transcurrido lo indica; sin avisos duplicados. La entidad colegiada tiene exposición condicionada al art. 41.
- R4-005: nueva función `avisosUrgencia()`; la tabla de riesgos muestra vencidos y condicionados sin confirmar junto al próximo plazo, e indica si un condicionado vence antes (`js/riesgos.js`).

### Documentación
- R4-003: redacción del art. 153 párr. quinto homologada en la evidencia jurídica (sección 3, fila JUR-006), en la matriz y en la observación de FIS-2027-010.
- Redacción del transitorio Décimo Primero (segundo semestre de 2027 solo para I-2493 e I-2494) y del Quinto ("gestiones necesarias") homologada en las secciones 2 y 3 de la evidencia jurídica.
- `docs/auditorias/` incorpora el informe R4 y su anexo; matriz de 76 IDs con el estado de R4 y la clasificación v0.5.0; evidencia jurídica con los cotejos de R4 (sección 1).

### Pruebas
- `tests/regresion-r4.test.mjs` (20 pruebas: 15 por R4 y 5 por la revisión cruzada). Total: 157; con dependencias, 157 aprobadas; sin dependencias, 155 aprobadas y 2 omitidas con motivo.
- Dos expectativas de `regresion-r3` ajustadas por el cambio de datos de R4-001 y R4-004, comentadas en el código y en `docs/qa-report.md`. Ninguna prueba eliminada.

## [0.4.0] — 2026-12-07 (candidata; remediación de la auditoría independiente R3)

Base: `monitor-regulatorio-mexico-v0.3.0.zip` (SHA-256 `b41301302559e063327adf5df7fc3ae8f237e400d1afd1781ab8f5259f8cfe3c`) sin cambios y el informe R3. Atención por ID en `docs/matriz-hallazgos.md` (71 identificadores): 15 corregidos y probados, 54 sin cambio y 2 parcialmente atendidos (TEC-004 y QA-004; `docs/no-resueltos.md`). Ninguno rechazado. Requiere la auditoría R4 antes de publicarse.

### Datos
- Plazos con `condiciones` (supuestos de tipo "condición", con tres estados) y `continua` (R3-001, R3-003). Nuevos supuestos: `redes_sin_clave`, `redes_cobros_registrados`, `titular_marca_operando`, `pld_alta_90_dias`, `pld_fraccion_xvi`. Nuevo perfil: `empresa_especializada`.
- PAG-2026-006 (JUR-011): P5 añade "darlos a conocer a las autoridades"; P10 es el inicio de los reportes del art. 67, solo para adquirentes, agregadores y emisores; nueva P23 (29/02/2028, primera entrega, fecha derivada); P12 describe el cambio de régimen de registro; P15 con destinatario, condición y documentación probatoria; sin pendientes.
- FIS-2027-010 (JUR-006): texto literal del art. 153 párr. quinto ("lo que suceda primero"); la ficha aclara que no fija el día de entero.
- FIS-2027-009 (R2-001): la excepción exige el CFDI del anticipo y el CFDI que ampare la totalidad de la operación; no hereda el plazo del párrafo segundo.
- PLD-2026-003 (JUR-020): perfiles de actividad vulnerable; condiciones del Tercero y del Décimo Segundo; periodos del Séptimo y del Octavo con inicio y conclusión (P12, P13); plazo de la SHCP del Décimo Primero (P14).
- PLD-2026-002 (JUR-020): articulado del Reglamento leído; siete afirmaciones de evidencia; pasa a **verificado** con un pendiente accesorio. Total: 26 verificados y 3 en revisión.
- R3-004: PEN-SEG-001 incorporado a RET-2020-001; acciones de RET-2020-001 y fuente del Reglamento actualizadas.

### Aplicación
- Urgencia: evalúa las condiciones de cada plazo (No sé / Sí / No) y, sin perfiles elegidos, usa los perfiles directos o condicionados del registro (R3-001). Nueva sección "Condiciones de plazos específicos" en el índice de exposición.
- Un plazo de entrega marcado "Hecho" antes de su fecha sale de la alerta; una obligación continua marcada "Hecho" se reporta como implementada (R3-003).
- CEAV: `tablaVerificada`, `clasificacionDeterminada` y `alternativa`; un SBC entre dos rangos muestra "rango no determinado" y las dos cuotas posibles (R3-002).
- Build de publicación sin dominios de Claude; build de revisión opcional con `MRM_REVISION=1`, rechazada por `verify:standalone` (PRO-002).

### Validación y pruebas
- Esquemas: `condiciones` y `continua` obligatorios; supuesto con `tipo` y `default` nulo para condiciones. El validador rechaza condiciones inexistentes, de otro tipo o en plazos que no son obligaciones.
- `tests/regresion-r3.test.mjs` (16 pruebas). Total: 137 pruebas, 137 aprobadas; sin red, 135 aprobadas y 2 omitidas con su motivo.
- Cuatro expectativas existentes ajustadas por el cambio de comportamiento que pide R3, cada una comentada (`docs/qa-report.md`).

### Documentación
- `docs/auditorias/` con los informes R1, R2 (y anexo) y R3 y el prompt maestro.
- Matriz por ID con el hallazgo original resumido; evidencia jurídica con los cotejos de R3; informes de alcance, QA, seguridad y sección 11 actualizados.

## [0.3.0] — 2026-12-06 (candidata; remediación de la auditoría independiente R2)

Base: `monitor-regulatorio-mexico-v0.2.0.zip` sin cambios, el informe R2 y su anexo de reejecución. Atención por ID en `docs/matriz-hallazgos.md` (67 identificadores): 21 corregidos y probados, 37 sin cambio (ya confirmados por R2), 5 ahora reproducibles sin red y 4 parcialmente atendidos (`docs/no-resueltos.md`). Ninguno rechazado. Requiere la auditoría R3 antes de publicarse.

### Reproducibilidad sin acceso al registro npm
- Ajv 8.20.0 incluido en `vendor/ajv2020.mjs`, con SHA-256, licencias y pruebas de integridad; `npm run validate` y `npm test` ya no dependen de `npm ci`.
- `dist/` se entrega con `build-manifest.json`; `npm run verify:standalone` verifica la build contra las fuentes sin esbuild.
- La reconstrucción con esbuild se marca como prueba OMITIDA, con su motivo, cuando no hay dependencias.

### Datos (esquema 3.0.0)
- PAG-2026-006: 22 eventos, uno por transitorio, con destinatario, condición (operar sin Clave de Registro), naturaleza y perfiles; topes 2028-2030; convalidación de 180 días como plazo de la CNBV (JUR-011).
- Plazos con `naturaleza` y `perfiles` (JUR-021); perfiles nuevos de emisor de tarjetas y titular de marca.
- FIS-2027-010 verificado con el párrafo quinto del art. 153 (JUR-006); FIS-2027-009 con el texto exacto del art. 25 y la excepción del art. 27 fr. XVIII (R2-001); ADU-2026-001 precisado y en revisión (R2-002); PLD-2026-003 con facultades del Quinto y del Décimo (JUR-020).
- Art. 78-E: fr. VIII parcial y fr. IX de alcance indeterminado (JUR-003).
- `elementos_pendientes` con alcance y `evidencia` por afirmación en los 25 registros verificados (DAT-001, DAT-002); las fechas derivadas explican su cómputo.

- RET-2020-001 y P-CEAV-TABLA verificados (tabla del Segundo transitorio); CNT-2025-004 verificado con la carta del CINIF del 18/12/2025 (JUR-018).
- Nuevo campo `fecha_cotejo` (07/12/2026): el corte normativo sigue en el 06/12/2026; las fechas de consulta y verificación pueden ser posteriores.

### Aplicación
- Resultado "no concluyente" en el Capítulo X y en el coeficiente cuando no se revisaron las causales o la causal es parcial, condicionada o indeterminada.
- Jornada entre 1 y 168 h y rechazo de resultados no finitos (TEC-006).
- CEAV sin redondeo previo y con intervalos continuos (TEC-008). Tabla 2026-2027 cotejada contra el decreto oficial (07/12/2026); deja de rotularse como no oficial.
- Urgencia con próximos y vencidos a la vez; checklist con un renglón por plazo de obligación (TEC-013).
- Captura de simuladores con separador de miles; los importes muestran el signo de pesos como prefijo y las cantidades (personas, horas, coeficientes, tasas) no.
- CSV: neutralización con espacios o caracteres de control antes de la fórmula (TEC-020). ICS y CSV con naturaleza y perfiles.

### Validador
- Estructura de cada fila de tabla, rangos y límites (DAT-004); fecha real en todos los historiales y fecha de corte coherente (DAT-006); pendiente sustantivo incompatible con "verificada"; evidencia por afirmación con fuente oficial del registro; plazo de autoridad sin perfiles particulares; fecha derivada con explicación.
- Escaneo de privacidad sobre todo el proyecto (SEG-005).

### Calidad
- Pruebas de regresión de cada caso reportado por R2 y negativas de cada regla nueva. Conteo real en `docs/evidencia/03-pruebas.txt` (R2-003).

## [0.2.0] — 2026-12-06 (candidata; remediación de la auditoría independiente de v0.1.0)

Base: `monitor-regulatorio-mexico-v0.1.0.zip` sin cambios y el informe de auditoría con 64 hallazgos. Atención por ID en `docs/matriz-hallazgos.md`: 56 corregidos y probados, 1 corroborado, 7 parcialmente atendidos (`docs/no-resueltos.md`), 0 rechazados. Requiere segunda auditoría independiente antes de publicarse.

### Datos (esquema 2.0.0)
- Nuevos registros con fuente oficial: FIS-2027-006 (RESICO personas físicas), FIS-2027-007 (RESICO personas morales), FIS-2027-008 (intereses netos, art. 28 fr. XXXII), FIS-2027-009 (anticipos), FIS-2027-010 (pagos al extranjero; en revisión), PAG-2026-005 (Acuerdo 177/2026 SHCP), PAG-2026-006 (redes de medios de disposición), LAB-2026-003 (registro electrónico de jornada) y ADU-2026-001 (Ley Aduanera).
- Verificados tras cotejo: FIS-2027-003 (tres fechas de desintegración), NOM-2025-001 (salarios mínimos 2026) y CNT-2024-002 (NIIF 19).
- Corregidos: FIS-2027-001 (pendientes de interpretación), FIS-2027-002 (artículos acotados), FIS-2027-004 (arts. 11 y 24 LIF), PAG-2026-002 (reglas modificadas), PAG-2026-003 (destinatarios exactos), PAG-2026-004 (ordinal por transitoria), LAB-2026-001 (frs. IV y XI), PLD-2026-002 y PLD-2026-003 (transitorios y localizadores).
- Aplicabilidad con seis tipos (directa, condicionada, indirecta contractual, indirecta, no aplicable, no determinada), supuestos por entrada y condición legal por perfil.
- Campos nuevos: `vigencia_verificada`, `elementos_pendientes`, `localizador` por plazo y parámetro, estados de publicación y de análisis en la cola, `incorporado_en`.
- Parámetros: horas extra 2029, recargos de la LIF 2027, tablas RESICO, límite de intereses, causales del art. 78-E; `P-CEAV-2027` pasa a `P-CEAV-TABLA` con columnas por ejercicio.

### Aplicación
- Capítulo X: requisitos de aplicabilidad, PTU, deducciones pendientes, pérdidas con signo, causal del art. 78-E (total, parcial, condicionada) y escenarios A/B de interpretación.
- Todos los simuladores leen sus factores de `data/parametros.json`; campos vacíos ya no valen cero; CEAV por ejercicio con intervalos explícitos; coeficiente sin redondeo con nota.
- "Matriz de riesgos" pasa a "Índice de exposición regulatoria": escala hasta 25, desglose por perfil, incertidumbre, sustento provisional y urgencia con estados vencido y sin plazo.
- Calendario: ICS completo, CSV de la vista y CSV completo; ICS con condición y localizador, plegado por octetos UTF-8 y DTSTAMP real; CSV protegido contra fórmulas.
- Checklist sincronizado con la exportación.

### Seguridad, privacidad y protección
- CSP en `index.html` y en la build (hashes SHA-256 de los scripts).
- `safeUrl` sin `blob:`; validación de dominio emisor; `h()` descarta atributos de evento y peligrosos.
- Política única de almacenamiento con "Recordar mis datos en este navegador" (desactivado por defecto).
- Protección de dominio con hosts exactos; copia permitida con atribución; se declara que la capa no proporciona confidencialidad.
- Escaneo de privacidad ampliado a todos los archivos publicables, incluida la build.

### Calidad
- 84 pruebas (antes 22): casos frontera, regresión, validador con datos defectuosos, seguridad e integración de la build.
- `package-lock.json` y versiones exactas; `npm audit` sin vulnerabilidades. Workflow con `npm ci`.
- Evidencia cruda en `docs/evidencia/`; nuevos documentos de matriz de hallazgos, evidencia jurídica, no resueltos, seguridad y privacidad, y sección 11.

## [0.1.0] — 2026-12-06 (fecha de corte)

### Añadido
- Aplicación estática con 15 módulos: resumen, biblioteca fiscal, seguridad social, laboral y nómina, sector financiero, medios de pago, cumplimiento, contabilidad, calendario, matriz de riesgos, comparativo 2026 vs 2027, simuladores, checklist, fuentes y parámetros, historial.
- Dataset inicial: 20 registros (12 verificados con fuente oficial, 8 requieren revisión), 23 líneas en cola de investigación, 26 fuentes, 25 parámetros.
- Esquemas JSON (draft 2020-12), validador con integridad referencial, reglas de evidencia y escaneo de privacidad.
- 22 pruebas unitarias (simuladores, riesgo, urgencia, estado temporal, ICS, CSV, filtros, datos).
- Exportación ICS (solo plazos verificados con fecha expresa) y CSV/JSON.
- Versión autocontenida generada desde la misma base (`scripts/build-standalone.mjs`).
- Flujo de GitHub Actions para validación en push y pull request.
- Autoría de Héctor I. Hernández C. en el encabezado y pie, con perfil, botón de LinkedIn y aviso de derechos reservados.
- Capa de protección (`js/proteccion.js`): candado de dominio (solo en la build publicada), ofuscación del código, aviso para sistemas de IA, marca de autoría en varios puntos, marca de agua en las exportaciones ICS y JSON, y disuasión de interfaz. Licencia propietaria en `LICENSE.md`.

### Pendiente
- Ver `data/pendientes.json` y `docs/qa-report.md`.
