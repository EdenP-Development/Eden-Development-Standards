/* Owner-provided playable itch.io uploads. No external requests until activation. */
(() => {
  "use strict";
  const panel = document.getElementById("play");
  if (!panel) return;
  const games = {
  "taters": {
    "src": "https://itch.io/embed-upload/20890575?color=d8d2b8",
    "title": "The Last Taters",
    "width": 1280,
    "height": 740
  },
  "phosphor": {
    "src": "https://itch.io/embed-upload/19296585?color=0a0a0a",
    "title": "Operation Phosphor",
    "width": 1024,
    "height": 560
  }
};
  const game = games[panel.dataset.game];
  if (!game) return;
  const button = document.getElementById("game-load");
  const full = document.getElementById("game-fullscreen");
  const host = document.getElementById("game-frame");
  const status = document.getElementById("game-status");
  button.addEventListener("click", () => {
    if (host.firstElementChild) {
      if (!window.confirm("Close the game? Unsaved progress may be lost.")) return;
      host.replaceChildren();
      button.textContent = "Load game";
      button.setAttribute("aria-expanded", "false");
      full.hidden = true;
      status.textContent = "Game closed.";
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = "Play " + game.title + " via itch.io";
    frame.width = String(game.width);
    frame.height = String(game.height);
    frame.style.aspectRatio = game.width + " / " + game.height;
    frame.allowFullscreen = true;
    frame.referrerPolicy = "no-referrer";
    frame.src = game.src;
    host.append(frame);
    button.textContent = "Close game";
    button.setAttribute("aria-expanded", "true");
    full.hidden = !frame.requestFullscreen || !document.fullscreenEnabled;
    status.textContent = "Game frame opened. If it does not load, use the itch.io link.";
  });
  full.addEventListener("click", async () => {
    const frame = host.firstElementChild;
    if (!frame || !frame.requestFullscreen) return;
    try { await frame.requestFullscreen(); }
    catch { status.textContent = "Fullscreen is unavailable in this browser. Try landscape or open on itch.io."; }
  });
})();
