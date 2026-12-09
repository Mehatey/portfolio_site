---
layout: project
permalink: /obin/
why: "The agent drafts in minutes, so the analyst needs to see which claims are proved, unsupported, or still need judgment."
project_title: Obin
play_primary_count: 2
proj_num: "15"
tagline: A verification workspace for AI-written venture debt memos. The agent drafts in minutes, then an analyst can see which claims are proved, unsupported, or still require judgment.
quick_read: >
  A review workspace for a credit memo written by an agent. It shows which numbers are proved and which still need a person.
cover_summary: "Review AI-written credit memos and see which numbers are proved or need judgment."
category: Agentic AI · Fintech
year: "2026"
hero_bg: "radial-gradient(ellipse at 40% 45%, #11151c 0%, #0a0d12 55%, #05070a 100%)"
hero_image: "16.obin/00-full.webp"
og_image: "assets/img/og/obin.jpg"
hero_pos: "50% 30%"
hero_mode: artifact
hero_frame: "ai-prototypes/obin/cover.html"
hero_frame_title: "Obin catches a number that two sources disagree on, the analyst picks one, and the runway updates"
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
    label: proved without a person
  - value: "2"
    label: drawn back at random, unnamed
play_decisions:
  - title: "Proof"
    short: "Each marked number in the memo opens onto its proof."
    cost: "Not yet tested on a real analyst's workload."
    choice: "Marked every machine-asserted figure with its own evidence state instead of shipping a clean-looking memo"
    why: >
      An agent that drafts in minutes and looks finished is the problem, not the fix: a well written memo with thirty eight numbers in it and no way to tell which the machine invented just moves the four hours of checking onto the analyst. Underlining proof, conflict, and missing support at reading speed means the speed the agent saved actually reaches the person reviewing it.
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
  desc: One review surface for a repository, a demo, evidence and a score.
---

<style>
  /* Obin opening trial. Visit /obin/?trial=clean to annotate this on the real page. */
  html.obin-clean-trial body main#main .project-brief { display: none !important; }
  html.obin-clean-trial body main#main .proj-hero.proj-hero--artifact {
    width: 100% !important;
    height: clamp(450px, 62svh, 660px) !important;
    min-height: 0 !important;
    max-height: none !important;
    margin-bottom: 0 !important;
    overflow: hidden !important;
  }
  html.obin-clean-trial body main#main .proj-hero.proj-hero--artifact .hero-frame {
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    max-height: none !important;
  }
  html.obin-clean-trial body main#main .obin-clean-intro {
    display: block;
    padding: clamp(28px, 4vw, 54px) clamp(24px, 7vw, 96px) clamp(48px, 5vw, 70px);
    background: var(--paper, #f5f4ef);
    color: var(--ink, #111);
  }
  html.obin-clean-trial body main#main .obin-clean-intro h1 {
    margin: 0 0 clamp(24px, 3vw, 38px) !important;
    font-family: "Doto", monospace !important;
    font-size: clamp(30px, 3.35vw, 45px) !important;
    font-weight: 900 !important;
    line-height: 1.15 !important;
    letter-spacing: 0 !important;
    text-transform: uppercase;
  }
  html.obin-clean-trial body main#main .obin-clean-intro dl {
    display: flex;
    flex-wrap: wrap;
    gap: 16px clamp(30px, 5vw, 88px);
    margin: 0;
  }
  html.obin-clean-trial body main#main .obin-clean-intro dt,
  html.obin-clean-trial body main#main .obin-clean-intro dd { font-family: "Doto", monospace !important; }
  html.obin-clean-trial body main#main .obin-clean-intro dt { font-size: 12px; font-weight: 700; opacity: .78; }
  html.obin-clean-trial body main#main .obin-clean-intro dd { margin: 3px 0 0; font-size: 14px; font-weight: 800; }
  @media (max-width: 600px) {
    html.obin-clean-trial body main#main .proj-hero.proj-hero--artifact {
      height: min(53svh, 550px) !important;
      min-height: 410px !important;
    }
    html.obin-clean-trial body main#main .obin-clean-intro { padding: 25px 24px 50px; }
    html.obin-clean-trial body main#main .obin-clean-intro h1 { font-size: 30px !important; }
    html.obin-clean-trial body main#main .obin-clean-intro dl { gap: 12px 22px; }
    html.obin-clean-trial body main#main .obin-clean-intro dd { font-size: 12px; }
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
</style>

<script>
  if (new URLSearchParams(location.search).get('trial') === 'clean') {
    document.documentElement.classList.add('obin-clean-trial');
    const opening = document.querySelector('.proj-hero');
    if (opening) {
      const intro = document.createElement('section');
      intro.className = 'obin-clean-intro';
      intro.setAttribute('aria-label', 'Obin case study opening');
      intro.innerHTML = '<h1>Two sources. One decision.</h1><dl><div><dt>Role</dt><dd>Product design</dd></div><div><dt>Context</dt><dd>Credit review</dd></div><div><dt>Year</dt><dd>2026</dd></div></dl>';
      opening.after(intro);
    }
  }
</script>

{% include cs_motion.html %}

{% include cs_table.html %}

<div class="cs-section" id="obin-proof"><h2 class="cs-section-label">Resolve one claim</h2></div>
<p class="cube-cap cube-cap--above">In this sample memo, using the bank statements’ monthly burn cuts projected runway from 39 to 35 months. The source data are illustrative; no analyst study has been run.</p>
{% include obin_play.html %}
{% include cs_decision_archive.html %}

<div class="cs-section"><span class="cs-section-label">Problem</span></div>

<div class="cs-intro">
  <p>An agent drafts a credit memo in minutes. The analyst cannot tell which of its numbers are real.</p>
</div>

<details class="case-layer"><summary>The rejected timeline and how the queue changed</summary>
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

<div class="cs-section"><span class="cs-section-label">Next</span></div>

<div class="cs-intro">
  <p>No analyst has used this yet. I would measure time to a verified memo.</p>
</div>

<div class="ob-table ob-table--2" role="table" aria-label="What I would test">
  <div class="ob-row" role="row"><span role="rowheader">Risk order</span><span role="cell">Does it match how analysts work under pressure?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Spot checks</span><span role="cell">Do known samples inflate the accuracy number?</span></div>
  <div class="ob-row" role="row"><span role="rowheader">Left out</span><span role="cell">A chat box, confidence scores and extra motion.</span></div>
</div>

<div class="cs-intro cs-try">
  <p><a class="cs-try__link" href="{{ site.baseurl }}/ai-prototypes/obin/">Open the prototype &rarr;</a></p>
</div>
