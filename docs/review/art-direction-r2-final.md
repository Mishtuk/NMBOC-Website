# Art direction, refine round 2, final review (Loop 20, round 2 close-out)

Review only, nothing fixed. Bar: owner requests r2 (verbatim), kit `standards/` + `process/strict-review.md`, competitors
r2 ($5,000 flagship tier; the 3D model is the site).

Shots: `.work/shots/qa/` (`shots.mjs`, true 390 via CDP) for Home, Tour, Retail build-outs, Projects, About, Careers,
News at 1280-light, 390-light, 1280-dark, 390-dark, 1600-light; `.work/shots/adfinalr2/` for a job page
(Burlington, Columbia, MD) and a brand page (HomeGoods) in the same five modes (`.work/adfinal-shots.mjs`), plus
slideshow crop contact sheets `crops-{home,careers,about}-{1280,390}.jpg` (`.work/adfinal-crops.mjs`: every slide of every
visible slideshow rendered at its real frame size with its own focal point). y below is page y in CSS px.

Floor (probe, 45 loads): no horizontal scroll at 390/1280/1600; console clean; no h1-h3 starting with "The"; no target
under 44 px except the form honeypot (hidden on purpose). Alt text read on every Home/Careers/About slide (static and
job-photo banks via `photos.json`): plain, literal, no "image of", no keyword stuffing; two wording slips in N2.

## Scores

| Lens | Score | Why |
|---|---|---|
| Look | 4.8 | Home first view (HQ model in the stage, copy card, phase strip) reads flagship in light and dark at 1280/1600; dark is near-black, no purple. About stand-ins are now clean, brand page is the best of the generated pages. Held back by the About portrait slideshow cutting brand names, and the footer Pages column wrapping. |
| Design | 4.7 | One left edge on Tour at 1600, compact service pages, job pages one section. Still: job pages stack 1-photo phases in a quarter-width column (lots of empty right side), Home news row is lopsided (two short text cards beside one tall photo card). |
| Code quality (as seen) | 4.8 | Tokens only, per-building `fitTilt`, focal points from data, reduced motion respected, CSS comments trace each rule to a review item. |
| Function | 4.9 | Theme button, filters, drop-down, menu dialog (News now in it), building switch, slideshows (loop vs hover) all work; no broken anchors after L19. |
| **Overall** | **4.8** | No Blockers. Five Shoulds, all small and data/CSS-level, take it to 4.9+. |

## Review-3 items (12)

| # | Item | Status | Seen |
|---|---|---|---|
| S1 | Home 390: HQ in first screen | Done, well | home-390-light-0: `.looking` gone; HQ roof + lot fill the 4:5 frame under the phase strip; Anchor/Strip/Pad untouched. |
| S2 | Job pages: one photo section, no keyword headings | Done (with a reasoned deviation) | job-1280-light-0: one section, phase `h3.label`s, no tinted bands; h2s keep the job name for uniqueness (check-site), acceptable. Layout still sparse when phases have 1 photo: see F5. |
| S3 | Tour 1600 one left edge | Done, well | tour-1600-light-0: head, stage panel and "Seven phases" share x 154; stage + panel stay wide. |
| S4 | About leadership stand-ins | Done, well | about-1280-light-0: one small mark at the top, initials carry the tile; reads calm in light and dark. |
| S5 | Home news logo plates | Done | home-1280-light-2: no logo plates. New side effect (lopsided row): F4. |
| S6 | Footer + crumb targets >= 44 | Done | probe: 0 small targets. |
| S7 | One person three times | Done, well | Home teaser opens on slatwall, "Looking for work" ends on team-field-measure; Careers head keeps it. |
| N1 | News compactness | Done | news-1280: rows ~49 px, month groups read cleanly. |
| N2 | Tour models grid 6 across | Done (half) | 2 rows at >=1200; the brand label was skipped (no brand in client `jobs.json`): carried as F2. |
| N3 | Logo wall 9 across | Done, well | 3 full rows, no orphan, Home and About match. |
| N4 | News in phone menu | Done | menu dialog list. |
| N5 | Footer Pages in 2 columns | Done, but regressed item 10 | home-1280/1600 footer: "Retail build-outs", "Retail construction", "Facility maintenance", "National accounts", "Request service" each break over two lines: F1. |

## Remaining fixes

No Blockers.

### Should

1. **F1 Footer Pages links break mid-phrase (owner item 10), every page, 1100 px and up.** home-1280-light-3 y ~5950;
   home-1600-light-4. The Pages column is 1fr of 4.6fr, so its two inner columns are ~95-105 px.
   Fix: `demo/public/css/site.css:309` `.foot-grid` at >=1100 -> `grid-template-columns: 1.3fr 1.8fr .9fr 1fr;` and in
   the rule at `site.css:1188` add `.foot nav[aria-label="Footer: pages"] .flist a { white-space: nowrap; }`.
   Re-shoot 1100, 1280, 1600 footer; check the "More" and "Follow us" columns still fit "About this concept" /
   "TikTok and job links" on one line.

