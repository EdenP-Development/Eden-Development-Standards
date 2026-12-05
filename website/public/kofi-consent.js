"use strict";
(() => {
  const controls = document.getElementById("kofi-consent");
  const allow = document.getElementById("kofi-allow");
  const off = document.getElementById("kofi-off");
  const host = document.getElementById("kofi-host");
  const status = document.getElementById("kofi-status");
  if (!controls || !allow || !off || !host || !status) return;
  function stop() {
    host.replaceChildren();
    allow.setAttribute("aria-expanded", "false");
    allow.disabled = false;
    off.textContent = "Keep panel off";
    status.textContent = "Panel off. Your choice applies only to this page visit.";
  }
  allow.addEventListener("click", () => {
    if (host.firstChild) return;
    const frame = document.createElement("iframe");
    frame.id = "kofi-panel";
    frame.className = "kofi-panel";
    frame.title = "Optional development support for Spudacus on Ko-fi";
    frame.height = "712";
    frame.referrerPolicy = "no-referrer";
    frame.src = "https://ko-fi.com/edenpractical_spudacus/?hidefeed=true&widget=true&embed=true&preview=true";
    host.append(frame);
    allow.setAttribute("aria-expanded", "true");
    off.textContent = "Turn panel off";
    status.textContent = "Panel on. You can turn it off at any time.";
  });
  off.addEventListener("click", stop);
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", event => { if (event.persisted) stop(); });
  controls.hidden = false;
})();
