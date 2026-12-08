# R7 ruling (judge, 2026-12-08)

Inputs: `CONTEXT.md`, `DECISIONS.md` (D15, D18, D20, D24, D27), `docs/review/r7/candidates.md` (K1-K25), `docs/review/r7/jury.md`.
Shots checked: `.work/shots/r7/z-home-jobs.png` (Latest jobs already shows the Sierra and Burlington signs on real job photos),
`.work/shots/r7/m-A4.png` (phase 4 "roof deck closes the building in" over open joists and red girders: confirmed).

The 25 candidates are merged into 10 build items. 24 of the 25 are built; K7 is deferred. Pages are edited in `demo/src/pages/` and
`demo/src/partials/` and then built (`demo/tools/build.mjs`). Job pages come from `demo/tools/jobs-build.mjs`. Every item ends with
the tests and `check-site` passing, and with fresh 1280 and 390 shots (light and dark) of what it changed, for the art director.

## 1. The 10, in build order

Two tracks. At most 2 builders run at once (one per track), and the two tracks never touch the same files at the same time.
- **Track A (tour and 3D):** 1 -> 3 -> 7 -> 10
- **Track B (pages):** 2 -> 4 -> 5 -> 6 -> 8 -> 9

Gates across the tracks:
- Item 7 starts only after item 2 is done (both touch the Home hero code).
- Item 10 starts only after item 6 is done (both touch `jobs-build.mjs`).
- Item 9 changes the Ross cover in data only, so the tour code stays with track A.

Pairs that run in parallel: 1‖2, 3‖4, 3‖5, 7‖6, 7‖8, 10‖9.

### 1. K1 + K11 + K12 + K10: tour page works for every visitor (track A, first)
- **Done when:**
  - **Reduced motion (K1):** in real Chrome with "Animation effects" off (and in headless with `prefers-reduced-motion`), picking
    Strip center, Pad or HQ, or any phase, changes the canvas to that building and phase at once (a cut, no tween), matching the panel.
    `tools/shoot-models.mjs` no longer needs its Reset-click workaround; remove the workaround and the models still shoot right.
    A test covers it.
  - **Phone (K11):** at 390, an "06 Opening day"-style caption sits directly under the stepper and changes with the phase. All
    controls fit in 2 rows. The active phase pill scrolls fully into view, with no "6 Op" cut.
  - **Panel photo (K12):** at 1280x800, the panel photo sits whole inside the stage height, and the default photo is in the
    server HTML, not added later by JS. `?phase=N` and `#v=walk` show the right hint from `first.js` before the module loads.
    When no job photo matches both the store type and the phase, the panel falls back to the generic phase photo, so Pad phase 1
    no longer shows ceiling demolition.
  - **Stepper label (K10, K25 tour part):** "MEP rough-in" never breaks at the hyphen (U+2011 in `tour.json` "short", or nowrap),
    and the tour stepper labels are 14 px, still fitting at 1100 px.
- **Files:** `demo/public/js/tour/{index,transition,ui,first}.js`, `demo/src/pages/tour.html`, `demo/public/css/tour.css`,
  `demo/public/data/tour.json`, `demo/public/js/tour-page.js`, `demo/tools/shoot-models.mjs`, tests.
- **Builder:** coder, **Opus high**. The centrepiece state bug and the phone layout are both detail-critical.
- **Parallel:** with item 2.

### 2. K14 (+ K25 hero part): Home hero, the signature in the first screen (track B, first)
- **Done when:**
  - At first paint (before any scroll) the hero stepper shows phase 1 as active.
  - "Scroll to watch it go up" lives inside the stepper box, and the hero card no longer stacks 10 items.
  - At 390, a strip of the line drawing about 200 px tall shows above the lede, inside the first screen (shot `home-390l-top`).
  - The hero stepper labels are 14 px, not 12, and still fit at 1100 px.
  - Reduced motion still means "tap the dots", with no scroll-linked motion (D20).
  - CLS stays 0.
- **Files:** `demo/src/pages/index.html` (hero only), `demo/public/css/hero.css`, `demo/public/js/{hero,hero-core,hero-mode}.js`.
- **Builder:** designer and coder, **Opus high**. The one copy line is written in the same pass.
- **Parallel:** with item 1.

