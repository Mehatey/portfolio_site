---
layout: project
permalink: /cube-guy/
why: "He is a character I have been building since 2018, a square in an unfamiliar world adding sides."
project_title: Cube of Creations
proj_num: "01"
tagline: A character built since 2018. A square in an unfamiliar world, collecting insights, adding sides, becoming a cube.
quick_read: >
  Cube of Creations is a character world developed since 2018 through a short film, game, and interactive build. I created the character, visual language, and technical world across each format.
cover_summary: "A character world told through a short film, game, and interactive build."
category: Film · Game · Character
year: 2018-2025
hero_bg: "radial-gradient(ellipse at 35% 55%, #0d1a1a 0%, #060d0d 50%, #020505 100%)"
hero_image: "2.cube/cover-1600.webp"
og_image: "assets/img/og/cube-guy.jpg"
meta:
  - label: Year
    value: "2018-2025"
  - label: Client
    value: Self Initiated
  - label: Role
    value: Director · Designer · Developer
  - label: Tools
    value: Unreal Engine
highlights:
  - value: 2018-2025
    label: character world
  - value: "3"
    label: film · game · character
  - value: Unreal
    label: engine & interactive build
decisions:
  - title: "One character, three formats"
    short: "Film, game and interactive build share the same Cube Guy."
    cost: "Each format's problems had to be solved around him."
    choice: "Kept the character and its idea constant across film, game, and interactive build instead of redesigning it per format"
    why: >
      The medium kept shifting, across a 17-minute film, a playable game and an interactive build in Unreal, and the character did not need to change to survive any of it. That stability is what let years of work read as one world rather than three separate experiments.
    tradeoff: >
      Staying faithful to the original idea meant the hard problems each format raised had to be solved around the character rather than by changing it.
  - title: "Built interactivity from scratch"
    short: "Slower, but I came out understanding how it works."
    cost: "I lost work and rebuilt sections more than once."
    choice: "Built the game's interactivity from scratch rather than starting from an existing system"
    why: >
      Learning by breaking things is slower, but it is also the reason I came out understanding the work in a way I could not have otherwise.
    tradeoff: >
      It cost real versions. I lost work and rebuilt sections more than once getting there.
reflection: >
  Years of sketching became a 17-minute film, something finished that I could actually share, and that alone made it one of the most fulfilling things I had made.

  The game was harder. Building interactivity from scratch meant learning by breaking things. I lost versions, rebuilt sections, and came out understanding the work in a way I could not have otherwise. What surprised me most was how little the idea needed to change through all of it. The medium kept shifting. The character did not.
