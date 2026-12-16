# News images (round 3, item 8)

Every item in `demo/data/news.json` has an `image` field: a slug in `demo/data/media.json`. Chosen by `demo/tools/news-images.mjs`
in this order: (1) the post's own image: a photo already on the site with the same Instagram shortcode, else the public post cover
downloaded once by `demo/tools/news-fetch.mjs` (no login, no API, 6 s apart; originals in `downloads/media/news/`, gitignored);
(2) a photo of the item's job; (3) a fitting stand-in: the NMBOC building or an unbranded site or interior photo, rotated. Birthday posts are never fetched: they name people (one "Team birthdays" item per month, no names).
No captions are written: the card text is the existing title and text fields.

Totals: own post 28, job photos 0, stand-in 27 of 55.

| Date | Type | Title | Image | How chosen |
|---|---|---|---|---|
| 2026-11-30 | event | Two weeks to ICSC New York | news-dgf7lo3jel7 | own post (public post image downloaded) |
| 2026-11-26 | holiday | Thanksgiving thanks | facility-nmboc-building | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-11-25 | project | Burlington project in Columbia, MD | job-anchor-columbia-md-p1-2 | own post (photo already on the site) |
| 2026-11-25 | team | Team birthdays | comp-floor-glass | stand-in (team): birthday posts name people, so no post cover |
| 2026-11-23 | event | ICSC New York: Your Big Box Retail Specialist | cons-site-wood-frame | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-11-11 | holiday | Veterans Day | cons-steel-frame-corner | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-11-10 | project | Retail project in Middletown, PA | job-strip-middletown-pa-p4-1 | own post (photo already on the site) |
| 2026-10-31 | holiday | Halloween | build-open-shell | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-10-26 | project | Ross project in Howell, NJ | job-anchor-howell-nj-p2-1 | own post (photo already on the site) |
| 2026-10-23 | project | Sierra in Bridgeville, PA is open | job-anchor-bridgeville-pa-p6-1 | own post (photo already on the site) |
| 2026-10-18 | team | Team birthdays | build-entry-vestibule | stand-in (team): birthday posts name people, so no post cover |
| 2026-10-15 | holiday | Thanks to our owners on National Boss's Day | cons-roof-parapet | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-10-01 | event | B. Blair Golf Outing | build-ceiling-lights | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-09-27 | team | Team birthdays | cons-site-gravel-facade | stand-in (team): birthday posts name people, so no post cover |
| 2026-09-24 | event | ICSC Retail Forward Philadelphia | build-stud-grid | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-09-24 | project | Sierra project in Bridgeville, PA | job-anchor-bridgeville-pa-p5-1 | own post (photo already on the site) |
| 2026-09-22 | project | Ross project in Sunnyside, NY | job-anchor-sunnyside-ny-p5-1 | own post (photo already on the site) |
| 2026-09-12 | event | 9/11 flag raising recap and 25 years | news-ddmv3wzo_ac | own post (public post image downloaded), graphic: no picture shown |
| 2026-09-11 | event | 9/11 ceremony and our 25th anniversary | news-ddfgcxtpa7m | own post (public post image downloaded) |
| 2026-08-26 | team | Team birthdays | comp-corner-building | stand-in (team): birthday posts name people, so no post cover |
| 2026-08-19 | event | Neighbors invited to our 9/11 ceremony | facility-nmboc-building | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-08-12 | project | HomeGoods project in Bridgeville, PA | job-anchor-bridgeville-pa-2-p1-1 | own post (photo already on the site) |
| 2026-08-06 | event | National Night Out, Northampton Township | comp-floor-glass | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-07-23 | hiring | We're hiring: Construction Coordinator | team-field-measure | stand-in (hiring): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-07-23 | hiring | We're hiring: Project Manager | maint-cabinet-repair | stand-in (hiring): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-06-30 | event | Flags for veterans with Northampton Township police | news-dan5ixkdlx6 | own post (public post image downloaded) |
| 2026-06-29 | team | Team birthdays | cons-site-wood-frame | stand-in (team): birthday posts name people, so no post cover |
| 2026-06-24 | project | Burlington store complete in Montgomery Village, MD | job-anchor-montgomery-village-md-p6-1 | own post (photo already on the site) |
| 2026-06-19 | project | Ross project in Parsippany, NJ | job-anchor-parsippany-nj-p2-1 | own post (photo already on the site) |
| 2026-06-17 | project | Ross project in Sunnyside, NY | job-anchor-sunnyside-ny-p1-1 | own post (photo already on the site) |
| 2026-06-13 | team | 6th Annual Fishing Trip | cons-steel-frame-corner | stand-in (team): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-05-28 | team | Team birthdays | build-open-shell | stand-in (team): birthday posts name people, so no post cover |
| 2026-05-27 | project | Ross project in Somers Point, NJ | news-dy2istzfht7 | own post (public post image downloaded), graphic: no picture shown |
| 2026-05-25 | holiday | Memorial Day | build-entry-vestibule | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-05-21 | event | Thank you, ICSC 2026 Las Vegas | cons-roof-parapet | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-05-15 | project | Marshalls project in Buffalo, NY | job-anchor-buffalo-ny-p4-1 | own post (photo already on the site) |
| 2026-05-12 | event | Heading to ICSC 2026 Las Vegas | build-ceiling-lights | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-05-08 | project | Ross project in Somers Point, NJ | job-anchor-somers-point-nj-p1-1 | own post (photo already on the site) |
| 2026-05-06 | project | HomeGoods project kicks off in Brick, NJ | job-anchor-brick-nj-p4-1 | own post (photo already on the site) |
| 2026-05-06 | project | Finished Marshalls store in Cheektowaga, NY | job-anchor-cheektowaga-ny-p6-1 | own post (photo already on the site) |
| 2026-05-04 | holiday | International Firefighters Day | cons-site-gravel-facade | stand-in (holiday): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-04-29 | project | Ocean City, NJ project update | job-restaurant-ocean-city-nj-p4-1 | own post (photo already on the site) |
| 2026-04-24 | event | Take Your Kid to Work Day, with Federal Realty | build-stud-grid | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2026-04-18 | team | Team birthdays | comp-corner-building | stand-in (team): birthday posts name people, so no post cover |
| 2026-03-26 | project | Barnes & Noble at Noble Town Center | news-dwwobeledz | own post (public post image downloaded), graphic: no picture shown |
| 2026-03-10 | project | New Ross store opens in Lake Grove, NY | news-dvtm3bhdlon | own post (public post image downloaded) |
| 2026-03-05 | project | Club Champion project in Springhouse, PA | news-dvgetb4jsmz | own post (public post image downloaded) |
| 2026-03-04 | project | TJ Maxx remodel in Langhorne, PA | news-dvegebkjoyv | own post (public post image downloaded) |
| 2026-02-18 | project | Andorra Shopping Center in Philadelphia, PA | news-du6btd3dnyl | own post (public post image downloaded) |
| 2026-01-29 | event | 2026 Vendor Appreciation Night | news-duhegthjdeb | own post (public post image downloaded) |
| 2026-01-28 | project | TJ Maxx remodel in Nottingham, MD | news-dueafhpdnty | own post (public post image downloaded) |
| 2026-01-24 | team | Team birthdays | facility-nmboc-building | stand-in (team): birthday posts name people, so no post cover |
| 2026-01-20 | event | First event of our 25th anniversary year | comp-floor-glass | stand-in (event): post cover not usable (text graphic, cartoon, names or faces) |
| 2025-12-25 | team | Team birthdays | cons-site-wood-frame | stand-in (team): birthday posts name people, so no post cover |
| 2025-12-05 | project | Ross project in Lake Grove, NY | job-anchor-lake-grove-ny-p2-1 | own post (photo already on the site) |
