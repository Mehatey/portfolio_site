---
layout: project
permalink: /b-plus-b/
why: "After hours reading anonymous thoughts on the Strangers Project, I wanted to ask people one simple question: what feels beautiful, and what feels broken."
project_title: Broken and Beautiful
proj_num: "05"
tagline: "A public interaction project inspired by the Strangers Project. After hours reading anonymous thoughts there, I wanted to recreate that sense of shared emotion by asking one simple question: what feels beautiful, and what feels broken."
quick_read: "Built and ran a public interaction piece in New York that gathered 285+ anonymous answers to one question: what feels beautiful, and what feels broken."
cover_summary: "285+ answers in a New York public interaction: what feels beautiful, what feels broken?"
category: Research · Public Art
year: 2024
hero_bg: "radial-gradient(ellipse at 70% 40%, #1a0d0d 0%, #0d0505 50%, #030101 100%)"
hero_video: "5.bb/d8.mp4"
hero_image: "5.bb/cover.jpg"
og_image: "assets/img/og/b-plus-b.jpg"
meta:
  - label: Role
    value: Research, design and build
  - label: Year
    value: "2024"
  - label: Tools
    value: Vercel · Backend · Web Interface
  - label: Context
    value: Independent public interaction
  - label: Watch Experience
    value: "YouTube ↗"
    url: "https://www.youtube.com/watch?v=zUG-hui0tkw"
highlights:
  - value: "285+"
    label: public responses
  - value: "2 days"
    label: interface build
  - value: NYC
    label: public interaction
decisions:
  - title: "One open question"
    short: "It drew specific, personal answers a survey would not."
    cost: "285+ answers can't be charted. I read them all."
    choice: "Asked one open question instead of a structured survey"
    why: >
      The prompt created the opening; the artifact just recorded what people chose to share. An open question is what got answers as specific as "my grandmother at 3am" instead of "my grandmother," people writing for themselves, which is what let the piece feel like people writing for each other.
    tradeoff: >
      285+ free-text answers don't aggregate into anything you can chart. Reading them was the analysis; there was no faster way through it.
  - title: "Two days building, then reading"
    short: "The responses were the real material, so my time went there."
    cost: "The interface never got its polish pass."
    choice: "Spent two days on the interface and the rest of the project reading submissions"
    why: >
      The responses were the actual material. Once the piece could collect what people wrote, more time on the build would have been time away from the thing worth paying attention to.
    tradeoff: >
      The interface itself stayed intentionally minimal and has not had the polish pass the engagement it generated would justify.
reflection: >
  I built the interface in two days and spent the rest of the project reading what people submitted. The responses were more specific than I expected. Not "my grandmother" but "my grandmother at 3am." That specificity kept appearing across hundreds of entries: people writing for themselves but somehow writing for each other.

  In public research, the prompt created the opening. The artifact recorded what people chose to share.
