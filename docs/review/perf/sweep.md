# Final sweep of the speed round (2026-12-13), loop rows L728-L777

Branch desktop-perf at 7f63436, server 127.0.0.1:4321 (GZIP=1), one Chrome at a time. Nothing was fixed. Raw output: `.work/perf/sweep/` (bench JSON: `.work/perf/sweep-bench1.json`, `sweep-bench2.json`, `sweep-bench3d.json`).
Baselines: bench-base.json, base-smooth.txt, base-phone.jsonl, base-laptop4x.jsonl (all 2026-12-12 09:29-09:44), look-base.

## Verdict
Look, flicker, tests and check-site pass. The round's loading and long-task gates are met by a wide margin. 2 gate misses and 5 regressions to report.

## Gate tally (brief "Done when", medians of 3 where run 3x)
| gate | base | now | |
|---|---|---|---|
| Laptop Tour (1366x768 4x 4G) LCP <= 8000 | 16208 | 2976 | MET |
| Laptop Tour TBT <= 1300 | 2590 | 108 | MET |
| Laptop Tour no long task > 300 | 822 | 101 | MET |
| Laptop Home TBT <= 400 | 683 | 156 | MET |
| Home warm-up long task <= 200 | 360/624 | 101-138 | MET |
| Home CLS <= 0.02 | 0.017 | 0.017 | MET |
| smooth Tour load job E/F/G <= 400 | 858/892/875 | 254/254/300 | MET |
| smooth Tour theme -> dark first <= 200 | 379 | 54 | MET |
| smooth Home load + warm-up <= 200 | 371 | 117 | MET |
| smooth first building C / phone B <= 150 | 233/242 | 113/96 | MET |
| smooth Home scroll <= 70 | 104 | 33 | MET |
| smooth Home resize <= 70 | 100 | 100 (100-104) | **MISSED, unchanged from base (L751)** |
| Phone Home TBT <= 350 / Tour TBT <= 450 | 522 / 738 | 107 / 85 | MET |
| Phone no page FCP/LCP worse than base +5 % | | Ross job LCP 1736 -> 1948 (+12.2 %) | **MISSED (L758)** |
| Hero render ms / calls at phases 3/6/7 | 1.4/1.8/2.6; 43/74/93 | busiest phase 7: 93 calls, 48814 tris, unchanged; renderMsP50 3.5 -> 3.8/3.9/3.5 | no worse in calls; ms within noise (bench measures the busiest phase only, not 3 and 6 separately) |
| Same look | | look-diff 12 shots: max 0.026 % over tol, mean delta <= 0.047 | MET (L762) |
| No flicker | blink max 461-647 | light 541, dark 356 | MET (L763-764) |
| tests / check-site | 404 | 433/433; PASS on /, /tour.html, /projects.html, /about.html | MET |

## Regressions vs the original baseline (numbers)
1. **Home 3D goes live later (L733).** bench 3d real GPU, Home `liveMs` 2015 -> 4076 / 3877 / 3858 ms (+92 to +102 %, 3 of 3 runs); `tierMs` 3.7 -> 5.4 / 5.5 / 5.5 (+47 %). Context: the same bench read Home 3000-3800 ms in L248, L276, L286, L331, so the base 2015 looks like a low run; but the three sweep runs are above every earlier reading, and above bench-cur's last Home values (about 3000-3500). The trade for it: Home TBT 802 -> 81, warm-up long task 360 -> 101-138. Whether it matters on the owner's iGPU is not measured (priority 1 in the brief is time-to-3D).
2. **Tour 3D live on soft GL (L736).** `liveMs` 2215 -> 5646 / 4921 / 5008 (+122 to +155 %), and the render ratio 1.5 -> 1.0 on soft GL, 3 of 3. The ratio 1.0 is the existing slow-frame fallback now firing (base had only 3 phase frames, so it never decided); on a weak GPU the Tour now draws at lower resolution than base did. That is the look-cost to weigh against "cheaper never plainer". Per-frame cost improved (orbit p50 579 -> 258, phase p90 2084 -> 805). On the real GPU the Tour is faster: liveMs 5683 -> 5220 / 4876 / 4627.
3. **Phone Ross job page LCP (L758).** 1736 -> 1984 / 1944 / 1948 (+12.2 % median), same LCP image (`job-anchor-sunnyside-ny-p5-3-960.webp`), same 1070 KB and 39 requests. No speed commit touched it by subject. perf.mjs itself changed since the baseline (it now loads /robots.txt first to warm the profile), so this may be a harness difference; it needs an A/B at the baseline commit (a second server is not allowed in this sweep).
4. **About page bytes (L757).** Phone KB 463 -> 584 (+121 KB, +26 %), reqs 25 -> 26, 3 of 3. LCP +3.0 % (inside +5 %). Cause not isolated (content, not a speed order, as far as the commit list shows).
5. **Home KB/reqs at 1366x768 (L759).** KB 2352 -> 2764 (+17.5 %), reqs 82 -> 102 (+24 %), 3 of 3, in the 12 s perf.mjs window. The 1664x1021 bench shows the opposite (2631 -> 2288 KB, 107 -> 102 reqs). Likely cause (unproven): the 3D is live sooner, so the up-front photo fetch completes inside the window. Home TBT and long tasks are fine.

