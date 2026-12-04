# Round 3 art-direction audit 1 (2026-12-04)

Reviewer: art director, fresh eyes, judged the way the owner would. Read-only: no site files were changed.
Server: `http://127.0.0.1:4321`. Evidence:
- Full pages: `.work/shots/qa/<page>-<1280|390>-<light|dark>-<n>.jpg`, from `node demo/tools/qa/shots.mjs` (light for every page; dark for home, about, proj and careers).
- Hover, dropdown and filter shots: `.work/shots/r3audit/*.jpg`, from `node .work/r3-audit-probe.mjs`. Measurements: `node .work/r3-audit-probe2.mjs`.

**Out of scope here** (other agents own these): r3 #1 (HQ 3D model), #5 (logo upscale), #6 (home phase timeline, including the hero phase strip and the "Pick a phase" lines), #8 (news reels), and the Home hero redesign (the owner picks an option first). The News page layout is left to #8.

## Verdict on round 2

The round 2 mechanics mostly work: hover-cycle, 6.5 s loops, colour logos, the theme button and brand links. What the owner keeps seeing is **composition**. Every page is a stack of full-width sections, and each one starts with the same small dimension-line mark, a left heading and a block under it. The pages are long: Home is 7,110 px at 1280 and 11,557 px at 390. Many sections carry stand-ins ("Photo to come", "To confirm with NMBOC") or say the same thing twice. Type still looks squeezed and "techy": the headings are condensed to 82-88% width, and small uppercase mono labels appear everywhere. Those are the items the owner named ("compact", "refined fonts", "jumbled", "barren", "more visuals"), and none of them is a single bug, so round 2 could tick each one while the overall look stayed the same.

## Round 2 items, re-judged

