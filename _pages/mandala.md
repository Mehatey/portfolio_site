---
layout: project
release_class: mandala-cut
release_css: bloom-release.css
pillar: ai
permalink: /mandalas/
why: "It was my thesis, and really a personal question: most of us move through life without stopping to ask who we are."
project_title: "Bloom; who are you"
proj_num: "04"
tagline: "I built Bloom, a generative mandala installation, to give visitors time to sit with one question. Who are you?"
quick_read: "Bloom paired a projected mandala with guided sound. The studio tests informed my thesis, Ruminating Spaces."
cover_summary: "For Bloom, I built a mandala that changes slowly as you move."
category: Installation · TouchDesigner
year: 2025
hero_bg: "radial-gradient(ellipse at 40% 60%, #160d24 0%, #080408 55%, #020102 100%)"
hero_video: "4.mandala/cover.mp4"
hero_image: "4.mandala/cover.jpg"
opening_layout: paired
hero_size: [1672, 941]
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
  Some visitors closed their eyes. Others kept looking for traces of the person who had been there before them. I’d designed a solo meditation, but the second visitor wanted to know about the first.
refl_bg: "4.mandala/blobs.mp4"
next_project:
  title: "Cube of Creations"
  url: /cube-guy/
  desc: A little square moves from film to game.
---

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

<style>
  .mandala-cut .ma-study { padding-top: 36px; min-width: 0; }
  .mandala-cut .ma-study h2 {
    margin: 0 0 16px;
    font: 500 clamp(21px, 2vw, 25px)/1.25 var(--font-head, sans-serif);
    text-transform: none;
    text-wrap: balance;
  }
  .mandala-cut .ma-study p { max-width: 62ch; margin: 0 0 12px; }
  .mandala-cut .ma-study img { display: block; width: 100%; height: auto; }
  .mandala-cut .ma-study figure { min-width: 0; margin: 0; }
  .mandala-cut .ma-study figure > a { display: block; }
  .mandala-cut .ma-study :is(a,summary):focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  .mandala-cut .ma-pair, .mandala-cut .ma-room {
    display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 20px;
    align-items: start;
  }
  .mandala-cut .ma-room { grid-template-columns: 1fr 0.75fr 1fr; gap: 12px; }
  .mandala-cut #bloom-testing .ma-pair img { max-width: 506px; }
  .mandala-cut #bloom-testing .bp-player { --film-height: 814; }
  .mandala-cut .ma-room .bp-player { --film-width: 906; --film-height: 1610; }
  .mandala-cut .ma-study summary, .mandala-cut .ma-links a {
    font: 500 14px/1.5 var(--font-body, sans-serif);
    color: var(--ink); padding: 12px 0; cursor: pointer;
  }
  .mandala-cut .ma-study details { border-bottom: 1px solid var(--cs-rule); }
  .mandala-cut .ma-study details .ma-pair { padding: 8px 0 12px; }
  .mandala-cut .ma-links a { display: block; width: fit-content; text-decoration: underline; text-underline-offset: 4px; }
  .mandala-cut #reflection-section .cm-w { opacity: 1; transition: none; }
  @media (min-width: 1000px) {
    .mandala-cut .ma-study {
      display: grid; grid-template-columns: 192px minmax(0,1fr);
      column-gap: 32px; align-items: start;
    }
    .mandala-cut .ma-study > :not(h2) { grid-column: 2; }
  }
  @media (max-width: 700px) {
    .mandala-cut .ma-study { padding-top: 28px; }
    .mandala-cut .ma-pair { grid-template-columns: minmax(0,1fr); gap: 12px; }
    .mandala-cut .ma-room { gap: 8px; grid-template-columns: calc(40% - 5px) 1fr; }
    .mandala-cut .ma-room .bp-player { grid-column: 2; grid-row: 1 / span 2; }
    .mandala-cut .ma-room .bp-player button { padding: 8px; gap: 6px; }
  }
</style>

{% assign media = '/4.mandala/' | relative_url %}
<section class="ma-study" id="bloom-final" aria-labelledby="bloom-intent">
  <h2 id="bloom-intent">Who are you?</h2>
  <figure>
    <div class="bp-player">
      <video id="ma-ripple-web" width="1440" height="810" controls muted playsinline preload="none" poster="{{ media }}posters/ripple-web.jpg" src="{{ media }}ripple-web.mp4" aria-label="Mandala ripple study, silent"></video>
      <button type="button" hidden aria-controls="ma-ripple-web" aria-label="Play mandala ripple study, 25 seconds">0:25</button>
    </div>
    <figcaption>I used body tracking to change the mandala over several seconds. The movement was subtle enough that some visitors missed the connection. The clips here are silent.</figcaption>
  </figure>
</section>

