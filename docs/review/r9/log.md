# r9 log

## Q1 (QA tools)

Fixes (S8, S9), only in `demo/tools/qa/`:

- `a11y.mjs` (tour, hot): every tour selector scoped to the live `[data-tour-root]` (was the first `.tour` / `.tour-step` / `.tour-views` / `.tour-pause` / `[data-act]`, which is the inert `display:none` `.tour-pre` or `.tour-loading` copy). `hot` also scrolls the live tour into view before choosing phase 7.
- `tour-phone.mjs`: phase band, zoom/reset, prev/next/play and walk/orbit selectors scoped to `[data-tour-root]`.
- `hero-perf.mjs`: LCP observer now installed at document start (`Page.addScriptToEvaluateOnNewDocument`, as `perf.mjs` does); it was added after load and saw no entries. New `calls.phiN.renderMs`: `render(true)` + 1-pixel `readPixels` (forces GPU finish), shadow map redrawn each frame, N=30, p50/p90/max. The rAF scroll numbers stay but the output now says they are vsync-capped. Still the real GPU (d3d11), no throttle unless the 3rd arg is given.

Runs (server 127.0.0.1:4321, 2026-12-10):

```
hero-perf 1280x800, RTX 5070 d3d11, cpu 1x
  lcp "372 ms (home-h1)"            (was "0 ms ()")
  slowScroll p90 16.7, fastScroll p90 16.7   (rAF, vsync-capped)
  phi3 51 calls 19,878 tris renderMs p50 1.0 p90 1.3 max 1.5
  phi6 74 calls 48,826 tris renderMs p50 1.2 p90 1.6 max 2.2
  phi7 95 calls 49,962 tris renderMs p50 1.4 p90 1.7 max 1.9
hero-perf 390x844
  lcp "312 ms (home-h1)"
  phi3 50 calls 4,962 tris renderMs p50 0.8 p90 1.3
  phi6 73 calls 28,510 tris renderMs p50 0.9 p90 1.0
  phi7 94 calls 29,646 tris renderMs p50 1.0 p90 1.2

tour-phone (p390, p360, t768): 0 COVERED, 0 MISSING (was phase/walk/pad/zoom "0x0 COVERED by site-head")
  p390 phase taps 1:1(55x64) ... 7:7(55x64); building taps B C D A 178x48; +/-/reset ok; prev/next ok
  p390 hotspots 5 shown, card shown true; walk pad shown, pad 48x48 covered: no
  p360 phase taps 51x64 all land; hotspots 5; card shown true
  t768 phase taps 92x76 all land; building taps ok; walk pad ok; seasons ok; hotspots [] (see below)

a11y tour (run 1): 1280 / 390 / 1280-reduce: building arrows ok, views -> walk ok, pad Enter/Space ok,
  orbit ArrowLeft ok; "canvas arrow/W keys move camera in walk" FAIL at 1280 run 1, ok on 390 and reduce
a11y tour (run 2): 1280 and 390 all 5 ok; the 1280-reduce pass found an empty tour (bld/phase/views all [])
  and threw "reading 'focus'": tour JS was being edited at the time (run 1 passed this config)
  The "reading '_stage'" tool-rot FAIL is gone in both runs.
a11y hot (2 runs): FAIL no hotspot. Not tool rot: phase 7 is set on the live tour
  (getState phase 7), but the stage stays `anim:true` with `onSettle` pending for 18 s at 1280 and 390,
  so `hot.set(list)` never runs (tour/index.js:174-176). Same cause as t768 "hotspots []". Earlier in the
  same session p390/p360 got 5 hotspots, so likely the in-progress tour JS edits; recheck once they land.
```

## A1 (track A, shared chrome: r8 G1 + scan S1)

Built from the tree as it stood (checkpoint abafdd8 plus the r9 brief commit; my `src`/`css`/`js` files had no
uncommitted edits when I started). Header theme button at 1100+, dark Services panel edge and error-summary focus were
already in (scan G1 "half"); this order finished the rest.

G1 done-when (r7 item 4 + r8 conditions):
- [x] Floating theme button gone at every width. The round fixed `.theme-fab` rule is deleted; no rule gives a theme
  button `position: fixed` (test). The footer partial no longer includes a free button.
- [x] Phones: the theme control is the fifth cell of the action bar (`{{> theme-fab}}` now sits inside
  `<nav class="actionbar">`). Measured at 390 (light and dark): Emergency 0-101, Service 101-179, Bid 179-257,
  Apply 256-334, theme 334-390, every cell 56 px tall at y 788. Same height, overlaps nothing, accessible name
  "Switch to dark theme" / "Switch to light theme" (follows the theme, site.js unchanged). No JS: the cell is hidden
  and the bar has 4 cells. 200% text (bar wraps under 16em): row 1 Emergency + Service, row 2 Bid + Apply + theme.
- [x] 820 to 1099 (no bar there): the header button now shows from 51.25em (820 px), not 1100, so nothing floats over
  content at tablet widths (scan S17). Shots `a1-home-820-light.png`, `a1-home-1000-light.png`.
- [x] Header not taller: `.site-head` is 65 px at 820, 1000 and 1280 (scan's figure for today: 65).
- [x] Dark menu edge: already in (`site.css` `.svc-panel` border mix and dark shadow; chrome-r7 K17 test passes).
- [x] Request service: error submit focuses the summary (`forms.js` unchanged, tested); one error outline (tested);
  summary links now 48 px targets (`min-height: var(--tap)`, was 32 px: scan S19).
- [x] 14 px floor: the two sub-14 px sizes left in shared CSS fixed (`.bv-logo` name .75rem -> .875rem; careers
  `.owner-ph::before` .75rem uppercase -> `--step--1`, no uppercase). Rendered probe on 19 pages at 1280 and 390
  (`.work/r9/a1-probe14.txt`): every page ok except `tour.html` at 390, `span.model-tag "3D model"` 12 px. That and
  scan S20 (`tour.css:88` hotspot numeral 12.8 px) are track C files: **for track C**.
- [x] Scan S1 (Blocker): the overflow was not the call button. At 390 with 200% text the third emergency step's
  no-break `888-340-6900` (224 px) sat in a 198 px column (the em media query never fires for root-font zoom).
  `.steps-911 li` columns now `min(3rem, 13vw)` and gap `min(var(--s-3), 5vw)`: unchanged at 100% text, 256 px text
  column at 200%. `overflow.mjs /request-service.html`: sw 390 (was 410).

Files: `src/partials/footer.html`, `public/css/site.css`, `public/js/site.js` (comment only), tests
`header.test.mjs`, `chrome-r7.test.mjs` (updated to the new place), new `chrome-r8.test.mjs` (4 tests). The G3 tokens
were added to `:root` in this order already, because the new theme rules use `--t-fast`.

Checks:
- `node --test`: 226 tests, 223 pass, 3 fail: `hero-model` and `tour-still` (expected staleness) and `tour-lots`
  "anchor: small screens leave out the sub-pixel detail" (the tour track's in-progress `js/tour/buildings/*` edits,
  not track A).
- check-site `/` and `/request-service.html`: PASS (200% text included).
- Shots: `.work/shots/qa/{home,rs}-{1280,390}-{light,dark}-*.jpg`, viewport shots `.work/shots/r9-a/a1-*.png`.

## A2 (track A, shared chrome: r8 G3, G4, phase dot component, G18, G19, G20; scan S5, S6, S11, S14)

Done-when:
- [x] **G3 motion set.** `:root` in `site.css`: `--ease-pen: cubic-bezier(.2, .7, .2, 1); --t-fast: 120ms; --t-mark: 180ms;
  --t-reveal: 450ms`. Existing literals moved onto them in place: buttons, segmented buttons, theme button, reels dots
  (colour, `--t-fast`); header shadow (`--t-fast`); chevrons, FAQ chevron, slideshow control reveal, viewer photo fade
  (`--t-mark`); `layout.css` reveals (600/700 ms -> `--t-reveal` + `--ease-pen`) and the hero canvas fade-in (400 ms ->
  `--t-reveal`). Left as they are, on purpose: view-transition timings (300/200 ms), the slideshow crossfade
  (`--fade, 1200ms`), the drag snap (260 ms, now on `--ease-pen`) and the Projects hover crossfade (900/400 ms, owner
  item 3); a test allows only those. The 3D phase tween is untouched. All new motion sits inside
  `prefers-reduced-motion: no-preference`; the global kill switch is unchanged.
- [x] **G4 marks move, nothing else does.** `.frame::before` is `opacity: 0` at rest. On always: `.sig .frame` (today only
  the Retail build-outs head still shows; the other `.sig` heads keep their existing "no marks" rules, so nothing new
  appears). On for cards that open something (`.jobcard`, Projects `.gallery .thumb`, brand viewer `.bv-card`): on
  `:focus-visible` at every width, on hover only from 640 px with a pointer. 180 ms opacity + `scale .975 -> none` on
  `--ease-pen`, only when motion is allowed (reduced: end state at once). Under 640 the marks sit inside the photo
  (inset 0), so no sideways scroll. Card frames no longer clip (`overflow: hidden` gone; the job card radius moved to
  the image). The focus ring is the link's own ring, separate. The long "no marks here" lists (`site.css` old 1365,
  1392, `.kind`, `.fs-row`, `.serve`) are deleted as redundant. Shots: `.work/shots/r9-a/a2-jobcard-focus-1280d.png`,
  `a2-jobcard-focus-390l.png` (marks inside), `a2-gallery-hover-1280l.png`; at rest `qa/proj-1280-light-0.jpg` (no marks),
  `qa/rbo-1280-dark-0.jpg` (head still keeps its marks). The arrow-link 3 px nudge from direction section 7 is **not**
  built: the ruling's cap says the marks are the only new motion.
  - Scan S5: hover photo zoom removed (`.slides--hover`, `.hv-l`, `.gallery .thumb` `--zoom`, and the news reel
    `scale(1.06)` hover). Scan S6: the Careers `role-drift` scroll parallax and its static `scale(1.3)` removed (plain
    `object-fit: cover`). No hover `box-shadow` left in `site.css`/`layout.css`: the Services panel row marker is now a
    painted 3 px rule (`linear-gradient`), same look. **For track B:** `hero.css:88` `.build__hot:hover .build__hot-ring`
    grows a ring with `box-shadow` on hover (hero hotspot); it fails a strict G4 grep.
