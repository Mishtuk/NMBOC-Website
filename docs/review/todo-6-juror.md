# To-do 6 juror: PASS WITH FIXES

Reviewed `demo/public/js/hero.js`, `demo/src/partials/head.html`, `demo/public/index.html`, `sitemap.xml`, and the 390 after-shot. Only the 390 screenshot was viewed; the poster-to-3D swap was not compared frame by frame.

| file:line | issue | level | exact fix |
|---|---|---|---|
| demo/src/partials/head.html (preload line removed) | Font preload removed. The @font-face is `font-display: swap` with a metric-matched fallback, so text never blocks; the 96 ms fast-phone FCP delta is plausible but unproven (5-run median, no CI). | SHOULD | Re-run `measure.mjs` on the fast phone profile; if the delta holds, restore the preload line as it was. |
| demo/public/js/hero.js:266-268 (phone budget) | Slow-4G scroll-at-4s is 4.6 s because the 20-photo queue is still downloading when the visitor scrolls. Real regression. | MUST | In `warmImages`, set `budget = phone && navigator.connection?.effectiveType !== '4g' ? 8 : phone ? 20 : Infinity`. |
| demo/public/js/hero.js:297-298 (armGL idle) | `off()` cannot cancel the idle callback, because `idle` is assigned after the 4 s race. Harmless (loadGL guards on `gl \|\| loading`), but the code is misleading. | NIT | Set `let idle = 0` before the race and assign it there; keep the guard. |
| demo/public/js/hero.js:255 (warmImages under reduced motion) | Reduced-motion visitors still get 20 background photo fetches, so the "lighter page" claim is only partly true. | SHOULD | At the top of `warmImages`: `if (reduced()) return Promise.resolve();`. |
| demo/public/index.html:34-36 | Three stray blank lines added inside `<body>`. | NIT | Delete the three blank lines. |
| demo/public/sitemap.xml:94 | `tour.html` lastmod changed; unrelated to speed work. | NIT | Revert that line to `2026-12-04` unless the page content changed. |
| 102-file diff | Most of the diff is one-line preload removals in rebuilt pages plus CRLF churn warnings. | NIT | Commit with `.gitattributes` line endings settled first, or accept the churn knowingly. |

Checks: poster-to-3D swap is free of visible layout shift in the 390 after-shot (blueprint box keeps its size). 3D still starts on first scroll, press or key; a missing WebGL2 returns early in `loadGL` without error. Scroll-start is correctly excluded under reduced motion.
