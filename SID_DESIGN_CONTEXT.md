# Sid Mehta portfolio: design context and reference map

> Canonical taste and intent brief for any AI or collaborator working on this
> portfolio. Read this before proposing, editing, generating imagery, or changing
> interactions. For implementation history and traps, also read `HANDOFF.md`.

**Precedence:** current explicit user instructions, then the relevant scoped
corrections in this file, then generic design guidance and historical handoff
notes. A newer assistant implementation or self-review is not user approval.
Read the scope table before transferring a rule between projects.

## 1. What the site must do

This is a recruiter-facing portfolio for product design, visual design, brand,
design engineering, AI product work, and selected creative technology. It must make
Sid's value legible quickly without flattening the site into a generic case-study
template.

The site should communicate:

- Sid designs products and visual systems, then stays close enough to code to make
  the intended interaction survive.
- His strongest center of gravity is UI/UX, visual and brand design, and newer AI
  product work.
- Spatial and installation work matters, but should not imply that spatial design
  is his main specialty.
- He has range, but the recruiter path must remain obvious: who he is, what he did,
  what he owned, what changed, and where to go next.

The governing test: **memorable in five seconds, understandable in ten, credible
after a deeper read.**

## 2. Sid's taste

### Core qualities

- **Distinctive, atmospheric, and authored.** The site can feel like a world, not a
  résumé template.
- **Real over fake.** Prefer physically coherent lighting, reflection, refraction,
  depth, contact shadows, motion, and material behavior. Avoid effects that merely
  imitate those things with a gray blur or arbitrary glow.
- **Playful with consequence.** Hover, click, scroll, and easter eggs should reveal
  personality, meaning, or state. Ambient motion with no consequence becomes noise.
- **Personal.** Cube Guy, the cat, mandalas, music, photography, handwritten work,
  and humor can make the experience unmistakably Sid, provided they do not block
  the recruiter path.
- **Experimental but controlled.** One governing interaction or metaphor at a time.
  Strong silhouette and hierarchy before particles, distortion, or shaders.
- **Motion-forward, not motion-saturated.** Entry and scroll should feel authored,
  gradual, and causal. Avoid everything popping, dissolving, spinning, or animating
  at once.
- **Legible in light and dark.** Light mode is the default. Dark mode remains fully
  designed, not a color inversion.
- **Honest.** Say what shipped, what was solo, what was a pitch, what used mock data,
  and what failed. Never inflate years, metrics, ownership, or technical depth.

### Current opening and footer direction, 6 December 2026

- Design around the native right dock on desktop and bottom dock on phone. No top nav or running Cube Guy.
- Case openings: media is primary, one short sentence, two or three quiet metadata items. No separate visible project-name heading. This supersedes earlier opening density and label requirements where they conflict.
- Typography remains under review: Sid questioned the Doto/Figtree pairing and requested stronger pixel type and an all-pixel body trial. Do not treat the previous implementation as approval. Compare readable square mono body versus Doto throughout locally before any global replacement.
- Trial two or three Obin compositions before propagating a master layout. A working prototype or an agent grade is not visual approval.
- Main footer is a compact contact/link row. The original mobile music phone belongs only on Play and must remain preserved.
- User rejected all three skewed perspective cover films. Do not reinstall or treat old A grades as acceptance. Real source actions and resulting states must carry any replacement film.

### Typography and layout

- Use a compact, disciplined type scale. No giant presentation-deck headlines.
- Do not use tiny uppercase labels as a substitute for hierarchy.
- Do not stack three or four caption tiers under every project.
- Align content to a clear grid and shared left edges. Sid notices optical drift,
  weak spacing rhythm, and things that appear to float without purpose.
- Favor one concise project statement plus one or two useful tags on indexes.
- Case-study openings need visible labels where they aid scanning: `Role`, `Client`,
  `Year` or `Duration`, optional `Team`. Links such as `Live`, `Award`, and
  `Publication` should form a separate compact row only when real.
- Use spacing, weight, contrast, and alignment before introducing another font size
  or card.
- Paragraphs need readable measure and decisive editing. Final work and outcome
  should appear before long process exposition.

### Color and material

- Never introduce arbitrary purple text. Purple has repeatedly read as generic AI
  styling rather than Sid's voice.
