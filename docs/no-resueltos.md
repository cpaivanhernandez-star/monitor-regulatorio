# Hallazgos no resueltos por completo y motivos (v0.5.8)

No se rechazó ningún hallazgo. R5 (ronda integral final) dejó un bloqueante, R5-001, corregido en v0.5.1 y pendiente de su verificación focalizada. Quedan **cuatro** pendientes, todos clasificados por R5 como **no bloqueantes** (mejoras posteriores):

| ID | Sev. | Qué se hizo | Qué falta | Motivo | Cómo se señala al usuario |
|---|---|---|---|---|---|
| TEC-004 | Media | El coeficiente se calcula sin redondear y lo indica en una nota. | Regla de redondeo aplicable. | No hay fuente localizada; implementarla sería inventarla (regla 5). R4 recomienda mantenerlo como limitación explícita. | Nota visible en el simulador. |
| R5-002 | Media | — | Advertencia visible de que P24 a P26 son fechas derivadas bajo una interpretación declarada (calendario, checklist, riesgos). | Remediación focalizada solo de R5-001, según R5. | La interpretación ya está en la ficha (pendiente de interpretación) y en esta lista. |
| R5-003 | Baja | — | Estado interno propio para obligaciones continuas implementadas y advertencia en escenarios mixtos. | Ídem. | El texto visible ya aclara que la implementación no acredita cumplimiento permanente. |
| QA-004 | Media | Workflow con `npm ci`; `validate`, `test` y `verify:standalone` corren sin registro npm. | Ejecución real en GitHub Actions. | Regla 13: no se publica sin autorización expresa. | `qa-report.md` lo marca como no ejecutado. |

## Limitados por el entorno del auditor (no son defectos)

TEC-019, SEG-005, PRO-003 y QA-002: el auditor no tiene navegador, registro npm ni la lista privada del titular. Claude aporta la evidencia en `docs/evidencia/` (04, 05, 02, 08), pero el auditor no puede reproducirla.

## Interpretación declarada (no bloquea la verificación del registro)

- **PAG-2026-006:** si los reportes con información anterior a la entrada en vigor (A-2701 de diciembre de 2027; I-2491 e I-2492 del cuarto trimestre de 2027, que vencerían el 31/01/2028) son exigibles. El texto no lo resuelve; el monitor toma como primera entrega la del primer periodo (mes o trimestre) de 2028, en que entra en vigor la obligación, por analogía con el transitorio Décimo Primero (P24 a P26, fechas derivadas).

## Datos que siguen pendientes por publicaciones o cotejos externos

- **ADU-2026-001 (en revisión):** las reglas para actos del SAT ya están cotejadas (regla 3.7.37 reformada, DOF 31/12/2026: 30%); faltan las disposiciones de la ANAM para sus propios actos, no localizadas al 31/12/2026.
- **FIS-2027-002 y FIS-2027-005:** verificados en v0.5.3.
- **Lineamientos de los estímulos fiscales (FIS-2027-011):** las autoridades tienen hasta el 31/01/2027 para emitirlos.
- **UMA 2027 e ISN Nuevo León 2027:** sin publicación verificada; parámetros sin valor.
- **ISR de nómina 2027:** simulador habilitado con las tarifas del Anexo 8 y el subsidio para el empleo. Desde febrero depende de la UMA 2027, que captura el usuario hasta que el INEGI la publique. No cubre pagos catorcenales, exenciones ni ajuste anual.
- **RMF 2027:** comparada regla por regla con la de 2026 en el alcance autorizado. Faltan los anexos distintos del 8 y los capítulos 9.2 (regularización fiscal) y 9.3 (retorno de recursos).
- **IEPS 2027:** acuerdo de cuotas publicado el 22/12/2026 (5808344) sin texto legible en SIDOF; no se incorporan montos.
- **Mejoras a las NIF 2027:** promulgadas (carta del 11/12/2026); falta el texto definitivo del CINIF o el Libro NIF 2027.

## Cobertura temática

Siguen sin cobertura suficiente: IMSS e INFONAVIT (más allá de CEAV), transmisores de dinero, IFPE, CONDUSEF y PROFECO, protección de datos y contribuciones estatales. La cola de investigación (15 líneas activas) lo señala; el titular debe aceptar expresamente este alcance antes de publicar (condición de liberación de R4).
