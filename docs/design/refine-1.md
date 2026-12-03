# Refine 1: Colors tab, text and format, photo slideshows, page transition

Designer, 2026-12-03. Owner's asks for this round: "make a colors tab to swap between colors", "refining the look of the text
and format of the website", and photo slots that become slideshows you can swipe. This file is the spec. The coder builds it
in `demo/src/pages`, `demo/src/partials`, `demo/public/css/site.css`, `demo/public/js/` and `demo/tools/fill-photos.mjs`.
Ready to use: `demo/public/css/palettes.css`, generated and contrast-checked by `docs/design/palettes/site-palettes.mjs`.

This round replaces three earlier rules. The boss should log them as one DECISIONS entry:
- D16 and DESIGN section 9 allowed the palette chooser only on `features.html`. The Colors tab now appears on every page.
- DESIGN section 7 banned autoplay carousels. Photo slideshows are now allowed, under the rules in section 4.
- DESIGN section 9 banned icon-only controls. The slideshow arrows are icon-only, with an `aria-label`, because the owner
  asked for them that way.

Shots used: Home, Retail build-outs, Careers and Tour at 1280 (dark) and 390 (light).

---

## 1. Colors tab

### 1.1 Placement (decided)
The trigger is a labelled **Colors** button in the sticky header. A popover-style panel opens from it.
- **≥1100 px:** the button sits in the utility row, right after the Light/Dark switch: `Apply for a job · THEME [Light|Dark] [Colors]`.
- **<1100 px:** the button sits in the main row, between the brand and **Menu**. The phone action bar is fixed to the bottom
  edge, so the two never touch. The panel opens below the header and stops above the action bar.
- **Why not a slim edge tab:** at 1280 the side gutter is only about 32 px, so a 48 px edge tab would cover content. On a
  phone it would sit over body text or crowd the action bar. The header stays on screen on every page, so a header button is
  just as easy to find and never covers anything.

### 1.2 Markup
In `partials/header.html`, inside `.util-right`, after `{{> theme-switch}}` (desktop instance):
```html
<button type="button" class="colors-btn colors-btn-d" data-colors-open aria-expanded="false" aria-controls="colors-panel"><span class="cur-sw" aria-hidden="true"><i></i><i></i><i></i></span><span class="colors-lbl">Colors</span></button>
```
In `.main-row`, just before the Menu button (phone instance, same markup but with class `colors-btn-m`):
```html
<button type="button" class="colors-btn colors-btn-m" data-colors-open aria-expanded="false" aria-controls="colors-panel"><span class="cur-sw" aria-hidden="true"><i></i><i></i><i></i></span><span class="colors-lbl">Colors</span></button>
```
CSS shows only one instance at a time, so screen readers never meet two. The panel is the last child of `<header class="site-head">`,
after the `<dialog>`. Put it in a new partial, `partials/colors.html`:
```html
<div class="colors-panel" id="colors-panel" hidden>
  <div class="colors-top"><h2 class="colors-h" id="colors-h">Colors</h2><button type="button" class="colors-close" data-colors-close>Close</button></div>
  <p class="colors-note">See the site in another color set. Light and Dark work with each one. Your pick is saved in this browser.</p>
  {{> colors-list}}
</div>
```
`partials/colors-list.html` (the 10 palettes in this order; `features.html` reuses this partial in place of `chooser.html`):
```html
<fieldset class="colors-list" data-colors-list><legend class="vh">Color set</legend>
<label class="pal-card"><input type="radio" name="pal" value="navy" checked><span class="pal-sw" data-pal="navy" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Harbor Navy</span><span class="pal-tag">Default</span></label>
<label class="pal-card"><input type="radio" name="pal" value="slate"><span class="pal-sw" data-pal="slate" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Slate &amp; Steel</span></label>
<label class="pal-card"><input type="radio" name="pal" value="spruce"><span class="pal-sw" data-pal="spruce" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Spruce</span></label>
<label class="pal-card"><input type="radio" name="pal" value="cyanotype"><span class="pal-sw" data-pal="cyanotype" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Cyanotype</span></label>
<label class="pal-card"><input type="radio" name="pal" value="teal"><span class="pal-sw" data-pal="teal" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Ivyland Teal</span></label>
<label class="pal-card"><input type="radio" name="pal" value="blueprint"><span class="pal-sw" data-pal="blueprint" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Blueprint</span></label>
<label class="pal-card"><input type="radio" name="pal" value="olive"><span class="pal-sw" data-pal="olive" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Work Olive</span></label>
<label class="pal-card"><input type="radio" name="pal" value="terracotta"><span class="pal-sw" data-pal="terracotta" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Limestone &amp; Terracotta</span></label>
<label class="pal-card"><input type="radio" name="pal" value="graphite"><span class="pal-sw" data-pal="graphite" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Graphite &amp; Signal</span></label>
<label class="pal-card"><input type="radio" name="pal" value="hivis"><span class="pal-sw" data-pal="hivis" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="pal-nm">Charcoal &amp; Hi-Vis</span></label>
</fieldset>
```
`head.html`: add `<link rel="stylesheet" href="/css/palettes.css">` right after `site.css`. It must load after `site.css`.