refl_bg: "2.cube/5.mp4"
# The next links form one path through the projects, product work first. Alpha Stockathon is
# left out of it on purpose: it is the weakest piece to end a case study on.
next_project:
  title: "Naavo"
  url: /naavo/
  desc: An Ayurveda identity across packaging, retail and guided products.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: contain !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  /* margin-left/right: 0 was here on both, which opted this page out of the
     media breakout every other case study uses and left its grids sitting 13px
     inside the plates above and below them. Padding still zeroed; the
     horizontal position is the system's to decide. */
  .cs-grid {
    gap: 16px !important;
    align-items: stretch !important;
    padding: 0 !important;
  }
  .cs-grid-3 {
    padding: 0 !important;
  }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 16px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed { margin-top: 16px !important; }
  .cs-bleed + .cs-grid { margin-top: 16px !important; }

  /* Section dividers use global template styling */

  /* Conception grids: fixed height, cover to fill, slow drift */
  .cs-grid, .cs-grid-3 {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-3 {
    grid-template-columns: 1fr 1fr 1fr !important;
  }
  .cs-grid-item {
    height: 100% !important;
    min-height: 0;
    overflow: hidden !important;
  }
  .cs-grid-item img, .cs-grid-item video {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* Slow drift on conception grids */
  @keyframes driftLeft  { 0%,100% { transform: translateX(0); } 50% { transform: translateX(-14px); } }
  @keyframes driftRight { 0%,100% { transform: translateX(0); } 50% { transform: translateX(14px); } }
  .cs-grid:not(.film-grid) .cs-grid-item:nth-child(1),
  .cs-grid-3 .cs-grid-item:nth-child(1) { animation: driftRight 9s ease-in-out infinite; }
  .cs-grid:not(.film-grid) .cs-grid-item:nth-child(2),
  .cs-grid-3 .cs-grid-item:nth-child(2) { animation: driftLeft 11s ease-in-out infinite; }
  .cs-grid-3 .cs-grid-item:nth-child(3) { animation: driftRight 7s ease-in-out infinite; }

  /* Film grids: tight stacking, no drift */
  .film-grid .cs-grid-item img, .film-grid .cs-grid-item video { object-fit: contain !important; object-position: center center !important; }
  .film-grid .cs-grid-item:nth-child(1), .film-grid .cs-grid-item:nth-child(2) { animation: none; }
  .film-grid--no-top { margin-top: 0 !important; }
  .cs-grid--left-heavy { grid-template-columns: 3fr 2fr; }
  .cube-film-cta {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-top: 18px;
    padding: 12px 18px;
    border: 1px solid currentColor;
    border-bottom: 1px solid currentColor !important;
    border-radius: 999px;
    color: inherit;
    font-size: 14px;
    line-height: 1.2;
    text-decoration: none;
  }
  .cube-film-cta:hover { background: color-mix(in srgb, currentColor 8%, transparent); }
  .cube-film-cta:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  .cube-film-cta__time { opacity: .65; }
  .cube-model-stage { position: relative; width: 100%; height: clamp(520px, 84svh, 920px); margin: clamp(32px, 4vw, 64px) auto 20px; overflow: hidden; touch-action: pan-y; }
  .cube-model-stage canvas { display: block; width: 100%; height: 100%; }
  .cube-model-stage:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
  .cube-model-stage__fallback { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
  .cube-model-stage.is-ready .cube-model-stage__fallback { display: none; }
  @media (max-width: 760px) { .cube-model-stage { height: min(72svh, 700px); min-height: 470px; margin: 32px auto 24px; } }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .cube-model-stage {
        animation: cube-model-yield linear both;
        animation-timeline: view();
        animation-range: exit 0% exit 85%;
      }
      @keyframes cube-model-yield {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.965); }
      }
    }
  }
  /* The original film still has a black presentation frame baked into it. */
  html body .case-story .cs-bleed.cube-film-still {
    position: relative !important;
    display: block !important;
    aspect-ratio: 932 / 887 !important;
    height: auto !important;
    max-height: none !important;
    overflow: hidden !important;
  }
  html body .case-story .cs-bleed.cube-film-still img {
    position: absolute !important;
    inset: 0 !important;
    display: block !important;
    width: 100% !important;
    height: 100% !important;
    max-width: none !important;
    max-height: none !important;
    object-fit: cover !important;
    object-position: center !important;
    transform: scale(1.2) !important;
  }
  html body .case-story .cs-bleed.cube-film-still:focus-within {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }
  html body main#main .proj-hero.cube-cover {
    position: relative !important;
    display: grid !important;
    place-items: center !important;
    width: 100% !important;
    height: calc(100svh - 12px) !important;
    min-height: 620px !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    margin: 0 0 48px !important;
    overflow: hidden !important;
    border-radius: 0 !important;
    background: #091017 !important;
    isolation: isolate !important;
  }
  html body main#main .proj-hero.cube-cover .hero-video {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    max-height: none !important;
    object-fit: cover !important;
    object-position: 50% 48% !important;
    filter: blur(9px) saturate(0.95) brightness(0.57) !important;
    transform: scale(1.1) !important;
    opacity: 1 !important;
    animation: none !important;
  }
  html body main#main .proj-hero.cube-cover .hero-overlay {
    position: absolute !important;
    inset: 0 !important;
    z-index: 1 !important;
    background: linear-gradient(180deg, rgba(3, 8, 12, 0.1), rgba(3, 8, 12, 0.15) 55%, rgba(3, 8, 12, 0.42)) !important;
    opacity: 1 !important;
  }
  html body main#main .project-brief--cube-hidden {
    display: none !important;
  }
  html body main#main .cube-cover-panel {
    position: relative;
    z-index: 3;
    width: min(730px, calc(100% - 60px));
    border: 1px solid rgba(255, 255, 255, 0.72);
    background: rgba(5, 9, 17, 0.42);
    color: #fff;
    box-shadow: 0 22px 70px rgba(0, 0, 0, 0.22);
  }
  html body main#main .cube-cover-panel h1 {
    margin: 0 !important;
    padding: clamp(30px, 4vw, 54px) !important;
    color: #fff !important;
    font-family: Doto, "Departure Mono", monospace !important;
    font-size: clamp(30px, 4.15vw, 58px) !important;
    font-weight: 900 !important;
    line-height: 1.22 !important;
    letter-spacing: -0.02em !important;
    text-align: center !important;
    text-transform: uppercase !important;
  }
  html body main#main .cube-cover-panel dl {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.55);
  }
  html body main#main .cube-cover-panel dl > div {
    min-width: 0;
    padding: 17px 22px;
    border-right: 1px solid rgba(255, 255, 255, 0.36);
  }
  html body main#main .cube-cover-panel dl > div:last-child {
    border-right: 0;
  }
  html body main#main .cube-cover-panel dt,
  html body main#main .cube-cover-panel dd {
    margin: 0;
    color: #fff !important;
    font-family: Doto, "Departure Mono", monospace !important;
  }
  html body main#main .cube-cover-panel dt {
    margin-bottom: 5px;
    font-size: 13px;
    opacity: 0.9;
  }
  html body main#main .cube-cover-panel dd {
    font-size: 17px;
    font-weight: 750;
    line-height: 1.3;
  }
  @media (max-width: 700px) {
    html body main#main .proj-hero.cube-cover {
      height: 550px !important;
      min-height: 0 !important;
      margin-bottom: 16px !important;
    }
    html body main#main .proj-hero.cube-cover .hero-video {
      object-position: 68% 50% !important;
      filter: blur(7px) saturate(0.95) brightness(0.58) !important;
    }
    html body main#main .cube-cover-panel {
      width: calc(100% - 40px);
    }
    html body main#main .cube-cover-panel h1 {
      padding: 34px 24px 50px !important;
      font-size: clamp(28px, 8vw, 36px) !important;
    }
    html body main#main .cube-cover-panel dl > div {
      padding: 12px 10px;
    }
    html body main#main .cube-cover-panel dt {
      font-size: 11px;
    }
    html body main#main .cube-cover-panel dd {
      font-size: 12px;
    }
  }
