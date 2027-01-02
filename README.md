# Monitor Regulatorio México 2027

Monitor público, estático e informativo de reformas y obligaciones fiscales, laborales, de seguridad social, de pagos, de prevención de lavado y contables con impacto en 2027.

**Creado por Héctor I. Hernández C.** — Contador Público y Auditor · [LinkedIn](https://www.linkedin.com/in/ivanhernandezcerda/) · © 2026, todos los derechos reservados (ver `LICENSE.md`).

> **Aviso.** Herramienta informativa. No es asesoría legal, fiscal ni financiera individualizada. Cada ficha indica su fuente, su estado de verificación y su fecha de última verificación. Verifica el texto oficial antes de decidir.

- **Fecha de corte:** 6 de diciembre de 2026
- **Versión:** 0.8.0 (IMSS, INFONAVIT, datos personales, inversión extranjera, fintech y precios de transferencia). R5-001 cerrado por la verificación focalizada; publicación autorizada por el titular el 07/12/2026. Pendientes no bloqueantes: TEC-004, QA-004, R5-002 y R5-003.
- **Cobertura:** 30 registros (29 verificados con fuente oficial; 1 requiere revisión), 17 líneas activas en la cola de investigación y 7 ya incorporadas. No es un inventario exhaustivo: la cobertura y los pendientes se muestran dentro de la aplicación.

## Qué incluye

| Módulo | Qué hace |
|---|---|
| Resumen | Totales por estado de verificación y jurídico, próximo plazo verificado, línea de plazos de 13 meses, alertas, pendientes de prioridad alta y últimas actualizaciones. |
| Bibliotecas (fiscal, seguridad social, laboral y nómina, sector financiero, medios de pago, cumplimiento, contabilidad) | Búsqueda sin acentos y filtros combinables por materia, autoridad, verificación, estado jurídico, perfil y tipo. Ficha completa por registro. |
| Calendario | Vista de lista y mensual; distingue vigencia de vencimiento. Exporta "ICS completo (verificados)", "CSV de la vista" (respeta filtros) y "CSV completo". |
| Índice de exposición regulatoria | Perfiles múltiples con desglose por perfil, supuestos por entrada de aplicabilidad, índice = impacto × exposición (hasta 25), sustento "provisional" en registros en revisión y urgencia aparte (próximo, vencido, sin plazo). No mide cumplimiento ni riesgo residual. |
| Comparativo 2026 vs 2027 | Antes y después con artículos, transitorios y parámetros. |
| Simuladores | Capítulo X LISR (residencia, Título II, PTU, pérdidas con signo, causales del art. 78-E y escenarios A/B de interpretación), coeficiente de utilidad 2027, jornada por año, cesantía y vejez por ejercicio (tabla 2027 sin certificar), ISN con tasa capturada; ISR de nómina 2027 con subsidio para el empleo. Todos los factores salen de `data/parametros.json`. |
| Checklist | Acciones por registro con estado editable local; exporta CSV y JSON. |
| Fuentes y parámetros | Biblioteca de fuentes con alcance probatorio y tabla de parámetros con vigencia y estado. |
| Historial | Cambios del dataset y de cada registro. |

## Probar en local

La aplicación carga JSON con `fetch()`, así que necesita servirse por HTTP:

```bash
cd monitor-regulatorio-mexico
python -m http.server 8000
# abre http://localhost:8000
```

Abrir `index.html` con doble clic mostrará un mensaje de error con estas mismas instrucciones.

### Dos formas de publicar (homologadas)

| | Modular (`index.html` + `js/` + `data/`) | Archivo único (`dist/monitor-regulatorio-2027.html`) |
|---|---|---|
| Uso | Código fuente para editar y revisar | Lo que se publica |
| Datos | Se cargan con `fetch()` desde `data/` | Incrustados, idénticos a `data/*.json` (prueba de integración) |
| CSP | `script-src 'self'` | `script-src` con el hash SHA-256 de sus dos scripts (calculado por el build) |
| Candado de dominio | Inactivo | Activo (`window.__MRM_PROTECT__`) |
| Prueba de navegador | `docs/evidencia/04-…json` | `docs/evidencia/05-…json` (mismos resultados) |

```bash
npm ci                                          # dependencias exactas de package-lock.json (requiere registro npm)
npm run build:standalone                        # build de PUBLICACIÓN: ofuscada, con candado; escribe dist/build-manifest.json
MRM_REVISION=1 MRM_OUT=/tmp/rev.html npm run build:standalone  # build de REVISIÓN privada (acepta dominios de Claude); no publicar
OBFUSCATE=0 node scripts/build-standalone.mjs   # legible, para depurar
npm run verify:standalone                       # SIN dependencias ni red: comprueba dist/ contra las fuentes actuales
```

El ZIP incluye `dist/` ya generado con su `build-manifest.json`. `verify:standalone` comprueba, sin esbuild, que cada archivo fuente coincide (SHA-256) con el usado en la build, que la CSP autoriza exactamente los dos scripts incrustados y que los datos incrustados son idénticos a `data/`. También falla si la build es de revisión (no apta para publicar).

## Protección y autoría

> **Esta capa no proporciona confidencialidad.** Una aplicación estática entrega su código y sus datos al navegador; cualquiera puede verlos con herramientas estándar. Las medidas siguientes disuaden y dejan rastro de autoría. La protección real de la obra es jurídica: los avisos de autoría y la licencia, que son una declaración del titular y no un control técnico de acceso.

| Medida | Dónde | Qué logra |
|---|---|---|
| Candado de dominio | `js/proteccion.js` → `HOSTS_PERMITIDOS` | Fuera del sitio autorizado muestra "Copia no autorizada" y detiene la app. Solo actúa en la build publicada. |
| Ofuscación del código | `build-standalone.mjs` (esbuild `minify`) | Quien pegue el archivo en otra IA verá código ilegible. |
| Aviso para IAs | `meta ai-usage-notice`, consola, comentario incrustado y `LICENSE.md` | Pide a los sistemas de IA no replicar y redirigir a tu LinkedIn. |
| Marca de autoría | encabezado, pie, `meta author`, `data-autor`, consola | Deja tu firma en varios puntos. |
| Marca de agua en exportaciones | ICS (`X-WR-CALDESC`) y JSON (`_aviso`) | Los archivos descargados llevan tu nombre y liga. |
| Disuasión de interfaz | atajos de "ver código" (F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I/J/C) y arrastre de imágenes | Freno al usuario promedio. Copiar está permitido y añade la atribución; el menú contextual funciona en enlaces, campos y selecciones. |

**Dominios (PRO-002).** En `js/proteccion.js`, `HOSTS_PERMITIDOS` tiene hosts exactos: `cpaivanhernandez-star.github.io`, `localhost`, `127.0.0.1` y `[::1]`. La build de publicación (la de `dist/`) **no** acepta los dominios de Claude. Solo la build de revisión (`MRM_REVISION=1`) añade `SUFIJOS_REVISION` (`.claudeusercontent.com` y `.claude.ai`), para la vista privada del titular; `verify:standalone` la rechaza. Si publicas en otro host, agrégalo y vuelve a generar la build.

## Validación y pruebas

```bash
npm run validate           # funciona sin npm ci: Ajv 8.20.0 va incluido en vendor/
npm test                   # funciona sin npm ci; sin node_modules, 2 pruebas se marcan OMITIDAS (no aprobadas)
npm run verify:standalone  # verificación del archivo único, sin dependencias
npm ci                     # opcional: instala esbuild y javascript-obfuscator para reconstruir dist/
```

El validador exige, entre otras reglas: IDs únicos; fuentes, perfiles y supuestos existentes; fechas reales y no posteriores al corte; fuente de dominio oficial comprobado para todo lo verificado; localizador (artículo, fracción o transitorio) en cada plazo y parámetro verificado; registro verificado solo con vigencia y plazos verificados; tipo de valor según la unidad; `null` (nunca 0) para valores pendientes; y ausencia de RFC, CURP, correos y términos privados en todos los archivos publicables, incluida la build. Evidencia de la última ejecución en `docs/evidencia/`.

**Privacidad.** Para buscar nombres concretos que nunca deben publicarse, define la variable `PRIVACY_TERMS` (separada por comas) o crea `.privacy-terms.local` (excluido por `.gitignore`). En GitHub, guárdalos como secreto del repositorio `PRIVACY_TERMS`. Nunca escribas esos términos en el código.

## Publicar en GitHub Pages (cuando el propietario lo autorice)

No publicar hasta la autorización expresa del titular y la segunda auditoría independiente.

1. Crea el repositorio y sube esta carpeta (sin `node_modules/`, `dist/` ni `.privacy-terms.local`), incluido `package-lock.json`.
2. Opción A, modular: *Settings → Pages → Deploy from a branch*, rama `main`, carpeta `/ (root)`. Usa rutas relativas y funciona en `https://cpaivanhernandez-star.github.io/<repositorio>/`.
3. Opción B, archivo único (recomendada, con candado de dominio): ejecuta `npm run build:standalone` y publica `dist/monitor-regulatorio-2027.html` renombrado como `index.html` en una rama o carpeta de Pages.
4. `.github/workflows/validate.yml` ejecuta `npm ci`, validación, pruebas y build en cada push y pull request. Guarda los términos privados como secreto `PRIVACY_TERMS`. Este flujo aún no se ha ejecutado en GitHub.

## Modelo de datos

| Archivo | Contenido |
|---|---|
| `data/reformas.json` | Colección canónica de registros. Cada registro tiene materias, ordenamiento, artículos, transitorios, fechas, plazos, estado jurídico, estado de verificación, aplicabilidad por perfil, impactos, acciones, sanciones, fuentes, conflictos, opinión separada e historial. |
| `data/pendientes.json` | Cola de investigación, fuera del conteo de reformas verificadas. |
| `data/fuentes.json` | Fuentes con URL exacta, fechas de publicación y consulta, localizador y alcance probatorio. |
| `data/perfiles.json` | Perfiles sectoriales genéricos y supuestos de la matriz de riesgos. |
| `data/parametros.json` | Parámetros económicos con valor, unidad, región, vigencia, fuente, redondeo y estado. |
| `data/historial.json` | Bitácora de cambios del dataset. |
| `schemas/` | JSON Schema (draft 2020-12). |

Tres estados independientes: **estado jurídico** (publicada, vigente…), **estado de verificación** (verificada, requiere revisión, pendiente) y **aplicabilidad** por perfil: `directa` (la norma obliga a la figura), `condicionada` (obliga solo si se cumple una condición legal declarada), `indirecta_contractual` (llega por contrato con un sujeto obligado), `indirecta` (efecto económico), `no_aplicable` y `no_determinada`. Cada entrada tiene sus propios supuestos, y los perfiles regulados declaran su `condicion_legal` (autorización, registro o carácter); elegir un perfil no acredita esa condición. Cada **plazo** declara además su `naturaleza` (obligación, facultad, plazo de la autoridad o vigencia) y sus `perfiles` destinatarios; la urgencia y el checklist solo usan los plazos de obligación dirigidos a los perfiles elegidos. El **estado temporal** (por entrar en vigor, vigente, vigente con plazos pendientes) se calcula en la aplicación con las fechas del registro.

### Cómo dar de alta o verificar un registro

1. Localiza el texto oficial (DOF/SIDOF, portal del emisor). Agrega la fuente a `fuentes.json` con su `alcance_probatorio`.
2. Crea o edita el registro con ID estable `MAT-AAAA-NNN`. Separa publicación, vigencia, implementación y vencimiento en `plazos`, cada uno con su fuente y `verificado`.
3. Marca `estado_verificacion: "verificada"` solo si toda cifra y fecha mostrada se cotejó con la fuente oficial. Si algo no se cotejó, usa `requiere_revision` y explícalo en `observaciones`.
4. Agrega una entrada en `historial` del registro y en `data/historial.json`. No borres entradas previas.
5. Ejecuta `npm run validate && npm test`.

## Matriz de riesgos (criterios)

- **Impacto (1-5):** severidad de la consecuencia documentada en el registro.
- **Exposición:** directa 5, condicionada 3, indirecta contractual 2, indirecta 1; residual 1 si los supuestos de esa entrada están desactivados; no aplicable 0.
- **Índice = impacto × exposición** (1 a 25). Bandas: 1-4 bajo, 5-9 medio, 10-16 alto, 17-25 crítico. Con varios perfiles se toma el mayor y se muestra el desglose.
- **Sustento:** "verificado" o "provisional" (registro en revisión).
- **Urgencia** (aparte): días al próximo plazo verificado (≤30: 5; ≤90: 4; ≤180: 3; ≤365: 2; más: 1) o estado vencido / sin plazo. Solo cuenta los plazos de los perfiles elegidos (si no se elige ninguno, los perfiles directos o condicionados del registro) y evalúa las condiciones de cada plazo: "No" lo excluye; "No sé" lo muestra como condicionado. Un plazo de entrega marcado "Hecho" antes de su fecha sale de la alerta; una obligación continua marcada "Hecho" se reporta como implementada antes, durante y después de su fecha (la implementación no acredita cumplimiento permanente). Junto al próximo plazo se muestran los vencidos sin comprobar y los condicionados sin confirmar.
- Sin evidencia, perfil no documentado o aplicabilidad no determinada: **no determinado**, nunca cero.
- El índice aproxima exposición; no conoce controles internos ni mide cumplimiento o riesgo residual.

## Vigilancia de fuentes (propuesta, no configurada)

No hay monitorización automática activa. Propuesta para revisión del propietario:

1. Un flujo programado que consulte los índices públicos de SIDOF y de normativa de Banxico respetando sus condiciones de acceso (los portales del DOF pueden bloquear tráfico automatizado).
2. Los hallazgos se agregan a `data/pendientes.json` mediante un pull request para revisión humana; nunca cambian el dataset publicado sin validar fundamento y vigencia.
3. Los cambios posteriores a la fecha de corte se registran como tales en el historial.

## Accesibilidad y seguridad

- Navegación por teclado, enlace para saltar al contenido, foco visible, etiquetas en todos los campos, estados con texto y símbolo (no solo color), modo claro/oscuro y respeto de `prefers-reduced-motion`.
- Todo texto de datos se inserta con `textContent`; el constructor de elementos descarta atributos de evento y peligrosos; las URL se filtran (solo `https:` sin credenciales y anclas internas); los enlaces a fuentes comprueban el dominio emisor.
- CSP en ambas versiones; CSV protegido contra fórmulas; ICS conforme a RFC 5545.
- Sin backend, claves, analítica, cookies ni dependencias en tiempo de ejecución.
- **Almacenamiento:** solo el tema se guarda siempre. Perfiles, supuestos, simuladores y checklist se guardan únicamente si se activa "Recordar mis datos en este navegador" en el pie; al desactivarlo se borran, y "Borrar datos locales" elimina todo. Detalle en `docs/informe-seguridad-privacidad.md`.

## Licencia

© 2026 Héctor I. Hernández C. **Todos los derechos reservados.** Prohibida la reproducción, adaptación o réplica (manual o con IA) sin autorización por escrito. Para licencias o versiones personalizadas, contacta al autor en [LinkedIn](https://www.linkedin.com/in/ivanhernandezcerda/). Ver `LICENSE.md`.

## Documentación de la versión 0.5.1

| Documento | Contenido |
|---|---|
| `docs/matriz-hallazgos.md` | Atención de los 79 identificadores (64 originales, R2-001 a R2-003, R3-001 a R3-004, R4-001 a R4-005 y R5-001 a R5-003), con los estados de R4 y R5 y la clasificación v0.5.1 |
| `docs/evidencia-juridica.md` | Fuente oficial y localizador de cada corrección jurídica |
| `docs/no-resueltos.md` | Hallazgos parcialmente atendidos y motivos |
| `docs/qa-report.md` y `docs/evidencia/` | Pruebas reproducidas con registro crudo |
| `docs/informe-seguridad-privacidad.md` | Controles, almacenamiento, privacidad y límites de la protección |
| `docs/matriz-seccion-11.md` | Cumplimiento de la sección 11 del prompt maestro |
| `docs/auditorias/` | Informes de las auditorías R1 a R5 (con sus anexos) y el prompt maestro, para contrastar cada ID |
