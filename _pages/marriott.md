---
layout: project
pillar: product
permalink: /marriott/
why: "A front desk associate has no time to hunt across screens mid shift, so the whole day sits on one."
project_title: Marriott
proj_num: "09"
tagline: >
  Marriott staff ran daily hotel operations across a scatter of disconnected tools. Working with Deloitte Digital, I designed SPOG, a Single Pane of Glass, an end to end employee application that unifies operations across every Marriott Bonvoy property. One place for a front desk associate to see the day at a glance, arrivals and departures, room occupancy, open cases and events, and to run loyalty enrolment, reservations and requests without ever leaving the screen.
category: Enterprise UX · Design Systems
year: 2023
hero_bg: "radial-gradient(ellipse at 50% 30%, #1c1a17 0%, #100e0c 50%, #050403 100%)"
hero_image: "assets/img/marriott/cover.webp"
hero_mode: artifact
og_image: "assets/img/og/marriott.jpg"
refl_bg: "assets/img/marriott/09-desktop.webp"
meta:
  - label: Role
    value: Product Designer
  - label: Partner
    value: Deloitte Digital
  - label: Client
    value: Marriott International
  - label: Scope
    value: End to end employee app
  - label: Year
    value: "2023"
highlights:
  - value: "9,000+"
    label: properties in scope
  - value: "1 pane"
    label: for the whole shift
  - value: "17%"
    label: lift in employee usage and customer satisfaction
quick_read: >
  I designed SPOG, a single pane of glass employee application that unified daily operations, reservations and loyalty enrolment across 9,000+ Marriott properties. The shipped system increased employee usage and customer satisfaction by 17%.
cover_summary: One staff dashboard across 9,000+ Marriott properties, with a 17% lift in employee usage and customer satisfaction.
reflection: >
  The hardest trade was colour. Warm neutrals and one gold let an alert feel like an alert, but they give up quick colour coding, so shape, weight and position have to carry the meaning.
decisions:
  - title: "The shift on one screen"
    short: "Arrivals, rooms and cases sit on a single overview."
    cost: "Secondary metrics moved into detail views."
    choice: "Built one dashboard that reads in a glance, not a wall of dashboards"
    why: >
      An associate does not have time to hunt across screens mid shift. We put the whole day on one overview, arrivals and departures, occupancy, room status, cases and events, with a strict visual hierarchy so the most time sensitive numbers read first and detail waits one tap away.
    tradeoff: >
      Several secondary metrics moved into detail views so the overview could prioritize the live shift.
  - title: "One accent, real alerts"
    short: "Warm neutrals and one gold, so urgent states stand out."
    cost: "Less colour coding, so shape and position carry meaning."
    choice: "Used a warm neutral system with one accent for dense operational data"
    why: >
      Operational data is unforgiving, and colour used carelessly turns a dashboard into noise. We held to a warm neutral base with one gold accent and reserved stronger colour only for states that need attention, so an alert actually feels like an alert.
    tradeoff: >
      A restrained palette gives up some quick visual coding. We made up for it with shape, weight and position so meaning still comes through without leaning on colour.
  - title: "Guided loyalty sign up"
    short: "Associates can enrol a guest while talking to them."
    cost: "Fewer shortcuts for rare edge cases."
    choice: "Designed loyalty enrolment as a guided, glanceable flow"
    why: >
      Enrolling a guest into Bonvoy at the desk had to be fast and hard to get wrong. We built a membership card carousel and a guided enrolment with clear tiers and benefits, so an associate can move a guest through it while talking to them.
    tradeoff: >
      A guided flow is less flexible than a raw form. For the rare edge case an associate has fewer shortcuts, but the common path is far faster and less error prone.
next_project:
  title: "Collectio"
  url: /collectio/
  desc: A waste system that holds uncertain sorting calls instead of guessing.
---

<div class="cs-section">
  <h2 class="cs-section-label">The problem</h2>
</div>

<p class="cube-cap cube-cap--above">Marriott staff ran daily hotel operations across a scatter of disconnected tools.</p>

<div class="cs-section">
  <h2 class="cs-section-label">The dashboard</h2>
</div>

<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="466" height="1435" srcset="{{ site.baseurl }}/assets/img/marriott/00-spog-phone.webp" /><img width="1440" height="708" src="{{ site.baseurl }}/assets/img/marriott/00-spog-v2.webp" alt="Marriott Bonvoy SPOG: a whole shift in one place, read the day, watch what needs attention, help the guest" loading="lazy" decoding="async" /></picture></div>

<p class="cube-cap cube-cap--above">One screen for the whole shift, recorded from the product.</p>

<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight-poster.jpg" aria-label="The dashboard, screen recorded"><source data-src="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight.mp4" type="video/mp4" /></video></div>

<div class="cs-grid cs-grid--fit cs-stack">
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/04-overview-poster.jpg" aria-label="Operational overview metrics"><source data-src="{{ site.baseurl }}/assets/img/marriott/04-overview.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/05-flow-poster.jpg" aria-label="Peak reservation flow and cases"><source data-src="{{ site.baseurl }}/assets/img/marriott/05-flow.mp4" type="video/mp4" /></video></div>
</div>

<p class="cube-cap cube-cap--above">Every element on it was mapped to a requirement.</p>

{% include cs_board.html src="assets/img/marriott/03-spec.webp" w="1535" h="2000" bg="#eaeaea"
  alt="Annotated dashboard specification"
  views="Arrivals and departures:138,420,690,400|Rooms:138,850,690,300|Cases:590,1030,240,400|Interactions:1010,1140,525,820" %}

<p class="cube-cap cube-cap--above">Notifications, from the banner to every state in the panel.</p>

{% include cs_board.html src="assets/img/marriott/10-notifspec.webp" w="2000" h="1929" bg="#1c1c1c"
  alt="Annotated notifications specification: banner, bell icon, panel states, key functionality and user interaction"
  views="Banners:40,200,690,500|Banner rules:775,140,1180,570|Panel:365,835,605,960|Panel behaviour:1010,898,920,920" %}

<div class="cs-section">
  <h2 class="cs-section-label">Enrolment</h2>
</div>

<p class="cube-cap cube-cap--above">Loyalty enrolment, without leaving the desk.</p>

<div class="cs-grid cs-grid--fit cs-stack">
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/06-enroll-poster.jpg" aria-label="Bonvoy loyalty enrolment carousel"><source data-src="{{ site.baseurl }}/assets/img/marriott/06-enroll.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/08-enrollmodal-poster.jpg" aria-label="Enroll new member modal"><source data-src="{{ site.baseurl }}/assets/img/marriott/08-enrollmodal.mp4" type="video/mp4" /></video></div>
</div>

{% include cs_board.html src="assets/img/marriott/07-enrollspec.webp" w="1999" h="1186" bg="#161616"
  alt="Loyalty enrolment key functionality"
  views="Cards and tabs:330,250,1060,420|Benefits and sign up:330,620,1060,430|Notes:1475,150,480,920" %}

<div class="cs-section">
  <h2 class="cs-section-label">Outcome</h2>
</div>

<p class="cube-cap cube-cap--above">Employee usage and customer satisfaction rose 17%.</p>

<p class="cube-cap cube-cap--above">The same system scales from a tablet at the desk to a browser in the back office.</p>

<div class="cs-bleed" data-zoom><img width="1146" height="672" src="{{ site.baseurl }}/assets/img/marriott/12-responsive-v2.webp" alt="The dashboard's responsive states, tablet through desktop, with the notifications panel open" loading="lazy" decoding="async" /></div>
