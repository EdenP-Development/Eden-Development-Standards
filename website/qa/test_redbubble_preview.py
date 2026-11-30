"""Browser verification of staged Redbubble gallery, using a controlled vendor fixture."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VENDOR = "https://www.redbubble.com/assets/external_portfolio.js"
MOCK = """window.RBExternalPortfolio = function(domain, shop, a, b) {
 this.renderIframe = function() {
  const p = document.createElement('p');
  p.id = 'fixture-result';
  p.textContent = [domain,shop,a,b].join('|');
  document.body.append(p);
 };
};"""

def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}/"
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for width in (320, 390, 768, 1440):
                for blocked in (False, True):
                    context = browser.new_context(viewport={"width":width,"height":900}, service_workers="block")
                    external = []
                    def route(r):
                        if r.request.url.startswith(origin):
                            return r.continue_()
                        external.append(r.request.url)
                        if r.request.url == VENDOR and not blocked:
                            return r.fulfill(status=200,content_type="application/javascript",body=MOCK)
                        return r.abort()
                    context.route("**/*",route)
                    page = context.new_page()
                    page.goto(origin+"drafts/designs-widget-preview.html",wait_until="load")
                    assert not external, "External request before consent"
                    assert page.locator("#rb-gallery iframe").count()==0
                    button = page.locator("#rb-load")
                    button.click()
                    assert button.get_attribute("aria-expanded")=="true"
                    frame = page.locator("#rb-gallery iframe")
                    assert frame.get_attribute("sandbox")=="allow-scripts allow-popups allow-popups-to-escape-sandbox"
                    if not blocked:
                        assert page.frame_locator("#rb-gallery iframe").locator("#fixture-result").inner_text(timeout=10000)=="www.redbubble.com|edenpractical|5|5"
                    else:
                        page.frame_locator("#rb-gallery iframe").locator("body").wait_for()
                    assert page.locator('a[href="https://www.redbubble.com/people/EdenPractical/shop"]').first.is_visible()
                    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth+1")
                    button.click()
                    assert frame.count()==0
                    assert button.get_attribute("aria-expanded")=="false"
                    context.close()
                    print(f"PASS width={width} blocked={blocked}")
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

if __name__=="__main__":
    main()
