# Round 9 review 1 (designer, 2026-12-11)

Read-only review of the built result. Nothing under `demo/` was changed, no git, no build.
Looked at: every page in `.work/shots/r9-after/` at 1280 light and 390 light in full, the first chunk of each in dark, the
`extra/` job, brand, state and news item pages, the 3D sheets in `.work/shots/r9-models-after/` and `.work/shots/r9-c5/`, and
the order shots where a change was ordered. One short headless Chrome session (one instance, closed) for states the shots
cannot show: hero mid-scroll, Services menu, phone menu, tour at phase 7, close-ups. Those are in `.work/r9/design2/live/`
(script `.work/r9/design2/look.mjs`).

Evidence names a file in `.work/shots/r9-after/` unless it starts with `live/` (then `.work/r9/design2/live/`) or another folder.

## 1. Verdict and scores

1. The site moved up a full step. News, Facility maintenance, About, Careers, Projects and Tour are no longer the weak pages; News went from the worst page to a calm, honest one.
2. Home is now something to show with pride: bigger headline, quiet stepper, the chart reads at once, the brand wall and footer drawing are right. Three small faults sit in plain view: a cut NMBOC logo in the first news card, a step in the Latest jobs lead row, three Pause buttons on three small thumbnails.
3. It is one family in chrome (closers, heading mark, footer, job card) but not yet in pages. Everything marked P2 was left as it was, so Retail build-outs, Request a bid, About this concept, 404 and the brand and state pages now look a round older than their neighbours.
4. New problems made today: two different "lead job" cards (Home and Projects), white boxes around two client logos in dark theme, an orphan text row on News, a heading sitting on its rule on two pages, the heading mark doubling up with heavy rules on Privacy.
5. Nothing regressed in a serious way. Request service is untouched and still the clearest page. Phones are better than laptops on Projects and News.
6. The loudest thing left is not a bug: the lime ground under a baby-blue sky in the hero phases 3 to 6 and on the tour. That is owner option O1 and it is the single biggest gain still open.

Scores out of 5. Before is 1280 / 390 / dark from `critique-pages.md`.

| Page | Before | After 1280 | After 390 | After dark | One-line reason |
|---|---|---|---|---|---|
| Home | 4.0 / 4.0 / 4.0 | 4.5 | 4.5 | 4.0 | Hero, chart, wall and footer are right; cut logo in news card, step in jobs row; white boxes on two logos in dark |
| Virtual tour | 3.5 / 3.5 / 3.5 | 4.0 | 4.0 | 4.0 | Controls calm, page 3,862 px (was 4,451); lime ground still loud; phone model tags cover their pictures |
| Retail build-outs | 3.0 / 3.0 / 3.0 | 3.5 | 3.5 | 3.5 | Photo band and closer help; jump row and eight ruled rows still there (H5 not built); page got 430 px longer |
| Ground-up retail | 3.5 / 3.5 / 3.5 | 3.5 | 3.5 | 3.5 | Closer fixed; the spine is still a plain list with "See it in 3D" seven times |
| Facility maintenance | 3.0 / 3.0 / 2.5 | 4.0 | 4.0 | 4.0 | Photo in the first screen, titles are the links, quiet call box; one heading sits on its rule |
| National accounts | 2.5 / 3.0 / 2.5 | 3.5 | 3.5 | 3.5 | Real storefront in the head, five honest lines; two near-same headings, a gap in the head |
| Projects | 3.5 / 3.0 / 3.5 | 4.0 | 4.5 | 4.0 | Job wall is strong proof; phone rows are the best list on the site; lead card at 1280 has a hole |
| Job page | 3.5 / 3.5 / 3.0 | 4.0 | 3.5 | 3.0 (r9-e2 shot) | Phase rail works; long names break in the rail; "In 3D" still bleeds and leads its own heading on phones |
| Brand page | 3.5 / 3.5 / - | 3.5 | 3.5 | not shot | Only the closer changed; "2 / MD / 2026" and the off-site button remain (H13 not built) |
| State page | 3.5 / 3.5 / 3.5 | 3.5 | not shot | not shot | Same: "2023-26", wide table, town said twice |
| News | 2.0 / 2.0 / 2.0 | 4.0 | 4.0 | 4.0 | Photo cards for projects, ruled list for the rest, 4,404 px (was 11,800); one orphan row |
| News item | 2.0 / 2.5 / - | 3.0 | 3.0 | not shot | Heading and links fixed; the picture is still a cut graphic and touches the header |
| About | 3.0 / 2.5 / 3.0 | 4.0 | 4.0 | 4.0 | Navy head with facts, no icon cards, no placeholders; map box is empty in shots but renders in a real browser (log D3) |
| Careers | 3.5 / 3.5 / 3.5 | 4.0 | 4.0 | 4.0 | Apply in the head, Field and Office columns, one set of steps; closer repeats the form above it |
| Request service | 4.5 / 4.5 / 4.5 | 4.5 | 4.5 | 4.5 | Unchanged where it matters. Leave it |
| Request a bid | 3.5 / 3.5 / 3.5 | 3.5 | 3.5 | 3.5 | H17 not built: call strip, five aside blocks; one aside heading sits on its rule |
| Privacy note | 4.0 / 4.0 / 4.0 | 3.5 | 4.0 | 3.5 | Heading marks plus heavy rules double up; a little busier than before |
| About this concept | 3.0 / 3.0 / 3.0 | 3.0 | 3.0 | 3.0 | H18 not built: still opens on ten colour cards; two lines are no longer true; closer has no heading |
| 404 | 2.5 / 3.0 / 2.5 | 2.5 | 3.0 | 2.5 | H18 not built: ten loose links |

