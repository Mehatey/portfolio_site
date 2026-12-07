---
layout: project
pillar: ai
permalink: /mandalas/
why: "It was my thesis, and really a personal question: most of us move through life without stopping to ask who we are."
project_title: "Bloom; who are you"
proj_num: "04"
tagline: An interactive installation built around one question. This was my thesis but it was really a personal question, sitting with the idea that most of us move through life without ever stopping to ask who we actually are. Generative mandalas, layered audio, and a darkened space designed to make room for reflection.
quick_read: >
  A self-initiated thesis installation where visitors meet generative mandalas, responsive sound, and a single question: who are you?
cover_summary: "Generative mandalas and responsive sound, built around one question: who are you?"
category: Installation · TouchDesigner
year: 2025
hero_bg: "radial-gradient(ellipse at 40% 60%, #160d24 0%, #080408 55%, #020102 100%)"
hero_video: "4.mandala/cover.mp4"
hero_image: "4.mandala/cover.jpg"
og_image: "assets/img/og/mandalas.jpg"
meta:
  - label: Role
    value: Interaction design and development
  - label: Year
    value: 2025
  - label: Tools
    value: TouchDesigner · MediaPipe · MadMapper
  - label: Context
    value: Independent thesis installation
highlights:
  - value: One question
    label: who are you?
  - value: TouchDesigner
    label: generative visual system
reflection: >
  Some people closed their eyes and let go of the visuals entirely. That told me more about immersion than anything I had designed for. The generative system was doing its job, but the room was doing more.


  Building the mandala engine in TouchDesigner was slower than expected. Each parameter change cascaded into three others, and the system had its own logic that took time to understand. By the end I was adjusting less and listening more.


  The installation worked best when the space held still. Darker rooms, fewer people, quieter conditions. What surprised me was how much the lighting and acoustic setup shaped the experience before anyone even looked at the screen. Design kept expanding to include things I had not thought of as design.
refl_bg: "4.mandala/blobs.mp4"
decisions:
  - title: "One question only"
    short: "Who are you? Everything that did not serve it was cut."
    cost: "The second minute feels much like the first."
    choice: "Asked one question and refused to add a second"
    why: >
      Installations drift toward becoming systems with several modes. Holding to a single prompt meant the
      generative visuals had nothing to explain and the visitor had nothing to complete. The room only had to
      support one thought, and everything that did not serve that thought could be cut without an argument.
    tradeoff: >
      It gave the piece a low ceiling. Visitors who wanted somewhere further to go found the second minute much like
      the first, and there is nothing waiting to reward them for staying.
  - title: "Made for a quiet room"
    short: "It works best when the space is dark and still."
    cost: "It does not survive a busy opening."
    choice: "Tuned for a dark, near-empty room rather than for a gallery floor"
    why: >
      In testing the piece worked in direct proportion to how still the space was. Rather than harden it against
      noise and crowds, I tuned the setup for the condition where it was strongest and staged the entry to slow
      people down before they arrived.
    tradeoff: >
      It does not survive a busy opening. In the conditions where most people actually encounter work like this, the
      piece is at its weakest. That is a real limitation, not a preference.
  - title: "Tracking that moves slowly"
    short: "Your body shapes growth over seconds, so it can't be performed."
    cost: "Some visitors never noticed it was responding."
    choice: "Used body tracking as a slow influence rather than as direct control"
    why: >
      MediaPipe makes one-to-one mapping easy, and one-to-one mapping turns an installation into a mirror: people
      start testing what the system does instead of being in the room with it. The tracking feeds the mandala's
      growth over seconds rather than frames, so movement is felt but cannot be performed.
    tradeoff: >
      The connection is deniable. Some visitors never registered that the piece was responding to them at all and
      read the visuals as a video, which means the responsiveness did no work for them.
next_steps: >
  The thing I would fix is that ceiling. The single question is right, but the system needs somewhere to go
  after the first minute for the people who stay: not more modes, but slower structure that only reveals itself
  to someone who does not leave. I would also stop treating the room as fixed. The lighting and the acoustics
  turned out to matter more than the visuals did, and I designed them last instead of first.
