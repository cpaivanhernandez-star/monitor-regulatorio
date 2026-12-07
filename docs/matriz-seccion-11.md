# Matriz de cumplimiento — sección 11 del prompt maestro v0.1 (versión 0.5.1)

La columna "R4" reproduce el dictamen de ChatGPT sobre v0.4.0. El dictamen de R5 sobre v0.5.0 está en `docs/auditorias/R5-auditoria-v0.5.0.md`, sección 7: su único criterio no cumplido ("cero afirmaciones normativas sin evidencia suficiente") se debe a R5-001, corregido en v0.5.1 y pendiente de verificación focalizada. La columna "v0.5.0" es la autoevaluación de Claude; **no es una certificación**. Los registros de `docs/evidencia/` son corridas de Claude.

## Entregables

| # | Entregable | R4 | v0.5.0 (Claude) | Evidencia |
|---|---|---|---|---|
| 1 | Informe de alcance y fuentes | Parcial: salvedades jurídicas y documentales | Corrección ejecutada para R4-001, R4-003 y R4-004 (pendiente de verificación R5); 3 registros en revisión declarados | `informe-alcance.md`, `evidencia-juridica.md` |
| 2 | Inventario JSON y pendientes | Cumple estructuralmente; cobertura semántica parcial | Art. 67 completo; sujeto del art. 41; pendiente de interpretación declarado | `data/`, validador, `regresion-r4` |
| 3 | Aplicación funcional y código | Cumple pruebas técnicas; navegador limitado | Corrección ejecutada para R4-002 y R4-005 (pendiente de verificación R5); navegador de Claude sin errores | `04`, `05` |
| 4 | README local y GitHub Pages | Documentado; despliegue pendiente | Sin cambio: despliegue no autorizado (regla 13) | `README.md` |
| 5 | CHANGELOG, esquemas, pruebas y workflow | Parcial: CI y reconstrucción no certificadas | v0.5.3: 168 pruebas; sin red: 166 aprobadas y 2 omitidas con motivo. CI no ejecutado | `03`, `03b` |
| 6 | ZIP sin secretos ni información privada | Integridad aprobada; privacidad específica no certificada | Escaneo de todo el proyecto con la lista privada del titular (12 términos): 0 coincidencias. El auditor no puede reproducirlo | `02` |
| 7 | Reporte QA y evidencias | Cumple documentalmente | Conteos tomados de la salida real; ajustes de pruebas documentados | `qa-report.md` |

## Criterios de aceptación

| Criterio | R4 | v0.5.0 (Claude) | Evidencia |
|---|---|---|---|
| Cero nombres o datos internos | No certificado | 0 coincidencias con la lista del titular (evidencia de Claude) | `02` |
| Cero afirmaciones normativas sin evidencia suficiente | Parcial | Evidencia por afirmación para cada corrección de R4; pendientes clasificados | anexos C y D de `evidencia-juridica.md` |
| Cero fechas o tasas inventadas | Cumple en los casos prioritarios comprobados | Las primeras entregas del art. 67 se marcan como derivadas, explican su cómputo y no van al ICS | `regresion-r4` (R4-001) |
| Filtros y navegación funcionales | Validación técnica parcial | Navegador de Claude: 15 módulos, escritorio y móvil, 0 errores | `04`, `05` |
| Matriz recalculable | Parcial: R4-002 y R4-005 | Corrección ejecutada: obligaciones continuas estables en el tiempo y separadas de los vencidos; avisos de condicionados con próximo plazo. Pendiente de verificación R5 | `regresion-r4` (R4-002, R4-005); navegador |
| Calendario con fechas verificadas | Parcial: R4-001 | Cinco reportes del art. 67 con periodicidad y destinatarios; ICS sin fechas derivadas | `regresion-r4` (R4-001) |
| Simuladores con fórmulas y pruebas | Cumple con salvedad de redondeo | Sin cambio; TEC-004 como limitación explícita | `calc` |
| JSON validado | Cumple | Cumple, también sin red | `01` |
| Ausencia de errores críticos de consola | Evidencia de Claude; no certificada independientemente | 0 errores (Chrome) | `04`, `05` |
| Compatibilidad móvil | Evidencia de Claude | Sin desbordes a 390 px | `04`, `05` |
| Compatibilidad GitHub Pages | Pendiente | Pendiente (regla 13) | — |
| Accesibilidad básica | Evidencia automatizada de Claude | 0 violaciones axe (WCAG A y AA); falta lector de pantalla | `04`, `05` |
| Trazabilidad y limitaciones | Parcial: R4-003 y R4-004 | Redacción del art. 153 homologada con prueba de consistencia; sujeto del art. 41 delimitado | `regresion-r4` (R4-003, R4-004) |
| Cobertura integral | No alcanzada; pendientes declarados | No alcanzada; requiere aceptación expresa del titular | `no-resueltos.md`, cola de investigación |