refl_bg: "5.bb/board2.2.mp4"
# Was Shot on iPhone, now hidden from the grid. Rerouted to what that page
# pointed at, so the handover chain stays a complete cycle over the thirteen
# projects that are actually on /works/.
next_project:
  title: "Illustrations"
  url: /illustrations/
  desc: Independent illustration that informs product and spatial work.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img, .cs-bleed video { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 16px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid, .cs-grid + .cs-grid { margin-top: 16px !important; }

  /* Grid sizing matches cube-guy */
  .cs-grid {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-item { height: 100% !important; min-height: 0; overflow: hidden !important; }
  .cs-grid-item img, .cs-grid-item video {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* Interview videos: wrapper, name tag, audio toggle */
  .interview-wrap { position: relative; }
  .interview-name {
    position: absolute;
    bottom: 14px; left: 14px;
    z-index: 10;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.92);
    background: rgba(0,0,0,0.55);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    padding: 6px 10px;
  }
  .interview-audio {
    position: absolute;
    bottom: 14px; right: 14px;
    z-index: 10;
    width: 36px; height: 36px;
    border: 1px solid rgba(255,255,255,0.30);
    background: rgba(0,0,0,0.55);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    cursor: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .interview-audio:hover {
    border-color: rgba(255,255,255,0.65);
    background: rgba(0,0,0,0.75);
  }
  .interview-audio svg { width: 14px; height: 14px; fill: rgba(255,255,255,0.85); }
  .interview-audio.is-muted .icon-sound { display: none; }
  .interview-audio:not(.is-muted) .icon-muted { display: none; }

  /* Process link bar matches cube-guy pattern */
  .bb-process-link-bar {
    display: flex;
    gap: 0;
    margin: 40px var(--gutter) 0;
    border-top: 1px solid rgba(255,255,255,0.07);
    border-bottom: 1px solid rgba(255,255,255,0.07);
  }
  .bb-process-link-bar a {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    /* 0.42 measured 3.95:1 on an 11px link — under AA, on an interactive
       element. --ink-3 is the tertiary step, clears AA in both themes, and is
       one token rather than a fourth hand-picked alpha for what is the same
       component on four different pages. */
    color: var(--ink-3);
    padding: 16px 0;
    white-space: nowrap;
    text-decoration: none;
    transition: color 0.2s;
  }
  .bb-process-link-bar a:hover { color: rgba(255,255,255,0.88); }

  /* Light mode — the bar is page-level, not over media, so white text vanishes. */
  html[data-theme="light"] .bb-process-link-bar {
    border-top-color: rgba(7,9,15,0.10);
    border-bottom-color: rgba(7,9,15,0.10);
  }
  html[data-theme="light"] .bb-process-link-bar a { color: rgba(7,9,15,0.6); }
  html[data-theme="light"] .bb-process-link-bar a:hover { color: #07090f; }
</style>

<!-- INSIGHT -->
<div class="cs-intro">
  <div class="cs-body--insight">
    <span class="insight-label">Insight</span>
    <p>285+ responses. 15 street interviews. A quiet thread of human thoughts, gathered in parks and on phones across New York City.</p>
  </div>
</div>

<!-- HERO -->
<div class="cs-bleed-full">
  <video width="1440" height="810" autoplay muted loop playsinline preload="auto">
    <source data-src="{{ site.baseurl }}/5.bb/d8.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-section" id="bb-responses"><h2 class="cs-section-label">An actual response</h2></div>
<p class="cube-cap">One question linked the physical stand and the website. Here is one of the original interviews; the broader archive remains below.</p>
<div class="cs-bleed interview-wrap">
  <video width="1440" height="810" id="int-russell" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/russell.mp4" type="video/mp4" />
  </video>
  <button class="interview-audio is-muted" id="btn-russell" aria-label="Toggle audio">
    <svg class="icon-sound" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z"/></svg>
    <svg class="icon-muted" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13 3l3.6-3.6-1.4-1.4L15 10.2l-3.2-3.2-1.4 1.4L13.8 12l-3.4 3.4 1.4 1.4L15 13.6l3.2 3.2 1.4-1.4L16.2 12z"/></svg>
  </button>
  <span class="interview-name">Russell</span>
</div>
<details class="case-layer" id="bb-archive"><summary>Build process, response boards and more interviews</summary>
<!-- SECTION: THE STAND -->
<div class="cs-section">
  <h2 class="cs-section-label">The Stand</h2>
</div>

<p class="cube-cap cube-cap--above"><em>A Reddit thread: places to cry in NYC.</em></p>
<div class="cs-zoom">
  <div class="cs-zoom__frame">
    <img
      width="1800" height="948"
      style="--zx: 14%; --zy: 18%; --zs: 1.4"
      src="{{ site.baseurl }}/5.bb/2.webp"
      alt="Pushing into a Reddit thread on r/AskNYC that asks for the best spots to cry in the city"
      loading="lazy"
      decoding="async"
    />
  </div>
  <p class="cs-zoom__label">A real r/AskNYC thread. People answered with a bridge, a cemetery and a waterfall.</p>
</div>

<div class="cs-bleed">
  <img width="1600" height="932" src="{{ site.baseurl }}/5.bb/3.webp" alt="Research references" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above">
  <em>What I wanted the space to feel like: quiet enough to think, open enough not to feel alone.</em>
</p>
<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->

<div class="cs-rail" tabindex="0" role="group" aria-label="Broken and Beautiful frames, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1600" height="744" src="{{ site.baseurl }}/5.bb/4.webp" alt="Space reference: what it should feel like" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1600" height="520" src="{{ site.baseurl }}/5.bb/5.webp" alt="The cardboard prototype, the responses plotted by emotion, and a sketch of the stand on a Manhattan street" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1600" height="900" src="{{ site.baseurl }}/5.bb/6.webp" alt="In the city's rush, we often feel small. This space is an oasis, a break from it all" loading="lazy" decoding="async" />
  </figure>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/1.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/1.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<p class="cube-cap cube-cap--above"><em>A stop sign already means something. Redeployed not as a warning, but as an invitation.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/board1.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="587" height="666" src="{{ site.baseurl }}/5.bb/board1.3.webp" alt="The stand" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/board2.1.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above">
  <em>Moment of truth. Union Square Park.</em>
</p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/board2.2.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/board3.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/board4.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->
<div class="cs-rail" tabindex="0" role="group" aria-label="Broken and Beautiful frames, scroll sideways">
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
  <source data-src="{{ site.baseurl }}/5.bb/board5.mp4" type="video/mp4" />
  </video>
  </figure>
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
  <source data-src="{{ site.baseurl }}/5.bb/board6.mp4" type="video/mp4" />
  </video>
  </figure>
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
  <source data-src="{{ site.baseurl }}/5.bb/board7.mp4" type="video/mp4" />
  </video>
  </figure>
</div>

<div class="bb-process-link-bar">
  <a href="https://www.youtube.com/watch?v=zUG-hui0tkw" target="_blank" rel="noopener">View Full Process<span class="xarrow" aria-hidden="true"></span></a>
</div>

<!-- SECTION: THE SITE -->
<div class="cs-section">
  <h2 class="cs-section-label">The Site</h2>
</div>

<p class="cube-cap cube-cap--above"><em>I had an idea to create an online, Reddit-like site to store stories.</em></p>

<div class="cs-bleed-full">
  <img width="1600" height="746" src="{{ site.baseurl }}/5.bb/branding.webp" alt="Broken and Beautiful branding" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/d1.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/d2.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>Each poster a small bet on which stranger stops long enough to scan.</em></p>
<div class="cs-bleed">
  <img width="1600" height="600" src="{{ site.baseurl }}/5.bb/d3.webp" alt="QR code poster variations" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1600" height="608" src="{{ site.baseurl }}/5.bb/d4.webp" alt="Poster variations" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Responses coming in. What felt broken, and what felt beautiful.</em></p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/d5.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above">
  <em>Union Square subway.</em>
</p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/d6.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/d6.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<p class="cube-cap cube-cap--above"><em>Words people kept using, given visual shape. Not illustrating, just looking.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/d7.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/d7.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<p class="cube-cap cube-cap--above"><em>An image of what we carry without knowing others carry it too.</em></p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/d8.mp4" type="video/mp4" />
  </video>
</div>

<!-- SECTION: STREET INTERVIEWS -->
<div class="cs-section">
  <h2 class="cs-section-label">Interviews</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Fifteen strangers. One question. Here are four of them.</em></p>

<div class="cs-grid">
  <div class="cs-grid-item interview-wrap">
    <video width="1440" height="810" id="int-john" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/john.mp4" type="video/mp4" />
    </video>
    <button class="interview-audio is-muted" id="btn-john" aria-label="Toggle audio">
      <svg class="icon-sound" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z"/></svg>
      <svg class="icon-muted" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13 3l3.6-3.6-1.4-1.4L15 10.2l-3.2-3.2-1.4 1.4L13.8 12l-3.4 3.4 1.4 1.4L15 13.6l3.2 3.2 1.4-1.4L16.2 12z"/></svg>
    </button>
    <span class="interview-name">John</span>
  </div>
  <div class="cs-grid-item interview-wrap">
    <video width="1440" height="810" id="int-karis" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/5.bb/karis.mp4" type="video/mp4" />
    </video>
    <button class="interview-audio is-muted" id="btn-karis" aria-label="Toggle audio">
      <svg class="icon-sound" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z"/></svg>
      <svg class="icon-muted" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13 3l3.6-3.6-1.4-1.4L15 10.2l-3.2-3.2-1.4 1.4L13.8 12l-3.4 3.4 1.4 1.4L15 13.6l3.2 3.2 1.4-1.4L16.2 12z"/></svg>
    </button>
    <span class="interview-name">Karis</span>
  </div>
</div>

<div class="cs-bleed interview-wrap">
  <video width="1440" height="810" id="int-tsing" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/5.bb/tsing.mp4" type="video/mp4" />
  </video>
  <button class="interview-audio is-muted" id="btn-tsing" aria-label="Toggle audio">
    <svg class="icon-sound" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.5v7a4.49 4.49 0 002.5-3.5zM14 3.23v2.06a6.51 6.51 0 010 13.42v2.06A8.51 8.51 0 0014 3.23z"/></svg>
    <svg class="icon-muted" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13 3l3.6-3.6-1.4-1.4L15 10.2l-3.2-3.2-1.4 1.4L13.8 12l-3.4 3.4 1.4 1.4L15 13.6l3.2 3.2 1.4-1.4L16.2 12z"/></svg>
  </button>
  <span class="interview-name">Tsing</span>
</div>

<script>
  (function () {
    document.querySelectorAll(".interview-audio").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        var vidId = btn.id.replace(/^btn-/, "int-");
        var vid = document.getElementById(vidId);
        if (!vid) return;
        vid.muted = !vid.muted;
        btn.classList.toggle("is-muted", vid.muted);
        btn.setAttribute("aria-pressed", String(!vid.muted));
        btn.setAttribute("aria-label", vid.muted ? "Enable interview audio" : "Mute interview audio");
        if (!vid.muted) vid.play().catch(function () {});
      });
    });
  })();
</script>

</details>