### 3. K3 + K2: the phase story reads in 3D (track A)
- **Done when:**
  - **Camera (K3):**
    - Each building and phase has its own camera target and distance in data.
    - Anchor phases 2-4 frame the centre bay, so the store fills at least about half the stage width at 1280, against 270 of
      920 px today.
    - Phase 6 lands on the storefront for every building. Strip "Opening day" shows the storefront, not roofs and lot.
    - Sunnyside's frame is mostly Sunnyside, not its neighbours' roofs.
    - At 390, both anchor wings are in the frame and there is no quarter of grass on top.
    - In side-by-side shots of A4, A5 and A6, the three phases are plainly different at a glance.
  - **Phase 4 (K2):** the roof deck is closed at anchor phase 4, and interior work shows through a cut-away (a ghosted deck edge
    or a camera through the storefront), so the model matches "the roof deck closes the building in". If the model cannot match,
    change the copy instead, with the writer. A model that contradicts the copy is not acceptable.
  - Phase changes keep the flash-safe tween, and reduced motion still cuts (item 1).
- **Files:** `demo/public/js/tour/{stage,transition}.js`, `demo/public/js/tour/buildings/*`, `demo/public/data/tour.json`
  (camera data, and phase 4 copy only if needed).
- **Builder:** tour-builder, **Opus high**.
- **Parallel:** with item 4, then item 5, on track B.

### 4. K17 + K23 + K25 (shared part): chrome, the request-service form and the 14 px type floor (track B)
- **Done when:**
  - **Theme toggle (K17):** at 1100 px and up, the floating theme toggle is gone and the toggle sits in the header beside the phone
    number. Phones keep it in the action bar. Nothing on About, Request service, the tour panel or the Home closer is covered.
  - **Dark mega menu (K17):** it has a 1 px `--line` border and a shadow, and it stands apart from the hero card.
  - **Request service (K23):**
    - "Have this ready" is top-aligned with "Send a service request".
    - On submit with errors, focus goes to the error summary, which shows one error-colour outline and no dark box inside it.
    - At 390, steps 1-4 share one padding.
    - The forms still send nothing.
  - **Type floor (K25):**
    - No visible label is under 14 px on Home Latest jobs meta, Projects captions or About dates.
    - Monospace dates become body-font tabular numbers.
    - A new `probe.txt` shows no text under 14 px except the legal footnote, if it exists.
- **Files:** `demo/src/partials/{header,theme-fab}.html`, `demo/public/css/{site,layout}.css`, `demo/public/js/{site,forms}.js`,
  `demo/src/pages/request-service.html`.
- **Builder:** coder, **Sonnet high**.
- **Parallel:** with item 3.

### 5. K18 + K24 + K22: About and Careers read as finished (track B)
- **Done when:**
  - **Careers caption (K18):** "Placeholder photos: stand-ins ..." is deleted, not hidden. It is false, because those photos are
    real NMBOC crew.
  - **Owner notes (K18):** the 3 "OWNER TO FILL" boxes and the 3 About "Placeholder" cards show only with the notes switch. The
    switch is off by default and turned on by `?notes=1` or from "About this concept". The `.ph-tag` CSS goes with them.
  - **Duplicate row (K18):** the duplicate "Safety" row is gone.
  - **About hero (K24):** the hero uses the real Ivyland HQ photo or an nmboc.com crew photo (rule 7: real photos only), and the
    facts that repeat the line above are dropped.
  - **Careers layout (K22):**
    - The "Kinds of work" cards share one top line, with 0 px offset against 17 px today.
    - "A day in the field" becomes a 3+2 grid with no orphan quote box.
    - Administrative Assistant and Accounting show an HQ photo or an icon, not a store photo.
- **Files:** `demo/src/pages/{about,careers}.html`, `demo/public/js/{about,careers}.js`, `demo/public/css/site.css`
  (`.ph-tag`, notes switch).
- **Builder:** coder, **Sonnet high**. Photo picks follow the photo-editor's method.
- **Parallel:** with item 3, or with item 7 if item 3 is done.

### 6. K19: job page is the proof page (track B)
- **Done when:** on every generated job page:
  - The empty band above the breadcrumb is gone, about 200 px today.
  - Titles read "Columbia, MD", with the comma.
  - The facts are 3 cells that never wrap or repeat the eyebrow.
  - The headings are "Photos", "In 3D" and "Related work", without the full name repeated 4 times.
  - Captions read "Phase 1 · Site and demolition".
  - At 390, the first photo shows inside the first screen.
- **Files:** `demo/tools/jobs-build.mjs` and its template, `demo/public/js/{job-data,job-slides}.js`, the job page CSS.
- **Builder:** coder, **Sonnet high**. The heading and caption wording is in the same pass, checked by a writer, **Sonnet medium**.
- **Parallel:** with item 3 or item 7.

