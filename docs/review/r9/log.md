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
