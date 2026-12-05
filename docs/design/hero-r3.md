# Home hero, round 3: Build-as-you-scroll (buildable spec)

Owner's pick (`owner-requests-r3.md`, answers 2026-12-04): "the 3D store builds itself phase by phase as you scroll the hero,
on the dots timeline, with a real NMBOC photo of each phase beside it; reduced motion = tap the dots."
Owner's bar: "I would like to really be amazed with this." Evidence: `docs/research/attention-r3.md` (25 sites).
Words come from `COPY.md` and `data/tour.json`; this file sets layout, motion, numbers and rules. Build after the dots timeline
(r3 item 6) and the HQ model (r3 item 1) land, as the owner asked.

## 0. Concept in five lines

1. **Drawing first.** Home opens on a navy-on-paper line drawing of a finished anchor store that draws itself in 1.6 s
   (Igloo's wireframe, Shawmut's lines over footage), beside a big left-set sentence h1 (Suffolk).
2. **Scroll builds it.** The section pins (native `position: sticky`); each scroll step raises one phase's real geometry
   into the drawing: site and pad, steel, MEP, close-in, storefront and fixtures, opening day, ongoing care.
3. **Proof beside the render.** Each phase card carries a real NMBOC job photo, named (Gensler, A F Alber), so the model
   is never the only evidence.
4. **One light.** Flat drawing light, then one steady daylight rig for every phase (owner 2026-12-04, section 11 note).
   The time-of-day ramp (golden hour, blue hour) is gone.
5. **Line and dots.** A dots timeline rides the bottom of the pinned stage and fills with scroll; tapping a dot goes there.
   Under reduced motion it is the whole control: nothing moves with scroll.

## 1. Rules this changes (needs a DECISIONS entry, Desktop even number)

The owner's pick overrides, for the Home hero only: DESIGN.md §1.2 "No scroll-driven changes", §7 "Never: scroll-triggered
fades or scroll-driven model changes", §7 auto-rotate on Home (removed: scroll drives the camera, so Home has no auto motion
and needs no Pause button). It also replaces Home's separate stepper + phase panel section (DESIGN §8 Home rows 2-3): the hero
IS the phases section now. Everything else in §7 and §9 stands (no flashing, no parallax, no text on the canvas, one WebGL
context, no third-party requests, no glow, no gradients).

## 2. Structure (one section, three modes)

```html
<section class="build" id="build" aria-labelledby="home-h1">
  <a class="skip build__skip" href="#services">Skip the build</a>
  <div class="build__frame">                          <!-- sticky in scroll mode -->
    <img class="build__poster" ...>                   <!-- blueprint SVG (scroll mode) / model-a-6 still (other modes) -->
    <canvas class="build__canvas" aria-hidden="true" hidden></canvas>
    <figure class="build__inset" hidden>...</figure> <!-- 390 only: the current phase photo -->
    <nav class="build__timeline" aria-label="Build phases"><ol>
      <li><a href="#phase-1" aria-label="Phase 1: Site and demolition">...</a></li> ... 7 ...
    </ol><span class="build__fill" aria-hidden="true"></span><p class="build__now" aria-hidden="true">Phase 3 · MEP rough-in</p></nav>
  </div>
  <div class="build__track">
    <div class="build__step build__step--intro"> eyebrow, h1#home-h1, lede, 3 actions, emergency line, "Scroll to watch it go up" </div>
    <article class="build__step" id="phase-1" data-phase="1"> card </article> ... 7 ...
  </div>
</section>
<section id="services"> Three ways we work with you ... </section>
```
`.build__frame` and `.build__track` share one grid area (`grid-template-areas:"s"`), so cards scroll over the pinned frame
(Pudding "overlay" layout). Cards are solid `--surface` panels: never text on the canvas.

| Mode | When | What happens |
|---|---|---|
| **Scroll** | JS on, `prefers-reduced-motion: no-preference`, viewport height ≥ 560 CSS px | Frame pins; scroll progress builds the model; cards scroll past |
| **Tap** | reduced motion, or height < 560 px (landscape phone, 200% zoom) | No pin, no long scroll; stage + dots + one card; dots switch phase instantly |
| **Static** | no JS | Stage shows the phase-6 still; all 7 cards stacked in normal flow; dots are plain anchor links |

