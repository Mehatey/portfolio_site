// Use native playback controls, with a single poster button for each silent recording.
(() => {
  const clips = Array.from(document.querySelectorAll(".bp-player video"));
  const observer =
    window.IntersectionObserver &&
    new IntersectionObserver((entries) => {
      for (const entry of entries) if (!entry.isIntersecting) entry.target.pause();
    });
  for (const video of clips) {
    const button = video.nextElementSibling;
    const duration = button.textContent.trim();
    const label = button.getAttribute("aria-label").replace(/, \d+ seconds$/, "") + ", " + duration;
    button.setAttribute("aria-label", label);
    const message = document.createElement("p");
    message.className = "bp-status";
    message.setAttribute("role", "status");
    message.hidden = true;
    video.parentElement.after(message);
    if (video.dataset.mobile && matchMedia("(max-width: 760px)").matches) video.src = video.dataset.mobile;
    video.controls = false;
    button.hidden = false;
    let timer;
    function clearBusy() {
      clearTimeout(timer);
      button.removeAttribute("aria-busy");
    }
    function unavailable() {
      clearBusy();
      const focused = document.activeElement === video;
      video.pause();
      video.controls = false;
      button.hidden = false;
      button.textContent = "Retry";
      button.setAttribute("aria-label", label.replace("Play", "Retry"));
      if (focused) button.focus({ preventScroll: true });
      const link = document.createElement("a");
      link.href = video.src;
      link.textContent = "Open recording";
      message.hidden = false;
      message.replaceChildren("Playback unavailable. ", link);
    }
    button.addEventListener("click", async () => {
      if (button.hasAttribute("aria-busy")) return;
      if (!message.hidden) {
        message.hidden = true;
        video.load();
      }
      button.textContent = duration;
      button.setAttribute("aria-label", label);
      button.setAttribute("aria-busy", "true");
      timer = setTimeout(unavailable, 10000);
      try {
        await video.play();
        if (!message.hidden) return;
        const focused = document.activeElement === button;
        video.controls = true;
        button.hidden = true;
        if (focused) video.focus({ preventScroll: true });
      } catch (error) {
        if (error.name !== "AbortError" && message.hidden) unavailable();
      } finally {
        clearBusy();
      }
    });
    video.addEventListener("play", () => {
      for (const other of clips) if (other !== video) other.pause();
    });
    video.addEventListener("error", unavailable);
    observer?.observe(video);
  }
  const pauseAll = () => clips.forEach((video) => video.pause());
  window.addEventListener("pagehide", pauseAll);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseAll();
  });
})();
