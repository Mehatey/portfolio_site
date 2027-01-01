/* Native multipage adaptation of the approved5December edge dock.
   Original notched path and icon arrangement retained; no iframe or invented progress. */
(() => {
  "use strict";
  const dock = document.getElementById("edge-dock");
  if (!dock || dock.dataset.mounted) return;
  dock.dataset.mounted = "true";
  const shape = dock.querySelector("#edge-dock-shape path");
  const items = [...dock.querySelectorAll("#edge-dock-items > li")];
  const back = dock.querySelector("#edge-dock-back");
  back.hidden = back.dataset.case !== "true";
  const cv = dock.querySelector("#edge-dock-cv");
  const cvMenu = document.getElementById("edge-dock-cv-menu");
  const cvShortcut = document.querySelector("[data-ed-open-cv]");
  const tools = dock.querySelector("#edge-dock-tools");
  const settings = document.getElementById("edge-dock-settings");
  const safeProbe = document.createElement("span");
  safeProbe.className = "ed-safe";
  safeProbe.setAttribute("aria-hidden", "true");
  dock.append(safeProbe);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const cube = dock.querySelector(".ed-cube");
  let blinkTimer = 0;
  let blinkReset = 0;
  function stopBlink() {
    clearTimeout(blinkTimer);
    clearTimeout(blinkReset);
    blinkTimer = blinkReset = 0;
    cube.classList.remove("ed-is-ed-blink");
  }
  function scheduleBlink() {
    stopBlink();
    cube.classList.toggle("is-paused", document.hidden || motion.matches);
    if (document.hidden || motion.matches) return;
    blinkTimer = setTimeout(
      () => {
        cube.classList.add("ed-is-ed-blink");
        blinkReset = setTimeout(() => {
          cube.classList.remove("ed-is-ed-blink");
          scheduleBlink();
        }, 145);
      },
      6200 + Math.random() * 4400
    );
  }
  document.addEventListener("visibilitychange", scheduleBlink);
  motion.addEventListener("change", scheduleBlink);
  addEventListener("pagehide", stopBlink);
  addEventListener("pageshow", scheduleBlink);
  scheduleBlink();
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const spring = (value, k = 220, damping = 30) => ({ value, target: value, velocity: 0, k, damping });
  const width = spring(66, 180, 28);
  const bulge = spring(0);
  const where = spring(innerHeight / 2);
  let hot = null;
  let reading = false;
  let raf = 0;
  let last = 0;
  let centers = new Map();
  let drawn = "";
  let safeInset = 0;
  const coarse = matchMedia("(pointer: coarse)");
  const phone = () => innerWidth < 600 || (innerWidth < 1000 && coarse.matches);
  const active = items.find((item) => item.querySelector('[aria-current="page"], [aria-current="true"]')) || items[0];

  function advance(value, dt) {
    if (motion.matches) {
      value.value = value.target;
      value.velocity = 0;
      return false;
    }
    value.velocity += (value.k * (value.target - value.value) - value.damping * value.velocity) * dt;
    value.value += value.velocity * dt;
    const moving = Math.abs(value.target - value.value) > 0.04 || Math.abs(value.velocity) > 0.04;
    if (!moving) {
      value.value = value.target;
      value.velocity = 0;
    }
    return moving;
  }
  function position(element, x, y, size = 48, scale = 1) {
    // Keep placement separate from press/hover transforms so controls never jump on pointer-down.
    element.style.translate = `${x - size / 2}px ${y - size / 2}px`;
    element.style.transform = `scale(${scale})`;
    centers.set(element, { x, y });
  }
  // Safe-area geometry changes on viewport changes, not every spring frame.
  function measureSafeInset() {
    safeInset = phone() ? safeProbe.offsetHeight : 0;
  }
  function layout() {
    const W = innerWidth,
      H = innerHeight,
      flat = phone();
    const compact = flat && W < 380;
    const shortDesktop = !flat && H < 600;
    // On phones the Work destination already returns to the originating case card,
    // and CV versions remain in More. Keep the bottom dock to six controls.
    back.hidden = back.dataset.case !== "true" || flat;
    const showCV = !flat;
    const safe = flat ? safeInset : 0;
    const size = flat ? 44 : 48;
    const T = flat ? 88 + safe : width.value;
    const count = items.length + (flat ? 1 + (showCV ? 1 : 0) + (back.hidden ? 0 : 1) : 0);
    const pad = flat ? (compact ? 12 : 16) : shortDesktop ? 0 : 64;
    const slot = flat ? Math.max(size, Math.min(56, (W - pad) / count)) : shortDesktop ? size : Math.max(48, Math.min(60, (H - 220) / 5));
    const cubeExtra = flat || shortDesktop ? 0 : 8;
    const length = slot * count + pad + cubeExtra;
    const s = flat ? 16 : shortDesktop ? 12 : 24;
    const a = flat ? (W - length) / 2 : shortDesktop ? (H - length) / 2 : Math.max(84, Math.min((H - length) / 2, H - length - 96));
    const b = a + length;
    const edge = flat ? H : W;
    const base = edge - T;
    const r = Math.min(28, T / 2);
    const defaultCenter = centers.get(active) || { x: W - T / 2, y: (a + b) / 2 };
    const pointed = centers.get(hot) || defaultCenter;
    where.target = flat ? pointed.x : pointed.y;
    const c = Math.max(a + r + 28, Math.min(b - r - 28, where.value));
    const h = Math.max(24, Math.min(48, c - a - r, b - r - c));
    const bx = flat ? 0 : bulge.value;
    const P = (along, across) => (flat ? `${along} ${across}` : `${across} ${along}`);
    const outline =
      `M${P(a - s, edge + 2)}L${P(a - s, edge)}` +
      `C${P(a - s * 0.35, edge)} ${P(a, edge - s * 0.45)} ${P(a, edge - s)}` +
      `L${P(a, base + r)}Q${P(a, base)} ${P(a + r, base)}` +
      `L${P(c - h, base)}C${P(c - h * 0.5, base)} ${P(c - h * 0.55, base - bx)} ${P(c, base - bx)}` +
      `C${P(c + h * 0.55, base - bx)} ${P(c + h * 0.5, base)} ${P(c + h, base)}` +
      `L${P(b - r, base)}Q${P(b, base)} ${P(b, base + r)}L${P(b, edge - s)}` +
      `C${P(b, edge - s * 0.45)} ${P(b + s * 0.35, edge)} ${P(b + s, edge)}L${P(b + s, edge + 2)}Z`;
    if (drawn !== outline) {
      shape.setAttribute("d", outline);
      drawn = outline;
    }
    let index = 0;
    if (flat && !back.hidden) position(back, a + pad / 2 + slot * (index++ + 0.5) - (compact ? 4 : 0), H - safe - 52, size);
    for (const item of items) {
      const along = a + pad / 2 + slot * (index + 0.5) + (!flat && index > 0 ? cubeExtra : 0) - (compact ? 4 : 0);
      index++;
      const push = !flat && hot === item ? bulge.value * 0.5 : 0;
      position(item, flat ? along : W - T / 2 - push, flat ? H - safe - 52 : along, size);
    }
    if (flat) {
      if (showCV) position(cv, a + pad / 2 + slot * (index++ + 0.5), H - safe - 52, size);
      position(tools, a + pad / 2 + slot * (index + 0.5) + (compact ? 2 : 0), H - safe - 52, size);
    } else {
      if (shortDesktop) {
        // Five full-size destinations fit in the rail; utilities use a separate column.
        const utilityX = W - T / 2 - 56;
        if (!back.hidden) position(back, utilityX, H / 2 - 80);
        position(cv, utilityX, H / 2 - 16);
        position(tools, utilityX, H / 2 + 48);
      } else {
        if (!back.hidden) position(back, W - T / 2, Math.max(28, a - 36));
        const bottomY = Math.min(H - 28, b + 28);
        position(cv, W - T / 2, bottomY);
        position(tools, W - T / 2, Math.min(H - 28, bottomY + 56));
      }
    }
    dock.classList.add("is-ready");
  }
  function frame(now) {
    raf = 0;
    if (document.hidden) return;
    const dt = Math.min(0.032, last ? (now - last) / 1000 : 1 / 60);
    last = now;
    width.target = phone() ? 88 : reading && !hot && settings.hidden ? 56 : 66;
    bulge.target = !phone() && hot && hover.matches ? 4 : 0;
    const pointed = centers.get(hot) || centers.get(active);
    if (pointed) where.target = phone() ? pointed.x : pointed.y;
    const moving = [width, bulge, where].map((value) => advance(value, dt)).some(Boolean);
    layout();
    if (moving) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  function wake() {
    if (document.hidden || raf) return;
    if (motion.matches) {
      width.value = width.target = phone() ? 88 : 66;
      bulge.value = bulge.target = 0;
      layout();
      return;
    }
    raf = requestAnimationFrame(frame);
  }
  function setHot(item) {
    hot = item;
    wake();
  }
  for (const item of items) {
    item.addEventListener("pointerenter", () => {
      if (hover.matches) setHot(item);
    });
    item.addEventListener("pointerleave", () => setHot(null));
    item.addEventListener("focusin", () => setHot(item));
    item.addEventListener("focusout", () => setHot(null));
  }
  function hideSettings(restore = false) {
    settings.hidden = true;
    tools.setAttribute("aria-expanded", "false");
    if (restore) tools.focus({ preventScroll: true });
    wake();
  }
  let cvTrigger = cv;
  function hideCV(restore = false) {
    cvMenu.hidden = true;
    cv.setAttribute("aria-expanded", "false");
    cvShortcut.setAttribute("aria-expanded", "false");
    if (restore) cvTrigger.focus({ preventScroll: true });
  }
  function showCV(trigger = cv) {
    cvTrigger = trigger === cv ? cv : tools;
    hideSettings();
    cvMenu.hidden = false;
    cv.setAttribute("aria-expanded", "true");
    cvShortcut.setAttribute("aria-expanded", "true");
    if (!phone()) {
      const anchor = cv.getBoundingClientRect();
      cvMenu.style.top = `${Math.max(16, Math.min(innerHeight - cvMenu.offsetHeight - 16, anchor.top - 64))}px`;
    }
    cvMenu.querySelector("a").focus({ preventScroll: true });
  }
  cv.addEventListener("click", (event) => {
    event.preventDefault();
    if (cvMenu.hidden) showCV();
    else hideCV(true);
  });
  cvShortcut.addEventListener("click", (event) => showCV(event.currentTarget));
  function syncTheme() {
    const theme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    settings.querySelectorAll("[data-ed-theme]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.edTheme === theme)));
  }
  tools.addEventListener("click", () => {
    hideCV();
    const opening = settings.hidden;
    settings.hidden = !opening;
    tools.setAttribute("aria-expanded", String(opening));
    if (opening) {
      syncTheme();
      settings.querySelector("[data-ed-close]").focus({ preventScroll: true });
    }
    wake();
  });
  settings.querySelector("[data-ed-close]").addEventListener("click", () => hideSettings(true));
  settings.addEventListener("click", (event) => {
    const button = event.target.closest("[data-ed-theme]");
    if (!button) return;
    const theme = button.dataset.edTheme;
    if (document.documentElement.getAttribute("data-theme") !== theme) {
      if (typeof window.__sidToggleTheme === "function") window.__sidToggleTheme();
      else {
        document.documentElement.setAttribute("data-theme", theme);
        try {
          localStorage.setItem("theme", theme);
          localStorage.setItem("sid_theme", theme);
        } catch (_) {}
      }
    }
    syncTheme();
  });
  (() => {
    // The controller, model and camera are all deferred until explicit Start.
    const handButton = settings.querySelector("[data-ed-hand]");
    const handStatus = settings.querySelector("#edge-hand-status");
    if (!handButton || !handStatus) return;
    let handController = null;
    let handLoadPromise = null;
    let handUiVersion = 0;
    let handState = { state: "off", message: "Camera off." };
    function handAvailability() {
      if (!matchMedia("(hover: hover) and (pointer: fine)").matches)
        return { state: "unsupported", message: "Hand steer needs a desktop pointer. Touch and keyboard still work." };
      if (motion.matches) return { state: "unsupported", message: "Hand steer is unavailable with reduced motion enabled." };
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
        return { state: "unsupported", message: "Camera access is unavailable in this browser." };
      return { state: "off", message: "Camera off." };
    }
    function renderHandState(state) {
      handState = state;
      handStatus.textContent = state.message;
      handButton.disabled = state.state === "unsupported";
      handButton.textContent = state.state === "loading" ? "Cancel startup" : state.state === "on" ? "Stop hand steer" : "Start hand steer";
      handButton.setAttribute("aria-pressed", String(state.state === "on"));
    }
    function loadHandController() {
      if (handController) return Promise.resolve(handController);
      if (handLoadPromise) return handLoadPromise;
      handLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `${dock.dataset.baseurl || ""}/assets/js/hand.js?v=native-optin-1`;
        script.async = true;
        script.onload = () => {
          if (!window.SidHandSteer) {
            script.remove();
            reject(new Error("Hand controller unavailable"));
            return;
          }
          handController = window.SidHandSteer;
          handController.subscribe(renderHandState);
          resolve(handController);
        };
        script.onerror = () => {
          script.remove();
          reject(new Error("Hand controller could not load"));
        };
        document.head.append(script);
      }).catch((error) => {
        handLoadPromise = null;
        throw error;
      });
      return handLoadPromise;
    }
    handButton.addEventListener("click", async () => {
      const version = ++handUiVersion;
      if (handState.state === "loading" || handState.state === "on") {
        if (handController) handController.stop();
        else renderHandState(handAvailability());
        return;
      }
      const available = handAvailability();
      if (available.state === "unsupported") {
        renderHandState(available);
        return;
      }
      renderHandState({ state: "loading", message: "Loading hand steer. Camera permission is required to start." });
      try {
        const controller = await loadHandController();
        if (version !== handUiVersion || document.hidden) return;
        await controller.start();
      } catch (_) {
        if (version === handUiVersion) renderHandState({ state: "error", message: "Hand steer could not load. Try again." });
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".hand-hud__stop")) return;
      if (handState.state !== "on" && handState.state !== "loading") (settings.hidden ? tools : handButton).focus({ preventScroll: true });
    });
    function stopHand() {
      handUiVersion++;
      if (handController) handController.stop();
      else renderHandState(handAvailability());
    }
    const handDetails = settings.querySelector("[data-ed-hand-group]");
    handDetails?.addEventListener("toggle", () => {
      if (!handDetails.open && (handState.state === "on" || handState.state === "loading")) stopHand();
    });
    addEventListener("pagehide", stopHand);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopHand();
    });
    motion.addEventListener("change", () => {
      if (motion.matches) stopHand();
      if (handState.state !== "loading" && handState.state !== "on") renderHandState(handAvailability());
    });
    addEventListener("resize", () => {
      if (handController) return;
      const available = handAvailability();
      if (available.state === "unsupported") {
        handUiVersion++;
        renderHandState(available);
      } else if (handState.state === "unsupported" || handState.state === "off") renderHandState(available);
    });
    renderHandState(handAvailability());
  })();
  function dismissOutside(event) {
    if (!cvMenu.hidden && !cvMenu.contains(event.target) && !cv.contains(event.target)) hideCV();
    if (!settings.hidden && !settings.contains(event.target) && !tools.contains(event.target)) hideSettings();
  }
  document.addEventListener("pointerdown", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !cvMenu.hidden) {
      event.preventDefault();
      hideCV(true);
      return;
    }
    if (event.key === "Escape" && !settings.hidden) {
      event.preventDefault();
      hideSettings(true);
    }
  });
  let previousY = scrollY;
  addEventListener(
    "scroll",
    () => {
      const y = scrollY;
      if (y - previousY > 12 && y > 240) reading = true;
      else if (previousY - y > 12 || y < 120) reading = false;
      previousY = y;
      wake();
    },
    { passive: true }
  );
  addEventListener(
    "resize",
    () => {
      last = 0;
      measureSafeInset();
      layout();
      wake();
    },
    { passive: true }
  );
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else wake();
  });
  addEventListener("pagehide", () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  });
  addEventListener("pageshow", () => {
    measureSafeInset();
    wake();
  });
  motion.addEventListener("change", wake);
  new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  syncTheme();
  measureSafeInset();
  layout();
  wake();
})();
