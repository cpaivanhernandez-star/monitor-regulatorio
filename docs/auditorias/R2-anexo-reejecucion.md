# Monitor Regulatorio México 2027 — Anexo de reejecución R2

**Expediente:** `monitor-regulatorio-mexico-v0.2.0(1).zip`  
**Fecha de corte normativo:** 06/12/2026  
**Objeto:** confirmar identidad del expediente y repetir las pruebas de la auditoría R2 ya emitida; no constituye una nueva revisión jurídica exhaustiva. El informe principal conserva los 64 IDs originales y R2-001 a R2-003 sin cambios.

## Custodia

SHA-256 del ZIP comprobado antes de extraer y después de ejecutar: `b4218b5dbab214e3ba67fb213fa6155cc4c49a2612522b0e461ec1b57925b872`. Coincide con el valor autorizado y con el ZIP previamente auditado. CRC correcto. Tamaño 179660 bytes. Extracción en directorio temporal; no se modificó el ZIP ni se publicó.

SHA-256 del informe R2 principal (66135 bytes): `fb167ea188ba62ef91faedd4717cbeca96afc351e5ad0d04c5a14abda0c1766a`. Se comprobaron los encabezados de los 64 IDs originales, y las referencias a los tres nuevos IDs. Se reabrieron matriz de hallazgos, no-resueltos, matriz de sección 11 y package.json. Los cotejos legales individuales y la evaluación íntegra por ID se conservan del informe R2 previo, aplicable al mismo contenido binario; no se afirma haber repetido todas las consultas oficiales en esta reejecución.

## Reejecución

Node.js 22.16.0, npm 10.9.2. Se aplicó un límite de ejecución de 15 segundos por comando; la instalación se intentó con `--fetch-retries=0 --fetch-timeout=8000`. No se sustituyeron dependencias.

| Comando | Salida | Resultado |
|---|---:|---|
| npm ci --fetch-retries=0 --fetch-timeout=8000 | 124 | Agotó el límite de tiempo. No se obtuvo diagnóstico DNS en esta corrida; el EAI_AGAIN pertenece al informe anterior. |
| npm run validate | 1 | ERR_MODULE_NOT_FOUND para Ajv. |
| npm test | 1 | 70 entradas, 67 aprobadas, 3 fallidas por dependencias; no se certifican 84 pruebas. |
| npm run build:standalone | 1 | ERR_MODULE_NOT_FOUND para esbuild. |

Las tres entradas fallidas corresponden a `validate-data.mjs termina sin errores`, `tests/integracion.test.mjs` y `tests/validador.test.mjs`; no constituyen tres fallos lógicos demostrados. No se repitieron pruebas de navegador, publicación ni accesibilidad. Los logs históricos de Claude no sustituyen evidencia independiente.

## Dictamen

Se mantiene **NO APROBADA PARA LIBERACIÓN DEFINITIVA**. No se añaden IDs nuevos por repetir una auditoría sobre el mismo ZIP. Permanecen los estados, razones y correcciones del informe R2 principal. No se certifica la suite integral ni el build standalone.

## Salidas de ejecución (extractos)

### npm ci

```text
[Sin salida antes del límite de ejecución]
```

### npm run validate

```text

> monitor-regulatorio-mexico@0.2.0 validate
> node scripts/validate-data.mjs

node:internal/modules/esm/resolve:275
    throw new ERR_MODULE_NOT_FOUND(
          ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/tmp/monitor-r2-recheck.Lkw6ej/monitor-regulatorio-mexico/node_modules/ajv/dist/2020.js' imported from /tmp/monitor-r2-recheck.Lkw6ej/monitor-regulatorio-mexico/scripts/validate-data.mjs
    at finalizeResolution (node:internal/modules/esm/resolve:275:11)
    at moduleResolve (node:internal/modules/esm/resolve:860:10)
    at defaultResolve (node:internal/modules/esm/resolve:984:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:780:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:704:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:687:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:305:38)
    at ModuleJob._link (node:internal/modules/esm/module_job:137:49) {
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'file:///tmp/monitor-r2-recheck.Lkw6ej/monitor-regulatorio-mexico/node_modules/ajv/dist/2020.js'
}

Node.js v22.16.0
```

### npm test

```text

> monitor-regulatorio-mexico@0.2.0 test
> node --test tests/*.test.mjs

TAP version 13
# Subtest: parámetros: el simulador toma los factores de parametros.json
ok 1 - parámetros: el simulador toma los factores de parametros.json
  ---
  duration_ms: 2.288354
  type: 'test'
... [extracto intermedio omitido] ...
not ok 47 - validate-data.mjs termina sin errores
not ok 3 - tests/integracion.test.mjs
not ok 5 - tests/validador.test.mjs
  ...
1..70
# tests 70
# suites 0
# pass 67
# fail 3
# cancelled 0
# skipped 0
# todo 0
# duration_ms 233.647536
```

### npm run build:standalone

```text

> monitor-regulatorio-mexico@0.2.0 build:standalone
> node scripts/build-standalone.mjs

node:internal/modules/esm/resolve:204
  const resolvedOption = FSLegacyMainResolve(pkgPath, packageConfig.main, baseStringified);
                         ^

Error: Cannot find package '/tmp/monitor-r2-recheck.Lkw6ej/monitor-regulatorio-mexico/node_modules/esbuild/index.js' imported from /tmp/monitor-r2-recheck.Lkw6ej/monitor-regulatorio-mexico/scripts/build-standalone.mjs
    at legacyMainResolve (node:internal/modules/esm/resolve:204:26)
    at packageResolve (node:internal/modules/esm/resolve:778:12)
    at moduleResolve (node:internal/modules/esm/resolve:854:18)
    at defaultResolve (node:internal/modules/esm/resolve:984:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:780:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:704:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:687:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:305:38)
    at ModuleJob._link (node:internal/modules/esm/module_job:137:49) {
  code: 'ERR_MODULE_NOT_FOUND'
}

Node.js v22.16.0
```
