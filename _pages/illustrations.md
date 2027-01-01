---
layout: project
permalink: /illustrations/
why: "From 2018 to 2025, the only rule was following what felt interesting, so this is range, not a brand."
project_title: Illustrations
proj_num: "16"
tagline: >
  A collection of illustrations built over the years, functioning more like a playground than a single project. Experiments across styles, themes, and mediums: visual diaries, abstract compositions, cultural graphics, conceptual storytelling. The only rule was following what felt interesting at the time.
quick_read: >
  An independent illustration practice from 2018 to 2025 that sharpened the visual range behind the product and spatial work. The full archive is here for anyone who wants to see the trail.
cover_summary: "I drew 30 songs and built a typeface from musical notation."
category: Illustration · Visual Diary
year: 2018-2025
hero_bg: "radial-gradient(ellipse at 50% 50%, #1a0d1a 0%, #0d050d 50%, #050105 100%)"
hero_image: "11.illu/1.JPG"
opening_layout: paired
hero_size: [1600, 1071]
og_image: "assets/img/og/illustrations.jpg"
refl_bg: "11.illu/refl_bg.jpg"
meta:
  - label: Role
    value: Illustrator
  - label: Duration
    value: 2018-2025
  - label: Tools
    value: Illustrator · Photoshop · Procreate
  - label: Context
    value: Personal work
highlights:
  - value: 2018-2025
    label: visual archive
  - value: "3"
    label: illustration tools in rotation
  - value: Solo
    label: independent visual practice
reflection: >
  I kept the early sketches beside the finished pieces. Even when the style changed, I kept coming back to one question. What does a song look like on paper?
next_project:
  title: "M Health Fairview"
  url: /m-health-fairview/
  desc: Find care for today or book a later visit.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img, .cs-bleed video { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-3::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid, .cs-grid-3 { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 40px !important; }
  .cs-grid, .cs-grid-3 { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid, .cs-grid-3 + .cs-bleed, .cs-bleed + .cs-grid-3 { margin-top: 40px !important; }
  .cs-grid + .cs-grid, .cs-grid-3 + .cs-grid, .cs-grid + .cs-grid-3 { margin-top: 16px !important; }

  /* Grid sizing matches cube-guy */
  .cs-grid, .cs-grid-3 {
    height: clamp(320px, 50vh, 560px);
    grid-template-rows: 1fr;
  }
  .cs-grid-3 { grid-template-columns: 1fr 1fr 1fr !important; }
  .cs-grid-item { height: 100% !important; min-height: 0; overflow: hidden !important; }
  .cs-grid-item img, .cs-grid-item video {
    width: 100%; height: 100%;
    object-fit: cover !important;
    object-position: center center;
  }

  /* Keep wide artwork inside the strip and reserve the same height while swiping. */
  #illustration-archive .cs-rail-item :is(img, video) {
    max-width: 100cqw;
  }
  @media (max-width: 700px) {
    #illustration-archive .cs-rail-item {
      height: 76cqw;
      display: flex;
      align-items: center;
    }
    #illustration-archive .cs-rail-item :is(img, video) {
      max-height: 100%;
    }
  }
  /* The expanded archive contains independent pieces beyond the type study. */
  #case-archive > #letterform-decision:has(~ #illustration-archive[open]) > .cs-section-label {
    position: static;
  }
  #illustration-archive .cs-section-label {
    font-size: var(--t-lead) !important;
    line-height: 1.25;
    margin: 0;
  }
  #illustration-archive .cube-cap {
    font-size: var(--t-body) !important;
    line-height: 1.5 !important;
    opacity: 1;
    margin-top: 12px;
  }
</style>

<div class="cs-section" id="letterform-decision"><h2 class="cs-section-label">Reminiscence</h2></div>
<p class="cube-cap" id="case-decisions">Five bars and a circle gave the letters a family resemblance. They also made some letters harder to recognize.</p>
<div class="cs-bleed" data-zoom><img width="1600" height="1113" src="{{ site.baseurl }}/11.illu/22.1.png" alt="Original Reminiscence construction: music bars and a circle" loading="lazy" decoding="async" /></div>
<div class="cs-bleed" data-zoom><img width="1600" height="884" src="{{ site.baseurl }}/11.illu/22.2.webp" alt="Original letterform specimen produced by that construction" loading="lazy" decoding="async" /></div>

<details class="case-layer" id="illustration-archive"><summary>Songs, books and lettering</summary>
<!-- SECTION: MUSIC ILLUSTRATIONS -->
<div class="cs-section">
  <h2 class="cs-section-label">Music</h2>
</div>

<p class="cube-cap cube-cap--above">A selection from 30 songs I illustrated.</p>

