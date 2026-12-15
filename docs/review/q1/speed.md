# Q1 speed check: this branch against the live site

HEAD 01fceb4 (branch desktop-3d) against main f725cf9 (deployed). The same tools ran on both, interleaved (order flipped each round), one headless Chrome at a time, cold cache, no other agent running. Raw files, scripts and full tables: `.work/q1/ab/` (b3d-*, load-*, phone-*, laptop-*, dc.txt, agg.md).

Setup note: the server on 4321 serves without gzip, so head ran from the same demo/ on port 4323 with `GZIP=1`, like base on 4322. Byte counts are therefore comparable (compressed, as the real host sends them).

Rule used: a regression only when every head run is worse than every base run, and the median delta is beyond the larger run-to-run spread (and over 5 %). Runs: bench 3d x2 per side (real GPU and GL=soft in each), bench load x2, phone x3, laptop x2.

## Verdict

No regression in anything a visitor feels: time to 3D, LCP, TBT, long tasks, frame times, draw calls and shader programs are equal to the live site inside run-to-run spread. Two real, expected costs of the 3D work, both inside the budgets:

| change | base -> head | cause |
|---|---|---|
| Tour triangles per frame | 96.3k -> 106.8k (+11 %) on the real GPU, both runs agree | Anchor geometry: c9f570f shade trees on the lot islands (its message: A tris +12.7 % rendered), 10475b0 (A +1.3k), 87afeca parapets and canopy. Not a speed cost: orbit and phase frame p50/p99 are identical (17.6 / 18.5 ms). |
| Compressed JS on Home and Tour | +30 KB (phone Home 589 -> 619 KB, +5 %; laptop Home 2763 -> 2793, +1 %) | The 3D model code, from the request list: hq.js 29.2 -> 47.8 KB gz (HQ rework: 123c3ad context, 06aa172 Christmas build, d94a491 holiday figures, 7bc35b4 frontage and the other D commits), retail.js +3.2 (87afeca, 10475b0, 23ae89e), sunnyside.js +2.5 (5d1ced8, 023ba5f), real.js +1.4 (64968b7, 9aa8301), common.js +1.4, pad.js +1.3, anchor.js +0.5, stage.js +0.5, statenisland.js +0.6. Requests unchanged (50 / 66 / 102). LCP and TBT did not move. |

Flags the rule raised that are not regressions: About phone FCP +92 ms (re-measured 4 more runs per side: base 1260-1320, head 1276-1316 ms, the first base runs were a low drift; about.html is 12033 vs 12032 B gz); GL=soft Tour "phase" p50 +5 % (that window holds 4 frames, one 17-33 ms tick of quantisation; the orbit window of 43 frames reads 492 -> 500 ms); GL=soft Tour triangles +21 % (same Anchor geometry, 4-frame window).

## Draw calls per frame: the open question from the sweep

Tour GL draw calls per frame on the bench: base (live site) 111 / 112, head 112 / 113. The live site gives the same number with the same tool, so the 111-112 is not a regression of this round and not new. A second probe (`.work/q1/ab/dc.mjs`, counts GL draws per rAF frame over the same phase-change window, real GPU, CPU x4, two runs per side):

| | rAF frames | frames that drew | steady frame (most common count) | share at that count | per rAF frame | per drawn frame |
|---|---|---|---|---|---|---|
| base 1 / 2 | 659 / 660 | 462 / 463 | 113 | 368 / 358 | 96 / 97 | 136 / 139 |
| head 1 / 2 | 665 / 678 | 470 / 479 | 113 | 363 / 370 | 98 / 98 | 139 / 139 |

Answer: a steady rendered frame is 113 draw calls on both sides, so there is no draw-call change. The bench figure is calls divided by all rAF frames of a 3.2 s window, so it moves with how many of those frames are idle (about 30 %) and how many are the 200-318 call transition frames after the phase click; that is the cadence effect behind the bimodal 96-99 / 109-112 readings in the sweep. The 98-103 band from the speed round does not reproduce on the live site with this tool today (111-113 on the same f725cf9), so it came from a different window mix and should be read as a floor for comparison, not a budget head broke. Home busiest-phase draw calls: 93 both sides.

## Table: base against head

Medians, then both (or all) runs in brackets, base first. Real-GPU bench = laptop profile 1664x1021 at 1.5, CPU x4, 20 Mbps, cold. "Weak GPU" = GL=soft (SwiftShader, CPU x1).

