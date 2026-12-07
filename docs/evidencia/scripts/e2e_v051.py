# QA de navegador v0.2.0: rutas, axe (WCAG 2.2 AA), móvil/oscuro, interacciones, almacenamiento, exportaciones y CSP.
import json, sys, os
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8000/index.html"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/home/claude/qa/shots020"
AXE = open("/home/claude/qa/node_modules/axe-core/axe.min.js").read()
RUTAS = ["inicio","fiscal","seguridad-social","laboral","financiero","pagos","cumplimiento","contabilidad","calendario","riesgos","comparativo","simuladores","checklist","fuentes","historial"]
os.makedirs(OUT, exist_ok=True)
res = {"base": BASE, "console": [], "csp": [], "rutas": {}, "axe": {}, "i": {}}

def run_axe(pg):
    # axe se inyecta por CDP (evaluate) para no depender de la CSP de la página.
    pg.evaluate(AXE)
    return pg.evaluate("async () => (await axe.run(document, {runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})).violations.map(v => ({id:v.id, impact:v.impact, n:v.nodes.length, ej:v.nodes[0].target.join(' ')}))")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for tema, vp in [("light", {"width": 1280, "height": 900}), ("dark", {"width": 390, "height": 844})]:
        ctx = b.new_context(viewport=vp, color_scheme=tema, accept_downloads=True)
        pg = ctx.new_page()
        pg.on("console", lambda m: (res["csp"] if "Content Security Policy" in m.text else res["console"]).append(f"{m.type}: {m.text}") if m.type in ("error","warning") else None)
        pg.on("pageerror", lambda e: res["console"].append(f"pageerror: {e}"))
        for r in RUTAS:
            pg.goto(f"{BASE}#{r}"); pg.wait_for_timeout(300)
            h2 = pg.locator("main h2").first.inner_text() if pg.locator("main h2").count() else ""
            res["rutas"][f"{tema}:{r}"] = {"h2": h2, "desborda": pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")}
            if r in ("inicio","fiscal","riesgos","simuladores","calendario","checklist"):
                pg.screenshot(path=f"{OUT}/{tema}-{r}.png", full_page=False)
            if tema == "light":
                res["axe"][r] = run_axe(pg)
        if tema == "light":
            I = res["i"]
            # Búsqueda y ficha
            pg.goto(f"{BASE}#fiscal"); pg.wait_for_timeout(300)
            n0 = pg.locator(".tarjeta").count()
            pg.fill("#fiscal-q", "articulo 78-A deduccion"); pg.wait_for_timeout(400)
            n1 = pg.locator(".tarjeta").count()
            pg.fill("#fiscal-q", ""); pg.wait_for_timeout(300)
            pg.click(".tarjeta .btn"); pg.wait_for_timeout(200)
            I["ficha_abre"] = pg.evaluate("document.getElementById('ficha').open")
            I["ficha_tiene_pendientes_o_localizador"] = pg.locator("#ficha").inner_text().count("Transitorio") + pg.locator("#ficha").inner_text().count("art.")
            pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
            I["busqueda"] = [n0, n1]; I["ficha_cierra_esc"] = not pg.evaluate("document.getElementById('ficha').open")
            # Índice de exposición con perfiles simultáneos y supuestos
            pg.goto(f"{BASE}#riesgos"); pg.wait_for_timeout(300)
            pg.check("#pf-emisor_tarjetas"); pg.wait_for_timeout(150)
            I["emisor_pag006"] = pg.locator("table.riesgos tbody tr", has_text="PAG-2026-006").first.inner_text()[:300]
            # R4-005: con próximo plazo, el aviso de condicionados sin confirmar sigue visible
            fila = pg.locator("table.riesgos tbody tr", has_text="PAG-2026-006").first
            I["r4_005_aviso_condicional"] = fila.locator(".alerta-condicional").all_inner_texts()
            # R5-001: condición ternaria del A-2701 visible en la interfaz
            I["r5_001_select_a2701"] = pg.locator("#sp-redes_a2701_no_exceptuada option").all_inner_texts()
            # R3-001: condición "redes_sin_clave" (No sé / Sí / No)
            I["r3_001_select_existe"] = pg.locator("#sp-redes_sin_clave").count()
            I["r3_001_opciones"] = pg.locator("#sp-redes_sin_clave option").all_inner_texts()
            pg.select_option("#sp-redes_sin_clave", value="si"); pg.wait_for_timeout(150)
            I["emisor_pag006_condicion_si"] = pg.locator("table.riesgos tbody tr", has_text="PAG-2026-006").first.inner_text()[:300]
            pg.select_option("#sp-redes_sin_clave", index=0); pg.wait_for_timeout(150)
            pg.uncheck("#pf-emisor_tarjetas"); pg.wait_for_timeout(100)
            pg.check("#pf-empleador"); pg.check("#pf-pm_general"); pg.wait_for_timeout(150)
            r1 = pg.locator("table.riesgos tbody tr").first.inner_text()
            pg.uncheck("#sp-tiene_empleados"); pg.wait_for_timeout(150)
            r2 = pg.locator("table.riesgos tbody tr").first.inner_text()
            I["indice"] = {"top_con_empleados": r1[:160], "top_sin_empleados": r2[:160], "resumen": pg.locator(".conteo").inner_text(), "provisional": pg.locator("text=provisional").count()}
            pg.screenshot(path=f"{OUT}/light-riesgos-perfiles.png")
            # Simuladores
            pg.goto(f"{BASE}#simuladores"); pg.wait_for_timeout(300)
            I["formato_captura"] = {"x-i": pg.input_value("#x-i"), "j-s": pg.input_value("#j-s"), "j-n": pg.input_value("#j-n"), "c-cu": pg.input_value("#c-cu"),
                "prefijo_pesos_en_importes": pg.locator("#sim-capx .campo-moneda .prefijo").count(), "prefijo_en_empleados": pg.locator("label[for=j-n] .prefijo").count(),
                "prefijo_en_tasa": pg.locator("label[for=i-t] .prefijo").count()}
            pg.fill("#j-s", "1234567.5"); pg.locator("#j-s").blur(); pg.wait_for_timeout(100)
            I["formato_al_salir"] = pg.input_value("#j-s")
            pg.fill("#j-s", "18000"); pg.locator("#j-s").blur(); pg.wait_for_timeout(100)
            I["capx_default"] = pg.locator("#sim-capx .cifra-v").inner_text()
            I["capx_no_concluyente_por_defecto"] = pg.locator("#sim-capx .aviso-fuerte").count()
            pg.select_option("#x-c", "ninguna"); pg.wait_for_timeout(150)
            I["capx_concluyente_con_ninguna"] = pg.locator("#sim-capx .aviso-fuerte").count() == 0
            pg.select_option("#x-c", "IX"); pg.wait_for_timeout(150)
            I["capx_fr_IX_no_concluyente"] = pg.locator("#sim-capx .aviso-fuerte").count()
            pg.fill("#x-i", "60000000"); pg.fill("#x-d", "60500000"); pg.fill("#x-p", "0"); pg.wait_for_timeout(150)
            I["capx_escenarios_difieren"] = pg.locator("#sim-capx").inner_text().count("Escenario B")
            pg.select_option("#x-c", "I"); pg.wait_for_timeout(150)
            I["capx_causal_total"] = "Exclusión total" in pg.locator("#sim-capx").inner_text()
            pg.select_option("#x-c", "V"); pg.wait_for_timeout(150)
            I["capx_causal_parcial_aviso"] = pg.locator("#sim-capx .avisos li").count()
            pg.fill("#x-i", ""); pg.wait_for_timeout(150)
            I["capx_vacio_error"] = pg.locator("#sim-capx .error").count()
            pg.fill("#j-n", "-3"); pg.wait_for_timeout(100)
            I["jornada_error_negativo"] = pg.locator("#sim-jornada .error").count()
            pg.fill("#j-h1", "1e-320"); pg.wait_for_timeout(100)
            I["jornada_1e320_error"] = pg.locator("#sim-jornada .error").count()
            I["jornada_sin_infinity"] = "Infinity" not in pg.locator("#sim-jornada").inner_text()
            pg.fill("#j-h1", "46"); pg.fill("#j-n", "25"); pg.wait_for_timeout(100)
            I["jornada_resultado"] = pg.locator("#sim-jornada .cifra-v").inner_text()
            I["simuladores_sin_texto_null"] = all("null" not in pg.locator(f"#sim-{x}").inner_text() for x in ["capx", "cu", "jornada", "ceav", "isn"])
            pg.fill("#e-uma", "100"); pg.fill("#e-sm", "100"); pg.fill("#e-sbc", "200.49"); pg.wait_for_timeout(100)
            I["ceav_200_49"] = pg.locator("#sim-ceav .cifra").first.inner_text()[:160]
            I["ceav_aviso_no_oficial"] = pg.locator("#sim-ceav .aviso-fuerte").count()
            I["r3_002_clasificacion_no_determinada"] = "no determinad" in pg.locator("#sim-ceav").inner_text().lower()
            I["r3_002_texto"] = pg.locator("#sim-ceav .aviso-fuerte").first.inner_text()[:300]
            pg.fill("#e-sbc", "900"); pg.fill("#e-uma", "120"); pg.fill("#e-sm", "300"); pg.wait_for_timeout(100)
            I["ceav_2027"] = pg.locator("#sim-ceav .cifra").first.inner_text()[:160]
            pg.select_option("#e-anio", "2026"); pg.wait_for_timeout(100)
            I["ceav_2026"] = pg.locator("#sim-ceav .cifra").first.inner_text()[:160]
            I["coef"] = pg.locator("#sim-cu .cifra").first.inner_text()[:160]
            I["isr_deshabilitado"] = pg.locator(".deshabilitado").count()
            pg.screenshot(path=f"{OUT}/light-simuladores-full.png", full_page=True)
            # Sin "Recordar": nada económico en localStorage
            I["storage_sin_recordar"] = pg.evaluate("Object.keys(localStorage)")
            # Calendario y exportaciones
            pg.goto(f"{BASE}#calendario"); pg.wait_for_timeout(300)
            with pg.expect_download() as d:
                pg.click("text=Exportar ICS completo (verificados)")
            ics = open(d.value.path(), encoding="utf-8", newline="").read()
            I["ics"] = {"eventos": ics.count("BEGIN:VEVENT"), "inicio": ics.startswith("BEGIN:VCALENDAR"), "max_octetos": max(len(l.encode()) for l in ics.split("\r\n")), "uids_unicos": len(set(l for l in ics.split("\r\n") if l.startswith("UID:"))) == ics.count("BEGIN:VEVENT")}
            with pg.expect_download() as d2:
                pg.click("text=Exportar CSV completo")
            csv = open(d2.value.path(), encoding="utf-8-sig", newline="").read()
            I["csv"] = {"filas": csv.count("\r\n") - 1, "encabezado": csv.split("\r\n")[0][:200], "formula_sin_neutralizar": any(c.startswith(("=","+","@")) for l in csv.split("\r\n") for c in l.split(","))}
            # Checklist: sin "Recordar" no persiste; con "Recordar" sí; borrar limpia
            pg.goto(f"{BASE}#checklist"); pg.wait_for_timeout(300)
            I["checklist_renglones_plazo"] = pg.locator("tbody tr", has_text="Plazo:").count()
            pg.locator("tbody select").first.select_option("hecho"); pg.reload(); pg.wait_for_timeout(400)
            I["checklist_sin_recordar_tras_recarga"] = pg.locator("tbody select").first.input_value()
            pg.check("#recordar-global"); pg.wait_for_timeout(100)
            pg.locator("tbody select").first.select_option("hecho"); pg.reload(); pg.wait_for_timeout(400)
            I["checklist_con_recordar_tras_recarga"] = pg.locator("tbody select").first.input_value()
            I["storage_con_recordar"] = pg.evaluate("Object.keys(localStorage)")
            pg.uncheck("#recordar-global"); pg.wait_for_timeout(150)
            I["storage_tras_desactivar"] = pg.evaluate("Object.keys(localStorage)")
            pg.click("#borrar-local"); pg.wait_for_timeout(300)
            I["storage_tras_borrar"] = pg.evaluate("Object.keys(localStorage)")
            pg.goto(f"{BASE}"); pg.wait_for_timeout(300)
            I["primer_enlace_dom"] = pg.evaluate("document.querySelector('a,button').textContent")
            pg.keyboard.press("Tab")
            I["primer_foco"] = pg.evaluate("document.activeElement.textContent")
            I["pie"] = pg.locator("footer").inner_text()[:400]
            I["csp_meta"] = pg.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content")[:300]
        ctx.close()
    b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
