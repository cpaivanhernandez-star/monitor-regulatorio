# Dictamen de verificación focalizada — cierre R5-001

**Monitor Regulatorio México v0.5.1 | 7 de diciembre de 2026 | ChatGPT GPT-6.2**

**DICTAMEN: R5-001 CERRADO.** Remediación jurídica y técnica acreditada. Cero bloqueantes identificados en el alcance focalizado. Candidata técnicamente apta para pasar a autorización de publicación, sujeta a las condiciones del titular indicadas abajo. No constituye una ronda R6, certificación integral de cobertura normativa ni autorización de despliegue.

## 1. Custodia y ejecución independiente

- ZIP v0.5.1: 564,592 bytes; SHA-256 antes de abrir y después de las pruebas: `af1a56f243188490265ae81aa65c53f7e407626673b378eb6b0ebde1cb03c7f5`; coincide. CRC correcto. Original no modificado.
- Línea base v0.5.0 recuperada de la biblioteca: 532,483 bytes, SHA-256 `0c5fc7a5c8d1f35e18d14c5e47fe1d82839dec3c128878d26ddc1a07301bf343`, coincide con R5; CRC correcto.
- Node v22.16.0, npm 10.9.2; `npm_config_offline=true`, sin npm ci ni acceso al registro npm para las pruebas. El cotejo jurídico se hizo por separado mediante fuentes oficiales en línea.

| Comando | Exit | Resultado propio |
|---|---:|---|
| npm run validate | 0 | 29 registros (26 verificados, 3 en revisión), 18 pendientes activos + 5 incorporados, 33 fuentes, 35 parámetros, 0 términos privados cargados |
| npm test | 0 | 164 pruebas; 162 aprobadas, 0 fallidas, 2 omitidas, 0 canceladas |
| npm run verify:standalone | 0 | SHA del HTML, 18 fuentes, 6 archivos de datos incrustados, CSP de dos scripts, modo publicación, atribución y versión correctos |
| node --test tests/regresion-r5.test.mjs | 0 | 7/7 aprobadas, ninguna omitida |

Omitidas: #58 reconstrucción esbuild (no instalado); #164 comparación Ajv de node_modules con vendor (node_modules ausente). No se cuentan como aprobadas. SHA-256 del HTML verificado: `865a6832f8463743b78fd504015d7daff20ca619b5e8d554f490e47413fd7561`.

## 2. Cotejo jurídico y caso de regresión

Fuente primaria: DOF 02/12/2026, Disposiciones de carácter general aplicables a las redes de medios de disposición, artículos 66 y 67, Anexo 1 Serie R27, transitorio Décimo Primero. Cotejo directo del PDF oficial de Banxico, páginas 21, 24 y 41 (índices 20, 23 y 40), y DOF p. 184.

