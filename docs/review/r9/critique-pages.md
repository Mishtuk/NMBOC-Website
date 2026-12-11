# Round 9 page critique (designer, 2026-12-10)

Read-only review of the site as it is in `.work/shots/r9-before/` (before any round 8 item is built). Nothing under
`demo/` was changed. Live states (hero scroll, menus, viewer, first screens) were shot into `.work/r9/design/`.

How to read a finding: **ID** · severity (Blocker / Should / Nice) · size (S / M / L) · flag (`new`, or `r8 Gn` when a
round 8 build item already covers it, in which case only the part G misses is written). Evidence names a shot in
`.work/shots/r9-before/` unless it starts with `design/` (then `.work/r9/design/`).

Measured facts used below (1280 x 800 unless said): Home h1 48 px, every other page h1 52 px, h2 34 px, body 17 px,
labels 14 px. Home hero track 5,398 px tall (half of the 10,976 px page). Footer 699 px at 1280 and 1,794 px at 390.
News page 11,800 px at 1280 and 12,592 px at 390. 159 different photos sit in the main pages' markup, yet
`maint-cabinet-repair` is in 7 of 12 pages and `maint-ceiling-lift` in 6 plus the Services menu on every page.

## 1. Verdict and scores

1. The Home hero is worth the money: a real idea, well made, and the phone version holds up. Nothing else is at its level.
2. Below the hero and on most inner pages the site is tidy but anonymous: the same ruled list, the same eight photos, the same four facts.
3. The weakest pages are the ones a buyer or the boss reads most closely: National accounts (no proof), News (wrong pictures), About (placeholders, icon cards, an empty map box).
4. Round 8 already fixes the loudest faults (tour buttons, Home repeats, placeholders, late photos). This paper is about what it leaves behind.
5. Dark theme is strong on the hero and form pages, and breaks in three places: white logo tiles, pastel 3D stills, a white-outlined call box.
6. Nothing found needs a new font, colour, library or motion. Almost every fix is removing, merging or re-ordering.

Scores out of 5, as shot today.

| Page | 1280 | 390 | Dark | One-line reason |
|---|---|---|---|---|
| Home | 4.0 | 4.0 | 4.0 | Best hero on the site; then seven look-alike bands and the smallest h1 of any page |
| Virtual tour | 3.5 | 3.5 | 3.5 | Model is good; controls jumbled (r8), four huge repeat photos, twelve identical model thumbs |
| Retail build-outs | 3.0 | 3.0 | 3.0 | One photo, then six ruled text rows in a row |
| Ground-up retail | 3.5 | 3.5 | 3.5 | Best service head; the seven-phase spine reads as a plain list |
| Facility maintenance | 3.0 | 3.0 | 2.5 | Text-only first screen; one lift photo three times; white box in dark |
| National accounts | 2.5 | 3.0 | 2.5 | The page for the biggest buyer has one small photo and eleven bullets shared with other pages |
| Projects | 3.5 | 3.0 | 3.5 | Strong photos; captions say "Phase 6, Finished" twelve times; filters and log are r8 |
| Job page | 3.5 | 3.5 | 3.0 | Good proof page; a pastel 3D still glares on the dark page |
| Brand page | 3.5 | 3.5 | not shot | Clear head; the only button sends the buyer to another company's site |
| State page | 3.5 | 3.5 | 3.5 | Clean; "2023-26" breaks in two at 390; table says each town twice |
| News | 2.0 | 2.0 | 2.0 | 55 story-style cards; many pictures do not match their post or are cut-off graphics |
| News item | 2.0 | 2.5 | not shot | One sentence, a cropped graphic, and a heading that promises a before and after and shows none |
| About | 3.0 | 2.5 | 3.0 | Placeholders (r8), icon cards, an empty map box, a closer with two bare links |
| Careers | 3.5 | 3.5 | 3.5 | Best photo on the site in the head; unrelated thumbs on roles, scattered field photos (r8) |
| Request service | 4.5 | 4.5 | 4.5 | Clearest page on the site. Leave it |
| Request a bid | 3.5 | 3.5 | 3.5 | Works; four pieces of chrome before the first question, aside too long |
| Privacy note | 4.0 | 4.0 | 4.0 | Plain and right; right half empty at 1280 |
| About this concept | 3.0 | 3.0 | 3.0 | The pitch page opens with ten colour cards before it says what the concept does |
| 404 | 2.5 | 3.0 | 2.5 | Ten loose text links; shorter than its own footer |

