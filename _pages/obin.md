---
layout: project
release_class: obin-case
permalink: /obin/
why: "An AI-written memo can look complete while its claims still need checking."
project_title: Obin
play_primary_count: 1
proj_num: "15"
tagline: A verification workspace for AI-written venture debt memos, showing which claims are proved, unsupported, or still require judgment.
quick_read: >
  A review workspace for a credit memo written by an agent. It shows which numbers are proved and which still need a person.
cover_summary: "Review AI-written credit memos and see which numbers are proved or need judgment."
category: Agentic AI · Fintech
year: "2026"
hero_bg: "radial-gradient(ellipse at 40% 45%, #11151c 0%, #0a0d12 55%, #05070a 100%)"
hero_size: [2000, 1253]
hero_image: "16.obin/00-full.webp"
next_cover: "16.obin/cover-motion.webp"
next_cover_size: [1200, 900]
og_image: "assets/img/og/obin.jpg"
hero_pos: "50% 30%"
hero_mode: artifact
hero_frame: "ai-prototypes/obin/cover-product.html"
hero_frame_title: "Obin credit memo review workspace with the memo, risk queue, and source states"
meta:
  - label: Year
    value: "2026"
  - label: Context
    value: Product concept
  - label: Role
    value: Product design · Front-end prototype
  - label: Tools
    value: Claude · HTML · CSS · JS
  - label: Live
    value: Open the prototype
    href: /ai-prototypes/obin/
highlights:
  - value: "38"
    label: figures in one memo
  - value: "28"
    label: marked proved in the demo
  - value: "2"
    label: drawn back at random, unnamed
play_decisions:
  - title: "Proof"
    short: "Each marked number in the memo opens onto its proof."
    cost: "Not yet tested on a real analyst's workload."
    choice: "Marked every machine-asserted figure with its own evidence state instead of shipping a clean-looking memo"
    why: >
      A polished memo can hide unverified numbers. Marking proof, conflict, and missing support in the reading flow lets the analyst focus on claims that still need judgment.
    tradeoff: >
      The interface marks inferred behaviour as inferred. It has not yet been tested against a real analyst's workload.
  - title: "Risk order"
    short: "The queue follows risk, not the order of the memo."
    cost: "The ranking logic needs testing with analysts."
    choice: "Ordered the review queue by risk rather than by the memo's own order"
    why: >
      The most consequential unsupported claim should be the first thing a reviewer sees, not whatever the agent happened to write first.
    tradeoff: >
      The ordering assumption itself, crossing debt load with evidence reliability, is the first thing that needs testing with venture debt analysts under real time pressure.
  - title: "Spot checks"
    short: "Two of twelve queued figures are random samples, left unnamed."
    cost: "Knowing a sample exists may inflate measured accuracy."
    choice: "Disclosed that two of the twelve queued figures are spot checks drawn at random, without disclosing which two"
    why: >
      It answers the strongest objection to the whole product: what if a wrong figure sits in the twenty eight the agent already marked proved and nobody ever looks at. Measuring accuracy only on what the agent chose to show would let the system grade its own homework.
    tradeoff: >
      An analyst who knows a sample exists may work all twelve rows harder, which biases the measured accuracy upward. Blind on both count and identity would be cleaner science. I took the disclosed version anyway: a measurement that flatters slightly is recoverable, a sampling mechanism a compliance reviewer finds undisclosed is not.
  - title: "Two loops"
    short: "Outcomes train accuracy. Analyst decisions train what gets surfaced."
    cost: "Real outcomes arrive slowly."
    choice: "Split the two things the product learns from into separate loops: outcomes train the accuracy score, decisions train what the agent surfaces next time"
    why: >
      If analyst agreement trained the accuracy number, the system would learn to flatter the analyst instead of to be correct. Keeping the loops apart is the difference between a tool that gets more agreeable and one that gets more right.
    tradeoff: >
      It means waiting on real outcomes, audited statements, tripped covenants, to move the one number that matters most, which is slower than training on agreement would have been.
  - title: "Honest clock"
    short: "Attention time pauses when idle or when the tab is hidden."
    cost: "Very little. It was cheap to do."
    choice: "Made the one metric the product claims to improve, an analyst's attention time, pause itself after 45 seconds idle or when the tab is hidden"
    why: >
      A throughput claim measured dishonestly would make the whole product's premise hypocritical. The clock only runs while someone is actually working.
    tradeoff: >
      None taken. A metric that cannot be trusted is worse than no metric, and this was the cheap way to make sure it could be.
