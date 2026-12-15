# Q1 closed: report for the owner

Branch desktop-3d, HEAD 01fceb4. All 7 fixes were kept and none reverted. Each one is a local commit by Alex Mishtuk and nothing was pushed. Tests pass 461/461, which I re-ran at close. The loop log is docs/review/q1/loops.md and has 101 check rows, numbered L1-L123 with gaps. The last row, L123, is my close.

## Fixes kept

| # | Fix | Evidence | Commit |
|---|---|---|---|
| F1 | F and G Tour flicker back to the level before the 3D round (it came from the D206 glass) | F light 52.7 -> 41.3, F dark 41.9 -> 35.8, G light 19.0 -> 17.0. A second check agreed (41.4 / 36.3 / 17.2). Only the F and G glass changed: A/B/C keep the dark glass. Draw calls and shader programs are unchanged. | 472c429 |
| F2 | C's busiest phase back under the draw-call rule (it came from the D107 neighbour pads) | 102 -> 101 calls. Every C phase is one call lower, and night is 101 -> 100. Flicker is flat. Side effect, accepted: in the angled front-left view the far neighbour door turns flat dark brown. | cda2257 |
| F3 | G town roofs no longer near-black (order 16) | The near-black share of the roof band fell from 25 % to 2.5 %. The three roof tones are now brown, slate blue-grey and grey, and they read as different. G still uses 57 calls and 30 programs. Side effect: G's mulch beds and doors are a lighter brown. | 3c8fde3 |
| F4 | The Tour page passes the kit site check again ("3D model (x3)") | The "3D model" tag text now comes from CSS instead of the page text. Before/after shots at 1280 and 390, light and dark, are byte-identical. The check passes on all 4 pages. | e9f8a98 |
| I1 | The 768 px model stills were stale | 21 stills reshot. The worst difference from its 1600 size is now 1.69 % after a light blur (was 10.34 %). The pale glass on a-7 and b-6 is gone. shoot-models.mjs now writes the 768 size every time, so it cannot go stale again. | 051a495 |
| I2 | Job pages showed alt="undefined" on the In 3D picture | 17 pages fixed. At close, 0 pages contain alt="undefined". | 82d3ec4 |
| I3 | Sunnyside, Ocean City and Staten Island job pages now show their own model (E, F, G) | Each page has its own still and caption and links to tour.html?building=E/F/G. The tour then opens with "Real job: ..." selected. The other 14 job pages are byte-identical. | 01fceb4 |

## Page checks

All 100 built pages were checked, at e9f8a98:

| Check | Result |
|---|---|
| Tests | 461/461 |
| Contrast | 0 fails |
| Accessibility check | 84 ok, 0 fails |
| Sideways overflow at 390 px with text at 200 % | None on any page |
| Structured data (JSON-LD) | 96 pages, 146 blocks, no errors |
| Kit site check | 91 pages pass; 5 problems on 9 pages |

The 5 site-check problems are all older than the 3D round:
- **Four pairs of news posts repeat a heading.** Each pair has the same h2 "See this job at ..." for Lake Grove, Somers Point, Sunnyside and Bridgeville Sierra. The headings in these pages have not changed since main.
- **/tour-dev.html page top.** The heading sits 33px under the header, against 82px on Home. This is a hidden test page (noindex) that the build does not make, and the file is byte-identical to main.

Fixes I2 and I3 came after this run. The 3 changed job pages were checked again and pass.

Left: the 5 problems above, all moved to Q2.

## How the 3D fits the pages

No clashes. Shots are in .work/q1/integ/pairs/.

- **Home hero:** looks the same as the live site in every frame, light and dark, at 1440 and 390 (home-*).
- **Tour models A-G:** all sit well on the navy pages in both themes and at both sizes (g-light-BC/DE/FG.jpg, g-dark-1/2.jpg, g-phone-light/dark.jpg).
- **Footer drawings** (g-foot-1440/390.jpg): they match the Home model. Both drawing hash checks equal 9f00f19678ae. The order 21 parts were built for the Tour model only.
- **Fallback stills:** they match fresh renders, at 0.00 % for 72 files and the 6 Tour first stills. The 21 stale 768s are now fixed (I1).
- **Notes, not faults:**
  - B's yellow kerb is the strongest new accent.
  - C's front reads a little muddier in dark mode. That comes from D206 and order 25, which wait for you.
  - F's top half is pale on the light page, as it is on the live site.

