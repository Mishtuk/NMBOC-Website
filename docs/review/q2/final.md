# Q2 final check

Final checker, branch desktop-3d at 6e487d8 (Q2 range d361bc9..6e487d8, 15 commits), 2026-12-15. No site code edited. Server 127.0.0.1:4321 (the existing one), one headless Chrome at a time, none left running.

## Result in one view

- Build: `KIT=V:/BaseWebsiteTemplate node tools/build.mjs` exit 0, 96 indexable pages in sitemap. `node --test`: 463 pass, 0 fail (log V:/Temp/claude-code/q2/final/test.log).
- Kit check-site.mjs, all 100 built pages in 10 batches of 10: 99 pass, 1 page fails (facility-maintenance.html, see Failures). Q2 caused it (a link added inside a closed FAQ answer), but it is a gap in the check, not a visitor problem.
- demo/tools/contrast.mjs: 0 FAIL. demo/tools/qa/a11y.mjs all: 84 ok, 0 FAIL ("all ok"). demo/tools/qa/jsonld-check.mjs: 96 pages, 146 blocks, exit 0. Overflow at 390 with 200 % text on all 100 pages: 0 pages scroll sideways (scrollWidth equals viewport on every page).
- Mechanical sweep (static, cross, extra, rules, dup, render) re-run on all 100 pages: 0 broken links or images, 0 images without alt, 0 duplicate titles or descriptions, 0 banned strings, 0 headings starting with "The", 0 console errors or warnings, 0 failed requests, 0 horizontal overflow at 1280. Same as docs/review/q2/sweep.md.
- Against sweep.md: F1 fixed (no h2 repeats across pages except the chrome headings), F4 fixed (13 job pages now say "A typical anchor store in 3D" 11 times and "strip-center store" 2 times, matching the alt), F3 mostly fixed (pages x links under 24 px: 248 to 153; concept-bar link gone from 99 pages), F2 and F5 unchanged. Nothing new found.

## Sweep status, F1 to F5

| id | sweep.md said | now | status |
|---|---|---|---|
| F1 | 4 news pairs repeat h2 "See this job at ..." | cross.mjs: only Colors, Pages, More, Follow us (99 pages) and Where to next? (88) repeat, all site chrome | fixed |
| F2 | /tour-dev.html is a test bench in the page list | still built, noindex, no inbound link, passes check-site; kept on purpose (shot tools use it) | left, not a defect |
| F3 | 248 links under 24 px | 153: concept-bar link 1 > 0 on 99 pages, 3 > 2 on each job page's related cards (4 > 3), job-card links 1 less per page; left: Home phone link 99x18, inline mailto and "privacy note" links 20 px (inline in text, exempt from WCAG 2.5.8), job-card "photos" and title links 23 px on index, news, projects, state pages and news posts with a card, brand "Visit the X website" link 1 per brand page | partly fixed, rest low |
| F4 | caption "typical retail store" against alt "typical anchor store" | captions read "A typical anchor store in 3D, not this building." (11) and "strip-center store" (2); 0 left of the old text | fixed |
| F5 | news posts are one-sentence stubs, 9 identical birthday posts | words per news page 195 to 270 (was 191 to 261), the 9 birthday pages still carry "Birthday wishes to NMBOC team members." | unchanged, by design, for the boss |

Hidden-until-used empty lists (form error lists on careers, request-a-bid, request-service, review list, tour panels) and the 14 "broken fragment" hits (tour deep links "#b=B&p=N" and the news filter "/news.html#type=event", whose hash is read by public/js/tour/index.js and news-core.js) are the same false alarms as in sweep.md; only their line numbers moved.

## Page table

Words are visible words after the JS ran, before (sweep at d361bc9) > after. check-site is the kit check. overflow 390 shows scrollWidth/viewport at 200 % text. "changed in Q2" is whether the built file differs from d361bc9 (all but tour-dev, because the concept bar and footer changed).