</style>

<div class="cube-model-stage" tabindex="0" role="img" aria-label="Interactive 3D Cube Guy. Drag or use left and right arrow keys to rotate the character." data-model-src="{{ site.baseurl }}/assets/models/cube-guy-rigged.glb">
  <img class="cube-model-stage__fallback" src="{{ site.baseurl }}/assets/img/cube-guy-model-poster.webp" alt="" loading="lazy" decoding="async" />
</div>

<div class="cs-section" id="cube-film">
  <h2 class="cs-section-label">Film</h2>
</div>

<!-- FILM POSTER -->
<div class="cs-bleed cube-film-still">
  <img src="{{ site.baseurl }}/2.cube/short%20film%20hd/0.webp" alt="A frame from the short film: sitting on a rooftop above a valley. I lost myself, to find my self" loading="lazy" decoding="async" />
</div>

<!-- FILM INTRO -->
<div class="cs-intro">
  <span class="intro-overview-label">Short Film · 2022</span>
  <div class="cs-body">
    <p>Squarube. An alien square lands on Earth looking for purpose. He observes three humans, collects their insights, and adds a side with each one. Years of sketches, made into a film you can watch.</p>
    <a class="cube-film-cta" href="https://www.youtube.com/watch?v=fl8L5V_pOUU" target="_blank" rel="noopener" aria-label="Watch Squarube on YouTube, 17 minutes">Watch the film <span class="cube-film-cta__time">17 min</span><span aria-hidden="true">↗</span></a>
  </div>
