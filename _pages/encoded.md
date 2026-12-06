---
layout: project
pillar: ai
permalink: /encoded/
why: "The exhibition was unsanctioned, so I captured 25 artworks on a phone and looked like any other visitor."
project_title: Encoded
proj_num: "00"
tagline: >
  An AR exhibition at the Metropolitan Museum of Art, reinterpreting the American Wing through contemporary Indigenous perspectives. I built the on-site capture and spatial deployment pipeline for 25 activated artworks, drawing 2,000+ activations and earning two Webby Awards.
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
    label: visitor activations
  - value: "2×"
    label: Webby Awards
quick_read: >
  I owned the on-site capture and location-based deployment pipeline, from Polycam scans in the galleries to Niantic Lightship VPS localisation. That made 25 artist-led AR activations discoverable in the American Wing, and they were activated 2,000+ times.
cover_summary: 25 artist-led AR activations, opened 2,000+ times in the American Wing.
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
  want a capture-and-host path that does not rest on one vendor. Beyond that, we measured activations, which
  counts arrivals rather than attention. I would instrument how long visitors actually stayed with each artwork,
  because that is the number the curatorial argument really rests on.
next_project:
  title: "Bloom"
  url: /bloom/
  desc: The thesis that grew out of asking who we are.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  .cs-grid { gap: 16px !important; align-items: stretch !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 40px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed, .cs-bleed + .cs-grid { margin-top: 40px !important; }
  .enc-award-tile:hover, .enc-award-tile:focus-visible { border-color: rgba(156,198,255,0.34) !important; background: rgba(156,198,255,0.04) !important; }

  /* These two tiles are the only outbound links on the page that were not
     carrying the house ↗ (see .xarrow in design_tokens), because the mark was
     written for inline text links and a card has no end-of-sentence to sit at.
     It gets a corner instead: same slot, same diagonal handoff on hover, just
     pinned to the top-right of the tile rather than trailing the label. The
     tile becomes the positioning context; the span stays a DIRECT child of the
     <a> so the `:hover > .xarrow` rule in design_tokens still reaches it. */
  /* ── A LITTLE METAL ON THE AWARD TILES ──────────────────────────────
     Sid: "add a little metallic shine on the award buttons."

     The restraint matters. These are two large dark boxes; filling them with
     gold would turn the loudest fact on the page into a novelty, and the
     Webby mark is already doing the shouting from the cover above. So the
     metal is only at the EDGES and in the light that crosses them: a warm
     hairline along the top where a bevel would catch a room light, a matching
     inset so the box reads as raised rather than drawn, and a slow sheen that
     sweeps across and is gone.

     The idiom is borrowed rather than invented -- .wk-award on /works/ is
     already a gold pill with a sheen on a long cycle that speeds up on hover.
     Same behaviour here, at a fraction of the strength, so the two read as one
     family rather than two ideas about awards.

     ::before is the metal, ::after is the light. Splitting them means the
     sheen can be clipped to the tile while the bevel sits above the
     background, and neither has to know about the other. */
  .enc-award-tile { position: relative; padding-right: 54px !important; overflow: hidden; }
  .enc-award-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    border-top: 1px solid rgba(233, 208, 150, 0.42);
    box-shadow: inset 0 1px 0 rgba(255, 244, 218, 0.1);
  }
  .enc-award-tile::after {
    content: "";
    position: absolute;
    top: -60%;
    bottom: -60%;
    left: 0;
    width: 55%;
    pointer-events: none;
    background: linear-gradient(105deg, transparent 34%, rgba(255, 243, 214, 0.15) 50%, transparent 66%);
    transform: translateX(-180%);
    animation: enc-award-sheen 7s ease-in-out infinite;
  }
  /* Hovering an award you are already interested in is what pulls the glint
     forward, exactly as the works cards behave. */
  .enc-award-tile:hover::after,
  .enc-award-tile:focus-visible::after { animation-duration: 1.8s; }
  @keyframes enc-award-sheen {
    0%, 64% { transform: translateX(-180%); }
    90%, 100% { transform: translateX(320%); }
  }
  /* On cream a white sheen is invisible and a warm one is enough. The bevel
     darkens instead of lightening, because on a light ground the edge that
     catches the light is the one facing away from you. */
  html[data-theme="light"] .enc-award-tile::before {
    border-top-color: rgba(150, 116, 48, 0.5);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
  }
  html[data-theme="light"] .enc-award-tile::after {
    background: linear-gradient(105deg, transparent 34%, rgba(190, 150, 70, 0.16) 50%, transparent 66%);
  }
  @media (prefers-reduced-motion: reduce) {
    .enc-award-tile::after { animation: none; opacity: 0; }
  }
  /* The unlinked tile: same box, but nothing that implies it can be clicked.
     Keeps the 54px right padding even though it has no corner arrow to clear.
     Dropping it to 24px looked like the tidier choice and measured wrong: these
     tiles are `flex: 1` over content-box, so grow splits the free space equally
     and then each adds its own padding on top — the trimmed tile came out 446px
     against the other's 476. Equal padding is what makes them equal boxes.
     (No cursor rule here: the site paints its own cursor, so `cursor` computes
     to `none` on both tiles regardless.) */
  .enc-award-tile--static { padding-right: 54px !important; }
  .enc-award-tile--static:hover,
  .enc-award-tile--static:focus-visible {
    border-color: rgba(255,255,255,0.08) !important;
    background: transparent !important;
  }
  html[data-theme="light"] .enc-award-tile--static:hover,
  html[data-theme="light"] .enc-award-tile--static:focus-visible {
    border-color: rgba(7,9,15,0.12) !important;
    background: transparent !important;
  }
  .enc-award-tile .xarrow {
    position: absolute;
    top: 18px;
    right: 20px;
    margin-left: 0;
    font-size: 13px;
    color: rgba(255,255,255,0.32);
    transition: color 0.2s;
  }
  .enc-award-tile:hover .xarrow,
  .enc-award-tile:focus-visible .xarrow { color: rgba(156,198,255,0.8); }
  html[data-theme="light"] .enc-award-tile .xarrow { color: rgba(7,9,15,0.32); }
  html[data-theme="light"] .enc-award-tile:hover .xarrow,
  html[data-theme="light"] .enc-award-tile:focus-visible .xarrow { color: rgba(35,80,127,0.85); }

  /* Light mode. The tiles and the artist list are written inline for the dark
     shell — white at 0.35-0.85 alpha disappears on cream, so these have to
     outrank the style attribute. */
  html[data-theme="light"] .enc-award-tile { border-color: rgba(7,9,15,0.12) !important; }
  html[data-theme="light"] .enc-award-tile:hover,
  html[data-theme="light"] .enc-award-tile:focus-visible {
    border-color: rgba(35,80,127,0.4) !important;
    background: rgba(35,80,127,0.04) !important;
  }
  html[data-theme="light"] .enc-award-kicker { color: rgba(35,80,127,0.9) !important; }
  html[data-theme="light"] .enc-award-title { color: rgba(7,9,15,0.88) !important; }
  /* Measured, not assumed: the value that actually lands here is 0.66, set by a
     broader light-mode rule that ships later. 0.5 computed to 3.7:1 on cream
     anyway, so the losing declaration was also the wrong one — matching 0.66
     leaves this line honest whether or not it wins. */
  html[data-theme="light"] .enc-award-sub { color: rgba(7,9,15,0.66) !important; }
  html[data-theme="light"] .enc-artists { color: rgba(7,9,15,0.66) !important; }
  @media (max-width: 760px) {
    .enc-artists { margin-top: 16px !important; }
  }
