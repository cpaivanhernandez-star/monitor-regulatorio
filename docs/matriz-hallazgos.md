# Matriz de atención de hallazgos — candidata v0.5.1 (remediación focalizada de R5-001)

- **Base:** `monitor-regulatorio-mexico-v0.5.0.zip` (SHA-256 `0c5fc7a5c8d1f35e18d14c5e47fe1d82839dec3c128878d26ddc1a07301bf343`, 532,483 bytes), conservado sin cambios, y el informe R5 con su anexo (`docs/auditorias/`).
- **Identificadores:** 64 originales, R2-001 a R2-003, R3-001 a R3-004, R4-001 a R4-005 y R5-001 a R5-003. Total: 79. No se renumeró ni eliminó ninguno.
- **Columnas R4 y R5:** copiadas del informe R5 (sección 5). R5 cerró la ronda integral; solo corresponde la verificación focalizada de R5-001.
- **Clasificación v0.5.1:** *Ejecutada* = corrección aplicada y probada por Claude, pendiente de la verificación focalizada; *Verificada (R5)* = E, C o C histórico en R5; *Histórica* y *Limitada* según R5; *Pendiente no bloqueante* = mejora posterior según R5.

## Resumen

| Clasificación v0.5.1 | IDs |
|---|---:|
| Ejecutada | 5 |
| Verificada | 55 |
| Histórica | 11 |
| Limitada | 4 |
| Pendiente no bloqueante | 4 |
| **Total** | **79** |

Bloqueantes de R5: uno (R5-001), que afecta cuatro IDs históricos por la misma causa (JUR-011, TEC-016, DAT-002, R4-001). Todos tienen corrección ejecutada en v0.5.1.

## Matriz