### 7. K4 + K5: horizon, then spend the saved time on sharpness (track A, after item 2)
- **Done when:**
  - **Ground (K4):** one large, cheap ground plane fogs into the sky. No asphalt or ground-disc edge shows inside the frame at any
    building or phase, at 1280 or 390.
  - **Trees (K4):** the horizon trees have soft edges and round contact shadows, with no pixel sprites and no rectangular shadow
    cards (compare against `m-A6-zoom2x`).
  - **Lighting:** the env map is swapped for a light probe only if the roof and glass highlights look the same in before and after
    2x crops.
  - **Sharpness (K5):** the hero pixel-ratio budget rises from about 1.07 to 1.25-1.3 on the 1.5x laptop, and the slow tier is kept.
  - **Proof:** frame times are measured before and after on the local concept only, and logged in `docs/review/r7/log.md`. The
    gain from K4 and the light probe must pay for the sharper hero. If it does not, stop at the highest ratio that holds the old
    frame time.
  - The Home flicker meter (`demo/tools/qa/flicker.mjs`) is no worse.
- **Files:** `demo/public/js/tour/{stage,theme,kit}.js`, `demo/public/js/{hero-core,stage-boot}.js`.
- **Builder:** tour-builder, **Opus high**.
- **Parallel:** with item 6 or item 8.

### 8. K20 + K21: Projects page (track B)
- **Done when:**
  - **Filters (K20):** they are one row of Brand and State selects, under about 100 px against 280 px today. Every chip or target
    is at least 48 px, including "NJ".
  - **Feature tile (K20):** the 2x2 tile is a whole-storefront crop that is sharp at 2x, not the Sierra sign close-up.
  - **Captions (K20):** every caption follows one pattern: brand and town, then status, then the photo count or the phase.
  - **Job log (K21):** the "Work" column shows the store type from `jobs.json` (Anchor store, Strip-center store, Pad building),
    dates use body-font tabular numbers, and Status shows small chips that pass contrast in both themes.
- **Files:** `demo/src/pages/projects.html`, `demo/public/js/{projects,projects-core}.js`, the projects CSS, the media crop
  (`demo/tools/media-build.mjs` output).
- **Builder:** coder, **Sonnet high**. The photo-editor makes the crop, **Sonnet medium**.
- **Parallel:** with item 7.

### 9. K13 + K15 + K16: Home below the fold (track B, last)
- **Done when:**
  - **Ross card (K13):** the "Ross, Sunnyside, NY" cover is `job-anchor-sunnyside-ny-p5-3`, the Ross "DRESS FOR LESS" storefront
    from the same job (it is already on the Home phase-5 card). This applies on Home Latest jobs and on the tour's Recent projects.
    The Ross sign stays (see section 3), and no Guitar Center sign shows anywhere on a Ross card. Change only the cover field in
    data, not the tour code.
  - **Alignment (K15):** "All news" and the brands line are right-aligned to the content edge.
  - **News row (K15):** the row either bleeds to the viewport or shows 4 whole cards with arrows. No card is cut mid-word.
  - **Brand wall (K16):** `brands.json` has a per-logo scale tuned to equal visual area. Advance, Club Champion, Pretium, Metro
    Commercial and Paramount hold their own beside CAVA, ROSS and petco, and Wilder is no longer a heavy filled box.
  - **Phones (K16):** the wall uses 4 columns, under about 350 px against 600 px today.
  - Logos stay in the local preview only (rule 1, D27).
- **Files:** `demo/src/pages/index.html` (below the hero), `demo/public/js/{home,home-core,news-core}.js`,
  `demo/public/data/{brands,jobs}.json` (cover and scale fields only), the Home CSS.
- **Builder:** designer and coder, **Opus high**. Balancing logos by eye is detail-critical.
- **Parallel:** with item 10.

