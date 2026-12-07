---
layout: project
permalink: /ai-self/
why: "I wanted to know what an AI actually notices, and whether living beside one all day feels like company or like intrusion."
project_title: AI Self
proj_num: "02"
tagline: A research arc in three phases. First, experiments asking what AI actually perceives, and what that reveals about the gap between pattern and meaning. Second, a design concept for an AI that lives alongside you in mixed reality. Third, a VR world where an AI wakes up inside everything it has ever learned about humanity.
quick_read: "Ran a three-part research arc across AI, AR and VR, probing what machines actually perceive and designing an intelligence that lives alongside you rather than answers to you."
cover_summary: "Machine-perception experiments, an untested AR companion concept and a rough VR prototype."
category: AI · AR · VR
year: 2024-2025
hero_bg: "radial-gradient(ellipse at 30% 60%, #0a0f28 0%, #050810 50%, #010105 100%)"
hero_video: "2.ai-self/19.mp4"
hero_image: "2.ai-self/cover.jpg"
og_image: "assets/img/og/ai-self.jpg"
meta:
  - label: Role
    value: Research, design and prototyping
  - label: Year
    value: 2024-2025
  - label: Tools
    value: Unity · ARKit · Figma · Google Cloud Vision
  - label: Context
    value: Independent research and concepts
highlights:
  - value: "3"
    label: research arcs
  - value: AI · AR · VR
    label: modes of exploration
  - value: Solo
    label: research & prototyping
decisions:
  - title: "A companion, not a chatbot"
    short: "Chaise is a mascot that grows familiar over time."
    cost: "When presence turns into intrusion is still unresolved."
    choice: "Designed Chaise as a mascot that becomes a companion over time, not a chat assistant you open and close"
    why: >
      If an AI perceives pattern rather than meaning, the real design question isn't what it can answer, it's what it feels like to have that living alongside you all day.
    tradeoff: >
      That question, when presence becomes intrusion, is one I raised and did not resolve. Chaise is a design concept, not a tested one.
  - title: "Left it rough"
    short: "A system building a room from what it learned shouldn't look finished."
    cost: "Some roughness is just me being new to Unity."
    choice: "Let AI Self stay rough rather than polish it, in Unity, a tool I was learning for the first time"
    why: >
      The roughness fit the premise: a system trying to understand humanity by building a room out of everything it had learned shouldn't look finished.
    tradeoff: >
      Some of that roughness is genuinely Unity being new to me, not a deliberate choice, and it would be dishonest to call all of it intentional.
reflection: >
  The research started as a joke. Feeding images into Cloud Vision just to see how badly it misread them. But the patterns kept surfacing. Not about what AI fails at, but about what it has decided is worth noticing in the first place.


  Chaise was the harder problem. If AI sees pattern instead of meaning, what would it feel like to have that living alongside you all day? The design question was when presence becomes intrusion. AI Self was the most difficult to make. Unity was new to me, and the result was rougher than intended. That roughness fit a system trying to understand humanity by building a room out of it.
refl_bg: "2.ai-self/reflection.webp"
next_project:
  title: "Bloom; who are you"
  url: /mandalas/
  desc: Generative mandalas and sound, built around one question.
---

