// ENCODED opens on the experience stage. Before a recording is requested, its
// video paints a poster only: no source-less native controls or error announce.
addEventListener(
  "DOMContentLoaded",
  () => {
    const root = document.querySelector(".encoded-spatial");
    if (root?.dataset.evidenceReady !== "true") return;

    root.querySelectorAll("[data-evidence-panel]").forEach((panel) => {
      const video = panel.querySelector("video");
      const replay = panel.querySelector("[data-evidence-replay]");
      if (!video || !replay) return;
      video.addEventListener(
        "loadedmetadata",
        () => {
          video.controls = true;
          video.removeAttribute("aria-hidden");
        },
        { once: true }
      );
      video.addEventListener(
        "playing",
        () => {
          replay.hidden = false;
        },
        { once: true }
      );
      // An unsuccessful <source> load may never dispatch an error on <video>.
      // Once a source was explicitly requested, let the shared player announce
      // its existing fallback status instead of leaving Play waiting forever.
      const source = video.querySelector("source[data-evidence-src]");
      source?.addEventListener("error", () => {
        if (source.hasAttribute("src")) video.dispatchEvent(new Event("error"));
      });
    });

    root.querySelector('[data-evidence-choice="2"]')?.click();
  },
  { once: true }
);