### 1.3 CSS (site.css, header section)
```css
.colors-btn { display: inline-flex; align-items: center; gap: .5rem; min-height: var(--tap); padding: 0 .75rem; border: 2px solid var(--field); border-radius: var(--radius); background: var(--surface); color: var(--text); font: 700 var(--step--1)/1 var(--font-body); letter-spacing: .08em; text-transform: uppercase; cursor: pointer; }
.colors-btn:hover { border-color: var(--text); }
.colors-btn[aria-expanded="true"] { border-color: var(--accent); box-shadow: inset 0 -3px 0 var(--accent); }
.cur-sw { display: inline-flex; }            /* live chips: always the palette in force */
.cur-sw i { width: 8px; height: 18px; border: 1px solid var(--field); }
.cur-sw i + i { margin-left: -1px; }
.cur-sw i:nth-child(1) { background: var(--bg); } .cur-sw i:nth-child(2) { background: var(--accent); } .cur-sw i:nth-child(3) { background: var(--band); }
.colors-btn-d { display: none; }
.colors-btn-m { margin-left: auto; margin-right: var(--s-1); }
@media (min-width: 1100px) { .colors-btn-d { display: inline-flex; } .colors-btn-m { display: none; } }
@media (max-width: 359px) { .colors-btn .cur-sw { display: none; } .colors-btn { padding: 0 .5rem; } }

.colors-panel { position: absolute; top: 100%; right: max(var(--gutter), calc((100% - var(--max)) / 2)); z-index: 41;
  width: min(34rem, 100% - 2 * var(--gutter)); max-height: calc(100dvh - var(--hdr, 9rem) - var(--bar-pad) - var(--s-3));
  overflow-y: auto; overscroll-behavior: contain; padding: var(--s-3); background: var(--surface); color: var(--text);
  border: 1px solid var(--line); border-top: 3px solid var(--accent); }
.colors-panel[hidden] { display: none; }
.colors-top { display: flex; align-items: center; justify-content: space-between; gap: var(--s-2); }
.colors-h { font: 700 var(--step-1)/1.2 var(--font-display); }
.colors-close { min-height: var(--tap); padding: 0 .75rem; border: 2px solid var(--field); border-radius: var(--radius); background: var(--surface); color: var(--text); font: 700 var(--step--1)/1 var(--font-body); cursor: pointer; }
.colors-note { margin-top: var(--s-1); color: var(--muted); max-width: 44ch; }
.colors-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(9.5rem, 100%), 1fr)); gap: var(--s-1) var(--s-2); margin: var(--s-3) 0 0; padding: 0; border: 0; min-width: 0; }
.pal-card { position: relative; display: grid; align-content: start; gap: .375rem; min-height: var(--tap); padding: .5rem 2rem .5rem .625rem; border: 2px solid var(--field); border-radius: var(--radius); background: var(--surface); color: var(--text); font-weight: 700; line-height: 1.25; cursor: pointer; }
.pal-card:hover { border-color: var(--text); }
.pal-card input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.pal-card:has(input:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.pal-card:has(input:checked)::after { content: ""; position: absolute; top: .7rem; right: .6rem; width: .8rem; height: .45rem; border-left: 3px solid var(--accent); border-bottom: 3px solid var(--accent); transform: rotate(-45deg); }   /* tick: selection is not shown by colour alone */
.pal-card:has(input:focus-visible) { outline: 3px solid var(--focus); outline-offset: 2px; }
.pal-sw { display: flex; height: 12px; }
.pal-sw i { flex: 1; border: 1px solid var(--field); }
.pal-sw i + i { margin-left: -1px; }
.pal-sw i:nth-child(1) { background: var(--sw1); } .pal-sw i:nth-child(2) { background: var(--sw2); } .pal-sw i:nth-child(3) { background: var(--sw3); } .pal-sw i:nth-child(4) { background: var(--sw4); }
.pal-tag { font: 700 var(--step--1)/1.3 var(--font-body); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
```
Layout: on a 390 px phone the list has 2 columns (5 rows of about 64 px) and fits under the header without scrolling. At
1280 it has 3 columns. Below 340 px it drops to 1 column and the panel scrolls inside itself. At 320 px, if the main row still
overflows, set `.brand-name { font-size: 1.35rem }` below 360 px (check `scrollWidth`).

Delete these from `site.css`: the `data-scheme="b"`/`"c"` blocks (lines ~9-12, 17-20, 25-28), the `.sw[data-sw]` chips and the
`.chooser*` rules. Slate and Spruce now live in `palettes.css` under the ids `slate` and `spruce`, with the same values plus
`--tour-*`. Delete `partials/chooser.html` too.

### 1.4 Behaviour (site.js, prefs.js, theme-init.js)
- `prefs.js`: `export const SCHEMES = ['slate','spruce','cyanotype','teal','blueprint','olive','terracotta','graphite','hivis'];`
  `export const cleanScheme = (v) => (SCHEMES.includes(v) ? v : '');` (`navy` and anything unknown give `''`, the default).
