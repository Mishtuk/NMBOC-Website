# Art direction, refine round 1, review 2 (Loop 10)

Review only, nothing fixed. Bar: 5.0, flagship tier (nothing to change before a paying client). Shots: `.work/shots/loop10/`
from `node demo/tools/qa/shots.mjs` (true 390 and 1280 via CDP): all 14 pages x 1280-light, 390-light, 1280-dark,
390-dark (Harbor Navy), plus a Work Olive spot-check in `.work/shots/loop10/olive/` (Home, Request service, Tour, Projects,
National accounts at 1280-light and 390-dark). Shot scale: 1280 chunks are 0.55, 390 chunks 0.8; chunk height 2000 / 1500
CSS px. **Every y below is the page y in CSS px** (chunk x chunk height + shot y / scale).

Floor (probe on all 56 + 10 loads): no horizontal scroll at 390 or 1280, no visible control under 44 px (only the hidden
honeypot `input.hp`), no heading starting with "The" + a word, console clean on every load. `node --test` 93/93.

## Scores

| Page | Score | Holding it back |
|---|---|---|
| Home | 4.4 | 390: the part of the stage seen in the first screen is empty sky; logo wall boxes + orphan row |
| Retail build-outs | 4.4 | head slideshow opens on its dullest photo; 390 ledger hole |
| Commercial construction | 4.3 | no photos after the head; the page is text for ~2,000 px |
| Facility maintenance | 4.6 | same caption x3; same 7-photo bank in all three slots |
| National accounts | 4.3 | no photograph on the page; tiny seal logos |
| Virtual tour | 4.4 | opens on phase 1 (bare pad from above), the plainest frame of the centrepiece |
| Projects | 4.3 | "4 See in 3D" reads as a count; near-duplicate storefronts in the first 8 |
| Request service | 4.7 | one odd hint line |
| Request a bid | 4.6 | small head scene |
| About | 4.4 | statement leaves the right half empty; no photo until y 3,030 |
| Careers | 4.3 | type-only first screen at 1280; source-note lede |
| About this concept | 4.3 | "at a glance" (owner-banned phrase); 16 identical rows |
| Privacy note | 4.7 | none big |
| 404 | 4.6 | none big |
| **Overall** | **4.4** | up from 4.0: no Blockers left; what remains is photography gaps on 4 pages, the 3D first frame on phones and the Tour, and a few copy lines |

Role-file items: (1) national-contractor look, not a template: 4.4 (Construction, National accounts, Careers and About lean
on type where a photo would carry them). (2) main action one tap away: 4.8 (header pair, 65 px phone header, action bar,
call blocks). (3) 3D tour as centrepiece, works at 390: 4.2 (whole store fits now, but Home 390 shows sky in the first
screen and the Tour opens on its plainest phase). (4) kit floor: 4.9 (all probes pass; one owner-banned phrase).

## Review 1 fixes: did they hold?

| r1-1 | Status | Seen in |
|---|---|---|
| 1 390 sticky header | Held (logo, Colors, Menu on one 64 px row; util row scrolls away) | every `*-390-*-0.jpg` |
| 2 Projects duplicate | Held (no repeated file); near-duplicates remain, see N2 | proj-1280-light-0 |
| 3 Careers ledger | Held (4 facts on one line) | careers-1280-light-0 y 430 |
| 4 About facts | Held (all three Barlow accent) | about-1280-light-0 y 850 |
| 5 About where-grid | Held (map and photo tops and bottoms align) | about-1280-light-1 y 3030 |
| 6 FM head | Held (call block framed right; photo at y 680, above the fold) | fm-1280-light-0 |
| 7 390 camera fit | Partly: the whole store fits, but on Home the strip seen in the first screen is empty sky (S1) | home-390-*-0 |
| 8 Projects hint | Held (hover sentence is `(hover: hover)` only; headless reports hover, so it shows in the 390 shot) | proj-390-light-0 |
| 9 Privacy line | Held | priv-1280-light-0 y 1400 |
| 10 Logo weights | Partly: area sizing works; the 5 outline masks still read as boxed tiles, seals still small (S8) | home-1280-light-1 |
| 11 Build-out phase gap | Held | rbo-1280-light-0 y 1670 |
| 12 Tour pi-list | Held (no empty second line) | tour-1280-light-0 y 1600 |
| 13 Gallery captions | Held (even rows); "Finished store" x13 is plain but fine | proj-1280-light-0 |
| 14 Build-outs closer pair | Held | rbo-1280-light-1 y 2440 |
| 15 Careers apply grid | Held (sticky verified in Loop 6; full-page shot cannot show it) | careers-1280-light-0/1 |
| 16 Closer vs footer | Held (footer a step darker, rule between) | all |
| 17 Home ledger | Held | home-1280-light-1 y 2240 |
| 18 Palette grid | Held (5 x 2) | feat-1280-light-0 y 680 |
| 19 Bid progress | Held ("Size", "Timing") | rab-1280-light-0 y 590 |
| 20 3-up arrows | Adapted by Loop 7 (opacity .75 at rest for 3:1); accepted | fm-1280-light-1 |
| 21 Logo on non-blue sets | Held (Olive: logo in `--text`) | olive/home-1280-light-0 |

