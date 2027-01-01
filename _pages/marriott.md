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

<style>
  /* Keep the boards anchored while the recordings above them load. */
  .proj-body .marriott-media { content-visibility: visible; }
  .proj-body .marriott-media video { width: 100%; height: auto; }
</style>

<div class="cs-section">
  <h2 class="cs-section-label">Front desk dashboard</h2>
</div>

<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="466" height="1435" srcset="{{ site.baseurl }}/assets/img/marriott/00-spog-phone.webp" /><img width="1440" height="708" src="{{ site.baseurl }}/assets/img/marriott/00-spog-v2.webp" alt="Marriott Bonvoy SPOG: a whole shift in one place, read the day, watch what needs attention, help the guest" loading="lazy" decoding="async" /></picture></div>

<div class="cs-section">
  <h2 class="cs-section-label">What stays in view</h2>
</div>

<p class="cube-cap cube-cap--above" id="case-decisions">Staff had to switch tools during a shift. I kept room status beside arrivals and moved secondary metrics into detail views.</p>

<div class="cs-bleed marriott-media"><video width="1124" height="786" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight-poster.jpg" aria-label="The dashboard, screen recorded"><source data-src="{{ site.baseurl }}/assets/img/marriott/09-dashboard-rec-tight.mp4" type="video/mp4" /></video></div>

<div class="cs-grid cs-grid--fit cs-stack marriott-media">
  <div class="cs-grid-item"><video width="1200" height="674" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/04-overview-poster.jpg" aria-label="Operational overview metrics"><source data-src="{{ site.baseurl }}/assets/img/marriott/04-overview.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video width="1100" height="618" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/05-flow-poster.jpg" aria-label="Peak reservation flow and cases"><source data-src="{{ site.baseurl }}/assets/img/marriott/05-flow.mp4" type="video/mp4" /></video></div>
</div>

{% include cs_board.html src="assets/img/marriott/03-spec.webp" w="1535" h="2000" bg="#eaeaea"
  name="dashboard spec" alt="Front desk dashboard"
  views="Shift:138,420,690,400|Rooms:138,850,690,300|Cases:590,1030,240,400|Actions:1010,1140,525,820"
  notes="Staff can see how many arrivals and departures remain.|Room counts show what’s available to sell and what needs attention.|Of 50 open cases, 9 are overdue, 16 are due soon and 25 are due later.|Each arrow opens the matching reservation list.|The handoff maps dashboard controls to staff actions." %}

{% include cs_board.html src="assets/img/marriott/10-notifspec.webp" w="2000" h="1929" bg="#1c1c1c"
  name="notification spec" alt="Front desk notifications"
  views="Alerts:40,200,690,500|Timing:775,140,1180,570|Inbox:365,835,605,960|Filters:1010,898,920,920"
  notes="Banners show one event or a count of several alerts.|Banners show up to two lines and disappear after 3.5 seconds.|Staff can find missed alerts in the panel, newest first.|Staff can narrow a search to unread alerts.|Staff can revisit a brief alert in the notification panel." %}

<div class="cs-section">
  <h2 class="cs-section-label">Enrolment</h2>
</div>

<p class="cube-cap cube-cap--above">Associates can explain Bonvoy tiers and benefits to a guest as they sign them up.</p>

<div class="cs-grid cs-grid--fit cs-stack marriott-media">
  <div class="cs-grid-item"><video width="1100" height="618" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/bonvoy-tiers.jpg" aria-label="Comparing Bonvoy tiers and benefits"><source data-src="{{ site.baseurl }}/assets/img/marriott/08-enrollmodal.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item"><video width="1100" height="618" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/marriott/bonvoy-form.jpg" aria-label="Enrolling a new Bonvoy member at the front desk"><source data-src="{{ site.baseurl }}/assets/img/marriott/06-enroll.mp4" type="video/mp4" /></video></div>
</div>

{% include cs_board.html src="assets/img/marriott/07-enrollspec.webp" w="1999" h="1186" bg="#161616"
  name="enrolment spec" alt="Bonvoy enrolment"
  views="Tiers:330,250,1060,420|Benefits:330,620,1060,430|Sign up:1475,150,480,920"
  notes="Choosing a tier brings its membership card into view.|Staff can review benefits while keeping the enrolment button in reach.|Staff must complete every field before enrolling a guest.|A guest can compare tiers and join Bonvoy at the front desk." %}

<div class="cs-section">
  <h2 class="cs-section-label">Across devices</h2>
</div>

<p class="cube-cap cube-cap--above">The dashboard moves from a tablet at reception to a desktop in the back office.</p>

<div class="cs-bleed" data-zoom><img width="1146" height="672" src="{{ site.baseurl }}/assets/img/marriott/12-responsive-v2.webp" alt="The dashboard's responsive states, tablet through desktop, with the notifications panel open" loading="lazy" decoding="async" /></div>
