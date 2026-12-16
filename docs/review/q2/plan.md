# Q2 plan (boss planner)

Input: every Q2 audit finding that survived verification (sweep F1-F5, services S1-S12, company C1-C14,
projects P1-P13, news N1-1..N1-10 and N2-1..N2-12, brands-states BS1-BS9). Loop rows L271-L277.

Rules for every builder:
- Branch `desktop-3d`, edit SOURCES only (never built HTML), then in `demo/`:
  `KIT=V:/BaseWebsiteTemplate node tools/build.mjs` and `node --test` (461 green before Q2; the count may rise, never fall).
- Each item owns its files. No other item touches them. **No item edits COPY.md except Q2-10**, which runs last and
  copies the final wording from the sources.
- A test that pins the OLD wording of a line this plan changes is updated to the new wording, in the same item.
  A test that pins a ruling (r9 H6, H11 ...) is never loosened: stop and report instead.
- No Chrome unless the boss names the one agent that may use it (only Q2-6's accept needs a measurement).

## Merged duplicates
- Hidden "See this job" h2 on news posts: F1 = P9 = N1-1 = N2-3. One wording (Q2-1 change 3).
- Same "More project posts" on every project post: N1-8 = N2-2 (Q2-1 change 12).
- tour-dev.html out of page lists: F2 = C13 = P12 = N1-10 (ruling, no change; see Dropped).
- Two-word quote "latest completion": P8 = BS6, one shared rule (Q2-1 change 9).
- "Stage when posted": P2 (job facts) + BS3 (jobs tables) + P7, one label everywhere (Q2-1 changes 5-6).
- COPY.md out of step: S7, C14, P6, N1-9, N2-12, BS9 and every "update COPY.md" line in other findings -> Q2-10 only.

## Open calls (two good ways, no fact decides it): planner picks
No jury ballot was run for these (the planner has no agent tool); the pick is recorded here and in the item brief.
The boss may send any of them to the 5-lens Haiku ballot in `docs/review/q2/jury.md` before the item runs.
1. Nine birthday pages (F5, N2-4): A noindex + out of sitemap; B keep as is. **Pick B.** The site is a private
   concept, never indexed (D17/D27 preview noindex and offline); A narrows the r4 jury-3 B2 ruling (one page per news
   item) and needs code in seo.mjs + seo-pages.mjs for no visible change. Revisit if the site ever goes live.
2. Halloween and other one-line holiday pages (N1-6, HANDOFF.md:42): A remove; B keep. **Pick B**, with N2-11's
   links on Boss's Day and Veterans Day (Q2-3, Q2-1). Removing real posts is the HANDOFF open item, not Q2.
3. About "Where to meet us" (C5): A rename to "Trade shows"; B keep. **Pick B** (HQ address and map sit in the same
   section and still answer it).
4. Job page "Posts about this job" on Lake Grove, which already shows both quotes (P3): A skip when startPost is set;
   B always show at 2+ posts. **Pick B** (one rule, harmless repeat).
5. Concept-bar target (F3): A 24 px (WCAG 2.5.8 AA); B 48 px (hard rule 6 read strictly). **Pick A** for the bar,
   which is a thin notice strip; the inline Home phone link stays (inline exception).

## Fix items (in run order)

### Q2-1 seo-pages.mjs: job, brand, state and news page fixes (sonnet)
Files: `demo/tools/seo-pages.mjs`, and only these tests: `tests/phase-line.test.mjs`, `tests/r9-fixe.test.mjs`,
`tests/r9-e3.test.mjs`, `tests/seo.test.mjs` (comment only). Line numbers are today's.
1. (P1, high) :269 own-model alt `'3D model of this store as we handed it over'` -> `'3D model of this job, built from our job photos'`.
   Why: Sunnyside and Ocean City are "In construction" (recent-work-2.md:12, :19 "progress only" / "latest phase").
2. (N2-1, high) In renderNewsItemPage, for `m.type === 'hiring'` only, right after the `View the original post` <p>
   (:516) add `<p>This opening was posted on ${esc(shortDate(m.date))}. The roles open now are listed on our Careers page.</p>`.
   Keep the "See open roles" button. Cite: news-posts.md:46-47 (posts 2026-07-23), careers-roles.md:6 (current titles).
3. (F1/P9/N1-1/N2-3) :523 -> `<h2 id="ni-job">See this job<span class="vh"> at ${esc(m.job.name)}, from the ${esc(shortDate(m.date))} post</span></h2>`.
   Visible text unchanged; r9-e3.test.mjs:108 matches the prefix.
4. (F4) :281 caption for non-own models -> `` `A typical ${esc(String(j.storeType || 'store').toLowerCase())} in 3D, not this building.` ``
   (anchor store / strip-center store / pad building, the same word as the alt at :269; storeType from jobs-build.mjs:108-124).
   Own-model caption unchanged. Update phase-line.test.mjs:87 and r9-fixe.test.mjs:63 to
   `A typical (?:anchor store|strip-center store|pad building) in 3D, not this building\.`.
5. (P2/P7) :242 `['Stage', j.status]` -> `['Stage when posted', j.status]`. Do not add the month (jobLine at :160 shows it).
   Update the comment at seo.test.mjs:283 only (the assertion still holds).
6. (BS3) jobsTable :298 header `Status` -> `Stage when posted`; :300 `data-l="Status"` -> `data-l="Stage when posted"`.
   Update r9-fixe.test.mjs:41 regex to match. Update the comment at :296.
7. (P11) :279 hidden suffix -> `${own ? ` view of ${esc(j.name)}` : ' view of a typical store'}` (recent-work-2.md:21-24:
   the stand-in building is not sourced). Caption, lede, alt otherwise unchanged.
8. (P3) In renderJobPage, after the quote blockquote(s) inside splitHead, add when 2+ posts exist:
   `const posts = (all.newsItems || []).filter((n) => n.job?.id === j.id).sort((a, b) => b.date.localeCompare(a.date));`
   `<p class="label">Posts about this job</p><ul class="ni-pn">` + per post
   `<li><time datetime="${esc(n.date)}">${esc(shortDate(n.date))}</time> <a class="arrow-link" href="/${esc(n.path)}">${esc(n.pageTitle)}</a></li>` + `</ul>`.
   Expected on Sunnyside, Somers Point, Sierra Bridgeville, Lake Grove (2 posts each; recent-work-2.md:10, :12, :16, :20/:81).
9. (P8/BS6) One rule: a quote under 4 words is not shown. Job page: when `wordCount(j.quote) < 4`, render
   `<p>${ext(j.post, 'From our post', j.name)}</p>` with no blockquote. Brand page :377 add `wordCount(j.quote) >= 4 &&`.
   Only Staten Island is affected (quote "latest completion", recent-work-2.md:21). Move `wordCount` (:373) above
   renderJobPage if lint asks; it is a const used at call time.
10. (P4 render) jobModels.push (:60) add `scope: m.scope || null`; in renderJobPage after `${jobFacts(j)}` add
   `${j.scope ? `<p>${esc(j.scope)}</p>` : ''}`. The text comes from job-meta.json (Q2-4).
11. (P5) :57 desc -> `` `${name}: ${list.length} ${list.length === 1 ? 'photo' : 'photos'} from our project posts, by NMBOC, a family-owned retail contractor in Ivyland, PA.` ``
   (no month: the only Lake Grove photo is from the Dec 2025 post, 6 Sunnyside photos from June; media.json:2651-2668).
12. (N1-8/N2-2) :125 replace the `same:` rule with
   `const mine = (x) => (n.job && x.job === n.job ? 0 : 1), near = (x) => Math.abs(Date.parse(x.date) - Date.parse(n.date));`
   `same: rows.filter((x) => x !== n && x.type === n.type).sort((a, b) => mine(a) - mine(b) || near(a) - near(b)).slice(0, 5).map(ref)`
   (n.job / x.job are id strings or null, so no NaN), and at :531 add `.slice(0, 3)` after the Newer/Older filter.
   Update r9-e3.test.mjs:94-95 to the new rule: at most 3 "More ... posts" links, all same type, none equal Newer or
   Older. Add one test: news/ross-project-in-somers-point-nj-may-8-2026.html links the May 27 page (in Newer/Older or
   the same-type list), and the Lake Grove open post links ross-project-in-lake-grove-ny.html.
13. (N2-11 render) newsItemModels (:124) add `see: n.see || null`; in renderNewsItemPage after the original-post <p> add
   `${m.see && /^\/[a-z0-9]/.test(m.see.href) ? `<p><a class="arrow-link" href="${esc(m.see.href)}">${esc(m.see.text)}</a></p>` : ''}`
   (internal paths only, escaped: hard rule 4). Data comes from news.json (Q2-3).
14. (P13) :248 name `'Commercial construction'` -> `'Ground-up retail'` (the nav label, header.html:13). Regex unchanged.
15. (BS1) :378 -> `const i = all.brands.indexOf(b); const others = [...all.brands.slice(i + 1), ...all.brands.slice(0, i)].slice(0, 6);`
   (cap of 6 kept per docs/design/refine-2.md:412; every brand, Starbucks included, is linked from 6 brand pages).
16. (BS7) renderStatePage, right after the jobs table, add
   `<p>Jobs with photos on this site, not a full count. We work nationwide, with crews based in Eastern Pennsylvania, New Jersey, Maryland and Delaware.</p>`
   (same words as About, fill-photos.mjs:408 and COPY.md:247; CONTEXT.md:77; online-presence-2.md:75).
17. (C10) After `<h2 id="n-proj">Project updates</h2>` (:480) add
   `<p class="sec-lede">Updates with photos. Shorter project notes are listed by month under More news.</p>` (r9 R18 kept).
Pages: projects/*.html (17), news/*.html (55), news.html, brands/*.html (8), where-we-build/*.html (4).
Accept: build + `node --test` green; on built pages: 0 "handed it over" in demo/public (with Q2-2); all 17 news
h2#ni-job texts unique; 14 job captions say "A typical anchor store / strip-center store / pad building"; every job page
dt reads "Stage when posted" and every jobs table header too; 0 "view of a store like"; Sunnyside, Somers Point, Sierra,
Lake Grove job pages list 2 dated posts; Staten Island job page and brands/five-below.html carry no "latest completion"
blockquote but keep the post link; 17 job descs <= 155 chars with no month; news/ross-project-in-somers-point-nj-may-8-2026.html
links the May 27 post; both hiring posts carry the "posted on Jul 23, 2026" line; every brand page has 6 "Clients besides"
tiles and brands/starbucks.html is linked from 6 brand pages; 4 state pages carry the not-a-full-count line;
news.html has the Project updates lede.

### Q2-2 Service pages and tour text: build-outs, ground-up, maintenance, tour.json (sonnet)
Files: `demo/src/pages/facility-maintenance.html`, `demo/src/pages/commercial-construction.html`,
`demo/src/pages/retail-build-outs.html`, `demo/public/data/tour.json`, comment in `tests/r9-d2.test.mjs:115`.
1. (S4, high) facility-maintenance.html:68 -> `<p>Preventive maintenance planning keeps small problems small and every site on the same standard. Programs cover everything from small cosmetic repairs to large plumbing jobs.</p>`
   (online-presence-2.md:168). FAQ at :88 answer (no longer a copy of :68) ->
   `<p>Yes, as a program for your stores. To set one up, <a href="/request-a-bid.html">request a bid</a> or email <a href="mailto:sales@nmboc.com">sales@nmboc.com</a>.</p>`
   (online-presence-2.md:106 programs for multi-site portfolios, :131 sales@). Closer unchanged (r9 H6, ruling.md:165).
2. (P1, high) tour.json:184 building E note -> `"A street-front store in a red-brick block in Sunnyside, Queens. Modelled from our own job photos; sizes are estimates."`
3. (S3) "plumbing and kitchen equipment" -> "plumbing and the kitchen exhaust" in commercial-construction.html:55 and
   tour.json:152 (COPY.md:146: hoods and exhaust only; tour.json:163 c-kitchen).
4. (S9) commercial-construction.html:53 <p> -> `Glazing and doors go into the storefront, the sign band goes up and the sales floor fills with shelving, checkouts and lighting; on a restaurant pad, counters, seating, the pickup window and the drive-thru menu board go in too.`
   (tour.json:76 building A phase 5 + the old C wording, minus "kitchen equipment").
5. (S12) Delete `"modelSoon": "Model to come",` from tour.json ui (no reader anywhere; JSON must stay valid).
6. (S2) retail-build-outs.html:73 `<h2 id="ex-h">Build-out examples</h2>` -> `<h2 id="ex-h">Recent store jobs</h2>` (links
   unchanged; recent-work-2.md:26 type confirmed for 0 jobs; r9 mediation.md:32). Update the r9-d2.test.mjs:115 comment;
   the h2 stays unique against "Examples" on National accounts.
Pages: facility-maintenance.html, commercial-construction.html, retail-build-outs.html, tour.html (+ the 3D tour text panels).
Accept: build + tests green; facility-maintenance.html has 1 request-a-bid link and 1 sales@ link in main, its :68
and FAQ texts differ, closer still one .btn + one text link; 0 "kitchen equipment" and 0 "handed it over" and 0
"modelSoon" under demo/public (html + data); retail-build-outs h2 reads "Recent store jobs".

### Q2-3 news.json: post texts from the research (sonnet)
File: `demo/data/news.json` only (straight apostrophes, as the file uses). Every changed text <= 110 characters, so
each news description (text + " From NMBOC's Instagram post of {date}.") stays <= 155. Locate by title/date.
1. (N1-2) Aug 19 9/11 invite (:188) -> `NMBOC invites neighbors and the community to its 9/11 Flag Raising Ceremony and 25th anniversary.` (news-posts.md:43)
   Sep 11 (:169) -> `The 9/11 Flag Raising Ceremony will also mark NMBOC's 25th anniversary and dedicate a new flagpole.` (news-posts.md:39; brand-photos.md:81)
   Sep 12 recap (:160) -> `Recap of the 9/11 Flag Raising Ceremony at NMBOC: a new flagpole and 25 years in business.` (news-posts.md:38; social-posts.md:43)
2. (N1-3) Middletown (:61) -> `Self-leveler, cove base, tile and ceiling tile on a retail project in Middletown, PA, with paint next.` (social-posts.md:17)
   Ocean City (:377) -> `NMBOC has completed the latest phase of its Ocean City, NJ project: the kitchen and countertops are in.` (social-posts.md:31; recent-work-2.md:19)
   Howell (:79) -> `Construction is ongoing at Ross in Howell, NJ, with steady progress through each phase.` (recent-work-2.md:9)
   Columbia (:25) -> `Work is moving along at our Burlington project in Columbia, MD, with each phase coordinated on schedule.` (social-posts.md:16; recent-work-2.md:8)
   Lake Grove open post (:413): unchanged (see Dropped).
3. (N1-4) ICSC NY (:43) -> `NMBOC posted "Your Big Box Retail Specialist" before ICSC New York: ground-up builds, build-outs, nationwide.` (news-posts.md:10; social-posts.md:42; "commercial" left out per retail-only rule)
4. (N1-5) Heading to Las Vegas (:332) -> `NMBOC is heading to ICSC 2026 Las Vegas, May 18 to 21.` (social-posts.md:42; news-posts.md:60)
5. (N1-7) 2026 Vendor Appreciation Night text -> `Thanks to all who came out to NMBOC's 2026 Vendor Appreciation Night for an evening of fun and relaxation.` (news-posts.md:67)
6. (N2-5) Two weeks to ICSC NY (:6) -> `NMBOC counted down to ICSC New York, held Dec 9-10, 2026 at the Javits Center in New York.` (news-posts.md:7; online-presence-2.md:38)
7. (N2-6) :385 title -> `Take Your Kid to Work Day with Federal Realty` (slug unchanged: slugify drops the comma; confirm the built file
   name is the same); :386 text -> `NMBOC joined Federal Realty for Take Your Kid to Work Day: a Touch-a-Truck at Wynnewood Shopping Center.` (news-posts.md:62)
8. (N2-7) Thanksgiving (:16) -> `This Thanksgiving, NMBOC thanked its hardworking team, valued clients and trusted partners.` (news-posts.md:8)
9. (N2-8) Thank-you Las Vegas (:314) -> `Thanks from NMBOC after ICSC 2026 in Las Vegas, May 18-21, where we were at Booth 151Y.` (news-posts.md:58; social-posts.md:42)
10. (N2-9) Nottingham (:462) -> `New project: a TJ Maxx remodel in Nottingham, MD, planned to take about five weeks.` (recent-work-2.md:36; social-posts.md:36, :50). Langhorne unchanged.
11. (N2-10) Parsippany (:260) -> `The Ross project in Parsippany, NJ continues to move forward on schedule, with key phases of work complete.` (recent-work-2.md:14)
12. (N2-11) Add `"see": { "href": "/about.html#lead-h", "text": "Meet our leadership team" }` to the National Boss's Day
   post and `"see": { "href": "/news/flags-for-veterans-with-northampton-township-police.html", "text": "Flags for veterans with Northampton Township police" }`
   to the Veterans Day post (about.html:27 lead-h; the target page exists). Texts of both posts unchanged; no owner names (seo.test.mjs:189).
Pages: the 17 news posts above, news.html, Home news strip.
Accept: JSON valid; build + tests green; still 55 news pages with the same file names; no changed text over 110
chars; every news meta description <= 155; Boss's Day and Veterans Day pages show their one link (needs Q2-1 change 13).

### Q2-4 Jobs data: job-meta.json, states.json, fill-photos.mjs (sonnet)
Files: `demo/data/job-meta.json`, `demo/data/states.json`, `demo/tools/fill-photos.mjs`.
1. (P4/P7) job-meta.json add `"scope"` only to:
   anchor-buffalo-ny `The store stays open and operating while the work goes on.` (recent-work-2.md:15);
   pad-galloway-nj `Demolition of a former bank space, the future home of a Starbucks.` (recent-work-2.md:24);
   restaurant-ocean-city-nj `Interior fit-out: kitchen, countertops, tilework and booth seating.` (recent-work-2.md:19);
   anchor-brick-nj `The kickoff post also showed work under way inside the store.` (recent-work-2.md:17, its own photos).
   Shown by Q2-1 change 10.
2. (P10) anchor-montgomery-village-md quote -> `The Burlington store in Montgomery Village, [MD], is officially complete and ready for its grand opening tomorrow!`
   (recent-work-2.md:13; the caption says "PA", bracket marks the correction).
3. (BS3) states.json pa intro -> `In Pennsylvania: Sierra and HomeGoods in Bridgeville, and the future home of a dd's DISCOUNTS in Cheltenham, posted in April 2023.` (recent-work-2.md:23)
4. (BS4) ny intro -> `New York jobs on file: Ross in Sunnyside and Lake Grove, Marshalls in Cheektowaga and in Buffalo (open during the work), and Five Below in Staten Island.` (recent-work-2.md:15; 153 chars)
5. (BS5) md intro -> `In Maryland: Burlington in Columbia and Montgomery Village, plus a finished Five Below in Gaithersburg.` (recent-work-2.md:22)
6. (BS2) fill-photos.mjs:385 job-card h3 text: replace `${esc(r.client)}, ${esc(r.town)},&nbsp;${esc(r.state)}` with
   `${esc(r.name.replace(/, ([A-Z]{2})$/, ''))},&nbsp;${esc(r.state)}`. Only Ocean City changes ("Interior fit-out, Ocean City, NJ"; recent-work-2.md:19, :26).
Pages: projects/ (Buffalo, Galloway, Ocean City, Brick, Montgomery Village, + job cards everywhere), where-we-build/*.html, brands/burlington.html, Home, projects.html, news.html.
Accept: JSON valid; build + tests green (fill-photos.test.mjs:182 still passes); the 4 scope lines show on their job
pages only; 0 "Restaurant, Ocean City" in any job-card h3; MD/NY/PA intros as above and each <= 155; seo.test.mjs:143 passes.

### Q2-5 Honest site notes: privacy.html, features.html (sonnet)
1. (C1) privacy.html:34 -> `<li>No cookies, analytics or tracking of our own. The map on About is a Google Maps embed. It loads from Google, which may set its own cookies.</li>`;
   :35 -> `<li>Your theme (light or dark), color set and 3D season are saved in your browser so the next page matches. You can clear them by clearing this site's data.</li>`
   (about.html:80 iframe; public/_headers:2; site.js:75 + D26).
2. (C6) features.html:59 -> `Careers has a few spots waiting for NMBOC's own words, such as a crew quote and how soon we call applicants. They stay hidden so the page reads as finished. Turn them on to see where they go; the choice is saved in this browser.`;
   :55 `<li>Sign-off on each recent-work entry and its phase tag</li>` -> `<li>Sign-off on each job on Projects and the phase tags on its photos</li>` (careers.html:53, 74, 83; projects.html:15-19).
Pages: privacy.html, features.html. Accept: build + tests green; privacy names the Google Maps embed and the 3D season; features names only Careers for owner-note spots.

### Q2-6 Header, Home and National accounts (sonnet)
Files: `demo/src/partials/header.html`, `demo/public/css/site.css`, `demo/src/pages/index.html`, `demo/src/pages/national-accounts.html`.
1. (S5) header.html:17 blurb `One team for many stores.` -> `Multi-site retail brands, nationwide.`; national-accounts.html:6 desc ->
   `Build-outs, new stores and 24/7 maintenance for multi-site retail brands across the United States, with one number for every store: 888-340-6900.`
   (online-presence-2.md:106; CONTEXT.md:77-78; no source for "one team / one point of contact").
2. (F3) site.css: `.concept-bar a` add `display: inline-block; padding-block: 3px;` and change `.concept-bar` padding to `2px var(--gutter)`
   so the link box is >= 24 px and the bar stays 28 px.
3. (S1) index.html:152 `<p>Emergency line answered 24/7.</p>` -> `<p>Call <a href="tel:+18883406900">888-340-6900</a>, answered 24/7 for emergencies.</p>` (CONTEXT.md:78)
4. (S8) index.html after the `</ul>` at :116 add `<p class="sec-lede">Many stores? <a class="arrow-link" href="/national-accounts.html">National accounts</a>: build-outs, new stores and 24/7 maintenance for multi-site retail brands, nationwide.</p>` (online-presence-2.md:106; CONTEXT.md:77)
5. (S6) national-accounts.html :67 Examples section: after the existing ul add
   `<p class="label">Recent work by state</p><ul class="link-row">` with 4 `<li><a class="arrow-link" href="/where-we-build/{pennsylvania|new-jersey|new-york|maryland}.html">{Pennsylvania|New Jersey|New York|Maryland}</a></li>` `</ul>`. Closer unchanged (r9 H6).
Pages: all 99 pages (header, concept bar), index.html, national-accounts.html.
Accept: build + tests green; 0 "One team" and 0 "one point of contact" in demo/public; concept-bar link >= 24 px tall
and bar height unchanged at 1280 and 390 (measured by the one Chrome agent the boss names); Home links National accounts
and shows the number in the "Something needs fixing" card; National accounts links the 4 state pages.

### Q2-7 About: our story and one more show row (sonnet)
File: `demo/src/pages/about.html`.
1. (C2) After the hero section add
   `<section class="sec" aria-labelledby="story-h"><div class="wrap g12 rail"><div class="rail-head"><h2 id="story-h">Our story</h2></div><div class="rail-body"><p>NMBOC was founded in 2001 and is family-owned. From our headquarters in Ivyland, PA, we build and maintain stores for national retail brands and retail landlords: remodels and build-outs, new stores and pad buildings, and 24/7 maintenance.</p><p>In 2026 we marked 25 years. The year started with a company event in January, and in September our 9/11 flag raising ceremony, open to our neighbors, also marked our 25th anniversary.</p><p><a class="arrow-link" href="/news.html#type=event">See our events in News</a></p></div></div></section>`
   (online-presence-2.md:127; CONTEXT.md:76; trust-facts.md:8; online-presence-2.md:135; CONTEXT.md retail-only note; news-posts.md:71, :38-39, :43).
   :6 desc -> `Founded in 2001 and family-owned, NMBOC builds and maintains stores for national retail brands and landlords from Ivyland, PA.`
2. (C5 interim) Under the two rows at :74-75 add
   `<li data-last="2026-05-21"><span class="when">18-21 May 2026</span><div><span class="tag" data-tag></span><p>ICSC 2026 Las Vegas, Booth 151Y</p></div></li>`
   (news-posts.md:58; social-posts.md:42). h2 stays "Where to meet us". 2027 shows: owner list.
Pages: about.html. Accept: build + tests green; About body text contains "founded in 2001" and "25 years"; one h1, the new h2 unique; events list has 3 rows.

### Q2-8 Careers: FAQs, hiring steps, years token (sonnet)
File: `demo/src/pages/careers.html`.
1. (C3) After :165 add two `<details class="faq">`: `Where is the work?` / `Every job is in a retail store. Our crews work across Eastern Pennsylvania, New Jersey, Maryland and Delaware, and we're based in Ivyland, PA.`
   (online-presence-2.md:75; CONTEXT.md retail-only; D21) and `Can I apply if I'm new to the trades?` / `Yes. We welcome people starting or growing a career in construction and field operations. Pick "Less than 1" for experience.`
   (careers-roles.md:5; careers.html:112). Do NOT add "How long does it take?" (r9 D3, r9-d3.test.mjs:51 "2 minutes" twice).
2. (C4 interim) :82 -> `<li><h3>We read it</h3><p>The hiring team looks over your application.</p></li>`; :83 h3 `We call you` -> `We reach out`,
   text -> `<p>If it's a fit, we reach out by phone or email to talk it through.</p>` (keep the hidden data-note). Real steps: owner list.
3. (C12) :52 `25 years in business` -> `[[years]] years in business` (fill-photos.mjs:9).
Pages: careers.html. Accept: build + tests green; 4 FAQs under "Questions about applying"; "2 minutes" still exactly 2;
built careers.html still reads "25 years" (from the token); 0 "We read every application".

### Q2-9 Forms: request-service.html, request-a-bid.html (sonnet)
1. (C7) request-service.html:111 email hint `We send the confirmation here` -> `So the service team can reach you with updates` (privacy.html:17);
   :138 drop the third <li> ("Add a work order number and platform ..."), keeping the panel heading (forms.test.mjs:204).
2. (C8) request-a-bid.html:46 option label `Something else` -> `Other retail work` (value="other" unchanged); :50 other-field label
   -> `What kind of retail project is it?`; :51 error -> `Tell us what kind of retail project it is.` (CONTEXT.md 2026-12-03 retail only).
   Leave forms-core.js `Something else` (service issue map, forms.test.mjs:58) untouched.
Pages: request-service.html, request-a-bid.html. Accept: build + tests green; 0 "confirmation" on request-service; bid form shows "Other retail work" and its follow-up appears and validates as before.

### Q2-10 COPY.md in step with the site (opus, runs last)
File: `COPY.md` only. Copy every string word for word from the sources/built pages after Q2-1..Q2-9 land.
- Rewrite: nav labels (:16-22, "Ground-up retail", National accounts blurb), Home (:45-76, incl. S1, S8, the
  "built on schedule" card), the four service pages (:78-134, r9 sections: "What's included ...", "How a ... works",
  FAQs, Examples / "Recent store jobs", closers; S3-S6, S9), tour edit list (~:139) add
  `C phase 7: "...plumbing and kitchen equipment..." -> "...plumbing and the kitchen exhaust..."`, the E note change and
  the C phase 5 change; Projects (:157-182 from src/pages/projects.html:5-36: title, desc, h1, h2 Jobs + "Dated from our
  own project posts, newest first." + "Skip to all photos", h2 All photos + "Follow along on Instagram", empty state,
  closer "Planning a build-out or a new store?"; move the old Recent work rows into a "removed" note); Request service
  (:185-), Request a bid (:215-, incl. :220), About (:239-249, + Our story, desc, 3 show rows), Careers (:253-271, exactly
  the page's 4 FAQs, hiring steps, Kinds of work, A day in the field), Features (:274-301, 4 groups, Owner notes, 10
  color sets), Privacy (:316-317), 404 (:320 "We can't find that page").
- Add sections: `## Job pages (projects/*.html, generated by tools/seo-pages.mjs from data/job-meta.json)` (Photos,
  In 3D + hidden suffixes, ledes, own/typical alts and captions, Stage when posted, scope lines, From our post /
  From our start-of-job post, Posts about this job, Related work, links, Where to next?, desc pattern);
  `## Brand and state pages (generated)` (Our work for, Clients besides {brand} "(up to 6 other brand pages, the list
  rotated so each brand is left out on one page only)", Jobs on this site, jobs table with "Stage when posted",
  Photos from, the not-a-full-count line, state intros); `## News (news.html)` (lede copied from the built page,
  type chips, Project updates + its lede, "Show all {n} project updates", "Showing {k} of {n} project updates",
  "Showing all {n} project updates" (news.js:34), More news, Where to next?); `## News post pages (generated)` (crumbs,
  label, lede, "View the original post on {source}", the hiring line, the "see" links, "See this job" + hidden
  " at {job}, from the {date} post", More news, Newer/Older, "More {type} posts", Where to next? both pairs).
Pages: none (spec only). Accept: every quoted string in the changed COPY.md sections greps to the built page it names
(spot check 30 strings across all sections: 30/30); no section still names "Recent work", "Retail construction" as a
nav label, "Page not found", or a "How long does it take?" FAQ.

## Owner list (facts only the owner can supply)
- commercial-construction.html: which ground-up (new building or pad) jobs may the site name, with brand and town? (S10; no job is confirmed ground-up, recent-work-2.md:26)
- facility-maintenance.html: can the site name any brands or regions NMBOC runs maintenance programs for? (S11; none public, online-presence-2.md:133)
- careers.html: what really happens after someone applies, and how soon do you usually call? (C4; Q2-8 uses neutral interim wording)
- careers.html / roles.json: one line per open role: the work, where it is based, travel, company vehicle or tools? (C9; old Indeed details are expired, careers-roles.md:7)
- about.html: which trade shows will NMBOC attend in 2027, and when? (C5)
- brands/starbucks.html, brands/dds-discounts.html: was the Galloway Starbucks or the Cheltenham dd's DISCOUNTS ever posted as finished or opened, and may we link it? (BS8)
- news hiring posts: are the July Project Manager and Construction Coordinator roles still open? If yes, add them to roles.json. (N2-1, optional)
- projects/burlington-montgomery-village-md.html: confirm the caption's "PA" is a typo for MD (P10; recent-work-2.md:13).

## Dropped (with why)
See the StructuredOutput `dropped` list, mirrored here:
- F2 / C13 / P12 / N1-10 tour-dev.html: ruled not a visitor page; keep the file (shoot-models.mjs:58, shoot-stills.mjs:73, blueprint.mjs:23 need it), no page change; boss removes it from the Q2 page list (V:/Temp/claude-code/q2-args.json) and the kit check-site list.
- F3 Home phone link and job-card links: inline-sentence exception (WCAG 2.5.8) and a false hit (whole card is the target, site.css:1476, 1481).
- F5 / N2-4 birthday pages: open call 1, pick keep.
- N1-6 Halloween: needs a public caption re-read (research, not a build); removal is HANDOFF.md:42's open item; open call 2 keeps it.
- N1-7 B. Blair and Retail Forward, P8 Staten Island caption, N2-5 December ICSC recap: optional researcher reads (one gentle public request each), no wording until read.
- N1-3 Lake Grove line and N2-10 Lake Grove: the page description would credit a December fact to the March (or a March fact to the December) post; the posts link each other after Q2-1 change 12.
- N1-1 Ocean City "Restaurant" in alts/captions: image text is Q3; Q2-4 fixes the job-card titles only.
- C3 "How long does it take?" FAQ: r9 D3 ruling + r9-d3.test.mjs:51.
- C9 Linktree link: its job links lead to expired Indeed posts (careers-roles.md:6-7).
- S4 part 3, S6 closer additions: break r9 H6 (one .btn + one text link per closer).
- P4 scope for Lake Grove, Montgomery Village, Cheltenham: repeats what the page already shows.
- P13 regex trim: only the label is visible; regex left as is.
- C12 index.html eyebrow "25 years": pinned by r9-fixb.test.mjs:41.

## Round 2 fix items (fresh reader FR-1..FR-6, all verified by the planner against the sources)
Each item runs after Q2-1..Q2-10 (already landed). Rebuild `KIT=V:/BaseWebsiteTemplate node tools/build.mjs` and `node --test` in demo/ after each.

### Q2-11 seo-pages.mjs: state page titles and 1-job brand descriptions (sonnet)
1. (FR-1) seo-pages.mjs:80 `title: \`Retail construction jobs in ${s.name} | NMBOC\`` -> `\`Retail construction projects in ${s.name} | NMBOC\``.
   Why: careers.html:5 uses "Retail construction jobs in PA, NJ, MD, DE" for openings; projects.html:5 already says "Retail construction projects".
   Longest: Pennsylvania, 52 chars. No test pins the old title (grep tests/ "Retail construction": 0 hits).
2. (FR-4) seo-pages.mjs:97 `${b.name} jobs in ${list}` -> `${b.name} ${mine.length === 1 ? 'job' : 'jobs'} in ${list}` (same rule as the lede, seo-pages.mjs:389, and title :92).
3. COPY.md:503 Title -> "Retail construction projects in {State} | NMBOC"; COPY.md:491 -> "...NMBOC's {Brand} job(s) in {towns}..." with "(\"job\" when there is 1)".
Pages: where-we-build/{maryland,new-jersey,new-york,pennsylvania}.html, brands/{dds-discounts,sierra,starbucks}.html.
Accept: build + tests green; 4 state <title>s read "Retail construction projects in {State} | NMBOC" and 0 built pages other than careers.html contain "Retail construction jobs"; sierra/starbucks/dds-discounts meta description contains "job in", the other 5 brand pages "jobs in".

### Q2-12 Job and state wording: job-meta.json, states.json (sonnet)
1. (FR-5) data/job-meta.json:23 Galloway scope -> "The post names this former bank space as the future home of a Starbucks."
   (recent-work-2.md:24; the old line repeats the quote below it, seo-pages.mjs:276-277).
2. (FR-5) data/job-meta.json:14 Brick scope -> "Photos in the kickoff post show work already under way inside the store."
   (recent-work-2.md:17 "photos later than caption"; the old "also" came before the quote it points back to).
3. (FR-6) data/states.json:4 NY intro -> "In New York: Ross in Sunnyside and Lake Grove, Marshalls in Cheektowaga and in Buffalo (open during the work), and Five Below in Staten Island."
   Same facts and towns (recent-work-2.md:12-21, Buffalo open :15); matches "In Maryland:" / "In Pennsylvania:". The intro is also the meta description.
4. COPY.md:468-469 (Brick, Galloway scope lines) and COPY.md:506 (NY intro) word for word.
Pages: projects/starbucks-galloway-nj.html, projects/homegoods-brick-nj.html, where-we-build/new-york.html.
Accept: build + tests green (seo-pages.mjs:74-76 intro checks pass); 0 built pages contain "on file:" or "kickoff post also"; the Galloway scope <p> and its quote share no 4-word run.

### Q2-13 News date: Two weeks to ICSC New York (researcher then sonnet)
Planner check: the shortcode DgF7LO3JeL7 decodes (Instagram ID >> 23 + 1314220021721 ms) to 2026-11-23 17:32 UTC, 5 minutes after
DgF6pb9pn4i (17:27) and 13 after DgF5r4wo00Z (17:19), the Nov 23 ICSC posts (news-posts.md:10); news.json:3 has 2026-11-30 (news-posts.md:7).
"Two weeks" before Dec 9 (news-posts.md:7, online-presence-2.md:38) fits Nov 23-25.
1. Researcher: one gentle public request to https://www.instagram.com/nmboc_/p/DgF7LO3JeL7/ (no login, nothing else). If it shows a date, use it.
   If it shows Nov 30: change nothing, add "date checked 2026-12-15" to news-posts.md:7. If the page needs a login or shows no date:
   use the ID time (2026-11-23) and note the method in news-posts.md:7 ("date from the post ID, same minute as the Nov 23 ICSC posts").
2. Builder (only when the date is 2026-11-23): data/news.json:3 -> "2026-11-23", and move the item down so it sits first among the
   2026-11-23 items (it is the newest of the three by ID time; the sort at seo-lib.mjs:139 is stable, so file order breaks ties);
   news-posts.md:7 date -> 2026-11-23 and move the row to just above :10. Title, text, slug and URL stay.
Pages: news.html, news/two-weeks-to-icsc-new-york.html (+ its Newer/Older neighbours regenerate).
Accept: build + tests green; news/two-weeks-to-icsc-new-york.html shows Nov 23, 2026; news.html's newest post is "Thanksgiving thanks" (2026-11-26);
the countdown post now has a Newer link (it is no longer the newest post).

### Q2-14 Ocean City label on the tour card and Projects photo captions (sonnet)
Q2-4 named the job "Interior fit-out, Ocean City, NJ" (joblog.json row `name`); two places still build "Restaurant, Ocean City, NJ" from client + town.
1. (FR-3) public/js/tour-page.js:56 -> `name.textContent = page.get(job.id)?.name || \`${job.client}, ${job.town}\`;` (`page` is the joblog row map, :24; textContent kept).
2. (FR-3) tools/fill-photos.mjs:164 line1: for a job, use the joblog row name when there is one (`jobRows(root)`, :127, built once into an id -> name
   Map outside the `list.map`), else `${job.client}, ${job.town}` as now (fixtures without joblog.json keep fill-photos.test.mjs:234 green).
   For every other job the joblog name already equals client + town (planner checked all 14), so only Ocean City changes. capTitle follows line1.
Out of scope (Q3, image text): alt text and JSON-LD image captions "Restaurant, Ocean City NJ: ..." on the job, news and Projects pages.
Pages: tour.html, projects.html.
Accept: build + tests green; built projects.html has 0 `cap-n">Restaurant` and 8 `cap-n">Interior fit-out, Ocean City, NJ`; in tour-page.js the Ocean City
card name comes from joblog (unit check or a quick node eval of the expression); hero.test.mjs:87 still passes.

### Round 2 dropped
- None. All six findings were checked against the source lines and hold; FR-2 waits on the Q2-13 researcher step.
