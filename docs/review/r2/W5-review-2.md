# W5 review 2 (fix 1 + part B: About, Careers, Projects), art director

Commit b850c2b. True-390 / 1024 / 1280, light and dark, via `node demo/tools/qa/shots.mjs "" about,careers,proj ...`; scaled copies in `.work/shots/adw5r2/`.
Probe: no horizontal scroll at any width, no `The ...` headings. Small targets are only the footer "News" link (43x48) and the honeypot, both fine.
Page height at 1280 / 1024 / 390: About 6175 / 8303 / 8732, Careers 4521 / 5639 / 7023, Projects 4532 / 5590 / 6671.
CDP checks: sticky aside scrolled at 1280x900, 1024x768 and 1280x720. "See every job" was clicked on Home at 1280 and 390. Every Projects filter was clicked.
check-site run on `/about.html /careers.html /projects.html /features.html /` together: **exit 1** (see Blocker 1).

## Verdict: FIX

About now reads as a visual page, not a wall of words. The statement sits beside a finished-store loop. The stand-in frames are clearly placeholders: initials, "Photo to come", no faces. The logo wall comes next, then "Retail we serve" as large numbered display type, which answers the owner's "nicer font" request well. Safety has three dashed cards with no numbers, badges or logos, and the map, HQ photo and Where we build table follow. Careers opens on a person at work at 390 and 1024. The aside's "Before you apply" panel fixes the "sliding photo". Projects filters are now clearly different: Ground-up shows only phase 1-2 site photos, Build-outs shows interiors, and All leads with finished stores. The `#job-log` anchor lands cleanly: the section top sits at 96px under a 73px header at 1280 (65px at 390). Old `?type=completed` falls back to All. Every copy-r2 string checked is verbatim (sections 4, 5, 6, 7, 10).
Problems:
- One gate failure: two pages share a heading.
- At 1024 the leadership stand-ins take up about 2,400px.
- The Careers top image collapses to a thin strip at 1100+.
- The sticky aside overflows on short laptop screens.
- Maintenance photos are wrongly tagged "In progress".
- Uneven gaps in the 390 team cards.

## Part A (fix 1) items
| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Chips on a grid | Done | `site.css:472-475`: 2 cols, 3 at >=820, flex + wrap, tel nowrap undone |
| 2 | No empty news panels on phones | Done | `site.css:1092` `.nc-media:has(.nc-ph)` hidden <820 |
| 3 | Work column hidden when uniform | Done | Home table `class="joblog no-work"`, `site.css:1103`; Projects keeps Work (Ocean City "Interior fit-out") |
| 4 | Footer News link | Done | visible in the footer at 1280 and 390 |
| 5 | "Restaurant" for Ocean City | Done | Projects Job log row "Restaurant · Ocean City, NJ" |
| 6 | Lake Grove Open, Mar 2026 | Done | Job log row "Mar 2026 · Ross · Lake Grove, NY · Open" |

## Deviation rulings (part B)
1. Filter by photo category, not job `kind`: **accept**. Only 1 of 13 jobs has a `kind`, and the result is what the owner asked for: Ground-up and Completed are no longer the same thing. See fix 5 for a tag bug.
2. Job log after the grid: **accept**. A fixed anchor needs a fixed place.
3. "To confirm with NMBOC" as a styled `<p>`: **accept**.
4. Where we build table under the map and photo row: **accept**.
5. One mark tile per ~8rem: **accept**.
6. Horizontal team card below 640: **accept, and extend it to <820** (fix 2).
7. Frame mark as a `<span data-frame>`, `.status` spans: **accept**.
8. 1:1 aside frame on windows <=820px tall: **superseded by fix 4**. Its condition fails at 1280x720 and is not enough there.
9. No shared current photo without a new rule: **accept**. Loops only advance on screen (`slides.js:17`, threshold .5). The top image and the aside are never both on screen at 1280x900, 1024x768 or 390. The bank pairs never match while in phase.
10. Soft 720px first slide at 820-1099: **accept** (owner photo needed). See fix 6 for its crop.
11. SSN note in both the form and the aside: **accept**. The aside panel is the copy-r2 text, and the form note sits at the field.
12. Recent work naming: **accept**.

