# Design system notes

## Design intent

The portfolio should feel like a controlled cinematic workspace: dark, spatial, glassy, curious, and technically alive. It should still behave like a professional hiring tool.

The strongest version of the site mixes:

- Recruiter clarity
- Product design credibility
- Cube character personality
- Carefully rationed WebGL, shader, blur, and glass effects
- Strong visual proof from real project media

The site should not become a generic SaaS grid, a pure art site, or a chaotic shader demo.

## Visual voice

Physical references:

- A dark studio desk with glowing artifacts
- Museum case labels and spatial installation captions
- A polished experimental operating system
- A glass object with personality

Tone:

- Calm
- Specific
- Strange but readable
- Premium without being sterile
- Playful in controlled pockets

## Typography

Use SUSE for headings, body text, labels and controls, including footer links. Use the shared type tokens and the local variable font. Keep short captions on one line where they fit. Balance longer captions on desktop. Preserve Doto and other typography embedded in original artwork. Home and Works cards contain a project name and one quiet descriptor. Keep client, metric, role, tag and status lists off the cards.

Rules:

- Keep body line length around 65 to 75 characters.
- Use large display type sparingly.
- Avoid stacking multiple small uppercase labels in the same visual cluster.
- Use `text-wrap: balance` for main headings where supported.
- Use `text-wrap: pretty` for longer body text where supported.
- Avoid repeating tiny uppercase tracked labels above every section.
- Metadata should clarify, not decorate.

## Color

The site supports light and dark modes. Light is the default; both modes must be authored and legible.

Dark mode:

- Background should feel near black, not flat black.
- Text contrast must remain high.
- Blue light, green signal, and warm gold accents should be used carefully.
- Glows should be subtle and rare.

Light mode:

- Must not wash out icons or small text.
- Avoid gray on off white when contrast drops.
- Keep the work and contact icons clearly visible.

## Layout

General:

- Favor fewer type layers per viewport.
- Group related text tightly, then give the group air.
- Keep recruiter decisions visible early.
- Avoid making images huge when they delay comprehension.
- Avoid making images too small when they are the proof.

Works:

- Project rail and preview should support comparison.
- Keep index cards image-first, with a project name and one descriptor. Put role, context and proof inside the case.
- Product design projects should be easy to find.

Project detail:

- Use the shared 12 column case grid: `--grid-cols`, `--grid-gap`, `--grid-margin`, and `--measure` in `design_tokens.html`.
- Compose with `.case-grid`, `.col-rail`, `.col-text`, `.col-wide`, `.col-full`, `.col-pair-a`, and `.col-pair-b`. Do not add one-off content widths in `project.html`.
- Keep body copy within `--measure` and collapse all grid columns to one column at 900px.
- Show the work early. Give the role and context once. Write the decision beside the image or recording that shows it. Use sentence case and keep the first sentence concrete.
- Headings and captions should be readable as soon as they enter the viewport. Keep the next project in normal flow. Scrolling can reveal its cover. Only activating the link opens it.
- Set `hero_size` to the source dimensions of each still. Use `opening_layout: paired` for a still beside a short overview. Keep the full frame on phones.
- Reserve disclosures for supporting material. Use a specific label, a single level and a direct path to the next project. Keep the shared navigation clear of the work.

Play:

- Default view is curated experiments.
- Camera roll is a separate mode.
- Filters should never conflict with mode controls.

Header:

- Four main icons only: Work, Play, Contact, About.
- Icons need clear hover states and accessible labels.
- Hover interactions are delight, not the only path.

Footer:

- Footer should feel like a quiet landing zone, not a second interface system.
- Keep contact routes obvious.

## Motion

Motion principles:

- Prefer specific transitions over `transition: all`.
- Use ease out curves with no bounce.
- Make hover states interruptible.
- Keep page content visible even if animation fails.
- Respect `prefers-reduced-motion`.
- Do not liquify or warp readable text.

Good places for motion:

- Nav icon hover personality
- Play mode switch
- Work preview transitions
- Home desk artifacts
- Profile card tilt
- Subtle page transitions

Avoid:

- Motion that traps scroll
- Constant flying elements that feel like bugs
- Heavy effects over navigation
- Decorative blur that reduces readability

## Accessibility and QA

Before shipping source changes:

1. Run Prettier on touched files.
2. Run `bundle exec jekyll build --quiet`.
3. Check desktop routes:
   - `/`
   - `/works/`
   - `/play/`
   - `/about/`
   - `/contact/`
   - key project pages
4. Confirm there is no horizontal overflow.
5. Confirm keyboard focus remains visible.
6. Confirm nav labels or tooltips are present.
7. Confirm Play mode switch works.
8. Confirm no scroll traps on project pages.
9. Confirm dark and light mode icon contrast.

## Future improvement backlog

These are safe future directions, not requirements for every pass:

- Add short case versions for long archive heavy projects.
- Refine project media selections for each case.
- Add real device QA on iPhone Safari and Android Chrome.
- Measure live Core Web Vitals after deploy.
- Improve resume and confidential work request funnel.
- Continue reducing repeated metadata and type labels where they crowd the first viewport.

## Current case-study direction,6December2026

Use the recovered native right-edge dock on desktop and bottom dock on phone. No old top bar or running reading-line character. Case layout trials are media-first: one short opening line, two or three quiet facts, no visible project-name heading, then a settled reading grid. Obin is the master comparison case; variants remain proposals until Sid chooses one. Never rate motion from sampled stills or technical compliance. Review full-speed playback/loop at phone size and show a consequential real interaction. Preserve source UI and honest concept boundaries. The original phone footer belongs on Play; main pages close with a concise contact row.
