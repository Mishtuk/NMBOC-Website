# Q3 build plan (boss planner, 2026-12-15)

Inputs: `docs/review/q3/inventory.md`, `docs/research/photos-q3.md`, `docs/review/q3/curate.md` (A picks, B enhance, C spread, and its Challenge). Branch `desktop-3d`. Nothing on the site was changed in this pass.
Owner rule for every item: Real-ESRGAN may only make the real photo bigger or cleaner. No outpainting, no inpainting, no fill, no face or text "repair". Crops are fine. If a result looks worse than a plain Lanczos copy, keep the original.

## Rulings on the challenge (and my own checks)
Every challenge change is accepted except one (PA head). I also made five calls of my own, each checked on disk:

1. **PA state head: no change (overrules the challenge).** I measured both photos. `job-anchor-bridgeville-pa-2-p3-3-960.webp` is 41.8 KB. Today's head, `job-anchor-bridgeville-pa-p6-1-960.webp`, is 37.5 KB. The swap would make the LCP heavier. Once S1 rotates the Sierra card on that page, the repeat goes away anyway.
2. **NJ state head.** Do not use pick 12 (the challenge agreed). The candidates come from photos that NMBOC's own Somers Point post confirms, measured at 960: p2-4 43.5 KB, p2-1 51.2 KB, then Parsippany p3-2 70.8 KB. Today's Howell p3-1 is 72.6 KB. Take the first one that passes the look check and is no heavier at every rung. Somers p2-x only after E3's watermark crop.
3. **Pick 25 (Ocean City dining room) is phase 5, slug `job-restaurant-ocean-city-nj-p5-7`, not phase 6.** `job-meta.json` gives the job's status as "In construction", and the sofa in the photo is still in plastic. Phase 6 would claim the store has opened. The cover pin on p5-3 stays: 53.6 KB vs 62.3 KB for p5-1 at 960, so the LCP gets lighter.
4. **Brick p4-1 contradiction.** Brick has only two phase-4 photos and the Home phase-4 row must stay Brick. So index:69 becomes `p4-2,p4-1` (the soft p4-1 is lazy slide 2), and national-accounts:38 drops p4-1. Its own job page keeps it. **Parsippany p4-1** stays the cover, as the job head and on wall cards. Rotated cards prefer p3-2 where the bytes allow.
5. **Duplicates the curate table missed.** On careers, the head (L11) repeats maint-cabinet-repair and maint-ceiling-lift from L60. facility-maintenance shows 6 photos twice (restroom, stair-rail, window-service, scaffold, cabinet, ceiling-lift). The maintenance family has only 8 photos (9 with pick 2) for about 30 page slots, so it gets a cap of 5 pages per photo instead of 4.
6. **Tool hazards (pre-existing, all builders must know):**
   - `media-build.mjs` rewrites `demo/data/media.json` from its own list only, which would erase every brand, job and news entry. `jobs-build.mjs` rebuilds every job webp from the originals, which would undo the Real-ESRGAN masters. `brand-photos.mjs` rebuilds the brand webps, which would undo E2's denoise. **Never re-run any of the three.** Edit `jobs.json` by hand, as was done for the Sunnyside cover.
   - In `media-upscaled.mjs`, the template string turns `\d` into `d`, so old rungs are never deleted. `fill-photos.mjs` `variants()` lists every file on disk up to `e.width`, so a stale non-enhanced 768 would keep being served. Fix in E1.

## Shared method (all items)
- **Masters.** `downloads/media/upscaled/<slug>.png`.
  - For an upscale (need above own px): Real-ESRGAN x4plus on the GPU from the original, then Lanczos down to 1600 wide.
  - For a denoise or deblock: x4plus, then Lanczos down to the photo's **current widest rung**, so the ladder and the phone bytes stay the same.
  - Then `node demo/tools/media-upscaled.mjs <slugs>`, and check that the rungs are 480/768/960(/1600) and no wider than the master.
- **Eye check.** Build a side-by-side sheet (original left, result right, 100% crop of the busiest area plus any sign letters or reflections) with `media-sheet.mjs` or a scratch sharp script into `.work/q3/sheets/`.
  - Reject on: waxy walls or floors, invented edges, letters or faces, or brick, concrete or deck texture lost against a plain Lanczos copy at the same rung (challenge gate).
- **Bytes.**
  - For every rung, record old vs new KB in the loop row.
  - A denoised rung must not be heavier: if it is, keep the old file.
  - A new 1600 rung from a real upscale is the enhancement itself. It is allowed on lazy slots only, never on an LCP image, and is counted in the loop row for the final speed A/B (vs 0220ccb).
- **Usage counts.**
  - From `demo/`: `node V:/Temp/claude-code/q3/usage.mjs`, then `quality.mjs`, after `KIT=V:/BaseWebsiteTemplate node tools/build.mjs`.
  - "Pages" means page bodies; the menu, og and hidden Projects tiles are not counted (inventory rules).
