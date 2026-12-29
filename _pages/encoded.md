---
layout: project
release_body: true
release_class: encoded-cut
release_css: encoded-release.css
pillar: ai
permalink: /encoded/
why: "I scanned sculptures in the galleries and tested how the AR held its position on site, helping visitors encounter the artist-led work in the American Wing."
project_title: Encoded
proj_num: "00"
tagline: >
  An AR exhibition at the Metropolitan Museum of Art, reinterpreting the American Wing through contemporary Indigenous perspectives. I built the on-site capture and spatial deployment pipeline for 25 activated artworks. The exhibition earned two Webby Awards.
category: AR · Exhibition
year: 2025
hero_bg: "radial-gradient(ellipse at 25% 55%, #0d1535 0%, #060b1f 50%, #010208 100%)"
# The cover used to be cover-webby.jpg, with two Webby ribbons painted into
# the photograph at about a fifth of its height. Sid: "webby award labels are
# too big." The plain cover, and the layout's own 132px corner seal instead.
hero_size: [1600, 850]
hero_image: "1.met/0.jpg"
hero_pos: "18% 50%"
award_image: "assets/img/badge_webby.webp"
og_image: "assets/img/og/encoded-webby.jpg"
meta:
  - label: Year
    value: "2025"
  - label: Client
    value: Amplifier.org
  - label: Role
    value: XR developer · Spatial deployment
  - label: Tools
    value: Polycam · Niantic VPS
  - label: Learn More
    value: Read in Detail
    url: https://www.encodedatthemet.com/
highlights:
  - value: "25"
    label: artworks activated
  - value: "2×"
    label: Webby Awards
quick_read: >
  I owned the on-site capture and location-based deployment pipeline, from Polycam scans in the galleries to Niantic Lightship VPS localisation. That made 25 artist-led AR activations discoverable in the American Wing.
cover_summary: 25 artist-led AR works at The Met.
award_badge: "2x Webby Awards 2026"
refl_type: Testimonial
reflection: >
  Siddharth took ownership of on-site 3D scanning and spatial deployment for Encoded at the Metropolitan Museum of Art. He handled the full pipeline from Polycam capture to Niantic Lightship integration, remaining persistent through unstable uploads and inconsistent scans. His ability to work discreetly within the museum, collaborate across LA and Melbourne, and contribute beyond his core scope made him a strong and dependable part of the team.
refl_source: Stuart Campbell
refl_role: "Founder: EyeJack"
refl_bg: "1.met/12.webp"
decisions:
  - title: "Captured on a phone"
    short: "A production rig would have ended an unsanctioned show on day one."
    cost: "Gallery light meant some scans took five attempts."
    choice: "Captured 25 artworks on a phone instead of bringing production gear into the museum"
    why: >
      The exhibition was unsanctioned. Anything that read as a production setup (a rig, lighting, a tripod) would
      have ended the project on the first day. A phone in a gallery is invisible. The entire capture pipeline was
      designed around what one person can do while looking like an ordinary visitor.
    tradeoff: >
      Scan quality was hostage to gallery lighting and to how long I could circle an object without drawing
      attention. Several pieces took four or five attempts, and a few in the darker rooms never reached a mesh I was
      willing to ship.
  - title: "Anchored to the room"
    short: "Niantic VPS places art without markers or GPS."
    cost: "It either localises or it doesn't. No graceful fallback."
    choice: "Anchored to Niantic Lightship VPS rather than to markers or GPS"
    why: >
      The overlays had to sit registered to the actual artwork, inside a building where GPS is useless and where you
      cannot attach a marker to a wall. Visual positioning localises against the space itself, which was the only
      method that left no physical trace in a place we had no permission to alter.
    tradeoff: >
      It made the work dependent on a third-party localisation service and on visitors carrying a compatible device.
      Where the VPS map was thin the content drifted, and there is no graceful degradation: it either localises or
      it does not.
  - title: "Kept the AR quiet"
    short: "The artists' readings lead. The effects stay out of the way."
    cost: "Less impressive in a thirty second clip."
    choice: "Let the artists' interpretations lead and kept the AR craft quiet"
    why: >
      The reflex in AR is to prove the technology. Here the technology was a delivery mechanism for someone else's
      reading of a museum object, and any effect that pulled attention toward the rendering pulled it away from the
      argument. Transitions are slow, there are no particles, and nothing floats that does not need to.
    tradeoff: >
      It reads as less impressive in a thirty-second clip. The work is legible in the room and undersells itself in
      a reel, which is a real cost for a project whose reach depends on travelling as video.
next_steps: >
  The obvious next move is durability. The piece is tied to a VPS map of a building I do not control; if the
  service changes or the American Wing is rearranged, the work degrades silently and nobody finds out. I would
  want a capture-and-host path that does not rest on one vendor. Beyond that, the visitor count shows reach rather than attention. I would instrument how long visitors actually stayed with each artwork,
  because that is the number the curatorial argument really rests on.
