/* Load only the owner-provided official itch.io storefront after activation. */
(() => {
  "use strict";
  const button = document.getElementById("itch-load");
  const host = document.getElementById("itch-widget");
  if (!button || !host) return;
  button.addEventListener("click", () => {
    if (host.firstElementChild) {
      host.replaceChildren();
      button.textContent = "Show itch.io download widget";
      button.setAttribute("aria-expanded", "false");
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = "GridMates: Sudoku download on itch.io";
    frame.width = "552";
    frame.height = "167";
    frame.referrerPolicy = "no-referrer";
    frame.src = "https://itch.io/embed/5384398";
    host.append(frame);
    button.textContent = "Hide itch.io download widget";
    button.setAttribute("aria-expanded", "true");
  });
})();