| # | Item | Now | Evidence |
|---|---|---|---|
| 1 | Controls only on hover, no counters | Fixed | `slides-ctl` is clipped until hover or focus (site.css 696-697); no "n / N" counter is visible in any shot. |
| 2 | Arrow gaps even | Fixed | Previous and Next have even gaps: home-1280-light-0, tour-1280-light-0. |
| 3 | Loop 6.5 s vs hover 2.5 s | Fixed | `LOOP_MS 6500` and `HOVER_STEP_MS 2500` (slides-core.js). The "3 ways" image changed between r3audit/home-3ways-hover-1s and -3.5s. The zoom-out is barely visible (scale 1.06 to 1), but that is acceptable. |
| 4 | No image flash on load | **Still an issue (likely)** | The Home hero poster `<img>` has `loading="lazy"` (index.html line 26). The first frame paints blank, then the poster pops in, and then the canvas fades over it. This also breaks the kit rule that the LCP image is never lazy. |
| 5 | Reduced motion | Not re-tested | Covered by check-site; run it after the builds. |
| 6 | Theme button bottom-right | Fixed | At 390 the button is at x 338-386, and the action bar's links end at 334 (probe2). It does not cover the bar. |
| 7 | Header refined; dropdowns cleaner; request buttons cleaner | **Still an issue** | Two tiers: a 48 px dark strip plus a 72 px row, so 120 px of chrome. The strip has four small 13 px items, and two of them repeat the main row ("Apply for a job", "Colors"). The Services panel is a 2x2 box that lands on top of the H1 and cuts through its letters (r3audit/home-dropdown.jpg). Form `<select>`s are native, with the browser's own arrow (careers-1280-light-1). |
| 8 | Fonts more appealing and refined | **Still an issue** | H1 is weight 640 at 82% stretch and h2/h3 are at 88% stretch, which reads squeezed. Body uses 400, nav and buttons use 600 and H1 uses 640, so there are three weights and the kit allows two. IBM Plex Mono uppercase is used for every label, dt, caption and eyebrow; there are about 20 on Home alone (home-1280-light-1, the "Latest jobs" headers and facts). |
| 9 | Pages more compact | **Still an issue** | Home 7,110 px (1280) and 11,557 px (390); About 5,667 and 8,772; Careers 4,472. On About, the 8 placeholder leader cards take 1,102 px. On Home, "What do you need today?" takes 837 px. |
| 10 | No awkward line breaks | **Still an issue** | National accounts H2 "Built for multi- / site programs" breaks at the hyphen (na-1280-light-0). About "Restaurant chains / on retail pads" and "Shopping-center / pad buildings" wrap unevenly beside one-line items (about-1280-light-1). At 390, the careers H3 "Warehouse Worker / / Delivery Driver" breaks at the slash. |
| 11 | Logos in colour | Fixed | home-1280-light-1/2, about-1280-light-1. |
| 12 | Logo opens brand photos and site | Fixed (r2w4 test) | Not re-shot. |
| 13 | About wall = Home wall | Fixed | Same 27-tile wall (about-1280-light-1). |
| 14/15 | HQ model and Home first view | Owned by r3 #1 | Excluded. |
| 16 | Tour uses full width, not a centred box | **Still an issue** | The tour stage sits inside the 76 rem wrap: the model takes about 2/3 of it and the panel the rest (tour-1280-light-0). That is still a centred box. |
| 17 | Placeholders for project models | Fixed | The "Project models" section is on tour (1,227 px; it could be more compact, see N3). |
| 18 | Google reach | Fixed (structure) | Job pages, state pages, news and the sitemap exist. |
| 19 | About: more visuals, fewer words; nicer "Retail we serve" | **Still an issue** | About is still mostly text and placeholders. The 8 initials cards are not visuals, and Safety is 3 "To confirm" boxes. "Retail we serve" is 6 text labels numbered 01-06 (the owner asked to drop numbers) with no images (about-1280-light-1). The intro photo column leaves 300 px of empty space under the facts on the left (about-1280-light-0). |
| 20 | Careers: welcoming top image; sticky photo with text | **Half** | The sticky aside now has text under it (fixed). The top image is a 466x349 boxed thumbnail on the right of the head (careers-1280-light-0); at 390 it is a 4:3 crop above the H1. That is not "an image at the start of the page that looks welcoming". The aside text repeats the head ("2 minutes", "no SSN", "Questions"). |
| 21 | Home "What do you need today?" barren | **Still an issue (now repetitive)** | 6 chips are followed by 3 cards that offer the same choices ("Something is broken" / "Something needs fixing", and "Looking for work" twice), then a phone line. That is three grids in a row with no visual lead (home-1280-light-2/3, r3audit/home-need-hover). |
| 22 | Projects filters distinct | Fixed, with caveat | Ground-up and Completed are no longer the same: All shows 135 photos, Build-outs 70, Ground-up 29, Maintenance 7. But the first Ground-up card is an interior gut (Ross, Lake Grove NY; r3audit/proj-filter-groundup), which reads as a build-out. Card captions also vary: "FINISHED / town / brand · 6 photos" sits next to a bare "Finished store" (proj-1280-light-0). That is the "jumbled" look again. |
| 23 | Recent work named brand + town | Fixed | Latest jobs table (home-1280-light-1). |
| 24 | News spot | Fixed | Home "News from NMBOC" and news.html. The layout is r3 #8's. |

Count: 9 fixed or out of scope, **9 still an issue or half** (4, 7, 8, 9, 10, 16, 19, 20, 21), and 1 fixed with a caveat (22).

## Layout direction (r3 #7: "not every page centred, use the sides")

Keep it business-like: one 12-column grid and four patterns, used on purpose. Do not add a new pattern on every section.

**Grid.** Add a new file, `demo/public/css/layout.css` (keep it under 300 lines; site.css is already 1,191). Link it in `src/partials/head.html` after site.css.
- `.g12`: `display:grid; grid-template-columns: repeat(12, minmax(0,1fr)); column-gap: var(--s-4);` at `min-width: 1100px`.
- Under 1100 px it is one column. Between 820 and 1099 px, rails become 4 + 8 of 12. Phones always stack.