<section class="ma-study" id="bloom-studio-proof" aria-labelledby="bloom-room">
  <h2 id="bloom-room">In the studio</h2>
  <figure>
    <div class="ma-room">
      <a href="{{ media }}13.1.webp"><img width="1800" height="2400" src="{{ media }}13.1.webp" alt="A mandala projected on the studio wall above a table of reflective materials." loading="lazy" decoding="async"></a>
      <div class="bp-player">
      <video id="ma-13-2" width="906" height="1610" controls muted playsinline preload="none" poster="{{ media }}posters/13.2.jpg" src="{{ media }}13.2.mp4" aria-label="Reflections in the studio, silent"></video>
      <button type="button" hidden aria-controls="ma-13-2" aria-label="Play reflections in the studio, 13 seconds">0:13</button>
    </div>
      <a href="{{ media }}13.3.webp"><img width="1800" height="2400" src="{{ media }}13.3.webp" alt="Red light across reflective surfaces in the studio." loading="lazy" decoding="async"></a>
    </div>
    <figcaption>I used mirrors to carry the projection beyond the wall. In the studio I paired the mandala with a guided meditation.</figcaption>
  </figure>
  <details id="bloom-system">
    <summary>Early studies and TouchDesigner recordings</summary>
    <div class="ma-pair">
      <figure><a href="{{ media }}2.webp"><img width="1800" height="1012" src="{{ media }}2.webp" alt="Handmade mandala studies on the wall and floor." loading="lazy" decoding="async"></a><figcaption>Exploring symmetry by hand.</figcaption></figure>
      <figure><div class="bp-player">
      <video id="ma-people" width="1440" height="810" controls muted playsinline preload="none" poster="{{ media }}posters/people.jpg" src="{{ media }}people.mp4" aria-label="Spiral of stories, silent"></video>
      <button type="button" hidden aria-controls="ma-people" aria-label="Play spiral of stories, 12 seconds">0:12</button>
    </div><figcaption>Arranging stories in a spiral.</figcaption></figure>
      <figure><div class="bp-player">
      <video id="ma-ma1" width="1440" height="810" controls muted playsinline preload="none" poster="{{ media }}posters/ma1.jpg" src="{{ media }}ma1.mp4" aria-label="Mandala growth, silent"></video>
      <button type="button" hidden aria-controls="ma-ma1" aria-label="Play mandala growth, 9 seconds">0:09</button>
    </div><figcaption>Growing a blue mandala in TouchDesigner.</figcaption></figure>
      <figure><div class="bp-player">
      <video id="mandala-compiled-vid" width="1280" height="720" controls muted playsinline preload="none" poster="{{ media }}posters/mandala-shorter.jpg" src="{{ media }}mandala-shorter.mp4" aria-label="Mandala prototype, silent"></video>
      <button type="button" hidden aria-controls="mandala-compiled-vid" aria-label="Play mandala prototype, 16 seconds">0:16</button>
    </div><figcaption>A study in faint, shifting particles.</figcaption></figure>
    </div>
  </details>
</section>

<section class="ma-study" id="bloom-testing" aria-labelledby="bloom-sensor">
  <h2 id="bloom-sensor">Laptop tests</h2>
  <div class="ma-pair">
    <figure><a href="{{ media }}p1.png"><img width="506" height="278" src="{{ media }}p1.png" alt="A participant wears a headband while watching a blue mandala on a laptop." loading="lazy" decoding="async"></a><figcaption>During laptop tests, I explored what an EEG headband could record.</figcaption></figure>
    <figure><div class="bp-player">
      <video id="ma-brainbit" width="1440" height="814" controls muted playsinline preload="none" poster="{{ media }}posters/brainbit.jpg" src="{{ media }}brainbit.mp4" aria-label="Headband signal display, silent"></video>
      <button type="button" hidden aria-controls="ma-brainbit" aria-label="Play headband signal display, 14 seconds">0:14</button>
    </div><figcaption>I viewed the sensor readings alongside my observations. The traces alone can’t tell me whether someone felt calmer.</figcaption></figure>
  </div>
  <details>
    <summary>Second laptop session and sensor display</summary>
    <div class="ma-pair">
      <a href="{{ media }}p2.png"><img width="506" height="293" src="{{ media }}p2.png" alt="A participant wearing earbuds sits in front of the laptop." loading="lazy" decoding="async"></a>
      <a href="{{ media }}brainbit.jpg"><img width="2000" height="784" src="{{ media }}brainbit.jpg" alt="Bloom operator screen with EEG channels and session data." loading="lazy" decoding="async"></a>
    </div>
  </details>
</section>

<section class="ma-study" id="bloom-outcome" aria-labelledby="bloom-thesis">
  <h2 id="bloom-thesis">From Bloom to Ruminating Spaces</h2>
  <div class="ma-links">
    <p>In the later thesis installation, I projected the mandala onto shallow water. Ambient sound shifted with each visitor’s presence. A trace they left on the way out shaped the starting pattern for the next person.</p>
    <a href="{{ media }}thesis-paper.pdf" target="_blank" rel="noopener">Read the thesis paper (PDF, 21 pages, 31.6&nbsp;MB)</a>
    <a href="https://www.youtube.com/watch?v=v14nAzshrLs" target="_blank" rel="noopener">Watch the guided meditation on YouTube</a>
    <a href="https://parsons.edu/dt-2026/bloom-the-human-condition/" target="_blank" rel="noopener">Later edition at Parsons (2026)</a>
  </div>
</section>

<script src="{{ site.baseurl }}/assets/js/bloom-drawing-player.js" defer></script>