## Findings (ranked)

No Blockers.

### Should

| ID | Page | Shot · y | What is wrong | Exact fix |
|---|---|---|---|---|
| S1 | Home (also Tour) 390, light + dark | home-390-light-0 / home-390-dark-0 · y 650-790 | The only slice of the stage above the fold (650 to the action bar at 788) is empty sky; fit-by-width backed the camera off and the store sits in the lower half of the 4:5 frame. In dark it is a blank navy box. | `demo/public/js/tour/stage.js` `orbitPose()`, narrow branch: add a knob `NARROW.fitTilt = 0.22` and after the `fitW` radius line `if (cf.fitW) s.phi = Math.max(0.7, s.phi - NARROW.fitTilt);` (camera higher, looking down: roof and lot fill the top instead of sky). Re-shoot Home and Tour at 390 for all 3 buildings; tune the knob, not the formula. |
| S2 | Virtual tour, 1280 + 390 | tour-1280-light-0 · y 400-1050; tour-390-light-0 · y 450-890 | The centrepiece opens on phase 1: neighbours' roofs and a bare pad seen from above. It reads as an aerial diagram; Home opens on the finished store and looks far better. | `demo/public/js/tour-page.js:106`: `phase: phaseFromQuery(location.search) ?? 6`. "Play all phases" still runs 1 to 7; `?phase=N` still wins. |
| S3 | Commercial construction, all widths | gu-1280-light-0 · y 900-2000, gu-1280-light-1 | The only service page with no photos after the head: spine, list and quote are type only for ~2,000 px, though 10 `cons-*` photos exist. | `demo/src/pages/commercial-construction.html`: after the spine section insert `<section class="sec tint">` with h2 "Construction photos" and `<div class="photo3">` holding three `[[slides ... ratio=4/3 caption=auto sizes="(min-width: 820px) 22vw, 100vw"]]` built from the `cons-*` slugs (e.g. steel-frame-two-story / framing-crew / roof-parapet first), then `<a class="arrow-link" href="/projects.html?type=construction">All construction photos</a>`; change "What you can expect" from `sec tint` to `sec` so the bands keep alternating. |
| S4 | Projects, all widths | proj-1280-light-0 · y 1550-1830; proj-390-dark-1 · y 1770-2400 | Recent-work links read "4 See in 3D", "1 See in 3D": a bare numeral looks like a count of something. | `demo/src/pages/projects.html` lines 43-46: link text `Phase <span class="numeral" aria-hidden="true">4</span> in 3D` (keep the aria-label); in site.css `.phase-tag .numeral { font-size: 1.25rem; }` so it sits in the line. |
| S5 | Careers, 1280 | careers-1280-light-0 · y 150-470 | First screen is h1, a 2-line lede and the ledger in the left 45 %; the right half is empty and the first person appears at y 1,820. A hiring page should open on the crew. | `careers.html` head: at >=1100 `.careers .head { display: grid; grid-template-columns: minmax(0,3fr) minmax(0,2fr); column-gap: var(--s-6); align-items: start; }` with a framed (crop-mark `.frame`, 4/3) team photo in the right column, a `team-*` photo not used in Home's careers teaser or the apply slideshow; below 1100 it follows the ledger (or is hidden under 820). |
| S6 | Careers | careers-1280-light-0 · y 675 | "Roles from our job links page." reads like a source note, not copy (role item 4). | `demo/src/pages/careers.html:22`: "Field and office roles open now." |
| S7 | About this concept | feat-1280-light-0 · y 1455 | "Shows the whole build-and-maintain story at a glance." uses a phrase the owner asked not to use (CONTEXT, 2026-11-24). | `demo/src/pages/features.html:25`: "Shows the whole build-and-maintain story in one place." |
| S8 | Home + National accounts, all palettes | home-1280-light-1 · y 3330-3890; home-390-light-3; olive/home-390-dark-3 | (a) The 5 outline masks (Advance Auto Parts, Harbor Freight, HomeSense, Paramount, wilder) still draw their background box, so they read as placeholder tiles among bare wordmarks. (b) Chipotle and Starbucks seals are ~30 px across, half the weight of the rest (also the NA row, y 578). (c) 1280: 27 logos in 6 columns leave 3 orphans on row 5. | (a) `brand-masks.mjs` OUTLINE set: drop the outer rectangle, keep the lettering. (b) site.css:296: give round logos a boost, e.g. `--boost: 1.3` on items with `--ar` under 1.1 and multiply the `.logos span` height and width by `var(--boost, 1)`. (c) site.css:298 at >=1100: `.logos { grid-template-columns: repeat(9, minmax(0,1fr)); }` (3 rows of 9). |
| S9 | Retail build-outs, all widths | rbo-1280-light-0 · y 245-600; rbo-390-light-0 · y 625-890 | The head slideshow opens on `build-closing-in`: a dim, empty shell floor with a lift. It is the weakest first image of the four service pages. | `demo/src/pages/retail-build-outs.html:22`: reorder the slugs so `build-display-cases` (or `build-fixtures-white`) is first; keep `build-closing-in` later in the set. Check the still caption still matches the phase (caption=auto). |
| S10 | About, 1280 | about-1280-light-0 · y 560-760 | The statement is 30ch at step-2, so under a full-width band it fills the left 45 % and the right is empty; with no photo until y 3,030 the top half of the page is all type. | site.css:702: add `@media (min-width: 1100px) { .statement { font-size: var(--step-3); max-width: 34ch; } }`. |
| S11 | National accounts, all widths | na-1280-light-0 (whole page) | The page aimed at procurement has no photograph: logos, ruled lists and a dark closer. It reads as a document next to the other service pages. | `national-accounts.html`, "Rollouts across many stores" row: add a framed 16:9 photo (crop marks, caption "Strip-center store · finished") under the two lines, `max-width: 62ch`, a finished-storefront photo not in Projects' first row or Home's panel. |

