# Q3 final check (2026-12-16)

Checker only. No site code, data, photo or built page was changed. Before = commit 0220ccb (before Q3, built pages from git, temporary worktree, now removed). After = branch desktop-3d at 679b7e8 after a fresh build. Scripts and raw output: `V:/Temp/claude-code/q3/final/` (usage2.mjs, cmp.mjs, perf-img.mjs, perfsum.mjs, perf.jsonl, batch-0?.log, a11y.log, overflow.log).

## Verdict

- Speed: pass. No page got slower or heavier; image bytes fell on 5 of the 8 pages measured and are equal on the rest.
- Gates: build exit 0, `node --test` 468/468, contrast 0 FAIL, jsonld-check exit 0, a11y all ok, overflow 0 of 100 pages scroll sideways, kit check-site PASS on 99 of 100 pages.
- One kit failure, the same before Q3 (see 4): /facility-maintenance.html keyboard check.
- Variety: NOT met on the built pages. Repeats did not fall. See 2.

## 1. Build and tests

`KIT=V:/BaseWebsiteTemplate node tools/build.mjs` in demo/: exit 0, 96 indexable pages in sitemap. `node --test`: 468 tests, 468 pass (the brief says 463; 5 tests were added during Q3). The build only changes sitemap.xml lastmod (restored with git checkout) and re-saves 21 built pages with mixed CRLF/LF line ends: `git diff` shows no content change, `git status` lists them as modified because of core.autocrlf.

## 2. Usage counter, all 100 built pages

Method: every `<img>` of a site photo in the built HTML, one count per page, `<template>` slides included; Services menu, footer, og images and hidden gallery tiles left out. The JS-filled tour panel is not counted. The "before" numbers match the Q3 inventory (145 photos, 509 slots, 60 pages) exactly, so the method is the same.

| measure | before (0220ccb) | after (HEAD) |
|---|---|---|
| distinct photos shown on pages | 145 | 144 |
| page-photo slots | 509 | 528 |
| top 12 repeated photos hold | 131 (25.7%) | 134 (25.4%) |
| top 40 repeated photos hold | 274 (53.8%) | 280 (53.0%) |
| most repeated photo | sunnyside-ny-p5-3 on 17 pages | same, 17 |
| photos on 8+ pages | 11 | 12 |
| photos on more than 10 pages | 6 | 6 |
| pages with a photo / mean photos on those | 60 / 8.48 | 58 / 9.10 |
| pages that changed their photo set | - | 18 of 100 |
| photos new on a page / gone from every page | - | 8 / 9 |

Library (media.json): 160 -> 179 photos, 29 -> 27 flagged upscaled (2 photos were rebuilt from their originals in R1), 767 -> 826 webps. So the pool grew by 19 photos, 8 of them are now placed on a page; the rest sit unplaced.

Photos per page by group (before -> after): top 236 -> 240, projects 137 -> 144, news 35 -> 32 (2 posts went text-only: 9-11 flag raising recap, Barnes & Noble), brands 79 -> 85, where-we-build 22 -> 27.

Pages that changed (photos before -> after): five-below brand 4 -> 7, ross brand 31 -> 33, starbucks brand 1 -> 2, careers 23 -> 28, Somers Point news 2 -> 1, Gaithersburg 5 -> 7, Staten Island 5 -> 6, Ocean City 11 -> 12, Somers Point 11 -> 13, Galloway 4 -> 5, tour 54 -> 53, Maryland 5 -> 7, New Jersey 6 -> 8, New York 6 -> 8, Pennsylvania 5 -> 4, plus the two text-only news posts.

Top 40 repeats, before | after:

