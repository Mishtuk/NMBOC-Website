# Photo curation (Q3, 2026-12-15)

Photo editor / art director pass. Read-only: no site code, data, built HTML or downloads/ changed, no Chrome. Inputs: `docs/review/q3/inventory.md`, `docs/research/photos-q3.md`, `.work/q3/quality.json`, `demo/public/data/jobs.json`, `demo/src/pages/*.html` markers, `tools/seo-pages.mjs` and `tools/fill-photos.mjs` (how cards pick a cover).

Sheets looked at:
- `.work/q3/sheets/unused-01.jpg`, `unused-02.jpg`, `unused-03.jpg` (50 originals not on the site)
- `.work/q3/sheets/flagged-01.jpg`, `flagged-02.jpg`, `flagged-03.jpg` (42 flagged site photos, whole + 100% crop)
- `V:/Temp/claude-code/q3/sheet-nm-0.jpg`, `sheet-nm-1.jpg` (36 new nmboc.com downloads)
- My own checks, in `V:/Temp/claude-code/q3/curate/`: `c1.jpg`, `c2.jpg`, `c3.jpg` (picks at 620 px), `c4.jpg` (May 4 facade beside Somers Point p1-1), `z1.jpg`, `z2.jpg` (100% crops for faces, plates, watermarks, grain), `jobs.jpg` (32 job covers and alternates). Scripts there: `big.mjs`, `crops.mjs`, `est.mjs` (webp byte estimates, nothing written to the site).

## Headline

- 26 picks (A), all NMBOC's own published photos: 1 ground-up steel shot (the site has none), 1 new maintenance shot, 8 build-out shots, 6 that add to existing jobs (Somers Point x2, Five Below x3, Starbucks x1), 1 that joins the Ocean City restaurant job by sight, 9 finished store and strip fronts.
- 2 of the picks fix weak covers by themselves: the Somers Point "Front of Ross" becomes that job's cover (sharper, 2560 px, and lighter: 47 KB vs 60 KB at 960), and the Ocean City cover moves from the soft p5-1 to p5-3 (52 KB vs 61 KB).
- Found on the way: `build-blue-wrap` (tour) and `brand-dds-cheltenham-shell` are the same picture (nmboc.com copy and Instagram copy). The Buffalo job card shows `job-anchor-buffalo-ny-p5-1`, a noLead photo, because `fill-photos.mjs` `jobPhotos()` ignores `photo-flags.json` while `seo-pages.mjs` `cover()` honours it.
- The repeats come mostly from one mechanism: every job card shows the job's single cover, and every job page lists 3 related-job cards (51 cards on 17 pages), plus each state page shows a job cover as its head and again as a card. The fix is to rotate the card photo (C1), not to hand-edit pages.

## A. Picks

Ladder for every pick: the existing one (480/768/960/1600 webp, quality ~72, metadata stripped, sRGB, never wider than the source or master), lazy below the fold. Crops are pixel boxes on the original: left, top, width, height. Source URL goes into media.json `source` for each. Alt texts describe what is visible and never name a tenant as an NMBOC client, except on job photos whose job is already named by NMBOC's own post.

