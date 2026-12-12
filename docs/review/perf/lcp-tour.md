# Tour LCP log (O1, C16 step 1)

Every `largest-contentful-paint` entry on `/tour.html`, cold cache, CPU x4, 4G (9 Mbps down, 1.5 up, 170 ms RTT), real GPU. 3 runs per profile (laptop 1366x768 @1, phone 390x844 @2). Times in ms since navigation start. Raw: `.work/perf/o1-lcp.json`.

| profile | run | t | element | url | size px |
|---|---|---|---|---|---|
| laptop | 1 | 736 | P.lede | text | 25500 |
| laptop | 1 | 952 | IMG (job card) | job-anchor-bridgeville-pa-p6-1-480.webp | 68841 |
| laptop | 1 | 1064 | DIV.tour-loading | tour-first-light-wide.webp | 472320 |
| laptop | 2 | 728 | P.lede | text | 25500 |
| laptop | 2 | 936 | IMG | job-anchor-bridgeville-pa-p6-1-480.webp | 68841 |
| laptop | 2 | 1064 | DIV.tour-loading | tour-first-light-wide.webp | 472320 |
| laptop | 3 | 708 | P.lede | text | 25500 |
| laptop | 3 | 968 | IMG | job-anchor-bridgeville-pa-p6-1-480.webp | 68841 |
| laptop | 3 | 992 | DIV.tour-loading | tour-first-light-wide.webp | 472320 |
| phone | 1 | 740 | P.lede | text | 24357 |
| phone | 1 | 744 | DIV.tour-loading | tour-first-light-tall-780.webp | 189930 |
| phone | 2 | 756 | P.lede | text | 24357 |
| phone | 2 | 760 | DIV.tour-loading | tour-first-light-tall-780.webp | 189930 |
| phone | 3 | 740 | P.lede | text | 24357 |
| phone | 3 | 744 | DIV.tour-loading | tour-first-light-tall-780.webp | 189930 |

Final LCP: laptop about 1.0-1.1 s, phone about 0.75 s. No late entry in these 6 runs; 3D went live in all of them (`data-tour-mode=3d`).

## The late entry (about 16 s in the brief; 6.0 s in the bench profile)

The late entry did not show at 4G. It shows in the bench profile (1664x1021 @1.5, CPU x4, 20 Mbps, real GPU), and not every run (2 runs: run 1 none, run 2 yes):

| run | t | element | url | size px | loadTime |
|---|---|---|---|---|---|
| 1 | 392 | P.lede | text | 25500 | 0 |
| 1 | 428 | DIV.tour-loading | tour-first-light-wide.webp | 858024 | 360 |
| 2 | 372 | P.lede | text | 25500 | 0 |
| 2 | 404 | IMG | job-anchor-bridgeville-pa-p6-1-960.webp | 93632 | 323 |
| 2 | 6024 | DIV.tour-stage | tour-first-light-wide.webp | 854352 | 6007 |

Verdict: yes, it is a repaint of the same still, now on `.tour-stage`. The url is the same file as the early `.tour-loading` entry (already cached, so it is not a new download; loadTime is just reported at the paint). Size is about the same (854352 vs 858024). It lands when the 3D goes live (about 6 s at CPU x4): `tour.css:205-217` puts the same still on `.tour-stage::before` (z-index 2) and fades it out (`tour-first-out`), so the browser reports the new element as a new, larger LCP candidate. Why it appears in only some runs is not established (run 1 had no late entry; run 2's early candidate was the smaller job-card IMG). Fix idea for a later order (not done here): keep the still on one element across the handover, or make the `::before` paint not count (no change to what is seen).
