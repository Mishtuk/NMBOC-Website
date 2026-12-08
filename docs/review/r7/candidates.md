# R7 candidates (art director, 2026-12-08)

Fresh detail review of `demo/` for the jury: 25 candidates, nothing fixed, nothing committed. Shots are under `.work/shots/`
(`qa/` = full-page chunks from `demo/tools/qa/shots.mjs`; `r7/` = viewport shots, 2x crops and GPU model shots). Each line
reads: what (page, element, shot) / why / cost · role · DC (detail-critical, give it a high-effort builder).
Art director's top 5: K1, K13, K2, K3, K18.

## 3D tour and models

**K1. Reduced motion: the canvas never changes.** /tour.html with `prefers-reduced-motion`: Strip center or a phase updates the panel but the canvas keeps Anchor phase 6 (`r7/tclick-r-B.png`, `r7/tstate-r.png`; normal motion is fine, `r7/tstate-n.png`).
Seen on swiftshader and the GPU; `tools/shoot-models.mjs` already works around it by clicking Reset. Verify in real Chrome with "Animation effects" off.
Why: a buyer with motion off sees the wrong building and phase, so the centrepiece looks broken.
S-M · coder · DC

**K2. Phase 4 copy says "roof deck closes the building in"; the model shows it open.** Anchor phases 4 and 5 still show open joists and red girders over the centre bay; the deck only arrives at 6 (`r7/m-A4.png`, `r7/m-A5.png`).
Close the deck at 4 and show interior work with a cut-away (ghosted deck edge, or a camera through the storefront), or change the copy.
Why: a construction buyer reads an open roof at "close-in" as a wrong sequence.
M · tour-builder + writer · DC

**K3. Camera framing per building and phase.** Anchor: the centre store is about 270 of 920 px in phases 1-5 (`r7/m-A1..A5.png`); at 390 the top quarter is grass and both wings are cut (`r7/tour-390l-stage.png`). Strip "Opening day" shows only roofs and lot, no storefront (`r7/m-B6.png`); a third of Sunnyside's frame is other buildings' roofs (`r7/m-E.png`).
Give each building and phase its own camera target and distance (closer on the bay for 2-4), and land phase 6 on the storefront.
Why: the phase change is the story; at this distance anchor phases 4, 5 and 6 look the same.
M · tour-builder · DC

**K4. Horizon and ground edges.** The asphalt ellipse and the ground disc end in hard curves inside the frame (`r7/m-A3.png`, `r7/tour-1280d-top.png`). The horizon tree clumps are jagged pixel sprites with dark rectangular shadow cards (`r7/m-A6-zoom2x.png`).
Use one large, cheap ground plane that fogs into the sky (this is the known "cheaper ground plane, about 4 ms on the iGPU"), and give the trees soft edges and round shadows.
Why: hard edges and pixel trees read as a toy, not a site plan.
M · tour-builder · DC

**K5. Spend the saved milliseconds on sharpness.** The hero draws at ratio about 1.07 on the 1.5x laptop, so GL lines are upscaled about 1.4x and go soft.
After K4 (about 4 ms) and the env map to light probe swap (about 3.5 ms; compare roof and glass highlights before and after on `r7/m-A6-zoom2x.png`), raise the 1.8 MP hero budget toward ratio 1.25-1.3 and keep the slow tier.
Why: the line art is the Home signature, and soft lines on the owner's laptop are the jury's first look.
M · coder (perf-optimizer) · DC

**K6. The stills don't match the live 3D.** `model-{a,b,c}-{1-5,7}` (12-06, grey palette) still ship on retail-build-outs, commercial-construction and the tour no-JS fallback. Today's `model-a-6` is a flat, pale-lime render: the 4 anchor cards are identical (`r7/tour-1280l-models.png`), and so is every job page "in 3D" block (`r7/job-1280l-low.png`).
The anchor row also cuts the 5th card (Sunnyside, which has its own model) through its "3D MODEL" badge, with no scroll cue.
Re-shoot all 21 through tour.html, give each job its latest-phase still, and sort jobs with their own models first in a wrapping grid.
S-M · tour-builder + coder

