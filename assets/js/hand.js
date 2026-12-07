/* ─────────────────────────────────────────────────────────────────────────
   STEER THE SITE WITH YOUR HAND

   Sid: "think of something which we can do more effects and hand tracking
   with."

   ── WHY THIS AND NOT A HAND-TRACKED TOY ─────────────────────────────────
   The obvious build is a page where you wave at some particles. That is a
   demo, it lives in one place, and nobody who is here to look at case
   studies will find it.

   This instead takes over the POINTER. Your index fingertip drives the same
   orb the mouse drives; a pinch is a click. Everything already built on the
   pointer therefore comes along for free and without knowing anything about
   it: the orb and its trail, the wind that bends away from you, the colour
   chips that read whatever you are pointing at, the cube's remarks, the
   magnetic controls, the jaali lighting up under your hand, the collectible
   sprites you can shove around. One integration, and the whole site becomes
   hand-controlled -- which is a far better argument that he can build this
   than a particle demo would be.

   ── IT IS OFF, AND IT ASKS ──────────────────────────────────────────────
   A portfolio that turns on a camera unprompted is a portfolio nobody
   forgives. The controller can load without starting anything. Until Start is pressed: not
   the model, not the wasm, not the camera. The button says what it will do
   before it does it, the preview is always visible while it runs so there is
   never any doubt the camera is on, and one press turns it off and releases
   the device.

   Camera frames are processed locally by MediaPipe and this controller
   neither uploads nor stores them. Model and runtime files are downloaded
   only after Start. That is worth saying out loud on the control itself, because a
   visitor cannot read this comment.

   ── THE SMOOTHING IS THE WHOLE CRAFT ────────────────────────────────────
   Raw landmark output is jittery by several pixels a frame, and a cursor
   that shakes is unusable however good the tracking is. Two things fix it:
   a one-euro-style adaptive filter, which smooths hard when the hand is
   still and barely at all when it is moving fast, so the pointer is steady
   without feeling laggy; and a pinch detector with separate make and break
   thresholds, because a single threshold produces a stream of accidental
   double clicks at exactly the distance people naturally hold.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  // Loading this controller never loads a model or asks for a camera.
  if (window.SidHandSteer) return;
  var VISION = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
  var MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
  var generation = 0,
    current = null,
    subscribers = new Set();
  var status = { state: "off", message: "Hand steering is off. Start uses your camera on this device." };

  function unavailable() {
    if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches)
      return "Hand steering needs a desktop with a mouse or trackpad.";
    if (innerWidth < 600) return "Expand this desktop view to use hand steering.";
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return "Camera access is unavailable. Use a supported browser on HTTPS.";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "Hand steering is unavailable while reduced motion is enabled.";
    return "";
  }
  function getState() {
    return { state: status.state, message: status.message };
  }
  function publish(state, message) {
    status = { state: state, message: message };
    subscribers.forEach(function (fn) {
      try {
        fn(getState());
      } catch (e) {}
    });
  }
  function subscribe(fn) {
    if (typeof fn !== "function") return function () {};
    subscribers.add(fn);
    try {
      fn(getState());
    } catch (e) {}
    return function () {
      subscribers.delete(fn);
    };
  }

  var wrap = null,
    video = null,
    preview = null,
    pinchX = 0,
    pinchY = 0,
    pinchTravel = 0,
    pctx = null;
  var landmarker = null,
    stream = null,
    raf = 0,
    on = false;
  var firstLandmark = true;
  var coach = null,
    coachDone = null,
    txt = null,
    scrollVel = 0,
    lastT = 0;

  /* Sid: "we show the instructions, but once the camera mode is on, it
     goes away." It did: three of four steps done fully hid the panel,
     which fired before "pinch and pull to scroll" had ever actually been
     pulled off, since that was the gesture that did not work. A step
     still dims once learned, so the list shows progress, but the panel
     itself no longer disappears -- it is the one thing on screen that
     remembers the gestures once the visitor has looked away. */
  function step(name) {
    if (!coach || !coachDone || coachDone[name]) return;
    coachDone[name] = true;
    var el = coach.querySelector('[data-step="' + name + '"]');
    if (el) el.classList.add("is-done");
  }

  /* ── THE FILTER ────────────────────────────────────────────────────────
     One euro. `a` is recomputed every frame from how fast the point is
     moving: slow means smooth hard, fast means barely smooth at all. A fixed
     alpha cannot do both, and doing only one is the difference between a
     pointer that shakes and a pointer that lags. */
  function Euro(minCut, beta) {
    this.minCut = minCut;
    this.beta = beta;
    this.x = null;
    this.dx = 0;
    this.t = 0;
  }
  Euro.prototype.filter = function (v, now) {
    if (this.x === null) {
      this.x = v;
      this.t = now;
      return v;
    }
    var dt = Math.max(1e-3, (now - this.t) / 1000);
    this.t = now;
    var dv = (v - this.x) / dt;
    var ad = 1 / (1 + 1 / (2 * Math.PI * 1 * dt));
    this.dx = ad * dv + (1 - ad) * this.dx;
    var cut = this.minCut + this.beta * Math.abs(this.dx);
    var a = 1 / (1 + 1 / (2 * Math.PI * cut * dt));
    this.x = a * v + (1 - a) * this.x;
    return this.x;
  };
  var fx = new Euro(1.4, 0.02),
    fy = new Euro(1.4, 0.02),
    fScroll = new Euro(1.4, 0.02);

  /* Separate make and break distances. One threshold puts a stream of
     accidental clicks at exactly the gap people naturally hold a pinch. */
  var PINCH_ON = 0.055,
    PINCH_OFF = 0.085;
  /* 2.6 rather than 1. A hand has maybe 300px of comfortable vertical travel
     in frame and a page has thousands, so one-to-one turns scrolling into an
     arm exercise. Enough gain that a single pull covers most of a screen. */
  var SCROLL_GAIN = 2.6;
  var pinched = false;
  var lastX = 0,
    lastY = 0,
    lastXprev = 0,
    lastYprev = 0;

  /* ── SCROLL MOVED OFF THE PINCH ───────────────────────────────────────
     Sid: "the pinch and pull-to-scroll is not working... very janky.
     Can we have a simple one where you keep your hand up and it scrolls."

     Scrolling used to live inside a held pinch: fingers together, then drag.
     That asks a hand to do two precise things at once -- hold an exact gap
     AND move -- and natural tremor crosses the release threshold mid-drag,
     which reads as the scroll stuttering or stopping outright.

     An open hand is a pose, not a distance. It does not need to be held to
     a tolerance the way a pinch does, so it survives the same tremor a
     pinch does not. Four fingers counted rather than the thumb, whose axis
     runs a different way and makes a poor open/closed signal on its own. */
  var scrolling = false;
  var scrollLastY = 0;
  function fingerOut(tip, mcp, wrist) {
    var dTip = Math.hypot(tip.x - wrist.x, tip.y - wrist.y);
    var dMcp = Math.hypot(mcp.x - wrist.x, mcp.y - wrist.y);
    return dTip > dMcp * 1.35;
  }

  function ui() {
    if (wrap) return;
    wrap = document.createElement("div");
    wrap.className = "hand-hud";
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Hand steering camera");
    /* ── IT HAS TO SAY WHAT THE GESTURES ARE ──────────────────────────
       A friend of Sid's, trying it cold: "crazy feature, the hand steering,
       but as a first time user i am unaware what gestures will work, maybe
       having a small snackbar showing in the bottom how to steer or a quick
       tutorial would be nice."

       He is right, and it is the sharpest kind of feedback: the feature works
       and is unusable, because the two things you have to know -- point to
       move, pinch to click -- exist only in the source. Nothing on screen ever
       said them.

       So the coaching is part of the HUD rather than a separate tutorial: it
       is present while you are learning and it gets out of the way once you
       have. The steps light up as you actually perform them, which teaches
       faster than a list because you find out that the thing you just did was
       the thing it wanted. */
    /* ── ONE PANEL ────────────────────────────────────────────────────
       Sid: "even after hand tracking is enabled, how my camera preview is
       kind of just randomly floating there."

       It was three separate things stacked in a corner with a gap between
       each -- a bare rounded video, a glass card of instructions, and a line
       of text -- so nothing framed anything and the preview read as a window
       someone had left open on top of the page. They are one panel now: the
       preview is the head of the card, the steps are its body, and the
       privacy line is its foot, all inside one edge. */
    /* One small pill: a round camera, one line of words. Nothing else. The privacy promise lives in the title. */
    wrap.innerHTML =
      '<div class="hand-hud__panel" title="Camera frames are processed on this device.">' +
      '<canvas class="hand-hud__cv" width="96" height="96" aria-hidden="true"></canvas>' +
      '<span class="hand-hud__txt" id="hand-txt">Camera on. Show your hand.</span>' +
      '<button type="button" class="hand-hud__stop">Stop camera</button></div>';
    wrap.querySelector("button").addEventListener("click", stop);
    document.body.appendChild(wrap);
    preview = wrap.querySelector("canvas");
    pctx = preview.getContext("2d");
    txt = wrap.querySelector("#hand-txt");
  }

  /* The site is driven entirely by pointer events, so the cleanest way in is
     to BE a pointer. Dispatching real events means every listener already
     written -- the orb, the wind, the chips, the magnets, the sprites -- gets
     the hand for free and none of them needs to know it exists. */
  function emit(type, x, y, extra) {
    var el = document.elementFromPoint(x, y) || document.body;
    var init = {
      bubbles: true,
      cancelable: true,
      composed: true,
      clientX: x,
      clientY: y,
      pointerId: 99,
      pointerType: "mouse",
      isPrimary: true,
      buttons: extra && extra.buttons ? extra.buttons : 0,
    };
    try {
      el.dispatchEvent(new PointerEvent(type, init));
    } catch (e) {}
    /* A few things on this site listen for mouse events rather than pointer
       ones, so the equivalent goes out too. */
    var mouseType = type === "pointermove" ? "mousemove" : type === "pointerdown" ? "mousedown" : type === "pointerup" ? "mouseup" : null;
    if (mouseType) {
      try {
        el.dispatchEvent(new MouseEvent(mouseType, init));
      } catch (e) {}
    }
    return el;
  }

  function frame() {
    if (!on || document.hidden) return;
    if (!landmarker || !video || video.readyState < 2) return;

    var now = performance.now();
    var gdt = Math.min(0.05, Math.max(0.008, (now - (frame.t || now)) / 1000));
    frame.t = now;
    if (Math.abs(scrollVel) > 8) {
      window.scrollBy(0, scrollVel * gdt);
      scrollVel *= Math.pow(0.03, gdt);
    } else {
      scrollVel = 0;
      if (wrap) wrap.classList.remove("is-scroll");
    }
    var res;
    try {
      res = landmarker.detectForVideo(video, now);
    } catch (e) {
      throw new Error("Hand tracking stopped. Try starting again.");
    }

    /* The preview. Mirrored, because a camera that does not mirror makes
       every gesture feel inverted. */
    if (pctx) {
      pctx.save();
      pctx.scale(-1, 1);
      pctx.drawImage(video, 20, 0, 120, 120, -96, 0, 96, 96);
      pctx.restore();
    }

    var hands = res && res.landmarks;
    if (!hands || !hands.length) {
      firstLandmark = true;
      pinched = false;
      wrap.classList.remove("is-pinch");
      wrap.classList.remove("is-tracking");
      if (txt && txt.textContent !== "Camera on. Show your hand.") txt.textContent = "Camera on. Show your hand.";
      return;
    }
    if (txt && txt.textContent !== "Camera on. Pinch to click · flick to scroll") txt.textContent = "Camera on. Pinch to click · flick to scroll";
    wrap.classList.add("is-tracking");
    step("see");
    var lm = hands[0];
    var tip = lm[8]; // index fingertip
    var thumb = lm[4];
    var wrist = lm[0];
    var openCount = 0;
    if (fingerOut(lm[8], lm[5], wrist)) openCount++;
    if (fingerOut(lm[12], lm[9], wrist)) openCount++;
    if (fingerOut(lm[16], lm[13], wrist)) openCount++;
    if (fingerOut(lm[20], lm[17], wrist)) openCount++;
    var handOpen = openCount >= 3;

    /* Mirrored to match the preview, and the usable range is squeezed: a
       hand cannot comfortably reach the edges of its own camera frame, so
       0.15 to 0.85 of the frame is mapped to the whole window. Without that
       the corners of the page are unreachable. */
    var nx = Math.min(1, Math.max(0, (1 - tip.x - 0.15) / 0.7));
    var ny = Math.min(1, Math.max(0, (tip.y - 0.15) / 0.7));
    var x = fx.filter(nx * innerWidth, now);
    var y = fy.filter(ny * innerHeight, now);

    if (pctx) {
      pctx.beginPath();
      pctx.arc(96 - ((tip.x * 160 - 20) / 120) * 96, ((tip.y * 120) / 120) * 96, 4, 0, Math.PI * 2);
      pctx.fillStyle = pinched ? "#ff9db0" : "#8fd0ff";
      pctx.fill();
    }

    // Seed each newly acquired hand without a synthetic click or velocity spike.
    if (firstLandmark) {
      firstLandmark = false;
      lastX = lastXprev = x;
      lastY = lastYprev = y;
      lastT = now;
      return;
    }
    emit("pointermove", x, y, { buttons: pinched ? 1 : 0 });
    /* Moved far enough to be a deliberate gesture rather than jitter. */
    if (Math.abs(x - lastX) + Math.abs(y - lastY) > 120) step("point");
    lastX = x;
    lastY = y;

    /* ── ONE FINGER FLICKS THE PAGE ────────────────────────────────────
       No open hand, no second pose. Point with one finger; a quick vertical
       flick of that fingertip pushes the page, and it keeps gliding and
       settles by itself. Slow movement is just pointing, so the same finger
       aims and scrolls. The speed of the flick sets the speed of the page. */
    var fdt = Math.max(0.008, (now - (lastT || now)) / 1000);
    lastT = now;
    var vy = (y - lastYprev) / fdt;
    var vx = (x - lastXprev) / fdt;
    var pointing = fingerOut(lm[8], lm[5], wrist) && !fingerOut(lm[12], lm[9], wrist) && !fingerOut(lm[16], lm[13], wrist);
    if (pointing && !pinched && Math.abs(vy) > 650 && Math.abs(vy) > 1.4 * Math.abs(vx)) {
      scrollVel = scrollVel * 0.6 + -vy * 0.9 * 0.4;
      wrap.classList.add("is-scroll");
    }
    lastXprev = x;
    lastYprev = y;

    /* ── PINCH TO CLICK ────────────────────────────────────────────────
       Held rather than instantaneous, so a hand that drifts slightly while
       closing does not fire a click on the frame the fingers happen to
       meet. If it barely moved between pinch and release, the thing under
       it is activated; if it travelled, nothing is (that is what a
       deliberate drag away from a pinch means, not a click). */
    var d = Math.hypot(tip.x - thumb.x, tip.y - thumb.y);
    if (!pinched && d < PINCH_ON) {
      pinched = true;
      wrap.classList.add("is-pinch");
      step("pinch");
      pinchX = x;
      pinchY = y;
      pinchTravel = 0;
      emit("pointerdown", x, y, { buttons: 1 });
    } else if (pinched) {
      pinchTravel += Math.abs(x - pinchX) + Math.abs(y - pinchY);
      pinchX = x;
      pinchY = y;
      if (d > PINCH_OFF) {
        pinched = false;
        wrap.classList.remove("is-pinch");
        var el = emit("pointerup", x, y);
        if (pinchTravel < 26) {
          try {
            if (el && el.closest) {
              var act = el.closest("a[href],button,[role=button]");
              if (act) act.click();
            }
          } catch (e) {}
        }
      }
    }
  }

  function live(session) {
    return current === session && session.id === generation && !document.hidden;
  }
  function dispose(session) {
    if (!session) return;
    if (session.stream) {
      session.stream.getTracks().forEach(function (track) {
        if (session.ended) track.removeEventListener("ended", session.ended);
        try {
          track.stop();
        } catch (e) {}
      });
      session.stream = null;
    }
    if (session.video) {
      try {
        session.video.pause();
      } catch (e) {}
      session.video.srcObject = null;
      session.video = null;
    }
    if (session.model) {
      try {
        session.model.close();
      } catch (e) {}
      session.model = null;
    }
  }
  function reset() {
    on = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    landmarker = stream = video = null;
    if (wrap) wrap.remove();
    wrap = preview = pctx = coach = coachDone = txt = null;
    document.documentElement.removeAttribute("data-hand");
    pinched = scrolling = false;
    pinchX = pinchY = pinchTravel = scrollVel = scrollLastY = lastT = 0;
    lastX = lastY = lastXprev = lastYprev = 0;
    firstLandmark = true;
    frame.t = 0;
    fx = new Euro(1.4, 0.02);
    fy = new Euro(1.4, 0.02);
    fScroll = new Euro(1.4, 0.02);
  }
  function finish(state, message) {
    generation++;
    var session = current;
    current = null;
    reset();
    dispose(session);
    publish(state, message);
    return getState();
  }
  function stop() {
    var reason = unavailable();
    return finish(reason ? "unsupported" : "off", reason || "Hand steering is off. Camera released.");
  }
  function tick(session) {
    raf = 0;
    if (!live(session) || !on) return;
    try {
      frame();
    } catch (e) {
      if (live(session)) finish("error", "Hand tracking stopped. Try starting again.");
      return;
    }
    if (live(session) && on)
      raf = requestAnimationFrame(function () {
        tick(session);
      });
  }
  async function start() {
    if (current) return getState();
    var reason = unavailable();
    if (reason) {
      publish("unsupported", reason);
      return getState();
    }
    if (document.hidden) return getState();
    var session = { id: ++generation, model: null, stream: null, video: null, ended: null };
    current = session;
    var stage = "model";
    publish("loading", "Loading hand tracking. Camera access comes next. You can cancel.");
    try {
      if (!live(session)) return getState();
      var mod = await import(VISION + "/vision_bundle.mjs");
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      var files = await mod.FilesetResolver.forVisionTasks(VISION + "/wasm");
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      session.model = await mod.HandLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: MODEL, delegate: "GPU" },
        runningMode: "VIDEO",
        numHands: 1,
      });
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      stage = "camera";
      publish("loading", "Allow camera access to steer. Cancel stops this request from starting tracking.");
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      session.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: 320, height: 240, facingMode: "user" } });
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      session.ended = function () {
        if (current === session && session.id === generation) finish("off", "Camera disconnected or access ended. Hand steering is off.");
      };
      session.stream.getTracks().forEach(function (track) {
        track.addEventListener("ended", session.ended);
      });
      session.video = document.createElement("video");
      session.video.playsInline = true;
      session.video.muted = true;
      session.video.srcObject = session.stream;
      await session.video.play();
      if (!live(session)) {
        dispose(session);
        return getState();
      }
      if (
        session.stream.getTracks().some(function (track) {
          return track.readyState === "ended";
        })
      )
        throw new Error("Camera disconnected");
      landmarker = session.model;
      stream = session.stream;
      video = session.video;
      ui();
      on = true;
      document.documentElement.setAttribute("data-hand", "on");
      publish("on", "Camera on. Point to move, pinch to click, flick to scroll. Frames stay on this device.");
      if (live(session) && on)
        raf = requestAnimationFrame(function () {
          tick(session);
        });
    } catch (e) {
      dispose(session);
      if (current !== session || session.id !== generation) return getState();
      var name = e && e.name;
      var denied = stage === "camera" && (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError");
      finish(
        denied ? "denied" : "error",
        denied
          ? "Camera permission was denied. Allow it in browser settings, then try again."
          : stage === "model"
            ? "Hand tracking could not load. Check your connection or browser graphics support, then try again."
            : name === "NotFoundError"
              ? "No camera was found. Connect a camera, then try again."
              : "Camera could not start. Check whether another app is using it, then try again."
      );
    }
    return getState();
  }

  var reason = unavailable();
  if (reason) status = { state: "unsupported", message: reason };
  window.SidHandSteer = Object.freeze({ start: start, stop: stop, subscribe: subscribe, getState: getState });
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
  });
  window.addEventListener("resize", function () {
    var reason = unavailable();
    if (reason) finish("unsupported", reason);
    else if (status.state === "unsupported") publish("off", "Hand steering is off. Start uses your camera on this device.");
  });
  if (window.matchMedia) {
    [matchMedia("(prefers-reduced-motion: reduce)"), matchMedia("(hover: hover) and (pointer: fine)")].forEach(function (query) {
      if (query.addEventListener)
        query.addEventListener("change", function () {
          var reason = unavailable();
          if (reason) finish("unsupported", reason);
          else if (status.state === "unsupported") publish("off", "Hand steering is off. Start uses your camera on this device.");
        });
    });
  }
})();
