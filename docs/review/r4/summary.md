# Round 4 summary (Desktop, 2026-12-05)

Preview: https://mishtuk.github.io/am-concept-d15/ (still noindex on every page). The site grew from 37 to 94 pages.
188 tests pass; the kit check passes on all 94 pages; 0 broken links; no console errors; Edge loads cleanly.

## Owner requests (before the loop)
- Home 3D flicker fixed at the root (flicker meter `demo/tools/qa/flicker.mjs`); phase card no longer covers the roof
  circle; realistic parking lots (stalls, aisles, islands, poles, trees per `docs/research/parking-lots.md`).
- Phase 7: NMBOC service van drives in, handyman walks into the store (scroll-driven on Home).
- Ivyland HQ rebuilt from the owner's photos: tan block front with arches, blue gable building, rear docks + sign,
  fleet trucks with the wordmark, green lawns, corner monument sign, flagpole (D24).
- Season switch in the Colours menu: Normal / Snow / Christmas (Santa sleigh, reindeer, flagpole lights). Site-wide
  default: `const SEASON` in `demo/public/js/theme-init.js` (D26).
- Home spine and the Instagram line removed; bigger "What do you need today?" photos; bigger tour phase bar.
- Brand viewer: finished stores first; new photos for Michaels, TJ Maxx, CAVA, Petco, Five Below, dd's, Starbucks.

## Jury-decided loop (batches 1-4, see jury.md, jury-2.md, jury-3.md, jury-4.md)
Facts box on job pages; service pages "What's included / How it works / questions"; request-form panels; photo
loading colours; footer "Nationwide" line; trust row (public facts only); honest Careers wording; 404 page; a11y audit
(6 fixes); phone performance (layout shift 0 on Projects and tour); related links; JSON-LD checker (0 errors);
share images; specific alt text; dark-mode sweep (0 failures); proofread; Projects brand/state filters; tour phone
fixes (swipe scrolls the page, walk pad on the stage); store names on Home phase cards; one name for "Ground-up retail
construction"; 55 news posts as their own pages; News type filters; Five Below Staten Island job + brand page; tour
building-switch lighting (jump 7 -> 2.4).

## Needs the owner
1. Facebook / LinkedIn brand photos (jury vetoed using the signed-in Chrome): want it anyway? 13 brands still have no photos.
2. Three Instagram jobs skipped because the captions on disk don't say the work was NMBOC's (dd's Cheltenham PA,
   Starbucks Galloway NJ, Five Below Gaithersburg MD): re-read the full captions in Chrome?
3. Home news slider has no Pause button (owner's design); WCAG 2.2.2 prefers one. Keep as is?
4. Burlington Columbia MD job page loads its main photo in ~3.1 s on a slow phone (others pass); a smaller hero variant
   would fix it (jury called it done; it isn't).
5. One news cover (25th-anniversary logo) is cropped at the ends: allow a wider frame or show the whole graphic?