**Patterns**
- **P1 Rail.** The heading, lede and section link sit in cols 1-4 and are `position: sticky; top: calc(72px + var(--s-4))`. Content takes cols 5-12. Reuse what `.menu-2` / NA already do, but give the content the full cols 5-12 (NA currently stops at about 585 px and leaves the right third empty). At 390: the heading stacks above the content, with no sticky.
- **P2 Offset pair.** The image spans cols 1-7 and bleeds to the viewport's left edge (`margin-left: calc(50% - 50vw)` on the figure, inside a container that is not clipped). Text sits in cols 9-12 and is vertically centred. Mirror the pair at most once per page. At 390: image first at full bleed (no side gutter), then the text.
- **P3 Full-bleed band.** The image runs edge to edge with a surface panel overlapping its bottom-left. This is the existing `.photo-band` + `.panel` from commercial-construction.html; reuse it as is.
- **P4 Split header.** The H2 sits in cols 1-6 and the lede in cols 7-12, sharing a baseline. Use it above full-width grids (logo walls, galleries) to save one line of height and break the left-stack rhythm.

The dimension-line mark above H2s stays, but only on P1 rail headings and P4 headings, not on every heading inside them.

## Fix list

Every item names the page, section, exact change and acceptance check. "Shots" means `node demo/tools/qa/shots.mjs "" <page>`, looked at by eye. Height targets are `document.documentElement.scrollHeight` in light mode, 1280x900 and 390x844.

### Blocker

**B1. Layout grid and patterns (all pages)**
- Change: create `layout.css` with `.g12`, `.rail` (P1), `.offset` and `.offset--r` (P2) and `.split-head` (P4), as specified above, and link it in head.html. Reuse `.photo-band` for P3. Put tokens only in `:root`; add no colour literals.
- Accept: `layout.css` is 300 lines or fewer; check-site is clean at 320-1600 with no horizontal scroll; items B2-B6 and S-items use these classes and no page-specific copies.

**B2. Home, "Three ways we work with you"** (index.html, the section with `ul.ledger`)
- Change: make it P1.
  - Rail (cols 1-4): the H2, plus a new one-line lede: "Build-outs, new stores and the upkeep after."
  - Content (cols 5-12): the same 3 rows. Each row is a grid `12rem 1fr`: the image (192x144, unchanged), then the H3, paragraph and arrow-link stacked under each other. Remove the separate right-hand link column. That empty middle gap is what looks jumbled (home-1280-light-0/1).
  - 390: each row is a grid `7rem 1fr`, with a 112x84 thumbnail on the left and the H3 plus link on the right. Hide the paragraph under 640 px, or clamp it to 2 lines.
- Accept: at 1280 there is no horizontal gap wider than 64 px inside a row. Section height is 520 px or less at 1280 (now 737) and 700 px or less at 390. Hover-cycle still works (r3audit/home-3ways-hover-* style check).

**B3. Home, "What do you need today?"** (section `.closer`)
- Change: delete the 6-chip list (`ul.chips`) and its "Start here" label. Rebuild the section as P1 on the dark band:
  - Rail (cols 1-4): the H2; under it, the phone number as display type (`888-340-6900`, step-3, a `tel:` link); then the existing 911 line.
  - Content (cols 5-12): the existing 3 need-cards in a row (image 16:9, H3, one line, button).
  - Under the cards, one row of two quiet arrow-links in place of the lost chips: "New store or pad building", which goes to /commercial-construction.html, and "Maintenance for many stores", which goes to /facility-maintenance.html.
  - Remove the now-duplicate `p.phoneline`.
- Accept: no destination is offered twice in the section, and section height is 600 px or less at 1280 (now 837). At 390 the order is H2, phone, 911 line, cards, links. The emergency `tel:` link is still the first link in the section.

**B4. About, intro + Leadership + Retail we serve** (about.html)
- Intro: merge the dark `head-band` and the intro into one P2.
  - Left, cols 1-7: H1, lede, the statement (step-2 instead of step-3) and the facts row.
  - Right, cols 8-12: the existing finished-stores slideshow, bleeding to the right viewport edge and pulled up so it starts at the top of the band.
  - Accept: no empty block taller than 120 px under the facts. The two sections together are 640 px or less at 1280 (now 225 + 736 = 961).