2. **F2 Job photos are captioned by building type, not brand (owner item 23).** Home phase panel and Tour panel say
   "Anchor store, Bridgeville PA" under a Sierra storefront; Projects cards say "FINISHED / Bridgeville PA"; Tour models
   grid "Bridgeville, PA, job 2". The brand name is already in `public/data/joblog.json` rows (`id`, `client`, `name`).
   Fix: `demo/tools/jobs-build.mjs:121`, before writing, join each job to its joblog row by `id` and add
   `client` (e.g. "Sierra"); then `demo/public/js/viewer-core.js` `jobLine(j)` returns
   `` `${j.client}, ${j.town}` `` when `j.client` is set (falls back to today's text). Covers Home, Tour, Projects and the
   models grid in one place. If re-running jobs-build is heavy, add the field with a one-off node script over
   `public/data/jobs.json` and make jobs-build carry it next time.

3. **F3 About hero slideshow (4:5 portrait) cuts brand names.** crops-about-1280: "urlington", "RADER JOE'S". At 4:5 a
   4:3 photo shows 60 % of its width; with `object-position: x%` the window starts at 0.4 x focal.
   Fix in `demo/data/media.json`: `comp-burlington` focal `x: 0.1` (window 0.04-0.64 holds the whole sign);
   `comp-trader-joes` focal `x: 0.3` (window 0.12-0.72). 4:3 frames (Home, Tour) do not crop sideways, so they do not
   change; Projects 1:1 cards keep the whole sign too. Rebuild, re-run the crop sheet.

4. **F4 Home news row is lopsided at 820 px and up.** home-1280-light-2 y ~4560-4900: two ~95 px text cards beside a
   ~270 px photo card, ~180 px of blank under them, "All news" floats far below.
   Fix `demo/public/css/site.css:1089`: in the >=820 rule use
   `.news-cards { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); } .nc:has(.nc-ph) { grid-column: 1; } .nc:not(:has(.nc-ph)) { grid-column: 2; grid-row: span 3; }`
   (text posts stack on the left, the photo post sits large on the right). With 3 text posts it still reads as a
   list; with 2 photo posts they stack on the right.

5. **F5 Job pages: 1-photo phases sit alone in a quarter-width column.** job-1280-light-0 y 600-870: Phase 2 and Phase 3
   each one 160 px photo with ~75 % blank to the right; job page 1280 still ~3,400 px.
   Fix `demo/tools/seo-pages.mjs:158-161`: wrap each group in
   `<div class="sp-phase sp-n${Math.min(list.length, 4)}">...</div>` and the groups in `<div class="sp-phases">`.
   `demo/public/css/seo-pages.css`: `@media (min-width: 820px) { .sp-phases { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--s-4) var(--s-3); } .sp-n2 { grid-column: span 2; } .sp-n3 { grid-column: span 3; } .sp-n4 { grid-column: span 4; } .sp-phase .sp-grid { grid-template-columns: repeat(var(--c, 1), minmax(0, 1fr)); } .sp-n2 .sp-grid { --c: 2; } .sp-n3 .sp-grid { --c: 3; } .sp-n4 .sp-grid { --c: 4; } }`
   and drop `.sp-grid + h3` margin inside `.sp-phases` (the grid gap spaces them). Phases 2 and 3 then sit side by
   side. Run check-site on 3 job pages (200 % text: labels must still wrap).

### Nice

1. **N1 Careers head at 390 crops above the face.** careers-390-light-0: hard hat cut at the top of the 1.6:1 frame.
   `demo/data/media.json` `team-field-measure` focal `y: 0.35` -> `0.1` (desktop frame keeps the same subject).
2. **N2 Alt wording.** `media.json`: `team-field-measure` "...hard hat and hi-vis vest measuring..." -> "Field worker in a
   hard hat and safety harness marking a metal track" (it is a hi-vis shirt and harness); `comp-mod-pizza` "Completed
   Mod Pizza building with a snowy edge" -> "Completed MOD Pizza restaurant with snow along the walk".
3. **N3 Projects Sierra cover cuts the "S".** proj-1280-light-0 card 1. `media.json` `job-anchor-bridgeville-pa-p6-1`
   focal `x: 0.2` (if that is the cover; else the first p6 photo of that job).
4. **N4 About leadership height (item 9).** `site.css:1135` `.tm-frame` at >=820 `aspect-ratio: 1` (saves ~170 px; initials
   still centred).

## Not findings (checked)
Theme button at 1100-1360 px overlaps the last ~24 px of right-aligned links (News "See the post") only while that row
passes the bottom-right corner; it is the owner's specified spot, the footer legal line already clears it, no change.
Phone action bar sits mid-image in full-page captures only (capture artefact). Brand page (logo tile, visit link, stats,
grouped photos) is on-system in light and dark. Slideshow crops on Home and Careers keep the subject in every slide at
1280 and 390 (crop sheets). Alt texts on job-photo banks come from `photos.json` and are specific.

## Carried (owner only, `docs/review/r2/close-out.md`)
Header logo small line (asset); 200 % text phase strip; larger originals for cons-demo-wall / team-field-measure;
W6 Nice items.

## Would more refinement loops still visibly improve this site?

Yes, but only a little and in a narrow band: one fix loop for F1-F5 is visible (footer, brand names on job photos,
About crops, Home news row, job page layout) and lifts it to ~4.9; after that, loops on the hand-built pages (Home,
Tour, services, About, Careers) would be churn, they are at the bar. The remaining visible gains are not refinement
but content: real leadership photos, larger originals for the two thin photos, a wordmark header asset, real 3D
models per project, and more job photos so job and brand pages fill out. Those need the owner or NMBOC material, not
more review loops.
