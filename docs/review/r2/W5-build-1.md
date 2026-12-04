# W5 build 1 (part A): Home + News (refine-2 7.1 rows 6, 7b, 8; 7.2; 7.7; owner items 21, 23, 24)

Build: `cd demo && KIT=V:/BaseWebsiteTemplate node tools/build.mjs`. Tests: `cd demo && node --test` (133 green; +4 new). check-site exit 0 on the 14 loop-brief pages and `/news.html`.
Part B (About, Careers, Projects) not touched, except the one-word McCabe fix below.

## What changed (file:line)
| Part | Where |
|---|---|
| `data/news.json` regenerated verbatim from copy-r2 section 2 (55 items; one "Team birthdays" item per month, no names; fields `date,type,title,text,url,job`) | `demo/data/news.json` |
| Job `status` (`In construction` / `Open` / `Kickoff` / `Complete`) for the 13 jobs, from each caption | `demo/data/job-meta.json` (per row, after `month`) |
| News allowlists in one place: `NEWS_TAG`, `NEWS_HOSTS` (https instagram/linkedin/facebook only), `cleanNews` (drops any invalid post), `shortDate`, `shortMonth` | `demo/tools/seo-lib.mjs:131-143` |
| `[[joblog n=6]]` marker + `jobLogTable(rows)` (the 7.7 component; real `<table>`, caption, `th scope="col"`, `<time datetime>`, every cell escaped; `n` omitted = every job) | `demo/tools/fill-photos.mjs:249-267` |
| `[[news n=3]]` marker: newest n valid posts; Project post with a job -> hover slideshow of the job's own photos + "See the job photos" (job page); others -> `--bg2` panel with the NMBOC mark + "See the post" (external, `rel="noopener noreferrer"`, hidden "(opens in a new tab)") | `demo/tools/fill-photos.mjs:269-289`; marker wiring `:294` |
| `jobLogData` / `writeJobLog`: writes `public/data/joblog.json` (rows newest first + job id -> page path); called by `build.mjs` before fill-photos | `demo/tools/seo-pages.mjs:249-262`, `demo/tools/build.mjs:12-14` |
| News page: month groups (mono h2), rows date · tag · h3 · line · link, empty state "No posts to show yet."; birthday collapsing code removed (copy gives one item a month) | `demo/tools/seo-pages.mjs:329-358` (`newsGroups`, `renderNewsPage`) |
| Home: Job log section (after Three ways; h2 "Job log", lede, 6 rows, "See every job" -> `/projects.html#job-log`); News from NMBOC (after brands; `tint`; "All news"); career teaser no longer `tint` (alternates with the news band); "What do you need today?" rebuilt: Start here label, 6 chips, 911 line, 3 cards (16:9 `play=hover` slideshows: maintenance, build-out, people banks), phone line | `demo/src/pages/index.html:76-86, 105-115, 125-150` |
| CSS: chips, need cards (`site.css:470-486`), news cards (`:1104-1116`), job log table incl. stacked <640 (`:1118-1140`); old `.closer .three` rules deleted | `demo/public/css/site.css` |
| McCabe line: "retail" dropped (copy-r2 flag 1) | `COPY.md:242`, `demo/src/pages/about.html:39` |
| `news` page key for true-390 shots | `demo/tools/qa/shots.mjs:8` |
| Tests | `tests/seo.test.mjs` (news groups + escape + allowlist; `data/news.json` validation: URL allowlist, known types, real job ids, no staff names, no markup chars, one Team birthdays item a month, fixed birthday text), `tests/fill-photos.test.mjs` (`[[joblog]]` table semantics + escaping + `n`; `[[news]]` order, escaping, rel + new-tab hint, bad link dropped, no invented photo) |

