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
hero_mode: artifact
opening_layout: split
title_scale: compact
case_entry:
  label: "Today or later: compare care paths"
  href: "#urgency-first"
og_image: "assets/img/og/m-health-fairview.jpg"
refl_bg: "assets/img/fairview/13-impact-crop.webp"
meta:
  - label: Role
    value: Product design · Care discovery
  - label: Partner
    value: Deloitte Digital
  - label: Client
    value: M Health Fairview
  - label: Timeline
    value: 2 sprints
  - label: Year
    value: "2024"
highlights:
  - value: "$13.6M+"
    label: revenue through scheduling
  - value: "32%"
    label: more new patients scheduling
  - value: "22%"
    label: more e-visits
quick_read: >
  I shaped the care-discovery experience, from the information architecture and wireframes through hi-fi delivery and build QA. Sorting options by urgency created a clearer patient path and helped move routine demand from emergency rooms to scheduled and virtual care.
cover_summary: "A care finder organized around how soon a patient needs help."
reflection: >
  Anxious patients pay for every extra option, so the first fold carries only what they need now. Sorting care by urgency, instead of the health system's internal structure, gave patients one entry point and directed routine demand toward virtual and preventive care.
decisions:
  - title: "Organised around urgency"
    short: "Patients can answer one thing fast: how soon they need care."
    cost: "Teams could no longer lead with their own service."
    choice: "Organised care around urgency"
    why: >
      The old page reflected the hospital's internal structure. We reframed it around a question patients could answer immediately: how soon do you need care?
    tradeoff: >
      Several internal teams wanted their service surfaced first. The urgency model gave every service more qualified demand instead.
  - title: "Actions on the first screen"
    short: "Core choices come first. Explanation waits one layer down."
    cost: "Cost and eligibility moved one click deeper."
    choice: "Put actions in the first screen"
    why: >
      Important actions were buried beneath copy a stressed patient was unlikely to read. We surfaced the core choices first and moved explanation into progressive layers.
    tradeoff: >
      Cost, eligibility, and clinical nuance moved one click deeper so the first screen stayed actionable.
  - title: "Clarity that serves the goal"
    short: "Routine care follows the same path, away from the emergency room."
    cost: "Promotions never outrank an immediate care need."
    choice: "Joined patient clarity to the business goal"
    why: >
      The brief also needed to move routine demand away from the emergency room. Labs, checkups, and preventive care became part of the same urgency-led path.
    tradeoff: >
      More goals risked clutter, so promotional content never outranked an immediate care need.
next_project:
  title: "Marriott"
  url: /marriott/
  desc: A single pane of glass for the world's largest hotel network.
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

<!-- Trimmed 4 Dec 2026: one flow, one wireframe, constraints as a sentence, impact reduced to the rating. The full
     boards are still in assets/img/fairview/. -->

<div class="cs-section" id="urgency-first" tabindex="-1" style="scroll-margin-top:24px">
  <h2 class="cs-section-label">Today or later</h2>
</div>
<p class="cube-cap cube-cap--above">The decision: separate same-day needs from planned care before asking for a service. The tradeoff was giving up a first screen where every team could promote its own offering.</p>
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
<p class="cube-cap cube-cap--above">Four problems for patients, five needs for the business. The brief was to solve both on one page.</p>
{% include cs_table.html %}

<div class="ob-table" role="table" aria-label="Problems for patients and needs of the business">
  <div class="ob-row" role="row"><span role="rowheader">Patients</span><span role="cell">The booking journey is hard to follow and care types are scattered.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">People cannot find the right type of care.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">They go to urgent or emergency care when they do not need to.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">They do not know how the types of care differ.</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Business</span><span role="cell">Direct patients to where there is capacity.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">Surface other services, such as labs.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">Promote one type of care, such as virtual, over another.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">Promote preventive care.</span></div>
  <div class="ob-row" role="row"><span role="rowheader"></span><span role="cell">Make the journey simpler for people who do not speak English.</span></div>
</div>
<p class="cube-cap cube-cap--above">The audit: a booking flow that broke, an Emergency Care button that misled, and no patient access to test against.</p>
{% include cs_board.html src="assets/img/fairview/03-audit-fixed.webp" w="1400" h="1188" bg="#ffffff"
  alt="Annotated heuristic audit of the existing site"
  views="A misleading button:850,340,520,170|Walls of text:35,380,780,370|Buried booking:420,740,960,200" %}