| # | slug | source file (downloads/media/...) | source URL | cat | phase | job / brand | crop | alt | focal | adds variety where |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | cons-steel-frame-crane | q3/nmboc/FC-14-scaled.jpg (2560x1920) | https://www.nmboc.com/wp-content/uploads/2026/06/FC-14-scaled.jpg | construction | 2 | - | none | Steel frame of a new retail building going up beside a mobile crane, behind a fenced site | 0.40, 0.45 | Home service card (ground-up), commercial-construction head slide 3, careers construction slides, tour phase 2 |
| 2 | maint-facade-lift | q3/nmboc/Maintenance-1-scaled.jpg (2560x1826) | https://www.nmboc.com/wp-content/uploads/2026/06/Maintenance-1-scaled.jpg | maintenance | 7 | - | none | Technician in a boom lift repairing the stone-trimmed facade of a shopping-center store | 0.60, 0.35 | about team slides, facility-maintenance slides, Home maintenance row (slide 1), tour phase 7 |
| 3 | build-reface-yellow-band | q3/nmboc/3B86ABA6-7FB7-482C-9531-6D3D1842D137-1-scaled.jpeg (2560x1920) | https://www.nmboc.com/wp-content/uploads/2026/06/3B86ABA6-7FB7-482C-9531-6D3D1842D137-1-scaled.jpeg | buildout | 2 | - | 0, 0, 2100, 1575 (drops the white truck hood) | Store front being renovated behind a construction fence, a new yellow band over the entrance | 0.45, 0.50 | careers slides (row L159), tour phase 2 |
| 4 | build-facade-wrap | q3/nmboc/18A7A019-B07B-4EA5-8EB2-B06A6F392C18-1-scaled.jpeg (1920x2560) | https://www.nmboc.com/wp-content/uploads/2026/06/18A7A019-B07B-4EA5-8EB2-B06A6F392C18-1-scaled.jpeg | buildout | 3 | - | 0, 40, 1920, 1440 (drops the car hood) | Shopping-center store front with its new parapet in house wrap and new dark awnings | 0.50, 0.45 | tour phase 3 (replaces build-blue-wrap, the duplicate) |
| 5 | cons-roofline-parapet | q3/nmboc/9e4cb11a-8437-4441-b78b-e85893724087-1.jpg (1920x1440) | https://www.nmboc.com/wp-content/uploads/2026/06/9e4cb11a-8437-4441-b78b-e85893724087-1.jpg | construction | 2 | - | none | New parapet framing seen from the roof, a lift and the parking lot below | 0.55, 0.45 | commercial-construction "Roof and slab" slides (only 2 photos today), tour phase 2 |
| 6 | build-atrium-entry | q3/nmboc/A5735A7F-FBE5-4C64-B3EC-4B0BE63F767A-1.jpeg (1500x2000) | https://www.nmboc.com/wp-content/uploads/2026/06/A5735A7F-FBE5-4C64-B3EC-4B0BE63F767A-1.jpeg | buildout | 4 | - | none | Two-story glass entry inside a store under fit-out, saw stand and materials on the slab | 0.50, 0.55 | careers slides (L159, portrait 4/5 fits), tour phase 4. Two workers mid-distance: tile and slide use only, never a hero |
| 7 | build-entry-doors-framing | q3/nmboc/515439780_1257553882605296_53130626280453223_n.jpg (2048x1536) | https://www.nmboc.com/wp-content/uploads/2026/06/515439780_1257553882605296_53130626280453223_n.jpg | buildout | 4 | - | none | Steel stud framing above a new pair of automatic sliding entry doors, seen from inside | 0.50, 0.60 | careers build slides (replaces the menu photo build-display-cases), tour phase 4 |
| 8 | build-sales-floor-fixtures | q3/nmboc/Trifold-FC-Image-2-scaled.png (1754x2560) | https://www.nmboc.com/wp-content/uploads/2026/06/Trifold-FC-Image-2-scaled.png | buildout | 5 | - | none (no text baked in; one person tiny at centre) | Sales floor with orange and green walls, pendant lights and empty fixtures being set | 0.50, 0.60 | retail-build-outs head slides (replaces build-fixtures-white, not slide 1), careers L159, tour phase 5. Needs the denoise in B first |
| 9 | build-burlington-facade-banner | q3/nmboc/1752433216761-2.jpeg (1280x960) | https://www.nmboc.com/wp-content/uploads/2026/06/1752433216761-2.jpeg | buildout | 2 | - / burlington (sign seen, town not stated) | none | Store facade refaced in white behind a fence with an NMBOC site banner and a Burlington now-hiring sign | 0.50, 0.55 | about "Big box retail" slides. Tile use only (own px cover a 22vw tile at 2x; no upscale) |
| 10 | build-burlington-facade-lift | q3/nmboc/1752433216609-1.jpeg (1280x960) | https://www.nmboc.com/wp-content/uploads/2026/06/1752433216609-1.jpeg | buildout | 2 | - / burlington | none | Crew in two lifts refacing a white store facade, NMBOC banner on the site fence | 0.55, 0.40 | tour phase 2 |
| 11 | job-anchor-somers-point-nj-p4-1 | q3/nmboc/Front-of-Ross-Somers-Point-NJ-scaled.jpg (2560x1441) | https://www.nmboc.com/wp-content/uploads/2026/06/Front-of-Ross-Somers-Point-NJ-scaled.jpg | buildout | 4 | anchor-somers-point-nj / Ross (NMBOC's own file name) | 420, 0, 2140, 1441 (crops off the "Galaxy Z Fold4" watermark; never cloned out) | Ross, Somers Point NJ: repainted store front with the entry boarded, before the storefront goes in | 0.50, 0.45 | becomes the job's cover (latest phase): job page head, cards. 960 webp est. 47 KB vs 60 KB for today's cover p3-1, so the LCP gets lighter |
| 12 | job-anchor-somers-point-nj-p2-6 | brands/_candidates/20260504_162655-1-scaled.jpg (2560x1441) | https://www.nmboc.com/wp-content/uploads/2026/06/20260504_162655-1-scaled.jpg | construction | 2 | anchor-somers-point-nj / Ross | 380, 0, 2180, 1441 (watermark) | Ross, Somers Point NJ: scaffold and lift along the facade while new sheathing goes on | 0.45, 0.45 | job gallery and card rotation. Same building as #11 (same crosswalk, awning and phone watermark, May 4 2026 in the file name, job month 2026-05); a match by sight, the post does not say it |
| 13 | brand-fivebelow-gaithersburg-grind | brands/five-below/CgIR60aM2Y0_1.jpg (1440x1080) | https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/ | brand | 4 | strip-gaithersburg-md / five-below | none | Five Below, Gaithersburg MD: floor grinders and materials on the open sales floor | 0.50, 0.60 | national-accounts Gaithersburg slides, job gallery, card rotation (job has 2 photos today, cover on 9 pages) |
| 14 | brand-fivebelow-gaithersburg-polished | brands/five-below/CgIR60aM2Y0_2.jpg (1440x1080) | https://www.instagram.com/nmboc_/p/CgIR60aM2Y0/ | brand | 4 | strip-gaithersburg-md / five-below | none | Five Below, Gaithersburg MD: polished floor reflecting rows of new lights, sales floor still empty | 0.50, 0.55 | as #13. (Rejected earlier only as a brand-page lead: no sign in it) |
| 15 | brand-fivebelow-staten-island-shell | brands/five-below/CyTLsP5Mf8r_3.jpg (1440x1017) | https://www.instagram.com/nmboc_/p/CyTLsP5Mf8r/ | brand | 3 | strip-staten-island-ny / five-below | 0, 0, 1440, 880 (crops off the red camera date stamp) | Five Below, Staten Island NY: empty white shell with an open roof deck and polished floor, before fixtures | 0.50, 0.50 | job gallery, card rotation |
| 16 | brand-starbucks-galloway-gutted | brands/starbucks/CscGU-mLaQG_2.jpg (1440x1920) | https://www.instagram.com/nmboc_/p/CscGU-mLaQG/ | brand | 1 | pad-galloway-nj / starbucks | none | Starbucks, Galloway NJ: former bank space stripped to the insulation, ladder and duct overhead | 0.45, 0.50 | Home phase-1 row (replaces the soft columbia p1-1), tour phase 1, job gallery. Rejected earlier for "worker in frame": at 100% the worker is behind the column, back turned, no face |
| 17 | comp-village-tower | q3/nmboc/Completed-Projects-Greene-Turtle.jpg (2048x1366) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Greene-Turtle.jpg | completed | 6 | - | none | Brick shopping village with a clock tower, lawn and a curved brick path in evening light | 0.55, 0.40 | about "Retail property" slides, commercial-construction finished slides, tour phase 6 (replaces menu photo comp-burlington). Best-looking photo in the pool |
| 18 | comp-strip-dusk-stone | q3/nmboc/Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg (2048x1365) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-2.jpg | completed | 6 | - | none | Stone-and-glass anchor store front at dusk over an empty parking lot | 0.40, 0.55 | about "Big box retail" (replaces montgomery-village p6-1). The sign names a closed chain: slides only, never a caption |
| 19 | comp-strip-green-market | q3/nmboc/Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg (2048x1365) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-3.jpg | completed | 6 | - | none | Green and brick strip-center store fronts with awnings and bunting at dusk | 0.45, 0.50 | about "Grocery and specialty retail" (it is a market), tour phase 6 |
| 20 | comp-strip-brick-row | q3/nmboc/Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg (2048x1365) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Middletown-Strip-Mall-5.25.22-8.jpg | completed | 6 | - | none | New brick strip center with three store fronts and an empty parking lot under a clear sky | 0.50, 0.45 | about "National retail chains" (replaces the two Five Below covers), commercial-construction finished slides |
| 21 | comp-boardwalk-front | q3/nmboc/Completed-Projects-IMG_0576-scaled.jpeg (2560x1920) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0576-scaled.jpeg | completed | 6 | - | none | Wood-and-white restaurant front at the entrance of a boardwalk-style shopping walk | 0.55, 0.50 | about "Restaurant chains on retail pads" |
| 22 | comp-timber-restaurant | q3/nmboc/Completed-Projects-IMG_0579-scaled.jpeg (2560x1920) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-IMG_0579-scaled.jpeg | completed | 6 | - | none | Restaurant front with a reclaimed-wood sign panel and a timber pergola over the entry | 0.45, 0.45 | about "Restaurant chains on retail pads" (replaces brand-starbucks-galloway-demo, 5 pages) |
| 23 | comp-sandwich-shop | q3/nmboc/Completed-Projects-Capriottis-3.25.22-1-scaled.jpg (2560x1920) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Capriottis-3.25.22-1-scaled.jpg | completed | 6 | - | none | Brick-and-panel strip store front with red awnings, light snow on the walk | 0.45, 0.55 | about restaurants. Window posters (one shows a face, a few px at tile size): tile use only |
| 24 | comp-corner-tower-stone | q3/nmboc/Completed-Projects-Yardbird-5.25.22-1.jpg (480x640) | https://www.nmboc.com/wp-content/uploads/2026/06/Completed-Projects-Yardbird-5.25.22-1.jpg | completed | 6 | - | none | Stone-and-stucco corner restaurant with a tall tower sign block on a curved drive | 0.45, 0.45 | about "Shopping-center pad buildings" (2 photos today). Real-ESRGAN x4 first (B), ladder capped at 960 |
| 25 | job-restaurant-ocean-city-nj-p6-1 | q3/nmboc/landmark-cafe-completed.jpg (1024x768) | https://www.nmboc.com/wp-content/uploads/2026/06/landmark-cafe-completed.jpg | completed | 6 | restaurant-ocean-city-nj (by sight: same bentwood chairs, marble tables and white wainscot as p5-5) | none | Restaurant, Ocean City NJ: finished dining room with marble-top tables, bentwood chairs and a lounge sofa still in plastic | 0.40, 0.55 | job gallery and rotation. Do not name the cafe in copy (job-meta keeps "Restaurant"). Pin the job cover (C1): est. 78 KB at 960 is heavier than today's 61 KB, so it must not become the hero |
| 26 | build-tyvek-lift | brands/_candidates/Property-Management-Portfolios-1.jpg (1024x768) | https://www.nmboc.com/wp-content/uploads/2026/06/Property-Management-Portfolios-1.jpg | buildout | 3 | - | 0, 0, 860, 620 (drops the car hood and the truck) | Crew in a boom lift re-cladding a strip-center facade wrapped in house wrap | 0.55, 0.35 | about "Retail property management portfolios": it is the picture nmboc.com itself uses for that heading. Ladder 480/768 only (own 860) |

