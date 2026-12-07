// Recorded proof only. The linked native prototype owns scores and decisions.
(() => {
  const video = document.querySelector(".ld-recording video");
  if (!video) return;
  const source = video.querySelector("source");
  const play = document.querySelector(".ld-recording-play");
  const status = document.querySelector(".ld-recording-error");
  let focusAfterPlay = false;
  function unavailable(error) {
    if (error?.name === "AbortError") {
      play.hidden = video.controls;
      play.disabled = false;
      play.textContent = "Play recording";
      return;
    }
    status.hidden = false;
    play.hidden = false;
    play.disabled = false;
    play.textContent = "Play recording";
  }
  video.addEventListener("error", unavailable);
  source.addEventListener("error", unavailable);
  video.addEventListener("loadedmetadata", () => {
    video.controls = true;
    video.removeAttribute("aria-hidden");
    video.tabIndex = 0;
  });
  video.addEventListener("playing", () => {
    if (focusAfterPlay && (document.activeElement === play || document.activeElement === document.body)) {
      video.focus({ preventScroll: true });
    }
    focusAfterPlay = false;
    play.hidden = true;
    play.disabled = false;
    play.textContent = "Play recording";
  });
  play.addEventListener("click", () => {
    focusAfterPlay = document.activeElement === play;
    status.hidden = true;
    play.disabled = true;
    play.textContent = "Loading recording…";
    if (!source.hasAttribute("src")) {
      source.src = source.dataset.ldSrc;
      video.load();
    }
    video.play().catch(unavailable);
  });
  play.hidden = false;
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) video.pause();
  }).observe(video);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) video.pause();
  });
  addEventListener("pagehide", () => video.pause());
})();
