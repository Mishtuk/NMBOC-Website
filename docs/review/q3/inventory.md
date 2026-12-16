# Image inventory (Q3, 2026-12-15)

Read-only inventory for the image-variety task. Nothing on the site was changed. Scripts: `V:/Temp/claude-code/q3/` (`usage.mjs`, `pool.mjs`, `quality.mjs`, `assemble.mjs`; helpers `lib-html.mjs`, `sizes.mjs`; run in that order from `demo/`). Raw outputs: `.work/q3/` (`usage.json`, `pool.json`, `quality.json`, `sheets/`).

## Headline

- 100 built pages read; 60 of them show at least one site photo in the body.
- 145 different photos fill 509 page-photo slots (a photo counted once per page; menu, share image and hidden Projects tiles not counted). The 12 most repeated photos hold 131 slots (26%); the 40 most repeated hold 274 (54%). 11 photos are on 8 or more pages; 46 on 4 or more; 26 on one page only.
- The Services menu shows the same 4 photos on every page (own line below): build-display-cases, cons-steel-frame-lift, maint-ceiling-lift, comp-burlington. They also appear in page bodies (4 to 5 pages each).
- The repeats are job cover photos (one per job, used by Home, Projects, news, brand, state, tour and job pages) plus a few slideshow photos; the 3D still model-a-6 is a section figure on 11 job pages (not a photo, excluded from counts).
- Pool on disk: 160 photos on the site (15 not on any page body: 6 only in the hidden Projects grid, 9 news graphics deliberately without a picture); 50 original files in downloads/media not on the site yet; 85 more public nmboc.com photos are listed in index.json but not downloaded (candidates, one request per 10 s).
- Quality: 160 photos scored. 11 have a widest file under 75% of the largest size the page asks for (sizes attribute at 1280 x2 and 390 x3), 14 are soft, 15 grainy, 10 blocky; 42 flagged photos that are shown somewhere. Sheets: flagged-01.jpg, flagged-02.jpg, flagged-03.jpg.

## How the numbers were made (limits)

- Usage is read from the built HTML (`<img>` inside `<picture>`, including slides 2+ that sit in `<template>` and load when the slideshow runs on its own). Roles: hero (fetchpriority high), eager (not lazy), slide-1 / slide-n, card (job and news cards), gallery (Projects grid; tiles with `hidden` need a click and are counted as hidden), section (other figures), menu, footer (none found), og (the 1200x630 share crop is traced to its source photo through `tools/og-images.mjs ogPlan`).
- JS-filled without a click: only the tour page panel. Default view = Anchor store, phase 6: `tourPhotos(index,'A',6)` from `viewer-core.js` (spread across jobs, cap 8) = job-anchor-bridgeville-pa-p6-1, job-anchor-montgomery-village-md-p6-1, job-anchor-cheektowaga-ny-p6-3, job-anchor-bridgeville-pa-p6-2, job-anchor-montgomery-village-md-p6-2, job-anchor-cheektowaga-ny-p6-1, job-anchor-bridgeville-pa-p6-3, job-anchor-montgomery-village-md-p6-3. Counted as role runtime-tour on tour.html. Not counted (need a click or hover): photo viewer, brand viewer (`brand-viewer.js`), Projects hover cycles, other tour buildings and phases.
- "Need" = the `sizes` attribute resolved at 1280 px x 2 DPR and at 390 px x 3 DPR (clamp, vw, px, rem handled), largest over all places the photo is shown. It is an estimate from the markup, not a layout measurement; the older Chrome measurement from `.work/upscale/audit.json` is shown beside it as "old Chrome need". Menu thumbnails are taken as 276 css px (40 rem panel, two columns).
- Own px = the photo's own pixels: media.json width, or for Real-ESRGAN masters the size of the input in downloads/media/upscaled/in*. Widest webp = the widest file the pages may list (never wider than the master, as fill-photos does); stale wider copies on disk are ignored.
- Scores are on the 960 webp (widest usable webp when the photo is narrower than 960): Laplacian variance (sharpness), Immerkaer noise sigma, 8 px block ratio. Thresholds are relative (10th / 90th percentile of this site) so they rank, they do not prove a defect: always check the 100% crop on the flagged sheets.
- Unused originals: matched to the site by file name, source URL or a 9x8 dHash of the picture (distance <= 8) against the site webps; a "near" note means distance 9 to 14, look before using. downloads/media/hq-ref and downloads/photos were not read. Files in `upscaled/in*`, `raw*` are work copies and left out.

## 1. Usage

Pages read: 100 (top 16, brands 8, news 55, projects 17, where-we-build 4). Photo slugs shown on at least one page: 151 (not photos, left out: model-a-7, model-c-7, model-a-6, model-b-6, model-g-6, model-f-6, model-e-6, model-c-6, model-b-4, model-a-1, model-b-1, model-c-1, model-a-3). JS-filled without a click: tour.html default view (Anchor store, phase 6) = 8 photos from viewer-core tourPhotos: job-anchor-bridgeville-pa-p6-1, job-anchor-montgomery-village-md-p6-1, job-anchor-cheektowaga-ny-p6-3, job-anchor-bridgeville-pa-p6-2, job-anchor-montgomery-village-md-p6-2, job-anchor-cheektowaga-ny-p6-1, job-anchor-bridgeville-pa-p6-3, job-anchor-montgomery-village-md-p6-3.

### Services menu thumbnails (header partial, on every page, seen only when the menu opens)
| slug | pages with the menu | also shown on page body of |
|---|---|---|
| maint-ceiling-lift | 99 | 4 pages |
| build-display-cases | 99 | 3 pages |
| comp-burlington | 99 | 3 pages |
| cons-steel-frame-lift | 99 | 3 pages |

### Top 40 repeats (page bodies, menu and og excluded; hidden gallery tiles excluded)
| # | slug | pages | og | roles |
|---|---|---|---|---|
| 1 | job-anchor-sunnyside-ny-p5-3 | 17 | 1 | slide-n 2, section 2, card 13, og 1, hero 3 |
| 2 | job-anchor-howell-nj-p3-1 | 15 | 0 | hero 3, section 2, card 13 |
| 3 | job-anchor-parsippany-nj-p4-1 | 12 | 0 | slide-n 2, section 2, card 10, hero 1 |
| 4 | job-anchor-bridgeville-pa-p6-1 | 11 | 1 | hero 4, section 2, card 8, og 1, slide-1 1, runtime-tour 1 |
| 5 | job-anchor-montgomery-village-md-p6-1 | 11 | 2 | slide-n 4, section 2, card 6, og 2, hero 2, runtime-tour 1 |
| 6 | job-anchor-somers-point-nj-p3-1 | 11 | 0 | slide-n 2, section 2, card 9, hero 1 |
| 7 | job-anchor-bridgeville-pa-2-p4-1 | 10 | 0 | hero 2, section 2, card 7, slide-n 2 |
| 8 | job-anchor-columbia-md-p3-1 | 10 | 0 | hero 4, section 2, card 7 |
| 9 | brand-fivebelow-gaithersburg-wall | 9 | 1 | slide-n 4, section 2, card 5, og 1, hero 1 |
| 10 | job-anchor-cheektowaga-ny-p6-3 | 9 | 1 | slide-n 4, section 2, card 5, og 1, hero 1, runtime-tour 1 |
| 11 | job-anchor-lake-grove-ny-p2-1 | 9 | 2 | slide-n 2, section 2, card 7, og 2, hero 2 |
| 12 | brand-fivebelow-staten-island-front | 7 | 2 | slide-n 2, og 2, hero 3, section 2, card 3 |
| 13 | job-anchor-brick-nj-p5-1 | 7 | 0 | slide-n 2, section 2, slide-1 1, card 4, hero 1 |
| 14 | job-anchor-bridgeville-pa-p6-2 | 7 | 0 | slide-n 4, section 2, slide-1 1, card 1, gallery 1, runtime-tour 1 |
| 15 | job-anchor-buffalo-ny-p5-1 | 7 | 0 | section 2, card 5 |
| 16 | brand-dds-cheltenham-floor | 6 | 0 | hero 2, section 2, card 4, slide-n 1 |
| 17 | job-anchor-buffalo-ny-p4-1 | 6 | 3 | og 3, hero 3, section 2, card 1, gallery 1, slide-n 1 |
| 18 | job-anchor-howell-nj-p2-1 | 6 | 4 | og 4, section 2, slide-1 1, hero 1, card 1, slide-n 1, gallery 1 |
| 19 | job-anchor-montgomery-village-md-p6-2 | 6 | 0 | section 2, card 1, slide-n 2, gallery 1, slide-1 1, runtime-tour 1 |
| 20 | maint-restroom-repair | 6 | 0 | slide-n 7, section 1 |
| 21 | brand-starbucks-galloway-demo | 5 | 2 | slide-n 1, og 2, hero 2, section 2, card 2 |
| 22 | job-anchor-brick-nj-p4-1 | 5 | 2 | section 2, slide-1 1, slide-n 2, og 2, hero 1 |
| 23 | job-anchor-bridgeville-pa-2-p1-1 | 5 | 3 | og 3, section 2, card 2, hero 1 |
| 24 | job-anchor-bridgeville-pa-p5-1 | 5 | 4 | og 4, section 2, card 2, hero 1 |
| 25 | job-anchor-bridgeville-pa-p6-3 | 5 | 0 | slide-n 5, section 2, runtime-tour 1 |
| 26 | job-anchor-columbia-md-p1-1 | 5 | 3 | slide-n 5, og 3, section 2 |
| 27 | job-anchor-columbia-md-p1-2 | 5 | 1 | slide-n 2, section 2, card 2, og 1, hero 1 |
| 28 | job-anchor-parsippany-nj-p2-1 | 5 | 2 | section 2, card 2, og 2, hero 1, slide-n 1 |
| 29 | job-anchor-sunnyside-ny-p1-1 | 5 | 3 | section 2, card 2, og 3, hero 1 |
| 30 | job-anchor-sunnyside-ny-p5-1 | 5 | 0 | section 2, card 1, slide-n 1, gallery 1, slide-1 1 |
| 31 | maint-cabinet-repair | 5 | 0 | slide-n 5, hero 1, slide-1 1 |
| 32 | maint-window-service | 5 | 0 | slide-n 5, section 1 |
| 33 | cons-framing-banner | 4 | 0 | slide-n 3, slide-1 1, section 1 |
| 34 | cons-site-wood-frame | 4 | 0 | slide-n 3, slide-1 1 |
| 35 | job-anchor-brick-nj-p4-2 | 4 | 0 | section 2, slide-n 3 |
| 36 | job-anchor-bridgeville-pa-2-p4-2 | 4 | 0 | slide-n 3, section 2, gallery 1 |
| 37 | job-anchor-cheektowaga-ny-p6-1 | 4 | 1 | slide-n 3, section 2, og 1, hero 1, runtime-tour 1 |
| 38 | job-anchor-columbia-md-p2-1 | 4 | 0 | slide-n 3, section 2, gallery 1 |
| 39 | job-anchor-montgomery-village-md-p6-3 | 4 | 0 | section 2, slide-n 3, runtime-tour 1 |
| 40 | job-anchor-parsippany-nj-p3-1 | 4 | 0 | section 2, slide-1 1, slide-n 1, gallery 1 |

Spread of page counts per photo: 1 pages: 26 photos; 16+ pages: 1 photos; 8-15 pages: 10 photos; 4-7 pages: 35 photos; 2-3 pages: 73 photos; 0 (menu/og/hidden only) pages: 6 photos.

### Per page: photos that also appear on 6+ other pages (n = pages the photo is on)
| page | photos shown | repeats (slug n) |
|---|---|---|
| about.html | 27 | job-anchor-montgomery-village-md-p6-1 11; brand-fivebelow-gaithersburg-wall 9; brand-fivebelow-staten-island-front 7 |
| brands/burlington.html | 14 | job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10 |
| brands/five-below.html | 4 | brand-fivebelow-gaithersburg-wall 9; brand-fivebelow-staten-island-front 7 |
| brands/homegoods.html | 10 | job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-brick-nj-p5-1 7 |
| brands/marshalls.html | 11 | job-anchor-cheektowaga-ny-p6-3 9; job-anchor-buffalo-ny-p5-1 7 |
| brands/ross-dress-for-less.html | 31 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11; job-anchor-lake-grove-ny-p2-1 9 |
| brands/sierra.html | 6 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-p6-2 7 |
| index.html | 41 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-bridgeville-pa-p6-1 11; job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-bridgeville-pa-p6-2 7 |
| national-accounts.html | 12 | brand-fivebelow-gaithersburg-wall 9; job-anchor-cheektowaga-ny-p6-3 9; brand-fivebelow-staten-island-front 7; job-anchor-brick-nj-p5-1 7 |
| news.html | 12 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-bridgeville-pa-p6-1 11; job-anchor-montgomery-village-md-p6-1 11 |
| news/burlington-project-in-columbia-md.html | 2 | job-anchor-columbia-md-p3-1 10 |
| news/burlington-store-complete-in-montgomery-village-md.html | 2 | job-anchor-montgomery-village-md-p6-1 11 |
| news/finished-marshalls-store-in-cheektowaga-ny.html | 2 | job-anchor-cheektowaga-ny-p6-3 9 |
| news/homegoods-project-in-bridgeville-pa.html | 2 | job-anchor-bridgeville-pa-2-p4-1 10 |
| news/homegoods-project-kicks-off-in-brick-nj.html | 2 | job-anchor-brick-nj-p5-1 7 |
| news/marshalls-project-in-buffalo-ny.html | 2 | job-anchor-buffalo-ny-p5-1 7 |
| news/new-ross-store-opens-in-lake-grove-ny.html | 1 | job-anchor-lake-grove-ny-p2-1 9 |
| news/ross-project-in-howell-nj.html | 2 | job-anchor-howell-nj-p3-1 15 |
| news/ross-project-in-lake-grove-ny.html | 1 | job-anchor-lake-grove-ny-p2-1 9 |
| news/ross-project-in-parsippany-nj.html | 2 | job-anchor-parsippany-nj-p4-1 12 |
| news/ross-project-in-somers-point-nj-may-27-2026.html | 2 | job-anchor-somers-point-nj-p3-1 11 |
| news/ross-project-in-somers-point-nj-may-8-2026.html | 2 | job-anchor-somers-point-nj-p3-1 11 |
| news/ross-project-in-sunnyside-ny-jun-2026.html | 2 | job-anchor-sunnyside-ny-p5-3 17 |
| news/ross-project-in-sunnyside-ny-sep-2026.html | 2 | job-anchor-sunnyside-ny-p5-3 17 |
| news/sierra-in-bridgeville-pa-is-open.html | 2 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-p6-2 7 |
| news/sierra-project-in-bridgeville-pa.html | 2 | job-anchor-bridgeville-pa-p6-1 11 |
| projects.html | 25 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-bridgeville-pa-p6-1 11; job-anchor-montgomery-village-md-p6-1 11; job-anchor-somers-point-nj-p3-1 11; job-anchor-columbia-md-p3-1 10; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-cheektowaga-ny-p6-3 9; job-anchor-lake-grove-ny-p2-1 9; brand-fivebelow-gaithersburg-wall 9; job-anchor-buffalo-ny-p5-1 7; job-anchor-brick-nj-p5-1 7; brand-fivebelow-staten-island-front 7; job-anchor-bridgeville-pa-p6-2 7 |
| projects/burlington-columbia-md.html | 10 | job-anchor-howell-nj-p3-1 15; job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; brand-fivebelow-gaithersburg-wall 9 |
| projects/burlington-montgomery-village-md.html | 9 | job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; brand-fivebelow-gaithersburg-wall 9; job-anchor-cheektowaga-ny-p6-3 9 |
| projects/dds-discounts-cheltenham-pa.html | 5 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-columbia-md-p3-1 10 |
| projects/five-below-gaithersburg-md.html | 5 | job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; brand-fivebelow-gaithersburg-wall 9; brand-fivebelow-staten-island-front 7 |
| projects/five-below-staten-island-ny.html | 5 | job-anchor-sunnyside-ny-p5-3 17; brand-fivebelow-gaithersburg-wall 9; brand-fivebelow-staten-island-front 7; job-anchor-buffalo-ny-p5-1 7 |
| projects/homegoods-brick-nj.html | 6 | job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-brick-nj-p5-1 7 |
| projects/homegoods-bridgeville-pa.html | 10 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-brick-nj-p5-1 7 |
| projects/marshalls-buffalo-ny.html | 8 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-cheektowaga-ny-p6-3 9; job-anchor-lake-grove-ny-p2-1 9; job-anchor-buffalo-ny-p5-1 7 |
| projects/marshalls-cheektowaga-ny.html | 9 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-cheektowaga-ny-p6-3 9; job-anchor-lake-grove-ny-p2-1 9; job-anchor-buffalo-ny-p5-1 7 |
| projects/restaurant-ocean-city-nj.html | 11 | job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| projects/ross-howell-nj.html | 6 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| projects/ross-lake-grove-ny.html | 4 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-lake-grove-ny-p2-1 9 |
| projects/ross-parsippany-nj.html | 8 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| projects/ross-somers-point-nj.html | 11 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| projects/ross-sunnyside-ny.html | 17 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| projects/sierra-bridgeville-pa.html | 9 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-lake-grove-ny-p2-1 9; job-anchor-bridgeville-pa-p6-2 7 |
| projects/starbucks-galloway-nj.html | 4 | job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11 |
| retail-build-outs.html | 20 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-bridgeville-pa-2-p4-1 10 |
| tour.html | 54 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-howell-nj-p3-1 15; job-anchor-bridgeville-pa-p6-1 11; job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; job-anchor-cheektowaga-ny-p6-3 9; job-anchor-bridgeville-pa-p6-2 7 |
| where-we-build/maryland.html | 5 | job-anchor-montgomery-village-md-p6-1 11; job-anchor-columbia-md-p3-1 10; brand-fivebelow-gaithersburg-wall 9 |
| where-we-build/new-jersey.html | 6 | job-anchor-howell-nj-p3-1 15; job-anchor-parsippany-nj-p4-1 12; job-anchor-somers-point-nj-p3-1 11; job-anchor-brick-nj-p5-1 7 |
| where-we-build/new-york.html | 6 | job-anchor-sunnyside-ny-p5-3 17; job-anchor-cheektowaga-ny-p6-3 9; job-anchor-lake-grove-ny-p2-1 9; brand-fivebelow-staten-island-front 7; job-anchor-buffalo-ny-p5-1 7 |
| where-we-build/pennsylvania.html | 5 | job-anchor-bridgeville-pa-p6-1 11; job-anchor-bridgeville-pa-2-p4-1 10; job-anchor-bridgeville-pa-p6-2 7 |