- Preserve the existing site color system and project art. Do not recolor original
  UI, award marks, logos, or final identities for visual consistency.
- Liquid glass should refract and define content behind it. A blurred gray slab is
  specifically rejected.
- Shadows need a believable source and contact. Avoid black blobs, muddy overlays,
  detached glows, and low-contrast text sitting inside effects.

## 3. Explicit rejection list

Do not propose these again without new evidence:

- Presentation layouts, pitch-deck cards, or huge type with small metadata beneath.
- Generic SaaS cards, Claude-like hierarchy, or templated AI portfolio styling.
- Purple accent text added without a project-specific reason.
- Polaroid frames for Play or photography.
- Pixelation on every hover, cursor captions following every card, or several
  simultaneous hover systems.
- Flat, unexplained code-themed copy. Code language is welcome only when it conveys
  real process clearly.
- Company-logo plaques. Simple type is preferred when company context is needed.
- Repeated `Solo`, year, role, and category labels that add no information.
- Award names rendered as awkward angled 3D text. Use recognizable official marks
  or quieter factual proof.
- 3D typography that is hard to read, sits on a black blob, or exists only as
  decoration.
- Unexplained galleries of process images. Every artifact must advance the story.
- Decorative objects added merely to fill the homepage scene.
- Effects that add permanent animation loops, poor responsiveness, or long loading
  without a meaningful payoff.

## 4. Homepage world

The homepage's water world is part of the identity. Preserve the mood, but make it
clearer and faster.

- Water should feel blue, reflective, alive, and materially coherent in light and
  dark themes. Avoid muddy brown or washed gray.
- Cube Guy and the cat can share a platform. The cat should feel intentional and
  respond naturally rather than perform a gimmick.
- Flora, fish, leaves, and small signs of life are welcome when restrained.
- Cube Guy hover should radiate or react with personality, not simply blur or scale.
- Award proof should remain recognizable and readable. Official Webby and Kyoorius
  marks are stronger than gold labels or steeply angled text.
- Hero copy should be compact, readable, and integrated into the composition. It
  should quickly convey product/design-engineering value without dominating half
  the screen.
- Header should be reliably visible. Homepage can keep résumé and LinkedIn visible;
  secondary pages may reveal them on nav hover if discoverability remains strong.
- Entry should tell a short story: essential sentence and character first, then
  surroundings. Avoid showing an old scene, black flash, dissolve, then sudden pop.
- Scroll into the next section should feel continuous, not like two unrelated
  presentations.
- Screensavers and perpetual shaders are expendable if they create lag.

## 5. Work, Play, Photos, and case studies

### Works

- Preserve all work. Curation and hierarchy are preferred over deletion.
- Recruiters should understand field, product, and proof without decoding multiple
  metadata systems.
- A project card should generally show: cover, project name, one concise descriptor,
  and one or two meaningful discipline/tool tags.
- Hover should clarify clickability through highlight, crop, border, or restrained
  motion. Avoid aggressive pixelation and cursor-following `View project` captions.

### Case-study opening

Above the fold should answer:

1. What is this?
2. What did Sid own?
3. Who was it for?
4. What result or proof exists?

Recommended composition:

- Project name.
- One memorable, honest one- or two-line premise.
- Final product or strongest outcome imagery.
- Compact labeled facts: role, client/company, year or duration, optional team.
- Contextual links: live product, award, publication, prototype, source.

Then show the final experience before process. Structure the body around decisions:
what was wrong, what was tried, why it failed, what changed, and what the evidence
shows. Avoid generic `Research / Ideation / Final UI` chapters unless those labels
carry real meaning.

### Play

Play is a working lab for:

- AI prototypes and agent interfaces.
- Games and interaction experiments.
- Creative code, installations, generative systems, and small technical studies.

Each entry should answer: what prompted it, what can someone try, and what Sid
learned. Strong entries can open into short write-ups. Play should not become a
random photo dump.

### Photos and video

Personal photography and short films deserve a separate, clearly named camera
archive. They demonstrate taste and observation without interrupting the design and
engineering sequence. Avoid Polaroid styling.

## 6. Interaction and sound preferences