## Small drifts (all under 70 ms, 1-2 frames, 3 runs, no gate)
Tour orbit drag 17 -> 25, phase -> 1 54 -> 62, phase -> 2 21 -> 25, C phase 2 25 -> 29, walk on 24 -> 42, theme light 38 -> 46, dark again 29 -> 38, phone Tour phase -> 3 54 -> 63, phase -> 7 29 -> 33, rotate 17 -> 21, rotate + phase 2 46 -> 50, photo viewer 29 -> 33, Tour resize x6 83 -> 88 (above 70, as in base), Home theme -> dark 67 -> 69, phone Home scroll 25 -> 29. Single-run nav fcp (L753): projects 156 -> 208, careers 208 -> 240, tour dcl 202 -> 229 (not repeated). Bench-flagged single-run load noise: Tour fcp/lcp +16 % in run1, run2 -1/-14 % (L729); Projects lcp +15 % run1, +3 % run2 (L730).

## Big wins (for the record)
Tour TBT 3128 -> 92-98 (bench), 2590 -> 108 (1366); Tour KB 2163 -> 1182; Home TBT 802 -> 81-86; Tour real-job load max gap 858-892 -> 250-300; home load + warm-up 371 -> 117; theme -> dark 379 -> 54; first building C 233 -> 113, phone B 242 -> 96; home scroll 104 -> 33; reload mid-build 338 -> 96; Home scroll frame p50/p90/p99 16.6/20.8/37.5 -> 4.2/8.3/8.4 (bench real GPU).

## Weak GPU (GL=soft, SwiftShader) (L735-736, L770-776)
bench 3d: Home liveMs 13010 -> about 5100 (-60 %), scroll p50 137.5 -> 125, renderMsP50 187 -> 153-181. Tour: see regression 2. Smooth on soft has no baseline (a baseline commit cannot be served without a second server), absolute values: Tour orbit drag max 217 (about 5 fps), zoom 333, play 608, phase changes 140-592, building C 704 / D 708 / phone B 271, real job E/F/G 1237/1004/908 (one long task each, 0.9-1.2 s), theme -> dark 492, rotate + phase 2 812; Home load + warm-up 1575 (one 1.58 s task), reload mid-build 1437, resize 321, full-page scroll 204 (p95 45.8). Text pages stay under 40 ms. The 400/200/150 ms gates were set for the real GPU and are far exceeded on soft GL.

## Not checked / caveats
Smooth: run 3x only for scenarios in the real-GPU table (Tour, Home); Projects, page scrolls and nav ran once. Phone and laptop perf: 3 runs for Home/About/Ross phone and all laptop pages; Tour/Projects phone once. Phone 4G Tour "time to 3D" and slow tier (localStorage gpu-slow) hero numbers were not re-run. check-site ran on the 4 pages asked only.
