# Automated checker, q1 (after the 3D fixes)

Run 2026-12-15 on branch desktop-3d at e9f8a98, server 127.0.0.1:4321, one headless Chrome at a time. No site code edited.

## Results

| Check | Result |
|---|---|
| node --test in demo/ | 461 / 461 pass |
| check-site.mjs, all 100 built .html pages in one run (home as "/"; one run so the cross-page checks see every page) | FAIL, 5 problems on 9 pages (below); exit 1; 36 min |
| tools/contrast.mjs (token table: 6 schemes x 19 pairs, takes no page list) | 0 FAIL |
| tools/qa/a11y.mjs all (home, tour, reels, forms, brand, season sections) | all ok, 84 ok lines, 0 FAIL, exit 0 |
| tools/qa/overflow.mjs logic on all 100 pages (390 wide, 200% text, reduced motion; one browser, scratch loop) | scrollWidth = 390 on every page, no sideways overflow |
| tools/qa/jsonld-check.mjs (whole public tree) | 96 pages, 146 blocks, no errors, exit 0 |

a11y note, information only (not a FAIL): its Tab sweep of Home lists text links 18 to 23 px tall (the concept-site banner, the phone number, the project-card links); inline text links, not flagged by the kit check at 390.

## Per page

| Page | Result |
|---|---|
| /404.html | pass |
| /about.html | pass |
| /brands/burlington.html | pass |
| /brands/dds-discounts.html | pass |
| /brands/five-below.html | pass |
| /brands/homegoods.html | pass |
| /brands/marshalls.html | pass |
| /brands/ross-dress-for-less.html | pass |
| /brands/sierra.html | pass |
| /brands/starbucks.html | pass |
| /careers.html | pass |
| /commercial-construction.html | pass |
| /facility-maintenance.html | pass |
| /features.html | pass |
| /index.html | pass |
| /national-accounts.html | pass |
| /news.html | pass |
| /news/2026-vendor-appreciation-night.html | pass |
| /news/6th-annual-fishing-trip.html | pass |
| /news/9-11-ceremony-and-our-25th-anniversary.html | pass |
| /news/9-11-flag-raising-recap-and-25-years.html | pass |
| /news/andorra-shopping-center-in-philadelphia-pa.html | pass |
| /news/b-blair-golf-outing.html | pass |
| /news/barnes-noble-at-noble-town-center.html | pass |
| /news/burlington-project-in-columbia-md.html | pass |
| /news/burlington-store-complete-in-montgomery-village-md.html | pass |
| /news/club-champion-project-in-springhouse-pa.html | pass |
| /news/finished-marshalls-store-in-cheektowaga-ny.html | pass |
| /news/first-event-of-our-25th-anniversary-year.html | pass |
| /news/flags-for-veterans-with-northampton-township-police.html | pass |
| /news/halloween.html | pass |
| /news/heading-to-icsc-2026-las-vegas.html | pass |
| /news/homegoods-project-in-bridgeville-pa.html | pass |
| /news/homegoods-project-kicks-off-in-brick-nj.html | pass |
| /news/icsc-new-york-your-big-box-retail-specialist.html | pass |
| /news/icsc-retail-forward-philadelphia.html | pass |
| /news/international-firefighters-day.html | pass |
| /news/marshalls-project-in-buffalo-ny.html | pass |
| /news/memorial-day.html | pass |
| /news/national-night-out-northampton-township.html | pass |
| /news/neighbors-invited-to-our-9-11-ceremony.html | pass |
| /news/new-ross-store-opens-in-lake-grove-ny.html | FAIL: check-site: duplicate heading "See this job at Ross, Lake Grove, NY" (news/new-ross-store-opens-in-lake-grove-ny.html:114) also on ross-project-in-lake-grove-ny.html:116 |
| /news/ocean-city-nj-project-update.html | pass |
| /news/retail-project-in-middletown-pa.html | pass |
| /news/ross-project-in-howell-nj.html | pass |
| /news/ross-project-in-lake-grove-ny.html | FAIL: partner of the duplicate above (:116; the checker lists only the later page) |
| /news/ross-project-in-parsippany-nj.html | pass |
| /news/ross-project-in-somers-point-nj-may-27-2026.html | FAIL: check-site: duplicate heading "See this job at Ross, Somers Point, NJ" (:113) also on ...-may-8-2026.html:116 |
| /news/ross-project-in-somers-point-nj-may-8-2026.html | FAIL: partner of the duplicate above (:116) |
| /news/ross-project-in-sunnyside-ny-jun-2026.html | FAIL: check-site: duplicate heading "See this job at Ross, Sunnyside, NY" (:113) also on ...-sep-2026.html:116 |
| /news/ross-project-in-sunnyside-ny-sep-2026.html | FAIL: partner of the duplicate above (:116) |
| /news/sierra-in-bridgeville-pa-is-open.html | FAIL: check-site: duplicate heading "See this job at Sierra, Bridgeville, PA" (:116) also on sierra-project-in-bridgeville-pa.html:116 |
| /news/sierra-project-in-bridgeville-pa.html | FAIL: partner of the duplicate above (:116) |
| /news/take-your-kid-to-work-day-with-federal-realty.html | pass |
| /news/team-birthdays-apr-2026.html | pass |
| /news/team-birthdays-aug-2026.html | pass |
| /news/team-birthdays-dec-2025.html | pass |
| /news/team-birthdays-jan-2026.html | pass |
| /news/team-birthdays-jun-2026.html | pass |
| /news/team-birthdays-may-2026.html | pass |
| /news/team-birthdays-nov-2026.html | pass |
| /news/team-birthdays-oct-2026.html | pass |
| /news/team-birthdays-sep-2026.html | pass |
| /news/thank-you-icsc-2026-las-vegas.html | pass |
| /news/thanks-to-our-owners-on-national-bosss-day.html | pass |
| /news/thanksgiving-thanks.html | pass |
| /news/tj-maxx-remodel-in-langhorne-pa.html | pass |
| /news/tj-maxx-remodel-in-nottingham-md.html | pass |
| /news/two-weeks-to-icsc-new-york.html | pass |
| /news/veterans-day.html | pass |
| /news/were-hiring-construction-coordinator.html | pass |
| /news/were-hiring-project-manager.html | pass |
| /privacy.html | pass |
| /projects.html | pass |
| /projects/burlington-columbia-md.html | pass |
| /projects/burlington-montgomery-village-md.html | pass |
| /projects/dds-discounts-cheltenham-pa.html | pass |
| /projects/five-below-gaithersburg-md.html | pass |
| /projects/five-below-staten-island-ny.html | pass |
| /projects/homegoods-brick-nj.html | pass |
| /projects/homegoods-bridgeville-pa.html | pass |
| /projects/marshalls-buffalo-ny.html | pass |
| /projects/marshalls-cheektowaga-ny.html | pass |
| /projects/restaurant-ocean-city-nj.html | pass |
| /projects/ross-howell-nj.html | pass |
| /projects/ross-lake-grove-ny.html | pass |
| /projects/ross-parsippany-nj.html | pass |
| /projects/ross-somers-point-nj.html | pass |
| /projects/ross-sunnyside-ny.html | pass |
| /projects/sierra-bridgeville-pa.html | pass |
| /projects/starbucks-galloway-nj.html | pass |
| /request-a-bid.html | pass |
| /request-service.html | pass |
| /retail-build-outs.html | pass |
| /tour-dev.html | FAIL: check-site: page top @1280, first h1 33px under header vs Home 82px (tour-dev.html:42 `<h1>`, own inline 1.25rem h1 style at :30; noindex dev bench, not built) |
| /tour.html | pass |
| /where-we-build/maryland.html | pass |
| /where-we-build/new-jersey.html | pass |
| /where-we-build/new-york.html | pass |
| /where-we-build/pennsylvania.html | pass |

