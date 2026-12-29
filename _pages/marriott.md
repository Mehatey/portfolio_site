---
layout: project
pillar: product
permalink: /marriott/
why: "A front desk associate has no time to hunt across screens mid shift, so the whole day sits on one."
project_title: Marriott
proj_num: "09"
tagline: >
  Marriott staff ran daily hotel operations across disconnected tools. Working with Deloitte Digital, I designed SPOG, a Single Pane of Glass employee application. One place for a front desk associate to see the day at a glance, arrivals and departures, room occupancy, open cases and events, and to run loyalty enrolment, reservations and requests without leaving the screen.
category: Enterprise UX · Design Systems
year: 2023
hero_bg: "radial-gradient(ellipse at 50% 30%, #1c1a17 0%, #100e0c 50%, #050403 100%)"
hero_image: "assets/img/marriott/cover.webp"
hero_size: [1536, 1024]
opening_layout: paired
hero_mode: artifact
og_image: "assets/img/og/marriott.jpg"
refl_bg: "assets/img/marriott/09-desktop.webp"
meta:
  - label: Role
    value: Product designer
  - label: Partner
    value: Deloitte Digital
  - label: Client
    value: Marriott International
  - label: Scope
    value: End to end employee app
  - label: Year
    value: "2023"
highlights:
  - value: "1"
    label: staff dashboard
  - value: "1 pane"
    label: for the whole shift
quick_read: >
  I designed SPOG, a single pane of glass employee application for daily operations, reservations and loyalty enrolment.
cover_summary: "I designed one view of arrivals, rooms and guest requests for the front desk."
reflection: >
  I saved strong colors for urgent alerts. That left the rest of the dashboard with one gold accent, so position and type weight had to tell staff where to look first.
next_project:
  title: "Collectio"
  url: /collectio/
  desc: Who sorts a wrapper the model can’t identify?
---

<div class="cs-section">
  <h2 class="cs-section-label">Front desk dashboard</h2>
</div>

<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="466" height="1435" srcset="{{ site.baseurl }}/assets/img/marriott/00-spog-phone.webp" /><img width="1440" height="708" src="{{ site.baseurl }}/assets/img/marriott/00-spog-v2.webp" alt="Marriott Bonvoy SPOG: a whole shift in one place, read the day, watch what needs attention, help the guest" loading="lazy" decoding="async" /></picture></div>

<div class="cs-section">
  <h2 class="cs-section-label">What stays in view</h2>
</div>

<p class="cube-cap cube-cap--above" id="case-decisions">Staff had to switch tools during a shift. I kept room status beside arrivals and moved secondary metrics into detail views.</p>

<div class="cs-bleed"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight-poster.jpg" aria-label="The dashboard, screen recorded"><source data-src="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight.mp4" type="video/mp4" /></video></div>

<div class="cs-grid cs-grid--fit cs-stack">
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/04-overview-poster.jpg" aria-label="Operational overview metrics"><source data-src="{{ site.baseurl }}/assets/img/marriott/04-overview.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/05-flow-poster.jpg" aria-label="Peak reservation flow and cases"><source data-src="{{ site.baseurl }}/assets/img/marriott/05-flow.mp4" type="video/mp4" /></video></div>
</div>

<p class="cube-cap cube-cap--above">The handoff board maps each control to a requirement.</p>

{% include cs_board.html src="assets/img/marriott/03-spec.webp" w="1535" h="2000" bg="#eaeaea"
  alt="Annotated dashboard specification"
  views="Arrivals and departures:138,420,690,400|Rooms:138,850,690,300|Cases:590,1030,240,400|Interactions:1010,1140,525,820" %}

<p class="cube-cap cube-cap--above">The notification spec shows when a banner appears and what staff can review in the panel.</p>

{% include cs_board.html src="assets/img/marriott/10-notifspec.webp" w="2000" h="1929" bg="#1c1c1c"
  alt="Annotated notifications specification: banner, bell icon, panel states, key functionality and user interaction"
  views="Banners:40,200,690,500|Banner rules:775,140,1180,570|Panel:365,835,605,960|Panel behaviour:1010,898,920,920" %}

<div class="cs-section">
  <h2 class="cs-section-label">Enrolment</h2>
</div>

<p class="cube-cap cube-cap--above">Associates can explain Bonvoy tiers and benefits to a guest as they sign them up.</p>

<div class="cs-grid cs-grid--fit cs-stack">
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/06-enroll-poster.jpg" aria-label="Bonvoy loyalty enrolment carousel"><source data-src="{{ site.baseurl }}/assets/img/marriott/06-enroll.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/08-enrollmodal-poster.jpg" aria-label="Enroll new member modal"><source data-src="{{ site.baseurl }}/assets/img/marriott/08-enrollmodal.mp4" type="video/mp4" /></video></div>
</div>

{% include cs_board.html src="assets/img/marriott/07-enrollspec.webp" w="1999" h="1186" bg="#161616"
  alt="Loyalty enrolment key functionality"
  views="Cards and tabs:330,250,1060,420|Benefits and sign up:330,620,1060,430|Notes:1475,150,480,920" %}

<div class="cs-section">
  <h2 class="cs-section-label">Across devices</h2>
</div>

<p class="cube-cap cube-cap--above">The dashboard moves from a tablet at reception to a desktop in the back office.</p>

<div class="cs-bleed" data-zoom><img width="1146" height="672" src="{{ site.baseurl }}/assets/img/marriott/12-responsive-v2.webp" alt="The dashboard's responsive states, tablet through desktop, with the notifications panel open" loading="lazy" decoding="async" /></div>
