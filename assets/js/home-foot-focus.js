// Opacity-hidden hero links must not remain in the keyboard or accessibility tree.
(() => {
  const row = document.querySelector(".hero__foot-row");
  if (!row) return;

  const ancestors = [];
  for (let node = row; node; node = node.parentElement) ancestors.push(node);
  let frame = 0;
  let motionUntil = 0;

  function sync() {
    let opacity = 1;
    const hidden =
      !row.getClientRects().length ||
      ancestors.some((node) => {
        const style = getComputedStyle(node);
        opacity *= Number(style.opacity);
        return style.display === "none" || style.visibility !== "visible";
      });
    // Near-transparent controls are still visually unavailable during a reveal.
    const unavailable = hidden || opacity < 0.95;
    if (row.inert !== unavailable) row.inert = unavailable;
  }

  function tick() {
    frame = 0;
    sync();
    if (performance.now() < motionUntil) schedule();
  }

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
  }

  const observer = new MutationObserver(schedule);
  ancestors.forEach((node) =>
    observer.observe(node, {
      attributes: true,
      attributeFilter: ["class", "style", "hidden", "data-story", "data-home", "data-theme"],
    })
  );

  function motion(event) {
    if (!event.target.contains(row)) return;
    motionUntil = /(?:end|cancel)$/.test(event.type) ? 0 : performance.now() + 4000;
    schedule();
  }
  ["animationstart", "animationend", "animationcancel", "transitionrun", "transitionend", "transitioncancel"].forEach((type) => {
    document.addEventListener(type, motion, true);
  });
  addEventListener("resize", schedule, { passive: true });
  addEventListener("pageshow", schedule);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      motionUntil = 0;
    } else schedule();
  });
  sync();
})();
