# Refine 2: type, header, theme button, images, compact pages, brands, 3D, search

Designer, 2026-12-03. Source: `docs/design/owner-requests-r2.md` (items 1-24). This file wins over DESIGN.md and refine-1.md
where they differ. Build in section order. Copy that is not given here goes to the writer (COPY.md) first; the coder never
writes copy. Section 10 lists the calls; **D18: the jury ruled all 15 as recommended** (r2-amend).
Peer ideas from `docs/research/competitors-r2.md` and `design-inspiration-r2.md` are folded in where they fit, marked
"(r2-amend)". The owner's requests win any conflict: the bottom-right spot is the theme button's, so there is **no floating
Request a bid button** (A F Alber's), and nothing from the research's "Don't overdo it" list is used.

Rules this round replaces (the boss logs them as one DECISIONS entry):
- DESIGN 2, 4: fonts (section 1 here). DESIGN 6 "Header" and refine-1 1.1: the header layout and the theme switch (2, 3).
- DESIGN 9 "icon-only controls": the theme button joins the slideshow controls as an icon-only control with an `aria-label`.
- DESIGN 6 "Log rows" and 9 "client names in the recent-work log": brand names allowed where NMBOC's own post names the brand (call 2).
- DESIGN 6 "3D stage": the Home poster is no longer a photo (4.6).
- D16 "Home: Anchor store, phase 6 first": Home opens on the Ivyland HQ model (8.2).

Hard rules still win: noindex public preview (D17), 48px targets, AA contrast, reduced motion, no flashing, real photos only.

---

## 1. Typography

### 1.1 Choice
| Role | Face | File (Fontsource, OFL) | Size |
|---|---|---|---|
| Display + text | **Instrument Sans** variable (wght 400-700, wdth 75-100) | `@fontsource-variable/instrument-sans` → `files/instrument-sans-latin-wdth-normal.woff2` | 57 KB |
| Labels, captions, dates | **IBM Plex Mono** 500 | `@fontsource/ibm-plex-mono` → `files/ibm-plex-mono-latin-500-normal.woff2` | 15 KB |

`npm pack` both into `downloads/fonts/`, copy the two files to `demo/public/fonts/`, delete the three old files.

**Why it beats Barlow Semi Condensed + DM Sans:**
- One skeleton for headings and text. Barlow SC (DIN-like, signage) and DM Sans (geometric, round) are two voices with
  different x-heights, so every heading-to-body step jumps. Instrument Sans uses its width axis instead: headings at 82-88%
  width keep the compact construction-sign voice, body at 100%. Same letters, so it reads as one system.
- Refined weight. Barlow at 700 reads loud and loose at 56 px (refine-1 had to add tracking). Instrument Sans at 620-640 with
  -0.02em is crisp and calm, closer to a national firm than a sports sign.
- Plex Mono labels carry the drawing-sheet language (title blocks, dimension strings, crop marks) into the type. Used only
  for small labels, never for headings or body.
- Fewer bytes per weight: one 57 KB variable file covers every heading and body weight (now 3 files for 3 weights).
- Has `tnum` (phone numbers and numerals line up). Checked with fontTools.

**Glyph gaps (checked):** neither subset has U+2011 (non-breaking hyphen), U+2192 (→), U+2190 (←) or U+2715 (✕).
Never type them. Replace every CSS `content: "\2192"`, `"\2190"`, `"\2715"` with masks (1.5).

### 1.2 @font-face (top of site.css, replaces the three blocks)
```css
@font-face { font-family: "Instrument Sans"; src: url("/fonts/instrument-sans-latin-wdth-normal.woff2") format("woff2"); font-weight: 400 700; font-stretch: 75% 100%; font-style: normal; font-display: swap; }
@font-face { font-family: "IBM Plex Mono"; src: url("/fonts/ibm-plex-mono-latin-500-normal.woff2") format("woff2"); font-weight: 500; font-style: normal; font-display: swap; }
/* metric-matched fallbacks: the swap moves nothing (values measured against Arial / Courier New) */
@font-face { font-family: "Instrument Sans Fallback"; src: local("Arial"), local("Helvetica"); size-adjust: 101.3%; ascent-override: 95.8%; descent-override: 24.7%; line-gap-override: 0%; }
@font-face { font-family: "Plex Mono Fallback"; src: local("Courier New"), local("Courier"); size-adjust: 100%; ascent-override: 102.5%; descent-override: 27.5%; line-gap-override: 0%; }
```
`head.html`: preload only `/fonts/instrument-sans-latin-wdth-normal.woff2` (replace the Barlow preload).

### 1.3 Tokens (`:root`, replace the font and step lines)
```css
--font-display: "Instrument Sans", "Instrument Sans Fallback", system-ui, sans-serif;
--font-body:    "Instrument Sans", "Instrument Sans Fallback", system-ui, sans-serif;
--font-mono:    "IBM Plex Mono", "Plex Mono Fallback", ui-monospace, monospace;
--display: clamp(2.375rem, 1.6rem + 3.4vw, 4.25rem);   /* 38 → 68 px (360 → 1280) */
--step-3:  clamp(2rem, 1.5rem + 2.2vw, 3.25rem);       /* 32 → 52 */
--step-2:  clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem);   /* 24 → 34 */
--step-1:  clamp(1.125rem, 1.06rem + .3vw, 1.3125rem); /* 18 → 21 */
--step-h3: clamp(1.125rem, 1.08rem + .2vw, 1.25rem);   /* 18 → 20 */
--step-0:  clamp(1rem, .96rem + .18vw, 1.0625rem);     /* 16 → 17 */
--step--1: .875rem;                                     /* 14, small sans */
--label:   .8125rem;                                    /* 13, mono labels only */
--numeral: clamp(2.75rem, 2rem + 3.3vw, 4.75rem);      /* 44 → 76 */
```

### 1.4 Roles
| Role | Selector(s) | Font | Size | wght / wdth | Line-height | Tracking |
|---|---|---|---|---|---|---|
| Home h1 | `.home h1` | display | `--display` | 640 / 82% | 1.0 | -0.025em |
| Page h1 | `h1` | display | `--step-3` | 640 / 85% | 1.04 | -0.02em |
| h2 | `h2`, `.statement` (≥1100 keeps `--step-3`) | display | `--step-2` | 620 / 88% | 1.1 | -0.015em |
| h3 | `h3` | body | `--step-h3` | 600 / 100% | 1.3 | -0.005em |
| Lede | `.lede` | body | `--step-1` | 400 | 1.45 | -0.005em |
| Body | `body` | body | `--step-0` | 400 | 1.6 | 0 |
| UI text (nav, buttons, links in rows) | `.btn`, `.nav a`, `.sub-btn`, `.arrow-link`, `.link-row`, `strong`, `b` | body | `--step-0` (buttons 0.9375rem in the header) | 600 | 1.2 | 0.005em |
| Numerals | `.numeral`, `.facts dd`, `.head-ledger dd` | display | as now | 600 / 80% | 1.0 (`.head-ledger dd` 1.2) | -0.02em, `tabular-nums lining-nums` |
| Label (caps) | `.label`, `.eyebrow`, `.tour-legend`, `.facts dt`, `.head-ledger dt`, `.pal-tag`, `.tag`, `.when`, `.count`, `legend` of filters | mono | `--label` | 500 | 1.3 | 0.04em, uppercase |
| Caption | `.fig figcaption`, `.pv-cap`, `.gallery figcaption` | mono | `--label` | 500 | 1.35 | 0, sentence case |
| Small sans | `.svc-panel a span`, hints, `.photo-hint` | body | `--step--1` | 400 | 1.4 | 0 |

- Every `700` in `site.css` and `tour.css` becomes `600` (one find-and-replace, then check numerals and `strong`).
- `h1, h2 { font-stretch: …; }` uses the percentages above (works because `@font-face` declares `75% 100%`).
- Remove the `.theme-lbl` rule (the label goes, section 3).

### 1.5 Glyph masks (replace text arrows)
```css
:root { --i-arrow: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 12h15M13 6l6 6-6 6'/%3E%3C/svg%3E");
  --i-arrow-l: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 12H5M11 6l-6 6 6 6'/%3E%3C/svg%3E");
  --i-x: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E"); }
.arrow-link::after, .lb-btns [data-lb-next]::after { content: ""; width: .95em; height: .95em; background: currentColor; -webkit-mask: var(--i-arrow) center/contain no-repeat; mask: var(--i-arrow) center/contain no-repeat; }
.lb-btns [data-lb-prev]::before { content: ""; width: .95em; height: .95em; background: currentColor; -webkit-mask: var(--i-arrow-l) center/contain no-repeat; mask: var(--i-arrow-l) center/contain no-repeat; }
.lb-btns [data-lb-close]::before, .pv-close::before { content: ""; width: .95em; height: .95em; background: currentColor; -webkit-mask: var(--i-x) center/contain no-repeat; mask: var(--i-x) center/contain no-repeat; }
```

---

## 2. Header

### 2.1 Layout
| Width | Row A (scrolls away) | Row B (sticky) | Total at load / after scroll |
|---|---|---|---|
| **≥1100 (1280)** | **Top strip**, `--band` bg, `--band-text`, 40 px visual, items 48 px hit (see 2.4). Left: "Concept site, not the official NMBOC website." + link "About this concept". Right (routing, 2.8, r2-amend): `Emergency? Call 888-340-6900` (tel) · "Apply for a job" · Colors (2.5) | 72 px, `--surface`, 1px `--line` bottom. `[logo 10.5rem] [gap 2.5rem] [nav] [margin-left:auto] [Request a bid] [8px] [Request service]` | 120 / 72 |
| **820-1099 (1024)** | Concept bar (as now, `--surface`). Then strip: left `Emergency? Call 888-340-6900` (r2-amend), right "Apply for a job" | 64 px: `[logo 9rem] [auto] [Request service] [8px] [Colors] [8px] [Menu]` | 37 + 48 + 64 / 64 |
| **<820 (390)** | Concept bar only (no strip: Call is in the action bar) | 64 px: `[logo mark 3.25rem tall] [auto] [Colors] [8px] [Menu]` | 37 + 64 / 64 |

- Sticky trick (all widths): `.site-head { top: calc(-1 * var(--strip-h, 0px)); }`; site.js sets `--strip-h` to the strip's
  height on load and resize (0 below 820). Replaces `--util-h`. The concept bar stays outside `.site-head` (as now).
- At ≥1100 the separate `.concept-bar` is hidden (`display:none`) because the strip carries its text. Same words, same link.
- Strip type: 0.8125rem (13 px) body 500, `--band-text`; links `--band-text`, underline on hover only; separators: 1px ×
  16px `--band-line` bars between right-side items (`border-left` on items 2-3, `padding-left: 1rem`). Tel uses `tabular-nums`.
- `.wrap` widths unchanged. At 1280 the content box is 1216 px; measured budget for row B: logo 168 + nav ~500 + buttons 300
  + gaps ≈ 1010 px. No wrap at 1100.

### 2.2 Nav and dropdown (≥1100)
| Item | Spec |
|---|---|
| Nav links | `0.9375rem` 600, `--text`, padding `0 .75rem`, min-height 48, no underline. Hover: `color: var(--accent)`. Current page: a 2px `--accent` bar at `bottom: 10px`, inset `.75rem` each side (`::after`, so it sits under the text, not at the row edge). |
| "Services" trigger | Same as links + an inline SVG chevron 10×10 (`<svg viewBox="0 0 10 10"><path d="M1.5 3.5 5 7l3.5-3.5"/></svg>`, stroke 1.75, `aria-hidden`), gap 6px. Open: chevron `rotate(180deg)`, 150 ms (0 ms under reduce). Replaces the border-box chevron. |
| Panel | `position:absolute; top: calc(100% + 4px); left: 0; width: 34rem; padding: .5rem;` `--surface`, `1px solid var(--line)`, `border-radius: 6px`. **No** 3px accent top. 2 × 2 grid (`grid-template-columns: 1fr 1fr; gap: 2px`). |
| Panel item | Block link, padding `.75rem .875rem`, radius 4px. Title 600 `--step-0` `--text`; line under it 400 `--step--1` `--muted`, max 2 lines. Hover/focus: `background: var(--bg2)`; title turns `--accent`. Current page: title + a 6px `--accent` dot before it (`::before`, `aria-current` is the real signal). |
| Panel footer | Full-width row under the grid, 1px `--line` top, link "All services and national accounts" → `/national-accounts.html`. Skip: there are only 4 items. **Not built.** |
| Behaviour | Unchanged (button, `aria-expanded`, Esc, focusout, one popover at a time). |

### 2.3 Request buttons (site-wide `.btn`, header sizes in brackets)
| | Request service (`.btn`) | Request a bid (`.btn-2`) |
|---|---|---|
| Size | min-height 48; padding `0 1.125rem` [header `0 1rem`]; font 600 `--step-0` [header 0.9375rem]; tracking .005em | same |
| Fill | `--accent` bg, `--accent-ink` text, **border 0** | `transparent` bg, `--text` text, `1px solid var(--field)` (3:1 on every surface) |
| Hover | bg `color-mix(in srgb, var(--accent) 88%, var(--text))` | border `--text`, bg `var(--bg2)` |
| Pressed / focus | `translateY(1px)` / focus ring as now | same |
| Radius | 4px | 4px |
`.btn-2` on `.dark` keeps the remapped tokens. Buttons in `.actions` keep `min-width: 10.5rem` at ≥640.

### 2.4 Strip items (≥820)
Each strip link: `display:inline-flex; align-items:center; min-height:48px;` The strip's own `min-height: 48px` and `padding-block: 0`;
the 40 px look comes from type only (13 px text). Do not shrink targets below 48.

### 2.5 Colors control
| Where | Look |
|---|---|
| Strip (≥1100) | Text button on the band: three 10 px dots (`--bg`, `--accent`, `--band` of the palette in force, each with a 1px `--band-line` ring, overlapping by 3px) + "Colors" 13 px 500, `--band-text`. No border. Hover: text underline. Open: `aria-expanded="true"` + underline. |
| Main row (<1100) | 48 px tall, `padding: 0 .75rem`, `1px solid var(--field)`, radius 4px, `--surface` bg. Same dots (rings `--field`) + "Colors" 0.875rem 600 sentence case (no uppercase). Below 360 px the label hides (`.vh`), the dots stay, `aria-label="Colors"` already holds via the hidden text. |
| Panel | As refine-1 1.3, minus the 3px accent top (use `1px solid var(--line)`, radius 6px). Anchored under the header's right edge. |
Markup: the dots are `<span class="cur-sw" aria-hidden="true"><i></i><i></i><i></i></span>` (keep), CSS: `.cur-sw i { width:10px; height:10px; border-radius:50%; }`, `.cur-sw i + i { margin-left:-3px; }`.

### 2.6 Menu dialog (<1100)
Top row 64 px: logo left, "Close" button right (48 px, `.btn-2`, x mask before text). Links: 56 px rows, 1px `--line` between,
600 `--step-1`. "Services" group label: mono label. Actions at the foot, full width, 8px apart: Request service (`.btn`),
Request a bid (`.btn-2`), then a text link "Apply for a job". Fade 150 ms as now.

### 2.7 Remove
`{{> theme-switch}}` from `header.html`; `.util-*` rules replaced by `.strip-*`; `.colors-btn` uppercase.

### 2.8 Routing: service vs emergency, phone by the forms (r2-amend; Rycon, TrueSource, DPR/Turner)
Three paths, never mixed. Rycon split its forms but left the phone number off the emergency one; NMBOC puts the number
wherever an emergency could be typed into a form.
| Path | Where | Exact treatment |
|---|---|---|
| **Emergency** (phone only, never a form) | Strip, every page ≥820: `Emergency? Call <a href="tel:+18883406900">888-340-6900</a>`; "Emergency?" in 400, number in 600 `tabular-nums`. Phone action bar (<820): the Call cell's visible label becomes "Emergency", `aria-label="Emergency line, call 888-340-6900, answered 24/7"`. | The only header item that is a `tel:` link. |
| **Service** (non-emergency, form) | Header button `Request service` (solid, the one primary). | Goes to the form, never to `tel:`. |
| **Bid** (new work) | Header button `Request a bid` (secondary). | No floating copy of it (theme button owns bottom-right). |
| **Jobs** | Strip "Apply for a job" (utility routing, as DPR/Turner keep audiences out of the main nav); Careers also stays in the main nav (owner's nav). | |
| Vendors / subcontractors | **Not added**: NMBOC has no public vendor page; a link to nothing is worse than none. Add when one exists. | |

**Phone by the forms** (`.form-call`, a new partial `partials/form-call.html`, placed as the first child of each form, before
the "Nothing is sent" line):
| Form | Text (writer confirms) | Style |
|---|---|---|
| Request service | "Emergency? Don't use this form. Call 888-340-6900, answered 24/7." Fire, gas smell or someone hurt: the existing "Call 911 first" line stays above it. | `--bg2`, `border-left: 3px solid var(--error)`, padding `var(--s-2) var(--s-3)`, number as a 48 px `tel:` link 600 `tabular-nums`, nowrap |
| Request a bid | "Prefer to talk? Call 888-340-6900." | same box, `border-left` colour `var(--accent)` |
| Careers apply | none (no emergency case; the aside already has the email) | |
At ≥820 on Request service, the `.svc-aside` "Have this ready" column also ends with the same call line (sticky with it), so
the number stays in view the whole way down the form.

---

## 3. Theme button (item 6)

| Property | Value |
|---|---|
| Markup | New partial `partials/theme-fab.html`, included at the end of `footer.html` (last in tab order). `<button type="button" class="theme-fab" data-theme-fab aria-label="Switch to dark theme">` + both SVGs below |
| Size | 48 × 48, `border-radius: 50%`, `--surface` bg, `1px solid var(--field)`, icon 20 px `--text` |
| Position ≥820 | `position: fixed; right: calc(16px + env(safe-area-inset-right)); bottom: calc(16px + env(safe-area-inset-bottom)); z-index: 35;` |
| Position <820 | `right: 12px; bottom: calc(var(--bar-pad) + 12px);` (12 px above the 56 px action bar + safe area) |
| Hover / focus / pressed | border `--text`; focus ring as site; `translateY(1px)` |
| Icon shown | the theme you get on press (owner: moon = go dark, sun = go light). Light in force → moon. Dark in force → sun. |
| Label | `aria-label` toggles "Switch to dark theme" ↔ "Switch to light theme". No `aria-pressed` (the label carries the state). No visible text. |
| Click | `next = effectiveTheme() === 'dark' ? 'light' : 'dark'`; set `html[data-theme]`, `writePref('nmboc-theme', next)`, update label, `theme-color` metas. Wrap in `startViewTransition` (200 ms root crossfade) only when motion is allowed. |
| Effective theme | stored value, else `matchMedia('(prefers-color-scheme: dark)')`. Listen to its `change` while nothing is stored. |
| No JS | `html:not(.js) .theme-fab { display: none; }` (the page follows the device). |
| Print | hidden. |
| Clearance | ≥820: `.foot-bottom { padding-right: 72px; }` so the copyright line never sits under it. Content scrolls under it by design (it is 48 px). |

Icons (both inside the button; CSS shows one, so the first paint is right without JS):
```html
<svg class="i-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>
<svg class="i-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.25"/><path d="M12 2.5v2.25M12 19.25v2.25M2.5 12h2.25M19.25 12h2.25M5.28 5.28l1.6 1.6M17.12 17.12l1.6 1.6M5.28 18.72l1.6-1.6M17.12 6.88l1.6-1.6"/></svg>
```
```css
.theme-fab .i-sun { display: none; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .theme-fab .i-moon { display: none; } :root:not([data-theme="light"]) .theme-fab .i-sun { display: block; } }
:root[data-theme="dark"] .theme-fab .i-moon { display: none; } :root[data-theme="dark"] .theme-fab .i-sun { display: block; }
```
`features.html` keeps its big Light/Dark switch (`.theme-switch.big`); both controls stay in sync through `setTheme()`.

---

## 4. Image system (items 1-5)

### 4.1 Two classes
| | **Loop** (`data-play="loop"`, class `.slides--loop`) | **Hover** (`data-play="hover"`, class `.slides--hover`; Projects cards use `.hv`) |
|---|---|---|
| Use for | A slot that stands alone on screen: head photos, phase panels, career teaser, Careers top + apply photo, Tour panel, Request service head | Grids and small images: Projects cards, Home "Three ways" thumbs, Retail and Maintenance rows of 3, brand viewer cards, Home "What do you need today?" cards, About "Retail we serve" (none), job page related cards |
| At rest | Plays: 6.5 s per image | Still on image 1, `scale(1.06)` |
| Trigger | On screen ≥50 %, tab visible, not paused | Pointer hover (`(hover: hover)` devices) or `:focus-visible` inside the card |
| On trigger | n/a | Zoom out to `scale(1)` over 600 ms `cubic-bezier(.2,.7,.2,1)`; first change at 1200 ms, then every **2.5 s** |
| Crossfade | 1200 ms ease-in-out (auto); 350 ms (arrow/key) | 900 ms ease-in-out |
| On leave | n/a | Stop; fade back to image 1 in 400 ms; scale back to 1.06 in 600 ms |
| Hover pauses? | **No** (call 11); keyboard focus inside pauses | n/a |
| Controls | Cluster (4.3), shown on hover/focus only (pointer devices); always shown on touch (call 10) | **None** (motion starts only from the visitor's own hover, so no Pause is needed) |
| Counter "n / N" | **Removed everywhere** (delete `.slides-count` markup, CSS, `countText` use). Slides keep `aria-label="n of N"` for screen readers. | none |
| Stagger | first change of the k-th loop on a page: `6500 + (k % 4) * 1500` ms | n/a |
| Projects cards | n/a | Cycle the card's **own job photos** in phase order (jobs.json), not the phase bank. A card with 1 photo only zooms. Non-job cards keep `phaseSequence`. |

Constants (`slides-core.js` and `projects-core.js`): `LOOP_MS = 6500`, `LOOP_FADE_MS = 1200`, `MANUAL_FADE_MS = 350`,
`HOVER_STEP_MS = 2500`, `HOVER_FIRST_MS = 1200`, `HOVER_FADE_MS = 900`, `HOVER_OUT_MS = 400`, `ZOOM_REST = 1.06`, `ZOOM_MS = 600`.
`fadeFor('auto')` returns 1200. `HOVER_START_MS` (250) stays as the sweep guard before the zoom starts.

### 4.2 Slot table (marker `play=loop|hover`, default `loop`)
| Page · slot | Class |
|---|---|
| Home stage | 3D (no slideshow) |
| Home phase panel, career teaser | loop |
| Home "Three ways" thumbs (3) | hover: banks = retail build-out P4-P5, construction P1-P2, maintenance P7 (4 photos each, from refine-1 banks) |
| Home "What do you need today?" cards (3) | hover (7.2) |
| Retail head; Maintenance head; Request service head; Tour panel; Careers top + apply photo | loop |
| Retail rows (3), Maintenance rows (3) | hover |
| Projects cards, job page related cards, brand viewer cards | hover |
| About HQ photo | still (one real photo; no other photo may claim to be HQ) |

### 4.3 Control cluster (loop class)
One group, bottom-right of the frame: `[prev][pause][next]`. Replaces the side arrows and the bar.
```css
.slides-ctl { position: absolute; right: 16px; bottom: 16px; z-index: 3; display: flex; border-radius: 4px; overflow: hidden;
  background: color-mix(in srgb, var(--band) 84%, transparent); color: var(--band-text); }
.slides-ctl button { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.slides-ctl button + button { border-left: 1px solid var(--band-line); }
.slides-ctl button:hover { background: var(--band); }
.slides-ctl svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
.slides-ctl button:focus-visible { outline: 3px solid var(--on-photo); outline-offset: -3px; }
@media (hover: hover) { .js .slides--loop .slides-ctl { opacity: 0; transition: opacity 180ms; }
  .js .slides--loop:hover .slides-ctl, .js .slides--loop:focus-within .slides-ctl { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .slides-ctl { transition: none; } }
```
- Spacing: 0 gap, 1px separators, 48 px cells: the pair (or trio) is one even block. Icons: prev `M15 5l-7 7 7 7`, next
  `M9 5l7 7-7 7`, pause `M8 5v14M16 5v14`, play `M8 5l11 7-11 7z`.
- Reduced motion: the pause button is `hidden`, cluster = `[prev][next]` (96 px).
- Hidden-by-opacity controls stay focusable; `:focus-within` reveals them, so keyboard users always see what has focus.
- Slots narrower than 240 px never use loop (4.2 makes them hover).
- DOM order inside `.slides-vp`: cluster first (APG: pause before slides), then the track.

### 4.4 Reduced motion
Loop: no auto-advance, no crossfade (0 ms), cluster shows prev/next. Hover: no cycle, no zoom (rest scale 1). Drag still works,
snap is instant. `getAnimations()` empty on load (existing test).

### 4.5 Hover CSS
```css
.slides--hover .slide img, .hv-l img, .gallery .thumb img { transform: scale(var(--zoom, 1.06)); transition: transform 600ms cubic-bezier(.2,.7,.2,1); }
@media (hover: hover) and (prefers-reduced-motion: no-preference) { .slides--hover:hover, .slides--hover:focus-within, .gallery li:hover, .gallery li:focus-within { --zoom: 1; } }
@media (prefers-reduced-motion: reduce) { .slides--hover .slide img, .hv-l img, .gallery .thumb img { transform: none; transition: none; } }
.hv-l { transition: opacity 900ms ease-in-out; }
```
The frame already clips (`overflow:hidden` on `.frame`; add it to `.gallery .frame` if missing).

### 4.6 First-load flash: cause and fix
**Cause (found):** Home `index.html:24` paints the poster photo `comp-strip-center` (`fetchpriority="high"`) in `.stage-poster`.
`stage-boot.js` waits for window `load`, then imports three.js and mounts the model; then `[data-state="3d"] .stage-poster
{display:none}` (site.css:362) cuts from the photo to the 3D model in one frame. That is the image that flashes.
**Second cause:** Home phase panel (`home.js fillPhotos`) and Tour panel (`tour-page.js`) first paint the nmboc.com
slideshow, then swap to job photos once `loadJobData()` resolves.

**Fix:**
1. `.js [data-stage]:not([data-state="fallback"]) .stage-poster { display: none; }`. The poster shows only without JS or
   without WebGL. Change the poster `<img>` to `loading="lazy"`, drop `fetchpriority`, so a hidden poster is never fetched.
2. While loading, the frame shows `--tour-sky` (same colour as the canvas background), the loading line and the 2px bar
   (existing `.tour-loading`). Add `.stage-media { background: var(--tour-sky); }`.
3. Canvas fade-in: `.stage-root canvas { opacity: 0; transition: opacity 400ms ease-out; } [data-state="3d"] .stage-root canvas { opacity: 1; }`.
   Under reduce: no transition. Sky to model, same background: nothing flashes.
4. Panels: `.js .pp-photo:not([data-ready]), .js [data-tp-photo]:not([data-ready]) { visibility: hidden; }`. `home.js` and
   `tour-page.js` set `data-ready` after the first `fillPhotos()` (or at once when `loadJobData()` fails). Space is
   reserved by the frame ratio, so nothing shifts.
5. Check: CDP filmstrip of `/` at 1280 and 390 (cold cache) shows no photo frame before the model. Add to `tests/`.

---

## 5. Compact spacing (item 9) and no-break (item 10)

### 5.1 Tokens
| Token | Now (1280) | New | 390 → 1280 |
|---|---|---|---|
| `--section` | `clamp(2.75rem, 1.5rem + 5vw, 6rem)` (88 px) | `clamp(2.25rem, 1.25rem + 3.2vw, 4.25rem)` | 36 → 61 px |
| `--head-top` | `clamp(2.25rem, 1rem + 4vw, 4.5rem)` (67 px) | `clamp(1.5rem, .75rem + 2.4vw, 3rem)` | 24 → 43 px |
| `--head-gap` (new) | n/a | `calc(var(--section) * .6)` | 22 → 37 px |
| `--s-6` (new; already used at site.css:963 and :967 but undefined, so those gaps fall back to `normal`) | undefined | `3rem` | 48 |

### 5.2 Rules
| Selector | New |
|---|---|
| `.head`, `.head-split`, `.head-ledger`, `.head-tour`, `.head-call` | bottom padding `var(--s-3)` (was `--s-4`) |
| `main > .head + .sec`, `main > .head-split + .sec`, `main > .head-ledger + .sec`, `main > .head-call + .sec` | `padding-top: var(--head-gap)` |
| `main h2::before` (dimension rule) | `margin-bottom: var(--s-1)` (was `--s-2`) |
| `.sec > .wrap > h2` | `margin-bottom: var(--s-2)` (was `--s-3`) |
| `.sec-lede` then content | first block after a `.sec-lede`: `margin-top: var(--s-3)` |
| `.careers .sec-tight`, `.careers .apply-grid` | `var(--section)` → `var(--head-gap)` |
| `.head-band` | `padding-block: var(--head-top) var(--s-5)` (was `--section` at the bottom) |
| `.gallery` gap | `var(--s-3)` both axes |
Everything else that reads `--section` shrinks with it. Expected: Home about 430 px shorter at 1280.

### 5.3 No-break
- CSS: `.btn, .nav a, .sub-btn, .filter span, .tour-seg span, .label, .tag, .phase-tag, .when, .pal-nm, .strip a, .colors-btn, .menu-dialog a { white-space: nowrap; }`
  plus `.nobr { white-space: nowrap; }`. At 200% zoom these labels are short enough (longest: "Request service", 9.5 rem).
- Build step (`tools/nobr.mjs`, run last in `build.mjs`): in `public/**/*.html`, inside text nodes only (never attributes,
  `<script>`, `<style>`, `<title>`, `<meta>`, JSON-LD), wrap these in `<span class="nobr">…</span>`:
  `Ground-up`, `ground-up`, `Build-out(s)`, `build-out(s)`, `Close-in`, `close-in`, `24/7`, `Phase \d`, `Ivyland, PA`,
  `Ivyland HQ`, `Strip center`, `pad building(s)`, `888-340-6900` (outside links that already nowrap), `13-month`.
  Same list applied in JS where text is set from data (`tour.json` titles, captions): a shared `nobrHTML()` is **not**
  needed; set `white-space: nowrap` on `.pp-text .label, [data-tp-kicker]` instead.
- **Never** use U+2011 (not in the font subset, 1.1).
- Check: `tools/check-site.mjs` gains a "split phrase" pass: for each listed phrase, `getClientRects().length > 1` on its
  span fails at 320, 390, 1280.

---

## 6. Brands (items 11-13)

### 6.1 Colour logo wall
- Assets (r2-amend, corrected): colour logos are in `downloads/logos/` (22 of 27, listed in `index.json` with source and
  licence). **Check each against the mark NMBOC shows before use.** From the index's source names, 8 of the 22 are the wrong
  brand or an old mark and must not ship:
  | Slug | File in index is | Action |
  |---|---|---|
  | burlington | Burlington Northern **Railroad** logo, 1970 | replace |
  | club-champion | AEK **Basketball Club** logo | replace |
  | metro-commercial | **Tehran Metro** logo | replace |
  | hallmark | Hallmark **Channel** logo | replace (the stores' crown mark) |
  | allied | Allied **Moving Services** logo | replace only if NMBOC's "Allied" is a different company (it is a landlord/client name per CONTEXT); confirm against nmboc.com's tile |
  | verizon | Verizon Wireless logo, 2000-2015 | replace with the current mark |
  | starbucks | Starbucks **Reserve** logo | replace with the main siren mark |
  | sierra | Sierra **former** logo | replace with the current mark |
  Usable as is (14): advance-auto-parts, federal-realty, five-below, homesense, marshalls, michaels, petco, tj-maxx,
  ulta-beauty, harbor-freight, homegoods, kimco-realty, chipotle, pretium.
  **13 to get** (the 8 above + the missing cava, paramount-realty, wilder, dds-discounts, ross-dress-for-less): in Chrome,
  from each brand's own site (header or press/brand page, one visit per site), saved to `downloads/logos/` and added to
  `index.json` with `source_url`. If Chrome gives no clean file, use the tile NMBOC itself shows on nmboc.com (file names in
  `tools/brands-list.json`; one request per 10 s, hard rule 9a). Never guess a mark.
  New `tools/brand-color.mjs`: SVG rasterised (or PNG/JPG trimmed), fit 320 × 120 with 8 px padding, flattened on white,
  written to `public/media/brands/color/<slug>.webp` (+ `@2x` 640 × 240). No recolouring, stretching or effects. Delete the
  mask files and `brand-masks.mjs` once all 27 colour files exist.
- Tile: every logo sits on a white tile in both themes (call 9). `:root { --logo-tile: #FFFFFF; }` (outside palette blocks,
  like `--on-photo`).
```css
.logos li { height: auto; }
.logo-btn { display: grid; place-items: center; width: 100%; height: 4.5rem; padding: .625rem 1rem; border: 1px solid var(--line); border-radius: 4px; background: var(--logo-tile); cursor: pointer; }
.logo-btn img { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; }
.logo-btn:hover { border-color: var(--text); }
.logo-btn:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
```
  Grid: 3 cols at 390, 4 at ≥640, 6 at ≥1100 (27 logos = 5 rows of 6 with 3 in the last; centre the last row with
  `justify-content: center` on a flex wrap instead of grid: `.logos { display:flex; flex-wrap:wrap; justify-content:center; gap: var(--s-2); } .logos li { flex: 0 0 calc((100% - 5 * var(--s-2)) / 6); }` and the 4 / 3 col equivalents).
  The area rule (`--ar`, `--boost`) is dropped; the tile height evens them out.
- Markup from `[[brands]]`: `<li><button type="button" class="logo-btn" data-brand="burlington" aria-haspopup="dialog" aria-label="Burlington: our work and their website"><img src="/media/brands/color/burlington.webp" srcset="… 2x" alt="" width="320" height="120" loading="lazy" decoding="async"></button></li>`.
  No JS: the button is inert-looking but harmless; add `html:not(.js) .logo-btn { cursor: default; }`.
  (r2-amend) A brand **with a program page** (6.4) renders as `<a class="logo-btn" href="/brands/<slug>.html" data-brand="<slug>">`
  instead of a button (crawlable; no JS goes to the page). JS intercepts a plain click (no modifier keys) and opens the
  viewer; Ctrl/Cmd-click and middle-click open the page as normal. Image `alt=""` stays, the `aria-label` names the target.

### 6.2 Brand viewer (`js/brand-viewer.js`, one `<dialog class="bv">` per page, built on first open)
| Part | Spec |
|---|---|
| Data | `brands.json` gains `url` (brand's official home page; fetcher checks each one resolves, 1 request per site, fact-checker confirms). `jobs.json` gains `brand` (slug) and `kind`, `month`, `post` only from rows marked CONFIRMED in `docs/research/recent-work-2.md`. |
| Top | Logo tile (160 × 60) · h2 brand name · close button (48 px, "Close", x mask). |
| Body | "Our work for {Brand}" mono label, then a grid of that brand's job cards (2 cols at 390, 3 at ≥820): hover-class photo (4:3), h3 job name (8.5), mono line `{Month YYYY} · {n} photos`. Card → job page (`/projects/<slug>.html`). Secondary "View photos" button opens the existing photo viewer (`viewer.js`) for that job. |
| Empty | Brand with no confirmed jobs: `.pg-empty` "No job photos for {Brand} on this site yet." (writer confirms). |
| Foot | `<a class="btn btn-2" href="{url}" target="_blank" rel="noopener noreferrer">Visit {Brand}'s site<span class="vh"> (opens in a new tab)</span></a>` (`noreferrer` too: the preview URL never shows in a client's logs). |
| Behaviour | `showModal()`; focus to the h2 (`tabindex="-1"`); Esc / Close / backdrop click close; focus returns to the logo; `html.pv-open` scroll lock (reuse). Fade 150 ms, none under reduce. URL unchanged (no `?brand=`). |
| Escaping | Every string set with `textContent`; `url` must match `^https://` or the link is not rendered. Test: `tests/brand-viewer.test.mjs` (bad URL dropped, name escaped). |
| Size | `width: min(56rem, 100% - 2 * var(--gutter)); max-height: 90dvh; overflow-y: auto;` `--surface`, 1px `--line`, radius 6px, backdrop `--band` 80%. |

The viewer's top row gains (r2-amend) an `arrow-link` "Open the {Brand} page" when the brand has a program page.

### 6.3 About "Who we work for"
Replace `ul.names` with `[[brands]]`: the same wall and viewer as Home. Keep the h2 and the `sec-lede`.

### 6.4 Brand program pages (r2-amend; A F Alber's per-program pages, facts we have only)
`/brands/<slug>.html`, generated by `tools/brand-pages.mjs` (run after `job-pages.mjs`), template `src/templates/brand.html`.
**Only for brands with at least 1 CONFIRMED job** (jobs.json `brand`); others get no page (thin pages hurt, research Part 3).
Today that is about 6 brands (Burlington, Ross, Sierra, HomeGoods and the rest confirmed in `recent-work-2.md`).

| # | Section | Content (every value computed from jobs.json / brands.json / news.json; nothing typed by hand) |
|---|---|---|
| 1 | Breadcrumb | Home › Projects › {Brand} |
| 2 | Head (`head-split`) | Left: mono label "Client", h1 `Our work for {Brand}`, one line (writer, from NMBOC's own posts only). Right: logo tile 320 × 120 + `Visit {Brand}'s site` (`rel="noopener noreferrer"`, new tab, vh note). |
| 3 | Facts (`dl.facts`, 3 items max) | `Jobs on this site` = count of confirmed jobs · `States` = distinct states, e.g. "NJ, NY" · `Posted` = year range of the post dates, e.g. "2026" or "2025-2026". **Never** store counts, "since" years, square feet, durations or contract values (A F Alber shows these; NMBOC has no source). Label the row `Jobs on this site`, not "Stores", so it never reads as a total. |
| 4 | Job table | Same component as the Job log (7.7), filtered to this brand. |
| 5 | Photos | All job photos of the brand, grid 2 / 3 / 4 cols, hover class, each captioned `{Brand}, {Town}, {ST}` in mono; `alt` = media alt (descriptive) and the caption carries the brand + town (A F Alber's "name the photo"). Click opens the photo viewer. |
| 6 | From our posts | Up to 3 quotes (≤ 20 words each) from that brand's job posts, each with date + "See the post". Only if a caption names the brand. |
| 7 | Other clients | Up to 6 other brand tiles that have pages (logo wall component). |
| 8 | Closer | next-step pair: Request a bid / Request service. |
Title `Our work for {Brand}: {n} retail jobs in {states} | NMBOC` (≤ 60; drop the states if too long). Description template:
`Photos and dates from NMBOC's {Brand} jobs in {towns}, from our own project posts.` JSON-LD: BreadcrumbList + the `#org`
reference only (no Review, no endorsement wording). Copy never says "partner" or "trusted by" (research W4: implied
endorsement); the Home h2 "Trusted by leading brands" is the owner's and stays, flagged for NMBOC sign-off before anything public.

---

## 7. Pages

### 7.1 Home
| # | Section | Spec |
|---|---|---|
| 1 | Stage | Ivyland HQ model first (8.2). Poster rules 4.6. Picker = 4 compact buttons (8.3). |
| 2 | Phases | As now (stepper, panel loop slideshow). Picking a phase while HQ is shown switches to Anchor store (call 4). |
| 3 | Three ways | Thumbs become hover slideshows (4.2). Thumb 12rem → 14rem at ≥820. |
| 4 | Facts band | As now. |
| 5 | Trusted by leading brands | Colour wall + viewer (6.1, 6.2). |
| 6 | **News from NMBOC** (new, item 24, `tint`) | h2 "News from NMBOC" (writer may change), `sec-lede` one line. 3 latest items from `data/news.json` as cards in a row (1 col at 390, 3 at ≥820). Card: mono date + type tag (`Project`, `Event`, `Team`, `Holiday`, `Hiring`), h3 title, one line, link "See the post" (external, `rel="noopener noreferrer"`, vh "(opens in a new tab)") or, for `Project` items, the job page. A Project card shows the job's photo (4:3, hover class); others show a 4:3 `--bg2` panel with the NMBOC mark at 15% (no invented photo). Below: `arrow-link` "All news" → `/news.html`. |
| 7 | Careers teaser | As now (loop). |
| 7b | **Job log** (r2-amend) | After "Three ways": h2 "Job log", the 7.7 table, latest **6** rows, then `arrow-link` "See every job" → `/projects.html#job-log`. |
| 8 | **What do you need today?** (item 21) | (r2-amend) **Self-triage chips first** (Lessen's "Start here", without its software framing): mono label "Start here", then a wrapping row of link chips, then the cards below. Chips (writer confirms words; targets fixed): `Store emergency right now` → `tel:+18883406900` · `Something is broken` → `/request-service.html#form` · `Plan a remodel or build-out` → `/request-a-bid.html#form` · `New store or pad building` → `/commercial-construction.html` · `Maintenance for many stores` → `/facility-maintenance.html` · `Looking for work` → `/careers.html#apply`. Prefill `?issue=` only with an id already in the COPY hotspot map; never a new query param. Chip CSS: `display:inline-flex; align-items:center; min-height:48px; padding:0 1rem; border:1px solid var(--band-line); border-radius:4px; color:var(--band-text); font:600 .9375rem/1.2 var(--font-body); text-decoration:none; white-space:nowrap;` hover `background: color-mix(in srgb, var(--band-text) 10%, var(--band))`; the emergency chip adds `border-left: 3px solid var(--band-accent)`. Row: `display:flex; flex-wrap:wrap; gap: var(--s-1); margin: var(--s-2) 0 var(--s-4)`. Then: Band stays. Three cards in a row at ≥820 (stacked at 390): each `1px var(--band-line)` border, radius 4px, padding `var(--s-4)`; top: 16:9 hover slideshow (service: maintenance P7 bank; bid: build-out P5 bank; apply: people-at-work bank); then h3 (`Something needs fixing` / `Planning a project` / `Looking for work`); one line from existing COPY (service: "Emergency line answered 24/7."; bid: "Remodels, build-outs and new stores for national brands."; apply: "Applying takes about 2 minutes on a phone."); then the button (full width in the card). Under the cards: the phone line (as now). Writer confirms the lines. |

`data/news.json`: `[{ "date": "2026-11-30", "type": "event", "title": "…", "text": "…", "url": "https://www.instagram.com/nmboc_/p/…/", "job": null }]`.
Rendered at build time by a `[[news n=3]]` marker (fill-photos.mjs), escaped. Source: `docs/research/news-posts.md`,
fact-checked. Birthdays: "Team birthdays" with no names (call 6). Only `https` URLs on `instagram.com`, `linkedin.com`, `facebook.com`.

### 7.2 News page (`news.html`, new, footer "Pages" column + Home link)
Head plain (h1 "News", lede). Month groups (h2 = "November 2026", mono). Rows: date · tag · h3 · line · link. Newest first.
Empty state `.pg-empty`. No JSON-LD beyond BreadcrumbList (9.3).

### 7.3 About
| # | Section | Spec |
|---|---|---|
| 1 | Head band | As now. |
| 2 | Statement + facts | ≥820: 3fr text (statement, lede, facts) \| 2fr loop slideshow 4:5 (finished stores, P6 bank). 390: photo after the facts. |
| 3 | Leadership team | 4 cols ≥1100, 2 cols ≥640, 1 col below. Card: **stand-in** 4:5 frame (`--bg2`, mark tiled at 15% `--accent`, initials centred in display 600 `--step-3` `--muted`, caption mono "Photo to come"), h3 name, mono label title, one line. Call 14. |
| 4 | Who we work for | 6.3. |
| 5 | Retail we serve | Type-led list (below). |
| 5b | **Safety** (r2-amend, lead ruling) | h2 "Safety", one line (writer; no claims). Then a 3-col grid (1 col at 390) of **stand-in cards**, one per slot: `Safety record (EMR)`, `Certifications`, `Crew training`. Card: `--bg2`, `1px dashed var(--field)`, radius 4px, padding `var(--s-3)`; mono label = slot name; h3-size text **"To confirm with NMBOC"** in `--muted`; one line saying what goes there (e.g. "Experience modification rate from the insurer's letter"). **No numbers, no badges, no logos** until NMBOC supplies the paperwork (research Part 3). Add the same three items to `features.html` "Facts to confirm with NMBOC". |
| 6 | Where we work | As now, plus under the map: `arrow-link` "See our headquarters in 3D" → `/tour.html?building=D`. (r2-amend) Under the nationwide line, a **"Where we build" table** (A F Alber's Areas table), built from jobs.json only: columns `State` (link to its state page, 9.7) · `Jobs on this site` · `Towns`. Today: NJ 5 (Howell, Parsippany, Somers Point, Brick, Ocean City) · NY 4 (Sunnyside, Buffalo, Cheektowaga, Lake Grove) · MD 2 (Columbia, Montgomery Village) · PA 2 (Bridgeville). Rows sorted by count, then name. `<caption>`: "Jobs with photos on this site, not a full count. We work nationwide." Same table CSS as 7.7. |
| 7 | Where to meet us, line-end | As now. |

**Retail we serve** (item 19):
```css
.serve { display: grid; grid-template-columns: minmax(0, 1fr); column-gap: var(--s-5); counter-reset: serve; margin-top: var(--s-3); }
@media (min-width: 820px) { .serve { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .serve { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.serve li { counter-increment: serve; display: grid; gap: var(--s-1); padding: var(--s-3) 0 var(--s-4); border-top: 1px solid var(--line); }
.serve li::before { content: counter(serve, decimal-leading-zero); font: 500 var(--label)/1 var(--font-mono); letter-spacing: .04em; color: var(--muted); }
.serve span { font: 620 var(--step-2)/1.1 var(--font-display); font-stretch: 88%; letter-spacing: -.015em; text-wrap: balance; }
```
Markup: `<ol class="serve"><li><span>Big box retail</span></li>…</ol>` (same 6 terms; no new claims).

### 7.4 Careers
| # | Section | Spec |
|---|---|---|
| 1 | Top image (item 20) | **390:** first thing in `<main>`: loop slideshow 16:10, full `.wrap` width, then h1. **≥820-1099:** 21:9 above h1. **≥1100:** right column 2fr spanning h1 → ledger, 4:3 (existing `.head-photo` grid), loop. Bank (people at work): `team-field-measure, build-shelving-install, maint-cabinet-repair, build-ceiling-work, maint-stair-rail`. Remove `.head-photo { display:none }` below 820. `first` on slide 1 (LCP). |
| 2 | Open roles, Why work here | As now; spacing 5.2. |
| 3 | Apply grid | Form 3fr \| aside 2fr. Aside = sticky block: loop slideshow 4:5 (bank: `maint-stair-rail, maint-restroom-repair, build-shelving-install, maint-window-glass, build-ceiling-work`; must not share a current photo with the top image, existing no-repeat rule) **then a text block under it**: `--bg2` panel, 2px `--accent` top, padding `var(--s-3)`: mono label "Before you apply", 3 lines (from existing COPY): "Applying takes about 2 minutes on a phone." / "We don't ask for your Social Security number, date of birth or pay history." / "Questions: employment@nmboc.com" (mailto). Sticky: `.apply-aside { position: sticky; top: calc(72px + var(--s-4)); }` at ≥820 (header is 72 px after the strip scrolls). 390: aside after the form, not sticky. |
| 4 | FAQ | As now. |

### 7.5 Projects
- Filters: call 1. Recommended build: `All · Build-outs · Ground-up · Maintenance` (radios, value `all|buildout|groundup|maintenance`),
  filtering by the **job's `kind`**, not the photo category. Each card gets a status tag: `Finished` (job has a phase-6
  photo) or `In progress`, mono label top-left of the caption. `?type=completed` and `?type=construction` map to `all` and
  `groundup` (old links keep working). Update `TYPES`, `typeFromQuery`, the tests.
- Labels nowrap (5.3), filter wraps as whole pills.
- Cards: hover class, 2.5 s (4.1). Card click per call 3 (recommended: image → viewer, h3 title link → job page).
- Recent work band: section 7.6.

### 7.6 Recent work naming (item 23)
| Field | Format | Example (from recent-work-2.md, CONFIRMED rows only) |
|---|---|---|
| h3 | `{Brand}, {Town}, {ST}` when NMBOC's own post names the brand; else `{storeType}, {Town}, {ST}` | "Burlington, Columbia, MD" |
| Sub-line | `{Kind} · {Status}`: kind only if the caption states it (else "Store project"); status `Under construction` / `Open` / `Kickoff` from the caption | "Store project · Under construction" |
| Date | mono label `Nov 2026` | |
| Quote | ≤ 20 words from the caption, in quotes, with "From our post" link | "Work is moving along at our Burlington project in Columbia, MD." |
| Links | job page · "See the post" (external) · "Phase N in 3D" | |
Town comes from jobs.json, never from a caption with a typo (recent-work-2 notes "Montgomery Village, PA" in a caption: use MD).
Max 6 rows. The fact-checker signs off each row against the post before build.
(r2-amend) On Projects the Recent work band becomes the full Job log (7.7, `id="job-log"`, every job); the naming above
feeds its Client and Town cells. The quote moves to the job page.

### 7.7 Job log table (r2-amend; A F Alber's dated table)
A F Alber heads theirs "Built since 2024". NMBOC's confirmed post dates are all 2026, so a "since" heading would undersell;
the h2 is **"Job log"** with the line "Dated from our own project posts, newest first." Generated at build (`[[joblog n=6]]`
marker in fill-photos.mjs; `n` omitted = all), escaped.
| Column | Value | Example |
|---|---|---|
| Date | post month, `<time datetime="2026-11">Nov 2026</time>`, mono | Nov 2026 |
| Client | brand (links to its page, 6.4) where confirmed, else store type | Burlington |
| Town | `{Town}, {ST}` | Columbia, MD |
| Work | kind if the caption states it, else "Store project" | Store project |
| Status | `In construction` / `Open` / `Kickoff`, from the caption; mono label | In construction |
| Job | `arrow-link` "Photos" → job page | |
```css
.joblog { width: 100%; border-collapse: collapse; margin-top: var(--s-3); font-variant-numeric: tabular-nums lining-nums; }
.joblog caption { caption-side: bottom; text-align: left; padding-top: var(--s-2); color: var(--muted); font-size: var(--step--1); }
.joblog th { text-align: left; font: 500 var(--label)/1.3 var(--font-mono); letter-spacing: .04em; text-transform: uppercase; color: var(--muted); padding: 0 var(--s-3) var(--s-1) 0; border-bottom: 2px solid var(--text); }
.joblog td { padding: var(--s-2) var(--s-3) var(--s-2) 0; border-bottom: 1px solid var(--line); vertical-align: baseline; }
.joblog td:first-child { font: 500 var(--label)/1.3 var(--font-mono); white-space: nowrap; }
@media (max-width: 639px) {   /* stacked rows: each cell labelled */
  .joblog thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .joblog tr { display: grid; grid-template-columns: 1fr auto; gap: 2px var(--s-2); padding: var(--s-2) 0; border-bottom: 1px solid var(--line); }
  .joblog td { display: block; padding: 0; border: 0; }
  .joblog td:nth-child(2) { grid-column: 1; font-weight: 600; } .joblog td:nth-child(3), .joblog td:nth-child(4) { grid-column: 1; }
  .joblog td:first-child, .joblog td:nth-child(5), .joblog td:last-child { grid-column: 2; text-align: right; } }
```
`<table class="joblog">` with real `<thead>`/`<th scope="col">`; caption "Jobs with photos on this site." The same component
serves Home (6 rows), Projects (all), brand pages (6.4) and state pages (9.7).

---

## 8. 3D (items 14-17)

### 8.1 Building D, "Ivyland HQ" (stylized; `js/tour/buildings/hq.js`, same module shape as `pad.js`)
| Part | Geometry (metres; generic, **not** measured or traced from any map) |
|---|---|
| Main hall | box 64 × 40 × 8.5; flat roof; parapet 0.6 high, 0.3 thick |
| Front wing | box 30 × 10 × 5.5 on the long side, offset to the left third; flat roof |
| Glass | one continuous ribbon, 0.9 m tall at 2.2 m height, wraps the wing's front and sides; no mullions |
| Roof | 3 boxes 2.4 × 1.6 × 1.2 on the hall's centre line, 12 m apart |
| Lot | asphalt 70 × 26 in front; stripes 0.12 wide every 2.8 m, two rows, nothing else painted |
| Ground | lawn plane 140 × 110 (`--tour-ground`); 10 trees (icosahedron r 2.2 on a 1.6 m trunk) in a regular row along the lot's long edges, 7 m apart |
| **Never** | doors, loading docks, fences, gates, cameras, signs, text, logo, address, real orientation (yaw the model 20° off any axis), neighbouring buildings, roads, the real lot shape or parking count, roof equipment layout |
- Phases: none. HQ shows "as built" only (call 12). With HQ selected, the stepper is hidden and a one-line note shows in its
  place: "Our headquarters in Ivyland, PA. A stylized model, not a plan of the building." (writer confirms). No hotspots.
- tour.json: add `{ "id": "D", "name": "Ivyland HQ", "phases": {} }`; `?building=D` opens it. Picker order: Ivyland HQ, Anchor, Strip center, Pad.

### 8.2 Home first view
Building D. Camera: azimuth 35° (front-right), elevation 24°, distance = bounding radius × 1.35, model centred in the area right
of the headline panel (existing `stageShift`). Auto-rotate one turn per 60 s (≥40 s rule), Pause button as now, none under
reduce. The phases section below drives Anchor store (call 4): the first stepper press loads Anchor at that phase.

### 8.3 Building-type buttons (Home toolbar and Tour head)
Segmented radios, 4 cells. Each: min-height 48, `padding: 0 .75rem`, 0.875rem 600, nowrap, a 16 px outline glyph before the
text (inline SVG, `aria-hidden`, stroke 1.5): HQ = long box + low front box; Anchor = wide box with a taller centre bay;
Strip center = three joined boxes; Pad = small box. Labels: `Ivyland HQ`, `Anchor`, `Strip center`, `Pad` (full names stay in
the `aria-label`s: "Anchor store", "Strip-center store", "Pad building"). Legend: mono label "Building".
390: 2 × 2 grid, cells 50% wide. ≥640: one row.

### 8.4 Tour page full width (item 16)
| Width | Layout |
|---|---|
| ≥1100 | `.tour-layout` leaves `.wrap`: `width: 100%; padding-inline: var(--gutter);` grid `minmax(0, 1fr) clamp(20rem, 24vw, 27rem)`, gap `var(--s-4)`. Canvas height `clamp(32rem, 100svh - 72px - 9rem, 56rem)`. Head (`.head-tour`) also full width: h1 + lede left, picker right, one row. Stepper and toolbar span the canvas column only. Panel sticky `top: calc(72px + var(--s-3))`. |
| 700-1099 | Full width (gutter only); canvas 16:10; panel under it in 2 columns (text \| photo). |
| <700 | As now (4:5 canvas, stacked). |
The Seven phases band and Project models (8.6) stay in `.wrap`.

### 8.5 Visual polish (stage.js; one canvas rule unchanged)
| Item | Value |
|---|---|
| Materials | walls, roof, concrete → `MeshStandardMaterial` roughness .85, metalness 0; glass roughness .15, metalness .1; steel roughness .45, metalness .6 |
| Environment | `RoomEnvironment` + `PMREMGenerator` (self-host `vendor/addons/environments/RoomEnvironment.js` from the same three.js version), `scene.environmentIntensity = .35` |
| Sun | light theme: elevation 32°, azimuth 225°, `#FFF4E5`, intensity 2.6; dark theme ("dusk"): `#C9D6EA`, 0.9, hemi 1.2 |
| Dark-theme glow | glass `emissive = --tour-accent`, `emissiveIntensity .35` (lit windows); light theme 0 |
| Shadows | `PCFSoftShadowMap`, map 2048 at ≥820, 1024 below; keep the baked contact shadow |
| Ground | keep the plane; fog near = maxD × 1.1, far × 3.2 (as now) so the edge fades into `--tour-sky` |
| Sky | flat `--tour-sky` (no gradient; matches the loading frame, 4.6) |
| Edges | keep `--tour-line` edges at .4 / .5 |
| Budget | 60 fps on a mid phone; if `renderer.info.render.frame` time > 20 ms over 60 frames, drop to shadow map 1024 and pixel ratio 1 |

### 8.6 Project models placeholders (item 17, Tour page, after the stage)
Section "Project models" (h2; writer confirms) with one line: "3D models of our real jobs are coming. Until then, each job
opens the model of its store type." Grid 2 / 3 / 4 cols. Card: 4:3 frame with a **line still** of its store type
(`media/model-line-{a,b,c}-{480,960}.webp`: rendered from `tour-dev.html` with fills off and `--tour-line` edges only, on
`--bg2`), mono chip "Model to come" top-left on a `--surface` solid panel, h3 job name (7.6), mono line store type · town,
button `.btn-2` "Open the {store type} model" → sets the picker to that building and scrolls the stage into view
(`scrollIntoView({block:'start'})`, `behavior:'smooth'` only when motion is allowed). One card per job in jobs.json.

---

## 9. Search (item 18)

**Hard rule:** the public GitHub Pages preview stays `noindex` (D17). Everything below lives in the **source** and is stripped
or overridden by `build-pages.mjs` (9.6).

### 9.1 Structure: one page per job (chosen)
`/projects/<slug>.html`, slug = `{brand}-{town}-{st}` (e.g. `burlington-columbia-md`), else the jobs.json `id`.
**Why job pages, not a page per news post:** each job has 3-14 real photos, a town and a store type: unique, evergreen,
image-rich content that can rank for "{brand} {town}" and "retail build-out {state}" and in Google Images. News posts are
mostly one-line captions (birthdays, holidays) that would be thin pages. News stays one list page (7.2) linking out.
Generator: `tools/job-pages.mjs` (run after `fill-photos.mjs` in `build.mjs`), template `src/templates/job.html`.

Job page: breadcrumb (Home › Projects › {name}) · h1 {name} · mono line `{storeType} · {Town}, {ST} · {Month YYYY}` ·
caption quote with "From our post" link · photos grouped by phase (h2 "Phase N · {title}", grid, click opens the viewer) ·
"See a store like this in 3D" → `/tour.html?building={A|B|C}&phase={last phase}` · "More work" (3 cards: same brand, then same
state) · next-step pair (Request a bid / Request service).

### 9.2 Titles and descriptions (`<!--@ title -->` / `<!--@ desc -->`; ≤ 60 / 120-155 chars; brand once, at the end)
| Page | Title | Description |
|---|---|---|
| Home | Retail contractor for national brands \| NMBOC | as now |
| Retail build-outs | Retail build-outs and remodels for national brands \| NMBOC | Remodels and interior build-outs in open stores for national retail brands, planned around store hours. Ivyland, PA, working nationwide. |
| Retail construction | Ground-up retail construction and pad buildings \| NMBOC | New stores and pad buildings in shopping centers, built from the ground up for national brands and landlords, from site work to opening day. |
| Facility maintenance | 24/7 retail facility maintenance, nationwide \| NMBOC | Preventive maintenance programs and 24/7 emergency response for multi-site retail portfolios. Call 888-340-6900, answered day and night. |
| National accounts | National accounts for multi-site retail brands \| NMBOC | Build-outs, new stores and maintenance for multi-site retail brands across the United States, with one team and one point of contact. |
| Virtual tour | Virtual tour: a store from site work to opening \| NMBOC | Walk a 3D store through seven phases, from empty site to opening day and ongoing care, and see our Ivyland headquarters as a model. |
| Projects | Retail construction projects and job photos \| NMBOC | Photos from our retail jobs: build-outs, ground-up stores and maintenance for national brands in PA, NJ, NY, MD and beyond. |
| About | Family-owned retail contractor in Ivyland, PA \| NMBOC | Family-owned since 2001, NMBOC builds and maintains stores for national retail brands and landlords from Ivyland, PA. |
| Careers | Construction and maintenance jobs in PA, NJ, MD, DE \| NMBOC | Field and office jobs in retail construction and maintenance across PA, NJ, MD and DE. Apply in about 2 minutes on a phone. |
| Request service | Request retail facility service, 24/7 \| NMBOC | Report a store problem and request service. For emergencies call 888-340-6900, answered 24/7. |
| Request a bid | Request a bid for a retail project \| NMBOC | Tell us about your build-out, new store or maintenance program and we will prepare a bid. |
| News | News: projects, events and team updates \| NMBOC | Project updates, trade shows and team news from NMBOC in Ivyland, PA. |
| Job page | {Brand} {kind if stated, else "store project"}, {Town}, {ST} \| NMBOC | `{name}: {n} photos from {month} by NMBOC, {kind or "retail contractor"} for national brands.` (template; ≤155) |
| About this concept, Privacy, 404, tour-dev | robots `noindex` in source too | |
Facts in descriptions must already be in COPY.md or research (2001, 888-340-6900, states). Writer + fact-checker sign off.

### 9.3 JSON-LD (allowlist; must match visible text; only facts from the footer/About)
| Page | Nodes |
|---|---|
| Every page | `GeneralContractor` with `@id: "{ORIGIN}/#org"` (it is a LocalBusiness subtype, so it is also the HQ node): `name`, `alternateName` "NMBOC", `url`, `logo` (ImageObject: `/media/brand/nmboc-logo-blue.webp`, width, height), `telephone` "+1-888-340-6900", `email` sales@, `address` (PostalAddress, 1044 Pulinski Road, Ivyland, PA 18974, US), `foundingDate` "2001", `areaServed` {"@type":"Country","name":"United States"}, `sameAs` (4 socials). Full node on Home and About; other pages reference `{"@id":"{ORIGIN}/#org"}` only. No `geo`, hours, rating or `priceRange` (not public / not true). |
| Home | + `WebSite` (`@id #website`, `name`, `url`, `publisher` → #org). No SearchAction. |
| Every inner page | + `BreadcrumbList`. |
| Retail build-outs, Retail construction, Facility maintenance, National accounts | + `Service`: `serviceType` (page h1), `provider` → #org, `areaServed` United States, `url`. (No rich result; entity clarity only.) |
| Job page | + `Article`: `headline` {name}, `datePublished` (post date), `dateModified` (build date only if the page changed), `author` + `publisher` → #org, `mainEntityOfPage`, `image`: array of `ImageObject` (`contentUrl` 1600 webp, `width`, `height`, `caption` = alt, `creditText` "NMBOC", `copyrightNotice` "© NMBOC"), `contentLocation` {"@type":"Place","address":{"@type":"PostalAddress","addressLocality":town,"addressRegion":st,"addressCountry":"US"}}. |
| Careers | none extra (JobPosting only when NMBOC's real postings with pay back each role). |
| News | BreadcrumbList only (items live off-site). |
`ORIGIN` = one constant in `build.mjs` (`https://www.nmboc.com`), used for canonical, og:url, JSON-LD and sitemap.

**GeneralContractor, exact (r2-amend; A F Alber's filled-in set, minus anything we cannot source).** One data file,
`data/org.json`, feeds this node, the footer and About, so they cannot drift (research W7):
```json
{ "@context": "https://schema.org", "@type": "GeneralContractor", "@id": "{ORIGIN}/#org",
  "name": "National Maintenance & Build Out Company", "legalName": "National Maintenance & Build Out Company, LLC", "alternateName": "NMBOC",
  "url": "{ORIGIN}/", "logo": { "@type": "ImageObject", "url": "{ORIGIN}/media/brand/nmboc-logo-blue.webp", "width": 640, "height": 351 },
  "image": "{ORIGIN}/media/facility-nmboc-building-1600.webp",
  "description": "{Home meta description, verbatim}",
  "telephone": "+1-888-340-6900", "email": "sales@nmboc.com", "foundingDate": "2001",
  "address": { "@type": "PostalAddress", "streetAddress": "1044 Pulinski Road", "addressLocality": "Ivyland", "addressRegion": "PA", "postalCode": "18974", "addressCountry": "US" },
  "hasMap": "https://www.google.com/maps/search/?api=1&query=1044+Pulinski+Road+Ivyland+PA+18974",
  "areaServed": { "@type": "Country", "name": "United States" },
  "knowsAbout": ["Retail build-outs", "Ground-up retail construction", "Retail facility maintenance"],
  "contactPoint": [
    { "@type": "ContactPoint", "contactType": "emergency service", "telephone": "+1-888-340-6900", "areaServed": "US",
      "hoursAvailable": { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "00:00", "closes": "23:59" } },
    { "@type": "ContactPoint", "contactType": "sales", "email": "sales@nmboc.com" },
    { "@type": "ContactPoint", "contactType": "customer service", "email": "service@nmboc.com" } ],
  "sameAs": ["{the 4 social URLs in the footer}"] }
```
Left out on purpose: `geo` (no confirmed coordinates), `openingHoursSpecification` for the office (hours not public),
`priceRange`, `aggregateRating`, `numberOfEmployees`, `hasCertification` (until the Safety stand-ins are confirmed, 7.3).
Each `knowsAbout` term must appear as visible text on the page.

**BreadcrumbList, exact** (every page except Home; names = the visible breadcrumb text; last item has no `item`):
```json
{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
  { "@type": "ListItem", "position": 1, "name": "Home", "item": "{ORIGIN}/" },
  { "@type": "ListItem", "position": 2, "name": "Projects", "item": "{ORIGIN}/projects.html" },
  { "@type": "ListItem", "position": 3, "name": "Burlington, Columbia, MD" } ] }
```
Trails: service pages Home › Services › {page}; job pages Home › Projects › {job}; brand pages Home › Projects › {Brand};
state pages Home › Where we build › {State}; others Home › {page}. Visible breadcrumb: `<nav aria-label="Breadcrumb"><ol>`,
mono label size, separator = a 10 px chevron CSS mask (path `M9 5l7 7-7 7`, same recipe as 1.5; no typed `›`), last item `aria-current="page"`.
JSON-LD is written with `JSON.stringify` and `</` escaped as `<\/`.

### 9.4 Head tags (head.html)
`<meta name="robots" content="{{robots}}">` (default `index, follow, max-image-preview:large`); canonical `{ORIGIN}/{path}`;
`og:type` (website / article), `og:title`, `og:description`, `og:url`, `og:image` (1600 webp of the page's first photo; Home:
the HQ model still), `twitter:card` "summary_large_image".

### 9.5 Sitemap, robots, links
- `public/sitemap.xml` (generated in `build.mjs`): every indexable page + job pages, `<lastmod>` = last git commit date of
  the page's source file (never the build time), `<image:image><image:loc>` for each job photo (1600). `public/robots.txt`:
  `User-agent: *` / `Allow: /` / `Sitemap: {ORIGIN}/sitemap.xml`.
- Internal links (plain `<a href>`): Projects card titles → job pages; job page → its service page (by `kind`), its tour
  building/phase, 3 more jobs, Projects; service pages → "Recent jobs" row (3 latest jobs of that kind); brand viewer → job
  pages; Home News + Recent work → job pages; About "See our headquarters in 3D" → tour; footer "Pages" adds News and Projects.
  Anchor text = the job or page name, never "click here".
- Image alt stays from media.json/jobs (descriptive). Content images stay real `<img>`.

### 9.6 `build-pages.mjs` must strip or override for the preview
| Item | Action |
|---|---|
| `<meta name="robots">` | **replace** content with `noindex` on every page (today it only adds when missing; the source now says `index`) |
| `<script type="application/ld+json">` | remove (as now) |
| `<link rel="canonical">` | remove |
| `og:*`, `twitter:*` metas | remove (no NMBOC photos in link previews) |
| `sitemap.xml` | do not copy |
| `robots.txt` | write the current `Disallow: /` file (note: a robots.txt under a project path is ignored by crawlers; `noindex` is the guard) |
| Job, brand (6.4), state (9.7) pages, news.html | copied, noindexed like every page (r2-amend) |
Test `tests/pages-preview.test.mjs`: run the build into a temp dir; for every `.html` assert robots = `noindex`, 0 ld+json, 0
canonical, 0 `og:`; assert no `sitemap.xml`. Fails the publish step if any assertion fails.

### 9.7 State pages (r2-amend, lead ruling)
`/where-we-build/<state>.html` (`new-jersey`, `new-york`, `maryland`, `pennsylvania`), generated by `tools/state-pages.mjs`
from jobs.json. **Only for states with at least 2 real jobs**; the generator skips the rest and the About table (7.3) links
only states that have a page. No page for a state without jobs, no town pages, no "near me" variants (doorway pages).
| # | Section | Content |
|---|---|---|
| 1 | Breadcrumb | Home › Where we build › {State} |
| 2 | Head | h1 `Retail construction in {State}`; **unique intro line per state**, written by the writer from that state's jobs only (towns, brands named in posts, kinds of work), never a template with the name swapped; stored in `data/states.json` `{ "nj": { "name": "New Jersey", "intro": "…" } }`. The build fails if two intros match or one is missing. |
| 3 | Facts | `Jobs on this site` · `Towns` (count) · `Posted` (year range). No other numbers. |
| 4 | Job table | 7.7 filtered to the state, every row links to its job page. |
| 5 | Photos | one hover-class card per job (lead photo, caption `{Client}, {Town}`), → job page. |
| 6 | Links | "We work nationwide from Ivyland, PA" → About; the other state pages; Request a bid / Request service pair. |
Title `Retail construction jobs in {State} | NMBOC`; description: the intro line (≤155). JSON-LD: BreadcrumbList + `#org`
reference. Linked from About "Where we build", each job page ("More work in {State}"), the footer "Pages" column
(one "Where we build" link → About#where), and the sitemap.
Sitemap (9.5) also lists brand and state pages (r2-amend).

---

## 10. Ambiguous calls (Haiku jury: one ballot, 5 lenses, majority)

| # | Call | A | B | C | Rec |
|---|---|---|---|---|---|
| 1 | Projects filters ("Ground up" and "Completed" look the same) | All · Build-outs · Ground-up · Maintenance by job kind, plus a Finished / In progress tag on each card | Two filter rows: Work (Build-outs, Ground-up, Maintenance) and Stage (In progress, Finished) | Keep 5; Ground-up = new-store jobs in progress only, Completed = finished photos of any job | **A** (fewest controls, no overlap) |
| 2 | Brand names on recent work and job pages | Brand + town where NMBOC's own public post names the brand; else store type | Stay brand-neutral (D16) | Brand only on job pages; lists stay neutral | **A** (owner asked; NMBOC posted it publicly) |
| 3 | Projects card click | Card → job page; viewer only on the job page | Card → viewer; "Job page" link inside the viewer | Photo → viewer, h3 title link → job page | **C** (crawlable link + quick view) |
| 4 | Home stage vs phases | Opens on HQ; a phase press switches the model to Anchor store | Opens on HQ; phase section shows photos only, no model link | Opens on Anchor phase 6; HQ is just the 4th button | **A** (owner item 15, phases still work) |
| 5 | News spot | Home strip (3 latest) + `news.html` | `news.html` only, linked from footer and About | Home strip only | **A** |
| 6 | Birthday posts | "Team birthdays" with no names, link to the post | First names as NMBOC posted | Leave birthdays out | **A** (no staff names on a public preview) |
| 7 | Top strip at ≥1100 | Concept note merges into the band strip (scrolls away) | Keep the concept bar plus a slim strip | Drop the strip: call line in footer, Apply via Careers | **A** (−29 px, one bar) |
| 8 | Colors control | Header (strip ≥1100, main row <1100) | Second floating button above the theme button | Footer + About this concept only | **A** |
| 9 | Colour logos in dark theme | White tile behind every logo, both themes | No tile in light, tile in dark | Colour in light, muted masks in dark | **A** (one look, originals intact) |
| 10 | Slideshow controls on touch screens | Cluster always shown | Tap the photo to show the cluster for 4 s | Hidden; swipe only | **A** (B hides Pause, C fails WCAG 2.2.2) |
| 11 | Hovering a loop slideshow | Keeps playing; controls appear | Pauses while hovered (now) | Slows to 10 s while hovered | **A** (owner: "always playing"; Pause is one tap away) |
| 12 | HQ phases | As-built only; stepper hidden with a note | A simplified 7-phase build for HQ too | As-built, stepper shown but disabled | **A** (a build history of the HQ would be invented) |
| 13 | Leadership stand-ins | 4:5 frame, initials, "Photo to come" | No image slots; add a photo band to About instead | Neutral silhouette icons | **A** (clearly a placeholder, no fake people) |
| 14 | Careers top image on phones | Photo first, above h1 (16:10) | After the ledger | Hidden on phones (as now) | **A** (owner: image at the start of the page) |
| 15 | Hover-cycle on touch screens | Still (tap opens) | Auto-cycle when 50 % on screen | Cycle while touched | **A** (Projects has many images; owner said not always playing) |

---

## Done when
- Shots at 390 and 1280, light and dark, motion on and reduced, of Home, About, Careers, Projects, Tour, one job page:
  `node tools/check-site.mjs` green (overflow, contrast, ids, keyboard, split phrases), no photo before the Home model.
- `tests/` green, plus: pages-preview, brand-viewer, projects types (new `kind` filter), slides constants (6500 / 2500).
- Header: no wrap at 1100, 1280, 1600; 48 px targets; one popover at a time.
- Art director reviews against this file; the 5-lens jury rules section 10 before the coder starts calls that differ from Rec.

---

## Skipped (r2-amend)
Peer ideas left out on purpose (lead ruling, owner: "do whatever you think is best"):
- **Coverage map:** every job on file is in the Northeast (NJ, NY, MD, PA), so a map would undersell "nationwide"; the state table says it in text.
- **Video hero (MYCON):** the 3D model is the hero, and the motion rules (reduced motion, pause over 5 s) apply.
- **Gated case studies (Graycor, MYCON):** the story goes on the page as plain HTML, where search can read it.
- **"AI platform" framing (Lessen):** NMBOC sells crews and trucks; only Lessen's self-triage chips are borrowed (7.1).
- **One-word "Menu" on desktop (DPR):** a firm that wants to be found keeps visible nav labels, phone and request buttons.
- **Floating Request a bid button (A F Alber):** the theme button owns bottom-right (owner item 6); Request a bid stays in the header.
- Also not borrowed: hero stat strips with unconfirmed numbers, size/duration tables (no source), billing-transparency lines (no source), a vendors link (no page exists).

## W1 review notes (r2-amend; sections 1 and 5 are being built by W1, so not changed)
1. Research suggests U+2011 for "Ground-up"; section 1 rightly avoids it (not in either font subset). Keep `.nobr` (5.3).
2. Research: "no fluid type that grows past 1280". `--section` (max at about 1450 px) and `--step-0` still grow a little past
   1280. Optional: set `--section` max to `3.8rem` so it stops at 1280. Type steps already cap at 1280.
3. Research's compact padding target `clamp(2rem, 4vw, 3.5rem)` (56 px at 1280) is close to 5.1's 61 px; no change needed.
4. Two families (Instrument Sans + Plex Mono) meets the kit's "two at most"; Geist Mono (research shortlist A) is not needed.
5. Research: H1 weight ≥600 in dark mode; section 1 uses 640. No change.
