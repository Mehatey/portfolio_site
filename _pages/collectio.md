---
layout: project
permalink: /collectio/
why: "I designed it around where the classifier fails, so each part only claims what it can actually know."
project_title: Collectio
proj_num: "17"
tagline: A municipal waste system for Panaji, Goa, designed around where its classifier fails rather than where it works. The truck delivers a weight. The belt says what was in it. The ward sees both. Each part only claims what it can actually know.
quick_read: >
  A municipal waste system for Panaji: a driver's route, a sorting camera running a network I trained from scratch, and a ward queue that holds what the model cannot vouch for.
cover_summary: "A Panaji waste system that holds uncertain sorting decisions instead of guessing."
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
    value: "2019 to 2026"
highlights:
  - value: "72.1%"
    label: in the lab, on unseen photographs
  - value: "29%"
    label: on a raw crop off a real belt
  - value: "0"
    label: wrong dispatches, 8 of 23 held
decisions:
  - title: "Hold it when unsure"
    short: "Unfamiliar or low confidence items go to a person."
    cost: "8 of 23 dispatches were held instead of auto sorted."
    choice: "Built the belt around abstention instead of a classifier that always answers"
    why: >
      72% is not a good number. A softmax always answers; the product should not. Before anything is sent, the belt asks two more questions, have you seen this before and how sure are you, and fails either one to a person.
    tradeoff: >
      That is why 8 of 23 real dispatches got held for a person instead of auto-sorted. Zero wrong dispatches came from being conservative, not from the model being good.
  - title: "Say what 72% doesn't prove"
    short: "The belt footage was generated. Real belts bring dirt and glare."
    cost: "29% on a real belt crop is still unsolved."
    choice: "Named what the lab number does not prove, instead of presenting 72% as production-ready"
    why: >
      The belt footage used for tracking and classification is generated reference footage. It is real in what it tests, but a real camera brings dirt, glare, and overlap the training set never saw.
    tradeoff: >
      That gap is why the next version has to start with the belt, not the lab. The 29% on a raw crop off a real belt is the number that matters more, and it is the one still unresolved.
reflection: >
  72% is not a good number. That is why the product is built around abstention. A softmax always answers. The product should not. Before anything is sent, the belt asks two more questions, have you seen this before and how sure are you, and fails either one to a person.

  What is still wrong is named openly. The belt footage is generated reference footage; the tracking and every classification on it are real, but a real camera will bring dirt, glare and overlap the training set never saw. The next version starts with the belt, not the lab.
refl_bg: "assets/img/collectio/flow-fail.webp"
next_project:
  title: "Obin"
  url: /obin/
  desc: An agent writes the memo. A person checks the numbers.
---

<div class="cs-section"><span class="cs-section-label">The problem</span></div>

<div class="cs-bleed"><img width="2400" height="1350" src="{{ site.baseurl }}/assets/img/collectio/deck/c1-why-waste.webp" alt="Why I chose waste: India generates 62 million tonnes a year, half of it dumped into landfill sites" loading="lazy" decoding="async" /></div>
<div class="cs-bleed"><img width="2400" height="1350" src="{{ site.baseurl }}/assets/img/collectio/deck/c3-no-data.webp" alt="For the last five years, no segregation data from the 191 villages was shown to the government" loading="lazy" decoding="async" /></div>

<div class="cs-section"><span class="cs-section-label">Research</span></div>

<p class="cube-cap cube-cap--above"><em>Clinton Vaz runs vRecycle, a waste collector in Goa. We spoke about what collection actually looks like on the ground.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><img width="2308" height="1562" src="{{ site.baseurl }}/assets/img/collectio/deck/c5-interviews.webp" alt="A call with Clinton Vaz, and the podcast and press coverage of his work at vRecycle" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/founder-interview-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/founder-interview.mp4" type="video/mp4" /></video></div>
</div>
<div class="cs-bleed"><img width="2400" height="1319" src="{{ site.baseurl }}/assets/img/collectio/deck/c7-matrix.webp" alt="Feature, benefit and action mapped for GWMC, collectors and segregators" loading="lazy" decoding="async" /></div>

<div class="cs-section"><span class="cs-section-label">The product</span></div>

<div class="cs-bleed"><img width="2400" height="1163" src="{{ site.baseurl }}/assets/img/collectio/deck/c8-ia.webp" alt="The information architecture: how GWMC, collectors, segregators and the waste stream connect" loading="lazy" decoding="async" /></div>

<p class="cube-cap cube-cap--above"><em>The collector's day: confirm a pickup, report an issue, weigh the load, sign off. Nothing typed twice.</em></p>
<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c13-collector-flow-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c13-collector-flow.mp4" type="video/mp4" /></video></div>
<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c15-ward-assign-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c15-ward-assign.mp4" type="video/mp4" /></video></div>

<p class="cube-cap cube-cap--above"><em>A six category classifier, 95,006 parameters, trained from scratch in PyTorch on TrashNet.</em></p>
<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c16-live-belt-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c16-live-belt.mp4" type="video/mp4" /></video></div>

<p class="cube-cap cube-cap--above"><em>Same model, real conveyor footage. Studio photographs are not what a truck sees.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c17-1-belt-scan-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c17-1-belt-scan.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c17-2-network-learned-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c17-2-network-learned.mp4" type="video/mp4" /></video></div>
</div>
<div class="cs-bleed"><img width="2400" height="1141" src="{{ site.baseurl }}/assets/img/collectio/deck/c20-matrix-panel.webp" alt="The confusion matrix, the drop from lab to belt, what the model was never taught, and what shipping it costs" loading="lazy" decoding="async" /></div>

<p class="cube-cap cube-cap--above"><em>Below 55% confidence it stops guessing and asks a person.</em></p>
<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/collectio/video/c21-live-held-poster.jpg"><source data-src="{{ site.baseurl }}/assets/img/collectio/video/c21-live-held.mp4" type="video/mp4" /></video></div>

<p class="cube-cap cube-cap--above"><em>The brand, on the street: bins, a kiosk, a truck.</em></p>
<div class="cs-grid-3">
  <div class="cs-grid-item"><img width="2099" height="1430" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-1-bins.webp" alt="Four Collectio bins, red glass yellow blue for plastic glass cans and paper" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="954" height="1348" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-2-kiosk.webp" alt="A man feeding a bottle into a Collectio recycling kiosk" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1688" height="1350" src="{{ site.baseurl }}/assets/img/collectio/deck/c23-3-truck.webp" alt="A Collectio branded collection truck" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed"><img width="2000" height="1098" src="{{ site.baseurl }}/assets/img/collectio/deck/c24-feedback.webp" alt="Collectio feedback: pull quotes from Clinton Vaz of vRecycle and Nicholas of GWMC, and twelve raw notes from both" loading="lazy" decoding="async" /></div>
