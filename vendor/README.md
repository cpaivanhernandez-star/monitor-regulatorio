# vendor/

`ajv2020.mjs` es Ajv 8.20.0 (validador de JSON Schema 2020-12) y sus dependencias, empaquetados en un solo módulo ESM para que `npm run validate` y `npm test` funcionen **sin acceso al registro npm** (hallazgo de reproducibilidad de la auditoría R2).

- Origen: `node_modules/ajv/dist/2020.js` instalado con `npm ci` desde `package-lock.json` (ajv 8.20.0, fast-deep-equal 3.1.3, json-schema-traverse 1.0.0, fast-uri 3.1.9, require-from-string 2.0.2).
- Comando: `npx esbuild node_modules/ajv/dist/2020.js --bundle --format=esm --platform=node --target=node18 --outfile=vendor/ajv2020.mjs --legal-comments=inline`
- SHA-256: `d96c73591df8d02ebfde73c6ac2a8abd451856eb413e2a36214a3faab601f522`
- Licencias: `LICENSES-terceros.md` (MIT y BSD-3-Clause). No se modificó el código de terceros.
- La prueba `tests/vendor.test.mjs` comprueba el SHA-256 y, si hay `node_modules`, que el paquete instalado sea la misma versión.