| ID | Sev. | Hallazgo original | R4 | R5 | Clasificación v0.5.1 | Modificación v0.5.1 | Validación |
|---|---|---|---|---|---|---|---|
| JUR-001 | Crítica | Capítulo X: el simulador solo evaluaba ingresos y una casilla; faltaban residencia, Título II y la condición de utilidad. | E | E | Verificada (R5) | — | — |
| JUR-002 | — | Factores 50 mdp, 0.9667, 0.99, 0.50, 1.0658 y 2.6162 (corroborados). | E | E | Verificada (R5) | — | — |
| JUR-003 | Alta | Exclusiones del art. 78-E tratadas como absolutas. | E | E | Verificada (R5) | — | — |
| JUR-004 | Alta | Desintegración de grupos: el 31/03/2027 no era un evento separado (Segundo transitorio fr. V). | C | C histórico | Verificada (R5) | — | — |
| JUR-005 | Alta | RESICO PF y PM e intereses netos sin fundamento específico. | E | E | Verificada (R5) | — | — |
| JUR-006 | Alta | Pagos al extranjero y anticipos agrupados; art. 153 sin precisar. | P | C | Verificada (R5) | — | — |
| JUR-007 | Media | LIF 2027: artículo "por confirmar" y prórroga confundida con mora. | H | H — histórico | Histórica | — | — |
| JUR-008 | Alta | Circular 9/2026 sin reglas modificadas ni transitorias. | H | H — histórico | Histórica | — | — |
| JUR-009 | Alta | Circular 10/2026 atribuida genéricamente a IFPE y fintech. | H | H — histórico | Histórica | — | — |
| JUR-010 | Media | Circular 15/2026 sin ordinal por transitoria; 23/07/2027 agrupado. | H | H — histórico | Histórica | — | — |
| JUR-011 | Crítica | Disposiciones de redes de medios de disposición omitidas; en R2 y R3, eventos con sujetos o condiciones incompletos (P5, P10, P12, P15). | P | P — BLOQUEANTE | Ejecutada (R5-001) | R5-001: excepción del Anexo 1, Serie R27, incorporada en P10 y P24 (A-2701): condición ternaria `redes_a2701_no_exceptuada` y perfil exceptuado `ifpe`; evidencia por afirmación; la Serie R24 no cambia. | regresion-r5 (7 pruebas) |
| JUR-012 | Alta | Acuerdo SHCP de sectores estratégicos tratado como publicación futura. | H | H — histórico | Histórica | — | — |
| JUR-013 | Media | Reforma constitucional: faltaba la fr. XI del art. 123. | H | H — histórico | Histórica | — | — |
| JUR-014 | Media | Faltaba el límite de horas extra de 2029 (11 horas). | E | E | Verificada (R5) | — | — |
| JUR-015 | Alta | Registro electrónico de jornada sin distinguir las disposiciones de la STPS. | H | H — histórico | Histórica | — | — |
| JUR-016 | Media | Salarios mínimos 2026 con conflicto de fuentes. | H | H — histórico | Histórica | — | — |
| JUR-017 | Media | NIIF 19 sin fuente directa. | H | H — histórico | Histórica | — | — |
| JUR-018 | Media | NIF B-1 y B-3 sin fuente ni fechas. | E | E | Verificada (R5) | — | — |
| JUR-019 | Alta | La cola mezclaba publicaciones futuras con normas publicadas. | E | E | Verificada (R5) | — | — |
| JUR-020 | Alta | PLD: plazos de reglas y formatos confundidos; Reglamento sin lectura íntegra; en R3, condiciones faltantes y periodos tratados como entregas. | P | C | Verificada (R5) | — | — |
| JUR-021 | Alta | Riesgo de extrapolar obligaciones entre figuras; en R3, perfiles vacíos equivalían a todos y no se evaluaban condiciones. | P | E | Verificada (R5) | — | — |
| TEC-001 | Crítica | La pérdida perdía su signo en el Capítulo X. | E | E | Verificada (R5) | — | — |
| TEC-002 | Alta | Resultado fiscal sin PTU. | E | E | Verificada (R5) | — | — |
| TEC-003 | Alta | Factores duplicados en código y JSON. | E | E | Verificada (R5) | — | — |
| TEC-004 | Media | Coeficiente: precisión y redondeo sin definir. | P | P — NO BLOQUEANTE | Pendiente no bloqueante | Sin cambio (mejora posterior según R5). | no-resueltos |
| TEC-005 | Media | La interfaz sugería un cálculo completo del pago provisional. | E | E | Verificada (R5) | — | — |
| TEC-006 | Media | Campos vacíos como cero; en R2, 1e-320 producía Infinity. | E | E | Verificada (R5) | — | — |
| TEC-007 | Alta | CEAV con año incorrecto. | E | E | Verificada (R5) | — | — |
| TEC-008 | Alta | CEAV con unidades mezcladas y redondeo previo; en R3, la asignación de valores entre rangos no estaba acreditada. | E | E | Verificada (R5) | — | — |
| TEC-009 | Alta | Registros en revisión con riesgo numérico. | E | E | Verificada (R5) | — | — |
| TEC-010 | Alta | Desactivar un supuesto reducía el riesgo aunque hubiera otra condición. | E | E | Verificada (R5) | — | — |
| TEC-011 | Alta | La combinación de perfiles ocultaba incertidumbre. | E | E | Verificada (R5) | — | — |
| TEC-012 | Media | La escala anunciada llegaba a 25 pero el cálculo a 20. | E | E | Verificada (R5) | — | — |
| TEC-013 | Alta | Vencidos y cumplidos sin distinguir; en R3, un plazo futuro marcado "Hecho" seguía alertando. | P | E | Verificada (R5) | — | — |
| TEC-014 | Media | Fechas no verificadas en la clasificación temporal. | E | E | Verificada (R5) | — | — |
| TEC-015 | Alta | El checklist exportaba estados desactualizados. | E | E | Verificada (R5) | — | — |
| TEC-016 | Media | ICS sin condiciones de aplicabilidad; en R3, heredaba P10 y P15. | P | P — BLOQUEANTE | Ejecutada (R5-001) | R5-001: excepción del Anexo 1, Serie R27, incorporada en P10 y P24 (A-2701): condición ternaria `redes_a2701_no_exceptuada` y perfil exceptuado `ifpe`; evidencia por afirmación; la Serie R24 no cambia. | regresion-r5 (7 pruebas) |
| TEC-017 | Media | Plegado ICS por unidades de texto en lugar de octetos. | E | E | Verificada (R5) | — | — |
| TEC-018 | Baja | DTSTAMP fijo. | H | H — histórico | Histórica | — | — |
| TEC-019 | Media | ICS completo y CSV filtrado sin aclarar alcance. | L | L — evidencia aceptada | Limitada (evidencia de Claude aceptada por R5) | — | — |
| TEC-020 | Media | Fórmulas en CSV sin neutralizar. | E | E | Verificada (R5) | — | — |
| DAT-001 | Alta | Registros verificados con elementos pendientes; en R3, P15 y condiciones de PLD sin clasificar. | E | E | Verificada (R5) | — | — |
| DAT-002 | Alta | Sin evidencia por afirmación; en R3, cobertura semántica insuficiente en FIS-2027-009, PAG-2026-006 y PLD-2026-003. | P | P — BLOQUEANTE | Ejecutada (R5-001) | R5-001: excepción del Anexo 1, Serie R27, incorporada en P10 y P24 (A-2701): condición ternaria `redes_a2701_no_exceptuada` y perfil exceptuado `ifpe`; evidencia por afirmación; la Serie R24 no cambia. | regresion-r5 (7 pruebas) |
| DAT-003 | Alta | Dominio oficial sin comprobar. | E | E | Verificada (R5) | — | — |
| DAT-004 | Media | Estructuras permisivas en parámetros. | E | E | Verificada (R5) | — | — |
| DAT-005 | Media | Faltaban duplicados, historial y consistencia temporal. | E | E | Verificada (R5) | — | — |
| DAT-006 | Media | Fechas sin validación semántica. | E | E | Verificada (R5) | — | — |
| DAT-007 | Alta | No se probaba que el simulador usara los parámetros. | E | E | Verificada (R5) | — | — |
| SEG-001 | Media | safeUrl admitía blob: y otras referencias. | E | E | Verificada (R5) | — | — |
| SEG-002 | Media | HTTPS de dominios no oficiales. | E | E | Verificada (R5) | — | — |
| SEG-003 | Media | Constructor de elementos sin restringir atributos. | E | E | Verificada (R5) | — | — |
| SEG-004 | Media | Persistencia local distinta de lo descrito. | E | E | Verificada (R5) | — | — |
| SEG-005 | Media | Escaneo de privacidad incompleto. | L | L — evidencia aceptada | Limitada (evidencia de Claude aceptada por R5) | — | — |
| SEG-006 | Baja | Sin CSP. | E | E | Verificada (R5) | — | — |
| SEG-007 | Alta | Persistencia sin política única. | E | E | Verificada (R5) | — | — |
| PRO-001 | Alta | La protección JS no da confidencialidad. | E | E | Verificada (R5) | — | — |
| PRO-002 | Media | Hosts genéricos (.github.io); en R2 y R3, dominios de revisión de Claude sin ratificar. | E | E | Verificada (R5) | — | — |
| PRO-003 | Media | Bloqueos que afectaban usos legítimos. | L | L — evidencia aceptada | Limitada (evidencia de Claude aceptada por R5) | — | — |
| PRO-004 | Baja | Avisos de derechos confundidos con control de acceso. | E | E | Verificada (R5) | — | — |
| QA-001 | Alta | Faltaban casos frontera y combinados. | P | E | Verificada (R5) | — | — |
| QA-002 | Media | Sin archivo de bloqueo de dependencias. | L | L — evidencia aceptada | Limitada (evidencia de Claude aceptada por R5) | — | — |
| QA-003 | Alta | No se distinguía lo declarado de lo reproducido. | E | E | Verificada (R5) | — | — |
| QA-004 | Media | CI sin ejecutar. | P | P — NO BLOQUEANTE | Pendiente no bloqueante | Sin cambio (mejora posterior según R5). | no-resueltos |
| QA-005 | Media | Rutas modular y de archivo único sin homologar. | E | E | Verificada (R5) | — | — |
| R2-001 | Alta | FIS-2027-009 incompleto; en R3, la excepción omitía el CFDI de la totalidad de la operación. | C | C histórico | Verificada (R5) | — | — |
| R2-002 | Alta | ADU-2026-001 generalizaba supuestos sancionatorios. | H | H — histórico | Histórica | — | — |
| R2-003 | Baja | Conteo de pruebas inconsistente. | E | E | Verificada (R5) | — | — |
| R3-001 | Alta | La urgencia no evaluaba las condiciones jurídicas de cada plazo y los perfiles vacíos equivalían a todos. | P | E | Verificada (R5) | — | — |
| R3-002 | Media | El simulador CEAV no distinguía la tasa oficial de una clasificación estimada. | E | E | Verificada (R5) | — | — |
| R3-003 | Media | Un plazo futuro marcado "Hecho" seguía alertando. | P | E | Verificada (R5) | — | — |
| R3-004 | Baja | Documentación contradictoria sobre la tabla CEAV. | E | E | Verificada (R5) | — | — |
| R4-001 | Alta | Cobertura incompleta del art. 67: faltaban A-2701, I-2491 e I-2492 con su periodicidad y destinatarios; P15 debía conservar el alcance literal del transitorio Quinto. | nuevo | P — BLOQUEANTE | Ejecutada (R5-001) | R5-001: excepción del Anexo 1, Serie R27, incorporada en P10 y P24 (A-2701): condición ternaria `redes_a2701_no_exceptuada` y perfil exceptuado `ifpe`; evidencia por afirmación; la Serie R24 no cambia. | regresion-r5 (7 pruebas) |
| R4-002 | Media | Una obligación continua marcada "Hecho" pasaba a "cumplida" al transcurrir su fecha inicial. | nuevo | E | Verificada (R5) | — | — |
| R4-003 | Media | La evidencia jurídica (sección 2) conservaba la redacción anterior del art. 153 párr. quinto. | nuevo | C | Verificada (R5) | — | — |
| R4-004 | Media | PLD-2026-002 no identificaba a las entidades colegiadas como sujeto del art. 41 fr. III; el manual del transitorio Tercero debía existir desde la fecha aunque se entregue previo requerimiento. | nuevo | C | Verificada (R5) | — | — |
| R4-005 | Media | La tabla de riesgos omitía la advertencia de condicionados sin confirmar cuando había un próximo plazo. | nuevo | E | Verificada (R5) | — | — |
| R5-001 | Alta | El reporte A-2701 se atribuía a todos los adquirentes, agregadores y emisores; el Anexo 1, Serie R27, exceptúa a instituciones de crédito, SOFIPO, SOFOM entidades reguladas, IFPE y sociedades cooperativas de ahorro y crédito. | — | nuevo — BLOQUEANTE | Ejecutada | R5-001: excepción del Anexo 1, Serie R27, incorporada en P10 y P24 (A-2701): condición ternaria `redes_a2701_no_exceptuada` y perfil exceptuado `ifpe`; evidencia por afirmación; la Serie R24 no cambia. Afecta JUR-011, TEC-016, DAT-002 y R4-001 (misma causa). | regresion-r5 (7 pruebas); navegador 04/05 (selector ternario) |
| R5-002 | Media | Las fechas derivadas P24 a P26 no advierten visiblemente que dependen de una interpretación declarada. | — | nuevo — NO BLOQUEANTE | Pendiente no bloqueante | Sin cambio en v0.5.1 (remediación focalizada solo de R5-001). Mejora posterior. | no-resueltos |
| R5-003 | Baja | Estado interno "cumplido" para obligaciones continuas implementadas; la advertencia no se repite en escenarios mixtos. | — | nuevo — NO BLOQUEANTE | Pendiente no bloqueante | Sin cambio en v0.5.1. Mejora posterior. | no-resueltos |