| # | photo | before | after |
|---|---|---|---|
| 1 | job-anchor-sunnyside-ny-p5-3 | 17 | 17 |
| 2 | job-anchor-howell-nj-p3-1 | 15 | 15 |
| 3 | job-anchor-parsippany-nj-p4-1 | 12 | 12 |
| 4 | job-anchor-montgomery-village-md-p6-1 | 11 | 11 |
| 5 | job-anchor-somers-point-nj-p3-1 | 11 | 11 |
| 6 | job-anchor-bridgeville-pa-p6-1 | 11 | 11 |
| 7 | job-anchor-columbia-md-p3-1 | 10 | 10 |
| 8 | job-anchor-bridgeville-pa-2-p4-1 | 10 | 10 |
| 9 | brand-fivebelow-gaithersburg-wall | 9 | 9 |
| 10 | job-anchor-cheektowaga-ny-p6-3 | 9 | 9 |
| 11 | job-anchor-lake-grove-ny-p2-1 | 9 | 9 |
| 12 | brand-fivebelow-staten-island-front | 7 | 7 |
| 13 | job-anchor-brick-nj-p5-1 | 7 | 10 (worse) |
| 14 | job-anchor-buffalo-ny-p5-1 | 7 | 7 |
| 15 | job-anchor-bridgeville-pa-p6-2 | 7 | 7 |
| 16 | maint-restroom-repair | 6 | 5 |
| 17 | job-anchor-montgomery-village-md-p6-2 | 6 | 6 |
| 18 | brand-dds-cheltenham-floor | 6 | 6 |
| 19 | job-anchor-buffalo-ny-p4-1 | 6 | 6 |
| 20 | job-anchor-howell-nj-p2-1 | 6 | 6 |
| 21 | brand-starbucks-galloway-demo | 5 | 5 |
| 22 | job-anchor-columbia-md-p1-1 | 5 | 4 |
| 23 | maint-cabinet-repair | 5 | 5 |
| 24 | maint-window-service | 5 | 5 |
| 25 | job-anchor-columbia-md-p1-2 | 5 | 5 |
| 26 | job-anchor-brick-nj-p4-1 | 5 | 7 (worse) |
| 27 | job-anchor-bridgeville-pa-2-p1-1 | 5 | 5 |
| 28 | job-anchor-parsippany-nj-p2-1 | 5 | 5 |
| 29 | job-anchor-sunnyside-ny-p1-1 | 5 | 5 |
| 30 | job-anchor-sunnyside-ny-p5-1 | 5 | 5 |
| 31 | job-anchor-bridgeville-pa-p5-1 | 5 | 5 |
| 32 | job-anchor-bridgeville-pa-p6-3 | 5 | 4 |
| 33 | maint-stair-rail | 4 | 4 |
| 34 | job-anchor-columbia-md-p2-1 | 4 | 3 |
| 35 | job-anchor-montgomery-village-md-p6-3 | 4 | 4 |
| 36 | job-anchor-brick-nj-p4-2 | 4 | 6 (worse) |
| 37 | job-anchor-bridgeville-pa-2-p4-2 | 4 | 4 |
| 38 | job-anchor-cheektowaga-ny-p6-1 | 4 | 4 |
| 39 | job-anchor-parsippany-nj-p3-1 | 4 | 4 |
| 40 | job-anchor-somers-point-nj-p1-1 | 4 | 6 (worse) |

Reading: the 12 most repeated photos are unchanged (11 of 12 with identical counts); the extra variety came from adding photos to the pages that had few (brand, state, Somers Point, Ocean City, careers), which raised slots, and the new Homegoods Brick and Somers Point photos now repeat more. The brief's goal (repeats less frequent) is not shown by these counts. The cause is known from the loop log: R3 (related-jobs picks, cap on repeats) was reverted at L549 because its accept line was proven infeasible, and the job cover photos (one per job) still fill Home, Projects, news, brand, state and tour pages.

## 3. Speed (headless Chrome, 4x CPU, 4g, cache off, 12 s after load; before on 4322 from the 0220ccb worktree, after on 4321; both gzip; runs interleaved, order flipped on rep 2)

Same tool both sides: demo/tools/qa/perf.mjs, copied to a scratch file only to add an image-bytes counter (webp/png/jpg requests); the probe and throttling are unchanged. Values are medians. 390x844 x3 runs, 1366x768 x2 runs.