next_project:
  title: "Bodhi on Vision Pro"
  url: /bloom/
  desc: Speak or draw an answer inside a Vision Pro room.
---

<style>
  html body.encoded-cut .ep-case .ep-credits h3 {
    font: 600 16px/1.4 var(--font-head, "Space Grotesk"), sans-serif;
    margin: 20px 0 8px;
  }
  html body.encoded-cut .ep-case .ep-artists {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 166px), 1fr));
    gap: 6px 18px;
    font: 400 15px/1.5 var(--font-head, "Space Grotesk"), sans-serif;
  }
  html body.encoded-cut .ep-case .ep-credit-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0 24px;
  }
  html body.encoded-cut .encoded-spatial[data-evidence-ready="true"] figure:not(:has([data-evidence-error])) .evidence-explorer__source {
    display: none;
  }
  .ep-encounter { margin: clamp(28px, 5vw, 64px) 0; }
  .ep-encounter img { display: block; width: 100%; height: auto; }
  .ep-encounter figcaption { margin-top: 12px; font-size: 14px; line-height: 1.5; }
</style>
<noscript>
  <style>
    #encoded-stage-capture,
    #encoded-stage-localize {
      display: none;
    }
  </style>
</noscript>
<article class="ep-case">
<figure class="ep-encounter ep-encounter--opening">
  <img width="1600" height="814" src="{{ site.baseurl }}/1.met/12.webp" alt="Flechas's winged AR figure in front of Washington Crossing the Delaware at The Met" loading="eager" fetchpriority="high" decoding="async" />
</figure>
<header class="ep-intro">
  <p class="ep-name">Encoded</p>
  <h1>25 artist-led AR works in The Met's American Wing.</h1>
  <dl class="ep-facts case-facts">
    <div><dt>Role</dt><dd>XR development</dd></div>
    <div><dt>Client</dt><dd>Amplifier.org</dd></div>
    <div><dt>Year</dt><dd>2025</dd></div>
  </dl>
  <p class="ep-role-note">For EyeJack, I scanned sculptures in the galleries and tested the AR on site.</p>
</header>
{% include portfolio_release/encoded-explorer.html %}
<section class="ep-outcomes" aria-label="Exhibition outcomes"><p>Flechas's LANDBACK in the gallery. Paintings used image targets; sculptures used visual positioning.</p><a class="ep-award" href="https://winners.webbyawards.com/2026/apps-software-immersive/immersive-experiences/best-community-engagement/365377/encoded-an-unsanctioned-takeover-of-the-metropolitan-museum-of-art" target="_blank" rel="noopener">Two Webby Awards</a><p class="ep-award-note">2026 · Best Use of Augmented Reality and Best Community Engagement. Awarded to the exhibition.</p><p class="ep-credit">An Amplifier project. AR engineering and deployment credited to EyeJack; interpretations by contemporary Indigenous artists.</p></section><p class="ep-sequence">Scan → localize → encounter. The stage recordings show separate source examples, not a matched before-and-after view.</p>
<section class="ep-archive ep-credits" id="encoded-originals" aria-labelledby="encoded-credits-title">
  <h2 id="encoded-credits-title">Exhibition credits</h2>
  <h3>Artists</h3>
  <ul class="ep-artists" role="list">
    <li>Amelia Winger-Bearskin</li>
    <li>Bear Fox</li>
    <li>Bird x Bird</li>
    <li>Cannupa Hanska Luger</li>
    <li>Cass Gardiner</li>
    <li>Demian DinéYazhi´</li>
    <li>Lite Brite Neon</li>
    <li>Flechas</li>
    <li>Jarrette Werk</li>
    <li>Jeremy Dennis</li>
    <li>Josué Rivas</li>
    <li>Katsitsionni Fox</li>
    <li>Lokotah Sanborn</li>
    <li>Mali Obomsawin</li>
    <li>Mer Young</li>
    <li>Nicholas Galanin</li>
    <li>Priscilla Dobler Dzul</li>
    <li>Skawennati</li>
  </ul>
  <h3>Project and press</h3>
  <ul class="ep-credit-links">
    <li><a href="https://www.encodedatthemet.com/">View Exhibition</a></li>
<li><a href="https://news.artnet.com/art-world/unsanctioned-augmented-reality-indigenous-art-met-museum-2699689">Artnet</a></li>
<li><a href="https://agog.org/reframing-the-american-wing-encoded-at-the-metropolitan-museum-of-art/">Agog</a></li>
  </ul>
</section>
</article>
<script src="{{ site.baseurl }}/assets/js/encoded-opening.js" defer></script>
