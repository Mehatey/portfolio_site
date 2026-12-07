/* A clock for decorative, embedded timelines. Paused time never advances the
   sequence; returning to a cover continues the same composition. */
(function () {
  "use strict";
  window.SidVisibleTimeline = {
    start: function (options) {
      var motion = matchMedia("(prefers-reduced-motion: reduce)");
      var connection = navigator.connection;
      var visible = false,
        elapsed = 0,
        last = null,
        frame = 0,
        destroyed = false;
      function still() {
        return motion.matches || (connection && connection.saveData);
      }
      function stop() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        last = null;
      }
      function tick(time) {
        frame = 0;
        if (!visible || document.hidden || still()) return;
        if (last !== null) elapsed += (time - last) / 1000;
        last = time;
        options.render(elapsed % options.duration);
        frame = requestAnimationFrame(tick);
      }
      function sync() {
        if (destroyed) return;
        if (!visible || document.hidden || still()) {
          stop();
          if (still()) options.render(options.still);
          return;
        }
        if (!frame) frame = requestAnimationFrame(tick);
      }
      options.render(still() ? options.still : 0);
      var observer;
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          sync();
        });
        observer.observe(document.documentElement);
      } else options.render(options.still);
      document.addEventListener("visibilitychange", sync);
      motion.addEventListener("change", sync);
      if (connection && connection.addEventListener) connection.addEventListener("change", sync);
      function resize() {
        options.render(still() ? options.still : elapsed % options.duration);
      }
      addEventListener("resize", resize);
      addEventListener("pagehide", stop);
      addEventListener("pageshow", sync);
      function destroy() {
        destroyed = true;
        stop();
        if (observer) observer.disconnect();
        document.removeEventListener("visibilitychange", sync);
        motion.removeEventListener("change", sync);
        if (connection && connection.removeEventListener) connection.removeEventListener("change", sync);
        removeEventListener("resize", resize);
        removeEventListener("pagehide", stop);
        removeEventListener("pageshow", sync);
      }
      return { stop: stop, destroy: destroy };
    },
  };
})();