- Interaction should feel magical but controlled, with a clear idle state and a
  short-lived response.
- A three-click easter egg was proposed: play a shimmer, emit cursor sparkles, show a
  brief personal fact or joke, and let a cube emerge as a temporary black-hole-like
  distortion. It must last roughly two or three seconds, respect reduced motion,
  clean itself up, and avoid a permanent animation loop.
- Potential rotating facts: current technology used, last song heard, recent travel,
  a phone/device Sid likes, a project animation detail, a meme/sticker, or the joke
  `I need / want a job`. Facts must come from a maintained source, never invention.
- Automatic piano/background music is rejected. Audio should be opt-in.
- Desired click sound source:
  `/Users/siddharthmehta/Downloads/872341__signaturesoundsorg__click_9.wav`
- Desired three-click shimmer source:
  `/Users/siddharthmehta/Downloads/632344__adhdreaming__shimmer.wav`
- Vinyl player may appear on the landing scene if it is lightweight, labeled with
  the song, opt-in, and visually integrated. Avoid opaque plastic and endless rAF
  work while paused or offscreen.
- Bottom-right utility control should feel like an animated pixel-art flower or a
  small Sid-specific object, not a generic nine-dot `More` icon. Expanded tools must
  reliably collapse and never leave a hand cursor/tool stranded.

## 7. Imagery direction

Follow `VISUAL_DIRECTION.md` for project-specific corrections. General rules:

- Prefer believable people using the product in the actual context.
- Favor candid framing, lived-in surfaces, selective focus, and natural background
  blur.
- Preserve exact UI and identity work. Do not redraw interfaces with generated text.
- Screens must have correct perspective, aspect ratio, glass contact, and reflection.
- People need plausible anatomy, scale, placement, and gaze.
- Avoid empty showroom mockups, universally sharp scenes, stretched screens,
  arbitrary branded props, and nested device frames.
- Produce one strong treatment first. Review image-first, then explain briefly.

## 8. Inspiration and what to borrow

The complete researched link library lives in `INSPIRATION.md`. Key references:

- [Joe Parker-Rees](https://www.joeparkerrees.com/) is the closest career and
  information-architecture reference. Borrow honest premises, final-work-first
  storytelling, decision-led process, and a clear relationship between Work and
  Playground. Do not copy his visual system, jokes, typography, or neutral cards.
- [Codrops](https://tympanus.net/codrops/) for contemporary interaction techniques.
- [Lusion](https://lusion.co), [Unseen](https://unseen.co/projects),
  [Bruno Simon](https://bruno-simon.com), [Active Theory](https://activetheory.net),
  and [Awwwards WebGL](https://www.awwwards.com/websites/webgl) for authored spatial
  interaction and performance-aware spectacle.
- CSS Design Awards 2025 winners studied in `INSPIRATION.md`: Symphony of Vines,
  Monolith Project, KOKUYO, Bruno Simon, and Merouane Bali.
- The useful lesson from award work: one governing metaphor, meaningful state
  changes, strong silhouette, authored camera language, consequential interaction,
  restraint, and performance designed into the visual system.

## 9. Where shared material lives

### Durable, readable sources in this repo

- `SID_DESIGN_CONTEXT.md` — this canonical taste and intent brief.
- `HANDOFF.md` — implementation state, technical traps, commit history, and detailed
  behavioral notes.
- `VISUAL_DIRECTION.md` — project imagery selections and accumulated corrections.
- `INSPIRATION.md` — link library, award-site study, Joe Parker-Rees analysis, and
  reference locations.
- `WEBSITE_NEXT_LEVEL_AUDIT.md` — older strategic audit. Treat claims as leads and
  verify against current code before acting.
- `2.cube/3d/generated/cube-guy-direction-v3/award-benchmark.md` — deeper Cube Guy
  award benchmark, if still present.

### Local reference library

- `/Users/siddharthmehta/Downloads/inspo refs/References/` — still images, personal
  photos, Cube Guy studies, sourced PNGs.
- `/Users/siddharthmehta/Downloads/inspo refs/Motion/` — GIF and motion references.
- `/Users/siddharthmehta/Downloads/inspo refs/People/` — human figure references.
- `/Users/siddharthmehta/Downloads/` — source recordings, project video, music, and
  sound effects. This folder is broad and not curated; confirm a file's intended use
  before publishing it.

### Chat-shared files

- Codex text attachments are under `/Users/siddharthmehta/.codex/attachments/`.
  They are stored by UUID and are not a useful creative library until renamed or
  indexed.
- Screenshots attached through macOS often came from
  `/var/folders/.../TemporaryItems/`. Those paths are temporary and may disappear.
  Do not treat them as a durable archive.
- Historic Claude Code screenshots are embedded in JSONL transcripts under
  `/Users/siddharthmehta/.claude/projects/-Users-siddharthmehta/`. They require an
  extraction/indexing pass before they become browsable.

### Important limitation

This document preserves the decisions and links, not every temporary screenshot
from every chat. If a visual reference matters for future work, copy it into a
curated repo or reference-library folder and add a caption explaining what Sid likes
about it.

## 10. How an AI should work on this site

1. Read this file, `VISUAL_DIRECTION.md`, and the relevant sections of `HANDOFF.md`.
2. Inspect current code and live output. Historical audits are not ground truth.
3. Preserve unrelated dirty files and all existing projects.
4. Make the smallest coherent improvement that meaningfully helps recruiter clarity,
   visual craft, or performance.
5. Use real labels where they improve scanning. Do not confuse minimalism with
   removing information architecture.
6. Visual-QA desktop and mobile, light and dark, first load and scrolled state.
7. Check typography, alignment, measure, spacing rhythm, contrast, crop, hover,
   keyboard behavior, console, overflow, and performance.
8. Respect reduced motion and pause offscreen animation work.
9. Format touched files, build, stage only deliberate changes, commit, push, and
   verify CI.
10. Never claim visual QA was completed unless the rendered pages were actually
    inspected.

## 11. Portable north star

**Show the thing. Say what was real. Explain the decision. Keep the world memorable.
Let the recruiter go deeper without making them decode it.**

## 12. Autonomous-agent operating contract

Use this section when working unattended, after a handoff, or when acting as a
second reviewer. It makes the taste brief testable instead of relying on Sid to
repeat visual feedback.

### Before editing

1. State one concrete intended outcome, the exact page or component, and the
   smallest files likely involved.
2. Read the current rendered page before treating a historic audit as truth.
3. Preserve unrelated dirty work. Do not use broad formatting, rewrites, or
   new dependencies to solve a local visual issue.
4. Prefer one coherent change over several competing explorations. Do not add
   an element simply because a region feels empty.

### Self-review gate

Do not call a change done until rendered output was inspected at these states:

- desktop light and dark;
- mobile light and dark;
- first load, one meaningful scrolled state, and the changed interaction state;
- reduced motion when motion changed.

Check, in order: recruiter comprehension, hierarchy, content truthfulness,
alignment and spacing rhythm, legibility/contrast, real media loading and crop,
hover/touch/keyboard behavior, horizontal overflow, console errors, and
offscreen animation cost. A technically clean page with a blank lazy image,
invisible navigation, weak contrast, or unproven interaction fails review.

### Autonomy boundaries

- May fix clear regressions, broken media, overflow, contrast, obvious spacing
  defects, and accessibility issues without waiting for a design decision.
- Must present a visual proposal before changing core homepage composition,
  project ordering, factual copy, final identity work, published imagery, or a
  governing interaction metaphor.
- Never invent client impact, ownership, awards, research, user quotes, or
  personal facts.
- Never add breadcrumbs, badges, generic wrappers/cards, filler subheads,
  decorative gradients, arbitrary purple accents, or "AI" copy to create an
  illusion of completeness.

### Required concise handoff

Report: intent, touched files, visual evidence paths/URLs, checks passed,
remaining risk, and the one decision that needs Sid's eyes. Do not report a
task as complete merely because commands passed.

## 13. Scope-specific corrections from the cube story

Added 6 December 2026 from direct user corrections in **Study cube guy references**,
with cross-checks against **Create spiritual cube animation** and the operating
contract being added in **Compare Codex and Claude Code**. These are separate
surfaces, not interchangeable directions. Latest explicit user instructions win.

### Identify the surface before applying taste rules

| Surface                     | Location                                              | Direction and boundaries                                                                                                                                                                                                                                  |
| --------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recruiter portfolio         | This repository, normal home/work/case-study routes   | Apply sections 1–12. Clarity, proof and navigation matter.                                                                                                                                                                                                |
| Many Sides visual story     | `2.cube/3d/generated/unfolded-lidar-hero-v1/`         | Art-directed scroll story, not a replacement portfolio. No added résumé links, top-left name, portfolio navigation, project-name plaques or filler copy.                                                                                                  |
| Separate walking-cube story | `/Users/siddharthmehta/cube-of-creation/web-3d/site/` | Recent feedback rejects pale translucent scene stacking, sap-green wash and ghosted characters. Keep the character and cube solid; continuous walking/camera/portal ownership. Do not copy this story's implementation into Many Sides without a request. |

**Do not turn scoped corrections into global bans.** Clear nature-reflecting glass
was explicitly liked in Many Sides. Pale opacity crossfades were explicitly
rejected in the walking story. Physical glass transmission is different from
lowering an object's opacity. Pastel ceramic tiles were requested in Many Sides;
that does not authorize a washed-green treatment elsewhere. Authored gradients
were requested for the separate cube stage; the general rejection is arbitrary
filler gradients. The visual-story no-border rule does not erase original UI,
artwork, or physically necessary device bezels in portfolio imagery.

### What keeps going wrong, and the correction

| Recurring miss                                                     | Required correction                                                                                                                                                                                               |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Calling an attractive still a finished sequence                    | Inspect starts, middle frames, locks, handoffs and reverse scroll. A build pass proves syntax, not motion quality.                                                                                                |
| Adding more effects when the story feels weak                      | First fix camera framing, causal timing, focal hierarchy and scene continuity. Delete dead beats before adding new ones.                                                                                          |
| Long buildup with no payoff                                        | Every buildup resolves into a visible material, form, composition or spatial change, then gives it time to read.                                                                                                  |
| Dull, black, purple or milky cube faces                            | Preserve approved clear glass, readable thickness, bevels, refraction and nature reflections. Fix lighting/materials at source; do not hide the problem with glow or opacity.                                     |
| Code skies, random dots, dither/noise, lava and procedural clutter | Many Sides uses the approved photographic nature environment. No unrelated AI decoration, ASCII skies or noise overlays.                                                                                          |
| Overly saturated kaleidoscope                                      | Use calm pastel ceramic tones and broad contours. Tiles physically retract outside-in, hold at the center and refold center-out before the next composition. Do not recolor a fully formed plane as a substitute. |
| Eye and brain fold too dark or abrupt                              | Keep photographs readable. Frame the eye lock, hold, then move attention to the brain lock. Preserve the sequential fold Sid liked.                                                                               |
| Whole sentence deleted and retyped                                 | Delete only product. Keep design visible, slide it left, reuse the existing e and r as engineer's endpoints, and insert the middle letters.                                                                       |
| Opening feels like a popup or generic chatbot                      | Selected Figma-style text layer becomes terminal typography at consistent size. No invented assistant brand, studio label, input requirement or click gate.                                                       |
| White caret used as world portal                                   | The orange activity square owns the entry. It expands with a controlled heavy-glass bend and refracts the actual scene. Editing caret is temporary, not the portal.                                               |
| Words or fonts jump, smear or duplicate                            | Preserve glyph identity and alignment; review intermediate frames, not just endpoints. Activity words may have a restrained zoom-shift. Keep a clear Scroll to continue cue.                                      |
| Generic synthetic audio                                            | Opt-in, restrained recorded foley/ambience. No default piano, drones, excessive chimes or synthetic cinematic wash. Simple audio icon, not a large sound pill.                                                    |
| User must drag to see the material                                 | Supply restrained authored angles and slight object motion where appropriate. Do not hide core visual quality behind hover or dragging.                                                                           |
| Laptop slows while several agents review                           | One heavy browser preview at a time. Reuse the tab, inspect sizes sequentially, pause hidden video/render work and unload the test render afterward.                                                              |
| Calling each tiny update final or premium                          | Report the concrete change and evidence. Do not equate the assistant's own positive adjectives with Sid's approval.                                                                                               |

### Evidence and approval are different

Explicit positive anchors: nature reflections/refraction of the glass cube;
sequential brain folding; the constructive mandala idea. Later corrections refine
those anchors, especially pastel colors and physical retraction/refolding.

Latest implemented Many Sides checkpoint at this update: **v299**, including the
activity-square glass entry and continuous lens center. This records implementation,
not a claim that Sid approved every final frame. Inspect the current source before
using the number. A `?v=...` URL is a cache-buster, not an immutable historic build.
For an actual comparison, use saved screenshots, source snapshots and diffs under
`output/review-*/`, or a verified Git revision. Record the served route, source/build
identity and screenshot state. Do not grade a stale tab or silently compare the
portfolio with a different prototype.

## 14. Independent review, shared ownership and efficient continuation

One implementation owner per surface/file set. Other agents review read-only or
work in separate checkouts. Do not have three chats rewrite the same guidance,
render three heavy previews, or race to publish. This file owns taste and scoped
corrections; `VISUAL_DIRECTION.md` owns imagery decisions; `HANDOFF.md` owns technical
history. Extend the relevant section instead of inventing another taste document.
Running chats must reread changed guidance; a file edit is not automatic shared memory.

A reviewer must receive the actual rendered evidence, relevant diff, current route,
user constraints and this file. It must not grade only the implementer's summary.
For a motion change, supply a recording of the changed sequence and its reverse,
or let the reviewer inspect the running interaction sequentially. Before/after
stills alone leave timing, holds and continuity **unverified**.

Use the same lightweight rubric for each changed surface:

| Dimension                  | Review question                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------- |
| Intent and scope           | Is this the requested surface and outcome, with approved work preserved?              |
| Composition and typography | Clear focal point, deliberate spacing, readable type, no gratuitous copy?             |
| Materials and color        | Believable depth, controlled highlights, coherent palette, no unintended wash?        |
| Motion and continuity      | Causal, reversible movement, readable holds, continuous handoffs, real payoff?        |
| Function and truth         | Touch/keyboard/scroll work, exact artwork and facts preserved, no fake proof?         |
| Runtime and accessibility  | Responsive framing, reduced motion, no relevant errors/overflow, bounded hidden work? |

Score each **0 broken, 1 misses the brief, 2 meets the brief, 3 exceptional**, with
one specific observation and evidence reference per score. Missing visual evidence
means **unverified**, not a passing score. Any 0 or 1 requires a fix or an explicit
reported limitation; a high average cannot hide a failed dimension. Scores are a
triage aid, not objective proof of taste. For a single-theme art prototype, test its
supported theme rather than inventing a second theme solely to satisfy a checklist.

Use a bounded loop: inspect, choose the highest-impact issue, implement one coherent
fix, inspect again, then have a separate reviewer challenge it. At most two review
rounds per batch unless a real regression remains. Stop adding polish when the
brief is met and no material issue remains. Spend credits on evidence and difficult
decisions, not repeated unchanged screenshots, endless self-grading or decorative
variation. Recheck the changed path plus relevant regressions, not every route after
every small edit.

Before a limit or handoff, record the current route/build, touched files, last passing
checks, unresolved issue, next concrete step and active writer in the existing task
handoff or review notes. A later run reads that checkpoint before starting. Do not
restart the investigation, repeat fixes already present or infer that a quota reset
occurred. Schedules need an actual time/cadence and available execution environment.
Never claim an automation exists until the scheduling tool confirms it.

The visual-proposal boundary in section 12 applies to a new unrequested direction.
It is not another approval gate for creative work Sid has already authorized.
Likewise, section 10's publish step requires authorization for the relevant release;
a shared taste file never grants permission to publish unrelated dirty work.

### Portable instruction for Claude, a dot or a new Codex chat

> Read `/Users/siddharthmehta/Desktop/Projects/al-folio/SID_DESIGN_CONTEXT.md` first.
> Use its scope table to identify the correct project, then read the relevant
> `VISUAL_DIRECTION.md` and `HANDOFF.md` sections. Inspect the actual current output.
> Keep one writer and one heavy preview. Implement one high-impact improvement,
> then give a read-only reviewer the rendered before/after states and diff. Fix
> concrete failures before calling it done. Preserve approved work and factual
> content. Record a resume checkpoint. Report evidence, limitations and the next
> useful step. Do not create a competing taste brief or claim that tests equal
> visual approval.

A local agent with file access should read the current file. A hosted agent without
that access needs an uploaded copy or connected source. Do not assume permissions
alone copy local files or all chat history into another tool's context.


### December 6 update: scroll story ending, user-directed change

This supersedes the earlier pastel-on-nature ending preference for this chapter only.
Sid rejected the pale, low-contrast final mandala shown in v301. Nature should
pixelate and wither, contract toward a central point, then give rise to the
mandala against a black background. This is a new narrative chapter, not a global
restyle of the nature/glass story. Stronger, deliberate color and dimensional
pixels are wanted. Preserve scroll-linked outside-in retraction and center-out
refolding. No automatic return to rainbow kaleidoscope patterns, backing plates,
black borders, explanatory text or added navigation. Black negative space is
explicitly authorized for this ending; the old ban on black borders still stands.


### December 6 browser corrections, v304 scope

Terminal must be deterministic scroll typography, including the product deletion,
retained design stem and reused e/r, with constant glyph size. No elapsed-time
playback. Orange status terms should reference actual tools/work: Figma,
TouchDesigner, Three.js, TypeScript, Parsons Design + Tech and Webby Award.
Skip nested-square/microcity prelude and enter the plain glass character directly.
Remove Hey I'm Sid, Scroll to unfold and extra unfolding copy. Click may reveal
eyes; scrolling can still progress, no mandatory input field or entry gate.
White PD/CT/BD labels requested; prevent bottom panel/reflection collision.
Remove artificial narrow white strip reflection. Build liquid distortion before
entering glass and settle it before viewing artwork. Keep gallery exit centered,
with artwork faces turning inward and converging during pullback.

Ending amendment supersedes v302 shared-nucleus motion: foreground cube fragments
must burst outward, enlarge and approach viewer. Only the environment slowly
pixelates and contracts. Avoid sudden cracks/missing cells. Exactly three mandalas
with distinct forms/palettes and increasing complexity: small, medium, then final
expands to fill viewport. Intentional final edge cropping now authorized. Preserve
outside-in retraction and center-out reopening between forms.


### December 6: Many Sides quality acceptance and review discipline

Many Sides v310 earned independent internal A90.5 art and A90.1 complete
engineering review under a frozen, professional-informed rubric. Read
`output/jury-refinement/FINAL_ACCEPTANCE.md` for exact source, evidence and
limitations. This is not human award-jury approval or permanent approval of
future edits. Separate pond/boat requests belong to their own project scope.

Preserve the now-approved coherent mandala relief, three increasing scales,
readable white discipline lettering and earlier natural glass/story direction.
No extra effects or visible prose are needed merely to raise a score.

Future QA must include resizing the same live page both ways across the mobile
breakpoint, not just fresh fixed-width captures. A real black-framebuffer bug
was caught after an initial visual A; v310 rebuilds sampled depth attachments
after composer resize. Inspect actual frames and GL errors. Verify screenshot
and video dimensions: cropped captures cannot certify framing. Keep failure
recovery, nonvisual story equivalence, reduced motion, reverse scroll and
one-preview ownership in the finishing checklist. Preserve contradictory
measurements. Earlier slow runtime runs remain documented; never claim all
runs met the target or promote this to A+ without stronger evidence.

### December 6: square gallery windows, latest user correction

Inside Many Sides, work should read as large square windows, occupying most of
the view, with gently curved edges. Small rectangular media panels and the
repeated ease-in/ease-out lateral gallery pan are rejected. Replace that
handoff rather than merely changing its easing values. Preserve source media
proportions, exact product UI and identity artwork. Current axial fold-through
candidate is an implementation proposal, not yet user-approved. Prior v321
A-grade gallery acceptance does not override this newer direction.

## Direct correction, 6 December 2026: motion and restraint

Sid wants premium feature-focused covers: original UI shown in perspective, a deliberate camera moving into one meaningful screen/interaction, with the quality and smoothness of a designer's intro reel. Flat maroon fields, static proof boards with pans and extra explanatory text do not fulfill this request. Use actual original UI/Figma exports and honest recordings; distinguish camera/compositing motion from real product interaction. Keep words sparse and case headings restrained; Fairview's current title felt a little large. Custom media should clarify the core feature and retain native text/artwork. Fairview and Marriott remain under Enterprise in Works. Sid recalls Claude exploring right-side-only global navigation; verify delivered code and public state before claiming it exists or replacing current navigation.

### December 6: environment, visible hinges and discipline gallery corrections

User rejected v325's rotating view of the environment, visible eye/brain hinge
gaps, selected personal/mockup footage, repetitive gallery flips, weak enclosing
glass and the media fan/convergence on pullback. A past internal A grade does
not override these concrete corrections.

Keep the coast and horizon fixed while the object rotates. Derive hinges from
the visible photo surface, including its depth offset, and verify the actual
edge endpoints in both responsive net layouts. Do not abruptly replace physical
water at a fixed story threshold.

Gallery must represent five distinct disciplines with direct work: AR, UI/UX,
brand identity, creative technology and 3D. No added colored mockup backgrounds.
Keep the upward queue but reduce repeated identical flips. During pullback the
six sides may remain in a slowly rotating circle; do not force them to gather
or fold together. The enclosing glass must remain physically readable.

Implementation checks from these corrections: a transparent inset needs a truly
hollow rim. Lowering glass opacity cannot reveal the environment if an opaque
slab still sits behind it. Native-ratio media must not acquire sampled-color
background fills merely to occupy a square. Verify actual shared photo-edge
endpoints, not just panel-center alignment, and inspect fixed-progress object
rotation separately from camera movement and reflection updates.

### User rejection,6December2026: all three perspective motion covers

Fairview, Marriott and Enterprise screenshot-plane films are explicitly rejected. Do not reuse or extend them. User rejects excessive skew while zooming, a zoom followed by no meaningful action, and grading stills/technical compliance as motion craft. Desired direction is smooth, intentional motion design around actual product behavior: cursor movement, meaningful hover/choice/state consequences, restrained geometry and a readable complete sequence. After Effects-like describes craft and timing, not a license to substitute a camera orbit for a product story. Review full-speed encoded playback and loop, not only isolated frames. Previous A/A− movie grades are withdrawn. Static original covers are temporary fallback, not a replacement motion direction approved by user. Prototype one replacement in excluded output before integrating or propagating.

### Recovered shell and user master-page workflow,6December2026

Right-edge dock actually exists at `ai-prototypes/dock/`, approved in last night's Claude terminal session. It was a local untracked wrapper, not integrated global navigation. Earlier absence claims were wrong. Desktop right-edge dock, phone bottom dock; source `dock.js` hidesold topnav and reserves space. Existing `_includes/cs_system.html` is the agreed40px-in-from-divider,192pxleft rail/32pxgap/rightmedia system; facts rail also exists. Design further trials with this actual dock and grid, not old topnavbar. User explicitly removes Cube Guy running across the case top and cursor-following text-tooltip pills. Preserve useful physical smart-cursor feedback while stopping idle decoration runtime. User wants to EDIT one master Obin page directly, Figma-style, before propagating any layout. Trial supports copy/case/type/position/hiding/grid and saved drafts. Big-title uppercase and all-pixel font are trial choices; don't impose pixel body text throughout production before the master is settled. Replacement motion is deferred while this foundation is resolved.


### Ending and gallery correction, 2026-12-06, v331
User wants only the first mandala, growing to fullscreen as the ending. Remove later pattern changes. Exploding fragments need fine physical texture and mature colors, not shiny toy blocks. Inside-cube queue motion rejected as janky: use stationary optical windows, brief reversible dissolves and sustained holds. Environment departure must do more than pixelate: continuous lens compression, softening and broad light withdrawal into black. Keep one preview active.

### Explicit card-caption correction,6December2026

Home Selected Work and Works card captions must use Doto (Sid's stippling font) for project names, with one quiet Figtree descriptor underneath. No extra proof/client/role/tag/status rows. Preserve authored project-name capitalization, including Encoded. Use the same shared caption component on both indexes. This supersedes older semibold-sans project-name/tag-line instructions. Do not infer permission to propagate the unfinished Obin trial to other case pages.
