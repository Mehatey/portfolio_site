/* Sid's glass-square pointer. No canvas snapshots, external dependencies or idle loop. */
(() => {
  if (window.SidGlassCursor) return;
  const root = document.documentElement;
  const overlayOnly = document.currentScript?.dataset.overlayOnly === "true";
  // Keep the native pointer over narrow case studies, including when a desktop window is resized.
  const casePage = document.querySelector('#edge-dock-back[data-case="true"]');
  const fine = matchMedia("(hover: hover) and (pointer: fine)" + (casePage ? " and (min-width: 761px)" : ""));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const forced = matchMedia("(forced-colors: active)");
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:fixed;width:0;height:0;pointer-events:none";
  const defs = document.createElementNS(NS, "defs");
  svg.append(defs);
  function filter(id, ripple) {
    const size = 96,
      canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d"),
      pixels = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const dx = ((x + 0.5) / size) * 2 - 1,
          dy = ((y + 0.5) / size) * 2 - 1;
        const distance = Math.hypot(dx, dy),
          edge = Math.max(Math.abs(dx), Math.abs(dy));
        const force = ripple ? Math.exp(-(((distance - 0.72) * 7) ** 2)) : Math.max(0, (edge - 0.3) / 0.7) ** 2;
        const i = (y * size + x) * 4,
          norm = Math.max(0.001, distance);
        pixels.data[i] = 128 + (dx / norm) * force * 110;
        pixels.data[i + 1] = 128 + (dy / norm) * force * 110;
        pixels.data[i + 2] = 128;
        pixels.data[i + 3] = 255;
      }
    ctx.putImageData(pixels, 0, 0);
    const f = document.createElementNS(NS, "filter");
    f.id = id;
    f.setAttribute("x", "0%");
    f.setAttribute("y", "0%");
    f.setAttribute("width", "100%");
    f.setAttribute("height", "100%");
    f.setAttribute("color-interpolation-filters", "sRGB");
    const map = document.createElementNS(NS, "feImage");
    map.setAttribute("href", canvas.toDataURL());
    map.setAttribute("result", "bend");
    map.setAttribute("x", "0");
    map.setAttribute("y", "0");
    map.setAttribute("width", "100%");
    map.setAttribute("height", "100%");
    map.setAttribute("preserveAspectRatio", "none");
    const displace = document.createElementNS(NS, "feDisplacementMap");
    displace.setAttribute("in", "SourceGraphic");
    displace.setAttribute("in2", "bend");
    displace.setAttribute("scale", ripple ? "18" : "7");
    displace.setAttribute("xChannelSelector", "R");
    displace.setAttribute("yChannelSelector", "G");
    f.append(map, displace);
    defs.append(f);
  }
  try {
    filter("sid-glass-lens", false);
    filter("sid-glass-wave", true);
  } catch {
    /* The CSS lens still has a crisp rim without SVG refraction. */
  }
  document.body.append(svg);
  const layer = document.createElement("div");
  layer.className = "sid-glass-layer";
  layer.setAttribute("aria-hidden", "true");
  const head = document.createElement("i");
  head.className = "sid-glass-head";
  const ghosts = Array.from({ length: 3 }, () => {
    const n = document.createElement("i");
    n.className = "sid-glass-ghost";
    layer.append(n);
    return { node: n, x: 0, y: 0 };
  });
  const wave = document.createElement("i");
  wave.className = "sid-glass-wave";
  layer.append(head, wave);
  document.body.append(layer);
  if (overlayOnly) layer.classList.add("is-overlay");
  let x = -100,
    y = -100,
    lastX = x,
    lastY = y,
    seen = false,
    blocked = false,
    raf = 0,
    last = 0,
    hover = false,
    down = false;
  let movedAt = 0,
    clickAt = -1000,
    clickX = 0,
    clickY = 0,
    frames = 0;
  const active = () => fine.matches && !reduced.matches && !forced.matches && !document.hidden;
  const nativeTarget = (el) => el?.closest('input,textarea,select,[contenteditable="true"],iframe,[data-native-cursor]');
  function hide() {
    clickAt = -1000;
    down = false;
    seen = false;
    layer.style.opacity = "0";
    if (!overlayOnly) root.classList.remove("sid-glass-active");
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  function sync() {
    if (!overlayOnly) {
      root.classList.add("sid-glass-installed");
      root.classList.remove("has-custom-cursor");
    }
    hide();
  }
  function wake() {
    if (!raf && active()) {
      last = performance.now();
      raf = requestAnimationFrame(draw);
    }
  }
  function place(node, px, py, scale = 1) {
    node.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%) scale(${scale})`;
  }
  function draw(now) {
    raf = 0;
    frames++;
    if (!active() || !seen || blocked) {
      hide();
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    layer.style.opacity = "1";
    const headSize = down ? 0.78 : hover ? 1.16 : 1;
    place(head, x, y, headSize);
    const age = now - movedAt;
    ghosts.forEach((g, i) => {
      const target = i ? ghosts[i - 1] : { x: lastX, y: lastY };
      const chase = 1 - Math.exp(-dt * (28 - i * 3));
      g.x += (target.x - g.x) * chase;
      g.y += (target.y - g.y) * chase;
      place(g.node, g.x, g.y, 0.82 - i * 0.17);
      const gap = Math.hypot(g.x - x, g.y - y);
      g.node.style.opacity = String(Math.max(0, 1 - age / 180) * Math.min(1, gap / 10) * (0.25 - i * 0.055));
    });
    lastX = x;
    lastY = y;
    const clickAge = (now - clickAt) / 620;
    if (!overlayOnly && clickAge >= 0 && clickAge < 1) {
      const eased = 1 - (1 - clickAge) ** 3;
      place(wave, clickX, clickY, 0.15 + eased * 0.85);
      wave.style.opacity = String((1 - clickAge) ** 1.8);
    } else wave.style.opacity = "0";
    if (age < 200 || clickAge < 1) raf = requestAnimationFrame(draw);
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || !active()) return;
      blocked = !!nativeTarget(e.target);
      if (blocked) {
        hide();
        return;
      }
      x = e.clientX;
      y = e.clientY;
      window.__cursorX = x;
      window.__cursorY = y;
      if (!seen) {
        lastX = x;
        lastY = y;
        ghosts.forEach((g) => {
          g.x = x;
          g.y = y;
        });
      }
      seen = true;
      movedAt = performance.now();
      hover = !!e.target.closest?.('a,button,[role="button"],summary,[data-cursor-action]');
      if (!overlayOnly) root.classList.add("sid-glass-active");
      wake();
    },
    { passive: true }
  );
  addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 0 || e.pointerType === "touch" || blocked || !active() || nativeTarget(e.target)) return;
      down = true;
      clickAt = performance.now();
      clickX = e.clientX;
      clickY = e.clientY;
      wake();
    },
    { passive: true }
  );
  addEventListener(
    "pointerup",
    () => {
      down = false;
      wake();
    },
    { passive: true }
  );
  addEventListener("pointercancel", hide, { passive: true });
  addEventListener("keydown", (e) => {
    if (e.key === "Tab" || e.key === "Escape") hide();
  });
  document.documentElement.addEventListener("pointerleave", hide);
  addEventListener("blur", hide);
  addEventListener("pagehide", hide);
  document.addEventListener("visibilitychange", hide);
  fine.addEventListener("change", sync);
  reduced.addEventListener("change", sync);
  forced.addEventListener("change", sync);
  sync();
  window.SidGlassCursor = {
    get state() {
      return { active: active(), seen, blocked, scheduled: !!raf, frames, overlayOnly };
    },
  };
})();