## Fixes

1. **Blocker: duplicate h2 "Job log" on `/` and `/projects.html`.** check-site fails: `/  duplicate heading: "job log" also on /projects.html`. The builder's batches kept `/` and `/projects.html` apart, so the check never saw both. Projects keeps "Job log" because it shows the whole log. In `demo/src/pages/index.html:79`, change the h2 text to **"Latest jobs"** (keep `id="joblog-h"`). Rebuild, then run check-site with `/` and `/projects.html` **in the same run**, and add `/news.html`.
2. **Should: leadership stand-ins at 640-1099.** At 1024 the 2-col grid makes each blank frame about 375x470px. That is roughly 2,400px of placeholders, the stretch where About feels empty again. In `demo/public/css/site.css`:
   - Line 1131: change `min-width: 1100px` to `min-width: 820px` (4 cols from 820).
   - Line 1139: change the media query to `@media (max-width: 819px)`. The small frame beside the text then also applies in the 2-col 640-819 range.

   Re-shoot About at 1024 and 700. Expected: 4 cols at 1024, and 2 cols of horizontal cards at 700.
3. **Should: uneven gaps in horizontal team cards** (390, `.work/shots/adw5r2/about-team-390.jpg`). The 130px frame spans 3 auto rows. When the text is shorter than the frame (McCabe, Kornsey, McQuiggan), the extra height spreads into the rows. The gap from name to title grows from 8 to 15px and the line floats. In the same (now <820) block:
   - Add `grid-template-rows: auto auto auto 1fr;` to `.team li` at line 1140.
   - Change line 1141 to `grid-row: 1 / -1`.
4. **Should: the sticky aside is taller than short viewports.**
   - At 1280x720 the aside is 662px, stuck at top 96, so its bottom sits at 758 and the last ~40px of "Before you apply" are cut off for the whole scroll.
   - A 1366x768 laptop (about 657px of viewport) is worse.
   - The aside sticks and stops cleanly at the grid end at every size tested. Only its height is wrong.

   In `site.css`, replace line 1178 (the `max-height: 820px` 1:1 rule) with `@media (min-width: 820px) { .apply-aside .frame { max-height: calc(100svh - 72px - 2 * var(--s-4) - 14rem); min-height: 12rem; } }`. `.frame img` is already `object-fit: cover`. Verify with a CDP probe: scroll to the middle of `.apply-grid` and assert `aside.getBoundingClientRect().bottom <= innerHeight` at 1280x900, 1280x720, 1366x657 and 1024x768.
5. **Should: maintenance photos carry "In progress".** All 7 maintenance cards are tagged "In progress" because their phase is 7. Repairs are not a job stage, and the builder's own note says maintenance gets no tag. In `demo/tools/fill-photos.mjs:114`, change `ph >= 1` to `ph >= 1 && ph <= 5`. Combined with fix 8, the line becomes `const stage = !job && e.category === 'completed' ? '' : e.category === 'completed' || ph === 6 ? 'Finished' : ph >= 1 && ph <= 5 ? 'In progress' : '';`. Add one assertion to `tests/fill-photos.test.mjs`: a maintenance photo with phase 7 renders no `.st`.
6. **Should: the Careers top image is a thin strip at 1100+.** The `21 / 9` rule at `site.css:1173` (min-width 820) comes after the `4 / 3` rule at `:1019` and overrides it. At 1280 the "welcoming" image is about 470x200, with the worker's head cut off. Change line 1173 to `@media (min-width: 820px) and (max-width: 1099px) { ... }`. Re-shoot Careers at 1280: the photo should be 4:3, spanning h1 to ledger.
7. **Nice: "Photo to come" crowds the small frame at 390.** The mono caption runs nearly edge to edge and over the bottom mark tile. Add to `.team .tm-cap` in the <820 block: `inset-inline: 2px; background: var(--bg2); padding: 1px 2px;`.
8. **Nice: "FINISHED / Finished store" repeats on loose completed photos** (Projects, 8 of the first 16 cards). In `fill-photos.mjs:114`, give no tag when the card has no `job` (the destructured `job` in `list.map`) and its category is `completed`, because the caption already says it. The line is given in fix 5. Keep the tag on job cards.
