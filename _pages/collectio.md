---
layout: project
release_body: true
release_class: co-candidate
release_css: collectio-release.css
permalink: /collectio/
why: "I designed it around where the classifier fails, so each part only claims what it can actually know."
project_title: Collectio
proj_num: "17"
tagline: A waste system for Panaji, Goa that holds uncertain sorting decisions for a person instead of guessing.
quick_read: >
  The original Collectio app was rolled out. The AI analysis is a later feature being prepared for deployment: a sorting camera running a network I trained from scratch, and a ward queue that holds what the model cannot vouch for. The screens and confidence holds shown here come from the prototype.
cover_summary: "Panaji's waste app rolled out. Later AI sorting is being prepared for deployment, with uncertain decisions held for review."
category: AI · Civic systems
year: "2019 · 2026"
hero_bg: "radial-gradient(ellipse at 40% 45%, #121a14 0%, #0b100c 55%, #06080a 100%)"
hero_image: "assets/img/collectio/deck/cover-app.webp"
og_image: "assets/img/og/collectio.jpg"
hero_pos: "62% 45%"
meta:
  - label: Role
    value: Designer and engineer
  - label: Client
    value: Goa Waste Management
  - label: Scope
    value: Route, belt, ward
  - label: Tools
    value: PyTorch, JavaScript
  - label: Year
    value: "2019 · 2026"
highlights:
  - value: "72.1%"
    label: in the lab, on unseen photographs
  - value: "29%"
    label: on raw conveyor-style crops, offline
  - value: "8 of 23"
    label: prototype tracks held below the confidence threshold
decisions:
  - title: "Hold it when unsure"
    short: "Unfamiliar or low confidence items go to a person."
    cost: "8 of 23 prototype tracks were held instead of auto sorted."
    choice: "Built the belt around abstention instead of a classifier that always answers"
    why: >
      72% is not a good number. A softmax always answers; the product should not. Before anything is sent, the belt asks two more questions, have you seen this before and how sure are you, and fails either one to a person.
    tradeoff: >
      That is why 8 of 23 tracked objects in the prototype footage were held for a person instead of auto-sorted. The footage has no ground-truth labels, so it cannot establish an error rate.
  - title: "Say what 72% doesn't prove"
    short: "The belt footage was generated. Real belts bring dirt and glare."
    cost: "29% on raw crops in an offline test is still unsolved."
    choice: "Named what the lab number does not prove, instead of presenting 72% as production-ready"
    why: >
      The belt footage used to show tracking and classification is generated reference footage. It has no ground-truth labels. A live camera will bring dirt, glare, and overlap the training set never saw.
    tradeoff: >
      Raw conveyor-style crops scored 29% in an offline prototype test. Reframing 66 held-out objects to match training scored 57.6%. Neither number proves how the model will perform on a live belt.
reflection: >
  72% is not a good number, so the belt is built to say "I don't know". The next version needs a labeled live-belt test.

refl_bg: "assets/img/collectio/flow-fail.webp"
next_project:
  title: "Obin"
  url: /obin/
  desc: An agent writes the memo. A person checks the numbers.
---