Did each built item do its job, by eye:

| Item | Result |
|---|---|
| H1 News | Yes. Under budget at both widths. Misses: an orphan text row (R18); graphics are whole in CSS but the stored files are already cut (R1, R2) |
| H2 News items | Partly. "More news", Newer and Older are right. Graphic rule not met on the sample page (R2) |
| H3 Facility maintenance | Yes. Still top at y 408 at 1280 by 800. One tight heading (R15) |
| H4 National accounts | Mostly. Photo, sentence, five lines are right. "Brands we build for" was kept as the photo band heading (R14) |
| H6 closers, link rows, heading mark | Yes on main pages. Missing heading on About this concept (R6); news item closer uses links, not buttons (R2); mark is too much on Privacy (R23) |
| H7 phone footer | Yes. No light strip, two columns, drawing sits well |
| H8 dark logo tiles | Tone is right. New fault: logo files with a white background now show a white box (R12) |
| H10 About, H11 Careers | Yes |
| H12 Projects job wall | Yes on phones. Lead card at 1280 is a different design from Home's and reads as a missing picture (R3). Viewer strip not built (R20) |
| H14 Tour sections | Yes. Recent projects one row, models compact. Phone tags (R19) |
| H15 Home | Yes: headline, hint, tail, five jobs. Lead row leaves a step (R4) |
| H16 hero phases 1 and 2 | Yes. Reads as a site with footings, soil and an excavator; the building is edge lines only (`.work/shots/r9-c5/after-sheet-1280.jpg`) |
| H22 slideshows | Works, but three loops with three Pause buttons on Home's small chart photos is too much (R11) |
| r8 G6 chart, G9 wall, G11 footer drawing, G13 tour controls, G12 job rail | All read well. G12 names break in the rail (R8) |

## 2. Fix list for one pass

25 items. Tracks as in r8 ruling section 7: A shared chrome, B Home, C tour and 3D, D pages, E generated pages and tools.
No item needs a file from another track. Where two tracks meet, the note says who goes first.

