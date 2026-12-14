"""Render the current public checkout locally; never navigate to external stores."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import json
import sys

ROOT = Path(__file__).resolve().parents[1] / "public"
CASES = [(320,640,16),(390,844,16),(768,1024,16),(1440,900,16),(320,640,32),(390,844,32)]
def main():
    server = ThreadingHTTPServer(("127.0.0.1",0), partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}/"
    results = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for w,h,font in CASES:
                context = browser.new_context(viewport={"width":w,"height":h},service_workers="block")
                context.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin) else r.abort())
                for path in sorted(ROOT.glob("*.html")):
                    page = context.new_page()
                    errors = []
                    page.on("pageerror",lambda e: errors.append(str(e)))
                    try:
                        response = page.goto(origin+path.name,wait_until="load",timeout=15000)
                        assert response and response.ok, "HTML request failed"
                        page.evaluate("(n)=>document.documentElement.style.fontSize=n+'px'",font)
                        page.evaluate("""async()=>{
                          const images = [...document.images];
                          for (const image of images) image.loading = 'eager';
                          const outcomes = await Promise.allSettled(images.map(image=>image.decode()));
                          const failures = outcomes.flatMap((result,index)=>result.status==='rejected'
                            ? [images[index].currentSrc || images[index].src, String(result.reason)] : []);
                          if (failures.length) throw new Error('Image decode failure: '+failures.join(' | '));
                        }""")
                        stats = page.evaluate("""()=>({
                          width:document.documentElement.clientWidth,
                          scroll:document.documentElement.scrollWidth,
                          css:[...document.styleSheets].some(s=>s.href?.endsWith('/style.css') && s.cssRules.length>0),
                          images:[...document.images].every(i=>i.naturalWidth>0),
                          imageCount:document.images.length,
                          main:!!document.querySelector('main#main'),
                          smallTargets:[...document.querySelectorAll('nav a,.action')].filter(a=>a.getBoundingClientRect().height<44).length
                        })""")
                        assert stats["scroll"]<=stats["width"]+1, f"Horizontal overflow: {stats}"
                        assert stats["css"] and stats["images"] and stats["main"], f"Resource failure: {stats}"
                        if path.name in ("spudacus.html", "gridmates.html"):
                            directory = page.evaluate("""()=>[...document.querySelectorAll('.cards>.card')].flatMap(card=>{
                              const media = card.querySelector(':scope > .sr-directory-art, :scope > .product-icon-panel, :scope > img');
                              if (!media) return [];
                              const frame = media.getBoundingClientRect();
                              const image = media.matches('img') ? media : media.querySelector('img');
                              const rect = image?.getBoundingClientRect();
                              const title = card.querySelector('h3');
                              const contains = (outer,inner) => !!inner && inner.width>0 && inner.height>0 &&
                                inner.left>=outer.left-1 && inner.right<=outer.right+1 &&
                                inner.top>=outer.top-1 && inner.bottom<=outer.bottom+1;
                              // Adaptive foregrounds intentionally extend beyond their masked icon frame.
                              // Accept only the explicit clipping wrapper, fully inside the media panel.
                              const mask = image?.closest('.icon-frame');
                              const masked = !!mask && mask!==media && media.contains(mask);
                              const maskRect = masked ? mask.getBoundingClientRect() : null;
                              const style = masked ? getComputedStyle(mask) : null;
                              const clips = masked && ['hidden','clip'].includes(style.overflowX) &&
                                ['hidden','clip'].includes(style.overflowY);
                              const coversMask = !!rect && !!maskRect && rect.left<=maskRect.left+1 &&
                                rect.right>=maskRect.right-1 && rect.top<=maskRect.top+1 && rect.bottom>=maskRect.bottom-1;
                              const fits = masked ? !!clips && contains(frame,maskRect) && coversMask : contains(frame,rect);
                              return [{title:title?.textContent, width:frame.width,height:frame.height,
                                fits, masked, clips:!!clips,
                                titleAfterMedia:!!title && title.getBoundingClientRect().top>=frame.bottom-1}];
                            })""")
                            assert directory, "Directory media missing"
                            assert all(x["fits"] and x["titleAfterMedia"] and x["width"]>0 and x["height"]>0 for x in directory), f"Directory media layout: {directory}"
                            stats["directoryMedia"] = directory
                        page.keyboard.press("Tab")
                        assert page.evaluate("document.activeElement.classList.contains('skip')"), "Skip link not first focus"
                        page.keyboard.press("Enter")
                        assert page.evaluate("document.activeElement.id==='main'"), "Skip target not focused"
                        assert not errors, str(errors)
                        results.append({"page":path.name,"viewport":[w,h],"root_font":font,"status":"pass",**stats})
                    except Exception as e:
                        results.append({"page":path.name,"viewport":[w,h],"root_font":font,"status":"fail","error":str(e)})
                    finally:
                        page.close()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    failures = [r for r in results if r["status"]=="fail"]
    print(json.dumps({"cases":len(results),"failures":len(failures),"results":results},indent=2))
    return bool(failures)
if __name__ == "__main__":
    sys.exit(main())