</style>

<!-- Awards
     Both tiles used to carry the SAME href — the Best Community Engagement
     entry page — so a recruiter clicking "Best Use of Augmented Reality"
     landed on a page headed Community Engagement. On a portfolio being read
     by people checking whether the claims hold up, a link that contradicts
     its own label is worse than no link.

     The correct AR entry URL could not be established: winners.webbyawards.com
     renders its listings client-side, so the category index returns nothing
     fetchable. Rather than guess a slug, this tile keeps the claim and drops
     the link until Sid pastes the real one. The --static variant is styled to
     read as a statement rather than a dead control: no arrow, no hover, no
     pointer. Swap it back to an <a> the moment the URL is known. -->
<div style="padding:0;margin-top:40px;display:flex;gap:16px;flex-wrap:wrap;">
  <div class="enc-award-tile enc-award-tile--static" style="flex:1;min-width:240px;border:1px solid rgba(255,255,255,0.08);padding:20px 24px;">
    <p class="enc-award-kicker" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.09em;text-transform:uppercase;color:rgba(178,214,255,0.9);margin-bottom:8px;">Webby Winner · 2026</p>
    <p class="enc-award-title" style="font-family:var(--font-head);font-size:15px;color:rgba(255,255,255,0.85);font-weight:500;margin-bottom:4px;">Best Use of Augmented Reality</p>
    <p class="enc-award-sub" style="font-family:var(--font-mono);font-size:12px;color:rgba(255,255,255,0.5);">Apps, Software & Immersive</p>
  </div>
  <a href="https://winners.webbyawards.com/2026/apps-software-immersive/immersive-experiences/best-community-engagement/365377/encoded-an-unsanctioned-takeover-of-the-metropolitan-museum-of-art" target="_blank" rel="noopener" class="enc-award-tile" style="flex:1;min-width:240px;border:1px solid rgba(255,255,255,0.08);padding:20px 24px;text-decoration:none;transition:border-color 0.2s,background 0.2s;">
    <p class="enc-award-kicker" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.09em;text-transform:uppercase;color:rgba(178,214,255,0.9);margin-bottom:8px;">Webby Winner · 2026</p>
    <p class="enc-award-title" style="font-family:var(--font-head);font-size:15px;color:rgba(255,255,255,0.85);font-weight:500;margin-bottom:4px;">Best Community Engagement</p>
    <p class="enc-award-sub" style="font-family:var(--font-mono);font-size:12px;color:rgba(255,255,255,0.5);">Apps, Software & Immersive</p>
    <span class="xarrow" aria-hidden="true"></span>
  </a>
