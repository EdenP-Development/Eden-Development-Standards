"""Focused theme and opt-in embed regression; all vendor responses are fixtures."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1] / "public"
PAGES = ("sudoku","word-search","grid-hunt","crossroads","sector-rebound","the-last-taters","operation-phosphor","spudacus","gridmates","index","about")
SUPPORT_PAGES = ("designs","solutions","eden-comms","support","privacy")
SUPPORT_URL = "https://ko-fi.com/edenpractical_spudacus"
PAGES = PAGES + SUPPORT_PAGES
KOFI_EMBED = "https://ko-fi.com/edenpractical_spudacus/?hidefeed=true&widget=true&embed=true&preview=true"
EMBEDS = {
    "sudoku": ("itch-load","itch-widget","https://itch.io/embed/5384398"),
}
CONTRAST = """() => {
 const lum = c => {
   const v=c.match(/[\d.]+/g).slice(0,3).map(Number).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
   return .2126*v[0]+.7152*v[1]+.0722*v[2];
 };
 const bg = e => {
   for(let n=e;n;n=n.parentElement){
     const c=getComputedStyle(n).backgroundColor;
     if(c!=='transparent' && c!=='rgba(0, 0, 0, 0)')return c;
   }
   return 'rgb(255,255,255)';
 };
 const failures=[];
 for(const e of document.querySelectorAll('main h1,main h2,main h3,main p,main a,main button,main figcaption,header a,footer a')){
   if(!e.getClientRects().length || !e.textContent.trim())continue;
   const s=getComputedStyle(e);
   const a=lum(s.color),b=lum(bg(e)),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
   const min=parseFloat(s.fontSize)>=24 || (parseFloat(s.fontSize)>=18.667 && Number(s.fontWeight)>=700)?3:4.5;
   if(ratio+0.001<min)failures.push({text:e.textContent.trim().slice(0,60),ratio:ratio.toFixed(2),min});
 }
 return failures;
}"""

def main():
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin=f"http://127.0.0.1:{server.server_port}/"
    count=0
    failures=[]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            for width,font in ((320,16),(390,16),(768,16),(1440,16),(320,32)):
                for name in PAGES:
                    ctx=browser.new_context(viewport={"width":width,"height":900},service_workers="block")
                    requests=[]
                    def route(r):
                        if r.request.url.startswith(origin): return r.continue_()
                        requests.append(r.request.url)
                        if name == "about" and r.request.url == KOFI_EMBED:
                            return r.fulfill(status=200,content_type="text/html",body="<title>Ko-fi embed fixture</title><p id='kofi-fixture'>Local tip panel fixture</p>")
                        if r.request.url==EMBEDS.get(name,("","",""))[2]:
                            return r.fulfill(status=200,content_type="text/html",body="<title>Fixture</title><p id='fixture'>Local vendor fixture</p>")
                        return r.abort()
                    ctx.route("**/*",route)
                    page=ctx.new_page()
                    errors=[]
                    page.on("pageerror",lambda e:errors.append(str(e)))
                    try:
                        page.goto(origin+name+".html",wait_until="load")
                        page.evaluate("(n)=>document.documentElement.style.fontSize=n+'px'",font)
                        expected_initial = []
                        assert not requests, requests
                        assert page.locator("iframe").count() == 0
                        if name == "about":
                            allow = page.locator("#kofi-allow")
                            off = page.locator("#kofi-off")
                            assert allow.is_visible() and off.is_visible()
                            assert allow.bounding_box()["height"] >= 48 and off.bounding_box()["height"] >= 48
                            assert allow.get_attribute("aria-expanded") == "false"
                            off.click()
                            assert not requests and not page.locator("iframe").count()
                            allow.focus()
                            allow.press("Enter")
                            assert allow.get_attribute("aria-expanded") == "true"
                            frame = page.locator("#kofi-panel")
                            assert frame.get_attribute("src") == KOFI_EMBED
                            assert frame.get_attribute("title")
                            assert frame.get_attribute("referrerpolicy") == "no-referrer"
                            assert frame.is_visible()
                            assert frame.bounding_box()["width"] <= width
                            page.frame_locator("#kofi-panel").locator("#kofi-fixture").wait_for()
                            assert page.locator("a[href='privacy.html#voluntary-support-privacy']").count() == 1
                            assert requests == [KOFI_EMBED], requests
                            off.click()
                            assert frame.count() == 0
                            assert allow.get_attribute("aria-expanded") == "false"
                            assert page.evaluate("localStorage.length === 0 && sessionStorage.length === 0")
                            page.reload(wait_until="load")
                            assert frame.count() == 0
                            assert requests == [KOFI_EMBED], requests
                            requests.clear()
                        assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1")
                        contrast=page.evaluate(CONTRAST)
                        assert not contrast, f"Text contrast: {contrast}"
                        if name in ('the-last-taters','operation-phosphor'):
                            assert page.locator('main .hero a.action[href="https://sir-spudacus.itch.io/'+name+'"]').count()==1
                            assert not page.locator('#game-load, #game-frame, script[src="itch-play.js"]').count()
                        # PORT-46: no provider requests until affirmative consent or direct navigation.
                        support = page.locator("main .voluntary-support")
                        link = support.locator("a.support-link")
                        assert support.count() == 1 and link.count() == 1
                        assert link.get_attribute("href") == SUPPORT_URL
                        assert "Ko-fi" in link.inner_text()
                        assert not support.locator("script, img, form").count()
                        assert support.locator("iframe").count() == 0
                        assert link.is_visible()
                        assert link.bounding_box()["height"] >= 48
                        link.focus()
                        assert link.evaluate("(e) => document.activeElement === e")
                        assert link.evaluate("(e) => getComputedStyle(e).outlineStyle !== 'none'")
                        assert requests == expected_initial, requests
                        if name == "support":
                            assert "not required to receive help" in support.inner_text()
                        # Block all real provider requests; verify keyboard activation
                        # by fulfilling a local fixture at the exact destination.
                        ctx.route(SUPPORT_URL, lambda r: (requests.append(r.request.url), r.fulfill(status=200, content_type="text/html", body="<title>Ko-fi navigation fixture</title>"))[-1])
                        link.press("Enter")
                        page.wait_for_url(SUPPORT_URL)
                        assert requests == expected_initial + [SUPPORT_URL], requests
                        assert page.title() == "Ko-fi navigation fixture"
                        page.goto(origin+name+".html",wait_until="load")
                        requests.clear()
                        if name in EMBEDS:
                            button_id,host_id,url=EMBEDS[name]
                            button=page.locator("#"+button_id)
                            host=page.locator("#"+host_id)
                            button.click()
                            frame=host.locator("iframe")
                            assert frame.get_attribute("src")==url
                            assert frame.get_attribute("title")
                            assert button.get_attribute("aria-expanded")=="true"
                            page.frame_locator("#"+host_id+" iframe").locator("#fixture").wait_for()
                            assert requests==[url],requests
                            assert page.evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1")
                            button.click()
                            assert frame.count()==0
                            assert button.get_attribute("aria-expanded")=="false"
                        assert not errors,errors
                        print(f"PASS {name} {width}px font={font}",flush=True)
                    except Exception as exc:
                        failures.append((name,width,font,str(exc)))
                        print(f"FAIL {name} {width}px font={font}: {exc}",flush=True)
                    finally:
                        count+=1
                        ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    print(f"Theme/embed cases: {count}; failures: {len(failures)}")
    return bool(failures)

if __name__=="__main__":
    raise SystemExit(main())
