# Image audit (O1, C67): rendered size vs file

Read-only. Per page and viewport: every `<img>` after a slow scroll to the bottom (lazy ones loaded), cold cache, real GPU. "Needed px" = rendered CSS width x DPR. "Over" = images whose file is more than 1.25x the needed width. "Waste KB" = KB x (1 - 1/ratio^2), a rough pixel-share estimate of what a right-sized file would save, not exact. Transfer = encodedBodySize. Raw: `.work/perf/o1-img.txt`.
Caveats: CSS `background-image` stills (hero, tour first-light) are not `<img>` and are not in this table; the SVG logos report an intrinsic width of 640 only (vectors: no real waste, ignore them); widths are measured at scroll position 0 after scrolling, so carousel/hidden items may be off; the same file counted once per page.

| viewport | page | images | transfer KB | over | waste KB | worst three (file vs needed) |
|---|---|---|---|---|---|---|
| phone 390 @2 | / | 53 | 1669 | 34 | ~632 | maint-scaffold-repair-768.webp 79css x2=158px vs 352px (2.2x, 81 KB); build-slatwall-768.webp 79css x2=158px vs 352px (2.2x, 67 KB); cons-framing-banner-768.webp 79css x2=158px vs 352px (2.2x, 68 KB) |
| phone 390 @2 | /tour.html | 12 | 598 | 5 | ~254 | job-anchor-columbia-md-p3-1-960.webp 96css x2=192px vs 389px (2.0x, 138 KB); job-anchor-sunnyside-ny-p5-3-960.webp 96css x2=192px vs 389px (2.0x, 90 KB); job-anchor-howell-nj-p3-1-960.webp 96css x2=192px vs 389px (2.0x, 71 KB) |
| phone 390 @2 | /projects.html | 28 | 686 | 2 | ~28 | nmboc-logo-white.svg 144css x2=288px vs 640px (2.2x, 23 KB); nmboc-wordmark-blue.svg 95css x2=190px vs 640px (3.4x, 11 KB) |
| phone 390 @2 | /about.html | 24 | 771 | 2 | ~28 | nmboc-logo-white.svg 144css x2=288px vs 640px (2.2x, 23 KB); nmboc-wordmark-blue.svg 95css x2=190px vs 640px (3.4x, 11 KB) |
| phone 390 @2 | /projects/ross-sunnyside-ny.html | 23 | 866 | 2 | ~28 | nmboc-logo-white.svg 144css x2=288px vs 640px (2.2x, 23 KB); nmboc-wordmark-blue.svg 95css x2=190px vs 640px (3.4x, 11 KB) |
| laptop 1366 @1 | / | 68 | 1615 | 31 | ~476 | michaels.webp 97css x1=97px vs 599px (6.2x, 33 KB); homesense.webp 68css x1=68px vs 603px (8.9x, 30 KB); job-anchor-bridgeville-pa-p6-1-1600.webp 395css x1=395px vs 502px (1.3x, 71 KB) |
| laptop 1366 @1 | /tour.html | 14 | 442 | 9 | ~245 | job-anchor-columbia-md-p3-1-768.webp 292css x1=292px vs 546px (1.9x, 93 KB); job-anchor-sunnyside-ny-p5-3-768.webp 292css x1=292px vs 546px (1.9x, 58 KB); job-anchor-bridgeville-pa-p6-1-1600.webp 322css x1=322px vs 450px (1.4x, 71 KB) |
| laptop 1366 @1 | /projects.html | 28 | 824 | 9 | ~129 | job-anchor-howell-nj-p3-1-768.webp 395css x1=395px vs 602px (1.5x, 43 KB); job-anchor-bridgeville-pa-p6-2-768.webp 292css x1=292px vs 519px (1.8x, 34 KB); nmboc-logo-white.svg 272css x1=272px vs 640px (2.4x, 23 KB) |
| laptop 1366 @1 | /about.html | 24 | 626 | 2 | ~30 | nmboc-logo-white.svg 272css x1=272px vs 640px (2.4x, 23 KB); nmboc-wordmark-blue.svg 109css x1=109px vs 640px (5.9x, 11 KB) |
| laptop 1366 @1 | /projects/ross-sunnyside-ny.html | 23 | 755 | 15 | ~328 | job-anchor-sunnyside-ny-p3-2-480.webp 202css x1=202px vs 352px (1.7x, 51 KB); job-anchor-sunnyside-ny-p5-9-480.webp 202css x1=202px vs 352px (1.7x, 48 KB); job-anchor-sunnyside-ny-p1-1-480.webp 202css x1=202px vs 352px (1.7x, 44 KB) |
| owner 1664 @1.5 | / | 69 | 2434 | 29 | ~410 | michaels.webp 97css x1.5=146px vs 599px (4.1x, 33 KB); homesense.webp 68css x1.5=102px vs 603px (5.9x, 30 KB); club-champion.webp 76css x1.5=114px vs 640px (5.6x, 27 KB) |
| owner 1664 @1.5 | /tour.html | 13 | 808 | 5 | ~303 | job-anchor-columbia-md-p3-1-1600.webp 292css x1.5=438px vs 665px (1.5x, 260 KB); job-anchor-howell-nj-p3-1-1600.webp 292css x1.5=438px vs 665px (1.5x, 143 KB); job-anchor-sunnyside-ny-p5-3-960.webp 292css x1.5=438px vs 665px (1.5x, 90 KB) |
| owner 1664 @1.5 | /projects.html | 28 | 1674 | 2 | ~24 | nmboc-logo-white.svg 272css x1.5=408px vs 640px (1.6x, 23 KB); nmboc-wordmark-blue.svg 109css x1.5=164px vs 640px (3.9x, 11 KB) |
| owner 1664 @1.5 | /about.html | 24 | 1841 | 2 | ~24 | nmboc-logo-white.svg 272css x1.5=408px vs 640px (1.6x, 23 KB); nmboc-wordmark-blue.svg 109css x1.5=164px vs 640px (3.9x, 11 KB) |
| owner 1664 @1.5 | /projects/ross-sunnyside-ny.html | 23 | 1441 | 2 | ~24 | nmboc-logo-white.svg 272css x1.5=408px vs 640px (1.6x, 23 KB); nmboc-wordmark-blue.svg 109css x1.5=164px vs 640px (3.9x, 11 KB) |

## Reading it

- The largest, repeated gaps are the Home service cards and brand logos (`maint-scaffold-repair-768`, `build-slatwall-768`, `cons-framing-banner-768`: shown at 79 css px, a 352 px file, 2.2x at DPR 2; `michaels.webp` 599 px at 97 css px = 6x at DPR 1; 8.9x for `homesense.webp`). These are small files (27-81 KB), so the saving is per-file small but there are about 30 per page: about 410-630 KB of 1.6-2.4 MB on Home.
- Tour job cards: 1.5-2.0x too wide in every viewport (e.g. `job-anchor-columbia-md-p3-1-1600.webp`, 260 KB shown at 438 px on the owner laptop). About 245-300 KB of 440-810 KB.
- Project page gallery at 1366 @1: 15 of 23 images 1.7x over (about 330 KB of 755 KB).
- Projects and About are clean apart from the SVG logos.
- Not audited: whether `srcset`/`sizes` already offer a closer candidate (the browser picked the nearest above the need; when the ratio is high the next size down does not exist or `sizes` overstates the slot). Check `sizes` before adding files.