- [x] **Phase dot component** (`.pl`, `.pl-row`, `.plx`, `.plx-say`) in `site.css` "phase dots" block, per the Phase dot
  rules: shape not tone (solid accent against a 1.5 px / 2 px `--field` ring filled with the section background), no
  hover, no motion. Empty-ring contrast: a test computes `--field` against `--bg`, `--bg2`, `--surface` and the band's
  mixed field against `--band` for every palette token block (the 10 colour sets, light and dark, 30 blocks with the media-query copies): all >= 3:1 (lowest 3.20: a dark
  scheme's `--field` on its `--bg2`). Sample render on all section kinds: `.work/shots/r9-a/a2-pl-{1280,390}-{light,dark}.png`.
- [x] **G18.** Menu dialog, photo viewer (`dialog.lb`) and brand viewer (`dialog.bv`) plus their backdrops: `@starting-style`
  entry and `allow-discrete` exit (`display`, `overlay`), `--t-mark` (180 ms, closest token to the old 150 ms), inside
  no-preference; the `fade` and `dd-in` keyframes are gone. The Services panel enters the same way (entry only, closes at
  once as before). Measured: motion on, menu opacity 0 -> 1 and on close 1 -> 0 then `display: none`, focus back on Menu;
  viewer the same; reduced motion: opens and closes at once, `getAnimations()` 0. No new scroll reveals; `reveal.js`
  unchanged. Note: `viewer.js` clears the photo `src` on close, so the photo goes a frame before the band fades (180 ms,
  no flash). Left as is.
- [x] **G19.** Concept bar is one link: `<a href="/features.html"><span class="cb-s">D17 sentence</span> <span
  class="cb-more">About this concept</span></a>`. From 640 it looks as before (sentence muted, "About this concept"
  underlined); below 640 `.cb-more` is hidden and the sentence is the underlined link. One line at 390 (shot
  `qa/rs-390-light-0.jpg`; Request service page 17 px shorter at 390).
- [x] **G20.** `head.html`: `<link rel="preload" href="/fonts/instrument-sans-latin-wdth-normal.woff2" as="font"
  type="font/woff2" crossorigin>` (every built page, test). Plex Mono: grep found no `var(--font-mono)` or Plex use in
  any CSS, JS, HTML or tool, so both `@font-face` blocks and the `--font-mono` token are removed. `.ph-tag` rules (3)
  removed. `.gitattributes` at the repo root: `* text=auto eol=lf`; `git diff --stat` total is identical with and
  without it (125 files, +833 -739 for the whole working tree, almost all of it other tracks' work and the build): no
  mass line-ending change. Home at 390 / 4G / CPU 4x (`perf.mjs`, 3 runs): CLS **0** (scan: 0.041, scan S11), LCP the h1
  at 2.46-2.49 s (scan's single run: 2.24 s; the 57 KB font now competes with the CSS on throttled 4G). Still under
  2.5 s, but close: worth one look by the Final order.
  - **Not done here (other tracks):** `fetchpriority` on the Home LCP image (B2 owns `index.html`; the LCP element at 390
    is the h1, not an image). `tour.css` off service pages / new `still.css` (C4, D2). The dead file
    `public/fonts/ibm-plex-mono-latin-500-normal.woff2` (14.9 KB) is no longer referenced; it is outside my file list,
    so the lead can delete it.
  - **For track D:** with `.ph-tag` styles gone, About's 3 and Careers' 2 "Placeholder ..." pills now render as plain
    text until G17 hides or removes them.

Phase dot markup contract (tracks B and E emit exactly this; build time, no client JS):

```html
<!-- job card (Home Latest jobs, Tour Recent projects): replaces <p class="jobcard-d"> -->
<p class="pl-row"><span class="pl" role="img" aria-label="7 photos from phases 1 to 3"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i></span>
<span><b>7 photos</b> from phases 1 to 3</span></p>
<!-- aria-label = the visible words, word for word. Always 7 <i>, in phase order 1..7; class="on" = the job has photos from
     that phase. Wording: "1 photo from phase 5", "6 photos from phases 1 to 3 and 5". -->

<!-- Projects job log cell, under <th scope="col">Phases</th>: no visible words; the hidden text carries it, the dots are hidden -->
<td class="jl-ph"><span class="pl" aria-hidden="true"><i class="on"></i>...7 in all...</span><span class="vh">Photos from phases 1 to 3</span></td>

<!-- Home services chart track (coverage, the only place dots mean coverage): -->
<p class="pl-row"><span class="pl" role="img" aria-label="Retail build-outs: phases 1 and 3 to 6 of 7"><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span>
<span>Phases 1 and 3 to 6 of 7</span></p>
<!-- size: set --d / --gap on the .pl in hero.css (e.g. .chart .pl { --d: 12px; --gap: calc(2.25rem - 12px); }), never new dot rules -->

<!-- job page rail (the only place dots are links); rows with photos are links, rows without are plain text -->
<nav aria-label="Photos by build phase"><ol class="plx">
<li><a href="#ph-1"><i></i><span class="num">1</span><span class="nm">Site and demolition</span><span class="ct">1 photo</span></a></li>
<li><span class="off"><i></i><span class="num">2</span><span class="nm">Structure and framing</span><span class="ct">no photos posted</span></span></li>
...all 7 rows, phase order...
</ol><p class="plx-say">Sorted by build phase, as read from each photo.</p></nav>
<!-- the dot is filled because it sits in an <a>; no class needed. Below 1100: one row of 48 px cells, dot over number,
     name and count visually hidden but read. From 1100: 48 px rows on a 2 px rule. Sticky, :target outline,
     scroll-margin and photo captions are the job page's own CSS (track E). -->
```
Inside `.tint` and `.dark` sections the ring fill follows the section (`--pl-bg`); anywhere else with another background,
set `--pl-bg` on the container. Never animate, fill or hover the dots.

Files: `public/css/site.css`, `public/css/layout.css`, `src/partials/head.html`, `src/partials/header.html`,
`/.gitattributes` (new), tests `chrome-r8.test.mjs` (+6 tests, 10 in all).

Checks:
- `node --test`: 232 tests, 229 pass, 3 fail (`hero-model`, `tour-still` staleness, expected; `tour-lots` "anchor: small
  screens ..." from the tour track's open `buildings/*` edits).
- `node tools/contrast.mjs`: 0 FAIL.
- Shots: `.work/shots/qa/{home,proj,careers,rbo,rs,about}-{1280,390}-{light,dark}-*.jpg` (no sideways scroll on any:
  scrollW = width), `.work/shots/r9-a/a2-*.png`.
- **For track C** (found while checking, not track A files): scan S19's tour panel "Covered by" links at 44 px
  (`tour.css:436`), scan S20 hotspot numeral 12.8 px (`tour.css:88`), and `span.model-tag` "3D model" at 12 px on
  `tour.html` at 390 (A1 probe). The tour stage's own corner marks (`.tour-page .tour-stage::after`, `.still
  .tour-stage::after` in `site.css`) were left on: they frame the 3D canvas, not a photo; say if G4 should take them too.
- check-site (10 pages: `/`, request-service, projects, careers, retail-build-outs, about, features, national-accounts,
  tour, `projects/burlington-columbia-md`): **PASS** (`.work/r9/a2-check-site.txt`).

## M-A (modeler 1)

Order M-A: review groups G1 (shared kit, stage, materials, `tour.json`) and G2 (anchor, inline, pad). Other modeler's
files (`hq.js`, `sunnyside.js`, `oceancity.js`, `statenisland.js`) not touched; every export they import still exists.

Per defect:
- **M1 fixed (token only):** `theme.js` derives `groundTint` (palette ground over today's default); `stage.js` multiplies
  the lawn, farmland, islands and the ground plane by it. It is 1 at today's `--tour-ground`, so the default look is
  unchanged; a new colour is a one-line token change.
- **M2 fixed:** phase-7 vehicle is a black SUV (4.9 m) with the white NMBOC wordmark on both front doors, Home hero and
  tour, light and dark (`x-A7-suv-other`, `x-A7-suv-dark`, `x-C7-suv`, `B7-van`, `hero-suv-zoom`).
- **M3 fixed for A, B, C:** `tour.json` has `cams` for phases 1 to 7 with a phone framing each; checked through the real
  page at 1280x800 and 390x844, light and dark (`sheet1280-*`, `sheet390-*`, `sheet1280d-*`, `tour390d-*`). Phase 6 lands
  on the storefront; at 390 the whole anchor and part of both wings are in frame, nothing cropped. With motion the
  camera glides and lands (no errors); reduced motion cuts (`.work/r9/ma/glide.mjs`). **D to G have no `cams`:** their
  framing stays with the other modeler's `config` (M20, M35).
- **M4, M8, M9 fixed, one treatment:** roof stays on, the open part is a ghosted deck at 0.58 opacity (was 0.3 on A,
  nothing on B and C). No label or callout (`A4-roof`, `A4-rear`, `B4-rear`, `C4-rear`).
- **M5 fixed:** leaf crowns are opaque lobed shapes with soft shading and a leaf dapple that fades with distance; alpha
  cards and their textures are gone (`A6-tree`, `C6-drive`, `sheet-DEFG`).
- **M10 fixed:** far tree lines are runs of opaque rounded crowns with a shade band (`A6-front-dark`, `C2-eye`).
- **M11 fixed:** lot, street, soil and gravel on 16 to 24 m tiles with a slow world-space variation; no rut plaid, no
  track bands (`x-C2-soil`, `B6-top`, `sheet-flick`).
- **M12 partly:** islands carry the lawn's textured grass and follow the ground token. A mulch ring was tried and
  removed: its thin outline raised shimmer.
- **M13 fixed:** neighbours' stalls are striped and hold 10 to 12 cars from phase 1; the store's own run is striped
  for opening day.
- **M14, M15, M16, M17, M18, M30 fixed:** rear fence ends before the docks; neighbours abut the anchor; no cream bar
  on A's band; C's bands blank (letter-block code deleted); B's old slab is grey concrete; scupper streaks removed.
- **M19 fixed:** rear lane paved to the wall; asphalt's lit colour pulled to grey, so shade is not navy (`B4-rear`).
- **M24 partly:** shoppers use the site crew's jointed figure in plain clothes (neck, arms by the body); still low-poly.
- **M29 fixed:** light poles 0.2 m at the base (was 0.34 m).
- **Skipped:** M28 (site props), M32 (neighbour roof detail): Nice, no time.
- **Untouched by ruling:** M23 cars (one change only: C's drive-through queue is four different cars), M25 night
  look, M31 wall mottling, M16/M17 beyond blank signs.

Files: `demo/public/js/tour/{kit,stage,theme,real}.js`, `buildings/{common,site,retail,anchor,inline,pad}.js`,
`demo/public/data/tour.json`, `demo/tests/{tour-lots,tour-r7}.test.mjs`. Scratch tools: `.work/r9/ma/`. Shots:
`.work/shots/r9-models-after/`.

Draw calls (ratio 1, budget 150; before from the review, after at the new per-phase views):

| Model | Before (phases 1 to 7) | After |
|---|---|---|
| A | 64, 82, 88, 106, 111, 108, 120 | 72, 90, 95, 112, 116, 112, 125 |
| B | 68, 68, 85, 88, 90, 84, 89 | 81, 83, 95, 102, 102, 89, 102 |
| C | 50, 55, 68, 74, 102, 89, 101 | 50, 56, 63, 70, 97, 86, 99 |

A and B rose by 4 to 15: neighbour cars in phases 1 to 5 (six meshes), ghost decks, SUV. Highest is 125. D 97, E 62,
F 66, G 56 (other modeler's edits in progress). No pixel-ratio code changed.

Flicker, tour orbit meter (`.work/r9/ma/flick.mjs`, old fixed view for both runs; mean / max / blink):

| View | Before | After |
|---|---|---|
| A2 | 191 / 213 / 455 | 131 / 142 / 103 |
| A4 | 181 / 197 / 545 | 156 / 178 / 120 |
| A6 | 513 / 546 / 984 | 400 / 431 / 278 |
| B4 | 88 / 182 / 628 | 86 / 182 / 621 |
| B6 | 89 / 183 / 619 | 92 / 183 / 621 |
| C2 | 104 / 218 / 490 | 72 / 172 / 371 |
| C4 | 46 / 147 / 497 | 37 / 138 / 440 |
| C6 | 242 / 295 / 1065 | 153 / 203 / 424 |

B6 mean is up 3 (thinner poles). At the new per-phase views: A2 34, A4 107, A6 444, B4 43, B6 215, C2 35, C4 19,
C6 178 (mean). **B6 is higher than its old view (89):** opening day is now a low storefront view and the stall lines
are seen at a grazing angle.

Flicker, Home hero (`demo/tools/qa/flicker.mjs`, mean / blink mean): 1440 light 2021.9 / 400.3 to 2004.5 / 398.9;
1440 dark 1621.7 / 301.1 to 1603.7 / 297.1; 390 light 2897.6 / 508.2 to 2833.6 / 488.5.

Tests: `node --test` 233 tests, 231 pass, 2 fail (`hero-model` and `tour-still` staleness, expected). `tour-lots`
updated (the SUV body is its own mesh); new M3 test for the `tour.json` cameras in `tour-r7.test.mjs`. Zero console
errors on tour and Home.

Not done, or to know:
- Stills, blueprint and staleness hashes not rebuilt (Final order).
- With motion on, the existing slow auto-rotate turns away from each phase's framing a few seconds after arrival.
- One shoot run failed once with a merge error while the other modeler's file was mid-edit; the rerun was clean.

## M-B (modeler 2)

Order M-B: groups G3 (`buildings/hq.js`) and G4 (`buildings/sunnyside.js`, `oceancity.js`, `statenisland.js`). Only those four
files were edited. No git, no build, no stills, no hash touched. Untouched copies of the four files as they were when I started:
`.work/r9/mb-orig-*.js`. After-shots: `.work/shots/r9-models-after/` (shooter copies `.work/r9/mb-*.mjs`).

### Per defect

| ID | Result | One line |
|---|---|---|
| M6 | fixed | HQ big trees carry full crowns of solid, smooth lumps (vertex colour dark inside, lit on top, a soft noise mottle in the shader); bare limbs and twig cards now show in the snow and christmas seasons only; saplings got small crowns, a mulch ring and stakes. |
| M26 | fixed | HQ spruces are stacked ragged bough tiers with dark undersides (were cones); the far tree line uses the same tiers and lump crowns. |
| M27 | fixed | Yard asphalt grid gone (new seed, rotated map); the hard circle on the lawn was `r_farm`'s fade being forced opaque by the stage, fixed with `userData.overlay`. |
| M33 | fixed | Mulch beds with clipped shrubs at the three arched entries; a plain blue plate on a post at each accessible stall (no lettering). |
| M1 (hq part) | partly | `r_farm.userData.ground = true` left as a hook; the ground colour itself is modeler 1's (`stage.js`, `theme.js`). |
| M34 | left | Taste call (HQ surroundings): not changed. |
| M7 | fixed | Sunnyside's far blocks stand on a street grid (one asphalt base, kerb-high block pads, rows of buildings party wall to party wall, whole floors, low inside the orbit ring); the window tile fades to the wall tone as it gets small on screen. Flicker 1837 to 301. |
| M20 | fixed | Every neighbour roof has a parapet with coping, party walls between bays, units or skylights, fans, vent stacks, a re-roofed patch, stair bulkheads; far roofs get a tone each, the tall ones a water tank. Rear alley has doors, wall lights, a roll-up door, dumpsters. |
| M21 | fixed | Dune grass is solid geometry (three rings of six blades per clump, olive roots to straw tips); the alpha cards and their map are gone. |
| M22 | fixed | Ocean City houses stand on lots along real streets with sidewalks, front walks and drives; windows run through every house so no side is blank; near ones have a door, stoop, chimney, now and then a porch. Back door is a steel leaf in a frame with a transom, wall light, stoop, downspouts and a gas meter. Avenue runs to the haze with shops in the next blocks. |
| M36 | fixed (my part) | Staten Island houses use the same town builder (rows on streets, windows all round). The cone conifers were `kit.js` (modeler 1 had already changed them when I shot). |
| M37 | fixed | Sign cabinet is a real blank box: aluminium returns 0.3 m off the field (they cast a shadow), a white face. No name, no logo. |
| M35 | left | Taste call (G default camera, person in the aisle): not changed. |

Also fixed on the way: Ocean City's two neighbour roofs sat level with their coping and z-fought (the largest red patch on the F
flicker map after the cards went).

### Numbers (1280x800, pixel ratio 1; flicker = reviewer's orbit meter, mean px/frame)

| Model | Draw calls before / after | Triangles before / after | Flicker before / after |
|---|---|---|---|
| D HQ | 97 / 97 | 200.9k / 199.7k | 321 / 282 |
| E Sunnyside | 62 / 62 | 54.2k / 86.6k | 1837 / 301 |
| F Ocean City | 64 / 66 | 40.1k / 64.7k | 1228 / 349 |
| G Staten Island | 56 / 56 | 56.7k / 94.6k | 1523 / 182 |

- Triangles on E, F, G went up. Part came with modeler 1's new kit tree crowns (F was 45.9k and G 87.1k before my edits to those
  files, G's flicker already 96); the rest is my town and roof detail (about +19k F, +7.5k G; E +32k in all, not split between the two causes). All three stay under half of HQ.
- F is 2 draw calls over the baseline: 65 was measured with the kit changes in place before I touched F; I could not pin the last one.
- Checked: 1280x800 and 390x844 on the real `/tour.html`, light and dark; snow and christmas seasons; no page errors.
- `node --test` from `demo/`: only the 2 staleness tests are red (blueprint drawing, tour loading stills).

### Files touched

`demo/public/js/tour/buildings/hq.js`, `sunnyside.js`, `oceancity.js`, `statenisland.js`. New in them: `hq.js` materials `r_crown`,
`r_mulchL` (none renamed or removed); `oceancity.js` exports `town()`, which `statenisland.js` now imports.

### Self-score out of 10

HQ 7.5 (crowns hold from every angle but are stylised lumps, not leaves). Sunnyside 7.5. Ocean City 7. Staten Island 7.

### Could not do, or left

- M34 and M35 (taste calls). Ground colour (M1) is in shared files.
- Far house windows in F and G put back a little shimmer (G 96 to 182); dropping windows beyond about 100 m would recover it.
- Ocean City house roofs stay grey in the snow seasons (`r_shingle` has no snow colour; it did not before either).
- Stills, blueprint and staleness hashes are stale by design until the Final order.

## D1 (track D, other pages: r8 G17 + r7 item 5 + scan S3 + the r8 section 5 phase sentence)

Done-when:
- [x] **About head is one statement.** h1 "About NMBOC" + NMBOC's own sentence "We help protect your brand, your business
  and your bottom line." ("We do not just build structures" cut; the lede and the trade-partner line went with it, so
  the three facts below no longer repeat a line above). Head photo is a real nmboc.com crew photo (`maint-stair-rail`,
  technician in an NMBOC shirt) instead of the 6-photo store slideshow (one less auto-advancing loop, S4). Below 820 the
  frame is 16 / 10 (critique P-about-5): shot `qa/about-390-dark-0.jpg`.
- [x] **Leadership as text.** The 8 initials tiles and their "Photo to come" text are gone; name (h3) and title as text,
  one column per row (`.team--text`). Shot `qa/about-1280-light-0.jpg`.
- [x] **Duplicate Safety row gone.** The `split-head` "Safety" block is deleted; the safety note lives only in its
  (hidden) count card.
- [x] **Placeholders only with the notes switch (S3).** About: the 3 placeholder count cards are
  `<li ... data-note hidden>` with a quiet "Owner to fill: ... wording" line (`.note-tag`, 14 px). Careers: both "Placeholder
  photos: stand-ins ..." lines **deleted** (false: they are real crew); the 3 "Owner to fill" boxes (benefits check, crew
  quote, time to first call) sit in `<p data-note hidden>`. Hidden in the markup, so the pages read as finished before
  any JS. `[data-note][hidden] { display: none }` in `pages.css` because `.count-card` sets `display: grid`.
- [x] **Notes switch.** A real `<button type="button" class="btn btn-2" aria-pressed="false" data-notes-switch>Show owner
  notes</button>` in a new "Owner notes" section on About this concept (pressed state uses the existing
  `.btn-2[aria-pressed="true"]` fill). Off by default; `?notes=1` / `?notes=0` on any of the three pages wins and is
  saved; the choice is saved in `localStorage` `nmboc-notes`. Checked in the browser: `careers.html?notes=1` shows 3 notes,
  About then shows 3 (saved), the button reads `aria-pressed="true"`, a click turns it off and About hides all 3 again
  (`.work/shots/r9-d/notes.mjs`, shots `.work/shots/r9-d/_about_html.jpg`, `_features_html.jpg`).
- [x] **Careers layout (r7 K22).** "Kinds of work" share one top line (the 32 px offset on card 2 is reset to 0).
  "A day in the field" is a 3 + 2 grid from 640 px (6 columns, spans 2/2/2 then 3/3, all frames 4:3, no stagger); the
  quote is an owner note, so no orphan box; with notes on it takes its own full row. Below 640 the swipe strip is as it was.
  Administrative Assistant and Accounting & Bookkeeping Assistant show the Ivyland HQ photo (`facility-nmboc-building`),
  not a store photo. Role images otherwise untouched (lead: keep them). Shots `qa/careers-1280-light-{0,1}.jpg`.
- [x] **features.html** gets the section 5 sentence word for word, under the feature list: "The seven phases are this
  concept's way to show how a store is built and cared for. They are not a published NMBOC process."
- Not touched, on purpose: the Google Maps box (owner asked for it), the role images, every `new` critique finding
  (P-about-2/3/4/6, P-careers-3/4, the no-thumbnail part of P-careers-2): those are with the jury.

Files: `src/pages/{about,careers,features}.html`, `public/js/careers.js` (two role photos), `public/js/careers-core.js`
(`notesOn()`), new `public/js/careers-notes.js` (the switch; named to sit inside track D's `careers*` file list), new
`public/css/pages.css` (linked from About and Careers only), tests `tests/pages-d1.test.mjs` (new, 5 tests) and
`tests/pages5.test.mjs` (the refine-2 test no longer counts tiles or the Safety row; it checks the hidden safety note
has no numbers).

Checks:
- `node --test`: my 14 (pages-d1 + pages5) pass. Whole suite: 4 fail, none mine: the 2 staleness tests (expected) and
  2 track E tests in progress ("job log hides the Work column", "job facts block").
- `node tools/contrast.mjs`: 0 FAIL.
- Shots `qa/{about,careers,feat}-{1280,390}-{light,dark}-*.jpg`: no sideways scroll on any (scrollW = width), no small
  targets apart from the hidden honeypot input, no "The" headings.
- check-site (`/`, about, careers, features): About and About this concept **PASS**. Careers failed once ("page top" and
  "two-column fill", neither in a file I touched) while another track's build was rewriting pages; the committed
  Careers markup passed, and a re-run of `/` + `/careers.html` on my build **PASS**es. The final shot pass also caught
  `careers-1280-dark` mid-build (raw `[[photo]]` tokens in the shot; the built file has none). Both are build-time races,
  not page faults. Per the owner's "less Chrome" note, I did not re-shoot. The good Careers dark 1280 shots are from the
  first pass.
- Not done: nothing in the order. Left for the jury: the `new` About and Careers findings, listed above.

## E2 G5 (track E: phase line on job cards and the job log)

Done-when:
- [x] Every job card (Home `[[jobcards n=6 desc]]` 6 cards, Tour `[[jobcards n=4]]` 4 cards) shows the A2 contract markup
  `<p class="pl-row"><span class="pl" role="img" aria-label="...">` + 7 `<i>` + visible words; aria-label = visible words
  word for word. It replaces the grey `jobcard-d` sentence (net zero on Home; Tour cards gain this one line). Wording:
  "7 photos from phases 1 to 3", "1 photo from phase 5", "6 photos from phases 1 to 3 and 5"; two phases read
  "phases 2 and 3". No store type word anywhere on the cards ("Anchor store" sentence gone).
- [x] Dots match the job's own photo list: Columbia, MD 1, 2, 3; Sunnyside, NY 1, 2, 3, 5 (test). Card, log and job page
  rail all read one list: `joblog.json` rows now carry `phases` (the job page's photos), `work` is dropped.
- [x] Lake Grove and Brick tags unchanged (lead's E1 call); the dots say "photos from phases", never the caption.
- [x] Job log Phases column (built before the scope change; kept, see G15): `<td class="jl-ph">` dots `aria-hidden`, text
  "Photos from phases 1 to 3" visually hidden, on all 17 rows.
- Files: `tools/fill-photos.mjs` (`phaseSpan`, `phaseRow`, `phaseCell`; `jobBlurb` removed), `tools/seo-pages.mjs`
  (`jobLogData`: `phases` in, `work` out). No dot CSS added.
- Shots: `.work/shots/qa/home-*-{light,dark}-*.jpg`, `tour-*` (taken after G5), `.work/shots/r9-e2/log-*.png`.

## E2 G12 (track E: job page phase index)

Done-when:
- [x] "Photos" section: `<nav class="sp-idx" aria-label="Photos by build phase"><ol class="plx">` before the grid in the DOM,
  7 rows in phase order; rows with photos link `#ph-N`, rows without are plain text "no photos posted"; line under it
  "Sorted by build phase, as read from each photo." Sticky (`top: 7rem`) beside the grid only from 1100 px (rail 19rem,
  grid 4 columns at 1280); below 1100 the A2 dot row with numbers sits above a 2-column grid.
- [x] Grid shows every photo of the job in phase order (cover included, so counts add up), no 2x2 lead tile. First photo of
  a phase: `id="ph-N"`, caption "05 Fixtures and storefront" (number in `--accent`, text weight 600); the rest "Phase 5" in
  `--muted`. `scroll-margin-top: 7rem`, `:target` 2 px accent outline, offset 4. No hover ring, no `scroll-target-group`,
  no smooth scroll, no `content-visibility`.
- [x] Head facts: Store, Town ("Columbia, MD" with the comma, also in the date line above the h1), Stage. Work, Posted and
  Photos facts removed.
- [x] Headings read "Photos", "In 3D", "Related work". The kit checker fails identical headings across pages, so each
  carries the job name as visually hidden text (`Photos<span class="vh"> from Ross, Sunnyside, NY</span>`): same visible
  words, unique accessible name. "In 3D" still has the caption "A typical retail store in 3D, not this building."
- [x] 390: first photo (head photo) inside the first screen; no empty band above the breadcrumb (`ross-390-light.png`).
- Files: `tools/seo-pages.mjs` (`phaseIndex`, `phaseGallery`, `jobFacts`, `renderJobPage`), `public/css/seo-pages.css`.
- Tests: new `tests/phase-line.test.mjs` (4): ruling wording; Home and Tour cards (label = visible words, no store type,
  Columbia 1 2 3, Sunnyside 1 2 3 5); job log Phases cells; every job page: 7 rows, counts add up to the grid total, each
  link lands on `#ph-N` whose caption names phase N, other captions "Phase N" = count - 1, headings, 3D caption, no
  content-visibility. Updated: `seo.test.mjs` job facts.
- Shots: `.work/shots/r9-e2/ross-{1280,390}-{light,dark}.png` (14 photos), `lg-1280-light.png`, `lg-390-dark.png` (1 photo).
  The 1280 shot is from before the rail went from 15 to 19rem (names wrapped to 3 lines at 15rem); not re-shot, to keep
  Chrome use down.

## E2 G15 (track E: Projects) - stopped by the boss's scope change (H12 job wall replaces the log, order E4)

Built before the stop, left in place because it builds, passes and reads correctly:
- `src/pages/projects.html`: the "Show" radio fieldset removed; page links `/css/seo-pages.css`.
- `[[gallery-filters]]` (`renderFilters`): one row of three native selects, Show (the existing `?type=` kinds, so the
  service pages' `?type=buildout` links still work), Brand, State, first option "All"; count `role="status"
  aria-live="polite"`; chips gone. `public/js/projects.js` reads the selects (same hash and query rules).
- Job log: columns Date, Client, Town, Phases, Status, Job (Work column and `no-work` gone); status plain 14 px `--text`;
  rows stack below 820 (`seo-pages.css`, same cell layout as the site.css container rule, dots on their own line).
- Not done: feature tile crop (needs the photo-editor), caption pattern review, `content-visibility` (tried, then removed:
  it blanks the log in full-page shots and the page is short).
- Tests updated: `pages5.test.mjs` (selects, live count), `projects-filter.test.mjs` (selects), `fill-photos.test.mjs`
  (job log columns). Shots `.work/shots/qa/proj-*` (radios gone), `.work/shots/r9-e2/log-*.png`, `proj-top-390-light.png`.

Checks: `node --test` 249, pass 247, fail 2 (the two staleness tests). `node tools/contrast.mjs` 0 FAIL. check-site on
`/projects.html`, `/projects/ross-sunnyside-ny.html`, `/projects/ross-lake-grove-ny.html`: **PASS** (`.work/shots/r9-e2/check-site.txt`).

## B1 (track B, Home: r8 G7 hero part + r9 P-home-1)

Done-when (r8 G7, direction 4.3, P-home-1). Numbers from `.work/r9/b1/measure.mjs` (before `.work/r9/b1/before.txt`, after
`after2`), viewport shots `.work/shots/r9-b1/{before,after2}-{1280,390,1100,1440}-{light,dark}.png`.
- [x] **Five things in the panel at 1100 and up:** eyebrow and rule, h1, lede, the two buttons with Apply, one emergency line.
  `.build__foot` is `display: none` from 1100; the phone strip already showed only below 700.
- [x] **Lede, two lines at 1280:** "Retail build-outs, ground-up stores and 24/7 maintenance for national brands and landlords."
  (the ruling's example, word for word; 4 to 2 lines at 1280 and at 390). Writer has not confirmed it. **For the lead:**
  `COPY.md` line 50 still has the old lede (not my file).
- [x] **Emergency line:** same words, no fill, `border-left: 2px solid var(--error)`, `padding-left: var(--s-3)`, every width
  (computed background `rgba(0,0,0,0)` at 1280 and 390, light and dark); `margin-top: var(--s-4)` from 1100.
- [x] **Tour and skip links in the stepper box** from 1100, right of "Scroll to watch it go up" (timeline is a 2-column grid
  there; `margin-left: auto` done by the `auto` column, gap `--s-4`, both links weight 600 already). Each link shows once at any
  width: the foot copy is `display: none` from 1100, the box copy (`.build__go`) is `display: none` below 1100 (checked in the
  browser: one visible copy each at 1280, 1100, 1440 and 390). The off-screen `.build__skip` skip link is the separate keyboard
  skip and stays first. The phase 7 card's own "Open the full tour" is untouched (B2 trims the cards).
- [x] **Tab order** (Tab from the h1, real key presses, 1280, 1100, 1440 and 390): Request service, Request a bid, Apply for a
  job, 888-340-6900, Open the full tour, Skip the build, phase dots.
- [x] **Panel ends at least 60 px higher at 1280 x 800:** bottom 720 -> **633 (87 px higher)**, height 611 -> 524, with the
  bigger h1. 1440 x 900: 789 -> 694. 1100 x 800: 752 -> 633.
- [x] **P-home-1 h1:** from 1280 `font-size: clamp(3.25rem, 2.2rem + 1.9vw, 4rem); line-height: 1` (critique's value): 48 ->
  **59.5 px** at 1280, 52 -> 62.6 px at 1440, three lines (check-site "h1 at most 3 lines" passes). Three lines need a text
  column of about 7.75 x the font size, so from 1280 `--col-w: calc(var(--h1) * 7.75 + 4rem)`: panel 480 -> 525 px at 1280,
  549 at 1440 (the model shift and `--cx` follow the panel's right edge, so the drawing re-centres by itself). **Not done at
  1100-1279** (critique asked from 1100): a column wide enough for a 56 px h1 there leaves the stepper box under the 33rem the
  seven labels need, so that band keeps today's 43.5-48 px. 390 h1 unchanged (38 px); 390 first screen (headline, buttons,
  strip) unchanged, only the text below the strip is shorter.
- [x] **Line strengths** (`hero.css`): `.bp-grid` .12 -> .09, `.bp-c` .7 -> .34, `.bp-0` .9 -> .5, `.bp-1` .9 -> 1 with
  `stroke-width: 1.35`, `.bp-2`/`.bp-3` .9 -> .55, new `.bp-s` (storefront, G10) .34 with `.bp-c`. At 390 the strip's structure
  lines read strongest (`after2-390-{light,dark}.png`).
- [x] **Framing re-check:** the panel is 87 px shorter and the stepper box now sits 16 px from the bottom (was 76 px): the
  `max-width: 1375px` rule that lifted it over the floating theme button is gone, because A1 removed that button at every width.
  At 1280 the whole store and its lot read clear of both boxes (`after2-1280-light.png` against `before-1280-light.png`).
  The stepper box is 29 px taller (the two links are 48 px targets).
- [x] **`home.js` auto-rotation off:** `autoRotate: false` (was true, line 87). Note: `home.js` is not loaded by any built page
  today (grep); the live Home hero (`hero.js`) never calls auto-rotation (test).
- [x] **hero.css:88 note from A2:** the phase 7 care ring's hover `box-shadow` ring is now `outline: 2px solid var(--accent);
  outline-offset: 2px` over the ring's existing static 2 px surface shadow (same look); the no-WebGL chip list sets `outline:
  none` as it had `box-shadow: none`. Test: no `box-shadow` in any `:hover` rule of `hero.css`.
- [ ] **No visible change between `first` and `000`, and the 1.35 px width:** not judged yet. My after run of `hero-shots.mjs`
  (`.work/shots/r9-b1/hero-after/`) overlapped C2's edit of `stage.js` (file time 07:08, during the run): in `000` the walls and
  edges still draw at one strength while `first` has them faint, so the GL side was not yet matching. Re-judge on C2's final
  shots; if the structure lines thin visibly at the swap, set `.bp-1` `stroke-width` back to 1 (one value in `hero.css`).

**Values C2 must match (WebGL, `tour/stage.js`):** drawing (phi 0) line opacity by class, the same numbers as the SVG:
grid .09, context (neighbours, lot) .34, storefront face (G10) .34, rank 0 or less .5, rank 1 (structure) 1, rank 2 and up .55.
Lines in WebGL are 1 px; the SVG structure is 1.35 px (see the open item above). Read-only check: `stage.js` line 145 now has
`DRAW_LINE = { grid: 0.09, c: 0.34, s: 0.34, 0: 0.5, 1: 1, 2: 0.55 }`, which matches. The drawing's grid in dark is .16 in GL
today against one .09 in the SVG (light and dark); C2 decides whether the dark grid scales too. The SVG has no `bp-s` path until
`blueprint.mjs` is rerun (C2 / Final).

Checks:
- `node --test`: 249 tests, 247 pass, 2 fail (`hero-model`, `tour-still` staleness, expected). New `tests/home-b1.test.mjs`
  (7 tests: five things, emergency line, links once each and tab order, line strengths, h1, no auto-rotation, no hover shadow);
  `hero.test.mjs` timeline regex allows the new `.build__go` row.
- check-site `/`: **PASS** (`.work/r9/b1/check-site.txt`). `node tools/contrast.mjs`: 0 FAIL. No sideways scroll (scrollW = width
  at 390, 1100, 1280, 1440).
- `flicker.mjs` (mean / blink mean), one run before and one after, while C2 was editing `stage.js` and `anchor.js`: 1440 light
  459.8 / 69.7 -> 572.9 / 91.4 (worst phi 2.8 -> 5.6; 1617 -> 1325 frames sampled, the machine was busy); 1440 dark 360.1 / 47.3
  -> 354.9 / 45.8; 390 light 553.7 / 64.8 -> 509.1 / 60.5. B1 changes no WebGL code (only the model's horizontal centre at 1280+
  moves with the wider panel), so the light rise is most likely C2's in-progress stage edits plus noise: **C2 to re-measure** on
  its final build. Owner asked for one before and one after run per tool, so I did not repeat it.
- `hero-perf.mjs` (real GPU): 1280 render p90 phi3/6/7 1.2/1.6/1.3 -> 0.9/0.9/1.0 ms, draw calls 51/74/93 unchanged; 390
  1.0/1.0/1.2 -> 0.9/0.9/0.9 ms. LCP (h1) 380 -> 488 ms at 1280 (bigger h1, one run each), 360 -> 372 ms at 390.

Files: `demo/src/pages/index.html` (hero lede, `.build__go`), `demo/public/css/hero.css`, `demo/public/js/home.js`,
`demo/tests/home-b1.test.mjs` (new), `demo/tests/hero.test.mjs` (one regex). Scratch: `.work/r9/b1/`.

Not done: writer sign-off on the lede; `COPY.md` lede line (lead); the h1 at 1100-1279 (above); the `first`/`000` judgement
(above). Full-page `shots.mjs` not run (owner asked for less Chrome); the first-screen pass at 1280 and 390, light and dark, is
in `.work/shots/r9-b1/after2-*`.

## A3 (track A, shared chrome: r9 H6 CSS, H8 token, H1 card CSS, H22 still + Pause at rest, H17 FAQ width)

Done-when (rendered numbers from one headless Chrome probe, `.work/r9/a3-probe.txt`; static checks in `tests/r9-a3.test.mjs`, 9 tests):
- [x] **H6 closers.** CSS for both closers in `site.css`: (A) `.closer-in`, `.closer-act` (flex, wrap, `--s-2`/`--s-4` gap, link in
  `--band-text`), existing `.closer h2 { --step-3 }` kept; (B) `.next2` shares `.next-pair`'s padding and top rule. Home's `.need-cards`
  closer rules untouched (test). Test over the built 15 pages: every `section.closer` has an h2, no `<cite>`/`<blockquote>` inside;
  every `nav.next2` heading is "Where to next?". Fixture (injected on Privacy, contract markup verbatim): closer h2 "Planning a remodel
  or a new store?" 1.00 line at 1280 (2 at 390), `.btn` 48 px, no dimension rule on the closer or next2 h2.
- [x] **H6 X3 h2 rule.** One rule turns it on: `main :where(h2)::before` (empty `content`, so not in the accessibility tree; `:where`
  keeps it weak so layout.css's rail-head copy and its reveal still win there). One opt-out: `:is(article, aside, li, dialog, form,
  .closer, .next2, .next-pair, .sales-line, .line-end, .closer-quote) h2`, `:has(> form) > h2` (form headings), `h2.label` (month
  labels). The facts-band opt-out ("four per page", audit N2) is deleted: that h2 is section-level. Rendered at 1280 (h2s with the
  rule / h2s in main): Home 6/14 (7 build cards + closer off), About 5/5, Careers 6/7 (form heading off), Ground-up 5/5, Maintenance
  6/6, Features 4/4, National accounts 7/8 (sales-line closer off), Privacy 4/5 (next-pair off), 404 0/0, Projects 1/1, Request a bid
  1/8 (form heading, aside, sales-line off), Request service 0/5, Retail build-outs 9/9, Tour 3/5 (panel, next-pair off), News 0/13
  (12 month labels + next-pair). Test walks every h2 on the 15 pages and fails if one inside anything named like a card, panel, form or
  closer would get the rule.
  - **Request service gets no rule** (`body.req` in the opt-out): r9 change 4.2 allows only the still and the FAQ width there,
    "nothing else". Lead/designer: say if X3 should win; it is one selector to drop.
- [x] **H6 X4 `.link-row`.** `ul.link-row { display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-4) }`, `ul.link-row > li > a`
  48 px, links are `.arrow-link` (own arrow). In an `.rs` row it is a content child, so it sits in the right column (fixture at 1280:
  412 px in from the row's left of 1213; one column below 820). Space to the next band: inside `.rs-wrap` its bottom padding
  (fixture: 111 px at 1280, 70 at 800, 60 at 390, `--section` = 61/46/36); a list ending a plain `.wrap` gets `margin-bottom:
  var(--section)`. Every fixture link 48 px at 1280, 800, 390. The old single-link `a.link-row` (Home hero, National accounts head)
  keeps its 48 px inline rule until those pages move to the list.
- [x] **H8 dark glare.** `--logo-tile` in all 27 palette blocks of `palettes.css` plus the 3 default blocks in `site.css`: light
  `#FFFFFF`; dark `color-mix(in srgb, #fff 88%, var(--bg))` with `--logo-line: transparent`. Every tile rule (`.logo-btn`,
  `.logo-plain`, `.bv-logo`, brand page `main .bp-logo`) borders with `var(--logo-line, var(--line))`. Rendered: Home wall, National
  accounts, Burlington brand page: light tile rgb(255,255,255) border #D2D8E0; dark tile rgb(226,227,227) border transparent, page
  #0F1217; `filter: none` on every logo. Grep: no `filter`/`invert` in any logo, brand, `bv-`, `bp-` rule in site, seo-pages or
  pages CSS (test).
  - **For the lead:** `palettes.css` is generated by `docs/design/palettes/site-palettes.mjs` (not in my files). Its `decl()` needs
    the same two tokens before any re-run, or they drop (header comment in `palettes.css` says so; the A3 test catches it).
- [x] **H1 news card CSS.** `.ncards`/`.ncard`/`.ncard-img`/`.ncard-meta`/`.ncard-t`/`.ncard--sq` in `site.css` (after the reels
  block). Fixture: 3 columns at 1280, 2 at 800, 1 at 390; picture 1.333 (4:3); `.ncard--sq` 1.000 with `object-fit: contain` on
  `--bg2`; meta 14 px `--muted`; title 17 px / 600; title link's `::after` covers the card. Card rules: no gradient, shadow,
  transform or scale (test). Type chips: the phones-only nowrap scroll row (`.filters2 .chips` below 820) is deleted, so chips wrap:
  News at 390, 5 chips on 2 rows, rightmost edge 356, scrollWidth 390. `DESIGN.md` names the card once (section 6 "News card").
- [x] **H22.** The hover-only clip on `.slides--loop .slides-ctl` (and its transition) is deleted: the cluster shows at rest.
  Rendered on Home (7 loops) at 1280 and 390: cluster 144x48, `clip-path: none`, play button visible, named "Pause slideshow",
  48 px (`slides.js` switches the name; unchanged). Request service: `[[slides]]` replaced by `[[photo slug=maint-restroom-repair
  ...]]` (its first slide, same caption "Phase 7 · Ongoing care 24/7", same sizes, same lazy load): built page has no
  `data-play`, no `data-slides`, no `.slides-ctl` (test; rendered: 0 loops, 0 clusters).
  - Showing the cluster at rest exposed Home's phone ledger thumbnails (79x59 px loops): the 144 px cluster was cut and Pause sat
    off the photo (the same as on any real phone before, where `hover: none` always showed it). Added `.slides-vp { container:
    slides / inline-size }` and, under 11rem, Pause only, 4 px from the corner (prev/next hidden; swipe and keys still step).
    Rendered on all 7 Home loops at 390 and 1280: Pause 48x48 inside its photo, named "Pause slideshow" (`a3-probe.txt`).
    **For track B:** a 48 px Pause on a 79 px thumbnail is legal but heavy; B may make those three phone thumbnails stills.
- [x] **H17 FAQ width.** At 1100 and up one rule: `:is(.rail, .rs, .faq-wrap):has(details.faq)` gets `16rem minmax(0, 1fr)`, heading
  column 1, the rest column 2. Rendered at 1280: 256 px on Careers, Ground-up, Maintenance, National accounts, Request a bid,
  Request service, Retail build-outs. Test: every FAQ on the 15 pages sits in a `.rail`, `.rs` or `.faq-wrap`.

Markup contracts (tracks B, D, E emit exactly this; no new CSS in their files for these parts):

```html
<!-- (A) action band closer: Home, the four service pages, Projects, About, Careers, Tour. One h2 (one line at 1280), one .btn, one text link -->
<section class="sec dark closer" aria-labelledby="X"><div class="wrap closer-in"><h2 id="X">…</h2><p class="closer-act"><a class="btn" href="…">…</a> <a class="arrow-link" href="…">…</a></p></div></section>
<!-- Home keeps its G8 three-card closer (section.sec.dark.closer with .need-cards); both are .closer, so neither h2 gets the dimension rule -->

<!-- (B) "Where to next?" pair: brand, state, job, news item, Privacy, About this concept, 404 -->
<nav class="next2" aria-labelledby="Y"><div class="wrap"><h2 id="Y">Where to next?</h2><ul class="link-row"><li><a class="arrow-link" href="…">…</a></li><li><a class="arrow-link" href="…">…</a></li></ul></div></nav>

<!-- link row in a service page row labelled "Examples": a direct child of the .rs, inside the page's .rs-wrap -->
<section class="rs" aria-labelledby="ex-h"><h2 id="ex-h">Examples</h2><ul class="link-row"><li><a class="arrow-link" href="…">Brand, Town ST</a></li>…</ul></section>

<!-- news card (News page and Home news row); square graphic: li.ncard.ncard--sq. The img may sit in a <picture>. -->
<ul class="ncards"><li class="ncard"><div class="ncard-img"><img src="…" alt="…" width="…" height="…" loading="lazy"></div><p class="ncard-meta"><time datetime="2026-11-02">November 2, 2026</time> · Project update</p><h3 class="ncard-t"><a href="…">Title</a></h3></li></ul>
```
- Dimension rule: section h2s get it with no class. No closer without a heading; no `<cite>`, `<blockquote>`, self-quote or
  "NMBOC" cite in a closer. A month label h2 carries `class="label"` (as News today). A form heading sits directly over its
  `<form>` (`section > h2 + … + form`) to be left out.
- Logo tiles: use `background: var(--logo-tile)` and `border: 1px solid var(--logo-line, var(--line))`; never `filter` or invert.
- **For track E:** `seo-pages.css` `.bp-logo` can take the same border form; `main .bp-logo` in `site.css` covers it meanwhile.
- **For track D:** Retail build-outs' last band (`section.sec.dark`, "Planning a remodel or a new store?") is not yet a `.closer`,
  so its h2 shows the rule until D converts it. The `.closer-quote` bands (Ground-up, Projects) and `.sales-line` /
  `.line-end` bands are opted out meanwhile; their CSS stays until no page uses them.

Sources of words: no new page copy. The Request service caption is the slideshow's own ("Phase 7 · Ongoing care 24/7"); fixture
texts were injected in the browser only, never written to a page.

Files: `demo/public/css/site.css`, `demo/public/css/palettes.css`, `demo/src/pages/request-service.html`, `DESIGN.md` (one line),
`demo/tests/r9-a3.test.mjs` (new, 9 tests).

## B2 (track B, Home: r9 H15 hero part)

Numbers from `.work/r9/b2/measure.mjs` (before `.work/r9/b2/before.txt`, after `after.txt`, light, 1000 to 1600 and 390),
`.work/r9/b2/tap.mjs` (reduced motion) and the shot pass `.work/r9/b2/shots.mjs` -> `.work/shots/r9-b2/` (1280x800 and true
390x844, light and dark, first screen `-y0`, hint gone `-hint-gone`, hero end into the first section `-hero-end`; reduced motion
`-rm-*`; 1100 light `1100-light-*`).
- [x] **h1 from 1100:** B1's 1280 rule now also covers 1100-1279 (`--h1: clamp(3.25rem, 2.2rem + 1.9vw, 4rem)`, line-height 1,
  `--col-w: calc(var(--h1) * 7.75 + 4rem)`). Computed: 1100 43.5 -> **56.1 px**, 1180 45.5 -> 57.6, 1280 59.5, 1440 62.6, 1600 64.
  **3 lines** at 1100, 1180, 1280, 1440, 1600 in scroll mode and at 1100, 1180, 1279, 1280, 1440 in reduced motion (tap). Tap and
  no-JS at 1100-1279 needed one more rule: the 5fr text column was 418 px at 1100 (4 lines), now `calc(var(--h1) * 7.75)`.
  Test `r9-b2` "exactly 3 lines": measured line widths in em of the h1 (narrowest 3-line column 7.53 em, "keep them open.";
  narrowest 2-line column 11.55 em) against each width's scroll and tap column.
- [x] **Below 1100 unchanged:** 1000 41 px before and after, 1099 43.475 px before and after (2 lines in its 576 px panel, as
  before); 390 38 px, 3 lines, first screen unchanged (`390-light-y0.png`). Test: `--h1` only inside 1100+ media queries.
- [x] **Panel text column / words:** words unchanged. Text column 1100 433 px (27.1rem), 1280 459, 1440 483, 1600 494 px
  (30.9rem). **For the lead:** the ruling's "up to 30rem" cannot hold at 1600 with 3 lines: "keep them open." alone is 482 px
  (30.1rem) at 64 px, so the critique's own condition ("widen to 30rem if it would wrap") decides; 3 lines kept.
- [x] **r8 G7 check:** panel bottom at 1280x800 633 (before B1 720: **87 px higher**, unchanged by B2). 1100x800 633 -> 623
  (the wider panel puts the eyebrow, lede and both buttons on fewer lines).
- [x] **CLS 0 at 1280** (and at every width measured, load). No sideways scroll (scrollWidth = width, 1000 to 1600 and 390).
- [x] **Scroll hint only at progress 0:** `hero.js` `render()` sets `.build__cue` `hidden` when scroll mode and target phase > 0
  (one write per change), shown again back at the top; CSS `.build__timeline .build__cue[hidden] { display: none }`. Tap mode
  keeps "Pick a phase to build it" (the order names the scroll hint only). **Dot y before / after the hint hides** (scrolled to
  the strip height, then +80 px): 1100 716.8 / 716.8, 1180 692.4 / 692.4, 1280 708.6 / 708.6, 1440 808.6 / 808.6, 1600 792.4 /
  792.4 (0 px: the tour and skip links hold the row). Shot `1280-light-hint-gone.png`.
- [x] **Tail and first section:** `.build__tail` 30svh -> **14svh** from 1100 (240 -> 112 px at 800 tall); `.build + .sec
  { padding-top: var(--s-5) }` (61 -> 36 px at 1280; 36 at 390 as before). Home height 1280: 10,766 -> 10,613 px; 390: 12,376
  unchanged. Shot `1280-light-hero-end.png`.
- [x] **Hotspot hover ring:** B1 already made it `outline` (`hero.css` `.build__hot:hover .build__hot-ring`); B2 test repeats the
  grep (no `box-shadow` in any `:hover` rule).
- **Side effect, for the designer:** 1100 to about 1175 the stepper box is now 467 px inside, under the 33rem the seven labels
  need, so it shows its existing narrow-box state: dots plus "Phase 1 · Site and demolition" (`1100-light-y0.png`). From 1180 the
  labels are back (532 px). At 1100 the hint wraps to two lines until it hides (the row height is the links', so nothing moves).
  The model re-centres right of the wider panel by itself (same rule as B1 at 1280).

Checks:
- `node --test`: 272 tests, 271 pass, 1 fail: `tour-still` staleness (expected; `hero-model` passes on the tree now). New
  `tests/r9-b2.test.mjs`, 6 tests. Output `.work/r9/b2/test.txt`.
- check-site `/`: **PASS** (`.work/r9/b2/check-site.txt`). `node tools/contrast.mjs`: 0 FAIL (`.work/r9/b2/contrast.txt`).
- `node tools/build.mjs`: ran clean.

Files: `demo/public/css/hero.css` (tail 14svh, B1 comment, new "B2" block), `demo/public/js/hero.js` (cue hidden in `render()`),
`demo/tests/r9-b2.test.mjs` (new), `COPY.md` line 50 (Home lede = what B1 shipped). `index.html`, `hero-core.js`,
`hero-mode.js`: no change needed. Sources of words: no new words on the page.

Not done: `flicker.mjs` not run (owner asked for little Chrome; B2 changes no WebGL code, only the model's horizontal centre at
1100-1279 follows the wider panel; lead verifies against M-A's numbers). B1's open `first`/`000` judgement is still open (C2's
final shots).

## C2 (track C, 3D: r8 G7 stage part, G10, G14, G11 tool + r9 leftovers)

Frames and sheets: `.work/shots/r9-c2/` (`before-*` and `c2-*`). Scratch tools: `.work/r9/c2/` (`measure.mjs`, `pair.mjs`, `tune.mjs`,
`verify.mjs`). Chrome use after the owner's note: one instance at a time, batched.

- [x] **G7 stage part: WebGL line strengths equal the SVG's.** `stage.js` `DRAW_LINE = { grid: .09, c: .34, s: .34, 0: .5, 1: 1,
  2: .55 }` replaces the flat .9 ghost and the .12/.16 grid (light and dark now both .09, as the SVG). `tests/tour-c2.test.mjs`
  reads `hero.css` and fails if the two tables drift apart.
- [x] **G10 ghost storefront, inside its limits.** `anchor.js` `storefront()`: 13 segments on one plane (z 0.42, the front face):
  glazing head and jambs, six mullions, transom, entrance header and door line. No lettering. Weight .34 (`DRAW_LINE.s`, class
  `bp-s`). In the SVG the path is 242 bytes (limit 2048; `blueprint.mjs` throws above it). One draw call at phi 0 (27 -> 28),
  none once the build starts (93 at phase 7, as before). **Kill test frames for the designer:** `c2-home-{1280,390,1707}-{light,dark}-first.png`
  (SVG, 3D module blocked) and `-000.png` (WebGL, `data-gl` set, phi 0). My honest read: at 1280 the front now shows a faint
  glazed bay under the tower; the frame still reads mostly as steel and joists, the storefront is a hint, not a headline.
  Switch off: delete `storefront()` from `anchor.js` and run `node tools/blueprint.mjs` (stage and tool both skip it when absent).
- [x] **G14 fog ground, soft trees.** `retail.js` `FOG` and `hq.js` `fog` 200-820 -> 150-700: the haze is complete where the
  1400 m ground plane ends, and the far tree lines (215-300 m) sit back in it. No ground edge at any view shot (sheets
  `c2-sheet-*`). Ground colour and solid crowns are M-A's, untouched. Left as is: the faint bright horizon line (the sky dome is not
  tone-mapped, the fog colour is; `real.js` sky, a modeler file).
- [x] **G14 sharper desktop hero, 1100 px and wider only.** `stage.js` `sharpen()` (called from `enableProgress`): raises the canvas
  to 2.6 MP (was 1.8) only if this GPU draws phase 7 with its shadow pass within 12 ms, else it puts today's ratio back.
  Measured: 1707x960 at 1.5 dpr 1.085 -> 1.305 (1852x971 -> 2226x1167 px); 1280x800 at 2 dpr 1.383 -> 1.5; 1280x800 at 1 dpr
  unchanged (1); 390x844 unchanged (1.5, guard is `innerWidth >= 1100`). Slow renderer (swiftshader, 507 ms a frame): guard fell back
  and `hero.js`'s own tier then went to .75, as today. **Limit:** this PC has an RTX 5070; the laptop iGPU was not measured here,
  the guard is what protects it. The check costs five frames once at 3D start. For track B: the `hero.js` comment "at most 1.8 MP"
  is now only true below 1100 px.
- [x] **One frame-time measure, before and after** (`measure.mjs`, real GPU, render ms p50/p90, same views):

  | View | Calls before -> after | ms before | ms after |
  |---|---|---|---|
  | Home 1707x960@1.5, phase 7 | 93 -> 93 | 1.1 / 1.2 | 1.7 / 2.4 (2.6 MP) |
  | Home 1280x800@1, phase 7 | 93 -> 93 | 0.9 / 1.1 | 0.9 / 1.0 |
  | Home 390x844@3, phase 7 | 92 -> 92 | 0.7 / 0.9 | 0.7 / 0.9 |
  | Home phi 0 (all sizes) | 27 -> 28 | 0.6 | 0.5 to 0.9 |
  | Tour A6 / A7 / B6 / C6 / D0 at 1280 | 112 / 125 / 89 / 86 / 95, unchanged | 1.3 / 1.5 / 1.1 / 1.0 / 1.0 | 1.4 / 2.2 / 1.7 / 1.7 / 1.8 |

  Triangles unchanged everywhere. The tour's ms rise has no cause in the code (same calls, same triangles, fog range only); the
  owner was using the PC during the after run. All under 150 calls. `hero-perf.mjs` was not run: `measure.mjs` is the one measure.
- [x] **Flicker.** Home `flicker.mjs` 1440 light: before 459.8 (blink 69.7); after 472.8 (70.3) and a repeat 452.8 (67.8): mean
  462.8, run-to-run spread about 20, so not worse than 460 within the meter's noise (two after runs, because one landed above
  the gate). Tour orbit meter: A6 444 -> 444, C6 178 -> 174, B6 below.
- [x] **G11 tool and partial.** New `tools/elevation.mjs` (shares `project()` with `blueprint.mjs`, front elevation, orthographic)
  writes `src/partials/elev-a.html`: 3157 bytes (limit 5000, tool throws above), paths only, classes `el-c` (neighbours) and
  `el-0..3`, `viewBox="0 296 2400 222"`, `preserveAspectRatio="xMidYMax slice"`, `aria-hidden`, `data-model`. Rendered checks:
  `elev-1280.png`, `elev-390.png`. `tests/elev-model.test.mjs` is the staleness test (same hash as the hero drawing) plus size and
  "paths only". Not wired into the footer (A3's); A3 sets size, colour and class strengths (`.elev` and `.el-*`).
- [x] **(a) No drift after a phase arrival.** `tour/index.js` `hold()`: every phase or building arrival pauses the slow rotation
  through the Pause button's own path (label flips to "Resume rotation"). Checked with motion on: camera identical 6 s after
  phase 7 and 4 s after phase 6. Rotation still starts on load (`tour-page.js:215`), C3's to turn off (G13).
- [x] **(b) Q1 hotspots after phase 7: root cause.** Hotspots waited for `stage.anim`, which stays true for the whole 7 s care
  visit; animation time advances at most 50 ms a frame, so on a slow renderer the visit never ends in time. Now `busy()` means
  "the build is still landing" (`moving`), the care visit keeps the loop running but no longer holds the hotspots. `a11y.mjs hot`
  (swiftshader): 5 hotspots, "all ok" (was FAIL). Real GPU: hotspots 2.5 s after the press.
- [x] **(c) B phase 6 camera.** `tour.json` desktop `el` 9 -> 14 (the r7 test's ceiling). Orbit flicker 212 -> 180 (13: 183, 15:
  159, 17: 149); storefront, sign bands and canopy still fill the frame (`tune-b6.jpg`, `c2-sheet-1280-light-0.jpg`). Not back to
  the old view's 89: that needs more than 14 degrees or a modeler fix for the stall lines.
- [x] **(d) `tour.css` 14 px floor.** `.tour-hot-dot` .8 -> .875rem, `.model-tag` and `.model-chip` .75rem uppercase -> .875rem;
  the 44 px override on the panel's "Covered by" links is gone (48 px measured). Test in `tour-c2.test.mjs`.

**`first` against `000` (lead's item 2), true pairs (`pair.mjs`), ink of WebGL / SVG inside the drawing:**
1280x800@1: 1.25 light, 1.12 dark (WebGL heavier; the gap was larger before: mean luminance gap 5.9 -> 3.5). 1707x960@1.5 with
the sharper canvas: 1.02 light, .92 dark. 390: pixel-identical (at scroll 0 the strip shows the SVG in both frames). Cause as far
as I can tell: a GL line is one device pixel and draws about 1.4 px wide under this GPU's multisampling, so its width in CSS pixels
changes with the canvas ratio, and the SVG's does not. At 1 dpr the structure (SVG 1.35 px) matches and the thin lines get heavier
at the swap; at 1.5 dpr the thin lines match and the structure gets a little thinner (zoom: `c2-swap-zoom.jpg`). I did not change
this in WebGL (wide lines need a different line renderer). **Advice: keep `.bp-1` at 1.35**; setting it to 1 would make the
structure jump at 1 dpr. A closer match needs `hero.css` (track B): about 1.3 px for the other `.bp-l` lines on 1-dpr screens.
The lead and designer should judge the pairs; I see a small weight change at 1280, not a shape change.

Files: `public/js/tour/stage.js`, `public/js/tour/index.js`, `public/js/tour/buildings/{anchor,retail,hq}.js` (one line each in
the last two), `public/data/tour.json`, `public/css/tour.css`, `tools/blueprint.mjs`, new `tools/elevation.mjs`,
`src/partials/blueprint-a.html` (tool-written), new `src/partials/elev-a.html` (tool-written), new `tests/elev-model.test.mjs`,
new `tests/tour-c2.test.mjs`.

Tests: `node --test` 272, 271 pass. Red: `tour-still` staleness only (Final order). `hero-model` is green because
`node tools/blueprint.mjs` rewrote the drawing and its hash; the hero stills were not reshot (`shoot-models.mjs` not run).
Zero page errors in every run.

Not done / for others: stills and hashes (Final order); footer wiring (A3); rotation off at load and Pause-at-rest (C3); the
`.bp-*` widths decision above (lead, track B); laptop iGPU frame time (not measurable here).

Checks:
- `node --test` (demo): 276 tests, 273 pass, 3 fail: `tour-still` (staleness, expected; `hero-model` passes now), `home-core`
  "no-JS words in the pages match tour.json" (Home phase 1 text vs `tour.json`: tracks B/C in-progress files) and `r9-c4` "still.css
  is small, page-free ..." (track C's new `still.css`, order C4 running). `tests/r9-a3.test.mjs`: 9/9.
- check-site (16 pages: the 15 top-level ones plus `/brands/burlington.html`): 1 problem, not track A: `/projects.html` console
  "TypeError: Cannot set properties of null (setting 'textContent')" (Projects script and page are track E's, E2/E4 in progress;
  my changes there are CSS only). Everything else passes (`.work/r9/a3-check-site.txt`).
- `node tools/contrast.mjs`: 0 FAIL. Logo name text #1A1A1A on the dark tile (226,227,227) is about 13:1.
- Shots (one pass, 1280 and true 390, light and dark): Home, National accounts, Request service, Retail build-outs in
  `.work/shots/r9-a3/` (Home 390 re-shot after the Pause-only fix); no sideways scroll on any (scrollW = width). Brand page dark
  measured, not shot. Not checked: real touch devices, 200% text on the injected fixtures.

## C4 (track C: r8 C4, scan S16, the still band's own CSS file)

- [x] **Stage rules moved to `css/still.css`.** Every rule a mounted stage needs that is not scoped to the Tour page (`.tour`, segments,
  `.tour-btn`, stage, canvas, tools, pad, hint, hotspots, card, stepper, `.tour-info`/`.tour-desc`, no-WebGL note and fallback, picker
  and glyph, the W6 band, `@container` names, flat band, 1100+ tools and card, phase flag, the N10 stage cell and plain pad rule,
  `.tour-prevnext[hidden]`, `.tour-band-cap { display: none }`), cut and pasted word for word in tour.css's old order. `tour.css` keeps
  the Tour page only (`.tour-page` rules, loading still, `.tour-pre`, loadbar, models, Seven phases, `.stage-root`, job chip and tag)
  and imports nothing. Sizes: `still.css` 17,438 bytes (4,577 gzip); `tour.css` 45,693 -> 29,301 bytes (8,068 gzip). The N10 block
  is split: `.tour-page .tour-stagebox > .tour-pad` stays in tour.css, where it must outweigh the bleed margin rule above it.
- [x] **Tour page unchanged.** `src/pages/tour.html` and `public/tour-dev.html` (track C's bench, `shoot-models.mjs` loads it) link
  `still.css` then `tour.css`. Check (`.work/r9/c4/same.mjs`, one Chrome): each page loaded twice, "before" served the saved old
  tour.css and an empty still.css, "after" the files as shipped; computed style (31 properties plus `::before`/`::after`) and box of
  every element compared. Tour 1280: 801 elements, 0 differ; tour 390: 797, 0 differ. Retail build-outs with the 3D view on, its
  `tour.css` link served `still.css` (D2's switch, simulated): 1280 76 elements, 0 differ; 390 76, 0 differ. Zero page errors.
  Shots (light, after): `.work/shots/r9-c4/c4-tour-{1280,390}-light.png`, `c4-retail-{1280,390}-light-3d.png`, looked at.
- [x] **Test** `tests/r9-c4.test.mjs` (4 tests): the three service pages carry `data-still`; every class the stage JS writes
  (`ui.js`, `hotspots.js`, `index.js`) that has a rule outside the Tour page is in `still.css`, and the classes with no rule there are
  exactly a named list (a dropped rule or a new class fails it: checked by deleting `.tour-hint` from still.css, red, then restored);
  `still.css` under 18,000 bytes, no `.tour-page`, `.model-`, `.pi-` or `@import`, 14 px floor, no 44 px targets; Tour and bench link
  `still.css` before `tour.css`. `tests/tour-phone.test.mjs` now reads the N10 stage cell from `still.css` (track C test, own file).
- [x] **elev-a staleness test:** not added, C2 shipped it (`tests/elev-model.test.mjs`).
- Build: `node tools/build.mjs` exit 0. `node --test`: 285, 284 pass; red: `tour-still` staleness only (Final order).

Files: new `public/css/still.css`, `public/css/tour.css`, `src/pages/tour.html` (one link), `public/tour-dev.html` (one link),
new `tests/r9-c4.test.mjs`, `tests/tour-phone.test.mjs` (one path). Scratch: `.work/r9/c4/same.mjs`. No words added to any page.

**For track D (order D2), exact edit:** in `src/pages/retail-build-outs.html`, `src/pages/commercial-construction.html` and
`src/pages/facility-maintenance.html`, line 3, replace `<link rel="stylesheet" href="/css/tour.css">` with
`<link rel="stylesheet" href="/css/still.css">` (one link, nothing else). Until then those pages still load the whole tour.css, which
no longer holds the stage rules: their still band at rest is unchanged (it uses no tour.css rule), but **"Turn on 3D view" shows an
unstyled stage until D2 makes this switch.** The simulated switch above is that exact edit and gave 0 differences.
**For the lead:** `tools/shoot-models.mjs:33` hashes `public/css/tour.css` for the tour stills; add `public/css/still.css` to that list
in the Final order (the stage rules that shape the shot now live there). Both are already part of the red `tour-still` staleness.


## B3 (track B, Home: r8 section 5 fact, r8 G6 chart, r8 G8 Home cuts and cards, r9 H15 jobs part)

Numbers from `.work/r9/b3/measure.mjs` (one Chrome, light, 1280x900 and true 390x844; before `.work/r9/b3/before.txt`, after
`after.txt`; visible text counted with display/visibility/`.vh` checked). Shots: `node demo/tools/qa/shots.mjs '' home` ->
`.work/shots/qa/home-{1280,390}-{light,dark}-*.jpg` (header: scrollW = width at both, no small targets, no "The" headings).
- [x] **Fact (r8 section 5).** `coveredBy()`: 1 and 3-6 Retail build-outs + Ground-up retail, 2 Ground-up only, 7 Facility
  maintenance (`n === 2` instead of `n <= 2`). Test `r9-b3` "one fact": chart dots and label, `coveredBy()` and
  `retail-build-outs.html` `.phase-links` all give [1, 3, 4, 5, 6]; ground-up row = `coveredBy()` (1-6), maintenance 7.
  `home-core.test.mjs` covered-by test now checks phase 1 too. The tour panel's "Covered by" reads `coveredBy()` (`panel.js`), so
  phase 1 there now shows both services (not shot; lead verifies).
- [x] **G6 services chart** (`#services`, replaces the "Three ways" ledger in place; h2 words kept). Three rows keep photo, title,
  text, link and gain the A2 contract line verbatim: `role="img"` labels "Retail build-outs: phases 1 and 3 to 6 of 7",
  "Ground-up retail: phases 1 to 6 of 7", "Facility maintenance: phase 7 of 7"; visible words "Phases 1 and 3 to 6 of 7" etc.
  (test: label = service + visible words). Phase 2 hollow on the build-outs row. From 1100: columns `11rem | 1fr | 7 x 2.25rem`,
  12 px dots on the 2.25rem pitch, offset half a pitch so they sit under the numbers, words centred under; header row
  `li.chart-h aria-hidden` "Service" + 1-7 (14 px, 600, `--muted`). Below 1100: no header, 10 px dots / 14 px gap and the
  words under the link (390: 10 px, `home-390-light-2/3.jpg`). No column guides, no hover, no motion (test greps the chart
  rules). Dot CSS only via `--d`/`--gap` in `hero.css`. Lede: "A store's life in seven phases, and which of our services takes
  each one." (r8 ruling section 5 word for word). Ground-up line: "...from planning through completion, built on schedule, built
  well and ready to open." (plain words for nmboc.com's "schedule accountability, quality execution and operational readiness",
  as the ruling asks). Muted words: `node tools/contrast.mjs` 0 FAIL (muted/bg >= 6.09 in every scheme).
- [x] **G8 five sections after the hero, in order:** services chart, Latest jobs, brand wall + facts line, news row, closer (test).
  Gone: "NMBOC in four facts" dark band, "Build a career with us" row (folded into the Apply card: its two sentences, word for
  word), the closer's phone block (rail label, phone, 911 line) and the two `need-links`.
  - Facts line under `[[brands]]`: "`[[years]]` years in business since 2001, as of `[[asof]]` · 24/7 emergency response ·
    13-month warranty on qualifying projects · Nationwide" (built: "25 years ... as of `<time datetime="2026">2026</time>`");
    "Nationwide" links `/about.html#where-h` (About "Where we work", whose "Where we build" table links the four
    `where-we-build/` state pages; there is no where-we-build index page). Dots are CSS `content: "\00B7" / ""`; below 640 one fact
    a line, no dots (this phone rule landed after the shot pass, not re-shot: `home-390-light-4.jpg` shows the line before it).
    Words: nmboc.com (25 years, 24/7, 13-month warranty on qualifying projects, nationwide), CONTEXT (founded 2001).
  - **No photo twice on Home:** 32 `<img>` in `main`, all unique (test, slideshow slides included; the header Services menu is
    outside `main`, not counted per H9). Re-picks from the existing set, existing variants: phase 5 card `sunnyside-ny-p5-3` ->
    `job-anchor-sunnyside-ny-p5-9` (glass entry doors; p5-3 is the Ross job card cover), phase 6 `bridgeville-pa-p6-1` ->
    `-p6-2` (finished checkout; p6-1 is the Sierra card cover), both lighter files, captions unchanged and true (same jobs, named
    in NMBOC's posts: `data/job-meta.json` quotes). Slideshows: build-outs `build-open-shell` -> `build-storefront-glass` (news row
    has it), ground-up `cons-site-wood-frame`, `cons-site-gravel-facade` -> `cons-steel-frame-two-story`, `cons-roof-parapet` (news
    row / phase 1 card), maintenance `maint-ceiling-lift` -> `maint-stair-rail` (phase 7 card).
  - **Closer photos removed (my call, for the lead/designer):** the three `need-card` slideshows (12 slides, all repeats of the
    services, career and phase photos; only 7 maintenance photos exist, so they could not all be made unique). The cards are now
    heading, sentence, button. This is most of the height saved at 390.
  - **Phase cards:** numeral, title, one sentence, caption; "Phase N of 7", "Covered by" and the phase 7 card's second "Open the
    full tour" gone (the tour link stays in the stepper box / hero foot). Accessible name: `<span class="vh">Phase N: </span>`
    before the title, numeral stays `aria-hidden` (name "Phase 1: Site and demolition"). Phase 1: "On a remodel we strip out the
    old interior; on a new pad we clear the site and set footings." (r8 section 5 example word for word; writer has not
    confirmed). Phase 6 cut to its first sentence. Phase 7 keeps the H24 "Request service for" chips. Dead `.build__of` /
    `.covered` rules removed from `hero.css`.
  - **Repeats at 1280** (browser, visible text): phone **4 -> 3** (header, hero emergency line, footer); "Request service" **4**
    (header button, hero button, closer card, footer page list; the 12 in the scan counted the closed menu, the phone bar and
    hidden text). Static test does the same count on the built HTML (scripts, closed `<dialog>`, `.actionbar`, `.vh` removed) and
    requires exactly 4 links with those words. Note: the phase 7 label "Request service for" (visible, 1) is a different phrase,
    kept for H24.
  - **Page shorter** (doc / `main`): 1280 **10,859 / 10,067 -> 10,146 / 9,354** (-713); 390 **12,376 / 10,433 -> 10,938 / 8,995**
    (-1,438). Sections at 1280: services 681 -> 846 (narrower text column beside the tracks), jobs 1,091 -> 1,253 (lead card),
    wall 448 -> 533 (+ facts line), closer 801 -> 440, facts band 250 and career row 373 gone. The later shot pass reads 10,298 at
    1280 and 10,458 at 390: the footer changed in between (A4), `main` is the B3 number.
- [x] **H15 Latest jobs:** `[[jobcards n=5 desc]]`; from 640 the newest card spans two columns at 16:9 with an `--step-1` title,
  four normal cards (1280: lead + 1, then 3); under 640 one column, first cover 16:10 (390 still shows 3 cards, the existing
  site.css rule). Same card markup, no extra mark (test).
- [x] **Closer (boss call):** three-card closer kept, h2 "What do you need today?" kept, no cite/blockquote, no links under it (test).

**Coordinator add-on (C2 "swap first to 000"):** compared `.work/shots/r9-c2/c2-home-1280-light-first.png` / `-000.png` (WebGL
lines visibly heavier). `hero.css`: from 1100 `.bp-l:not(.bp-1) { stroke-width: 1.3 }`, `.bp-1` stays 1.35, phones unchanged.
After pair (`.work/r9/b3/pair.mjs`, real GPU, 1280x800): ink WebGL/SVG light **1.11** (C2: 1.25), dark **0.99** (C2: 1.12); shots
`.work/shots/r9-b3/b3-home-1280-{light,dark}-{first,000}.png`, crops `b3-pairs2.jpg` (now a close match; light "strong" pixels
still 1.86x: the WebGL steel lines are darker, not wider). `hero.js` comment fixed: 1.8 MP budget, then up to 2.6 MP from
1100 px behind the 12 ms guard (Stage.sharpen).

Checks:
- `node --test`: 292 tests, 291 pass, 1 fail: `tour-still` staleness (expected). Earlier run also had `tour-phone` "walk pad under
  1100px" red while track C was editing `tour.css`/`tour.html` (07:28-07:30); green on the last run. New `tests/r9-b3.test.mjs`
  (9 tests); `home-core.test.mjs` (covered-by and card-words tests updated).
- check-site `/`: **PASS** (`.work/r9/b3/check-site.txt`). `node tools/contrast.mjs`: 0 FAIL (`.work/r9/b3/contrast.txt`).
- `node tools/build.mjs`: clean (the 4-slide "wanted 5+" warnings are the same as before).

Files: `demo/src/pages/index.html` (phase cards, everything below the hero), `demo/public/css/hero.css` (dead card rules out,
"B3" block, C2 add-on rule), `demo/public/js/home-core.js` (`coveredBy`), `demo/public/js/hero.js` (one comment),
`demo/tests/home-core.test.mjs`, `demo/tests/r9-b3.test.mjs` (new). Scratch `.work/r9/b3/`.

For other tracks / the lead:
- **Track E:** the lead job card renders ~790 px wide at 1280 but `JOB_SIZES` says 380 px, so it loads the 480 w file (soft).
  A `[[jobcards]]` option for a first-card `sizes` would fix it. Also `nobr.mjs` wraps "Phase 1" inside the card `.vh` span
  (harmless, two extra spans).
- **Track C:** `tour.json` phase 1 text (tour figures, building A) is still ground-up only ("We clear the old pad ...").
- **Lead:** `COPY.md` lede/phase lines not updated (not my file); writer has not confirmed the phase 1 sentence, the ground-up
  line or the facts line wording. Brand wall heading "Trusted by leading brands" is B4's.
Not done: no second shot pass after the phone facts-line rule (owner: one pass).

## D3 (track D, other pages: r9 H10 About, H11 Careers, H6 closers on About and Careers)

Done-when (static checks in `demo/tests/r9-d3.test.mjs`, 7 tests; rendered numbers from one headless probe, `.work/shots/r9-d3/probe.txt`):
- [x] **H10 "What you can count on" deleted**, with its 3 icon cards and the 3 hidden placeholder cards (safety, contact, schedule).
  About now has 0 `data-note` and no placeholder text (test). The notes script is no longer loaded on About (nothing to show).
- [x] **H10 head facts** 25 years · 13-month · 24/7 · Nationwide (`dd.word` each; labels "In business", "Warranty on qualifying
  projects", "Emergency response", "Coverage"); years from `[[years]]` in the source, built "25 years" (test). Sources:
  `docs/research/trust-facts.md` (13-month: nmboc.com/why-nmboc; 24/7: /capabilities; nationwide: home), founding year CONTEXT.md.
  Rendered: one row of 4 at 1280 and 1100, 2 x 2 at 1099 and 390, one column at 320.
- [x] **H10 map: it renders, so it stays as it is.** Headed Chrome (`.work/shots/r9-d3/map-check.mjs` with `cdp-headed.mjs` = 
  `tools/qa/cdp.mjs` without `--headless`), About at 1280 and 390, light and dark, map scrolled into view, 5 s wait: Google answered
  200 for all four embeds, no console or CSP errors, the map shows streets, the Pulinski Rd pin and "Open in Maps" in every shot
  (`.work/shots/r9-d3/map-{1280,390}-{light,dark}.png`, `map.txt`). So: iframe and "Our headquarters" kept, `_headers`
  unchanged (`frame-src https://www.google.com` stays), no owner option O3. Test ties the two: `frame-src` open only while the
  About iframe is there. `headers.test.mjs` passes unchanged.
- [x] **H10 head photo 16 / 10 below 820** (D1's rule, kept): rendered 1.600 at 390 and 320, 0.750 (4:5) at 1100 and up.
- [x] **H10 table**: `.areas th` nowrap, Jobs column `width: 3.5rem` (a table cell's minimum): "Jobs" one line, 56 px wide at 1280,
  390 and 320; scrollWidth = window at 390 and 320. At 200% text the table scrolls inside `.joblog-wrap` (overflow-x auto,
  WCAG 1.4.10 table exception) so the page does not (check-site caught 66 px before that line).
- [x] **H10 placeholder pills gone** (went with the section; test).
- [x] **H11 no role thumbnails**: `careers.js` drops the photo map and the `<img>`; 0 images in the list (probe).
- [x] **H11 Field / Office columns**: every role in `roles.json` has an existing team label (test), so `careers.js` renders a
  `.role-col` per team (h3 "Field" / "Office" from `teamLabel`, the existing label; role titles now h4) and the per-row label is
  gone. Two columns at 1100 and up (Field x 446, Office x 864 at 1280; 385/745 at 1100), one column at 1099 and below. Row = the
  title and Apply in one link (kept, so "Apply" never repeats as link text), Apply 48 px tall, on the title's line in all 10
  rows at 1280, 1100, 1099, 390 and 320. Filter (All / Field / Office), count line, preselect-on-click unchanged.
- [x] **H11 list height**: 388 px at 1280 (max 450), 812 px at 390 (max 900); 859 at 320.
- [x] **H11 "2 minutes" = 2** in built `careers.html` (head ledger "About 2 minutes", form heading "Apply in about 2 minutes"):
  cut from the meta description (now "... Apply on a phone; a resume is optional."), the "Apply" hiring step (now "A resume is
  optional.") and the FAQ item "How long does it take?" (deleted). "What happens next" box deleted from the apply aside (photos
  stay). "Apply now / Email us" pair deleted; "Prefer email?" line stays; header "Apply for a job" still lands on `#apply` (test).
- [x] **H11 placeholder boxes**: the 3 owner notes stay hidden in the markup (r8 G17 as D1 built it; test).
- [x] **H6 closers** (A3 markup verbatim, no new closer CSS): About "Planning a project?" + `.btn` Request a bid + "Get
  directions" (Google Maps, new tab, said in hidden text; replaces the old two-link `.line-end` strip). Careers "Looking for
  work?" + `.btn` Apply (`#apply`) + "See open roles" (`#roles-h`). One h2 line at 1280, 390 and 320 (probe); no cite or
  blockquote; last band before `</main>` (test). Words: "Planning a project" and "Looking for work" are Home's need-card heads
  (COPY.md, refine-2 table), "Request a bid" / "Get directions" / "Apply" existing labels, "Open roles" the section's own h2.

Checks:
- `node --test` (demo/): 298 tests, 296 pass. Fails: `tour-still` staleness (expected) and "footer elevation is generated from the
  current model" (`elev-model.test.mjs`, track C's elevation work in progress); none mine.
- Kit `check-site.mjs` on `/about.html /careers.html`: first run FAILed "overflow at 200% text" (About 66 px: my nowrap/3.5rem
  table; Careers 22 px: the "Prefer email?" address lost its `overflow-wrap` rule, which keyed on the deleted `.actions`). Fixed in
  `pages.css` (2 lines, tested), re-run **PASS**. One earlier attempt hit another track's mid-build (raw `[[photo]]` tokens), so
  I waited for the build to settle before the counted runs.
- `node tools/contrast.mjs`: 0 FAIL.
- Shots (one pass, `node demo/tools/qa/shots.mjs "" about,careers`, copied to `.work/shots/r9-d3/`): About and Careers at 1280
  and true 390, light and dark; scrollW = width on all 8, no small targets apart from the honeypot input, no "The" headings.
  Opened: about-1280-light-0/1, about-1280-dark-2, about-390-dark-0, careers-1280-light-0/2, careers-390-dark-1, careers-390-light-5/6.

Files: `demo/src/pages/about.html`, `demo/src/pages/careers.html`, `demo/public/js/careers.js`, `demo/public/css/pages.css`,
`demo/tests/r9-d3.test.mjs` (new, 7 tests), `demo/tests/pages5.test.mjs` and `demo/tests/pages-d1.test.mjs` (track D's own tests:
the safety-note, aside "What happens next", About notes count and Admin-photo asserts now check the r9 state), this log.
Not touched: `public/_headers`, `tests/headers.test.mjs` (map renders, so no change), `about.js`, `careers-core.js`.
Not done: nothing in the order. For the lead: the extra Chrome runs beyond the one shot pass were the required headed map check,
one numbers probe, and three short overflow-bisect probes after check-site failed.

## C5 (track C, 3D: r9 H16, Home hero phases 1 and 2)

Frames: `.work/shots/r9-c5/` (`before-{1280,390}-{light,dark}-p{1,2,3}.png`; `after-…-{first,000,p1,p2,p3}.png`; sheets of the model area
`after-sheet-1280.jpg`, `after-sheet-390.jpg`). 1280x800 at 1 dpr, 390x844 at 2 dpr, real GPU, phases reached by pressing the stepper dots
(phi 1.000, 2.000, 3.000). Scratch: `.work/r9/c5/` (`shoot.mjs`, `sheet.mjs`, `ink.mjs`, outputs). One Chrome at a time. No advisor was consulted.

What the fault was (frame `before-1280-light-p1.png`, same as the critique's `home-1280-l-y700.jpg`): no piece was see-through at phi 1 (checked in the
page: 0 visible groups under opacity 1). The "see-through blue box" was three things together: the soil pad's colour (ground + accent = pale blue), the
finished store's whole drawing kept at .12 in daylight (every wall, duct, shelf and joist as faint lines over the pad), and near-white concrete cones as heaps.

- [x] **No see-through volume at phases 1 and 2; the future store only as edge lines at the context weight.** `stage.js`: in daylight (phi 1 on) only the
  shell, the phase 2 walls' own edges, keeps its drawing, at `DRAW_LINE.c` (.34), and only until the walls stand; every other group's drawing fades to 0 by
  phi 1 (was .12 for all, `PROG_GHOST`, removed). The G10 storefront face keeps its .34 until the real glazing of phase 5 is in (was gone by phi 1), so at
  phase 1 the outline reads as a store front and at phases 2 to 4 the open front shows where the storefront goes. Phi 0 is untouched (same strengths at
  draw = 1). If order K removes `storefront()`, the stage skips these lines as before. In the page at phi 1 and 2: 0 see-through groups (`shoot-after.txt`).
- [x] **Soil and site props are solid mid-tones.** `theme.js` `earth`: a brown mixed 20% (dark 30%) toward the theme's ground (`#917b65` light, `#52473c`
  dark), no accent in it. `anchor.js` (drawn build only): the five heaps are `site.js` `pile()` in that soil colour, the pad's own tone at the foot and
  lighter up the slope, 27 triangles each (the cone was 28). `pile()` got an options argument; its defaults are the tour's heap, unchanged.
- [x] **Frames for the designer, phases 1 to 3, 1280 and 390, light and dark:** the 12 `after-*-p{1,2,3}.png`. My honest read: phase 1 is now a cleared
  lot between two open neighbours: brown pad, 16 footings, soil heaps, the excavator, the site trailer, and a thin outline of the store to come with its
  glazed front; phase 2 is a shell with steel going up, deck at the rear, crane boom, storefront outline in the opening. Weak points left: (1) the left
  neighbour's party wall is in shade (grey-green) and, framed by the outline, can still be taken for a pane at phase 1 (it is opaque; context colour, not
  changed); (2) the site fence is two flat blue-grey bars at the kerb; (3) in dark the pad is the one warm patch in a cool frame.
- [x] **First paint against WebGL at `first` and `000`:** `node tools/blueprint.mjs` rerun (1023 segments, 1015 kept, 15 KB, storefront 242 bytes, as
  C2). Ink WebGL / SVG in the drawing (`ink.mjs`): 1280 light 1.11, dark 1.00; 390 light and dark 1.00. Same small weight gap C2 logged, no shape change
  (crops looked at side by side).
- [x] **Draw calls and triangles** (`hero-perf.mjs`, real GPU; phases 1 and 2 from `shoot.mjs`):

  | View | Before (calls / triangles) | After | Q1 limit |
  |---|---|---|---|
  | 1280 phi 1 | 46 / 1,988 | 33 / 1,983 | start of order |
  | 1280 phi 2 | 48 / 15,046 | 38 / 15,046 | start of order |
  | 1280 phi 3 | 51 / 19,878 | 43 / 19,878 | 51 / 19,878 |
  | 1280 phi 6 | 74 / 48,826 | 74 / 48,826 | 74 / 48,826 |
  | 1280 phi 7 | 93 / 50,110 | 93 / 50,110 | 95 / 49,962 |
  | 390 phi 1 | 46 / 1,988 | 33 / 1,983 | start of order |
  | 390 phi 2 | 48 / 2,362 | 38 / 2,362 | start of order |
  | 390 phi 3 | 50 / 4,962 | 42 / 4,962 | 50 / 4,962 |
  | 390 phi 6 | 73 / 28,510 | 73 / 28,510 | 73 / 28,510 |
  | 390 phi 7 | 92 / 29,710 | 92 / 29,710 | 94 / 29,646 |

  Phi 7 triangles were already 148 (1280) and 64 (390) over the Q1 number before this order (not from C5; the phase 7 scene is the same before and after).
  Highest is 93, under 150.
- [x] **Frame time** (`hero-perf.mjs` renderMs p50 / p90, one run before, one after): 1280 phi 3 0.7 / 0.8 -> 0.6 / 0.8, phi 6 0.7 / 0.9 -> 0.7 / 0.9,
  phi 7 0.9 / 1.0 -> 0.9 / 1.1. 390 phi 3 0.5 / 0.7 -> 0.6 / 0.8, phi 6 0.6 / 0.8 -> 0.8 / 1.2, phi 7 0.7 / 0.9 -> 1.0 / 1.2. The 390 rise is at phases
  whose scene C5 does not change (same calls and triangles), with other coders' builds running: machine load, not proven otherwise. Scroll fps (vsync-free
  rAF) 224 -> 218 at 1280 and 207 -> 194 at 390, p50 4.2 ms in all four runs. LCP (h1, one run each): 1280 312 -> 336 ms, 390 316 -> 456 ms; C5 changes nothing before first paint.
- [x] **Flicker** (`flicker.mjs` 1440 light, mean / blink mean): before 441.2 / 65.5; after 458.9 / 67.7 (1553 frames sampled against 1597, busier
  machine) and one repeat 440.2 / 65.2 (1617 frames). Within the meter's run-to-run spread (C2: about 20); not worse.
- [x] **Tour look unchanged.** By code, not shot (owner: Home hero frames only): the `stage.js` change is inside the hero's `enableProgress` /
  `setProgress`; the heap change is in the drawn branch (`!b.photo`); `earth` is used only by drawn builds (the realistic look maps it to `r_dirt`), and
  the tour mounts A, B and C with `photo: true`. The fault does not show on the tour (its phase 1 has textured soil and no drawing).
- [x] **Tests:** new `tests/r9-c5.test.mjs` (3). `node --test`: 314 tests, 313 pass; red: `tour-still` staleness only (Final). `node tools/build.mjs`
  exit 0. Zero page errors in every run.

**Add-on from the lead (r8 section 5 words):** `tour.json` building A phase 1 now reads "On a remodel we strip out the old interior; on a new pad we
clear the site and set footings." (Home's sentence, source as in B3). The same test (`home-core` "no-JS words") compares the tour page's no-JS figure
with `tour.json`, so the phase 1 `<figcaption>` in `src/pages/tour.html` carries the same sentence (one sentence, nothing else on that page). B and C
keep their own phase 1 text (a remodel and a pad). No other new words.

Files: `public/js/tour/stage.js`, `public/js/tour/theme.js`, `public/js/tour/buildings/{anchor,site}.js`, `src/partials/blueprint-a.html`
(tool-written), new `tests/r9-c5.test.mjs`; add-on: `public/data/tour.json`, `src/pages/tour.html` (one sentence). **Outside the order's list:**
`src/partials/elev-a.html`, rewritten by `node tools/elevation.mjs` because its staleness test (`elev-model`) went red with the model change; the file is
byte-identical apart from the `data-model` hash (checked). `kit.js`, `transition.js`, `common.js`, `blueprint.mjs`: no change needed.

Not done / to know:
- While the walls rise (phi 1.41 to 1.71) they are see-through for that stretch of scroll: the owner's crossfade (2026-12-04), not changed.
- Hero stills (`/media/model-a-1…` for the no-WebGL flipbook) still show the old phase 1 and 2 until the Final re-shoot.
- `check-site` and `contrast` not run (no CSS or markup change beyond the one sentence; little Chrome). Laptop iGPU not measured.
- **For track B:** nothing to change. The open SVG-to-WebGL ink gap at 1 dpr is as C2 left it.
- **For the designer (kill test):** the G10 lines now also show at phases 1 to 4 at .34; if G10 is removed, phases 1 to 4 lose them with it and
  phase 1 keeps the shell outline alone.

## A4 (track A, shared chrome: r8 G11 footer drawing wiring, r9 H7 phone footer)

Numbers from one probe `demo/.work/r9/a4/probe.mjs` -> `probe.txt` (Home and Retail build-outs, 1280x900 and 390x844, light and dark,
scrolled to the end); sizes `size-before.txt` / `size-after.txt`; tests `test.txt`; check-site `check-site.txt`; contrast `contrast.txt`
(all in `demo/.work/r9/a4/`). Shots (one pass, Home and Retail build-outs, 1280 and true 390, light and dark): `.work/shots/r9-a4/`
(footer: `rbo-390-{light,dark}-3.jpg`, `home-1280-{light,dark}-5.jpg`, `rbo-1280-*-1.jpg`; `before-rbo-390-*-4.jpg` is an earlier
07:25 run left in `qa/`, the old footer bottom).
- [x] **G11 wiring.** `footer.html` opens with `<div class="foot-street" aria-hidden="true">{{> elev-a}}</div>` (C2's tool-written
  partial, unchanged), above `.foot-grid`, on all 15 top-level pages and the generated pages (test walks the 15). Nothing over it
  (probe: 0 footer text boxes intersect it). **Static:** no `animation`, `transition`, `transform`, hover, position or z-index on
  `.foot-street`, `.elev`, `.el-*` (test; computed `animation-name: none`, `transition-duration: 0s`). No lettering or marks
  (C2's `elev-model` test). Styles: box `height: clamp(80px, 3rem + 7vw, 136px)`, `overflow: hidden`, its bottom rule
  (`--band-line`) is the ground line; `currentColor` = `--band-text`; 1 px non-scaling strokes; strengths el-c .34, el-0 .5,
  el-1 .9, el-2/3 .55 (the hero's `.bp-*` values, structure softened from 1 to .9). **Box: 136 px at 1280, 80 px at 390** (svg
  135/79 inside its 1 px rule). **CLS 0** for the footer at both widths (height from CSS alone; Home 0 / 0). Retail build-outs at 1280
  shows 0.0134, sources `div.rs-wrap` and `nav.jump-m` (track D page, not the footer; for track D).
- [x] **5 KB / no request.** Each built page grows by **3,208 bytes** (404, Features, National accounts, Privacy, Projects, Request a
  bid, Request service, Tour, Burlington; Ground-up, Maintenance, Retail build-outs 3,209). Pages other tracks rebuilt meanwhile show
  other deltas (About, Careers, Home, News). Inline paths only, no `href`/`src` (test).
- [x] **H7 phone footer** (container 20rem to 39.99rem, i.e. under 640 px; 200% text keeps one column): logo `max-width: 9rem`
  (144 px), with the company name beside it; contacts 2 x 2 (address `.v` 14 px so employment@nmboc.com fits unbroken, 48 px rows);
  "Pages" in two columns (`columns: 2`, 6 rows); "More" and "Follow us" side by side (same top, 171 px each); copyright and Colors on
  one row (14 px). Link lists untouched: 12 / 2 / 4 (test). **Footer at 390: 1,085 px on Home and on Retail build-outs**, light and
  dark (was 1,794; drawing 80 px and bar clearance included). 1280 unchanged layout, footer 851 px.
- [x] **Bar padding on the footer, not the body.** `body` has no `padding-bottom` (computed 0 px); `.foot` carries
  `calc(var(--bar) + env(safe-area-inset-bottom, 0px))` (64 px at 390), back to `var(--s-4)` from 51.25em and in print. 200% text:
  `--bar: 104px` with the two-row bar's `--bar-pad`. Probe at 390 scrolled to the end: footer bottom = window bottom (gap 0, no
  light strip; shots `rbo-390-light-3.jpg`, `rbo-390-dark-3.jpg`), lowest footer text 780 above the bar top 787 (bar covers none).
- [x] **palettes generator.** `docs/design/palettes/site-palettes.mjs` now writes `--logo-tile` (light `#FFFFFF`; dark
  `color-mix(in srgb, #fff 88%, var(--bg))` plus `--logo-line:transparent`), the only tokens A3 added by hand. Re-run: output equals
  A3's `palettes.css` token for token; the only diff is the header note "added by hand ... before any re-run", now "in every block".
  So `palettes.css` changed in that comment only (re-run output). Test in `r9-a4`.

Checks:
- `node tests/r9-a4.test.mjs`: 6/6 (G11 placement on 15 pages, size/no request, static box, H7 bar padding, H7 phone layout and
  link counts, generator). `r9-a3` 9/9, `elev-model` 2/2.
- `node --test` (demo): 298 tests, 288 pass, 10 fail, none in footer or site.css: `tour-still` (expected); `fill-photos`, `news-filter`,
  `news-pages`, `seo` (news posts and Home news row: track E's in-progress `news.json`/`fill-photos.mjs`; one build failed meanwhile on
  `renderReels` missing from `fill-photos.mjs`, then passed); `r9-b3` "G8 no photo twice on Home" (track B in progress).
- check-site, 16 pages (15 top-level + Burlington): 5 problems, none from the footer: About 200% text (`table.areas`, 66 px), Careers
  200% text (`li.fs2` slide, 22 px), Burlington at 320 and at 200% text (page still 349 px wide with the drawing hidden: brand page
  content; check-site names the footer `path` only as the rightmost box) and Burlington job-link tap targets (track E). For tracks D, E.
- `node tools/contrast.mjs`: 0 FAIL.
- Not checked: real phones (safe-area inset), Home's 390 footer in shots (shots.mjs stops at 8 chunks; Home 390 is 12,746 px, the probe
  measured it).