## 2. Findings by page

### Home (`home`)
- **P-home-1** · Should · S · new. The headline is the smallest h1 on the site: 48 px in a 414 px column, against 52 px for "Privacy note". Evidence `design/home-1280-l-y0.jpg`. Fix: at 1100 and up set the Home h1 to `clamp(3.25rem, 2.2rem + 1.9vw, 4rem)` (56 to 64 px), line-height 1.0, still three lines; widen the panel text column to 30rem if "keep them open." would wrap. Below 1100 leave it. Build with G7 and re-check that the panel still ends 60 px higher.
- **P-home-2** · Should · S · new. The stepper box says "Scroll to watch it go up" at every phase, also at phase 7 when there is nothing left to watch. Evidence `design/home-1280-l-y4300.jpg`. Fix: show the hint only while progress is 0; after the first phase change hide it (`hidden`), so the box loses one row (about 30 px) and covers less of the lot.
- **P-home-3** · Nice · S · new. After the phase 7 card the left column is empty for 240 px (`.build__tail` is 30svh) and then the next section adds its own top padding. Evidence `home-1280-light-2.jpg` (gap above "Three ways"). Fix: tail 14svh at 1100 and up, and the first section after the hero gets `padding-top: var(--s-5)`.
- **P-home-4** · Should · S · new. "Latest jobs" is six equal cards with equal type, straight after three equal service rows: no lead. Evidence `home-1280-light-3.jpg`. Fix: the newest job spans two columns (16:9 cover, title at `--step-1`), the next four are normal cards; five jobs, not six. At 390 one column, first card 16:10. Build in the same pass as G5.
- **P-home-5** · Should · S · r8 G14/C24, add. C24 offers the owner calmer light grounds only. In dark theme the built phases sit on a flat dark green slab that is in no palette. Evidence `design/home-1280-d-y2600.jpg`. Add the dark ground to the same owner options (a `--tour-ground` dark value near `--bg2`), shown side by side.
- **P-home-6** · Should · S · new, for the 3D modeler. At phase 1 the store is a see-through blue box with white blobs on the floor; it reads as a render fault. Evidence `design/home-1280-l-y700.jpg`. Hand to `models-review.md`: either solid site elements or none.
- **P-home-7** · Should · S · r8 G9, add. In dark theme the logo wall is 27 bright white tiles, the loudest block on the page. Evidence `home-1280-dark-4.jpg`. See X8.
- Covered by r8 and not repeated here: panel clutter (G7), section count, repeats, facts band, career row (G8), services chart (G6), brand wall and news row (G9), theme button on the phone bar (G1).

### Virtual tour (`tour`)
- **P-tour-1** · Should · M · r8 G13. Controls. Nothing to add.
- **P-tour-2** · Should · M · r8 (K6 model-row fixes), add. K6 stops the row from cutting a card. It does not fix the repeat: at 1280 four identical anchor stills in a row, at 390 twelve identical cards, about 1,100 px. Evidence `tour-1280-light-1.jpg`, `tour-390-light-2.jpg`, `tour-390-light-3.jpg`. Fix: per store type one still (12rem wide) on the left and its jobs as a plain two-column list of links (48 px rows) on the right. Only a job with its own model keeps a thumbnail card, listed first. One "Open the ... model" button per group stays.
- **P-tour-3** · Should · S · new. "Recent projects" is four photos at about 600 x 450 px each, over 1,000 px tall, and they are the same four jobs and covers that lead Home. Evidence `tour-1280-light-0.jpg`, `tour-1280-light-1.jpg`. Fix: one row of four job cards at 1280 (the Home card with the G5 phase line), 2 x 2 at 390. Section drops to about 340 px.
- **P-tour-4** · Nice · S · new. Head: the h1 sits left and the one-line intro floats 300 px to its right on another baseline. Evidence `design/tour-1280-l-first.jpg`. Fix: one grid row, both on a shared last baseline (`align-items: last baseline`), intro right-aligned to the wrap edge and capped at 40ch.
- **P-tour-5** · Should · S · r8 C24. Lawn green ground in light theme is still the loudest colour on the site. Owner option stands; see P-home-5 for the dark ground.

