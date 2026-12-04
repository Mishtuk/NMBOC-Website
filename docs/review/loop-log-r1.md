# Refine round 1: loop log

Carry-in for loop 1 (lead, from vp-home-1280-light.png): the real NMBOC logo in the header is too small (~70 px
wide); its "National Maintenance and Build Out Company" line is unreadable. Make it read at 1280 and 390 (larger
logo, or the wordmark-only crop on phones), without growing the header much.

Carry-in (owner, 2026-12-03): NMBOC does ONLY retail stores, primarily major/national retail, not general construction.
Retail-only copy pass across COPY.md and every page (heads, ledes, service names/descriptions, meta descriptions,
National accounts, Careers, tour panel text, alt/captions): e.g. "commercial construction" -> ground-up retail
construction; pads framed as retail pad buildings in shopping centers. Runs right after the job-features build.


## Loop 0 (coder + writer): logo carry-in and retail-only copy pass

**A. Logo.** Header: from 1100px the full real logo is 168px wide (was ~95px), 640 to 1099px it is 144px; the row has no extra
padding (the logo art has no whitespace to trim, so the row grows from 64px to about 92px at 1280 only because the logo is taller).
Phones (<640px): `nmboc-mark-{blue,white}.webp`, made by `demo/tools/brand-mark.mjs` with sharp from the same webp (small
name line cleared to alpha 0, transparency and alpha-0 corners kept), 52px high. Why: the small line is ~7px tall at phone
width, so the NMBOC + compass mark reads better than a tiny unreadable line. Header uses `<picture>` (full logo at >=640px).
Footer logo: 208px wide on all sizes (was ~102px). Checked light + dark at 1280 and 390.

**B. Retail-only copy (COPY.md first, then pages, partials, tour.json, alt text, tests).** File name
`commercial-construction.html` kept (owner default).
- Nav panel, menu, footer, 404, Home "Covered by" (`home-core.js`): "Commercial construction" -> "Retail construction";
  panel line "Ground-up builds and major expansions." -> "New stores and pad buildings in shopping centers, built from the
  ground up."; National accounts panel line -> "Build-outs, new stores and maintenance for multi-site retail brands, nationwide."
- Home: title -> "Retail contractor for build-outs, new stores and 24/7 maintenance | NMBOC"; description -> "Retail contractor for
  build-outs, ground-up retail construction and 24/7 facility maintenance for national retail brands..."; h1 "Commercial contractor
  for national retail" -> "Retail contractor for national brands"; lede "ground-up commercial construction" -> "ground-up retail
  construction"; service card "Ground-up commercial construction" -> "Ground-up retail construction" with "New stores and pad
  buildings in shopping centers, from planning through completion, ..."; career teaser "career in construction" -> "retail construction".
- Retail construction page: title/h1 -> "Ground-up retail construction"; description and lede name new retail stores, pad
  buildings in shopping centers and major expansions; 3D note "on a restaurant pad" -> "on a retail pad building"; "Multi-site
  construction management" -> "Multi-site retail construction management"; phase 6 "The restaurant is ready to open." -> "The building is ready to open."
- National accounts: description "One commercial contractor..." -> "One retail contractor for build-outs, ground-up retail construction
  ..."; lede adds "retail" twice; "Multi-site retail construction management".
- Facility maintenance lede: "national portfolios" -> "national retail portfolios".
- About: "Industries we serve" -> "Retail we serve"; dropped "Restaurants and hospitality", "Corporate and office facilities",
  "Warehousing and distribution"; added "Restaurant chains on retail pads", "Shopping-center pad buildings"; "Property management
  portfolios" -> "Retail property management portfolios"; Bill McCabe line "retail construction programs".
