# Q2 sweep: all built pages

Sweeper run on branch desktop-3d at d361bc9, 100 .html files under demo/public, Chrome 1 headless, 1280x900, server 127.0.0.1:4321 (the existing one). Scripts are kept in V:/Temp/claude-code/q2/ (lib.mjs, static.mjs, cross.mjs, extra.mjs, rules.mjs, dup.mjs, render.mjs, report.mjs, sec.mjs, body.mjs) and re-run in order: static, cross, extra, rules, dup, render, report.

Columns: words = visible words after the JS ran (innerText of body, closed <details> not counted); main = words in <main> from the built file; sections = count: words of each <section> in order (innerText, so closed FAQ answers and hidden panels are not counted); reqs = network requests of the page load.

## Result in one view

- Static: 100 pages, 0 broken href/src/srcset/poster/og:image targets, 0 images without alt, 0 duplicate titles, 0 duplicate meta descriptions, 0 pages without exactly one h1, 0 banned strings (undefined, null, NaN, [object, lorem, TODO, TBD, XXX, coming soon, placeholder, owner to fill) in text, alt, title or meta, 0 headings starting with "The", 0 target=_blank links without noopener, all canonicals match their path, all 96 sitemap URLs exist as files.
- Rendered: 0 console errors or warnings, 0 failed or 4xx/5xx requests, 0 broken images, 0 empty containers that are visible after the JS runs, 0 horizontal overflow at 1280.
- Repeated h1/h2 text: only the four news pairs (F1). Site chrome headings (Colors, Pages, More, Follow us on 99 pages; Where to next? on 88) repeat by design.
- Words per page: top level 132 to 1057 (Home 877), brands 233 to 422, news 191 to 261, jobs 342 to 382, states 257 to 354; total 30286.
- Findings F1 to F5 are below; F1 to F4 are the Q1 carry-overs.

## Findings

F1 (med) Four news pairs repeat the h2 "See this job at ...": the visually hidden part names only the job, not the post. tools/seo-pages.mjs:522. Built: news/new-ross-store-opens-in-lake-grove-ny.html:114 and news/ross-project-in-lake-grove-ny.html:116; news/ross-project-in-somers-point-nj-may-27-2026.html:113 and ...may-8-2026.html:116; news/ross-project-in-sunnyside-ny-jun-2026.html:113 and ...sep-2026.html:116; news/sierra-in-bridgeville-pa-is-open.html:116 and news/sierra-project-in-bridgeville-pa.html:116. Fix: `See this job<span class="vh"> at ${esc(m.job.name)}, from the ${esc(shortDate(m.date))} post</span>` (dates in data/news.json differ for every pair). No visible change. All other 9 job-card news pages already have a unique h2.

F2 (low) /tour-dev.html should not be in the page list. It is a hand-written, git-tracked test bench (public/tour-dev.html, title "Tour test bench", h1 "Build-phase tour (test bench)", meta description "Test bench for the 3D tour. Not part of the site."), noindex, no header, footer or concept bar, no inbound link from any page, not in the sitemap, skipped by the preview build (tools/build-pages.mjs:15) and by tests/header.test.mjs:6, tests/chrome-r8.test.mjs:8, tests/og-images.test.mjs:12. Tools still use it as the still-shot bench (tools/blueprint.mjs:23, shoot-models.mjs:58, shoot-stills.mjs:73), so keep the file. Fix: leave it out of every page-list check (this sweep keeps it listed only to say so). Its 33 px page top is not a visitor issue.

F3 (low) Small targets, rendered height under 24 px: the concept bar link "Concept site, not the official NMBOC website." 417x18 on 99 of 100 pages (src/partials/header.html:3; public/css/site.css:1002, the 28 px min-height sits on the paragraph, not the link); Home phone link 888-340-6900 99x18 in the emergency line (src/pages/index.html:21; inline in a sentence, so exempt from WCAG 2.5.8, but short of CONTEXT rule 6's 48 px); job-card links 18 to 23 px (the h3 a of every card: tools/fill-photos.mjs:385, CSS public/css/site.css:1491 and public/css/seo-pages.css:180): index.html 11, news.html 11, projects.html 17, state pages 3 to 6 each, tour.html 4, 3 per job page (related cards), 1 per news page that has a card. Also inline mailto and privacy-note links 20 px in running text on careers, request-a-bid, request-service (inline, exempt). Fix is CSS only: give .concept-bar a and .jobcard h3 a padding-block (inline-block) to reach 24 px or more; the phone link can get the same.

F4 (low) "typical store" on the 14 job pages without their own model (all 17 minus Sunnyside, Ocean City and Staten Island). Built alt "3D model of a typical anchor store at opening day" (also "strip-center store", "pad building") but the visible caption says "A typical retail store in 3D, not this building." (projects/burlington-columbia-md.html:150, burlington-montgomery-village-md.html:149, dds-discounts-cheltenham-pa.html:139, five-below-gaithersburg-md.html:139, homegoods-brick-nj.html:144, homegoods-bridgeville-pa.html:150, marshalls-buffalo-ny.html:146, marshalls-cheektowaga-ny.html:149, ross-howell-nj.html:144, ross-lake-grove-ny.html:136, ross-parsippany-nj.html:148, ross-somers-point-nj.html:151, sierra-bridgeville-pa.html:149, starbucks-galloway-nj.html:132) and the lede "Walk a 3D store from empty site to opening day." The caption and alt do not agree, and the page says "typical" three times in two lines. Source tools/seo-pages.mjs:269 and :281; the alt is built from j.storeType (tools/jobs-build.mjs:108). Fix: caption "A typical ${storeType} in 3D, not this building." with the same storeType as the alt (anchor store, strip-center store, pad building), so caption and alt match. Sunnyside, Ocean City and Staten Island keep "This job in 3D, modelled from our job photos; sizes are estimates." (projects/ross-sunnyside-ny.html, restaurant-ocean-city-nj.html, five-below-staten-island-ny.html).

F5 (low) News posts are one-sentence stubs. All 55 news pages carry a 4 to 18 word text (data/news.json "text"), nine team-birthday posts carry the identical sentence "Birthday wishes to NMBOC team members." (data/news.json:34, 97, 124, 179, 242, 287, 395, 472, 490), two hiring posts "NMBOC posted an opening for a ..." (data/news.json:215, 224), holidays "NMBOC shared a Halloween graphic." (data/news.json:70). By design (the post lives on Instagram; birthdays are without names, DECISIONS.md:101), so 191 to 261 words per page is mostly header, footer, nav and the "More news" block. Title and meta description are unique on every page. Not fixable without inventing text; if wanted, merge the nine birthday posts into one page or keep as is. Left for the boss.

Checks that found nothing but were asked for: images without alt 0 (empty alt, decorative: see static.json emptyalt); sections or lists with no text and no media after the JS: 0 visible. Seven containers are empty in the built file and hidden until used (form error lists careers.html:223, request-a-bid.html:132, request-service.html:138, review list request-a-bid.html:208, tour panels tour.html:226 and 237, tour-dev.html:64); the Services submenu ul#menu-svc is filled in the HTML (hidden attribute until opened) and was a scanner false alarm.

False alarms ruled out: 13 "broken fragments" are tour deep links "/tour.html?phase=N#b=C&p=N" (commercial-construction.html:176 to 184, retail-build-outs.html:188 to 192): the hash holds parameters read by public/js/tour/index.js, not an id. Closed-FAQ answers on careers.html:299 do not count in innerText (17 words shown, the answers are in the page).

Sections under 25 words with no media or form (21 of the 47 sections under 25 words; the other 26 are media or form led; all expected): dark closer bands "Planning a project? Request a bid / Get directions" (about, careers, commercial-construction, facility-maintenance, national-accounts, projects, request-service, retail-build-outs, tour: 9 to 15 words, heading plus buttons); brand pages "Jobs for X" table intro (brands/*.html #0, 13 to 21 words plus table cells); "Examples" link rows (national-accounts.html:189, retail-build-outs.html:207); "More news after ..." navigation on the two hiring posts. Media-led under 25 words: brand page logo bands "Clients besides X", photo viewers, the 11 news pages whose first section is a single job card (21 to 24 words with a picture).

## External links (not fetched)

- www.linkedin.com: 99 link(s); first 404.html:130 https://www.linkedin.com/company/national-maintenance-&-build-out-company (footer, every page)
- www.facebook.com: 99 link(s); first 404.html:131 https://www.facebook.com/p/National-Maintenance-Build-Out-Company-100050520895835/ (footer, every page)
- www.instagram.com: 187 link(s); first 404.html:132 https://www.instagram.com/nmboc_/ (footer, every page)
- linktr.ee: 99 link(s); first 404.html:133 https://linktr.ee/nmboc (footer, every page)
- www.google.com: 3 link(s); first about.html:232 https://www.google.com/maps/search/?api=1&query=1044+Pulinski+Road+Ivyland+PA+18974
- www.burlington.com: 1 link(s); first brands/burlington.html:186 https://www.burlington.com/ (footer, every page)
- www.ddsdiscounts.com: 1 link(s); first brands/dds-discounts.html:160 https://www.ddsdiscounts.com/ (footer, every page)
- www.fivebelow.com: 1 link(s); first brands/five-below.html:169 https://www.fivebelow.com/ (footer, every page)
- www.homegoods.com: 1 link(s); first brands/homegoods.html:179 https://www.homegoods.com/ (footer, every page)
- www.marshalls.com: 1 link(s); first brands/marshalls.html:180 https://www.marshalls.com/ (footer, every page)
- www.rossstores.com: 1 link(s); first brands/ross-dress-for-less.html:213 https://www.rossstores.com/ (footer, every page)
- www.sierra.com: 1 link(s); first brands/sierra.html:170 https://www.sierra.com/ (footer, every page)
- www.starbucks.com: 1 link(s); first brands/starbucks.html:153 https://www.starbucks.com/ (footer, every page)

Third-party request at load: about.html:233 embeds a Google Maps iframe (loading="lazy"; _headers frame-src https://www.google.com), the only external request on any page. No other page requests a host outside 127.0.0.1.

## Page table

| page | words | main | sections (words) | reqs | problems | source |
|---|---|---|---|---|---|---|
| 404.html | 154 | 28 | 0: - | 21 | 1 link(s) under 24 px tall (F3) | src/pages/404.html |
| about.html | 472 | 345 | 6: 27/138/25/87/54/15 | 46 | 1 section(s) under 25 words, no media: #5 .sec.dark 15w; 1 link(s) under 24 px tall (F3) | src/pages/about.html |
| brands/burlington.html | 310 | 184 | 4: 21/42/63/3 | 46 | 1 section(s) under 25 words, no media: #0 .sec 21w; 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/dds-discounts.html | 252 | 126 | 4: 15/13/40/4 | 33 | 1 section(s) under 25 words, no media: #0 .sec 15w; 2 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/five-below.html | 292 | 166 | 4: 21/22/61/4 | 36 | 1 section(s) under 25 words, no media: #0 .sec 21w; 2 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/homegoods.html | 292 | 166 | 4: 20/30/59/3 | 42 | 1 section(s) under 25 words, no media: #0 .sec 20w; 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/marshalls.html | 296 | 170 | 4: 20/32/61/3 | 43 | 1 section(s) under 25 words, no media: #0 .sec 20w; 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/ross-dress-for-less.html | 422 | 296 | 4: 46/86/98/6 | 63 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/sierra.html | 251 | 125 | 4: 13/19/39/3 | 38 | 1 section(s) under 25 words, no media: #0 .sec 13w; 2 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| brands/starbucks.html | 233 | 107 | 4: 14/9/30/3 | 30 | 1 section(s) under 25 words, no media: #0 .sec 14w; 2 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (brand page) + public/data/brands.json |
| careers.html | 701 | 488 | 9: 30/151/49/53/33/42/190/17/10 | 46 | 2 section(s) under 25 words, no media: #7 .wrap.faq-sec 17w; #8 .sec.dark 10w; 4 link(s) under 24 px tall (F3) | src/pages/careers.html |
| commercial-construction.html | 582 | 537 | 7: 34/44/16/232/79/41/10 | 38 | 1 section(s) under 25 words, no media: #6 .sec.dark 10w; 1 media/form-led section(s) under 25 words (ok); 1 link(s) under 24 px tall (F3) | src/pages/commercial-construction.html |
| facility-maintenance.html | 516 | 474 | 7: 128/12/67/38/63/43/9 | 35 | 1 section(s) under 25 words, no media: #6 .sec.dark 9w; 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | src/pages/facility-maintenance.html |
| features.html | 1057 | 931 | 8: 549/134/128/128/130/122/50/159 | 21 | 1 link(s) under 24 px tall (F3) | src/pages/features.html |
| index.html | 877 | 796 | 6: 359/124/100/28/86/54 | 111 | 13 link(s) under 24 px tall (F3) | src/pages/index.html |
| national-accounts.html | 462 | 410 | 7: 82/33/66/43/30/12/10 | 42 | 2 section(s) under 25 words, no media: #5 .rs 12w; #6 .sec.dark 10w; 3 link(s) under 24 px tall (F3) | src/pages/national-accounts.html |
| news.html | 638 | 512 | 2: 156/325 | 33 | 12 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (news index) + data/news.json |
| news/2026-vendor-appreciation-night.html | 219 | 93 | 1: 42 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/6th-annual-fishing-trip.html | 211 | 85 | 1: 35 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/9-11-ceremony-and-our-25th-anniversary.html | 222 | 96 | 1: 43 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/9-11-flag-raising-recap-and-25-years.html | 233 | 107 | 1: 46 | 21 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/andorra-shopping-center-in-philadelphia-pa.html | 218 | 92 | 1: 39 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/b-blair-golf-outing.html | 216 | 90 | 1: 42 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/barnes-noble-at-noble-town-center.html | 227 | 101 | 1: 42 | 21 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/burlington-project-in-columbia-md.html | 237 | 111 | 2: 24/35 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/burlington-store-complete-in-montgomery-village-md.html | 250 | 124 | 2: 23/39 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/club-champion-project-in-springhouse-pa.html | 224 | 98 | 1: 43 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/finished-marshalls-store-in-cheektowaga-ny.html | 240 | 114 | 2: 21/39 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/first-event-of-our-25th-anniversary-year.html | 228 | 102 | 1: 41 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/flags-for-veterans-with-northampton-township-police.html | 229 | 103 | 1: 41 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/halloween.html | 191 | 65 | 1: 31 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/heading-to-icsc-2026-las-vegas.html | 224 | 98 | 1: 46 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/homegoods-project-in-bridgeville-pa.html | 241 | 115 | 2: 25/39 | 22 | 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/homegoods-project-kicks-off-in-brick-nj.html | 250 | 124 | 2: 23/45 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/icsc-new-york-your-big-box-retail-specialist.html | 226 | 100 | 1: 36 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/icsc-retail-forward-philadelphia.html | 213 | 87 | 1: 39 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/international-firefighters-day.html | 197 | 71 | 1: 27 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/marshalls-project-in-buffalo-ny.html | 247 | 121 | 2: 24/40 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/memorial-day.html | 194 | 68 | 1: 30 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/national-night-out-northampton-township.html | 219 | 93 | 1: 40 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/neighbors-invited-to-our-9-11-ceremony.html | 222 | 96 | 1: 41 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/new-ross-store-opens-in-lake-grove-ny.html | 261 | 135 | 2: 23/44 | 21 | h2 "See this job at ..." same as its pair (F1); 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ocean-city-nj-project-update.html | 246 | 120 | 2: 27/40 | 22 | 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/retail-project-in-middletown-pa.html | 211 | 85 | 1: 32 | 21 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-howell-nj.html | 229 | 103 | 2: 24/30 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-lake-grove-ny.html | 238 | 112 | 2: 23/32 | 21 | h2 "See this job at ..." same as its pair (F1); 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-parsippany-nj.html | 245 | 119 | 2: 24/42 | 22 | 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-somers-point-nj-may-27-2026.html | 259 | 133 | 2: 26/38 | 22 | h2 "See this job at ..." same as its pair (F1); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-somers-point-nj-may-8-2026.html | 259 | 133 | 2: 26/45 | 22 | h2 "See this job at ..." same as its pair (F1); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-sunnyside-ny-jun-2026.html | 247 | 121 | 2: 26/39 | 22 | h2 "See this job at ..." same as its pair (F1); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/ross-project-in-sunnyside-ny-sep-2026.html | 251 | 125 | 2: 26/42 | 22 | h2 "See this job at ..." same as its pair (F1); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/sierra-in-bridgeville-pa-is-open.html | 241 | 115 | 2: 23/33 | 22 | h2 "See this job at ..." same as its pair (F1); 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/sierra-project-in-bridgeville-pa.html | 240 | 114 | 2: 23/39 | 22 | h2 "See this job at ..." same as its pair (F1); 1 media/form-led section(s) under 25 words (ok); 2 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/take-your-kid-to-work-day-with-federal-realty.html | 231 | 105 | 1: 44 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-apr-2026.html | 210 | 84 | 1: 40 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-aug-2026.html | 206 | 80 | 1: 36 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-dec-2025.html | 207 | 81 | 1: 37 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-jan-2026.html | 207 | 81 | 1: 37 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-jun-2026.html | 208 | 82 | 1: 38 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-may-2026.html | 207 | 81 | 1: 37 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-nov-2026.html | 207 | 81 | 1: 37 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-oct-2026.html | 208 | 82 | 1: 38 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/team-birthdays-sep-2026.html | 202 | 76 | 1: 32 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/thank-you-icsc-2026-las-vegas.html | 220 | 94 | 1: 39 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/thanks-to-our-owners-on-national-bosss-day.html | 213 | 87 | 1: 29 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/thanksgiving-thanks.html | 197 | 71 | 1: 32 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/tj-maxx-remodel-in-langhorne-pa.html | 223 | 97 | 1: 41 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/tj-maxx-remodel-in-nottingham-md.html | 216 | 90 | 1: 37 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/two-weeks-to-icsc-new-york.html | 208 | 82 | 1: 31 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/veterans-day.html | 196 | 70 | 1: 34 | 20 | 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/were-hiring-construction-coordinator.html | 191 | 65 | 1: 18 | 20 | 1 section(s) under 25 words, no media: #0 .sec.tint 18w; 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| news/were-hiring-project-manager.html | 193 | 67 | 1: 20 | 20 | 1 section(s) under 25 words, no media: #0 .sec.tint 20w; 1 link(s) under 24 px tall (F3); one-line post text (F5) | tools/seo-pages.mjs (renderNewsItemPage) + data/news.json |
| privacy.html | 347 | 221 | 4: 48/40/59/54 | 19 | 1 link(s) under 24 px tall (F3) | src/pages/privacy.html |
| projects.html | 458 | 422 | 3: 246/15/14 | 47 | 1 section(s) under 25 words, no media: #2 .sec.dark 14w; 1 media/form-led section(s) under 25 words (ok); 18 link(s) under 24 px tall (F3) | src/pages/projects.html |
| projects/burlington-columbia-md.html | 355 | 229 | 3: 83/33/61 | 35 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/burlington-montgomery-village-md.html | 353 | 227 | 3: 77/34/61 | 33 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/dds-discounts-cheltenham-pa.html | 359 | 233 | 3: 73/34/66 | 28 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/five-below-gaithersburg-md.html | 349 | 223 | 3: 70/34/63 | 28 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/five-below-staten-island-ny.html | 348 | 222 | 3: 70/33/68 | 28 | 4 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/homegoods-brick-nj.html | 347 | 221 | 3: 72/33/67 | 30 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/homegoods-bridgeville-pa.html | 357 | 231 | 3: 83/33/64 | 34 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/marshalls-buffalo-ny.html | 350 | 224 | 3: 76/33/63 | 32 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/marshalls-cheektowaga-ny.html | 351 | 225 | 3: 76/33/66 | 33 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/restaurant-ocean-city-nj.html | 376 | 250 | 3: 84/33/69 | 35 | 4 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/ross-howell-nj.html | 358 | 232 | 3: 74/33/69 | 30 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/ross-lake-grove-ny.html | 382 | 256 | 3: 68/34/69 | 25 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/ross-parsippany-nj.html | 360 | 234 | 3: 79/33/69 | 32 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/ross-somers-point-nj.html | 370 | 244 | 3: 86/34/69 | 35 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/ross-sunnyside-ny.html | 373 | 247 | 3: 98/31/67 | 41 | 4 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/sierra-bridgeville-pa.html | 358 | 232 | 3: 77/33/65 | 33 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| projects/starbucks-galloway-nj.html | 342 | 216 | 3: 67/33/67 | 25 | 4 link(s) under 24 px tall (F3); "typical store" caption (F4) | tools/seo-pages.mjs (renderJobPage) + data/job-meta.json + public/data/jobs.json |
| request-a-bid.html | 326 | 260 | 2: 60/38 | 21 | 4 link(s) under 24 px tall (F3) | src/pages/request-a-bid.html |
| request-service.html | 611 | 549 | 5: 46/49/276/33/9 | 22 | 1 section(s) under 25 words, no media: #4 .sec.dark 9w; 4 link(s) under 24 px tall (F3) | src/pages/request-service.html |
| retail-build-outs.html | 443 | 409 | 6: 51/35/104/38/11/13 | 36 | 2 section(s) under 25 words, no media: #4 .rs 11w; #5 .sec.dark 13w; 1 link(s) under 24 px tall (F3) | src/pages/retail-build-outs.html |
| tour-dev.html | 132 | 49 | 2: 63/41 | 32 | test bench, not a site page (F2) | public/tour-dev.html (hand-written, no generator) |
| tour.html | 621 | 450 | 4: 181/83/73/10 | 67 | 1 section(s) under 25 words, no media: #3 .sec.dark 10w; 5 link(s) under 24 px tall (F3) | src/pages/tour.html |
| where-we-build/maryland.html | 257 | 131 | 2: 31/57 | 26 | 4 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (state page) + data/states.json |
| where-we-build/new-jersey.html | 354 | 228 | 2: 58/111 | 28 | 7 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (state page) + data/states.json |
| where-we-build/new-york.html | 323 | 197 | 2: 48/91 | 28 | 6 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (state page) + data/states.json |
| where-we-build/pennsylvania.html | 264 | 138 | 2: 31/62 | 26 | 4 link(s) under 24 px tall (F3) | tools/seo-pages.mjs (state page) + data/states.json |
