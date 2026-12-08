---
layout: project
release_body: true
release_class: bodhi-cut
release_css: bloom-release.css
pillar: ai
permalink: /bloom/
why: "Drawing gave visitors another way to answer."
project_title: "Bodhi on Vision Pro"
proj_num: "07"
status: "Thesis · visionOS"
tagline: I built a Vision Pro room where you can speak or draw an answer in the air.
category: Spatial Computing · visionOS
year: 2025-2026
hero_bg: "radial-gradient(ellipse at 50% 45%, #0c1622 0%, #060b12 55%, #02050a 100%)"
hero_image: "15.bloom-vp/cover.jpg"
og_image: "assets/img/og/bloom.jpg"
meta:
  - label: Role
    value: Designer and developer
  - label: Context
    value: MFA thesis, Parsons
  - label: Timeline
    value: 5 months
  - label: Tools
    value: Swift, visionOS, RealityKit, ElevenLabs
  - label: Year
    value: "2025 to 2026"
highlights:
  - value: 5 months
    label: research, design & build
  - value: Solo
    label: designer · developer · researcher
  - value: visionOS
    label: spatial AI experience
quick_read: >
  A Vision Pro thesis experience where visitors can draw an answer in the air. The lead proof is an original silent headset recording.
cover_summary: "Draw an answer in the room. Original silent headset recording."
reflection: >
  Building for Vision Pro meant testing the tree's distance, scale and voice inside the room. Those choices had to be evaluated in space rather than on a flat canvas.


  What surprised me was how much the voice carried the experience. The visuals set the stage, but the moment the tree spoke, everything changed. The right pacing made it feel alive. The wrong pacing made it feel like a demo. That line was narrower than I expected, and finding it took more iteration than any technical problem.
refl_bg: "15.bloom-vp/lotus.mp4"
next_project:
  title: "Mind Your Feelings"
  url: /mind-your-feelings/
  desc: A library installation where 800+ people mapped feelings to light.
---

<style>
  html body.bodhi-cut .bp-opening {
    display: grid;
    gap: 20px;
  }
  html body.bodhi-cut .bp-proof {
    margin-top: 32px;
  }
  html body.bodhi-cut .bp-pair {
    display: grid;
    align-items: start;
    gap: 20px;
  }
  html body.bodhi-cut .bp-pair p {
    margin: 0;
    max-width: 38ch;
  }
  html body.bodhi-cut .bp-context__images {
    grid-template-columns: minmax(0, 5fr) minmax(0, 11fr);
  }
  @media (min-width: 1000px) {
    html body.bodhi-cut .bp-opening {
      grid-template-columns: minmax(185px, 1fr) minmax(0, 2fr);
      gap: 28px;
    }
    html body.bodhi-cut .bp-pair {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      gap: 28px;
    }
  }
</style>
<article class="bp-case">
  <div class="bp-opening">
  <header class="bp-intro">
    <p class="bp-name">Bodhi on Vision Pro</p>
    <h1>I built a Vision Pro room where you can speak or draw an answer in the air.</h1>
    <dl>
      <div><dt>Role</dt><dd>Designer and developer</dd></div>
      <div><dt>Context</dt><dd>MFA thesis, Parsons</dd></div>
      <div><dt>Year</dt><dd>2025 to 2026</dd></div>
    </dl>
  </header>
  <figure>
    <img src="{{ site.baseurl }}/15.bloom-vp/cover.jpg" width="1672" height="941" alt="A visitor in Vision Pro draws in the air beside a screen showing white marks." loading="eager" fetchpriority="high">
  </figure>
  </div>

  <section class="bp-proof" aria-label="Original headset drawing capture">
    <h2>Draw an answer in the room</h2>
    <figure>
      <div class="bp-player">
        <img id="bp-poster" width="960" height="540" src="{{ site.baseurl }}/15.bloom-vp/posters/vp-21.jpg" alt="Original headset still: a hand drawing a white mark beside the tree" loading="lazy" decoding="async">
        <video id="bp-video" width="1440" height="810" preload="none" muted playsinline hidden data-source="{{ site.baseurl }}/15.bloom-vp/vp-21.mp4" aria-label="Original silent headset recording of hand drawing in space"></video>
      </div>
      <figcaption>Original silent headset recording.</figcaption>
    </figure>
    <p class="bp-actions">
      <button id="bp-play" type="button" aria-controls="bp-video" hidden>Play 12-second recording</button>
    </p>
    <p id="bp-status" class="bp-status" role="status"></p>
    <noscript><p class="bp-fallback">The drawing still remains visible. Open Original captures and studies to watch without JavaScript.</p></noscript>
  </section>

  <section class="bp-decision" aria-labelledby="bp-decision-title">
    <h2 id="bp-decision-title">Gaze and pacing</h2>
    <div class="bp-pair">
      <figure>
        <img src="{{ site.baseurl }}/15.bloom-vp/posters/gaze.jpg" width="960" height="540" alt="A headset visitor faces a screen mirroring the tree in Vision Pro." loading="lazy" decoding="async">
      </figure>
      <p>I designed the branches to still when you look at them. I used pauses in the tree’s voice to leave space for an answer.</p>
    </div>
  </section>

  <section class="bp-context" aria-labelledby="bp-context-title">
    <h2 id="bp-context-title">In the exhibition</h2>
    <div class="bp-context__images">
      <figure class="bp-identity">
        <img src="{{ site.baseurl }}/15.bloom-vp/poster.jpg" width="1280" height="1600" alt="Original thesis poster titled Bloom, Who are you to you?" loading="lazy" decoding="async">
        <figcaption>Poster for the thesis exhibition, originally titled Bloom.</figcaption>
      </figure>
      <figure>
        <img src="{{ site.baseurl }}/15.bloom-vp/posters/watching.jpg" width="640" height="360" alt="Visitors watch the headset view on an exhibition screen." loading="lazy" decoding="async">
        <figcaption>A mirrored display let people outside the headset see what the visitor saw.</figcaption>
      </figure>
    </div>
  </section>

  <section class="bp-decision" aria-labelledby="bp-learning-title">
    <h2 id="bp-learning-title">What I learned</h2>
    <p>I had to judge the tree’s distance, scale and voice in the headset. Voice pacing changed how present the tree felt. Recovery after a misunderstood answer remained unresolved.</p>
  </section>

  <details class="bp-archive">
    <summary>Original captures and studies</summary>
    <p><a href="{{ site.baseurl }}/15.bloom-vp/vp-21.mp4">Open the original headset recording</a></p>
  </details>
</article>
<script src="{{ site.baseurl }}/assets/js/bloom-drawing-player.js" defer></script>
