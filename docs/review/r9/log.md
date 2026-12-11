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