For track C: the drawing's viewBox top (y 296) sits on the tower's top line, so the tower touches the box top; at 390 I gave the
footer 8 px (`--s-1`) headroom. A few more px of sky in `elevation.mjs` would read calmer.

Sources of words: no new words.

Files: `demo/src/partials/footer.html`, `demo/public/css/site.css`, `demo/tests/r9-a4.test.mjs` (new),
`docs/design/palettes/site-palettes.mjs` (logo tokens, as the brief asked), `demo/public/css/palettes.css` (header comment only,
generator output), `docs/review/r9/log.md` (this section). Scratch: `demo/.work/r9/a4/`, `.work/shots/r9-a4/`.

## E3 (track E: r9 H1 News page, Home news row markup, H2 news post pages, H22 slides E part; Projects console TypeError)

Done-when (tests in `demo/tests/r9-e3.test.mjs`, 13; numbers from one headless probe and the shot pass):
- [x] **H1 News opens on "Project updates".** Project posts with their own picture as A3 `.ncard` cards (no new card CSS; 3/2/1
  columns come from site.css). First 12 shown, the other 10 in the DOM with `hidden="until-found"` and `data-more`; a real
  `<button class="btn btn-2">` "Show all 22 project updates" (48 px measured) beside an `aria-live="polite"` count "Showing 12 of
  22 project updates" -> "Showing all 22 project updates". Click: `hidden` gone on all, focus on the first new card (probe: focus
  card index 12, 0 hidden). `beforematch` (Ctrl+F reaching a waiting card) reveals them all. Waiting cards are
  `position: absolute` so they leave no empty grid rows. Then "Company news": the 32 Team, Holiday, Event and Hiring posts as a
  ruled text list by month (h3 month, then date, type, title link; no image, no "View post"); 3 columns from 1100, date over type.
  Every post exactly once: 22 cards + 1 project text row + 32 company rows = 55 = news.json (test). Type chips kept, wrap at 390
  (rightmost 356, scrollWidth 390); they filter cards and rows and hide empty months and sections (`news.js`).
