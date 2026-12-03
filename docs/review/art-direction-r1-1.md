# Art direction, refine round 1, review 1 (Loop 5)

Review only, nothing fixed. Shots: `.work/shots/loop5/` (all 14 pages, 1280 and true 390 via CDP, light and dark, Harbor
Navy) and `.work/shots/loop5/terracotta/` (Home, Request service, Projects at 1280 light and 390 dark). Script:
`.work/loop5.mjs [scheme] [pages] [modes]`. Bar: DESIGN.md, refine-1.md, kit `process/strict-review.md` (5.0 = nothing to
change before a paying client; 4.5 = one or two small visible faults; 4.0 = good, but a reviewer notices gaps).

Floor (probe on all 28 page x width loads): no horizontal scroll at 390 or 1280, no visible control under 44 px (only the
hidden honeypot), no heading starting with "The" + a word, no console errors. Dark and the terracotta palette recolour
cleanly, including the 3D model, the slideshow bars and the brand masks.

## Scores

| Page | 1280 | 390 | Score | Main thing holding it back |
|---|---|---|---|---|
| Home | strong | header too tall, stage framed low | 4.3 | logo wall weights; 390 sticky header |
| Retail build-outs | good | good | 4.1 | phase list "1 3 4 5 6" reads as a gap |
| Commercial construction | strong | good | 4.3 | none big |
| Facility maintenance | empty right half of the first screen | good | 3.9 | type-only head, no photo above the fold at 1280 |
| National accounts | strong | good | 4.3 | none big |
| Virtual tour | good | model cropped at 4:5 | 4.2 | 390 camera framing; Seven phases gap |
| Projects | good | hover copy on touch | 3.8 | the same photo twice in the first 16 |
| Request service | strong | strong | 4.3 | none big |
| Request a bid | good | good | 4.1 | progress labels crowd at 1280 |
| About | uneven facts, photo misaligned | good | 3.9 | facts row and Where we work |
| Careers | ledger breaks to 2 rows | good | 3.8 | head ledger at 1280 |
| About this concept | good | good | 3.9 | palette grid orphan; long list |
| Privacy note | good | good | 3.8 | out-of-date line (palette is stored too) |
| 404 | fine | fine | 4.0 | none big |
| **Overall** | | | **4.0** | 390 header height on every page, plus a handful of page-level faults |

Role-file items: (1) looks like a national-contractor site, not a template: 4.2. (2) main action one tap away: 4.5 (header
pair, phone action bar, call blocks). (3) 3D tour as centrepiece, works at 390: 4.1. (4) kit floor: 4.4 (passes; the 390
sticky header eats screen).

## Findings (ranked)

### Blocker

1. **All pages, 390 · `.site-head` / `.main-row`.** The sticky header is 173 px tall at 390x844 (util row 48 + logo row +
   "Menu" wrapped onto its own third row, `.main-row` 124 px), and it stays on screen while scrolling. With the 56 px action
   bar that is 229 px, 27 % of the phone screen, covered all the time. Cause: `.main-row { gap: var(--s-4) }` (24 px) pushes
   Menu off the logo row (95 + 121 + 92 + gaps > 358). Fix: `@media (max-width:1099px) { .main-row { flex-wrap: nowrap; gap:
   var(--s-2); min-height: 64px; } }` so logo, Colors and Menu sit on one row (head becomes 48 + 64 = 112 px). Also consider
   `@media (max-width:1099px) { .util { display: none; } }` once the action bar is present, since Call is in the bar and
   theme lives in Colors/menu: that takes the sticky head to 64 px.
2. **Projects, all widths · first 16 of the gallery.** `job-anchor-bridgeville-pa-p6-1` (Sierra storefront) is card 1 (the
   Bridgeville job card) and again card 14, so the same photo shows twice in the first screen-and-a-half. Fix in the gallery
   build: skip loose photos whose file is already the cover (or any photo) of a job card, e.g. filter the loose list by
   `!jobPhotoIds.has(id)`; the count line then reads one lower.

### Should

