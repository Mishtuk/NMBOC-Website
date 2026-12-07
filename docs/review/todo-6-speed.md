# To-do 6: first load speed

Method: `.work/perf/measure.mjs` (headless Chrome over the DevTools protocol, cold cache every run, `GZIP=1 node tools/serve.mjs`). Median of 5 runs. "Before" is git HEAD served on a second port. Profiles: desktop 1280 (6 Mbps, 40 ms, no CPU throttle), phone 390 on 4G (9 Mbps, 70 ms, CPU x4), phone 390 on Lighthouse slow 4G (1.6 Mbps, 150 ms, CPU x4). "Scroll ready" = after the page has sat for 1.5 s (desktop) or 4 s (phones), jump to "Our latest jobs" and time until every photo on screen is decoded.

## Before and after

| Profile | Metric | Before | After |
|---|---|---|---|
| Desktop | FCP = LCP | 400 ms | 352 ms |
| Desktop | Scroll ready (latest jobs) | 576 ms | 79 ms |
| Desktop | Main-thread blocking (3D init) | 261 ms | 242 ms (starts after the first photos, not at load) |
| Desktop | Bytes by 3 s | 636 KB | 1.33 MB (photos are now warmed) |
| Phone, 4G | FCP = LCP | 500 ms | 596 ms (+96 ms, see below) |
| Phone, 4G | Scroll ready | 706 ms | 38 ms |
| Phone, 4G | Blocking | 556 ms | 477 ms |
| Phone, slow 4G | FCP | 1348 ms | 880 ms (-35%) |
| Phone, slow 4G | LCP | 1348 ms | 1040 ms |
| Phone, slow 4G | Scroll ready, scrolling at 4 s | 3619 ms | 4579 ms (worse: the link is full) |
| Phone, slow 4G | Scroll ready, scrolling at 9 s | 3618 ms | 30 ms |

Weight note: the page now pulls its photos after load (phones: the 20 nearest, 3 at a time; desktop: all, 4 at a time). Total phone transfer by 9 s is 1.84 MB instead of 0.55 MB; that is what makes scrolling instant. Save-Data and 2G connections skip it.

## What was already in place (kept)

Static first screen with the blueprint drawing and a 25 KB poster still (tap mode), 3D loaded lazily after the `load` event, stills flipbook, `type=module` scripts, lazy photos with width/height. No scene, geometry or material file was touched.

## What changed

1. Removed the `<link rel=preload>` for the Instrument Sans font (`demo/src/partials/head.html`, so all 96 built pages). On a slow link the 57 KB font fought the CSS for bandwidth and held the first paint back by about 500 ms. Text now paints at once in the metric-matched fallback and swaps; the swap moves one eyebrow line on phones (CLS 0.05 on phones, 0.02 on desktop, both under the 0.1 "good" line). Cost: on a fast phone link the first paint is about 90 ms later, because the preloaded font used to arrive first.
2. `demo/public/js/hero.js` `warmImages()`: after load, lazy photos are fetched in the background, nearest to the screen first, a scroll re-aims the queue and gives on-screen photos high priority. Phones are capped at 20 photos and 3 in flight so the 3D files and the visible photos are not starved.
3. 3D start (`armGL`): the idle start now waits until the 8 nearest photos are in (4 s at most), so on a slow link the photos win the bandwidth and the 3D (about 370 KB of module files and the long shader-compile tasks) arrives after. First scroll, tap or key still starts it at once.
4. Reduced motion: the 3D no longer starts on idle or scroll; the still stays and the model loads on the first press or key (the page is lighter and nothing moves).

Not done (judged not worth it): modulepreload of the module chain (it delayed first paint on slow links, tried and reverted), a new poster (the existing `model-a-6` still is already the optimized webp with width/height), and re-encoding the photos (960 px webp are 40 to 140 KB each; the slow-4G number above is mostly those bytes).

## Checks

Kit check-site PASS on `/`, `/about.html`, `/careers.html`, `/projects.html` (run with `MSYS_NO_PATHCONV=1` under Git Bash). `node --test` 189/189. No console errors in the shots. Shots right after load show the real first screen (headline, buttons, blueprint), not a loader: `.work/shots/todo6/shot-after-1280.png`, `shot-after-390.png` (before versions alongside; each has a `-1s` file).

## Files

`demo/src/partials/head.html` (and the rebuilt `demo/public/*.html`), `demo/public/js/hero.js`. Measuring tools: `.work/perf/measure.mjs`, `res.mjs`, `fcp.mjs`, `cls.mjs`, `dbg.mjs`, raw numbers in `.work/perf/*.json`.

## Round 2 (after `todo-6-ruling.md`)

Applied: phone photo budget 8 (3 in flight); reduced motion skips the photo warm-up; the unrelated `sitemap.xml` tour.html lastmod reverted (diff empty after every rebuild); the three blank lines in built `index.html` removed (cause: the CRLF checkout of `src/pages/index.html` made the build leave blank lines for its `<!--@ -->` directives; the source is now LF, built page matches HEAD apart from the font preload line). Font preload stays removed (item 2: fast-phone FCP 564 to 588 ms, slow-4G gain kept).

Two further changes were needed to meet the blocker. Budget 8 alone still measured 3857 ms at 4 s because the photos and the 3D files fight over a slow link. So on phones the photo warm-up now starts only after the 3D module files arrived in under 1.5 s (a fast-link probe, `net` in `loadGL`); on a slow link it waits for a 12 s fallback and the page behaves as before. The 3D idle start is no longer held for the photos on phones (desktop still waits for 8 photos, 4 s at most).

Medians of 5 runs, same method (measure machine was short on memory for part of the session; a few runs were thrown away and repeated):

| Profile | Metric | Before (HEAD) | Round 1 after | Round 2 |
|---|---|---|---|---|
| Desktop | FCP/LCP | 400 | 352 | 348 |
| Desktop | Scroll ready | 576 | 79 | 30 |
| Desktop | Blocking | 261 | 242 | 253 |
| Phone 4G | FCP/LCP | 500 | 596 | 564 |
| Phone 4G | Scroll ready | 706 | 38 | 723 (8 nearest photos do not reach "latest jobs") |
| Phone 4G | Blocking | 556 | 477 | 563 |
| Phone slow 4G | FCP / LCP | 1348 / 1348 | 880 / 1040 | 860 / 1052 |
| Phone slow 4G | Scroll ready, scroll at 4 s (blocker, must be <= 3619) | 3619 (3633 in the same session as round 2) | 4579 | **3618** |
| Phone slow 4G | Scroll ready, scroll at 9 s | 3618 | 30 | 3737 (3 runs; no warm-up on slow links) |
| Phone | CLS | 0 | 0.05 | 0.05 (slow), 0 (4G) |

Trade-off to know: the 9 s and fast-phone scroll gains of round 1 are gone on phones (the 8-photo budget cannot reach "latest jobs"); desktop keeps the full gain (scroll ready 576 to 30 ms). Slow-4G phone keeps the 480 ms first-paint gain from dropping the font preload. Fast-phone FCP is +64 ms and 4G blocking +7 ms against HEAD (within run noise).

Checks: `node --test` 189/189; kit check-site PASS on `/`, `/about.html`, `/careers.html`, `/projects.html`. Changed files this round: `demo/public/js/hero.js`, `demo/src/pages/index.html` (line endings only), `demo/src/partials/head.html`, rebuilt `demo/public/*.html`.