- `theme-init.js` (before first paint, no flash): after the theme lines, add
  `const s = localStorage.getItem('nmboc-scheme'); if (/^(slate|spruce|cyanotype|teal|blueprint|olive|terracotta|graphite|hivis)$/.test(s || '')) document.documentElement.dataset.scheme = s;`
  inside the same try. Update its comment, because the palette is now stored.
- `setScheme(v)`: `v = cleanScheme(v)`. Set `root.dataset.scheme = v` (or delete the attribute when `v` is empty). Then
  `writePref(localStorage, 'nmboc-scheme', v)`, set `checked` on every `[data-colors-list] input` whose value is `v || 'navy'`,
  and set both `meta[name=theme-color]` contents to `getComputedStyle(root).getPropertyValue('--bg').trim()`. When
  `document.startViewTransition` exists and reduced motion is off, wrap the change in it (a 200 ms root crossfade, see section 5).
- The 3D scene recolours by itself: `js/tour/theme.js` already watches `data-scheme` and `data-theme` on `<html>`. Every palette
  sets all 7 `--tour-*` values in light and dark. Do not touch `js/tour/`.
- Radios: `change` → `setScheme(input.value)`. Native radio keys apply: arrow keys move and pick, Tab leaves the group. The
  panel stays open, so the visitor can compare sets. On load, check the radio that matches the palette in force.
  Give each `[data-colors-list]` a unique `name` (`pal0`, `pal1`, the same way the old chooser did it).
- Open (either `[data-colors-open]` button): measure `--hdr` (`siteHead.getBoundingClientRect().bottom`) and set it on the
  panel. Then `panel.hidden = false`, set `aria-expanded="true"` on both buttons, and move focus to the checked radio.
- Close on any of these: the Close button, Esc, a click outside the panel and both buttons, focus leaving the panel and both
  buttons (`focusout` with `relatedTarget` outside, the same pattern as the Services panel), or the menu dialog opening.
  On close: `hidden = true`, `aria-expanded="false"`, and if focus was inside the panel, move it back to the visible trigger.
- When the panel opens, close the Services panel, and the reverse. Only one header popover is open at a time.
- Works with the Light/Dark switch: the theme and the palette are separate attributes. `palettes.css` has light, device-dark
  and switch-dark blocks for each palette, so every combination resolves.
- `features.html`: replace the old chooser with `{{> colors-list}}` in the big layout (3 columns at ≥820). Under each name,
  add the one-line note from the table below in `.pal-ln` (step-0, muted). Copy for that section: h2 **Try the color sets** ·
  "Harbor Navy is the color set for this site. Nine others are here to compare, each with a light and a dark theme. Your pick
  applies to every page and is saved in this browser. The Colors button in the header changes it too."
- `--signal` (Graphite & Signal and Charcoal & Hi-Vis only): in `site.css`, change `.numeral`, `.facts dd`, `main h2::before`
  and `.foot h2::before` to use `var(--signal, var(--accent))` wherever they now use `var(--accent)`. In every other palette,
  `--signal` is not defined and nothing changes.

### 1.5 Palettes (all in `palettes.css`; light and dark each pass AA)
| # | id (`data-scheme`) | Name | One-line note (features page) | Lowest text pair, light / dark |
|---|---|---|---|---|
| 1 | *(none; default)* | Harbor Navy | Deep navy on cool grey, close to the navy in the NMBOC logo | 5.96 / 7.25 |
| 2 | `slate` | Slate & Steel | Blue-grey steel on concrete grey, the quietest set | 5.87 / 7.02 |
| 3 | `spruce` | Spruce | Plan-room green on warm grey | 6.01 / 7.01 |
| 4 | `cyanotype` | Cyanotype | Blueprint-paper ink blue on pale blue-grey | 6.04 / 7.18 |
| 5 | `teal` | Ivyland Teal | Deep teal on cool stone grey | 6.01 / 7.00 |
| 6 | `blueprint` | Blueprint | A brighter working blue, close to the menu blue on nmboc.com | 5.18 / 6.65 |
| 7 | `olive` | Work Olive | Work-wear olive on light canvas grey | 6.01 / 7.03 |
| 8 | `terracotta` | Limestone & Terracotta | Warm limestone with a muted clay accent | 5.99 / 7.15 |
| 9 | `graphite` | Graphite & Signal | Near-black and grey, with one orange signal on numbers and rules | 5.97 / 7.08 |
| 10 | `hivis` | Charcoal & Hi-Vis | Charcoal buttons, with safety yellow on dark bands and phase numbers | 5.97 / 7.14 |

Checked in each palette: text, muted and accent on bg/surface/bg2; accent-ink on accent; error on surface/bg (4.5:1); focus
and field on bg/surface/bg2, and signal on bg/surface (3:1); band text, band muted (the 78% mix) and band accent on band;
band-accent-ink on band-accent (4.5:1). Fails: 0. Re-run with `node docs/design/palettes/site-palettes.mjs`. It rewrites the
CSS and exits 1 on any fail. Values come from `pal.mjs`/`pal2.mjs`, the sets the owner saw. Field, focus, error and the
tour colours are derived using Harbor Navy's roles. Slate and Spruce keep their exact `site.css` values.

