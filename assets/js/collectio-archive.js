// Route-scoped archive lifecycle. Existing probe logic remains untouched.
(() => {
  const archive = document.querySelector(".co-archive");
  if (!archive) return;
  const videos = [...archive.querySelectorAll("video")];
  for (const v of videos)
    v.addEventListener("play", () => {
      if (!archive.open) v.pause();
    });
  archive.addEventListener("toggle", () => {
    if (!archive.open) for (const v of videos) v.pause();
  });
})();
