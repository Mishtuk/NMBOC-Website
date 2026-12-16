# Q4 final check (photo viewer), commits c22f8f5 -> 924cf2d (V1 505aeed, V2 924cf2d)

Checker: final checker, no site code edited, nothing committed. Server 4321 (site), 4322 (old build in a worktree, stopped, worktree removed). One headless Chrome at a time, closed after each run. No Chrome left running.

## Verdict
PASS on the owner brief and the boss spec. One page-level check-site failure (facility-maintenance.html keyboard) is NOT from Q4: it fails the same way on c22f8f5 (see 4).

## 1. Rebuild and tests
- `KIT=V:/BaseWebsiteTemplate node tools/build.mjs`: 100 pages, 96 indexable in the sitemap. Built HTML differs from the tree only by CRLF and the sitemap lastmod lines (no content change: `git diff --ignore-cr-at-eol` on demo/public shows only sitemap.xml).
- `node --test`: 475 tests, 475 pass, 0 fail.

## 2. Probe, every trigger, baseline (c22f8f5) vs now
.work/q4/probe-final.mjs = probe.mjs plus DARK / RM env switches. 25 trigger setups x 1280 and 390 = 50 runs per pass.
| pass | result | browser errors |
|---|---|---|
| light | 50/50 | 0 |
| dark | 50/50 | 0 |
| reduced motion (light) | 50/50 | 0 |
Baseline (probe/baseline-summary.json, light): 26 multi-photo runs, 0 pass (12 to 448 other DOM mutations per cycle; the viewer repainted "More from this job" and "Related work"). Now: every multi-photo run has otherMutations 0, stage and photo box delta 0 px, counter visible, set size N constant, opened photo = photo on screen, Esc closes, focus returns to the opener.
Per trigger (N = set size, baseline mutations -> now): job slideshow 14 (420-448 -> 0); job photo button 14 (420-448 -> 0); brand page photo 14 (-> 0); brand gallery photo 2 (12-16 -> 0); brand page slideshow 3 (24-30 -> 0); national accounts 3 (24-30 -> 0); where-we-build 7 (112-126 -> 0); tour panel 6 (84-96 -> 0); Projects All photos tile 7 and tile after hover 7 (112-126 -> 0, and after hover it now opens the layer on screen, was the tile's own photo); Home job show 3 and Home Enter 5 (24/60 -> 0); brand dialog Ross card 14 (420-448 -> 0); home/service/about/careers loose shows now 3-5 (was 1: the group's no-job photos); lone photo 1 (no arrows, no counter, unchanged); brand dialog first card 1.
No-viewer cases unchanged and pass in all 3 passes: pb-card click navigates, pb-card Enter opens nothing (Q7), job card navigates, news photo and model-* still open nothing.
Keyboard only (.work/q4/kbd-final.mjs; light, and dark + reduced motion): Tab to the trigger, Enter opens with focus on Close; Tab cycles Close -> Previous -> Next -> Close and Shift+Tab goes back; ArrowRight/Left step, End = last, ArrowRight at the end wraps to 1, Home = 1, ArrowLeft at 1 wraps to last; heading constant; Esc returns focus to the trigger (job slideshow, job photo button, Projects tile). Brand dialog: Enter on "View photos" opens the viewer over it, Esc closes only the viewer and focus is back on "View photos", a second Esc closes the brand dialog and focus is on the logo tile.

## 3. Speed (same tools both sides, GZIP=1 servers, 390x844, cpu 4x, 4g, 12 s)
perf.mjs, two runs per side, interleaved (old 4322 / new 4321):
| page | LCP old | LCP new | KB old | KB new | CLS |
|---|---|---|---|---|---|
| / | 1388, 1372 | 1316, 1320 | 619 | 618 | 0 |
| /projects.html | 1376, 1388 | 1300, 1340 | 472 | 471 | 0 |
| /projects/ross-howell-nj.html | 1476, 1456 | 1588, 1468 | 491 | 490 | 0 |
| /tour.html | 1428, 1420 | 1384, 1372 | 777 | 776 | 0 |
Job page LCP is an image; 1588 on run 1 vs 1468 on run 2, old 1476/1456: within noise (no code on that path changed). TBT unchanged (0 to 81 ms both sides). Total bytes 1 KB lower on every page.
First-load JS (static module graph from each page's script tags, gzip -9, line endings normalised), all 100 pages: sum 1,610,458 -> 1,531,293 B (-79,165), 0 pages heavier (Home 39,830 -> 39,030; Projects 21,253 -> 20,488; job 15,473 -> 14,673; tour 32,183 -> 31,383).
File bytes: viewer.js 11,781 -> 10,307; viewer-core.js 7,903 -> 6,701; pair 19,684 -> 17,008 (limit 19,684). site.css 148,613 -> 147,132 (-1,481). .pv rules 3,655 -> 2,262 B (40 -> 25 lines mentioning .pv). Also projects.js and brand-viewer.js changed by a few lines only (+130 B over both, within the V2 gate).

## 4. Kit site check, every built page
`check-site.mjs` on all 100 pages in 10 batches of 10: 9 batches PASS (90 pages), batch 2 FAIL on one page:
- /facility-maintenance.html keyboard @390 and @1280: Tab never reached: a "request a bid"; a "sales@nmboc.com". These are two inline links inside closed FAQ answers (<details>), which the checker counts as visible. Re-run alone: same. Run against c22f8f5 (worktree on 4322): identical two messages. The page source and the viewer are unrelated, so this is pre-existing, not Q4. Suggested separate fix (not in scope): the checker or the FAQ markup.
Other kit checks:
- demo/tools/contrast.mjs: 0 FAIL (6 palettes).
- tools/qa/a11y.mjs all: 84 ok, "all ok".
- tools/qa/overflow.mjs (390 wide, 200% text, reduced motion) on all 100 pages: scrollWidth = 390 = viewport on every page (no sideways scroll). Offender lists contain only decorative SVG path boxes; tour.html additionally lists the clipped "Ongoing care, 24/7" span (no page scroll, not from the viewer, same markup as before).
- tools/qa/jsonld-check.mjs: 96 pages, 143 blocks, exit 0.

## 5. Owner shots (.work/q4/owner/, 1280x900 and 390x844)
1-home-1280-light-step1.png, 2-home-1280-light-last-step.png (Home Ross Howell NJ show, 2 of 3 and 3 of 3, same dialog, stage and photo box 33.6,76,1212.8x777.1 on every step), 3-projects-390-dark-step1.png, 4-projects-390-dark-step2.png (Burlington Columbia MD, 6 of 7 and 7 of 7, box 16,76,358x721.1 both), 5-tour-1280-viewer.png (Sierra Bridgeville PA, 2 of 6), 6-brand-dialog-1280.png (Ross brand dialog), 7-brand-viewer-1280-over-dialog.png (7 of 14), 8-brand-viewer-1280-next.png (8 of 14, same box as 7). Each shows heading + Close, one photo filling the stage, arrows on the edges, phase caption left and "k of N" right; no strips. Measures in owner.json. 0 browser errors.

## Not checked
Real touch device, Safari/Firefox (Chrome only), a probe baseline in dark and reduced motion (baseline is light only; it failed on the light run already).
