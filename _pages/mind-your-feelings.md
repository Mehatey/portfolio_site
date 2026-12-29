---
layout: project
release_class: mind-cut
release_css: bloom-release.css
permalink: /mind-your-feelings/
why: "I wanted the brain to respond as people chose, so the room felt connected to their input."
project_title: Mind Your Feelings
proj_num: "03"
tagline: >
  I developed the touchscreen-to-LED system for Mind Your Feelings, a public library installation where visitors map emotions onto a responsive brain sculpture. ArtsBergen reports that the wider project engaged over 800 participants; that figure is not a count of kiosk users.
quick_read: "Developed the touchscreen-to-LED system for a public library installation about mapping emotions."
cover_summary: "For Mind Your Feelings, I linked a library touchscreen to an LED brain."
category: Installation · Creative Tech
year: 2026
hero_bg: "radial-gradient(ellipse at 50% 50%, #1a0a2e 0%, #0d0518 50%, #030108 100%)"
hero_image: "6.mindu/cover2.webp"
opening_layout: paired
hero_size: [1800, 1019]
og_image: "assets/img/og/mind-your-feelings.jpg"
meta:
  - label: Role
    value: Developer
  - label: Client
    value: NNJCF, ArtsBergen
  - label: Team
    value: With Juanli Carrión and Rodolfo Kusulas
  - label: Tools
    value: JavaScript, Arduino, WLED
  - label: Year
    value: "2026"
highlights:
  - value: "800+"
    label: participants across the wider project
  - value: "5 months"
    label: installation in public use
refl_bg: "6.mindu/refl_bg.jpg"
reflection: >
  Visitors could share a feeling anonymously. ArtsBergen reports over 800 participants across the wider project, including activities beyond this kiosk.
next_project:
  title: "AI Self"
  url: /ai-self/
  desc: AI, AR and VR experiments on what machines notice.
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
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid { margin-top: 16px !important; }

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

  .mind-cut .mind-pair:first-of-type { padding-top: 32px; }
  .mind-cut #reflection-section .cm-w { opacity: 1; transition: none; }
  .mind-pair, .mind-build {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    align-items: start;
  }
  .mind-pair figure { margin: 0; min-width: 0; }
  .mind-pair figcaption strong { font-weight: 600; }
  .mind-build {
    grid-template-columns: minmax(0, 1fr) 24%;
    align-items: center;
    margin: 32px 0;
    padding-top: 24px;
    border-top: 1px solid var(--cs-rule);
  }
  .mind-build img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 260px;
    object-fit: contain;
  }
  .mind-build p { max-width: 48ch; margin: 0; }
  .mind-pair + .cs-section, .cs-bleed + .mind-pair { margin-top: 32px; }
  @media (max-width: 700px) {
    .mind-pair { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    .mind-build { gap: 12px; margin: 24px 0; }
  }
</style>

<div class="mind-pair" role="group" aria-label="From touchscreen to sculpture">
  <figure>
    <div class="bp-player">
      <video id="mind-kiosk1" width="1280" height="720" controls muted playsinline preload="none" poster="{{ site.baseurl }}/6.mindu/posters/kiosk1.jpg" src="{{ site.baseurl }}/6.mindu/kiosk1.mp4" aria-label="Touchscreen input, silent" aria-describedby="mind-kiosk1-caption"></video>
      <button type="button" aria-controls="mind-kiosk1" aria-label="Play touchscreen input, 8 seconds" hidden>0:08</button>
    </div>
    <figcaption id="mind-kiosk1-caption"><strong>Touchscreen.</strong> A visitor chooses “Happy” and marks the torso in purple.</figcaption>
  </figure>
  <figure>
    <div class="bp-player">
      <video id="mind-kiosk2" width="1280" height="720" controls muted playsinline preload="none" poster="{{ site.baseurl }}/6.mindu/posters/kiosk2.jpg" src="{{ site.baseurl }}/6.mindu/kiosk2.mp4" aria-label="LED brain, silent" aria-describedby="mind-kiosk2-caption"></video>
      <button type="button" aria-controls="mind-kiosk2" aria-label="Play led brain, 5 seconds" hidden>0:05</button>
    </div>
    <figcaption id="mind-kiosk2-caption"><strong>LED brain.</strong> Above the screen, the sculpture glows the same purple as the mark on the map.</figcaption>
  </figure>
</div>

<div class="mind-build" id="case-decisions">
  <p>I used Python to send the selected color to the WLED controller. I wanted visitors to look up and recognize their mark in the lights.</p>
  <img width="874" height="2081" src="{{ site.baseurl }}/6.mindu/1.webp" alt="The LED brain sits just above the angled touchscreen." loading="lazy" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">From map to results</h2>
</div>

<div class="cs-bleed">
  <img width="1600" height="820" src="{{ site.baseurl }}/6.mindu/3.webp" alt="The neural landscape, drawn from fMRI work on emotional fingerprints at Duke" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="540" src="{{ site.baseurl }}/6.mindu/5.webp" alt="The flow on screen: tell us what you are feeling today, where do you feel it, and what the findings say" loading="lazy" decoding="async" />
</div>

<div class="mind-pair" role="group" aria-label="Results and setting">
  <figure>
    <div class="bp-player">
      <video id="mind-kiosk3" width="1280" height="720" controls muted playsinline preload="none" poster="{{ site.baseurl }}/6.mindu/posters/kiosk3.jpg" src="{{ site.baseurl }}/6.mindu/kiosk3.mp4" aria-label="Results screen, silent" aria-describedby="mind-kiosk3-caption"></video>
      <button type="button" aria-controls="mind-kiosk3" aria-label="Play results screen, 4 seconds" hidden>0:04</button>
    </div>
    <figcaption id="mind-kiosk3-caption">The results screen pairs “Happy” with the drawing, then thanks the visitor.</figcaption>
  </figure>
  <figure>
    <div class="bp-player">
      <video id="mind-2-1" width="1440" height="810" controls muted playsinline preload="none" poster="{{ site.baseurl }}/6.mindu/posters/2.1.jpg" src="{{ site.baseurl }}/6.mindu/2.1.mp4" aria-label="Library installation, silent" aria-describedby="mind-2-1-caption"></video>
      <button type="button" aria-controls="mind-2-1" aria-label="Play library installation, 7 seconds" hidden>0:07</button>
    </div>
    <figcaption id="mind-2-1-caption">A walk around the installation shows the screen and sculpture among the library tables.</figcaption>
  </figure>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">The library</h2>
</div>

<div class="cs-bleed">
  <img width="1800" height="594" src="{{ site.baseurl }}/6.mindu/6.webp" alt="Visitors at the installation in the library" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1574" src="{{ site.baseurl }}/6.mindu/7.1.webp" alt="A visitor answering at the kiosk, the brain lit gold behind her" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1277" height="1688" src="{{ site.baseurl }}/6.mindu/7.2.webp" alt="Two visitors reading the results together" loading="lazy" decoding="async" /></div>
</div>

<p class="cube-cap cube-cap--above"><em>Our supporters.</em></p>
<div class="cs-bleed">
  <img width="1800" height="864" src="{{ site.baseurl }}/6.mindu/2.0.webp" alt="Funders and partners, from the ArtsBergen initiative to Johnson Public Library" loading="lazy" decoding="async" />
</div>

<script src="{{ site.baseurl }}/assets/js/bloom-drawing-player.js" defer></script>