<div class="cs-rail cs-rail--art cs-rail--fit" tabindex="0" role="group" aria-label="Music illustrations, scroll sideways">
  <figure class="cs-rail-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none" aria-label="A pink illustration appears against a garden fence" poster="{{ site.baseurl }}/11.illu/2-still.jpg"> <source data-src="{{ site.baseurl }}/11.illu/2.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="816" src="{{ site.baseurl }}/11.illu/3.webp" alt="An essay about hearing the same song differently every time, set on a pink field" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <video width="1280" height="720" autoplay muted loop playsinline preload="none" aria-label="Fine white lines move across a black field" poster="{{ site.baseurl }}/11.illu/4-still.jpg"> <source data-src="{{ site.baseurl }}/11.illu/4.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1407" height="1410" src="{{ site.baseurl }}/11.illu/5.1.webp" alt="The 11.2 km/s mark tattooed on a forearm" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1410" height="1410" src="{{ site.baseurl }}/11.illu/5.2.webp" alt="The 11.2 km/s cube, drawn in white line on a field of coloured strokes" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="1572" src="{{ site.baseurl }}/11.illu/6.webp" alt="Sixteen line drawings, each paired with a handwritten line" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="1096" src="{{ site.baseurl }}/11.illu/7.1.webp" alt="Affection: an entwined figure drawn in one continuous line" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="1096" src="{{ site.baseurl }}/11.illu/7.2.webp" alt="Into the sun: a knot of scribbled line" loading="lazy" decoding="async" />
  </figure>
</div>

<!-- SECTION: THERE WILL COME SOFT RAINS -->
<div class="cs-section">
  <h2 class="cs-section-label">There Will Come Soft Rains</h2>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="1130" src="{{ site.baseurl }}/11.illu/8.1.webp" alt="There Will Come Soft Rains, the cover and spine" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1128" src="{{ site.baseurl }}/11.illu/8.2.webp" alt="The opening spread: I have rewritten this story, Ray Bradbury has, I illustrated it" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1600" height="1200" src="{{ site.baseurl }}/11.illu/9.webp" alt="A spread at 11:15 and 11:40, the house still setting the table" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="1202" src="{{ site.baseurl }}/11.illu/10.1.webp" alt="A spread at 9:05, the forest and the lake" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1200" src="{{ site.baseurl }}/11.illu/10.2.webp" alt="A spread at 10:15 and 10:30, the fire reaching the stairs" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="1204" src="{{ site.baseurl }}/11.illu/11.1.webp" alt="A spread at 12:00 and 2:35, the house calling fire" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1202" src="{{ site.baseurl }}/11.illu/11.2.webp" alt="A spread at 11:15 and 11:30, the mower still cutting the lawn" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="1198" src="{{ site.baseurl }}/11.illu/12.1-fixed.webp" alt="A spread at 11:00, the animals coming through the window" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1200" src="{{ site.baseurl }}/11.illu/12.2.webp" alt="A spread at 12:00, the last voice repeating the date" loading="lazy" decoding="async" /></div>
</div>

<div class="cs-bleed">
  <img width="1600" height="1200" src="{{ site.baseurl }}/11.illu/13.webp" alt="A spread at 4:00 and 5:00, the nursery walls" loading="lazy" decoding="async" />
</div>

<!-- SECTION: AVATAR VISHNU -->
<div class="cs-section">
  <h2 class="cs-section-label">Avatar Vishnu</h2>
</div>

<div class="cs-rail cs-rail--art cs-rail--fit" tabindex="0" role="group" aria-label="Avatar Vishnu illustrations, scroll sideways">
  <figure class="cs-rail-item">
    <video width="1040" height="936" autoplay muted loop playsinline preload="none" aria-label="Constructing the circular symbol on a grid" poster="{{ site.baseurl }}/11.illu/17.1-still.jpg"> <source data-src="{{ site.baseurl }}/11.illu/17.1.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <video width="1200" height="686" autoplay muted loop playsinline preload="none" aria-label="The avatar symbols in sequence" poster="{{ site.baseurl }}/11.illu/17.2-still.jpg"> <source data-src="{{ site.baseurl }}/11.illu/17.2.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="367" src="{{ site.baseurl }}/11.illu/14.png" alt="Dashavatara, the title" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="1132" src="{{ site.baseurl }}/11.illu/15.webp" alt="A single flame in a cloud of ash" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="964" src="{{ site.baseurl }}/11.illu/16.webp" alt="The Dashavatara explained as the ten incarnations of Vishnu, and as the evolution of consciousness" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="802" src="{{ site.baseurl }}/11.illu/18.webp" alt="The ten avatars, each drawn as a gold medallion" loading="lazy" decoding="async" />
  </figure>
</div>

<p class="cube-cap cube-cap--above">Front and back of the Buddha card.</p>
<div class="cs-bleed">
  <img width="1600" height="1066" src="{{ site.baseurl }}/11.illu/19.webp" alt="Buddha, as a card and its explanation" loading="lazy" decoding="async" />
</div>

