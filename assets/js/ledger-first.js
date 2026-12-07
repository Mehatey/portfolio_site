// Ledger owns these opt-in frames. Native React controls own scores, notes and validity.
(() => {
  const gate = document.getElementById("ledger-gate");
  if (!gate) return;
  const frame = gate.querySelector("iframe");
  const status = gate.querySelector(".ld-loading");
  let generation = 0;
  let observer;
  let poll;
  function syncTheme() {
    if (!gate.open || !frame.getAttribute("src")) return;
    const d = frame.contentDocument;
    const wantedTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    if (d?.documentElement.dataset.theme !== wantedTheme) {
      d?.querySelector(`[aria-label="Switch to the ${wantedTheme} theme"]`)?.click();
    }
  }
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  function close() {
    generation++;
    clearTimeout(poll);
    observer?.disconnect();
    frame.removeAttribute("src");
    frame.hidden = true;
    status.textContent = "Open the original review controls below.";
  }
  frame.addEventListener("load", () => {
    if (!gate.open || !frame.getAttribute("src")) return;
    clearTimeout(poll);
    const current = generation;
    let attempts = 0;
    function boot() {
      if (current !== generation || !gate.open) return;
      const d = frame.contentDocument;
      const tile = d?.querySelector(".tile");
      if (!d?.querySelector(".crit") && tile) tile.click();
      const criteria = d?.querySelectorAll(".crit");
      if (criteria?.length !== 4) {
        if (++attempts < 100) poll = setTimeout(boot, 100);
        else status.textContent = "The embedded review did not open. Use Open prototype above.";
        return;
      }
      if (d.documentElement.dataset.ldGateReady) return;
      d.documentElement.dataset.ldGateReady = "true";
      // Exact existing illustrative state. No submit action is called here.
      [1, 3, 3, 3].forEach((n, i) => criteria[i].querySelectorAll('[role="radio"]')[n].click());
      d.querySelector(".dbtn.hold").click();
      // Use the prototype's own theme action, keeping its React state in sync.
      syncTheme();
      const style = d.createElement("style");
      style.textContent = `
        html,body{height:auto!important;min-height:0!important;overflow:visible!important}
        .app{min-height:0!important}
        .app>.topbar,.app>.mobile-review-dock,.stage>.main,.rail>.contextcard,.tourfab{display:none!important}
        .app>.stage{display:block!important;margin:0!important;padding:0!important;max-width:none!important;animation:none!important;transform:none!important}
        .stage>.rail{display:flex!important;position:static!important;width:100%!important;max-width:none!important;gap:16px!important;animation:none!important;transform:none!important;opacity:1!important}
        .stage>.rail>*{animation:none!important;opacity:1!important;transform:none!important}
        .railcard{scroll-margin-top:12px}
        textarea::placeholder{color:var(--ink-2);opacity:1}
      `;
      d.head.append(style);
      // The parent phone dock must not cover a focused native form control.
      d.addEventListener("focusin", (event) => {
        d.defaultView.requestAnimationFrame(() => {
          if (current !== generation || !gate.open || !event.target.isConnected) return;
          const rect = event.target.getBoundingClientRect();
          const outer = frame.getBoundingClientRect();
          const phoneDock = innerWidth < 600 || (innerWidth < 1000 && matchMedia("(pointer: coarse)").matches);
          const bottom = (visualViewport?.height || innerHeight) - (phoneDock ? 144 : 24);
          if (outer.top + rect.bottom > bottom) scrollBy({ top: outer.top + rect.bottom - bottom, behavior: "instant" });
          else if (outer.top + rect.top < 16) scrollBy({ top: outer.top + rect.top - 16, behavior: "instant" });
        });
      });
      const size = () => {
        if (gate.open) frame.style.height = `${Math.ceil(d.querySelector(".rail").getBoundingClientRect().height) + 2}px`;
      };
      observer = new ResizeObserver(size);
      observer.observe(d.querySelector(".rail"));
      frame.hidden = false;
      size();
      status.textContent = "Fictional review. Nothing is sent.";
    }
    boot();
  });
  gate.addEventListener("toggle", () => {
    if (gate.open) {
      if (!frame.getAttribute("src")) {
        generation++;
        frame.src = frame.dataset.ldPrototype;
        status.textContent = "Opening the original scorecard…";
      }
    } else close();
  });
  document.querySelector(".ld-resolve")?.addEventListener("click", (event) => {
    event.preventDefault();
    gate.open = true;
    gate.querySelector("summary").focus();
    gate.scrollIntoView({ block: "start", behavior: "instant" });
  });
  const cover = document.getElementById("ledger-cover");
  const film = cover.querySelector("iframe");
  cover.addEventListener("toggle", () => {
    if (cover.open) {
      film.src = film.dataset.ldCover;
      film.hidden = false;
    } else {
      film.removeAttribute("src");
      film.hidden = true;
    }
  });
})();