Phases covered by the picks: 1 (1), 2 (6), 3 (3), 4 (5), 5 (1), 6 (10), 7 (1). The thinnest phase on the site, ground-up structure, gets #1, #5 and #12.

### Rejected (one word each)
New downloads (`downloads/media/q3/nmboc/`, sheet-nm-0/1):
| file | reason |
|---|---|
| 20260512_070517-scaled.jpg | duplicate (build-stud-walls) |
| 465731543_...n.jpg | duplicate (comp-floor-glass) |
| 481228791_...n-2.jpg | duplicate (build-metal-stud-rooms) |
| 595200294_...n-2.jpg | duplicate (build-shell-materials) |
| Completed-Projects-Middletown-Strip-Mall-5.25.22-6.jpg | duplicate (comp-strip-center) |
| 656686131_...n.jpg | small |
| 657726278_...n.jpg | small |
| 696e09ab-...-1.jpg | people |
| 75ea6f52-...-2.jpg | people |
| b09c2e86-...jpg | people |
| Completed-Projects-IMG_1050-scaled.jpeg | sign-only |
| Completed-Projects-Main-Line-Health-1-scaled.jpeg | plates (front-row cars at 2560; also medical, not retail) |
| Completed-Projects-McCafferty.jpg | plates |
| Completed-Projects-Troy-Hills-5.25.22-1.jpg | small |
| Completed-Projects-Troy-Hills-5.25.22-3.jpg | clutter (trucks, a shopper mid-frame, wet lot) |
| MLH-5.25.22-1.jpg | small |