reflection: >
  A fast agent can make the analyst's job slower. If every number looks equally finished, all thirty eight need checking.
refl_bg: "16.obin/01-figures.webp"
next_project:
  title: "Ledger"
  url: /ledger/
  desc: Review a coding submission and explain a low score.
---

<style>
  /* One media-first opening for the published case. */
  body.obin-case main#main .project-brief,
  body.obin-case main#main .proj-why { display: none !important; }
  body.obin-case main#main .proj-hero.proj-hero--artifact {
    width: 100% !important;
    height: clamp(500px, calc(72svh + 12px), 660px) !important;
    min-height: 0 !important;
    max-height: none !important;
    margin-bottom: 0 !important;
    overflow: hidden !important;
  }
  body.obin-case main#main .proj-hero.proj-hero--artifact .hero-frame {
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    max-height: none !important;
    padding: 0 !important;
  }
  body.obin-case main#main .obin-clean-intro {
    display: block;
    padding: clamp(28px, 4vw, 54px) clamp(24px, 7vw, 96px) clamp(48px, 5vw, 70px);
    background: #f5f4ef;
    color: var(--ink, #111);
  }
  html[data-theme="dark"] body.obin-case main#main .obin-clean-intro {
    background: #17191c;
    color: #f4f1ea;
  }
  body.obin-case main#main .obin-clean-intro h1 {
    margin: 0 0 clamp(24px, 3vw, 38px) !important;
    font-family: "Space Grotesk", sans-serif !important;
    font-size: clamp(30px, 3.35vw, 45px) !important;
    font-weight: 650 !important;
    line-height: 1.15 !important;
    letter-spacing: 0 !important;
    text-transform: none;
  }
  body.obin-case main#main .obin-clean-intro dl {
    display: flex;
    flex-wrap: wrap;
    gap: 16px clamp(30px, 5vw, 88px);
    margin: 0;
  }
  body.obin-case main#main .obin-clean-intro dt,
  body.obin-case main#main .obin-clean-intro dd { font-family: "Space Grotesk", sans-serif !important; }
  body.obin-case main#main .obin-clean-intro dt { font-size: 12px; font-weight: 500; opacity: .78; }
  body.obin-case main#main .obin-clean-intro dd { margin: 3px 0 0; font-size: 14px; font-weight: 600; }
  @media (min-width: 601px) {
    /* Let the premise and three facts enter with the product, instead of
       arriving after a whole screen of small interface text. */
    body.obin-case main#main .obin-clean-intro {
      position: relative;
      z-index: 2;
      margin-top: -76px;
      padding-top: 22px;
      padding-bottom: 30px;
    }
    body.obin-case main#main .obin-clean-intro h1 {
      margin-bottom: 18px !important;
      font-size: clamp(30px, 3vw, 40px) !important;
    }
  }
  @media (max-width: 600px) {
    body.obin-case main#main .proj-hero.proj-hero--artifact {
      height: clamp(280px, 36svh, 360px) !important;
      min-height: 0 !important;
    }
    body.obin-case main#main .obin-clean-intro { padding: 25px 24px 50px; }
    body.obin-case main#main .obin-clean-intro h1 { font-size: 30px !important; }
    body.obin-case main#main .obin-clean-intro dl { gap: 12px 22px; }
    body.obin-case main#main .obin-clean-intro dd { font-size: 12px; }
  }
  /* Role and category already sit in the header; the floating card landed on the playable windows. */
  .proj-pop,
  .proj-pop.is-on {
    display: none !important;
  }

  #obin-decisions .op__more > summary {
    display: grid;
    grid-template-columns: 12px minmax(0, 1fr);
    align-items: center;
    column-gap: 10px;
    box-sizing: border-box;
    min-height: 44px;
    padding: 10px 0;
    list-style: none;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  #obin-decisions .op__more > summary::-webkit-details-marker {
    display: none;
  }

  #obin-decisions .op__more > summary::before {
    content: "";
    justify-self: center;
    width: 7px;
    height: 7px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: rotate(-45deg);
  }

  #obin-decisions .op__more[open] > summary::before {
    transform: rotate(45deg);
  }

  #obin-decisions .op__more > p {
    margin: 12px 0 0 22px;
    font-size: clamp(15px, 2vw, 17px);
  }
  #obin-decisions .op__short,
  #obin-decisions .op__more { display: none !important; }
  /* Keep the evidence readable while the selected source stays in focus. */
  #obin-decisions { --op-dim: rgba(245, 243, 238, .12); }
  @media (min-width: 1000px) {
    #obin-decisions .op__stage {
      width: calc(100% + 180px);
      margin-left: -180px;
    }
  }
  #obin-decisions .op__stage { border: 0; border-radius: 3px; }
  #obin-decisions .op__stage iframe { transition: none; }
  #obin-decisions .op__acts { margin-top: 0; }
  #obin-decisions .op__finding {
    margin: 12px 0 16px;
    max-width: 62ch;
    font: var(--type-caption);
    color: var(--ink);
  }
  @media (min-width: 1000px) {
    #obin-decisions .op__acts, #obin-decisions .op__finding { margin-left: -180px; }
  }
  .obin-proof-intro {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 24px;
    margin: 24px 0 0;
    font-size: 14px;
    line-height: 1.5;
  }
  @media (min-width: 1000px) { .obin-proof-intro { margin-left: -180px; } }
  .obin-proof-intro p { margin: 0; }
  .obin-proof-intro a { color: var(--ink); text-decoration: underline; text-underline-offset: 3px; }
