---
layout: project
release_body: true
release_class: ent-candidate
release_css: enterprise-ux-release.css
pillar: product
permalink: /enterprise-ux/
why: "People use enterprise tools to get through a shift or a decision, so each of these three starts from the one thing the user has to do next."
project_title: Enterprise UX, before AI
proj_num: "10"
tagline: >
  Three enterprise products from my Deloitte Digital years, designed before AI: a hotel operations dashboard for Marriott, a care finder for M Health Fairview, and a pricing portal for Pizza Hut and Arby's.
category: Enterprise UX · Dashboards
year: 2023
hero_bg: "radial-gradient(ellipse at 50% 30%, #1c1a17 0%, #100e0c 50%, #050403 100%)"
hero_image: "assets/img/marriott/cover.webp"
hero_mode: artifact
opening_layout: split
og_image: "assets/img/og/marriott.jpg"
refl_bg: "assets/img/marriott/09-desktop.webp"
meta:
  - label: Role
    value: Product Designer
  - label: Partner
    value: Deloitte Digital
  - label: Clients
    value: Marriott, M Health Fairview, Pizza Hut, Arby's
  - label: Scope
    value: Dashboards, flows, design systems
  - label: Year
    value: "2023 to 2024"
quick_read: >
  Three dense enterprise products, one habit: find the single thing the user has to do next, put it first, and let everything else wait one click away.
cover_summary: Hotel staff see their shift, patients find care, and franchise owners compare pricing results.
reflection: >
  Enterprise work taught me to design for people who are in the middle of something. The dashboard, the care finder and the pricing portal all got better when I cut what was on the first screen, not when I added to it.
decisions:
  - title: "One screen for the shift"
    short: "Marriott: arrivals, rooms and cases on one overview."
    cost: "Secondary metrics moved into detail views."
    choice: "Built one dashboard that reads at a glance"
    why: >
      A front desk associate has no time to hunt across screens mid shift, so the overview carries the live numbers first and everything else sits a click away.
    tradeoff: >
      Several secondary metrics moved into detail views so the overview could stay about the current shift.
  - title: "Ask urgency first"
    short: "Fairview: a stressed patient answers one question, how soon."
    cost: "Fewer options visible at once."
    choice: "Organised Get Care around how soon someone needs care"
    why: >
      Someone looking for care is often stressed. Starting with urgency and showing the next action on the first screen kept the page from asking for more than the person could give.
    tradeoff: >
      Putting urgency first adds a step for people who already know which care service they want.
  - title: "Estimated against actual"
    short: "Pricing portal: every recommendation is checked afterwards."
    cost: "More data on a screen that was already dense."
    choice: "Showed estimated and actual impact side by side, by tier"
    why: >
      A franchise owner is asked to trust a price recommendation. Performance reports show the estimated range next to what actually happened for sales, gross margin and transaction count, so the next recommendation is easier to judge.
    tradeoff: >
      Putting both numbers side by side asks more of the reader, so the tier table sits below the three charts and stays secondary.
next_project:
  title: "Collectio"
  url: /collectio/
  desc: Who sorts a wrapper the model can’t identify?
---

<div class="ent-opening">
  <section class="project-brief" id="case-overview" aria-label="Project overview"><div class="project-brief__inner">
    <h1 class="project-brief__title ent-line">Next action first.</h1>
    <p class="ent-domains">Hotel operations · Care · Pricing</p>
    <dl class="ent-meta case-facts case-facts--wide" aria-label="Project facts"><div><dt>Role</dt><dd>Product designer</dd></div><div><dt>Partner</dt><dd>Deloitte Digital</dd></div><div><dt>Period</dt><dd>2023 to 2024</dd></div></dl>
  </div></section>
  <header class="proj-hero ent-cover"><img class="hero-video" src="{{ site.baseurl }}/assets/img/marriott/cover.webp" srcset="{{ site.baseurl }}/assets/img/marriott/cover-480.webp 480w, {{ site.baseurl }}/assets/img/marriott/cover-900.webp 900w, {{ site.baseurl }}/assets/img/marriott/cover.webp 1536w" sizes="(max-width: 600px) calc(100vw - 48px), (min-width: 1000px) 62vw, 60vw" width="1536" height="1024" alt="Marriott dashboard in use at the front desk" loading="eager" fetchpriority="high" decoding="async"></header>