---

## 2. Text and format (ranked; selectors and values exact)

| # | Page / selector | Now | New | Why |
|---|---|---|---|---|
| 1 | All · `h3` | `700 var(--step-1)/1.25` (22.4 px at 1280, the same size as `.lede`) | add `--step-h3: clamp(1.125rem, 1.05rem + .35vw, 1.25rem)` to `:root`; `h3 { font: 700 var(--step-h3)/1.3 var(--font-body); }` | h3 and lede are the same size now, so the levels blur. Careers role names, "Three ways" rows and tour h3s drop to 20 px |
| 2 | All · `.head .lede` | `max-width: 62ch; line-height: 1.5`, wraps unevenly | `max-width: 48ch; line-height: 1.45; text-wrap: balance;` (Home `.stage-text .lede` keeps its current rule) | 62ch at 22 px runs to about 760 px (Careers is one long line). 48ch gives 2 to 3 even lines |
| 3 | All · `h1` (page) | `line-height: 1.05`, no tracking | `letter-spacing: -.01em` on all h1 (Home already has it); h2 `letter-spacing: -.005em` | Barlow SC 700 looks loose at 56 px; this tightens it to match the Home h1 |
| 4 | Retail, Careers (any `.head-ledger`) · `dd` | DM Sans 700 at step-0, about the same weight as body | `.head-ledger dd { font: 700 var(--step-1)/1.2 var(--font-display); letter-spacing: .01em; margin-top: .125rem; } .head-ledger dd a { font: 700 var(--step-0)/1.4 var(--font-body); }` | the head facts read as the page's spec sheet, so they take the display face. The email stays in the body face |
| 5 | Retail, Careers · `.head-ledger dl` at 390 | 1 fact per row (Careers: 4 rows, about 260 px tall) | `grid-template-columns: repeat(auto-fit, minmax(min(9.5rem, 100%), 1fr)); gap: var(--s-3) var(--s-4);` and `.head-ledger dl > div:has(a[href^="mailto:"]) { grid-column: 1 / -1; }` | 2 per row on phones halves the height and brings the first section into the first screen. The email gets its own row and does not break |
| 6 | Retail, Commercial, Maintenance · `.rs` (content sections) | `border-top: 2px solid var(--text)` **plus** the h2 dimension rule **plus** the h2 | `.rs { border-top: 1px solid var(--line); padding-block: var(--s-5) var(--s-4); }` | three stacked markers per section is too heavy. The dimension rule stays as the one signature mark and the line turns quiet |
| 7 | All · gap from the page head to the first section | `.head` bottom `--s-4` + `.sec` top `--section` (about 132 px at 1280) | `main > .head + .sec, main > .head-split + .sec, main > .head-ledger + .sec { padding-top: calc(var(--section) * .66); }` (keep the Careers `.sec-tight` rule as it is) | the gap from head to first section is wider than any gap between sections. It should be a step smaller |
| 8 | Tour · `.pi-list` (Seven phases) at ≥1100 | 7 columns, about 150 px each: 17-character lines, 8 lines of 14 px muted text | `@media (min-width:1100px) { .pi-list { grid-template-columns: repeat(4, minmax(0,1fr)); row-gap: var(--s-4); } } @media (min-width:1500px) { .pi-list { grid-template-columns: repeat(7, minmax(0,1fr)); } }` and `.pi-list .pi-line { font-size: var(--step-0); line-height: 1.5; }` | that is the column too narrow to read, and 14 px body text breaks the 16 px body minimum. With 4 + 3 columns, lines run about 34 characters |
| 9 | Careers · `.role-list li` | `padding: var(--s-1) 0`; names at 22 px wrap to 3 lines | `padding: var(--s-2) 0; gap: var(--s-4);` and `.role-list h3 { font: 700 1.125rem/1.3 var(--font-body); }` | more air between the Apply buttons, and the long office title fits in 2 lines |
| 10 | Careers · `.careers .pay-note` | `margin: 0 0 var(--s-3)`, sits 8 px under the role filter | `margin: var(--s-3) 0 var(--s-1); max-width: var(--measure);` and the "Showing 10 roles" line: `color: var(--muted); font-size: var(--step--1); letter-spacing: .02em; margin-bottom: var(--s-2)` | the note was stuck to the filter buttons. Now it sits as a separate line between the filter and the list |
| 11 | All · `a` | browser default underline thickness | `a { text-decoration-thickness: .08em; text-underline-offset: .22em; } a:hover { text-decoration-thickness: 2px; }` | a steadier underline at every size, and hover shows without a colour change |
| 12 | All · `a[href^="tel:"]`, `.util-call`, `.numeral`, `.facts dd`, `.slides-count` | proportional figures | `font-variant-numeric: tabular-nums lining-nums;` (tel links also `letter-spacing: .01em`) | 888-340-6900 then reads as one even block wherever it appears |
| 13 | All · `.label, .eyebrow` | `.08em` tracking, `margin-bottom: var(--s-2)` | `letter-spacing: .09em;` and the control legends ("Building type", "Phase", "Show") take `color: var(--muted)` like the eyebrow | small caps-style labels read cleaner with a touch more tracking. Control legends shown in text colour compete with the controls |
| 14 | ≥640 · `.actions .btn` | widths follow the text, so a pair looks uneven | `@media (min-width:640px) { .actions .btn { min-width: 10.5rem; } }` | Home and service heads get a balanced primary/secondary pair. Phones are unchanged (buttons wrap as now) |
| 15 | All · `.btn` | `padding: .5rem 1.25rem; font 700 step-0/1.2` | `padding: .5rem 1.375rem; letter-spacing: .005em;` | slightly roomier labels at 48 px height |
| 16 | All · `.concept-bar a` | "About / this concept" breaks across lines at 390 | `.concept-bar a { white-space: nowrap; }` | the link moves to line 2 whole, with no orphan |
| 17 | All · `.fig figcaption` | `margin-top: var(--s-2)` | `margin-top: var(--s-1); line-height: 1.35;` | the caption belongs to its photo. 8 px ties it to the frame and keeps it apart from the next block |
| 18 | Home · `.sec-lede` under "From empty site to opening day…" | `margin-top: var(--s-2)` after an h2 that already has `--s-3` below | `.sec > .wrap > h2 + .sec-lede { margin-top: 0; }` | no doubled gap. Lede-to-heading is then 16 px on every page |
| 19 | All · `.brand-sub` (≥1280) | `.75rem/1.15`, `.08em`, 2 lines | `letter-spacing: .06em; line-height: 1.2;` | the lockup's second line stops looking spaced out against "NMBOC" |
| 20 | Service pages · `.sticky-nav a[aria-current]` | no "you are here" state | when a section is at the top (IntersectionObserver, rootMargin `-30% 0px -60% 0px`), set `aria-current="true"` on its link and add `.sticky-nav a[aria-current] { box-shadow: inset 3px 0 0 var(--accent); padding-left: var(--s-2); }` | the left rail then also shows where you are. No motion |