</div>

<!-- Press -->
<div style="display:flex;flex-wrap:wrap;gap:0;margin:24px 0 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://news.artnet.com/art-world/unsanctioned-augmented-reality-indigenous-art-met-museum-2699689" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:14px 24px 14px 0;margin-right:24px;border-right:1px solid rgba(255,255,255,0.07);white-space:nowrap;text-decoration:none;transition:color 0.2s;">Artnet<span class="xarrow" aria-hidden="true"></span></a>
  <a href="https://agog.org/reframing-the-american-wing-encoded-at-the-metropolitan-museum-of-art/" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:14px 24px 14px 0;margin-right:24px;border-right:1px solid rgba(255,255,255,0.07);white-space:nowrap;text-decoration:none;transition:color 0.2s;">Agog<span class="xarrow" aria-hidden="true"></span></a>
  <a href="https://winners.webbyawards.com/2026/apps-software-immersive/immersive-experiences/best-community-engagement/365377/encoded-an-unsanctioned-takeover-of-the-metropolitan-museum-of-art" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:14px 24px 14px 0;margin-right:24px;border-right:1px solid rgba(255,255,255,0.07);white-space:nowrap;text-decoration:none;transition:color 0.2s;">Webby Awards<span class="xarrow" aria-hidden="true"></span></a>
  <a href="https://www.encodedatthemet.com/" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:14px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">View Exhibition<span class="xarrow" aria-hidden="true"></span></a>
</div>

<div class="cs-bleed">
  <img width="1600" height="848" src="{{ site.baseurl }}/1.met/1.webp" alt="Encoded" loading="lazy" decoding="async" />
</div>

<div class="cs-section">
  <h2 class="cs-section-label">Making it</h2>
</div>

<p class="cube-cap cube-cap--above"><em>My capture constraint: work like an ordinary visitor, without a rig, marker, or trace left in the gallery.</em></p>
<div class="cs-bleed">
  <video width="1440" height="582" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/2.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>My deployment work: turn imperfect phone scans into location-aware activations that hold to the artwork in a live gallery.</em></p>
<div class="cs-bleed">
  <video width="1440" height="666" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/3-fixed.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="634" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/4.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/5.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">In the museum</h2>
</div>

<p class="cube-cap cube-cap--above"><em>AR activation over physical artworks.</em></p>
<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/6-fixed.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/7.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="594" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/8.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="810" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/9.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <video width="1440" height="840" autoplay muted loop playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/10.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-section">
  <h2 class="cs-section-label">Artists</h2>
</div>
<p class="enc-artists" style="font-family:var(--font-mono);font-size:13px;color:rgba(255,255,255,0.50);line-height:2;padding:0;max-width:620px;margin-bottom:16px;letter-spacing:0.02em;">Amelia Winger-Bearskin · Bear Fox · Bird x Bird · Cannupa Hanska Luger · Cass Gardiner · Demian DinéYazhi´ · Lite Brite Neon · Flechas · Jarrette Werk · Jeremy Dennis · Josué Rivas · Katsitsionni Fox · Lokotah Sanborn · Mali Obomsawin · Mer Young · Nicholas Galanin · Priscilla Dobler Dzul · Skawennati</p>

<div class="cs-section">
  <h2 class="cs-section-label">The promo</h2>
</div>

<p class="cube-cap cube-cap--above"><em>Exhibition promo.</em></p>
<div class="cs-bleed">
  <video width="848" height="480" controls playsinline preload="none" style="width:100%">
    <source data-src="{{ site.baseurl }}/1.met/11.mp4" type="video/mp4" />
  </video>
</div>
