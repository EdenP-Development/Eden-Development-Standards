/* Owner-supplied Redbubble portfolio; opt-in, isolated preview. */
(() => {
  "use strict";
  const button = document.getElementById("rb-load");
  const host = document.getElementById("rb-gallery");
  if (!button || !host) return;
  button.addEventListener("click", () => {
    if (host.querySelector("iframe")) {
      host.replaceChildren();
      button.textContent = "Load Redbubble gallery";
      button.setAttribute("aria-expanded", "false");
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = "Eden Practical designs on Redbubble";
    frame.setAttribute("sandbox", "allow-scripts allow-popups allow-popups-to-escape-sandbox");
    frame.referrerPolicy = "no-referrer";
    frame.style.cssText = "display:block;width:100%;height:70vh;min-height:300px;border:0";
    frame.srcdoc = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><style>body{margin:0;font:16px system-ui;overflow:auto}iframe{max-width:100%}</style></head><body><p>External Redbubble portfolio. Use the shop link outside this gallery if the designs do not load.</p><script src="https://www.redbubble.com/assets/external_portfolio.js"><\/script><script id="rb-xzfcxvzx">if(typeof RBExternalPortfolio==="function"){new RBExternalPortfolio("www.redbubble.com","edenpractical",5,5).renderIframe();}<\/script></body></html>';
    host.append(frame);
    button.textContent = "Close Redbubble gallery";
    button.setAttribute("aria-expanded", "true");
  });
})();