- **Every item ends with:** a build exit 0, `node --test` green (463 plus any new tests), one or more rows in `docs/review/q3/loops.md` (next free L#), and no files written under `downloads/` except masters, or under `.work/`.

## Build items (run in this order, one at a time)

### E1. Upscale the 6 photos shown larger than their pixels
- **Brief:**
  - Fix the `media-upscaled.mjs` old-rung regex (`\\d+\\.webp`) and add 768 to its non-news ladder (`[480, 640, 768, 960, 1600, 2400]`, keeping 640 for news only), so stale rungs are deleted and the 768 rung is rebuilt from the master.
  - Run x4plus and 1600 masters for: `job-anchor-bridgeville-pa-p6-2`, `-p6-3`, `-p6-4`, `-p6-5` (1125-1129 px, one Home row, do all four so the row matches), `maint-window-glass` (923 px; reject if any letter appears in the glass reflections), `cons-slab-heat-grid` (960 px, blocky; the x4 pass removes the 8 px blocks).
  - Not on this list, on purpose: restroom, scaffold and Somers p3-1 (own px already cover the need, challenge), and the four LCP heroes above 1600 px (see Dropped).
- **Accept:**
  - 6 of 6 pass the side-by-side eye check, or are left unchanged with the reason logged.
  - Each slug's widest listed rung goes from 960 or 768 to 1600, and no stale rung is left on disk.
  - The SMALL flag in `quality.mjs` drops for all 6 (11 -> at most 5 site-wide).
  - Not one of the 6 is an LCP image on any page (check `fetchpriority` in the built HTML).
  - Tests green.
- **Model:** opus. **Chrome:** false.

### E2. Denoise and deblock 9 grainy or blocky photos already on the site
- **Brief:**
  - x4plus, then a master at each photo's current widest rung, then `media-upscaled.mjs` for: `brand-dds-cheltenham-shell` (GRAIN 7.04; house-wrap print and sky are the risk areas), `brand-dds-cheltenham-floor` (4.24), `job-anchor-sunnyside-ny-p5-1` (5.1), `job-anchor-sunnyside-ny-p5-2` (5.0), `job-anchor-columbia-md-p1-4` (3.9), `job-anchor-somers-point-nj-p2-2` (3.68; do E3's watermark crop on the master first if p2-2 carries it), `comp-floor-glass` (BLOCKY 1.25), `brand-ulta-storefront` (1.20), `job-anchor-columbia-md-p2-1` (1.15, low priority).
  - Leave as they are (texture, not noise): parsippany p3-3, cons-site-gravel-facade, cons-steel-frame-corner, build-stud-walls, brand-michaels-brick, facility-nmboc-building, cons-steel-frame-two-story.
- **Accept:**
  - 9 of 9 pass the eye check and the texture gate, or are left unchanged with the reason logged.
  - The rung widths are the same set as before for each slug.
  - No rung is heavier than before (`brand-dds-cheltenham-shell-960` 246 KB should fall below 125 KB).
  - The `quality.mjs` GRAIN count among shown photos drops by at least 5 (15 -> at most 10), and BLOCKY by at least 2 (10 -> at most 8).
  - Tests green.
- **Model:** opus. **Chrome:** false.

### E3. Crop only, no AI: Somers Point phone watermark, and one news picture past saving
- **Brief:**
  - (a) At 100%, look at the bottom-left corner of every `job-anchor-somers-point-nj-*` photo (p1-1, p2-1..p2-5, p3-1). Where the "Galaxy Z Fold4" watermark shows, crop it off on the original, or on the master for p1-1. Keep the aspect as close as the crop allows. Rebuild the same rung widths at q72 with a scratch sharp script in V:/Temp/claude-code/q3/. Update `width`/`height` in media.json and leave `upscaled` as it is.
  - (b) `news-dwwobeledz` (203 px source, already x4 to 812, mostly sky, blocky): the post becomes text-only, the way the 9 graphic posts already are (find their mechanism in `news-images.mjs` / `data/news.json`). Never a stand-in picture (r9 H1). Delete its webps only if no page lists them after the build.
- **Accept:**
  - Watermark visible on 0 Somers Point photos at any rung.
  - No webp is heavier than before.
  - The news post page shows 0 images and still passes jsonld-check (no dangling image in its JSON-LD).
  - The `news-dwwobeledz` slug is on 0 pages.
  - Tests green.
- **Model:** sonnet. **Chrome:** false.

### A1. Add picks batch 1: 15 non-job photos
- **Brief:**
  - Write `demo/tools/q3-photos.mjs`, copied from the `brand-photos.mjs` pattern: one row per pick with `{slug, file, source, sourcePage, category, phase, alt, focal, crop?, master?, max?}`.
  - It upserts only its own slugs into `demo/data/media.json` and writes 480/768/960/1600 webps at q72 (sRGB, metadata stripped), never wider than the crop, `max` or the master. It never touches other entries. Run it from the repo root.
  - Rows, as in the curate.md A table with the challenge fixes:

| # | slug | change from the curate.md A table |
|---|---|---|
| 1 | cons-steel-frame-crane | none |
| 2 | maint-facade-lift | alt "Boom lift at a stone-trimmed shopping-center facade under repair"; `max: 960` if the face is recognisable at 1600 |
| 3 | build-reface-yellow-band | crop 0,0,1940,1455 |
| 4 | build-facade-wrap | crop 0,40,1800,1350 |
| 5 | cons-roofline-parapet | none |
| 6 | build-atrium-entry | add the slug to `photo-flags.json` noLead (never a hero) |
| 7 | build-entry-doors-framing | none |
| 9 | build-burlington-facade-banner | none |
| 10 | build-burlington-facade-lift | none |
| 17 | comp-village-tower | none |
| 18 | comp-strip-dusk-stone | none |
| 19 | comp-strip-green-market | none |
| 20 | comp-strip-brick-row | none |
| 21 | comp-boardwalk-front | none |
| 22 | comp-timber-restaurant | none |

  - The `source` field is the nmboc.com upload URL from the curate.md table.
  - No tenant is named in any alt.
  - Originals come from `downloads/media/q3/nmboc/`. Never read `hq-ref/` or `downloads/photos/`.
- **Accept:**
  - 15 entries in media.json, each with a source URL; media.json goes from 160 to 175 entries.
  - Every listed rung exists on disk.
  - One contact sheet of the 15 at 100% crop edges shows 0 truck or car hoods, 0 readable plates, 0 antennas, and 0 faces larger than about 15 px at the widest rung.
  - `photo-index.mjs` regenerates photos.json without errors.
  - No page shows them yet (S3 places them), so page bytes do not change.
  - A small test (or assert self-check) covers q3-photos: upsert keeps the media.json length plus N and never widens past the source.
  - Tests green.
- **Model:** sonnet. **Chrome:** false.

### A2. Add picks batch 2: 11 photos, the job and brand ones and the conditional ones
- **Brief:** Add rows to `q3-photos.mjs` (the same tool; do not re-run `brand-photos.mjs` or `jobs-build.mjs`):

