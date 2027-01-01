---
layout: project
pillar: product
permalink: /m-health-fairview/
why: "A stressed patient can answer one question right away, how soon they need care, so the page starts there."
project_title: M Health Fairview
proj_num: "08"
tagline: >
  With Deloitte Digital, redesigned M Health Fairview's care discovery and scheduling experience into one urgency-sorted path. Patients can find the right level of care without first learning the health system's internal structure.
category: Healthcare · Enterprise UX
year: 2024
hero_bg: "radial-gradient(ellipse at 50% 35%, #3a0d16 0%, #1e0710 50%, #0a0305 100%)"
hero_image: "assets/img/fairview/cover.webp"
hero_size: [1536, 1024]
hero_mode: artifact
opening_layout: split
title_scale: compact
case_entry:
  label: "Compare care options"
  href: "#urgency-first"
og_image: "assets/img/og/m-health-fairview.jpg"
meta:
  - label: Role
    value: Product designer
  - label: Partner
    value: Deloitte Digital
  - label: Client
    value: M Health Fairview
  - label: Timeline
    value: 2 sprints
  - label: Year
    value: "2024"
quick_read: >
  I shaped the care-discovery experience, from the information architecture and wireframes through hi-fi delivery and build QA. The design puts same-day, virtual and planned care behind one urgency-based entry point.
cover_summary: "How soon do you need care?"
reflection: >
  Putting urgency first moved cost and eligibility one step deeper. With patient access, I’d test whether people can still find those details before booking.
next_project:
  title: "Marriott"
  url: /marriott/
  desc: A staff dashboard for daily hotel operations.
---

<style>
  /* Two tall screens: held narrow so each is seen whole at laptop height. */
  @media (min-width: 761px) {
    html body .proj-body .fv-pair { max-width: 600px; }
  }
</style>

<style>
  @keyframes fvBreathe { 0%,100%{transform:scale(1) translateY(0);} 50%{transform:scale(1.006) translateY(-2px);} }
</style>

<!-- The historical research boards remain in assets/img/fairview/. The public case leads with the care decision. -->

<div class="cs-section" id="urgency-first" tabindex="-1" style="scroll-margin-top:24px">
  <h2 class="cs-section-label">Today or later</h2>
</div>
<p class="cube-cap cube-cap--above" id="case-decisions">We separated same-day care from planned visits so patients could start without choosing a specialty.</p>
{% include fairview_branch_pair.html %}
{% include fairview_care_explorer.html %}

<details class="fv-research" id="care-research">
  <summary>Research, constraints and the rejected flow</summary>
<div class="cs-section">
  <h2 class="cs-section-label">Context</h2>
</div>
<p class="cube-cap cube-cap--above">M Health Fairview's collaboration spans 10 hospitals and 60 clinics, according to <a href="https://www.fairview.org/m-health-fairview" target="_blank" rel="noopener noreferrer">Fairview</a>.</p>
<div class="cs-bleed"><picture><source media="(max-width: 760px)" width="500" height="772" srcset="{{ site.baseurl }}/assets/img/fairview/00-about-phone.webp" /><img width="1800" height="592" src="{{ site.baseurl }}/assets/img/fairview/00-about-v2.webp" alt="M Health Fairview: care you can trust, on your terms" loading="lazy" decoding="async" /></picture></div>

<div class="cs-section">
  <h2 class="cs-section-label">The problem</h2>
</div>
<p class="cube-cap cube-cap--above">Patients had to sort through service names to find a booking link. Teams wanted to direct patients to clinics with capacity.</p>
{% include cs_board.html src="assets/img/fairview/03-audit-fixed.webp" w="1400" h="1188" bg="#ffffff"
  name="site audit" alt="Audit of the original care page"
  views="Emergency:850,340,520,170|Text:35,380,780,370|Booking:420,740,960,200"
  notes="The Emergency Care button opened a page with no next step.|Long descriptions made the link to treatable conditions easy to miss.|Both booking links led to the same list of providers.|Booking links sat below long descriptions of urgent care options." %}
<p class="cube-cap cube-cap--above">MyChart handled scheduling. We had just over two sprints and no access to patients for interviews or testing.</p>

<div class="cs-section">
  <h2 class="cs-section-label">The route we dropped</h2>
</div>
<p class="cube-cap cube-cap--above">I mapped the options with the team, designed the screens and checked the build.</p>
{% include cs_board.html src="assets/img/fairview/flow-get-care-1.webp" w="1999" h="984" bg="#ffffff"
  name="early care flow" alt="First care flow, later discarded"
  views="Format:150,360,780,360|Urgency:660,180,760,420|Tradeoffs:1400,220,420,570"
  notes="Patients had to choose online or in person before seeing the options.|The urgent care branch offered clinics, virtual care and eVisits.|Grouping by format shortened the list but risked extra clicks.|We switched to asking when patients needed care." %}

</details>
<div class="cs-section" id="care-shipped">
  <h2 class="cs-section-label">What shipped</h2>
</div>
<p class="cube-cap cube-cap--above">Labs and checkups sit with planned visits. Patients who need care today can go straight to same-day options.</p>
<div class="cs-bleed"><picture><source media="(max-width: 760px)" width="665" height="1363" srcset="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-phone.webp" /><img width="1500" height="844" src="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-fixed.webp" alt="Before and after of the Get Care page" loading="lazy" decoding="async" /></picture></div>
<p class="cube-cap cube-cap--above">A recording of the same-day route.</p>
<div class="cs-bleed"><video width="1200" height="674" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/fairview/07-choose-poster.jpg" aria-label="Choose the right care page in motion"><source data-src="{{ site.baseurl }}/assets/img/fairview/07-choose.mp4" type="video/mp4" /></video></div>
<p class="cube-cap cube-cap--above">Icons for each specialty.</p>
<div class="cs-bleed"><video width="1148" height="742" poster="{{ site.baseurl }}/assets/img/fairview/specialty-icons-v2-poster.webp" autoplay muted loop playsinline preload="none" aria-label="The M Health Fairview specialty care icons animating in a grid"><source data-src="{{ site.baseurl }}/assets/img/fairview/specialty-icons-v2.mp4" type="video/mp4" /></video></div>
<p class="cube-cap cube-cap--above">Patients can compare costs and wait times, get help choosing a service and prepare for the visit.</p>
<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="585" height="2052" srcset="{{ site.baseurl }}/assets/img/fairview/09-comparison-phone.webp" /><img width="1400" height="784" src="{{ site.baseurl }}/assets/img/fairview/09-comparison.webp" alt="Side by side comparison of every care type by cost, wait and what it treats" loading="lazy" decoding="async" /></picture></div>

<div class="cs-grid cs-grid--fit cs-stack fv-pair">
  <div class="cs-grid-item"><video width="796" height="1126" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/fairview/11-assistant-poster.jpg" aria-label="Conversational care assistant"><source data-src="{{ site.baseurl }}/assets/img/fairview/11-assistant.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item" data-zoom><img width="1200" height="1352" src="{{ site.baseurl }}/assets/img/fairview/12-prepare.webp" alt="Prepare for your appointment" loading="lazy" decoding="async" /></div>
</div>
