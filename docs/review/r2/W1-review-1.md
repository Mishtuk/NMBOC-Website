# W1 review 1: type, compact spacing, no-break (art director)

Verdict: **FIX** (2 Blocker, 6 Should, 3 Nice). The type system itself is right and reads as one calm voice; the failures
are where W1's global rules meet the new W7 pages (job, state, news), which W1's checks never visited.

Seen: true-390 and 1280, light and dark, of Home, About, Careers, Projects, commercial-construction, request-service, job
(`/projects/homegoods-brick-nj.html`), state (`/where-we-build/new-jersey.html`, plus maryland and pennsylvania probed), `news.html`.
Probes: computed h1 roles, `scrollWidth`, and a Range-based split test for the 5.3 phrase list on every visible text node at 320/390/1280.

## What is right (keep)
- Instrument Sans at 85/88% width with 640/620 weight: h1 and h2 are crisp, not loud; heading-to-body steps no longer jump.
  Home h1 82% reads as a sign without shouting. Dark mode keeps the weight (no thin-on-dark).
- Plex Mono labels (eyebrows, `.when`, `.facts dt`, captions) give the drawing-sheet layer without competing with headings.
- Compact spacing works on the hand-built pages: head-to-section gaps are tight and even, no empty bands on Home, About,
  Careers, Projects. No visible splits of listed phrases on any page probed (320/390/1280).
- Deviations: 1 (`--head-top` max 3.75rem) is a sound, reversible call; revisit when W6 changes the Home first view.
  2, 5, 6, 7 accepted as reasoned. 3 is right in principle (wrap long labels rather than overflow) but incomplete: see B1.

## Fixes

1. **Blocker: `.label` nowrap overflows the W7 card grids at 320/390.** State and job pages scroll sideways (`scrollWidth`
   401-477 at 390, up to 441 at 320) and on state pages the card labels overlap each other ("HOWELL NJ · OCTOBER 2026" runs
   into "PARSIPPANY NJ · JUNE 2026"). Cause: site.css:976 makes every `.label` nowrap; `.sp-card .label` lives in a 2-column
   grid. Fix in `demo/public/css/seo-pages.css`: `.sp-card .label { white-space: normal; }` and in `tools/seo-pages.mjs` emit
   the two halves as `<span class="nobr">Howell NJ</span> · <span class="nobr">October 2026</span>` so it wraps only at the dot.
   Re-run the 390/320 overflow check on all 13 job pages and 4 state pages.

2. **Blocker: `nobr.mjs` no longer runs last, so job, state and news pages get no `.nobr` spans (0 on every generated
   page; Home has 19).** `tools/build.mjs` runs `nobr.mjs` before `generate()` from `seo-pages.mjs`. Fix: move
   `tools/nobr.mjs` out of the first loop and spawn it after `generate({ stamp })` and before `seo.mjs`. Then confirm
   `grep -c 'class="nobr"'` is non-zero on `news.html` and a job page ("Phase 4", "Close-in", "build-out" occur there).

3. **Should: the split-phrase pass and its tests do not cover the W7 pages.** `demo/tools/qa/split-phrases.mjs` default path
   list stops at `/404.html`. Add `/news.html`, two job pages (`/projects/homegoods-brick-nj.html`,
   `/projects/burlington-montgomery-village-md.html`) and two state pages (`/where-we-build/new-jersey.html`,
   `/where-we-build/maryland.html`), and make it also fail when `document.documentElement.scrollWidth > innerWidth`. This is
   what would have caught 1 and 2.

4. **Should: W7 CSS still uses the old label voice and weight 700** (refine-2 1.4: all 700 become 600; caps labels are mono).
   `seo-pages.css`: `.crumbs ol` and `.sp-table thead th` are `700 var(--step--1) var(--font-body)` with `.09em` tracking;
   replace both with `500 var(--label)/1.3 var(--font-mono); letter-spacing: .04em;` (keep uppercase). `.sp-card-t` 700 → 600
   and add `font-stretch: 88%`. Visible on every job and state page next to a real mono label (`BRICK NJ · MAY 2026`), so
   two label voices sit one line apart.

5. **Should: state-page table rows misalign at 1280 and break dates at 390.** The job link (`.sp-table th a`, inline-flex,
   48 px) is centred while Town and Posted cells are `vertical-align: top`, so the link sits ~12 px below its row's text.
   At 390 "October / 2026" and "Ross, Parsippany, / NJ" break. Fix in `seo-pages.css`:
   `.sp-table tbody th, .sp-table td { vertical-align: middle; }` and `.sp-table td:last-child { white-space: nowrap; }`;
   in `seo-pages.mjs` join town and state with a no-break space (`Parsippany,&nbsp;NJ`) in the row header and Town cell.

6. **Should: state-page facts stack one per row at 390** (5 / 5 / 2026 take ~230 px of a 844 px screen; owner item 9).
   `.facts` uses `minmax(min(12rem,100%),1fr)`. Fix: `.sp-head .facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }`
   (dt labels wrap; numerals fit at 44 px).

7. **Should: news month groups are separate `.sec` sections on the same band, so each month boundary is ~120 px of empty
   space at 1280** (bottom padding + top padding) and the page is 6094 px tall at 1280. Fix in `seo-pages.css`:
   `section[aria-labelledby^="n-"] + section[aria-labelledby^="n-"] { padding-top: 0; }` and
   `section[aria-labelledby^="n-"]:has(+ section[aria-labelledby^="n-"]) { padding-bottom: var(--s-6); }` (48 px between
   months). Hierarchy note in the same place: the month `h2.label` is now smaller than the item h3s it heads; keep it mono
   but add `color: var(--text)` and `margin-bottom: var(--s-2)` so it reads as the group head, not as one more date.

8. **Should: two careers job titles break awkwardly at 390** (owner item 10): "Warehouse Worker / Delivery Driver" starts
   line 2 with "/", and "Construction- / Service Coordinator" splits at the hyphen. Fix in the careers source: a no-break
   space before the slash (`Warehouse Worker&nbsp;/ Delivery Driver`) and wrap `Construction-Service` in
   `<span class="nobr">`; or add `Construction-Service` to `PHRASES` in `tools/nobr.mjs`.

9. **Nice: the middle dot in condensed headings is cramped** ("Phase 4·Close-in and finishes" on job pages; "Retail
   build-outs·Retail construction" under Home "Covered by"). At 88% width with negative tracking the word spaces shrink to
   ~3 px. Fix: emit the separator as `<span class="sep" aria-hidden="true">·</span>` with `.sep { margin-inline: .2em; }`,
   and on Home's "Covered by" row put a real space on both sides of the dot.

10. **Nice: "Strip-center / store" wraps to two lines in the Home building-type control at 390** (deviation 3 lets
    `.tour-seg span` wrap under 640) while its neighbours sit on one line. Hand to W6, which rebuilds this control with
    four types: use a 2x2 grid at <640 so every label fits on one line, then restore `.tour-seg span` nowrap at all widths.

11. **Nice (for W2, header):** `.colors-btn` and `.menu-group > span` are still uppercase sans with `.08em` tracking, the
    pre-W1 label voice. When W2 rebuilds the header, use the mono label role (`500 var(--label)/1.3 var(--font-mono)`,
    `.04em`) or sentence-case sans, and drop `.theme-lbl` with the theme switch.

## Re-check after fixes
Overflow and split-phrase pass at 320/390/1280 on the pages in fix 3; true-390 shots of a state page, a job page and
`news.html`, light and dark.