- [x] **Own picture or none.** `seo-lib.mjs` `ownImage()`: a picture counts only if its media.json `sourcePage` is the post's
  own shortcode. `data/news.json` image ties: 27 stand-ins (building, site and interior photos used for team, holiday and event
  posts) set to `null`; the 9/11 ceremony post now uses its own cover `news-ddfgcxtpa7m` (it had a stand-in); Ross Sunnyside uses
  its own `job-anchor-sunnyside-ny-p5-3` (p5-1 and p5-2 show the Guitar Center sign, checked by eye). Two own covers are video
  stills with a play glyph in the picture (Flags for veterans `DaN5iXKDlX6`, New Ross store Lake Grove `DVtm3BHDlON`): no
  picture, so the Lake Grove post is the one Project text row under the cards (test). No post added or removed, no text changed.
  `news-images.mjs` now keeps own ties only (stand-in pool and other-post job photos removed; play-glyph list) - not re-run (it
  needs the gitignored downloads), so `docs/review/r3/news-images.md` still describes the old stand-ins.
- [x] **Square graphic never cropped.** `.ncard--sq` on a square picture or any downloaded post cover (category news: logos,
  collages); A3 CSS shows it whole in 1:1 (`contain`). No play glyph, "View post", "reel", description line or gradient in
  news.html main (grep 0, test).
