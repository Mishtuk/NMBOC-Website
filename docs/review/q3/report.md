# Q3 close: more variety in the photos

**Verdict: Q3 is closed, but its main goal was not met.** 7 items were kept and committed locally (31f1634 to 679b7e8). Photo quality, accuracy and page weight got better. The pages still repeat the same photos about as often as before.

## Research
- **Sources checked:**
  - nmboc.com: robots, sitemaps, the gallery and 4 category pages, one request every 10 s.
  - LinkedIn guest view: only the cover image.
  - linktr.ee: only links.
  - 6 web searches: only business directories.
- **Blocked:**
  - Facebook: login wall (HTTP 400).
  - Instagram: the pages load without any image when fetched outside a browser.
  - Blue Book: 403.
  - TikTok: video only.
  - None of these was worked around.
- **Found:** 36 candidate files. 24 were kept as usable, 5 were copies of photos already on the site, and 7 were skipped (tiny thumbnails, workers as the subject, a car).
- **Kept:** 26 picks were curated. 25 went into the library, which grew from 160 to 185, then to 179 after 6 duplicate entries were merged. One pick (the Trifold sales floor) was dropped because Real-ESRGAN invented detail on it.
- **Placed:** only 8 of the new photos are on pages today.
- Research notes: `V:\NMBOCWebsite\docs\research\photos-q3.md`

## Repeats, before and after (0220ccb against HEAD, all 100 pages)
- Distinct photos on pages: 145 -> 144. Part of the drop is because R2 merged 5 photos that had been on the site twice under different names.
- Photo slots on pages: 509 -> 528.
- Share held by the 40 most repeated photos: 53.8% -> 53.0%. The 12 most repeated held 131 slots before and 134 after.
- Most repeated photo: Sunnyside p5-3, still on 17 pages. Howell p3-1 is still on 15 and Parsippany p4-1 on 12. 11 of the top 12 have the same count.
- Worse:
  - Homegoods Brick p5-1 went from 7 to 10 pages. Partly this is the merge: the same picture was already shown under a second name.
  - Somers Point p1-1 went from 4 to 6 pages.
- Better: 18 pages changed their photo set. The 4 state pages no longer show a photo twice (15 repeats -> 0), and careers and facility-maintenance no longer do either (6 -> 0 each).
- **Why repeats did not fall:** every job card shows the job's single cover photo. Three attempts to rotate those photos (PS1, PS3, R3) were reverted because their targets could not be met. Most jobs have only 1 or 2 alternate photos, and each alternate is heavier than its cover.
- **Services menu:** the 4 thumbnails stay as fixed labels. They load only when the menu opens, and they overlap with page bodies on only 1 to 3 pages. The one change is the maintenance thumbnail, now `maint-facade-lift`, a real maintenance photo. The old one showed a build-out job, and that photo was retired in R2.

## Enhancement
- **Photos enhanced with Real-ESRGAN and kept: 0.** Every attempt failed the faithfulness check:
  - PE1, 6 photos: it invented letters on signs and on window reflections, and the slab photo got heavier.
  - PE2, 9 photos: ceiling tiles, asphalt and stone came out flat and plastic-looking.
  - Trifold sales floor: it drew a grid and box edges that are not in the photo.
  - Yardbird: it reshaped the logo and added crisp mortar lines, so it ships at its own 480 px instead.
- **How faithfulness was checked:**
  - side-by-side sheets at 100% and 200% of the original, a plain resize and the Real-ESRGAN version;
  - letter-by-letter checks on every sign;
  - a texture ratio, to tell real detail from added detail.
- **Fixed without AI:**
  - Camera and phone stamps cropped off 12 photos (6 in Somers Point, 6 elsewhere).
  - Passers-by cropped out of the Sunnyside head photo.
  - 2 older AI-enlarged photos (`maint-cabinet-repair` and the wall-finish photo) rebuilt from their originals with a plain resize, because Real-ESRGAN had made the skin look waxy. The AI-enlarged count went from 29 to 27.
- **Dropped as too far gone, or against the photo rules:**
  - The Barnes & Noble news picture: blocky. That post is now text only.
  - The 9/11 recap news picture: faces, plus halos left by the enlargement. That post is also text only.
  - The Trifold sales-floor photo.
  - 12 blurred job photos stay only in their own job galleries.

## Items
**Kept:**
- **PE3 (31f1634):** the phone stamp is off 6 Somers Point photos, which are 116,826 B lighter in total. The Barnes & Noble post is text only.
- **PA1 (a729212):** 15 non-job photos added to the library (160 -> 175).
- **PA2 (0ad9e43):** 10 new job and brand photos. The Ocean City head image is lighter (62.3 -> 53.6 KB).
- **PS2 (2ee02af):** the state pages no longer show a photo twice (15 -> 0). Image weight per page went down on all 4 states, for example New Jersey 610 -> 405 KiB on phones.
- **PT1 (1d665df):** 0 alt texts now name the wrong brand, town or subject. 8 Ocean City alt texts and their captions were corrected.
- **R1 (3bdcb7f):** 0 of 6 stamps left and 0 passer-by heads. Image bytes 3,674,910 -> 3,034,700 B. The careers first-screen image is 120,296 -> 93,950 B.
- **R2 (679b7e8):** each photo now has one name (185 -> 179 entries). Careers and facility-maintenance no longer show a photo twice (6 -> 0 each). The facility first-screen image is 202,766 -> 151,724 B.

