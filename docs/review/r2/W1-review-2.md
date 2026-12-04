# W1 review 2: type, compact spacing, no-break (art director)

Verdict: **FIX, small** (0 Blocker, 2 Should, 1 Nice). Items 1-9 from review 1 are fixed; 10 and 11 are handed to W6 and W2
as agreed. Two new problems, both under 640 px, came from fix 5 (the Posted cell that never wraps) and from phone buttons.

Checked: computed-style, overflow and phrase-split probe (5.3 list plus the two careers titles) at 320/390/1280 on all 14
pages, `news.html`, 4 job pages and 4 state pages; true-390 and 1280 shots, light and dark, of Home, Careers, a job page
(`homegoods-brick-nj`), two state pages (`new-jersey`, `new-york`) and `news.html`.

## Review 1 items
| # | Status | Seen |
|---|---|---|
| 1 | Fixed | No page scrolls sideways at 320/390/1280. Card job lines wrap only at the dots. |
| 2 | Fixed | `nobr.mjs` runs after `generate()`; news, job and state pages carry `.nobr`. |
| 3 | Fixed | `split-phrases.mjs` covers W7 pages and fails on overflow. It does not test tables inside a scroll box: see 1 below. |
| 4 | Fixed | Crumbs and table heads use Plex Mono labels; card titles are 600 at 88%. One label voice per page. |
| 5 | Fixed at 1280 | Rows line up. Below 640 the nowrap Posted cell causes fix 1 below. |
| 6 | Fixed | Three facts in one row at 390. |
| 7 | Fixed | Months sit 48 px apart (news is 739 px shorter at 1280); the month head reads as a group head. |
| 8 | Fixed | "Warehouse Worker / Delivery Driver" breaks after the slash; "Construction-Service" stays whole. |
| 9 | Fixed | "Phase 4 · Close-in and finishes" and "Covered by" dots have air. |
| 10, 11 | Handed to W6 / W2 | Not judged here. |

No regressions found on the 14 pages. Type roles, h1 sizes and spacing are the same as in review 1.

## Fixes

1. **Should: the state-page job table is clipped at phone widths.** At 390, `/where-we-build/new-york.html` shows
   "December 2…" cut off at the right edge. At 320, all four state pages do the same. The table is 358-419 px wide inside
   `.sp-table-wrap`, which scrolls sideways, so the page passes the overflow check but the reader sees a cut-off date. The
   cause is `.sp-table td:last-child { white-space: nowrap; }` combined with a Town column that repeats what the Job name
   already says ("Ross, Lake Grove, NY" / "Lake Grove, NY"). Fix in `demo/public/css/seo-pages.css`:
   `@media (max-width: 639px) { .sp-table th:nth-child(2), .sp-table td:nth-child(2) { display: none; } }` (the town is
   in the job name). Keep Posted nowrap. Then teach `split-phrases.mjs` to also fail when any `.sp-table-wrap` has
   `scrollWidth > clientWidth`, and re-run at 320 and 390 on all four state pages.

2. **Should: a phone number splits inside a call button at 320.** On `/request-service.html`, the `.btn-call` text
   "Call 24/7: 888-340-6900" breaks inside the number, at a hyphen. Buttons may wrap under 640 (deviation 3), and
   `nobr.mjs` skips tel links, so nothing keeps the number together. Fix: in `tools/nobr.mjs`, stop skipping
   `a[href^="tel:"]` when it has class `btn`, so the number gets its `.nobr` span (the button then wraps after
   "Call 24/7:"). Alternatively, put `<span class="nobr">888-340-6900</span>` in the source of every `.btn-call`. Check
   at 320 on request-service, Home and the service pages.

3. **Nice: "2025 to 2026" in the state facts takes two lines at numeral size at 390** (`new-york.html`). It is the only
   fact on two lines. Emit it as `2025–26` (en dash) in `seo-pages.mjs`, or give that `dd` the `.word` class so it uses the
   smaller size.

## Re-check after fixes
Overflow probe at 320/390 on the four state pages and request-service. No new shots needed beyond a 390 shot of
`new-york.html`.