### Retail build-outs (`rbo`)
- **P-rbo-1** · Should · M · r8 G16. Photo band late. Nothing to add.
- **P-rbo-2** · Should · S · new. G16 removes the jump-link row on Facility maintenance only. The same row of seven loose links sits here under the head. Evidence `rbo-1280-light-0.jpg`, `design/first-rbo-1280` in `design/sheet-first.jpg`. Fix: remove `.jump` on this page too, for the same reason. Saves 60 px and makes the four service heads agree.
- **P-rbo-3** · Should · M · new. Six `.rs` rows in a row with the same form and weight. "What we do" is one sentence that repeats the lede. The one thing only NMBOC has, the In-Store Productivity Audit, is a bullet and a grey sentence. Evidence `rbo-1280-light-0.jpg`. Fix: delete the "What we do" row; merge "Building inside an open store" into "How a build-out works" (the audit is its step 2); between the rows set one statement at `--step-2`, full wrap width, `--text`: one sentence about the audit taken from the existing copy (writer confirms). Rows go from six to four.
- **P-rbo-4** · Should · S · new. "Examples" is an h2 with three inline links joined by arrows, so it reads as a breadcrumb, and it touches the navy closer with no space. Evidence `rbo-1280-light-1.jpg`. See X4.

### Ground-up retail (`gu`)
- **P-gu-1** · Should · S · new. The seven-phase spine is this page's signature, but its numbers are 17 px text and each row ends in the same link, "See it in 3D", seven times. Evidence `gu-1280-light-0.jpg`, `gu-390-light-0.jpg`. Fix: numerals at `--step-2` (34 px), weight 600, `--accent`, tabular, in a 3.5rem column; phase name at `--step-1`. Each phase name becomes the link to `tour.html?phase=N` (48 px target) and the seven repeated links go. One arrow link under the section intro: "See these phases in 3D".
- **P-gu-2** · Should · M · r8 G16. Photo band late. Nothing to add.
- **P-gu-3** · Should · S · new. The closer is a slogan set as a quote and signed "NMBOC": the company quoting itself. Same on Projects. Evidence `gu-1280-light-2.jpg`, `proj-1280-light-2.jpg`. See X2.
- **P-gu-4** · Nice · S · new. The finished-store photo beside "What's included" bleeds off the left edge and stops at an x that matches no column. Evidence `gu-1280-light-1.jpg`. Fix: photo spans grid columns 1 to 7 (bleed left kept), list columns 9 to 12.

### Facility maintenance (`fm`)
- **P-fm-1** · Should · M · new. First screen is words and a boxed phone number; the first photo starts at y 570. Once G16 removes the jump row, the left side under the lede is empty. Evidence `design/sheet-first.jpg` (second tile), `fm-1280-light-0.jpg`. Fix: pull "What we look after" up into the head. Head row stays (h1 and lede left, call block right). Directly under it, gap `--s-5` instead of `--section`: the still on the left and the list on the right. The h2 "What we look after" moves to the top of the list column; its two grey lines become the still's caption. The photo top rises about 200 px, into the first screen.
- **P-fm-2** · Should · S · new. Five list items each end in "Request service for this". Evidence `fm-1280-light-0.jpg`, `fm-390-light-0.jpg`. Fix: each item title is the link ("Heating and cooling" with the arrow, 48 px row), the five link lines go, and one line closes the list: "Each one opens the service form with the problem chosen." About 150 px shorter at 390.
- **P-fm-3** · Should · S · new. The lift photo is the head still, the third "Maintenance photos" tile, the Services menu card and Home phase 7. Evidence `fm-1280-light-0.jpg`, `fm-1280-light-1.jpg`. Fix: swap the tile here; see X1.
- **P-fm-4** · Should · S · new. In dark theme the call block has a 2 px near-white outline, the brightest thing in the first screen. Evidence `fm-1280-dark-0.jpg`. Fix: 1 px `--line` border and a 3 px `--accent` top rule in both themes.
- **P-fm-5** · Should · M · r8 G16. Jump row out, photo band up. Nothing to add.