- Leadership: make it P1 (rail: H2 plus "Family-owned, run by the Folz family since 2001", only if that line is already sourced in copy-r2 or factcheck; otherwise use the H2 alone). The content becomes a 4-column grid of compact rows:
  - a 64 px square initials frame on the left, keeping `data-frame` and the "Photo to come" text as `vh`, so it is hidden visually;
  - the name, role and one line on the right.
  - At 390: one column of the same rows.
  - Accept: section height is 560 px or less at 1280 (now 1,102) and 1,100 px or less at 390. No card is taller than its text plus 16 px.
- Retail we serve: drop the 01-06 numbers. Make it a 3x2 grid of image tiles (4:3, `[[photo]]` with existing slugs):
  - Big box retail: comp-burlington
  - National retail chains: comp-ulta
  - Grocery and specialty retail: comp-trader-joes
  - Restaurant chains on retail pads: comp-mod-pizza
  - Shopping-center pad buildings: comp-restaurant-pad
  - Retail property management portfolios: comp-homesense
  - Put each label under its image in body font, 600 weight, step-1, normal stretch. Use a `.nobr` around "Shopping-center" and "pad buildings" so they never split.
  - At 390: 2 columns.
  - Accept: 6 images visible; no label on 3 or more lines; `split-phrases.mjs /about.html` exits 0.

**B5. Careers, welcoming top image** (careers.html head)
- Change: replace `.head.head-ledger` with P3 (`.photo-band`, as in commercial-construction.html):
  - the existing people-at-work slideshow at full bleed, 21:9 at 1280 (max 460 px tall) and 4:3 at 390;
  - the panel overlapping its bottom-left, holding the H1, lede, and the 4-fact `dl` under the lede.
  - Keep the slideshow a single loop (one lone image per page, 6.5 s).
  - In the apply aside, replace the repeated "Before you apply" text with 3 short steps: "We read every application", "We call you within a few days" (only if sourced; otherwise "We call you to talk it through") and "Bring your licenses to the interview" (only if sourced; otherwise drop it).
- Accept: the first viewport at 1280x900 is at least 55% photo. The H1 is above the fold at 390. The aside's text does not repeat any fact in the head.

**B6. Header: one row, refined** (src/partials/header.html, site.css 108-230)
- Change:
  1. Delete the dark `.strip` row at 1100 px and up.
  2. Move the concept notice into the existing `.concept-bar`, shown at all widths: 28 px tall, step--1 text, muted on `--bg2`, as one sentence with an inline "About this concept" link (an inline link is exempt from the 48 px rule).
  3. Put "Emergency 888-340-6900" in the main row as a quiet `tel:` link, left of the two buttons, with a phone icon and 600 weight.
  4. Remove "Apply for a job" and "Colors" from the header. They stay in the menu dialog, the footer and Careers; Colors stays in the footer only.
  5. Nav links become 500 weight (`font-variation-settings`, if the B7 two-weight rule allows; otherwise 400) with an active underline 2 px at the baseline.
  6. Both buttons get the same height (44 px visual with a 48 px hit area via padding), radius `var(--radius)` and 0.875rem/1.125rem padding. "Request a bid" uses a 1 px `--line` border that turns `--text` on hover, and "Request service" is solid accent.
  7. Add a header shadow only after scrolling: toggle a class from site.js; no scroll listener with layout reads, use an IntersectionObserver on a sentinel.
- Accept: header height is 100 px or less at 1280 (28 + 72; now 120). No item appears twice in the header. check-site 48 px targets pass. Shots at 1280 and 390 in light and dark.

