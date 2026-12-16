# Q4 report: one photo viewer everywhere

**Branch** desktop-3d, local only, nothing pushed. **Commits** 505aeed (V1), 924cf2d (V2) and 7c125f0 (the D28 decision record, added when I closed the round). All three are by Alex Mishtuk with no AI lines.

## What opening a photo does now, and before
- **Before:** the viewer opened on the photo's job. Each step redrew a "More from this job" strip, which caused 12 to 448 page changes per pass through the set. A "Related work" row could switch to a different job, changing the heading, the set and the count. The "3 of 7" counter was there but hidden from view. The photo box changed width by up to 333 px between portrait and landscape photos. On the Projects page, a tile in its hover cycle opened its own photo, not the one on screen.
- **Now:** the clicked photo shows large. Previous and next (buttons, arrow keys, Home/End, swipe) step through a fixed set and wrap from the last photo to the first. A visible "3 of 7" sits at the right end of the caption row. While stepping, the heading, the set, the dialog and the photo box stay the same: 0 page changes and 0 px movement.
- **Which photos are in the set:** the photo's whole job, in phase order. A photo with no job steps through the group it was clicked in. A lone photo shows alone, with no arrows and no counter.

## Where it works (every trigger)
- Slideshow slides (click, or Enter on the slideshow) on 36 pages
- Job-page photo buttons (17 pages) and brand-page photo buttons (8 pages)
- Projects "All photos" tiles: after hovering, the tile now opens the photo on screen
- Tour side panel
- National accounts and where-we-build slideshows
- Brand dialog "View photo(s)": the viewer opens over the dialog and steps through that card's photos. Esc closes only the viewer and focus goes back to "View photos".
- **No viewer, unchanged:** job cards and "pb-card" slideshows stay links (Enter no longer opens the viewer on them). News photos, logo tiles and 3D model stills (model-*) open nothing.

## What was removed
- The "More from this job" strip, the "Related work" row and the "{n} photos from this job" line
- Their code, tests and CSS, including the wide-screen two-column layout
- This replaces the r9 H12 / R20 rulings, now recorded as D28 in DECISIONS.md
- The COPY.md viewer line was updated to match

## Jury rulings (5 lenses, all A, no tiebreak needed)
- **Q1:** arrows always shown; the last photo wraps to the first.
- **Q2:** "3 of 7" at the right end of the caption row.
- **Q3:** the viewer stacks over the brand dialog; Close returns to "View photos".
- **Q4:** the sub line is dropped.
- **Q5:** a lone photo shows the photo, heading and caption only.
- **Q6:** photos with no job get the fixed heading "Photos from NMBOC job sites".
- **Q7:** job cards stay links, and Enter no longer opens them in the viewer.
- **Q8:** the set is the photo's whole job.

## Probe results (25 trigger setups at 1280 and 390 wide = 50 runs)
- **Before (c22f8f5):** 0 of 26 runs that open several photos passed.
- **After:**
  - Light: 50/50 pass
  - Dark: 50/50 pass
  - Reduced motion: 50/50 pass
  - Browser errors: 0
- **Keyboard only** passes: Tab, Enter, the arrows, Home/End, wrap, Esc, and focus going back to where it was. It was run in light, and in dark with reduced motion.
- **Other checks:**
  - Tests: 475/475 pass.
  - Rebuild: 100 pages.
  - Kit check-site: 99/100 pages pass.
  - Contrast: 0 failures.
  - Accessibility: 84 ok.
  - JSON-LD: passes.
  - No page scrolls sideways.

## Speed
- **viewer.js + viewer-core.js:** 19,684 -> 17,008 B.
- **site.css:** 148,613 -> 147,132 B. The viewer's own CSS went 3,655 -> 2,262 B.
- **First-load JS across all 100 pages:** 79,165 B less (gzip) in total. No page got heavier. Home is 800 B lighter.
- **Load time (LCP, slow-phone test):** the same within noise on Home, Projects, a job page and Tour. Each page is 1 KB lighter. Layout shift (CLS) is 0.

## Kept, reverted, dropped
- **Kept V1** (505aeed): the viewer itself (fixed set, visible counter, fixed box, strips deleted).
- **Kept V2** (924cf2d): the brand dialog's "View photo(s)" now steps through that card's own photos (+9 B).
- **Reverted:** none.
- **Dropped:**
  - V3: there is no other kind of photo preview.
  - Preloading the next photo: allowed, but not asked for.
  - Making the mini-slideshow in the brand dialog card clickable: "View photos" already opens the viewer.
  - Separate probes for touch hover and for each Projects filter: they use the same code as the probes that passed.
  - Making pb-card photos open the viewer: wider than the brief (jury Q7).

## Loop checks
Rows L1 to L95 in docs/review/q4/loops.md, 61 rows. The numbers have gaps: L11-24, L34-38, L46-47, L52-57, L64-67 and L80-83 were never written. L95 is the D28 record added at close.

## Owner screenshots (V:\NMBOCWebsite\.work\q4\owner\)
- 1-home-1280-light-step1.png, 2-home-1280-light-last-step.png
- 3-projects-390-dark-step1.png, 4-projects-390-dark-step2.png
- 5-tour-1280-viewer.png
- 6-brand-dialog-1280.png, 7-brand-viewer-1280-over-dialog.png, 8-brand-viewer-1280-next.png
- Measurements are in owner.json. The box is identical across steps: 1212.8 x 777.1 at 1280 wide, 358 x 721.1 at 390 wide.

## For the owner
- **Home slideshows on phones:** they are hidden at 390 wide, so there is nothing to tap there. Changing that means changing which photos the page shows, which was outside Q4. Your call.
- **facility-maintenance.html:** fails the kit keyboard check at 390 and 1280. Two links inside closed FAQ answers are counted as never reached. It fails the same way on c22f8f5, so Q4 did not cause it. It needs a separate fix in the checker or the FAQ markup.
- **tour.html at 390 with 200% text:** the "Ongoing care, 24/7" text is clipped and wider than the screen, but the page does not scroll sideways. The viewer did not cause it.
- **Browsers:** tested in Chrome only. Not tested on Safari, Firefox or a real touch device.

## Files to save with the close commit
- **Uncommitted:**
  - docs/review/q4/ (survey.md, plan.md, final.md, loops.md, and this report once it is saved)
  - the HANDOFF.md edit: its Q4 line still says RUNNING and needs changing to DONE
- **Built files:** demo/public brands, projects, news and sitemap.xml show as changed, but only line endings and the sitemap lastmod lines differ. Leave them out of the close commit.

I did not re-run the probes or the speed tests; the numbers above come from final.md and the loop log. My only change was adding the D28 entry to DECISIONS.md, which the plan asked for at the gate and which was missing.