### National accounts (`na`)
- **P-na-1** · Should · M · r8 G16, add. G16 adds a photo band lower down. The head still has no picture: the right column is the four facts that Home, About and the bid page also show. Evidence `na-1280-light-0.jpg`. Fix: head right column becomes one framed photo (4:3, crop marks, `.sig`) of a finished national-brand storefront not used in another page head; the four facts become one ruled row of four under the logo strip. At 390: h1, lede, button, photo, facts, logos.
- **P-na-2** · Should · S · new (writer). "What's included" lists eleven bullets; nine of them are on Retail build-outs or Ground-up word for word (13-month warranty, milestone tracking, trade partner network). A buyer who opens two pages sees the template. Evidence `na-1280-light-0.jpg` against `rbo-1280-light-0.jpg`, `gu-1280-light-1.jpg`. Fix: keep the five lines that are only true of a multi-site program (one team for many stores, brand standards held across locations, reporting you can share, one number for service, national trade network); name the three services in one sentence with links.
- **P-na-3** · Should · S · new. Page tail: "Brands we build for" is three job links, not brands, set as an arrow chain and touching the closer. Evidence `na-1280-light-1.jpg`. Fix: an `.rs` row labelled "Examples" like the other service pages; see X4.
- **P-na-4** · Should · S · new. Dark theme: eight white logo tiles in the first screen. Evidence `na-1280-dark-0.jpg`. See X8.
- **P-na-5** · Nice · S · new. None of the eight h2s has the dimension rule, while About and Ground-up use it. See X3.

### Projects (`proj`)
- **P-proj-1** · Should · M · r8 G15. Filters, log, feature tile, one caption pattern. Nothing to add to those.
- **P-proj-2** · Should · M · new. The default grid is sixteen finished exteriors and sales floors, most with no brand. The site's whole idea, a store being built, is missing from the first screen of the proof page. Evidence `proj-1280-light-0.jpg`. Fix: default order is one cover per job, newest first (the `jobs.json` covers Home uses), then the remaining photos. Photos with no known job go after the jobs.
- **P-proj-3** · Should · S · new. Closer is a self-quote signed "NMBOC". Evidence `proj-1280-light-2.jpg`. See X2.
- **P-proj-4** · Nice · S · new. Viewer: the header says "6 photos from this job", but the strip under the photo, titled "Related work", shows other jobs. Evidence `design/proj-open-1280-l.jpg`. Fix: the strip first shows this job's other photos under "More from this job", then "Related work".

### Job page (`extra/job-*`)
- **P-job-1** · Should · L · r8 G12. Head facts, phase index, captions, headings, empty band above the breadcrumb. Nothing to add.
- **P-job-2** · Should · M · new. "In 3D" is a pastel daylight render, 570 x 430 px, bleeding off the left edge. On the dark page it is a sky-blue and lime slab on near-black. Evidence `design/job-1280-light-1.jpg`, `design/job-1280-dark-0.jpg` (bottom). Fix: no bleed; the still sits in the grid at 30rem max with a 1 px `--line` border and G12's caption. In the final re-shoot of the 21 stills, render with a clear background (alpha WebP), so the still sits on `--bg2` in both themes with no sky and no lawn.
- **P-job-3** · Nice · S · new. Related cards say the town twice ("Ross, Howell, NJ" then "Howell NJ · October 2026"). Evidence `design/job-1280-light-1.jpg`. Fix: second line is "October 2026 · In construction". Same cards on state pages.

### Brand page (`extra/brand-*`)
- **P-brand-1** · Should · S · new. The only button in the head is "Visit the Burlington website". It sits where the main action belongs and sends the buyer away. Evidence `design/brand-1280-light-0.jpg`. Fix: head actions are `.btn` "Request a bid" and an arrow link "All projects". The brand's own site becomes a plain text link at the end of the page, or goes.
- **P-brand-2** · Should · S · new. Head numerals read "2 / MD / 2026": a state code and a year at 52 px look like data and say little. Fix: numerals only for counts: "2 jobs", "13 photos"; the third cell is a word-size fact, "Latest post November 2026". The state is already in the lede.
- **P-brand-3** · Nice · S · new. "Jobs for Burlington" stretches three columns over 1,213 px and the Job and Town columns say the same words. Evidence `design/brand-1280-light-0.jpg`. Fix: columns Town (the link), Status, Posted, Photos; table capped at 52rem. Same table on state pages.
- **P-brand-4** · Should · S · new. "More Burlington photos" is a section for one photo with an empty right half. Evidence `design/brand-1280-light-1.jpg`. Fix: fewer than three loose photos join the last gallery group; the section and its h2 are not rendered.

### State page (`extra/where-*`)
- **P-where-1** · Nice · S · new. At 390 the numeral "2023-26" breaks into "2023-" and "26". Evidence `design/where-390-dark-sheet0.jpg`. Fix: `white-space: nowrap` and the word-size style for facts that are not counts; or write "Since 2023".
- **P-where-2** · Nice · S · new. Job and Town columns repeat each other. Same fix as P-brand-3.
- **P-where-3** · Should · S · new. Foot links run as an arrow chain: "We work nationwide from Ivyland, PA → New York → Maryland → Pennsylvania". Evidence `design/where-1280-light-1.jpg`. See X4.

