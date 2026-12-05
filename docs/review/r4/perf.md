# C1 Phone performance (r4)

Tool: `node demo/tools/qa/perf.mjs <base> <WxH> <cpu> <4g|none> <wait ms> <paths...>` (headless Chrome over DevTools; LCP, CLS with the shifting nodes, long tasks, bytes).
Phone runs: 390x844 at DPR 2, 4x CPU, slow 4G (1.6 Mbit/s, 150 ms), cache off, 10 s after load. Text is gzipped (`GZIP=1 node demo/tools/serve.mjs 4322`, like the real host); the plain dev server on 4321 sends text uncompressed and overstates every number by about 2x.
Headless uses SwiftShader (software GL), so WebGL setup cost on Home and Tour is worse than on a real phone.

## Before and after (390x844, gzip)

| Page | LCP before | LCP after | CLS before | CLS after | TBT before | TBT after |
|---|---|---|---|---|---|---|
| Home | 1.30 s (h1) | 1.30 s | 0 | 0 | 424 ms | 430 ms |
| /tour.html | 1.20 s (lede) | 1.22 s | 0.048 | 0 | 413 ms | 412 ms |
| /projects.html | 1.29 s (hero card) | 1.26 s | 0 | 0 | 0 | 0 |
| /projects/burlington-columbia-md.html | 2.99 s (job photo) | 3.00 s | 0 | 0 | 0 | 0 |

Bytes on phone: Home 496 KB, Tour 1051 KB, Projects 484 KB to 461 KB (lead card no longer pulls the 960 w file on a phone), job page 534 KB.

Desktop 1440x900, 4x CPU, slow 4G, plain server: /projects.html **CLS 0.285 before, 0 after**.

## Fixes

1. **/projects.html CLS 0.285** (4-across tiles jump one column). The HTML shipped all 148 cards visible with no lead-card classes. `projects.js` (a module, so it runs late on a slow link, 4.5 s in the test) then hid cards 18+ and gave the first card `g-2x2`, which reflowed the grid. `renderGallery` (`tools/fill-photos.mjs`) now writes the settled state itself: first 17 cards visible, the rest `hidden`, lead class from the same `gridLead` the script uses, and a `<noscript>` rule shows every card without JS. The script's first run changes nothing. Lead-card `sizes` on phones is now 50vw (the lead only spans 2x2 from 1100 px), in the build and in `projects.js`.
2. **/tour.html CLS 0.048 on phones.** The building picker is filled by script at about 5.6 s and pushed the 3D stage down 70 px. `.js .tour-page .tour-picker:empty` in `site.css` now reserves the filled height (118 px under 640, 66 px to 1099, none docked at 1100+). tour.css is loaded after the script in this page so the rule had to live in site.css.

## Checked, no change needed

- LCP element is real text or a `fetchpriority=high`, non-lazy image on every page; the one font used above the fold is preloaded, `font-display: swap` with size-adjusted fallbacks; no render-blocking script (all modules or tiny sync theme-init).
- three.js stays out of the way: it starts at about 1.9 s (after load, idle), long after LCP (1.3 s); LCP and CLS unaffected. One long task of about 370 ms at 3.3 s (4x throttle) is inside three.js program setup (`b` in `three.module.min.js`); under software GL it is mostly shader compile, so a real phone GPU should be shorter. Not chunked: the hero files are being edited for accessibility and splitting the stage setup is a larger change than this item.
- Photo fade-in over the `--ph` colour: not done. Photos can finish loading before any script runs, so an opacity-0 start would flash; needs a pre-script check and `site.js` is being edited elsewhere.

## Open

- Job page LCP is about 3.0 s in this test, over the 2.5 s target. Blocking the six lazy 480 w thumbnails below it drops LCP to 1.74 s, so the cause is bandwidth contention between the hero photo (141 KB) and the thumbnails within Chrome's lazy-load distance on slow 4G. The local server is HTTP/1.1; on the real host (HTTP/2 or 3) the thumbnails (Low priority) should yield to the High hero photo, so re-measure after deploy (Lighthouse on the live preview) before changing markup. `content-visibility:auto` on the grid was tried and made no difference (reverted).
- Home TBT (about 430 ms, three long tasks after 3 s) is WebGL start-up; consider a 720 w variant of job hero photos and a phone-only deferral of the stage if real-device numbers disagree.

Flicker meter on Home (`flicker.mjs perf 390 844`): p90 891 and 890 after, baseline about 895 (it reads 1200 to 1400 while other agents load the machine).

## B3 live re-measure (2026-12-05, https://mishtuk.github.io/am-concept-d15/, HTTP/2)

390x844 DPR 2, 4x CPU, slow 4G, cache off, 3 runs, median (read-only GETs).

| Page | LCP runs (ms) | LCP median | LCP element | CLS | TBT | KB |
|---|---|---|---|---|---|---|
| /projects/burlington-columbia-md.html | 3324, 3068, 3048 | **3.07 s** | hero 960 w photo | 0 | 0 | 518 |
| /projects/homegoods-brick-nj.html | 2136, 2132, 2116 | 2.13 s | hero 960 w photo | 0 | 0 | 330 |
| / | 1232, 1284, 1188 | 1.23 s | h1 | 0 | 431-473 ms | 469 |
| /projects.html | 1696, 1548, 1712 | 1.70 s | lead card 480 w | 0 | 0 | 401 |

Burlington stays over 2.5 s on HTTP/2, so the "H2 will fix it" guess did not hold. The page is bandwidth-bound (518 KB total, hero 141 KB, 1.6 Mbit/s link). Homegoods (hero 70 KB, 330 KB total) passes.

Change: `pic()` in `tools/seo-pages.mjs` now writes `fetchpriority="low"` on every lazy (below-the-hero) image; the hero keeps `loading="eager" fetchpriority="high"`; thumbnails already get 480 w on phones (`sizes` 50vw). Local GZIP=1 re-test (HTTP/1.1 server): Burlington LCP 2.99 / 3.05 / 2.99 s, no change, so the effect on HTTP/2 is unproven until published. Next lever if still over 2.5 s: a 720 w hero variant (about 90 KB instead of 141 KB; phone needs 780 px) or a lower-quality encode of the 960 w file; both change media output, not markup.