</div>

<details class="case-layer" id="cube-sketches"><summary>Character sketches and early studies</summary>
<!-- 0 -->
<div class="cs-bleed">
  <img width="1800" height="562" class="breathe" src="{{ site.baseurl }}/2.cube/conception/0.webp" alt="The cube guy in six colours, beside a portrait" style="object-fit: contain" loading="lazy" decoding="async" />
</div>

<!-- caption + 1 -->
<p class="cube-cap cube-cap--above" style="padding-top: 24px;"><em>11.2 km/s is Earth's escape velocity.</em></p>
<div class="cs-bleed">
  <img width="1800" height="1012" src="{{ site.baseurl }}/2.cube/conception/1.webp" alt="The 11.2 km/s cube, and the same mark tattooed on a forearm" style="object-fit: contain;" loading="lazy" decoding="async" />
</div>

<!-- 2 -->
<div class="cs-bleed">
  <img width="2400" height="749" src="{{ site.baseurl }}/2.cube/conception/2.png" alt="The cube unfolding, in white on black" style="object-fit: contain;" loading="lazy" decoding="async" />
</div>

<!-- Ideating sketches label + 6.1 + 6.2 -->
<p class="cube-cap cube-cap--above"><em>Ideating sketches</em></p>
<!-- Fourteen conception pieces, sideways. They are peers with no reading
     order: sketchbook spreads, colour studies, notebook pages, watercolours.
     Nothing is lost by stopping halfway, which is the test in the .cs-rail
     note in _layouts/project.html. The film sequence below stays vertical
     because it is a story and its beats do have an order.
     --art keeps each piece at its own proportions rather than cropping
     drawings to 16:9. -->
<div class="cs-rail cs-rail--art" tabindex="0" role="group" aria-label="Conception sketches, scroll sideways">
  <figure class="cs-rail-item">
    <img width="1800" height="1240" src="{{ site.baseurl }}/2.cube/conception/6.1.webp" alt="A sketchbook spread, drawn edge to edge" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="1338" src="{{ site.baseurl }}/2.cube/conception/6.2.webp" alt="A crowd of cube-headed figures in colour study" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="2400" src="{{ site.baseurl }}/2.cube/conception/7.1.webp" alt="A painted page of cube-headed figures" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="2488" src="{{ site.baseurl }}/2.cube/conception/7.2.webp" alt="A notebook page working out who the character is: truth, thought, energy" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1200" height="1600" src="{{ site.baseurl }}/2.cube/conception/7.3.jpg" alt="A watercolour of the cube opening between two mountains" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="1332" src="{{ site.baseurl }}/2.cube/conception/7.4.webp" alt="Be true: the figure drawn against a Mondrian grid" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="1280" src="{{ site.baseurl }}/2.cube/conception/7.5.webp" alt="Why do I play this game: hands holding an open cube" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="2692" src="{{ site.baseurl }}/2.cube/conception/8.2.webp" alt="A pencil crowd scene from the sketchbook" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="object-fit: cover; object-position: top center;"> <source data-src="{{ site.baseurl }}/2.cube/conception/8.1.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1800" height="1952" src="{{ site.baseurl }}/2.cube/conception/8.3.webp" alt="The cube guy taking off, painted in red and blue" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <video width="1440" height="1018" autoplay muted loop playsinline preload="none" style="width:100%;display:block;"> <source data-src="{{ site.baseurl }}/2.cube/conception/9.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1220" height="1648" src="{{ site.baseurl }}/2.cube/conception/10.1.webp" alt="A screen of the character system: thought, conversation mirroring, and the pattern set" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1279" height="1054" src="{{ site.baseurl }}/2.cube/conception/10.2.webp" alt="A paper-cut city in magenta light" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <video width="1080" height="1920" autoplay muted loop playsinline preload="none"> <source data-src="{{ site.baseurl }}/2.cube/conception/10.3.mp4" type="video/mp4" /> </video>
  </figure>
