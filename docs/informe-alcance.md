# Informe de alcance y fuentes verificadas

**Fecha de corte:** 6 de diciembre de 2026 · **Versión del dataset:** 0.5.3 (esquema 3.0.0; cotejo al 7 de diciembre de 2026)

## Metodología

1. Búsqueda de cada línea del inventario maestro (sección 3 del prompt maestro) con prioridad en DOF/SIDOF, compilaciones oficiales de la Cámara de Diputados y portales de los emisores (Banxico, IFRS Foundation).
2. Lectura del texto oficial accesible. Las fuentes secundarias (despachos, medios, colegios) se usaron solo para localizar documentos o detectar conflictos.
3. Un registro se marcó **verificado** únicamente cuando sus fechas y cifras clave se cotejaron con una fuente oficial. Si alguna cifra se obtuvo de una lectura resumida, de una imagen no transcrita o de una fuente secundaria, el registro quedó en **requiere revisión**.
4. Lo que no tenía evidencia oficial quedó en la cola de investigación, sin fechas ni valores.
5. Desde v0.2.0, cada plazo y parámetro verificado lleva un localizador (artículo, fracción, regla o transitorio) y cada registro lista sus `elementos_pendientes`: un registro verificado puede tener aspectos accesorios sin transcribir, siempre declarados.
6. Los hallazgos jurídicos de las auditorías independientes se cotejaron de nuevo contra la fuente primaria (`docs/evidencia-juridica.md`).
7. Desde v0.3.0 cada plazo indica su naturaleza (obligación, facultad, plazo de la autoridad o vigencia) y sus perfiles destinatarios; cada registro verificado lista su evidencia por afirmación, y sus pendientes se clasifican como accesorios, de interpretación o sustantivos (un pendiente sustantivo impide marcarlo como verificado).
8. Desde v0.4.0 los plazos que dependen de un supuesto de hecho (operar sin Clave de Registro, alta en el Portal, fracción XVI, etc.) llevan `condiciones` evaluables con tres estados; "No sé" los muestra como condicionados, no como incumplidos.

**Límites de acceso.** `dof.gob.mx` bloquea la lectura automatizada; se usó SIDOF (`sidof.segob.gob.mx`), que publica el mismo texto. La tabla de cesantía y vejez del 16/12/2020 está publicada como imagen; se cotejó el 07/12/2026 contra el PDF del decreto aportado por el titular (16 porcentajes 2026 y 2027 coinciden).

## Registros verificados (28)

