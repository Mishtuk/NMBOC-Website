# Q3b closed: more variety in the site's photos

Branch desktop-3d, HEAD ef2ce05. There are 2 local commits since 10b4be7, nothing is pushed, and the branch was not changed. The full check is in docs/review/q3b/final.md.

## Repeats: before and after (all 100 pages)

| What a visitor notices | Before | Now |
|---|---|---|
| Most repeated photo | 17 pages (Sunnyside p5-3) | 8 pages (4 photos tie at 8) |
| Photos on 8 or more pages | 12 | 4 |
| Photos on more than 10 pages | 6 | 0 |
| Share of photo slots taken by the 12 most-used photos | 25.4 % | 15.8 % |
| Share of photo slots taken by the 40 most-used photos | 53.0 % | 42.0 % |
| Different photos shown across the site | 144 | 161 |
| Different photos on the 85 changeable job cards | 20 | 52 |
| Same photo twice on one page | 110 | 110 (the same set, 0 new) |

8 pages is the lowest the photo planner can reach with the photos we have. Going lower needs new real photos of Howell, Brick or Bridgeville (Sierra). Two photos rose a little, from 6 to 7 pages: brick p4-2 and howell p2-1. Their jobs have only 2 to 3 usable photos.

## What changed where

- **B1, kept (a3a6ef7).** Job cards on job, state and news pages now use a fixed plan: demo/data/card-plan.json, read by seo-pages.mjs and fill-photos.mjs, with a new test. The related rows are balanced, so each card shows a different photo.
- **B2, kept (ef2ce05).** Page photo slots on 7 top-level pages: about, careers, commercial-construction, index, national-accounts, retail-build-outs and tour. This places the 18 good photos that were on no page before, and uses the useful part of the earlier PS3 patch.
- 37 pages now show a different set of photos. Wording was not changed, and the photo viewer was not touched.

## Photo enhancement

- **No enhanced photo is live after Q3b.**
- B3 tried a Real-ESRGAN upscale of 6 photos, from the real photo only, plus a fix to the upscale tool.
- Only 3 of the 6 passed the faithfulness check:
  - **Pixel check:** an edge-detail comparison across the whole photo, so detail is neither lost nor invented.
  - **Eye check:** side-by-side sheets with signs, letters, graffiti and labels viewed at 2x.
  - **Result:** same scene, no new or changed letters, objects or patterns, no warped lines.
- 3 photos failed the texture check and were left unchanged: columbia-md-p1-4, sunnyside-ny-p5-2 and comp-floor-glass.
- B3 was reverted because the file savings were 4.16 %, short of the 5 % target. The only way to reach 5 % was to keep the photos that failed the eye check, which would break the owner's rule that nothing may look worse.
- The whole attempt is saved in .work/q3b/B3/b3-attempt1.patch. It can be re-landed with a target taken from the measured result: the 3 faithful photos are 9.3 % lighter, and the tool fix can also land on its own.

## Speed: before and after

Measured on 10 pages with a slowed phone connection and CPU (4g, 4x), before and after runs alternated.

- **Largest picture on screen (LCP):** the same element on every page, and the change is within normal run-to-run variation. The worst was +44 ms on brands/ross.
- **Image bytes on first load:** the same on 7 of 10 pages, and +7, +17 and +37 KB (up to +4.9 %) on the other 3.
- /projects.html still takes 5.7 s to show its largest picture on a 1366-wide screen, before and after. This is not new.
- **Finding 1, open:** counting every lazy picture as loaded, 2 small job pages at 1280 go over the +12 % image-byte limit:
  - ross-lake-grove-ny: +21.7 % (+81 KB).
  - homegoods-brick-nj: +13.4 % (+92 KB).
  - On first load they are 0 % and +5.7 %, because the cards are below the fold.
  - The fix is a lighter card photo or the 960 px size for those card slots. This needs your decision.

## Other checks

- Build OK and tests 474/474 pass.
- Contrast: 0 failures. Accessibility checks all OK. Structured data OK. No sideways scrolling on any of the 100 pages.
- **Finding 2, old:** the kit site check passes 99 of 100 pages. On /facility-maintenance.html the Tab key never reaches 2 links inside a closed FAQ answer. It was the same before Q3 and is not about images.

## Kept, reverted, dropped

- **Kept:** B1 and B2. Gains are in the table above, with no change to the first-screen picture.
- **Reverted:** B3, for the reasons above. Its 19 tracked files were restored and its test file deleted. git status shows only HANDOFF.md, the 8 brands pages (line endings only) and the untracked docs/review/q3b/, all of which were there before.
- **Dropped:**
  - Rotating the Home and Tour job walls: no gain in the counts.
  - The crane slide on commercial-construction: +82 KB and not needed.
  - comp-village-tower on about and commercial: too heavy (+14 %); it stays on tour only.
  - The 5 small upscaled portrait photos: too soft for these slots.
  - Galloway "gutted" on job cards: it shows the same room as an existing photo.
  - Any limit below 8 pages per photo: not possible without new real photos.
  - Enhancing 3 more photos: dds-cheltenham-floor, dds-cheltenham-shell and brand-ulta-storefront failed Q3's texture check.

## Loop checks

The log has 120 checks, numbered L1 to L165, in docs/review/q3b/loops.md. The final check is L151 to L165. The task said to start the final rows at L145, but the log already ended at L150 and is append-only.

## Screenshots for you

Full page at 1280 wide, every picture loaded. I looked at 3 to 6. 1 and 2 were measured but not looked at.

- V:\NMBOCWebsite\.work\q3b\owner\1-home.jpg
- V:\NMBOCWebsite\.work\q3b\owner\2-projects.jpg
- V:\NMBOCWebsite\.work\q3b\owner\3-job-howell.jpg
- V:\NMBOCWebsite\.work\q3b\owner\4-job-brick.jpg
- V:\NMBOCWebsite\.work\q3b\owner\5-news-howell.jpg
- V:\NMBOCWebsite\.work\q3b\owner\6-state-new-jersey.jpg

I did not check dark theme or 390 px screenshots, or the viewer's behaviour (Q4 is next). For you to decide: the 2 job pages over the image-byte limit (Finding 1), and whether to re-land the 3 faithful enhancements.
