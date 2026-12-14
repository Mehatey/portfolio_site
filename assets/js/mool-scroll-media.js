(() => {
  const tracks = document.querySelectorAll(".mf-case .mool-scroll");
  if (!tracks.length) return;

  const reveal = (track) => {
    track.querySelectorAll('img[loading="lazy"]').forEach((image) => {
      image.loading = "eager";
    });
  };

  if (!("IntersectionObserver" in window)) {
    tracks.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "900px 0px" }
  );

  tracks.forEach((track) => observer.observe(track));
})();
