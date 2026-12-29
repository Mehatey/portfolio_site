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
hero_size: [1672, 941]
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
  desc: A library installation that maps feelings to light.
---

<article class="bp-case">
  <div class="bp-opening">
  <header class="bp-intro">
    <h1>In Bodhi, you can speak to a tree or draw your answer in Vision Pro.</h1>
    <dl class="case-facts case-facts--wide">
      <div><dt>Role</dt><dd>Designer and developer</dd></div>
      <div><dt>Context</dt><dd>MFA thesis, Parsons</dd></div>
      <div><dt>Year</dt><dd>2025 to 2026</dd></div>
    </dl>
  </header>
  <figure>
    <img src="{{ site.baseurl }}/15.bloom-vp/cover.jpg" width="1672" height="941" alt="A visitor in Vision Pro draws in the air beside a screen showing white marks." loading="eager" fetchpriority="high">
  </figure>
  </div>

  <figure class="bp-proof">
    <div class="bp-player">
      <video id="bp-video" width="1440" height="810" controls muted playsinline preload="none" poster="{{ site.baseurl }}/15.bloom-vp/posters/vp-21.jpg" src="{{ site.baseurl }}/15.bloom-vp/vp-21.mp4" aria-label="Drawing in the headset, silent"></video>
      <button id="bp-play" type="button" aria-controls="bp-video" aria-label="Play drawing in the headset, 12 seconds" hidden>0:12</button>
    </div>
    <figcaption>Pinch and move your hand to draw in the air. All three recordings are silent.</figcaption>
  </figure>

  <section class="bp-views" aria-labelledby="bp-views-title">
    <h2 id="bp-views-title">Inside and outside the headset</h2>
    <div class="bp-pair">
      <figure>
        <div class="bp-player">
          <video id="bp-prompt" width="1440" height="810" controls muted playsinline preload="none" poster="{{ site.baseurl }}/assets/img/bodhi-prompt.jpg" src="{{ site.baseurl }}/15.bloom-vp/tree.mp4" data-mobile="{{ site.baseurl }}/15.bloom-vp/tree-mobile.mp4" aria-label="The tree’s question in the Vision Pro prototype, silent"></video>
          <button type="button" aria-controls="bp-prompt" aria-label="Play the prototype prompt, 36 seconds" hidden>0:36</button>
        </div>
        <figcaption>In the headset, the prototype asks, “Tell me what’s happening in your head right now.”</figcaption>
      </figure>
      <figure>
        <div class="bp-player">
          <video id="bp-exhibit" width="1440" height="810" controls muted playsinline preload="none" poster="{{ site.baseurl }}/15.bloom-vp/posters/gaze.jpg" src="{{ site.baseurl }}/15.bloom-vp/gaze.mp4" aria-label="Visitor drawing at the exhibition, silent"></video>
          <button type="button" aria-controls="bp-exhibit" aria-label="Play the exhibition recording, 12 seconds" hidden>0:12</button>
        </div>
        <figcaption>At the exhibition, a visitor draws a heart. The mirrored screen lets everyone else follow the gesture.</figcaption>
      </figure>
    </div>
  </section>

  <section class="bp-decision" aria-labelledby="bp-learning-title">
    <div>
      <h2 id="bp-learning-title">Leaving room for an answer</h2>
      <p>I designed the branches to settle when you look at them. I tested the tree’s distance and scale in the headset and left pauses in its voice so visitors could answer.</p>
      <p>I still needed a way for visitors to correct the tree when it misunderstood them.</p>
    </div>
    <figure>
      <a href="{{ site.baseurl }}/15.bloom-vp/poster.jpg"><img src="{{ site.baseurl }}/15.bloom-vp/poster.jpg" width="1280" height="1600" alt="View the original Bloom exhibition poster, Who are you to you?" loading="lazy" decoding="async"></a>
      <figcaption>Bloom was the original thesis title.</figcaption>
    </figure>
  </section>
</article>
<script src="{{ site.baseurl }}/assets/js/bloom-drawing-player.js" defer></script>