### Full table: every photo, pages it is on, roles (counts of placements), first pages

| slug | pages | menu | og | hidden-gallery | roles | where (first 6 pages) |
|---|---|---|---|---|---|---|
| job-anchor-sunnyside-ny-p5-3 | 17 | 0 | 1 | 1 | slide-n 2, section 2, card 13, og 1, hero 3 | brands/ross-dress-for-less.html, index.html, news.html, news/ross-project-in-sunnyside-ny-jun-2026.html, news/ross-project-in-sunnyside-ny-sep-2026.html, projects.html +11 |
| job-anchor-howell-nj-p3-1 | 15 | 0 | 0 | 1 | hero 3, section 2, card 13 | brands/ross-dress-for-less.html, index.html, news/ross-project-in-howell-nj.html, projects.html, projects/burlington-columbia-md.html, projects/homegoods-brick-nj.html +9 |
| job-anchor-parsippany-nj-p4-1 | 12 | 0 | 0 | 1 | slide-n 2, section 2, card 10, hero 1 | brands/ross-dress-for-less.html, news/ross-project-in-parsippany-nj.html, projects.html, projects/homegoods-brick-nj.html, projects/restaurant-ocean-city-nj.html, projects/ross-howell-nj.html +6 |
| job-anchor-bridgeville-pa-p6-1 | 11 | 0 | 1 | 1 | hero 4, section 2, card 8, og 1, slide-1 1, runtime-tour 1 | brands/sierra.html, index.html, news.html, news/sierra-in-bridgeville-pa-is-open.html, news/sierra-project-in-bridgeville-pa.html, projects.html +5 |
| job-anchor-montgomery-village-md-p6-1 | 11 | 0 | 2 | 1 | slide-n 4, section 2, card 6, og 2, hero 2, runtime-tour 1 | about.html, brands/burlington.html, index.html, news.html, news/burlington-store-complete-in-montgomery-village-md.html, projects.html +5 |
| job-anchor-somers-point-nj-p3-1 | 11 | 0 | 0 | 1 | slide-n 2, section 2, card 9, hero 1 | brands/ross-dress-for-less.html, news/ross-project-in-somers-point-nj-may-27-2026.html, news/ross-project-in-somers-point-nj-may-8-2026.html, projects.html, projects/restaurant-ocean-city-nj.html, projects/ross-howell-nj.html +5 |
| job-anchor-bridgeville-pa-2-p4-1 | 10 | 0 | 0 | 1 | hero 2, section 2, card 7, slide-n 2 | brands/homegoods.html, index.html, news/homegoods-project-in-bridgeville-pa.html, projects.html, projects/dds-discounts-cheltenham-pa.html, projects/homegoods-brick-nj.html +4 |
| job-anchor-columbia-md-p3-1 | 10 | 0 | 0 | 1 | hero 4, section 2, card 7 | brands/burlington.html, index.html, news/burlington-project-in-columbia-md.html, projects.html, projects/burlington-columbia-md.html, projects/burlington-montgomery-village-md.html +4 |
| brand-fivebelow-gaithersburg-wall | 9 | 0 | 1 | 1 | slide-n 4, section 2, card 5, og 1, hero 1 | about.html, brands/five-below.html, national-accounts.html, projects.html, projects/burlington-columbia-md.html, projects/burlington-montgomery-village-md.html +3 |
| job-anchor-cheektowaga-ny-p6-3 | 9 | 0 | 1 | 1 | slide-n 4, section 2, card 5, og 1, hero 1, runtime-tour 1 | brands/marshalls.html, national-accounts.html, news/finished-marshalls-store-in-cheektowaga-ny.html, projects.html, projects/burlington-montgomery-village-md.html, projects/marshalls-buffalo-ny.html +3 |
| job-anchor-lake-grove-ny-p2-1 | 9 | 0 | 2 | 2 | slide-n 2, section 2, card 7, og 2, hero 2 | brands/ross-dress-for-less.html, news/new-ross-store-opens-in-lake-grove-ny.html, news/ross-project-in-lake-grove-ny.html, projects.html, projects/marshalls-buffalo-ny.html, projects/marshalls-cheektowaga-ny.html +3 |
| brand-fivebelow-staten-island-front | 7 | 0 | 2 | 1 | slide-n 2, og 2, hero 3, section 2, card 3 | about.html, brands/five-below.html, national-accounts.html, projects.html, projects/five-below-gaithersburg-md.html, projects/five-below-staten-island-ny.html +1 |
| job-anchor-brick-nj-p5-1 | 7 | 0 | 0 | 1 | slide-n 2, section 2, slide-1 1, card 4, hero 1 | brands/homegoods.html, national-accounts.html, news/homegoods-project-kicks-off-in-brick-nj.html, projects.html, projects/homegoods-brick-nj.html, projects/homegoods-bridgeville-pa.html +1 |
| job-anchor-bridgeville-pa-p6-2 | 7 | 0 | 0 | 0 | slide-n 4, section 2, slide-1 1, card 1, gallery 1, runtime-tour 1 | brands/sierra.html, index.html, news/sierra-in-bridgeville-pa-is-open.html, projects.html, projects/sierra-bridgeville-pa.html, tour.html +1 |
| job-anchor-buffalo-ny-p5-1 | 7 | 0 | 0 | 1 | section 2, card 5 | brands/marshalls.html, news/marshalls-project-in-buffalo-ny.html, projects.html, projects/five-below-staten-island-ny.html, projects/marshalls-buffalo-ny.html, projects/marshalls-cheektowaga-ny.html +1 |
| brand-dds-cheltenham-floor | 6 | 0 | 0 | 1 | hero 2, section 2, card 4, slide-n 1 | brands/dds-discounts.html, projects.html, projects/dds-discounts-cheltenham-pa.html, projects/homegoods-bridgeville-pa.html, projects/sierra-bridgeville-pa.html, where-we-build/pennsylvania.html |
| job-anchor-buffalo-ny-p4-1 | 6 | 0 | 3 | 0 | og 3, hero 3, section 2, card 1, gallery 1, slide-n 1 | brands/marshalls.html, news.html, news/marshalls-project-in-buffalo-ny.html, projects.html, projects/marshalls-buffalo-ny.html, where-we-build/new-york.html |
| job-anchor-howell-nj-p2-1 | 6 | 0 | 4 | 0 | og 4, section 2, slide-1 1, hero 1, card 1, slide-n 1, gallery 1 | brands/ross-dress-for-less.html, index.html, news.html, news/ross-project-in-howell-nj.html, projects.html, projects/ross-howell-nj.html |
| job-anchor-montgomery-village-md-p6-2 | 6 | 0 | 0 | 0 | section 2, card 1, slide-n 2, gallery 1, slide-1 1, runtime-tour 1 | brands/burlington.html, news/burlington-store-complete-in-montgomery-village-md.html, projects.html, projects/burlington-montgomery-village-md.html, retail-build-outs.html, tour.html |
| maint-restroom-repair | 6 | 0 | 0 | 1 | slide-n 7, section 1 | about.html, careers.html, facility-maintenance.html, index.html, request-service.html, tour.html |
| brand-starbucks-galloway-demo | 5 | 0 | 2 | 1 | slide-n 1, og 2, hero 2, section 2, card 2 | about.html, brands/starbucks.html, projects.html, projects/starbucks-galloway-nj.html, where-we-build/new-jersey.html |
| job-anchor-brick-nj-p4-1 | 5 | 0 | 2 | 2 | section 2, slide-1 1, slide-n 2, og 2, hero 1 | brands/homegoods.html, index.html, national-accounts.html, news/homegoods-project-kicks-off-in-brick-nj.html, projects/homegoods-brick-nj.html |
| job-anchor-bridgeville-pa-2-p1-1 | 5 | 0 | 3 | 1 | og 3, section 2, card 2, hero 1 | brands/homegoods.html, index.html, news.html, news/homegoods-project-in-bridgeville-pa.html, projects/homegoods-bridgeville-pa.html |
| job-anchor-bridgeville-pa-p5-1 | 5 | 0 | 4 | 1 | og 4, section 2, card 2, hero 1 | brands/sierra.html, index.html, news.html, news/sierra-project-in-bridgeville-pa.html, projects/sierra-bridgeville-pa.html |
| job-anchor-bridgeville-pa-p6-3 | 5 | 0 | 0 | 1 | slide-n 5, section 2, runtime-tour 1 | brands/sierra.html, index.html, projects/sierra-bridgeville-pa.html, tour.html, where-we-build/pennsylvania.html |
| job-anchor-columbia-md-p1-1 | 5 | 0 | 3 | 1 | slide-n 5, og 3, section 2 | about.html, brands/burlington.html, index.html, projects/burlington-columbia-md.html, where-we-build/maryland.html |
| job-anchor-columbia-md-p1-2 | 5 | 0 | 1 | 1 | slide-n 2, section 2, card 2, og 1, hero 1 | brands/burlington.html, index.html, news.html, news/burlington-project-in-columbia-md.html, projects/burlington-columbia-md.html |
| job-anchor-parsippany-nj-p2-1 | 5 | 0 | 2 | 1 | section 2, card 2, og 2, hero 1, slide-n 1 | brands/ross-dress-for-less.html, index.html, news.html, news/ross-project-in-parsippany-nj.html, projects/ross-parsippany-nj.html |
| job-anchor-sunnyside-ny-p1-1 | 5 | 0 | 3 | 1 | section 2, card 2, og 3, hero 1 | brands/ross-dress-for-less.html, index.html, news.html, news/ross-project-in-sunnyside-ny-jun-2026.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p5-1 | 5 | 0 | 0 | 0 | section 2, card 1, slide-n 1, gallery 1, slide-1 1 | brands/ross-dress-for-less.html, news/ross-project-in-sunnyside-ny-sep-2026.html, projects.html, projects/ross-sunnyside-ny.html, retail-build-outs.html |
| maint-cabinet-repair | 5 | 0 | 0 | 1 | slide-n 5, hero 1, slide-1 1 | about.html, careers.html, facility-maintenance.html, index.html, tour.html |
| maint-window-service | 5 | 0 | 0 | 1 | slide-n 5, section 1 | about.html, careers.html, facility-maintenance.html, index.html, tour.html |
| cons-framing-banner | 4 | 0 | 0 | 1 | slide-n 3, slide-1 1, section 1 | careers.html, commercial-construction.html, index.html, tour.html |
| cons-site-wood-frame | 4 | 0 | 0 | 1 | slide-n 3, slide-1 1 | careers.html, commercial-construction.html, index.html, tour.html |
| job-anchor-brick-nj-p4-2 | 4 | 0 | 0 | 1 | section 2, slide-n 3 | brands/homegoods.html, index.html, national-accounts.html, projects/homegoods-brick-nj.html |
| job-anchor-bridgeville-pa-2-p4-2 | 4 | 0 | 0 | 0 | slide-n 3, section 2, gallery 1 | brands/homegoods.html, projects.html, projects/homegoods-bridgeville-pa.html, retail-build-outs.html |
| job-anchor-cheektowaga-ny-p6-1 | 4 | 0 | 1 | 2 | slide-n 3, section 2, og 1, hero 1, runtime-tour 1 | brands/marshalls.html, news/finished-marshalls-store-in-cheektowaga-ny.html, projects/marshalls-cheektowaga-ny.html, tour.html |
| job-anchor-columbia-md-p2-1 | 4 | 0 | 0 | 0 | slide-n 3, section 2, gallery 1 | brands/burlington.html, projects.html, projects/burlington-columbia-md.html, where-we-build/maryland.html |
| job-anchor-montgomery-village-md-p6-3 | 4 | 0 | 0 | 1 | section 2, slide-n 3, runtime-tour 1 | brands/burlington.html, projects/burlington-montgomery-village-md.html, retail-build-outs.html, tour.html |
| job-anchor-parsippany-nj-p3-1 | 4 | 0 | 0 | 0 | section 2, slide-1 1, slide-n 1, gallery 1 | brands/ross-dress-for-less.html, index.html, projects.html, projects/ross-parsippany-nj.html |
| job-anchor-somers-point-nj-p1-1 | 4 | 0 | 2 | 2 | section 2, slide-n 1, og 2, hero 1 | brands/ross-dress-for-less.html, index.html, news/ross-project-in-somers-point-nj-may-8-2026.html, projects/ross-somers-point-nj.html |
| job-anchor-sunnyside-ny-p5-5 | 4 | 0 | 0 | 1 | section 2, slide-n 3 | brands/ross-dress-for-less.html, index.html, projects/ross-sunnyside-ny.html, retail-build-outs.html |
| job-restaurant-ocean-city-nj-p5-1 | 4 | 0 | 0 | 1 | card 3, hero 1, section 1, slide-n 1 | news/ocean-city-nj-project-update.html, projects.html, projects/restaurant-ocean-city-nj.html, where-we-build/new-jersey.html |
| maint-ceiling-lift | 4 | 99 | 0 | 1 | menu 99, slide-n 2, slide-1 3, hero 1 | careers.html, facility-maintenance.html, index.html, tour.html |
| maint-scaffold-repair | 4 | 0 | 0 | 1 | section 2, slide-n 2, slide-1 1 | careers.html, facility-maintenance.html, index.html, tour.html |
| maint-stair-rail | 4 | 0 | 0 | 1 | slide-1 2, slide-n 4 | about.html, careers.html, facility-maintenance.html, tour.html |
| brand-dds-cheltenham-shell | 3 | 0 | 2 | 1 | slide-n 3, og 2, section 2 | about.html, brands/dds-discounts.html, projects/dds-discounts-cheltenham-pa.html |
| brand-fivebelow-gaithersburg-floor | 3 | 0 | 0 | 1 | slide-n 2, section 2, slide-1 1 | brands/five-below.html, national-accounts.html, projects/five-below-gaithersburg-md.html |
| brand-fivebelow-staten-island-inside | 3 | 0 | 0 | 1 | slide-n 3, section 2 | brands/five-below.html, national-accounts.html, projects/five-below-staten-island-ny.html |
| build-display-cases | 3 | 99 | 0 | 1 | menu 99, slide-n 1, hero 1, slide-1 1 | careers.html, retail-build-outs.html, tour.html |
| build-fixtures-white | 3 | 0 | 0 | 1 | slide-n 3 | careers.html, retail-build-outs.html, tour.html |
| build-slatwall | 3 | 0 | 0 | 1 | section 2, slide-n 1 | careers.html, index.html, tour.html |
| comp-burlington | 3 | 99 | 0 | 1 | menu 99, slide-1 1, section 1, slide-n 1 | about.html, brands/burlington.html, tour.html |
| comp-medical-retail | 3 | 0 | 0 | 1 | slide-n 3 | about.html, commercial-construction.html, tour.html |
| comp-mod-pizza | 3 | 0 | 0 | 1 | slide-1 1, slide-n 2 | about.html, commercial-construction.html, tour.html |
| comp-restaurant-pad | 3 | 0 | 0 | 1 | slide-1 2, slide-n 1 | about.html, commercial-construction.html, tour.html |
| cons-demo-wall | 3 | 0 | 0 | 1 | slide-n 3 | commercial-construction.html, index.html, tour.html |
| cons-roof-parapet | 3 | 0 | 0 | 1 | slide-n 2, slide-1 1 | careers.html, commercial-construction.html, tour.html |
| cons-site-gravel-facade | 3 | 0 | 0 | 1 | slide-n 1, slide-1 2 | commercial-construction.html, index.html, tour.html |
| cons-steel-frame-lift | 3 | 99 | 0 | 1 | menu 99, slide-1 1, slide-n 2 | careers.html, commercial-construction.html, tour.html |
| cons-steel-frame-two-story | 3 | 0 | 0 | 1 | slide-n 1, hero 1, slide-1 1 | careers.html, commercial-construction.html, tour.html |
| job-anchor-bridgeville-pa-2-p3-1 | 3 | 0 | 0 | 1 | slide-n 3, section 2 | brands/homegoods.html, projects/homegoods-bridgeville-pa.html, retail-build-outs.html |
| job-anchor-bridgeville-pa-2-p3-2 | 3 | 0 | 0 | 1 | slide-n 2, section 2, slide-1 1 | brands/homegoods.html, projects/homegoods-bridgeville-pa.html, retail-build-outs.html |
| job-anchor-bridgeville-pa-2-p3-3 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/homegoods.html, projects/homegoods-bridgeville-pa.html, retail-build-outs.html |
| job-anchor-bridgeville-pa-p6-4 | 3 | 0 | 0 | 1 | slide-n 3, section 2 | brands/sierra.html, index.html, projects/sierra-bridgeville-pa.html |
| job-anchor-bridgeville-pa-p6-5 | 3 | 0 | 0 | 1 | slide-n 3, section 2 | brands/sierra.html, index.html, projects/sierra-bridgeville-pa.html |
| job-anchor-cheektowaga-ny-p6-2 | 3 | 0 | 0 | 1 | section 2, slide-1 1, slide-n 1 | brands/marshalls.html, national-accounts.html, projects/marshalls-cheektowaga-ny.html |
| job-anchor-cheektowaga-ny-p6-4 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/marshalls.html, national-accounts.html, projects/marshalls-cheektowaga-ny.html |
| job-anchor-cheektowaga-ny-p6-5 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/marshalls.html, national-accounts.html, projects/marshalls-cheektowaga-ny.html |
| job-anchor-cheektowaga-ny-p6-6 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/marshalls.html, national-accounts.html, projects/marshalls-cheektowaga-ny.html |
| job-anchor-howell-nj-p2-2 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/ross-dress-for-less.html, index.html, projects/ross-howell-nj.html |
| job-anchor-montgomery-village-md-p6-4 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/burlington.html, projects/burlington-montgomery-village-md.html, retail-build-outs.html |
| job-anchor-montgomery-village-md-p6-5 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/burlington.html, projects/burlington-montgomery-village-md.html, retail-build-outs.html |
| job-anchor-montgomery-village-md-p6-6 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/burlington.html, projects/burlington-montgomery-village-md.html, retail-build-outs.html |
| job-anchor-parsippany-nj-p3-2 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/ross-dress-for-less.html, index.html, projects/ross-parsippany-nj.html |
| job-anchor-parsippany-nj-p3-3 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/ross-dress-for-less.html, index.html, projects/ross-parsippany-nj.html |
| job-anchor-sunnyside-ny-p5-10 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, index.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p5-4 | 3 | 0 | 0 | 1 | section 2, slide-n 2 | brands/ross-dress-for-less.html, index.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p5-6 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html, retail-build-outs.html |
| job-anchor-sunnyside-ny-p5-7 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, index.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p5-8 | 3 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html, retail-build-outs.html |
| job-anchor-sunnyside-ny-p5-9 | 3 | 0 | 0 | 1 | section 2, slide-1 1 | brands/ross-dress-for-less.html, index.html, projects/ross-sunnyside-ny.html |
| job-strip-middletown-pa-p4-1 | 3 | 0 | 1 | 1 | card 2, og 1, hero 1 | index.html, news.html, news/retail-project-in-middletown-pa.html |
| maint-window-glass | 3 | 0 | 0 | 1 | slide-n 3, slide-1 1 | careers.html, facility-maintenance.html, tour.html |
| news-dy2istzfht7 | 3 | 0 | 1 | 0 | card 2, og 1, hero 1 | index.html, news.html, news/ross-project-in-somers-point-nj-may-27-2026.html |
| build-ceiling-work | 2 | 0 | 0 | 1 | slide-1 1, slide-n 1 | careers.html, tour.html |
| build-closing-in | 2 | 0 | 0 | 1 | slide-n 1, slide-1 1 | retail-build-outs.html, tour.html |
| build-entry-vestibule | 2 | 0 | 0 | 1 | slide-n 2 | careers.html, tour.html |
| build-metal-stud-rooms | 2 | 0 | 0 | 1 | slide-n 2 | retail-build-outs.html, tour.html |
| build-open-shell | 2 | 0 | 0 | 1 | slide-n 2 | retail-build-outs.html, tour.html |
| build-reface-lift-red | 2 | 0 | 0 | 1 | slide-n 2 | careers.html, tour.html |
| build-shelving-install | 2 | 0 | 0 | 1 | section 1, slide-n 2 | careers.html, tour.html |
| build-storefront-glass | 2 | 0 | 0 | 1 | slide-1 1, slide-n 1 | careers.html, tour.html |
| build-stud-walls | 2 | 0 | 0 | 1 | slide-n 2 | careers.html, tour.html |
| build-wall-finish | 2 | 0 | 0 | 1 | slide-n 2 | careers.html, tour.html |
| comp-corner-building | 2 | 0 | 0 | 1 | slide-n 2 | about.html, commercial-construction.html |
| comp-homesense | 2 | 0 | 0 | 1 | slide-1 2 | about.html, tour.html |
| comp-trader-joes | 2 | 0 | 0 | 1 | slide-1 1, slide-n 1 | about.html, tour.html |
| comp-ulta | 2 | 0 | 0 | 1 | slide-1 1, slide-n 1 | about.html, tour.html |
| cons-steel-frame-corner | 2 | 0 | 0 | 1 | slide-n 2 | commercial-construction.html, tour.html |
| job-anchor-bridgeville-pa-2-p3-4 | 2 | 0 | 0 | 1 | section 2 | brands/homegoods.html, projects/homegoods-bridgeville-pa.html |
| job-anchor-buffalo-ny-p4-2 | 2 | 0 | 0 | 1 | slide-n 2, section 2 | brands/marshalls.html, projects/marshalls-buffalo-ny.html |
| job-anchor-buffalo-ny-p4-3 | 2 | 0 | 0 | 1 | slide-n 2, section 2 | brands/marshalls.html, projects/marshalls-buffalo-ny.html |
| job-anchor-buffalo-ny-p5-2 | 2 | 0 | 0 | 1 | section 2 | brands/marshalls.html, projects/marshalls-buffalo-ny.html |
| job-anchor-columbia-md-p1-3 | 2 | 0 | 0 | 1 | section 2 | brands/burlington.html, projects/burlington-columbia-md.html |
| job-anchor-columbia-md-p1-4 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/burlington.html, projects/burlington-columbia-md.html |
| job-anchor-columbia-md-p1-5 | 2 | 0 | 0 | 1 | section 2 | brands/burlington.html, projects/burlington-columbia-md.html |
| job-anchor-somers-point-nj-p2-1 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-somers-point-nj-p2-2 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-somers-point-nj-p2-3 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-somers-point-nj-p2-4 | 2 | 0 | 0 | 1 | section 2 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-somers-point-nj-p2-5 | 2 | 0 | 0 | 1 | section 2 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-somers-point-nj-p3-2 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-somers-point-nj.html |
| job-anchor-sunnyside-ny-p2-1 | 2 | 0 | 0 | 1 | section 2 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p3-1 | 2 | 0 | 0 | 1 | section 2 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p3-2 | 2 | 0 | 0 | 1 | section 2 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html |
| job-anchor-sunnyside-ny-p5-2 | 2 | 0 | 0 | 1 | section 2, slide-n 1 | brands/ross-dress-for-less.html, projects/ross-sunnyside-ny.html |
| job-restaurant-ocean-city-nj-p4-1 | 2 | 0 | 2 | 2 | og 2, hero 1, section 1 | news/ocean-city-nj-project-update.html, projects/restaurant-ocean-city-nj.html |
| team-field-measure | 2 | 0 | 0 | 1 | slide-n 1, section 1 | about.html, careers.html |
| brand-cava-storefront | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| brand-michaels-brick | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| brand-michaels-storefront | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| brand-petco-storefront | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| brand-tjmaxx-storefront | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| brand-ulta-storefront | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| build-blue-wrap | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| build-ductwork-shell | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| build-green-wrap | 1 | 0 | 0 | 1 | slide-1 1 | tour.html |
| build-reface-lift-blue | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| build-sheathing-lift | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| build-shell-materials | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| build-stud-grid | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| comp-floor-glass | 1 | 0 | 0 | 1 | slide-n 1 | tour.html |
| comp-strip-center | 1 | 0 | 0 | 1 | slide-n 1 | about.html |
| cons-framing-crew | 1 | 0 | 0 | 1 | slide-n 1 | commercial-construction.html |
| cons-slab-heat-grid | 1 | 0 | 0 | 1 | slide-n 1 | commercial-construction.html |
| facility-nmboc-building | 1 | 0 | 48 | 1 | og 48, section 1 | about.html |
| job-restaurant-ocean-city-nj-p4-2 | 1 | 0 | 0 | 1 | section 1 | projects/restaurant-ocean-city-nj.html |
| job-restaurant-ocean-city-nj-p5-2 | 1 | 0 | 0 | 1 | slide-n 1, section 1 | projects/restaurant-ocean-city-nj.html |
| job-restaurant-ocean-city-nj-p5-3 | 1 | 0 | 0 | 1 | slide-n 1, section 1 | projects/restaurant-ocean-city-nj.html |
| job-restaurant-ocean-city-nj-p5-4 | 1 | 0 | 0 | 1 | slide-n 1, section 1 | projects/restaurant-ocean-city-nj.html |
| job-restaurant-ocean-city-nj-p5-5 | 1 | 0 | 0 | 1 | slide-n 1, section 1 | projects/restaurant-ocean-city-nj.html |
| job-restaurant-ocean-city-nj-p5-6 | 1 | 0 | 0 | 1 | section 1 | projects/restaurant-ocean-city-nj.html |
| news-ddmv3wzo_ac | 1 | 0 | 1 | 0 | og 1, hero 1 | news/9-11-flag-raising-recap-and-25-years.html |
| news-dwwobeledz | 1 | 0 | 1 | 1 | og 1, hero 1 | news/barnes-noble-at-noble-town-center.html |
| build-ceiling-conduit | 0 | 0 | 0 | 1 |  |  |
| build-ceiling-ducts | 0 | 0 | 0 | 1 |  |  |
| build-ceiling-lights | 0 | 0 | 0 | 1 |  |  |
| build-ladder-sign | 0 | 0 | 0 | 1 |  |  |
| build-lift-red-wall | 0 | 0 | 0 | 1 |  |  |
| build-pipe-runs | 0 | 0 | 0 | 1 |  |  |