<article class="co-lead" aria-label="Collectio sorting prototype">
<header class="co-intro"><p class="co-identity">Collectio · Panaji waste collection</p><h1>Uncertain waste stays held.</h1><dl class="co-meta"><div><dt>Role</dt><dd>Designer and engineer</dd></div><div><dt>Shipped</dt><dd>Original collector app</dd></div><div><dt>Later feature</dt><dd>AI sorting prototype</dd></div></dl></header>
<figure class="co-opening-media"><img src="{{ site.baseurl }}/assets/img/collectio/deck/cover-app.webp" width="1768" height="996" alt="A collector holding the shipped Collectio route app on a phone" loading="eager" decoding="async"></figure>
<section class="co-example" aria-label="Wrapper review example"><figure class="co-item"><img src="{{ site.baseurl }}/assets/img/collectio/trash/wrapper.webp" width="285" height="310" alt="Original yellow wrapper example asset"><figcaption>Wrapper example. No live prediction.</figcaption></figure>
{% include portfolio_release/collectio-review.html %}
</section>
<noscript><section class="co-static"><h2>Hold, then human review</h2><p>An unfamiliar item stays held. A person confirms the material before routing. If they cannot tell, it remains held.</p><p>This is prototype policy, not a model result for the wrapper. Original recordings remain below.</p></section></noscript>
<figure class="co-prototype-contrast" style="margin:clamp(28px,5vw,64px) 0">
  <img width="2200" height="1310" src="{{ site.baseurl }}/assets/img/collectio/flow-one.webp" alt="A held-out cardboard example routed to baler 3 in the Collectio prototype" loading="lazy" decoding="async" style="display:block;width:100%;height:auto" />
  <figcaption style="margin-top:12px;font-size:14px;line-height:1.5">In this held-out example, familiar cardboard routes automatically; the uncertain wrapper above stays held for review.</figcaption>
</figure>
<section class="co-route" aria-labelledby="co-route-title">
  <div class="co-route__copy">
    <h2 id="co-route-title">Collector route walkthrough</h2>
    <p>Example route and timings from the recorded walkthrough.</p>
    <details class="co-route__recording">
      <summary>Watch the collector route</summary>
      <video controls muted playsinline preload="none" width="1920" height="972"
        poster="{{ site.baseurl }}/assets/img/collectio/video/c13-collector-flow-poster.jpg"
        src="{{ site.baseurl }}/assets/img/collectio/video/c13-collector-flow.mp4"
        aria-label="Silent collector route walkthrough">
        <a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/c13-collector-flow.mp4">Open the collector pickup walkthrough</a>
      </video>
    </details>
  </div>
  <img src="{{ site.baseurl }}/assets/img/collectio/video/collector-route-walkthrough.webp"
    width="410" height="850" alt="A collector route walkthrough showing a locked pickup route and a Start the run button." decoding="async" />
</section>

<script>
  (() => {
    const recording = document.querySelector(".co-route__recording");
    recording.addEventListener("toggle", () => {
      if (!recording.open) recording.querySelector("video").pause();
    });
  })();
</script>
</article>
<details class="co-archive" id="collectio-originals"><summary>Original app, research and prototype recordings</summary><div class="co-originals proj-body">

<div class="cs-section"><span class="cs-section-label">The problem</span></div>

<div class="cs-bleed ph-hide"><img width="2400" height="1350" src="{{ site.baseurl }}/assets/img/collectio/deck/c3-no-data.webp" alt="For the last five years, no segregation data from the 191 villages was shown to the government" loading="lazy" decoding="async" /></div>
<div class="ph-only"><img width="900" height="844" src="{{ site.baseurl }}/assets/img/collectio/deck/c3-phone.webp" alt="" loading="lazy" decoding="async" /><p>For the last 5 years, no segregation data from the 191 village wards was shown to the government.</p></div>

<div class="cs-section"><span class="cs-section-label">Research</span></div>

<p class="cube-cap cube-cap--above"><em>Clinton Vaz runs vRecycle, a waste collector in Goa. We spoke about what collection actually looks like on the ground.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><img width="2308" height="1562" src="{{ site.baseurl }}/assets/img/collectio/deck/c5-interviews.webp" alt="A call with Clinton Vaz, and the podcast and press coverage of his work at vRecycle" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><video  muted  playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/founder-interview-poster.jpg" controls><source data-src="{{ site.baseurl }}/assets/img/collectio/video/founder-interview.mp4" type="video/mp4" /></video>
<a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/founder-interview.mp4">Open the vRecycle founder interview</a></div>
</div>
<div class="cs-section"><span class="cs-section-label">The product</span></div>

<p class="cube-cap cube-cap--above"><em>A six category classifier, 95,006 parameters, trained from scratch in PyTorch on TrashNet.</em></p>
<div class="cs-bleed"><video  muted  playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c16-live-belt-poster.jpg" controls><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c16-live-belt.mp4" type="video/mp4" /></video>
<a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/c16-live-belt.mp4">Open the original classifier recording</a></div>