### 10. K8 + K9 + K6: model realism, dark-mode lights, then re-shoot every still (track A, last; after item 6)
- **Done when:**
  - **Model A (K8a):**
    - The car is no longer a side-view card.
    - The excavator is no longer a slab, and it is at least about 60 px tall in `m-A1`, against 30 px today.
    - The soil has streaks.
  - **HQ (K8b):** the trees are in leaf in the normal season, and there is no empty phase stepper on as-built models.
  - **Sunnyside (K8c):** the apartment blocks sit on paved and planted lots, not open grass.
  - **Staten Island sign (K8d):** it is a sign tray with a raceway and a sheen at a believable size, still with no logo (D15).
  - **Dark mode (K9):** at phase 6 and up, the storefront glass, sign band and pole-light pools glow through emissive materials
    and decals, with no new lights and a frame time within 0.5 ms of before.
  - **Stills (K6):**
    - Only after all of the above, every one of the 21 stills is re-shot through `tour.html` (`demo/tools/shoot-stills.mjs`,
      `tour-stills.json`).
    - Each job's "In 3D" block shows its own latest-phase still.
    - The 4 anchor cards are no longer identical, and the no-JS tour fallback matches the live palette.
    - The tour model row wraps, with no card cut through its "3D MODEL" badge, and jobs with their own model come first.
    - The stills staleness test passes.
- **Files:** `demo/public/js/tour/buildings/*`, `demo/public/js/tour/{theme,real}.js`, `demo/public/media/model-*`,
  `demo/tools/{shoot-stills.mjs,tour-stills.json}`, `demo/src/pages/{tour,retail-build-outs,commercial-construction}.html`
  (still references), `demo/tools/jobs-build.mjs` ("In 3D" block, after item 6), `demo/public/js/tour-page.js` (model row).
- **Builder:** tour-builder, **Opus high**.
- **Parallel:** with item 9.

## 2. Rejected or deferred

- **K7 (Burlington Columbia model): deferred to round 8.**
  - It is large (a research note plus a new model).
  - It should start from the camera, ground and realism work in items 3, 7 and 10, so it isn't built on the old scene.
  - It stays public-information only (rule 3), with no logo on the model (D15).
- **Merged:** no other candidate is rejected; all are merged into the items above. K10 and the tour part of K25 go into item 1, the
  hero part of K25 into item 2, the rest of K25 into item 4, K24 and K22 into item 5, K5 into item 7, K21 into item 8, and K6 into
  item 10.
- **Owner's call (none needed to build).** Nothing here costs money, contacts anyone or publishes. Two things stay with the owner:
  - Pushing a new build anywhere, or showing it, follows D27 (protect-pages, private host, the owner's OK).
  - The "OWNER TO FILL" notes in item 5 are hidden, not filled. Filling them needs facts only the owner can supply.

## 3. Where I overruled the jury, and why

1. **K13's condition ("no Ross logo or sign in any crop") is overruled.**
   - Hard rule 1 is about public URLs. D15's "no client names or logos" covers the 3D buildings only.
   - The owner said to use brand logos (D20, D24), and colour logos sit on white tiles (D18).
   - Real job photos with brand storefronts are already used across the site: Latest jobs shows the Sierra and Burlington signs
     (`z-home-jobs.png`), and the Home phase-5 card already shows this very Ross storefront.
   - The actual defect is another chain's sign (Guitar Center) on a Ross card. The fix is the same job's Ross storefront, and the
     Ross sign is what proves it is their store.
2. **The jury's cost lens sank the 3D detail work, and I lifted it.**
   - K3, K2, K4, K5, K8 and K9 scored 18-21, largely because of cost (C = 2-3).
   - The owner asked for visible improvements and heavy, high-effort detail work, and the 3D tour is the centrepiece.
   - So the 3D work gets its own track (items 3, 7 and 10) at Opus high, ahead of cheaper but smaller wins.
3. **K16 (17) and K10 (17) are in, despite ranking near the bottom.**
   - K16 is a detail-critical first-look fix on Home.
   - K10 costs one value in a file item 1 already touches.
4. **K23 (23, the jury's #1) stays in, but merged.**
   - It is a small CSS and focus fix, so it is folded into the chrome and type item (item 4), not a standalone top slot.
   - Its weight is still kept: done-when includes focus on the error summary.
5. **K18 is refined, not just accepted.**
   - The "Placeholder photos: stand-ins" caption is false (those are real NMBOC crew), so it is deleted rather than hidden behind
     the notes switch.
6. **K24's "check any faces" note is dropped.**
   - Rule 7 bans AI and stock stand-ins, not real NMBOC crew photos already published on nmboc.com and used across the site.
7. **K1 and K5 cite rule 9a, which does not apply.**
   - Rule 9a is about traffic to nmboc.com. All testing is on the local concept anyway, so this is a no-op, not a condition.
8. **K8's "no logo on the Staten Island sign" condition is upheld.** D15 keeps client buildings brand-neutral, and D24 loosened
   that for the HQ only.