CSS gate: scroll-mode rules live under `html.build-scroll` (set by JS only when the media queries match) so no-JS and RM get
the plain layout first. `matchMedia` listeners switch modes live (RM toggled mid-visit = drop to Tap at the current phase).

## 3. Layout

Tokens used: `--gutter` (16-40 px), `--max` 76rem, header height `--head-h` (expose the current header height: ~64 px at
≥1100, 56 px below), phone action bar `--bar-pad`. Left column aligns to the site container's left edge
(`max(var(--gutter), (100vw - var(--max)) / 2)`), not centred: the model fills the rest.

### 1280 x 800 (scroll mode)
```
header 64
┌ frame: sticky top 64, height calc(100svh - 64) = 736 ─────────────────────────────────────────────────────┐
│ canvas full-bleed 1280 x 736, --tour-sky background; camera view-offset frames the model in x 520..1240     │
│ [track column x 32..512 (480 w)]                                                                             │
│   intro panel / phase card scroll here                       model                                           │
│                                                                                                              │
│                                       ┌ timeline strip x 552..1240, bottom 16, height 88, --surface, 1px --line ┐
│                                       │ ●━━━●━━━◉───○───○───○───○   labels under dots (12.5 px mono, 2 lines max) │
└───────────────────────────────────────┴──────────────────────────────────────────────────────────────────────┘
```
- Intro panel: x 32..512 (480 w), top 48 px inside frame, padding 32, `--surface`, 1 px `--line`, radius 4.
- Phase cards: same column, width 480, vertically centred in their step. Card = photo 480 x 360 (4:3, edge to edge at the
  card top) + body padding 24: label row, numeral, h2, 2-3 sentences, links. Card height about 620 px (fits 736).
- Timeline strip: from track column right edge + 40 to right gutter; 7 dots at equal spacing (about 105 px apart).

### 1600 x 900
- Container left edge = (1600 - 1216) / 2 = 192. Track column x 192..672 (480 w; no growth past 1280, r2 rule).
- Model frames in x 712..1560. Timeline strip x 712..1560, dots about 135 px apart; labels fit on one line from here.
- h1 and type do not grow past their 1280 size.

### 1100-1279
Same as 1280 with track column 420 w and card photo 420 x 315.

### 390 x 844 (scroll mode)
```
header 56
intro (normal flow, NOT in the pinned section): eyebrow, h1 (3 lines), lede (2 sentences), Request service (full width),
  Request a bid, Apply link, emergency line. Fits above the fold with the 56 px action bar; the frame's top edge peeks.
┌ frame: sticky top 56 ───────────────────────┐
│ canvas 390 x 44svh (371 px, min 300)          │
│  ┌ inset photo 132 x 99, bottom-left, 8 px    │  current phase photo, 2 px --surface border; tap = lightbox
│  └ margin                                     │
│ dots row: 7 x 48 px targets on one line (336) │
│ "Phase 3 · MEP rough-in" 14 px                │
└───────────────────────────────────────────────┘  frame ≈ 463 px
cards: text only (numeral, h2, 2-3 sentences, links), full width minus 32, scroll under the frame region
```
- Card steps are 80svh tall on phones; card aligned to the centre of the visible region below the frame.
- Cards' `scroll-margin-top: calc(56px + 463px + 16px)` so a focused link is never under the pinned frame (WCAG 2.4.11).

### Tap mode (all widths)
- ≥1100: stage (16:10, max 640 px tall) on the right 7 columns, one card on the left 5 columns, dots strip under the stage.
- <1100: stage 4:3, dots row, then the one card (photo included at full width).
- Starts at phase 6 (the finished store) with the phase-6 still; Previous / Next phase buttons beside the dots.

## 4. Scroll length and progress

- Steps (scroll mode): intro step `calc(100svh - var(--head-h))`; phase steps **70svh** at ≥820 px, **80svh** below; a tail
  of 30svh after phase 7. Pinned run at 1280 x 800: about 5.2 screens; at 390: about 6.2 short screens. The frame
  releases when the track ends and Services scrolls up normally.
- Reading line: desktop = vertical centre of the frame; phone = centre of the visible region below the frame.
- `c_k` = scrollY where card k's centre meets the reading line (k = 1..7), `c_0` = section top. Measured on load and
  on `ResizeObserver`, never per frame.