</style>

{% include cs_motion.html %}

{% include cs_table.html %}

<div id="obin-proof"></div>
<div class="obin-proof-intro">
  <p>Guided preview with fictional data. Untested with analysts.</p>
  <a href="{{ site.baseurl }}/ai-prototypes/obin/">Try the bank figure and Undo in Obin &rarr;</a>
</div>
{% include obin_play.html %}

<details class="case-layer"><summary>Earlier approach: timeline to risk queue</summary>
<div class="cs-section"><span class="cs-section-label">First try</span></div>

<div class="cs-intro">
  <p>A timeline of the agent at work. I dropped it because it showed what the agent did, not which figures need a person.</p>
</div>

{% include obin_v1.html %}

<div class="cs-section"><span class="cs-section-label">What changed</span></div>

<div class="ob-table ob-table--3" role="table" aria-label="Version one compared with version two">
  <div class="ob-row ob-row--head" role="row"><span role="columnheader"></span><span role="columnheader">Version one</span><span role="columnheader">Version two</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Question</span><span role="cell" data-h="Version one">What did the agent do?</span><span role="cell" data-h="Version two">Which figures need me?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Order</span><span role="cell" data-h="Version one">The order things happened</span><span role="cell" data-h="Version two">Risk to the recommendation</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Scope</span><span role="cell" data-h="Version one">One deal</span><span role="cell" data-h="Version two">A queue of deals</span></div>
</div>

<div class="cs-section"><span class="cs-section-label">The queue</span></div>

{% include obin_funnel.html %}

<div class="ob-table ob-table--2" role="table" aria-label="Three kinds of proof">
  <div class="ob-row" role="row"><span role="rowheader">Recomputed</span><span role="cell">A tool ran the arithmetic. Its rows are shown.</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Extracted</span><span role="cell">Tied to an exact place in a source.</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Inferred</span><span role="cell">Nothing to tie it to, so a person sees it.</span></div>
</div>

<div class="cs-section"><span class="cs-section-label">Thinking</span></div>

<div class="cs-intro">
  <p>Each step got its own drawing. Version two kept only the ones that say something.</p>
</div>

{% include obin_lab.html %}

</details>

<div class="cs-section"><span class="cs-section-label">Before shipping</span></div>

<div class="cs-intro">
  <p>No analyst has used this yet. I would measure time to a verified memo.</p>
</div>

<div class="ob-table ob-table--2" role="table" aria-label="What I would test">
  <div class="ob-row" role="row"><span role="rowheader">Risk order</span><span role="cell">Does it match how analysts work under pressure?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Spot checks</span><span role="cell">Do known samples inflate the accuracy number?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Left out</span><span role="cell">A chat box, confidence scores and extra motion.</span></div>
</div>

{% include cs_decision_archive.html offset=0 %}