**B7. Type refinement** (site.css tokens and base, lines 1-90)
- Change:
  - Display: Instrument Sans at `font-stretch: 100%` (not 80-88%), weight 600 for h1-h3. H1 letter-spacing -0.022em and h2 -0.012em, `text-wrap: balance` on h1-h3.
  - Body: 400 weight, line-height 1.55.
  - Use exactly two weights site-wide: 400 and 600. Replace every 500 and 640.
  - Labels: replace IBM Plex Mono uppercase on `dt`, `.label`, `.eyebrow`, figcaptions and `.tag` with Instrument Sans 600, step--1 (14 px), sentence case, `--muted`, letter-spacing 0.
  - Keep Plex Mono only for dates and stamps: the Job log date column, news dates and the `.when` column. The big numerals in `.facts dd` also go to 100% stretch.
- Accept: `getComputedStyle` shows h1 `font-stretch: 100%` and `font-weight: 600`. A grep of site.css for `font-stretch: 8` returns 0 matches. Count elements with `text-transform: uppercase` on Home: 8 or fewer (now about 20+). Shots at 1280 for home, about and projects.

**B8. Awkward line breaks: zero tolerance** (all pages)
- Change: in headings, labels, buttons and chips, wrap compound words and short fixed phrases in `.nobr` (or use U+2011 non-breaking hyphens): "multi-site", "Ground-up", "Shopping-center", "build-outs", "24/7", "Warehouse Worker / Delivery Driver" (as two `.nobr` halves joined at the slash). Check NA H2 "Built for multi-site programs" and add `text-wrap: balance` to every H2/H3.
- Accept: `node demo/tools/qa/split-phrases.mjs` exits 0. Add the NA H2 and the careers role H3s to its selector list if they are not covered. No hyphen line-end in any h1-h3 at 320, 390 or 1280 (eyeball na, about, careers).