<p class="cube-cap cube-cap--above">The constraints: scheduling itself ran on MyChart, a third party system. We had a little over two sprints. With patients in Minnesota and the design team offshore, we could not run real primary research.</p>

<div class="cs-section">
  <h2 class="cs-section-label">The process</h2>
</div>
<p class="cube-cap cube-cap--above">My role across two sprints: map the flow with the functional team, turn it into testable wireframes and hi-fi screens, document handoff, then QA the build.</p>
<p class="cube-cap cube-cap--above">Get Care, flow one: the choice between online and in person comes up front.</p>
{% include cs_board.html src="assets/img/fairview/flow-get-care-1.webp" w="1999" h="984" bg="#ffffff"
  alt="Get Care Flow 1: care type medium, online or in-person, up front"
  views="Online or in person:150,360,780,360|Urgent and emergency:660,180,760,420|Pros and cons:1400,220,420,570" %}

</details>
<div class="cs-section" id="care-shipped">
  <h2 class="cs-section-label">What shipped</h2>
</div>
<p class="cube-cap cube-cap--above">The core decision, made visible: every action in the first fold, sorted by how soon a patient needs care.</p>
<div class="cs-bleed"><picture><source media="(max-width: 760px)" width="665" height="1363" srcset="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-phone.webp" /><img width="1500" height="844" src="{{ site.baseurl }}/assets/img/fairview/06-beforeafter-fixed.webp" alt="Before and after of the Get Care page" loading="lazy" decoding="async" /></picture></div>
<p class="cube-cap cube-cap--above">The recorded same-day care route. The scheduled-care route is shown in the original stills above.</p>
<div class="cs-bleed"><video width="1200" height="674" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/fairview/07-choose-poster.jpg" aria-label="Choose the right care page in motion"><source data-src="{{ site.baseurl }}/assets/img/fairview/07-choose.mp4" type="video/mp4" /></video></div>
<p class="cube-cap cube-cap--above">The specialty set that carries every care type.</p>
<div class="cs-bleed"><video width="1148" height="742" poster="{{ site.baseurl }}/assets/img/fairview/specialty-icons-v2-poster.webp" autoplay muted loop playsinline preload="none" aria-label="The M Health Fairview specialty care icons animating in a grid"><source data-src="{{ site.baseurl }}/assets/img/fairview/specialty-icons-v2.mp4" type="video/mp4" /></video></div>
<p class="cube-cap cube-cap--above">Care types compared by cost, wait and what they treat. A helper for patients who would rather be led, and a checklist for the visit itself.</p>
<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="585" height="2052" srcset="{{ site.baseurl }}/assets/img/fairview/09-comparison-phone.webp" /><img width="1400" height="784" src="{{ site.baseurl }}/assets/img/fairview/09-comparison.webp" alt="Side by side comparison of every care type by cost, wait and what it treats" loading="lazy" decoding="async" /></picture></div>

<div class="cs-grid cs-grid--fit cs-stack fv-pair">
  <div class="cs-grid-item"><video width="796" height="1126" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/fairview/11-assistant-poster.jpg" aria-label="Conversational care assistant"><source data-src="{{ site.baseurl }}/assets/img/fairview/11-assistant.mp4" type="video/mp4" /></video></div>
  <div class="cs-grid-item" data-zoom><img width="1200" height="1352" src="{{ site.baseurl }}/assets/img/fairview/12-prepare.webp" alt="Prepare for your appointment" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">Impact</h2>
</div>
<p class="cube-cap cube-cap--above">Deloitte reported $13.6M+ through scheduling, 32% more new patients scheduling and 22% more e-visits.</p>
<div class="cs-bleed" data-zoom><picture><source media="(max-width: 760px)" width="1124" height="219" srcset="{{ site.baseurl }}/assets/img/fairview/13-impact-rating-phone.webp" /><img width="1600" height="340" src="{{ site.baseurl }}/assets/img/fairview/13-impact-rating.webp" alt="The M Health Fairview app rated 4.4 out of 5, above its direct competitors" loading="lazy" decoding="async" /></picture></div>
