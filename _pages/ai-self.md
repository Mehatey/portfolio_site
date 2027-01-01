---
layout: project
release_class: ai-cut
release_css: bloom-release.css
permalink: /ai-self/
why: "I wanted to know what an AI actually notices, and whether living beside one all day feels like company or like intrusion."
project_title: AI Self
proj_num: "02"
tagline: "I tested how Google Cloud Vision labeled my photos, designed an AR companion and built an exploratory VR world in Unity."
quick_read: "An experiment with family photos led me to imagine an AI companion and build a world from its point of view."
cover_summary: "AI Self took me from testing photo labels to building a world in VR."
category: AI · AR · VR
year: 2024-2025
hero_bg: "radial-gradient(ellipse at 30% 60%, #0a0f28 0%, #050810 50%, #010105 100%)"
hero_video: "2.ai-self/19.mp4"
hero_image: "2.ai-self/cover.jpg"
opening_layout: paired
hero_size: [1800, 857]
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
    label: connected studies
  - value: AI · AR · VR
    label: modes of exploration
  - value: Solo
    label: research & prototyping
studies:
  - label: Cloud Vision experiment
    question: What does a label leave out?
    archive: Image and language experiments
    works:
      - image: "2"
        height: 894
        alt: "Original Google Cloud Vision results for a family photograph and other images"
        caption: "Google Cloud Vision labeled my family photo People 99%, Happiness 99% and Skin 98%. The labels miss what that moment meant to my family."
      - clip: "3"
        height: 742
        seconds: 22
        caption: "Loading photos into the image explorer."
      - clip: "4"
        seconds: 13
        caption: "A visualization of how a question breaks into tokens."
      - clip: "5"
        height: 742
        seconds: 30
        caption: "Exploring a room through object labels and questions."
      - clip: "7"
        seconds: 12
        caption: "Camera input, a conversation and a digital orb."
      - clip: "8"
        height: 764
        seconds: 15
        caption: "A study of what motivates people to change."
      - image: "1"
        height: 1012
        alt: "Two generated images of Will Smith eating spaghetti"
        caption: "Visual reference for changes in generated imagery from 2023 to 2024."
  - label: Chaise · AR concept
    question: When does a companion get in the way?
    archive: Companion screens and walkthrough
    works:
      - clip: "14.1"
        seconds: 10
        caption: "I imagined Chaise as a companion for everyday routines. In this film, it greets you as you step outside with coffee."
      - image: "12"
        height: 1454
        alt: "Companion selection screen with Meh the Cube, Fantastic Fox and Baloo the Bear"
        caption: "Choose a character to keep you company."
      - image: "13"
        height: 1210
        alt: "A list of topics alongside a text field and a microphone"
        caption: "Pick a topic, type a thought or speak to the character."
    links:
      - url: "https://www.youtube.com/watch?v=aj6NS5bwz6I"
        text: Watch the Chaise walkthrough on YouTube
  - label: AI Self · VR prototype
    question: What would the world look like from inside an AI?
    archive: Unity scenes, sketches and films
    works:
      - clip: "20.1"
        seconds: 9
        caption: "I built a world in Unity from fragments of human knowledge. A strand of DNA floats next to a galaxy, almost as large."
      - clip: "16.1"
        seconds: 4
        caption: "Asking Claude what it dreams about."
      - image: "17"
        height: 804
        alt: "Reference board of discoveries, consumption, nature, other AI, art and history"
        caption: "Collecting the images that would fill the room."
      - clip: "18"
        seconds: 6
        caption: "The premise for the VR experience."
      - clip: "19"
        poster: 19-poster.jpg
        seconds: 6
        caption: "Entering the landscape of floating objects."
      - clip: "20.2"
        seconds: 7
        caption: "Moving among brands, machines and fragments of interfaces."
      - image: "21"
        height: 1064
        alt: "Four renders of a cube, a monitor, a galaxy and a verification puzzle"
        caption: "An alternate opening for Eva, the AI in the story."
      - image: "22"
        height: 1012
        alt: "Four scene studies showing a figure, a distorted landscape, colored rails and a bright world"
        caption: "Testing the look of each environment."
      - clip: "23"
        poster: 23-poster.jpg
        seconds: 16
        caption: "Eva wakes up inside a cube."
      - clip: "24"
        seconds: 22
        caption: "A computer monitor floats above the mountains."
      - clip: "25.1"
        poster: 25.1-poster.jpg
        seconds: 6
        caption: "An encounter on the ice."
      - clip: "25.2"
        seconds: 10
        caption: "Following a path through colored rails."
      - clip: "26"
        poster: 26-poster.jpg
        seconds: 6
        caption: "A verification puzzle breaks apart."
    links:
      - url: "https://www.youtube.com/watch?v=AVle15KS3gU"
        text: Watch the VR walkthrough on YouTube
      - url: "https://www.youtube.com/watch?v=7lWs56AOUaI"
        text: Watch the full experience on YouTube
reflection: >
  Cloud Vision could name a smile. Chaise would have to decide whether to speak. I haven’t tested the greeting with people, so I still don’t know when they’d prefer silence.