### News (`news`)
- **P-news-1** · Blocker · M · new. Many card pictures do not belong to their post, or are broken crops. "Team birthdays" sits on an empty store, "Thanksgiving thanks" on the headquarters, "Barnes & Noble at Noble Town Center" on plain blue sky. Square Instagram graphics are cropped to portrait so the logo is cut ("National Mai / and Build Ou"). Video posts carry a large play glyph that plays nothing. Evidence `news-1280-light-0.jpg`, `design/rem1280-a.jpg`, `design/dark1280-b.jpg` (right half), `design/rem390-3.jpg`. A buyer reads this as filler. Fix: only Project posts keep a photo card. Team, Holiday, Event and Hiring posts become text rows with no image: date, type, title, "View post", in a ruled list grouped by month (the Projects job-log row). A square graphic is never cropped: show it whole (`object-fit: contain` on `--bg2`) or leave the image out. Remove the play glyph.
- **P-news-2** · Should · M · new. One card, 55 times, nearly 12,000 px at both widths. Months with two or seven posts leave empty cells. Evidence `news-1280-light-1.jpg`, `news-1280-light-3.jpg`. Fix: the page opens on "Project updates" (23 posts): landscape 4:3 cards, three across at 1280, two at 640, one at 390, twelve shown and then a "Show more" button. Under it, "Company news" as the ruled text list from P-news-1. Target under 4,500 px at 1280.
- **P-news-3** · Should · S · new. News cards put white text on a photo over a dark gradient. It is the only card on the site that does, and `DESIGN.md` section 9 rules out both gradients and text on a photo without a solid panel. Evidence `news-1280-light-0.jpg`, Home row in `home-1280-light-4.jpg`. Fix: one card for photos site-wide: picture, then caption under it (date and type at 14 px `--muted`, title 17 px weight 600). The Home news row (G9) uses the same card.
- **P-news-4** · Nice · S · new. At 390 the Type chips run off the right edge and the last one is cut ("Hi"). Descriptions are cut mid-sentence with "...". Evidence `news-390-light-0.jpg`. Fix: chips wrap to two rows as on Projects; drop the description line on cards.

### News item (`extra/newsitem-*`)
- **P-newsitem-1** · Blocker · S · new. The h2 reads "Before and after: TJ Maxx remodel in Langhorne, PA". Under it are only the links to the newer and older post. It promises a before-and-after and shows nothing. Evidence `design/newsitem-1280-light-0.jpg`; source `public/news/tj-maxx-remodel-in-langhorne-pa.html` line 113. Fix: h2 "More news", labels "Newer" and "Older".
- **P-newsitem-2** · Should · S · new. The picture is a square Instagram collage in a bleeding frame, so the NMBOC anniversary logo is cut at the right edge. Evidence same shot. Fix: graphics sit whole in a square frame inside the grid (no bleed, `object-fit: contain`); only photos bleed.
- **P-newsitem-3** · Should · M · new. The page is one sentence and a link out. The facts row ("Mar 4, 2026 / Project / Instagram") repeats the line above the h1. Fix: drop the facts row. When the post names a job in `jobs.json`, show that job's card ("See this job"). Add three more posts of the same type. A post with neither gets no page of its own: its card links straight to the original post.
- **P-newsitem-4** · Nice · S · new. At 390 the breadcrumb wraps and the last line starts with a lone "›". Evidence `design/newsitem-390-light-sheet0.jpg`. Fix: below 640 hide the current-page crumb. Same crumb on job, brand and state pages.

