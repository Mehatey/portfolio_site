/* Brief optical response on Works artwork at viewport entry and exit. */
(() => {
  const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const connection = navigator.connection;
  if (!motion.matches || connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 4)) return;

  const covers = [...document.querySelectorAll(".wk-editorial-grid .wk-cover")];
  if (!covers.length) return;
  let previousY = scrollY;
  let frame = 0;
  let settle = 0;

  const clear = () => {
    covers.forEach((cover) => {
      cover.classList.remove("is-edge-bending");
      cover.style.removeProperty("--wk-edge-angle");
      cover.style.removeProperty("--wk-edge-origin");
      cover.style.removeProperty("--wk-edge-scale");
    });
  };

  const update = () => {
    frame = 0;
    if (!motion.matches) return clear();
    const travel = scrollY - previousY;
    previousY = scrollY;
    if (Math.abs(travel) < 1) return;
    const top = 110;
    const bottom = innerHeight - 110;
    const reach = 110;
    const direction = Math.sign(travel);

    covers.forEach((cover) => {
      if (cover.closest("li")?.hidden || cover.closest("li")?.matches(":hover, :focus-within")) {
        cover.classList.remove("is-edge-bending");
        return;
      }
      const rect = cover.getBoundingClientRect();
      const atTop = Math.max(0, 1 - Math.abs(rect.bottom - top) / reach);
      const atBottom = Math.max(0, 1 - Math.abs(rect.top - bottom) / reach);
      const strength = Math.max(atTop, atBottom);
      if (strength < 0.08) {
        cover.classList.remove("is-edge-bending");
        return;
      }
      cover.style.setProperty("--wk-edge-angle", `${(direction * (atTop > atBottom ? -1 : 1) * strength * 0.8).toFixed(2)}deg`);
      cover.style.setProperty("--wk-edge-scale", (1.001 + strength * 0.011).toFixed(3));
      cover.style.setProperty("--wk-edge-origin", atTop > atBottom ? "50% 0%" : "50% 100%");
      cover.classList.add("is-edge-bending");
    });
  };

  addEventListener(
    "scroll",
    () => {
      if (!frame) frame = requestAnimationFrame(update);
      clearTimeout(settle);
      settle = setTimeout(clear, 130);
    },
    { passive: true }
  );
  motion.addEventListener("change", clear);
})();
