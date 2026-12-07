# Prueba negativa de CSP en la build: un <script> en línea ajeno no se ejecuta; copia con atribución; host no autorizado.
import json
from playwright.sync_api import sync_playwright
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    ctx = b.new_context(permissions=["clipboard-read", "clipboard-write"])
    pg = ctx.new_page(); msgs = []
    pg.on("console", lambda m: msgs.append(m.text))
    pg.goto("http://localhost:8000/dist/monitor-regulatorio-2027.html#fiscal"); pg.wait_for_timeout(500)
    pg.evaluate("""() => { const s = document.createElement('script'); s.textContent = 'window.__inyectado = 1'; document.body.appendChild(s); }""")
    pg.wait_for_timeout(200)
    res["script_inyectado_ejecutado"] = pg.evaluate("window.__inyectado === 1")
    res["csp_reporta_bloqueo"] = any("Content Security Policy" in m for m in msgs)
    # Copia legítima con atribución
    pg.evaluate("""() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('main h2')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }""")
    pg.keyboard.press("Control+c"); pg.wait_for_timeout(200)
    res["portapapeles"] = pg.evaluate("navigator.clipboard.readText()")
    pg.keyboard.press("F12"); res["pagina_sigue"] = pg.locator("main h2").count() > 0
    ctx.close()
    # Host no autorizado: se sirve el mismo archivo con otro nombre de host (127.0.0.2 no está en la lista).
    ctx2 = b.new_context(); pg2 = ctx2.new_page()
    pg2.goto("http://127.0.0.2:8000/dist/monitor-regulatorio-2027.html"); pg2.wait_for_timeout(600)
    res["host_no_autorizado_titulo"] = pg2.title()
    ctx2.close(); b.close()
print(json.dumps(res, ensure_ascii=False, indent=1))
