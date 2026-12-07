/* Original-art evidence explorers. Only explicit playback or scrubbing loads a
   recording. Each explorer owns its own finite videos; nothing auto-resumes. */
(function () {
  "use strict";
  document.querySelectorAll("[data-evidence-explorer]").forEach(function (root) {
    if (root.dataset.evidenceReady) return;
    root.dataset.evidenceReady = "true";
    var panels = Array.from(root.querySelectorAll("[data-evidence-panel]"));
    var choices = Array.from(root.querySelectorAll("[data-evidence-choice]"));
    var active = 0;
    var onScreen = true;
    function pauseAll() {
      root.querySelectorAll("video").forEach(function (video) {
        video.pause();
      });
    }
    function select(index) {
      pauseAll();
      active = index;
      choices.forEach(function (button, n) {
        button.setAttribute("aria-pressed", String(n === index));
      });
      panels.forEach(function (panel, n) {
        panel.hidden = n !== index;
      });
    }
    choices.forEach(function (button, index) {
      button.addEventListener("click", function () {
        select(index);
      });
    });
    root.querySelector("[data-evidence-choices]").hidden = false;
    panels.forEach(function (panel) {
      var video = panel.querySelector("video");
      if (!video) return;
      var controls = panel.querySelector("[data-evidence-playback]");
      var play = panel.querySelector("[data-evidence-play]");
      var replay = panel.querySelector("[data-evidence-replay]");
      var scrub = panel.querySelector("[data-evidence-scrub]");
      var playLabel = play.textContent;
      var pending = null;
      function fail(error) {
        if (error && error.name === "AbortError") return;
        if (!panel.querySelector("[data-evidence-error]")) {
          var error = document.createElement("p");
          error.className = "evidence-explorer__error";
          error.dataset.evidenceError = "true";
          error.setAttribute("role", "status");
          error.textContent = "The recording could not play here. Open the original recording below.";
          controls.after(error);
        }
      }
      function prepare() {
        if (video.readyState >= 1) return Promise.resolve();
        if (pending) return pending;
        pending = new Promise(function (resolve, reject) {
          video.addEventListener("loadedmetadata", resolve, { once: true });
          video.addEventListener("error", reject, { once: true });
          video.querySelectorAll("source[data-evidence-src]").forEach(function (source) {
            source.src = source.dataset.evidenceSrc;
          });
          video.load();
        });
        return pending;
      }
      function playOriginal(restart) {
        prepare()
          .then(function () {
            if (panel.hidden || document.hidden || !onScreen) return;
            if (restart || video.ended) video.currentTime = 0;
            return video.play();
          })
          .catch(fail);
      }
      controls.hidden = false;
      play.addEventListener("click", function () {
        if (video.paused) playOriginal(false);
        else video.pause();
      });
      replay.addEventListener("click", function () {
        playOriginal(true);
      });
      video.addEventListener("pointerdown", function () {
        prepare().catch(fail);
      });
      video.addEventListener("keydown", function () {
        prepare().catch(fail);
      });
      video.addEventListener("play", function () {
        play.textContent = "Pause";
      });
      video.addEventListener("pause", function () {
        play.textContent = playLabel;
      });
      video.addEventListener("ended", function () {
        play.textContent = "Play again";
      });
      if (scrub) {
        scrub.addEventListener("input", function () {
          video.pause();
          var position = Number(scrub.value);
          prepare()
            .then(function () {
              if (Number.isFinite(video.duration)) video.currentTime = (video.duration * position) / 100;
            })
            .catch(fail);
        });
        video.addEventListener("timeupdate", function () {
          if (Number.isFinite(video.duration) && video.duration > 0) scrub.value = String(Math.round((video.currentTime / video.duration) * 100));
        });
      }
    });
    select(active);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        // A delivery may include several crossings for this root. The last
        // entry is its current state; an earlier false must not block Play.
        onScreen = entries[entries.length - 1].isIntersecting;
        if (!onScreen) pauseAll();
      }).observe(root);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pauseAll();
    });
  });
})();