**K7. Store H: Burlington, Columbia, MD (`anchor-columbia-md`).** Newest job, first in Latest jobs, the Home phase-1 card and a news post. 7 photos show the facade: brick base, split-face block, "COMING SOON" storefront, scaffold and tear-off (`r7/job-1280l-mid.png`).
Write `docs/research/store-refs/columbia-md.md` (method as `sunnyside-ny.md`), then model it: the first real model of a job still under way.
Why: this month's job in 3D shows a live business. L · tour-builder · DC

**K8. Model realism list.** (a) Known Model A polish: side-view car, excavator slab, soil streaks; the phase-1 excavator is about 30 px tall (`r7/m-A1.png`). (b) HQ: two white leafless trees in a green summer scene, and an empty phase stepper on an as-built model; E/F/G hide theirs (`r7/m-D.png`).
(c) Sunnyside's Queens apartment blocks stand on open grass (`r7/m-E.png`). (d) Staten Island's sign is a flat, saturated blue box a third of the frame wide: add a tray, raceway and sheen, still no logo (`r7/m-G.png`).
Why: each one breaks "this is a real job" for someone who builds stores. M · tour-builder · DC

**K9. Dark mode: "the lights are on", but nothing is lit.** In dark theme, phases 6-7 show unlit storefront glass, sign band and lot poles (`r7/m-A-dark.png`, `r7/tour-1280d-top.png`).
Add an emissive storefront and sign glow plus pole-light pools when dark and phase is 6 or more (emissive materials and decals, no new lights).
Why: it turns dark mode into the 24/7 story instead of a dimmer copy. S-M · tour-builder · DC

## Tour page UI

**K10. "MEP rough-/in" breaks across lines in the tour stepper** (`r7/z-tour-stepper.png`, every `r7/m-*`). Use a non-breaking hyphen (U+2011) in `data/tour.json` "short", or `nowrap` on that label.
Why: a broken trade term looks careless to the trades. S · coder

**K11. Phone tour: no phase name near the model, 5 rows of controls.** At 390 the stepper shows only 01-07; the phase name is about 600 px lower, behind Orbit/Walk, zoom, Reset/Pause, Play, Prev/Next (`qa/tour-390-light-0.jpg`). The phase pills cut mid-word ("6 Op", `qa/tour-390-light-1.jpg`).
Add an "06 Opening day" caption under the stepper, fit the controls in 2 rows, and scroll the active pill fully into view.
Why: most first looks happen on a phone. M · coder · DC

**K12. Panel photo below the fold, late, sometimes the wrong scope.** At 1280x800 the photo starts at y 715 and is cut (`r7/tour-1280l-top.png`). Pad phase 1 ("clear and grade the pad") shows an interior ceiling demolition (`r7/m-C1.png`).
Known: the photo arrives only with JS, and `?phase=N` / `#v=walk` show the default hint until JS. Server-render the default photo, set the hint in `first.js`, fit the photo in the stage height, and fall back to the generic phase photo when no job photo matches the type and phase.
S-M · coder

## Home

**K13. Another chain's sign on the Ross card.** Latest jobs "Ross, Sunnyside, NY" (also tour Recent projects) shows the old Guitar Center sign across the top (`r7/z-home-jobs.png`; `media/job-anchor-sunnyside-ny-p5-1`).
Use the Ross "DRESS FOR LESS" storefront photo from the Home phase-5 card, or crop down to the "OPENING SOON" posters.
Why: a brand manager spots another chain's logo on their store instantly. S · photo-editor

**K14. Hero first paint.** The stepper has no active dot until a scroll (`r7/home-1280l-hero.png`). The card stacks 10 items. At 390 the drawing starts at y 655, below the first screen (`r7/home-390l-top.png`).
Mark phase 1 at first paint, move "Scroll to watch it go up" into the stepper box, and at 390 show a 200 px strip of the drawing above the lede.
Why: the signature has to be in the first screen on both widths. M · coder + writer · DC

