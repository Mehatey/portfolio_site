---
layout: project
release_body: true
release_class: mf-candidate
release_css: mool-release.css
pillar: product
permalink: /mool/
why: "Every fintech product for this audience looked like a Western banking app translated, so I built the folk art into the system."
project_title: Mool
proj_num: "06"
tagline: >
  Visual system and product UI for a neo-banking platform serving underserved communities across India. Local cultural references built trust, while money stayed precise and easy to read.
category: UI · Fintech
year: 2021
hero_bg: "radial-gradient(ellipse at 50% 40%, #1a237e 0%, #0d1442 50%, #050818 100%)"
hero_image: "5.mool/cover-award.webp"
# The Kyoorius ribbon is the point of this cover and it was being cut in half.
# Measured: the image is 2000x1333 and the hero box is 1440x520, so `cover`
# scales to 1440x960 and shows a 520px band -- 54% of the picture. The ribbon
# occupies the top 2% to 18%, which is 19px to 173px of the scaled image, so
# the band has to start at or above 19px. `object-position` Y maps to
# Y * (960 - 520) = Y * 440, which puts the ceiling at 4.3%. At the old 42%
# the band started at 185px, eleven pixels below the bottom of the ribbon.
hero_pos: "22% 0%"
og_image: "assets/img/og/mool-award.jpg"
award_badge: "Kyoorius Design Award 2021"
meta:
  - label: Role
    value: Visual design · Product UI
  - label: Duration
    value: 6 months
  - label: Year
    value: 2021
  - label: Tools
    value: Figma
  - label: Team
    value: Leaf Design Studio
  - label: Case Study
    value: View on Leaf Design
    url: https://www.leafdesign.co/work/mool
highlights:
  - value: Product UI
    label: shipped banking app
  - value: "6 months"
    label: design timeline
  - value: Kyoorius
    label: Design Award · 2021
quick_read: >
  I led the visual design for Mool's product experience, turning regional references into a working interface system for people often underserved by digital banking. The result paired culturally familiar cues with clear, high-contrast financial information.
cover_summary: A culturally resonant banking app built for underserved communities in India.
refl_bg: "5.mool/reflection.png"
reflection: >
  Regional motifs carry the brand through illustration, empty states and confirmations, while balances, dates and account numbers remain neutral and precise. The split lets the interface feel locally familiar without making financial information decorative.
decisions:
  - title: "Folk art inside the system"
    short: "Regional motifs live in illustrations, empty states and confirmations."
    cost: "Slower to extend. New screens need someone who knows the references."
    choice: "Built the folk-art vocabulary into the system, not onto it"
    why: >
      Every fintech product aimed at this audience looked like a Western banking app that had been translated. The
      visual language itself said the product came from somewhere else. Regional motifs went into the illustration
      set, the empty states and the transaction confirmations, so the ornament carried meaning about belonging
      rather than sitting on top of a neutral layout as decoration.
    tradeoff: >
      It made the design system slow to extend. A new screen could not be assembled from generic components.
      Someone had to decide which regional vocabulary it belonged to, and that decision needed a person who knew the
      reference.
  - title: "Plain numbers"
    short: "Balances and dates stay neutral, high contrast and tabular."
    cost: "Dense screens still feel split between two voices."
    choice: "Kept the numbers plain while the rest of the interface stayed rich"
    why: >
      Trust in a banking app is won or lost at the balance. Whatever richness the surrounding screen carried,
      amounts, dates and account numbers stayed in one neutral face at high contrast with tabular figures, so
      nothing about the styling could be misread as a flourish placed over someone's money.
    tradeoff: >
      The two voices share a screen, and on the dense views (statements, full transaction history) the split reads
      as unresolved rather than deliberate. It is the part of the system I would rebuild first.
  - title: "One step per screen"
    short: "Built for people new to smartphones, with explicit confirmation."
    cost: "Experienced users tap more."
    choice: "Designed for a first-time smartphone user, not a first-time banking user"
    why: >
      The assumption everyone starts with is that the gap is financial literacy. The harder gap was interface
      literacy: for a meaningful share of this audience, this was among the first apps they had installed. Flows
      were built around one decision per screen, explicit confirmation, and no gesture that had to be discovered
      before it could be used.
    tradeoff: >
      It costs experienced users taps. Someone moving money between their own accounts for the twentieth time goes
      through the same paced flow as someone doing it for the first time, and there is no express path for them.