<p class="cube-cap cube-cap--above"><em>Same model on a conveyor. This footage is concept footage generated for the prototype, because studio photographs are not what a truck sees.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><video  muted  playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c17-1-belt-scan-poster.jpg" controls><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c17-1-belt-scan.mp4" type="video/mp4" /></video>
<a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/c17-1-belt-scan.mp4">Open the conveyor scan recording</a></div>
  <div class="cs-grid-item"><video  muted  playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c17-2-network-learned-poster.jpg" controls><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c17-2-network-learned.mp4" type="video/mp4" /></video>
<a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/c17-2-network-learned.mp4">Open the network feature recording</a></div>
</div>
<p class="cube-cap cube-cap--above ph-hide">Accuracy figures below are offline tests on labeled object crops. The generated conveyor footage above has no ground truth and was not scored.</p>
{% include collectio_results.html %}
<div class="cs-bleed ph-hide co-results-board"><img width="2400" height="1141" src="{{ site.baseurl }}/assets/img/collectio/deck/c20-matrix-panel.webp" alt="Original results board: 72.1% on held-out photos, 29% on raw crops offline, and 57.6% on reframed held-out objects offline" loading="lazy" decoding="async" /></div>
<p class="cube-cap cube-cap--above ph-hide">Historical concept board. Its “9 in 10 caught” line was a prototype proposition, not a measured human-review capture rate.</p>
{% include portfolio_release/collectio-controller.html %}

<p class="cube-cap cube-cap--above"><em>Below 55% confidence it stops guessing and asks a person.</em></p>
<div class="cs-bleed"><video  muted  playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c21-live-held-poster.jpg" controls><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c21-live-held.mp4" type="video/mp4" /></video>
<a class="co-recording-link" href="{{ site.baseurl }}/assets/img/collectio/video/c21-live-held.mp4">Open the low-confidence hold recording</a></div>

<p class="cube-cap cube-cap--above"><em>The brand, on the street: bins, a kiosk, a truck.</em></p>
<div class="cs-grid-3">
  <div class="cs-grid-item"><img width="2099" height="1430" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-1-bins.webp" alt="Four Collectio bins, red glass yellow blue for plastic glass cans and paper" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="954" height="1348" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-2-kiosk.webp" alt="A man feeding a bottle into a Collectio recycling kiosk" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1688" height="1350" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-3-truck.webp" alt="A Collectio branded collection truck" loading="lazy" decoding="async" /></div>
</div>

<div class="ph-only ph-quotes">
  <blockquote>This app can help bridge the gap between the panchayats and government.<cite>Clinton V., Goan collector</cite></blockquote>
  <blockquote>This app has potential to make real change in Goa, hopefully remove us as the leaders in waste generation in India<cite>Nicholas, GWMC rep</cite></blockquote>
</div>
<div class="cs-bleed"><picture><source media="(max-width: 760px)" width="1029" height="1818" srcset="{{ site.baseurl }}/assets/img/collectio/deck/c24-feedback-phone.webp" /><img width="2000" height="1098" src="{{ site.baseurl }}/assets/img/collectio/deck/c24-feedback.webp" alt="Collectio feedback: pull quotes from Clinton Vaz of vRecycle and Nicholas of GWMC, and twelve raw notes from both" loading="lazy" decoding="async" /></picture></div>

<style>
  /* Reserve the feedback board's real shape before it loads, so the page does not jump at the end. */
  .cs-bleed picture {
    display: block;
  }
  .cs-bleed picture img {
    width: 100%;
    height: auto;
    aspect-ratio: 2000 / 1098;
  }
  @media (max-width: 760px) {
    .cs-bleed picture img {
      aspect-ratio: 1029 / 1818;
    }
  }
</style>

</div></details>
<script src="{{ site.baseurl }}/assets/js/collectio-archive.js" defer></script>