| ID | Disposición | Publicación | Vigencia | Pendientes declarados (alcance) |
|---|---|---|---|---|
| CNT-2024-001 | NIIF 18 Presentación e información a revelar en los estados financieros | 09/04/2024 | 01/01/2027 | Cotejo detallado del contenido de la norma (solo se sintetiza). (accesorio) |
| CNT-2024-002 | NIIF 19 Subsidiarias sin obligación pública de rendir cuentas: información a revelar (y sus modificaciones) | 09/05/2024 | 01/01/2027 | Vigencia de las modificaciones posteriores a la NIIF 19. (accesorio) |
| CNT-2025-003 | NIIF para las PYMES — tercera edición | 27/02/2025 | 01/01/2027 | Cotejo detallado del contenido de la norma (solo se sintetiza). (accesorio) |
| CNT-2025-004 | NIF B-1 y NIF B-3 (nuevas): bases de preparación y estado de resultado integral | 18/12/2025 | 01/01/2028 | Requisitos de aplicación anticipada (p. ej., si B-1 y B-3 deben adoptarse en conjunto): la carta no los menciona y la ficha no los afirma; están en el Libro NIF 2026. (accesorio) |
| FIS-2027-001 | LISR: mecanismo de control de deducciones autorizadas y pérdidas fiscales (Capítulo X, arts. 78-A a 78-F) | 13/11/2026 | 01/01/2027 | Reglas del SAT que emita conforme al art. 78-F (RMF 2027). (accesorio); Interpretación del requisito 'que determinen utilidad fiscal del ejercicio' (art. 78-A). (interpretación) |
| FIS-2027-002 | LISR 2027: otras modificaciones (arts. 22, 36, 74, 77, 78, 209 y 214; transitorio II fr. IV y VI) | 13/11/2026 | 01/01/2027 | La ficha cita ejemplos de los porcientos del art. 209; la lista completa se consulta en la fuente. (accesorio) |
| FIS-2027-003 | Derogación del régimen opcional para grupos de sociedades (LISR Título II, Cap. VI) y desintegración | 13/11/2026 | 01/01/2027 | Ejercicio concreto al que corresponde el 'tercer ejercicio inmediato anterior' (el texto no lo expresa). (interpretación); Aplicación de la actualización al pago del 31/03/2027 (el texto no lo dice expresamente). (interpretación) |
| FIS-2027-004 | Ley de Ingresos de la Federación 2027: vigencia, retención sobre intereses, recargos y IEPS combustibles | 13/11/2026 | 01/01/2027 | — |
| FIS-2027-005 | Reforma a la Ley Federal de Derechos para 2027 | 13/11/2026 | 01/01/2027 | La ficha no transcribe cada cuota del decreto; se consultan en la fuente. (accesorio) |
| FIS-2027-006 | RESICO personas físicas: límite de 5 mdp y tablas mensual y anual (arts. 113-E, 113-F y 113-H) | 13/11/2026 | 01/01/2027 | Requisitos y exclusiones del régimen fuera del umbral (no transcritos). (accesorio) |
| FIS-2027-007 | RESICO personas morales: límite de 50 mdp (art. 206) | 13/11/2026 | 01/01/2027 | Fracciones de exclusión del art. 206 no transcritas. (accesorio) |
| FIS-2027-008 | Límite a la deducción de intereses netos: 20% de la utilidad fiscal ajustada (art. 28 fr. XXXII) | 13/11/2026 | 01/01/2027 | Umbrales y excepciones de la fr. XXXII no transcritos. (accesorio) |
| FIS-2027-009 | Anticipos: momento de deducción (arts. 25 párr. tercero y 27 fr. XVIII) | 13/11/2026 | 01/01/2027 | Método para determinar la parte efectivamente recibida u otorgada en prestaciones de varios ejercicios (el texto no lo fija). (interpretación) |
| FIS-2027-010 | Pagos al extranjero: deducción condicionada a pago y entero de la retención; conversión de la retención (arts. 27 fr. V, 147 fr. VII y 153) | 13/11/2026 | 01/01/2027 | — |
| LAB-2026-001 | Reforma constitucional al art. 123, apartado A, fr. IV y XI: jornada de 40 horas gradual y tiempo extraordinario | 03/03/2026 | 03/03/2026 | — |
| LAB-2026-002 | Reforma a la LFT: reducción de jornada y tiempo extraordinario | 01/05/2026 | 01/05/2026 | — |
| LAB-2026-003 | Registro electrónico de la jornada (LFT art. 132 fr. XXXIV) y su sanción | 01/05/2026 | 01/05/2026 | Disposiciones generales de la STPS (ámbito y excepciones). (accesorio) |
| NOM-2025-001 | Salarios mínimos 2026 (base de comparación para 2027) | 09/12/2025 | 01/01/2026 | — |
| PAG-2026-001 | Ley de Economía Digital para Pagos Digitales y Electrónicos | 04/11/2026 | 05/11/2026 | Disposiciones de Banxico y CNBV del art. 19. (accesorio) |
| PAG-2026-002 | Banxico Circular 9/2026: homologación de la experiencia de usuario en transferencias por dispositivos móviles (Reglas del SPEI) | 17/06/2026 | 18/06/2026 | — |
| PAG-2026-003 | Banxico Circular 10/2026: homologación de experiencia de usuario para instituciones (transferencias por dispositivos móviles) | 17/06/2026 | 18/06/2026 | — |
| PAG-2026-004 | Banxico Circular 15/2026: nuevas Reglas de cámaras de compensación para pagos con tarjetas | 02/12/2026 | 03/12/2026 | — |
| PAG-2026-005 | Acuerdo 177/2026 de la SHCP: sectores estratégicos para pago digital (gasolinas y diésel; peajes) | 27/11/2026 | 27/11/2026 | Disposiciones sectoriales del transitorio Segundo. (accesorio) |
| PAG-2026-006 | Disposiciones de carácter general aplicables a las redes de medios de disposición (CNBV y Banxico) | 02/12/2026 | 03/12/2026 | Exigibilidad de los reportes con información anterior a la entrada en vigor (A-2701 de diciembre de 2027 e I-2491/I-2492 del cuarto trimestre de 2027, que vencerían el 31/01/2028): el texto no lo resuelve; el monitor toma como primera entrega la del primer periodo (mes o trimestre) de 2028, en que entra en vigor la obligación, por analogía con lo que el transitorio Décimo Primero fija para I-2493 e I-2494. (interpretación) |
| PLD-2025-001 | Reforma a la LFPIORPI (Ley antilavado) y al art. 400 Bis CPF | 16/07/2025 | 17/07/2025 | Montos de multas. (accesorio); Texto íntegro de los arts. 33 Bis y 33 Ter. (accesorio) |
| PLD-2026-002 | Reforma al Reglamento de la LFPIORPI | 27/03/2026 | 28/03/2026 | El detalle de cada artículo reformado no se transcribe en la ficha; solo se afirman las disposiciones listadas en "después". (accesorio) |
| PLD-2026-003 | Acuerdo 115/2026: modificación integral de las Reglas de carácter general de la LFPIORPI | 07/08/2026 | 30/11/2026 | — |
| RET-2020-001 | Cuota patronal de cesantía en edad avanzada y vejez: escalón 2027 por rango de SBC | 16/12/2020 | 01/01/2021 | — |