next_project:
  title: "Cube of Creations"
  url: /cube-guy/
  desc: A character world built since 2018, told through film and game.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img, .cs-bleed video { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-3::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-grid-3 { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 40px !important; }
  .cs-grid, .cs-grid-3 { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-grid, .cs-grid-3 + .cs-grid, .cs-grid + .cs-grid-3, .cs-grid-3 + .cs-grid-3 { margin-top: 16px !important; }

  /* Grid sizing: fixed height like cube-guy */
  .cs-grid, .cs-grid-3 {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-3 { grid-template-columns: 1fr 1fr 1fr !important; }
  .cs-grid-item { height: 100% !important; min-height: 0; overflow: hidden !important; }
  .cs-grid-item img, .cs-grid-item video {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* ai-contain: override cover for specific items where natural ratio matters */
  .cs-grid-item.ai-contain img,
  .cs-grid-item.ai-contain video,
  .cs-bleed.ai-contain img,
  .cs-bleed.ai-contain video { object-fit: contain !important; }

  /* g-cover: force cover on grid (with slight zoom for cinematic crop) */
  .cs-grid.g-cover .cs-grid-item img,
  .cs-grid.g-cover .cs-grid-item video {
    object-fit: cover !important;
    transform: scale(1.08);
    transform-origin: center center;
  }

  /* ma-cover: explicit cover override on a specific element */
  .ma-cover { object-fit: cover !important; }


  /* f-vid-wrap: natural-ratio video, no cropping */
  .f-vid-wrap {
    margin: 40px 0 0;
    width: 100%;
    display: block;
    background: #000;
  }
  .f-vid-wrap video {
    width: 100%;
    height: auto;
    display: block;
  }

  /* m-watch-link: link bar matching cube-guy */
  .m-watch-link {
    display: flex;
    gap: clamp(20px, 3vw, 40px);
    flex-wrap: wrap;
    margin: 40px var(--gutter) 0;
    border-top: 1px solid rgba(255,255,255,0.07);
    border-bottom: 1px solid rgba(255,255,255,0.07);
  }
  .m-watch-link a {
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
  .m-watch-link a:hover { color: rgba(255,255,255,0.88); }

  /* grid-audio-btn: toggle for in-grid audio */
  .grid-audio-btn {
    position: absolute;
    bottom: 16px; right: 16px;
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
  .grid-audio-btn:hover {
    border-color: rgba(255,255,255,0.65);
    background: rgba(0,0,0,0.75);
  }
  .grid-audio-btn svg { width: 14px; height: 14px; fill: rgba(255,255,255,0.85); }
  .grid-audio-btn .icon-on, .grid-audio-btn .icon-off { transition: opacity 0.15s; }
  .grid-audio-btn.muted .icon-on { display: none; }
  .grid-audio-btn:not(.muted) .icon-off { display: none; }

  /* Thesis docs: two-up bordered link cards at top of body */
  .thesis-docs {
    display: flex;
    gap: 12px;
    margin: 40px var(--gutter) 0;
    flex-wrap: wrap;
  }
  .thesis-doc {
    flex: 1;
    min-width: 260px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 24px 28px;
    text-decoration: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: border-color 0.3s, background 0.3s;
  }
  .thesis-doc:hover {
    border-color: rgba(255, 255, 255, 0.20);
    background: rgba(255, 255, 255, 0.025);
  }
  .thesis-doc-kicker {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    /* Two more hand-picked alphas on one card: 0.45 for the kicker and 0.32
       for the "PDF" tag, measured at 4.41:1 and 2.67:1 on 10px type. Both are
       on the ladder now — the kicker is the item's title and the tag is its
       metadata, which is exactly what ink-2 and ink-3 are for. */
    color: var(--ink-2);
  }
  .thesis-doc-title {
    font-family: var(--font-head);
    font-size: 17px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.88);
    margin-top: 4px;
    line-height: 1.35;
  }
  .thesis-doc-meta {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-3);
    margin-top: 16px;
    transition: color 0.3s;
  }
  .thesis-doc:hover .thesis-doc-meta { color: rgba(255, 255, 255, 0.65); }

  /* Light mode. Everything above is written for the dark shell; on the cream
     page these read at a 1.11 contrast ratio, i.e. white on near-white. */
  html[data-theme="light"] .m-watch-link {
    border-top-color: rgba(7,9,15,0.10);
    border-bottom-color: rgba(7,9,15,0.10);
  }
  html[data-theme="light"] .m-watch-link a { color: rgba(7,9,15,0.6); }
  html[data-theme="light"] .m-watch-link a:hover { color: #07090f; }
  html[data-theme="light"] .thesis-doc { border-color: rgba(7,9,15,0.12); }
  html[data-theme="light"] .thesis-doc:hover {
    border-color: rgba(7,9,15,0.28);
    background: rgba(7,9,15,0.03);
  }
  /* These three were the light-mode half of the same hand-picked alphas the
     dark rules used, and they override the tokens set above — so fixing the
     dark page left cream at 4.32:1 and 3.12:1. The ladder already has a light
     definition for every step; there is nothing for these rules to do. */
  html[data-theme="light"] .thesis-doc-title { color: var(--ink); }
  html[data-theme="light"] .thesis-doc:hover .thesis-doc-meta { color: var(--ink); }
  @media (max-width: 520px) {
    .m-watch-link {
      align-items: flex-start;
      flex-direction: column;
      gap: 0;
    }
  }
</style>

{% comment %}
<!-- ARCHIVED LONG FORM BODY
     Preserved in source, removed from the recruiter path. This mixed the final
     installation with two earlier projects and more than fifty media files. -->
<!-- THESIS DOCUMENTS -->
<div class="thesis-docs">
  <a href="{{ site.baseurl }}/4.mandala/thesis-paper.pdf" target="_blank" rel="noopener" class="thesis-doc">
    <span class="thesis-doc-kicker">Thesis Paper · v1</span>
    <span class="thesis-doc-title">The academic write-up</span>
    <span class="thesis-doc-meta">PDF<span class="xarrow" aria-hidden="true"></span></span>
  </a>
  <a href="{{ site.baseurl }}/4.mandala/bloom-diary.pdf" target="_blank" rel="noopener" class="thesis-doc">
    <span class="thesis-doc-kicker">Bloom · A Visual Diary</span>
    <span class="thesis-doc-title">Mandala explorations, illustrated</span>
    <span class="thesis-doc-meta">PDF<span class="xarrow" aria-hidden="true"></span></span>
  </a>
</div>

<!-- KINECT EXPERIENCE - opening clips -->
<p class="cube-cap cube-cap--above"><em>The world I was asking people to step away from. Loud, lit, everything at once.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/final-walking.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none" style="width: 100%; display: block;">
    <source data-src="{{ site.baseurl }}/4.mandala/final-walking.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>The guided sit begins.</em></p>
<div class="cs-bleed" style="position: relative;">
  <video poster="{{ site.baseurl }}/4.mandala/posters/k1.jpg" width="1440" height="810" id="k1-vid" autoplay muted loop playsinline preload="metadata" style="width: 100%; display: block;">
    <source src="{{ site.baseurl }}/4.mandala/k1.mp4" type="video/mp4" />
  </video>
  <button class="grid-audio-btn muted" id="k1-audio-btn" aria-label="Toggle audio">
    <svg class="icon-on" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
    <svg class="icon-off" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
  </button>
</div>

<p class="cube-cap cube-cap--above"><em>Spiral concept of evolution interested me.</em></p>
<div class="f-vid-wrap">
  <video poster="{{ site.baseurl }}/4.mandala/posters/first.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/first.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>I wanted to combine the spiral shape with the stories of shared human experience.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/people.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/people.mp4" type="video/mp4" />
  </video>
</div>

<!-- SECTION: INTROSPECTIVE SPACES -->
<div class="cs-section">
  <h2 class="cs-section-label">Introspective spaces</h2>
</div>

<p class="cube-cap cube-cap--above"><em>The lit room. Brighter, more reflective. People found it harder to settle.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/8.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/8.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/9.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/9.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/a1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/a1.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/10.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/10.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item ai-contain">
    <img width="1380" height="1838" src="{{ site.baseurl }}/4.mandala/10.2.webp" alt="Mandala light thrown across a darkened room" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/11.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/11.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/12.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/12.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item ai-contain">
    <img width="1800" height="2796" src="{{ site.baseurl }}/4.mandala/12.2.webp" alt="An early projection test, a single lantern in a dark studio" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-bleed ai-contain">
  <img width="1800" height="2398" src="{{ site.baseurl }}/4.mandala/9.2.webp" alt="Foil, candles and prisms on the desk, refracting the projection" loading="lazy" decoding="async" />
</div>

<!-- 13.1 + 13.2 + 13.3 grid -->
<div class="cs-grid-3">
  <div class="cs-grid-item">
    <img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.1.webp" alt="The rig at night: lamps, glass and a mandala on the far wall" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/13.2.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/13.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.3.webp" alt="The installation lit in red, with the question What is the point on the panel" loading="lazy" decoding="async" />
  </div>
</div>

<!-- SECTION: MEASURING THE CALM -->
<div class="cs-section">
  <h2 class="cs-section-label">Measuring arousal</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 24px;"><em>An EEG headband recorded each visitor's response instead of relying on a mood claim.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/brainbit.jpg" width="1440" height="814" autoplay muted loop playsinline preload="none" style="width: 100%; display: block;">
    <source data-src="{{ site.baseurl }}/4.mandala/brainbit.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>Four channels, read live. The meditation score rising and drowsiness falling as attention settled.</em></p>
<div class="cs-bleed bl-contain">
  <img width="2000" height="784" src="{{ site.baseurl }}/4.mandala/brainbit.jpg" alt="The Bloom operator view, with live audio levels and the session log" loading="lazy" decoding="async" />
</div>

<!-- SECTION: MANDALAS -->
<div class="cs-section">
  <h2 class="cs-section-label">Mandalas</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 24px;"><em>Mandalas made on festival floors, then walked over and dissolved. This started from that memory.</em></p>
<div class="cs-bleed ai-contain">
  <img width="1800" height="1012" src="{{ site.baseurl }}/4.mandala/2.webp" alt="Painted mandalas on the studio wall, and one laid out in candles on the floor" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed ai-contain">
  <img width="1800" height="1012" src="{{ site.baseurl }}/4.mandala/1.webp" alt="A card left outdoors: who are you, to you" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/3.2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/3.2.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Sid's record. A brain scan, a name in binary, a voice. Inspired by the Voyager golden record.</em></p>
<div class="cs-grid-3">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/2.1.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/2.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/2.2.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/2.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/2.3.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/2.3.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- SECTION: GUIDED MEDITATION -->
<div class="cs-section">
  <h2 class="cs-section-label">Guided meditation</h2>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/6.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/6.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item ai-contain">
    <img width="1672" height="941" src="{{ site.baseurl }}/4.mandala/cover.jpg" alt="A projected mandala filling a wall, with candles along the floor" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ab.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/ab.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/abc.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/abc.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item" style="position:relative;">
    <video poster="{{ site.baseurl }}/4.mandala/posters/mandala-shorter.jpg" width="1280" height="720" id="mandala-compiled-vid" autoplay muted loop playsinline preload="auto">
      <source src="{{ site.baseurl }}/4.mandala/mandala-shorter.mp4" type="video/mp4" />
    </video>
    <button class="grid-audio-btn muted" id="mandala-audio-btn" aria-label="Toggle audio">
      <svg class="icon-on" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
      <svg class="icon-off" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
    </button>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/m1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/m1.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="m-watch-link">
  <a href="https://www.youtube.com/watch?v=v14nAzshrLs" target="_blank" rel="noopener">Watch Full Meditation<span class="xarrow" aria-hidden="true"></span></a>
</div>

<p class="cube-cap cube-cap--above"><em>Most people needed a prompt to begin. Without direction, reflection stayed on the surface.</em></p>
<div class="cs-grid g-cover">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/g.jpg" width="1440" height="788" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/g.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="1800" height="994" src="{{ site.baseurl }}/4.mandala/j.webp" alt="Research: sketching the system, and interviews about what happiness is" loading="lazy" decoding="async" />
  </div>
</div>

<!-- SECTION: BLOOM -->
<div class="cs-section">
  <h2 class="cs-section-label">Bloom</h2>
</div>

<!-- Bloom logo hero -->
<div class="cs-bleed">
  <img width="1920" height="1080" src="{{ site.baseurl }}/4.mandala/bloom-logo.jpeg" alt="The Bloom sticker, holographic on white" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Experimenting with translucent acrylic shades and reflections.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/bloom1.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/bloom1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="1600" height="1200" src="{{ site.baseurl }}/4.mandala/bloom2.jpg" alt="A cut acrylic mandala catching daylight" loading="lazy" decoding="async" />
  </div>
</div>

<!-- SECTION: BREATHE -->
<div class="cs-section">
  <h2 class="cs-section-label">Breathe</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 24px;"><em>An earlier experiment. A 2D pixel art game asking if play could make you more still.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/g1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/g1.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/g2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/g2.mp4" type="video/mp4" />
  </video>
</div>

<!-- g3 + g4 side-by-side -->
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/g3.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/g3.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/g4.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/g4.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/g5.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/g5.mp4" type="video/mp4" />
  </video>
</div>

<!-- BREATHE LINK -->
<div class="m-watch-link">
  <a href="https://mehatey.github.io/breathe-game/" target="_blank" rel="noopener">Play Breathe<span class="xarrow" aria-hidden="true"></span></a>
</div>

<!-- SECTION: MANDALAS STYLE EXPLORATIONS -->
<div class="cs-section">
  <h2 class="cs-section-label">Mandalas style explorations</h2>
</div>

<!-- Eight explorations of one idea, side by side rather than stacked. See the
     .cs-rail note in _layouts/project.html for why this set qualifies where a
     story beat would not, and for how it cuts this page's video load. -->
<div class="cs-rail" tabindex="0" role="group" aria-label="Mandala style explorations, scroll sideways">
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma1.mp4" type="video/mp4" /></video>
    <figcaption>The goal was for people to not use the cursor. The coin is a distraction.</figcaption>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ripple-web.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ripple-web.mp4" type="video/mp4" /></video>
    <figcaption>When you shake your hand, the mandala ripples.</figcaption>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma2.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma3.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma3.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma11.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma11.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma14.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma14.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma15.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma15.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma17.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma17.mp4" type="video/mp4" /></video>
  </figure>
</div>

<p class="cube-cap cube-cap--above"><em>Going beyond mandalas and playing with different eye tracking forms.</em></p>
<div class="cs-rail" tabindex="0" role="group" aria-label="Eye tracking forms, scroll sideways">
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma21.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma21.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma23.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma23.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma30.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma30.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma31.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma31.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma33.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma33.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma34.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma34.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma36.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/ma36.mp4" type="video/mp4" /></video>
  </figure>
  <figure class="cs-rail-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/blobs.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none"><source data-src="{{ site.baseurl }}/4.mandala/blobs.mp4" type="video/mp4" /></video>
  </figure>
</div>

<div class="m-watch-link">
  <a href="https://mehatey.github.io/sid-mandala-camera-one/" target="_blank" rel="noopener">Try the Full Experience<span class="xarrow" aria-hidden="true"></span></a>
</div>

<div class="cs-grid cs-grid--native">
  <div class="cs-grid-item">
    <img width="506" height="278" src="{{ site.baseurl }}/4.mandala/p1.png" alt="A visitor at the installation, the mandala forming on their screen" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <img width="506" height="293" src="{{ site.baseurl }}/4.mandala/p2.png" alt="A visitor working through the session" loading="lazy" decoding="async" />
  </div>
</div>

<p class="cube-cap cube-cap--above" style="padding-top:40px;"><em>A report of what you stayed with, and what that might say about you.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/ma37.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/ma37.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/4.mandala/posters/5.2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/4.mandala/5.2.mp4" type="video/mp4" />
  </video>
</div>

{% endcomment %}

<!-- CURATED CASE STORY -->
<div class="cs-section" id="bloom-final">
  <h2 class="cs-section-label">The final experience</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Laptop testing and the studio installation are shown separately. The laptop test shows the mandala; projection and reflective surfaces give it a spatial setting.</em></p>
<div class="cs-bleed" data-zoom><img width="506" height="278" src="{{ site.baseurl }}/4.mandala/p1.png" alt="Original laptop test: a participant wearing a sensor watches the blue mandala" loading="lazy" decoding="async" style="width:min(100%,506px)!important;max-width:506px!important;height:auto;" /></div>
<p class="cube-cap"><a href="#bloom-testing">See the installation and testing evidence</a></p>
<div class="cs-grid" id="bloom-studio-proof"><div class="cs-grid-item ai-contain"><img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.1.webp" alt="Original studio installation: the sensor rig, lamps and projected mandala" loading="lazy" decoding="async" /></div><div class="cs-grid-item ai-contain"><img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.3.webp" alt="The same installation lit red, with its central question visible" loading="lazy" decoding="async" /></div></div>

<div class="cs-grid">
  <div class="cs-grid-item" style="position: relative">
    <video poster="{{ site.baseurl }}/4.mandala/posters/mandala-shorter.jpg" width="1280" height="720" id="mandala-compiled-vid" autoplay muted loop playsinline preload="metadata">
      <source src="{{ site.baseurl }}/4.mandala/mandala-shorter.mp4" type="video/mp4" />
    </video>
    <button class="grid-audio-btn muted" id="mandala-audio-btn" aria-label="Play the installation audio">
      <svg class="icon-on" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
      <svg class="icon-off" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
    </button>
  </div>
  <div class="cs-grid-item ai-contain">
    <img width="1672" height="941" src="{{ site.baseurl }}/4.mandala/cover.jpg" alt="Bloom projected across the installation wall" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-section" id="bloom-intent">
  <h2 class="cs-section-label">The question</h2>
</div>

<p class="cube-cap cube-cap--above"><em>The spiral became a record of a person: memory, voice, movement, and the stories people share.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item ai-contain">
    <img width="1800" height="1012" src="{{ site.baseurl }}/4.mandala/2.webp" alt="Early mandala studies arranged across the studio wall and floor" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/people.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/people.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-section" id="bloom-system">
  <h2 class="cs-section-label">Building the system</h2>
</div>

<p class="cube-cap cube-cap--above"><em>TouchDesigner shaped the mandala. Body tracking changed it slowly enough to be felt without turning the room into a game.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ma1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/ma1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/ripple-web.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/ripple-web.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-section" id="bloom-testing">
  <h2 class="cs-section-label">Testing the room</h2>
</div>

<p class="cube-cap cube-cap--above"><em>EEG channels were explored alongside observation. These recordings are process evidence, not a validated measure of calm or a controlled comparison.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/brainbit.jpg" width="1440" height="814" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/brainbit.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item ai-contain">
    <img width="2000" height="784" src="{{ site.baseurl }}/4.mandala/brainbit.jpg" alt="The Bloom operator view showing live EEG channels and session data" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-grid-3">
  <div class="cs-grid-item">
    <img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.1.webp" alt="The installation rig in the darkened studio" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/4.mandala/posters/13.2.jpg" width="1080" height="1920" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/4.mandala/13.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="1800" height="2400" src="{{ site.baseurl }}/4.mandala/13.3.webp" alt="Bloom lit in red with its central question visible" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-section" id="bloom-outcome">
  <h2 class="cs-section-label">What changed after testing</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Some visitors closed their eyes. The visual system worked, but the space carried the experience. Bloom became less about controlling attention and more about making room for it.</em></p>
<div class="cs-grid cs-grid--native">
  <div class="cs-grid-item">
    <img width="506" height="278" src="{{ site.baseurl }}/4.mandala/p1.png" alt="A visitor sitting with Bloom as the mandala forms" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <img width="506" height="293" src="{{ site.baseurl }}/4.mandala/p2.png" alt="A visitor moving through a Bloom session" loading="lazy" decoding="async" />
  </div>
</div>

<div class="m-watch-link">
  <a href="https://www.youtube.com/watch?v=v14nAzshrLs" target="_blank" rel="noopener">Watch the full meditation<span class="xarrow" aria-hidden="true"></span></a>
  <a href="{{ site.baseurl }}/4.mandala/thesis-paper.pdf" target="_blank" rel="noopener">Read the thesis<span class="xarrow" aria-hidden="true"></span></a>
</div>

<script>
  (function () {
    var btn = document.getElementById("mandala-audio-btn");
    var vid = document.getElementById("mandala-compiled-vid");
    if (!btn || !vid) return;
    btn.addEventListener("click", function () {
      vid.muted = !vid.muted;
      btn.classList.toggle("muted", vid.muted);
      if (!vid.muted) vid.play().catch(function () {});
    });
  })();
  (function () {
    var btn = document.getElementById("k1-audio-btn");
    var vid = document.getElementById("k1-vid");
    if (!btn || !vid) return;
    btn.addEventListener("click", function () {
      vid.muted = !vid.muted;
      btn.classList.toggle("muted", vid.muted);
      if (!vid.muted) vid.play().catch(function () {});
    });
  })();
</script>
