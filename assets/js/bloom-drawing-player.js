// Original silent capture, explicitly loaded. No synthesized voice, gaze state or drawing simulation.
(() => {
  const v = document.getElementById("bp-video"),
    poster = document.getElementById("bp-poster"),
    button = document.getElementById("bp-play"),
    status = document.getElementById("bp-status"),
    stage = document.querySelector(".bp-player");
  if (!v || !button || !poster) return;
  let interrupted = false;
  let started = false;
  let busy = false,
    reason = "Recording paused.";
  button.hidden = false;
  function state(message) {
    status.textContent = message;
    button.textContent = busy ? "Loading recording…" : !v.paused ? "Pause recording" : v.ended ? "Replay recording" : "Play 12-second recording";
  }
  function onScreen() {
    const rect = stage.getBoundingClientRect();
    return !document.hidden && rect.bottom > 0 && rect.top < innerHeight;
  }
  function interrupt(message) {
    if (!busy && !started) return;
    interrupted = true;
    reason = message;
    if (!v.paused) v.pause();
  }
  function load() {
    if (v.readyState >= 1) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const cleanup = () => {
          clearTimeout(timer);
          v.removeEventListener("loadedmetadata", ready);
          v.removeEventListener("error", failed);
        },
        ready = () => {
          cleanup();
          resolve();
        },
        failed = () => {
          cleanup();
          reject(Error("Recording unavailable"));
        },
        timer = setTimeout(failed, 10000);
      v.addEventListener("loadedmetadata", ready);
      v.addEventListener("error", failed);
      if (!v.getAttribute("src")) v.src = v.dataset.source;
      v.load();
    });
  }
  button.addEventListener("click", async () => {
    if (busy) return;
    if (!v.paused) {
      reason = "Recording paused.";
      v.pause();
      return;
    }
    interrupted = false;
    busy = true;
    button.setAttribute("aria-busy", "true");
    state("Loading the original silent recording.");
    try {
      await load();
      if (interrupted || !onScreen()) {
        busy = false;
        state(started ? reason : "Recording ready. Play when in view.");
        return;
      }
      if (v.ended) v.currentTime = 0;
      reason = "Recording paused.";
      await v.play();
      if (interrupted || !onScreen()) {
        v.pause();
        busy = false;
        state(started ? reason : "Recording ready. Play when in view.");
        return;
      }
      started = true;
      poster.hidden = true;
      v.hidden = false;
      busy = false;
      state("Playing the original silent headset recording.");
    } catch (error) {
      busy = false;
      reason = interrupted && error.name === "AbortError" ? reason : "Recording could not play. Find the original recording under Original captures and studies.";
      v.pause();
      v.hidden = true;
      poster.hidden = false;
      state(reason);
    } finally {
      busy = false;
      button.removeAttribute("aria-busy");
    }
  });
  v.addEventListener("pause", () => {
    if (started && !busy && !v.ended) state(reason);
  });
  v.addEventListener("ended", () => state("Recording finished. Replay when ready."));
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.target === stage && !e.isIntersecting && !onScreen()) interrupt("Recording paused offscreen. Resume when ready.");
      },
      { threshold: 0 }
    ).observe(stage);
  window.addEventListener("pagehide", () => interrupt("Recording paused while this page was hidden."));
  v.addEventListener("error", () => {
    busy = false;
    reason = "Recording could not play. Find the original recording under Original captures and studies.";
    v.pause();
    v.hidden = true;
    poster.hidden = false;
    button.removeAttribute("aria-busy");
    state(reason);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) interrupt("Recording paused while this page was hidden.");
  });
})();