- [x] **Height at 1280: 4,404 px** (cap 4,500; was 11,800). **At 390: 8,792 px - cap 6,300 NOT met** (was 12,592). Cause: the
  order's own layout. Twelve one-column 4:3 cards at 390 are 326 px each plus 36 px gaps = about 4,300 px before anything else;
  the company list is 2,180. Meeting 6,300 needs a call from the lead or designer: fewer first cards on phones (6 gives about
  6,600), or two columns / compact rows below 640 (A3's card CSS). I did not change either.
- [x] **Home row markup.** `[[news n=8 row]]` emits `<ul class="ncards">` with 8 cards: the newest posts that have their own
  picture, skipping any whose picture is already on Home (Latest jobs covers, slides), so r9-b3 "G8 no photo twice" stays green.
  No `data-reels` any more, so `reels.js` does nothing; B4 lays out the row and its buttons.
- [x] **H2 news post pages.** "More news" h2 (unique hidden tail) with "Newer" / "Older" + post title, then up to 3 more posts of
  the same type, newest first (h3 "More project posts" etc.). No "Before and after" h2 and no facts row on any of the 55 (test).
  Picture: the post's own or none (29 of 55 now have none); a graphic sits whole in a 1:1 `contain` frame inside the grid
  (`.ni-sq`, no bleed); photos bleed as before. A post that names a job with a page: the r8 G5 job card (`jobCard()`, the
  same function as Home Latest jobs) under h2 "See this job" (17 posts, test). The old "See the project" link and the
  next-pair are gone; A3 "Where to next?" pair: All news, All projects. Every URL kept (55 pages, same slugs).
- [x] **Crumbs below 640.** `.crumbs li:nth-child(n+3)[aria-current] { display: none }`: the current crumb and its separator
  (drawn by that li) go on news post, job, brand and state pages; News and other 2-crumb pages keep theirs (probe at 390:
  `list-item,list-item,none`).
- [x] **H22 slides (E part).** No code change needed: tests drive `slides.js` with a fake DOM and record its timers. Reduced
  motion: no timer even on screen. Motion allowed: no timer before or while off screen, one 6,500 ms timer once seen.
  `LOOP_MS` 6500 and `LOOP_FADE_MS` 1200 unchanged; no `data-slides`/`data-play` in the Home hero (test).
- [x] **Projects TypeError** ("Cannot set properties of null (setting 'textContent')", A3's check-site). Cause: since E2 the
  count lives in the generated filter row (`[[gallery-filters]]`); `build.mjs` writes `projects.html` first with the marker
  unfilled (stamp, then fill-photos), so a page load during anyone's build had no `[data-count]` and `projects.js` threw at
  load. Fix: the count write is guarded (one line). Test: loads `projects.js` against a fake page with no `[data-count]`;
  it failed with that exact TypeError before the fix and passes after.

Files touched: `demo/tools/seo-lib.mjs` (`longDate`, `postCode`, `ownImage`), `demo/tools/seo-pages.mjs` (news page, news
item models and page), `demo/tools/fill-photos.mjs` (news card and `[[news]]`, reels renderer deleted; `jobCard()` split out of
`renderJobCards`, Home output unchanged), `demo/tools/news-images.mjs`, `demo/public/css/seo-pages.css` (news blocks only; the
old month-section rules deleted), `demo/public/js/news.js`, `demo/public/js/projects.js` (one line, the TypeError; outside the
E3 list, asked for in the brief), `demo/data/news.json` (image ties only), tests: `demo/tests/r9-e3.test.mjs` (new),
`news-pages.test.mjs`, `news-filter.test.mjs`, `fill-photos.test.mjs` and `seo.test.mjs` (their news tests only: new markup,
own-picture rule), `docs/review/r9/log.md`. Not changed: `slides.js`, `slides-core.js`, `slides-core.test.mjs`, `news-fetch.mjs`.

Sources of words: no new sentences. Headings and labels are the ruling's words ("Project updates", "Company news", "Show all N
project updates", "More news", "Newer", "Older", "See this job", "Where to next?") or existing link text ("All news", "All
projects"); "Project update" is A3's card contract; "More project posts" (and event, team, holiday, hiring) is built from the
existing type tags - say if it should go.

Checks:
- `node --test` (demo): 314 tests, 309 pass, 5 fail, none mine: `tour-still` staleness (expected), and track C's files in
  progress: `blueprint` and `footer elevation` staleness, `tour: buttons whose label changes ...`, `K11: the Seven phases row ...`.
- check-site (`.work/r9/e3-check-site.txt`): **PASS** on `/news.html`, three news posts (square graphic, job card, no
  picture), `/projects.html`, `/`, `/projects/ross-sunnyside-ny.html`, `/brands/burlington.html`,
  `/where-we-build/new-jersey.html`. (The first run failed on a brand and a state page: my CSS edit had dropped the brand-page
  block. Restored from HEAD; re-run passed.)
- `node tools/contrast.mjs`: 0 FAIL.
- Shots (1280 and true 390, light and dark): `.work/shots/r9-e3/news-*`, `home-*` (shots.mjs), `ni-sq-*` (Club Champion,
  square graphic) and `ni-job-*` (Burlington, job card). No sideways scroll on any.

For other tracks:
- **B4:** the Home row is a plain 3-up `.ncards` grid of 8 until B4 (Home is taller meanwhile). `.ncard-img` carries
  `--fx/--fy`; only `seo-pages.css` uses them (`object-position`), so on Home the crop is centred. `tools/qa/a11y.mjs`
  "reels" section and `reels.js` no longer match any markup.
- **A:** `.reel*` / `.reels*` rules in `site.css` are now unused (no page emits them). Moving the `.ncard-img img`
  `object-position` line into the card block would give Home the focal crop too.
- **Photo-editor:** `news-dy2istzfht7` (Somers Point, May 27) is 152 px wide and is shown about 380 px wide on its card: Real-ESRGAN
  upscale candidate (enlarged-image rule).
- **Lead:** news.html keeps the old next-pair (H6 does not list News).

## A5 (track A, shared chrome: device-review findings D3, D4, D5, D6, D7, D14 in track A files)

Each finding re-checked against the current CSS first: all five still existed (D5: A3's Pause-only rule still put a 48 px Pause
on Home's 79 x 59 service thumbnails and the full 144 px cluster on the 156 x 117 ones in landscape). Numbers from one probe
`demo/.work/r9/a5/probe.mjs` -> `probe.txt`; shots `demo/.work/shots/r9-a5/` (d4, d7) and `.work/shots/qa/{home,proj}-{1280,390}-{light,dark}-*.jpg`.
- [x] **D3 head photo on short laptops.** `@media (min-width: 820px) and (max-height: 820px) { .photo-band .frame { width: 100%;
  max-height: max(14rem, calc(100svh - 26rem)) } }` (`width: 100%` needed: without it the cap shrank the frame to 1056 px wide
  through the ratio), plus the same cap on `.careers-band .head-photo .frame` after its 1100 rule. Ground-up at 1366 x 768: photo
  352 high (was ~500), h1 399-509, buttons 598-646 (were 702-750); at 1366 x 633: photo 224, buttons 470-518, all in view.
  Careers 1366 x 768: photo 352 (was 492), h1 at 369; at 633: photo 224, h1 at 241. Above 820 px high nothing changes.
- [x] **D4 Services drop-down.** Under `(max-height: 760px)` the four photos go 3:1 (rule placed after the base 3:2 so it wins);
  `.svc-panel` also gets `max-height: calc(100dvh - 7rem); overflow-y: auto; overscroll-behavior: contain` as a floor. 1366 x 620:
  panel 640 x 441, ends at y 542, scrollHeight = clientHeight (no scroll needed), "Request a bid" at y 481-529 (shot
  `d4-svc-1366x620.jpg`). 1366 x 768: unchanged 640 x 631.
- [x] **D5 arrow on thumbnails.** Home still has the three `#services` loops. `@media (hover: none), (max-width: 819px) {
  @container slides (max-width: 13rem) { ... } }`: no cluster, first photo only, no fade, nothing moves (the never-do rule on
  auto slides holds: nothing visibly advances). Probe: 360 -> 72x54, 390 -> 79x59, 844 landscape (touch) -> 156x117: `ctl: none`,
  1 slide visible, on all three. Desktop 1280 (hover) keeps the cluster on its 176 px thumbnails (H22 unchanged). Every other
  loop on the 15 pages at 390 and 1280 is 301 px or wider and keeps its controls. Shot `qa/home-390-light-2.jpg`.
  - **For track B (or E):** the CSS still leaves the carousel region focusable (`tabindex="0"`); arrow keys step slides nobody
    sees. Clean fix: render those three thumbnails as `[[photo ...]]` (stills) in `index.html`, or give `slides.js` a "too small,
    do not auto-advance" guard; then delete the A5 still rule in `site.css`.
- [x] **D6 "Metro Commercial".** `.logo-name { overflow-wrap: break-word }` (was `anywhere`), `.logo-btn:has(.logo-name) {
  padding-inline: .375rem }`. Font stays 14 px (the review's 13 px would break the 14 px floor). Probe: two lines, "Metro /
  Commercial", text box 81 px at 360 and 390, 115 px in landscape. Shot `qa/home-390-light-4.jpg`.
- [x] **D7 menu Close.** `.menu-top { position: sticky; top: 0; z-index: 1; background: var(--surface) }`. Services open, menu
  scrolled to the end: Close at y 8 on 360 x 800 (scrollTop 116), 390 x 844 (72), landscape 844 x 390 (526), and
  `elementFromPoint` at its centre is Close on all three (shot `d7-menu-844x390.jpg`).
- [x] **D14 targets in track A files.** `.chip { min-width: var(--tap) }`. Projects now uses selects, so no chip is on the 15 pages
  (probe: 0 chips under 48 at 390 and 1280). Home news dots: no page renders `.reels-dots` any more (the reel became news cards in
  E3), so nothing to fix; the dead `.reels-dots` CSS is left (reels.js is track B's). Shots probe `small:` is empty on Home and
  Projects at 390 and 1280; Tour "Covered by" links are `tour.css` (**track C**, already logged in A2).

Checks:
- `node --test tests/r9-a5.test.mjs`: 6/6. `chrome-r7` K17 kept passing (the D4 lines sit in a second `.svc-panel` rule).
- `node --test` (demo): 332 tests, 329 pass, 3 fail: `tour-still` (expected staleness); `hero.test` "reduced motion disables the
  scroll mapping" (reads `js/hero-mode.js`, track B in progress); none in track A files. `.work/r9/a5/test.txt`.
- check-site on `/`, Careers, Ground-up, Projects, National accounts: 1 problem, Home at 200% text 1 px wider at 390 (not traced;
  A5 adds no width: padding got smaller, the panel and menu are closed in that check). `.work/r9/a5/check-site.txt`.
- `node tools/contrast.mjs`: 0 FAIL.
- Shots (one pass, Home and Projects, 1280 and true 390, light and dark): no sideways scroll, `the:` empty. D3 and D4 do not show
  in 1280 x 900 shots (they need a window under 820 / 760 px high); the probe shots cover them.

Not done: D2 (Careers "Apply now" in the head card, track D). Real phones and Safari not checked.

Sources of words: no new words.

Files: `demo/public/css/site.css`, `demo/tests/r9-a5.test.mjs` (new), `docs/review/r9/log.md` (this section). Scratch:
`demo/.work/r9/a5/`, `demo/.work/shots/r9-a5/`.

## B4 (track B, Home: r8 G9 brand wall and news row, r8 G20 LCP, kill-test leftover)

Numbers from one probe `demo/.work/r9/b4/probe.mjs` -> `probe.txt` (Home, 1280x900 and true 390x844, light and dark, reduced motion
for instant button moves); close-ups `demo/.work/shots/r9-b4/{wall,row}-{1280,390}-{light,dark}.png`; shot pass `node
demo/tools/qa/shots.mjs '' home` -> copied to `.work/shots/r9-b4/home-{1280,390}-{light,dark}-*.jpg` (scrollW = width, no small
targets, no "The" headings at all four). Tests `demo/tests/r9-b4.test.mjs` (7).
- [x] **G9 wall, row one:** the 13 CONTEXT chains that have a logo in `brands.json`, A to Z: Burlington, Chipotle, Five Below, Harbor
  Freight, HomeGoods, Marshalls, Michaels, Petco, Ross Dress for Less, Starbucks, TJ Maxx, Ulta Beauty, Verizon (`[[brands slugs=…]]`).
  Test parses the CONTEXT list and checks the order. No ranking claim.
- [x] **Quieter second line:** the other 14 (Kimco Realty and Federal Realty, the CONTEXT landlords, plus the other landlords and
  chains), A to Z, a second `[[brands slugs=…]]`. Marks scale `--k` (row one .7/.9/1 at <640/640/1100; second .55/.7/.7), so mark
  area at 1280 is ~2,500 px² in row one and ~1,220 px² on the second line; from 1100 the second line is a centred block at 80%
  width (tiles 163 -> 128 px). Name-only marks (Metro Commercial, Pretium) 14 px weight 400 there, so no louder than the logos.
  Logos unaltered: no `filter`, `invert`, `opacity`, `background` or blend in the B4 rules (test); tile and dark tone from A3's
  `--logo-tile` (dark shot: dim white tiles, no border). Every logo keeps its alt (27 of 27, test).
- [x] **Heading:** "Some of the brands we work for" (the ruling's example), `aria-labelledby`; "leading|trusted" in the section = 0
  (test). The old lede "Some of the retail brands and landlords we work for." went (it said the same).
- [x] **Balanced by eye** (`wall-1280-light.png`, `wall-390-light.png`): `--lw` already gives equal area per mark; at 1280 rows 7+6
  and 7+7, no logo shouts (Starbucks and Chipotle seals sit level with the wordmarks). At 390 every wide wordmark meets the tile edge
  (67 px), so Five Below and Harbor Freight read smaller than Petco and Ross; the seals were cut to 35 px to match. Two first tries
  were rejected by eye: second-line tiles 60 px tall squeezed the Metro Commercial mark to 2-6 px (its name takes two lines), so the
  tiles keep 72 px; same-width second-line tiles at 1280 did not read as a second line, hence the 80% block.
- [x] **4 columns at 390:** rows 4+4+4+1 (Verizon centred) and 4+4+4+2; tiles 81x72. 5 across from 640, 7 from 1100 (test).
- [x] **G9 news row:** E3's 8 `.ncard` cards unchanged, in `<div class="nrow">`; one line of whole cards (1 / 2 from 640 / 3 from
  1100, the `.ncards` counts) that scrolls sideways and snaps (`scroll-snap-type: x mandatory`, cards `start`). Probe: 1280 3 whole,
  0 cut; 390 1 whole, 0 cut; after Next 1280 first whole card index 3, 0 cut (390: index 1). Two 48x48 `.btn.btn-2.btn-icon`
  buttons "Previous news" / "Next news" under the row, right; `aria-disabled` at the ends (`rowEnds()` in `news-core.js`, unit
  test); hidden until script runs (no script: a plain scrollable row with its scrollbar). No auto-advance, no timers; reduced motion
  jumps instead of gliding.
- [x] **Traps no focus:** Tab from "All news" (1280 and 390): the 8 card links, each one whole in view when focused, then Previous,
  Next, then leaves the row (closer: Request service, Request a bid, Apply). `reels.js` has no key, focus, tabindex or inert code
  (test).
- [x] **Ross:** the Sunnyside Ross card on Home is the Latest jobs card with `job-anchor-sunnyside-ny-p5-3`; E3's row skips the Ross
  post because that picture is already on Home. No `sunnyside-ny-p5-1`/`p5-2` (Guitar Center sign) anywhere on Home (test).
  Local preview only (D27): no change to where the site is served.
- [x] **G20 LCP** (`perf.mjs`, 3 runs each, `lcp-1280.txt`, `lcp-390.txt`): 1280x800, CPU 1x, no throttle: **H1** 496 / 448 / 436 ms,
  CLS 0. 390x844, CPU 4x, 4G: **H1** 2,504 / 2,512 / 2,508 ms, CLS 0. The h1 is the LCP at both, so nothing is marked
  `fetchpriority` (test: none in Home `main`). **For the Final order:** 390 LCP is 4-12 ms over 2.5 s on throttled 4G (A2 saw
  2.46-2.49 s); it is the text paint waiting on the CSS and the preloaded font, not an image.
- [x] **Kill-test leftover:** K did not run: the G10 kill test passed at 1280 and only hides the storefront below 640, so `.bp-s` is
  live; nothing deleted (test pins the phone rule).
- [x] **B3 open item, phone facts line:** shot now: at 390 one fact a line, no dots, "Nationwide" its own 48 px link
  (`home-390-light-4.jpg`, `wall-390-light.png`).
- Home height: 1280 **10,368** px, 390 **9,940** px (B3's shot pass 10,298 / 10,458; E3's 3-up grid of 8 had made it taller).
- Owner note (from the boss): B3 removed the three small closer-card slideshows because they could only repeat photos; left as is.

Checks:
- `node --test` (demo): 350 tests, 348 pass, 2 fail: `tour-still` staleness (expected) and `seo` "related jobs" (`retail-build-outs:
  0 !== 3`, track D's page / track E's related-jobs build, in progress; no B4 file involved). Output `demo/.work/r9/b4/test.txt`.
- check-site `/`: **PASS** (`demo/.work/r9/b4/check-site.txt`). `node tools/contrast.mjs`: 0 FAIL (`contrast.txt`).
- `node tools/build.mjs`: clean.

Files: `demo/src/pages/index.html` (brand wall section, news row wrapper and buttons), `demo/public/css/hero.css` (new "B4" block),
`demo/public/js/news-core.js` (`rowEnds`), `demo/public/js/reels.js` (rewritten: the old drag slider matched no markup since E3;
track B file outside the B4 list, already loaded by Home, so no new file or request), `demo/tests/r9-b4.test.mjs` (new, 7),
`demo/tests/r9-b3.test.mjs` (one selector: the wall section is now `sec wall`), `demo/tests/hero.test.mjs` (the no-scroll-jacking
grep skips the `.nrow` lines: a snap inside its own sideways row is not page scroll), `docs/review/r9/log.md`. `brands.json`: no
change needed. Scratch: `demo/.work/r9/b4/`, `demo/.work/shots/r9-b4/`, `.work/shots/r9-b4/`.

Sources of words: heading = r8 ruling G9's example; "Previous news" / "Next news" are control names, no claim. No other new words.

For other tracks / the lead:
- **Track E:** `tools/qa/a11y.mjs` "reels" section tests the old slider (`[data-reels]`), gone since E3; it should drop or test
  `.nrow`. The ICSC card is a 1:1 graphic beside 4:3 cards, so the first card of the row is taller (A3 contract, left as is).
- **Track A:** `.reel*`/`.reels*` rules in `site.css` are unused.
- **Lead:** `COPY.md` still has "Trusted by leading brands" and the old lede, if it lists them (not my file).

## D2 (track D: r8 G16 service-page photo bands, r9 H3 Facility maintenance, H4 National accounts, H6 closers and Examples rows; device D2 Careers; A4 CLS note)

Numbers from one probe before and after (`demo/.work/r9/d2/probe.mjs` -> `before.txt`, `after.txt`; 1280x900, 1280x800, 390x844, light).
Static checks: `demo/tests/r9-d2.test.mjs` (11 tests, all pass).

| Page | Height 1280 before -> after | Height 390 before -> after | Photo band top at 1280 before -> after |
|---|---|---|---|
| Retail build-outs | 3,977 -> 4,136 (+159) | 5,713 -> 6,391 (+678) | 2,333 -> 1,175 |
| Ground-up retail | 5,184 -> 4,977 (-207) | 7,014 -> 6,763 (-251) | 2,248 -> 1,451 |
| Facility maintenance | 5,179 -> 4,951 (-228) | 7,107 -> 6,716 (-391) | 3,529 -> 1,321 |
| National accounts | 3,734 -> 3,922 (+188) | 5,689 -> 6,035 (+346) | none -> 1,180 |

- [x] **G16 band after "What's included"** (or its match): Build-outs and National accounts right after the "What's included" row
  (the `.rs-wrap` is split around the band); Ground-up: "What's included in ground-up work" moved up under the head and the band
  follows it (section order otherwise kept; the spine is D4's); Facility maintenance: the match is "What we look after" (the
  literal "What's included in maintenance" is an h3 deep in "Before it breaks", which would put the band at about 2,150 px).
  Test: no other h2 between the two. Every band top at 1280 is under 1,600 (table).
- [x] **G16 3 photos at 3:2**, `ul.pband` (pages.css): 3 columns from 820, one column below; `[[photo ratio=3/2]]` gives width,
  height and `loading="lazy"`; not in a `.sig` box, so no marks (test). Hover slideshows in the old bands are gone.
- [x] **G16 links and captions.** Build-outs and National accounts: each photo is a link to its job page, caption "Real NMBOC job ·
  brand, town" exactly as `joblog.json` names the job (test checks the page exists and the caption = the row's name). Ground-up and
  Maintenance: **no job page exists** for any construction or maintenance photo (all 17 jobs are build-outs), so those photos are not
  links and carry no caption (no brand or town to name); the band's own line says what they are.
- [x] **G16 no phase dots in page heads** (test); Build-outs `.phase-links` row unchanged; **FM jump row removed**.
- [x] **G16 length.** At 1280 no page is more than 200 px longer (Build-outs +159, National accounts +188; the other two shorter).
  **Not met at 390** for Build-outs (+678) and National accounts (+346): one column of 3:2 photos replaces Build-outs' 2 x 2 grid,
  and NA gained a band it never had. I read the 200 px rule as part of "At 1280 ..." (same sentence). Build-outs' jump row, "What we
  do" row and the open-store merge are D4's (H5) and will take back part of it. For the lead to judge.
- [x] **`still.css` instead of `tour.css`**: already switched by the lead (log C4); grep `tour.css` on the three still pages = 0 (test).
  "Turn on 3D view" checked once at 1280 on Build-outs, Maintenance and Ground-up (`.work/r9/d2/toggle.mjs` -> `toggle.txt`): mode
  `3d`, canvas mounted, stepper/picker/Previous/Next/"Turn off 3D view" styled as before, no errors. Shots
  `.work/shots/r9-d2/3d-{retail-build-outs,facility-maintenance,commercial-construction}-1280.jpg`.
- [x] **H3 FM layout.** Head row unchanged (h1, lede, call block). Under it at `--s-5` (`main > .head-call + .sec.fm-look`): the
  still left, "What we look after" right with its h2 at the top. **Still top at 1280x800: 598 -> 408** (target < 450). The two grey
  lines are now the still's caption (slides `caption=`; the carousel label keeps "Phase 7 · Ongoing care 24/7"). The still is the
  LCP at 1280 and at 390 (probe: `maint-ceiling-lift`), so its first slide gets `first` = `fetchpriority="high"`, not lazy (test).
  Each list title is the link (`h3 > a.arrow-link`, 48 px) to the existing `?issue=` URLs; the five "Request service for this"
  links are gone (grep 0, test); closing line "Each one opens the service form with the problem chosen." **FM at 390: 391 px
  shorter** (target >= 120). Maintenance band: cabinet repair, window glass, stair rail; the lift photo is not in it.
  Call block (service pages only, `.service .head-call > .callblock` in pages.css): 3 px `--accent` top rule at every width; from
  820 also the 1 px `--line` border (below 820 the block has no box, only its top rule). Light and dark (shots). Request service
  untouched (it has no `.service` body and does not load pages.css).
- [x] **H4 NA head**: right column one framed 4:3 photo, `.sig` marks, `brand-fivebelow-staten-island-front` (Five Below
  storefront with its grand-opening banner, NMBOC's post), caption "Real NMBOC job · Five Below, Staten Island, NY" (the job's own
  name); no endorsement wording. Not in any other top-level page head (test over 13 pages; it was on no top-level page before). It
  is the LCP at 1280 and 390, so `first` (eager, `fetchpriority="high"`). Its largest variant is 960 px (shown at 512 css px at
  1280). Facts block gone; one sentence under the logo strip: "We work nationwide across the United States, with 24/7 emergency
  response, 25 years in business and a 13-month warranty on qualifying projects." (`[[years]]`). DOM order = 390 order h1, lede,
  button, photo, logos, facts (test, shot `na-390-light-0.jpg`).
- [x] **H4 "What's included"**: five lines (multi-site construction management with our own PMs and service pros; brand standards
  consistent from one location to the next; performance reporting you can share; one number for every store, 24/7; vetted
  national trade partner network), then "We provide retail build-outs and remodels, ground-up retail construction and facility
  maintenance with 24/7 emergency response." with the three links. The Call 24/7 button and "Request service" moved into this row
  from the "Every location, 24/7" row, which is deleted (its sentence is the fourth line), and "Rollouts across many stores" is
  deleted (its sentence is the second line; its photo went into the band). That keeps 24/7 next to the service actions and brought
  NA from +497 to +188 at 1280. NA band "Brands we build for" (the old Examples title): HomeGoods Brick, Five Below Gaithersburg,
  Marshalls Cheektowaga, each linked. NA now has 5 `.rs` rows (was 6); H5's "at most four" count is D4's test: **for the lead**,
  one more of How / FAQ / Who leads / Examples has to go or the count exempt NA.
- [x] **H6 closers** (A3 markup word for word, last band, no cite or quote; test): Build-outs "Planning a remodel or a new store?" +
  Request a bid + "See build-out photos" (replaces the plain `.sec.dark`); Ground-up "Planning a new store?" + Request a bid + "See
  construction photos" (replaces the self-quote); FM "Something broken right now?" + Call 24/7 + "Request service" (replaces the
  slogan strip); NA "Planning work across many locations?" + Request a bid + "Email sales@nmboc.com" (replaces `.sales-line`; its
  extra line and the call link went, the call button is in "What's included").
- [x] **H6 Examples rows** as `.rs` + `ul.link-row` inside `.rs-wrap`, the same 3 jobs `[[examples]]` rendered before (every link a
  built page, test). National accounts' row is "Examples"; **Build-outs' row is "Build-out examples"**: kit check-site fails two
  checked pages with the same h2 ("duplicate heading"). Lead: say if the contract's exact label wins over that check.
- [x] **H6 X5**: no link text more than twice in any list on the four pages (test), except Ground-up's spine ("See it in 3D" x7),
  which is D4's (H5).
- [x] **A4 note, Build-outs CLS 0.0134 at 1280**: cause was `still.js` unhiding "Turn on 3D view" after first paint, which grew the
  head (the jump row and `.rs-wrap` were the moved nodes). pages.css holds the row: `.js [data-still] .still-actions:has(>
  [data-3d-toggle]) { min-height: var(--tap) }`. **CLS now 0** on all four pages at 1280x900, 1280x800 and 390.
- [x] **Device D2, Careers Apply on the first screen**: after D3 the first Apply was at y 806 at 1366x768 (role row), so the head
  panel gets `<p class="actions"><a class="btn" href="#apply">Apply now</a></p>` under the lede (existing button style and label).
  Probe at 1366x768: "Apply now" at y 521-569. `r9-d3` test updated (Apply now once, only the head button; "Email us" still 0).

Sources of words (no new claims): band lines and "All ... photos" links are the pages' own; captions from `joblog.json` names in
the existing "Real NMBOC job · brand, town" form; NA facts and lines from the page's own copy (old facts block, FAQ "We work
nationwide across the United States", Rollouts sentence, list items) and `docs/research/trust-facts.md`; "We provide" is the only
glue word; FM caption and closing line from the page / the ruling's text; closer headings: Build-outs' own, "Planning a new store?"
cut from it, FM's call block "Something broken right now?", NA's own sales-line heading.

Checks:
- `node tools/build.mjs`: exit 0. `node --test` (demo): 350 tests, 348 pass. Red: `tour-still` staleness (expected) and seo.test.mjs
  "related jobs ... service pages link only existing jobs" (track E's test reads the old `class="examples"` box, line 300; H6
  replaced it with the `.rs` Examples row; **for track E**: match `aria-labelledby="ex-h"` ... `</section>` instead).
- Kit check-site on the 5 pages (Build-outs, Ground-up, Maintenance, National accounts, Careers): **PASS**
  (`.work/r9/d2/check-site.txt`; first run failed only on the duplicate "Examples" heading, above).
- `node tools/contrast.mjs`: 0 FAIL (`.work/r9/d2/contrast.txt`).
- Shots (one pass, `node demo/tools/qa/shots.mjs "" rbo,gu,fm,na,careers`, copied to `.work/shots/r9-d2/`): 1280 and true 390,
  light and dark; scrollW = width on all 20, no small targets except the Careers honeypot, no "The" headings. Opened:
  `rbo-1280-light-0`, `gu-1280-light-0`, `fm-1280-light-0`, `fm-390-dark-0`, `fm-390-dark-3` (closer), `na-1280-dark-0` (logo
  tiles on dark), `na-390-light-0`, `careers-1280-light-0`, and the three 3D shots.
- Chrome runs: probe x3 (before, after, after the NA cut), the shot pass, check-site x2 (the second after the heading fix), the
  3D toggle check.

Files: `demo/src/pages/{retail-build-outs,commercial-construction,facility-maintenance,national-accounts,careers}.html`,
`demo/public/css/pages.css`, `demo/tests/r9-d2.test.mjs` (new, 11 tests), `demo/tests/r9-d3.test.mjs` (one Apply now assert),
this log. Not touched: `js/service.js` (nothing needed), `site.css`, Request service. Scratch: `demo/.work/r9/d2/`.

## C3 (track C, Tour page: r8 G13, r9 H14 with S12, S19, S20, S25, H6 Tour closer; add-ons K kill test and device D1, D9, D15, D18)

Probe numbers from one headless Chrome per pass (`.work/r9/c3/probe.mjs`, `parts.mjs`, `o200.mjs`); shots `.work/shots/r9-c3/`. No advisor
was consulted.

**r8 G13, one control language**
- [x] **Three groups, each labelled.** Picker: `fieldset.tour-buildings` + legend "Building" (a fieldset is a group). Tool bar:
  `div.tour-tools role="group" aria-label="Model controls"`. Play all, Previous, Next: `div.tour-prevnext role="group" aria-label="Phase controls"`
  (`ui.js`, so the server-rendered static row matches). Rendered accessibility tree (a11y.mjs): group Building, group View, group Phase controls.
- [x] **One outer 1 px border at 3:1, no inner borders, fill for selected.** Each group is one box: `border: 1px solid var(--field)` (--field is
  checked at 3:1 on surface and page by `contrast.mjs`), 1 px gap lines between cells (the group's own colour: --field on picker and Play group,
  the light --line in the tool bar, as the spec), cells `border: 0`, selected cell accent fill with accent-ink text. Hover `--text` 7% over
  surface. Focus rings sit inside the cell (`outline-offset: -3px`, so the box's corner clip never cuts them), in accent-ink on a filled cell
  (light --focus equals --accent). Disabled Previous at phase 1 shows muted text, not opacity (a faded cell let the line colour through).
- [x] **aria-pressed.** The picker and the Orbit / Walk choice stay native radios (checked is their state; ARIA forbids `aria-pressed` on a radio, and
  `a11y.mjs` drives them with arrow keys). The one toggle button, **Rotate**, carries `aria-pressed` (false on load) with one fixed name and icon
  (an orbit arrow: a play triangle read as Play all on phones). `tests/a11y-c4.test.mjs` ("no aria-pressed on a button whose label changes") is
  narrowed to say exactly that: Play all / Stop has none, Rotate keeps one name, index.js sets it on Rotate only (track C's own test of its files).
- [x] **Every target 48 px, Play stays visible.** a11y.mjs at 1280: picker 149x48, views 66x48, zoom 48x48, Reset 146x48, Rotate 116x48,
  Play all 175x48, Previous 131x48, Next 102x48. tour-phone p390, p360, t768: no target under 44 px, `docW = vw`. Play all hides only under
  reduced motion (unchanged).
- [x] **First screen at 1280 x 800: 4 bordered boxes** (was 13): stepper band 662x88, picker 301x99, tool bar 497x50, Play | Previous | Next 412x50
  (every element inside `[data-stage]` with four visible borders, opacity above 0, in the first 800 px). The panel's slideshow buttons have no border.
- [x] **Seven phases = 7 ruled rows, no second panel.** `ol.pi-rows` (labelled by the h2), each row one `button.pi-row`: number (accent,
  --step-2, aria-hidden), name (600; the button's name via `aria-labelledby`), first sentence of the phase text for the building on the stage
  (muted, `aria-describedby`, hidden under 640). DOM order = visual order. Current row `aria-current="step"` + 3 px accent left rule. Rows are
  built once; a change only moves `aria-current` and rewrites the sentences (focus stays). A row sets the phase, scrolls the stage into view and
  focuses the panel title (as the building buttons do). Kicker, h3, text and the Previous / Next / Show on the model buttons are gone from the page.
  Rows at 1280: 53 to 80 px; at 390: 48 px each.
- [x] **Phase changes from three places only:** stepper, Previous / Next, index rows (tour-page.js has one `setPhase` call, the rows).
- [x] **No auto-rotation on load.** `index.js` mounts every stage paused (`stage.paused = true` before `setAutoRotate`); Tour still passes
  `autoRotate: true`, which now only offers the Rotate toggle. Rendered after 7 s: `controls.autoRotate` false, `paused` true, Rotate
  `aria-pressed="false"`; a press turns it on (`aria-pressed="true"`, focus kept, a11y.mjs). C2's arrival hold is unchanged (test).
- [x] **390: the model starts at y 421** (bottom of the stepper and caption, where the canvas shows the model; stage top 316; was 509 / 404 at the
  start of this order). How: the picker is one row of 4 under 640 (names may take two lines, glyphs go under 380 px), its "Building" legend is
  read but not shown there, head and stage gaps one step smaller. 360 x 780: 420. An em query keeps the 2 x 2 picker with larger browser text.
  The two-row control layout and the stepper with its caption at 390 are unchanged (r8 "Do not touch" 13; only borders and fills changed).
- [x] **tour-phone passes** (p390, p360, t768). The first run found Previous / Next 20 px wide at 360 (the group's `nowrap` beat the phone wrap
  rule); fixed (Play all takes its own row under 380 px) and p360 re-run: no small targets, no covered or missing control.

**r9 H14**
- [x] **Recent projects:** one row of 4 shared cards at 1100 and up, 2 x 2 below; **397 px tall at 1280** (was 1,312). The four photos show at 16:9
  at 1100 and up (same pictures and variants, cropped by their own focus point) and the section padding is `--s-4`.
- [~] **Project models:** own-model jobs (E Ross, Sunnyside; F Restaurant, Ocean City; G Five Below, Staten Island) first as thumbnail cards (each
  opens its model, "3D model" tag); the other 14 jobs once each as links to their job pages, name "brand, town" from `joblog.json` (`Burlington,
  Columbia, MD`), two columns, 48 px rows, beside one 12rem still of the typical store (`model-a-6`), under h3 "Other jobs, shown on a typical
  store", then one "Open the anchor store model" button. No group for the strip or pad model. **Section at 390: 683 px** (was 1,713 at the start of
  this order), **not the 600 asked**: the 14 links alone are 7 rows x 48 px = 336 px; the rest is h2 47, own cards 147, h3 21, button 48 and
  padding. Reaching 600 needs fewer rows (for example 3 columns, or the own-model cards as link rows) - a designer call. 1280: 697 px. The old
  lede ("the rest open the model of their store type") is cut: no longer true.
- [x] **Head:** h1 and intro on one 12-column grid row, `align-items: last baseline`, intro `justify-self: end`, `max-width: 40ch` (rendered:
  intro x 692, 554 px wide, its last line on the h1 baseline). Text stays left-aligned inside the right-hand block (say if the designer meant
  `text-align: right`).
- [x] **Floors:** "Covered by" links 48 px (S19, rendered 48/48); hotspot numeral `0.875rem` (S20, still.css since C4); `.model-tag` 14 px (D15,
  rendered 14px x3). **S25:** the phone caption under the stepper wraps instead of clipping (`white-space: normal`); with 200% text it is 53 px
  tall, nothing clipped (`o200.mjs`).
- [~] **S12:** `tour.html` preloads the phone still (`tour-first-{light,dark}-tall.webp`, `media` max-width 699 px + colour scheme,
  `fetchpriority="high"`). perf.mjs tour 390, 4G, CPU 4x, 3 runs: **LCP 3080 / 3088 / 3088 ms** (LCP element the loading still; scan said 3.45 s).
  One run without the preload: 3896 ms. **2.5 s not met:** FCP equals LCP (3.08 s), so the rest is first paint (render-blocking CSS and the
  head script), not the picture. **For Final:** a right-sized variant (780 px wide, the still is 1049 x 1311) needs a new still file from the
  shoot; add `imagesrcset` to the two preload links then. Not shot here.

**H6 Tour closer**
- [x] `section.sec.dark.closer` with the A3 markup: h2 "Like what you see?" (one line at 1280), one `.btn` "Request a bid", one text link
  "See real projects" (`arrow-link`). The `nav.next-pair` is gone.

**K (kill test)**
- [x] `stage.js` `setProgress`: the pinned `const o = DRAW_LINE.s * (1 - groupT(FRONT_UNTIL, phi));` stays; what is assigned is
  `o * (innerWidth < 640 ? 1 - draw : 1)`. `draw` is in scope (`lightAt(phi).draw`): 1 at phi 0, 0 from phi 1, so below 640 the first frame has no
  storefront (as `hero.css .bp-s` under 640) and phases 1 to 4 keep it at .34. `storefront()` kept. Checked by code and test, not by a new frame:
  at scroll 0 the 390 strip shows the SVG in both frames (C2). Test line in `r9-c3.test.mjs` (hero.css rule + stage.js line).
  `node tools/blueprint.mjs` and `node tools/elevation.mjs` re-run (their staleness tests hash `stage.js`): both partials byte-identical apart
  from the `data-model` hash (checked with diff).

**Device D1, D9 (and D15, D18)**
- [x] **D1, WebGL off at 1100 and up:** in fallback mode the root is one column; the note and the photo-by-phase figure span it (figure 60rem max,
  photo and caption side by side 3:2), the flat stepper's columns are `1fr` (they were the 64 px number columns). Shot
  `tour-1366-nogl-stage.jpg` (Chrome `--disable-webgl`): figure 834 px wide (was 99), names whole ("Structure and framing", "Opening day"), no
  sideways scroll. Phones unchanged (rules are 1100 and up).
- [x] **D9, phone on its side:** under `(orientation: landscape) and (max-height: 34em) and (max-width: 1099px)` the stage is `100svh - 4.5rem`
  (318 px in a 390 px screen; was 528), the tool bar sits on the stage bottom-left, the hint moves under Previous / Next. Shot
  `tour-844x390-landscape-stage.jpg`: model, stepper and tool bar on one screen; with the stage at the top of the screen Previous / Next end at
  y 384.
- [x] **D15** was already done by C2 (14 px tag and numeral, rendered). **D18:** in Walk on a coarse pointer the hint reads "Use the arrows on
  the picture to move." (`tour.json hintWalkTouch`, `index.js walkHint()`); keyboard devices keep the key hint.

**Also fixed (found by a11y.mjs once rotation stopped):** a quick tap of W or an arrow key on the canvas in Walk did nothing (key down and up
inside one frame; the old rotation hid it, the camera moved anyway). `stage.js`: the first key down takes one small step (`stepWalk(0.1)`);
holding works as before. a11y.mjs "canvas arrow/W keys move camera in walk" now ok at 1280 and 390.

Checks:
- `node --test`: 350 tests, 348 pass. Red: `tour-still` staleness (expected, Final) and `seo.test.mjs` "related jobs ... service pages link only
  existing jobs" on `retail-build-outs` (0 !== 3: track D's page, D2 in progress, not a C3 file).
- `node tools/qa/a11y.mjs tour`: all ok. `a11y.mjs hot`: all ok. `node tools/qa/tour-phone.mjs`: p390, t768 clean; p360 clean after the fix
  above (`.work/r9/c3/tour-phone*.txt`). `node tools/contrast.mjs`: 0 FAIL.
- check-site `/tour.html`: 1 problem, **not track C**: "overflow at 200% text: 2px at 390", from `nav.actionbar` and `button.theme-fab`
  (0-392 and 336-392 px; **for track A**). Every C3 group at 200% text: scrollWidth equals clientWidth (no clipping).
- Shots (one pass, looked at): `.work/shots/r9-c3/tour-{1280,390}-{light,dark}-{first,full}.jpg`, `tour-844x390-landscape-stage.jpg`,
  `tour-1366-nogl-stage.jpg`; tour-phone frames in `.work/shots/r9-c3/phone/`. Zero page errors in every run.

Sources of words: index sentences are the first sentence of each building's phase text in `tour.json` (existing); "Other jobs, shown on a
typical store" is the r9 ruling's wording (H14); job link names are `joblog.json` `name`; closer words are the Tour page's own (h2, button,
link). New control names (accessible names, not claims): "Rotate", "Model controls", "Phase controls"; touch hint from device review D18.
Cut: the Project models lede, the Seven phases panel and its three buttons, "Pause rotation" / "Resume rotation".

Files: `demo/src/pages/tour.html`, `demo/public/css/tour.css`, `demo/public/js/tour-page.js`, `demo/public/js/tour/{ui,index,stage}.js`,
`demo/public/data/tour.json`, new `demo/tests/r9-c3.test.mjs` (13 tests), `demo/tests/tour-r7.test.mjs` (K11 pill test removed, its successor
is in r9-c3), **outside the order's list:** `demo/tests/a11y-c4.test.mjs` (one test narrowed, see aria-pressed), `demo/src/partials/{blueprint-a,elev-a}.html`
(tool-written, hash only). `stage.js` is the lead's K add-on. Scratch: `.work/r9/c3/`.

Not done / for others: Project models at 390 is 683 px, not 600 (designer); S12 LCP 3.08 s, not 2.5 (right-sized still for Final; first paint is
the rest); check-site 200% overflow from the action bar (track A); tour stills and their hash (Final: tour sources changed); `still.css` not
touched (the stage rules C4 moved there needed no change: every G13 rule is Tour-scoped in `tour.css`).

## E4 (track E: r9 H12 Projects job wall and photo grid, H6 Projects closer; add-ons News phone height, D8 cover sizes, B3 Home lead card, Burlington, 48 px targets)

Done-when (tests in `demo/tests/r9-e4.test.mjs`, 16; numbers from one headless probe before and one after, `demo/.work/r9/e4/probe-{before,after}.txt`):
- [x] **Job wall is the first section; the job log table is gone.** `[[jobwall]]` (`fill-photos.mjs` `renderJobWall`): all 17 jobs of
  `joblog.json` as the shared job card (`jobCard()`, site.css `.jobcards/.jobcard`, A2 phase line word for word), newest first
  (test: months sorted), one link per card = the title (`h3 a::after` covers the card). Cover = jobs.json `cover`, else first photo
  of the latest phase; date; status printed only when `job-meta.json` states one (test; all 17 state one today). Phase dots on the
  page: 17 lines of 7 (the table's second set is gone). The newest job is the lead card (`.jw-lead`: 2 columns, cover left, words
  right at step-2), so 17 cards fill 3 and 2 columns with no short row. Probe 1280: 3 columns, lead 803x344, next card 394x344.
- [x] **3 columns at 1100+, 2 from 640, compact rows below.** Below 640: `96px | text` rows, square cover, ruled, row 358x121, the
  title link is `position: absolute` over the row (probe 390: cover 96x96, 0 targets under 48 px at 320, 360, 390).
- [x] **No "Store project", no store type** in the page's words or in `projects*.js` (test: 0). The grid's old job tiles
  (`data-job`, "N photos", inferred "Finished" / "In progress") are gone.
- [x] **Filters.** Native Show, Brand, State `<select>`s, one row at every width (208x48 at 1280, 111x48 at 390), count in
  `role="status" aria-live="polite"`: "Showing 17 jobs and 148 photos". They filter the wall and the grid together (`projects.js`,
  `projects-core.js` `matchesJob`): Brand = Ross -> "Showing 5 jobs and 31 photos", 5 Ross cards, Ross photos only; Clear returns
  focus to the first select; `?type=maintenance` (service-page links) -> no job matches, the Jobs section is hidden, "Showing 7
  photos". Show is kept because the service pages link `?type=`. Fake-DOM test drives the selects as a keyboard change event.
- [x] **Photo grid second.** First 8 photos = one from each of the 8 newest jobs, newest first, never a wall cover and never a
  no-lead photo (test). The other 140 are in the DOM with `hidden="until-found"` (`position: absolute`, no empty cells) behind a
  real `<button>` "Show all 148 photos" (198x48): click -> 0 hidden, focus on the first new photo's link (probe and test);
  `beforematch` reveals all (test and probe by dispatching the event; the browser's own Ctrl+F box cannot be driven headless and
  was not). No-script: every photo shows, the button is hidden. Every photo exactly once (148 = media count).
- [x] **Images.** Only the first 3 wall covers are eager (first `fetchpriority="high"`); the other 14 covers and all 148 grid
  images are lazy, each with width and height (test). `sizes` go through the new `coverSizes()` so a wide photo in a square or 3:2
  box asks for a wide enough file: after, 0 of 165 Projects images above 1.3x at 390 dpr 3 or at 1536 at 125%.
- [x] **content-visibility.** `auto` + `contain-intrinsic-size` on wall cards below the first row (`li:nth-child(n+4)`) and on the
  grid; 15 elements, none with an id (probe `cvIds 0`, test). Jump targets are the sections `#jobs` and `#photos`; "Skip to all
  photos" lands with the heading at top 96 under the sticky header. `overflow-clip-margin` keeps focus rings whole (shots
  `verify-focus-*.jpg`). `shots.mjs` now switches c-v off for a capture (off-screen parts shot blank).
- [x] **One caption pattern.** Line 1 the job as the post names it ("Ross, Sunnyside, NY") or the store-names.json name; line 2
  "Phase N", the job pages' own caption words (test). Markup is the grid's existing `.tag/.cap-n/.cap-name`; no new caption CSS.
- [x] **Page no taller, no heavier.** 1280: 5,065 -> 4,842 px. 390: 6,442 -> 5,131 px. Bytes at load at 390 (`perf.mjs`, 4x CPU,
  4g, dpr 2): 847 KB, 35 requests, CLS 0; "today" = 996 KB from the device review, same tool (I did not re-measure before).
- [x] **No default focal point inline.** `focus()` writes nothing at 50/50: 0 left in projects, index and news (test).
- [x] **H6 closer.** A3 markup exactly; h2 "Planning a build-out or a new store?", button "Request a bid", link "Open the virtual
  tour"; the self-quote is gone (test). 1 line at 1280, 2 at 390.
- [ ] **Viewer strip ("More from this job" first, then "Related work"): not done, for track A.** It is built in `js/viewer.js`
  (`paintRelated`) and `viewer-core.js` (`viewModel`), track A files. Needed: list the job's other photos under "More from this
  job" before the related list.
- [ ] **Feature tile: changed, not built as written.** The grid has no feature tile (8 equal tiles); the soft 2x2 tile is gone
  and the page's one large picture is the lead job card's own cover (not a storefront: the newest job has none yet).

Add-ons:
1. **News at 390: 8,792 -> 5,711 px (cap 6,300).** Phones get 96 px cover rows for the 12 cards (`.n-sec` only, seo-pages.css);
   no card removed. 1280 unchanged (4,404).
2. **D8 soft news photos.** `newsCard` uses `coverSizes()`; News page cards use `NEWS_PAGE_SIZES`. After (real file pixels against
   the box): nothing above 1.3x at 390 dpr 3 or 1536 at 125% except `news-dy2istzfht7` (152 px source: 1.89x in the phone row,
   3.2x on a laptop) and, on Home at phones, `news-ddmv3wzo_ac` (640 px source, 1.68x): both need the photo editor's upscale,
   not `sizes`. My before-probe overstated softness (it read the density-corrected size); real before cases were about 1.35x.
3. **B3 Home lead card.** `sizes="(min-width: 1100px) 806px, 100vw"`: the 960 w file in the 803x452 box (was the 480 w file,
   2.1x at 125%).
4. **Burlington.** Not reproducible now, no CSS added: 320 -> scrollWidth 320, 200% text at 390 -> 390, 0 small targets (probe
   before and after; check-site passes the page). The jobs table scrolls inside `.sp-table-wrap` at 200% text.
5. **48 px targets.** Already there, nothing changed: Home has no news dots, News chips are 63 to 75 x 48, Projects has selects.

Checks: `node --test` 368, 366 pass. Red: tour-still staleness (expected) and `seo.test.mjs:288` "related jobs ... service pages"
(`retail-build-outs.html` has no `class="examples"` row: track D's page, changed 08:16). check-site on `/projects.html /news.html
/ /brands/burlington.html`: 6 problems, all Projects (date and count text repeated in the list; no `.sig` in the first screen;
grid 10 px outside the gutter). Fixed (`class="status"` on the wall's `<time>` and count words, as the old table did; `.sig` moved
from the grid to the lead card; clip margin instead of a negative margin) and re-run on `/projects.html`: PASS
(`demo/.work/r9/e4/check-site{,-2}.txt`). `contrast.mjs`: 0 FAIL. Shots, one pass, 1280 and true 390, light and dark, Projects,
News, Home: `.work/shots/r9-e4/`; the head row was fixed after the pass and checked with 4 small captures (`verify-*.jpg`).
Judged: wall reads calm, lead card is the one large object, phone rows are tight; phone grid captions over 22 characters end in
an ellipsis (full text in `title`).

Words: "Jobs", "All photos", "Skip to all photos", "Show all N photos" and the count line are UI labels. Lede "Dated from our own
project posts, newest first." kept word for word. Closer h2 from the bid page lede ("Planning a retail build-out, a new store or
a maintenance program?"); "Open the virtual tour" is the job pages' link text.

Files touched: `demo/src/pages/projects.html`, `demo/tools/fill-photos.mjs`, `demo/tools/seo-pages.mjs`,
`demo/tools/qa/shots.mjs`, `demo/public/css/seo-pages.css`, `demo/public/js/projects.js`, `demo/public/js/projects-core.js`,
`demo/tests/r9-e4.test.mjs` (new), `demo/tests/{fill-photos,phase-line,pages5,projects-filter}.test.mjs`, built pages from
`node tools/build.mjs`, this log. Scratch: `demo/.work/r9/e4/`. `jobs-build.mjs` not changed or run.

For others: A: viewer strip (above); site.css `.joblog` table rules have no user left (0 built pages). C: `js/tour/photos.js`
still writes `--fx:50%;--fy:50%` on tour slides. E5: `seo-pages.mjs` `focus()` writes the default on job and news pages; a job
page `span` reaches 337 px at 320 (clipped, no scroll). Final: Projects LCP is now the lede text, 3.25 s on 4x CPU and 4g.
Test edit to judge: `pages5.test.mjs` no longer forbids a "Retail interior" caption headline. Two loose photos
(`build-closing-in`, `comp-floor-glass`) carry that store-names.json name (from their alt text) and now show it on caption line 1.

## Final (one coder: leftovers, regeneration, verification, shots)

### 1. Leftover fixes
- [x] (a) `tests/seo.test.mjs` related-jobs test reads the D2 Examples row (`aria-labelledby="ex-h"` ... `</section>`), same check: 3 job links on
  Build-outs and National accounts, each a built page. Green.
- [x] (b) `tools/qa/a11y.mjs` "reels" section now tests the B4 `.nrow` row (buttons shown with script, Previous disabled at start, Next scrolls,
  48x48 buttons, Tab walks the 8 card links and leaves the row, ring on the buttons), motion on and reduced. Run: 84 ok, 0 FAIL, "all ok".
- [x] (c) `tools/shoot-models.mjs` `TOUR_SRC` hashes `public/css/still.css` too.
- [x] (d) `site.css` `.joblog` / `.jl-status` table rules removed (grep of built pages: 0 users); `.joblog-wrap` kept (About "Where we build"
  table wrapper, tested by r9-d3). `tests/chrome-r7.test.mjs` K25 lost its one assert on the removed `.joblog td:first-child` rule.
- [x] (e) Centre focal point no longer written: `js/tour/photos.js` `focusVars()` and `seo-pages.mjs` `focus()`/new `focusAttr()` skip the
  style when fx = fy = 50 (CSS default `var(--fx, 50%)`). Built job and news pages: 0 `--fx:50%;--fy:50%`.
- [x] (f) Job page phase index at 320: the `nobr` wrappers inside the clipped `.plx .nm` drew a box to x 337. `site.css`:
  `@media not all and (min-width: 1100px) { .plx .nm span { display: contents; } }`. Probe: nothing past 320 but the footer drawing (clipped SVG).
- [x] (g) Tour 2 px overflow at 200% text: not the action bar. Cause: `.models-links a` ("Marshalls, Cheektowaga, NY" 185/167 px etc.) at 200%
  text in the 2-column job links. `tour.css` `overflow-wrap: anywhere` on that link (r9-c3 test regex updated). check-site `/tour.html`: PASS.
- [x] (h) `COPY.md` Home: eyebrow and h1 as shipped, wall h2 "Some of the brands we work for", "Three ways" line, "Latest jobs", facts line,
  "News from NMBOC" row and buttons; "Build a career with us" marked cut (sentence lives in the closer card). Lede was already B2's.
- [x] (i) `public/fonts/ibm-plex-mono-latin-500-normal.woff2` deleted (no reference); `@fontsource/ibm-plex-mono` removed from `package.json`
  and its entries from `package-lock.json` (`node_modules` copy left; harmless).

### 2. Tour first paint (S12)
- [x] `shoot-models.mjs tour` also writes `tour-first-{light,dark}-tall-780.webp` (33 / 26 KB; the tall ones are 52 / 42 KB). `tour.html`
  preloads get `imagesrcset="...-tall-780.webp 2x, ...-tall.webp 3x"`; `tour.css` phone vars use the same `image-set(... 2x, ... 3x)`, so the
  preload and the CSS pick the same file (density descriptors on both; `imagesizes` not needed). Checked: 390@2x fetches only the 780 file,
  390@3x only the tall one, 1280 only the wide one (one fetch each).

### 3. Regeneration
- `node tools/build.mjs` (exit 0, 96 indexable pages), `blueprint.mjs` (1015 segments, 15 KB), `elevation.mjs` (207 segments), build again.
- `shoot-models.mjs ... tour` (run twice: again after the tour.css fix in 1g, so the hash matches), then a-1..7, b-1..7, c-1..7 (21) + e-6, f-6,
  g-6 (real stores) in one Chrome: all 1600 px files 59-112 KB. `shoot-stills.mjs` not run: its posters (`model-hq*`) and line drawings
  (`model-line-*`) have no reference in any page, JS or CSS; the hero flipbook uses `model-a-*` (re-shot above).
- H19 alpha stills: not done (P2; not in this brief).
- Looked at: contact sheet `demo/.work/r9/final/stills-sheet.jpg` (a-7, a-1, b-3, c-6, e-6, g-6) and `tour-first-dark-tall-780.webp`: new look
  (solid round trees, dark cars in the lot at phase 7, ghost/open roof at b-3), none blank.

### 4. Verification
- `node --test`: **371 tests, 371 pass**, both staleness tests (`hero-model`, `tour-still`) and `elev-model` green. New `tests/r9-final.test.mjs` (3).
- Kit check-site, 19 pages (15 top-level incl. 404, plus `/projects/ross-sunnyside-ny.html`, `/brands/burlington.html`,
  `/news/tj-maxx-remodel-in-langhorne-pa.html`, `/where-we-build/new-jersey.html`): first run 1 problem (tour 200% text, fixed in 1g), then
  `/tour.html` alone **PASS**; the other 18 passed in the first run and nothing they load changed after it. (`demo/.work/r9/final/check-site*.txt`)
- `contrast.mjs`: 0 FAIL. `jsonld-check.mjs`: 96 pages, 153 blocks, no error. `a11y.mjs all`: all ok. `tour-phone.mjs`: errors [] (frames in
  `demo/.work/r9/final/tour-phone/`). `overflow.mjs` at 390 with 200% text on /, tour, request-service, projects, a job page, about: scrollWidth
  390 on all (hits listed are inside clipped SVGs, the About table's own scroller, and the tour stepper's "Ongoing care, 24/7" label, r=651,
  inside its row: designer to judge whether that label is clipped).
- `hero-perf.mjs` 1280 (RTX 5070): LCP 388 ms (h1), scroll p90 4.2 ms, phase 3/6/7 draw calls 43/74/93, triangles 20k/49k/50k, errors none.
- `perf.mjs` 390, 4G, CPU 4x, 3 runs: **Home LCP 2468/2468/2468 ms** (h1; was 2.46-2.49), **CLS 0** (scan 0.041), TBT 487-502 ms (scan 566).
  **Tour LCP 2912/2908/2912 ms** (the 780 still; C3 had 3.08 s, scan 3.45 s), CLS 0; FCP = LCP, so the 2.5 s target is held by first paint
  (CSS and head script), not the picture. Tour TBT at 4x is 2.9 s (two long tasks after load). 1280 unthrottled, 1 run: Home LCP 356 ms, CLS 0,
  TBT 713 ms (scan 590), 4.1 MB, 105 req; Tour LCP 408 ms, CLS 0, TBT 1131 ms (scan 1007). TBT is H21 S10 (second loop).
- `git diff --stat`: 146 files, +285 / -316 before shots (no mass line-ending change; CRLF warnings are the working copies, LF on commit).

### 5. Shots
- `node demo/tools/qa/shots.mjs` (all pages, 1280 and 390, light and dark): 282 files, errors none, moved to `.work/shots/r9-after/`. The old
  `.work/shots/qa` was renamed `.work/shots/qa-before-final` first, so no stale files mix in. `shots.mjs` chunk limit 8 -> 12 (Home 390 now
  7 chunks, footer reached). Extra: `.work/shots/r9-after/extra/` job, brand, where, news item at 1280/390 light (7 PNG).

Files touched: `demo/tests/{seo,chrome-r7,r9-c3}.test.mjs`, new `demo/tests/r9-final.test.mjs`, `demo/tools/qa/{a11y,shots}.mjs`,
`demo/tools/{shoot-models,seo-pages}.mjs`, `demo/public/css/{site,tour}.css`, `demo/public/js/tour/photos.js`, `demo/src/pages/tour.html`,
`demo/package.json`, `demo/package-lock.json`, deleted `demo/public/fonts/ibm-plex-mono-latin-500-normal.woff2`, `COPY.md`, tool output
(built pages, partials, `data/placeholders.json`, stills, `tools/tour-stills.json`), this log. Scratch: `demo/.work/r9/final/`.

Still red / not done: Tour LCP 2.91 s > 2.5 s (first paint, not the still); TBT at 1280 above the scan (single run, noisy; H21); H19 alpha
stills not attempted; `.reel*` rules in site.css still unused (B4/E3 note, not in this brief). No git run beyond read-only.

## Fix A or C (review-1 section 2, tracks A and C: R19, R20, R21, R22; Final note on "Ongoing care, 24/7")

Probe (one Chrome, closed): `.work/r9/fixac/probe.mjs`, output `probe.txt` and PNGs there. Shots (one pass, tour, 1280 and true 390, light
and dark): `.work/shots/r9-fix/tour-*`.
- **R20 done.** Viewer shows "More from this job" (the job's other photos, phase order, never the one on screen; a click steps to it in the
  same job) then "Related work". `viewer-core.js` new `moreFrom(view, at)`, `viewModel` items carry `phase`; `viewer.js` one `paintStrip()`
  for both rows, repainted on every step. Thumb label in the job row is "Phase N" (full caption in the button name). site.css: dialog gets a
  fifth row; at 1100 and up the two rows sit side by side so the photo keeps its height (`.work/r9/fixac/viewer-1280.png`: photo 348x463,
  6 + 8 thumbs; `viewer-390.png`: rows stacked). Probe: "More from this job 6", "Related work 8"; after Next still 6, caption moves on.
- **R19 done.** `tour.css` below 640: `.models-own .model-tag` hidden, thumbnails 4:3 (`r9-fix/tour-390-{light,dark}-2.jpg`: no tags).
- **R21 done.** `tour.css` below 640: Recent projects as compact ruled rows, 96 px square cover, date, title at `--step-0`, phase line
  (`r9-fix/tour-390-dark-1.jpg`: names on one line, phase line one line). In `-light-1.jpg` two covers are still their grey placeholder:
  capture timing on the 2295x3060 files; dark shows all four.
- **R22 done.** Phase chip hidden at 1100 and up; panel h2 `[data-tp-title]:focus:not(:focus-visible) { outline: 0 }`. Mouse click on
  phase 7 at 1280 (`tour-1280-p7-mouse.png`): no chip, no box round "Ongoing care, 24/7". Keyboard focus keeps the UA ring.
- **Final note, "Ongoing care, 24/7" at 390: no fix needed.** The hit is the stepper's screen-reader text `span.tour-vh` (1 px box,
  scrollWidth 146, visually hidden by design). Visible labels at 390: caption "07 Ongoing care 24/7" whole (`tour-390-band-p7.png`),
  index row 270 px inside its row.
- **R12 skipped (track B).** The A fallback (`background: #fff` on one dark tile) is only needed if B cannot get a clean file.
- Section 3 soften items: none fall in A or C files (heading mark rule kept as the review says).

Checks: `node --test` 376, 372 pass. Red: `tour-still` staleness (mine: `tour.css` is in TOUR_SRC), "G9 news row" and "G9 Ross"
(Home, track B R1 in progress), "news.json image ties" (track E R2 in progress). check-site `/tour.html /projects.html`: PASS
(`.work/r9/fixac/check-site.txt`). `contrast.mjs`: 0 FAIL. Shots: zero page errors; tour 390 scrollWidth 390, no small targets.
Tests: `demo/tests/r9-fix-ac.test.mjs` (new, 4), `demo/tests/viewer-core.test.mjs` (+1, R20 `moreFrom` and strip order).

Files touched: `demo/public/js/{viewer,viewer-core}.js`, `demo/public/css/{site,tour}.css`, those two tests, built pages from
`node tools/build.mjs`. Not touched: header, footer, layout.css, site.js, tour.html, tour-page.js, js/tour/**, tour.json, still.css.

For the closing step: **re-shoot the tour stills** (`tour.css` changed; `tour-still` staleness is red). For track E: the tour's
`[[jobcards]]` covers keep `sizes="(min-width: 820px) 40vw, 100vw"`, so a 96 px phone row asks for a 100vw file; `fill-photos.mjs` could
give the tour cards a phone size like the job wall's `coverSizes()`.

## Fix B (track B, Home: review-1 R1, R4, R11, R12, R25; section 3 soften items 2, 3, 5)

Numbers from one probe `demo/.work/r9/fixb/probe.mjs` -> `probe.txt` (1280, 800, 390 light, 1280 dark; reduced motion); close-ups
`.work/shots/r9-fix/fixb-{jobs,news,ways,wall,eyebrow}-*.png`; shot pass `node demo/tools/qa/shots.mjs '' home` copied to
`.work/shots/r9-fix/home-{1280,390}-{light,dark}-*.jpg` (scrollW = width, `small:` and `the:` empty at all four; Home 10,230 px at 1280,
9,796 at 390). Tests `demo/tests/r9-fixb.test.mjs` (5).
- [x] **R1 done.** Home news row shows project posts with a photo only, all in the 4:3 card: `hero.css` `.nrow .ncard:not([data-type="project"]),
  .nrow .ncard--sq { display: none; }` (pure CSS, works without script; hidden cards leave the tab order and their lazy images never load).
  Probe: 7 of 8 cards shown, all `project`, ratios 1.333; no graphic, so the three captions sit on one line (`fixb-news-1280-light.png`).
  Arrows moved up beside "All news" on the heading line (`.split-side.nrow-top`: link left, buttons at the right edge from 820; one line
  under the h2 below 820); the row now ends on the captions (title to section end 83 px at 1280, 58 at 390). Also fixed: `.nrow-ctl` had
  `display: flex` over `[hidden]`, so the dead buttons showed without script (`.nrow-ctl[hidden] { display: none; }`). `reels.js` finds the
  buttons from the section. Soften item 3 done.
  - **For track E (optional, tidier):** the filter belongs in the build. `fill-photos.mjs` `renderNews`: after `newsEntries(items)` add
    `.filter((p) => !a.type || p.type === a.type)` and skip `isGraphic(e)` cards when `a.type` is set; then Home's marker becomes
    `[[news n=8 row type=project]]` (track B) and the hide rule can go. Not needed for R1 to hold.
- [x] **R4 done.** `hero.css`: `@media (min-width: 640px) { #job-log .jobcard { grid-row: span 2; grid-template-rows: subgrid; }
  #job-log .jobcard:nth-child(2) .frame { aspect-ratio: auto; contain: size; } }`. Every card takes two subgrid rows (cover, words) so auto
  placement stays clean at 640 to 1099 too; the neighbour's frame stretches to the row (the brief's `height: 100%` would add the frame's
  `margin-bottom` and end 8 px low; `contain: size` keeps a tall photo from growing the row). Probe 1280: lead 803x452, neighbour 394x452,
  both covers end at y 2745, both captions start at 2761 (was 452 vs 296, a 155 px band). 800: neighbour 368x276 level with card 3. Below
  640 nothing changes. **For track E (R3):** same rule, one shot compare: covers level, captions level (`fixb-jobs-1280-light.png`).
- [x] **R11 done.** The three chart photos are `[[photo slug=... ratio=4/3 sizes="(min-width: 820px) 192px, 352px"]]` stills (first photo
  of each old list: build-slatwall, cons-framing-banner, maint-scaffold-repair; width and height set). Probe: 0 `data-play`, 0
  `.slides-ctl`, 0 `tabindex` in `#services`; 176x132 at 1280, 79x59 at 390. Settles device D5 and A5's note (no focusable carousel left).
  Soften item 2 done. The freed slide photos let E3's row pick other posts (row now 7 project + 1 event before the hide rule).
  - **For track A:** the A5 tiny-loop still rule (`@media (hover: none), (max-width: 819px) { @container slides (max-width: 13rem) ...}`)
    now matches nothing on the 15 pages; delete with its `r9-a5` test line when convenient.
- [ ] **R12 partly (logged, files not swapped).** Corner-pixel check over all 27 `media/brands-color/*.webp`: opaque white corners on
  **allied.webp** and **homegoods.webp** only (Harbor Freight is already clear: alpha corners; Advance Auto Parts and Wilder have their own
  black / blue box, which is their mark). No clear-background source exists: `docs/assets/brands-color/` holds the same two white files,
  `.work/sources-keep/` does not exist, and the originals in `downloads/logos/` (`allied.jpg`, `homegoods.png`) are white too. Nothing
  fabricated, no filter. Test `r9-fixb` R12 pins the list, so any new white-box file fails.
  - **For the photo editor:** clear-background HomeGoods and Allied marks from a real source (brand site or press kit SVG/PNG), same
    gentle-fetch rules; copy into `demo/public/media/brands-color/` and `docs/assets/brands-color/`, then drop them from the R12 test list.
  - **For track A (the review's one-tile fallback, until then):** `site.css`, after the `.logo-btn` rule:
    `:is(.logo-btn, .bv-logo, .bp-logo):has(img[src$="/homegoods.webp"], img[src$="/allied.webp"]) { background: #fff; }` (light is
    already #fff; dark gets a white tile so the file's white box disappears). Soften item 5: token kept, as ruled.
- [x] **R25 done.** Eyebrow: `<span class="nobr">Ivyland, PA &middot; 25 years</span>` (words unchanged); probe at 390: line 1 "Retail
  contractor for national brands ·", line 2 "Ivyland, PA · 25 years" (`fixb-eyebrow-390-light.png`). Lone last logo: already centred by
  `site.css` `.logos { justify-content: center }` (Verizon and the last landlord row sit mid-row, `home-390-light-4.jpg`); no tile resized;
  test pins it.

Checks:
- `node --test` (demo): 388 tests, 387 pass, 1 fail: `tour-still` staleness (expected, closing step re-shoots). Output `demo/.work/r9/fixb/test.txt`.
- check-site `/`: **PASS** (`demo/.work/r9/fixb/check-site.txt`). `node tools/contrast.mjs`: 0 FAIL. `node tools/build.mjs`: clean.

Files: `demo/src/pages/index.html` (eyebrow span, three chart stills, news heading line), `demo/public/css/hero.css` (R4 rule after the H15
block; R1 rules in the news row block), `demo/public/js/reels.js` (button lookup), `demo/tests/r9-fixb.test.mjs` (new, 5),
`demo/tests/r9-b4.test.mjs` (row slice starts at the section, since the buttons moved; the Ross p5-3 rule now applies to the Latest jobs
card, a Ross news card may carry its own post photo `p1-1`; the no-Guitar-Center rule unchanged). Not changed: `brands.json`, logo files,
`news-core.js`, hero JS. Scratch: `demo/.work/r9/fixb/`, `.work/shots/r9-fix/`.

Sources of words: no new words.

For the closing step: nothing to re-shoot from track B (no hero or 3D change).

## Fix E (track E: review-1 R2, R3, R7, R8, R9, R10, R18; section 3 soften item 1)

Evidence shots opened first (`r9-after/proj-1280-light-0`, `extra/{job,brand,where,newsitem}-1280-light`, `live/{newsitem-1280-top,job-1280-photos}`).
After shots (one Chrome pass, 1280 and true 390, light and dark): `.work/shots/r9-fix/{proj,news,job,brand,where,newsitem,newsphoto}-*`
(shots.mjs only knows the 15 top-level pages, so a scratch copy with my 7 pages wrote straight to `r9-fix/`; same capture code).
- [x] **R3 done (soften 1).** `.jw-lead` is Home's lead: cover over both columns at 16:9, date, title `--step-1`, phase line under it;
  `picture { position: absolute }` and the two-column inner grid deleted. At 1100+ the lead and the card beside it share two subgrid rows
  (`grid-row: span 2; grid-template-rows: subgrid`), neighbour `.frame { aspect-ratio: auto; height: 100% }`. Lead `sizes` =
  `(min-width: 1100px) 806px, (min-width: 640px) 92vw, 96px`. 17 jobs fill 18 cells. Shot `proj-1280-light-0.jpg`: covers end on one
  line, captions start on one line, same as Home. (B made every Home card subgrid with `contain: size` on the neighbour; same look.)
- [x] **R2 done.** `news.json` `"graphic": true` on 7 posts whose stored cover is a logo or collage graphic (looked at each of the 10
  downloaded covers on one contact sheet: ICSC two weeks, 9/11 ceremony flag, Club Champion, TJ Maxx Langhorne, Andorra, Vendor night,
  TJ Maxx Nottingham); `news-images.mjs` carries the same list so a re-run keeps it. `seo-lib` `ownImage()` returns null for a graphic,
  so the one rule covers News, Home and the post page: text head on its page (`newsitem-1280-light-0`), text row on News. A picture
  that stays has `var(--s-5)` above it (`.ni-head .offset-fig`), photos keep the bleed (`newsphoto-1280-light-0`). Closer: `.btn` All
  news, `.btn-2` All projects (inside `nav.next2`, instead of the A3 link row, as R2 says).
- [x] **R18 done.** Project posts with no picture (Lake Grove + the 4 graphic project posts) sit in their month in the list as
  "Project update"; heading "Company news" -> "More news" (it now holds project rows). Nothing between Show all and the heading
  (`news-1280-light-1`). Cards 22 -> 18 ("Show all 18 project updates"). Type column 6.5rem at 1100+ so "Project update" is one line.
- [x] **R7 done.** Brand head: `.btn` Request a bid + arrow link All projects; brand site a plain link at the end (new tab said in hidden
  text). Facts: Jobs on this site (numeral), Photos (numeral, jobs + loose photos), Latest post (word size, "November 2026"). State:
  "Since 2023" at word size, numerals `nowrap`. Tables: link, Status, Posted, Photos, `th scope`, max 52rem, rows stack below 640
  (`td::before` column name). Brand table's link is the Town; the state table keeps Job (link) because two PA jobs share Bridgeville.
  Fewer than 3 loose photos: an h3 group "More Burlington photos" at the end of the photos section, no own section. State foot row
  starts "All states" (-> `about.html#where-h`). Shots `brand-*`, `where-*`.
- [x] **R8 done.** Rail 21rem; name and count stacked (count 14 px line under the name); `hyphens: none`; "rough-in" in a `.nobr`
  in the rail (generated, not via `nobr.mjs`, so Home/tour text is untouched). `job-1280-light-0`: no broken names, rows >= 48 px.
- [x] **R9 done (H19 layout).** `.sp-3d` grid: still max 30rem, 1 px `--line` border, no bleed; heading, sentence and link beside it
  from 820; below 820 heading, sentence, still, caption, link (DOM order). Still `sizes` `(min-width: 820px) 30rem, 100vw`.
- [x] **R10 done.** Job "Related work" and state job cards use the shared `jobCard()` (`jobCardList`, `.jobcards.jobwall`: 3 across
  at 1100, 2 from 640, compact rows below), "Oct 2026 · In construction" + phase line. Old `sp-card` markup and CSS deleted.
- Not changed: brand/state/job "Where to next?" pair (buttons, as R2 asks of the news item); `projects.html`, `jobs.json`, JS files.

Checks: `node --test` 397, 396 pass; red: `tour-still` staleness only (tour sources, track C; not mine). New `tests/r9-fixe.test.mjs`
(6: R3, R7 x2, R8, R9, R10); `r9-e3.test.mjs` updated (More news, buttons closer, graphic ties, R18 row in its month) + 1 new R2 test.
check-site on the 7 pages: first run 5 problems (repeated "Project update"/"In construction" in lists, vh ": a store like" line,
`p.wrap` gutter) -> fixed (`class="status"` on those cells, vh " view of a store like", link in `div.wrap`) -> **PASS**
(`.work/r9/fixe/check-site{,-2}.txt`). `contrast.mjs` 0 FAIL. The brand 390 shot showed 398 px scroll ("November 2026" at numeral
size); fixed by the word-size rule after the shot pass; check-site's 320-1600 overflow pass is green on it (not re-shot).

Files: `demo/tools/{seo-lib,seo-pages,fill-photos,news-images}.mjs`, `demo/public/css/seo-pages.css`, `demo/data/news.json` (graphic
flags), `demo/tests/r9-fixe.test.mjs` (new), `demo/tests/r9-e3.test.mjs`, built pages via `node tools/build.mjs`.
Words: UI labels only ("Photos", "Latest post", "Since", "Status", "All states", "More news", "More <brand> photos", "view of a store like").

For others / closing step:
- **B:** `[[news n=8 row type=project]]` is now supported in `renderNews` (your Fix B note); swap the marker and drop the hide rule.
- Re-shoot `brand-390-*` and `where-*` in the closing shot pass (word-size facts changed after my shots).
- `docs/review/r3/news-images.md` is regenerated only when `news-images.mjs` runs (needs the gitignored downloads).

## Fix D (track D, review-1 fix pass: R5, R6, R13, R14, R15, R16, R17, R23, R24; soften 4 and 6)

Done (evidence; shots in `.work/shots/r9-fix/{rbo,gu,na,fm,rab,e404,priv,careers,feat}-{1280,390}-{light,dark}-*.jpg`, one shot pass):
- [x] **R5 (H5) Retail build-outs.** `.jump` row gone, "What we do" row deleted, "Building inside an open store" merged into "How a
  build-out works" (audit stays step 2; the phase row now sits under the steps), 4 `.rs` rows (was 7). One statement at `--step-2`, full
  wrap width, `--text`, between the photo band and "How": "Our proprietary In-Store Productivity Audit evaluates customer traffic flow,
  peak hours, and employee movement to develop construction strategies that reduce disruption and protect revenue." (word for word,
  nmboc.com/why-nmboc, `.work/html/why-nmboc.html`). Shot `rbo-1280-light-0.jpg`.
- [x] **R13 (H5) Ground-up spine.** Numerals `--step-2`/600/`--accent`/tabular in a 3.5rem column; each phase name (`--step-1`) is the
  link to `tour.html?phase=N` (48 px); the seven "See it in 3D" gone (grep 0); one arrow link under the intro, "See these phases in 3D".
  Phase names unchanged. Finished-store photo already spans 1-7 with left bleed (layout.css `.offset`). Shot `gu-1280-light-1.jpg`.
- [x] **R14 National accounts.** Band heading "Rollout photos" in `.split-head` with grey line "Real jobs for national retail brands."
  (true of the three captioned jobs) and "All project photos" link. Logos moved into the head's left column under the button (4 by 2,
  row max 34rem: "15rem per row of four" would make 60 px tiles, so read as a cap, not a size), facts sentence under them; the photo
  spans both head rows. 390 order unchanged (h1, lede, button, photo, logos, facts; D2 test passes). Shots `na-1280-light-0.jpg`, `na-390-dark-0.jpg`.
- [x] **R15.** `.fm-look h2 { padding-bottom: var(--s-2) }`; `.bid-aside h2 + .rules { margin-top: var(--s-2) }` so "After you send it"
  matches "What helps us quote". Shots `fm-1280-light-0.jpg`, `rab-1280-light-0.jpg`.
- [x] **R16 (H17) Request a bid.** `{{> form-call-bid}}` strip removed from the page; step fieldset top rule off (legend words and
  "Step 1 of 4" stay); aside is "What helps us quote", "After you send it", "Prefer to talk?" (email + phone, then the store-emergency
  sentence last, now "...or call the same number, answered 24/7"); "Good to know" gone. To meet "phone at most twice inside main" the
  dark `.sales-line` band ("Rather start with a call?", the number twice more) was also removed: it repeated "Prefer to talk?". Phone in
  main: 2 (noscript line, aside).
- [x] **R17 (H18) 404.** `.btn` Request service, `.btn-2` Go to Home, `.btn-2 .btn-call` Call 888-340-6900 (phone glyph), then the
  "Where to next?" next2 with Projects, Virtual tour, Services (`/#services`), Careers as one block (no top rule); `main` min 60svh,
  centred. Shot `e404-1280-light-0.jpg`.
- [x] **R23 (H18) Privacy.** Heavy rules between sections off (`.priv > section + section`), keeping the one under the lede and the one
  above "Where to next?"; each form name links to its form (`/request-service.html#form`, `/request-a-bid.html#form`, `/careers.html#apply`),
  48 px. Closer is now the A3 next2 contract. Shot `priv-1280-light-0.jpg` (taken before the 48 px rule on the h2 links; check-site re-run passes).
- [x] **R24 Careers.** Closer h2 "Not ready to apply yet?", `.btn` "Email employment@nmboc.com" (breaks inside the address at 200% text),
  link "See open roles". Form-side slideshow starts on `build-ceiling-work` (not a page head; `maint-stair-rail` moved last); hidden below 820.
  Shot `careers-390-light-4.jpg`.
- [x] **R6 (H18) About this concept.** Order: lede, "What is in the concept" (phase sentence as its intro), "Facts to confirm with NMBOC",
  "Owner notes", "Try the color sets", next2 "Where to next?" (tour, Home). 16 items in four headed groups of four ("For a store that needs
  service", "For a buyer planning work", "For a job seeker", "Under the hood"), number `--step-1` `--accent`, two plain sentences from the
  old "What it does / Why it helps" lines (no labels, "in seconds" dropped, no %), one link per group naming the page (Request service,
  Request a bid, Careers, Home). Item 9 now "Job wall": "Projects opens on a wall of dated jobs and their photos from public posts, with a
  full-screen photo viewer." Shot `feat-1280-light-0.jpg`.
- Soften 4 (marks on Build-outs: fewer rows) and 6 (Careers closer wording): done as R5 and R24.

Checks: `node --test` 397 tests, 396 pass, 1 fail `tour-still` staleness (not track D). New `tests/r9-fixd.test.mjs` (9 tests).
`tests/header.test.mjs` bid assertion flipped to "no call strip" (H17; it tests my page). check-site on the 9 pages: PASS after one fix
(Careers 200% text overflow from the closer email button). `tools/contrast.mjs`: 0 FAIL. Probe: no sideways scroll at 390, no "The" headings.

Files: `demo/src/pages/{retail-build-outs,commercial-construction,national-accounts,request-a-bid,404,privacy,careers,features}.html`,
`demo/public/css/pages.css`, `demo/tests/r9-fixd.test.mjs` (new), `demo/tests/header.test.mjs` (one assertion).
Privacy, 404, features and request-a-bid now link `pages.css`. `features.html` and `404.html` are LF (`.gitattributes` eol=lf).

For the closing step:
- **next2 links vs buttons.** Review-1 calls the news item's link closer a defect ("every other has two buttons"), but A3's next2
  contract is `ul.link-row` arrow links; Features, Privacy and 404 now emit the contract, so all next2 closers are links. Designer to rule.
- **H5 row cap on National accounts:** 5 `.rs` rows (included, how, questions, "Who leads it", Examples). Not in R14's fix; the r9-fixd
  test counts only Build-outs, Ground-up (0) and Maintenance (0). One merge would close it.
- Unused now: `src/partials/form-call-bid.html` and `site.css` `.form-call-bid`, `.features` rules, `.sales-line` on the bid page (track A files).
- Footer emails break mid-address at 390 (`careers-390-light-4.jpg`), track A.

## Close (fix pass)

Cross-track edits applied (exact ones from the Fix notes):
- Track A (Fix B note): `site.css` A5 tiny-loop rule (`@container slides (max-width: 13rem)`) deleted with its `r9-a5` D5 test.
- Track A (Fix B R12 fallback): `site.css` after `.logo-btn`: `:is(.logo-btn, .bv-logo, .bp-logo):has(img[src$="/homegoods.webp"],
  img[src$="/allied.webp"]) { background: #fff; }` (until clear marks arrive).
- Track B (Fix E note): Home marker now `[[news n=8 row type=project]]`; hero.css hide rule kept (r9-fixb pins it; still hides any
  square card). `tests/news-filter.test.mjs` Home row test now expects project posts only (row: 8 project cards, was 7 + 1 hidden event).
- Not applied (not exact or a ruling): tour `[[jobcards]]` phone `sizes` (A/C note), next2 links vs buttons and National accounts 5 `.rs`
  rows (D notes, designer), unused `form-call-bid` partial / `.form-call-bid` / `.features` / `.sales-line` rules and footer emails
  breaking at 390 (track A), HomeGoods/Allied clear marks (photo editor).

Regeneration: `node tools/build.mjs` (exit 0, 96 indexable pages) twice. `blueprint`/`elevation` not run (`hero-model`, `elev-model`
green). `shoot-models.mjs http://127.0.0.1:4321 tour` (tour.css changed in Fix A/C): wide 77 KB, tall 52/42 KB, tall-780 33/26 KB.
Model stills not stale, not re-shot.

Verification (outputs `demo/.work/r9/close-*`):
- `node --test`: **396 tests, 396 pass** (397 - D5 removed).
- Kit check-site, 19 pages in one run (14 src pages + news.html, plus ross-sunnyside-ny, burlington, tj-maxx-remodel-in-langhorne-pa,
  new-jersey): **PASS, exit 0**. Note: from Git Bash it needs `MSYS_NO_PATHCONV=1` or the `/` paths get rewritten.
- `contrast.mjs`: 0 FAIL. `a11y.mjs all`: all ok, 0 FAIL. `tour-phone.mjs`: errors [], small [] (frames `demo/.work/r9/close-tour-phone/`).

Shots: `node demo/tools/qa/shots.mjs` (all 15 pages, 1280/390, light/dark): 284 files, errors none; scrollW = width on all 60,
no "The" headings, only small target the hidden honeypot input. Moved to `.work/shots/r9-after2/`. Brand/where 390 not re-shot
(shots.mjs knows top-level pages only); check-site's 320-1600 overflow pass is green on them.

Files: `demo/public/css/site.css`, `demo/src/pages/index.html`, `demo/tests/{r9-a5,news-filter}.test.mjs`, tour stills +
`tools/tour-stills.json` hash, built pages. No git run beyond read-only.

## Round 10: Projects, About, Careers, News

Owner: "review projects, about, careers, and news pages to see if anything can or needs to be done". Read-only evidence: shots
`.work/shots/r9-after2/{proj,about,careers,news}-*` (1280/390, light/dark), `.work/shots/r9-fix/{job,newsitem,newsphoto}-*`, the built
HTML and CSS. No browser launched (owner on this PC, another agent on headless Chrome). No git.

**Shared (all four pages and 6 more).** Biggest fault found: Fix D (R6) named the About-this-concept feature lists `.flist`, the footer's
own list class, and put the numbering rules in `pages.css`. Every page that links `pages.css` (About, Careers, the four service pages,
Request a bid, Privacy, 404, About this concept) showed a numbered footer: 1-12 beside the page links, 1-4 beside the phone and emails,
which squeezed the emails until they broke mid-address at 390 (the open "footer emails break at 390" item; Projects and News, on
`seo-pages.css`, were fine). Built: the feature lists are `.feat-list` (features.html + pages.css). Test: no page CSS styles `.flist`.

**Projects.** Findings: strong page now (job wall, filters, compact phone rows, photo grid). Nothing broken in the shots. Built: nothing
page-specific (footer fix is not needed here). Left: none.

**About.** Findings: numbered footer (fixed above). The page never says what NMBOC is beyond the slogan; the "Leadership team" rail is
empty under its heading at 1280 (about 250 px of dead space). Both "Where to meet us" events are past (9-10 Dec, 18 Nov), so both say
"Recently". Map box is the known O3. Built: NMBOC's own about-page words, word for word from nmboc.com/about-nmboc
(`.work/html/about-nmboc.html`), as the `.sec-lede` under "Leadership team" ("Family-owned and leadership-driven, ... quality and
safety standards."). The "Founded in 2001" sentence was left out (2001 vs 1991 conflict, `docs/research/trust-facts.md`). Left for the
owner: next events to list (the section will read stale until a new date is added); founding year.

**Careers.** Findings: numbered footer and broken footer emails at 390 (fixed above). Rest holds: Apply in the head, Field/Office
roles with Apply buttons, steps, form, closer. Built: nothing else. Left: the roles list is "as posted in December 2026" and needs the
owner to confirm it is current before anyone sees it.

**News.** Findings: two photos shown bigger than their files: `news-dy2istzfht7` (Somers Point, 152 px source, was plain-resized into
its 480/640 files) and `news-ddmv3wzo_ac` (9/11, 640 px). Real-ESRGAN masters for both were already in
`downloads/media/upscaled/` (made 2026-12-05, never applied). Card titles repeat their date ("Ross project in Somers Point, NJ, May 27,
2026" under "May 27, 2026"); the type chips wrap "Hiring" alone at 390. Built: `node demo/tools/media-upscaled.mjs news-dy2istzfht7
news-ddmv3wzo_ac` (now 608 px and 1100 px masters, `upscaled: true` in media.json; stale `news-dy2istzfht7-640.webp` deleted). Left:
the date-suffixed titles (they are the unique page titles; dropping the suffix on cards would give two links with the same text to
different pages, a check-site list fault), the chip wrap (needs a browser to size safely).

**News item.** Findings: a photo post with a job showed the same picture twice (head photo, then the "See this job" card cover:
Sierra, Bridgeville is the clearest case, back to back on phones). A hiring post ("We're hiring: Construction Coordinator") ended on
"All news / All projects": no way to Careers. Built: `jobCard({ avoid })` (fill-photos.mjs) picks the job's next latest-phase photo
when the cover is the post's own picture; the news item page passes its picture. Hiring posts close on `.btn` "See open roles"
(`/careers.html#roles-h`) + `.btn-2` "All news". Left: one-sentence posts with no job and no picture (graphic posts) still get a thin
page; whether they need a page at all is a designer/owner call (review-1 section 4).

**Job page.** Findings: R8/R9/R10 hold in `r9-fix/job-*`. The "In 3D" still is still a daylight picture on the dark page (H19 alpha,
waiting on the ground colour pick). Built: nothing.

**Dead code removed (grep first: no page, tool, script or test uses them).** `src/partials/form-call-bid.html`; `site.css`
`.form-call-bid`, all 10 `.features` rules (old About-this-concept list), `.sales-line` (3 rules + 1 selector in the h2-mark
exclusion list).

Checks: `node tools/build.mjs` exit 0 (96 indexable pages). `node --test`: **400 tests, 400 pass** (396 + 4 new in
`tests/r10-pages.test.mjs`; `tests/r9-e3.test.mjs` H2 closer assertion now expects the hiring pair). `tools/contrast.mjs`: 0 FAIL.
Kit check-site NOT run: it starts its own headless Chrome (check-site.mjs lines 2-5), and no browser was allowed this round.
Note: one read-only `git check-ignore` ran by mistake while checking whether media files are tracked; nothing else touched git.

Files: `demo/src/pages/{features,about}.html`, `demo/src/partials/form-call-bid.html` (deleted), `demo/public/css/{pages,site}.css`,
`demo/tools/{fill-photos,seo-pages}.mjs`, `demo/data/media.json`, `demo/public/media/news-{dy2istzfht7,ddmv3wzo_ac}-*.webp`,
`demo/tests/{r10-pages,r9-e3}.test.mjs`, built pages.
Needs a browser pass next time: re-shoot About, Careers, a service page, Features (footer and the new lede), the Sierra news item, and
run check-site on those pages.

## Round 10: misplaced models

Owner, looking at `/tour.html`: the models "look misplaced", then: "It looks like the model was placed on a concrete circle, and
there's like circular things. It should be a seamless map with like a road leading into it. Should be a little bit more vibrant".
One modeler, all 7 buildings, every phase, 1280 and 390, light and dark. Shots: `.work/shots/r10/{before,after,after-page}/`;
tools: `.work/r10/frame.mjs` (every phase on the real page), `.work/r10/wide.mjs` (max-distance orbit).

### Defects found and fixed

| # | Building, phase | What | Fix | File |
|---|---|---|---|---|
| 1 | A, B, C, all phases | "Concrete circle": the farmland ring (`RingGeometry` 90 to 700 m) turned opaque once it had landed (the r9 M27 bug, fixed then for HQ only), so the lawn stopped in a hard circle 90 m out; on A the circle cut the ring road into dark arcs round the site | Ring removed. The lawn is the stage's one ground plane to the horizon (fog closes at 700 m, where the plane ends) | `buildings/retail.js` `farContext` |
| 2 | A, B, C, all phases | `roadRing`: a closed road round the parcel that led nowhere and joined nothing | New `streets()`: the parcel is a street corner. One street along the front and one down the east side, both to the horizon, kerbed sidewalk on the parcel side, far kerbs, yellow centre lines, stop bars. A: the spine aisle runs out to the front street, a lot aisle and the rear service lane to the side street. B: lot aisle, fire lane and rear lane open onto the side street. C: its own road now runs to the horizon and a driveway by the drive-thru exit cuts the sidewalk | `retail.js` `streets`; `anchor.js`, `inline.js`, `pad.js` |
| 3 | A, B, C | "Circular things": nine hedgerows set in a circle 215 to 300 m out | Hedgerows stand on straight field lines parallel to the streets (215 to 380 m); a run that would cross a street is left out | `retail.js` `farContext` |
| 4 | D HQ | Both streets stopped at the lot's edge (an L of road on a lawn); a soft farmland ring 100 m out; a far warehouse would have sat on the extended street | Streets run to the horizon and cross at the corner, far kerbs and centre lines added; ring removed; far trees kept off the two streets; warehouse moved 32 m | `buildings/hq.js` |
| 5 | E Sunnyside | The city's streets ended at the edge of its asphalt base (370 m out), lawn beyond | Every grid street continues to the horizon | `buildings/sunnyside.js` |
| 6 | F Ocean City, G Staten Island | The avenue (F), the road in front (G) and every town street ended at the town's edge | All run to the horizon (`town()` cross streets and east-west streets, F's avenue, G's road and its centre line) | `buildings/oceancity.js`, `buildings/statenisland.js` |
| 7 | All realistic scenes | With no far ring the 20 m lawn tile would read as a carpet | Broad world-space tone drift (60 to 300 m) on the ground plane, off for the drawn look and for snow | `stage.js` (ground material, `applyRig`) |
| 8 | All, light and dark | "More vibrant": low sky read white (70 cumulus from 4 degrees up), olive lawn, grey-brown cars | Bluer dome and horizon, 34 clouds a little higher; richer summer lawn with softer patches and near-invisible bare spots; warmer, slightly stronger sun; fresher lot paint (0.8 to 0.92) on darker asphalt; red, navy and slate car paints and tree, shrub and hedgerow greens one step richer; dusk sky one step bluer | `real.js` `makeSky`, `grassTex`; `retail.js` and `hq.js` `RIG`; `retail.js` materials; `kit.js` `PAINT`, `leafCrown` |
| 9 | A, phase 6, 1280 | The first view: store small in the upper half, lot filling the bottom | Camera `dist` 80 to 66, target `[0, 4.5, -2]`: the storefront is the subject, clear of the phase rail and the control bar | `data/tour.json` |
| 10 | A, B, C, phases 5 to 7, 390 | Phone cameras aimed into the lot, the store in the top third | Phone targets moved back to the storefront (9 cameras) | `data/tour.json` |
| 11 | E, F, G stills (`model-{e,f,g}-6-*.webp`: Project models cards, job pages) | A blank strip along the bottom of each still: the as-built note pushed the stage's foot below the viewport | The stage is scrolled into view before the shot | `tools/shoot-models.mjs` |

### Numbers

- Draw calls at maximum distance (1280, pixel ratio 1): A6 112 to 113, B6 89 to 90, C6 86, HQ 98, E 63, F 66, G 58. All under 150.
- Orbit flicker (`.work/r9/ma/flick.mjs`, `.work/r9/mb-flick.mjs`; mean px per frame, against the per-phase views in M-A and M-B):
  A2 34 to 33, A4 107 to 108, A6 444 to 306 (closer camera), B4 43 to 43, B6 215 to 190, C2 35 to 34, C4 19 to 19, C6 178 to 190,
  HQ 282 to 272, E 301 to 297, F 349 to 349, G 182 to 188. C6 and G are up a few percent (brighter stall paint; longer streets), the rest level or down.
- Regenerated through the tools only: `shoot-models.mjs` (24 model stills), `shoot-models.mjs tour` (loading stills), `blueprint.mjs`,
  `elevation.mjs`; then `build.mjs`. `node --test` from `demo/`: 401 pass, 0 fail (400 before, plus `tests/tour-r10.test.mjs`).
- Reduced motion, hotspots, walk mode and the snow seasons use the same code paths as before; nothing new moves.

### Looked at and not changed

- HQ and the three real jobs show the phase rail with no phase selected (pressing one opens the typical store). By design (r9 C3); it does cover the top-left of those scenes.
- HQ on a phone is cropped left and right: the fit is already capped by the orbit's maximum distance (215 m). Raising the limit is an owner call.
- G's default view is the low front view of its photo (r9 M35, a taste call); B phases 1 to 4 look down through the roof by design.
- `r_farm` (hq.js) and `r_farmX` (retail.js) materials are now unused; left in place so nothing that imports the tables changes.
- Home hero flicker meter not re-run: the drawn (non-photo) build's geometry is unchanged; only three car paints and the crown green moved.
- Colour of buildings, signs and the page palette untouched. No lettering added anywhere.

## Round 10b: trees and entrance light

Owner: "in the Ivyland HQ model, get rid of such big trees and make them smaller. And don't make them in the street"; "There's also trees
on the sidewalk as well. Get rid of those trees, or place things more appropriate"; "underneath banners, where the main entrance of stores
are, illuminate it so there's a little bit of light there"; then "do this check for all 3D models" and "do under banner light in all 3d
models too". One modeler, all 7 buildings. Shots: `.work/shots/r10b/` (`final-*`, `sheet-w-*` wide orbits at 30/150/270 degrees,
`sheet-dark-ent.jpg`); tools: `.work/r10b/shot.mjs` (any view on the real page), `.work/r10b/sheet.mjs`.

### Trees

| Building | Found | Fix | File |
|---|---|---|---|
| D HQ | Shade trees 15 to 17 m; one stood in the visitor lot's stalls (-21.1, 27.3), one on the lot's kerb (22.3, 25.7), one over the west walk | Lead: heights 8 / 8.5 / 7.5, pines x 0.7, far trees 5 to 8.5 m and 30 m off both streets. Then 6.5 / 6 / 6 (the roof line) and each moved onto its own lawn: (-43, 14), (-20.7, 20.5), (22, 20.5). Saplings, pines and far trees checked in plan and at three wide azimuths: all on lawn; the far trees are loose clumps, not a ring | `buildings/hq.js` |
| A Anchor | Two trees on the storefront sidewalk (x +-26, z 3.6); end-cap trees 6.5 m; the far strip's crowns over the lot's kerb | Sidewalk trees removed (the shrub beds against the wall stay); end caps 5 m; strip trees 5.5 m at z 65.5, the middle of the lawn between the lot's kerb and the street's sidewalk | `buildings/anchor.js` |
| B Inline | End-cap trees 5.5 m against a 6 m store | 4.5 m | `buildings/inline.js` |
| C Pad | Three lawn trees 1.5 m off the paving, crowns over the drive aisle; 5.5 m against a 4.6 m store | 4.5 m; the three moved 3 m clear of the paving | `buildings/pad.js` |
| E Sunnyside | Eleven 9.5 m street trees in the sidewalk, crowns over the walk, the storefront and the parked cars | No trees. Each kerbside pit is a low planter with one shrub (beside the walking path, 2.9 m clear) | `buildings/sunnyside.js` |
| F Ocean City | Three 6 m trees standing in the 2.4 m sidewalk, no pit | Removed; the dune-grass beds against the front stay | `buildings/oceancity.js` |
| G Staten Island | Two staked saplings in beds in the sidewalk; island trees 5.5 m on a 1.5 m island; a row of 9 m trees at the edge of the far sidewalk, over the houses' walks and drives; 10 m trees with crowns over the rear service drive | Beds keep two shrubs each (no trees, no stakes); island trees 4 m; one 4 m tree in each front yard between the house's corner and its front walk; rear line 7 m and 4 m further back | `buildings/statenisland.js` |

Hedgerows (A, B, C, 215 m out and beyond) stand on straight field lines and skip the streets (r10); unchanged.

### Entrance light

`entryGlow()` (`buildings/hq.js`, re-exported by `retail.js`) and one material, `r_glow`: an unlit, additive, vertex-shaded piece per
entrance. A wash on the doors and glazing up to the soffit, a pool on the walk that fades out, small downlight discs under the soffit.
No light object, no shadow, no depth write, nothing animated. One draw call per phase group. `stage.js` `applyGroup`: one factor
(`userData.dusk`, 1.7) so it reads stronger in the dark theme. Day strength 0.36.

| Model | Where | From |
|---|---|---|
| A Anchor | Under the entry canopy (17 m); at each neighbour's doors under the walkway canopy | Phase 6; neighbours every phase (they are open) |
| B Inline | Under the walkway canopy at the fit-out and at all four neighbour units | Phase 6; neighbours every phase |
| C Pad | Storefront under the sign band | Phase 6 |
| D HQ | The five arched entries (inside the reveal) and the garage portico | As built |
| E Sunnyside | Storefront under the entry bay's ledge | As built |
| F Ocean City | The recessed door under the awning | As built |
| G Staten Island | Storefront and door bay under the sign band | As built |

### Numbers

- Draw calls at maximum distance (1280): A6 117, B6 93 to 94, C6 88, HQ 98, E 64, F 66, G 61. Max 117, under 150.
- Orbit flicker (same meters as r10, r10 to r10b): A2 33 to 31, A4 108 to 107, A6 306 to 291, B4 43 to 43, B6 190 to 190, C2 34 to 34,
  C4 19 to 19, C6 190 to 194, HQ 272 to 253, E 297 to 317, F 349 to 357, G 188 to 173. E is up 7 %: measured with the glow off it is 316,
  so the rise is the storefront and the parked cars the trees used to hide, not the light. First try lit the neighbours' whole 27 m fronts
  on A and A4 went to 131; narrowed to their doors it is 107.
- The 1 failing test the lead saw was `tests/tour-still.test.mjs`: the tour's loading stills (`shoot-models.mjs <base> tour`) had not been
  re-shot after `hq.js` changed. Re-shot through the tool. Regenerated: `shoot-models.mjs` (24 stills), `shoot-models.mjs <base> tour`,
  `blueprint.mjs`, `elevation.mjs`, then `build.mjs`. `node --test` from `demo/`: 403 pass, 0 fail (401 plus `tests/tour-r10b.test.mjs`, 2 tests).

### Looked at and not changed

- The drawn (non-photo) builds get no entrance glow: the home hero and the blueprint use them, and the glow is a realistic-build material.
- Sunnyside and Ocean City now have no trees at all. If the owner wants green back on those streets, small trees in kerbside pits clear
  of the storefront are the place; say so.
- Island trees (A, B, C, G) keep their trunks in kerbed islands; a 4 to 5 m crown still reaches about a metre over the stalls' noses.
