# Informe de seguridad y privacidad (v0.5.1)

Alcance: aplicación estática sin servidor ni cuentas. No envía datos a terceros, no usa cookies ni analítica, y no carga recursos externos (fuentes, scripts o imágenes).

## 1. Superficie y controles

| Riesgo | Control | Prueba |
|---|---|---|
| Inyección de HTML/JS desde datos | Todo el texto entra con `textContent`. `h()` descarta atributos `on*` en texto, `srcdoc`, `formaction`, `action`, `src`, `xlink:href`, `innerHTML` y estilos con `url()`, `expression`, `javascript:` o `@import`. | `tests/seguridad.test.mjs` |
| Enlaces peligrosos | `safeUrl` acepta solo `https:` sin usuario ni contraseña y anclas `#[A-Za-z0-9-]*`. Se quitó `blob:`. Las exportaciones se descargan con objetos Blob creados por la propia app, no desde URLs de datos. | `seguridad.test` (16 casos rechazados) |
| Dominios engañosos | `hostOficial` compara nombre de host exacto o subdominio contra la lista de dominios oficiales; `dof.gob.mx.evil.example` se rechaza. El validador aplica la misma lista a las fuentes "oficiales". | `seguridad.test`, `validador.test` |
| Scripts no autorizados | CSP: `default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`. La versión modular usa `script-src 'self'`; la build única usa el hash SHA-256 de sus dos scripts. `style-src` admite `'unsafe-inline'` porque la interfaz fija algunos estilos en línea (no ejecutan código). | `integracion.test`; `docs/evidencia/06-csp-y-proteccion.json`: un `<script>` inyectado no se ejecuta y el navegador reporta el bloqueo. |
| Inyección de fórmulas en CSV | Celdas que empiezan con `= + - @`, aunque vayan precedidas de espacios, saltos de línea, caracteres de control, NBSP o espacio de ancho cero (TEC-020, R2), se prefijan con apóstrofo; comillas y separadores según RFC 4180. | `calc.test`, `regresion-r2.test` |
| Archivos ICS malformados | Plegado ≤75 octetos UTF-8, escape de caracteres especiales, UID únicos. | `calc.test` ICS; navegador |
| Dependencias | Solo dependencias de desarrollo, con versión exacta y `package-lock.json`. Ajv 8.20.0 se incluye además en `vendor/` (con SHA-256 y licencias MIT/BSD-3-Clause) para validar y probar sin acceso al registro npm. `npm audit`: ver `docs/evidencia/08-npm-audit.txt`. | `tests/vendor.test.mjs` |

Limitación: no se realizó una prueba de penetración. Los controles se verificaron con pruebas unitarias y en Chrome sin interfaz.

## 2. Privacidad del usuario (SEG-004, SEG-007)

Política única, implementada en `js/util.js` (`store`):

| Dato | Se guarda en `localStorage` | Al desactivar "Recordar" | Con "Borrar datos locales" |
|---|---|---|---|
| Tema claro/oscuro | Siempre (preferencia visual sin datos económicos) | Se conserva | Se borra |
| Perfiles y supuestos elegidos | Solo con "Recordar mis datos en este navegador" | Se borra de inmediato | Se borra |
| Valores de simuladores | Solo con "Recordar" | Se borra de inmediato | Se borra |
| Avance del checklist | Solo con "Recordar" | Se borra de inmediato | Se borra |

"Recordar" está desactivado por defecto. La política solo toca claves con el prefijo de la herramienta. Verificado en navegador: sin "Recordar" el checklist vuelve a "pendiente" al recargar; con "Recordar" se conserva; al desactivarlo solo queda el tema; tras "Borrar" no queda ninguna clave (`docs/evidencia/04` y `05`).

## 3. Privacidad del titular (regla 11, SEG-005)

- El escaneo del validador busca RFC, CURP y correos, y una lista de términos privados que el titular pasa por variable de entorno `PRIVACY_TERMS` o por `.privacy-terms.local` (excluido del repositorio y del ZIP). Los términos nunca se escriben en el código ni en el reporte: el aviso solo indica archivo y línea.
- Archivos cubiertos (SEG-005, R2): **todo el proyecto**, sin lista de extensiones (incluye `package-lock.json`, `vendor/`, `dist/`, scripts `.py` y registros `.jsonl` de evidencia). Exclusiones documentadas: `node_modules/` (dependencias de terceros que no se publican), `.git/` y el archivo local de términos. Un archivo binario se reporta como aviso, no se omite en silencio.
- Única excepción de correo: el aviso de copyright de una licencia MIT de terceros, que la licencia obliga a conservar, y solo en `vendor/LICENSES-terceros.md`.
- Resultado con la lista del titular (12 términos): sin coincidencias (`docs/evidencia/02-escaneo-privacidad.txt`).
- Los perfiles son genéricos y los ejemplos de los simuladores son ficticios.

## 4. Capa de protección de autoría (PRO-001 a PRO-004)

**Lo que no hace:** no da confidencialidad. Una aplicación estática entrega su código y sus datos al navegador; cualquiera puede verlos con herramientas estándar. La ofuscación solo dificulta la lectura.

**Lo que sí hace:**
- Muestra "Copia no autorizada" si la build se sirve desde un host no autorizado. **Dos modos de build (PRO-002, R3):**
  - **Publicación** (la incluida en `dist/`, `npm run build:standalone`): hosts exactos `cpaivanhernandez-star.github.io`, `localhost`, `127.0.0.1` y `[::1]`. **No acepta** `claudeusercontent.com` ni `claude.ai`. `npm run verify:standalone` lo confirma y falla si la build es de revisión.
  - **Revisión** (`MRM_REVISION=1 npm run build:standalone`, solo para la vista privada del titular en Claude): añade los sufijos de dominio `claudeusercontent.com` y `claude.ai`. El manifiesto la marca con `revision: true` y `verify:standalone` la rechaza como no apta para publicar. No se incluye en el ZIP.
  - Verificado con la build de publicación: se bloquean `evil-copia.example.com`, `otro-usuario.github.io`, `cpaivanhernandez-star.github.io.evil.example`, `abc123.claudeusercontent.com` y `claude.ai` (`docs/evidencia/09-dominios-autorizados.jsonl`).
- Permite copiar y añade la atribución al texto copiado. Respeta menú contextual en enlaces, campos y selecciones. Bloquea solo F12, Ctrl+U, Ctrl+S y Ctrl+Shift+I/J/C, y el arrastre de imágenes.
- Conserva autoría, LinkedIn y aviso de derechos en encabezado, pie, exportaciones y build. Estos avisos son una declaración jurídica del titular, no un control técnico de acceso.

## 5. Riesgos residuales

1. Cualquier persona puede descargar y reutilizar el código y los datos; la defensa es jurídica (licencia y avisos), no técnica.
2. `style-src 'unsafe-inline'` permite estilos en línea; no permite ejecutar scripts.
3. `localStorage` no está cifrado; por eso los datos económicos solo se guardan con autorización expresa.
4. La CSP por `<meta>` no admite `frame-ancestors`; protegerse de inserción en marcos requiere un encabezado HTTP, que GitHub Pages no permite configurar.