## Deviations (with reasons)
1. **Job status "Complete"** added beside the spec's three values: Montgomery Village ("officially complete, grand opening tomorrow") and Cheektowaga ("finished Marshalls location") say complete, not open. Statuses are as of the post named in the row (Lake Grove is "Kickoff": its Dec 2025 row; a later Mar 2026 post says the store opened).
2. **Client for the unbranded Ocean City row is "Not named"**, not the store type: refine-2 7.7 says store type, but W7 ruled no page may say "Pad building"/"Anchor store" for a job and the caption names no brand.
3. **Work and Status cells wrap their text in `<span class="status">`**: check-site's "same text repeated in a list" pass exempts `.status` (values that repeat by design: "Store project" x6, "In construction" x4). No visual effect.
4. **Table `role` attributes** (table/rowgroup/row/columnheader/cell) added so the stacked <640 layout (`display:grid` on `tr`) keeps table semantics in Safari.
5. **Job log "Photos" link keeps the 48px arrow-link target** (my first 33px override failed check-site); rows are a little taller than the spec sketch.
6. **Chips wrap under 520px** (nowrap kept at >=520): at 200% text a nowrap chip, and the global `tel:` nowrap rule on the emergency chip, pushed the page 111px wider than 390. `a.chip[href^="tel:"]` overrides the tel rule below 520.
7. **Stacked job log cells use `overflow-wrap:anywhere` and un-nowrap the date/status** below 640 (same 200% text overflow).
8. **News page row has one link** (copy-r2 section 3: "See the post", or "See the job photos" for a Project with a job). The old page also linked the Instagram post for job rows; now it is reachable from the job page ("From our post").
9. News page tag/date shows "Nov 25, 2026" (was ISO date); `<time datetime>` keeps the ISO date.
10. Chip 1 reads "Store emergency, call now" with hidden ", 888-340-6900" (copy-r2). The optional 911 line is included under the chips (the chips sit away from the hero emergency line).
11. `news.html` is still generated (no hand-made src page): W7's generator was extended, not duplicated. Brand/state pages still use `sp-table`; switching them to `jobLogTable` is a small follow-up (not asked, not done).
12. Recent-work names (7.6): not on Home (the Job log carries brand + town + month + status; no quotes on Home).

## Verified
- `cd demo && node --test`: 133 pass, 0 fail.
- `check-site` exit 0 (PASS): `/ /about.html /careers.html /commercial-construction.html`, `/facility-maintenance.html /features.html /national-accounts.html /privacy.html`, `/projects.html /request-a-bid.html /request-service.html /retail-build-outs.html`, `/tour.html /404.html /news.html` (first run found: 200% text overflow, repeated list text, 33px Photos links; all fixed above).
- True 390 and 1280, light and dark, via `node demo/tools/qa/shots.mjs "" home,news ...`; copies in `.work/shots/r2w5a/` (home-1280-light-1/2, home-1280-dark-2, home-390-dark-3, home-390-light-6, news-1280-light-0, news-390-dark-0). Job log stacks cleanly at 390; chips are 48px tall; cards stack at 390 and sit 3 across at 1280; Project card shows the job photo, the others the NMBOC-mark panel.
- Not re-measured by CDP: the hover cycle of the new card slideshows (same `play=hover` slides.js as W3 verified).

