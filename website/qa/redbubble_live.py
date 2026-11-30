"""Opt-in live vendor compatibility probe. No account, purchase or production writes."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def main():
    server = ThreadingHTTPServer(("127.0.0.1",0), partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}/"
    failures = 0
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for width in (390,1440):
                context = browser.new_context(viewport={"width":width,"height":900},service_workers="block")
                page = context.new_page()
                external, statuses = [], []
                page.on("request",lambda req: external.append(urlsplit(req.url).hostname) if req.url.startswith("https://") else None)
                page.on("response",lambda res: statuses.append((urlsplit(res.url).hostname,res.status)) if res.url.startswith("https://") else None)
                try:
                    page.goto(origin+"drafts/designs-widget-preview.html",wait_until="load",timeout=15000)
                    assert not external, "External request before activation"
                    page.locator("#rb-load").click()
                    outer = page.frame_locator("#rb-gallery iframe")
                    outer.locator("iframe").first.wait_for(state="attached",timeout=20000)
                    nested = outer.frame_locator("iframe").first
                    nested.locator("a[href]").first.wait_for(state="visible",timeout=20000)
                    images = nested.locator("img").evaluate_all("(items)=>items.filter(i=>i.complete && i.naturalWidth>0).length")
                    assert images>0, "No decoded vendor images"
                    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+1")
                    print(f"PASS live width={width} decoded_images={images}")
                except Exception as exc:
                    failures += 1
                    print(f"FAIL live width={width}: {type(exc).__name__}")
                finally:
                    print("External hosts:", sorted(set(external)))
                    print("Response statuses:", sorted(set(statuses)))
                    assert page.locator('a[href="https://www.redbubble.com/people/EdenPractical/shop"]').first.is_visible()
                    context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    raise SystemExit(bool(failures))

if __name__=="__main__":
    main()
