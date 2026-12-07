# Round 6 design spec: T1 tour, T5 Home jobs, T6 careers, T7 buttons (designer, 2026-12-07)

This spec is for the Wave 1-3 coders. Build it as written. Where this spec and DESIGN.md differ, this spec wins for these
four areas only. Tokens are the ones already in `site.css` / `layout.css` (`--gutter`, `--bleed`, `--s-1..6`, `--step-*`,
`--radius` 4px, `--tap` 48px, `.g12`, `.split-head`, `.frame`, `.label`). Do not add colour literals or new fonts. Every
new rule is scoped (`.tour-page …`, `#job-log …`, `.home-career …`, `.page-careers …`), so other pages do not move.

Widths: **390** (phone), **768** (tablet; the same rules cover 640-1099), **1100** (first desktop step) and **1440** (main
check). At 1440, `.wrap` is 1216 px, `--bleed` is 112 px, `--gutter` is about 37 px, and a 12-column grid with 24 px gaps
gives 79 px columns (span 3 = 286 px, span 4 = 389 px, span 5 = 493 px).

References (from `docs/research/attention-r3.md` and `design-inspiration-r2.md`; no new browsing). Patterns only, no code
or branding copied:
- **Nordic RT viewer (r2 W6):** a full-width canvas with one compact floating toolbar and the controls grouped. Used for T1.
- **Lusion (#4):** a framed canvas with one label row under it. Used for T1's control row.
- **Elkus Manfredi (#15), 14islands (#10), Mortenson and Lando Norris (#16, #7):** offset, alternating cards with small
  captions, text set left and not centred. Used for T5 and the T6 photo strip.
- **Suffolk (#14):** ruled lists and big numeral steps. Used for T6 "How hiring works".
- **Vercel (r2 W2):** one solid primary and one outline secondary button, same height, radius and weight; hover is a
  colour step, not a movement. Used for T7.
- **BIG (#21):** a pictogram per building type. The picker glyphs already do this, so keep them.

---

## T7 Button system (spec first: T1, T5 and T6 use it)

One system at every width. Height is always 48 px (`--tap`), which meets the ≥44 px rule and DESIGN's 48 px target.

| Variant | Class | Box | Fill / border / text | Use |
|---|---|---|---|---|
| Primary | `.btn` | min-height 48px; padding 0 1.25rem; radius 4px; gap 8px; icon 20px | `--accent` fill, no border, `--accent-ink` text | The one main action in a group |
| Secondary | `.btn.btn-2` | same box; padding 0 calc(1.25rem - 1px) so it is as wide as a primary with the same label | transparent fill, 1px `--field` border, `--text` text | Every other action |
| On-media secondary | `.btn.btn-2.on-media` (tour tools, picker on the canvas) | same box | `--surface` fill (solid, so it reads over the model), 1px `--field` border | Buttons that sit over the 3D model |
| Icon | `.btn.btn-icon` (+ `.btn-2` look) | 48 × 48, padding 0, icon 20px centred, radius 4px; `aria-label` required | as secondary | Zoom +/−, close, walk pad |
| Joined group | `.btn-group` wrapping 2-4 buttons or `.seg` radios | no gap; each child after the first has `margin-left:-1px`; the outer corners keep a 4px radius and the inner corners are 0; the hovered or focused child is raised (`z-index:1`) | children keep their variant | Previous / Next, Orbit / Walk, zoom + / −, building picker |
| Large call | `.btn-call` in `.head-alert` | 72px tall (unchanged) | primary | The one allowed exception (Request service head) |

Type: 600 weight, `var(--step-0)` (16-17 px), line height 1.2, sentence case, `white-space: nowrap` from 640 px.
Header `.hbtns .btn` keeps 0.9375rem text but uses the **same 48 px box and the same `--field` border**: drop the
`.hbtns .btn-2 { border-color: var(--line) }` exception (`--line` is for dividers only).

States, the same for every variant:
- Hover: primary mixes 12% toward `--text`. Secondary gets a `--text` border and a 7% `--text` tint. 120 ms colour transition only.
- Pressed: `translateY(1px)`.
- Focus: `outline: 3px solid var(--focus); outline-offset: 3px`. On `--band`, use `--band-accent`.
- Disabled (`[disabled]`, `[aria-disabled="true"]`): 45% opacity and `cursor: not-allowed`.
- Selected (a group's radio or `aria-pressed`): `--accent` fill and `--accent-ink` text. The border goes `--accent` too.

Button rows (`.actions`, `.pi-acts`, `.hbtns`): gap 12px (`--s-2`) in both directions, `align-items: center`.
- **≥640:** flex, wrap allowed, `.actions .btn { min-width: 10.5rem }` (as now).
- **<640 (390):** a grid, so one button never wraps alone:
  - The default is `grid-template-columns: repeat(2, minmax(0,1fr))`, and each `.btn` gets padding-inline 12px.
  - Rows with 3 or more buttons go to one full-width column: `.actions:has(> .btn ~ .btn ~ .btn) { grid-template-columns: minmax(0,1fr) }`.
  - A single button also spans the row: `.actions > .btn:only-of-type { grid-column: 1 / -1 }`.
  - Children that are not `.btn` (text links such as `.link-row`, `.arrow-link`) take `grid-column: 1 / -1` and sit
    left-aligned under the buttons.
- Order inside a row: primary first, then secondaries, then text links. Two primaries in one row are not allowed.

O5 checks every page except tour, index and careers: no inline `style` on buttons, no `.btn` without one of the variants
above, and at 390 a shot of each page's first `.actions` row.

---

## T1 Tour layout (`tour.html`, `tour.css`, `ui.js` classes and grouping only, `tour-page.js` placement only)

Goals: no empty column, a compact stepper (≤600 px), one control row, and the switcher docked to the panel. CSS-only
placement where possible. DOM order stays as it is today: picker slot → `.tour-main` (stage, under, phasebar) → panel,
so the tap order at 390 does not change. Scope every rule to `.tour-page` or `.tour-layout.tour-wide`; the service-page
compact stage (`still.js`, `[data-compact]`) must not change.

### Head (all widths)
- `.head-tour` uses the P4 `.split-head` grid at ≥820. The h1 "Virtual tour" takes columns 1-5. The lede takes
  columns 6-12, `align-self: end`, max 52ch, on the h1's baseline.
- Padding: `var(--s-5)` on top and `var(--s-4)` below at ≥1100 (at 1440 the head is about 120 px tall, not today's
  ~210). At <820 the head stacks: h1, then the lede with a 12px gap; padding is `var(--s-4)` top and `var(--s-3)` bottom.

### ≥1100 (1440 reference; 1100 uses the same rules)
```
| head .wrap: h1 (cols 1-5)                          lede (cols 6-12)                               |
|STAGE (full bleed from x=0)  ...........................................|PANEL (to x=1440)         |
| [stepper band, top-left at --bleed]                                    | Building  [HQ   ][Anchor]  |
|                                                                        |           [Strip][Pad   ]  |
|                                                                        | ------------------------   |
|                                                                        | Anchor store · Phase 6 of 7|
|                                                                        | 06  Opening day            |
| [tools strip, bottom-left at --bleed]                    [walk pad BR] | text…                      |
|------------------------------------------------------------------------| Covered by  Retail…  Ground…|
| hint (1 line, muted)            [▷ Play all phases]  [‹ Previous|Next ›]| [photo 3:2]                |
```
- **Grid:** `.tour-layout.tour-wide { display:grid; grid-template-columns: minmax(0,1fr) var(--panel-w);
  grid-template-rows: auto minmax(0,1fr); grid-template-areas: "main pick" "main panel"; column-gap:0 }`, with
  `--panel-w: clamp(360px, 28vw, 440px)` (403 px at 1440, 360 at 1100, 440 at 1920). Placement:
  - `.tour-picker { grid-area: pick }`, `.tour-main { grid-area: main }`, `.tour-panel { grid-area: panel }`.
  - The stage runs from the viewport's left edge to the panel. The panel runs to the viewport's right edge.
  - Nothing sits outside these two columns, so there is no empty page column.
- **Stage height:** `--stage-h: clamp(30rem, calc(100svh - 18rem), 46rem)` (612 px at 900 tall). At 1440x900 the head,
  stage and control row fit above the fold.
- **Picker (`.tour-picker`), docked to the top of the panel:**
  - Box: `--surface` background, a 1px `--line` left border (shared with the panel), padding `var(--s-3) var(--gutter)
    var(--s-2) var(--s-4)`, no radius, no float, no absolute position.
  - Legend "Building" in label style (`--muted`, .8125rem, 600).
  - The four cells form a 2 × 2 grid (`grid-template-columns: 1fr 1fr; gap: 4px`). Each cell is 48px tall, keeps its
    glyph and 4px radius, and is left-aligned with 12px padding. The selected cell is `--accent` filled.
  - Remove today's `top: 8.5rem` absolute rule.
- **Panel (`.tour-panel`):**
  - Box: `--surface` background, a 1px `--line` left border, padding `var(--s-3) var(--gutter) var(--s-4) var(--s-4)`.
    The right padding is the gutter (≈37 px), never `--bleed`.
  - The panel scrolls inside itself (`overflow-y:auto; overscroll-behavior:contain`). It stays as tall as stage plus
    control row because of `contain: size` on the panel, so its content never grows the grid. If a browser fails, fall
    back to `max-height: calc(var(--stage-h) + 4rem)`.
  - A 1px `--line` divider sits between the picker and the panel (the panel's `border-top`).
  - Inner grid: `display:grid; grid-template-columns:auto minmax(0,1fr); column-gap:12px; align-items:baseline`. Every
    child spans `1 / -1` except `.numeral` (col 1) and `h2` (col 2), which share one row.
    - The numeral is 2rem, `--accent`, tabular figures.
    - The h2 is `var(--step-1)` with line height 1.2.
  - Kicker: .875rem, `--muted`, margin-bottom 8px.
  - Text: margin-top 12px, `text-wrap: pretty`.
  - "Covered by":
    - The label sits on its own line. The links run in a row (`display:flex; flex-wrap:wrap; gap:0 16px`) and each link
      is 44px tall.
    - This replaces today's forced column, which wasted height.
  - Photo: full panel width, `aspect-ratio:3/2`, margin-top 16px.
  - The `.tp-hq` buttons are secondary, full width, and stacked with a 8px gap.
  - The phase-7 hotspot list keeps its ruled rows.
  - Target: at 1440, the panel's content fills it with no blank block taller than 120 px. The text, links and photo add
    up to about 560 px against the 612 + 64 px column.
- **Stepper (`.tour-band`), compact, on the stage's top-left:**
  - Placement: `top: 12px; left: max(12px, var(--bleed)); right: auto; width: max-content`. At 1440 it starts at
    x=112, the same x as the h1, so the head and the model line up.
  - `.tour-rule { grid-template-columns: repeat(7, 84px) }`, so the rule is **588 px** (≤600).
  - Cell: dot and line as today. The name sits under the dot at .8125rem, line height 1.2, clamped to 2 lines and
    centred. The cell is 76px tall.
  - Band box: `--surface` at 92%, a 1px `--line` border, padding 6px 8px 4px, radius 4px. Total ≈ 604 × 88 px.
  - Keep the `@container` switch. Names show only when the stage is ≥44rem; below that, numbers 01-07 in 64px cells
    (448 px).
- **Tools strip (`.tour-tools`), on the stage's bottom-left:**
  - Placement: `bottom:12px; left:max(12px, var(--bleed))`, one row, `width:max-content`.
  - Box: `--surface` at 92%, a 1px `--line` border, padding 6px, gap 8px.
  - Groups, in DOM order: `[Orbit|Walk]` joined group, `[+|−]` joined icon group, `[⟲ Reset view]`, `[‖ Pause rotation]`.
    All are on-media secondaries, 48px tall. About 560 × 62 px.
  - Wrap Orbit/Walk and the zoom pair in `.btn-group` spans in `ui.js` (markup grouping only).
- **Walk pad:** bottom-right of the stage, 12px in from the edges, as now.
- **Hotspot card:** 12px above the tools strip (`bottom: 86px`), as now.
- **Control row**, under the stage in the `main` column. It is one row 64px tall, one line, with no border.
  - `display:flex; align-items:center; gap:16px; padding: 8px 24px 8px max(12px, var(--bleed))`.
  - `.tour-under` (the hint) is first: `flex:1 1 auto; min-width:0`, .875rem, `--muted`, single line
    (`white-space:nowrap; overflow:hidden; text-overflow:ellipsis` only as a safety net; the copy below fits). The Pause
    button is not here on the tour page (it is in the tools).
  - `.tour-phasebar` is second, `flex:none`, and holds `.tour-prevnext`:
    - `[▷ Play all phases]` is a secondary with the icon. Then a 12px gap.
    - `[‹ Previous | Next ›]` is a joined `.btn-group`, both secondaries with icons.
    - This is the order already in the DOM, about 380 px in all.
  - The hint starts at x=112 (the h1's x). The buttons end 24px before the panel.
- **Hint copy** (`tour.json` `ui.*`, the only new copy). Each line is ≤70 characters, so it stays on one line at 1440:
  - `hintOrbit`: "Drag or swipe to turn the model. Scroll, pinch or use + and − to zoom."
  - `hintWalk`: "Drag or swipe to look around. Walk with the on-screen arrows or W A S D."
  - `walkOn` (live): "Walk view. Move with the on-screen arrows, W A S D or the arrow keys."
  - `hintCompact` is unchanged (service pages).
- From 1100 to 1279 px, the control row may wrap. The hint takes line 1 at full width and the buttons go on line 2,
  left-aligned at the hint's x. That keeps the 1440 one-line rule.

### 768 (640-1099)
- Head stacks at <820. Picker row in `.wrap`: the legend, then the 4 cells in one joined row (inline group, as today ≥640).
- Stage: full bleed, `aspect-ratio:16/10` (768 × 480).
  - The band sits on the stage top, `left:12px; width:max-content`, with the 588 px names rule. It shows numbers when
    the stage is under 44rem wide.
- Tools: under the stage, in `.wrap`, one row: `[Orbit|Walk] [+|−] [Reset view] [Pause rotation]`, gap 8px
  (≈580 px fits in 722).
- Control row in `.wrap`: the hint on line 1 (full width). On line 2: `[Play all phases]`, then `[Previous|Next]`.
  Left-aligned, gap 12px.
- Panel: the existing 2-column band (text | photo, `column-gap: var(--s-5)`), with a 1px `--line` top border. Remove
  the forced Covered-by column here too.

### 390 (<640)
- Unchanged in order and nearly unchanged in look. Only the grouping is cleaned up:
  - Head: h1, then lede.
  - Picker: 2 × 2 grid of 48px cells, 4px gap.
  - Stage: 4:5, full bleed. The band is flush on the top edge with numbers.
  - Tools, row 1: `[Orbit|Walk]` joined + `[+|−]` joined.
  - Tools, row 2: `[Reset view]` and `[Pause rotation]` at `1fr 1fr`.
  - Hint.
  - `[Play all phases]` full width.
  - `[Previous|Next]` as one joined group at full width, `1fr 1fr`.
  - Panel.
- No sideways overflow at 320-390. The tap order is the same as before the change (CSS-only reordering is not used at
  this width).

### Must not change
- `still.js` service-page stages, the Home stage (`.stage-root`) and the no-JS fallback figures (still a grid of 7).
- The `Seven phases`, `Recent projects` and `Project models` sections below the stage.
- Buttons: `.tour-btn` moves to the T7 look (1px `--field` border and 48px tall; `--surface` fill where it sits on the
  canvas). Today it has a 2px `--text` border, so the tour looked different from the rest of the site.

---

## T5 Home "Latest jobs" (`#job-log` only)

Smaller cards, staggered, left-weighted, editorial. Scope every rule to `#job-log`, so `[[jobcards n=4]]` on the tour page
stays the same. The markup from `renderJobCards` is enough: no change to `fill-photos.mjs` is needed. The only optional
change is `sizes`, which can stay as it is.

### Head
- Replace the `.split-head` with a left-only head in `#job-log`. The h2 "Latest jobs" goes above the lede and the "See
  every job" link, in columns 1-5 at ≥820 (max 38ch).
- Nothing sits on the right. The cards start 32px under the head.

### Card anatomy (all widths)
- Photo frame 4:3 (as now), radius 4px.
- Under the photo, with a 10px gap:
  - The label (date · status): .8125rem, `--muted`.
  - The h3: `var(--step-0)`, weight 600, line height 1.3. Today it is `--step-1`, which is too loud.
- The whole card stays one link (the `h3 a::after` overlay).
- No hover zoom.

### ≥1100 (1440; 1100 uses the same rules, so cards come out at about 242 and 331 px)
`#job-log .jobcards { grid-template-columns: repeat(12, minmax(0,1fr)); column-gap: 24px; row-gap: 48px; align-items: start }`

| Card (DOM order, newest first) | `grid-column` | Width at 1440 | `margin-top` |
|---|---|---|---|
| 1 | 1 / span 4 | `max-width:360px` (column is 389) | 0 |
| 2 | 6 / span 3 | 286 | 88px |
| 3 | 10 / span 3 | 286 | 32px |
| 4 | 2 / span 3 | 286 | 0 |
| 5 | 5 / span 4 | `max-width:360px` | 56px |
| 6 | 9 / span 3 | 286 | 16px |

Use `grid-row: 1` for cards 1-3 and `grid-row: 2` for cards 4-6. The reading order stays the DOM order.
- No two adjacent cards share a top edge: the offsets are 0 / 88 / 32 and 0 / 56 / 16.
- The left edge varies (columns 1 and 2), and columns 12 in row 2 and 5 in row 1 stay empty.
- The result is weighted left and not a centred uniform grid.
- Every card is ≤360 px, about half of today's 600 px.

### 768 (640-1099)
- Two columns: `repeat(2, minmax(0,1fr))`, gap 24px across and 40px down.
- Even cards (2, 4, 6) get `margin-top:48px`, which gives a gentle zig-zag. Cards are about 337 px at 768.

### 390 (<640)
- One clean column of compact rows: `#job-log .jobcard { grid-template-columns: 7.5rem minmax(0,1fr); align-items:center;
  column-gap:12px }`.
  - The photo is 120 × 90 (4:3) on the left. The label and h3 are on the right.
  - Rows are 12px apart, with a 1px `--line` divider between rows (padding-top 12px).
- No offsets and no overflow. About 6 × 104 px, instead of today's 6 × 330.

---

## T6 Home "Build a career with us" sizing and Careers page depth

### Home career section (`index.html`, the section with `.g12.offset`; add class `home-career` to that section)
This change is sizing only. Copy and buttons stay as they are.
- **≥1100:**
  - The photo (`.offset-fig`) takes columns 1-4 (389 px at 1440, 32% of 1216; the cap is `max-width:40%` of
    `.wrap`). It does not bleed: `margin-left:0`.
  - The text (`.offset-text`) takes columns 6-11.
  - `align-items: stretch`. The photo's frame fills the text column's height (`height:100%; aspect-ratio:auto;
    min-height:13rem`, `object-fit:cover`, focal point kept). So the photo is never taller than its text.
  - The text column gets `padding-block: var(--s-4)`, so the photo is about 260 px tall, not today's ~600.
- **768 (820-1099):** photo in columns 1-5, text in columns 7-12. The stretch rule is the same.
- **640-819:** one column. Photo full width in `.wrap` (no gutter bleed), `aspect-ratio:16/9; max-height:18rem`, then text.
- **390:** the same. The photo is 358 × 201 and sits above the text.
- Slideshow controls keep their corner (bottom-right, 16px).

### Careers page (`careers.html`): new page order and 3 new blocks
New order:
1. Head
2. Open roles
3. Why work here (+ placeholder)
4. **Kinds of work** (new)
5. **A day in the field** (new)
6. **How hiring works** (new)
7. Apply form
8. FAQ

Every fact below is already on the site or in CONTEXT.md (retail only; build-outs, ground-up retail and pads,
maintenance 24/7; PA, NJ, MD, DE; apply in about 2 minutes; resume optional; "We read every application / We call you
/ We go over the role and pay"). Nothing else is claimed.

**Placeholder style (`.owner-ph`), new, careers page only:**
- Box: an inline block with a 1px dashed `--field` border and `--bg2` fill, padding 8px 12px, radius 4px.
- Text: mono `var(--font-mono)` at .8125rem, `--muted`.
- The text is literally `[Owner: …]`, so the owner sees it at a glance and a script can find it with
  `grep "\[Owner:"`.

**4. Kinds of work** (`section.wrap.sec-tight.g12.rail`, h2 "Kinds of work")
- The rail head sits in columns 1-4 with the h2 and one line: "Every job is in a retail store."
- The rail body is 3 cards in a row at ≥820 and stacked at 390. Each card has:
  - A photo at 4:3 (`[[photo slug=… ratio=4/3 sizes="(min-width: 820px) 22vw, 100vw"]]`).
  - An h3, one line of text and an arrow link to the service page.
- The cards:
  1. "Retail build-outs": `build-storefront-glass`, "Fit-outs and remodels inside open and new stores.",
     → `/retail-build-outs.html`.
  2. "Ground-up retail": `cons-steel-frame-lift`, "New retail buildings and pads, from site work to opening day.",
     → `/commercial-construction.html`.
  3. "Facility maintenance": `maint-ceiling-lift`, "Repairs and care for open stores, on call 24/7.",
     → `/facility-maintenance.html`.
- Card text: h3 at `--step-h3`, the line in `--muted`. The cards have no border, gap 24px.
- Stagger the middle card down by 32px at ≥1100. This is the same quiet offset language as T5.

**5. A day in the field** (full-width photo strip, `section.sec.tint`)
- The head is left-only: h2 "A day in the field". Under it, the existing `.ph-tag` line "Placeholder photos:
  stand-ins until real crew photos are supplied".
- Scattered strip at ≥1100 (12 columns, gap 24px), 5 photos with captions from media.json
  (`[[photo … caption=auto]]` if supported, otherwise the media caption in a `figcaption.label`):

| Photo | Slug | `grid-column` | Ratio | `margin-top` |
|---|---|---|---|---|
| 1 | `team-field-measure` | 1 / span 4 | 4:5 | 0 |
| 2 | `build-slatwall` | 5 / span 3 | 4:3 | 64px |
| 3 | `maint-window-service` | 8 / span 2 | 4:5 | 16px |
| 4 | `build-shelving-install` | 10 / span 3 | 4:3 | 96px |
| 5 | `maint-scaffold-repair` | 2 / span 3, row 2 | 4:3 | 0 |

  - Under the strip, in row 2 at columns 7-12 (beside photo 5), a placeholder `[Owner: a short quote from a crew member, first name
    and role, used with their OK]`.
- **768:** 2 columns, even items with `margin-top:40px`, every ratio 4:3.
- **390:** a sideways scroll row, so the photos don't make a tall stack. The row is
  `display:flex; overflow-x:auto; scroll-snap-type:x proximity; gap:12px`. Each item is `flex:0 0 78%`, 4:3, with
  `scroll-snap-align:start`. The row needs `tabindex="0"`, `role="region"` and `aria-label="Photos from the field"`.
  Nothing moves on its own.

**6. How hiring works** (`section.wrap.sec-tight`, h2 "How hiring works")
- An `ol` of 4 steps:
  - Each step has a top rule (2px `--text`), a numeral (`var(--font-display)` 2.75rem, `--accent`, tabular figures,
    "01"-"04"), an h3 and one line.
  - Layout: 4 columns (gap 24px) at ≥1100, 2 × 2 at 640-1099, stacked at 390. At 390 each numeral is beside its h3,
    using `grid-template-columns: 3.5rem 1fr`.
- The steps:
  1. "Apply": "About 2 minutes on a phone. A resume is optional."
  2. "We read it": "We read every application."
  3. "We call you": "We call you to talk it through." Then the placeholder `[Owner: usual time from applying to a
     first call]`.
  4. "Role and pay": "We go over the role and pay with you."
- Under the list, a `.actions` row:
  - `[Apply now]` (primary → `#apply`).
  - `[Email employment@nmboc.com]` (secondary, mailto).
- The aside's existing "What happens next" list repeats this block. Keep it: it sits by the form, for people who
  jump straight to `#apply`.

**Why work here (existing):** add a placeholder after the benefits line: `[Owner: confirm this benefits list is current
before anything goes public]`. Do not change the list itself.

**Never** on this page: pay figures, new benefits, new roles, headcount, staff names or faces that have not been
supplied, or stock or AI images.

---

## Checks for each coder (on top of brief rule 5)
- **T1:** at 1440x900, the band rule is ≤600 px and the panel's right padding is ≤48 px. The Play, Previous and Next
  buttons and the hint have the same `top`, ±8 px. The picker's box sits inside the panel column. At 390, `scrollWidth`
  is 390. Take one service-page shot before and after the change.
- **T5:** every `#job-log .jobcard` is ≤360 px wide at 1440, and no two neighbours have equal `top`. `/tour.html`
  Recent projects is pixel-equal before and after.
- **T6:** at 1440, Home's `.offset-fig` width is ≤0.4 × `.wrap` width and its height is ≤ `.offset-text` height.
  `grep -c "\[Owner:" careers.html` is ≥3.
- **T7:** every `.btn` at 390 and 1440 is 48 px tall, and no `.actions` row at 390 has a lone button on its last line.

## Addendum A (lead rulings on the advisor pass, 2026-12-07) - these override the lines above
1. O1 owns the tour's buttons: define `.btn-group`, `.on-media` and the T7 look for `.tour-btn` in `tour.css`,
   scoped to `.tour-page`. O5 (site-wide buttons) skips the tour page and `.tour-btn`, and reuses the same values.
2. Hint copy: each hint 60 characters or fewer; allow wrapping to two lines (no `nowrap`, no ellipsis).
   Walk hint text names only the arrow keys or WASD (owner r5 #3).
3. Stepper check (<=600 px) measures `.tour-rule` only.
4. Docked panel: `align-self: stretch` on the panel; test the `max-height` fallback at 1440x900 and 1100x700.
5. T5 head: replace the `.split-head` at index.html:126 with
   `<div class="jobs-head"><h2 ...>(same heading text)</h2><a class="link-arrow" href="/projects.html">See every job</a></div>`,
   inside O3's lines; the lede paragraph stays, without the link.
6. T6 photo strip: use `figcaption.label` captions by default (no `caption=auto`).
7. Careers body class is `careers` (not `page-careers`): scope new rules to `body.careers` or the section classes.
