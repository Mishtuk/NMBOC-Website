# Art direction, round 2 verify loop V1 (re-check of the L20 fix, commit 9d2aeb4)

Review only, nothing fixed. Bar: `docs/review/art-direction-r2-final.md` (F1-F5, N1-N4) and the V1 checks in
`docs/review/jury-r2-more-loops.md`. Shots (scaled) in `.work/shots/v1r2/`. Measurements come from CDP probes at true
390/768/1100/1280/1600. "200 % text" was tested two ways: root `font-size: 200%`, and the browser text-size setting
(`Page.setFontSizes` standard 32 px, which also scales `em` media queries).

## Score: 4.8 / 5 (4.9 once the footer fix below lands)

All 9 items are in and look right at normal text size. One regression from L20: the footer `nowrap` adds horizontal
scroll at 200 % text on every page. The Home phase strip at 200 % text is still the known open item carried from the
close-out (it was there before L20, so it's not a regression).

## Items

| # | Item | Status | Seen |
|---|---|---|---|
| F1 | Footer Pages labels on one line | **Done at 100 %, regressed at 200 % text** | foot-1280, foot-1600: all Pages labels, "About this concept", "TikTok and job links" on one line; 390/768/1100 no wrap and no scroll (scrollWidth = viewport). At 200 % text and 1280 px, scrollWidth 1351 on every page; the overflowing element is `nav.foot-col` "Follow us", pushed out by the nowrap Pages links. |
| F2 | Brand + town on job photos (from data) | Done | Tour models grid shows 13 labels, e.g. "Sierra, Bridgeville, PA" and "Restaurant, Ocean City, NJ"; Projects cards read "Sierra · 6 photos", "Burlington · 6 photos"; `jobLine` = `client \|\| storeType`. |
| F3 | About sign crops | Done | crops-about-1280: "Burlington" and "TRADER JOE'S" whole. |
| F4 | Home news row balance | Done | home-news-1280: two text posts on the left (495 px), photo post on the right (693 px, same top). About 300 px is left under the text column; that reads as a list beside a feature, so it's acceptable. |
| F5 | Job-page phases share rows | Done | job-1280: Phase 2 and Phase 3 side by side (x 34 / 341); 390 and 768 have no overflow; at 200 % text the labels wrap ("PHASE 2 · / STRUCTURE / AND FRAMING"), with no overlap and no clipping. |
| N1 | Careers 390 crop | Done | crops-careers-390 slide 1: hard hat whole in frame. |
| N2 | Alt wording | Done | `media.json:1046` "...hard hat and safety harness marking a metal track"; `:780` "Completed MOD Pizza restaurant with snow along the walk". |
| N3 | Sierra card crop | **Not done (wrong side fixed)** | projects-1280 card 1 reads "SIERR": the "S" is whole now, but the "A" is clipped. Ruling: the builder is right, and it's visible on the lead card of Projects. See fix 2. |
| N4 | Square leadership tiles | Done | about-team-1280: `.tm-frame` 285 x 285, initials centred. |

## Open items a re-check can see
- 200 % text, job page: passes (see F5).
- 200 % text, Home phase strip at 1280 (browser text size 32 px): fails as before. The seven `.tour-step` labels overlap
  ("Site and demolition" / "Structure" run into each other) and step 07 ends at x 1369 (home-strip-text200-1280.jpg).
  This was carried in `docs/review/r2/close-out.md` (W2) and it's not an L20 regression. Fixing it means a layout change
  to the strip (for example a container query that hides `.tour-step-t` when the strip is narrow), not a one-liner, so
  it stays carried.

## Gate
- `cd demo && node --test`: 138/138, exit 0.
- check-site, 15 main pages (one run): EXIT=0 (its own 200 % text check passes; it does not catch the 1280 px browser-text case below)
- check-site, 22 generated pages (`/projects/*` 13, `/where-we-build/*` 4, `/brands/*` 5, one run): EXIT=0
- Console: no errors on the probed loads.

## Remaining fixes (exact)

1. **Footer horizontal scroll at 200 % text (L20 regression, every page).** `demo/public/css/site.css:1191`: remove
   `.foot nav[aria-label="Footer: pages"] .flist a { white-space: nowrap; }` from the `@media (min-width: 1100px)` rule
   and add it on its own line:
   `@media (min-width: 68.75em) { .foot nav[aria-label="Footer: pages"] .flist a { white-space: nowrap; } }`
   (68.75em = 1100 px at default text; with large text the query stops matching and the labels wrap again). I tested
   it in the page with styles injected: at browser text 32 px and 1280, scrollWidth went from 1351 to 1280
   (foot-1280-text200-fixed.jpg); at 16 px, 0 Pages labels wrap. Rebuild, then run check-site on `/`.
2. **Sierra "A" clipped on the Projects 1:1 card (N3).** The photo is 1440 x 817, so a 1:1 frame shows 56.7 % of its
   width. The sign runs from about x 0.20 to 0.72. `demo/data/media.json:1301` `job-anchor-bridgeville-pa-p6-1` focal
   `"x": 0.2` -> `"x": 0.4` (window 0.17-0.74 holds "S" through "A"). Rebuild so `projects.html` carries `--fx:40.0%`
   and re-shoot the Projects card at 1280 and 390. Wide frames (Home and Tour panels) show the whole width, so they
   don't change.

After both: 4.9. Nothing else is visible enough to justify another loop. Further gains need owner content.

## Lead fix (Desktop)
Both fixes applied: footer Pages rule moved to `@media (min-width: 68.75em)` (no 200% scroll); Sierra focal x 0.4 (sign reads "SIERRA" whole on the Projects card, shot .work/shots/v1fix/). node --test green.