| ID | Page | What is wrong | Evidence | Exact fix | Sev | Size | Track |
|---|---|---|---|---|---|---|---|
| R1 | Home, news row | First card is a square event graphic whose own file is cut: "NMB", "2", "National Mai / and Build Out". It is also taller than the two photo cards, so the three captions sit on three lines. | `home-1280-light-4.jpg`, `home-390-light-5.jpg`, `live/home-1280-news.jpg` | In `news-core.js` the Home row takes Project posts that have a photo only (the same set as the News page cards), newest first, all in the 4:3 card. No graphic ever shows on Home. Move the two arrow buttons up beside "All news" on the heading line so the row ends on the captions (saves about 70 px). | Blocker | S | B |
| R2 | News item pages, news data | The stored picture of a graphic post is a cut square (576 by 576, logo cut at the right), so `contain` cannot save it. At 1280 it also runs up to the header. Closer here is two text links while every other "Where to next?" has two buttons. | `extra/newsitem-1280-light.png`, `extra/newsitem-390-light.png`, `live/newsitem-1280-top.jpg` | `news-images.mjs`: mark a post `graphic` when its picture is a logo or collage graphic (photo editor's list); a `graphic` post gets no picture anywhere (text head on its own page, text row on News). Photo posts keep the bleed. Any picture that stays sits in the grid with `var(--s-5)` above it, never against the header. Closer: `.btn` "All news", `.btn-2` "All projects". | Should | M | E |
| R3 | Projects, lead job at 1280 | Lead card is a second design: cover in column 1, words in column 2 with about 215 px of empty space above them. It reads as a missing picture. Home's lead is a wide cover with words under it. (In one live capture the cover also stayed on its grey placeholder; the absolute-positioned picture is a risk.) | `proj-1280-light-0.jpg`, `live/proj-1280-top.jpg` | `seo-pages.css` `.jw-lead`: same lead as Home. Cover spans both columns at 16:9, date, title at `--step-1` and phase line under it. Drop `picture { position: absolute }` and the two-column inner grid. The card beside it stretches its cover to the lead cover's height (see R4, same rule). 17 jobs still fill 18 cells. `sizes` for the lead becomes `(min-width: 1100px) 806px`. | Should | S | E |
| R4 | Home, Latest jobs | Lead cover is 804 by 452, the card beside it 394 by 296, so about 155 px of empty band sits under the small card and the captions do not line up. | `home-1280-light-3.jpg`, `live/home-1280-jobs.jpg` | `hero.css` line 318 block: at 640 and up the lead and its neighbour share two subgrid rows (cover, words): `grid-row: span 2; display: grid; grid-template-rows: subgrid`. The neighbour's `.frame` gets `aspect-ratio: auto; height: 100%` (image already `object-fit: cover`). Covers end on one line, captions start on one line. | Should | S | B |
| R5 | Retail build-outs | Now the half-converted service page: jump row of seven links, a "What we do" row that repeats the lede, eight ruled sections each with the heading mark. | `rbo-1280-light-0.jpg`, `rbo-390-light-0.jpg` | Build r9 H5 as ruled: remove `.jump`; delete the "What we do" row; merge "Building inside an open store" into "How a build-out works" (the audit is step 2); one `--step-2` statement about the In-Store Productivity Audit, NMBOC's own words only. At most four `.rs` rows. | Should | M | D |
| R6 | About this concept | The page shown at work opens with ten colour cards. Item 9 says "a short log of recent jobs" and "without naming clients": neither is true now. Closer is two buttons with no heading. The phase sentence hangs as a loose grey paragraph. | `feat-1280-light-0.jpg`, `feat-1280-light-1.jpg`, `feat-1280-light-2.jpg`, `feat-390-light-0.jpg` | Build r9 H18 for this page: order lede, "What is in the concept", "Facts to confirm with NMBOC", "Owner notes", "Try the color sets" last. Four headed groups of four, number at `--step-1` in `--accent`, two plain sentences, one link per group. Rewrite item 9 to say what is built: a job wall with dated jobs and their photos. Phase sentence goes under the "What is in the concept" heading as its intro. Closer B with the h2 "Where to next?". | Should | M | D |
| R7 | Brand and state pages | Untouched: the only head button leaves the site; "2 / MD / 2026" and "2023-26" as big numerals; three-column table 1,200 px wide saying each town twice; a section for one photo. | `extra/brand-1280-light.png`, `extra/brand-390-light.png`, `extra/where-1280-light.png` | Build r9 H13 as ruled: `.btn` "Request a bid" and arrow link "All projects" in the head, brand site as a plain link at the end; numerals for counts only ("2 jobs", "13 photos"), third cell word-size ("Latest post November 2026", "Since 2023"); table Town, Status, Posted, Photos at max 52rem; fewer than three loose photos join the last group. State foot row: first link reads "All states", not a sentence. | Should | M | E |
| R8 | Job page, phase rail | Long names break badly in the narrow rail: "Mechanical, electrical / and plumbing rough- / in", "Close-in and / finishes", with the count pushed to the far edge. | `extra/job-1280-light.png`, `live/job-1280-photos.jpg` | Rail column 21rem (today about 19rem); name and count stack (count on its own 14 px line under the name) so the name has the full width; `hyphens: none` and a `nobr` on "rough-in". Rows stay 48 px or taller. | Should | S | E |
| R9 | Job page, "In 3D" | Still 731 by 550, bleeding off the left edge, the largest object on the page and not this building. On phones the picture and its caption come before the "In 3D" heading. | `live/job-1280-3d.jpg`, `extra/job-390-light.png` | r9 H19 layout part: no bleed, still in the grid at max 30rem with a 1 px `--line` border, heading and link beside it at 820 and up. Below 820 the order is heading, sentence, still, caption, link. | Should | S | E |
| R10 | Job and state pages, related cards | A fourth job card: underlined title, "Ross, Howell, NJ" then "Howell, NJ · October 2026", no phase line. Home, Tour and Projects all use the shared card. | `live/job-1280-related.jpg`, `extra/where-1280-light.png` | Use the shared `jobCard()` here too: cover, "October 2026 · In construction" (status only where the post states it), title as the link, phase line. Three across at 1100, two from 640, compact rows below. | Should | S | E |
| R11 | Home, services chart | Each of the three 176 by 132 thumbnails runs its own slideshow with a 48 px Pause button on it: three moving pictures and three buttons beside a chart that should be read. | `home-1280-light-2.jpg`, `live/home-1280-ways.jpg` | `index.html`: the three chart photos are stills (remove `data-play="loop"` and the slide lists; keep the first photo, width and height set). No control on them. Also settles device finding D5. | Should | S | B |
| R12 | Home wall, National accounts, brand pages, dark | On the new off-white tile, logo files with a white background show as white boxes: HomeGoods and Harbor Freight clearly, others likely. Looks like a mistake around a client's logo. | `live/home-1280-dark-brands.jpg`, `live/z-dark-logos.jpg`, `na-1280-dark-0.jpg` | Corner-pixel check over the logo files; every file whose corners are opaque white is replaced by the same logo with a clear background (mark untouched, no filter). If a clean file cannot be had for one, that tile alone uses `background: #fff` in dark. | Should | S | B (files); A only if the one-tile fallback is needed |
| R13 | Ground-up retail, spine | The page's signature is 17 px numbers and the same link seven times. | `gu-1280-light-1.jpg`, `gu-390-light-2.jpg` | r9 H5 spine as ruled: numerals `--step-2`, weight 600, `--accent`, tabular, 3.5rem column; phase name at `--step-1` is the link to `tour.html?phase=N`; the seven "See it in 3D" go; one arrow link under the intro, "See these phases in 3D". | Should | S | D |
| R14 | National accounts | "Brands we work for" (logos) and "Brands we build for" (three interior photos) sit 400 px apart. The photo band has no grey line and no "all photos" link, unlike the other three service pages. Head has about 200 px of empty space under the button. | `na-1280-light-0.jpg`, `live/na-1280-top.jpg` | Photo band heading becomes "Rollout photos" (or the writer's pick in the "Build-out photos" pattern), with the grey line and an "All project photos" link like its siblings. Head: the logo strip moves into the left column under the button (4 by 2 tiles, 15rem max per row of four), the facts sentence under it; the head then ends with the photo. | Should | S | D |
| R15 | Facility maintenance, Request a bid | A heading sits on its own rule with no space, so it reads as underlined text: "What we look after" and the aside heading "After you send it". | `live/fm-1280-top.jpg`, `fm-390-light-0.jpg`, `live/rab-1280-top.jpg` | `pages.css`: `.fm-look h2 { padding-bottom: var(--s-2) }`, and the same space on the bid aside headings so all five match "What helps us quote". | Should | S | D |
| R16 | Request a bid | H17 not built: "Prefer to talk? Call" strip above the steps, five aside blocks of mixed style, the phone number six times. | `rab-1280-light-0.jpg`, `rab-390-light-0.jpg` | r9 H17 as ruled: remove the strip; legend keeps its words and loses the trailing rule; aside is three blocks ("What helps us quote", "After you send it", "Prefer to talk?" with the store-emergency sentence last); "Good to know" goes. | Should | S | D |
| R17 | 404 | Ten loose links in two rows; the page body is shorter than the footer drawing. | `e404-1280-light-0.jpg`, `e404-390-light-0.jpg` | r9 H18 as ruled: `.btn` Request service, `.btn-2` Go to Home, `.btn-2` Call 888-340-6900 with the phone glyph, then one line of four links (Projects, Virtual tour, Services, Careers); `main { min-height: 60svh }`, block centred. | Should | S | D |
| R18 | News | One project post with no usable picture hangs alone under the "Show all" button as "March 2026 / Mar 10 / Project update", before "Company news". It reads as a stray. | `news-1280-light-1.jpg`, `live/news-1280-showall.jpg`, `news-390-light-1.jpg` | Project posts without a picture go into the month list below, in their month, with the type "Project update". The list heading becomes "More news" if the writer finds "Company news" wrong for them. Nothing sits between the button and the next heading. | Should | S | E |
| R19 | Tour, Project models at 390 | Thumbnails are about 110 by 48 and the "3D model" tag covers half of each. | `tour-390-light-2.jpg`, `live/tour-390-models.jpg` | `tour.css` below 640: hide `.model-tag` (the group already sits under "Project models"), thumbnail `aspect-ratio: 4 / 3`. | Should | S | C |
| R20 | Photo viewer | The strip under an open photo still shows other jobs first ("Related work"); r9 H12 asked for "More from this job" first. Not built (log E4). | `docs/review/r9/log.md` line 1491 (no shot) | `viewer.js` `paintRelated` and `viewer-core.js` `viewModel`: list this job's other photos under "More from this job", then "Related work". | Should | M | A |
| R21 | Tour, Recent projects at 390 | Two-by-two cards with `--step-1` titles: names break over two lines and the phase line over three. | `tour-390-light-1.jpg` | Below 640 use compact rows as on Projects and News: 96 px square cover left, date, title and phase line right, one ruled row per job. Rule written in `tour.css`. | Nice | S | C |
| R22 | Tour at 1280 | After a phase change a chip "Phase 7 · Ongoing care 24/7" sits on the picture right under the stepper that already says it in bold, and the panel heading shows a 2 px focus box. Seen 2.5 s after a scripted click; check by hand with a mouse. | `live/tour-1280-p7.jpg` | If the chip stays on screen at 1100 and up, hide it there (the stepper is on the picture). The heading takes focus for screen readers but shows no ring unless focus came from the keyboard (`:focus:not(:focus-visible) { outline: 0 }`). | Nice | S | C |
| R23 | Privacy note | Each small section now has a heavy rule, then the heading mark, then the heading: two lines stacked four times. Form names are not links (H18). | `priv-1280-light-0.jpg` against `.work/shots/r9-before/priv-1280-light-0.jpg` | Remove the heavy rules between the three form sections (keep one under the lede and the one above "Where to next?"). Each form name links to its form. | Nice | S | D |
| R24 | Careers | Closer says "Looking for work? Apply" straight under the form the reader just passed. Beside the form, the slideshow starts on About's head photo; on phones that portrait photo (360 by 450) sits between Send and the questions. | `careers-1280-light-2.jpg`, `careers-1280-light-1.jpg`, `careers-390-light-4.jpg` | Closer h2 "Not ready to apply yet?" (writer confirms), `.btn` "Email employment@nmboc.com", link "See open roles". Form-side slideshow starts on a photo that is not a page head; below 820 the form-side photo is not shown. | Nice | S | D |
| R25 | Home at 390 | Eyebrow breaks to leave "25 years" alone on line two. The chain logos end with one tile alone ("verizon"). | `home-390-light-0.jpg`, `home-390-light-4.jpg` | Put "Ivyland, PA · 25 years" in one `.nobr`. Below 640 centre the last row of each group (`justify-content: center` on a flex wrap, or the last tile placed in columns 2 to 3), so a single tile sits in the middle and not at the left edge. No tile changes size. | Nice | S | B |

Counts: 1 Blocker, 19 Should, 5 Nice. By track: A 1, B 5, C 3, D 9, E 7.
Order between tracks: E's R2 flag and B's R1 filter do not wait for each other (R1 filters by type and photo). R3 and R4 are the
same visual rule written once in each track's own file; B and E should compare one shot before they finish.

## 3. Built today: revert or soften

Nothing needs a full revert. Six things should be softened:

1. **Projects lead card** (`.jw-lead`, cover left and words right). Replace with Home's lead (R3). Two "lead job" designs for one card is the clearest new split in the family.
2. **Loops with Pause on Home's chart photos.** H22 was right for large slideshows. On three 176 px thumbnails it adds three moving things and three buttons. Make them stills (R11).
3. **Home news row taking every post type.** It let a cut graphic lead the row. Project photo posts only (R1).
4. **Heading mark on every section h2.** Keep the rule. It is one too many on Privacy, where heavy rules already divide four short sections (R23). On Retail build-outs eight marks in a row make the page read like a form; the cure there is fewer rows (R5), not fewer marks.
5. **Dark logo tile at 88% white.** Keep the tone. It exposed logo files with white backgrounds; fix the files (R12), not the token.
6. **Careers closer wording.** The shared closer form is right; "Apply" under the apply form is not (R24).

## 4. Next round

- **Owner option O1, ground and sky.** Lime ground with a baby-blue sky is the loudest colour on Home (phases 3 to 6, `live/home-1280-hero-p5.jpg`) and on the tour. Put the side-by-side sheet in front of the owner first; nothing else on Home needs more than S fixes.
- **Stills with clear backgrounds** (H19 alpha) so the job page "In 3D" stops being a daylight slab on the dark page.
- **Photo budget test** (H9). The stairs photo leads About, sits in the Facility maintenance band and opens the Careers form slideshow; the cabinet photo leads Careers and sits in the same band.
- **Page heads as two types, not five.** Today: photo right with marks (Build-outs, National accounts), full-width photo with a panel (Ground-up, Careers), photo under the head (Facility maintenance), navy band (About, Request service), text only (the rest).
- **News item pages with one sentence and no job.** Consider no own page for those: the list row links to the original post.
- **Whole pictures for graphic posts**, if they can be fetched within the gentle-fetch rules; until then R2 hides them.
- **Tour "Seven phases" list.** It is correct and plain. Idea: a small still per phase (the 21 stills exist) in each row at 1100 and up.
- **Speed** (H21): Tour first paint 2.9 s on a slow phone, long tasks on Home and Tour.
- **3D leftovers** (H20 cars, plaster, Staten Island camera) and H24 chips pointing at the model.
- **About map as an owner option** (O3): it renders in a real browser, but shows as an empty grey box whenever outside requests are blocked.
- **Laptop short windows**: device findings D3, D11 (head photos and tour on 633 px high windows), if A5 did not close them all.

## 5. Good now, do not touch

- Home hero: headline size, lede, two buttons, the red-ruled emergency line, the stepper box with its two links, the hint that leaves after the first phase, the short tail into "Three ways".
- Hero phases 1 and 2 as built in C5: footings, soil, excavator, edge-line building.
- Services chart: rows, dots, the words under the dots, the numbered header. Only the photos change (R11).
- Brand wall in light theme: chains first and larger, landlords smaller, plain heading, facts line under it.
- "What do you need today?" closer with its three cards, and the shared action band on every main page.
- Footer: the store drawing, the three-column desktop layout, the two-column phone layout with no light strip.
- Projects on phones: filters in one row, compact job rows with the phase line, "Show all 148 photos".
- News split: photo cards for project updates, month list for the rest, the "Show all" button and count.
- Facility maintenance head and list; the quiet call box.
- About head (navy, four facts, photo) and the text-only leadership list. Careers head with Apply, Field and Office columns, the field photo mosaic, the four hiring steps.
- Tour: three control groups, the stepper on the picture at 1280 and above it on phones, the seven-row index, the WebGL-off fallback at 1366 (`.work/shots/r9-c3/tour-1366-nogl-stage.jpg`).
- Request service, all of it. Services menu with four photos and the phone menu (`live/home-1280-services-menu.jpg`, `live/home-390-menu.jpg`).
- Job page phase rail idea, captions "05 Fixtures and storefront" then "Phase 5", and "A typical retail store in 3D, not this building."