## 2. Pool

### 2a. Photos on the site (media.json joined with photos.json and usage)

Site pool: 160 photos in media.json (149 in photos.json; in media.json but not photos.json: news-dgf7lo3jel7, news-ddmv3wzo_ac, news-ddfgcxtpa7m, news-dan5ixkdlx6, news-dy2istzfht7, news-dwwobeledz, news-dvtm3bhdlon, news-dvegebkjoyv, news-du6btd3dnyl, news-duhegthjdeb, news-dueafhpdnty). By category: construction 28, buildout 71, completed 27, facility 1, maintenance 7, team 1, news 12, brand 13. Upscaled masters: 29. Job photos (jobs.json): 86 in 17 jobs.
Shown on a page body (not just menu/og/hidden gallery): 145; only in the hidden Projects grid: 6; on no page at all: 9.

| slug | cat | phase | job / brand | px | up | sizes | pages | menu | og | hidden-only |
|---|---|---|---|---|---|---|---|---|---|---|
| brand-cava-storefront | brand | 6 | cava | 2560x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| brand-dds-cheltenham-floor | brand | 4 | strip-cheltenham-pa / dds-discounts | 1440x1920 |  | 480/960 | 6 |  |  |  |
| brand-dds-cheltenham-shell | brand | 3 | strip-cheltenham-pa / dds-discounts | 1440x1920 |  | 480/960 | 3 |  | 2 |  |
| brand-fivebelow-gaithersburg-floor | brand | 5 | strip-gaithersburg-md / five-below | 1440x1080 |  | 480/960 | 3 |  |  |  |
| brand-fivebelow-gaithersburg-wall | brand | 5 | strip-gaithersburg-md / five-below | 1440x1080 |  | 480/960 | 9 |  | 1 |  |
| brand-fivebelow-staten-island-front | brand | 6 | strip-staten-island-ny / five-below | 1440x950 |  | 480/960 | 7 |  | 2 |  |
| brand-fivebelow-staten-island-inside | brand | 6 | strip-staten-island-ny / five-below | 1440x950 |  | 480/960 | 3 |  |  |  |
| brand-michaels-brick | brand | 6 | michaels | 2048x1365 |  | 480/768/960/1600 | 1 |  |  |  |
| brand-michaels-storefront | brand | 6 | michaels | 2560x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| brand-petco-storefront | brand | 4 | petco | 2230x1920 | yes | 480/768/960/1600 | 1 |  |  |  |
| brand-starbucks-galloway-demo | brand | 1 | pad-galloway-nj / starbucks | 1440x1920 |  | 480/960 | 5 |  | 2 |  |
| brand-tjmaxx-storefront | brand | 6 | tj-maxx | 2560x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| brand-ulta-storefront | brand | 6 | ulta-beauty | 2016x1512 |  | 480/768/960/1600 | 1 |  |  |  |
| build-blue-wrap | buildout | 3 |  | 1536x2048 |  | 480/768/960/1600 | 1 |  |  |  |
| build-ceiling-conduit | buildout | 3 |  | 700x932 | yes | 480/700/960/1600 | 0 |  |  | yes |
| build-ceiling-ducts | buildout | 3 |  | 700x932 | yes | 480/700/960/1600 | 0 |  |  | yes |
| build-ceiling-lights | buildout | 3 |  | 900x1198 | yes | 480/900/960/1600 | 0 |  |  | yes |
| build-ceiling-work | buildout | 4 |  | 1536x2048 |  | 480/768/960/1600 | 2 |  |  |  |
| build-closing-in | buildout | 4 |  | 2000x1500 |  | 480/768/960/1600 | 2 |  |  |  |
| build-display-cases | buildout | 5 |  | 2560x1920 |  | 480/768/960/1600 | 3 | 99 |  |  |
| build-ductwork-shell | buildout | 4 |  | 1440x960 |  | 480/768/960/1600 | 1 |  |  |  |
| build-entry-vestibule | buildout | 5 |  | 1500x2000 |  | 480/768/960/1600 | 2 |  |  |  |
| build-fixtures-white | buildout | 5 |  | 1920x1440 |  | 480/768/960/1600 | 3 |  |  |  |
| build-green-wrap | buildout | 3 |  | 1920x1440 |  | 480/768/960/1600 | 1 |  |  |  |
| build-ladder-sign | buildout | 5 |  | 480x640 |  | 480/960/1600 | 0 |  |  | yes |
| build-lift-red-wall | buildout | 5 |  | 700x933 | yes | 480/700/960/1600 | 0 |  |  | yes |
| build-metal-stud-rooms | buildout | 3 |  | 2048x1536 |  | 480/768/960/1600 | 2 |  |  |  |
| build-open-shell | buildout | 4 |  | 2560x1441 |  | 480/768/960/1600 | 2 |  |  |  |
| build-pipe-runs | buildout | 3 |  | 338x450 |  | 480/960/1600 | 0 |  |  | yes |
| build-reface-lift-blue | buildout | 2 |  | 2000x1500 |  | 480/768/960/1600 | 1 |  |  |  |
| build-reface-lift-red | buildout | 2 |  | 2400x1800 | yes | 480/768/960/1600/2400 | 2 |  |  |  |
| build-sheathing-lift | buildout | 3 |  | 1280x1707 |  | 480/768/960/1600 | 1 |  |  |  |
| build-shell-materials | buildout | 4 |  | 2048x1153 |  | 480/768/960/1600 | 1 |  |  |  |
| build-shelving-install | buildout | 5 |  | 1536x2048 |  | 480/768/960/1600 | 2 |  |  |  |
| build-slatwall | buildout | 5 |  | 1536x2048 |  | 480/768/960/1600 | 3 |  |  |  |
| build-storefront-glass | buildout | 5 |  | 2048x1536 |  | 480/768/960/1600 | 2 |  |  |  |
| build-stud-grid | buildout | 4 |  | 1500x1125 | yes | 480/768/960/1500/1600 | 1 |  |  |  |
| build-stud-walls | buildout | 4 |  | 2560x1441 |  | 480/768/960/1600 | 2 |  |  |  |
| build-wall-finish | buildout | 5 |  | 2400x1800 | yes | 480/768/960/1600/2400 | 2 |  |  |  |
| job-anchor-brick-nj-p4-1 | buildout | 4 | anchor-brick-nj | 1440x1920 |  | 480/768/960/1600 | 5 |  | 2 |  |
| job-anchor-brick-nj-p4-2 | buildout | 4 | anchor-brick-nj | 1440x1920 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-brick-nj-p5-1 | buildout | 5 | anchor-brick-nj | 1440x1920 |  | 480/768/960/1600 | 7 |  |  |  |
| job-anchor-bridgeville-pa-2-p3-1 | buildout | 3 | anchor-bridgeville-pa-2 | 1440x1085 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-bridgeville-pa-2-p3-2 | buildout | 3 | anchor-bridgeville-pa-2 | 1440x1085 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-bridgeville-pa-2-p3-3 | buildout | 3 | anchor-bridgeville-pa-2 | 1440x1085 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-bridgeville-pa-2-p3-4 | buildout | 3 | anchor-bridgeville-pa-2 | 1440x1080 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-bridgeville-pa-2-p4-1 | buildout | 4 | anchor-bridgeville-pa-2 | 1440x1085 |  | 480/768/960/1600 | 10 |  |  |  |
| job-anchor-bridgeville-pa-2-p4-2 | buildout | 4 | anchor-bridgeville-pa-2 | 1440x1085 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-bridgeville-pa-p5-1 | buildout | 5 | anchor-bridgeville-pa | 4080x2295 |  | 480/768/960/1600 | 5 |  | 4 |  |
| job-anchor-buffalo-ny-p4-1 | buildout | 4 | anchor-buffalo-ny | 2014x2014 |  | 480/768/960/1600 | 6 |  | 3 |  |
| job-anchor-buffalo-ny-p4-2 | buildout | 4 | anchor-buffalo-ny | 4096x4096 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-buffalo-ny-p4-3 | buildout | 4 | anchor-buffalo-ny | 4096x4096 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-buffalo-ny-p5-1 | buildout | 5 | anchor-buffalo-ny | 4096x4096 |  | 480/768/960/1600 | 7 |  |  |  |
| job-anchor-buffalo-ny-p5-2 | buildout | 5 | anchor-buffalo-ny | 4096x4096 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-columbia-md-p3-1 | buildout | 3 | anchor-columbia-md | 2295x3060 |  | 480/768/960/1600 | 10 |  |  |  |
| job-anchor-howell-nj-p3-1 | buildout | 3 | anchor-howell-nj | 1900x1427 | yes | 480/768/960/1600/1900 | 15 |  |  |  |
| job-anchor-lake-grove-ny-p2-1 | buildout | 2 | anchor-lake-grove-ny | 2160x1216 |  | 480/768/960/1600 | 9 |  | 2 |  |
| job-anchor-parsippany-nj-p3-1 | buildout | 3 | anchor-parsippany-nj | 4032x3024 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-parsippany-nj-p3-2 | buildout | 3 | anchor-parsippany-nj | 4032x3024 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-parsippany-nj-p3-3 | buildout | 3 | anchor-parsippany-nj | 4032x3024 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-parsippany-nj-p4-1 | buildout | 4 | anchor-parsippany-nj | 3024x4032 |  | 480/768/960/1600 | 12 |  |  |  |
| job-anchor-somers-point-nj-p3-1 | buildout | 3 | anchor-somers-point-nj | 1440x813 |  | 480/768/960/1600 | 11 |  |  |  |
| job-anchor-somers-point-nj-p3-2 | buildout | 3 | anchor-somers-point-nj | 1440x813 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-sunnyside-ny-p3-1 | buildout | 3 | anchor-sunnyside-ny | 2000x1500 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-sunnyside-ny-p3-2 | buildout | 3 | anchor-sunnyside-ny | 1125x1500 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-sunnyside-ny-p5-1 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 5 |  |  |  |
| job-anchor-sunnyside-ny-p5-10 | buildout | 5 | anchor-sunnyside-ny | 3024x4032 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-sunnyside-ny-p5-2 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-sunnyside-ny-p5-3 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 17 |  | 1 |  |
| job-anchor-sunnyside-ny-p5-4 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-sunnyside-ny-p5-5 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-sunnyside-ny-p5-6 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-sunnyside-ny-p5-7 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-sunnyside-ny-p5-8 | buildout | 5 | anchor-sunnyside-ny | 1440x1080 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-sunnyside-ny-p5-9 | buildout | 5 | anchor-sunnyside-ny | 1488x2000 |  | 480/768/960/1600 | 3 |  |  |  |
| job-restaurant-ocean-city-nj-p4-1 | buildout | 4 | restaurant-ocean-city-nj | 1440x1911 |  | 480/768/960/1600 | 2 |  | 2 |  |
| job-restaurant-ocean-city-nj-p4-2 | buildout | 4 | restaurant-ocean-city-nj | 1440x1911 |  | 480/768/960/1600 | 1 |  |  |  |
| job-restaurant-ocean-city-nj-p5-1 | buildout | 5 | restaurant-ocean-city-nj | 1440x1911 |  | 480/768/960/1600 | 4 |  |  |  |
| job-restaurant-ocean-city-nj-p5-2 | buildout | 5 | restaurant-ocean-city-nj | 1440x1911 |  | 480/768/960/1600 | 1 |  |  |  |
| job-restaurant-ocean-city-nj-p5-3 | buildout | 5 | restaurant-ocean-city-nj | 1440x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| job-restaurant-ocean-city-nj-p5-4 | buildout | 5 | restaurant-ocean-city-nj | 1440x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| job-restaurant-ocean-city-nj-p5-5 | buildout | 5 | restaurant-ocean-city-nj | 1440x1920 |  | 480/768/960/1600 | 1 |  |  |  |
| job-restaurant-ocean-city-nj-p5-6 | buildout | 5 | restaurant-ocean-city-nj | 1440x1911 |  | 480/768/960/1600 | 1 |  |  |  |
| job-strip-middletown-pa-p4-1 | buildout | 4 |  | 1440x1080 |  | 480/768/960/1600 | 3 |  | 1 |  |
| comp-burlington | completed | 6 | burlington | 2560x1920 |  | 480/768/960/1600 | 3 | 99 |  |  |
| comp-corner-building | completed | 6 |  | 1500x1125 | yes | 480/960/1500/1600 | 2 |  |  |  |
| comp-floor-glass | completed | 6 |  | 1440x960 |  | 480/768/960/1600 | 1 |  |  |  |
| comp-homesense | completed | 6 | homesense | 2560x1920 |  | 480/768/960/1600 | 2 |  |  |  |
| comp-medical-retail | completed | 6 |  | 2560x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| comp-mod-pizza | completed | 6 |  | 2560x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| comp-restaurant-pad | completed | 6 |  | 2048x1365 |  | 480/768/960/1600 | 3 |  |  |  |
| comp-strip-center | completed | 6 |  | 2048x1365 |  | 480/768/960/1600 | 1 |  |  |  |
| comp-trader-joes | completed | 6 |  | 2560x1920 |  | 480/768/960/1600 | 2 |  |  |  |
| comp-ulta | completed | 6 | ulta-beauty | 2560x1920 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-bridgeville-pa-p6-1 | completed | 6 | anchor-bridgeville-pa | 2300x1305 | yes | 480/768/960/1600/2300 | 11 |  | 1 |  |
| job-anchor-bridgeville-pa-p6-2 | completed | 6 | anchor-bridgeville-pa | 1125x633 |  | 480/768/960/1600 | 7 |  |  |  |
| job-anchor-bridgeville-pa-p6-3 | completed | 6 | anchor-bridgeville-pa | 1129x637 |  | 480/768/960/1600 | 5 |  |  |  |
| job-anchor-bridgeville-pa-p6-4 | completed | 6 | anchor-bridgeville-pa | 1129x637 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-bridgeville-pa-p6-5 | completed | 6 | anchor-bridgeville-pa | 1129x637 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-cheektowaga-ny-p6-1 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 4 |  | 1 |  |
| job-anchor-cheektowaga-ny-p6-2 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-cheektowaga-ny-p6-3 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 9 |  | 1 |  |
| job-anchor-cheektowaga-ny-p6-4 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-cheektowaga-ny-p6-5 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-cheektowaga-ny-p6-6 | completed | 6 | anchor-cheektowaga-ny | 1440x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-montgomery-village-md-p6-1 | completed | 6 | anchor-montgomery-village-md | 1448x1086 |  | 480/768/960/1600 | 11 |  | 2 |  |
| job-anchor-montgomery-village-md-p6-2 | completed | 6 | anchor-montgomery-village-md | 2048x1536 |  | 480/768/960/1600 | 6 |  |  |  |
| job-anchor-montgomery-village-md-p6-3 | completed | 6 | anchor-montgomery-village-md | 2048x1536 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-montgomery-village-md-p6-4 | completed | 6 | anchor-montgomery-village-md | 2048x1536 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-montgomery-village-md-p6-5 | completed | 6 | anchor-montgomery-village-md | 2048x1536 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-montgomery-village-md-p6-6 | completed | 6 | anchor-montgomery-village-md | 2048x1536 |  | 480/768/960/1600 | 3 |  |  |  |
| cons-demo-wall | construction | 1 |  | 1600x2133 | yes | 480/768/960/1600 | 3 |  |  |  |
| cons-framing-banner | construction | 2 |  | 2048x1536 |  | 480/768/960/1600 | 4 |  |  |  |
| cons-framing-crew | construction | 2 |  | 900x675 | yes | 480/900/960/1600 | 1 |  |  |  |
| cons-roof-parapet | construction | 2 |  | 1500x1125 | yes | 480/768/960/1500/1600 | 3 |  |  |  |
| cons-site-gravel-facade | construction | 1 |  | 2048x1536 |  | 480/768/960/1600 | 3 |  |  |  |
| cons-site-wood-frame | construction | 1 |  | 1920x2560 |  | 480/768/960/1600 | 4 |  |  |  |
| cons-slab-heat-grid | construction | 2 |  | 960x720 |  | 480/768/960/1600 | 1 |  |  |  |
| cons-steel-frame-corner | construction | 2 |  | 1668x2048 |  | 480/768/960/1600 | 2 |  |  |  |
| cons-steel-frame-lift | construction | 2 |  | 2048x1536 |  | 480/768/960/1600 | 3 | 99 |  |  |
| cons-steel-frame-two-story | construction | 2 |  | 2560x1920 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-bridgeville-pa-2-p1-1 | construction | 1 | anchor-bridgeville-pa-2 | 1440x1080 |  | 480/768/960/1600 | 5 |  | 3 |  |
| job-anchor-columbia-md-p1-1 | construction | 1 | anchor-columbia-md | 3060x4080 |  | 480/768/960/1600 | 5 |  | 3 |  |
| job-anchor-columbia-md-p1-2 | construction | 1 | anchor-columbia-md | 2295x3060 |  | 480/768/960/1600 | 5 |  | 1 |  |
| job-anchor-columbia-md-p1-3 | construction | 1 | anchor-columbia-md | 2295x3060 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-columbia-md-p1-4 | construction | 1 | anchor-columbia-md | 2295x3060 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-columbia-md-p1-5 | construction | 1 | anchor-columbia-md | 3060x4080 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-columbia-md-p2-1 | construction | 2 | anchor-columbia-md | 2295x3060 |  | 480/768/960/1600 | 4 |  |  |  |
| job-anchor-howell-nj-p2-1 | construction | 2 | anchor-howell-nj | 4032x3024 |  | 480/768/960/1600 | 6 |  | 4 |  |
| job-anchor-howell-nj-p2-2 | construction | 2 | anchor-howell-nj | 1290x969 |  | 480/768/960/1600 | 3 |  |  |  |
| job-anchor-parsippany-nj-p2-1 | construction | 2 | anchor-parsippany-nj | 3024x4032 |  | 480/768/960/1600 | 5 |  | 2 |  |
| job-anchor-somers-point-nj-p1-1 | construction | 1 | anchor-somers-point-nj | 2000x1135 | yes | 480/768/960/1600/2000 | 4 |  | 2 |  |
| job-anchor-somers-point-nj-p2-1 | construction | 2 | anchor-somers-point-nj | 1440x810 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-somers-point-nj-p2-2 | construction | 2 | anchor-somers-point-nj | 1440x817 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-somers-point-nj-p2-3 | construction | 2 | anchor-somers-point-nj | 1440x813 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-somers-point-nj-p2-4 | construction | 2 | anchor-somers-point-nj | 1440x813 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-somers-point-nj-p2-5 | construction | 2 | anchor-somers-point-nj | 1440x813 |  | 480/768/960/1600 | 2 |  |  |  |
| job-anchor-sunnyside-ny-p1-1 | construction | 1 | anchor-sunnyside-ny | 1125x1500 |  | 480/768/960/1600 | 5 |  | 3 |  |
| job-anchor-sunnyside-ny-p2-1 | construction | 2 | anchor-sunnyside-ny | 3024x4032 |  | 480/768/960/1600 | 2 |  |  |  |
| facility-nmboc-building | facility |  |  | 2160x1210 |  | 480/768/960/1600 | 1 |  | 48 |  |
| maint-cabinet-repair | maintenance | 7 |  | 2400x2113 | yes | 480/768/960/1600/2400 | 5 |  |  |  |
| maint-ceiling-lift | maintenance | 7 |  | 2000x1500 |  | 480/768/960/1600 | 4 | 99 |  |  |
| maint-restroom-repair | maintenance | 7 |  | 1440x1920 |  | 480/768/960/1600 | 6 |  |  |  |
| maint-scaffold-repair | maintenance | 7 |  | 1440x1846 |  | 480/768/960/1600 | 4 |  |  |  |
| maint-stair-rail | maintenance | 7 |  | 1920x2560 |  | 480/768/960/1600 | 4 |  |  |  |
| maint-window-glass | maintenance | 7 |  | 923x1586 |  | 480/768/960/1600 | 3 |  |  |  |
| maint-window-service | maintenance | 7 |  | 1790x2159 |  | 480/768/960/1600 | 5 |  |  |  |
| news-dan5ixkdlx6 | news |  |  | 900x1200 | yes | 480/640/900 | 0 |  |  |  |
| news-ddfgcxtpa7m | news |  |  | 1100x1098 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-ddmv3wzo_ac | news |  |  | 1100x1100 | yes | 480/640/960/1100 | 1 |  | 1 |  |
| news-dgf7lo3jel7 | news |  |  | 1100x1100 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-du6btd3dnyl | news |  |  | 1100x1100 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-dueafhpdnty | news |  |  | 1100x1100 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-duhegthjdeb | news |  |  | 2000x1125 | yes | 480/640/768/960/1600/2000 | 0 |  |  |  |
| news-dvegebkjoyv | news |  |  | 1100x1100 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-dvgetb4jsmz | news |  | club-champion | 1100x1100 | yes | 480/640/960/1100 | 0 |  |  |  |
| news-dvtm3bhdlon | news |  |  | 2000x1125 | yes | 480/640/768/960/1600/2000 | 0 |  |  |  |
| news-dwwobeledz | news |  |  | 812x808 | yes | 480/640/812 | 1 |  | 1 |  |
| news-dy2istzfht7 | news |  |  | 608x604 | yes | 480/608 | 3 |  | 1 |  |
| team-field-measure | team |  |  | 1500x2000 | yes | 480/960/1500/1600 | 2 |  |  |  |