## Registros que requieren revisión (1)

| ID | Disposición | Qué falta |
|---|---|---|
| ADU-2026-001 | Reforma a la Ley Aduanera: valoración, embargo precautorio y sanciones | Disposiciones de las autoridades aduaneras del transitorio Segundo (mercancías y procedimiento del art. 151 fr. VII). |

## Cambios en v0.5.3

- FIS-2027-002 (LISR) y FIS-2027-005 (LFD) pasan a verificados tras el cotejo con documentos oficiales.
- ADU-2026-001 completa el art. 185; sigue en revisión hasta que se publiquen las disposiciones del transitorio Segundo.
- Nueva línea en la cola: PEN-FIS-004 (estímulos del Artículo Tercero del decreto de la LISR).

## Cambios en v0.5.1 (auditoría R5, remediación focalizada)

- PAG-2026-006: el A-2701 incorpora la excepción del Anexo 1, Serie R27 (instituciones de crédito, sociedades financieras populares, SOFOM entidades reguladas, IFPE y sociedades cooperativas de ahorro y crédito observan su regulación financiera). Sin cambios de estado.

## Cambios en v0.5.0 (auditoría R4)

- PAG-2026-006: cobertura de los cinco reportes del art. 67 (I-2493, I-2494 y A-2701 mensuales; I-2491 e I-2492 trimestrales), con destinatarios y primeras entregas derivadas (P24 a P26); P15 con el alcance literal del transitorio Quinto; pendiente de interpretación declarado sobre reportes con información anterior al 03/01/2028.
- PLD-2026-002: el art. 41 fr. III se atribuye a las entidades colegiadas (perfil nuevo).
- PLD-2026-003: el manual del transitorio Tercero debe existir desde el 01/03/2027; se modela como obligación continua.
- Sin cambios de estado: 26 verificados y 3 en revisión.

## Cambios de estado en v0.4.0

- Pasa a verificado: PLD-2026-002 (Reglamento LFPIORPI), tras leer el articulado reformado; queda un pendiente accesorio.
- PAG-2026-006: condiciones evaluables por plazo, P5, P10, P12 y P15 precisados, nueva P23 (primera entrega derivada del art. 67) y perfil de empresas especializadas; sin pendientes.
- PLD-2026-003: condiciones del Tercero y del Décimo Segundo, periodos del Séptimo y del Octavo con inicio y conclusión, y plazo de la SHCP del Décimo Primero.
- FIS-2027-009 y FIS-2027-010: texto literal de la excepción del art. 27 fr. XVIII y del art. 153 párr. quinto.

## Cambios de estado en v0.3.0

- Pasan a verificados tras cotejo oficial: FIS-2027-010 (párrafo quinto del art. 153), RET-2020-001 (tabla CEAV del Segundo transitorio) y CNT-2025-004 (carta del CINIF del 18/12/2025).
- Pasa a revisión: ADU-2026-001 (R2-002); faltan las infracciones tipificadas en las fracciones I a III del art. 185.
- Rehecho por evento, sujeto y condición: PAG-2026-006 (22 eventos, incluidos los topes de 2028 a 2030).
- Corregidos con el texto oficial: FIS-2027-009 (R2-001) y PLD-2026-003 (facultades del Quinto y del Décimo).

## Cobertura no alcanzada

IMSS e INFONAVIT (más allá de CEAV), transmisores de dinero, IFPE, CONDUSEF y PROFECO, protección de datos personales y contribuciones estatales siguen en la cola de investigación. Salario mínimo 2027, UMA 2027, RMF 2027, tarifas de ISR de nómina 2027 e ISN de Nuevo León 2027 dependen de publicaciones posteriores al corte o no localizadas. Lista completa en `data/pendientes.json` y `docs/no-resueltos.md`.

## Corrección incorporada respecto de versiones previas

El art. 78-E, fr. III LISR excluye la maquila del art. 182 LISR y el depósito fiscal para ensamble y fabricación de vehículos, salvo los ingresos por enajenación de mercancías en territorio nacional; **no** excluye genéricamente a titulares de programa IMMEX. La fr. IV se refiere a contribuyentes **declarados en quiebra**. La fr. VIII se limita a las operaciones propias del objeto de las instituciones de seguros, y la fr. IX no precisa su alcance.