Not changing: the fonts, the compass mark, the crop-mark frames, the dimension rule, the type scale steps (except h3), the
colours, the page compositions or the copy.

---

## 3. Photo slideshows (owner asks, 2026-12-03)

### 3.1 Which slots (decided)
| Page · marker line | Slot | Slideshow? | Bank (in order; `model:x-n` = 3D still) |
|---|---|---|---|
| Home `index.html:24`, Commercial `:12` | 3D stage poster (`bare first`) | **No**: it is the LCP poster under the canvas | n/a |
| Home `:55-61` + Tour `tour.html:22-28` | phase panel photo, one per phase (only the active phase shows) | **Yes**: caption `auto` | P1-P7 banks below |
| Home `:71-73` | "Three ways" link thumbnails (192 px) | **No**: they sit inside link rows, too small for arrows, and drag would fight the link | n/a |
| Home `:102` | career teaser, 1/1 | **Yes**: no caption | `team-field-measure, build-shelving-install, build-ceiling-work, build-slatwall, maint-cabinet-repair` |
| Retail `:22` | head photo, 4/3, `first` | **Yes**: caption `auto` | `build-closing-in, build-open-shell, build-metal-stud-rooms, build-display-cases, build-fixtures-white, model:b-4` |
| Retail `:58` | photo row 1 | **Yes**: `auto` | `build-stud-walls, build-stud-grid, build-ceiling-work, build-shell-materials, build-ductwork-shell` |
| Retail `:59` | photo row 2 | **Yes**: `auto` | `build-wall-finish, build-slatwall, build-shelving-install, build-ladder-sign, build-lift-red-wall` |
| Retail `:60` | photo row 3 | **Yes**: `auto` | `build-storefront-glass, build-entry-vestibule, build-green-wrap, build-blue-wrap, build-sheathing-lift` |
| Facility maintenance `:26` | head photo (56vw) | **Yes**: fixed caption "Phase 7 · Ongoing care 24/7" | `maint-ceiling-lift, maint-window-service, maint-restroom-repair, maint-stair-rail, model:a-7, model:c-7` |
| Facility maintenance `:63-65` | row of 3 | **Yes**: same fixed caption | one shared bank of the 7 maintenance photos, each slot starting at a different photo: `:63` from `maint-scaffold-repair`, `:64` from `maint-cabinet-repair`, `:65` from `maint-window-glass` (the no-repeat rule in 3.5 keeps them apart) |
| Request service `:21` | head photo | **Yes**: fixed caption | `maint-restroom-repair, maint-cabinet-repair, maint-window-glass, maint-scaffold-repair, maint-ceiling-lift, model:b-7` |
| Careers `:113` | apply photo, 3/4 | **Yes**: no caption | `maint-stair-rail, team-field-measure, maint-restroom-repair, build-shelving-install, build-ceiling-work, maint-window-glass` (all upright sources) |
| About `:67` | Headquarters photo | **No**: there is 1 facility photo, and other photos under a "Headquarters" caption would be false | n/a |
| Projects | gallery grid / lightbox | **No**: the grid already shows every photo, and the lightbox already has prev/next | n/a |
| National accounts, Commercial | (no photo slots apart from the poster) | n/a | n/a |

