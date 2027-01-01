---
layout: project
permalink: /b-plus-b/
why: "After hours reading anonymous thoughts on the Strangers Project, I wanted to ask people one simple question: what feels beautiful, and what feels broken."
project_title: Broken and Beautiful
proj_num: "05"
tagline: "A public interaction project inspired by the Strangers Project. After hours reading anonymous thoughts there, I wanted to recreate that sense of shared emotion by asking one simple question: what feels beautiful, and what feels broken."
quick_read: "Built and ran a public interaction piece in New York that gathered 285+ anonymous answers to one question: what feels beautiful, and what feels broken."
opening_layout: paired
cover_summary: "I asked New Yorkers what felt beautiful and what felt broken."
category: Research · Public Art
year: 2024
hero_bg: "radial-gradient(ellipse at 70% 40%, #1a0d0d 0%, #0d0505 50%, #030101 100%)"
hero_video: "5.bb/d8.mp4"
hero_image: "5.bb/cover.jpg"
hero_size: [1600, 896]
hero_pos: "50% 55%"
og_image: "assets/img/og/b-plus-b.jpg"
meta:
  - label: Role
    value: Research, design and build
  - label: Year
    value: "2024"
  - label: Tools
    value: Vercel · Backend · Web Interface
  - label: Context
    value: Independent public art
  - label: Watch Experience
    value: "Watch the process"
    url: "https://www.youtube.com/watch?v=zUG-hui0tkw"
highlights:
  - value: "285+"
    label: public responses
  - value: "2 days"
    label: interface build
  - value: NYC
    label: public interaction
reflection: >
  I built the interface in two days, then read every response. One person wrote “my grandmother at 3am.” I kept thinking about the time of night. A list of choices might have given me “family” and lost that detail.