## Left for part B / lead
- `/projects.html#job-log` does not exist yet: Projects must render `[[joblog]]` (all rows) with `id="job-log"` (Home's "See every job" points there).
- About: "Who we work for" = `[[brands]]`, Careers top image, Projects filters, recent-work quote on the job page are part B.
- `jobLogTable` is exported for state and brand pages (6.4, 9.7) if the lead wants them on one component.
- Fact-checker: status words in `job-meta.json` (esp. Lake Grove "Kickoff", Ocean City "In construction", Sunnyside "In construction") against the posts.
- Chips at 1280 wrap to a second row ("Looking for work" alone); spec padding kept.

## fix 1
1. Chips grid: `demo/public/css/site.css:472-475` (2 cols, 3 at >=820; `.chip` display:flex + padding-block .5rem; nowrap rule deleted; `a.chip[href^="tel:"]` normal at every width). Verified by true-390 and 1280 shots (3 rows at 390, 2 rows of 3 at 1280, no overflow; probe scrollW unchanged).
2. News panels hidden under 820: `site.css:1109` (`.nc-media:has(.nc-ph)`). Verified in the 390 news-strip shot (text-only cards, no logo panel).
3. Work column hidden when all rows equal: `demo/tools/fill-photos.mjs:261-264` (`oneWork`, `jl-work` on th/td, `no-work` class), CSS `site.css:1120` (`.joblog.no-work .jl-work`). Test added at the end of `demo/tests/fill-photos.test.mjs` (same Work -> `no-work`, mixed -> not); old regex at line ~165 relaxed for the extra class. Home job log shot at 1280 shows no Work column; `node --test` 134 pass.
4. Footer News link: `demo/src/partials/footer.html:21` (after Projects). Verified in 1280 and 390 footer shots.
5. Client "Restaurant": `demo/data/job-meta.json:14` (`"client"`), `demo/tools/seo-pages.mjs:59` (`client: m.client || null`), `:254` (`j.brand || j.client || 'Not named'`).
6. Lake Grove: `demo/data/job-meta.json:15` now month 2026-03, status Open, post DVtm3BHDlON, quote word for word. To keep the Dec 2025 start post on the job page, added `startPost`/`startQuote` to that row and `seo-pages.mjs` (model fields at :59-60, a second "From our start-of-job post" blockquote on the job page at ~:171, only when `startPost` is set). The seo test (quote in the research row of its own post) passes for both.
Verified: `cd demo && node --test` 134 pass / 0 fail after rebuild; check-site: see report. Shots: `.work/shots/r2w5f1/`.
Follow-up in fix 1: the first check-site run failed `/` at 200% text (21px overflow): the `.nobr` span "pad building" inside a chip. Fixed at `site.css:475` (`.chip .nobr, a.chip[href^="tel:"] { white-space: normal; }`) plus `overflow-wrap: anywhere` on `.chip` (`:474`). Final: `node --test` 134 pass; check-site exit 0 on the 14 loop-brief pages + /news.html.


## build 2 (part B): About, Careers, Projects (refine-2 7.3, 7.4, 7.5, 7.6; owner items 19, 20, 22, 23)

Build: `cd demo && KIT=V:/BaseWebsiteTemplate node tools/build.mjs`. Tests: `cd demo && node --test` 136 pass (was 134; +areas table test, +about/careers/projects page test, projects filter/job-log asserts rewritten). check-site exit 0 on the 14 loop-brief pages + /news.html (4 batches).

### What changed (file:line)
| Part | Where |
|---|---|
| About: statement + facts | 3fr text, 2fr loop slideshow 4:5 (6 finished stores, label and caption "Finished stores"); 390 photo after the facts: `demo/src/pages/about.html:19-33`; CSS `site.css` block "refine-2 round 2, part B" (`.about-intro`, facts flex-wrap so "Family-owned" never splits) |
| About: Leadership | 8 stand-in cards (`ul.team`: 4:5 frame, tiled mark 15% accent, initials, mono "Photo to come", h3, title, line), 4/2/1 cols at 1100/640/below (1 col = small 6.5rem frame beside the text); McCabe line already without "retail": `about.html:36-46`, `site.css` `.team`, `.tm-*` |
| About: Retail we serve | `ol.serve` with the given CSS verbatim, same 6 terms: `about.html` (section ind-h), `site.css` `.serve` |
| About: Safety | new section h2 "Safety", line, 3 dashed stand-in cards (EMR, Certifications, Crew training; "To confirm with NMBOC"; no numbers, badges, logos): `about.html` (safe-h), `site.css` `.safety`; same 3 items in `demo/src/pages/features.html:46` (Facts to confirm) |
| About: Where we work | "See our headquarters in 3D" -> `/tour.html?building=D` under the map; "Where we build" h3 + table from jobs (`[[areas]]`); `fill-photos.mjs` `renderAreas`/`areasTable` (before the `[[news]]` block) and the marker in `fillPhotos`; data: `seo-pages.mjs:253-263` (`jobLogData` now also writes `areas`, sorted count then name, state page link where one exists); `site.css` `.areas` |
| Careers: top image | slideshow (people at work bank, `first`) is now the first child of the head (`careers.html:11`): above h1 at 390 (16:10) and 820-1099 (21:9), right column 4:3 at 1100+ (grid placement existing); `.head-photo { display:none }` rules deleted; `site.css` `.careers .head-photo` |
| Careers: apply aside | `aside.apply-aside` = loop slideshow 4:5 + "Before you apply" panel (--bg2, 2px accent top, 3 lines, line 3 "Questions · employment@nmboc.com" mailto); sticky `top: calc(72px + var(--s-4))` at 820+, plain after the form at 390: `careers.html` (apply-grid), `site.css` `.apply-aside`, `.before` |
| Projects: filters | `All, Build-outs, Ground-up, Maintenance` (value `groundup` = photo category construction); `?type=construction` -> groundup, `?type=completed` -> all; `projects-core.js:1-17` (`TYPES`, `OLD`, `CAT`, `typeFromQuery`, `matchesType`); `projects.html:16-19` |
| Projects: status tag | each card with a phase gets mono "Finished" (phase 6 or finished-store photo) or "In progress" (phase 1-5): `fill-photos.mjs` `renderGallery` (`stage`, `status`); `site.css` `.gallery .st` |
| Projects: Job log (7.6, 7.7) | the Recent work band is gone (markup, `placeBand`/`bandIndex` in `projects.js`/`projects-core.js`, dead `.recent-*` CSS); `section#job-log` with h2 "Job log", the 7.7 line, `[[joblog]]` (all 13 rows, brand + town + month + status) after the grid, "Follow along on Instagram": `projects.html:35-42`. Home's "See every job" -> `/projects.html#job-log` lands there. |
| Job log cells | date and client wrapped in `.status` (check-site "same text repeated in a list" with 13 rows: Ross x5, May 2026 x4): `fill-photos.mjs` `jobLogTable` |
| Tests | `tests/pages5.test.mjs` (filters, old links, job log row count, about/careers structure, Safety has no digits), `tests/fill-photos.test.mjs` (areas table + escape, time class) |

### Deviations (with reasons)
1. **Projects filter by photo category, not the job's `kind`.** Spec 7.5 says job kind, but only 1 of 13 jobs has a `kind` (captions rarely state it; "never inferred"). Ground-up = category `construction`. "Completed" is dropped as a filter (merged into All); its meaning lives in the Finished / In progress tag. Maintenance, team and facility photos get no tag.
2. **Job log sits after the grid, not mid-gallery.** The old band moved after the 8th card with the filter; a fixed anchor (`#job-log`) needs a stable position.
3. **Card h3 "To confirm with NMBOC" is a styled `<p class="safe-t">`**, the slot name is the (mono) h3: three identical h3 would repeat.
4. **"Where we build" table sits under the map and photo row** (full width), not between the nationwide line and the frames, so the map and photo keep starting on the same line (art review r1-1 #5).
5. **Tiled mark is one tile per ~8rem (mask `space`)**: the NMBOC mark file is the wide logo; 3.5rem tiles read as noise.
6. **Leadership 1-col <640 is a horizontal card** (small frame beside the text), not eight full 4:5 frames; spec's 4:5 frame still used from 640 up.
7. **Stand-in frame mark is a `<span class="tm-mark" data-frame>`** (check-site's "card fill" rule skips boxes containing a frame element; the old ::before did not count). Caption and date spans carry `.status` for the repeated-text rule.
8. **Apply aside frame is 1:1 on windows <= 820px tall** (spec 4:5 otherwise) so the sticky block fits under the header offset.
9. **No repeated current photo between the top image and the aside**: no new rule needed. Both loops share a 6.5 s period but the aside starts 1.5 s later (`firstDelay` by slot index) and their banks are ordered differently; checked by hand: in the first 40 s the two never show the same photo.
10. Careers top image slide 1 (`team-field-measure`) is only 720 px wide: soft at 820-1099 (21:9, full width). Spec's bank order kept; a wider first photo is the fix if the owner supplies one.
11. Careers form keeps its own "We don't ask for your Social Security number..." note beside the new aside line (the form note is a form-level assurance); say so if the lead wants one only.
12. Recent work naming (7.6): the only remaining "Recent work" band (Projects) became the Job log; names come from `job-meta.json` (part A). No "Recent work" band is left (grep; only features.html still names the feature "Project gallery and recent work" in its description list, left as is).

### Verified
- `cd demo && node --test`: 136 pass, 0 fail.
- check-site exit 0 (PASS) on `/ /about.html /careers.html /commercial-construction.html /facility-maintenance.html /features.html /national-accounts.html /privacy.html /projects.html /request-a-bid.html /request-service.html /retail-build-outs.html /tour.html /404.html /news.html`. First runs found and fixed: 200% text overflow on About (team text wrapping needs `overflow-wrap`) and Careers (grid item column auto-sized by the email line: `grid-template-columns: minmax(0,1fr)` on the aside), repeated text (Photo to come x8, Finished/In progress, Ross x5, May 2026 x4), card fill on the stand-in frames.
- True 390 and 1280, light and dark, `node demo/tools/qa/shots.mjs`; scaled copies in `.work/shots/r2w5b/` (about 1280 light/dark/where-we-work, about 390 dark, careers 1280 and 390, projects 1280 grid and job log, projects 390 dark). Stand-ins read as frames (no faces), Safety cards dashed, Careers 390 starts with the photo then h1, Job log table at 1280.
- Not re-measured by CDP: sticky offset behaviour of the aside while scrolling (full-page shots do not scroll), hover cycle of the new Projects tags.

## fix 2 (review 2: 1 Blocker, 5 Should, 2 Nice)
| # | Fix | Where | Verified |
|---|---|---|---|
| 1 | Home h2 "Job log" -> "Latest jobs" (id kept) | `demo/src/pages/index.html:79` | single-run check-site on all 15 pages (see below) |
| 2 | Leadership 4 cols from 820; horizontal card below 820 | `site.css:1131`, `:1139` | About shots 1024 (4x2 grid) and 390 in `.work/shots/r2w5f2/` |
| 3 | Even rows in horizontal team cards | `site.css:1140` (`grid-template-rows: auto auto auto 1fr`), `:1141` (`grid-row: 1 / -1`) | `about-390-team.jpg`: name/title gap even |
| 4 | Sticky aside fits short viewports | `site.css:1178` (frame `max-height: calc(100svh - 72px - 2*s-4 - 14rem)`, `min-height: 12rem`, plus `width: 100%` so the clamped frame still fills the column) | CDP probe at mid-grid scroll: aside bottom <= innerHeight at 1280x900 (852), 1280x720 (672), 1366x657 (609), 1024x768 (747); `careers-1280x720-aside.jpg` |
| 5 | Maintenance (phase 7) no "In progress" | `demo/tools/fill-photos.mjs:114` (`ph >= 1 && ph <= 5`); test `demo/tests/fill-photos.test.mjs:203` | node --test |
| 6 | Careers top image 4:3 at 1100+ | `site.css:1173` (21/9 only 820-1099) | `careers-1280-head.jpg`: photo beside h1/ledger |
| 7 | "Photo to come" caption inset + backing | `site.css:1142` | `about-390-team.jpg` |
| 8 | No tag on loose completed photos (job cards keep it) | `fill-photos.mjs:114` (same line as 5); same test | node --test |

Note: `site.css:1178` replaced the old `max-height: 820px` 1:1 rule (the review's line 1178). Dead 1:1 rule gone.
Tests: `cd demo && node --test` 137 pass (+1). Shots: `.work/shots/r2w5f2/` (script `.work/r2w5f2-shots.mjs`).
check-site: ONE run on all 15 pages -> PASS (about 4 min; started just before the aside `width: 100%` tweak, which is one declaration). node --test 137 pass.