Unused originals (unused-01..03, numbers as on the sheets): 1, 2 graphic; 5 small; 7, 8 small (HomeGoods 480 px, car fills the bottom third; #7 is an earlier x4 of #8 and stays unused); 10 graphic; 12 people; 13-20, 22, 23, 25-32 as the table above or picked; 21 duplicate (same scene as build-wall-finish, worker as subject); 27 small; 29 small; 33, 34 graphic (cartoon hiring art); 35 people; 36 graphic; 37 people; 38, 39 graphic (39 names people); 40, 41, 42, 43, 45, 48, 49 graphic; 44 collage; 46, 47, 50 people.

## B. Enhance

Method (owner rule: enhancement of the real photo only; no outpainting, inpainting, fill, face or text repair):
- Upscale: Real-ESRGAN x4plus on the original (GPU), Lanczos down to the ladder rungs the page needs, `upscaled: true` in media.json, master in `downloads/media/upscaled/<slug>.png`.
- Denoise / deblock: run x4plus on the original at its own size, then Lanczos down to rungs no wider than the original. No pixel the photo did not have is shown larger than it was taken; the model only cleans noise and JPEG blocks.
- Accept a result only after a side-by-side 100% crop (contact sheet, original left): no waxy skin on walls or floors, no invented edges, letters or faces in reflections, signs or posters. If it fails, keep the original.
- Bytes: denoise usually makes the webp smaller; check every rung against today's file and keep the smaller one if the look is equal.

### Upscale (shown bigger than the source)
| slug | own px | need px | action | note |
|---|---|---|---|---|
| job-anchor-bridgeville-pa-p6-2 | 1125x633 | 1560 | x4 -> 1600 rung | Home Sierra row slide 1, 7 pages. Do p6-3, p6-4, p6-5 (1129x637, same series, same row) in the same batch so the row matches |
| maint-restroom-repair | 1440 | 1434 | x4 -> 1600 rung | still 4 pages after C |
| maint-scaffold-repair | 1440 | 1408 | x4 -> 1600 rung | |
| maint-window-glass | 923 | 1170 | x4 -> 1600 rung | watch the reflections in the glass: reject if letters appear |
| cons-slab-heat-grid | 960 | 1170 | x4 -> 1600 rung | also BLOCKY 1.26; the x4 pass removes the blocks |
| job-anchor-somers-point-nj-p3-1 | 1440 | 1554 today | optional x4 | once #11 is the cover its need drops to card size; do it only if it stays a large slide. Crop the Galaxy watermark at the bottom left at the same time |
| comp-corner-tower-stone (pick 24) | 480x640 | ~660 (tile) | x4, ladder capped at 960 | like brand-petco-storefront |
| job-restaurant-ocean-city-nj-p6-1 (pick 25) | 1024x768 | card/gallery | x4 only if it is ever shown above 960 | 960 rung comes from own pixels |
| build-tyvek-lift (pick 26) | 860 after crop | tile | none | own pixels cover a 22vw tile at 2x |
| build-burlington-facade-banner/-lift (picks 9, 10) | 1280 | tile | none | x2 only if ever used full width |

### Denoise / deblock (grainy or blocky at display size)
| slug | flag | action | why |
|---|---|---|---|
| brand-dds-cheltenham-shell | GRAIN 7.04 | denoise | real sensor noise in the sky and wrap; 960 webp is 246 KB, denoise should cut it by more than half |
| brand-dds-cheltenham-floor | GRAIN 4.24 | denoise | 151 KB at 960, 6 pages |
| job-anchor-sunnyside-ny-p5-1, p5-2 | GRAIN 5.1, 5.0 | denoise | noise on the brick and glass; 122-125 KB at 960 |
| job-anchor-columbia-md-p1-4 | GRAIN 3.9 | denoise | 194 KB at 960 |
| job-anchor-somers-point-nj-p2-2 | GRAIN 3.68 | denoise | |
| comp-floor-glass | BLOCKY 1.25 | deblock | Facebook re-save, blocks on the floor reflections |
| brand-ulta-storefront | BLOCKY 1.20 | deblock | |
| job-anchor-columbia-md-p2-1 | BLOCKY 1.15 | deblock (low priority) | |
| build-sales-floor-fixtures (pick 8) | SOFT (sharpness 104) | denoise, accept only if clean | print-file softness, not blur |
| build-blue-wrap | GRAIN 6.09 | none: drop it from tour (C3) | same picture as brand-dds-cheltenham-shell |

Leave as they are (grain is real texture, or own pixels already exceed the ladder):
- Texture, not noise: job-anchor-parsippany-nj-p3-3 (soil and rubble), cons-site-gravel-facade (gravel, brick), cons-steel-frame-corner and build-stud-walls (stud edges), brand-michaels-brick (brick, trees), facility-nmboc-building (grass, trees; also the share image on 48 pages, untouched).
- Own pixels above 1600: cons-framing-banner, maint-ceiling-lift, cons-steel-frame-lift, cons-steel-frame-two-story ("SMALL" only against a 2560 need at full width on a 2x screen). A wider rung would add bytes to LCP heroes that passed the speed round; 1600 stays the cap. Two-story is also mildly grainy, but it is the commercial-construction LCP: do not touch it.

### Too far gone (no AI; show smaller or drop)
| slug | problem | decision |
|---|---|---|
| news-dwwobeledz | 203 px source (already x4 to 812), mostly blue sky, blocky | drop the picture: the post becomes text-only like the 9 graphic posts (r9 H1 allows no stand-in, and a second x4 would invent detail) |
| news-dy2istzfht7 | 152 px source, x4 to 608 | keep on its own post (black-and-white joists still read), but never show it wider than its 608 file (cap the sizes at 304 css px on Home and news.html cards, or let those cards fall back to text) |
| job-anchor-bridgeville-pa-2-p4-2 | sharpness 113, blocky | job page gallery only; out of retail-build-outs and HomeGoods brand slides |
| job-anchor-bridgeville-pa-2-p3-4, job-restaurant-ocean-city-nj-p5-2, p5-4, p4-2, p5-6 | soft (focus or motion blur) | own job gallery only (small tiles, need 704-778); Real-ESRGAN cannot fix blur faithfully |
| job-anchor-parsippany-nj-p4-1, job-anchor-columbia-md-p1-1, job-anchor-brick-nj-p4-1, job-anchor-cheektowaga-ny-p6-1, job-anchor-buffalo-ny-p4-2, job-restaurant-ocean-city-nj-p5-1, job-strip-middletown-pa-p4-1 | soft | no AI. Show less: out of shared slideshows and card rotation (C), kept in their own job gallery; Parsippany p4-1 stays the job page head (latest phase, and every sharper option is 60-140% heavier) |

Also crop only (no AI): the "Galaxy Z Fold4" watermark on the existing Somers Point photos (p3-1 and the p2 set, bottom left), at the next media-build run.

## C. Spread

### C1. Job cards: rotate the photo (one code change, fixes most repeats)
Today a job card always shows the job's cover (`jobs.json` cover, else the first photo of the latest phase). Proposal for the coder, in `fill-photos.mjs` `jobCard()` (shared by `seo-pages.mjs` `jobCardList()`):
- Job walls keep the cover: Home, Projects, Tour, news.html. The cover is the job's face there.
- Every other card (related jobs on job pages, state pages, brand pages, a news post's "See this job") shows photo k of the job's pool, k = a stable hash of the page path mod pool size. A card never shows a photo already on that page.
- Pool = the cover plus the photos below: latest phase first, never noLead, never a "show less" photo from B, and the 768 webp no more than 25 KB heavier than the cover's (all cards here are lazy and below the fold).
- Fix in the same place: `jobPhotos()` must skip noLead photos for the cover, as `seo-pages.mjs cover()` does. Today the Buffalo card shows noLead p5-1. Or pin `"cover": "job-anchor-buffalo-ny-p4-1"` in jobs.json so both agree.

| job | cover (after) | rotation pool (in order) |
|---|---|---|
| anchor-sunnyside-ny | p5-3 | p5-4, p5-6, p5-7, p5-8, p5-5, p3-1 |
| anchor-howell-nj | p3-1 | p2-1 (p2-2 has a face at the grinder: out) |
| anchor-parsippany-nj | p4-1 | p3-2 |
| anchor-somers-point-nj | p4-1 (pick 11, automatic: latest phase) | p2-6 (pick 12), p3-1, p2-5 (after watermark crop), p1-1 |
| anchor-bridgeville-pa | p6-1 | p6-5, p6-4, p5-1 |
| anchor-montgomery-village-md | p6-1 | p6-4, p6-3, p6-6, p6-5 |
| anchor-bridgeville-pa-2 | p4-1 | p3-3, p1-1 |
| anchor-columbia-md | p3-1 | p1-2, p1-5 |
| anchor-cheektowaga-ny | p6-3 | p6-5, p6-2, p6-4, p6-6 |
| anchor-buffalo-ny | p4-1 (pin) | p4-3 |
| anchor-brick-nj | p5-1 | p4-2 |
| restaurant-ocean-city-nj | p5-3 (pin `"cover"`: lighter and sharper than p5-1, no close head in frame) | p5-5, p6-1 (pick 25) |
| anchor-lake-grove-ny | p2-1 | none (only photo; Instagram slides need Chrome, see research Next) |
| strip-staten-island-ny | brand-fivebelow-staten-island-front | -inside, -shell (pick 15) |
| strip-gaithersburg-md | brand-fivebelow-gaithersburg-wall | -floor, -polished, -grind (picks 13, 14) |
| strip-cheltenham-pa | as today | -shell (after denoise) |
| pad-galloway-nj | brand-starbucks-galloway-demo | -gutted (pick 16) |

Pinning a cover adds Ocean City and Buffalo to the one existing `"cover"` (Sunnyside). Picking pick 25 as phase 6 without the pin would make it the hero automatically and add about 17 KB to that LCP; the pin prevents it.

### C2. State pages (`where-we-build/*`, seo-pages `splitHead`)
The head shows a job cover that a card on the same page shows again (New York: Sunnyside p5-3 twice; New Jersey: Howell p3-1 twice; Pennsylvania and Maryland the same). The head takes the newest job's first pool photo that is not a cover, not one of the cards on that page. The head keeps its eager/priority and its 4/3 size. Byte rule: choose from the pool only a photo whose 960 webp is no heavier than the cover it replaces (New York: p5-7 78 KB vs 90; New Jersey: Somers Point p2-6 est. 69 KB vs Howell 71; Pennsylvania: Sierra p6-4 63 KB is heavier than p6-1 37 KB, so take Bridgeville-2 p3-3 41 KB or keep it; Maryland: Columbia p1-5 81 KB vs 138).

### C3. Slots to change in `demo/src/pages/` (markers only; slide 1 of every first-screen slideshow is unchanged)
| page:line | today | change to | why |
|---|---|---|---|
| index.html:51 | ...,job-anchor-columbia-md-p1-1,... | brand-starbucks-galloway-gutted in place of columbia-md-p1-1 | soft photo out, a new phase-1 demolition shot in |
| index.html:69 | job-anchor-brick-nj-p4-1,p4-2 | p4-2,p4-1 | soft p4-1 no longer leads |
| index.html:87 | maint-ceiling-lift,maint-restroom-repair,maint-cabinet-repair,maint-window-service | maint-facade-lift,maint-cabinet-repair,maint-window-service,maint-stair-rail | menu photo and restroom (6 pages) out |
| index.html:113 | cons-framing-banner | cons-steel-frame-crane | the ground-up card gets a ground-up picture |
| about.html:22 | ...,maint-restroom-repair,... | maint-facade-lift in its place | |
| about.html:45 | comp-burlington,job-anchor-montgomery-village-md-p6-1,brand-tjmaxx-storefront,job-anchor-columbia-md-p1-1 | comp-burlington,comp-strip-dusk-stone,brand-tjmaxx-storefront,build-burlington-facade-banner | two job covers out (11 and 5 pages) |
| about.html:46 | comp-ulta,brand-ulta-storefront,brand-fivebelow-staten-island-front,brand-fivebelow-gaithersburg-wall,brand-dds-cheltenham-shell | comp-ulta,brand-ulta-storefront,comp-strip-brick-row,brand-fivebelow-staten-island-inside,brand-dds-cheltenham-shell | two Five Below covers (7 and 9 pages) out |
| about.html:47 | comp-trader-joes,brand-petco-storefront,brand-michaels-storefront,brand-michaels-brick | comp-trader-joes,comp-strip-green-market,brand-petco-storefront,brand-michaels-storefront,brand-michaels-brick | a market for "Grocery and specialty" |
| about.html:48 | comp-mod-pizza,brand-cava-storefront,brand-starbucks-galloway-demo | comp-mod-pizza,comp-timber-restaurant,brand-cava-storefront,comp-boardwalk-front,comp-sandwich-shop | Starbucks cover (5 pages) out, 3 new restaurants in |
| about.html:49 | comp-restaurant-pad,comp-corner-building | + comp-corner-tower-stone | |
| about.html:50 | comp-homesense,comp-strip-center,comp-medical-retail | comp-homesense,comp-village-tower,comp-strip-center,build-tyvek-lift,comp-medical-retail | |
| careers.html:58 | build-storefront-glass,build-display-cases,... | build-entry-doors-framing in place of build-display-cases | menu photo out |
| careers.html:59 | ...,cons-framing-banner,... | cons-steel-frame-crane in its place | |
| careers.html:159 | build-ceiling-work,maint-window-glass,build-shelving-install,maint-restroom-repair,maint-stair-rail | build-ceiling-work,build-atrium-entry,build-sales-floor-fixtures,build-entry-doors-framing,build-reface-yellow-band | four of the five repeat other slots on the same page (L60, L71) |
| commercial-construction.html:12 | cons-steel-frame-two-story,cons-steel-frame-lift,cons-framing-banner | cons-steel-frame-two-story,cons-steel-frame-lift,cons-steel-frame-crane | slide 1 (LCP) unchanged; slide 3 lazy in template |
| commercial-construction.html:25 | comp-restaurant-pad,comp-corner-building,comp-mod-pizza,comp-medical-retail | comp-village-tower,comp-corner-building,comp-mod-pizza,comp-strip-brick-row | |
| commercial-construction.html:38 | cons-roof-parapet,cons-slab-heat-grid | cons-roof-parapet,cons-roofline-parapet,cons-slab-heat-grid | |
| facility-maintenance.html:65 | maint-scaffold-repair,maint-cabinet-repair,maint-ceiling-lift | maint-scaffold-repair,maint-facade-lift,maint-cabinet-repair | ceiling-lift already leads L22 on the same page |
| national-accounts.html:39 | brand-fivebelow-gaithersburg-floor,brand-fivebelow-gaithersburg-wall | brand-fivebelow-gaithersburg-floor,brand-fivebelow-gaithersburg-polished,brand-fivebelow-gaithersburg-grind | cover (9 pages) out |
| national-accounts.html:40 | cheektowaga p6-2,p6-3,p6-4,p6-5,p6-6 | p6-2,p6-4,p6-5,p6-6 | cover (9 pages) out |
| retail-build-outs.html:22 | build-display-cases,build-fixtures-white,... | build-display-cases,build-sales-floor-fixtures,... | slide 1 (LCP) unchanged |
| retail-build-outs.html:40 | bridgeville-pa-2 p3-2,p3-1,p4-1,p3-3,p4-2 | p3-2,p3-1,p3-3 | cover (10 pages) and the too-soft p4-2 out |
| retail-build-outs.html:41 | sunnyside p5-1,p5-3,p5-5,p5-6,p5-8 | p5-6,p5-8,p3-1,p5-2 (after denoise) | cover (17 pages) and grainy p5-1 out; p5-5 is on Home already |
| tour.html:21 | phase 1 slides | + brand-starbucks-galloway-gutted | |
| tour.html:22 | ...,cons-framing-banner,... | cons-steel-frame-crane in its place; + cons-roofline-parapet, build-reface-yellow-band, build-burlington-facade-lift | |
| tour.html:23 | ...,build-blue-wrap,... | build-facade-wrap in its place | duplicate picture out |
| tour.html:24 | phase 4 slides | + build-atrium-entry, build-entry-doors-framing | |
| tour.html:25 | build-display-cases,... | build-sales-floor-fixtures in place of build-display-cases | menu photo out |
| tour.html:26 | comp-homesense,...,comp-burlington,... | comp-village-tower in place of comp-burlington; + comp-strip-green-market | menu photo out |
| tour.html:27 | maint-ceiling-lift,... | maint-facade-lift in place of maint-ceiling-lift | menu photo out |

Not changed: every page-head first slide and `first` photo (LCP), request-service.html:21, the job pages' own galleries, brand pages' own-job galleries, news post heroes (own image only, r9 H1), og share images.

### C4. Services menu thumbnails: stay the same on every page
Keep the 4 thumbnails (build-display-cases, cons-steel-frame-lift, maint-ceiling-lift, comp-burlington) identical on all 99 pages. They are part of the menu's labels: a fixed picture per service is how a visitor learns the menu, a picture that changes from page to page reads as a different item, and they load only with the menu. What changes is the overlap: after C3 each menu photo is in 1-3 page bodies instead of 3-4 (display-cases: retail-build-outs head only; steel-frame-lift: careers, commercial-construction, tour; ceiling-lift: careers, facility-maintenance; comp-burlington: about, burlington brand page). If the menu is ever revisited, cons-steel-frame-crane reads "ground-up" faster at 276 px than steel-frame-lift.

### C5. Targets (pages a photo may show on, menu and og not counted)
- A job cover: at most 8 if the job is on Home, Tour and news.html, else 6.
- Any other photo: at most 4. A single-photo job is exempt until it has more (Lake Grove).
- Never twice on one page (careers today shows 6 photos twice: cabinet-repair, ceiling-lift, window-glass, restroom-repair, stair-rail, shelving-install).

| slug | today | target | expected after C1-C3 |
|---|---|---|---|
| job-anchor-sunnyside-ny-p5-3 | 17 | 8 | 8 (index, news.html, projects, tour, own job page, own Sep post, Ross brand, NY card) |
| job-anchor-howell-nj-p3-1 | 15 | 8 | 6-7 |
| job-anchor-parsippany-nj-p4-1 | 12 | 6 | 4-5 |
| job-anchor-bridgeville-pa-p6-1 | 11 | 8 | 8 |
| job-anchor-montgomery-village-md-p6-1 | 11 | 8 | 8 |
| job-anchor-somers-point-nj-p3-1 | 11 | 4 | 2-3 (no longer the cover; p4-1 takes about 5) |
| job-anchor-bridgeville-pa-2-p4-1 | 10 | 6 | 5-6 |
| job-anchor-columbia-md-p3-1 | 10 | 8 | 6-7 |
| brand-fivebelow-gaithersburg-wall | 9 | 6 | 4-5 |
| job-anchor-cheektowaga-ny-p6-3 | 9 | 6 | 5 |
| job-anchor-lake-grove-ny-p2-1 | 9 | exempt | 8-9 |
| brand-fivebelow-staten-island-front | 7 | 6 | 5 (keeps the national-accounts LCP) |
| job-anchor-brick-nj-p5-1 | 7 | 6 | 5-6 |
| job-anchor-buffalo-ny-p5-1 | 7 | 4 (noLead) | 2-3 (cover moves to p4-1) |
| maint-restroom-repair | 6 | 4 | 4 |
| brand-starbucks-galloway-demo | 5 | 4 | 4 |
| cons-framing-banner | 4 | 4 | 2 |

Photos on 8+ pages: 11 today, 4-5 expected (Sunnyside, Sierra, Montgomery Village covers at their wall limit; Lake Grove exempt). Distinct photos shown: 145 today, about 170 after (26 picks, minus build-blue-wrap and news-dwwobeledz).

## Order for the build agents
1. media agent: crops and ladders for the 26 picks; Real-ESRGAN batch (B upscale list, then denoise list) with before/after sheets for the photo editor to sign off; media.json entries with source URLs; jobs.json photos and the 3 cover pins.
2. coder: C1 rotation + noLead fix, C2 state heads, C3 markers. Tests for the rotation (stable per page, never a duplicate on a page, never noLead, the wall keeps the cover).
3. re-run `usage.mjs`, `quality.mjs` and the speed check (bytes per page and LCP image per page, before vs after).

Not checked: Real-ESRGAN results themselves (no run in this pass); byte numbers for picks are sharp estimates at q72, not the media-build output; plates and faces were checked at 100% only on the crops in z1/z2, not on every pick.

## Challenge (adversarial review, 2026-12-15)

Reviewer pass, read-only on the site: no site code, data, built HTML or downloads/ changed, no Chrome, no web. Looked at the editor's sheets (c1-c4, z1, z2, jobs) and made my own in `V:/Temp/claude-code/q3/challenge/`: `ch1.jpg` (picks beside the site photos from the same post), `p3corner.jpg`, `p26corner.jpg`, `p4bottom.jpg` (100% strips at the proposed crop edges). Sources: every pick's URL is a nmboc.com upload or an NMBOC Instagram post, and the site already uses photos from the same posts and pages, so none fails on "not NMBOC's own" or "no public source". Loop rows start at L132, because the editor's rows already use L121-L131 and the log is append-only.

### A. Picks
| # | slug | verdict | why |
|---|---|---|---|
| 1 | cons-steel-frame-crane | keep | NMBOC caution sign on the fence. No plates and no readable people. Lands on 4 pages, the limit |
| 2 | maint-facade-lift | change | At 100% (z1) the technician's face is clear in profile, and the alt makes him the subject. Rewrite the alt so the facade is the subject ("Boom lift at a stone-trimmed shopping-center facade under repair"). Check the 1600 rung: if the face can be recognised there, cap the ladder at 960 |
| 3 | build-reface-yellow-band | change | The crop is wrong. 0,0,2100,1575 still holds the white truck hood across x 1300-2100, y ~1480-1575 (`p3corner.jpg`). Use 0,0,1940,1455 (4:3) |
| 4 | build-facade-wrap | keep, small change | The car hood is gone at y 1480 (`p4bottom.jpg`), but a car antenna mast still runs up the right edge. Use 0,40,1800,1350. Same building and same Tyvek wrap as pick 26: never put both on one page |
| 5 | cons-roofline-parapet | keep | Clean. The worker in the lift is tiny |
| 6 | build-atrium-entry | keep | At 100% the workers are mid-distance, side or back on, and neither is the subject. The editor's "never a hero" note stands |
| 7 | build-entry-doors-framing | keep | Clean. But see C3: it is placed twice on careers |
| 8 | build-sales-floor-fixtures | change | At 100% (z1) the print file is soft, and denoising does not add sharpness. On the retail-build-outs head the slides can be viewed at 1600, close to the file's 100%. Drop it from retail-build-outs:22 and keep careers L159 and tour phase 5, both shown smaller. If the denoise check fails, drop it |
| 9 | build-burlington-facade-banner | keep | The NMBOC banner and the hiring sign are physical signs, not overlays. It is a different store from comp-burlington (old white facade vs new red brand), but it sits in the same about slide set: 2 Burlingtons out of 4 slides. If a swap is wanted, use pick 26 or comp-strip-dusk-stone |
| 10 | build-burlington-facade-lift | keep | Same facade as #9 from another angle, on a different page (tour). The crew is tiny |
| 11 | job-anchor-somers-point-nj-p4-1 | keep | The crop removes the watermark. NMBOC's own file name places the job. Lighter LCP (estimate: confirm the real 960 bytes at media-build before the cover change ships) |
| 12 | job-anchor-somers-point-nj-p2-6 | keep in gallery and rotation, change C2 | The match is by sight only (same crosswalk and same phone watermark as #11 and the p2/p3 set). That is fine in the job gallery. It is not fine as the New Jersey state head (C2), which presents it as the NJ face with no post that says so, plus a strong sun flare. See C2 |
| 13 | brand-fivebelow-gaithersburg-grind | keep | Not a near-duplicate of -wall or -floor (`ch1.jpg`: fixtures vs bare slab with grinders) |
| 14 | brand-fivebelow-gaithersburg-polished | keep | An empty polished floor, a different stage from -floor (fixtures in) |
| 15 | brand-fivebelow-staten-island-shell | keep | The crop removes the date stamp (checked). It differs from -front and -inside |
| 16 | brand-starbucks-galloway-gutted | change | Near-duplicate: the same gutted room as brand-starbucks-galloway-demo (same post, insulation wall, same angle within about 30°, `ch1.jpg`). Keep it on Home phase 1 (index:51) and in the job gallery. Take it out of the Galloway card rotation pool, where it adds no visual variety (the pool would show the same room either way), and out of tour phase 1 so the room stays at 4 pages or fewer |
| 17 | comp-village-tower | keep | A professional photo, but published on NMBOC's own Completed Projects page. Not stock: real signage, a real site |
| 18 | comp-strip-dusk-stone | keep | Defunct-chain sign (Bed Bath & Beyond): slides only, never named, as the editor says |
| 19 | comp-strip-green-market | keep | Clean |
| 20 | comp-strip-brick-row | keep | Clean. The signs include a closed chain (dressbarn): never named |
| 21 | comp-boardwalk-front | keep | No people or plates at 100% |
| 22 | comp-timber-restaurant | keep | Clean |
| 23 | comp-sandwich-shop | change | z1 at 100%: the door poster shows a person's face. "Tile use only" does not hold, because slideshow slides can be opened large. Cap the ladder at 960 so the face never shows larger than ~15 px |
| 24 | comp-corner-tower-stone | keep, conditional | A 480 px source with the sign letters "YARDBIRD" twice. An x4 can reshape letters, which would be text repair by the back door. Accept the upscale only if the letters at 100% match a plain Lanczos x2 of the original in shape and spacing. Otherwise ship the 480 rung only |
| 25 | job-restaurant-ocean-city-nj-p6-1 | keep | The by-sight match is strong (z2: same burgundy bentwood chairs, marble tables, white wainscot with wood rail as p5-5). The file name names the cafe: keep it out of alt and copy. Keep the cover pin as proposed |
| 26 | build-tyvek-lift | change | The crop is wrong. 0,0,860,620 keeps the pickup's grille at x 826-860, y 500-620 (`p26corner.jpg`). Use 0,0,816,612 (4:3). Same building as #4 (see #4) |

Rejected list: agreed. Spot-checked Troy Hills -3 (shopper mid-frame, z1), McCafferty (rows of front-facing cars) and Main Line Health (front-row cars): all right to reject.

### B. Enhance
- Drop the upscale for maint-restroom-repair (1440 own vs 1434 need) and maint-scaffold-repair (1440 vs 1408). The source already covers the need, so x4 only adds risk (waxy surfaces) for no visible gain. Cap the 1600 rung at their own 1440.
- Drop the optional Somers Point p3-1 x4: once #11 is the cover, nothing shows it above 1440. The watermark crop stays.
- Sierra p6-2..p6-5 x4, maint-window-glass x4, cons-slab-heat-grid x4: keep. The need really exceeds the source, and the reflection and letter checks are the right gate.
- Denoise and deblock list: keep. Add one gate: compare against a plain Lanczos copy at the same rung, and reject the cleaned copy if brick, concrete or ceiling deck lose their texture, not only when letters appear. brand-dds-cheltenham-shell is the most at risk (house wrap print and sky).
- news-dwwobeledz: drop the picture, agreed. A text-only post is allowed under r9 H1 and is better than a second x4. news-dy2istzfht7: keep it, capped at its 608 file. Agreed.
- Contradiction to fix: B lists job-anchor-brick-nj-p4-1 as "out of shared slideshows", but C3 only reorders index:69 (p4-1 stays as slide 2), and national-accounts.html still uses it. Either take p4-1 out of both or remove it from the B list. B also lists parsippany p4-1 as "out of card rotation", yet C1 keeps it as the cover on cards. The editor's note explains the job page head, not the cards. Say which one holds.

### C. Spread
- C1 rotation: change. "Hash of page path mod pool size" spreads nothing when the pool is 1-2 photos. Howell (cover + p2-1), Parsippany (p3-2), Buffalo (p4-3), Brick (p4-2), Galloway (the same room, see #16) and Columbia (p1-2, p1-5) just move the repeat onto the one alternate. Example: Howell's ~10 rotated cards split about 5 and 5, so p2-1 lands on about 5 pages, above the target of 4. A hash also gives no balance guarantee. Fix: assign by a running count (the least-used pool photo first, ties broken by path hash, still stable per build), and add a build test that fails when any non-cover photo exceeds 4 pages or a cover exceeds its C5 target (re-use usage.mjs counts). A single-alternate pool may also fall back to the cover rather than exceed 4.
- C1 bytes: change. "768 webp up to 25 KB heavier than the cover" with 3 related cards can add up to ~75 KB per job page. The speed brief says bytes per page are no worse. Require that each pool photo be no heavier than the cover at the card rung, or prove with the speed check that total bytes per page do not rise.
- C1 noLead fix (Buffalo): agreed. Prefer the code fix in `jobPhotos()` (the root cause) over the pin alone.
- C2 state heads: change. New Jersey: do not use Somers Point p2-6 (unconfirmed attribution, flare, estimated bytes only). Use a confirmed NJ photo whose measured 960 webp is no heavier than 71 KB and that is not shown as a card on that page. If none qualifies, keep the head as it is. Pennsylvania: the plan leaves a choice open ("take Bridgeville-2 p3-3 or keep it"): decide p3-3 (41 KB, lighter, not a card there). New York (p5-7) and Maryland (p1-5): keep. All heads keep eager/priority and 4/3.
- C3 careers: change. build-entry-doors-framing goes into both careers.html:58 and careers.html:159, the same photo twice on one page, which breaks C5 ("never twice on one page"). Keep it at :58 and use cons-roofline-parapet or build-burlington-facade-lift at :159. Check :159 against :58-:60 and :71 after the swap.
- C3 retail-build-outs:41: keep, but count it. p5-6, p5-8 and p3-1 are also Sunnyside's rotation pool, so they collect card pages too. Covered by the C1 test above.
- C3 retail-build-outs:22: change per #8 (keep build-fixtures-white, or use another real build-out photo, not the soft trifold).
- C3 index:69: change per the brick p4-1 contradiction above.
- C3 tour:21: change per #16 (do not add -gutted to tour).
- C3 rest: keep. Checked careers:58-:60, :71, :159 and index:51 against the source: the "today" columns match.
- C4 menu thumbnails fixed: keep. They load only with the menu and work as labels. The owner's "less repeating" is met by the body overlap dropping.
- C5 targets: keep, enforced by the build test proposed under C1, not only by the estimates in the table.

### Summary
26 picks: 17 keep, 1 conditional keep (#24), 8 change (#2, #3, #8, #12 for its C2 use, #16, #23, #26; #4 a small crop change), 0 drop. Enhance: 2 upscales dropped as unneeded (restroom, scaffold), 1 optional dropped (Somers p3-1), 2 contradictions to resolve (Brick p4-1, Parsippany p4-1). Spread: 1 rule break (entry-doors-framing twice on careers), rotation needs balancing plus a test, a byte cap on pool photos, NJ head to change, PA head to decide.
