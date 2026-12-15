# Q1: 3D integration review (art director's eye)

Branch `desktop-3d` at `e9f8a98`, server 127.0.0.1:4321, compared with the live site (main `f725cf9`, in a temporary worktree
on port 4322, removed after). One headless Chrome at a time, each closed. No site code edited. Loop rows L73-L83 in `loops.md`
(L72 was already taken by the checker, so this review starts at L73).

Evidence:
- Fresh stills from today's code: `V:/Temp/claude-code/q1/integ/stills/` (a copy of `tools/shoot-models.mjs` that writes there
  and does not touch `tour-stills.json`). Shipped-vs-fresh sheets: `.work/q1/integ/stills/*.jpg` (left shipped, right fresh).
- Fit shots: `.work/q1/integ/fit/{head,live}-*.png`; pair sheets (left live, right branch): `.work/q1/integ/pairs/*.jpg`
  (grids: `g-light-BC/DE/FG.jpg`, `g-dark-1/2.jpg`, `g-phone-light/dark.jpg`, `g-home-390*.jpg`, `g-foot-1440/390.jpg`).
- Home hero fallbacks: `.work/q1/integ/fallback/` (`head-*`, `live-*`, `pair-nowebgl-*.jpg`).

## 1. Fallback stills

| Still | Where the site shows it | Check | Result |
|---|---|---|---|
| `model-{a,b,c}-{1..7}-{480,960,1600}` | Home hero no-WebGL flipbook (a-1..a-7, 1600/960), job pages "In 3D" (a-6, b-6, c-6), Tour and service slides | fresh shot at the same pose, same width, >8/255 | 0.00 % on all 63, except b-4 1600 0.01 % and b-5 1600 0.18 % (encoder noise). Match. |
| `model-{e,f,g}-6-{480,960,1600}` | Tour "Project models" cards | same | 0.00 %. Match (f-6 and g-6 were reshot this round, e-6 needed no reshoot). |
| `tour-first-{light,dark}-{wide,tall,tall-780}` | /tour.html loading still | fresh SwiftShader shot, same recipe | 0.00 % on all 6; `tools/tour-stills.json` 0e81c79d42d2 = `tourHash()`. Match. |
| **`model-{a,b,c}-{1..7}-768`** | **`srcset` on /tour.html (a-1, b-1, c-1, a-3), /facility-maintenance.html (a-7, c-7), /retail-build-outs.html (b-4)** | shipped 768 vs the same recipe (`tools/media-768.mjs`) applied to the fresh 1600; noise = recipe(shipped 1600) vs recipe(fresh 1600) | **Stale: 1.5-13.8 % (b-6 13.8, b-5 10.6, b-7 10.9, b-2 9.2, a-6 8.4) against 0-1.4 % noise.** |

**Why the 768s are stale:** `shoot-models.mjs` writes only 1600/960/480. `media-768.mjs` makes a 768 next to each 1600 but
skips any 768 that already exists. So every reshoot this round left the old 768 behind. The last 768 commit is `a4d10ef` (order 25).
By eye (`model-a-7-768.jpg`, `model-b-6-768.jpg`), the 768s show the pre-D206 look: pale glowing storefront glass and a white
light strip along B's walk. They also show the pre-D207 whiter cloud band at the horizon.

**Who sees them:** Chrome picks the 768 on the Tour slides at 1920x1080 @1x, 1440x900 @1.5x and 700 px @1x (checked with the
real `srcset`/`sizes`). Phones at 390 @2x and @3x pick 960 or 1600, so phones are not affected. Desktop and laptop visitors see
the old glass in the Tour and service slideshows, beside a live model with the new dark glass.

E/F/G have no 768 files and no page asks for one.

Home hero fallbacks (no WebGL, no JS) at 1280 and 390: same layout as live. The flipbook stills are the ones checked above, so
they match. The lawn is a little warmer, which is order 24 and waits for the owner.

## 2. Drawings (blueprint and footer elevation)

- `blueprint-a.html` and `elev-a.html` both carry `data-model="9f00f19678ae"`, which equals `heroHash()`. They were regenerated
  at `40c04b4` and are current.
