---
layout: project
permalink: /mind-your-feelings/
why: "I wanted the room to react before people had finished choosing, so the brain answers in milliseconds."
project_title: Mind Your Feelings
proj_num: "03"
tagline: >
  Mind Your Feelings is a participatory installation at the Johnson Public Library in Hackensack that visualizes the feelings of community members. The system combines a touchscreen interface with a responsive LED brain sculpture, letting people select emotions, map them onto the body, and watch the brain light up in that color. Over 800 participants have been through it, drawing their feelings and watching the brain respond in real time.
quick_read: "Developed the touchscreen-to-LED system behind a public library installation where 800+ people mapped their feelings onto a responsive brain sculpture in real time."
cover_summary: "A public library installation where 800+ people mapped feelings to a responsive LED brain."
category: Installation · Creative Tech
year: 2026
hero_bg: "radial-gradient(ellipse at 50% 50%, #1a0a2e 0%, #0d0518 50%, #030108 100%)"
hero_image: "6.mindu/cover2.webp"
og_image: "assets/img/og/mind-your-feelings.jpg"
meta:
  - label: Role
    value: Developer
  - label: Client
    value: NNJCF, ArtsBergen
  - label: Team
    value: With Juanli Carrión and Rodolfo Kusulas
  - label: Tools
    value: JavaScript, Arduino, WLED
  - label: Year
    value: "2026"
highlights:
  - value: "800+"
    label: community participants
  - value: "5 months"
    label: installation in public use
  - value: "Real-time"
    label: touchscreen-to-LED response
refl_bg: "6.mindu/refl_bg.jpg"
decisions:
  - title: "Response time first"
    short: "The brain lights up before people finish choosing."
    cost: "Bridging Python and the LEDs ate time from other features."
    choice: "Treated the latency between a touchscreen choice and the brain lighting up as the thing to get right, over any other feature"
    why: >
      The Arduino brain needed to respond within milliseconds or the experience would feel broken. Done right, it responded before people had finished choosing, which is what made it feel like the room was reacting to them rather than running a script.
    tradeoff: >
      Getting the Python backend to reliably bridge the web interface to the WLED controller took more debugging than I expected, time that could have gone toward more features instead of one response time.
reflection: >
  This was the first project where I had to connect physical hardware to a live software system in a public space. The Arduino brain needed to respond to user input within milliseconds or the experience would feel broken. Getting the Python backend to reliably bridge the web interface to the WLED controller took more debugging than I expected, but once it worked, the brain responded before people had finished choosing. That lag mattered more than I expected.


  What surprised me was how quickly strangers opened up when given a space that felt safe. People were not looking for the right answer, they just wanted to be seen. 800 participants in five months, and the data we collected is now being used by local mental health organizations tracking how communities process stress and emotion.
next_project:
  title: "AI Self"
  url: /ai-self/
  desc: AI, AR and VR experiments on what machines notice.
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
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid { margin-top: 16px !important; }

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

  /* Gentle sway for brain. The keyframes and the timing live in the layout
     now (see --media-breathe in project.html), so this only opts in. */
  .brain-sway {
    animation: projBreathe var(--media-breathe, 9s) ease-in-out infinite;
    max-width: 350px;
    width: 50%;
    height: auto;
    object-fit: contain;
    position: relative;
    z-index: 1;
  }

  /* Color blobs behind brain */
  .brain-wrap {
    position: relative;
    text-align: center;
    display: flex;
    justify-content: center;
    padding: 40px 0;
    margin-top: 40px;
  }
  .brain-wrap::before {
    content: '';
    position: absolute;
    width: 300px; height: 300px;
    top: 50%; left: 40%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(140,80,220,0.15) 0%, transparent 70%);
    filter: blur(60px);
    pointer-events: none;
  }
  .brain-wrap::after {
    content: '';
    position: absolute;
    width: 250px; height: 250px;
    top: 45%; left: 60%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(60,180,220,0.12) 0%, transparent 70%);
    filter: blur(50px);
    pointer-events: none;
  }
</style>

<!-- HERO -->
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/6.mindu/posters/0.1.jpg" width="1096" height="1004" autoplay muted loop playsinline preload="auto">
      <source data-src="{{ site.baseurl }}/6.mindu/0.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <img width="1600" height="907" src="{{ site.baseurl }}/6.mindu/0.2.webp" alt="Mind Your Feelings" loading="eager" decoding="async" />
  </div>
</div>

<div class="brain-wrap">
  <img width="874" height="2081" src="{{ site.baseurl }}/6.mindu/1.webp" alt="The kiosk: a lit brain on a stand above a touchscreen" class="brain-sway" decoding="async" />
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/6.mindu/posters/2.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/6.mindu/2.1.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">The piece</h2>
</div>

<div class="cs-bleed">
  <img width="1600" height="820" src="{{ site.baseurl }}/6.mindu/3.webp" alt="The neural landscape, drawn from fMRI work on emotional fingerprints at Duke" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1800" height="540" src="{{ site.baseurl }}/6.mindu/5.webp" alt="The flow on screen: tell us what you are feeling today, where do you feel it, and what the findings say" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Walkthrough of the kiosk.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/6.mindu/posters/kiosk1.jpg" width="1280" height="720" muted loop playsinline autoplay preload="none" aria-label="Walkthrough of the Mind Your Feelings kiosk"><source data-src="{{ site.baseurl }}/6.mindu/kiosk1.mp4" type="video/mp4" /></video>
</div>

<p class="cube-cap cube-cap--above"><em>The color of the emotion you draw is sent to the brain, which lights up in that color.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/6.mindu/posters/kiosk2.jpg" width="1280" height="720" muted loop playsinline autoplay preload="none" aria-label="Color of the drawn emotion sent to the brain"><source data-src="{{ site.baseurl }}/6.mindu/kiosk2.mp4" type="video/mp4" /></video>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/6.mindu/posters/kiosk3.jpg" width="1280" height="720" muted loop playsinline autoplay preload="none" aria-label="Mind Your Feelings kiosk in use"><source data-src="{{ site.baseurl }}/6.mindu/kiosk3.mp4" type="video/mp4" /></video>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">The library</h2>
</div>

<div class="cs-bleed">
  <img width="1800" height="594" src="{{ site.baseurl }}/6.mindu/6.webp" alt="Visitors at the installation in the library" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1800" height="1574" src="{{ site.baseurl }}/6.mindu/7.1.webp" alt="A visitor answering at the kiosk, the brain lit gold behind her" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1277" height="1688" src="{{ site.baseurl }}/6.mindu/7.2.webp" alt="Two visitors reading the results together" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1800" height="912" src="{{ site.baseurl }}/6.mindu/gg.webp" alt="The full emotion set, and the note that it received over 250 responses in three weeks" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Our supporters.</em></p>
<div class="cs-bleed">
  <img width="1800" height="864" src="{{ site.baseurl }}/6.mindu/2.0.webp" alt="Funders and partners, from the ArtsBergen initiative to Johnson Public Library" loading="lazy" decoding="async" />
</div>
