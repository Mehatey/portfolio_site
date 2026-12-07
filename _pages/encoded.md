---
layout: project
release_body: true
release_class: encoded-cut
release_css: encoded-release.css
pillar: ai
permalink: /encoded/
why: "The exhibition was unsanctioned, so I captured 25 artworks on a phone and looked like any other visitor."
project_title: Encoded
proj_num: "00"
tagline: >
  An AR exhibition at the Metropolitan Museum of Art, reinterpreting the American Wing through contemporary Indigenous perspectives. I built the on-site capture and spatial deployment pipeline for 25 activated artworks. More than 2,000 people used the AR experience at The Met, and the exhibition earned two Webby Awards.
category: AR · Exhibition
year: 2025
hero_bg: "radial-gradient(ellipse at 25% 55%, #0d1535 0%, #060b1f 50%, #010208 100%)"
# The cover used to be cover-webby.jpg, with two Webby ribbons painted into
# the photograph at about a fifth of its height. Sid: "webby award labels are
# too big." The plain cover, and the layout's own 132px corner seal instead.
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
  - value: "2,000+"
    label: people used the AR experience
  - value: "2×"
    label: Webby Awards
quick_read: >
  I owned the on-site capture and location-based deployment pipeline, from Polycam scans in the galleries to Niantic Lightship VPS localisation. That made 25 artist-led AR activations discoverable in the American Wing. More than 2,000 people used the experience at The Met.
cover_summary: 25 artist-led AR works, experienced by more than 2,000 people at The Met.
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
  title: "Bloom"
  url: /bloom/
  desc: The thesis that grew out of asking who we are.
---

<article class="ep-case"><header class="ep-intro"><p class="ep-name">Encoded</p><h1>I handled on-site scanning and spatial deployment for Encoded at The Met.</h1><p class="ep-credit">An Amplifier project. AR engineering and deployment credited to EyeJack; interpretations by contemporary Indigenous artists. <a href="https://www.encodedatthemet.com/" target="_blank" rel="noopener">Artists and full project credits</a></p></header>
{% include portfolio_release/encoded-explorer.html %}
<section class="ep-outcomes" aria-label="Exhibition outcomes"><p>Exhibition totals: 25 activated artworks and 2,000+ AR users at The Met.</p><a class="ep-award" href="https://winners.webbyawards.com/2026/apps-software-immersive/immersive-experiences/best-community-engagement/365377/encoded-an-unsanctioned-takeover-of-the-metropolitan-museum-of-art" target="_blank" rel="noopener">Two Webby Awards</a><p class="ep-award-note">2026 · Best Use of Augmented Reality and Best Community Engagement. Awarded to the exhibition.</p></section><p class="ep-sequence">Scan → localize → encounter. The stage recordings show separate source examples, not a matched before-and-after view.</p>
<details class="ep-archive" id="encoded-originals"><summary>Original material and credits</summary><p>Source recordings and images remain available as links. Opening this archive starts no recordings.</p><ul class="ep-media-links">
<li><a href="{{ site.baseurl }}/1.met/0.jpg" target="_blank" rel="noopener">Encoded</a></li>
<li><a href="{{ site.baseurl }}/assets/img/badge_webby.webp" target="_blank" rel="noopener">2x Webby Awards 2026</a></li>
<li><a href="{{ site.baseurl }}/1.met/1.webp" target="_blank" rel="noopener">Encoded</a></li>
<li><a href="{{ site.baseurl }}/1.met/4.webp" target="_blank" rel="noopener">4.webp</a></li>
<li><a href="{{ site.baseurl }}/1.met/2.mp4" target="_blank" rel="noopener">2.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/5.webp" target="_blank" rel="noopener">5.webp</a></li>
<li><a href="{{ site.baseurl }}/1.met/3-fixed.mp4" target="_blank" rel="noopener">3-fixed.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/6.webp" target="_blank" rel="noopener">6.webp</a></li>
<li><a href="{{ site.baseurl }}/1.met/6-fixed.mp4" target="_blank" rel="noopener">6-fixed.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/4.mp4" target="_blank" rel="noopener">4.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/5.mp4" target="_blank" rel="noopener">5.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/7.mp4" target="_blank" rel="noopener">7.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/8.mp4" target="_blank" rel="noopener">8.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/9.mp4" target="_blank" rel="noopener">9.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/10.mp4" target="_blank" rel="noopener">10.mp4 · recording</a></li>
<li><a href="{{ site.baseurl }}/1.met/11.mp4" target="_blank" rel="noopener">11.mp4 · recording</a></li>
</ul><h2>Artists</h2><p class="ep-artists">Amelia Winger-Bearskin · Bear Fox · Bird x Bird · Cannupa Hanska Luger · Cass Gardiner · Demian DinéYazhi´ · Lite Brite Neon · Flechas · Jarrette Werk · Jeremy Dennis · Josué Rivas · Katsitsionni Fox · Lokotah Sanborn · Mali Obomsawin · Mer Young · Nicholas Galanin · Priscilla Dobler Dzul · Skawennati</p><h2>Project and press sources</h2><ul class="ep-credit-links"><li><a href="https://www.encodedatthemet.com/" target="_blank" rel="noopener">View Exhibition</a></li>
<li><a href="https://news.artnet.com/art-world/unsanctioned-augmented-reality-indigenous-art-met-museum-2699689" target="_blank" rel="noopener">Artnet</a></li>
<li><a href="https://agog.org/reframing-the-american-wing-encoded-at-the-metropolitan-museum-of-art/" target="_blank" rel="noopener">Agog</a></li></ul></details></article>
<script src="{{ site.baseurl }}/assets/js/encoded-opening.js" defer></script>