Phase banks (Home phase panel and Tour panel):
- **P1** `cons-site-gravel-facade, cons-site-wood-frame, model:a-1, model:b-1, model:c-1, cons-demo-wall`
- **P2** `cons-steel-frame-two-story, cons-steel-frame-lift, cons-framing-banner, cons-roof-parapet, cons-steel-frame-corner, build-reface-lift-red, build-reface-lift-blue`
- **P3** `build-green-wrap, build-blue-wrap, build-metal-stud-rooms, build-sheathing-lift, model:a-3, build-ceiling-ducts`
- **P4** `build-closing-in, build-ceiling-work, build-open-shell, build-stud-walls, build-shell-materials, build-ductwork-shell`
- **P5** `build-display-cases, build-slatwall, build-fixtures-white, build-wall-finish, build-storefront-glass, build-entry-vestibule, build-shelving-install`
- **P6** `comp-homesense, comp-trader-joes, comp-ulta, comp-burlington, comp-restaurant-pad, comp-medical-retail, comp-mod-pizza, comp-floor-glass` (`comp-strip-center` stays the Home poster)
- **P7** `maint-ceiling-lift, maint-scaffold-repair, maint-window-service, maint-cabinet-repair, maint-restroom-repair, maint-stair-rail, maint-window-glass`

### 3.2 Bank counts (media.json, 55 photos, all with webp variants)
| Category | Count | By phase | Flag |
|---|---|---|---|
| construction | 10 | P1 3, P2 7 | **P1 has only 3 photos.** The P1 bank adds 3D stills `model:a-1/b-1/c-1`, each captioned "3D model" (D16 rule), to reach 6 |
| buildout | 26 | P2 2, P3 8, P4 7, P5 9 | fine |
| completed | 10 | P6 10 | fine |
| maintenance | 7 | P7 7 | **7 photos for 5 maintenance slots across pages.** Facility maintenance shares one bank across its 4 slots, and the no-repeat rule keeps any two slots from showing the same photo at once. Each slot still cycles ≥5 different photos |
| facility | 1 | n/a | **under 5.** About stays a still photo |
| team | 1 | n/a | **under 5.** The "people at work" banks (Home teaser, Careers) use the team photo plus build-out and maintenance photos that show workers |

Low-resolution sources (under 900 px wide): `build-ceiling-conduit/-ducts/-lights`, `build-pipe-runs` (338),
`cons-demo-wall`, `build-ladder-sign`, `build-lift-red-wall` (480), `comp-corner-building`, `cons-framing-crew` (640). Use them
only in slots of 30vw or less, or last in a bank. `fill-photos.mjs` warns when one lands in a slot whose `sizes` is ≥40vw.

### 3.3 Marker (fill-photos.mjs)
```
[[slides slugs="build-closing-in,build-open-shell,model:b-4,…" ratio=4/3 caption=auto sizes="(min-width: 820px) 40vw, 100vw" first]]
[[slides cat=maintenance phase=7 n=6 from=2 ratio=4/3 caption="Phase 7 · Ongoing care 24/7"]]
[[slides slugs="…" bare ratio=4/3 caption=auto]]          (Tour panel: the page draws the frame and the caption)
```
- `slugs` = an ordered list. `model:a-4` = the 3D still `media/model-a-4-*`. Or use `cat`/`phase` with `n` (count, default 5)
  and `from` (1-based start). `slugs` wins.
- `caption=auto` → each slide gets "Phase N · {tour.json phases[N-1].title}". A 3D still gets "Phase N · 3D model". A photo
  with no phase gets its category label. `caption="text"` → the same caption on every slide. No caption → no figcaption.
- `label` (optional) → the carousel's accessible name, default "Photos". With a fixed caption the default is `Photos: {caption}`.
- `first` → slide 1 gets `fetchpriority="high"` with no `loading`. Slides 2+ always ship inside `<template>`, so nothing loads
  until JS asks for it.
- If fewer than 5 slides resolve: print a build warning. If 1 resolves: render a plain `[[photo]]`. If 0: the empty frame.
- Alt text = `media.json` `alt`. For 3D stills, the alt from the existing model rule. Focal points go in `--fx/--fy` on each slide.