| page | words (before > after) | check-site | console/failed/broken img | overflow 1280 | overflow 390 @200% | tap < 24 px (before > after) | static | changed in Q2 |
|---|---|---|---|---|---|---|---|---|
| 404.html | 154 > 154 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| about.html | 472 > 558 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | tour/news hash links (false alarm) | yes |
| brands/burlington.html | 310 > 312 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/dds-discounts.html | 252 > 254 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/five-below.html | 292 > 292 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/homegoods.html | 292 > 294 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/marshalls.html | 296 > 298 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/ross-dress-for-less.html | 422 > 424 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/sierra.html | 251 > 253 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| brands/starbucks.html | 233 > 235 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| careers.html | 701 > 725 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | hidden-until-used list (expected) | yes |
| commercial-construction.html | 582 > 598 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | tour/news hash links (false alarm) | yes |
| facility-maintenance.html | 516 > 527 | FAIL | 0/0/0 | none | none (390/390) | 2 > 3 | ok | yes |
| features.html | 1057 > 1061 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| index.html | 877 > 894 | pass | 0/0/0 | none | none (390/390) | 13 > 14 | ok | yes |
| national-accounts.html | 462 > 472 | pass | 0/0/0 | none | none (390/390) | 3 > 2 | ok | yes |
| news.html | 638 > 651 | pass | 0/0/0 | none | none (390/390) | 12 > 11 | ok | yes |
| news/2026-vendor-appreciation-night.html | 219 > 229 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/6th-annual-fishing-trip.html | 211 > 211 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/9-11-ceremony-and-our-25th-anniversary.html | 222 > 225 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/9-11-flag-raising-recap-and-25-years.html | 233 > 232 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/andorra-shopping-center-in-philadelphia-pa.html | 218 > 223 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/b-blair-golf-outing.html | 216 > 215 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/barnes-noble-at-noble-town-center.html | 227 > 229 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/burlington-project-in-columbia-md.html | 237 > 249 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/burlington-store-complete-in-montgomery-village-md.html | 250 > 262 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/club-champion-project-in-springhouse-pa.html | 224 > 228 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/finished-marshalls-store-in-cheektowaga-ny.html | 240 > 250 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/first-event-of-our-25th-anniversary-year.html | 228 > 229 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/flags-for-veterans-with-northampton-township-police.html | 229 > 228 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/halloween.html | 191 > 191 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/heading-to-icsc-2026-las-vegas.html | 224 > 232 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/homegoods-project-in-bridgeville-pa.html | 241 > 251 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/homegoods-project-kicks-off-in-brick-nj.html | 250 > 260 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/icsc-new-york-your-big-box-retail-specialist.html | 226 > 230 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/icsc-retail-forward-philadelphia.html | 213 > 212 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/international-firefighters-day.html | 197 > 203 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/marshalls-project-in-buffalo-ny.html | 247 > 260 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/memorial-day.html | 194 > 201 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/national-night-out-northampton-township.html | 219 > 220 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/neighbors-invited-to-our-9-11-ceremony.html | 222 > 226 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/new-ross-store-opens-in-lake-grove-ny.html | 261 > 270 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ocean-city-nj-project-update.html | 246 > 266 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/retail-project-in-middletown-pa.html | 211 > 216 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/ross-project-in-howell-nj.html | 229 > 246 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-lake-grove-ny.html | 238 > 249 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-parsippany-nj.html | 245 > 265 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-somers-point-nj-may-27-2026.html | 259 > 271 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-somers-point-nj-may-8-2026.html | 259 > 270 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-sunnyside-ny-jun-2026.html | 247 > 261 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/ross-project-in-sunnyside-ny-sep-2026.html | 251 > 260 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/sierra-in-bridgeville-pa-is-open.html | 241 > 254 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/sierra-project-in-bridgeville-pa.html | 240 > 247 | pass | 0/0/0 | none | none (390/390) | 2 > 1 | ok | yes |
| news/take-your-kid-to-work-day-with-federal-realty.html | 231 > 241 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-apr-2026.html | 210 > 210 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-aug-2026.html | 206 > 206 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-dec-2025.html | 207 > 207 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-jan-2026.html | 207 > 207 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-jun-2026.html | 208 > 208 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-may-2026.html | 207 > 207 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-nov-2026.html | 207 > 205 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-oct-2026.html | 208 > 208 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/team-birthdays-sep-2026.html | 202 > 202 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/thank-you-icsc-2026-las-vegas.html | 220 > 230 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/thanks-to-our-owners-on-national-bosss-day.html | 213 > 217 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/thanksgiving-thanks.html | 197 > 195 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/tj-maxx-remodel-in-langhorne-pa.html | 223 > 229 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/tj-maxx-remodel-in-nottingham-md.html | 216 > 225 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/two-weeks-to-icsc-new-york.html | 208 > 229 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/veterans-day.html | 196 > 203 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/were-hiring-construction-coordinator.html | 191 > 209 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| news/were-hiring-project-manager.html | 193 > 211 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| privacy.html | 347 > 370 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | ok | yes |
| projects.html | 458 > 459 | pass | 0/0/0 | none | none (390/390) | 18 > 17 | ok | yes |
| projects/burlington-columbia-md.html | 355 > 361 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/burlington-montgomery-village-md.html | 353 > 359 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/dds-discounts-cheltenham-pa.html | 359 > 365 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/five-below-gaithersburg-md.html | 349 > 355 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/five-below-staten-island-ny.html | 348 > 345 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/homegoods-brick-nj.html | 347 > 366 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/homegoods-bridgeville-pa.html | 357 > 363 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/marshalls-buffalo-ny.html | 350 > 367 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/marshalls-cheektowaga-ny.html | 351 > 357 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/restaurant-ocean-city-nj.html | 376 > 383 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/ross-howell-nj.html | 358 > 364 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/ross-lake-grove-ny.html | 382 > 412 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/ross-parsippany-nj.html | 360 > 366 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/ross-somers-point-nj.html | 370 > 404 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/ross-sunnyside-ny.html | 373 > 396 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/sierra-bridgeville-pa.html | 358 > 385 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| projects/starbucks-galloway-nj.html | 342 > 362 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| request-a-bid.html | 326 > 327 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | hidden-until-used list (expected) | yes |
| request-service.html | 611 > 603 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | hidden-until-used list (expected) | yes |
| retail-build-outs.html | 443 > 444 | pass | 0/0/0 | none | none (390/390) | 1 > 0 | tour/news hash links (false alarm) | yes |
| tour-dev.html | 132 > 132 | pass | 0/0/0 | none | none (390/390) | 0 > 0 | hidden-until-used list (expected) | no |
| tour.html | 621 > 622 | pass | 0/0/0 | none | none (390/390) | 5 > 4 | hidden-until-used list (expected) | yes |
| where-we-build/maryland.html | 257 > 285 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |
| where-we-build/new-jersey.html | 354 > 381 | pass | 0/0/0 | none | none (390/390) | 7 > 6 | ok | yes |
| where-we-build/new-york.html | 323 > 348 | pass | 0/0/0 | none | none (390/390) | 6 > 5 | ok | yes |
| where-we-build/pennsylvania.html | 264 > 296 | pass | 0/0/0 | none | none (390/390) | 4 > 3 | ok | yes |