<!-- SECTION: ASTROLOGER IDENTITY -->
<div class="cs-section">
  <h2 class="cs-section-label">Astrologer</h2>
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="600" height="1150" src="{{ site.baseurl }}/11.illu/b20.1.png" alt="Three geometric constructions used to build the cards" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item">
    <video width="1400" height="1400" autoplay muted loop playsinline preload="none" aria-label="Gold lines form the Astrologer identity" poster="{{ site.baseurl }}/11.illu/b20.2-still.jpg">
      <source data-src="{{ site.baseurl }}/11.illu/b20.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-grid-3">
  <div class="cs-grid-item"><img width="1600" height="1864" src="{{ site.baseurl }}/11.illu/20.1.webp" alt="Inside, outside" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1868" src="{{ site.baseurl }}/11.illu/20.2.webp" alt="Kundali: the birth chart drawn as a geometric figure" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="1866" src="{{ site.baseurl }}/11.illu/20.3.webp" alt="Aankhein: the eye, drawn in gold line" loading="lazy" decoding="async" /></div>
</div>

<!-- SECTION: REMINISCENCE -->
<div class="cs-section">
  <h2 class="cs-section-label">Reminiscence</h2>
</div>

<p class="cube-cap cube-cap--above">From paper sketches to a full alphabet.</p>

<div class="cs-rail cs-rail--art cs-rail--fit" tabindex="0" role="group" aria-label="Reminiscence typeface, scroll sideways">
  <figure class="cs-rail-item">
    <img width="1600" height="900" src="{{ site.baseurl }}/11.illu/b21.1.webp" alt="Cut paper letterforms laid out on the studio floor" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="392" src="{{ site.baseurl }}/11.illu/b21.2.webp" alt="The brief: use time, space and motion to create a font. Music for time, dreams for motion, thought for motion" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1054" height="1882" src="{{ site.baseurl }}/11.illu/21.1.webp" alt="Laying out the specimen sheets on the floor" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <video width="1440" height="810" autoplay muted loop playsinline preload="none" aria-label="From specimen sheets to the word Hello in Reminiscence" poster="{{ site.baseurl }}/11.illu/21.2-still.jpg"> <source data-src="{{ site.baseurl }}/11.illu/21.2.mp4" type="video/mp4" /> </video>
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="1113" src="{{ site.baseurl }}/11.illu/22.1.png" alt="Reminiscence: the logic of the letterform, five bars of music and a circle for continuity" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="884" src="{{ site.baseurl }}/11.illu/22.2.webp" alt="Three letters from the typeface, set in white on black" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="2028" src="{{ site.baseurl }}/11.illu/23.1.webp" alt="The full character set" loading="lazy" decoding="async" />
  </figure>
  <figure class="cs-rail-item">
    <img width="1600" height="2582" src="{{ site.baseurl }}/11.illu/23.2.webp" alt="Bye bye, hello: the typeface animating between words" loading="lazy" decoding="async" />
  </figure>
</div>

<!-- SECTION: ILLUSTRATIVE IDENTITY -->
<div class="cs-section">
  <h2 class="cs-section-label">Apna Adda</h2>
</div>

<p class="cube-cap cube-cap--above">We used to eat here after college.</p>

<div class="cs-bleed">
  <img width="1600" height="1032" src="{{ site.baseurl }}/11.illu/24.webp" alt="Apna Adda, in Devanagari on red" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1600" height="998" src="{{ site.baseurl }}/11.illu/25.webp" alt="The shop the project is named after: after college we all used to eat here and it became our spot" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above">Apna Adda means “my spot.”</p>
<div class="cs-bleed">
  <img width="1600" height="1156" src="{{ site.baseurl }}/11.illu/26.webp" alt="The naming and concept board on a studio wall" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1600" height="900" src="{{ site.baseurl }}/11.illu/27.1.webp" alt="The owner behind the counter: garma garam milega bhai" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <video width="1104" height="730" autoplay muted loop playsinline preload="none" aria-label="The Apna Adda identity in motion" poster="{{ site.baseurl }}/11.illu/27.2-still.jpg">
    <source data-src="{{ site.baseurl }}/11.illu/27.2.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above">From the shopfront to the wordmark.</p>
<div class="cs-bleed">
  <img width="1240" height="1354" src="{{ site.baseurl }}/11.illu/28.1.webp" alt="A drawing of the shopfront, with the menu beside it" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1188" height="1232" src="{{ site.baseurl }}/11.illu/28.2.webp" alt="Logo exploration, from wordmarks to seals" loading="lazy" decoding="async" />
</div>

<div class="cs-grid">
  <div class="cs-grid-item"><img width="1600" height="994" src="{{ site.baseurl }}/11.illu/29.1.webp" alt="The mark applied to packaging cubes" loading="lazy" decoding="async" /></div>
  <div class="cs-grid-item"><img width="1600" height="793" src="{{ site.baseurl }}/11.illu/29.2.png" alt="Building the अ monogram" loading="lazy" decoding="async" /></div>
</div>

<p class="cube-cap cube-cap--above">The menu and packaging patterns.</p>
<div class="cs-bleed">
  <img width="1600" height="1174" src="{{ site.baseurl }}/11.illu/30.1.webp" alt="The menu, in red" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <img width="1600" height="1130" src="{{ site.baseurl }}/11.illu/31.1.webp" alt="Packaging patterns, one per dish" loading="lazy" decoding="async" />
</div>
</details>