## Speed against the live site

HEAD against main f725cf9. Both sides were measured the same way, in turns, with gzip on.

| Metric | Live | This branch | Verdict |
|---|---|---|---|
| Home / Tour time to 3D, real GPU | 2006 / 3430 ms | 2030 / 3387 ms | same |
| Frame p99, Home / Tour | 18.5 / 18.5 ms | 18.6 / 18.5 ms | same |
| Tour draw calls per frame (bench) | 112 | 113 | same (a steady frame is 113 on both) |
| Shader programs, Home / Tour | 21 / 49 | 21 / 49 | same |
| Home LCP on a phone | 1296 ms | 1296 ms | same |
| Tour TBT on a phone, long tasks | 60 ms, 3 | 80 ms, 5 | same (ranges overlap; watch) |
| Home TBT, laptop | 131 ms | 102 ms | better |
| Longest new task | none over 110 ms | none over 110 ms | same |
| Tour triangles per frame | 96.3k | 106.8k | +11 % |
| Phone Home / Tour bytes | 589 / 746 KB | 619 / 776 KB | +30 KB |

Two costs grew, and neither changed any timing:
- **Triangles +11 %.** Caused by the Anchor's lot-island shade trees and storefront finish (c9f570f, 10475b0, 87afeca). Recommend: accept.
- **+30 KB of compressed 3D JavaScript.** Mostly hq.js, which grew from 29.2 to 47.8 KB in the HQ commits. Recommend: accept for now. If phone bytes ever matter, load the HQ Christmas and surrounding scenery only when they are used.

The old 98-103 draw-call band does not reproduce on the live site either (it reads 111-112 there). Treat it as a past reading, not a budget this branch broke.

## Still waiting on you

This is unchanged from docs/review/3d/report.md.

- **Order 7 door decal:** a patch only. It needs moving in front of the dark-theme arch wash before it can ship.
- **Committed, waiting for your OK on the sheets in .work/3d/owner/:**
  - Order 24: lawn, roof and car colours on every model.
  - Order 25: lighting on every model.
  - Order 29: Neutral or ACES tone mapping. ACES ships until you decide.
  - D101 HQ planter, D102 plaza props and signs, D103 HQ visitor lot (the ADA run may sit one stall off).
  - D104 Canton at night, D105 seamless asphalt, D107 C neighbour pads, D201 E/F/G building in slices.
  - D202 HQ saplings, D203 HQ benches, D206 dark storefront glass, D207 clear-day sky.
- **Look notes:**
  - L1: raise the HQ gable blue. This reverses an earlier ruling.
  - The near-lawn hue, the D106 sign blue option and the D lot tone (recommend accept).
- **Open questions:**
  1. HQ big trees.
  2. Christmas without snow.
  3. Notice: the holiday figures follow your photos.
  4. Neutral or ACES.
  5. Notice: Street View is used as reference only.
  6. Make the repo private before the review docs are committed.
  7. Notice: the flag stays with the light cone.

## For Q2 (pages and content)

1. **Repeated "See this job" headings on four news pairs:**
   - news/new-ross-store-opens-in-lake-grove-ny.html and news/ross-project-in-lake-grove-ny.html
   - the Somers Point May 8 and May 27 posts
   - the Sunnyside Jun and Sep posts
   - news/sierra-in-bridgeville-pa-is-open.html and news/sierra-project-in-bridgeville-pa.html

   Fix: make the hidden part of the heading specific to each post (for example, add the post date) at tools/seo-pages.mjs:522, then rebuild.
2. **/tour-dev.html page top** (heading 33px under the header against 82px). Either leave the page out of the check list or give it normal head spacing. Low priority.
3. **Small Home text links:** the banner link, the phone number and the project-card links are 18-23px tall. The accessibility check lists this as information only.
4. **"Typical store" copy on the other 14 job pages.** The alt text is now real, but the "typical store" caption is worth a content pass.

Not checked again by me: speed, flicker and shots. Those numbers come from the checker, integration and speed rows above. The full site check across all 100 pages ran at e9f8a98, before fixes I2 and I3; their changed pages were checked on their own. Not committed: HANDOFF.md, the loop log and the q1 review files (they sit next to docs/review/3d).
