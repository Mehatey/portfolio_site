(() => {
  const stage = document.querySelector("#play-stage");
  const viewer = document.getElementById("pl-viewer");
  if (!stage || !viewer || typeof viewer.showModal !== "function") return;
  const content = viewer.querySelector(".pl-viewer__content");
  const title = viewer.querySelector("h2");
  const close = viewer.querySelector(".pl-close");
  let opener;

  function linkTo(href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    return link;
  }

  function musicFrames() {
    const frames = document.createElement("div");
    frames.className = "pl-music";
    const image = document.createElement("img");
    image.alt = "Sid’s music library on his phone";
    const label = document.createElement("label");
    label.textContent = "Scrub the recording";
    const scrubber = document.createElement("input");
    const photos = Array.from({ length: 30 }, (_, i) => "../assets/img/coda/g" + String(i + 1).padStart(2, "0") + ".jpg");
    Object.assign(scrubber, { type: "range", min: "1", max: String(photos.length), value: "15" });
    const update = () => {
      const frame = photos[scrubber.valueAsNumber - 1];
      if (frame) image.src = frame;
    };
    scrubber.addEventListener("input", update);
    update();
    label.append(scrubber);
    const note = document.createElement("p");
    note.textContent = "Screen recording, no audio.";
    frames.append(image, label, note);
    return frames;
  }

  // All gallery links open the viewer. Only grid cards own looping previews.
  for (const trigger of stage.querySelectorAll("[data-gallery-open]")) trigger.setAttribute("aria-haspopup", "dialog");
  stage.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-gallery-open]");
    if (!trigger || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = trigger;
    title.textContent = trigger.querySelector("h2").textContent;
    let video;
    if (trigger.dataset.video) {
      video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.muted = true;
      video.poster = trigger.querySelector("img").src;
      const links = document.createElement("p");
      links.className = "pl-viewer__links";
      if (trigger.dataset.full) links.append(linkTo(trigger.dataset.full, "Open full experiment"));
      links.append(linkTo(trigger.href, "Open recording"));
      video.addEventListener("error", () => links.prepend("This preview couldn’t play here. "), { once: true });
      video.src = trigger.dataset.video;
      content.replaceChildren(video, links);
    } else {
      content.replaceChildren(musicFrames());
    }
    viewer.showModal();
    close.focus({ preventScroll: true });
    video?.play().catch(() => {});
  });
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => {
    const video = content.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    content.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();

(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const dialog = document.querySelector("#pl-viewer");
  const visible = new Set();
  const playing = new Map();
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "pl-preview-toggle";
  let preference;
  const previewsEnabled = () => preference ?? !motion.matches;
  function stop(card, video) {
    playing.delete(card);
    video.pause();
    video.removeAttribute("src");
    video.load();
    video.remove();
  }
  function sync() {
    toggle.textContent = previewsEnabled() ? "Pause previews" : "Play previews";
    const targets = document.hidden || dialog.open || !previewsEnabled() ? [] : [...visible].slice(0, 2);
    for (const [card, video] of playing) {
      if (!targets.includes(card)) stop(card, video);
    }
    for (const card of targets) {
      if (playing.has(card)) continue;
      const media = card.querySelector(".pl-media");
      if (!media) continue;
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.setAttribute("aria-hidden", "true");
      video.addEventListener("playing", () => video.classList.add("pl-ready"), { once: true });
      media.append(video);
      playing.set(card, video);
      video.src = card.dataset.video;
      video.play().catch(() => {});
    }
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    },
    { threshold: 0.55 }
  );
  // The camera roll opens in the viewer but has no inline preview.
  document.querySelectorAll(".pl-grid [data-gallery-open][data-video]").forEach((card) => {
    if (card.querySelector(".pl-media")) observer.observe(card);
  });
  new MutationObserver(sync).observe(dialog, { attributes: true, attributeFilter: ["open"] });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  toggle.addEventListener("click", () => {
    preference = !previewsEnabled();
    sync();
  });
  document.querySelector(".pl-intro").append(toggle);
  sync();
})();

(() => {
  const viewer = document.querySelector("#pl-viewer");
  const content = viewer.querySelector(".pl-viewer__content");
  const notes = JSON.parse(document.querySelector("#play-project-notes").textContent);
  new MutationObserver(() => {
    const recording = content.querySelector("video");
    if (!viewer.open || !recording || content.querySelector(".pl-notes")) return;
    const slug = new URL(recording.src).pathname.split("/")[4];
    if (!notes[slug]) return;
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const text = document.createElement("p");
    details.className = "pl-notes";
    summary.textContent = "Read more";
    text.textContent = notes[slug];
    details.append(summary, text);
    content.append(details);
  }).observe(content, { childList: true });
})();