refl_bg: "5.bb/board2.2.mp4"
# Was Shot on iPhone, now hidden from the grid. Rerouted to what that page
# pointed at, so the handover chain stays a complete cycle over the thirteen
# projects that are actually on /works/.
next_project:
  title: "Illustrations"
  url: /illustrations/
  desc: Thirty songs in drawings and a typeface built from musical notes.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img, .cs-bleed video { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 16px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid, .cs-grid + .cs-grid { margin-top: 16px !important; }

  /* Grid sizing matches cube-guy */
  .cs-grid {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-item { height: 100% !important; min-height: 0; overflow: hidden !important; }
  .cs-grid-item img, .cs-grid-item video {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* Keep names clear of the native playback controls. */
  .interview-wrap { position: relative; }
  .interview-name {
    position: absolute;
    top: 12px; left: 12px;
    pointer-events: none;
    font-size: 14px;
    line-height: 1.4;
    color: white;
    background: rgba(0,0,0,0.72);
    padding: 4px 8px;
  }
</style>

<div class="cs-section" id="case-decisions"><h2 class="cs-section-label">One question, 285+ answers</h2></div>
<p class="cube-cap">People could write on a board in Union Square Park or leave an anonymous response online. I kept the question open so they could use their own words.</p>
<div class="cs-bleed-full">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata" aria-label="Responses to Broken and Beautiful">
    <source data-src="{{ site.baseurl }}/5.bb/d8.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-section" id="bb-responses"><h2 class="cs-section-label">Street interviews</h2></div>
<p class="cube-cap">I interviewed 15 people in New York. These clips are silent.</p>
<div class="cs-bleed interview-wrap">
  <video width="1440" height="810" id="int-russell" aria-label="Silent interview with Russell" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/assets/img/bb-russell-poster.jpg">
    <source data-src="{{ site.baseurl }}/5.bb/russell.mp4" type="video/mp4" />
  </video>
</div>
<details class="case-layer" id="bb-archive"><summary>Build process, response boards and more interviews</summary>
<!-- SECTION: THE STAND -->
<div class="cs-section">
  <h2 class="cs-section-label">The stand</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Where in New York can you go to cry?</em></p>
<div class="cs-zoom">
  <div class="cs-zoom__frame">
    <img
      width="1800" height="948"
      style="--zx: 14%; --zy: 18%; --zs: 1.4"
      src="{{ site.baseurl }}/5.bb/2.webp"
      alt="Pushing into a Reddit thread on r/AskNYC that asks for the best spots to cry in the city"
      loading="lazy"
      decoding="async"
    />
  </div>
  <p class="cs-zoom__label">On r/AskNYC, people suggested a bridge, a cemetery and a waterfall.</p>
</div>

<div class="cs-bleed">
  <img width="1600" height="932" src="{{ site.baseurl }}/5.bb/3.webp" alt="Research references" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above">
  <em>What I wanted the space to feel like: quiet enough to think, open enough not to feel alone.</em>
</p>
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

<div class="cs-rail cs-rail--boards" tabindex="0" role="group" aria-label="References and prototype, scroll sideways">
  <figure class="cs-rail-item">
  <img width="1600" height="744" src="{{ site.baseurl }}/5.bb/4.webp" alt="Space reference: what it should feel like" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1600" height="520" src="{{ site.baseurl }}/5.bb/5.webp" alt="The cardboard prototype, the responses plotted by emotion, and a sketch of the stand on a Manhattan street" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
  <img width="1600" height="900" src="{{ site.baseurl }}/5.bb/6.webp" alt="In the city's rush, we often feel small. This space is an oasis, a break from it all" loading="lazy" decoding="async" />
  </figure>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/1.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/1.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<p class="cube-cap cube-cap--above"><em>I borrowed the shape of a stop sign to invite people to pause.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/board1.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="587" height="666" src="{{ site.baseurl }}/5.bb/board1.3.webp" alt="The stand" loading="lazy" decoding="async" />
  </div>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/board2.1.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above">
  <em>Moment of truth. Union Square Park.</em>
</p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/board2.2.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/board3.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/board4.mp4" type="video/mp4" />
    </video>
  </div>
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
<div class="cs-rail cs-rail--fit" tabindex="0" role="group" aria-label="People using the board, scroll sideways">
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
  <source data-src="{{ site.baseurl }}/5.bb/board5.mp4" type="video/mp4" />
  </video>
  </figure>
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
  <source data-src="{{ site.baseurl }}/5.bb/board6.mp4" type="video/mp4" />
  </video>
  </figure>
  <figure class="cs-rail-item">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
  <source data-src="{{ site.baseurl }}/5.bb/board7.mp4" type="video/mp4" />
  </video>
  </figure>
</div>

<!-- SECTION: THE SITE -->
<div class="cs-section">
  <h2 class="cs-section-label">The website</h2>
</div>

<p class="cube-cap cube-cap--above"><em>The website let people read each other’s stories and add their own.</em></p>

<div class="cs-bleed-full">
  <img width="1600" height="746" src="{{ site.baseurl }}/5.bb/branding.webp" alt="Broken and Beautiful branding" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/d1.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/d2.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>Each poster a small bet on which stranger stops long enough to scan.</em></p>
<div class="cs-bleed">
  <img width="1600" height="600" src="{{ site.baseurl }}/5.bb/d3.webp" alt="QR code poster variations" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1600" height="608" src="{{ site.baseurl }}/5.bb/d4.webp" alt="Poster variations" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Responses coming in. What felt broken, and what felt beautiful.</em></p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/d5.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above">
  <em>Union Square subway.</em>
</p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/d6.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/d6.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<p class="cube-cap cube-cap--above"><em>Words people kept using, given visual shape. Not illustrating, just looking.</em></p>
<div class="cs-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/d7.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/d7.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- SECTION: STREET INTERVIEWS -->
<div class="cs-section">
  <h2 class="cs-section-label">More interviews</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Silent clips from the street interviews.</em></p>

<div class="cs-grid">
  <div class="cs-grid-item interview-wrap">
    <video width="1440" height="810" id="int-john" aria-label="Silent interview with John" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/john.mp4" type="video/mp4" />
    </video>
    <span class="interview-name">John</span>
  </div>
  <div class="cs-grid-item interview-wrap">
    <video width="1440" height="810" id="int-karis" aria-label="Silent interview with Karis" autoplay muted loop playsinline preload="metadata">
      <source data-src="{{ site.baseurl }}/5.bb/karis.mp4" type="video/mp4" />
    </video>
    <span class="interview-name">Karis</span>
  </div>
</div>

<div class="cs-bleed interview-wrap">
  <video width="1440" height="810" id="int-tsing" aria-label="Silent interview with Tsing" autoplay muted loop playsinline preload="metadata">
    <source data-src="{{ site.baseurl }}/5.bb/tsing.mp4" type="video/mp4" />
  </video>
  <span class="interview-name">Tsing</span>
</div>

</details>