refl_bg: "2.ai-self/reflection.webp"
next_project:
  title: "Bloom; who are you"
  url: /mandalas/
  desc: Generative mandalas and sound, built around one question.
---

<style>
  .ai-cut .ai-study {
    margin: 0;
    padding-top: 40px;
    color: var(--ink);
  }
  .ai-cut .ai-study + .ai-study { padding-top: 48px; }
  .ai-cut .ai-study .ai-kind {
    font: 500 14px/1.5 var(--font-body, sans-serif);
    margin: 0 0 6px;
  }
  .ai-cut .ai-study h2 {
    font: 500 clamp(21px, 2vw, 26px)/1.25 var(--font-head, sans-serif);
    text-transform: none;
    text-wrap: balance;
    margin: 0 0 18px;
  }
  .ai-cut .ai-study figure { margin: 0; min-width: 0; }
  .ai-cut .ai-study img { display: block; width: 100%; height: auto; }
  .ai-cut .ai-study figure > a { display: block; }
  .ai-cut .ai-study a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
  .ai-cut .ai-study details { border-bottom: 1px solid var(--cs-rule); }
  .ai-cut .ai-study summary {
    cursor: pointer;
    padding: 12px 0;
    font: 500 14px/1.5 var(--font-body, sans-serif);
  }
  .ai-cut .ai-archive {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    padding: 12px 0;
  }
  .ai-cut .ai-films a { display: block; width: fit-content; padding: 12px 0; font-size: 14px; }
  .ai-cut #reflection-section .cm-w { opacity: 1; transition: none; }
  .ai-cut .ai-study :is(summary, a):focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
  @media (min-width: 1000px) {
    .ai-cut .ai-study {
      display: grid;
      grid-template-columns: minmax(200px, 24%) minmax(0, 1fr);
      column-gap: 32px;
      align-items: start;
    }
    .ai-cut .ai-study h2 { font-size: 23px; }
    .ai-cut .ai-study details { grid-column: 2; min-width: 0; }
  }
  @media (max-width: 700px) {
    .ai-cut .ai-study { padding-top: 28px; }
    .ai-cut .ai-study + .ai-study { padding-top: 32px; }
    .ai-cut .ai-archive { grid-template-columns: minmax(0, 1fr); }
    /* Detail of the family photo with all seven labels. The link opens the complete board. */
    .ai-cut #perception-proof { aspect-ratio: 1.88; overflow: hidden; position: relative; }
    .ai-cut #perception-proof img {
      position: absolute; bottom: 0; right: 0; width: 208%; max-width: none;
    }
  }
</style>

{% assign media = '/2.ai-self/' | relative_url %}
{% for study in page.studies %}
<section class="ai-study" aria-labelledby="ai-question-{{ forloop.index }}" id="case-chapter-{{ forloop.index }}">
  <div>
    <p class="ai-kind">{{ study.label }}</p>
    <h2 id="ai-question-{{ forloop.index }}">{{ study.question }}</h2>
  </div>
  {% for work in study.works %}
  {% if forloop.index == 2 %}
  <details>
    <summary>{{ study.archive }}</summary>
    <div class="ai-archive">
  {% endif %}
  <figure>
    {% if work.image %}
    <a href="{{ media }}{{ work.image }}.webp"{% if work.image == '2' %} id="perception-proof"{% endif %}>
      <img src="{{ media }}{{ work.image }}.webp" width="1800" height="{{ work.height }}" loading="lazy" decoding="async" alt="{{ work.alt | escape }}">
    </a>
    {% else %}
    {% assign poster = work.clip | prepend: 'posters/' | append: '.jpg' %}
    <div class="bp-player" style="--film-height: {{ work.height | default: 810 }}">
      <video id="ai-vid-{{ work.clip | replace: '.', '-' }}" width="1440" height="{{ work.height | default: 810 }}" controls muted playsinline preload="none" poster="{{ media }}{{ work.poster | default: poster }}" src="{{ media }}{{ work.clip }}.mp4" aria-label="{{ work.caption | escape }} Silent recording"></video>
      <button type="button" hidden aria-controls="ai-vid-{{ work.clip | replace: '.', '-' }}" aria-label="Play recording, {{ work.seconds }} seconds" aria-describedby="ai-caption-{{ work.clip | replace: '.', '-' }}">0:{{ work.seconds | prepend: '0' | slice: -2, 2 }}</button>
    </div>
    {% endif %}
    <figcaption{% if work.clip %} id="ai-caption-{{ work.clip | replace: '.', '-' }}"{% endif %}>{{ work.caption }}{% if work.image == '2' %} <a href="{{ media }}2.webp">Full results</a>{% endif %}</figcaption>
  </figure>
  {% endfor %}
  {% if study.works.size > 1 %}
    </div>
    {% if study.links %}
    <div class="ai-films">
      {% for link in study.links %}
      <a href="{{ link.url }}" target="_blank" rel="noopener">{{ link.text }}</a>
      {% endfor %}
    </div>
    {% endif %}
  </details>
  {% endif %}
</section>
{% endfor %}
<script src="{{ site.baseurl }}/assets/js/bloom-drawing-player.js" defer></script>