</div>
<div class="case-story"><div class="proj-body" id="case-archive">
<style>
  .ent-proof { min-inline-size: 0; max-inline-size: 880px; margin: 0 0 20px; padding: 0; border: 0; color: var(--ink); }
  .ent-proof legend { position: absolute; inline-size: 1px; block-size: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .ent-proof__pick {
    position: absolute; inline-size: 1px; block-size: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
  .ent-proof__choices { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; border-bottom: 1px solid var(--cs-rule); }
  .ent-proof__choices label {
    box-sizing: border-box; min-block-size: 44px; padding: 7px 4px; display: grid; place-items: center;
    text-align: center; font: 500 14px/1.25 var(--font-body); cursor: pointer;
    border: 0; border-bottom: 2px solid transparent; color: var(--ink);
  }
  #ent-proof-shift:checked ~ .ent-proof__choices [for="ent-proof-shift"],
  #ent-proof-care:checked ~ .ent-proof__choices [for="ent-proof-care"],
  #ent-proof-pricing:checked ~ .ent-proof__choices [for="ent-proof-pricing"] {
    border-bottom-color: currentColor;
  }
  #ent-proof-shift:focus-visible ~ .ent-proof__choices [for="ent-proof-shift"],
  #ent-proof-care:focus-visible ~ .ent-proof__choices [for="ent-proof-care"],
  #ent-proof-pricing:focus-visible ~ .ent-proof__choices [for="ent-proof-pricing"] {
    outline: 2px solid currentColor; outline-offset: 2px; position: relative; z-index: 1;
  }
  .ent-proof__panel { display: none; margin: 0; }
  #ent-proof-shift:checked ~ .ent-proof__panels #ent-proof-panel-shift,
  #ent-proof-care:checked ~ .ent-proof__panels #ent-proof-panel-care,
  #ent-proof-pricing:checked ~ .ent-proof__panels #ent-proof-panel-pricing { display: grid; grid-template-columns: var(--proof-columns, minmax(0, 1fr)); }
  .ent-proof__source { display: block; color: var(--ink); text-decoration: none; }
  .ent-proof__source .ent-proof__action, .ent-proof__case {
    display: inline-flex; align-items: center; min-height: 44px; text-underline-offset: 4px; text-decoration: underline; color: var(--ink);
    font: 400 14px/1.4 var(--font-body);
  }
  /* Keep the image and its action one link. The case link shares the action row. */
  @supports (grid-template-columns: subgrid) {
    .ent-proof__panel:has(.ent-proof__case) { --proof-columns: minmax(0, 1fr) auto; column-gap: 12px; }
    .ent-proof__caption { grid-column: 1 / -1; }
    .ent-proof__source { display: grid; grid-area: 2 / 1 / 4 / -1; grid-template-columns: subgrid; grid-template-rows: subgrid; }
    .ent-proof__media { grid-column: 1 / -1; }
    .ent-proof__case { grid-area: 3 / 2; z-index: 1; }
  }
  .ent-proof__caption { margin: 12px 0; max-width: 62ch; font: 400 16px/1.45 var(--font-body); }
  .ent-proof__media {
    box-sizing: border-box; display: grid; place-items: center; overflow: hidden; grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    block-size: clamp(192px, 57vw, 350px); border: 1px solid var(--cs-rule);
  }
  .ent-proof__media img {
    box-sizing: border-box; display: block; width: auto; height: auto; max-width: 100%; max-height: 100%;
    object-fit: contain; grid-area: 1 / 1;
  }
  .ent-proof__panel:not(#ent-proof-panel-shift) .ent-proof__media { display: block; block-size: auto; }
  .ent-proof__panel:not(#ent-proof-panel-shift) .ent-proof__media img {
    width: 100%; height: auto; max-height: none;
  }
  .ent-proof__media picture { display: block; }
  /* The full boards remain linked. On phones show the redesigned care
     screen and the two complete financial charts from the original report. */
  @media (max-width: 600px) {
    .ent-proof__media:has(picture) { position: relative; overflow: clip; }
    .ent-proof__media picture { position: absolute; }
    #ent-proof-panel-care .ent-proof__media { aspect-ratio: 390 / 282; }
    #ent-proof-panel-care picture { width: 100%; left: 0; top: -131%; }
    #ent-proof-panel-pricing .ent-proof__media { aspect-ratio: 710 / 412; }
    #ent-proof-panel-pricing picture { width: 202.82%; left: -47.6%; top: -74.3%; }
  }
</style>
<section class="ent-first" id="ent-marriott" tabindex="-1" aria-label="Enterprise design decisions" style="scroll-margin-top:24px">
  <fieldset class="ent-proof">
    <legend>What do you need to do?</legend>
    <input class="ent-proof__pick" type="radio" name="ent-proof-task" id="ent-proof-shift" aria-controls="ent-proof-panel-shift" aria-describedby="ent-proof-caption-shift" checked>
    <input class="ent-proof__pick" type="radio" name="ent-proof-task" id="ent-proof-care" aria-controls="ent-proof-panel-care" aria-describedby="ent-proof-caption-care">
    <input class="ent-proof__pick" type="radio" name="ent-proof-task" id="ent-proof-pricing" aria-controls="ent-proof-panel-pricing" aria-describedby="ent-proof-caption-pricing">
    <div class="ent-proof__choices">
      <label for="ent-proof-shift">Assign a room</label>
      <label for="ent-proof-care">Find care</label>
      <label for="ent-proof-pricing">Review pricing</label>
    </div>
    <div class="ent-proof__panels">
      <figure class="ent-proof__panel" id="ent-proof-panel-shift">
        <figcaption class="ent-proof__caption" id="ent-proof-caption-shift"><strong>Marriott.</strong> See which arrivals still need a room.</figcaption>
        <a class="ent-proof__source" href="{{ site.baseurl }}/assets/img/marriott/arrivals-assignment-proof.webp"><span class="ent-proof__media"><img width="327" height="321" src="{{ site.baseurl }}/assets/img/marriott/arrivals-assignment-proof.webp" alt="37 remaining arrivals, one room needing assignment" loading="lazy" decoding="async"></span><span class="ent-proof__action">Open overview</span></a>
        <a class="ent-proof__case" href="{{ site.baseurl }}/marriott/">Marriott case study</a>
      </figure>
      <figure class="ent-proof__panel" id="ent-proof-panel-care">
        <figcaption class="ent-proof__caption" id="ent-proof-caption-care"><strong>M Health Fairview.</strong> Get care today or schedule a visit.</figcaption>
        <a class="ent-proof__source" href="{{ site.baseurl }}/assets/img/fairview/08-getcare-fixed.webp"><span class="ent-proof__media"><picture><source media="(max-width: 600px)" srcset="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-phone.webp" width="665" height="1363"><img width="1500" height="844" src="{{ site.baseurl }}/assets/img/fairview/08-getcare-fixed.webp" alt="Get Care Today and Schedule Your Care" loading="lazy" decoding="async"></picture></span><span class="ent-proof__action">Open full board</span></a>
        <a class="ent-proof__case" href="{{ site.baseurl }}/m-health-fairview/">Fairview case study</a>
      </figure>
      <figure class="ent-proof__panel" id="ent-proof-panel-pricing">
        <figcaption class="ent-proof__caption" id="ent-proof-caption-pricing"><strong>Pizza Hut.</strong> Estimated and actual changes in sales and gross margin. Sample data.</figcaption>
        <a class="ent-proof__source" href="{{ site.baseurl }}/assets/img/yum/pizza-performance.webp"><span class="ent-proof__media"><picture><img width="1440" height="1055" src="{{ site.baseurl }}/assets/img/yum/pizza-performance.webp" alt="Estimated and actual sales, margin and transactions compared" loading="lazy" decoding="async"></picture></span><span class="ent-proof__action">Open full Pizza Hut report</span></a>
      </figure>
    </div>
  </fieldset>
</section>
<details class="ent-context" style="display:block;margin:16px 0 32px"><summary style="min-height:44px;padding:12px 0;cursor:pointer">Marriott dashboard and front desk view</summary><div class="cs-bleed" data-zoom><img width="1200" height="947" src="{{ site.baseurl }}/assets/img/marriott/09-desktop.webp" alt="The Marriott operations dashboard on a desktop" loading="lazy" decoding="async"></div><div class="cs-bleed" data-zoom><img src="{{ site.baseurl }}/assets/img/marriott/cover.webp" alt="Marriott dashboard in use at the front desk" loading="lazy" decoding="async"></div></details>
<div class="cs-bleed" data-zoom><img width="1146" height="672" src="{{ site.baseurl }}/assets/img/marriott/12-responsive-v2.webp" alt="The dashboard's responsive states from tablet to desktop" loading="lazy" decoding="async" /></div>
<div class="cs-section" id="ent-fairview">
  <h2 class="cs-section-label">M Health Fairview</h2>
</div>

<p class="cube-cap cube-cap--above">From wireframes through build QA, I shaped Get Care around how soon someone needs care.</p>
<div class="cs-bleed" data-zoom><img width="1500" height="844" src="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-fixed.webp" alt="The original before-and-after board showing same-day and scheduled-care entry points" loading="lazy" decoding="async" /></div>
<div class="cs-bleed" data-zoom><img width="1500" height="844" src="{{ site.baseurl }}/assets/img/fairview/08-getcare-fixed.webp" alt="The redesigned Get Care page" loading="lazy" decoding="async" /></div>
<p class="cube-cap cube-cap--above"><a href="{{ site.baseurl }}/m-health-fairview/">M Health Fairview case study</a></p>

<div class="cs-section" id="ent-pricing">
  <h2 class="cs-section-label">Pizza Hut and Arby's</h2>
</div>

<p class="cube-cap cube-cap--above">The pricing report places estimated and actual sales, gross margin and transaction impact side by side. Screen names and addresses are sample data.</p>
<div class="cs-bleed" data-zoom><img width="1440" height="1055" src="{{ site.baseurl }}/assets/img/yum/pizza-performance.webp" alt="Pricing performance, estimated against actual" loading="lazy" decoding="async" /></div>
<div class="cs-bleed" data-zoom><img width="1440" height="895" src="{{ site.baseurl }}/assets/img/yum/pizza-dashboard.webp" alt="The Pizza Hut pricing portal dashboard with a tier breakdown open" loading="lazy" decoding="async" /></div>
<p class="cube-cap cube-cap--above"><em>Pending and past recommendations, each past report exportable two ways.</em></p>
<div class="cs-bleed" data-zoom><img width="1440" height="990" src="{{ site.baseurl }}/assets/img/yum/pizza-recommendations.webp" alt="Pricing recommendations, pending and past" loading="lazy" decoding="async" /></div>
<p class="cube-cap cube-cap--above"><em>Pick at least one of your own restaurants, then up to two more, and compare.</em></p>
<div class="cs-bleed" data-zoom><img width="1440" height="752" src="{{ site.baseurl }}/assets/img/yum/pizza-competitor.webp" alt="Competitor pricing, selecting restaurants on a map" loading="lazy" decoding="async" /></div>
<div class="cs-bleed" data-zoom><img width="1280" height="930" src="{{ site.baseurl }}/assets/img/yum/arbys-competitor.webp" alt="The same flow, rebuilt for Arby's with a map and three restaurant cards" loading="lazy" decoding="async" /></div>

</div></div>