- **φ (phase position, 0..7)** = `k + (y - c_k)/(c_{k+1} - c_k)` between cards; 0..1 across the intro; clamped to [0, 7].
  φ = k exactly when card k is centred: that is the moment phase k is complete and still (its dwell).
- **Damping** (smooths wheel steps, like a 0.12 s scrub): `φd += (φ - φd) * (1 - exp(-dt / 0.12))`, then clamp the change
  to **3 phases per second** so a fling or End key plays the build fast but continuously, never as a jump.
- **Current phase** (dots, inset photo, `aria-current`) = `round(φd)` with hysteresis 0.05 (switch only 0.05 past the
  boundary) so nothing flickers when the reader hovers at a boundary.
- One passive `scroll` listener stores `scrollY`; one rAF loop (running only while the section is on screen and φd ≠ φ or
  a pose is unsettled) updates φd, sets `--phi` on the section and calls `stage.setProgress(φd)`.

## 5. Geometry per phase (Anchor store, building A, `js/tour/buildings/anchor.js`)

Each group already has `from` / `to` phases and a material rank (`transition.js`: ground 0, steel 1, wall 2, roof/duct 3,
glass 4, light 5). New pure function `groupT(g, φ)`:
- Entering (group with `from = k`): `t = smoothstep((φ - (k - 0.75 + 0.08 * rank)) / 0.3)`. Rank 0 starts at k-0.75,
  rank 5 ends at k-0.05. So a phase builds over the last three quarters of the scroll toward its card and is complete and
  still for the first quarter after it (dwell k-0.05..k+0.25).
- Leaving (group with `to = k`): `t = 1 - smoothstep((φ - (k + 0.25)) / 0.15)`: sinks out as the next phase starts.
- Pose per `t` stays the existing `pose(anim, t, dir)` (rise / drop / fade / grow), so reversing scroll reverses exactly.
- Context (p 0: neighbours, lot, road) is always shown, as today.

| φ | Phase (tour.json short) | What appears (existing groups) | Leaves |
|---|---|---|---|
| 0 | Drawing | Every group of the finished store (phase-6 state) as **edge lines only** in `--tour-line`, plus a faint 5 m ground grid | |
| 0-1 | 1 Site and demolition | earth pad, perimeter grade beams, 16 footings, rubble piles, excavator, site fence, dumpster | drawing fades from 90% to a 12% ghost by φ 1 |
| 1-2 | 2 Structure and framing | slab, masonry shell walls, 16 steel columns, girders, joists, entry tower frame, scissor lift | rubble, excavator (`to` 1) |
| 2-3 | 3 MEP rough-in | 5 rooftop units on curbs, 3 main ducts + 2 branches, diffusers, sprinkler mains, panel, conduit, plumbing risers. **Roof is still open**, so the camera looks down into it | |
| 3-4 | 4 Close-in and finishes | floor, roof deck with the existing orbit cut-away over the sales floor (kept through phase 5 so fixtures stay visible), stockroom and office walls, tower cladding, canopy, coping, sign band blank | site fence, lift (`to` 4) |
| 4-5 | 5 Fixtures and storefront | storefront glass and mullions, accent sign band (no name, no logo), gondolas, checkouts, light rows, canopy takes the accent | |
| 5-6 | 6 Opening day | lot striping, crosswalk, 26 parked cars, 6 lot trees and 2 entry trees, full roof (the phase 4-5 cut-away closes), interior lights on (`litK`). No people | |
| 6-7 | 7 Ongoing care 24/7 | service van at the right of the lot (existing p 7 box: body, windshield, accent stripe); 4 steady accent rings on roof units, lighting, plumbing riser, storefront (hotspot anchors `rtu`, `lighting`, `plumbing`, `storefront`) that scale in over 0.4 s at φ ≥ 6.6. No pulse, no blink | |

The ghost lines of a group fade to 0 as that group's solid `t` reaches 1, so the drawing is "filled in" piece by piece.
Draw-call cost: the ghost reuses each group's existing `g.lines` geometry with a second line material.

## 6. Camera path