### 3.4 Markup (what the marker outputs)
```html
<figure class="fig slides" data-slides>
  <div class="frame" style="--ratio:4/3">
    <div class="slides-vp" role="region" aria-roledescription="carousel" aria-label="Photos" tabindex="0">
      <div class="slides-bar">
        <button type="button" class="slides-play" aria-label="Pause slideshow" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5v14M16 5v14"/></svg></button>
        <span class="slides-count" aria-hidden="true" hidden>1 / 6</span>
      </div>
      <ul class="slides-track" aria-live="off">
        <li class="slide is-on" role="group" aria-roledescription="slide" aria-label="1 of 6" data-slug="build-closing-in" data-cap="Phase 4 · Close‑in and finishes" style="--fx:50%;--fy:50%"><picture>…<img … alt="…" draggable="false" loading="lazy"></picture></li>
        <li class="slide" role="group" aria-roledescription="slide" aria-label="2 of 6" data-slug="build-open-shell" data-cap="Phase 4 · Close‑in and finishes" style="--fx:50%;--fy:40%" aria-hidden="true" inert><template><picture>…</picture></template></li>
        …
      </ul>
      <button type="button" class="slides-prev" aria-label="Previous photo" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button type="button" class="slides-next" aria-label="Next photo" hidden><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
  </div>
  <figcaption data-slides-cap>Phase 4 · Close‑in and finishes</figcaption>
</figure>
```
`bare`: the outer element is `<div class="slides slides-bare" data-slides>` holding only `.slides-vp`. The page's own caption
element gets `data-slides-cap` (Tour: the panel caption; `tour-page.js` must not overwrite it while a slideshow is in the panel).
DOM order keeps Pause/Play first, as the APG carousel pattern asks; CSS places it in the corner. Without JS, only slide 1
shows, with no controls.

### 3.5 Behaviour (`js/slides.js`, loaded by site.js when `[data-slides]` exists)
- **Start:** un-hide the arrows and the counter. Un-hide Pause/Play only when motion is allowed (not
  `prefers-reduced-motion: reduce`). An IntersectionObserver (`rootMargin: 200px`) instantiates the templates for slides 2
  and n (the neighbours) when the slideshow comes near the screen. After each change, instantiate the next neighbours. No
  other image loads early.
- **Change** (`go(i, how)`): move `is-on` to the new slide and set `aria-hidden`/`inert` on all the others. Update
  `.slides-count` ("2 / 6") and the caption text from `data-cap`. Fade time: `auto` 800 ms ease-in-out, `arrow`/`key`
  350 ms, reduced motion 0 ms (set `--fade` on the root).
- **Auto-advance:** every 6000 ms, only when all of these hold: motion is allowed, the visitor has not paused, ≥50 % is on
  screen (IntersectionObserver threshold .5; slideshows in hidden phase panels never count), the tab is visible, and no hover
  or focus is inside. Stagger: the first advance of the k-th slideshow on the page waits `6000 + (k % 4) * 1500` ms, so slots
  never change in sync. The sequence loops. Nothing flashes: one crossfade every 6 s, far under 3 per second.
- **No repeat on screen:** before any change (auto, arrow, key, drag), if the target slide's `data-slug` is the current slide
  of another slideshow on the page, skip to the next index in the same direction. If every candidate is taken, use the plain next.
- **Pause/Play** (WCAG 2.2.2): one per slideshow, label and icon toggle "Pause slideshow" ↔ "Play slideshow"
  (play icon `M8 5l11 7-11 7z`). A visitor pause holds for the rest of that page view and is not stored. While paused,
  `aria-live="polite"` on the track (APG); while playing, `off`. Hover or focus inside pauses for that long only.
- **Arrows** (shown to every visitor): prev/next with a 350 ms fade. Any manual change (arrow, key, drag) holds auto-advance
  for 10 s, then it resumes unless the visitor paused.
- **Keys:** with focus anywhere inside `.slides-vp`, ArrowLeft goes back and ArrowRight goes forward (`preventDefault`). Home/End
  jump to the first or last slide. Other keys pass through.
- **Drag/swipe (Pointer Events, mouse, touch and pen; `touch-action: pan-y` on `.slides-vp`):**
  - `pointerdown` on the viewport (not on a button): record x0, y0, t0 and width W. Nothing moves yet.
  - `pointermove`: until 8 px of travel, decide the axis. Horizontal (|dx| > 8 and |dx| > 1.2·|dy|) → drag. Call
    `setPointerCapture` and add `.is-dragging` (no transitions). Move the current slide with `translateX(dx)` and show the
    neighbour (`dx<0` → next, `dx>0` → prev) at `translateX(calc(±100% + dx))` with `opacity:1`, instantiating its template
    if needed. Vertical first → let go and let the page scroll.
  - `pointerup`: commit if |dx| > 0.2·W, or if speed over the last 100 ms is > 0.5 px/ms with |dx| > 24 px. Otherwise spring
    back. Add `.is-snapping` and animate both slides with `transform 260ms cubic-bezier(.2,.7,.2,1)` (0 ms under reduced
    motion). Then clear the transforms and run the `is-on` swap with no fade. `pointercancel` → spring back.
  - After a real drag, swallow the next `click` in the capture phase, so a drag never counts as a click. Images have
    `draggable="false"`, `pointer-events: none`, and `dragstart` is prevented. The cursor is `grab`, and `grabbing` while
    dragging, only when there are 2 or more slides.
  - Under reduced motion, dragging still works (the visitor moves it) and the snap is instant. There is no auto-advance.