**K15. Split-head alignment and the cut news card.** "All news" and the brands line float at x 652, aligned to nothing; the 5th news card is cut at the content edge mid-word, "ICSC New York: Y" (`r7/home-1280l-news.png`, `r7/home-1280l-brands.png`).
Right-align the link to the content edge, and let the row bleed to the viewport or show 4 whole cards with arrows.
S · coder

**K16. Brand wall optical sizes.** Advance, Club Champion, Pretium, Metro Commercial and Paramount have about a third of the weight of CAVA, ROSS and petco, and Wilder is a filled box (`r7/home-1280l-brands.png`). At 390 the wall is 8 rows, about 600 px (`qa/home-390-light-4.jpg`).
Add a per-logo scale in `brands.json` tuned to equal visual area, and use 4 columns on phones. Why: uneven logos look pasted in, not like partners.
M · photo-editor + coder · DC

## Shared chrome

**K17. Floating theme toggle covers content at 1280** on About (leadership card, `qa/about-1280-light-0.jpg`), Request service (step 4, `qa/rs-1280-light-0.jpg`), the tour panel photo and the Home closer (`r7/home-1280l-closer.png`).
Move it into the header beside the phone at 1100 px and up (phones already have it in the action bar). Give the dark mega menu a 1 px `--line` border and a shadow; today it merges with the hero card (`r7/home-1280d-menu.png`).
S · coder

**K18. Visible placeholders and owner notes.** Careers: "Placeholder photos: stand-ins ..." twice (wrong, those are real NMBOC crew) and 3 "OWNER TO FILL" boxes. About: 3 dashed "Placeholder" cards, then a duplicate "Safety" row (`qa/careers-1280-light-1.jpg`, `qa/about-1280-light-1.jpg`).
Put them all behind one notes switch (off by default; on via `?notes=1` or About this concept) and drop the duplicate row. The `.ph-tag` CSS is not unused (about.html 61-63, careers.html 39/66), so it goes with the tags.
Why: kit floor, no build notes in visible copy; a job seeker reads "placeholder" as "not real". S · writer + coder

## Projects and job pages

**K19. Job page hero and headings** (`projects/burlington-columbia-md.html`): about 200 px of empty space above the breadcrumb; "Columbia MD" with no comma; "In construction" and "November 2026" wrap in 130 px fact cells that repeat the eyebrow (`r7/job-1280l-top.png`); the full name repeats in 4 headings; captions say only "Phase 1" (`r7/job-1280l-mid.png`).
At 390 the first photo is below the first screen (`r7/job-390l-top.png`). Fix: 3 facts; "Photos", "In 3D", "Related work"; "Phase 1 · Site and demolition"; photo first on phones.
S-M · writer + coder

**K20. Projects head and grid.** The filters take 3 rows (about 280 px) before the first photo. The "NJ" chip is 42 px wide (`qa/proj-1280-light.txt`). The 2x2 feature tile is a Sierra sign close-up, mostly sky and soft at 2x (`r7/z-proj-captions.png`). Captions mix "Brand / Town · Finished · N photos" with "Phase 6 · Opening day / Finished" (no brand or town).
Use one row of Brand and State selects, 48 px minimum chips, a whole-storefront crop and one caption pattern. M · coder + photo-editor

**K21. Job log columns** (Projects): "Work" says "Store project" on 16 of 17 rows; dates are small monospace; Status is plain grey text (`qa/proj-1280-light-1.jpg`).
Show the store type from jobs.json (Anchor store, Strip-center store, Pad building), body-font tabular dates and small status chips.
Why: a buyer scans this table for "do they do my kind of store". S · coder

## Careers, About, forms, type