3. **Careers, 1280 · `.head-ledger dl`.** The refine-1 #5 rule `.head-ledger dl > div:has(a[href^="mailto:"]) { grid-column:
   1 / -1 }` applies at every width, so at 1280 the ledger is 3 facts in a row plus "Questions" alone on a second row, and
   the head reads unfinished. Fix: wrap that rule in `@media (max-width: 819px)`, and at `min-width: 820px` use
   `.head-ledger dl { grid-template-columns: repeat(4, max-content); column-gap: var(--s-6); }` so the four facts sit on one
   line (also Retail build-outs, which has 3).
4. **About, 1280 · `.facts dd.txt` (25 years / Ivyland, PA / Family-owned).** "25 years" is Barlow 52 px in the accent, the
   other two are DM Sans 22 px in text colour, so the row looks like one fact and two captions. Fix: `.facts dd.txt { font:
   700 calc(var(--numeral) * .62)/1.613 var(--font-display); color: var(--signal, var(--accent)); }` (the same treatment
   Home's facts band gives "Nationwide").
5. **About, 1280 · `.where-grid` / `.where-photo`.** Line 868 of site.css (`.where-photo { align-self: center } .where-photo
   .frame { aspect-ratio: 16/9 }`) overrides the stretch rule on 867, so the HQ photo is a short 16:9 box starting lower than
   the map and ending 60 px above it. DESIGN.md asks for the photo cropped to the left column's height. Fix: delete the
   line-868 rule so 867 (`align-items: stretch`, frame `flex: 1`, img absolute) applies, and align both frames' tops by
   moving the nationwide line above the grid (or give `.where-photo` the same top margin as `.frame.fit`).
6. **Facility maintenance, 1280 · `.head` (index head).** The first screen (1280x900) is h1, lede, call block and jump links
   in the left 45 %; the right half is empty and the first photo starts at y = 870, below the fold. It is the only service
   page with no picture in its first screen. Fix: at `min-width: 1000px` make the head `grid-template-columns: 3fr 2fr` and
   move the call block (`.sig`, "Something broken right now?" + `.btn-call` + email) into the right column as a framed
   crop-mark block, and pull "What we look after" up with `main > .head + .sec { padding-top: calc(var(--section) * .5) }`
   for this page; or put the phase-7 still in the right column and keep the hotspot list below.
7. **Virtual tour and Home, 390 · 3D camera at 4:5.** On Tour at 390 the anchor store fills the frame and is cut on both
   sides (only the roof reads); on Home the model sits in the lower 80 % with an empty band at the top. Fix in the stage's
   resize/fit code: when `aspect < 1`, fit by width (distance = halfWidth / tan(hfov/2) of the building's bounding box, plus
   10 %) and aim the target at the box centre, so the whole store reads at 390 on both pages.
8. **Projects, 390 · `.hv-hint`.** "Hover a card to step through a build" is shown on phones, where there is no hover; and
   "older photos mix different jobs" reads like a build note. Fix the copy in `src/pages/projects.html` line 26: "Open a
   card to see every photo from that job, phase by phase." and add `@media (hover: hover) { .hv-hint::after { content: "
   On a desktop, hover to step through it." } }` only if the hover preview should still be announced.
9. **Privacy note · "On this concept site" list.** "Your theme choice (light or dark) is saved in your browser" is out of
   date: the Colors set is saved too (`nmboc-scheme`). Fix `src/pages/privacy.html` line 35: "Your theme (light or dark)
   and colour set are saved in your browser so the next page matches. You can clear them by clearing this site's data."
10. **Home and National accounts · `.logos` / `.logos-row`.** Masks are sized by `contain` in equal cells, so visual weight
    swings: CAVA and Michaels are huge, the round Chipotle and Starbucks seals are tiny, and the five opaque-background
    logos (Advance Auto Parts, Harbor Freight, HomeSense, Paramount, wilder) are solid blocks that pull the eye (worse in
    dark). Fix: size by area, e.g. `.logos li { display: grid; place-items: center; } .logos span { height: clamp(1.75rem,
    calc(3rem / sqrt(var(--ar))), 3.5rem); width: min(100%, calc(3rem * sqrt(var(--ar)))); }` (needs `--ar` on each item,
    as `.logos-row` already has), and replace the five block logos with outline/transparent versions or drop them from the
    mask set (keep them in About's text list).
11. **Retail build-outs · "Phases in a build-out".** The numerals read 1, 3, 4, 5, 6, which looks like a missing step. Fix:
    add one muted line under the h2: "Build-outs skip phase 2: the structure is already there." (or show 2 greyed with
    "Existing structure"), so the gap is a fact, not an error.
12. **Virtual tour, 1280 · `.pi-list strong { min-height: 2lh }`.** In the 4-column "Seven phases" band every one-line name
    keeps an empty second line, so the name floats 30 px above its text. Fix: remove `min-height: 2lh` inside the
    `min-width:1100px` block (names at 4 columns are all one line), or use `li { display: grid; grid-template-rows: subgrid;
    grid-row: span 3 }` to align rows without the empty line.
13. **Projects · gallery captions.** Job cards say "ANCHOR STORE, MONTGOMERY VILLAGE MD · 6 PHOTOS" (2-3 lines), the other
    13 say "PHASE 6 · OPENING DAY", so rows end at different heights and the repeated caption adds nothing. Fix: one caption
    line per card, clamped (`.fig figcaption { display: -webkit-box; -webkit-line-clamp: 1; overflow: hidden }` with full
    text in `title`), job cards as "Bridgeville PA · 6 photos", loose photos as their category ("Build-out", "Finished store").
14. **Retail build-outs closer.** DESIGN.md asks for a next-step pair (Request a bid / See build-out photos); the band has
    only Request a bid. Fix: add `.btn.btn-2` "See build-out photos" -> `/projects.html?type=buildout` (the same link as "All build-out photos") beside it (band button
    style).
15. **Careers, 1280 · apply section `.apply-grid`.** The form column is wider than the photo (spec: form 2fr | photo 3fr)
    and the portrait photo leaves a 450 px empty column under it while the form scrolls. Fix: either set the columns to the
    spec (`2fr 3fr`) with a landscape crop (`aspect-ratio: 4/3`) or keep `3fr 2fr` and make the photo `aspect-ratio: 3/4`
    sticky at `top: 8rem` (check it actually sticks; in the full-page shot it sits at the top only).

### Nice

16. **All pages with a dark closer · `main > .dark:last-child` + `.foot`.** CTA band, pull quote and sales line sit on the
    same navy as the footer with only a 1 px `--band-line` between, so the page ends in one long navy slab. Fix: give the
    footer `background: var(--band-2, color-mix(in oklab, var(--band) 88%, black))` or a 2px `--band-accent` dimension rule
    at its top, so closer and footer read as two things.
17. **Home, 1280 · "Three ways we work with you" ledger.** Text column stops at 62ch and the link sits at the far right,
    leaving a 250 px hole in every row. Fix: put the link under the paragraph (as at 390) or set the row to `12rem
    minmax(0, 62ch) auto` with `justify-content: start` so the link follows the text.
18. **About this concept · palette grid.** 10 cards in 3 columns leave Charcoal & Hi-Vis alone on row 4. Fix: `grid-template-
    columns: repeat(5, minmax(0, 1fr))` at >=1100 (2 rows of 5) and 2 columns below 820.
19. **Request a bid, 1280 · progress list.** "Where and how big" and "Timing and details" run into each other under 4 equal
    cells. Fix: shorten to "Size" and "Timing" in the progress list only (keep the full step titles), or let the list cells
    size to content.
20. **Facility maintenance and Retail build-outs · 3-up photo slots.** Three slideshows side by side each show two arrows
    and a bar: six arrows and three bars in a 1100 px row is busy. Fix: at `(hover: hover)` show `.slides-prev/.slides-next`
    only on `.slides:hover` and `:focus-within` (opacity, no motion), keep them always visible on touch.
21. **All palettes but navy, light · header logo.** The real blue NMBOC logo stays blue on Terracotta, Olive, Spruce and
    Hi-Vis, so the header shows a second accent next to the clay/olive buttons. Fix (concept chooser only): for
    `[data-scheme]` other than navy/blueprint/cyanotype, swap to the white logo file as a mask painted in `var(--text)`.

## Not findings (checked)
Hero h1/lede/actions/emergency line above the fold at 390 (Home, Request service). 911 never a link. "Nothing is sent"
line on every form step. Terracotta and dark recolour the 3D model, slideshow bars, masks and band buttons. Ledes balanced
(Loop 4). No text on the canvas, no text over photos without a panel.