- [PDF oficial Banxico](https://www.banxico.org.mx/marco-normativo/normativa-emitida-por-el-banco-de-mexico/reglas-conjuntas-redes-de-medios-de-disposicion-2/%7BE81EFC7D-7EEF-2329-4A15-6A7163073EF8%7D.pdf)
- [DOF, publicación y Anexo](https://sidof.segob.gob.mx/notas/docFuente/5806331)

El A-2701 excluye a instituciones de crédito, SOFIPO, SOFOM entidades reguladas, IFPE y SOCAP; estas observan su regulación financiera correspondiente. No se extiende la excepción a R24. P10 y P24 incorporan las cinco figuras, su alcance y localizador; P24 usa condición ternaria `redes_a2701_no_exceptuada` con default null y `perfiles_exceptuados: ["ifpe"]`. Sección 0 y anexo C de evidencia jurídica coinciden. P10 conserva naturaleza de vigencia y P24 fecha derivada, sin convertirla en fecha expresa. El ICS incluye la excepción en P10 y excluye P24 por derivada; checklist conserva alcance textual. Las siete pruebas cubren textos, condición, IFPE emisora, sujetos genéricos, R24, ICS/checklist y negativas de validación.

Script independiente (perfiles de una misma entidad):

| Caso | Resultado |
|---|---|
| plazoParaPerfiles(P24, ['emisor_tarjetas','ifpe'], pag) | false |
| plazoParaPerfiles(P23, ['emisor_tarjetas','ifpe'], pag) | true |
| plazoParaPerfiles(P26, ['emisor_tarjetas','ifpe'], pag) | true |
| urgencia P24 aislado, IFPE emisora, 2028-02-01, condición true/false/null | sin_plazo en los tres |
| urgencia P24 aislado, emisor genérico, condición true/false/null | proximo / sin_plazo / condicional |
| estadoCondiciones P24 true/false/null | aplica / no_aplica / no_determinado |

Se cierra R5-001 y su misma causa en JUR-011, TEC-016, DAT-002 y R4-001. No se recertifica el contenido ajeno a esta causa.

## 3. Comparación binaria de contenido con v0.5.0

Se compararon todos los archivos regulares descomprimidos de ambos ZIP, no solo el CHANGELOG: 83 archivos previos, 86 actuales; 52 idénticos byte a byte, 31 modificados, 4 agregados y 1 eliminado. Se revisaron los diffs de fuentes no documentales. No se identificaron cambios funcionales ajenos a R5-001.

- Datos: solo cambia el registro PAG-2026-006 (P10/P24, evidencia e historial); P23/P25/P26 y otros 28 registros idénticos. Se añade un supuesto en perfiles, un localizador de fuente y una entrada de historial. No hay plazos ni registros eliminados. Parámetros y pendientes idénticos.
- Motor `js/calc.js`: solo exclusión por perfil. Esquema y validador: campo opcional y controles de integridad. El resto de JS/CSS sin cambio. `index.html`, package.json y package-lock.json: solo versión; dependencias no cambian.
- Pruebas: 7 nuevas en regresion-r5; una expectativa de regresion-r3 ajustada para incluir P24 sin eliminar su control del Tercero. Ninguna prueba eliminada.
- Dist: HTML y manifiesto regenerados. Soporte: README, CHANGELOG, informes, matrices, QA y evidencia actualizados; informes R5 y anexo añadidos. Script de navegador e2e_v050.py reemplazado por e2e_v051.py (añade lectura del selector R5-001).
- Matriz: 76 IDs originales de R5 preservados, 3 añadidos (R5-001/002/003), 79 únicos sin duplicados ni bajas.

## 4. Evidencia complementaria y condiciones pendientes

Se acepta documentalmente la evidencia Claude v0.5.1: `03-pruebas.txt` (164/164 con dependencias, 0 omitidas), build y manifiesto (07 y dist), navegador modular y standalone (04/05), CSP y hosts (06/09), auditoría npm (08: 0 vulnerabilidades reportadas), privacidad (02: 12 términos, exit 0). No se reprodujeron navegador, reconstrucción con dependencias, npm audit en línea, lista privada ni GitHub Actions; no se presentan como ejecución propia. La prueba privada propia tuvo 0 términos cargados, no equivale a ratificación de ausencia de datos privados. No se confirma técnicamente el nivel interno de razonamiento.

Condiciones de liberación R5:

1. Cierre focalizado R5-001, integridad del parche, suite offline y standalone: **cumplidas**. Evidencia complementaria de Claude aceptada en los términos de R5.
2. **Pendiente titular:** ratificar escaneo privado de esta versión con su lista de 12 términos (sin incorporar lista al ZIP); aceptar explícitamente alcance no exhaustivo, tres fichas en revisión, interpretación de primera entrega de P24–P26 (posible exigibilidad de periodos previos el 31/01/2028 sin resolución vinculante) y límites de simuladores/valores no publicados.
3. **Pendiente titular:** autorización expresa antes de desplegar. Registrar GitHub Actions en entorno autorizado, sin publicar automáticamente; QA-004 no bloquea técnicamente el candidato.

Backlog no bloqueante heredado y sin reapertura: TEC-004 (redondeo), QA-004 (CI), R5-002 (visibilidad de hipótesis de fechas) y R5-003 (estado/aviso de obligaciones continuas). No se añadieron hallazgos no bloqueantes ni se ordena otra ronda integral.

**Siguiente intervención:** titular. No se requiere otra remediación de Claude por R5-001 ni una ronda R6. No se ha publicado ni modificado el ZIP.
