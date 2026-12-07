# Evidencia oficial de las correcciones jurídicas (v0.5.3)

Fechas de consulta: 6 y 7 de diciembre de 2026. `dof.gob.mx` bloquea la lectura automatizada; se usaron SIDOF (Secretaría de Gobernación, que publica el mismo texto del DOF), el Banco de México y la Cámara de Diputados. Las citas textuales son breves; lo demás es paráfrasis del texto oficial. Las tablas de anexos se generan desde `data/` con `herramientas/evidencia_juridica_v053.py` (fuera del ZIP); si el dato cambia, se regeneran.

## 00. Cotejo v0.5.3 con documentos aportados por el titular (07/12/2026)

| ID | Registro o dato | Disposición | Fuente oficial | Resultado del cotejo |
|---|---|---|---|---|
| FIS-2027-005 | Ley Federal de Derechos 2027 | Artículo Único; transitorios Primero a Tercero | [F-DOF-5803759](https://sidof.segob.gob.mx/notas/docFuente/5803759) | Texto del decreto (SIDOF) aportado por el titular: vigencia "a partir del 1 de enero de 2027" (Primero); el derecho de inspección y vigilancia de AFORES no puede ser inferior al del ejercicio anterior (Segundo); en 2027 no se actualizan las cuotas de los arts. 244-A y 244-H y se pagan las de 2026 (Tercero). Cuotas de ejemplo: art. 8o. fr. I $1,158.00; art. 22 fr. III inciso d) $1,639.80. Publicación del 13/11/2026 confirmada en la Cámara de Diputados (Decreto 63). Pasa a verificado. |
| FIS-2027-002 | LISR arts. 22, 36, 74, 77, 78, 209 y 214 | Artículo Primero; Artículo Segundo fr. IV y VI; transitorio Único | [F-CD-LISR-2026](https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf) | Texto vigente de la LISR (Cámara de Diputados, última reforma DOF 13-11-2026), con cada párrafo marcado "DOF 13-11-2026" y el decreto con sus transitorios. Se cotejaron las reformas a los arts. 22, 77, 78, 209 y 214, la derogación del art. 36 fr. III párrafo cuarto y del art. 74 párrafo segundo, y el Artículo Segundo fr. IV y VI. Pasa a verificado. El Artículo Tercero (estímulos) se registró en la cola como PEN-FIS-004. |
| ADU-2026-001 | Ley Aduanera art. 185 fr. I a III | Arts. 184 fr. I, III y IV; 185 fr. I a III; transitorios del decreto DOF 23-10-2026 | [F-CD-LADUA-2026](https://www.diputados.gob.mx/LeyesBiblio/pdf/LAdua.pdf) | Texto vigente (Cámara de Diputados, última reforma DOF 23-10-2026): multas de $4,790.00 a $7,190.00, $2,640.00 a $3,750.00 por documento y $4,520.00 a $7,560.00; cada fracción añade, para hidrocarburos y petrolíferos, multa del 50% al 100% del valor comercial. El transitorio Segundo exige publicar las disposiciones del art. 151 fr. VII a más tardar el 31/12/2026; al 07/12/2026 no se localizaron. Sigue en revisión. |

## 0. Cotejo de la remediación focalizada R5 (07/12/2026)

| ID | Registro o dato | Disposición | Fuente oficial | Resultado del cotejo |
|---|---|---|---|---|
| R5-001 / JUR-011 / TEC-016 / DAT-002 / R4-001 | PAG-2026-006 P10 y P24 (A-2701) | Art. 67 fr. I inciso b; Anexo 1, Serie R27 | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El Anexo 1 dirige el A-2701 a adquirentes, agregadores y emisores "que no sean" instituciones de crédito, sociedades financieras populares, sociedades financieras de objeto múltiple entidades reguladas, instituciones de fondos de pago electrónico o sociedades cooperativas de ahorro y crédito; estas "deberán observar lo correspondiente en términos de la regulación financiera aplicable". La excepción solo se establece para la Serie R27; los reportes de la Serie R24 (I-2491 a I-2494) no cambian. P10 y P24 la incorporan; P24 lleva la condición ternaria `redes_a2701_no_exceptuada` (No sé / Sí / No) y el perfil exceptuado `ifpe` (una IFPE que también actúa como emisor no recibe el A-2701, pero sí I-2494 e I-2492). |

## 1. Cotejos realizados para la remediación R4 (07/12/2026)

| ID | Registro o dato | Disposición | Fuente oficial | Resultado del cotejo |
|---|---|---|---|---|
| R4-001 / JUR-011 | PAG-2026-006 P10 | Arts. 66 y 67; transitorio Décimo Primero | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El art. 66 agrupa los reportes en la Serie R24 (I-2491, I-2492, I-2493, I-2494) y la Serie R27 (A-2701). El art. 67 fr. I ordena entregar mensualmente I-2493 (adquirentes y agregadores), I-2494 (emisores) y A-2701 (inciso b; el encabezado del artículo lo dirige a adquirentes, agregadores y emisores, con la excepción del Anexo 1 precisada en R5-001, sección 0), "a más tardar, el último día del mes inmediato siguiente". La fr. II ordena entregar trimestralmente I-2491 (adquirentes y agregadores) e I-2492 (emisores), a más tardar el último día del mes inmediato siguiente al cierre de cada trimestre de calendario. El Décimo Primero fija el 03/01/2028 para "los reportes a que se refiere el artículo 67". P10 ahora enumera los cinco reportes con su periodicidad y destinatarios. |
| R4-001 | PAG-2026-006 P23 a P26 (fechas derivadas) | Art. 67 fr. I y II; transitorio Décimo Primero | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | P23: I-2493 e I-2494, enero de 2028, vence 29/02/2028; solo estos dos deben incluir al menos el segundo semestre de 2027 (único caso que nombra el Décimo Primero). P24: A-2701, enero de 2028, vence 29/02/2028 (salvo las entidades exceptuadas por el Anexo 1; sección 0). P25 (I-2491) y P26 (I-2492): primer trimestre de 2028, vence 30/04/2028. Todas son cómputos derivados, no fechas expresas; no se exportan al ICS. Se declara como pendiente de interpretación la exigibilidad de reportes con información anterior a la entrada en vigor (diciembre de 2027 y cuarto trimestre de 2027). |
| R4-001 / JUR-011 | PAG-2026-006 P15 | Transitorio Quinto, segundo párrafo | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | Quien tenga cobros registrados ante Banxico debe "realizar las gestiones necesarias para obtener los nuevos registros" a más tardar el 31/01/2029, presentando la solicitud con la documentación probatoria. P15 usa ese alcance y aclara que presentar la solicitud no equivale a obtener el registro. |
| R4-003 / JUR-006 | FIS-2027-010 y documentación activa | Art. 153 párr. quinto LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | Redacción homologada en datos, evidencia jurídica (secciones 2 y 3), matriz y anexos: la cantidad equivalente a la retención se determina referida a la fecha de exigibilidad, devengo o pago, lo que suceda primero; el párrafo no fija el día límite de entero. Los informes de auditoría en `docs/auditorias/` y el CHANGELOG histórico no se alteran. Una prueba de consistencia documental (regresion-r4) impide reintroducir la redacción anterior. |
| R4-004 / JUR-020 | PLD-2026-002 | Art. 41, párrafo primero y fr. III, del Reglamento LFPIORPI | [F-SIDOF-5783547](https://sidof.segob.gob.mx/notas/docFuente/5783547) | El art. 41 se dirige a la entidad colegiada: debe dar capacitación anual a su representante (art. 27 fr. IV de la Ley) y, conforme a la fr. III añadida, desarrollar procesos de selección de personal y programas anuales de capacitación para el personal que apoya la presentación de avisos de sus integrantes. Ningún otro artículo reformado impone capacitación general a quienes realizan actividades vulnerables. La ficha lo atribuye a las entidades colegiadas (perfil nuevo `entidad_colegiada`) y el aviso de 24 horas (P2) queda dirigido solo a quienes realizan actividades vulnerables. |
| R4-004 / JUR-020 | PLD-2026-003 P4 | Transitorio Tercero de las Reglas | [F-DOF-5795797](https://sidof.segob.gob.mx/notas/docFuente/5795797) | Quienes completaron alta y registro (art. 12 del Reglamento) y cuyo plazo de 90 días del art. 37 concluyó deben "contar con su Manual de Políticas Internas" con la metodología del Cap. II Quáter "a partir del primero de marzo de dos mil veintisiete" y ponerlo a disposición de las autoridades competentes "previo requerimiento". El requerimiento condiciona la puesta a disposición, no la existencia del manual; P4 se trata como obligación continua desde esa fecha. |

## 2. Cotejos de la remediación R3 (vigentes; filas actualizadas en v0.5.0 donde R4 las precisó)

| ID | Registro o dato | Disposición | Fuente oficial | Resultado del cotejo |
|---|---|---|---|---|
| R3-001 / JUR-011 | PAG-2026-006 P2, P5, P8, P9, P11 y P6 | Transitorio Tercero (encabezado y fr. I a V); transitorio Noveno | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El encabezado del Tercero limita las fr. I a V a quien operaba sin Clave de Registro al entrar en vigor: se modela como la condición "redes_sin_clave" (No sé / Sí / No). P6 (Noveno, convenios del art. 52) depende de que el titular de marca ya operara al 03/12/2026 ("titular_marca_operando"). Con "No" el plazo se excluye; con "No sé" queda condicionado. |
| JUR-011 | PAG-2026-006 P5 | Transitorio Tercero fr. II | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | Acordar los nuevos Términos y Condiciones de Participación **y darlos a conocer a las autoridades**; la ficha anterior omitía esta segunda parte. |
| JUR-011 | PAG-2026-006 P10 y P23 | Transitorio Décimo Primero; arts. 66 y 67 | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El 03/01/2028 inicia la obligación (no es un vencimiento). Ver sección 1 (R4-001) para la cobertura completa del art. 67. El art. 67 asigna I-2493 a adquirentes y agregadores e I-2494 a emisores, con entrega a más tardar el último día del mes inmediato siguiente; los reportes I-2493 e I-2494 de enero de 2028 incluyen al menos el segundo semestre de 2027. P23 (29/02/2028, año bisiesto) es una fecha **derivada** de ese cómputo y no se exporta al ICS. |
| JUR-011 | PAG-2026-006 P12 y P15 | Transitorio Quinto, ambos supuestos; art. 65 | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El art. 65 entra en vigor el 03/07/2028; hasta entonces los registros siguen el régimen anterior: cambia el régimen de registro de los cobros, no los cobros. Quien tenga cobros registrados conforme a las disposiciones anteriores realiza las gestiones necesarias para obtener los nuevos registros, presentando la solicitud con documentación probatoria, a más tardar el 31/01/2029 (condición "redes_cobros_registrados"). |
| JUR-011 | PAG-2026-006 P13 y P14; perfiles | Art. 2 fr. XV | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | Los participantes incluyen a las empresas especializadas; se añadió el perfil y se asignó a los eventos dirigidos a todos los participantes. |
| JUR-006 | FIS-2027-010 | Art. 153 párr. quinto LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | Se cita literal: la cantidad equivalente a la retención se entera referida a la fecha de exigibilidad, devengo o pago, "lo que suceda primero"; conversión al tipo de cambio del momento de la retención. Ese párrafo **no fija el día límite de entero** y la ficha ya no lo afirma. |
| R2-001 | FIS-2027-009 | Art. 27 fr. XVIII último párrafo LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | La excepción para los anticipos del art. 25 párr. tercero no exime de contar con el CFDI del anticipo en el ejercicio del pago y con el CFDI que ampare la totalidad de la operación. El párrafo no fija plazo para este último; la ficha aclara que el plazo del párrafo segundo no se extiende a la excepción. |
| JUR-020 / R3-001 | PLD-2026-003 P4 y P7 | Transitorios Tercero y Décimo Segundo de las Reglas | [F-DOF-5795797](https://sidof.segob.gob.mx/notas/docFuente/5795797) | Tercero: el manual con la metodología del Cap. II Quáter es exigible a quien completó alta y registro y cuyo plazo de 90 días del art. 37 venció, desde el 01/03/2027; el requerimiento solo condiciona ponerlo a disposición (precisado en R4-004; condición "pld_alta_90_dias"). Décimo Segundo: la información del art. 10 Bis corresponde a quien realiza la actividad de la fr. XVI del art. 17 y está dado de alta en el Portal (condición "pld_fraccion_xvi"). |
| JUR-020 | PLD-2026-003 P2, P10, P12, P13 y P14 | Transitorios Séptimo, Octavo y Décimo Primero de las Reglas | [F-DOF-5795797](https://sidof.segob.gob.mx/notas/docFuente/5795797) | Séptimo: el primer periodo de capacitación corre del 01/01 al 31/12/2027. Octavo: la primera revisión de auditoría, del 01/01 al 31/12/2028. Se modelan como inicio (vigencia, continua) y conclusión. Décimo Primero: la SHCP implementa el sistema de notificaciones electrónicas del art. 6 dentro de ocho meses (plazo de la autoridad; fecha derivada 30/07/2027). |
| JUR-020 | PLD-2026-002 | Artículo Único del decreto (articulado) y transitorios | [F-SIDOF-5783547](https://sidof.segob.gob.mx/notas/docFuente/5783547) | Se leyó la lista completa de artículos reformados, adicionados y derogados. Disposiciones documentadas con evidencia: arts. 7 y 7 Bis (aviso en 24 horas aunque la operación no se concrete; acumulación hasta seis meses), 12 y 12 Bis (alta con RFC y e.firma; dictamen de auditoría), 20 y transitorio Séptimo (conservación diez años; cómputo desde el 17/07/2025), 21 Bis (umbral de 325 UMA en 24 horas en juegos y boletos), 45 Bis a 45 Quinquies y 55 Bis (PEP; reconocimiento de faltas), transitorios Primero y Quinto. Pasa a verificado con un pendiente accesorio (no se transcribe cada artículo). El art. 41 se precisó en v0.5.0 (R4-004). |

## 3. Cotejos de la remediación R2 (vigentes)

La fila JUR-020 de R2 se sustituye por las de las secciones 1 y 2. La fila JUR-006 se homologó en v0.5.0 (R4-003).

| ID | Registro o dato | Disposición | Fuente oficial | Resultado del cotejo |
|---|---|---|---|---|
| JUR-003 | P-LISR-78E-CAUSALES | Art. 78-E fr. V, VIII y IX LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | Fr. V: "durante la vigencia del beneficio otorgado y exclusivamente respecto a dicho beneficio". Fr. VIII: instituciones de seguros "en la realización de las operaciones propias de su objeto" → efecto parcial. Fr. IX: expendio al público, distribución o comercialización de gasolinas y diésel; a diferencia de la fr. III, no limita el alcance y no dice si es por contribuyente o por actividad → efecto indeterminado. No hay párrafo antiabuso tras la fr. IX; la cláusula antiabuso está en la fr. VI. |
| JUR-006 | FIS-2027-010 | Arts. 27 fr. V, 147 fr. VII y 153 párr. quinto LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | 153 párr. quinto (redacción homologada en v0.5.0, R4-003): se entera una cantidad equivalente a la que debió retenerse, referida a la fecha de exigibilidad, devengo o pago, lo que suceda primero; en moneda extranjera, conversión al momento de la retención. El párrafo no fija el día límite de entero. 147 fr. VII: requisito de retención y entero para PF; en pagos al extranjero, deducción en el ejercicio del pago y del entero; remite al art. 76 fr. VI. |
| JUR-011 | PAG-2026-006 | Transitorios Primero a Décimo Primero y art. 2 fr. XV | [F-BANXICO-REDES-2026](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf) | El Tercero se dirige a los participantes que operaban sin Clave de Registro al entrar en vigor. Fr. I: documentación del art. 63 fr. I a IV y solicitud de convalidación hasta el 30/03/2027; la CNBV tiene 180 días naturales desde el día hábil siguiente a la recepción. Octavo: arts. 30, 31 fr. II a V y 32 aplican desde el 30/09/2027 a todos los participantes; adquirentes y agregadores presentan cronograma al 30/03/2027. Décimo: todos los participantes, Anexos 2, 3 y 4 al 30/09/2027. Décimo Primero: reportes del art. 67 desde el 03/01/2028; los I-2493 e I-2494 de enero de 2028 incluyen al menos el segundo semestre de 2027 (el obligado de cada reporte lo fija el art. 67; ver sección 1, R4-001). Sexto: emisores, registro al 31/05/2028 y topes $11.80 / 1.40% desde 01/07/2028; registro al 31/05/2029 para cumplir el art. 56 desde 01/07/2029. Séptimo: topes porcentuales sobre el monto operado de los doce meses anteriores: 0.40% / 1.25% (30/06/2028), 0.35% / 1.10% (29/06/2029), 0.30% / 1.00% (28/06/2030). Quinto: art. 65 en vigor el 03/07/2028; quien tenga cobros registrados realiza las gestiones necesarias para obtener los nuevos registros a más tardar el 31/01/2029 (redacción precisada en v0.5.0, R4-001). |
| R2-001 | FIS-2027-009 | Arts. 25 párr. tercero y 27 fr. XVIII LISR | [F-DOF-5803758](https://sidof.segob.gob.mx/notas/docFuente/5803758) | 25 párr. tercero: anticipos por servicios y uso o goce temporal, deducción solo en el ejercicio de la prestación o uso; si abarca más de un ejercicio, "solo en la parte efectivamente recibida u otorgada" (la ley no dice "proporcional" ni fija método). 27 fr. XVIII: anticipos por gastos con CFDI del anticipo en el ejercicio y del total a más tardar el último día del siguiente; último párrafo: no aplica a los anticipos del art. 25 párr. tercero, pero se conservan los comprobantes del ejercicio del pago. |
| R2-002 | ADU-2026-001 | Arts. 144 fr. XII, 151 fr. VII, 153, 154, 177 fr. XII, 185 y transitorios | [F-SIDOF-5802077](https://sidof.segob.gob.mx/notas/docFuente/5802077) | 177 fr. XII: con facultades de comprobación, importación bajo régimen que permite determinar sin pagar, valor 20% o más inferior y omisión total o parcial de impuestos al comercio exterior o cuotas compensatorias. 185 fr. I a III: se añade un párrafo con multa de 50% a 100% del valor comercial solo para hidrocarburos y petrolíferos; las infracciones de cada fracción no aparecen en el decreto. 154: sustitución del embargo por depósito según la diferencia (< 20% o ≥ 20%) en 10 días hábiles. Segundo transitorio: mercancías y procedimiento del art. 151 fr. VII según disposiciones de la autoridad, publicadas a más tardar el 31/12/2026. |
| JUR-018 | CNT-2025-004 | Carta de promulgación del CINIF, 18/12/2025 | [F-CINIF-CARTA-2026](https://www.cinif.org.mx/uploads/NIF_2026_Carta_PROMULGACION.pdf) (PDF aportado por el titular, 07/12/2026) | Promulga NIF B-1 (Bases para la preparación de los estados financieros) y NIF B-3 (Estado de resultado integral): vigencia para ejercicios que inicien a partir del 1/01/2028, aplicación anticipada permitida en 2027, en el Libro NIF 2026; aprobadas por el Consejo Emisor el 18/12/2025. La carta no menciona aplicación conjunta ni la NIIF 18; esas afirmaciones se retiraron de la ficha. |
| TEC-008 / RET-2020-001 | P-CEAV-TABLA | LSS art. 168 fr. II inciso a); Segundo transitorio, tabla 2023-2030 | [F-DOF-5607729](https://sidof.segob.gob.mx/notas/docFuente/5607729) (PDF del decreto aportado por el titular, 07/12/2026) | El Segundo transitorio dispone la aplicación gradual desde el 1/01/2023 conforme a la tabla. Los 16 valores 2026 y 2027 del dataset coinciden con la tabla oficial: 2026 = 3.150, 3.676, 4.851, 5.556, 6.026, 6.361, 6.613, 7.513; 2027 = 3.150, 3.807, 5.276, 6.157, 6.745, 7.164, 7.479, 8.603 (% del SBC, de 1.0 SM a 4.01 UMA en adelante). |

## 4. Lo que no se cotejó

| Registro | Motivo | Tratamiento |
|---|---|---|
| ADU-2026-001 | Disposiciones del transitorio Segundo (art. 151 fr. VII), no publicadas al 07/12/2026. | En revisión. |

## Anexo A. Plazos verificados: naturaleza, condiciones, destinatarios y localizador (generado desde `data/reformas.json`)

| Plazo | Fecha | Naturaleza | Condiciones | Perfiles | Localizador | Fuente |
|---|---|---|---|---|---|---|
| ADU-2026-001-P1 | 2026-12-31 | Autoridad | — | según aplicabilidad | Transitorio Segundo | F-SIDOF-5802077 |
| ADU-2026-001-P2 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Primero | F-SIDOF-5802077 |
| CNT-2024-001-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Página oficial de la norma | F-IFRS-18 |
| CNT-2024-002-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Página oficial de la norma | F-IFRS-19 |
| CNT-2025-003-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Comunicado oficial y material de transición | F-IFRS-SMES-3 |
| CNT-2025-004-P1 | 2028-01-01 | Vigencia | — | según aplicabilidad | Carta de promulgación del 18/12/2025, tabla de documentos | F-CINIF-CARTA-2026 |
| FIS-2027-001-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-001-P2 | 2027-01-01 | Obligación · continua | — | según aplicabilidad | Artículo Segundo transitorio, fr. I, incisos a) y b) | F-DOF-5803758 |
| FIS-2027-002-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-003-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Artículo Segundo transitorio, fr. V | F-DOF-5803758 |
| FIS-2027-003-P2 | 2027-03-31 | Obligación | — | según aplicabilidad | Artículo Segundo transitorio, fr. V | F-DOF-5803758 |
| FIS-2027-003-P3 | 2027-12-31 | Obligación | — | según aplicabilidad | Artículo Segundo transitorio, fr. V | F-DOF-5803758 |
| FIS-2027-004-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Primero | F-CD-LIF2027 |
| FIS-2027-004-P2 | 2027-07-01 | Vigencia | — | según aplicabilidad | Transitorio Primero | F-CD-LIF2027 |
| FIS-2027-005-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Primero | F-DOF-5803759 |
| FIS-2027-006-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-007-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-008-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-009-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| FIS-2027-010-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Único | F-DOF-5803758 |
| LAB-2026-001-P1 | 2027-01-01 | Obligación · continua | — | según aplicabilidad | Transitorio Tercero | F-SIDOF-5781417 |
| LAB-2026-002-P1 | 2027-01-01 | Obligación · continua | — | según aplicabilidad | Transitorio Segundo | F-DOF-5786537 |
| LAB-2026-002-P2 | 2027-01-01 | Obligación · continua | — | según aplicabilidad | Transitorio Cuarto | F-DOF-5786537 |
| LAB-2026-002-P4 | 2026-12-31 | Obligación · continua | — | según aplicabilidad | Transitorio Tercero | F-DOF-5786537 |
| LAB-2026-003-P1 | 2027-01-01 | Vigencia | — | según aplicabilidad | Transitorio Quinto | F-DOF-5786537 |
| PAG-2026-001-P1 | 2026-11-05 (derivada) | Vigencia | — | según aplicabilidad | Transitorio Primero | F-DOF-5803017 |
| PAG-2026-001-P2 | sin fecha | Autoridad | — | según aplicabilidad | Transitorio Tercero | F-DOF-5803017 |
| PAG-2026-001-P3 | sin fecha | Autoridad | — | según aplicabilidad | Transitorio Cuarto | F-DOF-5803017 |
| PAG-2026-002-P1 | 2026-06-18 (derivada) | Vigencia | — | según aplicabilidad | Transitoria Primera | F-DOF-5790862 |
| PAG-2026-002-P2 | 2026-12-14 | Obligación | — | según aplicabilidad | Transitoria Segunda | F-DOF-5790862 |
| PAG-2026-003-P0 | 2026-06-18 (derivada) | Vigencia | — | según aplicabilidad | Transitorio Primero | F-BANXICO-C10-2026 |
| PAG-2026-003-P1 | 2026-12-14 | Obligación | — | según aplicabilidad | Transitorio Segundo | F-BANXICO-C10-2026 |
| PAG-2026-004-P1 | 2026-12-03 (derivada) | Vigencia | — | según aplicabilidad | Transitoria Primera | F-BANXICO-C15-2026 |
| PAG-2026-004-P2 | 2027-02-02 | Obligación | — | según aplicabilidad | Transitoria Tercera | F-BANXICO-C15-2026 |
| PAG-2026-004-P3 | 2027-03-01 | Obligación | — | según aplicabilidad | Transitoria Segunda | F-BANXICO-C15-2026 |
| PAG-2026-004-P4 | 2027-05-31 | Obligación | — | según aplicabilidad | Transitoria Cuarta | F-BANXICO-C15-2026 |
| PAG-2026-004-P5 | 2027-06-02 | Obligación | — | según aplicabilidad | Transitoria Quinta | F-BANXICO-C15-2026 |
| PAG-2026-004-P6 | 2027-07-23 | Obligación | — | según aplicabilidad | Transitoria Octava | F-BANXICO-C15-2026 |
| PAG-2026-004-P12 | 2027-07-23 | Obligación | — | según aplicabilidad | Transitoria Novena | F-BANXICO-C15-2026 |
| PAG-2026-004-P13 | 2027-07-23 | Obligación | — | según aplicabilidad | Transitoria Novena | F-BANXICO-C15-2026 |
| PAG-2026-004-P7 | 2027-08-30 | Obligación | — | según aplicabilidad | Transitoria Novena | F-BANXICO-C15-2026 |
| PAG-2026-004-P8 | 2027-09-30 | Obligación | — | según aplicabilidad | Transitoria Sexta | F-BANXICO-C15-2026 |
| PAG-2026-004-P9 | 2027-12-17 | Obligación | — | según aplicabilidad | Transitoria Séptima | F-BANXICO-C15-2026 |
| PAG-2026-004-P10 | 2028-03-31 | Obligación | — | según aplicabilidad | Transitoria Décima | F-BANXICO-C15-2026 |
| PAG-2026-004-P11 | 2028-12-29 | Obligación | — | según aplicabilidad | Transitoria Décima Primera | F-BANXICO-C15-2026 |
| PAG-2026-005-P1 | 2026-11-27 | Vigencia | — | según aplicabilidad | Transitorio Primero | F-SIDOF-5805731 |
| PAG-2026-005-P2 | sin fecha | Autoridad | — | según aplicabilidad | Transitorio Segundo | F-SIDOF-5805731 |
| PAG-2026-006-P1 | 2026-12-03 (derivada) | Vigencia | — | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006-P2 | 2027-03-30 | Obligación | Operaba en una red de pagos con tarjetas sin Clave de Registro al 03/12/2026 | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Tercero, fr. I | F-BANXICO-REDES-2026 |
| PAG-2026-006-P3 | 2027-03-30 | Obligación | — | adquirente, agregador | Transitorio Octavo, segundo supuesto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P4 | 2027-05-03 | Obligación | — | emisor_tarjetas | Transitorio Cuarto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P5 | 2027-06-01 | Obligación | Operaba en una red de pagos con tarjetas sin Clave de Registro al 03/12/2026 | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Tercero, fr. II | F-BANXICO-REDES-2026 |
| PAG-2026-006-P6 | 2027-06-30 | Obligación | Ya operaba como titular de marca al 03/12/2026 | titular_marca | Transitorio Noveno | F-BANXICO-REDES-2026 |
| PAG-2026-006-P7 | 2027-07-01 | Obligación · continua | — | emisor_tarjetas | Transitorio Cuarto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P8 | 2027-09-30 | Obligación | Operaba en una red de pagos con tarjetas sin Clave de Registro al 03/12/2026 | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Tercero, fr. III | F-BANXICO-REDES-2026 |
| PAG-2026-006-P13 | 2027-09-30 | Obligación · continua | — | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Octavo, primer supuesto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P14 | 2027-09-30 | Obligación | — | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Décimo | F-BANXICO-REDES-2026 |
| PAG-2026-006-P9 | 2027-12-31 | Obligación | Operaba en una red de pagos con tarjetas sin Clave de Registro al 03/12/2026 | adquirente, agregador | Transitorio Tercero, fr. IV | F-BANXICO-REDES-2026 |
| PAG-2026-006-P10 | 2028-01-03 | Vigencia · continua | — | adquirente, agregador, emisor_tarjetas | Transitorio Décimo Primero; arts. 66 y 67; Anexo 1, Series R24 y R27 | F-BANXICO-REDES-2026 |
| PAG-2026-006-P23 | 2028-02-29 (derivada) | Obligación | — | adquirente, agregador, emisor_tarjetas | Transitorio Décimo Primero; art. 67 fr. I inciso a | F-BANXICO-REDES-2026 |
| PAG-2026-006-P24 | 2028-02-29 (derivada) | Obligación | No es institución de crédito, sociedad financiera popular, SOFOM entidad regulada, IFPE ni sociedad cooperativa de ahorro y crédito (esas entidades observan su regulación financiera para el reporte de reclamaciones A-2701) | adquirente, agregador, emisor_tarjetas | Art. 67 fr. I inciso b; Anexo 1, Serie R27; transitorio Décimo Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006-P11 | 2028-03-31 | Obligación | Operaba en una red de pagos con tarjetas sin Clave de Registro al 03/12/2026 | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Tercero, fr. V | F-BANXICO-REDES-2026 |
| PAG-2026-006-P25 | 2028-04-30 (derivada) | Obligación | — | adquirente, agregador | Art. 67 fr. II inciso a; transitorio Décimo Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006-P26 | 2028-04-30 (derivada) | Obligación | — | emisor_tarjetas | Art. 67 fr. II inciso a; transitorio Décimo Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006-P16 | 2028-05-31 | Obligación | — | emisor_tarjetas | Transitorio Sexto, fr. I | F-BANXICO-REDES-2026 |
| PAG-2026-006-P20 | 2028-06-30 | Obligación · continua | — | emisor_tarjetas | Transitorio Séptimo | F-BANXICO-REDES-2026 |
| PAG-2026-006-P17 | 2028-07-01 | Obligación · continua | — | emisor_tarjetas | Transitorio Sexto, fr. I | F-BANXICO-REDES-2026 |
| PAG-2026-006-P12 | 2028-07-03 | Vigencia · continua | — | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Quinto, primer supuesto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P15 | 2029-01-31 | Obligación | Tiene comisiones, tasas de descuento u otras contraprestaciones registradas ante Banxico con las disposiciones anteriores | adquirente, agregador, emisor_tarjetas, titular_marca, empresa_especializada | Transitorio Quinto, segundo supuesto | F-BANXICO-REDES-2026 |
| PAG-2026-006-P18 | 2029-05-31 | Obligación | — | emisor_tarjetas | Transitorio Sexto, fr. II | F-BANXICO-REDES-2026 |
| PAG-2026-006-P21 | 2029-06-29 | Obligación · continua | — | emisor_tarjetas | Transitorio Séptimo | F-BANXICO-REDES-2026 |
| PAG-2026-006-P19 | 2029-07-01 | Obligación · continua | — | emisor_tarjetas | Transitorio Sexto, fr. II | F-BANXICO-REDES-2026 |
| PAG-2026-006-P22 | 2030-06-28 | Obligación · continua | — | emisor_tarjetas | Transitorio Séptimo | F-BANXICO-REDES-2026 |
| PLD-2025-001-P1 | 2025-07-17 (derivada) | Vigencia | — | según aplicabilidad | Transitorio Primero | F-DOF-5763161 |
| PLD-2025-001-P2 | sin fecha | Obligación | — | según aplicabilidad | Art. 23 LFPIORPI | F-DOF-5763161 |
| PLD-2026-002-P1 | 2026-03-28 (derivada) | Vigencia | — | según aplicabilidad | Transitorio Primero | F-SIDOF-5783547 |
| PLD-2026-002-P2 | sin fecha | Obligación | — | actividad_vulnerable | Transitorio Quinto | F-SIDOF-5783547 |
| PLD-2026-003-P1 | 2026-11-30 | Vigencia | — | actividad_vulnerable | Transitorio Primero | F-DOF-5795797 |
| PLD-2026-003-P2 | 2027-01-01 | Vigencia · continua | — | actividad_vulnerable | Transitorio Séptimo | F-DOF-5795797 |
| PLD-2026-003-P3 | 2027-03-01 | Obligación | — | actividad_vulnerable | Transitorio Segundo | F-DOF-5795797 |
| PLD-2026-003-P4 | 2027-03-01 | Obligación · continua | Completó alta y registro (art. 12 del Reglamento LFPIORPI) y ya venció su plazo de 90 días del art. 37 | actividad_vulnerable | Transitorio Tercero | F-DOF-5795797 |
| PLD-2026-003-P5 | 2027-03-01 | Obligación · continua | — | actividad_vulnerable | Transitorio Cuarto | F-DOF-5795797 |
| PLD-2026-003-P6 | 2027-03-01 | Obligación · continua | — | actividad_vulnerable | Transitorio Sexto | F-DOF-5795797 |
| PLD-2026-003-P7 | 2027-05-30 (derivada) | Obligación | Realiza la actividad de la fr. XVI del art. 17 LFPIORPI y está dado de alta en el Portal | actividad_vulnerable | Transitorio Décimo Segundo | F-DOF-5795797 |
| PLD-2026-003-P8 | 2027-06-01 | Obligación | — | actividad_vulnerable | Transitorio Noveno | F-DOF-5795797 |
| PLD-2026-003-P14 | 2027-07-30 (derivada) | Autoridad | — | según aplicabilidad | Transitorio Décimo Primero | F-DOF-5795797 |
| PLD-2026-003-P9 | 2027-08-30 (derivada) | Facultad · continua | — | actividad_vulnerable, ifpe, transmisor_dinero, remesas, spei_directo | Transitorio Décimo | F-DOF-5795797 |
| PLD-2026-003-P12 | 2027-12-31 | Obligación | — | actividad_vulnerable | Transitorio Séptimo | F-DOF-5795797 |
| PLD-2026-003-P10 | 2028-01-01 | Vigencia · continua | — | actividad_vulnerable | Transitorio Octavo | F-DOF-5795797 |
| PLD-2026-003-P13 | 2028-12-31 | Obligación | — | actividad_vulnerable | Transitorio Octavo | F-DOF-5795797 |
| PLD-2026-003-P11 | sin fecha | Facultad | — | actividad_vulnerable | Transitorio Quinto | F-DOF-5795797 |
| RET-2020-001-P1 | 2027-01-01 (derivada) | Obligación · continua | — | según aplicabilidad | Artículo Segundo transitorio, tabla, columna 2027 | F-DOF-5607729 |

## Anexo B. Parámetros (generado desde `data/parametros.json`)

| Parámetro | Estado | Localizador | Fuente |
|---|---|---|---|
| P-JORNADA-MAX-2026 | verificado | LFT, transitorio Segundo | F-DOF-5786537 |
| P-JORNADA-MAX-2027 | verificado | LFT, transitorio Segundo | F-DOF-5786537 |
| P-JORNADA-MAX-2028 | verificado | LFT, transitorio Segundo | F-DOF-5786537 |
| P-JORNADA-MAX-2029 | verificado | LFT, transitorio Segundo | F-DOF-5786537 |
| P-JORNADA-MAX-2030 | verificado | LFT, art. 59 y transitorio Segundo | F-DOF-5786537 |
| P-HEXTRA-LIM-2026 | verificado | LFT, transitorio Cuarto | F-DOF-5786537 |
| P-HEXTRA-LIM-2027 | verificado | LFT, transitorio Cuarto | F-DOF-5786537 |
| P-HEXTRA-LIM-2028 | verificado | LFT, transitorio Cuarto | F-DOF-5786537 |
| P-HEXTRA-LIM-2030 | verificado | LFT, art. 66 y transitorio Cuarto | F-DOF-5786537 |
| P-LFT-MULTA-REGISTRO | verificado | LFT, art. 994 fr. IV Bis | F-DOF-5786537 |
| P-LISR-UMBRAL-78A | verificado | LISR art. 78-A | F-DOF-5803758 |
| P-LISR-78B-UMBRAL | verificado | LISR art. 78-B, apartado A | F-DOF-5803758 |
| P-LISR-78B-FACTOR | verificado | LISR art. 78-B, apartado A, fr. I | F-DOF-5803758 |
| P-LISR-78C-FACTOR | verificado | LISR arts. 78-C y 78-D | F-DOF-5803758 |
| P-LISR-CU-FACTOR-A | verificado | Art. Segundo transitorio, fr. I, inciso a), i. | F-DOF-5803758 |
| P-LISR-CU-FACTOR-B | verificado | Art. Segundo transitorio, fr. I, inciso a), ii. | F-DOF-5803758 |
| P-LIF-RET-INTERESES-2027 | verificado | LIF 2027, art. 24 | F-CD-LIF2027 |
| P-LIF-RECARGO-PRORROGA-2027 | verificado | LIF 2027, art. 11 fr. I | F-CD-LIF2027 |
| P-SM-2026-GENERAL | verificado | Resolutivo Tercero | F-DOF-5775534 |
| P-SM-2026-ZLFN | verificado | Resolutivo Tercero | F-DOF-5775534 |
| P-SM-2027-GENERAL | pendiente |  | — |
| P-UMA-2027 | pendiente |  | — |
| P-ISN-NL-2027 | pendiente |  | — |
| P-ISR-NOMINA-2027 | pendiente |  | — |
| P-CEAV-TABLA | verificado | LSS art. 168 fr. II inciso a); Artículo Segundo transitorio, tabla de cuota patronal 2023-2030 (columnas 2026 y 2027) | F-DOF-5607729 |
| P-HEXTRA-LIM-2029 | verificado | LFT, transitorio Cuarto | F-DOF-5786537 |
| P-LIF-RECARGO-PLAZOS-1 | verificado | LIF 2027, art. 11 fr. II | F-CD-LIF2027 |
| P-LIF-RECARGO-PLAZOS-2 | verificado | LIF 2027, art. 11 fr. II | F-CD-LIF2027 |
| P-LIF-RECARGO-PLAZOS-3 | verificado | LIF 2027, art. 11 fr. II | F-CD-LIF2027 |
| P-RESICO-PF-LIMITE | verificado | LISR art. 113-E | F-DOF-5803758 |
| P-RESICO-PF-MENSUAL | verificado | LISR art. 113-E | F-DOF-5803758 |
| P-RESICO-PF-ANUAL | verificado | LISR art. 113-F | F-DOF-5803758 |
| P-RESICO-PM-LIMITE | verificado | LISR art. 206 párr. primero | F-DOF-5803758 |
| P-LISR-INTERESES-UFA | verificado | LISR art. 28 fr. XXXII | F-DOF-5803758 |
| P-LISR-78E-CAUSALES | verificado | LISR art. 78-E | F-DOF-5803758 |

## Anexo C. Evidencia por afirmación de los registros verificados (generado desde `data/reformas.json`)

| Registro | Afirmación | Localizador | Fuente |
|---|---|---|---|
| CNT-2024-001 | Sustituye a la NIC 1 | IFRS 18, página oficial de la norma | F-IFRS-18 |
| CNT-2024-001 | Vigente para periodos anuales desde el 01/01/2027, con aplicación anticipada | IFRS 18, fecha de vigencia | F-IFRS-18 |
| CNT-2024-002 | Norma voluntaria para subsidiarias elegibles sin obligación pública de rendir cuentas | IFRS 19, alcance | F-IFRS-19 |
| CNT-2024-002 | Periodos desde el 01/01/2027 con aplicación anticipada | IFRS 19, fecha de vigencia | F-IFRS-19 |
| CNT-2025-003 | Tercera edición de la NIIF para las PYMES | Sección de vigencia y transición | F-IFRS-SMES-3 |
| CNT-2025-003 | Periodos anuales desde el 01/01/2027 | Sección de vigencia y transición | F-IFRS-SMES-3 |
| CNT-2025-004 | Promulgación de NIF B-1 y NIF B-3, aprobadas por el Consejo Emisor el 18/12/2025 | Carta de promulgación, párrafo posterior a la tabla | F-CINIF-CARTA-2026 |
| CNT-2025-004 | Vigencia para ejercicios que inicien a partir del 1/01/2028, con aplicación anticipada en 2027 | Carta de promulgación, tabla de documentos | F-CINIF-CARTA-2026 |
| FIS-2027-001 | Umbral de ingresos acumulables superiores a 50 millones de pesos | Art. 78-A | F-DOF-5803758 |
| FIS-2027-001 | Factores 0.9667 y 0.9900 sobre deducciones | Art. 78-B | F-DOF-5803758 |
| FIS-2027-001 | Pérdidas amortizables hasta 50% de la utilidad fiscal | Arts. 78-C y 78-D | F-DOF-5803758 |
| FIS-2027-001 | Exclusiones | Art. 78-E fr. I a IX | F-DOF-5803758 |
| FIS-2027-001 | Factores 1.0658 y 2.6162 para el coeficiente de 2027 | Artículo Segundo transitorio, fr. I | F-DOF-5803758 |
| FIS-2027-002 | Intereses devengados no pagados e IVA de pasivos capitalizados no forman parte del costo de acciones; aportaciones en especie de cuentas por cobrar se suman al cobrarse | Art. 22, fr. II inciso a), párrafos tercero y cuarto (adicionados) | F-CD-LISR-2026 |
| FIS-2027-002 | La utilidad fiscal neta resta las partidas no deducibles y las que no cumplan requisitos fiscales | Art. 77, párrafo tercero, fr. II, y párrafo quinto | F-CD-LISR-2026 |
| FIS-2027-002 | Las reglas del art. 78 aplican al reembolso, la amortización de pérdidas o la reducción de capital, haya o no cancelación de acciones | Art. 78, párrafos décimo primero y décimo séptimo | F-CD-LISR-2026 |
| FIS-2027-002 | Se derogan el art. 36 fr. III párrafo cuarto y el art. 74 párrafo segundo | Decreto DOF 13-11-2026, Artículo Primero | F-CD-LISR-2026 |
| FIS-2027-002 | Porcientos del art. 209, p. ej.: B fr. VI 50% automóviles, autobuses, camiones de carga; B fr. VII 100% equipo de cómputo; C fr. XIV 40% otras actividades | Art. 209, párrafo segundo, apartados A, B y C | F-CD-LISR-2026 |
| FIS-2027-002 | Quien deje el régimen cumple con el Título II a partir del ejercicio inmediato siguiente | Art. 214, párrafo primero | F-CD-LISR-2026 |
| FIS-2027-002 | Las inversiones realizadas hasta el 31/12/2026 conservan los porcientos de deducción que correspondían | Decreto DOF 13-11-2026, Artículo Segundo fr. IV | F-CD-LISR-2026 |
| FIS-2027-002 | Tratamientos que no pueden aplicarse con los estímulos de los arts. 189, 190, 202 y 203: maquila (art. 182) y fideicomisos inmobiliarios (art. 187) | Decreto DOF 13-11-2026, Artículo Segundo fr. VI | F-CD-LISR-2026 |
| FIS-2027-002 | El decreto entra en vigor el 1 de enero de 2027 | Decreto DOF 13-11-2026, transitorio Único | F-CD-LISR-2026 |
| FIS-2027-003 | Derogación del Capítulo VI del Título II | Decreto, arts. 59 a 71 | F-DOF-5803758 |
| FIS-2027-003 | Desintegración al 01/01/2027 y pagos al 31/03 y 31/12/2027 | Artículo Segundo transitorio, fr. V | F-DOF-5803758 |
| FIS-2027-004 | Recargos por prórroga 1.38% mensual | LIF 2027 art. 11 fr. I | F-CD-LIF2027 |
| FIS-2027-004 | Recargos por pago a plazos 1.42%, 1.63% y 1.97% | LIF 2027 art. 11 fr. II | F-CD-LIF2027 |
| FIS-2027-004 | Retención anual sobre intereses 0.68% | LIF 2027 art. 24 | F-CD-LIF2027 |
| FIS-2027-004 | Vigencia 01/01/2027; art. 25 fr. XIX desde 01/07/2027 | LIF 2027 transitorio Primero | F-CD-LIF2027 |
| FIS-2027-005 | El decreto entra en vigor el 1 de enero de 2027 | Transitorio Primero | F-DOF-5803759 |
| FIS-2027-005 | Visitante sin permiso para realizar actividades remuneradas: $1,158.00 | Art. 8o. fr. I | F-DOF-5803759 |
| FIS-2027-005 | Visas ordinarias en pasaportes extranjeros: $1,639.80 | Art. 22 fr. III inciso d) | F-DOF-5803759 |
| FIS-2027-005 | El derecho de inspección y vigilancia de AFORES e instituciones similares no podrá ser inferior al pagado en el ejercicio inmediato anterior | Transitorio Segundo (art. 31-B fr. I) | F-DOF-5803759 |
| FIS-2027-005 | En 2027 las cuotas de los arts. 244-A y 244-H no se actualizan y los concesionarios pagan los derechos vigentes en 2026 | Transitorio Tercero | F-DOF-5803759 |
| FIS-2027-006 | Límite de 5 millones de pesos | Art. 113-E | F-DOF-5803758 |
| FIS-2027-006 | Tablas mensual y anual de tasas | Art. 113-F | F-DOF-5803758 |
| FIS-2027-007 | Límite de 50 millones de pesos para personas morales constituidas solo por personas físicas | Art. 206 párr. primero | F-DOF-5803758 |
| FIS-2027-008 | Intereses netos no deducibles en el exceso del 20% de la utilidad fiscal ajustada | Art. 28 fr. XXXII | F-DOF-5803758 |
| FIS-2027-009 | Anticipos por servicios y uso o goce temporal: deducción en el ejercicio de la prestación o uso; parte efectivamente recibida u otorgada si abarca varios ejercicios | Art. 25 párr. tercero | F-DOF-5803758 |
| FIS-2027-009 | Anticipos por gastos: CFDI del anticipo en el ejercicio y del total a más tardar el último día del ejercicio siguiente | Art. 27 fr. XVIII párr. segundo | F-DOF-5803758 |
| FIS-2027-009 | La regla del párrafo segundo no aplica a los anticipos del art. 25 párr. tercero, sin perjuicio de contar con el CFDI del anticipo en el ejercicio del pago y con el CFDI que ampare la totalidad de la operación; no fija plazo para este último | Art. 27 fr. XVIII último párrafo | F-DOF-5803758 |
| FIS-2027-010 | Deducción de pagos al extranjero en el ejercicio del pago y del entero de la retención (PM) | Art. 27 fr. V | F-DOF-5803758 |
| FIS-2027-010 | Mismo requisito para PF, con remisión al art. 76 fr. VI | Art. 147 fr. VII | F-DOF-5803758 |
| FIS-2027-010 | Entero de una cantidad equivalente a la que debió retenerse, referida a la fecha de exigibilidad, devengo o pago (lo que suceda primero); conversión al momento de la retención; no fija día límite de entero | Art. 153 párr. quinto | F-DOF-5803758 |
| LAB-2026-001 | Jornada de 40 horas en los términos de la ley; un día de descanso por cada seis | Art. 123 apartado A fr. IV | F-SIDOF-5781417 |
| LAB-2026-001 | Régimen de horas extraordinarias | Art. 123 apartado A fr. XI | F-SIDOF-5781417 |
| LAB-2026-001 | Gradualidad 2026-2030 | Transitorio Tercero | F-SIDOF-5781417 |
| LAB-2026-002 | Jornada máxima de 46 horas en 2027 | Transitorio Segundo | F-DOF-5786537 |
| LAB-2026-002 | Límite de horas extra por año (9 en 2027, 11 en 2029, 12 en 2030) | Transitorio Cuarto; art. 66 | F-DOF-5786537 |
| LAB-2026-003 | Registro electrónico de jornada | Art. 132 fr. XXXIV | F-DOF-5786537 |
| LAB-2026-003 | Sanción de 250 a 5,000 UMA | Art. 994 fr. IV Bis | F-DOF-5786537 |
| LAB-2026-003 | Disposiciones generales de la STPS desde el 01/01/2027 | Transitorio Quinto | F-DOF-5786537 |
| NOM-2025-001 | Salario mínimo general 2026: $315.04 diarios; ZLFN: $440.87 | Resolutivo Tercero | F-DOF-5775534 |
| PAG-2026-001 | Facultad de la SHCP para definir sectores con pago digital como única forma | Art. 13 | F-DOF-5803017 |
| PAG-2026-001 | Plazo de 15 días hábiles para la SHCP | Transitorio Tercero | F-DOF-5803017 |
| PAG-2026-001 | Facultades de Banxico y CNBV sobre pagos con QR | Art. 19 | F-DOF-5803017 |
| PAG-2026-002 | Reglas modificadas 2a., 7a., 9a. Bis, 9a. Bis 10., 10a., 71a. y 98a. | Circular 9/2026 | F-DOF-5790862 |
| PAG-2026-002 | Plazo al 14/12/2026 | Transitoria Segunda | F-DOF-5790862 |
| PAG-2026-003 | Destinatarios: instituciones de crédito, SOFOM reguladas vinculadas y Financiera Nacional de Desarrollo | Encabezado de la Circular 10/2026 | F-BANXICO-C10-2026 |
| PAG-2026-003 | Modifica los arts. 2, 17 y 17 Ter de la Circular 3/2012 | Artículo único | F-BANXICO-C10-2026 |
| PAG-2026-003 | Plazo al 14/12/2026 | Transitorio Segundo | F-BANXICO-C10-2026 |
| PAG-2026-004 | Sustituye la Circular 4/2014 | Transitorios | F-BANXICO-C15-2026 |
| PAG-2026-004 | Fechas escalonadas 2027-2028 por transitoria | Transitorias Segunda a Décima Primera | F-BANXICO-C15-2026 |
| PAG-2026-005 | Sectores: expendio al público de gasolinas y diésel; cobro de peajes | Artículo Tercero | F-SIDOF-5805731 |
| PAG-2026-005 | Vigencia el día de su publicación | Transitorio Primero | F-SIDOF-5805731 |
| PAG-2026-006 | Participantes: adquirentes, agregadores, emisores, titulares de marca y empresas especializadas | Art. 2 fr. XV | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Plazos de quien operaba sin Clave de Registro | Transitorio Tercero fr. I a V | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Topes de cuota de intercambio 2027, 2028 y porcentuales 2028-2030 | Transitorios Cuarto, Sexto y Séptimo | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Reportes del art. 67 desde el 03/01/2028 | Transitorio Décimo Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Reportes mensuales: I-2493 (adquirentes y agregadores), I-2494 (emisores) y A-2701 (adquirentes, agregadores y emisores no exceptuados por el Anexo 1); entrega a más tardar el último día del mes inmediato siguiente | Art. 66; art. 67 fr. I incisos a y b | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Registro de cobros: art. 65 desde el 03/07/2028; quien tenga cobros registrados realiza las gestiones necesarias para obtener los nuevos registros, con solicitud y documentación probatoria, a más tardar el 31/01/2029 | Transitorio Quinto | F-BANXICO-REDES-2026 |
| PAG-2026-006 | Reportes trimestrales: I-2491 (adquirentes y agregadores) e I-2492 (emisores); entrega a más tardar el último día del mes inmediato siguiente al cierre de cada trimestre de calendario | Art. 67 fr. II inciso a | F-BANXICO-REDES-2026 |
| PAG-2026-006 | El requisito de incluir al menos el segundo semestre de 2027 en la primera entrega se establece solo para I-2493 e I-2494 | Transitorio Décimo Primero | F-BANXICO-REDES-2026 |
| PAG-2026-006 | El A-2701 lo presentan adquirentes, agregadores y emisores que no sean instituciones de crédito, sociedades financieras populares, sociedades financieras de objeto múltiple entidades reguladas, instituciones de fondos de pago electrónico y sociedades cooperativas de ahorro y crédito; estas observan lo correspondiente en términos de la regulación financiera aplicable. La excepción solo se establece para la Serie R27 | Anexo 1, Serie R27 (reporte A-2701) | F-BANXICO-REDES-2026 |
| PLD-2025-001 | Obligaciones de quienes realizan actividades vulnerables y del beneficiario controlador | Decreto, arts. 18, 20, 23, 33 Bis y 33 Ter | F-DOF-5763161 |
| PLD-2025-001 | Vigencia al día siguiente; reglas en 12 meses | Transitorios Primero y Segundo | F-DOF-5763161 |
| PLD-2026-002 | Lista de artículos reformados, adicionados y derogados | Artículo Único del Decreto | F-SIDOF-5783547 |
| PLD-2026-002 | Aviso de 24 horas aunque la operación no se concrete; acumulación hasta seis meses | Arts. 7 y 7 Bis | F-SIDOF-5783547 |
| PLD-2026-002 | Alta y registro con RFC y e.firma; dictamen de auditoría | Arts. 12 y 12 Bis | F-SIDOF-5783547 |
| PLD-2026-002 | Conservación por al menos diez años; cómputo desde el 17/07/2025 | Art. 20; transitorio Séptimo | F-SIDOF-5783547 |
| PLD-2026-002 | Umbral de 325 UMA en 24 horas en juegos y boletos | Art. 21 Bis | F-SIDOF-5783547 |
| PLD-2026-002 | Lista de PEP y reconocimiento expreso de faltas | Arts. 45 Bis a 45 Quinquies y 55 Bis | F-SIDOF-5783547 |
| PLD-2026-002 | Vigencia al día siguiente; aviso de 24 horas sujeto a la actualización de los anexos | Transitorios Primero y Quinto | F-SIDOF-5783547 |
| PLD-2026-002 | El art. 41 se dirige a la entidad colegiada: capacitación anual del representante del art. 27 fr. IV de la Ley y, en la fr. III, procesos de selección y programas anuales de capacitación del personal que apoya la presentación de avisos de sus integrantes | Art. 41, párrafo primero y fr. III | F-SIDOF-5783547 |
| PLD-2026-003 | Entrada en vigor el 30/11/2026 | Transitorio Primero | F-DOF-5795797 |
| PLD-2026-003 | Manual con metodología del Cap. II Quáter desde 01/03/2027 | Transitorio Tercero | F-DOF-5795797 |
| PLD-2026-003 | Mecanismos automatizados a más tardar el 01/06/2027 | Transitorio Noveno | F-DOF-5795797 |
| PLD-2026-003 | Consulta del art. 23 Quáter 1 y nuevos avisos como facultades | Transitorios Décimo y Quinto | F-DOF-5795797 |
| PLD-2026-003 | Manual: quienes completaron alta y registro y cuyo plazo de 90 días del art. 37 venció deben contar con él a partir del 01/03/2027 y ponerlo a disposición de las autoridades competentes previo requerimiento | Transitorio Tercero | F-DOF-5795797 |
| PLD-2026-003 | Información del art. 10 Bis: quienes realizan la actividad de la fr. XVI y están dados de alta en el Portal, seis meses desde la entrada en vigor | Transitorio Décimo Segundo | F-DOF-5795797 |
| PLD-2026-003 | Periodos: capacitación 01/01-31/12/2027; revisión de auditoría 01/01-31/12/2028 | Transitorios Séptimo y Octavo | F-DOF-5795797 |
| PLD-2026-003 | La SHCP implementa el sistema de notificaciones electrónicas del art. 6 dentro de ocho meses | Transitorio Décimo Primero | F-DOF-5795797 |
| RET-2020-001 | Cuota patronal de cesantía y vejez aplicable de manera gradual desde el 1 de enero de 2023 | Artículo Segundo transitorio, párrafo inicial | F-DOF-5607729 |
| RET-2020-001 | Porcentajes 2026 y 2027 por rango de SBC (1.0 SM a 4.01 UMA en adelante) | Artículo Segundo transitorio, tabla, columnas 2026 y 2027 | F-DOF-5607729 |

## Anexo D. Elementos pendientes por registro

| Registro | Estado | Alcance | Descripción |
|---|---|---|---|
| ADU-2026-001 | requiere_revision | sustantivo | Disposiciones de las autoridades aduaneras del transitorio Segundo (mercancías y procedimiento del art. 151 fr. VII). |
| CNT-2024-001 | verificada | accesorio | Cotejo detallado del contenido de la norma (solo se sintetiza). |
| CNT-2024-002 | verificada | accesorio | Vigencia de las modificaciones posteriores a la NIIF 19. |
| CNT-2025-003 | verificada | accesorio | Cotejo detallado del contenido de la norma (solo se sintetiza). |
| CNT-2025-004 | verificada | accesorio | Requisitos de aplicación anticipada (p. ej., si B-1 y B-3 deben adoptarse en conjunto): la carta no los menciona y la ficha no los afirma; están en el Libro NIF 2026. |
| FIS-2027-001 | verificada | accesorio | Reglas del SAT que emita conforme al art. 78-F (RMF 2027). |
| FIS-2027-001 | verificada | interpretacion | Interpretación del requisito 'que determinen utilidad fiscal del ejercicio' (art. 78-A). |
| FIS-2027-002 | verificada | accesorio | La ficha cita ejemplos de los porcientos del art. 209; la lista completa se consulta en la fuente. |
| FIS-2027-003 | verificada | interpretacion | Ejercicio concreto al que corresponde el 'tercer ejercicio inmediato anterior' (el texto no lo expresa). |
| FIS-2027-003 | verificada | interpretacion | Aplicación de la actualización al pago del 31/03/2027 (el texto no lo dice expresamente). |
| FIS-2027-005 | verificada | accesorio | La ficha no transcribe cada cuota del decreto; se consultan en la fuente. |
| FIS-2027-006 | verificada | accesorio | Requisitos y exclusiones del régimen fuera del umbral (no transcritos). |
| FIS-2027-007 | verificada | accesorio | Fracciones de exclusión del art. 206 no transcritas. |
| FIS-2027-008 | verificada | accesorio | Umbrales y excepciones de la fr. XXXII no transcritos. |
| FIS-2027-009 | verificada | interpretacion | Método para determinar la parte efectivamente recibida u otorgada en prestaciones de varios ejercicios (el texto no lo fija). |
| LAB-2026-003 | verificada | accesorio | Disposiciones generales de la STPS (ámbito y excepciones). |
| PAG-2026-001 | verificada | accesorio | Disposiciones de Banxico y CNBV del art. 19. |
| PAG-2026-005 | verificada | accesorio | Disposiciones sectoriales del transitorio Segundo. |
| PAG-2026-006 | verificada | interpretacion | Exigibilidad de los reportes con información anterior a la entrada en vigor (A-2701 de diciembre de 2027 e I-2491/I-2492 del cuarto trimestre de 2027, que vencerían el 31/01/2028): el texto no lo resuelve; el monitor toma como primera entrega la del primer periodo (mes o trimestre) de 2028, en que entra en vigor la obligación, por analogía con lo que el transitorio Décimo Primero fija para I-2493 e I-2494. |
| PLD-2025-001 | verificada | accesorio | Montos de multas. |
| PLD-2025-001 | verificada | accesorio | Texto íntegro de los arts. 33 Bis y 33 Ter. |
| PLD-2026-002 | verificada | accesorio | El detalle de cada artículo reformado no se transcribe en la ficha; solo se afirman las disposiciones listadas en "después". |
