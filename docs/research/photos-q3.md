# Photos Q3: more of NMBOC's own public photos for variety

Researcher pass, 2026-12-15. No Chrome. Read first: brand-photos.md, recent-work-2.md, social-posts.md, news-posts.md, brand-photo-sources.md, downloads/media/*/index.json, docs/review/q3/inventory.md (its sheets unused-01..03 cover the 50 originals already on disk but not on the site).

Downloads: `downloads/media/q3/nmboc/` (gitignored) with `index.json` (file, source URL, page, date, what it shows, pixel size, sharpness, verdict, note). 36 files: 17 fetched this pass (1 request every 10 s), 19 copied from `brands/_unsorted` and `brands/_candidates` (earlier passes downloaded them for brand pages and rejected them there; nothing was judged for general variety). All are real JPEG or PNG (read with sharp, never run). Scratch: V:\Temp\claude-code\q3\ (sheets `sheet-nm-0/1.jpg`, scripts).

## Sources checked
| Source | Result |
|---|---|
| nmboc.com robots.txt, sitemap_index.xml, page-sitemap.xml (8 pages), dipi_media_category-sitemap.xml (4 category pages) | 6 pages fetched at 10 s (gallery, 4 media-category pages, sample-page). The 4 category pages and sample-page hold only the logo. The gallery has 96 image refs = 94 full files; all 94 are already in index.json. Nothing new has been published since the last pass. |
| nmboc.com gallery files not yet on the site | 41 of the 94 are not in `media.json`: 8 logos/stock/brand tiles skipped, 33 are photos. 17 were never downloaded (fetched now); 16 were on disk but unused (copied). |
| Duplicate check | 9x8 dHash of every candidate against the 770 site webps: 5 are the same picture as a site photo (see below). |
| LinkedIn company page (guest view, one request) | Reachable, but only the cover and one Burlington Columbia MD post text; no post images in the page. Nothing to download. |
| Facebook page | curl gets HTTP 400 (login wall). Blocked, not retried. |
| Instagram @nmboc_ via curl | Post and embed pages are a JavaScript shell (no og tags, no image URL). The earlier 640 px og crop no longer comes back. Full-size slides need the signed-in Chrome. Not worked around (a crawler User-Agent was refused by the permission check and not used). |
| linktr.ee/nmboc | Only links (Facebook, Instagram, LinkedIn, TikTok, Indeed jobs) and an avatar. Nothing. |
| TikTok @nmboc1 | Video only, not fetched. |
| Web search, 6 queries (NMBOC, "National Maintenance & Build Out", landlord and trade press) | No news article, landlord page or press release with NMBOC job photos. Only directories (Blue Book, Siteline, LevelSet, MapQuest, Manta). Blue Book returns 403 to WebFetch (blocked, one line). Nothing credited to NMBOC with pictures. |
| nmboc.com WordPress REST or unlinked paths | Not touched (rule 9a). |

## Counts
- 36 files in q3/nmboc: 24 keep, 5 duplicates of site photos, 7 skip.
- Duplicates (do not add): 20260512_070517 (= build-stud-walls), 465731543 (= comp-floor-glass), 481228791 (= build-metal-stud-rooms), 595200294 (= build-shell-materials), Middletown-...-6 (= comp-strip-center).
- Skips: two 338x450 Facebook thumbnails (656686131, 657726278), two workers as the subject (696e09ab, 75ea6f52), Burlington sign close-up (IMG_1050, rejected before), Troy Hills -1 (640x480 with a car), b09c2e86 (two workers mid-frame).
- Keep by use: in-progress construction and fit-out 11, maintenance 1, finished storefronts and strips 11, finished interior 1.
- Need Real-ESRGAN first (small or soft): Yardbird 480x640, MLH 695x565, Landmark Cafe 1024x768, Burlington banner shots 1280x960 (x2 only), Trifold sales floor (soft, sharpness 104). The rest are 1920 to 2560 px and can use the normal ladder.
- Instagram: roughly 200 older project posts (Oct 2019 to Dec 2025) were never opened; no way to reach them without Chrome (see Next).

## Best finds (all keep, none on the site today)
1. `FC-14-scaled.jpg` 2560x1920: steel frame going up beside a mobile crane, fence and safety signs. The only ground-up steel erection photo; the site has none.
2. `Maintenance-1-scaled.jpg` 2560x1826: boom lift at a stone facade with a worker in the basket, sign work, blue sky. A second maintenance picture (the site has 7).
3. `3B86ABA6-...` 2560x1920 and `18A7A019-...` 1920x2560: renovated facades mid-job (lifts, banded header, awnings); trim the truck corner and the car hood.
4. `9e4cb11a-...` 1920x1440: roofline and parapet seen from the roof, tiny crew.
5. `A5735A7F-...` 1500x2000 and `515439780-...` 2048x1536: glass atrium entry and sliding-door framing from inside, steel and studs.
6. `1752433216761-2.jpeg` and `1752433216609-1.jpeg` 1280x960: Burlington storefront with an NMBOC job banner and a lift (banner shows NMBOC and "Now Hiring" only).
7. Finished dusk and daylight set, 2048 to 2560 px, no people: Bed Bath & Beyond (Middletown-...-2), Livoti's (-3), Olympia strip (-8), Greene Turtle village with clock tower, McCafferty dealership, Capriotti's, Meemom's boardwalk (IMG_0576), Ikko (IMG_0579), Main Line Health. Tenant signs are readable; they are other companies' names, so editors may prefer a crop or a caption that names no client as an NMBOC job (town is not stated; "Middletown" is only in the file name).
8. `landmark-cafe-completed.jpg` 1024x768: finished dining room (restaurant fit-out), pairs with the Ocean City job; x4 upscale then crop.
9. `Trifold-FC-Image-2-scaled.png` 1754x2560: clean sales-floor interior (orange and green walls, pendant lights). Check no text is baked in; soft, needs denoise.

## Rules checks
No close-up faces, no readable plates at the sizes seen (McCafferty and Main Line Health have cars far off: look at 100% before use). NMBOC's own banner appears in 0 and 1 only as a site banner. Front-of-Ross carries a "Galaxy Z Fold4" phone watermark at bottom left: crop it, do not clone it out. No AI fill or extension.

## Next (not done, needs someone allowed to use Chrome)
- Instagram grid: older posts without a captioned brand are the largest untouched pool (codes with dates in `downloads/media/brands/_instagram-codes.txt`; only the first ~40 have an alt description). Open each in the signed-in Chrome, keep only photos of work (no birthdays, text graphics, people), source slides up to 1650 px from the embed view.
- Facebook photos tab: same.