| viewport | page | side | LCP ms | LCP element | KB total | image KB | image req | requests |
|---|---|---|---|---|---|---|---|---|
| 390 | / | before | 1372 | H1 | 619 | 0 | 0 | 50 |
| 390 | / | after | 1376 | H1 | 619 | 0 | 0 | 50 |
| 390 | /about.html | before | 2908 | maint-stair-rail-960 | 584 | 416 | 4 | 26 |
| 390 | /about.html | after | 2764 | maint-stair-rail-960 | 582 | 414 | 4 | 26 |
| 390 | /projects.html | before | 1396 | p.lede | 484 | 303 | 13 | 35 |
| 390 | /projects.html | after | 1428 | p.lede | 472 | 289 | 13 | 35 |
| 390 | /projects/ross-howell-nj.html | before | 1492 | howell-p3-1-960 | 491 | 328 | 7 | 28 |
| 390 | /projects/ross-howell-nj.html | after | 1520 | howell-p3-1-960 | 491 | 328 | 7 | 28 |
| 390 | /news.html | before | 1328 | p.lede | 497 | 333 | 12 | 33 |
| 390 | /news.html | after | 1340 | p.lede | 462 | 298 | 12 | 33 |
| 390 | /brands/ross-dress-for-less.html | before | 1796 | howell-p3-1-960 | 469 | 298 | 6 | 29 |
| 390 | /brands/ross-dress-for-less.html | after | 1804 | howell-p3-1-960 | 442 | 271 | 6 | 29 |
| 1366 | / | before | 1330 | H1 | 2792 | 2150 | 51 | 102 |
| 1366 | / | after | 1414 | H1 | 2776 | 2133 | 51 | 102 |
| 1366 | /projects.html | before | 5872 | columbia-p3-1-1600 | 1128 | 947 | 11 | 33 |
| 1366 | /projects.html | after | 5756 | columbia-p3-1-1600 | 1103 | 921 | 11 | 33 |

LCP differences are within the run-to-run spread (the three before/after runs overlap on every 390 page; Home 1366 +84 ms with runs 1264-1396 vs 1400-1428, CLS 0.0085 -> 0.017, both far under 0.1). Same LCP element on every page, so no LCP image lost its priority. Total KB and image KB are equal or lower on all 8 pages, requests identical. Home at 390 loads no photo before the 12 s mark (LCP is the H1).

Left alone: /about.html LCP 2.8 s on a 960 px photo (maint-stair-rail), same on both sides (not new, not in scope).

## 4. Kit and QA tools, all 100 built pages

- `node V:/BaseWebsiteTemplate/tools/check-site.mjs http://127.0.0.1:4321 <20 pages>` in 5 batches of 20: batch 1 FAIL on one page, batches 2 to 5 PASS (99 of 100 pages pass).
- FAIL, /facility-maintenance.html, keyboard @390 and @1280: "Tab never reached: a 'request a bid'; a 'sales@nmboc.com'" (the two links inside the closed FAQ "Do you do preventive maintenance?"). Re-run alone twice: same. Run on the 0220ccb tree (served on 4322): identical failure, so it is not caused by Q3 and not an image issue. It needs a decision from the boss: fix the check, or make the answer links reachable.
- demo/tools/contrast.mjs: exit 0, 6 palettes, 0 FAIL.
- demo/tools/qa/a11y.mjs all: exit 0, no FAIL ("all ok").
- demo/tools/qa/overflow.mjs (390 px, text 200%) on every page: scrollWidth equals viewport width on 100 of 100 (0 pages with sideways scroll). The tool also lists elements wider than the viewport that are clipped (menu SVG, tables with their own scroll, carousel items); they are the same on every page.
- demo/tools/qa/jsonld-check.mjs: exit 0, 96 pages, 143 blocks (145 before, 2 fewer ImageObjects because 2 news posts are text-only).

## 5. Left clean

One headless Chrome at a time, none left (0 chrome processes). The 4322 server and the 0220ccb worktree are removed (`git worktree list` shows only the main tree and a locked agent worktree that was there before). Server 4321 untouched. Nothing committed.