### About (`about`)
- **P-about-1** · Blocker · M · r8 G17. Placeholder cards and pills, initials tiles, three statements, the stray "Safety" row. Nothing to add to those.
- **P-about-2** · Should · S · new. "What you can count on" is six line icons in circles with a bold title and two lines: the most template-looking block on the site. With the three placeholders hidden (G17), the three left are Nationwide, 13-month and 24/7 for the third time (head facts, Home band). Evidence `about-1280-light-1.jpg`, `about-390-light-2.jpg`. Fix: delete the section. Head facts become 25 years · 13-month warranty · 24/7 response · Nationwide.
- **P-about-3** · Should · S · new. "Our headquarters" holds a Google Maps iframe. It shows as an empty grey box in every shot, it is the only third-party request on the site (`DESIGN.md` section 9; the CSP opens `frame-src https://www.google.com` for it), and it repeats "Where we work" one section up, which already has a map and the HQ photo. Evidence `about-1280-light-2.jpg`, `about-390-light-4.jpg`; source `about.html` line 96. Fix: delete the iframe and the sub-block. Address and "Open in Google Maps" go under the HQ photo caption in "Where we work". Then the CSP `frame-src` can close.
- **P-about-4** · Should · S · new. The closer is a navy strip holding two small text links and no heading. It looks like a section that failed to load. Evidence `about-1280-light-2.jpg`. See X2.
- **P-about-5** · Should · S · r8 G17, add. G17 swaps the head photo. At 390 the frame is a 390 x 490 portrait, a full phone screen of whatever is put there. Evidence `about-390-light-0.jpg`. Fix: below 820 the head photo is `aspect-ratio: 16 / 10`.
- **P-about-6** · Nice · S · new. At 390 the table header "Jobs" breaks into "Jo" and "bs". Evidence `about-390-light-3.jpg`. Fix: `th { white-space: nowrap }` and a 3.5rem minimum for that column.

### Careers (`careers`)
- **P-careers-1** · Blocker · M · r8 G17. False "Placeholder photos" pill, three "OWNER TO FILL" boxes, staggered "Kinds of work", scattered "A day in the field". Nothing to add to those.
- **P-careers-2** · Should · M · r8 G17, add. G17 swaps two thumbnails. All ten are unrelated to their role (Welder is a storefront, Project Manager Assistant is a shopping centre), and they leave a 400 px dead gap between title and Apply. Evidence `careers-1280-light-0.jpg`. Fix: no thumbnails. At 1280 two columns as `DESIGN.md` asks: "Field" (5) left, "Office" (5) right, column heading replaces the per-row label, each row title and Apply button. At 390 one column, Apply on the title's line when the title fits one line. List height about 420 px at 1280 (800 today) and 850 px at 390 (1,300 today).
- **P-careers-3** · Should · S · new. The same steps twice: "How hiring works" (four steps) and "What happens next" (three steps) 400 px apart. "About 2 minutes" is said three times on the page. Evidence `careers-1280-light-2.jpg`. Fix: delete the "What happens next" box; say "2 minutes" in the head ledger and the form heading only.
- **P-careers-4** · Nice · S · new. "Apply now / Email us" sits 60 px above the form it scrolls to. Evidence `careers-1280-light-2.jpg`. Fix: remove the button pair there; keep the "Prefer email?" line.
- Keep: the head photo and its panel. Best first screen of any inner page.

### Request service (`rs`)
- **P-rs-1** · Should · S · r8 G1. Form fixes. Nothing decorative is proposed here, by rule.
- **P-rs-2** · Nice · S · new. The FAQ label column is about 160 px here and on Request a bid, and 16rem on service pages and Careers. Evidence `rs-1280-light-1.jpg` against `fm-1280-light-1.jpg`. Fix: one width, 16rem, in the shared FAQ rule.
- No other finding. Head, emergency steps and form are right.

### Request a bid (`rab`)
- **P-rab-1** · Should · S · new. Before the first question there are four pieces of chrome: a "Prefer to talk? Call" strip, the progress row, "Step 1 of 4: Project" with a rule, and the "Nothing is sent" strip. Evidence `rab-1280-light-0.jpg`, `rab-390-light-0.jpg`. Fix: remove the "Prefer to talk?" strip (the aside says it 300 px to the right and the closer says it again); the legend keeps its words and loses the trailing rule. Progress row and "Nothing is sent" stay.
- **P-rab-2** · Should · S · new. The aside has five small sections and is taller than the step it sits beside. "Good to know" is the four facts again. Evidence `rab-1280-light-0.jpg`. Fix: three sections: "What helps us quote", "After you send it", "Prefer to talk?" (with the store-emergency sentence as its last line). The phone number then shows four times on the page, not six.
- **P-rab-3** · Nice · S · new. The head drawing is a generic sheet, not the store from the hero. See Amaze 3.

### Privacy note (`priv`)
- **P-priv-1** · Nice · S · new. Each form name could link to its form ("Service request form" to `request-service.html`). Evidence `priv-1280-light-0.jpg`.
- **P-priv-2** · Nice · S · new. At 1280 the right 45% is empty to the fold. Fix: the three form sections as one three-column ruled row at 1100 and up; the page then fits one screen. Optional.
- No other finding. Leave it plain.