**Reverted:**
- **PE1:** Real-ESRGAN invented letters. The small-photo count stayed at 11 against a target of 5, and the slab photo got heavier (L159).
- **PE2:** 3 of 9 photos lost their real texture, and the targets for weight, grain and blockiness were missed (L184).
- **PS1:** card rotation met 1 of 6 targets, and it put a photo the curators had rejected for a face onto the New Jersey page (L334).
- **PS3:** photos on 8+ pages stayed at 10 (target 5). Commercial-construction got 82 KB heavier on phones. The patch is saved in `V:\NMBOCWebsite\.work\q3\PS3\ps3-attempt1.patch` (L397).
- **R3:** a solver proved the cap on repeats cannot be met under the current rules (L549).

## Speed
No worse. Measured on 8 pages: 6 on a phone screen (390 px, 3 runs) and 2 on a laptop screen (1366 px, 2 runs), before and after alternated.
- The largest first-screen element is the same on every page, and its load time is within run-to-run spread.
- Total KB and image KB are the same or lower everywhere. News went 497 -> 462 KB, and the Ross brand page 469 -> 442 KB.
- Requests are identical. Layout shift is 0 on phones and under 0.02 on laptops.

**Checks:** build OK, tests 468/468, contrast 0 fails, structured data OK, accessibility all ok, 0 of 100 pages scroll sideways.

**Kit page check:** 99 of 100 pages pass. Facility-maintenance fails the keyboard check: 2 links inside a closed FAQ answer can't be reached with Tab. It fails the same way on 0220ccb, so it was there before Q3 and is not an image issue.

## Questions for you
1. **Instagram and Facebook:** may an agent browse NMBOC's public photos in your own signed-in Chrome, view only? About 200 older project posts there are the largest untouched pool of NMBOC's own photos.
2. **Ocean City:** is the job finished, and may the site name the restaurant (Landmark Cafe)?
3. **Maintenance:** does NMBOC publish any maintenance job photos anywhere you know of? The maintenance pages reuse 9 photos across about 30 slots.
4. **Sharper split heroes on wide screens:**
   - Option A: send the bigger file. The New Jersey head goes from 26.5 to 77 KB.
   - Option B: a portrait crop made for that frame, in its own round.
   - Or leave them as they are.
5. **Repeats:** to bring repeats down, one rule has to loosen. You can allow 5 photos per job in the rotation, or let Brick p5-1 be on up to 12 pages, or accept 15% more image bytes. Or you can tell me to wait for more photos (question 1).

## Dropped (16 items)
- Swapping the Services menu thumbnails.
- Upscaling 3 photos whose own pixels already cover their size.
- Images wider than 1600 px for the first-screen photos.
- Picks 8, 12 and 16 in the slots planned for them.
- A heavier Pennsylvania head photo.
- A size cap on the dy2 news picture.
- Re-fetching the "85 nmboc.com photos": all 94 gallery files were already on disk and judged.
- AI fixes for the blurred job photos.
- Removing grain from 7 photos where the grain is real texture.
- A separate final-check item.
- The team-field-measure face issue: he is not identifiable.
- The job-page hero also appearing in its gallery: kept on purpose, because the gallery is the full phase record.
- Larger split-hero and brand-tile files: moved to question 4.
- Deleting 201 webp files no page links to: deferred to a later cleanup.

## Loop checks
372 rows in the loop log, L1 to L556. Some numbers were skipped because the log is append-only.

## Worth a look
**Side-by-side sheets:**
- `V:\NMBOCWebsite\.work\q3\R1\sidebyside-deupscale-100pct.jpg`: the waxy AI-enlarged photo next to the plain rebuild from the original.
- `V:\NMBOCWebsite\.work\q3\PE3\sidebyside-corner-100pct.jpg`: the phone stamp cropped off, with nothing filled in.
- `V:\NMBOCWebsite\.work\q3\PA2\sbs-build-sales-floor-fixtures.jpg`: why Real-ESRGAN was rejected, because it invents edges.

**Page shots:**
- `V:\NMBOCWebsite\.work\q3\PS2\shots-a2\new-jersey-head-390-light-after.png`, with `-before.png` beside it.
- `V:\NMBOCWebsite\.work\q3\R2\pair-facility-1280-light.jpg`
- `V:\NMBOCWebsite\.work\q3\R1\shots\after-careers-head-1280-light.png`, with `before-careers-head-1280-light.png` beside it.

**Housekeeping:** `HANDOFF.md`, `docs/research/photos-q3.md` and `docs/review/q3/` are not committed. 21 built pages show as modified in git status, but only their line endings differ.

I wrote this from the review files and the loop log. I did not re-measure anything, and I did not open the sheets or shots myself.