## Failures

1. facility-maintenance.html, check-site "keyboard @390" and "keyboard @1280": Tab never reached: a "request a bid"; a "sales@nmboc.com" (reproduced twice, also alone).
   - Cause: both links sit in the answer of the closed FAQ "Do you do preventive maintenance?" (src/pages/facility-maintenance.html:88, built facility-maintenance.html:217). A closed `<details>` answer cannot take focus, but the kit's visibility test (tools/check-site.mjs, `__vis`: width and height above 0, not [inert]/[hidden]) counts it as visible: probed in Chrome, the links report 100x20 and 146x20 while `details.open` is false. No other page has a link in a closed answer, so no other page trips it.
   - Q2 caused it: commit 1398232 (CQ2-2, "maintenance next step") turned the plain answer "Yes. Preventive maintenance planning keeps ..." into "Yes, as a program for your stores. To set one up, request a bid or email sales@nmboc.com." with two links. The Q2 text is the right content; the check is what is wrong.
   - Visitor effect: none expected (the links are reachable once the answer is open; not separately tested because check-site has no option to open an answer). Fix for the boss, either: kit tools/check-site.mjs `__vis` skips elements inside `details:not([open])` (except the summary), or leave as a known false positive. No site change needed.

No other check failed. Not failures, listed so nobody re-finds them:
- 99 of 100 pages have some element whose right edge is past 390 px at 200 % text, but none makes the page scroll: 97 are the footer/decor SVG paths (clipped), plus the about.html where-we-build table inside its scroll wrapper (.joblog-wrap), careers.html photo carousel, index.html news carousel and tour.html nobr spans. Not Q2.
- Tap targets under 24 px, F3 above (153 left): check-site's own tap-target check passes on every page; remaining ones are inline or 23 px. Partly Q2 (concept bar, related cards fixed by Q2).
- Scope words (rules.mjs): "restaurant" appears 3 times (about.html:183 "Restaurant chains on retail pads", commercial-construction.html:180 kitchen exhaust for "a restaurant pad", and the heading "All construction photos" at commercial-construction.html:169); all three were in the built pages before Q2 (the kitchen line is in COPY.md:149), not a retail-only breach.
- Not in the sitemap by design: 404.html, features.html, privacy.html, tour-dev.html (96 sitemap URLs, all files exist).
- demo/public/sitemap.xml shows a git diff after every build (lastmod date only); HANDOFF.md is the boss's own edit. Neither was touched by this check.