### About this concept (`feat`)
- **P-feat-1** · Should · S · new. This is the page the owner will show at work. It opens with ten palette cards before it says what the concept does; at 390 that is a screen and a half. Evidence `feat-1280-light-0.jpg`, `feat-390-light-0.jpg`. Fix: order is lede, "What is in the concept", "Facts to confirm with NMBOC", then "Try the color sets" last.
- **P-feat-2** · Should · M · new. Sixteen features in one even two-column list, each with two tiny labels and a link; "Home" is linked twice and "Request service" three times. Evidence `feat-1280-light-0.jpg`, `feat-1280-light-1.jpg`. Fix: four headed groups of four: "For a store that needs service", "For a buyer planning work", "For a job seeker", "Under the hood". Number at `--step-1` in `--accent`; "What it does" and "Why it helps" become two plain sentences with no labels; one link per group to the page that shows it best.

### 404 (`e404`)
- **P-404-1** · Should · S · new. Ten text links wrap across two rows under the h1 and look unstyled; `DESIGN.md` asks for three actions. Evidence `e404-1280-light-0.jpg`. Fix: three buttons (`.btn` Request service, `.btn-2` Go to Home, `.btn-2` Call 888-340-6900 with the phone glyph) and one line of four text links: Projects, Virtual tour, Services, Careers.
- **P-404-2** · Nice · S · new. The page body is about 190 px and the footer 385 px. Fix: `main { min-height: 60svh }` with the block centred. See Amaze 3.

## 3. Site-wide patterns

