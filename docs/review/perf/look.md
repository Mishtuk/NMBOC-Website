# Look review (art director), 2026-12-13

Base: `.work/perf/look-base/` (start of the speed round). Now: look-diff run of 07:47 on 2026-12-13, after the last commit
(7f63436, 07:27), no uncommitted site changes. Same real GPU (d3d11), Home/Tour at 1664x1021 DPR 1.5, phone 390x844 DPR 2.
Numbers: % of pixels with any channel off by more than 8/255, and mean abs delta (0-255). All 12 shots settled (`stable: true`).
Opened: the diff images for every shot with a non-zero number (home-p4, home-p7, home-dark, about) and the base shots for
home-p4 and tour-E. The `*.cur.png` files in look-diff are from older runs (2026-12-12) and are not this run.

| Shot | % over tol | mean | Verdict | What changed |
|---|---|---|---|---|
| home-p0 | 0 | 0 | same | nothing |
| home-p4 | 0.021 | 0.005 | same | 1-px red specks along model outline edges (roof edge, storefront sill, kerb lines): edge anti-aliasing landing on another sub-pixel. Fill colours, green sky, photo untouched. Not visible to a visitor. |
| home-p7 | 0.001 | 0.016 | same | a dozen pixels in the slideshow photo (worker's arm) and none in the 3D. Not visible. |
| home-phone | 0 | 0 | same | nothing |
| tour-A1 | 0 | 0 | same | nothing |
| tour-A4 | 0 | 0 | same | nothing |
| tour-A7 | 0 | 0 | same | nothing |
| tour-E | 0 | 0 | same | nothing (red brick, blue cars, sky tint, roof units as base) |
| home-dark | 0.026 | 0.005 | same | as home-p4: dotted 1-px edge specks on outlines, one longer run on the storefront sill line. Same AA cause; not visible. |
| tour-dark | 0 | 0 | same | nothing |
| about | 0 | 0.047 | same | nothing over tolerance; the tiny mean is sub-threshold photo decode noise in the hero photo. Not visible. |
| projects | 0 | 0 | same | nothing |

## Verdict

PASS. Vibrance and sharpness of the 3D are unchanged: every Tour shot is pixel-identical within tolerance, and the Home hero
differs only on single edge pixels (at most 0.026 % of the frame), which is anti-aliasing jitter, not colour, light, texture or
resolution loss. No shot shows a softer render, a lower DPR, a duller palette, missing geometry or a swapped photo crop.

Not covered by this set: pages other than Home/Tour/About/Projects, and the Home logo wall (7f63436 serves smaller logo files;
it is below the fold of every shot). Worth one look at 1664x1021 DPR 1.5 that the logos are still crisp.