**B9. Tour stage full width (r2 #16)** (tour.html, tour.css)
- Change: take the stage out of `.wrap`.
  - The canvas spans the full viewport width at 1100 px and up, with height `min(72svh, 760px)`.
  - The phase panel (`.tour-panel`) becomes an overlay card on the right: cols 9-12 of a `.g12` laid over the canvas, `--surface` background, hairline border, max-height inside the stage and internal scroll.
  - The building picker sits top-left over the canvas.
  - Under 1100 px: a full-bleed canvas (no side gutter) with the panel below.
  - Do not touch the model itself; that is r3 #1.
- Accept: at 1280 the canvas's `getBoundingClientRect().width` is 1280. The panel is fully inside the stage and does not cover more than 34% of its width. No horizontal scroll from 320 to 1600.

### Should

**S1. Services dropdown cleaner** (header.html `.svc-panel`, site.css 216-225)
- Change: one column, 22 rem wide, anchored under the Services button (`left: 0`).
  - 4 rows. Each row has a 56x42 thumbnail (existing slugs: build-display-cases, cons-steel-frame-lift, maint-ceiling-lift, comp-burlington), the title (600) and a one-line description (muted, step--1).
  - The hover row gets `--bg2` and a 3 px accent inset on the left.
  - Radius 8 px; shadow `0 12px 32px -12px` from a token.
  - The chevron rotates 180deg when open, with no transition under reduced motion.
  - The panel must not visually cut the H1: it is opaque and on z-index above the hero, which is already true; the fix is the narrower width plus the shadow.
- Accept: r3audit/home-dropdown equivalent shot. Esc closes and returns focus. Tab order runs down the list. Panel width is 352 px or less.

**S2. In-page dropdowns: selects and FAQ** (site.css form section)
- Change:
  - `select { appearance: none; padding-right: 2.75rem; }`, with a chevron drawn by a wrapper `.select::after` (a CSS mask of an inline SVG data URI, colour `currentColor`), placed right 1rem.
  - Same border, radius and 48 px height as the inputs (heights already match at 48).
  - Use the same chevron for `<details>` summaries (FAQ), rotating when open.
- Accept: careers and request-service shots show identical chevrons on selects and FAQ rows. The keyboard opens the selects natively. 200% zoom does not clip the text.

**S3. Projects head and cards consistent** (projects.html, projects-core.js)
- Change:
  - Head as P4: H1 and lede in cols 1-6, with the filter group right-aligned in cols 7-12, bottom-aligned. Move the hint line into the filter's legend area or drop it.
  - Every card gets the same 3-line caption: status (Finished / In progress / Maintenance), town and state, then brand · n photos. For loose photos with no job, show line 1 as status and line 2 as the phase name, and never leave a bare "Finished store".
  - Re-check the classification of the Ross Lake Grove NY interior card in the job data. If that job is an interior build-out, it moves to Build-outs.
- Accept: in proj-1280-light-0 every card has a caption of identical structure. The head section is 220 px or less at 1280 (now 302). The first 4 Ground-up cards are exterior or structure photos.

**S4. Careers, Open roles as a rail** (careers.html `#roles-h` section)
- Change: P1.
  - Rail (cols 1-4, sticky): H2, lede, filter and pay note.
  - Content (cols 5-12): the role list as one column, rows with title + team on the left and Apply on the right.
  - "Why work here" also becomes P1, with the 4 bullets in 2 columns.
- Accept: no role title wraps at 1280. Section height is 640 px or less at 1280.

**S5. About, Safety and "Where to meet us"** (about.html)
- Change:
  - Safety becomes P1. Rail: H2. Content: one sentence ("Safety record, certifications and crew training will be listed here once NMBOC confirms them.") plus 3 small hairline tags. Delete the 3 boxes.
  - "Where to meet us" becomes P1.
- Accept: Safety is 200 px or less at 1280 (now 381). About total is 4,400 px or less at 1280 and 7,000 px or less at 390.

**S6. Home, remaining sections off-centre** (index.html)
- Latest jobs: P1. Rail: H2, lede and the "See every job" link. Table in cols 5-12.
- Facts band: drop the centring (`.facts-band h2, .facts` text-align and the `::before` auto margins, site.css 341-343). The H2 sits in cols 1-4 and the 4 facts in cols 5-12 on one row, left-aligned.
- Brands: P4 split header above the wall.
- Career teaser: P2, with the image bleeding left, cols 1-6 at 4:3 (not 1:1), and the text in cols 8-12.
- Accept: Home is 5,800 px or less at 1280 (now 7,110) and 9,000 px or less at 390 (now 11,557), counted after B2/B3. Excluding the hero, no two consecutive sections use the same pattern.

**S7. National accounts width** (national-accounts.html)
- Change: the rail content currently stops at about 585 px. Let it run to cols 5-12, and place the rollout photo in the right half of "Rollouts across many stores" (P2 inside the rail content: text cols 5-8, image cols 9-12) instead of under the text.
- Accept: no empty right third in na-1280-light-0. Page height drops by 200 px or more.

**S8. No flash on Home load (r2 #4)** (index.html stage poster)
- Change: remove `loading="lazy"` from both hero poster `<img>`s and add `fetchpriority="high"` to the light one. Keep the canvas fade, which already starts from opacity 0.
- Accept: a CDP screenshot 100 ms after `Page.loadEventFired` shows the poster, not an empty frame. LCP element = the poster image.

### Nice

**N1. Fewer big numerals.** The Tour "Seven phases" grid and the GU phase list use 48 px numerals. Drop the tour grid to a P1 rail with the phase name as the H3 and a small muted "Phase n" line. Not on Home, which is r3 #6. Accept: no numeral larger than step-1 outside the phase timeline.

**N2. Dimension-line mark on rails only.** Remove the H2 `::before` mark from headings that are not P1 or P4. Accept: 4 or fewer marks per page.

**N3. Tour "Project models" compact.** 1,227 px for placeholders. Make it a horizontal scroll-snap row of cards at 1280 (one row) and keep it as a list at 390. Accept: 520 px or less at 1280.

**N4. Corner brackets.** They are on every image. Keep them on P2/P3 hero images and remove them from thumbnails (3 ways, need-cards, gallery). Accept: shots show brackets on 2 or fewer images per viewport.

## Order for the builder

Build B1 first, then B7 and B6, because type and header change every shot. Then B2, B3, B4, B5, B8 and B9, then the S items, then the N items. After each item: run shots for that page at 1280 and 390, light and one dark, plus `split-phrases.mjs`. At the end, run the kit check-site on all pages.