### 2b. Originals not on the site yet, and public photos not downloaded

Contact sheets of the unused originals (24 per sheet, number = # in the table), in `.work/q3/sheets/`: unused-01.jpg (#1-24), unused-02.jpg (#25-48), unused-03.jpg (#49-50). Judge each against the photo rules (no close-up faces, no overlay-text graphics, no licence plates, no birthday or thank-you posts that name people) before use; several in the first rows are branded before/after or collage graphics and fail the overlay-text rule.

Originals scanned under downloads/media/{nmboc,brands,news,upscaled}: 190 image files (upscaled/in and upscaled/raw are work files). Already on the site (name or dHash <= 8): 140. NOT on the site yet: 50. Sheets: unused-01.jpg (#1-24), unused-02.jpg (#25-48), unused-03.jpg (#49-50).

| # | file (under downloads/media) | px | KB | source URL | near a site photo? |
|---|---|---|---|---|---|
| 1 | brands/club-champion/club-champion-springhouse-pa-DVgeTb4jsMz-1.jpg | 1080x1080 | 219 | https://www.instagram.com/nmboc_/p/DVgeTb4jsMz/ |  |
| 2 | brands/club-champion/club-champion-springhouse-pa-DVgeTb4jsMz-2.jpg | 1080x1080 | 163 | https://www.instagram.com/nmboc_/p/DVgeTb4jsMz/ |  |
| 3 | brands/five-below/CgIR60aM2Y0_1.jpg | 1440x1080 | 301 | https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/ |  |
| 4 | brands/five-below/CgIR60aM2Y0_2.jpg | 1440x1080 | 342 | https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/ |  |
| 5 | brands/five-below/CKhkIdSLa6W_1.jpg | 720x466 | 99 | https://www.instagram.com/nmboc_/p/CKhkIdSLa6W/ |  |
| 6 | brands/five-below/CyTLsP5Mf8r_3.jpg | 1440x1017 | 285 | https://www.instagram.com/nmboc_/p/CyTLsP5Mf8r/ |  |
| 7 | brands/homegoods/homegoods-storefront-2022-nmboc-gallery-x4.png | 1920x2560 | 4941 | (none recorded) |  |
| 8 | brands/homegoods/homegoods-storefront-2022-nmboc-gallery.jpg | 480x640 | 69 | (none recorded) |  |
| 9 | brands/starbucks/CscGU-mLaQG_2.jpg | 1440x1920 | 667 | https://www.instagram.com/nmboc_/p/CscGU-mLaQG/ |  |
| 10 | brands/tj-maxx/tj-maxx-langhorne-pa-DVeGEbkjoYV-1.jpg | 1800x1440 | 566 | https://www.instagram.com/nmboc_/p/DVeGEbkjoYV/ |  |
| 11 | brands/_candidates/20260504_162655-1-scaled.jpg | 2560x1441 | 491 | https://www.nmboc.com/wp-content/uploads/2026/06/20260504_162655-1-scaled.jpg |  |
| 12 | brands/_candidates/b09c2e86-7a7f-4eb1-abb1-258c8ef4a23a.jpg | 1536x2048 | 330 | https://www.nmboc.com/wp-content/uploads/2026/06/b09c2e86-7a7f-4eb1-abb1-258c8ef4a23a.jpg |  |
| 13 | brands/_candidates/Completed-Projects-IMG_0576-scaled.jpeg | 2560x1920 | 567 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0576-scaled.jpeg |  |
| 14 | brands/_candidates/Completed-Projects-IMG_0579-scaled.jpeg | 2560x1920 | 925 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0579-scaled.jpeg |  |
| 15 | brands/_candidates/Completed-Projects-IMG_1050-scaled.jpeg | 2560x1920 | 511 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_1050-scaled.jpeg |  |
| 16 | brands/_candidates/Completed-Projects-Main-Line-Health-1-scaled.jpeg | 2560x1920 | 392 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Main-Line-Health-1-scaled.jpeg |  |
| 17 | brands/_candidates/Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg | 2048x1365 | 499 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg |  |
| 18 | brands/_candidates/Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg | 2048x1365 | 395 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg |  |
| 19 | brands/_candidates/Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg | 2048x1365 | 425 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg |  |
| 20 | brands/_candidates/Completed-Projects-Troy-Hills-5.25.22-3.jpg | 2048x1152 | 713 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Troy-Hills-5.25.22-3.jpg |  |
| 21 | brands/_candidates/Grocery-and-Specialty-Retail-1.jpg | 1024x768 | 115 | https://www.nmboc.com/wp-content/uploads/2026/06/Grocery-and-Specialty-Retail-1.jpg | build-wall-finish (dHash 12) |
| 22 | brands/_candidates/landmark-cafe-completed.jpg | 1024x768 | 539 | https://www.nmboc.com/wp-content/uploads/2026/06/landmark-cafe-completed.jpg |  |
| 23 | brands/_candidates/MLH-5.25.22-1.jpg | 695x565 | 86 | https://www.nmboc.com/wp-content/uploads/2026/06/MLH-5.25.22-1.jpg |  |
| 24 | brands/_candidates/Property-Management-Portfolios-1.jpg | 1024x768 | 136 | https://www.nmboc.com/wp-content/uploads/2026/06/Property-Management-Portfolios-1.jpg |  |
| 25 | brands/_unsorted/Completed-Projects-Capriottis-3.25.22-1-scaled.jpg | 2560x1920 | 549 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Capriottis-3.25.22-1-scaled.jpg |  |
| 26 | brands/_unsorted/Completed-Projects-Greene-Turtle.jpg | 2048x1366 | 805 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Greene-Turtle.jpg |  |
| 27 | brands/_unsorted/Completed-Projects-Homegoods-5.25.22-1.jpg | 480x640 | 69 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Homegoods-5.25.22-1.jpg |  |
| 28 | brands/_unsorted/Completed-Projects-McCafferty.jpg | 2048x1365 | 397 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-McCafferty.jpg |  |
| 29 | brands/_unsorted/Completed-Projects-Troy-Hills-5.25.22-1.jpg | 640x480 | 65 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Troy-Hills-5.25.22-1.jpg |  |
| 30 | brands/_unsorted/Completed-Projects-Yardbird-5.25.22-1.jpg | 480x640 | 70 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Yardbird-5.25.22-1.jpg |  |
| 31 | brands/_unsorted/FC-14-scaled.jpg | 2560x1920 | 600 | https://www.nmboc.com/wp-content/uploads/2026/06/FC-14-scaled.jpg |  |
| 32 | brands/_unsorted/Front-of-Ross-Somers-Point-NJ-scaled.jpg | 2560x1441 | 400 | https://www.nmboc.com/wp-content/uploads/2026/06/Front-of-Ross-Somers-Point-NJ-scaled.jpg |  |
| 33 | news/DbJcoDGJZAD.jpg | 640x639 | 78 | https://www.instagram.com/nmboc_/p/DbJcoDGJZAD/ |  |
| 34 | news/DbJcZSnpRO2.jpg | 640x640 | 76 | https://www.instagram.com/nmboc_/p/DbJcZSnpRO2/ |  |
| 35 | news/DbtZ2vZnXCR.jpg | 640x479 | 64 | https://www.instagram.com/nmboc_/p/DbtZ2vZnXCR/ |  |
| 36 | news/DcOUyGAOMuc.jpg | 640x639 | 29 | https://www.instagram.com/nmboc_/p/DcOUyGAOMuc/ |  |
| 37 | news/Dd9wIvBo8bc.jpg | 640x640 | 47 | https://www.instagram.com/nmboc_/p/Dd9wIvBo8bc/ |  |
| 38 | news/DdrPTFVO3lM.jpg | 453x452 | 14 | https://www.instagram.com/nmboc_/p/DdrPTFVO3lM/ |  |
| 39 | news/DehsqOzp2yv.jpg | 640x640 | 65 | https://www.instagram.com/nmboc_/p/DehsqOzp2yv/ |  |
| 40 | news/DfLaZDpJ1xf.jpg | 640x640 | 54 | https://www.instagram.com/nmboc_/p/DfLaZDpJ1xf/ |  |
| 41 | news/DfmoGiIJj4e.jpg | 640x640 | 57 | https://www.instagram.com/nmboc_/p/DfmoGiIJj4e/ |  |
| 42 | news/DgF6pb9pn4i.jpg | 640x640 | 62 | https://www.instagram.com/nmboc_/p/DgF6pb9pn4i/ |  |
| 43 | news/DgOYHO-pxA2.jpg | 486x486 | 55 | https://www.instagram.com/nmboc_/p/DgOYHO-pxA2/ |  |
| 44 | news/DTwRmmyDFnS.jpg | 640x512 | 44 | https://www.instagram.com/nmboc_/p/DTwRmmyDFnS/ |  |
| 45 | news/DX7YmzViYv_.jpg | 480x480 | 41 | https://www.instagram.com/nmboc_/p/DX7YmzViYv_/ |  |
| 46 | news/DXhnXsqjsMG.jpg | 640x482 | 34 | https://www.instagram.com/nmboc_/p/DXhnXsqjsMG/ |  |
| 47 | news/DYm0u8XFo-L.jpg | 640x640 | 54 | https://www.instagram.com/nmboc_/p/DYm0u8XFo-L/ |  |
| 48 | news/DYPtCQ9DhHq.jpg | 640x640 | 43 | https://www.instagram.com/nmboc_/p/DYPtCQ9DhHq/ |  |
| 49 | news/DYw6Lc3Fpz7.jpg | 480x480 | 18 | https://www.instagram.com/nmboc_/p/DYw6Lc3Fpz7/ |  |
| 50 | news/DZi1vtaDjZp.jpg | 640x640 | 32 | https://www.instagram.com/nmboc_/p/DZi1vtaDjZp/ |  |

### Public nmboc.com photos in index.json with no local file and not on the site (85); candidates to fetch later at 1 request / 10 s
| file | page(s) | alt | bytes | url |
|---|---|---|---|---|
| 1752433216609-1.jpeg | gallery |  | 211512 | https://www.nmboc.com/wp-content/uploads/2026/06/1752433216609-1.jpeg |
| 1752433216761-2.jpeg | gallery |  | 218787 | https://www.nmboc.com/wp-content/uploads/2026/06/1752433216761-2.jpeg |
| 1752433216761.jpeg | industries |  | 218787 | https://www.nmboc.com/wp-content/uploads/2026/06/1752433216761.jpeg |
| 18A7A019-B07B-4EA5-8EB2-B06A6F392C18-1-scaled.jpeg | gallery |  | 543174 | https://www.nmboc.com/wp-content/uploads/2026/06/18A7A019-B07B-4EA5-8EB2-B06A6F392C18-1-scaled.jpeg |
| 20260504_162655-1-scaled.jpg | gallery |  | 502503 | https://www.nmboc.com/wp-content/uploads/2026/06/20260504_162655-1-scaled.jpg |
| 20260512_070517-scaled.jpg | gallery |  | 761099 | https://www.nmboc.com/wp-content/uploads/2026/06/20260512_070517-scaled.jpg |
| 20260512_070648-scaled.jpg | gallery |  | 409721 | https://www.nmboc.com/wp-content/uploads/2026/06/20260512_070648-scaled.jpg |
| 25th-Anniversary-Logo.png | home | 25th Anniversary Logo | 3090922 | https://www.nmboc.com/wp-content/uploads/2026/06/25th-Anniversary-Logo.png |
| 3B86ABA6-7FB7-482C-9531-6D3D1842D137-1-scaled.jpeg | gallery |  | 613847 | https://www.nmboc.com/wp-content/uploads/2026/06/3B86ABA6-7FB7-482C-9531-6D3D1842D137-1-scaled.jpeg |
| 465731543_8863191683702979_108506925768635968_n.jpg | gallery |  | 131693 | https://www.nmboc.com/wp-content/uploads/2026/06/465731543_8863191683702979_108506925768635968_n.jpg |
| 481228791_1155080086186010_1960878185684725522_n-2.jpg | gallery |  | 839259 | https://www.nmboc.com/wp-content/uploads/2026/06/481228791_1155080086186010_1960878185684725522_n-2.jpg |
| 481823175_1162015692159116_7150832626477369284_n.jpg | capabilities |  | 678456 | https://www.nmboc.com/wp-content/uploads/2026/06/481823175_1162015692159116_7150832626477369284_n.jpg |
| 515439780_1257553882605296_53130626280453223_n.jpg | gallery |  | 903718 | https://www.nmboc.com/wp-content/uploads/2026/06/515439780_1257553882605296_53130626280453223_n.jpg |
| 595200294_1374220507605299_2314711574057666718_n-2.jpg | gallery |  | 714519 | https://www.nmboc.com/wp-content/uploads/2026/06/595200294_1374220507605299_2314711574057666718_n-2.jpg |
| 656686131_1460251079002241_504637790672772514_n.jpg | gallery |  | 35752 | https://www.nmboc.com/wp-content/uploads/2026/06/656686131_1460251079002241_504637790672772514_n.jpg |
| 657726278_1460248169002532_5951495133469880423_n.jpg | gallery |  | 36714 | https://www.nmboc.com/wp-content/uploads/2026/06/657726278_1460248169002532_5951495133469880423_n.jpg |
| 696e09ab-d80b-47bb-aa1b-f6f8883017c1-1.jpg | gallery |  | 493491 | https://www.nmboc.com/wp-content/uploads/2026/06/696e09ab-d80b-47bb-aa1b-f6f8883017c1-1.jpg |
| 75ea6f52-ef8d-4b5d-9ca1-0ce3cb12f78f93-2.jpg | gallery |  | 552025 | https://www.nmboc.com/wp-content/uploads/2026/06/75ea6f52-ef8d-4b5d-9ca1-0ce3cb12f78f93-2.jpg |
| 785d61cd-3e85-4686-9bdb-cb0bbd0c6f86.jpg | why-nmboc |  | 588443 | https://www.nmboc.com/wp-content/uploads/2026/06/785d61cd-3e85-4686-9bdb-cb0bbd0c6f86.jpg |
| 9e4cb11a-8437-4441-b78b-e85893724087-1.jpg | gallery |  | 565310 | https://www.nmboc.com/wp-content/uploads/2026/06/9e4cb11a-8437-4441-b78b-e85893724087-1.jpg |
| A5735A7F-FBE5-4C64-B3EC-4B0BE63F767A-1.jpeg | gallery |  | 651895 | https://www.nmboc.com/wp-content/uploads/2026/06/A5735A7F-FBE5-4C64-B3EC-4B0BE63F767A-1.jpeg |
| Completed-Projects-Capriottis-3.25.22-1-scaled.jpg | gallery |  | 562210 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Capriottis-3.25.22-1-scaled.jpg |
| Completed-Projects-Greene-Turtle.jpg | gallery |  | 824830 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Greene-Turtle.jpg |
| Completed-Projects-Homegoods-5.25.22-1.jpg | gallery |  | 70360 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Homegoods-5.25.22-1.jpg |
| Completed-Projects-IMG_0576-scaled.jpeg | gallery |  | 580690 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0576-scaled.jpeg |
| Completed-Projects-IMG_0579-scaled.jpeg | gallery |  | 947042 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0579-scaled.jpeg |
| Completed-Projects-IMG_0580.jpeg | why-nmboc |  | 7441282 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0580.jpeg |
| Completed-Projects-IMG_1050-scaled.jpeg | gallery |  | 523465 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_1050-scaled.jpeg |
| Completed-Projects-Main-Line-Health-1-scaled.jpeg | gallery |  | 401201 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Main-Line-Health-1-scaled.jpeg |
| Completed-Projects-McCafferty.jpg | gallery |  | 406255 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-McCafferty.jpg |
| Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg | gallery |  | 511269 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg |
| Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg | gallery |  | 404575 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg |
| Completed-Projects-Middletown-Strip-Mall-5.25.22-6.jpg | gallery |  | 541133 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-6.jpg |
| Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg | gallery |  | 434880 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg |
| Completed-Projects-Troy-Hills-5.25.22-1.jpg | gallery |  | 66466 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Troy-Hills-5.25.22-1.jpg |
| Completed-Projects-Troy-Hills-5.25.22-3.jpg | gallery |  | 730142 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Troy-Hills-5.25.22-3.jpg |
| Completed-Projects-Yardbird-5.25.22-1.jpg | gallery |  | 71876 | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Yardbird-5.25.22-1.jpg |
| FC-14-scaled.jpg | gallery, home |  | 614676 | https://www.nmboc.com/wp-content/uploads/2026/06/FC-14-scaled.jpg |
| FC-14.jpg | home |  | 2572268 | https://www.nmboc.com/wp-content/uploads/2026/06/FC-14.jpg |
| Front-of-Ross-Somers-Point-NJ-scaled.jpg | gallery |  | 409721 | https://www.nmboc.com/wp-content/uploads/2026/06/Front-of-Ross-Somers-Point-NJ-scaled.jpg |
| Grocery-and-Specialty-Retail-1.jpg | industries |  | 117934 | https://www.nmboc.com/wp-content/uploads/2026/06/Grocery-and-Specialty-Retail-1.jpg |
| MLH-5.25.22-1.jpg | gallery |  | 87690 | https://www.nmboc.com/wp-content/uploads/2026/06/MLH-5.25.22-1.jpg |
| Maintenance-1-scaled.jpg | gallery |  | 887621 | https://www.nmboc.com/wp-content/uploads/2026/06/Maintenance-1-scaled.jpg |
| Maintenance-scaled.jpg | about-nmboc |  | 887621 | https://www.nmboc.com/wp-content/uploads/2026/06/Maintenance-scaled.jpg |
| NBOC-SOLID-LOGO-White.png | about-nmboc, capabilities, contact, gallery, home, industries, why-nmboc |  | 15284 | https://www.nmboc.com/wp-content/uploads/2026/06/NBOC-SOLID-LOGO-White.png |
| NBOC-SOLID-LOGO.png | about-nmboc, capabilities, contact, gallery, home, industries, why-nmboc |  | 15623 | https://www.nmboc.com/wp-content/uploads/2026/06/NBOC-SOLID-LOGO.png |
| Property-Management-Portfolios-1.jpg | industries |  | 139166 | https://www.nmboc.com/wp-content/uploads/2026/06/Property-Management-Portfolios-1.jpg |
| Trifold-FC-Image-2-scaled.png | gallery |  | 3183597 | https://www.nmboc.com/wp-content/uploads/2026/06/Trifold-FC-Image-2-scaled.png |
| Warehousing-and-Distribution-1.jpg | industries |  | 153850 | https://www.nmboc.com/wp-content/uploads/2026/06/Warehousing-and-Distribution-1.jpg |
| advance-auto-parts-1.jpg | home |  | 14092 | https://www.nmboc.com/wp-content/uploads/2026/06/advance-auto-parts-1.jpg |
| allied-1.jpg | home |  | 6084 | https://www.nmboc.com/wp-content/uploads/2026/06/allied-1.jpg |
| b09c2e86-7a7f-4eb1-abb1-258c8ef4a23a.jpg | gallery |  | 338294 | https://www.nmboc.com/wp-content/uploads/2026/06/b09c2e86-7a7f-4eb1-abb1-258c8ef4a23a.jpg |
| burlington-1.jpg | home |  | 8668 | https://www.nmboc.com/wp-content/uploads/2026/06/burlington-1.jpg |
| cava-1.jpg | home |  | 8409 | https://www.nmboc.com/wp-content/uploads/2026/06/cava-1.jpg |
| chipotle-1.jpg | home |  | 15045 | https://www.nmboc.com/wp-content/uploads/2026/06/chipotle-1.jpg |
| club-champion-logo.jpg | home | Club Champion Logo | 31314 | https://www.nmboc.com/wp-content/uploads/2026/06/club-champion-logo.jpg |
| dds-discounts-1.jpg | home |  | 10993 | https://www.nmboc.com/wp-content/uploads/2026/06/dds-discounts-1.jpg |
| federal-realty-1.jpg | home |  | 9500 | https://www.nmboc.com/wp-content/uploads/2026/06/federal-realty-1.jpg |
| five-below-1.jpg | home |  | 9956 | https://www.nmboc.com/wp-content/uploads/2026/06/five-below-1.jpg |
| hallmark.png | home | Hallmark | 75764 | https://www.nmboc.com/wp-content/uploads/2026/06/hallmark.png |
| harbour-freight-1.jpg | home |  | 9276 | https://www.nmboc.com/wp-content/uploads/2026/06/harbour-freight-1.jpg |
| home-goods-1.jpg | home |  | 10247 | https://www.nmboc.com/wp-content/uploads/2026/06/home-goods-1.jpg |
| home-sense-1.jpg | home |  | 6844 | https://www.nmboc.com/wp-content/uploads/2026/06/home-sense-1.jpg |
| kimco-realty-1.jpg | home |  | 8222 | https://www.nmboc.com/wp-content/uploads/2026/06/kimco-realty-1.jpg |
| landmark-cafe-completed.jpg | industries | Landmark Cafe | 551589 | https://www.nmboc.com/wp-content/uploads/2026/06/landmark-cafe-completed.jpg |
| marshalls-1.jpg | home |  | 9868 | https://www.nmboc.com/wp-content/uploads/2026/06/marshalls-1.jpg |
| metro-commercial-1.jpg | home |  | 12424 | https://www.nmboc.com/wp-content/uploads/2026/06/metro-commercial-1.jpg |
| michaels-1.jpg | home |  | 11045 | https://www.nmboc.com/wp-content/uploads/2026/06/michaels-1.jpg |
| paramount-realty-1.jpg | home |  | 9149 | https://www.nmboc.com/wp-content/uploads/2026/06/paramount-realty-1.jpg |
| petco-1.jpg | home |  | 10486 | https://www.nmboc.com/wp-content/uploads/2026/06/petco-1.jpg |
| pretium-1.jpg | home |  | 6381 | https://www.nmboc.com/wp-content/uploads/2026/06/pretium-1.jpg |
| ross-dress-for-less-1.jpg | home |  | 14538 | https://www.nmboc.com/wp-content/uploads/2026/06/ross-dress-for-less-1.jpg |
| shutterstock_2684541559-1-scaled.jpg | gallery |  | 680577 | https://www.nmboc.com/wp-content/uploads/2026/06/shutterstock_2684541559-1-scaled.jpg |
| shutterstock_2684541559-scaled.jpg | why-nmboc |  | 680577 | https://www.nmboc.com/wp-content/uploads/2026/06/shutterstock_2684541559-scaled.jpg |
| shutterstock_2684541559.jpg | why-nmboc |  | 9225473 | https://www.nmboc.com/wp-content/uploads/2026/06/shutterstock_2684541559.jpg |
| sierra-trading-post-1.jpg | home |  | 10368 | https://www.nmboc.com/wp-content/uploads/2026/06/sierra-trading-post-1.jpg |
| starbucks-1.jpg | home |  | 15441 | https://www.nmboc.com/wp-content/uploads/2026/06/starbucks-1.jpg |
| tjmax-1.jpg | home | Club Champion Logo | 10089 | https://www.nmboc.com/wp-content/uploads/2026/06/tjmax-1.jpg |
| ulta-beauty-1.jpg | home |  | 9854 | https://www.nmboc.com/wp-content/uploads/2026/06/ulta-beauty-1.jpg |
| verizon-wireless-1.jpg | home |  | 7894 | https://www.nmboc.com/wp-content/uploads/2026/06/verizon-wireless-1.jpg |
| wilder-1.jpg | home |  | 7482 | https://www.nmboc.com/wp-content/uploads/2026/06/wilder-1.jpg |
| 25th-Anniversary-Logo-NMBOC.png | about-nmboc | 25th Anniversary Logo | 2929017 | https://www.nmboc.com/wp-content/uploads/2026/07/25th-Anniversary-Logo-NMBOC.png |
| ground-up-commercial-construction-company.jpg | capabilities | Ground Up Construction Company | 550563 | https://www.nmboc.com/wp-content/uploads/2026/07/ground-up-commercial-construction-company.jpg |
| national-facility-maintenance-company.jpg | capabilities | National Facility Maintenance Company | 477893 | https://www.nmboc.com/wp-content/uploads/2026/07/national-facility-maintenance-company.jpg |
| retail-and-commercial-build-outs-company.jpg | capabilities | Retail and Commercial Build Out Company | 638555 | https://www.nmboc.com/wp-content/uploads/2026/07/retail-and-commercial-build-outs-company.jpg |

## 3. Quality

Scored 160 photos (149 on a 960 webp, the rest on their widest webp because the photo is under 960 px). Thresholds: SOFT = Laplacian variance below the 10th percentile (347.1); GRAIN = Immerkaer noise above the 90th percentile (3.56); BLOCKY = block ratio above 1.15; SMALL = widest file under 75% of the largest need; NATIVE-LOW = the photo's own pixels under 50% of the need and not yet upscaled. Flagged and shown somewhere: 42 (sheets flagged-01..03.jpg, left = whole photo, right = 100% crop of the 960 webp, number = row in the flagged table).

| # | slug | cat | pages | own px | master px | widest webp | css@1280 | css@390 | need px | old Chrome need | lap | noise | block | flags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | job-anchor-parsippany-nj-p4-1 | buildout | 12 | 3024 | 3024 | 1600 | 576 | 390 | 1170 | 1197 | 261.4 | 0.44 | 1.134 | SOFT (lap 261.4) |
| 2 | job-anchor-somers-point-nj-p3-1 | buildout | 11 | 1440 | 1440 | 960 | 576 | 518 | 1554 | 1475 | 1303.9 | 2.24 | 1.095 | SMALL (960px file for 1554px need) |
| 3 | job-anchor-bridgeville-pa-p6-2 | completed | 7 | 1125 | 1125 | 960 | 576 | 520 | 1560 | 1098 | 1002 | 2.05 | 1.017 | SMALL (960px file for 1560px need) |
| 4 | maint-restroom-repair | maintenance | 6 | 1440 | 1440 | 960 | 717 | 390 | 1434 | 941 | 1289.9 | 2.46 | 0.982 | SMALL (960px file for 1434px need) |
| 5 | brand-dds-cheltenham-floor | brand | 6 | 1440 | 1440 | 960 | 576 | 390 | 1170 |  | 1372.8 | 4.24 | 0.928 | GRAIN (noise 4.24) |
| 6 | job-anchor-columbia-md-p1-1 | construction | 5 | 3060 | 3060 | 1600 | 576 | 390 | 1170 | 1197 | 275.7 | 0.6 | 1.059 | SOFT (lap 275.7) |
| 7 | job-anchor-sunnyside-ny-p5-1 | buildout | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1463 | 2468.1 | 5.1 | 1.057 | GRAIN (noise 5.1) |
| 8 | job-anchor-brick-nj-p4-1 | buildout | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 824 | 248.2 | 0.65 | 1.082 | SOFT (lap 248.2) |
| 9 | job-anchor-bridgeville-pa-2-p4-2 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 716 | 113.1 | 0.44 | 1.17 | SOFT (lap 113.1); BLOCKY (1.17) |
| 10 | job-anchor-cheektowaga-ny-p6-1 | completed | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 824 | 255.8 | 0.61 | 1.164 | SOFT (lap 255.8); BLOCKY (1.164) |
| 11 | cons-framing-banner | construction | 4 | 2048 | 2048 | 1600 | 1280 | 390 | 2560 | 384 | 3380.1 | 3.4 | 1.078 | SMALL (1600px file for 2560px need) |
| 12 | maint-ceiling-lift | maintenance | 4 | 2000 | 2000 | 1600 | 1280 | 390 | 2560 | 1412 | 1952.9 | 3.18 | 1.062 | SMALL (1600px file for 2560px need) |
| 13 | maint-scaffold-repair | maintenance | 4 | 1440 | 1440 | 960 | 704 | 390 | 1408 | 1462 | 1309.5 | 2.96 | 1.056 | SMALL (960px file for 1408px need) |
| 14 | job-anchor-columbia-md-p2-1 | construction | 4 | 2295 | 2295 | 1600 | 576 | 390 | 1170 | 582 | 532.5 | 1.15 | 1.151 | BLOCKY (1.151) |
| 15 | job-restaurant-ocean-city-nj-p5-1 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1050 | 330.2 | 0.77 | 1.074 | SOFT (lap 330.2) |
| 16 | cons-steel-frame-two-story | construction | 3 | 2560 | 2560 | 1600 | 1280 | 390 | 2560 | 2560 | 3422.4 | 3.61 | 1.061 | SMALL (1600px file for 2560px need); GRAIN (noise 3.61) |
| 17 | news-dy2istzfht7 | news | 3 | 152 (up) | 608 | 608 | 576 | 390 | 1170 | 1111 | 2542.2 | 4.1 | 1.08 | SMALL (608px file for 1170px need); GRAIN (noise 4.1) |
| 18 | cons-site-gravel-facade | construction | 3 | 2048 | 2048 | 1600 | 480 | 390 | 1170 | 1463 | 3865.8 | 5.43 | 1.049 | GRAIN (noise 5.43) |
| 19 | cons-steel-frame-lift | construction | 3 | 2048 | 2048 | 1600 | 1280 | 390 | 2560 |  | 2494.4 | 2.64 | 1.047 | SMALL (1600px file for 2560px need) |
| 20 | maint-window-glass | maintenance | 3 | 923 | 923 | 768 | 512 | 390 | 1170 | 823 | 362 | 1.06 | 1.068 | SMALL (768px file for 1170px need) |
| 21 | job-strip-middletown-pa-p4-1 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1463 | 293.2 | 0.78 | 1.043 | SOFT (lap 293.2) |
| 22 | job-anchor-parsippany-nj-p3-3 | buildout | 3 | 4032 | 4032 | 1600 | 576 | 390 | 1170 | 582 | 3335.8 | 5.2 | 1.056 | GRAIN (noise 5.2) |
| 23 | brand-dds-cheltenham-shell | brand | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 |  | 3521.6 | 7.04 | 1.006 | GRAIN (noise 7.04) |
| 24 | cons-steel-frame-corner | construction | 2 | 1668 | 1668 | 1600 | 422 | 390 | 1170 | 895 | 4039.3 | 4.21 | 1.065 | GRAIN (noise 4.21) |
| 25 | build-stud-walls | buildout | 2 | 2560 | 2560 | 1600 | 519 | 390 | 1170 | 806 | 2992.9 | 4.53 | 1.066 | GRAIN (noise 4.53) |
| 26 | job-anchor-columbia-md-p1-4 | construction | 2 | 2295 | 2295 | 1600 | 576 | 390 | 1170 | 582 | 1685.6 | 3.9 | 1.082 | GRAIN (noise 3.9) |
| 27 | job-anchor-bridgeville-pa-2-p3-4 | buildout | 2 | 1440 | 1440 | 960 | 389 | 239 | 778 | 582 | 233.8 | 0.75 | 1.013 | SOFT (lap 233.8) |
| 28 | job-anchor-sunnyside-ny-p5-2 | buildout | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 582 | 2946 | 5.02 | 1.011 | GRAIN (noise 5.02) |
| 29 | job-anchor-buffalo-ny-p4-2 | buildout | 2 | 4096 | 4096 | 1600 | 576 | 390 | 1170 | 582 | 328.9 | 0.79 | 1.067 | SOFT (lap 328.9) |
| 30 | job-anchor-somers-point-nj-p2-2 | construction | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 773 | 2529.5 | 3.68 | 1.033 | GRAIN (noise 3.68) |
| 31 | job-restaurant-ocean-city-nj-p4-1 | buildout | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 829 | 166.5 | 0.63 | 1.123 | SOFT (lap 166.5) |
| 32 | job-restaurant-ocean-city-nj-p5-2 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 582 | 227.3 | 0.53 | 1.202 | SOFT (lap 227.3); BLOCKY (1.202) |
| 33 | job-restaurant-ocean-city-nj-p5-4 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 582 | 194.1 | 0.58 | 1.222 | SOFT (lap 194.1); BLOCKY (1.222) |
| 34 | news-dwwobeledz | news | 1 | 203 (up) | 812 | 812 | 576 | 390 | 1170 | 1108 | 369.6 | 0.63 | 1.24 | SMALL (812px file for 1170px need); BLOCKY (1.24) |
| 35 | cons-slab-heat-grid | construction | 1 | 960 | 960 | 960 | 389 | 390 | 1170 |  | 2082.3 | 2.82 | 1.26 | BLOCKY (1.26) |
| 36 | build-blue-wrap | buildout | 1 | 1536 | 1536 | 960 | 422 | 390 | 1170 |  | 3306.4 | 6.09 | 1.028 | GRAIN (noise 6.09) |
| 37 | comp-floor-glass | completed | 1 | 1440 | 1440 | 960 | 438 | 390 | 1170 | 1653 | 533.5 | 0.85 | 1.251 | BLOCKY (1.251) |
| 38 | facility-nmboc-building | facility | 1 | 2160 | 2160 | 1600 | 521 | 390 | 1170 | 1965 | 2305.3 | 5.07 | 1.058 | GRAIN (noise 5.07) |
| 39 | job-restaurant-ocean-city-nj-p4-2 | buildout | 1 | 1440 | 1440 | 960 | 352 | 195 | 704 | 582 | 159 | 0.57 | 1.132 | SOFT (lap 159) |
| 40 | job-restaurant-ocean-city-nj-p5-6 | buildout | 1 | 1440 | 1440 | 960 | 352 | 195 | 704 | 582 | 242.3 | 1.04 | 1.126 | SOFT (lap 242.3) |
| 41 | brand-ulta-storefront | brand | 1 | 2016 | 2016 | 1600 | 389 | 239 | 778 |  | 1210.8 | 1.72 | 1.197 | BLOCKY (1.197) |
| 42 | brand-michaels-brick | brand | 1 | 2048 | 2048 | 1600 | 438 | 269 | 876 |  | 3567.5 | 6.33 | 1.046 | GRAIN (noise 6.33) |

### Every photo on the site
| slug | cat | pages | own px | master px | widest webp | css@1280 | css@390 | need px | lap | noise | block | flags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| brand-cava-storefront | brand | 1 | 2560 | 2560 | 1600 | 389 | 239 | 778 | 920.8 | 1.79 | 1.065 |  |
| brand-dds-cheltenham-floor | brand | 6 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1372.8 | 4.24 | 0.928 | GRAIN |
| brand-dds-cheltenham-shell | brand | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 3521.6 | 7.04 | 1.006 | GRAIN |
| brand-fivebelow-gaithersburg-floor | brand | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1026.6 | 2.65 | 1.002 |  |
| brand-fivebelow-gaithersburg-wall | brand | 9 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1144.9 | 2.72 | 1.085 |  |
| brand-fivebelow-staten-island-front | brand | 7 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1240.4 | 1.63 | 1.037 |  |
| brand-fivebelow-staten-island-inside | brand | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1142.7 | 2.6 | 1.01 |  |
| brand-michaels-brick | brand | 1 | 2048 | 2048 | 1600 | 438 | 269 | 876 | 3567.5 | 6.33 | 1.046 | GRAIN |
| brand-michaels-storefront | brand | 1 | 2560 | 2560 | 1600 | 389 | 239 | 778 | 598.1 | 0.75 | 1.017 |  |
| brand-petco-storefront | brand | 1 | 0 (up) | 2230 | 1600 | 339 | 208 | 678 | 795.6 | 1.22 | 1.095 |  |
| brand-starbucks-galloway-demo | brand | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 781.2 | 2.58 | 1.035 |  |
| brand-tjmaxx-storefront | brand | 1 | 2560 | 2560 | 1600 | 389 | 239 | 778 | 606.5 | 0.82 | 1.052 |  |
| brand-ulta-storefront | brand | 1 | 2016 | 2016 | 1600 | 389 | 239 | 778 | 1210.8 | 1.72 | 1.197 | BLOCKY |
| build-blue-wrap | buildout | 1 | 1536 | 1536 | 960 | 422 | 390 | 1170 | 3306.4 | 6.09 | 1.028 | GRAIN |
| build-ceiling-conduit | buildout | 0 | 338 (up) | 700 | 700 | 292 | 179 | 584 | 419.3 | 1.07 | 1.07 |  |
| build-ceiling-ducts | buildout | 0 | 338 (up) | 700 | 700 | 292 | 179 | 584 | 531.3 | 0.72 | 0.944 |  |
| build-ceiling-lights | buildout | 0 | 338 (up) | 900 | 900 | 292 | 179 | 584 | 460.2 | 1.17 | 1.089 |  |
| build-ceiling-work | buildout | 2 | 1536 | 1536 | 960 | 512 | 390 | 1170 | 533.4 | 1.13 | 0.974 |  |
| build-closing-in | buildout | 2 | 2000 | 2000 | 1600 | 512 | 390 | 1170 | 998.8 | 1.38 | 1.056 |  |
| build-display-cases | buildout | 3 | 2560 | 2560 | 1600 | 512 | 390 | 1170 | 1133.4 | 1.54 | 1.092 |  |
| build-ductwork-shell | buildout | 1 | 1440 | 1440 | 960 | 438 | 390 | 1170 | 1254 | 2.26 | 1.123 |  |
| build-entry-vestibule | buildout | 2 | 1500 | 1500 | 960 | 422 | 390 | 1170 | 596.1 | 0.9 | 1.064 |  |
| build-fixtures-white | buildout | 3 | 1920 | 1920 | 1600 | 512 | 390 | 1170 | 392.2 | 1.1 | 1.063 |  |
| build-green-wrap | buildout | 1 | 1920 | 1920 | 1600 | 422 | 390 | 1170 | 951.6 | 2.2 | 1.102 |  |
| build-ladder-sign | buildout | 0 | 480 | 480 | 480 | 292 | 179 | 584 | 1032.1 | 2.81 | 0.878 |  |
| build-lift-red-wall | buildout | 0 | 480 (up) | 700 | 700 | 292 | 179 | 584 | 830.7 | 1.78 | 1 |  |
| build-metal-stud-rooms | buildout | 2 | 2048 | 2048 | 1600 | 512 | 390 | 1170 | 1829.6 | 2.53 | 1.066 |  |
| build-open-shell | buildout | 2 | 2560 | 2560 | 1600 | 519 | 390 | 1170 | 1684.4 | 2.8 | 1.047 |  |
| build-pipe-runs | buildout | 0 | 338 | 338 | 480 | 292 | 179 | 584 | 635.7 | 1.66 | 1.133 |  |
| build-reface-lift-blue | buildout | 1 | 2000 | 2000 | 1600 | 422 | 390 | 1170 | 2612.2 | 3.56 | 1.089 |  |
| build-reface-lift-red | buildout | 2 | 2000 (up) | 2400 | 2400 | 1280 | 390 | 2560 | 2682 | 3.33 | 1.049 |  |
| build-sheathing-lift | buildout | 1 | 1280 | 1280 | 960 | 422 | 390 | 1170 | 1043.5 | 1.54 | 1.032 |  |
| build-shell-materials | buildout | 1 | 2048 | 2048 | 1600 | 519 | 390 | 1170 | 1912.1 | 3.47 | 1.051 |  |
| build-shelving-install | buildout | 2 | 1536 | 1536 | 960 | 512 | 390 | 1170 | 782.4 | 2.05 | 0.956 |  |
| build-slatwall | buildout | 3 | 1536 | 1536 | 960 | 422 | 390 | 1170 | 935.3 | 1.65 | 1.01 |  |
| build-storefront-glass | buildout | 2 | 2048 | 2048 | 1600 | 422 | 390 | 1170 | 2110.9 | 1.74 | 1.051 |  |
| build-stud-grid | buildout | 1 | 1024 (up) | 1500 | 1500 | 422 | 390 | 1170 | 2726.2 | 3.14 | 0.996 |  |
| build-stud-walls | buildout | 2 | 2560 | 2560 | 1600 | 519 | 390 | 1170 | 2992.9 | 4.53 | 1.066 | GRAIN |
| build-wall-finish | buildout | 2 | 1920 (up) | 2400 | 2400 | 1280 | 390 | 2560 | 2054.1 | 1.99 | 0.968 |  |
| comp-burlington | completed | 3 | 2560 | 2560 | 1600 | 422 | 390 | 1170 | 1109.9 | 1.69 | 1.031 |  |
| comp-corner-building | completed | 2 | 640 (up) | 1500 | 1500 | 704 | 390 | 1408 | 1267.5 | 1.68 | 1.087 |  |
| comp-floor-glass | completed | 1 | 1440 | 1440 | 960 | 438 | 390 | 1170 | 533.5 | 0.85 | 1.251 | BLOCKY |
| comp-homesense | completed | 2 | 2560 | 2560 | 1600 | 422 | 390 | 1170 | 638.7 | 0.59 | 1.069 |  |
| comp-medical-retail | completed | 3 | 2560 | 2560 | 1600 | 704 | 390 | 1408 | 1145.3 | 1.2 | 1.076 |  |
| comp-mod-pizza | completed | 3 | 2560 | 2560 | 1600 | 704 | 390 | 1408 | 1349.7 | 2.19 | 1.082 |  |
| comp-restaurant-pad | completed | 3 | 2048 | 2048 | 1600 | 704 | 390 | 1408 | 658.5 | 1.7 | 1.124 |  |
| comp-strip-center | completed | 1 | 2048 | 2048 | 1600 | 438 | 269 | 876 | 1035.2 | 2.67 | 1.128 |  |
| comp-trader-joes | completed | 2 | 2560 | 2560 | 1600 | 422 | 390 | 1170 | 896.4 | 2.06 | 1.095 |  |
| comp-ulta | completed | 2 | 2560 | 2560 | 1600 | 422 | 390 | 1170 | 681.9 | 0.88 | 1.081 |  |
| cons-demo-wall | construction | 3 | 480 (up) | 1600 | 1600 | 480 | 390 | 1170 | 476.1 | 1.34 | 1.135 |  |
| cons-framing-banner | construction | 4 | 2048 | 2048 | 1600 | 1280 | 390 | 2560 | 3380.1 | 3.4 | 1.078 | SMALL |
| cons-framing-crew | construction | 1 | 640 (up) | 900 | 900 | 389 | 390 | 1170 | 1143.9 | 1.41 | 1.015 |  |
| cons-roof-parapet | construction | 3 | 1024 (up) | 1500 | 1500 | 422 | 390 | 1170 | 1587.8 | 1.94 | 1.073 |  |
| cons-site-gravel-facade | construction | 3 | 2048 | 2048 | 1600 | 480 | 390 | 1170 | 3865.8 | 5.43 | 1.049 | GRAIN |
| cons-site-wood-frame | construction | 4 | 1920 | 1920 | 1600 | 480 | 390 | 1170 | 1635 | 3.38 | 1 |  |
| cons-slab-heat-grid | construction | 1 | 960 | 960 | 960 | 389 | 390 | 1170 | 2082.3 | 2.82 | 1.26 | BLOCKY |
| cons-steel-frame-corner | construction | 2 | 1668 | 1668 | 1600 | 422 | 390 | 1170 | 4039.3 | 4.21 | 1.065 | GRAIN |
| cons-steel-frame-lift | construction | 3 | 2048 | 2048 | 1600 | 1280 | 390 | 2560 | 2494.4 | 2.64 | 1.047 | SMALL |
| cons-steel-frame-two-story | construction | 3 | 2560 | 2560 | 1600 | 1280 | 390 | 2560 | 3422.4 | 3.61 | 1.061 | SMALL GRAIN |
| facility-nmboc-building | facility | 1 | 2160 | 2160 | 1600 | 521 | 390 | 1170 | 2305.3 | 5.07 | 1.058 | GRAIN |
| job-anchor-brick-nj-p4-1 | buildout | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 248.2 | 0.65 | 1.082 | SOFT |
| job-anchor-brick-nj-p4-2 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 347.1 | 1.21 | 1.118 |  |
| job-anchor-brick-nj-p5-1 | buildout | 7 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 415.9 | 0.92 | 1.007 |  |
| job-anchor-bridgeville-pa-2-p1-1 | construction | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 376.7 | 0.87 | 1.055 |  |
| job-anchor-bridgeville-pa-2-p3-1 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 617.3 | 1.36 | 1.14 |  |
| job-anchor-bridgeville-pa-2-p3-2 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 351.8 | 0.9 | 1.095 |  |
| job-anchor-bridgeville-pa-2-p3-3 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 758.3 | 0.73 | 1.049 |  |
| job-anchor-bridgeville-pa-2-p3-4 | buildout | 2 | 1440 | 1440 | 960 | 389 | 239 | 778 | 233.8 | 0.75 | 1.013 | SOFT |
| job-anchor-bridgeville-pa-2-p4-1 | buildout | 10 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 598 | 0.99 | 1.077 |  |
| job-anchor-bridgeville-pa-2-p4-2 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 113.1 | 0.44 | 1.17 | SOFT BLOCKY |
| job-anchor-bridgeville-pa-p5-1 | buildout | 5 | 4080 | 4080 | 1600 | 576 | 520 | 1560 | 914.1 | 2.24 | 1.055 |  |
| job-anchor-bridgeville-pa-p6-1 | completed | 11 | 1440 (up) | 2300 | 2300 | 576 | 516 | 1548 | 1197.4 | 1.19 | 1.095 |  |
| job-anchor-bridgeville-pa-p6-2 | completed | 7 | 1125 | 1125 | 960 | 576 | 520 | 1560 | 1002 | 2.05 | 1.017 | SMALL |
| job-anchor-bridgeville-pa-p6-3 | completed | 5 | 1129 | 1129 | 960 | 576 | 390 | 1170 | 732.1 | 1.54 | 1.041 |  |
| job-anchor-bridgeville-pa-p6-4 | completed | 3 | 1129 | 1129 | 960 | 576 | 390 | 1170 | 1027.1 | 2.29 | 1.036 |  |
| job-anchor-bridgeville-pa-p6-5 | completed | 3 | 1129 | 1129 | 960 | 576 | 390 | 1170 | 1278.5 | 2.49 | 1.014 |  |
| job-anchor-buffalo-ny-p4-1 | buildout | 6 | 2014 | 2014 | 1600 | 576 | 390 | 1170 | 775.9 | 1.48 | 1.044 |  |
| job-anchor-buffalo-ny-p4-2 | buildout | 2 | 4096 | 4096 | 1600 | 576 | 390 | 1170 | 328.9 | 0.79 | 1.067 | SOFT |
| job-anchor-buffalo-ny-p4-3 | buildout | 2 | 4096 | 4096 | 1600 | 576 | 390 | 1170 | 391.7 | 0.94 | 1.01 |  |
| job-anchor-buffalo-ny-p5-1 | buildout | 7 | 4096 | 4096 | 1600 | 395 | 390 | 1170 | 499.4 | 1.06 | 1.014 |  |
| job-anchor-buffalo-ny-p5-2 | buildout | 2 | 4096 | 4096 | 1600 | 352 | 195 | 704 | 865.5 | 1.82 | 0.936 |  |
| job-anchor-cheektowaga-ny-p6-1 | completed | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 255.8 | 0.61 | 1.164 | SOFT BLOCKY |
| job-anchor-cheektowaga-ny-p6-2 | completed | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 460.6 | 1.05 | 1.046 |  |
| job-anchor-cheektowaga-ny-p6-3 | completed | 9 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 412.3 | 1.04 | 1.114 |  |
| job-anchor-cheektowaga-ny-p6-4 | completed | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 462.1 | 1.14 | 1.067 |  |
| job-anchor-cheektowaga-ny-p6-5 | completed | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 613 | 1.28 | 1.068 |  |
| job-anchor-cheektowaga-ny-p6-6 | completed | 3 | 1440 | 1440 | 960 | 384 | 390 | 1170 | 477.5 | 1.29 | 1.062 |  |
| job-anchor-columbia-md-p1-1 | construction | 5 | 3060 | 3060 | 1600 | 576 | 390 | 1170 | 275.7 | 0.6 | 1.059 | SOFT |
| job-anchor-columbia-md-p1-2 | construction | 5 | 2295 | 2295 | 1600 | 576 | 390 | 1170 | 746.4 | 1.76 | 1.022 |  |
| job-anchor-columbia-md-p1-3 | construction | 2 | 2295 | 2295 | 1600 | 352 | 195 | 704 | 1004.7 | 2.5 | 1.145 |  |
| job-anchor-columbia-md-p1-4 | construction | 2 | 2295 | 2295 | 1600 | 576 | 390 | 1170 | 1685.6 | 3.9 | 1.082 | GRAIN |
| job-anchor-columbia-md-p1-5 | construction | 2 | 3060 | 3060 | 1600 | 352 | 195 | 704 | 500.2 | 1.13 | 1.137 |  |
| job-anchor-columbia-md-p2-1 | construction | 4 | 2295 | 2295 | 1600 | 576 | 390 | 1170 | 532.5 | 1.15 | 1.151 | BLOCKY |
| job-anchor-columbia-md-p3-1 | buildout | 10 | 2295 | 2295 | 1600 | 806 | 390 | 1612 | 1964.1 | 2.48 | 1.068 |  |
| job-anchor-howell-nj-p2-1 | construction | 6 | 4032 | 4032 | 1600 | 576 | 390 | 1170 | 1541.4 | 2.6 | 1.026 |  |
| job-anchor-howell-nj-p2-2 | construction | 3 | 1290 | 1290 | 960 | 576 | 390 | 1170 | 381.1 | 0.81 | 0.985 |  |
| job-anchor-howell-nj-p3-1 | buildout | 15 | 1447 (up) | 1900 | 1900 | 602 | 390 | 1204 | 1045.5 | 2.05 | 1.096 |  |
| job-anchor-lake-grove-ny-p2-1 | buildout | 9 | 2160 | 2160 | 1600 | 576 | 519 | 1557 | 1883.5 | 3.36 | 1.025 |  |
| job-anchor-montgomery-village-md-p6-1 | completed | 11 | 1448 | 1448 | 960 | 576 | 390 | 1170 | 1532.7 | 2.86 | 1.065 |  |
| job-anchor-montgomery-village-md-p6-2 | completed | 6 | 2048 | 2048 | 1600 | 576 | 390 | 1170 | 404.7 | 1.35 | 1.121 |  |
| job-anchor-montgomery-village-md-p6-3 | completed | 4 | 2048 | 2048 | 1600 | 576 | 390 | 1170 | 596.2 | 1.56 | 1.068 |  |
| job-anchor-montgomery-village-md-p6-4 | completed | 3 | 2048 | 2048 | 1600 | 576 | 390 | 1170 | 733.6 | 1.5 | 1.056 |  |
| job-anchor-montgomery-village-md-p6-5 | completed | 3 | 2048 | 2048 | 1600 | 576 | 390 | 1170 | 499.3 | 1.37 | 1.082 |  |
| job-anchor-montgomery-village-md-p6-6 | completed | 3 | 2048 | 2048 | 1600 | 389 | 390 | 1170 | 508.8 | 1.32 | 1.067 |  |
| job-anchor-parsippany-nj-p2-1 | construction | 5 | 3024 | 3024 | 1600 | 576 | 390 | 1170 | 2301.2 | 2.79 | 1.055 |  |
| job-anchor-parsippany-nj-p3-1 | buildout | 4 | 4032 | 4032 | 1600 | 576 | 390 | 1170 | 2906.5 | 3.25 | 1.09 |  |
| job-anchor-parsippany-nj-p3-2 | buildout | 3 | 4032 | 4032 | 1600 | 576 | 390 | 1170 | 1328 | 2.19 | 1.086 |  |
| job-anchor-parsippany-nj-p3-3 | buildout | 3 | 4032 | 4032 | 1600 | 576 | 390 | 1170 | 3335.8 | 5.2 | 1.056 | GRAIN |
| job-anchor-parsippany-nj-p4-1 | buildout | 12 | 3024 | 3024 | 1600 | 576 | 390 | 1170 | 261.4 | 0.44 | 1.134 | SOFT |
| job-anchor-somers-point-nj-p1-1 | construction | 4 | 1440 (up) | 2000 | 2000 | 576 | 390 | 1170 | 1407.6 | 1.62 | 1.092 |  |
| job-anchor-somers-point-nj-p2-1 | construction | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1179.9 | 1.98 | 1.091 |  |
| job-anchor-somers-point-nj-p2-2 | construction | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 2529.5 | 3.68 | 1.033 | GRAIN |
| job-anchor-somers-point-nj-p2-3 | construction | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1221.7 | 2.06 | 1.004 |  |
| job-anchor-somers-point-nj-p2-4 | construction | 2 | 1440 | 1440 | 960 | 517 | 318 | 1034 | 937.6 | 1.75 | 1.04 |  |
| job-anchor-somers-point-nj-p2-5 | construction | 2 | 1440 | 1440 | 960 | 517 | 318 | 1034 | 1742.7 | 3.31 | 1.09 |  |
| job-anchor-somers-point-nj-p3-1 | buildout | 11 | 1440 | 1440 | 960 | 576 | 518 | 1554 | 1303.9 | 2.24 | 1.095 | SMALL |
| job-anchor-somers-point-nj-p3-2 | buildout | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 353.4 | 0.82 | 1.119 |  |
| job-anchor-sunnyside-ny-p1-1 | construction | 5 | 1125 | 1125 | 960 | 576 | 390 | 1170 | 740.3 | 1.39 | 0.982 |  |
| job-anchor-sunnyside-ny-p2-1 | construction | 2 | 3024 | 3024 | 1600 | 352 | 195 | 704 | 1331.6 | 1.78 | 1.046 |  |
| job-anchor-sunnyside-ny-p3-1 | buildout | 2 | 2000 | 2000 | 1600 | 389 | 239 | 778 | 1939.7 | 3.18 | 1.063 |  |
| job-anchor-sunnyside-ny-p3-2 | buildout | 2 | 1125 | 1125 | 960 | 352 | 195 | 704 | 873.7 | 1.93 | 1.071 |  |
| job-anchor-sunnyside-ny-p5-1 | buildout | 5 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 2468.1 | 5.1 | 1.057 | GRAIN |
| job-anchor-sunnyside-ny-p5-10 | buildout | 3 | 3024 | 3024 | 1600 | 480 | 390 | 1170 | 558.3 | 1.23 | 1.1 |  |
| job-anchor-sunnyside-ny-p5-2 | buildout | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 2946 | 5.02 | 1.011 | GRAIN |
| job-anchor-sunnyside-ny-p5-3 | buildout | 17 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1857.4 | 3.06 | 1.093 |  |
| job-anchor-sunnyside-ny-p5-4 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1468.4 | 2.18 | 1.082 |  |
| job-anchor-sunnyside-ny-p5-5 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 1249.4 | 2.24 | 1.047 |  |
| job-anchor-sunnyside-ny-p5-6 | buildout | 3 | 1440 | 1440 | 960 | 389 | 390 | 1170 | 1617.2 | 2.52 | 1.049 |  |
| job-anchor-sunnyside-ny-p5-7 | buildout | 3 | 1440 | 1440 | 960 | 480 | 390 | 1170 | 1247.7 | 2.1 | 1.063 |  |
| job-anchor-sunnyside-ny-p5-8 | buildout | 3 | 1440 | 1440 | 960 | 389 | 390 | 1170 | 1105.4 | 1.81 | 1.033 |  |
| job-anchor-sunnyside-ny-p5-9 | buildout | 3 | 1488 | 1488 | 960 | 480 | 390 | 1170 | 1695.8 | 2.91 | 1.092 |  |
| job-restaurant-ocean-city-nj-p4-1 | buildout | 2 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 166.5 | 0.63 | 1.123 | SOFT |
| job-restaurant-ocean-city-nj-p4-2 | buildout | 1 | 1440 | 1440 | 960 | 352 | 195 | 704 | 159 | 0.57 | 1.132 | SOFT |
| job-restaurant-ocean-city-nj-p5-1 | buildout | 4 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 330.2 | 0.77 | 1.074 | SOFT |
| job-restaurant-ocean-city-nj-p5-2 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 227.3 | 0.53 | 1.202 | SOFT BLOCKY |
| job-restaurant-ocean-city-nj-p5-3 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 385.9 | 0.89 | 1.144 |  |
| job-restaurant-ocean-city-nj-p5-4 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 194.1 | 0.58 | 1.222 | SOFT BLOCKY |
| job-restaurant-ocean-city-nj-p5-5 | buildout | 1 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 554.3 | 1.69 | 1.08 |  |
| job-restaurant-ocean-city-nj-p5-6 | buildout | 1 | 1440 | 1440 | 960 | 352 | 195 | 704 | 242.3 | 1.04 | 1.126 | SOFT |
| job-strip-middletown-pa-p4-1 | buildout | 3 | 1440 | 1440 | 960 | 576 | 390 | 1170 | 293.2 | 0.78 | 1.043 | SOFT |
| maint-cabinet-repair | maintenance | 5 | 1440 (up) | 2400 | 2400 | 1280 | 390 | 2560 | 950 | 1.86 | 1.059 |  |
| maint-ceiling-lift | maintenance | 4 | 2000 | 2000 | 1600 | 1280 | 390 | 2560 | 1952.9 | 3.18 | 1.062 | SMALL |
| maint-restroom-repair | maintenance | 6 | 1440 | 1440 | 960 | 717 | 390 | 1434 | 1289.9 | 2.46 | 0.982 | SMALL |
| maint-scaffold-repair | maintenance | 4 | 1440 | 1440 | 960 | 704 | 390 | 1408 | 1309.5 | 2.96 | 1.056 | SMALL |
| maint-stair-rail | maintenance | 4 | 1920 | 1920 | 1600 | 717 | 390 | 1434 | 959.6 | 2.84 | 0.974 |  |
| maint-window-glass | maintenance | 3 | 923 | 923 | 768 | 512 | 390 | 1170 | 362 | 1.06 | 1.068 | SMALL |
| maint-window-service | maintenance | 5 | 1790 | 1790 | 1600 | 717 | 390 | 1434 | 843.9 | 1.18 | 1.059 |  |
| news-dan5ixkdlx6 | news | 0 | 480 (up) | 900 | 900 | 0 | 0 | 0 | 1374.2 | 3.24 | 1.005 |  |
| news-ddfgcxtpa7m | news | 0 | 453 (up) | 1100 | 1100 | 0 | 0 | 0 | 395.3 | 0.59 | 1.24 | BLOCKY |
| news-ddmv3wzo_ac | news | 1 | 640 (up) | 1100 | 1100 | 576 | 390 | 1170 | 2953.5 | 3.21 | 1.056 |  |
| news-dgf7lo3jel7 | news | 0 | 640 (up) | 1100 | 1100 | 0 | 0 | 0 | 3720.4 | 2.24 | 1.036 |  |
| news-du6btd3dnyl | news | 0 | 640 (up) | 1100 | 1100 | 0 | 0 | 0 | 1064.2 | 0.95 | 0.983 |  |
| news-dueafhpdnty | news | 0 | 640 (up) | 1100 | 1100 | 0 | 0 | 0 | 1357 | 1.2 | 1.08 |  |
| news-duhegthjdeb | news | 0 | 640 (up) | 2000 | 2000 | 0 | 0 | 0 | 1698.6 | 1.5 | 0.97 |  |
| news-dvegebkjoyv | news | 0 | 640 (up) | 1100 | 1100 | 0 | 0 | 0 | 1845.6 | 1.98 | 1.024 |  |
| news-dvgetb4jsmz | news | 0 | 640 (up) | 1100 | 1100 | 0 | 0 | 0 | 679.8 | 0.67 | 1.149 |  |
| news-dvtm3bhdlon | news | 0 | 640 (up) | 2000 | 2000 | 0 | 0 | 0 | 1625.2 | 1.89 | 1.064 |  |
| news-dwwobeledz | news | 1 | 203 (up) | 812 | 812 | 576 | 390 | 1170 | 369.6 | 0.63 | 1.24 | SMALL BLOCKY |
| news-dy2istzfht7 | news | 3 | 152 (up) | 608 | 608 | 576 | 390 | 1170 | 2542.2 | 4.1 | 1.08 | SMALL GRAIN |
| team-field-measure | team | 2 | 720 (up) | 1500 | 1500 | 589 | 390 | 1178 | 2381.3 | 3.17 | 1.06 |  |