</div>

</details>

<details class="case-layer"><summary>Film storyboards and production sequence</summary>
<!-- TEXT: home planet -->
<p class="cube-cap cube-cap--above" style="padding-top: 72px;"><em>An alien square. Lives on a planet of two-dimensional beings. Flat, contained, known.</em></p>

<!-- 2.1 + 2.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/2.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/2.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- TEXT: leaves for Earth -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>He leaves. Comes to Earth searching for meaning. Finds three humans and follows them.</em></p>

<!-- 3.1 + 3.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/3.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="812" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/3.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- TEXT: six insights -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Each human gives him something. Six insights. Each one adds a side.</em></p>

<!-- 5.1 + 5.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1080" height="1080" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/5.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/5.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 6.1 + 6.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/6.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1080" height="1080" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/6.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 7.1 + 7.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1316" height="1022" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/7.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/7.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 8.1 + 8.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/8.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1080" height="1080" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/8.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 9.1 + 9.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1038" height="1038" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/9.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/9.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 11.1 + 11.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/11.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1076" height="1076" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/11.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 12.1 + 12.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/12.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/12.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- TEXT: evolution -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Six sides complete. The square becomes a cube. A new dimension added to his life.</em></p>

<!-- 13 standalone -->
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/13.mp4" type="video/mp4" />
  </video>
</div>

<!-- CONCLUSION -->
<div class="cs-bleed-full">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.cube/short%20film%20hd/1.mp4" type="video/mp4" />
  </video>
</div>

<!-- SECTION: 2D GAME -->
</details>
<div class="cs-section" id="cube-play">
  <h2 class="cs-section-label">2D Game</h2>
</div>

<!-- 2D: 1 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/2.cube/2d/1-poster.jpg" aria-label="Cube Guy in the 2D game" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/1.mp4" type="video/mp4" />
  </video>
</div>

<!-- 2D INTRO -->
<div class="cs-intro">
  <span class="intro-overview-label">2D Game · 2021</span>
  <div class="cs-body">
    <p>The character brought into an interactive world. A 2D platformer built from scratch, the same square from the film, now something you could actually play. Personalized to the player, populated with distractions, ending in a boss fight with Doubt itself.</p>
  </div>
</div>

<details class="case-layer"><summary>Gameplay, level studies and the boss encounter</summary>
<!-- TEXT: opening gameplay -->
<p class="cube-cap cube-cap--above" style="padding-top: 72px;"><em>The game in motion. The world the character walks through.</em></p>

<!-- 2.2 + 2.3 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/2.2.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/2.3.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- TEXT: drawings into character -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Sketches given motion. Flat drawings turned into a character you could actually play.</em></p>

<!-- 3.1 + 3.2 -->
<div class="cs-grid film-grid cs-grid--left-heavy">
  <div class="cs-grid-item">
    <img width="1800" height="1046" src="{{ site.baseurl }}/2.cube/2d/3.1.webp" alt="The character in twelve material treatments" loading="lazy" decoding="async" />
  </div>
  <div class="cs-grid-item">
    <video width="952" height="1538" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/3.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 4 standalone -->
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/4.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: personalised game -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Before it starts, it asks you who you are. Your answers shape the world you walk through.</em></p>

<!-- 5.1 + 5.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/5.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/5.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- TEXT: distractions given form -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Distractions given shape. The things that pull you off course become obstacles to dodge.</em></p>

<!-- 7.1 + 7.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="560" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/7.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/2d/7.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 8 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="818" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/8.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: familiar enemies -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>The enemies borrowed from memory. Characters already lodged in the brain, now in your way.</em></p>

