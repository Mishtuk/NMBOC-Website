# W3 build 1: image system (refine-2 section 4, owner items 1-5)

Rulings used: D18 calls 10 (touch: cluster always shown), 11 (a pointer over a loop does not pause it), 15 (hover-cycle is still on touch).

## What changed
- `demo/public/js/slides-core.js`: constants `LOOP_MS 6500, LOOP_FADE_MS 1200, MANUAL_FADE_MS 350, HOVER_START_MS 250, HOVER_FIRST_MS 1200, HOVER_STEP_MS 2500, HOVER_FADE_MS 900, HOVER_OUT_MS 400, ZOOM_REST 1.06, ZOOM_MS 600`; `fadeFor` (auto 1200, hover 900, out 400, else 350, reduced 0); new `playOf`, `canHoverCycle`; `countText` deleted; `firstDelay` = 6500 + (k % 4) * 1500.
- `demo/public/js/slides.js`: `data-play` decides the class. Loop: auto-advance every 6.5 s, only keyboard focus pauses (pointer no longer pauses), drag and keys, counter code removed. Hover: still on image 1; `hoverStart/hoverStop` (line ~78): 250 ms guard, `.is-hov` (zoom out), first change 1.2 s later, then every 2.5 s, 900 ms fade, leave = fade to image 1 in 400 ms. Touch, reduced motion: never starts. No drag on hover slots.
- `demo/tools/fill-photos.mjs` (renderSlides, ~line 204): marker `play=loop|hover` (default loop); output carries `slides--loop|hover` + `data-play`; loop gets one `.slides-ctl` cluster `[prev][pause][next]` first inside `.slides-vp`; hover gets no controls; `.slides-bar` and `.slides-count` markup removed; `aria-label="n of N"` kept on slides; "wanted N slides" warning is 2 for hover.
- `demo/public/js/job-slides.js` (Home/Tour panel photos): same cluster, `slides--loop`, no counter. `viewer.js:219` ignores `.slides-ctl` instead of `.slides-bar`.
- `demo/public/js/projects.js` (`startCycle`), `projects-core.js` (re-exports the slides-core timings), `viewer-core.js` (`MIN_JOB_HOVER = 1`): a card cycles its job's own photos in phase order (job with one photo: zoom only), loose photos keep `phaseSequence`; cycles round again while hovered; zoom via `li.is-hov`.
- `demo/public/css/site.css`: cluster CSS (~682-692: 48 px cells, 1 px separators, no gaps, clipped until hover/focus-within on `(hover: hover)`, always on touch); hover zoom CSS (~693-696: 1.06 at rest, `--zoom: 1` under `.is-hov`; none under reduced motion); `.hv-l` fade 300 to 900 ms, 400 ms on leave (~879-881); `.slide` default fade 1200 ms; `.gallery .frame` clips; old arrows, bar, count and `.photo3` arrow rules deleted. First-load fix block ~417-424.
- First-load flash (4.6): `index.html` poster `<img>` now `loading="lazy"` without `fetchpriority`; CSS hides the poster with JS unless `data-state="fallback"`, `.stage-media` background = `--tour-sky`, canvas fades in 400 ms (none under reduced motion); `.pp-photo` and `[data-tp-photo]` stay `visibility:hidden` until `data-ready`. `home.js` (~54-56) fills phase 6 with the job photo before first paint, then sets `data-ready`; `tour-page.js` sets it after the first fill (line 155) and after boot (line 202).
- Pages: `index.html` "Three ways" thumbs are now `[[slides ... play=hover]]` (4 photos each: build-out P4-P5, construction P1-P2, maintenance P7); `retail-build-outs.html`, `commercial-construction.html`, `facility-maintenance.html` rows of 3 are `play=hover`.
- Tests: `slides-core.test.mjs` (counter gone, 6.5 s, 1.2 s, `playOf`, `canHoverCycle`, crossfades >= 600 ms), `fill-photos.test.mjs` (cluster, no counter, hover has no controls, loop default), `viewer-core.test.mjs` (hover plan).
- New tool `demo/tools/qa/r2w3.mjs` (CDP behaviour check, not part of `node --test`; needs Chrome and the server).

