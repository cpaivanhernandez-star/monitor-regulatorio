# Hallazgos no resueltos por completo y motivos (v0.9.0)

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

- **FIS-2027-002 y FIS-2027-005:** verificados en v0.5.3.
- **Lineamientos de los estímulos fiscales (FIS-2027-011):** las autoridades tienen hasta el 31/01/2027 para emitirlos.
- **UMA 2027 e ISN Nuevo León 2027:** sin publicación verificada; parámetros sin valor. Según prensa, el paquete estatal seguía sin publicarse al 31/12/2026.
- **ISR de nómina 2027:** simulador habilitado con las tarifas del Anexo 8 y el subsidio para el empleo. Desde febrero depende de la UMA 2027, que captura el usuario hasta que el INEGI la publique. No cubre pagos catorcenales, exenciones ni ajuste anual.
- **RMF 2027:** comparada regla por regla con la de 2026 en el alcance autorizado; sus diez anexos, revisados (el catálogo de fichas del Anexo 2 y los criterios de los anexos 3 y 7, por nombre).
- **Pago digital en gasolineras y peajes (PAG-2026-007 y 008):** los acuerdos no fijan la fecha en que termina la transición.
- **Mejoras a las NIF 2027:** promulgadas (carta del 11/12/2026); falta el texto definitivo del CINIF o el Libro NIF 2027.

## Cobertura temática

La cola (5 líneas activas) solo contiene temas que la autoridad no ha publicado o cuyo texto es de pago. **Fuera de alcance, por decisión de diseño:** jurisprudencia (se consulta por asunto en el Semanario Judicial de la Federación), contribuciones estatales distintas del impuesto sobre nóminas de Nuevo León, instituciones de financiamiento colectivo, seguros, hidrocarburos, donatarias y sector primario.