<!-- 9.1 -->
<div class="cs-bleed">
  <video width="1440" height="874" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/9.1.mp4" type="video/mp4" />
  </video>
</div>

<!-- 10 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/10.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: boss battle -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Clip from the boss battle. A fight with Doubt.</em></p>

<!-- 11 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/11.mp4" type="video/mp4" />
  </video>
</div>

<!-- 12 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/2d/12.mp4" type="video/mp4" />
  </video>
</div>

<!-- 2D GAME LINKS -->
<div style="display:flex;gap:0;margin:40px var(--gutter) 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://mehatey.github.io/game_final/" target="_blank" rel="noopener" class="cs-watch-link" aria-label="Play Squarube on desktop with arrow keys or WASD" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.8);padding:16px 28px 16px 0;margin-right:28px;border-right:1px solid rgba(255,255,255,0.07);white-space:nowrap;text-decoration:none;transition:color 0.2s;">Play on desktop<span class="xarrow" aria-hidden="true"></span></a>
  <a href="https://github.com/Mehatey/game_final" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:16px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">GitHub<span class="xarrow" aria-hidden="true"></span></a>
</div>

<!-- SECTION: 3D GAME -->
</details>
<div class="cs-section" id="cube-build">
  <h2 class="cs-section-label">3D Game</h2>
</div>

<!-- 3D: 0 opening bleed -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/2.cube/3d/0-poster.jpg" aria-label="Cube Guy in the 3D city world" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/0.mp4" type="video/mp4" />
  </video>
</div>

<!-- 3D INTRO -->
<div class="cs-intro">
  <span class="intro-overview-label">3D Game · 2024</span>
  <div class="cs-body">
    <p>The same character, now a world you could walk through.</p>
  </div>
</div>

<fieldset class="cube-board" id="cube-build-inspector">
  <legend>Inspect the original build board</legend>
  <div class="cube-board__choices">
    <label><input type="radio" name="cube-board-region" id="cb-full" checked /> Whole board</label>
    <label><input type="radio" name="cube-board-region" id="cb-geometry" /> Geometry</label>
    <label><input type="radio" name="cube-board-region" id="cb-fog" /> Fog controls</label>
    <label><input type="radio" name="cube-board-region" id="cb-lighting" /> Lighting</label>
    <label><input type="radio" name="cube-board-region" id="cb-layout" /> Scene layout</label>
  </div>
  <figure>
    <div class="cube-board__crop"><img width="1800" height="1208" src="{{ site.baseurl }}/2.cube/3d/3.webp" alt="Original Unreal Engine build board: level geometry, fog nodes, lit level and scene layout." loading="lazy" decoding="async" /></div>
    <figcaption><span class="cb-full">Four views of the production process: geometry, fog, lighting, and layout.</span><span class="cb-geometry">An editor transform gizmo picks out one of the walls.</span><span class="cb-fog">The Unreal graph exposes fog color and height falloff.</span><span class="cb-lighting">Colored lights mark distinct pockets of the level.</span><span class="cb-layout">The overhead view exposes the level’s walls and openings.</span></figcaption>
  </figure>
  <a href="{{ site.baseurl }}/2.cube/3d/3.webp">Open the uncropped board</a>
