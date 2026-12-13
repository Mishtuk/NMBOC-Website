# Speed round: report for the owner (2026-12-13)
Branch desktop-perf, last commit 7f63436. Every commit is local; nothing was pushed. 40 orders tried: 27 kept, 13 dropped.
Look, flicker, tests (433/433) and check-site all pass. Every 3D and photo shot matches the start of the round (art director: PASS).

## What got faster (start of round -> now)
Low-end laptop (1366x768, CPU slowed 4x, 4G):
- Tour: the largest image appears at 2976 ms (was 16208). Total freeze time (TBT) 108 ms (was 2590). Longest freeze 101 ms (was 822).
- Home: total freeze time 156 ms (was 683). Longest freeze during the 3D warm-up 101-138 ms (was 360-624).
Phone (390x844, CPU 4x, 4G):
- Home total freeze time 107 ms (was 522). Tour total freeze time 85 ms (was 738).
- Tour 3D ready about 3.5 s sooner on 4G across two changes: card photo sizes (13302 -> 12146 ms), then not loading hidden photos (10635 -> 8153).
3D (worst gap between frames; lower is smoother):
- Tour job-site models E/F/G 858-892 -> 250-300 ms. First building C 233 -> 113. Phone building B 242 -> 96. HQ first view 629-713 -> 154-200.
- Switch to dark theme 379 -> 54 ms. Home load + warm-up 371 -> 117. Home scroll 104 -> 33; scroll frame p99 37.5 -> 8.4 ms.
- Tour draw calls per frame 118 -> 96. Tour shader programs 61 -> 49. Home hero draw calls unchanged (93).
- Weak GPU (software GL stand-in): Home 3D ready 13010 -> about 5100 ms. Tour orbit frame 579 -> 258 ms.
Bytes: Tour 2163 -> 1182 KB. Home 2635 -> 2288 KB, and requests 107 -> 102.

## Tried and dropped (each measured, then reverted)
- Gains inside measurement noise: faster grain texture loop (O4), dropping the probe GL context (O10), starting modules in parallel (O17), Tour boot before page load (O20), earlier hero module import (O21), shared lawn texture (O23).
- Tour waits for shader compile before showing (O11): 3D ready 10.7 % later and the freeze was not cut. Extra task break in the hero (O303): Home 3D 9-13 % later.
- Ground drawn last (O13): slower on weak GPUs. Shared environment for the theme switch (O24): not needed, the switch already takes 44 ms.
- Logos cut to 400 px (O22): blurry on brand pages. Redone as wall-only files in O403, which was kept.
- Lazy rendering of Home sections (O402): resize improved (125 -> 75) but scroll hitches doubled (29 -> 58-71). Tour sky reorder (O305 step b): missed its target.
- Cheaper sky edges (O404): pixels off by 1/255 in places, so not identical; dropped under the same-look rule.

## Regressions found at the close, and the cause
1. On a weak GPU the Tour draws at lower resolution (ratio 1.5 -> 1.0) and its 3D shows about 3 s later. Cause: order 15, commit 1d3064d (the Tour "slow tier"), kept only until you decide. It halves the orbit frame time on slow GPUs, but the picture is plainer there. Fast GPUs are untouched.
   Recommend: test it on your AMD laptop. If your laptop gets the slow tier, revert 1d3064d (it is its own commit). If not, keep it once you OK the side-by-side stills in V:\NMBOCWebsite\.work\perf\c5-slowtier\.
2. Home 3D "ready" time went from 2015 to about 3900 ms in the bench. No site order caused this. Order 101 added a /robots.txt warm-up visit to the bench's page loads, but not to its 3D runs (home3d/tour3d in tools/qa/bench.mjs). So the 3D runs still include the 1.1-1.6 s start-up time of the test browser added in 27092fe.
   Recommend a fix (tool only, no site change): add the same warm-up visit to home3d and tour3d, then re-run bench 3D.
3. Phone Ross job page LCP is 12 % slower, and About loads 121 KB more. No speed order touched either page: only a footer hash changed in their HTML. The likely cause is the changed test harness or the timing of the photo slots.
   Recommend: an A/B with the same harness at commit a6ab9d6 before treating either as real.
4. At 1366 wide, Home fetches more photos within the 12 s test window (2352 -> 2764 KB). This is a side effect of the 3D being ready sooner. No action.

## What is left
- Home resize: worst frame 100 ms against the 70 ms target. This is the one 3D gate still open; O402 was the only fix tried, and it broke scroll smoothness.
- Your decision on the Tour slow tier (regression 1), and one look on your laptop that the Home logo wall is still sharp.
- Nothing was measured on your own AMD iGPU. The bench ran at 1664x1021 DPR 1.5 on the desktop GPU, plus a software-GL stand-in for a weak GPU.
- Ideas parked: Tour sky reorder, Home resize layout cost, the one-after-another 3D module loading on phones.

Loop checks logged: 640 rows in V:\NMBOCWebsite\docs\review\perf\loops.md (numbered up to L789, with some numbers skipped). The 100-check floor is met.

## Lead's check after the report (2026-12-13, rows L790-L797)
The closing regressions were re-measured fairly: the pre-round site (commit a6ab9d6, served on its own port) and the current site, by the same tool, interleaved, one Chrome at a time. bench.mjs now gives its 3D runs the same warm-up visit as its page loads.
- Regression 2 (Home 3D ready 2015 -> 3900): harness only. Same-tool numbers: 1970 -> 2061 ms (+90 ms, the cost of building the model in short steps instead of one freeze).
- Regression 3 (Ross job LCP +12 %, About +121 KB): harness only. Ross LCP median 2092 -> 2064 ms; About 584 KB on both versions.
- Regression 4 (Home at 1366 more KB): the same bytes on both versions (2769 vs 2764 KB). Total freeze time 784-898 -> 149-161 ms.
- Regression 1 (order 15) is real and is the only open trade: on a weak GPU the Tour 3D appears about 0.9 s later (2.9-3.0 -> 3.9 s) and draws at ratio 1.0 instead of 1.5, but each orbit frame takes half as long (512-529 -> 267 ms). Fast GPUs are unchanged. Side-by-side stills: V:\NMBOCWebsite\.work\perf\c5-slowtier\.
- Also measured: Tour 3D ready on the desktop GPU 6241-8293 -> 3760-4018 ms; weak-GPU Home 3D ready 11.6 -> 3.4 s; Home scroll frame p99 29-33 -> 8.4 ms.