next_steps: >
  The app shipped and the visual system held, but I never saw it under the network conditions of the places it
  was built for. That is where I would start: a low-bandwidth pass on the illustration set, and a usability
  round with first-time smartphone users in a tier-three town rather than in a studio. The other open thread is
  the two-voice type system. The ornamental and the numeric never fully reconciled on the dense screens, and I
  would rather resolve that than keep defending it.
next_project:
  title: "Encoded"
  url: /encoded/
  desc: 25 artist led AR activations in the American Wing.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img { object-fit: cover !important; height: 100% !important; }
  .cs-grid { align-items: stretch !important; padding: 0 !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid { gap: 16px !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 16px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid { margin-top: 16px !important; }

  /* Grid sizing matches cube-guy */
  .cs-grid {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-item { height: 100% !important; min-height: 0; overflow: hidden !important; }
  .cs-grid--one { grid-template-columns: 1fr !important; height: auto !important; }
  .cs-grid--one + .cs-grid--one { margin-top: 16px !important; }
  .cs-grid--one .cs-grid-item { height: auto !important; }
  .cs-grid--one .cs-grid-item img { height: auto !important; object-fit: contain !important; display: block; }
  .cs-grid-item img {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* Custom hero, natural ratio with vignette */
  .mool-hero {
    margin: 0 !important;
    width: 100%;
    position: relative;
    overflow: hidden;
  }
  .mool-hero img {
    width: 100%;
    display: block;
  }
  .mool-hero::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 10%, transparent 25%, transparent 75%, rgba(0,0,0,0.7) 100%),
      linear-gradient(to right, rgba(0,0,0,0.5) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.5) 100%);
  }

  /* Narrow centered bleed for accent images */
  .cs-bleed--narrow {
    max-width: 800px;
    margin-left: auto !important;
    margin-right: auto !important;
    text-align: center;
  }

  /* Auto horizontal scroll strip, above the shrunk 3-phone board */
  .mool-scroll {
    margin: 40px 0 16px;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 4%, #000 96%, transparent);
  }
  .mool-scroll__track {
    display: flex;
    gap: 16px;
    width: max-content;
    animation: mool-scroll-x 32s linear infinite;
  }
  .mool-scroll:hover .mool-scroll__track {
    animation-play-state: paused;
  }
  .mool-scroll--tall img {
    height: clamp(260px, 34vw, 440px);
  }
  .mool-scroll--reverse .mool-scroll__track {
    animation-direction: reverse;
    animation-duration: 38s;
  }
  /* The gap is a margin on each picture, so the loop point at -50% is exact. */
  .mool-scroll__track {
    gap: 0 !important;
  }
  .mool-scroll__track img {
    margin-right: 16px;
  }
  @media (prefers-reduced-motion: reduce) {
    .mool-scroll {
      overflow-x: auto;
    }
    .mool-scroll__track {
      animation: none;
    }
  }
  .mool-scroll img {
    height: clamp(220px, 30vw, 380px);
    width: auto;
    display: block;
    border-radius: 14px;
  }
  @keyframes mool-scroll-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
</style>

{% comment %}
<!-- ARCHIVED LONG FORM BODY
     Preserved in source. The recruiter path now shows the shipped product
     before the research and removes repeated interface boards. -->
<div class="cs-bleed">
  <img width="2000" height="1108" src="{{ site.baseurl }}/5.mool/store-listing.webp" alt="The Mool app store listing, and the logo construction grid" loading="eager" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">Research</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Customer segmentation to understand the diverse needs of users across the income spectrum.</em></p>
<div class="cs-bleed">
  <img width="1999" height="938" src="{{ site.baseurl }}/5.mool/segmentation.webp" alt="Customer segmentation: Survivor, Provider, Follower, Seekers, Independent, Influencers, mapped from low to high openness to digital tools" loading="lazy" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">The brand</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Mool is the Sanskrit and Hindi word for the point at which something begins. Four colours, each named for what it signals rather than what it is.</em></p>
<!-- Sid: "remove the big blue logo one and instead have the two below it
     get their own full length image, till the grids." Each board takes the
     grid's whole width at its own ratio. -->
<div class="cs-grid cs-grid--one">
  <div class="cs-grid-item"><img width="1800" height="1012" src="{{ site.baseurl }}/5.mool/2.1.webp" alt="The Mool name set beside its meaning" loading="lazy" decoding="async" /></div>
</div>
<div class="cs-grid cs-grid--one">
  <div class="cs-grid-item"><img width="1600" height="866" src="{{ site.baseurl }}/5.mool/2.2.png" alt="The four brand colours: Freedom Blue, Auspicious Red, Growth Green, Stability Blue" loading="lazy" decoding="async" /></div>
</div>

<p class="cube-cap cube-cap--above"><em>Tone of voice: simple, direct, thoughtful, uplifting, human.</em></p>
<div class="cs-bleed">
  <img width="1800" height="602" src="{{ site.baseurl }}/5.mool/3.webp" alt="The tone of voice page from the brand guidelines" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Little design decisions along the way: the performance chart, the splash quote, a goal timeline card, the icon set, the debit card.</em></p>
<div class="mool-scroll" aria-hidden="true">
  <div class="mool-scroll__track">
    <img width="1198" height="1274" src="{{ site.baseurl }}/5.mool/snip-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1282" src="{{ site.baseurl }}/5.mool/snip-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="1204" height="1278" src="{{ site.baseurl }}/5.mool/snip-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="1196" height="1284" src="{{ site.baseurl }}/5.mool/snip-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1278" src="{{ site.baseurl }}/5.mool/snip-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="1198" height="1274" src="{{ site.baseurl }}/5.mool/snip-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1282" src="{{ site.baseurl }}/5.mool/snip-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="1204" height="1278" src="{{ site.baseurl }}/5.mool/snip-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="1196" height="1284" src="{{ site.baseurl }}/5.mool/snip-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1278" src="{{ site.baseurl }}/5.mool/snip-5.webp" alt="" loading="lazy" decoding="async" />
  </div>
</div>

<!-- HERO, moved after the brand section -->
<div class="mool-hero">
  <img width="1600" height="918" src="{{ site.baseurl }}/5.mool/0.webp" alt="Mool banking app on a phone, with its illustrated interface visible" loading="lazy" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">The product</h2>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="2400" height="1416" src="{{ site.baseurl }}/5.mool/4.jpg" alt="Monthly income and expenses, drawn as a ring and a bar chart" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1920" height="1729" src="{{ site.baseurl }}/5.mool/4.2.webp" alt="The Mool dashboard on a phone, bank balance and investment balance" loading="lazy" decoding="async" /></div>
</div>

<p class="cube-cap cube-cap--above"><em>Easy management and consciousness of money: keep track of everyday spending, bills and expenses.</em></p>
<div class="cs-bleed">
  <img width="1920" height="1188" src="{{ site.baseurl }}/5.mool/money-mgmt.webp" alt="Bank account trends: expenses, incoming and monthly balance drawn as donut and bar charts" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="1170" src="{{ site.baseurl }}/5.mool/5.webp" alt="The marketing site: be good with money" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="1062" src="{{ site.baseurl }}/5.mool/6.webp" alt="Onboarding screens: bank where your roots are valued, prosper into the new world, finance a dream at your fingertips" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Goals are written as questions, in the words people already use for them. Can I send my kid to her dream school.</em></p>
<div class="cs-bleed">
  <img width="1800" height="780" src="{{ site.baseurl }}/5.mool/7.webp" alt="A savings goal screen phrased as a question" loading="lazy" decoding="async" />
</div>

<div class="mool-scroll" aria-hidden="true">
  <div class="mool-scroll__track">
    <img width="960" height="1208" src="{{ site.baseurl }}/5.mool/scroll-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="883" src="{{ site.baseurl }}/5.mool/scroll-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="679" height="721" src="{{ site.baseurl }}/5.mool/scroll-6.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1208" src="{{ site.baseurl }}/5.mool/scroll-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="883" src="{{ site.baseurl }}/5.mool/scroll-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="679" height="721" src="{{ site.baseurl }}/5.mool/scroll-6.webp" alt="" loading="lazy" decoding="async" />
  </div>
</div>

<!-- Sid: "make this ui much smaller, like 50 percent." Three phone screens
     composited into one board; at full bleed width each phone was
     oversized against the surrounding single screenshots. -->
<div class="cs-bleed" style="max-width: 50%; margin-left: auto; margin-right: auto;">
  <img width="1800" height="2390" src="{{ site.baseurl }}/5.mool/8.webp" alt="Bank account, balance and investments, and goals and plans" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed" style="text-align:center;">
  <img width="1800" height="782" src="{{ site.baseurl }}/5.mool/9.webp" alt="A home-ownership goal written as a question: can I buy a home in this city" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="1002" src="{{ site.baseurl }}/5.mool/10.webp" alt="Payments and transfers, debit card controls, and the card itself" loading="lazy" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">In the world</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Out of home, the brand argues for three words rather than a product: Empathy, Equality, Freedom.</em></p>
<div class="cs-bleed">
  <img width="1920" height="1133" src="{{ site.baseurl }}/5.mool/13.jpg" alt="Out-of-home posters at a bus shelter" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1919" height="2000" src="{{ site.baseurl }}/5.mool/closing-banking.webp" alt="One India unified by better banking: the Mool marketing site footer" loading="lazy" decoding="async" />
</div>
{% endcomment %}
<div class="mf-case"><div class="case-story"><div class="proj-body" id="case-archive">
<header class="mf-context"><h1>Mool</h1><p>Banking built for communities underserved by digital products.</p><dl><div><dt>Role</dt><dd>Visual design · Product UI</dd></div><div><dt>Team</dt><dd>Leaf Design Studio</dd></div><div><dt>Year</dt><dd>2021</dd></div></dl></header>
{% include mool_flow.html %}
<noscript><p class="mf-fallback">This walkthrough needs JavaScript to change screens. <a href="{{ site.baseurl }}/5.mool/scroll-4.webp">View the original monthly plan: ₹5,000 due on the seventh.</a> No account is connected and no money moves.</p></noscript>
<section class="mf-board" aria-label="Original Mool UI examples"><h2>Plain numbers, familiar language.</h2><p>Original interface details. Amounts, returns and goals are example UI content.</p><div class="mf-board__pair"><figure><a href="{{ site.baseurl }}/5.mool/snip-1.webp" target="_blank" rel="noopener"><img width="1198" height="1274" src="{{ site.baseurl }}/5.mool/snip-1.webp" alt="Original performance chart comparing an example portfolio with its benchmark" loading="lazy"></a><figcaption>Performance and benchmark, with distinct labels.</figcaption></figure><figure><a href="{{ site.baseurl }}/5.mool/snip-3.webp" target="_blank" rel="noopener"><img width="1204" height="1278" src="{{ site.baseurl }}/5.mool/snip-3.webp" alt="Original example bike goal with target amount and date" loading="lazy"></a><figcaption>A goal with an amount and date.</figcaption></figure></div><figure class="mf-store"><div class="cs-bleed">
  <img width="2000" height="1108" src="{{ site.baseurl }}/5.mool/store-listing.webp" alt="The Mool app store listing and logo construction" loading="eager" decoding="async" />
</div><figcaption>Original Mool listing and identity presentation. <a href="{{ site.baseurl }}/5.mool/store-listing.webp" target="_blank" rel="noopener">Inspect original</a></figcaption></figure></section>
<details class="mf-originals"><summary>Original cover and screen boards</summary><div class="mf-originals__body"><p><a href="https://www.leafdesign.co/work/mool" target="_blank" rel="noopener">Original studio case study</a></p><p>{{ page.quick_read }}</p><section aria-label="Original design decisions">{% for decision in page.decisions %}<h3>{{ decision.title }}</h3><p>{{ decision.why }}</p><p>{{ decision.tradeoff }}</p>{% endfor %}</section><figure><img src="{{ site.baseurl }}/5.mool/cover-award.webp" alt="Original Mool cover and Kyoorius award presentation" loading="lazy" decoding="async"></figure>

<div class="cs-section" id="mool-shipped">
  <h2 class="cs-section-label">Shipped</h2>
</div>

<p class="cube-cap cube-cap--above"><em>My remit: the visual system and product UI.</em></p>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1920" height="1729" src="{{ site.baseurl }}/5.mool/4.2.webp" alt="The Mool dashboard showing bank and investment balances" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="780" src="{{ site.baseurl }}/5.mool/7.webp" alt="A savings goal written as a question in everyday language" loading="lazy" decoding="async" /></div>
</div>

<div class="mool-scroll mool-scroll--tall" role="img" aria-label="Mool screens: bank account, goals, investments and splash">
  <div class="mool-scroll__track">
    <img width="960" height="1208" src="{{ site.baseurl }}/5.mool/scroll-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="883" src="{{ site.baseurl }}/5.mool/scroll-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="679" height="721" src="{{ site.baseurl }}/5.mool/scroll-6.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1208" src="{{ site.baseurl }}/5.mool/scroll-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="883" src="{{ site.baseurl }}/5.mool/scroll-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="960" height="1207" src="{{ site.baseurl }}/5.mool/scroll-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="679" height="721" src="{{ site.baseurl }}/5.mool/scroll-6.webp" alt="" loading="lazy" decoding="async" />
  </div>
</div>
<div class="mool-scroll mool-scroll--reverse" role="img" aria-label="Mool interface details: performance chart, splash line, goal card, icons and debit card">
  <div class="mool-scroll__track">
    <img width="1198" height="1274" src="{{ site.baseurl }}/5.mool/snip-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1282" src="{{ site.baseurl }}/5.mool/snip-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="1204" height="1278" src="{{ site.baseurl }}/5.mool/snip-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="1196" height="1284" src="{{ site.baseurl }}/5.mool/snip-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1278" src="{{ site.baseurl }}/5.mool/snip-5.webp" alt="" loading="lazy" decoding="async" />
    <img width="1198" height="1274" src="{{ site.baseurl }}/5.mool/snip-1.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1282" src="{{ site.baseurl }}/5.mool/snip-2.webp" alt="" loading="lazy" decoding="async" />
    <img width="1204" height="1278" src="{{ site.baseurl }}/5.mool/snip-3.webp" alt="" loading="lazy" decoding="async" />
    <img width="1196" height="1284" src="{{ site.baseurl }}/5.mool/snip-4.webp" alt="" loading="lazy" decoding="async" />
    <img width="1206" height="1278" src="{{ site.baseurl }}/5.mool/snip-5.webp" alt="" loading="lazy" decoding="async" />
  </div>
</div></div></details>
<script src="{{ site.baseurl }}/assets/js/mool-scroll-media.js" defer></script>

<div class="cs-section" id="mool-problem">
  <h2 class="cs-section-label">The problem</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Six kinds of users, with very different comfort around digital tools.</em></p>
<div class="cs-bleed ph-hide">
  <img width="1999" height="938" src="{{ site.baseurl }}/5.mool/segmentation.webp" alt="Customer segments mapped by income and openness to digital tools" loading="lazy" decoding="async" />
</div>
{% include mool_segments.html %}

<div class="cs-section" id="mool-system">
  <h2 class="cs-section-label">Visual system</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Folk art carries the brand. Money stays plain and precise.</em></p>
<div class="cs-grid cs-grid--one">
  <div class="cs-grid-item"><img width="1600" height="866" src="{{ site.baseurl }}/5.mool/2.2.png" alt="The four Mool brand colors and the meanings assigned to them" loading="lazy" decoding="async" /></div>
</div>
<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="602" src="{{ site.baseurl }}/5.mool/3.webp" alt="Mool tone of voice and writing principles" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1062" src="{{ site.baseurl }}/5.mool/6.webp" alt="Onboarding screens combining regional illustration with clear product language" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-section" id="mool-decisions">
  <h2 class="cs-section-label">Trust</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Goals are written in the words people already use.</em></p>
<div class="cs-bleed">
  <img width="1920" height="1188" src="{{ site.baseurl }}/5.mool/money-mgmt.webp" alt="Income, expenses, and monthly balance shown through clear charts" loading="lazy" decoding="async" />
</div>
<div class="cs-bleed">
  <img width="1800" height="1002" src="{{ site.baseurl }}/5.mool/10.webp" alt="Payments, transfers, and debit card controls" loading="lazy" decoding="async" />
</div>

<div class="cs-section" id="mool-outcome">
  <h2 class="cs-section-label">In the world</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Out of home, the campaign speaks about empathy, equality and freedom.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><img width="1920" height="1133" src="{{ site.baseurl }}/5.mool/13.jpg" alt="Mool outdoor campaign at a bus shelter" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1919" height="2000" src="{{ site.baseurl }}/5.mool/closing-banking.webp" alt="Mool campaign closing statement about better banking" loading="lazy" decoding="async" /></div>
</div>

</div></div></div>