## Slot table as built
| Page, slot | Class |
|---|---|
| Home phase panel (7 `data-pf`, JS job photos) | loop |
| Home career teaser (index.html, 1/1) | loop |
| Home "Three ways" thumbs (3) | hover |
| Retail head, Maintenance head, Request service head | loop |
| Tour panel (JS), Tour no-JS fallback figures | loop |
| Careers apply photo (3/4) | loop |
| Retail rows (3), Maintenance rows (3), Construction rows (3) | hover |
| Projects cards (`.hv`, own job photos) | hover |
| About HQ photo, Careers current top photo, National accounts photo | still (single `[[photo]]`) |

## Deviations
1. Controls are hidden with `clip-path`, not `opacity: 0` as in 4.3. The kit check-site "hidden after scroll" test flags opacity-0 buttons as an unfired reveal; clip-path gives the same look, the buttons stay focusable, `:focus-within` reveals them.
2. Construction rows of 3 (not listed in 4.2) got `play=hover`, same pattern as Retail and Maintenance rows.
3. Hover slots keep keyboard arrows but not drag (spec: no controls; call 15: tap opens).
4. Projects: the cycle repeats while hovered (own photo, then job photos, own photo, ...) instead of one pass; the caption keeps "Phase N of 7 · name" (that is a phase label, not an "n / N" counter).
5. Home poster is `model-hq` (a 3D still, placed by an earlier build), not `comp-strip-center` as 4.6 describes.

## Verified (`node demo/tools/qa/r2w3.mjs`, headless Chrome CDP)
Loop: first change 6.1 s then 6.5 s gaps while the pointer stays over it, 1.2 s fade, Pause stops it, cluster hidden at rest and shown on hover and keyboard focus, three 48 px cells exactly edge to edge. Hover slot: 1.06 at rest, never moves alone, zoom 1 on hover, first change 1.48 s then 2.5 s, 0.9 s fade, back to image 1 on leave. Projects card: layers on at 1.48 s then every 2.51 s, 0.9 s fade, leave clears. Reduced motion: loop does not advance, no zoom or cycle, pause hidden (cluster = prev/next), no running animations. Touch (`hover: none`): cluster always visible. First load (rAF sampling from first frame, `/` at 1280 and 390, `/tour.html`): poster never painted, panel photo shows only the job photo (never the nmboc.com swap), canvas state 3d. Shots in `.work/shots/r2w3/`. `cd demo && node --test` green (124). check-site exit 0 on all 14 pages (4 batches; the first run flagged the opacity-0 cluster, fixed by deviation 1 and re-run green).

## W5 slots left (not mine)
Home news cards, Home "What do you need today?" cards (hover), Careers top image (new loop slot, or still), job-page related cards, brand viewer cards (hover; viewer.js card markup still to get `.slides--hover`/`.is-hov`), About retail-we-serve visuals. Use `play=hover` in `[[slides]]` for grids, default (loop) for a lone image.

## fix 1
1. Projects caption drops "of 7": `demo/public/js/projects-core.js:46`, `demo/public/js/viewer-core.js:18` (`Phase N · name`, signature kept). Tests updated: `tests/projects-hover.test.mjs:28-30`, `tests/viewer-core.test.mjs:38-41`. Verified: `node --test` 124 pass.
2. Viewer "n of N": `demo/public/js/viewer.js:54` count span now class `vh` (site's sr-only class, `site.css:55`); text still written at line 122 so screen readers keep the position. Verified by code and check-site.
3. Canvas fade-in: `demo/public/css/site.css:421` `@starting-style` under `prefers-reduced-motion: no-preference`. Verified: `node demo/tools/qa/r2w3.mjs` all passed, mid-fade frames 68 (/ 1280), 65 (/ 390); `/tour.html` still 0 (that page was not in the review's scope).
4. Lead ruling, Projects "Showing 16 of 135 photos": `demo/src/pages/projects.html:23` the `data-count` status is `vh` (still `role="status"`); "Show all N photos" stays the visible control. Rebuilt with `KIT=... node tools/build.mjs`.
5. check-site exit 0 on all 14 pages (4 batches, all PASS) after the rebuild.
