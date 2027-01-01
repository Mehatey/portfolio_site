---
layout: project
permalink: /alpha-stockathon/
why: "I was still learning the stock market myself, so every level had to teach one idea through a consequence."
project_title: Alpha Stockathon
proj_num: "14"
tagline: >
  A Figma concept built over three days for a four-day pixel-art stock market game brief. Its question and consequence screens explore how a choice could teach one financial idea; learning outcomes and a playable build were not tested.
quick_read: "A Figma game concept built in three days for a four-day stock-market brief."
cover_summary: "I designed a stock market quiz as a duel with a dragon."
category: UI · Gamification
year: 2021
hero_bg: "radial-gradient(ellipse at 55% 45%, #0d0d1a 0%, #07070d 50%, #020205 100%)"
hero_image: "10.alpha/28.webp"
hero_size: [1800, 1312]
opening_layout: paired
og_image: "assets/img/og/alpha-stockathon.jpg"
meta:
  - label: Role
    value: Game and interface designer
  - label: Time spent
    value: 3 days
  - label: Year
    value: 2021
  - label: Tools
    value: Figma · Pixel Art
  - label: Context
    value: Solo Figma concept
highlights:
  - value: 3 days
    label: research to prototype
  - value: Pixel art
    label: financial learning system
  - value: Solo
    label: product concept & UI
reflection: >
  The brief gave me four days. I built the screens in three while I was still learning how trading worked. Pixel art let me move quickly, but changing a level meant redrawing it.
refl_bg: "10.alpha/reflection.jpg"
next_project:
  title: "M Health Fairview"
  url: /m-health-fairview/
  desc: Find care for today or book a later visit.
---

<style>
  .proj-hero { background-color: #0d0d1a !important; }
  @media (max-width: 599px) {
    /* Keep the question, player and consequence UI together on phone. */
    .proj-hero {
      min-height: 0 !important;
      height: auto !important;
      aspect-ratio: 1800 / 1312 !important;
    }
  }

  /* cs-bleed: natural-ratio for sparse photo-essay layout */
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }

  .proj-body .cube-cap a { text-decoration: underline; text-underline-offset: 3px; }
  .alpha-process-frame { max-width: 720px; margin: 40px 0 0; }
  .alpha-process-frame img { display: block; width: 100%; height: auto; margin-top: 16px; }
</style>

<div class="cs-section" id="alpha-decision"><h2 class="cs-section-label">The cost of a wrong answer</h2></div>
<p class="cube-cap">The dragon asks <a href="{{ site.baseurl }}/10.alpha/28.webp">when a day trader sells</a>. Pick the next morning and <a href="{{ site.baseurl }}/10.alpha/29.1.webp">the dragon breathes fire</a>. Losing health stands in for losing money.</p>
<div class="cs-bleed" data-zoom><img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/29.1.webp" alt="The dragon breathes fire after the player chooses to hold overnight." loading="lazy" decoding="async" /></div>
<p class="cube-cap" id="case-decisions">Figma concept only. No playable demo or measured learning results.</p>

<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->
<div class="cs-rail cs-rail--fit" style="--strip-height: 45cqw" tabindex="0" role="group" aria-label="Game brief and competitive research, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1800" height="1016" src="{{ site.baseurl }}/10.alpha/0.webp" alt="The brief: design a gamified desktop application that teaches people to trade and learn about the stock market, in four days" loading="eager" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1012" src="{{ site.baseurl }}/10.alpha/1.webp" alt="A stock market simulator game for people who want to learn about investing in a fun manner" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="2400" height="1236" src="{{ site.baseurl }}/10.alpha/2.png" alt="Competitive landscape, plotted from simulating to learning and from gamified to earnest" loading="lazy" decoding="async" />
  </figure>
</div>

<p class="cube-cap cube-cap--above"><em>Early sketches for the trading game</em></p>
<div class="cs-grid">
  <div class="cs-grid-item"><img width="1604" height="1156" src="{{ site.baseurl }}/10.alpha/3.1.webp" alt="Early concept sketches: factions, a stock price race, choose your fighter" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1516" height="1076" src="{{ site.baseurl }}/10.alpha/3.2.webp" alt="Working notes on rules, hurdles and how a stock market simulator differs from the real market" loading="lazy" decoding="async" /></div>
</div>

<p class="cube-cap cube-cap--above"><em>Stock Baba guides the player through four locations.</em></p>
<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->

<div class="cs-rail cs-rail--fit" style="--strip-height: 54cqw" tabindex="0" role="group" aria-label="Characters and locations, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1440" height="916" src="{{ site.baseurl }}/10.alpha/4.png" alt="Name your hero, and begin the adventure" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1110" src="{{ site.baseurl }}/10.alpha/5.webp" alt="The three characters: Stock Baba the guide, the Dragon, and the Hero" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1146" src="{{ site.baseurl }}/10.alpha/6.webp" alt="The four places in the world: the racecourse of stallions, the tavern of legend, the garden of optimism, the library of eternal knowledge" loading="lazy" decoding="async" />
  </figure>