**K22. Careers alignment and photo fit.** In "Kinds of work" the middle photo and title sit 17 px lower than the other two. "A day in the field" is a loose collage with an orphan quote box (`qa/careers-1280-light-1.jpg`). Role thumbnails mismatch: Administrative Assistant shows an empty store, Accounting a display case (`qa/careers-1280-light-0.jpg`).
Align the cards, use a 3+2 photo grid, and give office roles an HQ photo or an icon. Why: a job seeker reads mismatched photos as stock. S-M · coder + photo-editor

**K23. Request service alignment and error state.** "Have this ready" sits 38 px below "Send a service request" (`r7/rs-1280l-form.png`). On submit with errors, a dark focus box sits inside the red summary frame (`r7/s-rs-1280l-invalid.png`). At 390, step 1 text is indented 18 px more than steps 2-4 (`r7/rs-390l-top.png`).
Top-align the columns, focus the summary box (error-colour outline) and use one step padding. Why: a store manager with a leak uses this page under stress. S · coder

**K24. About hero photo.** The hero is an anonymous empty store interior, and its facts repeat the line above (`r7/about-1280l-top.png`), while the real Ivyland HQ photo sits lower on the same page (`qa/about-1280-light-1.jpg`).
Use the HQ photo or a crew photo in the hero, and drop the repeated facts. Why: "who are these people" is the About page's one job. S · photo-editor

**K25. Labels under the 14 px floor** (DESIGN section 4, `--step--1`): the Home hero stepper is 12 px (26 labels); Latest jobs meta, Projects captions (51), the tour stepper and About's monospace dates are 13 px (`r7/probe.txt`, `r7/z-tour-stepper.png`).
Bring them to 14 px, swap monospace dates for body-font tabular numbers, and re-check the stepper fits at 1100 px. Why: buyers read these on a laptop at arm's length. S · coder

## Screenshot paths
- Full pages: `.work/shots/qa/{home,tour,proj,careers,about,rs,fm,e404}-{1280,390}-{light,dark}-N.jpg` (+ probe `.txt`)
- Tools: `.work/shots/r7/vshot.mjs` with `jobs-pages.json`, `jobs-states.json`, `jobs-tour.json`; `probe.mjs` -> `probe.txt` (1280 light pages only); `tourstate.mjs`, `tourclick.mjs`
- Home: `r7/home-1280{l,d}-{hero,menu,services,jobs,brands,news,career,closer}.png`, `r7/home-390{l,d}-{top,menu,jobs}.png`, `r7/z-home-jobs.png` (2x)
- Tour: `r7/tour-1280{l,d}-{top,models}.png`, `r7/tour-390{l,d}-{top,stage}.png`, `r7/z-tour-stepper.png`, `r7/z-tour-panel.png` (2x)
- Models (GPU, normal motion, ~6 s after the change, auto-rotate on): `r7/m-A1..A7.png`, `r7/m-B1..B7.png`, `r7/m-C1..C7.png`, `r7/m-D.png` (HQ), `r7/m-E.png`, `r7/m-F.png`, `r7/m-G.png`, `r7/m-A-dark.png`, `r7/m-E-dark.png`, `r7/m-A6-zoom2x.png`
- Reduced-motion bug: `r7/tstate-n.png`, `r7/tstate-r.png`, `r7/tclick-r-B.png`, `r7/tclick-r-p1.png`
- Projects and job page: `r7/proj-1280{l,d}-top.png`, `r7/z-proj-captions.png` (2x), `r7/job-1280{l,d}-{top,mid,low}.png`, `r7/job-390{l,d}-top.png`
- Careers, About, service, form: `r7/careers-{1280,390}{l,d}-top.png`, `r7/about-1280{l,d}-top.png`, `r7/fm-1280{l,d}-top.png`, `r7/rs-1280{l,d}-form.png`, `r7/rs-390{l,d}-top.png`, `r7/s-rs-1280l-invalid.png`
- Button states: `r7/s-home-1280{l,d}-focus.png`, `r7/s-home-1280{l,d}-hover.png`, `r7/s-tour-1280d-hoverpick.png`