- **X1 · Eight photos carry the site.** · Should · M · new. `maint-cabinet-repair` is in the markup of 7 of 12 main pages, `maint-ceiling-lift` in 6 and in the Services menu on every page, the Sierra storefront leads Home (twice), Projects, Tour (twice) and News. There are 159 photos to draw from. Fix: a photo budget checked at build time, extending G8's Home test: a photo may lead one page head only, and may show on at most three main pages (slideshows and the Projects grid excluded). The photo-editor re-picks the offenders; no new photos are needed.
- **X2 · Closers.** · Should · M · new. Six closer styles, three of them weak: About's strip with two bare links; the self-quote signed "NMBOC" on Ground-up and Projects; the thin slogan strip on Facility maintenance. Fix: two closers only. (A) Action band on `.sec.dark` for Home, the four service pages, Projects, About, Careers and Tour: h2 as a plain question or statement, one line, one button, one text link. (B) Plain next-pair ("Where to next?") for utility and generated pages. No closer without a heading, no cite line. Wording stays different page to page; the form is shared.
- **X3 · Dimension rule on h2.** · Should · S · new. On one page some h2s have the rule and some do not: About 3 of 6, Facility maintenance 3 of 6, Home 3 of 7, Careers 4 of 7, Retail build-outs and National accounts 0. Fix: one rule in `site.css`: the rule sits over every section-level h2 in `main`; never over an h2 inside a card, panel, form, the closer, or a month label.
- **X4 · Arrow chains.** · Should · S · new. Link rows such as "Examples", "Brands we build for", state foot links and related links are inline links with an arrow after each, so they read as steps, and they often touch the next band. Fix: one `.link-row`: `display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-4)`, each link a 48 px target with its own arrow nudged by G4; on service pages the row is an `.rs` row with a left label; the section keeps `padding-bottom: var(--section)`.
- **X5 · The same link text many times in one list.** · Should · S · new. "See it in 3D" x7, "Request service for this" x5, "Photos" x17, "View post" x55. Fix: the item title is the link; one sentence explains the list. Also better for screen readers, which hear seven identical link names today.
- **X6 · One ruled list for everything.** · Should · M · new. The service pages run six or seven `.rs` rows in a row. Fix: at most four `.rs` rows per page, one statement at `--step-2` per page, the G16 photo band in the middle, and no row that only repeats the lede.
- **X7 · Phone footer.** · Should · S · new (r8 noted "trim when the footer is next touched"; G11 touches it). At 390 the footer is 1,794 px, over two screens, on every page. Evidence `home-390-light-7.jpg`, `design/rem390-1.jpg`. Fix below 640: logo max-width 9rem; "Pages" in two columns (six rows); "More" and "Follow us" side by side. Target 1,100 px or less.
- **X8 · Dark theme glare.** · Should · S · new. White logo tiles on Home (27), National accounts (8) and brand pages (6). Fix: a token `--logo-tile` in the token blocks: white in light, a soft off-white in dark (about 88% white mixed into `--bg`); no tile border in dark; logos unaltered. Plus P-job-2 (stills) and P-fm-4 (call box).
- **X9 · Four facts, seven homes.** · Should · S · new. "25 years · 24/7 · 13-month · Nationwide" is a block on Home, the About head, the About cards, the National accounts head, the bid aside and Careers. Fix: as a block on Home (G8's line) and About's head only; elsewhere one sentence or nothing.
- **X10 · Light strip under the dark footer at 390.** · Nice · S · new. The body's bottom padding for the action bar shows page grey under the navy footer. Evidence `design/rem390-1.jpg`. Fix: the footer carries that padding (`padding-bottom: calc(var(--bar) + env(safe-area-inset-bottom))`), not the body.

## 4. Amaze shortlist (for the jury)

All five are still images or tiny behaviours. None adds a font, colour, library, request or timer.

1. **Drawn and built heads on the service pages.**
   - What: the head figure on Retail build-outs, Ground-up and Facility maintenance becomes one frame split by a hard vertical seam: left third the line drawing of that page's phase, right two thirds the real photo. No slider, no motion.
   - Where: the three service heads at 820 and up; photo only at 390.
   - Why: round 8's own idea ("the plan and the proof") finally shows above the fold, and three plain heads join the hero's family.
   - Cost: M. `blueprint.mjs` already draws a phase; three small inline SVGs (about 4 KB each) with staleness tests.
   - Risk: breaks r8's "drawing only in the footer" cap, so the jury must lift it; the seam must not cut a face or a sign.
2. **Projects opens as a job wall.**
   - What: the first section of Projects is all 17 jobs as cards (cover, brand and town, date, G5 phase line), newest first; the photo grid becomes the second section.
   - Where: `projects.html`.
   - Why: buyers think in jobs. Seventeen dated jobs with their phase lines is the strongest proof the site owns, and today it is a text table at the bottom.
   - Cost: M. Same card and data as Home. The job log table can then go.
   - Risk: a fifth home for the phase dots (r8 cap says four); page gets longer unless the grid starts at 8 photos.
3. **Real blueprint in place of stand-in drawings.**
   - What: the bid page's generic drawing sheet and the 404's empty head use a crop of the hero's own generated blueprint, still, `aria-hidden`.
   - Where: `request-a-bid.html` head (same frame), `404.html` right side at 820 and up.
   - Why: two text-led pages gain the signature for no weight; the 404 line can then be "This page is not on the drawings."
   - Cost: S. The partial exists.
   - Risk: same cap as idea 1; low otherwise.
4. **Phase 7 chips point at the model.**
   - What: on Home phase 7, hover or focus on a "Request service for" chip (Roof, Lighting...) puts the existing ring on its hotspot, 180 ms, `--ease-pen`; leaving removes it.
   - Where: Home hero, 1100 and up.
   - Why: the one place where words and the 3D model answer each other. It is the "second look" the owner asked for, made from parts that exist.
   - Cost: S to M. `hero-care.js` already owns the hotspot buttons.
   - Risk: must not run work on the main thread while the hero scrolls; no effect on touch; skipped under reduced motion.
5. **Full-screen tour for a meeting.**
   - What: one "Full screen" button in the tour panel head (not in the toolbar) that puts the stage and stepper full screen with the native Fullscreen API; Esc leaves.
   - Where: `tour.html`, 820 and up.
   - Why: when the owner shows this at work, the tour on a wall screen is the moment that amazes.
   - Cost: S to M.
   - Risk: one more control on the busiest page, against G13's "remove before adding", so the jury decides; hidden where the API is missing.

## 5. Already good, do not touch

- Home hero: the drawing that builds on scroll, the photo per phase, the headline words, the 390 first screen and strip.
- Request service, all of it.
- Careers head (crew photo with the panel) and Ground-up head (steel frame with the panel).
- Services menu with four photos; phone menu; the phone bottom bar's four actions.
- Brand and state page heads: breadcrumb, label, h1, lede, big counts.
- Forms: labels, hints, "(required)", the "Nothing is sent" line, the step form.
- The seven phase names, the 911-first line, the concept bar sentence, real job captions.
- Type family, palette, 48 px targets, focus rings, reduced-motion handling.
