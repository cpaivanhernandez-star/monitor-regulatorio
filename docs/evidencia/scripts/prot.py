from playwright.sync_api import sync_playwright
html = open("/tmp/dist.html", encoding="utf-8").read()
def check(host_url):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = b.new_page()
        pg.route("**/*", lambda route: route.fulfill(status=200, content_type="text/html", body=html))
        pg.goto(host_url); pg.wait_for_timeout(500)
        title = pg.title()
        bloqueo = pg.locator("text=Copia no autorizada").count() > 0
        app = pg.locator("#menu a").count()
        # prueba de copia en textarea de exportación (debe seguir permitida)
        copiable = None
        if not bloqueo:
            pg.goto(host_url.rstrip("/")+"/#calendario"); pg.wait_for_timeout(400)
            try:
                pg.click("text=Exportar ICS completo (verificados)"); pg.wait_for_timeout(300)
                copiable = pg.locator("textarea.export").count() > 0
            except Exception as e:
                copiable = f"err {e}"
        b.close()
        return {"url": host_url, "title": title, "bloqueo": bloqueo, "menu_items": app, "export_textarea": copiable}
import json
for u in ["https://evil-copia.example.com/", "https://otro-usuario.github.io/monitor/", "https://cpaivanhernandez-star.github.io.evil.example/", "https://cpaivanhernandez-star.github.io/monitor/", "https://abc123.claudeusercontent.com/", "https://claude.ai/"]:
    print(json.dumps(check(u), ensure_ascii=False))