</fieldset>
<style>
.cube-board{--cb-size:100%;--cb-left:0%;--cb-top:0%;min-inline-size:0;margin:32px 0;padding:0;border:0}
.cube-board legend{color:var(--ink);padding:0;font-size:1.15rem;font-weight:600}
.cube-board__choices{display:none;flex-wrap:wrap;gap:4px 12px;margin:8px 0 14px}
.cube-board__choices label{color:var(--ink);display:inline-flex;align-items:center;gap:6px;min-height:44px;cursor:pointer}
.cube-board__choices input{margin:0;width:18px;height:18px;accent-color:var(--ink)}
.cube-board__choices label:has(input:focus-visible){outline:2px solid var(--ink);outline-offset:3px}
.cube-board figure{margin:0}
.cube-board__crop{position:relative;overflow:hidden;width:100%;aspect-ratio:1800/1208}
.cube-board .cube-board__crop>img{position:absolute;left:var(--cb-left);top:var(--cb-top);width:var(--cb-size)!important;max-width:none!important;height:auto!important;display:block;margin:0!important;transform:none!important;animation:none!important;transition:none!important}
.cube-board figcaption{margin:10px 0;color:var(--ink)}
.cube-board figcaption span{display:none}
.cube-board figcaption .cb-full{display:block}
@supports selector(:has(*)){
.cube-board__choices{display:flex}
.cube-board:not(:has(#cb-full:checked)) figcaption .cb-full{display:none}
.cube-board:has(#cb-geometry:checked){--cb-size:240%;--cb-left:-8.8%;--cb-top:-.994%}
.cube-board:has(#cb-geometry:checked) .cb-geometry{display:block}
.cube-board:has(#cb-fog:checked){--cb-size:400%;--cb-left:-262.8889%;--cb-top:-22.1854%}
.cube-board:has(#cb-fog:checked) .cb-fog{display:block}
.cube-board:has(#cb-lighting:checked){--cb-size:240%;--cb-left:-12%;--cb-top:-123.2604%}
.cube-board:has(#cb-lighting:checked) .cb-lighting{display:block}
.cube-board:has(#cb-layout:checked){--cb-size:240%;--cb-left:-130.4%;--cb-top:-129.2247%}
.cube-board:has(#cb-layout:checked) .cb-layout{display:block}
}
</style>

<details class="case-layer"><summary>3D production studies and walkthroughs</summary>
<!-- TEXT: character goes 3D -->
<p class="cube-cap cube-cap--above" style="padding-top: 72px;"><em>The flat drawings given volume, weight and shadow for the first time.</em></p>

<!-- 1 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/1.mp4" type="video/mp4" />
  </video>
</div>

<!-- 2 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/2.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: world exploration -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Worlds tried on, looking for one that felt like the inside of a mind.</em></p>

<!-- 3 + 3.1 grid -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <img width="1800" height="1012" src="{{ site.baseurl }}/2.cube/3d/3.1.webp" alt="The finished game world, seen from above" loading="lazy" decoding="async" />
  </div>
</div>

<!-- TEXT: final scene -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>The chosen scene. The one that stayed.</em></p>

<!-- 5 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/5.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: gameplay begins -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>The game begins. A character years in the making, now something you can move through.</em></p>

<!-- 6 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/6.mp4" type="video/mp4" />
  </video>
</div>

<!-- 7 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/7.mp4" type="video/mp4" />
  </video>
</div>

<!-- 9.1 + 9.2 -->
<div class="cs-grid film-grid">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/3d/9.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/3d/9.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 10.1 + 10.2 -->
<div class="cs-grid film-grid film-grid--no-top">
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/3d/10.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.cube/3d/10.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- 11 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/11.mp4" type="video/mp4" />
  </video>
</div>

<!-- 12 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/12.mp4" type="video/mp4" />
  </video>
</div>

<!-- TEXT: inner child -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>The square became a cube. The cube found its world.</em></p>

<!-- 13 standalone -->
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/3d/13.mp4" type="video/mp4" />
  </video>
</div>

<!-- 3D GAME LINK -->
</details>
<div style="display:flex;gap:0;margin:40px var(--gutter) 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://www.youtube.com/watch?v=2q1UYA1BzR0" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:16px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">Watch Walkthrough<span class="xarrow" aria-hidden="true"></span></a>
</div>

<!-- END OF CUBE -->
<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>Meh thanks you for staying till the end.</em></p>
<div class="cs-bleed cs-bleed--no-fade">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" poster="{{ site.baseurl }}/2.cube/end-of-cube-poster.jpg" aria-label="Cube Guy closing film" style="width:100%;display:block;">
    <source data-src="{{ site.baseurl }}/2.cube/end-of-cube.mp4" type="video/mp4" />
  </video>
</div>

<!-- custom cursor removed -->