</div>

<p class="cube-cap cube-cap--above"><em>From the city map to the trading library</em></p>
<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->

<div class="cs-rail cs-rail--fit" style="--strip-height: 42cqw" tabindex="0" role="group" aria-label="Map and trading lessons, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1800" height="872" class="breathe" src="{{ site.baseurl }}/10.alpha/7.webp" alt="The screen set at a glance" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/8.webp" alt="The city map, with Stock Baba introducing himself outside the library" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1256" src="{{ site.baseurl }}/10.alpha/9.webp" alt="The dragon arrives on the city map" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1314" src="{{ site.baseurl }}/10.alpha/10.webp" alt="Inside the library of eternal knowledge, unlocking stock market strategies" loading="lazy" decoding="async" />
  </figure>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1314" src="{{ site.baseurl }}/10.alpha/11.1-fixed.webp" alt="Situational trading, taught as the cheetah: quick, agile, volatile" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1268" src="{{ site.baseurl }}/10.alpha/11.2.webp" alt="Stock market indicators, as a chaptered module with unemployment and interest rates" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1270" src="{{ site.baseurl }}/10.alpha/12.1.webp" alt="Positional trading, taught as the eagle: quick to enter and exit, sharp eye" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1278" src="{{ site.baseurl }}/10.alpha/12.2.webp" alt="Growth investing, taught as the horse: stamina, long game, durable" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1800" height="1222" src="{{ site.baseurl }}/10.alpha/13.webp" alt="A side-scrolling section where the hero finds a sword" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1310" src="{{ site.baseurl }}/10.alpha/17.1.webp" alt="The city map with the route to the racecourse marked" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1312" src="{{ site.baseurl }}/10.alpha/17.2.webp" alt="Entering the racecourse: bet on a horse, where each company is a horse" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1800" height="1184" src="{{ site.baseurl }}/10.alpha/18.webp" alt="The stock browser, sorted by category, with the most popular stallions" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/19.1.webp" alt="Buying a stock: quantity, duration and risk, with the price chart behind" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1308" src="{{ site.baseurl }}/10.alpha/19.2.webp" alt="Your bet has been placed" loading="lazy" decoding="async" /></div>
</div>

<!-- ── A RUN OF PEERS IS A RAIL, NOT A COLUMN ─────────────────────────
     Sid: "think about where we can have horizontally scrollable media,
     because a lot of the media are sometimes similar ... it becomes a
     long-ass scroll of just the same type of thing."

     These are peers with no reading order -- consecutive full-bleed frames of
     the same kind, each about 780px tall, so three of them is two and a half
     screens of vertical scroll spent on one idea. Sideways they are one
     screen, and the fact that they are a set becomes visible instead of being
     something a reader has to remember from four swipes ago.

     Only runs of three or more convert. Two frames read as a pair and a pair
     reads better stacked; a rail with two items in it is a scrollbar with
     nothing to scroll. -->
<div class="cs-rail cs-rail--fit" style="--strip-height: 57cqw" tabindex="0" role="group" aria-label="Portfolio, garden and tavern, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/21.webp" alt="The portfolio dashboard: account value, best and worst stock, and holdings by breed" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/22.webp" alt="The garden of optimism, where the portfolio is managed as a garden" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1800" height="1176" src="{{ site.baseurl }}/10.alpha/23.webp" alt="The tavern, where you can view the leaderboard, talk to other students and read news" loading="lazy" decoding="async" />
  </figure>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="1137" src="{{ site.baseurl }}/10.alpha/24.1.png" alt="The leaderboard, showing the top five contestants" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/24.2.webp" alt="Alpha Thoners 2022, the in-game discussion group" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1800" height="560" src="{{ site.baseurl }}/10.alpha/25.webp" alt="Power-up cards: double trouble, three day streak, bottoms up" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="566" src="{{ site.baseurl }}/10.alpha/26.webp" alt="More power-up cards: rare shot, three musketeers, angel investor" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/27.1.webp" alt="Reaching level two" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1800" height="1156" src="{{ site.baseurl }}/10.alpha/27.2.webp" alt="Finishing the first quest and being given a magic key" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/27.3.webp" alt="A castle level, with a shield to pick up" loading="lazy" decoding="async" />
</div>

<details class="alpha-process-frame"><summary>Exploratory correct-answer frame</summary><p>This original process frame retains a stock-image watermark; it is not presented as cleared final artwork.</p><img width="1800" height="1280" src="{{ site.baseurl }}/10.alpha/29.2.webp" alt="Exploratory correct-answer concept with original watermark preserved" loading="lazy" decoding="async" /></details>

<p class="cube-cap cube-cap--above"><em>Poster concepts</em></p>
<div class="cs-bleed">
  <img width="1800" height="900" src="{{ site.baseurl }}/10.alpha/30.webp" alt="Posters for the game: fun, and for everyone, and easy" loading="lazy" decoding="async" />
</div>