<style>
  .cs-bleed { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-bleed img, .cs-bleed video { object-fit: contain !important; height: auto !important; }
  .cs-bleed::before { display: none !important; }
  .cs-grid-item { aspect-ratio: auto !important; overflow: visible !important; background: transparent !important; }
  .cs-grid-item img, .cs-grid-item video { object-fit: cover !important; height: 100% !important; }
  .cs-grid::before { display: none !important; }
  .cs-grid-item::before { display: none !important; }
  /* Matched to mool / aananda / naavo so the AI case study reads with the same
     rhythm as the rest of the work — it was the odd one out: no gutter reset on
     the grid and half-height gaps between blocks. */
  .cs-grid { gap: 16px !important; align-items: stretch !important; padding: 0 !important; }
  .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-bleed { margin-top: 40px !important; }
  .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-bleed { margin-top: 40px !important; }
  .cs-bleed + .cs-grid { margin-top: 40px !important; }
  .cs-grid + .cs-grid { margin-top: 16px !important; }
</style>

<!-- HERO -->
<details class="case-layer"><summary>Context: changes in generated imagery</summary>
<div class="cs-bleed-full">
  <img width="1800" height="1012" src="{{ site.baseurl }}/2.ai-self/1.webp" alt="Will Smith eating spaghetti, generated in 2023 and again in 2024" loading="lazy" decoding="async" />
</div>
</details>

<!-- SECTION: AI PERCEPTION -->
<div class="cs-section">
  <h2 class="cs-section-label">AI Perception</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 24px;"><em>Google Cloud Vision run against my own photographs. My first experiment with machine perception.</em></p>
<p class="cube-cap cube-cap--above">Recognition is the first experiment, not proof of understanding. Chaise remains an untested companion concept; the VR work is an exploratory prototype.</p>
<div class="cs-bleed" id="perception-proof" data-zoom>
  <img width="1800" height="894" src="{{ site.baseurl }}/2.ai-self/2.webp" alt="Vision model output: objects, labels and faces scored against a photograph" loading="lazy" decoding="async" />
</div>
<p class="cube-cap">The family photograph is labeled People 99%, Happiness 99% and Skin 98%. Those recognition scores leave its personal meaning unanswered. <a href="{{ site.baseurl }}/2.ai-self/2.webp">Inspect the original recognition output</a>.</p>

<p class="cube-cap cube-cap--above"><em>A simple system to feed images through a model and watch what it decides is worth naming.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/3.jpg" width="1440" height="742" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/3.mp4" type="video/mp4" />
  </video>
</div>

<!-- 4 standalone -->
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/4.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/4.mp4" type="video/mp4" />
  </video>
</div>

<!-- 5 standalone -->
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/5.jpg" width="1440" height="742" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/5.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>I asked the model about grief, loneliness, fear. It answered each with the cadence of weather.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/7.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/7.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above"><em>The flip side. What if the coldness was solved? What if AI could help someone change?</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/8.jpg" width="1440" height="764" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/8.mp4" type="video/mp4" />
  </video>
</div>

<!-- SECTION: AR EXPERIENCE -->
<div class="cs-section">
  <h2 class="cs-section-label">AR Experience</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 72px;"><em>The first UI concept. Pick a mascot. Talk to it. Over time it becomes a companion, not a tool.</em></p>
<div class="cs-bleed">
  <img width="1800" height="1454" src="{{ site.baseurl }}/2.ai-self/12.webp" alt="Choose an AI you like: Meh the Cube, Fantastic Fox, or Baloo the Bear" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Beyond the app. Not a screen you hold up, a layer that lives with you.</em></p>
<div class="cs-bleed">
  <img width="1800" height="1210" src="{{ site.baseurl }}/2.ai-self/13.webp" alt="If you had to tell me something you are going through that you need help with, what would it be" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>AR walkthrough. Idea conception, not a live build.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/14.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/14.1.mp4" type="video/mp4" />
  </video>
</div>

<!-- AR LINK -->
<div style="display:flex;gap:0;margin:40px var(--gutter) 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://www.youtube.com/watch?v=aj6NS5bwz6I" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:16px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">Watch Chaise Walkthrough<span class="xarrow" aria-hidden="true"></span></a>
</div>

<!-- SECTION: VR EXPERIENCE -->
<div class="cs-section">
  <h2 class="cs-section-label">VR Experience</h2>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 72px;"><em>I asked Claude if it dreams. This is that conversation.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/16.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/16.1.mp4" type="video/mp4" />
  </video>
</div>

<div class="cs-bleed">
  <img width="1800" height="804" src="{{ site.baseurl }}/2.ai-self/17.webp" alt="Reference board: consumption, discoveries, nature, other AI, art and history" loading="lazy" decoding="async" />
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/posters/18.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/18.mp4" type="video/mp4" />
  </video>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>AI arrives. Not as a tool, as a presence trying to understand what it inherited.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/19-poster.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/19.mp4" type="video/mp4" />
  </video>
</div>

<!-- 20.1 + 20.2 grid -->
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/2.ai-self/posters/20.1.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.ai-self/20.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/2.ai-self/posters/20.2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.ai-self/20.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<!-- AI SELF VR LINK -->
<div style="display:flex;gap:0;margin:40px var(--gutter) 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://www.youtube.com/watch?v=AVle15KS3gU" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:16px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">Watch AI Self Experience<span class="xarrow" aria-hidden="true"></span></a>
</div>

<p class="cube-cap cube-cap--above" style="padding-top: 40px;"><em>A different entry point. An AI assembling a sense of self from fragments of what it has learned.</em></p>
<div class="cs-bleed">
  <img width="1800" height="1064" src="{{ site.baseurl }}/2.ai-self/21.webp" alt="AI dream of self, in four renders" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Process sketches for how the scenes were structured.</em></p>
<div class="cs-bleed">
  <img width="1800" height="1012" src="{{ site.baseurl }}/2.ai-self/22.webp" alt="Four more renders from the same series" loading="lazy" decoding="async" />
</div>

<p class="cube-cap cube-cap--above"><em>Eva. The AI that wakes up. This is her opening.</em></p>
<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/23-poster.jpg" width="1440" height="810" id="ai-vid-23" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/23.mp4" type="video/mp4" />
  </video>
  <button class="cover-audio-btn muted" id="ai-btn-23" aria-label="Toggle audio">
    <svg class="audio-icon-on" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
    <svg class="audio-icon-off" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
  </button>
</div>

<div class="cs-bleed-full" data-audio>
  <video poster="{{ site.baseurl }}/2.ai-self/posters/24.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/24.mp4" type="video/mp4" />
  </video>
</div>

<!-- 25.1 + 25.2 grid -->
<div class="cs-grid">
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/2.ai-self/25.1-poster.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.ai-self/25.1.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="cs-grid-item">
    <video poster="{{ site.baseurl }}/2.ai-self/posters/25.2.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
      <source data-src="{{ site.baseurl }}/2.ai-self/25.2.mp4" type="video/mp4" />
    </video>
  </div>
</div>

<div class="cs-bleed">
  <video poster="{{ site.baseurl }}/2.ai-self/26-poster.jpg" width="1440" height="810" autoplay muted loop playsinline preload="none">
    <source data-src="{{ site.baseurl }}/2.ai-self/26.mp4" type="video/mp4" />
  </video>
</div>

<!-- FULL EXPERIENCE LINK -->
<div style="display:flex;gap:0;margin:40px var(--gutter) 0;border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07);">
  <a href="https://www.youtube.com/watch?v=7lWs56AOUaI" target="_blank" rel="noopener" class="cs-watch-link" style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.56);padding:16px 0;white-space:nowrap;text-decoration:none;transition:color 0.2s;">Watch Full Experience<span class="xarrow" aria-hidden="true"></span></a>
</div>

<script>
  (function () {
    var btn = document.getElementById("ai-btn-23");
    var vid = document.getElementById("ai-vid-23");
    if (!btn || !vid) return;
    btn.addEventListener("click", function () {
      vid.muted = !vid.muted;
      btn.classList.toggle("muted", vid.muted);
      if (!vid.muted) vid.play().catch(function () {});
    });
  })();
</script>