95 of 100 pages pass; 9 pages carry the 5 problems (4 duplicate-heading pairs, 1 page-top).

## Failures and cause

1. /tour-dev.html, page top: first h1 33px under the header, Home 82px. Cause: the hand-written noindex test bench (not built from demo/src, SKIP list in tools/build-pages.mjs:15) has its own compact h1 (tour-dev.html:30, :42). File is byte-identical to main f725cf9 (git diff empty). NOT caused by the 3D round. Not a visitor page; it is noindex and unlinked. Fix is either exempt it from the page list or add head spacing; the kit check has no exemption flag.
2. Four pairs of news posts share the same h2 "See this job" plus the hidden job name, so the text repeats across pages: lake-grove (2 posts), somers-point (may-8, may-27), sunnyside (jun, sep), sierra bridgeville (2 posts). Cause: tools/seo-pages.mjs:522 builds the h2 from the job name only, and two posts on one job get the same heading. Heading text in the 8 pages is unchanged since main; the only diff in the news pages since f725cf9 is the footer elevation data-model hash (55 files). NOT caused by the 3D round (pre-existing; the kit check was not run on main, the unchanged heading lines show it).

Fix that would clear all four: make the hidden part post-specific (for example add the post date to the .vh span at seo-pages.mjs:522), then rebuild.