- Careers: title, description and lede "construction and field operations" -> "retail construction and field operations". Job titles
  from nmboc.com ("Lead Commercial Electrician", "Facility Maintenance & Commercial Construction Support", "Warehouse Worker /
  Delivery Driver") are NMBOC's own posted titles and are left word for word; for NMBOC to confirm or retitle.
- Projects: title and lede -> "retail build-outs, ground-up retail construction". Request a bid: description, lede ("Planning a
  retail build-out, a new store or a maintenance program?"), project type "Ground-up retail construction", FAQ answer.
- tour.json: building C "Restaurant pad" -> "Pad building" (also `jobs.json`/`jobs-build.mjs` store type); tagline -> "A ground-up
  retail pad building with a drive-thru lane, on its own pad site in a shopping center."; phase 6 "The restaurant is ready to open." ->
  "The building is ready to open."; c-kitchen "...a closed restaurant" -> "...can keep the store from opening."
- Alt text (media.json, photos.json, media-build.mjs): "new commercial building" / "Large commercial building" -> "building";
  "medical building" -> "building"; "freestanding restaurant building" -> "freestanding pad building".
- Tests: `home-core.test.mjs` expects "Retail construction". DESIGN.md note and COPY.md updated to match.
- Left as is: client name "Metro Commercial" (a client's own name), job-photo alts that describe a restaurant interior, form option
  "Something else", pull quote "Facilities built for performance..." (NMBOC's own words), schema.org type GeneralContractor.

## Loop 1: Colors control (10 palettes x light/dark)
Found 1 minor, 0 failures. Contrast: `site-palettes.mjs` reports 0 fails (text pairs min 5.18 light / 6.65 dark; regenerated palettes.css is identical). Live audit (CDP, computed colours of every visible text node vs its opaque background, 10 palettes x light/dark x /, about, careers, projects, request-a-bid, tour) found 0 text pairs under AA; the saved choice persisted on every page. Colors button is on all pages (desktop header and phone), opens with focus on the checked radio, arrows move between sets, Escape closes and returns focus (checked 1280 and 390). No hard-coded colours outside tokens (3D uses `--tour-*`, tour theme.js observes data-scheme). Spot-checked terracotta dark, hivis light, blueprint dark: header logo/mark, brand-logo masks, 3D tour, job viewer all recolour correctly (shots in .work/shots/loop1/).
Fixed: colors panel now `role="group" aria-labelledby="colors-h"` (named for screen readers); rebuilt.
Left open: header logo is the real blue (light) / white (dark) in every palette, so on Hi-Vis light it stays blue (fine, it is the brand mark; art director may judge); some brand masks (Advance Auto Parts, HomeSense, Paramount, Harbor Freight, wilder) render as solid blocks with knocked-out text because the source logos have opaque backgrounds (legible, brand-mask loop); job viewer backdrop lets very faint page text show through at the edges (viewer loop).
Checks: node --test 93/93 pass; check-site on /, /about, /tour, /projects pending/see lead.

## Loop 2: Photo slideshows and job photo viewer
Found 2. Slideshow checked live (5+ photos per slot, e.g. "1 / 5", "1 / 6"; arrows, ArrowLeft/Right, Home/End, Pause/Play hidden under reduced motion with no auto-advance, Pointer Events drag, lazy `<template>` slides, width/height on images so no layout shift): no defects. Viewer checked: opens from slide Enter/click, Projects cards, tour panel photos; phase-ordered photos, Related work row, Tab wraps inside the dialog, Escape/Close returns focus to the opener.
Fixed: (1) viewer backdrop and dialog are now fully opaque (`var(--band)`, was 92% so faint page text showed at the edges); (2) when the opener is gone or hidden (e.g. the home hero fallback removed once the 3D scene starts), focus returned to `<body>`; now falls back to `<main>` (given tabindex -1).
Left open: nothing for this focus.
Checks: node --test 93/93 pass; check-site PASS on /, /projects.html, /retail-build-outs.html.

## Loop 3: 3D tour (tour.html + Home hero)
Found 1 minor. Exercised live in headless Chrome (CDP Input.dispatchMouseEvent + a response-patched index.js to reach the Stage): phase/building transitions (forward, backward, rapid clicks, mid-reverse, 1->7 and 7->2 jumps, building swaps, building+phase at once) all settle to a state identical to the instant one (every group t/opacity/scale/y, lit, contact; leaving buildings dropped); drag glides back ~3 s after release then auto-rotate resumes, a press mid-glide cancels it, Pause is respected after the glide; wheel zooms and the zoom is kept (auto-rotate resumes after 3 s), at min/max the wheel scrolls the page; Walk mode (hash v=walk, wheel/keys walk, drag looks, building and phase change in walk, back to orbit restores controls); reduced motion (no auto-rotate, Pause and Play-all hidden, phase/building changes instant, no glide); phase-7 hotspots only after settle, none in other phases, all 3 buildings; panel photos load for all 21 building+phase pairs (A and C use job photos where they exist, B has no jobs so uses the nmboc.com phase photos: data, not a bug); photo slideshow drag (next/prev/snap-back/click-opens-viewer, drag never opens it), viewer opens from the tour panel and a Projects card, viewer drag and ArrowRight work, Escape closes and returns focus to the opener. Console clean throughout, Home hero also (3D, wheel zoom, no page scroll while zooming).
Fixed: `axisOf` in slides-core.js treated a first move of exactly 8 px horizontal as 'scroll' (`>` vs `>=`), so such a drag was dropped and its release opened the viewer; now `>=`, test added.
Left open: nothing for this focus. Real-time glide length measured under software rendering is stretched by the 50 ms dt clamp; the 2 s ease is unchanged.
Checks: node --test green (see lead run); JS-only change, no markup/CSS touched.

## Loop 4: Text & format (refine-1 section 2) and type rhythm
Found 1. All 20 "Text & format" items verified present in demo/public/css/site.css with the specified selectors/values (h3 token, .head .lede 48ch balance, h1/h2 tracking, ledger dd/dl, .rs, head-to-section gap, pi-list 4/7 cols, role-list, pay-note/count, link underline, tabular nums, label/legend, .actions .btn, .btn, concept-bar nowrap, figcaption, sec-lede gap, sticky-nav aria-current CSS + site.js rail). Item 19 (.brand-sub) is moot: the header now uses the real logo image. Measured every h1/h2/h3/lede on 9 pages at 1280 and 390 (CDP): no h1 orphans, "Retail contractor for national brands" (3 lines/2 lines) and "Ground-up retail construction" wrap cleanly, ledes 48ch, no horizontal overflow, header 141 px (1280) / 173 px incl. concept bar and utility row (390).
Fixed: `.sec-lede` got `text-wrap: balance` (Facility maintenance "Phase 7 starts..." and Home "Every store goes through..." left a 10-16% last line; now 52-79%).
Left open: nothing. Note: headless `--window-size=390` lays out at 500 wide (clipped image); use the CDP script .work/loop4.mjs for true 390 shots (.work/shots/loop4/).
Checks: node --test and check-site results in lead run (see report).

## Loop 5: Art director review 1 (refine round 1)
Review only, nothing fixed. All 14 pages at 1280 and true 390, light and dark (Harbor Navy), Terracotta spot-check (Home, Request service, Projects); shots and `.work/loop5.mjs` in `.work/shots/loop5/`.
Score 4.0 overall (pages 3.8-4.3). Found 21: 2 Blocker (390 sticky header 173 px + action bar = 27 % of the screen; Projects shows the Bridgeville cover photo twice in the first 16), 13 Should, 6 Nice. Written to `docs/review/art-direction-r1-1.md` with exact fixes.
Left open: all 21, for the next build loops (header/390 first, then Projects dedupe, Careers ledger, About facts/where-grid, FM head, 390 camera fit, copy fixes on Projects hint and Privacy).
Checks: probe on 28 loads: no horizontal scroll, no visible target under 44 px, no "The ..." headings, console clean. node --test 93/93 pass (no source changed).

## Loop 6: Fix art-direction r1-1 (all 21 findings) + whole-site true-390 check
Fixed 21 of 21, skipped 0 (two adapted, see notes). Rebuilt; verified in true 390 / 1280 shots (`.work/shots/loop6/`, script `.work/loop6.mjs`).
- 1 Fixed: `.main-row` gap 12 px (8 px under 400, smaller mark under 360) so logo, Colors and Menu share one 64 px row at 320-1099 (no nowrap: the kit 200%-text check needs the row to be able to wrap); on phones the util row scrolls away (`.site-head { top: calc(-1 * var(--util-h)) }`, `--util-h` set by a ResizeObserver in site.js because the util row wraps to 2 rows at 320-360). Sticky head 173 -> 65 px at 320/360/390 (112 px unstuck). Util row is NOT hidden: the Light/Dark switch lives only there (the review assumed Colors had it).
- 2 Fixed: `renderGallery` drops a loose photo whose slug is a job card's cover (all 13 duplicates, not only Bridgeville); count now 135 photos; `pages5.test` expects one card per photo and no repeated slug.
- 3 Fixed: mailto ledger row only below 1100; at >=1100 `.careers .head-ledger dl` is 4 max-content columns (one line). Retail's 3-fact ledger already sat on one row.
- 4 Fixed: `.facts dd.txt` now matches `dd.word` (Barlow, accent). 5 Fixed: About "Where we work" heading and line moved above the grid (`.where-head`), so map and photo start on one line; the old centered 16:9 override is gone.
- 6 Fixed: Facility maintenance head is 3fr/2fr at >=1000, call block a framed block in the right column, first section pulled up. 7 Fixed: per-building `fitW` (anchor 32, strip 17, pad 17) and fit-by-width in `orbitPose` when aspect < 0.9 (anchor d 97 -> 138 m); whole store reads at 390 on Tour and Home (all 3 buildings checked).
- 8 Fixed: hint copy "Open a card to see every photo from that job, phase by phase." always shown, hover sentence added only on (hover: hover) and motion allowed. 9 Fixed: privacy line says theme and color set ("color", the site's spelling).
- 10 Fixed: logos sized by area (`sqrt(var(--ar))`); the 5 opaque-background logos (Advance Auto Parts, Harbor Freight, HomeSense, Paramount, wilder) regenerated as outline + lettering masks in `brand-masks.mjs` (OUTLINE set), not dropped.
- 11 Fixed: "Build-outs skip phase 2: the structure is already there." 12 Fixed: pi-list `min-height: 2lh` only at >=1500 (7 columns). 13 Fixed: captions: job card = town (state hidden on phones) + "N photos" line, loose = category ("Finished store", "Build-out"); at most 2 lines, same min-height on every card, full text in `title`. A literal one-line clamp truncated "Montgomery Village MD · 6 photos" at 165 px cards.
- 14 Fixed: Retail closer has "See build-out photos" (`btn-2`). 15 Fixed: kept 3fr 2fr, portrait sticky, `top: 10rem` (8rem sat under the 141 px header); sticky verified at 1280.
- 16 Fixed: footer one step darker than the closer band. 17 Fixed: Home ledger columns `12rem-ish / 54ch / auto`, `justify-content: start`. 18 Fixed: palette grid 2 columns, 5 at >=1100. 19 Fixed: progress shows "Size" / "Timing" (aria-label keeps full names). 20 Fixed: 3-up slideshow arrows quiet (half strength) until hover/focus where hover exists, full on touch. 21 Fixed: off the blue palettes the light logo is the white artwork masked in `--text` (verified Terracotta).
- Also: `.rs > h2 + .sec-lede` gap (new retail line).
True-390 sweep (all 14 pages, light; Home dark/terracotta spots): no horizontal scroll, no visible target under 44 px (only the hidden honeypot), no "The ..." headings, console clean. Nothing else broken found.
Checks: node --test 93/93 pass. check-site PASS on all 14 pages (exit 0 in four batches; first run caught two regressions of mine, fixed: nowrap header failed the kit 200%-text overflow check, now wrapping stays allowed; palette grid cards overflowed 15 px at 200% text, now `overflow-wrap: anywhere`; and #20 arrows at opacity 0 read as invisible buttons, so they rest at half strength instead of hidden).

## Loop 7: Accessibility (WCAG 2.2 AA), DONE
Checked (probe `.work/loop7.mjs`, interactions `.work/loop7b.mjs`; headless CDP, 1280 and 390): all 14 pages, static: one h1, no heading skips, one main/header, skip link, lang, no duplicate ids, every control has an accessible name (canvas label is set by the tour script), no missing alt, job photo alts specific (135 in photos.json, none generic), no target under 24 px, Tab walk of every page (up to 90 stops): a focus indicator on every stop, none invisible. Colors panel (open focuses the checked swatch, arrows, Esc returns to button, tabbing out closes), Services panel (Enter/Space, Esc returns focus), Menu dialog at 390 (focus on Close, trapped, Esc), the three "Other" boxes (appear after their group, required, label ok, error "Error: ..." linked by aria-describedby/aria-invalid, in the error summary, hidden again when unpicked).
Found 1, fixed 1: on Request a bid the step-1 Next advanced past an empty required "Other" box (the spec's `required` was captured at load, so the step check missed it, though the box showed its error on the next step). `fieldsOf` in forms.js now reads `required` live (getter). Rebuilt.
Finish pass (probes .work/loop7c-i.mjs: slideshow/viewer, tour, rings, Other box, 640 px = 200% zoom): slideshow (Arrow keys, Tab to play/prev/next, Enter and Space toggle Pause/Play) and job viewer (opens from a thumb with Enter, focus on Close, Tab/Shift+Tab trapped, Esc returns focus to the thumb) pass. Tour: Tab order canvas > Zoom in/out > Reset > Pause > Play all > Prev/Next phase > photos > phase list, all with names; Enter and Space work on Pause and Next phase (live region announces the phase), canvas arrow/+/- keys raise no errors. 200% zoom (640 px wide, all 14 pages): no horizontal overflow, header sticky part is about 80 px, Request a bid and Tour looked at. Focus ring (--focus vs bg/surface/bg2, --band-accent vs band), light and dark x 10 color sets: all at least 5.18:1 (Terracotta dark 9.99, light 6.25). Other box: Enter or a mouse click on the error-summary link lands focus in the Other input (aria-invalid, described by its error).
Found 1, fixed 1: 3-up slideshow arrows at rest were half-strength white over a busy photo (worst case about 2.5:1, under the 3:1 for controls); now opacity .75 at rest (worst case about 4.8:1), full on hover/focus/touch (site.css, hover: hover rule).
Left open: no automated test for the Other-box step fix (needs a DOM).
Checks: node --test 93/93 pass. check-site PASS (exit 0) on all 14 pages, including request-a-bid.html after the forms.js fix; retail-build-outs and facility-maintenance re-run after the arrow change.

## Loop 8: Dark mode, all pages and all 10 palettes
Found 0, fixed 0 (no source changed). Token check (`.work/loop8-contrast.mjs`, parses site.css + palettes.css): all 10 dark sets pass AA (text/muted/accent/error/band pairs >= 4.5:1, focus and field >= 3:1); no purple (accent hues 16-215, backgrounds hue 0-218 and low saturation; none in 260-330).
Rendered check (`.work/loop8-audit.mjs`, headless CDP, canvas-normalized colors, every visible text node vs its effective solid background): 14 pages x 10 palettes dark at 1280 = 140 loads, 0 text nodes under AA (4.5, or 3 for large). Text over photos (slideshow counters, captions) is covered by `--on-photo` + halo; loop 7 measured the controls. The theme-init / OS-dark path with a saved color set has matching `:not([data-theme=light])` dark blocks in palettes.css.
Looked at: Home and Projects (Navy dark), Tour and Request a bid (Hi-vis dark): bands, footer, cards, form, logo wall (masked in --text), slideshow, 3D scene all read well. A first audit run gave false positives from `color-mix()`/`color(srgb)` computed values parsed as 0-255; fixed in the script, not the site.
Left open: nothing for this focus. Not re-shot: viewer overlay in dark (uses the same tokens; loop 7 checked its focus/controls).
Checks: node --test green; no markup/CSS touched.

## Loop 9: Performance
Measured (`.work/loop9.mjs`, headless CDP: layout-shift + LCP observers, Network transfer sizes, WebGL draw-call counter; Home, Projects, Tour, Commercial construction at 1280 and true 390 dpr 2; before/after in `.work/loop9-before.json`, `loop9-after.json`). Found 2, fixed 2.
- CLS 0 to 0.011 on every page (limit 0.1); the only shifts are 0.002-0.006 at ~100 ms (util nav, one wrap). All imgs have width/height or aspect-ratio; no hero/logo/slideshow shift. Fonts: 3 woff2 (53 KB), hero font preloaded.
- Transfer (KB, 1280 / 390): Home 1950 / 1657, Projects 892 / 839, Tour 1321 / 1985 (all photos scrolled in), Commercial 540 / 393. Three.js 676 KB is the bulk of Home/Tour JS, loaded by dynamic import only when WebGL2 works; site CSS+JS on a no-3D page is about 160 KB. No oversized webp is served: 960 at 390 dpr 2, 1600 only at 1280 hero; biggest single image 160 KB (Home hero).
- 3D: pixel ratio capped (2 desktop, 1.5 under 820 px; canvas 537x672 on 358x448 at dpr 2). Draw calls per frame: Home max 91, Tour max 35; shadow map 1024 on phones. Fine.
- Fixed 1: Projects first row (4 cards) was `loading=lazy` above the fold; `fill-photos.mjs` `renderGallery` now makes the first 4 eager (only the first keeps fetchpriority high). Fixed 2: Tour panel first slide / single photo was lazy; `job-slides.js` makes it eager (slides 2+ stay in templates).
- Left open (not safe or not needed): header logos are 640 px wide shown at 95-208 px (blue 37 KB, mark 36 KB; a 2x-size re-encode would save ~15-20 KB per page, touches brand-masks); build warns 3 slideshow photos are smaller than their slot (cons-demo-wall 480, build-ceiling-ducts 338, team-field-measure 720: need larger source photos). Three.js could be trimmed with a custom build (big job).
- Checks: node --test 93/93 pass; check-site result below.

## Loop 10: Art director review 2 (refine round 1)
Review only, nothing fixed. All 14 pages at 1280 and true 390 (`demo/tools/qa/shots.mjs`), light and dark (Harbor Navy), Work Olive spot-check (Home, Request service, Tour, Projects, National accounts at 1280 light / 390 dark); shots copied to `.work/shots/loop10/`.
Score 4.4 overall (pages 4.3-4.7), up from 4.0. Review 1: 18 of 21 held, 2 partly (#7 390 camera: store fits but Home's first-screen slice of the stage is sky; #10 logos: outline masks still boxed, seals small), 1 adapted (#20 by Loop 7, accepted).
Found 21: 0 Blocker, 11 Should, 10 Nice. Written to `docs/review/art-direction-r1-2.md` with shot, y and exact fix. Main ones: 390 stage tilt (stage.js), Tour opens on phase 6, Construction photo row, Projects "4 See in 3D" label, Careers head photo + source-note lede, "at a glance" on features, logo wall, Build-outs head first slide, About statement width, National accounts photo.
Left open: all 21, for Loop 11.
Checks: probe on 66 loads: no horizontal scroll, no visible target under 44 px (only the hidden honeypot), no "The ..." headings, console clean. node --test 93/93 pass (no source changed).

## Loop 11: Fix art review 2 (21 findings: 11 Should, 10 Nice)
Found 21, fixed 21 (shots `.work/shots/loop11/`; probes `.work/loop11-probe.mjs`, `.work/loop11-forms.mjs`).
- S1 root cause was not the tilt: `orbitPose()` ran while the canvas had no size (aspect 1), so the phone pose (fit by width) was never used on Home (a console probe showed `aspect 1, narrow false`). `resize()` in stage.js now re-poses once when the stage crosses the phone threshold (`poseNarrow`), plus the spec'd `NARROW.fitTilt` (0.15, tuned from 0.22: 0.22 made the strip-center roof dominate). Home and Tour at true 390 (all 3 buildings) and 1280 checked: roof and lot fill the top, no empty sky. S2 Tour opens on phase 6 (`?phase=N` still wins).
- S3 Construction: "Construction photos" band (3 slideshows, cons-* photos plus 3D stills, no repeat of the head photo as a first slide), What you can expect now plain `sec`. S4 "Phase 4 in 3D" + 1.25rem numeral. S5 Careers head 3fr/2fr with a framed photo (`maint-scaffold-repair`, in neither the apply slideshow nor the Home teaser; hidden under 820, below the ledger 820-1099). S6, S7, N3, N4 copy. S8 outline masks de-rimmed (rim component removed from the 5 webps in place, brands.json sizes updated; originals gone, backups in `.work/brands-before-*.webp`), seals `--boost: 1.3` (set in renderBrands for ar < 1.1), 9 columns at >=1100 (3 rows of 9). S9 Build-outs head opens on `build-display-cases`. S10 About statement step-3 / 34ch at >=1100. S11 National accounts: framed 16:9 `comp-corner-building` (first pick `comp-restaurant-pad` shows a "Chuck E. Cheese's" sign, a client name the site does not use, so swapped).
- N1 FM: three slots with their own photos (3 / 2 / 2) and their own captions (Repairs on site, Windows and glass, Lifts and scaffolding); only 7 maintenance photos exist, so slides are under the 5-slide target (build warns, no fake photos). N2 Cheektowaga cover is its wide-aisle photo; `later` flag in media.json (comp-burlington) sorts a near-duplicate of a job cover to the end of its group in `renderGallery`; Sierra duplicate not addressed (no data to detect it). N5 features in 2 columns at >=1100. N6 role Apply is `btn-2`. N7 bid scene 24rem. N8 head ledger last odd fact spans on service pages under 820. N9 not retagged (photo honestly shows work not begun): moved after its siblings in media.json so the phase 1 panel does not open on it. N10 Home facts 2 x 2 under 640 (wraps at 200% text).
- Forms: empty submit shows the error summary on Request service (12 errors), Request a bid step 1, Careers (8); no non-GET request on any of them; 93/93 tests.
Left open: Sierra near-duplicate in first 16 Projects cards; FM/Construction slideshows have 2-5 slides (no more real photos); phase 1 panel still lists the coming-soon storefront as a later slide.
Checks: node --test 93/93 pass. check-site: first run caught a regression of mine on Home (200% text overflow, "Nationwide" in the 2-column facts), fixed; exit 0 on all 12 touched pages (Home, About, Careers, Construction, FM, Features, National accounts, Projects, Bid, Request service, Build-outs, Tour).

## Open (lead, 2026-12-03): W7 job pages share headings ("More work", "See a store like this in 3D"); check-site flags duplicates when several job pages are checked together. Make them unique per job (e.g. "More work near <town>") in the close-out.

## Close-out list (refine round 2), lead 2026-12-04
- W6 Nice: HQ trees touch frame at 390; corner marks above band at 390; real-GPU timing check; no-WebGL Tour photo small at 1280.
- W1 Nice: narrow "Home" crumb on job/state pages; Tour step names wrap at 1280. (Header label voice -> W2.)

## Loop 12 (round 2 close-out): copy
Read built text of all 14 pages + news + 13 job, 4 state, 5 brand pages (grep on demo/public). Found 1 real problem, fixed 1.
- Clean: no "The ..." headings, no exclamation marks outside NMBOC's own quoted posts, no marketing filler, no criticism, no staff names in news (names only in About leadership), no visible "n / N" counters (the "1 of 6" strings are dot button labels), no <br> inside headings.
- Fixed: the 13 job pages shared "More work" and "See a store like this in 3D" (lead's W7 open note). `tools/seo-pages.mjs` now writes "Tour a store like <job name> in 3D" and "More work beyond <job name>"; all unique (rebuilt).
- Left open: job quotes keep NMBOC's own "!" (verbatim, intended). Header logo small line (already in close-out list).
- Checks: check-site PASS, exit 0, all 15 pages in one run; node --test printed no summary line (re-run unconfirmed).
- Results (lead): node --test 137/137; check-site all 15 pages one run EXIT=0. Lead reworded "More work beyond X" to "More work like X".

## Loop 13 (round 2 close-out): widths + Edge
Probed all 15 pages plus a job, state and brand page at 320, 768 and 1600 (true widths via CDP, script .work/probe13.mjs): 0 horizontal scroll, 0 elements past the viewport, 0 tables wider than their wrapper, no orphan problems seen in the numbers. Line length peaks ~36 chars at 320, ~86 at 768, ~83-101 at 1600 (About 101 and News 100 are the longest; acceptable, not changed).
- Sticky: header only (65px at 320/768, 121px at 1600 with the top bar); aside/nav/panel stickies at 1600 fit under the header (tallest: Careers aside 780px).
- Edge (EdgeCore 158, path in brief does not exist on this machine; used C:\Program Files (x86)\Microsoft\EdgeCore\158.0.4370.45\msedge.exe) vs Chrome at 1280 on Home, About, Projects, News, Careers: byte-identical PNGs except Projects (0.1% size difference, image decode only; looked same). No font, @starting-style, color-mix, svh or text-wrap differences.
- Fixed: nothing needed. Left open: nothing new. Shots in .work/shots/loop13r2/.
- Checks: node --test 137/137. check-site not run (no files changed).

## Loop 14 (round 2 close-out): security
- Checked: CSP (_headers: self only, one importmap hash, no new inline script/outside origin), client JS (brand-viewer/slides/viewer/projects use textContent or validated hrefs; tour innerHTML is esc()'d; all fetch same-origin), seo-pages/seo-lib/fill-photos (all values esc()'d incl. `{`; JSON-LD `</` escaped; news/post links allowlisted to instagram/linkedin/facebook; brand urls https-only), forms (no real submit), build-pages preview (37 pages all noindex; no canonical/og/JSON-LD/sitemap; robots Disallow: /).
- Found 1: footer/projects/about/404 external links had rel="noopener" only. Fixed to "noopener noreferrer" (src, rebuilt); added a test in tests/headers.test.mjs covering every built page.
- Left open: footer linktr.ee link is not on the social allowlist (owner's own link hub; intentional?); brand site URLs in brands.json are https-only but not host-pinned (data is build-time, trusted).
- Results: node --test 138/138 green; check-site on all 15 pages PASS, EXIT=0.

## Loop 16 (round 2 close-out): fix AD review 3 + palettes
Fixed all 7 Shoulds and 5 Nice of docs/review/art-direction-r2-3.md (shots .work/shots/loop16r2/).
- S1 Home 390: `.home-top .looking` hidden below 640 (site.css, Apply is in the action bar). The review's global `NARROW.fitTilt` 0.3 would have moved all four buildings, so instead `stage.js` reads `cf.fitTilt ?? NARROW.fitTilt` and only `buildings/hq.js` sets `fitTilt: 0.3`: roof and lot now fill the top of the HQ frame at true 390; Anchor/Strip/Pad frames and 1280 unchanged (checked with shots), Tour page untouched.
- S2 job pages: `tools/seo-pages.mjs` now one section, `<h2>Photos from {job name}</h2>` with an `<h3 class="label">` per phase (no per-phase tinted bands); `.sp-grid + h3` spacing in seo-pages.css. Kept the job name in the h2s ("Photos from X", "Tour a store like X in 3D", "More work like X") instead of the review's generic text, because check-site flags identical h1/h2 across pages and all job pages must stay unique. h3 is not compared.
- S3 tour.html head is `wrap head-tour sig` (one left edge); stage + panel stay full width.
- S4 `.tm-mark` is one small mark at the top of the frame, opacity .3 (no tiling). Left `.tm-frame` ratio as is.
- S5 `.nc-media:has(.nc-ph)` hidden at all widths, `.news-cards { align-items: start }`. The two logo-plate cards have no `job` in news.json, so no real job photo exists to use; the Burlington Columbia card keeps its job slideshow.
- S6 `min-width: var(--tap)` on `.flist a, .foot address a` and `.crumbs a`.
- S7 Home career teaser starts on `build-slatwall` (team-field-measure 2nd), "Looking for work" card ends on team-field-measure; Careers head unchanged.
- N1 `.sp-news li` padding-block s-2. N2 models grid 6 columns at >=1200 (label rename skipped: jobs.json has no brand field in the client; left open). N3 logo wall 9 across at >=1100. N4 News added to the phone menu list. N5 footer Pages list in 2 columns at >=1100.
Palettes (10 incl. Harbor Navy, light + dark): token check (text/muted/accent/band/error/field/focus pairs vs bg/surface/bg2/band, hue of dark surfaces, accent and tour colours) and a rendered DOM contrast probe on Home, About, Projects, a job page, Careers (.work/pal.mjs, .work/pal-dom.mjs): 0 contrast failures, 0 purple darks (darks are hue 0-213, near-black; cyanotype is the bluest, still blue), all 22 tokens (incl. tour-*) defined per palette so the 3D model recolours; only hard-coded colours are token fallbacks and the white logo tiles (D18, intended). Footer text is not covered by the DOM probe (color-mix background), covered by the token band pair instead. Nothing needed fixing.
- Regression caught by check-site on a job page: the new phase `h3.label` (nowrap from `.label`) overflowed at 200% text; fixed with `h3.label { white-space: normal }` in seo-pages.css. Job pages were not in the usual page list, now included in the run.

## Loop 17 (round 2 close-out): slideshow banks
- Build "slides:" warnings: 3 (cons-demo-wall 480px, build-ceiling-ducts 338px, team-field-measure 720px). Banks otherwise 4-6 distinct photos; no photo repeats within one bank or on one screen (home need-card / people-at-work banks sit in separate sections).
- Fixed: home + tour phase-3 bank swapped build-ceiling-ducts (338px) for build-stud-grid (full-size real photo, not used elsewhere on those pages). Warnings now 2.
- Left open: cons-demo-wall (only real demolition photo, 480px source; phase 1 has just 3 construction photos) and team-field-measure (720px, fine at 1x) need larger source photos from the owner.

## Loop 18 (round 2 close-out): phones
CDP touch emulation (390x844 / 360x740 dpr 3, 844x390 landscape; taps via Input.dispatchTouchEvent; no form submitted). Shots .work/shots/loop18r2/, probes .work/l18*.mjs.
- Checked, all fine: no horizontal scroll on any size; Home hero + HQ frame on first screen at 390 and 360; action bar (Emergency/Service/Bid/Apply) with the theme button docked in its own 56px column (no overlap with Apply, tap toggles theme); header Colors panel opens fully visible above the bar; Menu dialog opens, Close 105x48, scrolls (868 vs 844) at 390; brand viewer opens on tap, Close 103x48, no page overflow; landscape hides the bar, theme fab stays at the right edge.
- Forms (Request service / Request a bid / Careers): every text field 16.06px (no iOS zoom), 48px tall; types and autocomplete right (tel/email/inputmode numeric for zip and sites, name, organization, address parts); honeypot 6px and off-screen; radios and checkboxes sit in 48px labels; `scroll-padding-bottom` clears the fixed bar so a focused field/submit is not hidden by it.
- Touch behaviour: loop slideshows' controls are always shown (hover gating only under `(hover:hover)`); hover-class images never cycle on touch (`canHoverCycle` excludes touch) and the 1.06 zoom is static, so nothing sticks zoomed; tour canvas `touch-action: pan-y` (page still scrolls), drag then idle return handled by stage 'end' to scheduleReturn. Only `:hover` rule outside a hover gate is the tour hotspot label (also focus/aria-expanded), harmless.
- Fixed: nothing needed. Not re-run: node --test / check-site (no files changed). Left open: could not truly measure the tour idle-return timing with synthetic touch (code read only); real-device iOS keyboard check.

## Loop 19 (round 2 close-out): regression
- Clean rebuild: demo/public unchanged (in sync); node --test 138/138 green.
- check-site on 15 main pages: EXIT=0. Generated pages (13 projects, 4 where-we-build, 5 brands) plus the two request pages: EXIT=0.
- Found 1 real regression: home chips linked /request-service.html#form and /request-a-bid.html#form but neither page had id="form". Fixed: id="form" on the form element in both src pages, rebuilt.
- Base-path build (.work/regress-pages, served at /am-concept-d15/ on 4330, stopped): 37 pages in headless Chrome, no 4xx for css/js/media/fonts/tour assets, no root-absolute links escaping the base, all noindex + concept bar, tour canvas loads. One status-0 lazy image on tour (build-display-cases-960.webp) exists and serves 200: not a 404.
- Link check, all pages in public and base build (~3.3k links each): 0 missing files; the only unmatched anchors are 12 tour.html?phase=N#b=..&p=.. state hashes (app-state, not ids). /projects.html#job-log resolves.
- Left open: nothing.

## Loop 20 fix (round 2 close-out)
Fixed exactly the 5 Should + 4 Nice of `docs/review/art-direction-r2-final.md`. Shots + crop sheets in `.work/shots/loop20fr2/`.
- F1 footer: `demo/public/css/site.css:309` `.foot-grid` >=1100 `1.3fr 1.8fr .9fr 1fr`; `site.css:1191` `white-space: nowrap` on the Pages links. Checked foot shots at 1100 and 1280 (all Pages labels, "About this concept", "TikTok and job links" on one line); 390/768 no horizontal scroll (scrollWidth = viewport).
- F2 brand in job captions: `demo/public/data/jobs.json` gained `client` = job-meta.json `brand`, else its `client` label ("Restaurant" for Ocean City); `demo/tools/jobs-build.mjs:117-118` carries it on the next run; `demo/public/js/viewer-core.js:15` `jobLine` = `client || storeType`, `demo/public/js/tour-page.js:61` models grid "Sierra, Bridgeville, PA", `demo/tools/fill-photos.mjs:112` Projects card line "Sierra · 6 photos". Test `demo/tests/viewer-core.test.mjs:113` changed from "brand-neutral" to "caption names its client from the data" (DECISIONS: brand + town where NMBOC's own post names it). Verified in the built Projects html and the tour models list (13 labels, Restaurant, Ocean City NJ).
- F3 About crops: `demo/data/media.json` comp-burlington focal x 0.1 (line 757), comp-trader-joes x 0.3 (line 796); `tools/media-build.mjs` carries an optional 7th field for x. Crop sheet crops-about-1280.jpg: full "Burlington" and "TRADER JOE'S" signs; Home 4:3 unchanged.
- F4 Home news: `site.css:1090-1091` two-column grid (1fr / 1.4fr) at >=820 only when the row has both text and photo posts; text posts stack left, photo post right (shot home-news-1280.jpg). First try nested :has() was invalid CSS and was dropped, fixed to `.nc-media .fig`.
- F5 job pages: `demo/tools/seo-pages.mjs:158-167` `.sp-phases`/`.sp-phase sp-nN` wrappers; `demo/public/css/seo-pages.css:64-74` grid. Phases 2 and 3 now side by side (job-1280.jpg); 390/768 no overflow.
- N1 `media.json` team-field-measure focal y 0.1 (line 1044): hard hat in frame in crops-careers-390.jpg, 1280 frame unchanged. N2 alts: team-field-measure line 1046, comp-mod-pizza line 780 (also in `tools/media-build.mjs`). N3 `job-anchor-bridgeville-pa-p6-1` focal x 0.2 (line 1301): "S" of SIERRA now whole on Projects card 1 (projects-1280.jpg). N4 `site.css:1141` `.tm-frame` 1:1 at >=820 (about-team-1280.jpg).
- Process note: jobs.json brand field was added by a one-off node script (Instagram sources for jobs-build are not on this machine); jobs-build does not carry the x focal for the Sierra photo, media.json is the source of truth.
- Results: `cd demo && node --test` 138/138 green. check-site 15 main pages EXIT=0 (one run); generated pages (22: /projects/*, /where-we-build/*, /brands/*) one run EXIT=0.