Spherical keys around a target: azimuth from the store's front (+z) toward +x, elevation above ground, distance in metres.
(Today's default `cam [60,46,70]`, target `[0,1,-12]` = az 36°, el 24°, 111 m.)

| φ | az | el | dist | target | Why |
|---|---|---|---|---|---|
| 0 | 30° | 55° | 135 | [0, 0, -20] | Near-plan view: reads as a drawing on the table |
| 1 | 34° | 40° | 125 | [0, 0, -20] | Pad, footings and fence |
| 2 | 38° | 26° | 112 | [0, 3, -18] | Low enough to read columns and joists |
| 3 | 28° | 44° | 100 | [0, 6, -26] | Above the open roof: ducts and units |
| 4 | 20° | 28° | 108 | [0, 3, -16] | Closed box, tower cladding |
| 5 | 8° | 12° | 72 | [0, 3.5, -2] | Front-on to the glass and sign band |
| 6 | -14° | 18° | 125 | [0, 2, 4] | Wide: lot, cars, trees, lit store |
| 7 | -28° | 24° | 105 | [8, 2, 0] | Van and roof units both in frame |

- Interpolate az, el, dist and target with a monotone cubic (no overshoot) over φd. Total sweep 66° over the whole build:
  slow by design (vestibular comfort). The 3 phases/s clamp caps camera speed at about 30°/s.
- Distances are for a 16:10 visible area. The existing `fitW` rule (32 m half-width) scales distance for narrower areas
  (390 canvas, tap mode).
- View offset: model centred in the area right of the track column at ≥1100 (existing `shift` option = (column right
  edge + 40) / width / 2); 0 on phones.
- No drag-to-orbit in scroll mode (`pointer-events: none` on the canvas; the page scrolls). Tap mode keeps drag orbit
  with the existing keyboard controls. "Open the full tour" link in the intro and in card 7 for free exploring.

## 7. Timeline: line and dots

- Strip: solid `--surface`, 1 px `--line`, radius 4, padding 16 24. A 2 px `--line` track through the dot centres and a
  2 px `--accent` fill on top: `transform: scaleX(calc(var(--phi) / 7)); transform-origin: left` (continuous with scroll,
  no transition: it follows φd, which is already damped).
- Dots are `<a href="#phase-k">` with a 48 x 48 hit area and a visual dot:
  - done (k < current): 12 px filled `--accent`;
  - current: 16 px filled `--accent`, 3 px `--surface` ring, 2 px `--accent` outer ring; label `--text`, weight 600;
    `aria-current="step"`;
  - upcoming: 12 px, 2 px `--field` border (3:1 non-text contrast), label `--muted`.
- Labels: tour.json `short`, IBM Plex Mono 500, 12.5 px, uppercase +.04em, max 2 lines, centred under each dot (≥1100).
  Phones: no labels under dots; one line "Phase 3 · MEP rough-in" under the row.
- Click/Enter on a dot: scroll mode = `card.scrollIntoView({block:'center', behavior: 'smooth'})` (the build plays at
  ≤3 phases/s); tap mode = `preventDefault`, set phase instantly, `history.replaceState` to `#phase-k`. No JS = plain
  anchor jump to the card.
- Focus ring: 2 px `--focus` outline, 2 px offset, around the 48 px target.
- Down-page continuation (site-wide wow #1): the timeline's line continues below the hero as the Home spine.

## 8. Phase cards and photos

Card content per COPY.md (`Phase {n} of 7`, tour.json title and building A text, "Covered by" links, phase 7 hotspot list
with "Request service for this"). Order inside the card: photo, label row, numeral + h2, text, links.
- `<h2><span class="build__num" aria-hidden="true">03</span> MEP rough-in</h2>` plus the label "Phase 3 of 7" in the row
  above, so the heading reads cleanly.
- Photo: `<picture>` WebP 480/960/1600 from `demo/public/media/`, `sizes="(min-width:1100px) 480px, 100vw"`,
  `loading="lazy"` (all cards are below the intro), `width`/`height` set, `object-fit: cover` with the media.json focal point.
  Caption under it (mono 12.5 px): "Real NMBOC job · {town, ST}" when the slug names a town, else "Real NMBOC job"; alt
  from media.json verbatim.

| Phase | Primary photo (media.json slug) | Alternate | Why |
|---|---|---|---|
| 1 | `cons-site-gravel-facade` (2048x1536) | `job-anchor-columbia-md-p1-1` (portrait; caption Columbia, MD) | Gravel pad and open site: matches "pad" |
| 2 | `cons-steel-frame-two-story` (2560x1920) | `cons-steel-frame-lift` | Steel framing with lifts, sharpest of the set |
| 3 | `job-anchor-parsippany-nj-p3-1` (4032x3024; Parsippany, NJ) | `job-anchor-somers-point-nj-p3-1` | Ducts over stud walls: MEP reads at a glance |
| 4 | `build-closing-in` (2000x1500) | `build-ceiling-work` | Interior being closed in with a scissor lift |
| 5 | `build-storefront-glass` (2048x1536) | `job-anchor-sunnyside-ny-p5-9` (vestibule; Sunnyside, NY) | Storefront glass matches the model's φ 5 camera |
| 6 | `job-anchor-bridgeville-pa-p6-1` (1440x817; Bridgeville, PA) | `job-anchor-montgomery-village-md-p6-1` | An actual opening-day entrance with banner |
| 7 | `maint-ceiling-lift` (2000x1500) | `maint-restroom-repair` (technician in NMBOC shirt) | Service work in a trading store |

All 14 files exist in `demo/public/media/` in 480/960/1600 (checked 2026-12-04). Photo-editor confirms crops at 4:3.
Phones: the inset photo swaps at the current-phase change with a 0.6 s crossfade (two stacked `<img>`), instant under RM.

## 9. Type and headline

Fonts stay Instrument Sans (variable wght 400-700, wdth 75-100) + IBM Plex Mono 500 (current `site.css`).

| Role | Spec |
|---|---|
| h1 | Instrument Sans 650, `font-stretch: 88%`, `clamp(2.5rem, 1.1rem + 4vw, 4rem)` = 40 px at 390, 64 px at 1280 and up; line-height 1.0; letter-spacing -0.025em; `text-wrap: balance` |
| Eyebrow | Plex Mono 500, 13 px, uppercase +.04em, preceded by an 8 px `--accent` square (Suffolk) |
| Lede | 18 px / 1.5 desktop, 16 px phone, max 44ch |
| Card numeral | Instrument Sans 650, wdth 75, `clamp(3.5rem, 2rem + 4vw, 5.5rem)`, `--accent`, tabular lining figures |
| Card h2 | Instrument Sans 650, wdth 90, `--step-2` |
| Card body | 16-17 px / 1.6, `--text` |
| Labels / captions / dots | Plex Mono 500, 12.5 px, uppercase +.04em |

**Headline** (writer and jury decide; all avoid "The" + word and pass the no-wrap check):
- A (recommended): **"We build your stores. Then we keep them open."** It is the site's idea (build, then phase 7 care) in
  eight words and promises the outcome a facility manager is paid for.
- B: "From empty site to opening day, and every day after." (today's Home h2, promoted; strong with the timeline).
- C: "Retail stores, built and kept running." (shortest; keeps "retail" in the h1).
Search keeps its words: the eyebrow becomes "Retail contractor for national brands · Ivyland, PA · 25 years" and the
`<title>` and meta description stay as in COPY.md.
Intro cue (under the actions, scroll mode only): "Scroll to watch it go up" + a 24 px vertical rule that grows once.

## 10. First 3 seconds (scroll mode, no-preference)

| Time | What |
|---|---|
| 0 ms | Header, intro panel and h1 paint at once (h1 never animates: it is the LCP element). Frame shows `blueprint-a-16x10.svg` (`<img>`, phones `-4x5`) on `--tour-sky` |
| 0-1.6 s | Blueprint draws on inside the SVG, 4 stroke groups by rank: site lines and parking 0-0.6 s, footprint and column grid 0.3-0.9 s, walls, roofline and parapet 0.6-1.2 s, storefront and dimension strings 0.9-1.6 s. `stroke-dashoffset` with `pathLength="1"`, ease-out |
| 0.2-0.8 s | The `.dim` rule under the eyebrow extends (scaleX 0 to 1, 600 ms) |
| ≈1.0-2.5 s | three.js and the stage modules load (see §12). When ready AND the draw-on has finished, the canvas fades in over 0.6 s at the φ 0 camera (same projection as the SVG, so nothing jumps) and the SVG fades out |
| 2.0-2.6 s | "Scroll to watch it go up" fades in (400 ms) and its rule grows 24 px (600 ms), once. No looping bounce |
| any time | If the reader scrolls before WebGL is ready, the stills flipbook (§14) runs until the canvas is ready, then the canvas takes over at the next dwell |

The SVG is generated, not hand-drawn: new `demo/tools/blueprint.mjs` opens `tour-dev.html` headless (cdp.mjs), sets
building A at the φ 0 camera for 16:10 and 4:5, projects every phase-6 group's edge segments to 2D, drops hidden and
duplicate segments, groups paths by rank, and writes `public/media/blueprint-a-16x10.svg` and `-4x5.svg` (≤ 30 KB each
raw). The draw-on CSS lives inside the SVG under `@media (prefers-reduced-motion: no-preference)`; under reduce the
drawing is shown complete. Dark theme: two more files with the dark `--tour-line` / `--tour-sky` values, chosen by `<picture>`
`prefers-color-scheme` and by the theme script for `data-theme`.

## 11. Colour and lighting

**Owner override (2026-12-04):** "the lighting looks weird in the 3D models when you're going through it. So make sure to keep
the lighting consistent and clean looking, even when it's fast and slow." The time-of-day ramp below (golden hour, blue hour,
moving sun) is removed. Every phase and every building (Ivyland HQ included) uses the tour's one rig: hemisphere + ambient +
a key sun at 32° from the front-left, theme intensities only, sky = `--tour-sky`. The drawing-to-solid crossfade (φ 0.3-0.85)
stays. Phase 6-7 keep a soft interior glow (light rows and storefront glass, low emissive) that does not change the scene's
exposure or colour. Lights, materials, opacity and contact shadows all follow the same damped φ as the camera (no separate
light lag is needed any more); the shadow map updates every moving frame and a fading piece casts a fading shadow; contact
shadows fade with their walls; the drawing crossfade runs φ 0.2-1.0; pieces leaving after their last phase fade over
φ +0.5..+0.8, once the next phase's base is in (a crossfade, never a gap; was +0.25..+0.4). On the tour, building swaps
crossfade (new building starts after 0.05 s), the fog distance eases, and the shadow frame covers both buildings until the
old one is gone. The `--tour-sun-gold / sky-gold / sky-dusk` tokens are dropped. Check: `demo/tools/qa/lighting.mjs`
(per-frame canvas luminance). The table and flash note below are kept as history.

Harbor Navy tokens. Light theme is a "whiteprint" (navy lines on pale blue paper); dark theme is pale lines on near-black.
No purple anywhere; the dusk sky stays in the blue-grey hue band 205-220°.

| φ | Mode | Sky / background | Sun (key light) | Other |
|---|---|---|---|---|
| 0-0.8 | Drawing | `--tour-sky` | off; hemisphere only, flat | lines `--tour-line` at 90%, 5 m grid at 10% |
| 0.8-5.5 | Site daylight | `--tour-sky` | `SUN_DAY` today's colour, elevation 52°, from front-left | shadows on; lines settle to the existing edge look |
| 5.5-6.3 | Golden hour | sky mixes 15% toward `--tour-sky-gold` | colour to `--tour-sun-gold`, elevation 52° to 16°, intensity 2.6 to 2.2 | `litK` 0 to 1 (interior lights), lot pole lights on |
| 6.3-7 | Blue hour | sky mixes up to 45% toward `--tour-sky-dusk` | elevation 16° to 6°, intensity to 0.9 | interior and lot lights stay on; van lit |

New tokens (3D materials, not text; add to the `--tour-*` set in light and dark blocks, AA not applicable):
light `--tour-sun-gold:#FFD3A1; --tour-sky-gold:#EFE6DB; --tour-sky-dusk:#8E9DB2`; dark `--tour-sun-gold:#E8B27A;
--tour-sky-gold:#12151B; --tour-sky-dusk:#0A0E15`. Palettes other than Harbor Navy inherit these (light is physics, not brand).

**Flash safety (WCAG 2.3.1).** The canvas covers far more than the 25% area threshold, so lighting follows its own slower
value: `lightK` chases φd with a 0.5 s time constant. The largest sky change (day to dusk, light theme) is a relative-luminance
drop of about 55%; with the 0.5 s lag a reader scrubbing back and forth cannot make more than one opposing pair per second
(limit: three). Nothing blinks: hotspot rings, van light and lot lights are steady. `demo/tools/qa` gets a check that drives φ
from 5 to 7 and back 10 times in 2 s and asserts the measured mean canvas luminance changes direction ≤ 3 times per second.

## 12. Performance budget

| Item | Budget |
|---|---|
| LCP | h1 text, ≤ 1.2 s desktop cable, ≤ 2.5 s Lighthouse mobile (slow 4G, 4x CPU). Nothing in the hero blocks it |
| CLS | 0: frame, steps and photos have fixed sizes (`aspect-ratio`, width/height attributes) |
| Critical bytes | HTML + CSS ≤ 60 KB gz; blueprint SVG ≤ 12 KB gz; fonts already preloaded (2 files) |
| Hero JS before WebGL | `build.js` module ≤ 8 KB gz, deferred; does progress, dots, modes, stills |
| WebGL load | three.js (171 KB gz, already vendored) + tour modules (≈25 KB gz) via dynamic `import()` on the first of: scroll, pointer, key, or `requestIdleCallback` (timeout 1500 ms) after `load`. Skipped (stills flipbook instead) when `navigator.connection.saveData`, `deviceMemory < 4`, or WebGL2 is unavailable |
| Frame rate | 60 fps on a mid laptop (Intel Iris Xe / M1, 1280x800): render on demand only (φd moving or a pose unsettled), not every frame |
| DPR | `min(dpr, 1.5)` while scrolling, `min(dpr, 2)` 250 ms after scrolling stops (one re-render); phones capped at 1.5 |
| Shadows | 2048 map (1024 phones), `autoUpdate` off; refresh at most every 150 ms while geometry moves, once at each dwell |
| Scene | ≤ 300 draw calls, ≤ 250k triangles, no post-processing, MSAA on desktop only |
| Main thread per scroll frame | ≤ 4 ms: offsets cached, one CSS var write, one `setProgress` |
| Watchdog | existing `slow` monitor: p90 frame > 22 ms for 2 s → shadows off; still slow → DPR 1; still slow → dispose renderer, stills flipbook |
| Off-screen | loop stops when the section is out of view (IntersectionObserver) or the tab is hidden; context kept for return |
| Photos | card photos lazy; ≤ 90 KB each at 960 w; phone inset preloads current ± 1 |

## 13. Accessibility (WCAG 2.2 AA, plus 2.3.3 AAA for this hero)

- **No scroll-jacking.** Native scroll only: no wheel/touch `preventDefault`, no scroll-snap, no smooth-scroll library. Home,
  End, Page Down, Space, find-in-page and the scrollbar all behave normally. The pinned run is finite (≤ 5.2 screens at
  1280) and "Skip the build" (first focusable item in the section, visible on focus; also a visible text link at the foot
  of the intro panel) jumps to `#services`.
- **Reduced motion** (2.3.3): Tap mode. No pin, no scroll-linked camera or geometry, no draw-on, no crossfades; dots and
  Previous/Next change the phase instantly (existing `setPhase(n, instant)`); getAnimations() is empty on load.
- **Keyboard:** order = skip link, intro actions, dots (a `nav` with an `ol`), each card's links, then Services. Focusing a
  card link scrolls it into view natively and the model follows. Focus never hides under the pinned frame (`scroll-margin-top`,
  §3). Visible 2 px focus ring everywhere.
- **Screen readers:** canvas and blueprint are decorative (`aria-hidden`, `alt=""`): every fact is in the cards, which are
  real `article`s with h2s in reading order. The current dot carries `aria-current="step"`. No live region (scrolling would
  chatter).
- **Contrast:** card text on `--surface` (16:1+); upcoming dots `--field` border 4.0-4.5:1; accent dots and fill ≥ 9:1.
- **Targets:** dots, Previous/Next and card links ≥ 48 px tall (kit rule; 2.5.8 needs 24).
- **Reflow and zoom:** no horizontal scroll from 320 to 1600; at 200% zoom (height < 560 CSS px) Tap mode applies.
- **Motion over 5 s:** nothing moves on its own beyond the 1.6 s draw-on and the 0.6 s fades; no auto-rotate on Home.
- **Epilepsy-safe:** no flashes, no strobe, no blinking, no pixel dissolves; lighting damped (§11); growth poses ≥ 0.3 φ
  long; camera ≤ 30°/s; crossfades ≥ 0.5 s (kit).

## 14. Fallbacks

- **No WebGL / watchdog trip / context lost:** stills flipbook in the same pinned layout. Two stacked `<img>` show
  `model-a-{n}` (existing 480/960/1600 WebPs; φ 0 = the blueprint SVG) and crossfade 0.6 s when the current phase changes;
  next and previous stills preloaded. Same cards, dots and timeline.
- **No JS:** Static mode (§2): phase-6 still, cards stacked, dots are anchor links. Crawlers get all seven phases as text
  with photos and alt text.
- **Old browsers without `svh`:** `100vh` fallback declared first.

## 15. Build notes for the coder (smallest diff)

- New `stage.setProgress(φ)` beside `setPhase`; pure helpers `groupT(g, φ)`, `cameraAt(φ)`, `lightAt(k)` in
  `transition.js` (no three.js inside, testable in Node).
- New `js/build.js` (modes, offsets, φ, damping, dots, stills, lazy import). Reuse `mountTour` for Tap mode.
- One check, `demo/tools/qa/build-progress.mjs` (Node asserts, no framework): `groupT` is 0 before its window, 1 at φ = k for
  `from = k`, monotone between; `cameraAt` is continuous at every key; damping never moves φd more than 3/s; the flash test in §11.
- No new dependency. Skipped: GSAP, Lenis, scroll-snap, image-sequence scrub (see attention-r3 Part 5).

## 16. Site-wide wow (max 10, beyond the hero)

| # | Item | Reference | Where | Motion and safety |
|---|---|---|---|---|
| 1 | **Spine line.** The hero's timeline line continues down Home as a 2 px accent line in the left column, with a dot at each section's h2 (sections sit alternately on the spine's right and offset left) | Elkus Manfredi | Home after the hero; Construction page timeline | Draws with `animation-timeline: view()` as each section enters; RM: drawn |
| 2 | **Dimension rule draw-on.** Each h2's `.dim` rule extends from 0 to full with end ticks as the heading enters | Lando Norris draw-on, DESIGN.md motif | All h2s site-wide | CSS scroll-driven, 0-40% of entry; RM: static; no JS |
| 3 | **Big-number facts band.** 25 · 24/7 · 13-month · Nationwide set at 7-9 rem condensed (wdth 75) with mono unit labels, ruled cells, numbers in the HTML (never counting up) | Apple stat moments, Suffolk "at a glance" | Home facts band, About | Static |
| 4 | **Two-tone statement.** One sentence per page where the second clause is `--muted` and the first `--text` ("Built for national brands. / Kept open around the clock.") | 14islands, Mortenson | About head, Facility maintenance head | Static (Gilbane's scroll-highlight kept for later) |
| 5 | **Asymmetric pairs.** Text block on columns 1-5 and the photo on 7-12 bleeding off the right edge, alternating sides, never centred | Heatherwick, Gensler | Services pages, About, Careers | Static |
| 6 | **Named photos everywhere.** Mono caption under every photo: "Brand · Town, ST · Phase n" | Gensler, A F Alber | Projects, service pages, news | Static |
| 7 | **Clip reveal for photos.** Large photos reveal with `clip-path: inset(8% 0 0 0)` to `inset(0)` and opacity .001 to 1 over 0.6 s once on entry | Heatherwick, Suffolk | Asymmetric pairs, Projects detail | RM: none; once only; no scale |
| 8 | **Before / after slider** on project pages with phase 1 and phase 6 photos of the same job (Bridgeville, PA; Columbia, MD), a 48 px handle, arrow keys move 5% | BIG / architecture practice norm | Projects detail, Retail build-outs | User-driven only; `<input type="range">` underneath for a11y |
| 9 | **Pictogram per building type** (anchor, strip, pad, HQ) as 20 px line icons in the drafting style, beside project and tour labels | BIG | Projects index, tour picker | Static |
| 10 | **Shared-element page transitions.** A project card's photo morphs into the project page's hero via cross-document View Transitions (`view-transition-name` per slug) | Apple, 14islands | Projects to project pages, news cards to reels | 300 ms, no-preference only; unsupported browsers get the existing 180 ms crossfade |

All ten: Harbor Navy tokens only, no purple, no glow or gradients, nothing flashing, no "The" + word headings.
