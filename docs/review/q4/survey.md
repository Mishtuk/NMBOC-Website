# Q4 survey: photo previews on c22f8f5 (surveyor)

Owner brief: clicking a photo preview should give one consistent, fixed-set viewer that only steps through, with nothing else switching.
Full table: `.work/q4/inventory.md` (private, not committed). Tools: `.work/q4/sweep.mjs`, `.work/q4/probe.mjs`, `.work/q4/before-shots.mjs`.

## Where a visitor can click a photo (100 pages swept at 1280, then clicked in Chrome)
| Trigger | Pages | Opens today | Set today |
|---|---|---|---|
| Slideshow slide (click) or Enter on `.slides-vp` | 36 (Home, About, Careers, 3 service pages, National accounts, Retail build-outs, Tour, 3 where-we-build, 8 brands, 16 jobs) | viewer | the photo's whole JOB (2-slide show -> 3 photos, 5-slide -> 14), a no-job photo opens alone |
| Job-page phase photo button `button.photo-open` | 17 job pages (93) | viewer | the job |
| Brand-page photo button | 8 (85) | viewer | that photo's job (size differs per button) |
| Projects "All photos" tile `a.thumb` | projects (167) | viewer (plain .webp if data fails) | the job; on hover-cycle the tile's own photo opens, not the one on screen |
| Brand dialog "View photo(s)" button (opened from a logo tile) | index, national-accounts, 8 brands | viewer over the brand dialog | the job of the card's first photo |
| Tour side-panel slideshow | tour | viewer | the job of the slide shown |
| "pb-card" slideshow (stretched link) | retail-build-outs (3), national-accounts | mouse: job page link; Enter: viewer | Enter: the job |
| Projects job card, related job cards | projects 17, jobs 51, where-we-build 17 | job page link (no viewer) | n/a |
| Logo tile | index, national-accounts, 8 brands | brand dialog (not a photo viewer) | n/a |
| 3D model stills (`model-*`), 55 news posts + news.html, features, privacy, request pages, 404 | 62+ | nothing | n/a |

Home slideshows are `display:none` at 390 (nothing to click on a phone).

## Baseline probe (c22f8f5): 50 runs = 25 trigger setups x 1280 and 390
- 26 runs open a multi-photo viewer (14 trigger kinds): 0 pass. Every one fails "no other mutation" (More from this job is rebuilt on each step: 12 to 448 mutations per cycle); 2 (Projects tile after hover, both widths) also open another photo than the one on screen.
- 13 runs open a lone photo (N=1, no arrows, nothing to step): pass.
- 8 runs expected "no viewer" (Projects job card, pb-card click, news post photo, model still; both widths): pass.
- 3 runs: Home at 390, nothing visible to click.
- Passing parts: opened photo is the clicked one (24 of 26), N never changes while stepping, heading and sub never change, dialog and stage boxes stay within 1 px (max delta 0), focus stays in the dialog, Esc closes, focus returns to the trigger, arrow keys and swipe (390) step correctly and wrap.
- Not passing the brief: "More from this job" repaints (26/26); a Related work click swaps heading, set and N (26/26); the set is the job and not the clicked group; the "3 of 7" counter is visually hidden (`.vh`) in all 26; the img box inside the fixed stage changes width by up to 333 px (portrait/landscape); mouse and Enter disagree on pb-cards.
- Shots: `.work/q4/probe/shots/` (step 1 and step N per run), `.work/q4/before/` (job, lone and home viewer at 1280 and 390, light and dark; the viewer dialog is dark-themed in both).
- Re-run: `cd demo && node ../.work/q4/probe.mjs <label> [id,id|all] [1280|390]`.
- Not probed: the one-photo tour panel button (`button.photo-open`, code path exists), touch hover (no cycle on touch), per-filter Projects clicks (same click path).