### Nice

| ID | Page | Shot · y | What is wrong | Exact fix |
|---|---|---|---|---|
| N1 | Facility maintenance | fm-1280-light-1 · y 2860 | All three slot captions say "PHASE 7 · ONGOING CARE 24/7", and the three slots share one 7-photo bank in rotated order. | `facility-maintenance.html:63-65`: `caption=auto` (as on Build-outs), and give each slot its own 2-3 photos plus new ones (Loop 17 bank work). |
| N2 | Projects | proj-1280-light-0 · y 640-1290 | Burlington storefront twice in the first 8 (card 2 job cover, card 7 loose), Sierra twice in 16; Cheektowaga's job cover is a vanity close-up. | `fill-photos.mjs` `renderGallery`: in the first 16, skip a loose photo whose store/brand matches a job card already shown (push it later); set a wider storefront as Cheektowaga's cover in `jobs.json`. |
| N3 | Projects | proj-1280-light-0 · y 1480 | "Brand names and street addresses are left out." reads like a policy note, right under photos that show brand names. | `projects.html:41`: "A few recent jobs from our Instagram posts." |
| N4 | Request service | rs-1280-light-1 · y 3020 | Hint "So nothing gets entered twice" under Work order number is cryptic. | `request-service.html:117`: "We'll match it to your system." |
| N5 | About this concept, 1280 | feat-1280-light-0..2 · y 1300-5300 | 16 identical rows, ~4,000 px, right 30 % empty. | At >=1100 lay `.features` out as 2 columns (`grid-template-columns: repeat(2, minmax(0,1fr)); column-gap: var(--s-6)`), each item h3 over its dl. |
| N6 | Careers | careers-1280-light-0 · y 920-1290 | Ten filled navy "Apply" buttons stacked compete with the header's primary. | Role-row Apply to `.btn.btn-2` (outlined); keep the filled button for "Send application". |
| N7 | Request a bid, 1280 | rab-1280-light-0 · y 245-430 | Drawing-sheet scene is 16rem in a 2fr column; it floats top-right with empty space under it. | site.css:775: `.bid .head-split .scene { max-width: 24rem; }`. |
| N8 | Retail build-outs, 390 | rbo-390-light-0 · y 450-600 | 3-fact head ledger in 2 columns leaves a hole after "Standards". | Under 820: `.rbo .head-ledger dl > div:last-child:nth-child(odd) { grid-column: 1 / -1; }`. |
| N9 | Virtual tour | tour-1280-light-0 · y 760-980 | Phase 1 ("Site and demolition") panel photo is a "Coming soon" storefront (Columbia MD). | Retag that photo's phase in `jobs.json` (5 or 6) so phase 1 falls back to the `cons-site-*` photos. |
| N10 | Home, 390 | home-390-light-2/3 · y 4300-4810 | Four facts stacked one per row make a ~450 px band. | Under 640: `.facts-band .facts { grid-template-columns: 1fr 1fr; }`. |

## Not findings (checked)
Dark (Harbor Navy) and Olive recolour cleanly: model, slideshow bars, band buttons, masks, logo. Request service at 390
keeps h1, 911 line and call button above the fold. Home hero to emergency line above the fold at 390. FM head now has a
photo in the first screen. Closers differ between nav neighbours. No text on the canvas; no text over photos without a panel.