- **Phase panels (Home, Tour):** when a phase becomes active, its slideshow goes back to slide 1 with no fade and its timer
  restarts.
- **Visibility:** pause every timer on `visibilitychange` hidden, and restart from a fresh 6 s on return.

### 3.6 CSS (site.css; the two `--on-photo` constants go in `:root`, outside the palette blocks: they sit on photos, not on page colours)
```css
:root { --on-photo: #FFFFFF; --on-photo-halo: rgb(0 0 0 / .72); }
.slides-vp { position: absolute; inset: 0; z-index: 1; overflow: hidden; touch-action: pan-y; -webkit-user-select: none; user-select: none; }
.slides-vp:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
.slides-track { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; }
.slide { position: absolute; inset: 0; opacity: 0; transition: opacity var(--fade, 800ms) ease-in-out; }
.slide.is-on { opacity: 1; z-index: 1; }
.slide.is-peek { opacity: 1; z-index: 2; }
.slide picture, .slide img { display: block; width: 100%; height: 100%; }
.slide img { object-fit: cover; object-position: var(--fx, 50%) var(--fy, 50%); pointer-events: none; -webkit-user-drag: none; }
.slides.is-dragging .slide { transition: none; }
.slides.is-snapping .slide { transition: transform 260ms cubic-bezier(.2, .7, .2, 1); }
.js .slides-vp.can-drag { cursor: grab; } .slides.is-dragging .slides-vp { cursor: grabbing; }
.slides-prev, .slides-next { position: absolute; top: 50%; translate: 0 -50%; z-index: 3; display: grid; place-items: center; width: 48px; height: 64px; padding: 0; border: 0; background: none; color: var(--on-photo); cursor: pointer; }
.slides-prev { left: 4px; } .slides-next { right: 4px; }
.slides-prev svg, .slides-next svg { width: 30px; height: 30px; fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round;
  filter: drop-shadow(0 0 1.5px var(--on-photo-halo)) drop-shadow(0 1px 5px var(--on-photo-halo)); }
.slides-prev:hover svg, .slides-next:hover svg { stroke-width: 3.5; }
.slides-prev:focus-visible, .slides-next:focus-visible, .slides-play:focus-visible { outline: 3px solid var(--on-photo); outline-offset: -3px; box-shadow: inset 0 0 0 6px var(--on-photo-halo); }
.slides-bar { position: absolute; right: 18px; bottom: 18px; z-index: 3; display: flex; align-items: center; min-height: 32px; background: var(--band); color: var(--band-text); border-radius: var(--radius); }
.slides-play { display: grid; place-items: center; width: 48px; height: 48px; margin-block: -8px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.slides-play svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.slides-count { padding: 0 .625rem 0 .25rem; font: 700 var(--step--1)/1 var(--font-body); letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.slides-play[hidden] + .slides-count { padding-left: .625rem; }
@media (prefers-reduced-motion: reduce) { .slide, .slides.is-snapping .slide { transition: none; } }
```
- The crop marks (`.frame::before`, z-index 2) stay above the slides, and the controls (z-index 3 inside the viewport) stay
  above the marks. The bar is inset 18 px, clear of the 14 px corner marks.
- Every slide in a slot uses the slot's `--ratio` with `object-fit: cover`, so the layout never shifts.
- Arrows: a white glyph with a 72 % black halo stays ≥3:1 against its own halo on any photo, light or dark. Focus shows as a
  white ring with a dark inner ring. The bar uses `--band`/`--band-text`, so it follows the palette and the theme (all pass 4.5:1).
- Small slots (Retail row at 22vw, about 270 px wide): the two 48 px arrows take about a third of the width, which is fine.
  The bar still fits.

### 3.7 Done when
Each slideshow: arrows, keys, drag and swipe work. Vertical swipes still scroll the page. A click after a drag does nothing.
Pause holds. With reduced motion there is no auto-advance, and `getAnimations()` is empty on load. Only the current image and
its two neighbours have loaded. No two slots show the same photo at once. Layout does not shift. There is no overflow at 320.
Checked in 2 palettes × light/dark at 390 and 1280.

---

## 4. Optional: page-to-page transition
It is already there: the root crossfade at 180 ms runs only under `no-preference` (site.css line ~68). Following the kit's
`patterns/cross-document-view-transition.md`, add only this, so the header and the phone action bar hold still while the page
fades under them:
```css
@media (prefers-reduced-motion: no-preference) {
  .site-head { view-transition-name: site-head; }
  .actionbar { view-transition-name: actionbar; }
  ::view-transition-old(root), ::view-transition-new(root) { animation-duration: 200ms; animation-timing-function: ease-out; }
  ::view-transition-group(site-head), ::view-transition-old(site-head), ::view-transition-new(site-head),
  ::view-transition-group(actionbar), ::view-transition-old(actionbar), ::view-transition-new(actionbar) { animation: none; }
}
```
The palette change (1.4) uses the same root crossfade through `document.startViewTransition`. Opacity only, nothing moves,
nothing flashes. Under reduced motion everything changes at once.