| metric | base | head | verdict |
|---|---|---|---|
| Home time to 3D, real GPU (ms) | 2006 [2073, 1939] | 2030 [1964, 2095] | same |
| Tour time to 3D, real GPU (ms) | 3430 [3433, 3426] | 3387 [3311, 3463] | same |
| Home time to 3D, weak GPU (ms) | 3444 [3482, 3406] | 3422 [3343, 3500] | same |
| Tour time to 3D, weak GPU (ms) | 1914 [1952, 1875] | 1978 [2035, 1920] | same |
| Home scroll frame p99, real (ms) | 18.5 [18.5, 18.5] | 18.6 [18.6, 18.6] | same |
| Tour orbit frame p99, real (ms) | 18.5 [18.5, 18.5] | 18.5 [18.5, 18.5] | same |
| Tour phase frame p99, real (ms) | 18.6 [18.6, 18.5] | 18.6 [18.6, 18.5] | same |
| Home scroll frame p99, weak GPU (ms) | 258 [183, 333] | 175 [183, 167] | same (wide spread) |
| Tour orbit frame p50 / p99, weak GPU (ms) | 492 / 608 [500/617, 483/600] | 500 / 617 [500/600, 500/633] | same |
| Home busiest-phase draw calls / triangles | 93 / 48814 [both runs] | 93 / 48790 [both runs] | same |
| Tour draw calls per frame (bench figure) | 112 [111, 112] | 113 [112, 113] | same (see above) |
| Tour triangles per frame, real | 96.3k [95.6k, 97.0k] | 106.8k [106.5k, 107.2k] | +11 %, real geometry (Anchor) |
| Shader programs, Home / Tour (links) | 21 / 49 [both runs] | 21 / 49 [both runs] | same |
| Home LCP, laptop load bench (ms) | 502 [536, 468] | 484 [488, 480] | same |
| Tour LCP, laptop load bench (ms) | 376 [336, 416] | 418 [428, 408] | same (spread 80) |
| Home TBT / long tasks, laptop load bench | 112 ms / 3 [83, 141] | 87 ms / 3 [86, 88] | same |
| Tour TBT / long tasks, laptop load bench | 95 ms / 4.5 [70, 121] | 56 ms / 2.5 [58, 53] | same |
| Home LCP, phone (ms) | 1296 [1296, 1260, 1356] | 1296 [1300, 1296, 1272] | same |
| Home TBT / long tasks, phone | 62 ms / 4 [62, 63, 58] | 69 ms / 4 [58, 69, 76] | same |
| About LCP, phone (ms) | 2832 [2832, 2696, 2848] | 2908 [2892, 2908, 2916] | same (+76 inside spread 152) |
| Ross job LCP, phone (ms) | 2060 [2116, 2020, 2060] | 2120 [2124, 2096, 2120] | same |
| Tour LCP, phone (ms) | 1408 [1412, 1408, 1388] | 1416 [1416, 1396, 1432] | same |
| Tour TBT / long tasks, phone | 60 ms / 3 [47, 79, 60] | 80 ms / 5 [101, 78, 80] | same (ranges overlap; watch) |
| Home LCP, laptop 1366 (ms) | 1384 [1396, 1372] | 1410 [1400, 1420] | same |
| Home TBT / long tasks, laptop 1366 | 131 ms / 4 [130, 131] | 102 ms / 3 [111, 93] | better (a ~65 ms task at 1.27 s is gone) |
| Tour LCP, laptop 1366 (ms) | 2988 [2964, 3012] | 2902 [2972, 2832] | same |
| Tour TBT / long tasks, laptop 1366 | 75 ms / 3.5 [76, 74] | 76 ms / 4 [59, 93] | same |
| Longest task, any page (phone and laptop) | 120 ms Home laptop idle warm-up; Tour 91 | 119 / 114 Home laptop; Tour 94 | same (no new task over 110 ms: the Home 114-120 ms task is on both sides) |
| Bytes, phone Home / Tour / About / Ross (KB) | 589 / 746 / 584 / 1070 | 619 / 776 / 584 / 1070 | +30 KB on Home and Tour (3D JS, see above) |
| Bytes, laptop Home / Tour (KB) | 2763 / 1454 | 2793 / 1450 | +1 % / same |
| Requests, phone Home / Tour / About / Ross | 50 / 59 / 26 / 39 | 50 / 59 / 26 / 39 | same |
| Requests, laptop Home / Tour | 102 / 68.5 | 102 / 68 | same |
| CLS, all pages | 0 | 0 | same |

## What this means

- Head is not slower than the live site on the real GPU, on a weak GPU, on a phone profile or on a laptop profile. Where the numbers differ they sit inside the run-to-run spread or favour head.
- The two things that grew are the Tour triangle count (+11 %, Anchor shade trees and retail finish) and 30 KB of compressed 3D JavaScript (mostly hq.js). Neither changed a timing. If bytes ever matter on the phone, hq.js is the place: its Christmas build and context scenery could move to a lazy import loaded only when the HQ model or the holiday switch is used (not done, not asked).
- Phone Tour long tasks 3 -> 5 and TBT 60 -> 80 ms: head's best run (78) sits inside base's range (47-79), so the rule calls it equal. Worth one look if more 3D is added to the Tour build.
- Not checked: other pages' TBT beyond the five of the bench, a real mobile GPU, the soft-GPU Tour phase window (only 4 frames fit in 3.2 s).