- Footer elevation on Home, About and the Ross Howell job page, at 1440x900 and 390x844, live vs branch (`g-foot-*.jpg`): the
  outline is the same at footer scale. That is correct, because the drawings follow the **Home** model. Order 21 (`87afeca`) put the
  stepped parapets, the second cornice step, the metal canopy with blue fascia and the pylon sign behind `b.photo`, which means
  the Tour build only (anchor.js 41-56, 293-299; the commit message says "Home geometry byte-identical"). The Home hero canvas has
  none of them, so the drawing and the canvas it morphs into still agree. The drawing has to stay on the Home model: the
  blueprint must project exactly onto the hero canvas.
- Verdict: **match**. One owner-level note: the footer elevation is plainer than the Tour Anchor (no parapet steps and no pylon).
  Drawing it from the photo build would make it a different store from the Home hero, so it is not a fix.

## 3. Fit on the pages

Home hero, light and dark, 1440 and 390 (first paint, 3D at top, 60 %, end of run): the same as live in every frame. The Home
model kept its drawn look this round, so nothing changed against the navy page.

Tour first view, A-G, light and dark, 1440 and 390 (stage and page):
- **A Anchor:** livelier than before (island trees, darker glass, warmer lawn). The blue sign band and canopy still echo the
  page navy. Fits in both themes.
- **B Strip:** the glowing white strip is now dark glass, so the shopfronts finally read as shops. The yellow fire-lane kerb
  is the brightest new accent. It is acceptable, but it is the one saturated line that competes with the UI's navy pill at 1440.
- **C Pad:** fits in light. In dark the front wall sits in shade as a dull khaki-olive beside the dark glass, a little muddier
  than live's lit front. It comes from D206 and order 25, which wait for the owner. Not a fix here.
- **D HQ:** the lot is lighter (round regression 3, recommended "accept"). The near lawn and the gable blue are owner items.
- **E Sunnyside:** wider road and green bike lanes. Busy, but it reads as Queens and sits well in both themes.
- **F Ocean City:** the plain white roof monitor and cream neighbours make the top half of the stage pale. In light theme the
  stage edge meets the light page with little contrast, the same as live (which was pale too). The brick-red walk anchors it. Fine.
- **G Staten Island:** the sign cabinet with text bars and the slate/brown roofs are better than live's blank white panel.
- Phone (390): every model frames fine in the 4:5 stage, and nothing is cut off under the controls.

Nothing washes out or clashes with the navy UI. None of the models looks stale beside the page.

## 4. Page copy and alt text against the models

- `public/data/tour.json` notes: F already describes the infill shop with the raised roof. E ("a street-front store in a
  red-brick block") reads as the city block, which is red brick, so it is fine. G is fine. No page or data file still describes
  removed features (terrace, umbrellas, dune grass, zebra crossing, fire-lane box, raceway). Those words survive only in code
  comments.
- Model still alt texts ("3D model of the anchor store at phase 7, ...") name no look details, so they are fine.
- **Job pages "In 3D" block, all 17 job pages: `alt="undefined"`.** `tools/seo-pages.mjs:266` puts the alt inside the `still`
  object, but `pic(p, sizes, alt)` takes the alt as its third argument, so `undefined` is printed. Pre-existing: the same on
  `f725cf9`.
- **Three job pages contradict the site's own model.** Sunnyside (A still, link `building=A`), Ocean City (C still, `building=C`)
  and Staten Island (B still, `building=B`) say "A typical retail store in 3D, not this building". But `jobs.json` gives them their
  own models E/F/G, and the Tour lists those as "Real job: ...". This round made E/F/G truer to the job photos, so the gap is now
  larger. Pre-existing in structure. The text is pinned by `tests/phase-line.test.mjs:87` and `tests/r9-fixe.test.mjs:63`.

## Fixes for the builder

1. **Stale 768 stills (served on desktop).** Make the 768 part of the shoot, then reshoot A/B/C.
2. **`alt="undefined"` on 17 job pages.** One-line fix in `seo-pages.mjs`.
3. **Own-model job pages show the generic model.** Use the job's E/F/G still and link, with its own caption.

Not fixes (owner or by design): drawings without the Tour-only Anchor parts; C dark-theme front tone (D206/order 25); D lot,
near lawn and HQ gable (owner); HQ view still showing the 7-phase rail (pre-existing, unchanged).