| # | slug | notes |
|---|---|---|
| 8 | build-sales-floor-fixtures | Denoise master first; ship only if it passes the E2 gate. Never on the retail-build-outs head |
| 11 | job-anchor-somers-point-nj-p4-1 | Crop 420,0,2140,1441. `job` = anchor-somers-point-nj. Becomes the cover automatically (latest phase): only if its measured rungs at 480/768/960/1600 are no heavier than p3-1's (19.9/39.0/59.9/113.0 KB). Otherwise pin `"cover": "job-anchor-somers-point-nj-p3-1"` |
| 12 | job-anchor-somers-point-nj-p2-6 | Crop 380,0,2180,1441. store-names `how: "sight"` |
| 13 | brand-fivebelow-gaithersburg-grind | `category: brand`, `brand: five-below`, `finish: progress`, `job: strip-gaithersburg-md`, as the existing Five Below entries |
| 14 | brand-fivebelow-gaithersburg-polished | Same fields as #13 |
| 15 | brand-fivebelow-staten-island-shell | Crop 0,0,1440,880. `job: strip-staten-island-ny` |
| 16 | brand-starbucks-galloway-gutted | `job: pad-galloway-nj`. Put it after `-demo` in jobs.json so the demo stays the cover. Not in tour, not in the rotation pool |
| 23 | comp-sandwich-shop | `max: 960` (face on the door poster) |
| 24 | comp-corner-tower-stone | 480x640 source. x4 master only if the "YARDBIRD" letters at 100% match a plain Lanczos x2 in shape and spacing; then the ladder is capped at 960. Otherwise ship the 480 rung only |
| 25 | job-restaurant-ocean-city-nj-p5-7 | Phase 5, not 6. Alt prefix "Interior fit-out, Ocean City NJ:". Never name the cafe. Pin `"cover": "job-restaurant-ocean-city-nj-p5-3"` on the Ocean City job in jobs.json |
| 26 | build-tyvek-lift | Crop 0,0,816,612. Ladder 480/768 only |

  - In `demo/public/data/jobs.json`, append the job photos (#11, #12, #13, #14, #15, #16, #25) with their phases.
  - In `demo/data/store-names.json`, add entries for the 7 job photos (name, town, `how`: "post", or "sight" for #12 and #25).
  - Pick 4 and pick 26 must never share a page (S3 owns this).
- **Accept:**
  - 11 entries added (or 10 if #8 fails, with the reason logged); media.json 175 -> 186.
  - The Somers Point job-page head and the Ocean City job-page head both stay at their own bytes or get lighter at every rung (Ocean City 960: 62.3 -> 53.6 KB).
  - Built job pages: Somers Point shows p4-1 (or the pinned p3-1) as its head; Ocean City shows p5-3; Galloway still shows -demo.
  - The brand pages for Five Below and Starbucks list the new photos in their galleries.
  - jsonld-check exit 0.
  - Tests green.
- **Model:** opus. **Chrome:** false.

### S1. Job cards rotate their photo (the main repeat fix)
- **Brief:** In `demo/tools/fill-photos.mjs` (`jobCard()`, `jobPhotos()`), with `seo-pages.mjs` `jobCardList()` passing the page path and the slugs already on that page:
  - **Walls keep the cover:** Home, Projects, Tour, news.html.
  - **Every other card rotates.** That covers related jobs on job pages, state pages, brand pages and news posts' "See this job" cards. Each one takes its photo from the job's pool.
  - **Pool:** the cover first, then the curate.md C1 table order. It excludes noLead photos, the "show less" soft photos from curate.md B, and pick 16. A photo only joins the pool if its card-rung webps (480 and 768) are no heavier than the cover's.
  - **Assignment:** least-used pool photo first across the whole build, ties broken by a stable path hash. The result is stable from build to build.
  - **No duplicates:** a card never shows a photo already on its page.
  - **Fallback:** a pool with one photo, or one whose alternates are over 4 pages, falls back to the cover.
  - **Root-cause fix:** `jobPhotos()` skips noLead for the cover, as `seo-pages.mjs cover()` already does. This fixes the Buffalo card showing p5-1.
  - **Tests:**
    - stable per page
    - never a duplicate on a page
    - never noLead
    - the walls keep the cover
    - no rotated photo goes over 4 card pages
- **Accept:**
  - usage.mjs after build: `job-anchor-sunnyside-ny-p5-3` 17 -> <= 9, `howell-nj-p3-1` 15 -> <= 8, `parsippany-nj-p4-1` 12 -> <= 7, `somers-point-nj-p3-1` 11 -> <= 4, `bridgeville-pa-2-p4-1` 10 -> <= 7, `buffalo-ny-p5-1` 7 -> <= 2.
  - Photos on 8+ pages: 11 -> <= 7. The rest come in S2/S3.
  - 0 card images heavier than the cover they replace.
  - New tests pass, the total is 463+N green, and the card count per job page is unchanged (3).
- **Model:** sonnet. **Chrome:** false.

### S2. State page heads stop repeating a card on the same page
- **Brief:** In `seo-pages.mjs` `splitHead` (where-we-build/*), set the head photo per state:
  - **NY:** `job-anchor-sunnyside-ny-p5-7` (80.0 KB vs 92.1 KB at 960).
  - **MD:** `job-anchor-columbia-md-p1-5` (82.6 vs 141.0).
  - **NJ:** the first that passes, from Somers Point p2-4 (after E3), p2-1, Parsippany p3-2. It must be no heavier than Howell p3-1 at every rung, not a card on that page, and look right at head size. If none passes, keep the head as it is.
  - **PA:** unchanged (Sierra p6-1 37.5 KB; Bridgeville-2 p3-3 is heavier).
  - Every head keeps eager + `fetchpriority="high"`, its 4/3 frame and its sizes. A 4-entry map is enough; S1's "not on this page" exclusion must include the head.
- **Accept:**
  - On the 4 state pages: 0 photos shown twice.
  - Each LCP head image is no heavier than before at the rung the 390 and 1280 viewports pick.
  - `node demo/tools/qa/perf.mjs` (390x844 and 1280x800) LCP time no worse than the same run before the change, within 5% noise. Run both before and after, in this item.
  - 0 heads with lazy loading.
  - Tests green.
- **Model:** opus (picks the NJ head by eye). **Chrome:** true (one headless Chrome for the perf runs, closed after).

### S3. Slide sets and photo slots in demo/src/pages (all pages, one builder)
- **Brief:** Apply the curate.md C3 table with these changes:
  - **Untouched:** slide 1 and the `first` photo of every first-screen set, request-service.html, job and brand own galleries, news heroes, og images.
  - **index.html:**
    - :51 columbia-md-p1-1 -> brand-starbucks-galloway-gutted.
    - :69 -> `p4-2,p4-1`.
    - :87 -> `maint-facade-lift,maint-stair-rail,maint-window-glass`. Cabinet-repair and window-service would go over 5 pages.
    - :113 cons-framing-banner -> cons-steel-frame-crane.
  - **about.html:**
    - :22 unchanged (restroom ends at 4 pages without the curate swap).
    - :45-:50 as in curate.md: build-tyvek-lift in :50, and build-facade-wrap never on about.
  - **careers.html:**
    - :11 slide 3 maint-ceiling-lift -> cons-framing-crew, or another people-at-work photo not elsewhere on the page.
    - :58 build-display-cases -> build-entry-doors-framing.
    - :59 cons-framing-banner -> cons-steel-frame-crane.
    - :60 maint-cabinet-repair -> maint-facade-lift.
    - :159 -> `build-ceiling-work,build-atrium-entry,build-sales-floor-fixtures,build-burlington-facade-lift,build-reface-yellow-band`. Use build-lift-red-wall if #8 failed.
  - **commercial-construction.html:** :12, :25, :38 as in curate.md. Slide 1 is the LCP and stays.
  - **facility-maintenance.html:**
    - :22 -> `maint-ceiling-lift,maint-facade-lift,model:a-7,model:c-7`. Slide 1 stays.
    - :65 -> `maint-scaffold-repair,maint-cabinet-repair`.
  - **national-accounts.html:**
    - :38 -> `job-anchor-brick-nj-p5-1,job-anchor-brick-nj-p4-2`.
    - :39 and :40 as in curate.md.
  - **retail-build-outs.html:**
    - :22 unchanged (keep build-fixtures-white).
    - :40 and :41 as in curate.md. p5-2 only if E2 passed it.
  - **tour.html:**
    - :21 unchanged (no -gutted).
    - :22-:27 as in curate.md. :25 uses build-sales-floor-fixtures, or build-lift-red-wall if #8 failed.
  - The builder may make a different swap only when a count below would fail. Log each one.
- **Accept:** After build + usage.mjs (with S1 and S2 in):
  - photos on 8+ pages 11 -> <= 5 (Lake Grove exempt)
  - top photo 17 -> <= 8 pages
  - every non-cover photo <= 4 pages (maint-* <= 5)
  - photos shown twice on one page: careers 6 -> 0, facility-maintenance 6 -> <= 2 (scaffold, cabinet), every other page 0
  - distinct photos in page bodies 145 -> >= 165
  - slots held by the top 12 photos 26% -> <= 18%
  - 0 first-screen slide-1 or `first` photos changed (diff the built `fetchpriority` images before and after)
  - every new photo below the fold is `loading="lazy"`
  - shots at 390 and 1280 of index, about, careers, commercial-construction, facility-maintenance, national-accounts, retail-build-outs and tour show no empty frame and no broken image
  - tests green
- **Model:** opus. **Chrome:** true (one headless Chrome for the shots, closed after).

### T1. Alt text and captions that are wrong for the image
- **Brief:**
  - (a) Ocean City: in `demo/data/media.json`, change "Restaurant, Ocean City NJ:" to "Interior fit-out, Ocean City NJ:" on all 8 alts (COPY.md:464 job name). In `demo/data/store-names.json`, change the 8 "Restaurant fit-out" names to "Interior fit-out". JSON-LD image captions take their text from the alt, so they follow.
  - (b) Use one contact sheet with each alt printed under its photo. It covers the 26 picks, plus every photo whose slot changed in S3, plus the 42 flagged photos. Fix any alt that names the wrong thing or makes a person the subject.
  - (c) Fix the known one: brand-dds-cheltenham-shell "DDS storefront" -> "dd's DISCOUNTS storefront" (COPY.md:98). Change it in media.json and in its `brand-photos.mjs` row, so the source agrees.
  - Alts describe what is visible, plainly, without "image of", and never name a tenant as an NMBOC client except on photos of a named job. Fixed slide-set captions ("Real NMBOC job · ...") must match every slide in the set after S3.
- **Accept:**
  - `grep -r "Restaurant, Ocean City"` in demo/public and demo/data returns 0 (was 8 media.json entries + their JSON-LD captions).
  - 0 alts with the wrong brand, town or subject on the sheet.
  - Every slide set whose caption names a job holds only that job's photos.
  - jsonld-check exit 0.
  - `alt-text.test.mjs` and the full suite green.
- **Model:** sonnet. **Chrome:** false.

## Items: summary
| # | item | files | model | chrome |
|---|---|---|---|---|
| 1 | E1 upscale 6 | media-upscaled.mjs, media.json, media/*.webp | opus | false |
| 2 | E2 denoise/deblock 9 | media.json, media/*.webp | opus | false |
| 3 | E3 watermark crop + 1 news text-only | media.json, media/*.webp, news data | sonnet | false |
| 4 | A1 picks 1-15 | tools/q3-photos.mjs (new), media.json, photo-flags.json | sonnet | false |
| 5 | A2 picks 16-26 + job data | q3-photos.mjs, media.json, jobs.json, store-names.json | opus | false |
| 6 | S1 card rotation + noLead fix | fill-photos.mjs, seo-pages.mjs, tests | sonnet | false |
| 7 | S2 state heads | seo-pages.mjs | opus | true |
| 8 | S3 page slots | src/pages/*.html (8 pages) | opus | true |
| 9 | T1 alt and captions | media.json, store-names.json, brand-photos.mjs | sonnet | false |

The final checks (usage, quality, speed A/B vs 0220ccb, fresh eye) stay in the workflow's last stage. They are not a build item here.

## Owner list (only the owner can answer)
1. **Instagram and Facebook.** May an agent browse NMBOC's public Instagram grid and Facebook photos in your own signed-in Chrome, view only? About 200 older project posts (Oct 2019 to Dec 2025) are the largest untouched pool of NMBOC's own photos. They also hold more Lake Grove and maintenance photos (maintenance has only 9). Without your OK, nothing more can be sourced. Every public route by curl was blocked.
2. **Ocean City.** Is the job finished, and may the site name the restaurant? nmboc.com's own file is "landmark-cafe-completed.jpg". Until you answer, the dining room photo stays phase 5 with no name.
3. **Maintenance photos.** Does NMBOC publish any maintenance job photos (a public post you know of)? The maintenance pages reuse 9 photos across about 30 slots.

## Dropped (with why)
- **news-dy2istzfht7 sizes cap:** it already shows at about its own file width (576 css px vs its 608 px file). A cap adds code for no visible gain.
- **Changing the 4 Services menu thumbnails (curate C4):** they work as fixed labels and load only with the menu. Their overlap with page bodies drops to 1-3 pages through S3.
- **Upscaling maint-restroom-repair, maint-scaffold-repair and Somers p3-1:** own px >= need (1440 vs 1434/1408). An x4 only adds risk.
- **A rung wider than 1600 for the LCP heroes (cons-steel-frame-two-story, cons-framing-banner, maint-ceiling-lift, cons-steel-frame-lift):** it would add bytes to LCP images that passed the speed round.
- **Pick 12 as the NJ state head:** a by-sight attribution, with sun flare.
- **PA state head -> Bridgeville-2 p3-3:** 41.8 KB vs 37.5 KB, a heavier LCP (overrules the challenge).
- **Pick 16 in tour and in the Galloway rotation:** it is the same room as brand-starbucks-galloway-demo.
- **Pick 8 on the retail-build-outs head:** a soft print file, and the head is viewed near 100%.
- **Fetching the "85 public nmboc.com photos" (inventory L9):** the researcher (L61-L62) found the gallery holds 94 full files, all indexed. All 33 not-on-site photos are now on disk and judged.
- **AI fixes for the soft (blurred) job photos:** Real-ESRGAN cannot fix blur faithfully (owner rule). They stay in their own job galleries and are kept out of the rotation pools.
- **Denoising photos with real texture (6 listed in E2):** the grain is the surface, not noise.

---

# Q3 build plan, round 2 (boss planner, 2026-12-16)

Input: the fresh eye's 14 issues (loops L443-L452). I checked each one myself: pair sheet (V:/Temp/claude-code/q3/r2/pairs.jpg), bottom-strip sheet (r2/corners.jpg), face crops (r2/field-face.jpg, sunny-bottom.jpg, n911.jpg), maintenance sheet (r2/maint.jpg), audit.json stretch numbers, .work/q3/usage.json with the 6 duplicate pairs merged, and the originals in downloads/. Rows L453-L467. L451-L452 were already used by the fresh eye, so this round starts at L453.

## Rulings on the fresh eye's issues
| # | issue | ruling | why (what I saw) |
|---|---|---|---|
| 1 | 6 photos under two slugs | REAL -> R2 | pairs.jpg: all 6 pairs are pixel-for-pixel the same scene. The counter misses them: merged, lake-grove p2-1 is on 11 pages, brick p5-1 on 10, brick p4-1 on 9. |
| 2 | top repeats (sunnyside p5-3 17, howell 15, parsippany 12) | REAL -> R3 | The "more jobs" row on job pages puts howell's cover on 8 job pages, parsippany's and sunnyside's on 7 each, and somers' on 5. relatedJobs() always takes the first same-brand or same-state jobs in data order. The S1 photo rotation was reverted twice (L334). Spreading which jobs are picked needs no new photos. |
| 3 | maintenance photos repeat | REAL -> R2 | facility-maintenance shows 6 photos twice each. careers shows cabinet, stair-rail, restroom, window-glass and the ceiling-lift/sunnyside pair twice each, plus shelving/brick p4-2. The pool is 7 real maintenance photos (maint-facade-lift is on projects.html only). |
| 4 | hero repeated as the first gallery tile | REAL on brand pages -> R3. Job pages: NO CHANGE | brands/marshalls 1280 slice: the hero buffalo p4-1 comes back as the big lead tile right below it. Ross does the same with howell p3-1. Job pages use phaseGallery, the full phase record in phase order (r8 G12). The hero being in it is by design, and reordering it would break phase order. |
| 5 | "Galaxy Z Fold4" stamp on 5 more photos | REAL -> R1 | corners.jpg: stamp in full on lake-grove p2-1, build-shell-materials, build-open-shell, build-stud-walls and maint-window-glass (the whole stamp is in the file; only the page crop cuts it). |
| 6 | date stamp on cons-steel-frame-corner | REAL -> R1 | corners.jpg: red "10/28/22 12:52:20 PM EDT" across the bottom-right. |
| 7 | split heroes stretched 1.47-1.66x | REAL, deferred to owner | sizes says 45vw = 576 but cover draws ~1275 css px, so the 768 file is stretched 1.66x (NJ head somers p2-4). Fixing it with sizes alone sends the 1600 file: NJ LCP 26.5 KB -> 77.1 KB (x2.9), which breaks the speed rule. The byte-neutral route is a per-hero portrait crop through `<source media>` plus slides.js/job-slides.js changes. That is a layout and runtime item, too big for the 3-item cap. Owner list. |
| 8 | brand 598 px tiles from 480 files (1.25x) | REAL, mild, dropped this round | Correct sizes would send 768 files for every wide lazy tile, so more bytes per page (speed rule). A 1.25x stretch is soft, not pixelated. It goes with #7 on the owner list. |
| 9 | upscale damage: cabinet-repair (careers LCP), wall-finish shirt print, dy2istzfht7 halos | REAL -> R1 | upscaled-100pct.jpg confirms all 3. Both upscales were not needed: the cabinet original is 1440x1268 (downloads/media/nmboc/75ea6f52...-1-1.jpg) and wall-finish is 1920x1440. A plain resize of the original covers the careers 1280 hero at 1x. news-dy2istzfht7's original is 152x151 (x4 to 608); with the same reasoning as PE3's B&N post (203 px) it becomes text-only. |
| 10 | team-field-measure worker as subject | FALSE, dropped | field-face.jpg: the hard hat hides the face; only a beard edge shows while he looks down at the track. Not identifiable. The work (marking track) is the subject, and the alt already says so (L399). |
| 11 | 9/11 hero faces; passer-by on sunnyside p5-3 | REAL -> R1 | n911.jpg: about 10 guests' faces in profile in the bottom third. sunny-bottom.jpg: a woman in sunglasses (profile) at the bottom centre, and the fresh eye missed two men at the left edge. All are in the bottom ~25% of the frame. |
| 12 | maint-ceiling-lift is a Ross Sunnyside build-out photo filed as maintenance | REAL -> R2 | Same photo as sunnyside p3-1 (pairs.jpg). Its alt "for servicing" is false. It is the facility-maintenance LCP hero, careers head slide 3, a careers kind slide and the Facility maintenance menu thumb on 99 pages. |
| 13 | two alts for one photo | REAL -> R2 (fixed by the merge) | build-shelving-install "fixtures above shelves" vs brick p4-2 "shelf unit with folded linens": one entry left, one alt. |
| 14 | old unreferenced -1600/-960 webps | FALSE as a visitor issue, dropped | 201 tracked webps are named nowhere in the built html/json/js. No visitor loads them, so there is no harm. Many are 3D models and news files whose URLs JS builds at runtime (viewer-core srcsetOf), so a blind delete could break a runtime URL. A repo-hygiene pass for later, not Q3. |

## Build items, round 2 (run in this order, one at a time)

### R1. Crop off stamps and passers-by; rebuild 2 photos from their originals; 1 news post text-only (no AI)
- **Brief:**
  - (a) **Stamps.** Use PE3's method (L186-L189). Crop a bottom strip (or the bottom-right corner strip for the date) until the stamp is gone at 100%. Never clone, fill or inpaint. Crop the original in downloads/ if it is there, else the widest webp. Rebuild the same rungs at q72; drop the quality by at most 2 steps only where a file would come out heavier. Update width/height in media.json. Photos: job-anchor-lake-grove-ny-p2-1, build-shell-materials, build-open-shell, build-stud-walls, maint-window-glass ("Galaxy Z Fold4") and cons-steel-frame-corner (red date/time).
  - (b) **People.** On job-anchor-sunnyside-ny-p5-3, crop the bottom (and the left edge if needed) until no person's head or face is in frame. Keep the ROSS sign and the doors. On news-ddmv3wzo_ac (9/11 post hero), crop above the seated guests' and officers' heads so the building, tree and fire engine stay. If that crop leaves no sign of the event, make the post text-only the PE3(b) way instead. Rewrite its alt to what is left (the event or place leads, and it names no people who are no longer shown). Run the og images through the build.
  - (c) **Undo needless upscales.** Rebuild maint-cabinet-repair from downloads/media/nmboc/75ea6f52-ef8d-4b5d-9ca1-0ce3cb12f78f93-1-1.jpg (1440x1268) and build-wall-finish from downloads/media/nmboc/944cd9c7-15c5-4503-a977-26b38665befd-1.jpg (1920x1440) with a plain lanczos3 resize. Use rungs 480/768/960 plus the native width (1440, 1920) and no wider rung; set upscaled:false. Remove their masters from the media-upscaled.mjs list, or mark them so a rerun cannot bring the ESRGAN version back. First check the q3 copy 75ea6f52...-2.jpg (1440x1920, a different crop): use it only if it is the same photo and gives more pixels for the slot.
  - (d) **news-dy2istzfht7** (152x151 source, x4): make the post text-only through the news-images.mjs GRAPHIC mechanism, as PE3(b) did. No stand-in picture (r9 H1).
- **Accept:**
  - Stamp visible on 0 of the 6 photos at 480, 960 and the widest rung (side-by-side corner sheet at 100%).
  - 0 heads or faces in sunnyside p5-3 and the 9/11 hero, or the 9/11 post is text-only (sheet).
  - Every crop is a strip off the edge: same scene, no fill.
  - cabinet-repair and wall-finish at 100% show no painted skin and the shirt print reads "888-340-6900" undistorted (or as soft as the original, never warped). upscaled:false on both.
  - news-dy2istzfht7 is on 0 pages.
  - No rebuilt webp is heavier than before at the same rung. The careers LCP picks a file no heavier than today's maint-cabinet-repair-1600 (120,296 B) and keeps fetchpriority=high.
  - jsonld-check exit 0, build exit 0, node --test green.
- **Model:** opus (face and stamp judgement, faithful-vs-original calls). **Chrome:** false (cover frames keep their ratio; the verifier uses sheets).

### R2. One photo, one name; maintenance photos honest and once per page
- **Brief:**
  - (a) **Merge the 6 pairs.** Keep the job/brand slug (job id, specific alt): build-slatwall -> job-anchor-brick-nj-p5-1, build-shell-materials -> job-anchor-lake-grove-ny-p2-1, build-ceiling-work -> job-anchor-brick-nj-p4-1, build-shelving-install -> job-anchor-brick-nj-p4-2, build-blue-wrap -> brand-dds-cheltenham-shell. Replace every marker, partial and tool row that names a retired slug (grep demo/src, demo/tools, demo/data, demo/tests). Remove the 5 entries from media.json and their webps from public/media once the build names them nowhere. Fixed captions written on the markers (careers field strip) stay.
  - (b) **maint-ceiling-lift.** Retire it the same way. Where its slot is about build-outs, use job-anchor-sunnyside-ny-p3-1. Where it is about maintenance, use a real maint-* photo:
    - facility-maintenance hero slide 1 -> maint-window-service (lighter at every rung: 1600 151.7 vs 202.8 KB, 960 71.3 vs 90.7, 768 45.9 vs 56.2, 480 23.2 vs 26.3).
    - Services menu thumb for Facility maintenance (src/partials/header.html) -> maint-facade-lift-480 (24.6 vs 26.3 KB). It is on 1 page today.
    - Fix its media-build.mjs row.
  - (c) **No photo twice on one page,** counting the merged slugs: careers, facility-maintenance, about.
    - facility-maintenance has 7 real maintenance photos for 13 slots. Show each once: the hero keeps 3 photos plus its 2 models, and the 3 service cards and the bottom figure become single photos (a one-slug [[photo]] or a 1-slide set), so all 7 maint-* photos appear once each.
    - careers: the "People at work" set (:159) and the maintenance kind set (:60) must not repeat anything shown elsewhere on careers. Fill the freed slots from build-/cons-/comp- photos that are native (not upscaled), have no face as subject, no plate and no overlay, and are on <= 3 pages today. Log each pick.
  - (d) The LCP rule: every page's first-screen photo keeps fetchpriority=high and a file no heavier than today's at each rung (diff the built fetchpriority images before and after).
- **Accept:**
  - grep for the 6 retired slugs in demo/src, demo/tools, demo/data and the built demo/public returns 0. media.json drops 185 -> 179 entries. dHash (V:/Temp/claude-code/q3/fresh-dups.mjs) finds 0 placed pairs.
  - Photos shown twice on one page (merged identity, og excluded): careers 0, facility-maintenance 0, about 0.
  - Every maint-* photo is on <= 5 pages (menu excluded). No maintenance slot shows a build-out photo.
  - LCP files at every rung no heavier on facility-maintenance and careers.
  - New below-fold photos are lazy.
  - Shots at 390 and 1280 of careers, facility-maintenance, about, index and tour, plus the open Services menu, show no empty frame and no broken image.
  - jsonld-check 0, alt-text test and the full suite green.
- **Model:** opus. **Chrome:** true (one headless Chrome for the shots, closed after).

### R3. Spread the "more jobs" row; brand galleries do not lead with the hero photo
- **Brief:**
  - (a) In demo/tools/seo-pages.mjs, keep relatedJobs()'s order of preference (same brand, then state, then stage, then the rest). Within each tier, prefer the job picked least so far: count picks across the job pages in a fixed order, so the build stays deterministic. Smallest change: an optional counts map passed in by the caller that builds the job pages. Keep "never itself, no duplicates, 1-3 jobs".
  - (b) renderBrandPage: if the gallery's first photo is the hero's slide-1 photo, lead with the next photo of that job and put the hero photo second. Every photo stays in the gallery, so the viewer still opens all of them. Job pages (phaseGallery) are unchanged.
  - Extend seo.test's related-jobs test: no job is in more than 4 related rows, and the brand gallery lead is never the hero slide-1 photo.
- **Accept:**
  - Related-row picks per job: max 8 -> <= 4.
  - Pages per photo with merged slugs (after R2): sunnyside p5-3 17 -> <= 14, howell p3-1 15 -> <= 11, parsippany p4-1 12 -> <= 9, and no other photo goes above 10.
  - On all 8 brand pages, the lead tile differs from the hero slide 1.
  - Unique image bytes per job page at 390 and 1280 no worse than before by more than 5% (covers differ in weight; log per page).
  - Shots of brands/marshalls, brands/ross-dress-for-less and 2 job pages at 390 and 1280 show no broken image.
  - Tests green.
- **Model:** sonnet. **Chrome:** true (one headless Chrome, closed after).

## Items, round 2: summary
| # | item | files | model | chrome |
|---|---|---|---|---|
| 1 | R1 stamps, people crops, 2 de-upscales, 1 text-only post | media.json, media/*.webp, media-upscaled.mjs, news-images.mjs, news.json | opus | false |
| 2 | R2 merge 6 duplicate slugs, maintenance honest, once per page | media.json, media-build.mjs, src/pages (careers, facility-maintenance, about, index, tour), src/partials/header.html, tests | opus | true |
| 3 | R3 related-jobs spread + brand gallery lead | seo-pages.mjs, seo.test.mjs | sonnet | true |

## Owner list, round 2 additions
4. **Sharper split heroes (speed trade).** On wide screens the job, brand and state heroes draw a landscape photo about 1,275 px wide from a 768 file (up to 1.66x stretched; worst is the New Jersey page). Option A: send the bigger file (NJ hero 26.5 KB -> 77 KB, about x2.9, on the first-screen image). Option B: no extra bytes, a portrait crop made for that frame on wide screens only, which is a page-code change for its own round. Which do you want, or leave as is?

## Dropped, round 2 (with why)
- **team-field-measure (issue 10):** the hard hat hides the face; not identifiable (r2/field-face.jpg).
- **Job pages repeating the hero in the gallery (part of issue 4):** the job gallery is the full phase record in phase order (r8 G12).
- **Brand tile sizes (issue 8) and split-hero sizes (issue 7):** both cost bytes per page against the speed rule. On the owner list (item 4).
- **Deleting the 201 unreferenced webps (issue 14):** no visitor impact. Runtime-built model and news URLs make a blind delete risky. Leave it to a hygiene pass.
