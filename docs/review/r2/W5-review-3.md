# W5 review 3 (fix 2), art director

Commit 21bfdaa (fix 2). Shots at true 390x844, 1024x768 and 1280x720, light and dark, are in `.work/shots/adw5r3/` (scripts `.work/adw5r3-shots.mjs` and `.work/adw5r3-aside.mjs`). They cover About leadership, Careers top and aside, Projects tags and Home "Latest jobs".
**check-site: ONE run on all 15 pages, exit 0 (PASS)**. The output is in `.work/adw5r3-check.txt`. `cd demo && node --test`: 137 pass, 0 fail. No horizontal scroll at any tested size. No console errors.

## Verdict: PASS

All 8 items landed and nothing regressed. One Nice follow-up is below (item 6). The Careers photo is no longer a strip, but it renders 16:10, not the 4:3 the review asked for. It reads well as it is, so this does not block.

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Home h2 "Latest jobs" | Done | `index.html:79`, id `joblog-h` kept. No "Job log" h2 left on `/`. check-site run with `/` and `/projects.html` together: no duplicate heading. Shot `home-latest-*`. |
| 2 | Leadership 4 cols from 820 | Done | `site.css:1131`, `:1139`. 4 cols at 1024 and 1280. The team block is now 949px at 1024, down from about 2,400px. At 390, 1 col of horizontal cards. Shot `about-team-*`. |
| 3 | Even rows in horizontal team cards | Done | `site.css:1140-1141`. The name-to-title gap is 8px on all 8 cards at 390, including McCabe, Kornsey and McQuiggan. |
| 4 | Sticky aside fits short screens | Done | `site.css:1178`. Aside bottom at mid-grid scroll is inside the viewport at every size: 672 at 1280x720, 609 at 1366x657 and 747 at 1024x768. "Before you apply" is fully visible. Shot `careers-aside-1280x720-*`. |
| 5 | Maintenance has no "In progress" | Done | `fill-photos.mjs:114`. All 7 maintenance cards have no `.st`. Test is at `fill-photos.test.mjs:203`. |
| 6 | Careers top image at 1100+ | Done, 16:10 not 4:3 | The 21/9 rule is now limited to 820-1099 (`:1173`). At 1280 the frame is 466x291, which is 16:10: the unscoped `:1172` `16 / 10` comes after the 4/3 rule in `:1019` and overrides it. The photo sits beside h1 and ledger with the head intact. Shot `careers-top-1280x720-*`. |
| 7 | "Photo to come" inset + backing | Done | `site.css:1142`. The caption sits on its own panel at 390 in light and dark and no longer runs over the mark tile. |
| 8 | No tag on loose completed photos | Done | Loose cards show only the "Finished store" caption. Job cards keep "FINISHED". Shot `proj-tags-*`. |

## New fixes

1. **Nice: make item 6 render the asked-for 4:3.** In `demo/public/css/site.css:1174`, change `@media (min-width: 1100px) { .careers .head-photo { margin-bottom: 0; } }` to `@media (min-width: 1100px) { .careers .head-photo { margin-bottom: 0; } .careers .head-photo .frame { aspect-ratio: 4 / 3; } }`. Alternatively, drop the dead `aspect-ratio: 4 / 3` from `:1019` and accept 16:10. Either is fine; this is the owner's call on height.
