---
layout: project
release_body: true
release_class: ledger-first
release_css: ledger-first.css
permalink: /ledger/
why: "A reviewer with twenty three submissions and a dozen tabs per candidate needs one surface and a decision."
project_title: Ledger
play_primary_count: 2
proj_num: "16"
tagline: Read the work, not the tabs.
quick_read: >
  A submission review layer for hiring. Every candidate's repository, live demo, screenshots and walkthrough live in one reviewable surface, with scoring that separates what a candidate shipped from what they merely claimed.
cover_summary: "Review design engineering submissions, with work, evidence and scores on one screen."
category: Agentic AI · Design Systems
year: "2026"
hero_bg: "radial-gradient(ellipse at 45% 40%, #1b1e2c 0%, #12141d 55%, #0a0b11 100%)"
hero_image: "17.ledger/01-review.webp"
og_image: "assets/img/og/ledger.jpg"
hero_pos: "50% 16%"
hero_mode: artifact
hero_frame: "ai-prototypes/ledger/cover.html"
hero_frame_title: "Five tabs become one review, scored and decided"
meta:
  - label: Year
    value: "2026"
  - label: Context
    value: Interview design exercise
  - label: Role
    value: Design · Front end
  - label: Tools
    value: React · Claude · Design tokens
  - label: Live
    value: Open the prototype
    href: /ai-prototypes/ledger/
play_decisions:
  - title: "Completeness"
    short: "Completeness and quality are scored separately."
    why: >
      A thin submission and weak work are different problems. Completeness is a five item checklist, never a score.
    tradeoff: >
      Folding it into the score would punish a strong build that shipped without screenshots.
  - title: "Anchors"
    short: "Each score from nought to four says what it means."
    why: >
      A bare number means whatever the reviewer privately thinks. Written anchors make two reviewers compare the same definition.
    tradeoff: >
      I rejected hiding the anchors behind an information icon. Hidden anchors get read once and then ignored.
  - title: "Reasons"
    short: "A nought or a one asks for a sentence before it can be sent."
    why: >
      Low scores are the ones candidates ask about. A note written at the moment of judgment beats one rebuilt later.
    tradeoff: >
      Optional notes were simpler, and they get skipped exactly when they matter.
  - title: "Broken or missing"
    short: "A failed deploy, no deploy and no walkthrough each look different."
    why: >
      A link can rot between submission and review. The reviewer is told not to mark someone down for it before knowing which it is.
    tradeoff: >
      One empty state would have been cheaper and would quietly punish a broken pipeline.
  - title: "Evidence"
    short: "Stack items are marked as found in the repository or only claimed."
    why: >
      Hiring tools tend to show whatever a candidate typed as fact.
    tradeoff: >
      The mark is only worth anything if detection is honest. In this concept it is asserted, not computed.
  - title: "Undo"
    short: "A submitted verdict can be undone for six seconds."
    why: >
      Judging someone’s work is the action here that most deserves a second chance.
    tradeoff: >
      A confirmation dialog would have slowed every review to catch a rare mistake.
reflection: >
  The decision I would defend hardest is separating whether a submission is complete from whether it is good. The one I would revisit is the anchored rubric, the heaviest thing on the page.
refl_bg: "17.ledger/04-system.webp"
next_project:
  title: "Mool"
  url: /mool/
  desc: Folk art banking that reached 100k+ downloads across India.
---

<article class="ld-case" aria-label="Ledger case study">
  <header class="ld-intro">
    <h1>Complete isn’t a quality score.</h1>
    <dl><div><dt>Role</dt><dd>Design + front end</dd></div><div><dt>Context</dt><dd>Interview concept</dd></div><div><dt>Year</dt><dd>2026</dd></div></dl>
  </header>
  <div class="ld-proof" aria-label="Original prototype: materials complete, judgment low">
    <figure><a href="{{ site.baseurl }}/assets/img/ledger/materials-native.png" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/assets/img/ledger/materials-native.png" width="680" height="456" alt="Original Ledger submission completeness: five of five materials, repository, README, live demo, screenshots and walkthrough" fetchpriority="high"></a></figure>
    <figure><a href="{{ site.baseurl }}/assets/img/ledger/judgment-native.png" target="_blank" rel="noopener"><img src="{{ site.baseurl }}/assets/img/ledger/judgment-native.png" width="612" height="444" alt="Original Ledger Product judgment score one of four: attempted the whole brief and finished none of it well, with a required reason field"></a></figure>
  </div>
  <p class="ld-disclaimer">Fictional submissions. Evidence detection is illustrated, not computed.</p>
  <nav class="ld-actions" aria-label="Try Ledger"><a class="ld-resolve" href="#ledger-gate">Try the reason gate</a><a href="{{ site.baseurl }}/ai-prototypes/ledger/?fresh">Open prototype ↗</a></nav>
  <details class="ld-live" id="ledger-gate"><summary>Try the reason gate</summary>
    <p>Judgment is 1/4; the other scores are 3/4. Hold needs a written reason.</p>
    <p class="ld-loading" role="status">Open the original review controls below.</p>
    <iframe title="Ledger native scorecard and reason gate" data-ld-prototype="{{ site.baseurl }}/ai-prototypes/ledger/?fresh" hidden></iframe>
    <noscript><p><a href="{{ site.baseurl }}/ai-prototypes/ledger/?fresh">Open the original scorecard ↗</a></p></noscript>
  </details>
  <details class="ld-cover" id="ledger-cover"><summary>Original cover animation</summary><p><a href="{{ site.baseurl }}/ai-prototypes/ledger/cover.html">Open original cover ↗</a></p><iframe title="Original Ledger cover animation" data-ld-cover="{{ site.baseurl }}/ai-prototypes/ledger/cover.html" hidden></iframe></details>
  <details class="ld-history"><summary>Context and earlier design decisions</summary><div class="proj-body">
{% include cs_motion.html %}

{% include cs_table.html %}

<div class="cs-section" id="ledger-review"><h2 class="cs-section-label">Completeness and quality</h2></div>
<p class="cube-cap cube-cap--above">Try completeness and anchored scoring. This is a working interface concept with fictional candidates; evidence detection is illustrated, not computed.</p>
<p><a href="{{ site.baseurl }}/ai-prototypes/ledger/?fresh">Open the original review prototype ↗</a></p>
{% include cs_decision_archive.html %}

<div class="cs-section"><span class="cs-section-label">Problem</span></div>

<div class="cs-intro">
  <p>A reviewer opens every candidate across separate tabs, then scores from memory.</p>
</div>

{% include ledger_before.html %}

<div class="cs-section"><span class="cs-section-label">The review</span></div>

{% include ledger_flow.html %}

<div class="cs-section"><span class="cs-section-label">Next</span></div>

<div class="cs-intro">
  <p>This is a concept. I would test it with five engineering leads and real submissions.</p>
</div>

<div class="ob-table" role="table" aria-label="What I would test">
  <div class="ob-row" role="row"><span role="rowheader">Time</span><span role="cell">How long to a confident decision?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Agreement</span><span role="cell">Do two reviewers cite the same reasons?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Not built</span><span role="cell">A path for when reviewers disagree.</span></div>
</div>

<div class="cs-intro cs-try">
  <p><a class="cs-try__link" href="{{ site.baseurl }}/ai-prototypes/ledger/">Open the prototype &rarr;</a></p>
</div>

</div></details></article>
<script src="{{ site.baseurl }}/assets/js/ledger-first.js" defer></script>
