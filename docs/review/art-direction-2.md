# Art direction 2: final review (all pages)

Shots: `.work/shots/final/`, all 14 pages at 1280 light; index, tour, projects, request-service and careers at 1280 dark;
index, tour, request-service, careers and projects at 390. Judged against DESIGN.md §1, 3, 5-9, DECISIONS.md D16 and AD1.

## Score: 4.0 / 5 (AD1 was 3.5)

The spine works now. Home and Tour read as a $5k 3D-first contractor site. The score is held down by two CSS
collisions that make pages look broken (404, About this concept), the 390 stepper, and four pages whose right half
or closer is empty (Retail build-outs, Request service, Careers, Privacy).

| Page | Score | One line |
|---|---|---|
| Home | 4.4 | Stage framed beside the panel, model edged and accented, stepper, panel and photo chain read as one story. |
| Virtual tour | 4.2 | Toolbar, side panel and 7-phase index make it complete. The phase-1 camera shows mostly empty lot. 390 stepper is clipped. |
| Retail build-outs | 3.4 | Thinnest page: one narrow column with the right half empty, a boxed phase-tile row, and not the specimen-sheet layout. |
| Commercial construction | 4.2 | Photo-band head with overlapping panel and a timeline spine. This is the best service page. |
| Facility maintenance | 4.1 | Hotspot list beside a photo and the two-page spread work. The head's right half is bare, which is acceptable. |
| National accounts | 4.1 | Framed facts block and ruled label column look calm and expensive. |
| Projects | 4.0 | Real photos with phase captions, but 56 thumbs make a 7,400px wall and the crop marks of neighbouring thumbs collide. |
| Request service | 3.9 | The call block is right. The head band's right half is empty navy. |
| Request a bid | 4.0 | Drawing sheet, step form and ruled aside follow the spec. The step count disagrees with itself. |
| About | 3.6 | No photograph on the page, no `.sig` in the head, and the "Where to meet us" columns are misaligned. |
| Careers | 3.7 | The role ledger is good. The photo column stops 850px before the form ends, and the photo repeats the one on Home. |
| About this concept | 3.3 | The body class collides with the list CSS: a stray rule and gap above the header. |
| Privacy note | 3.6 | Clean 62ch column, but the closer is two orphan buttons under a rule with no heading. |
| 404 | 3.0 | The 6rem mark rule also hits the header and footer marks, so the header logo is huge. |

### AD1 items: status
| AD1 | Status |
|---|---|
| 1. Camera framed beside panel | Fixed. The store sits in the visible area at about 60%. |
| 2. Model contrast, edges, accent | Fixed. Edges are drawn, the storefront band is in the accent, and dark mode is readable. |
| 3. Hotspot dot at phase 1 | Fixed. |
| 4. Tour empty below canvas | Fixed (side panel, phase index). The side panel still ends about 250px before the stepper, which is acceptable. |
| 5. Footer copyright / strip | Fixed. |
| 6. Hero panel dead space | Mostly fixed. About 80px remains between "Apply for a job" and the 911 box (nice-to-have, item 14). |
| 7. Phone bar labels wrap | Fixed (Call / Service / Bid / Apply). |
| 8. 390 stage framing | Fixed. |
| 9. No-WebGL poster crop | Not re-shot. Unverified. |
| 10. Pause rotation on canvas toolbar | Fixed. |
| 11. Brands 5 columns | Fixed. |
| 12. Facts band centred | Fixed. |

## Strengths
1. The model is the spine. Home opens on a framed, edged, accented store, and the stepper drives the model, the panel and a real
   phase photo. Tour adds the canvas toolbar, side panel and phase index. Both themes hold up, and dark mode is black-navy, not purple.
2. Real NMBOC job-site photos everywhere, each captioned "Category · Phase N" under crop marks. That ties every photo
   back to the seven phases and reads as a real contractor, not a template.
3. The drafting system is consistent across 14 pages: dimension-rule h2s, phase numerals, ruled lists, and the framed facts block.
   The three doors are always one tap away (header, hero, closers, phone bar).

## Revision list (ranked, one Sonnet round)

1. **404, all widths, blocker.** `.error-page .mark` (site.css:613-614) also sizes the header and footer marks, so the
   header logo is 6rem. **Fix:** change both selectors to `.error-page main .mark`.
2. **About this concept, all widths, blocker.** `<body class="features">` matches the list rules `.features {border-top;
   margin-top}`, `.features p`, `.features dt/dd` (site.css:600-605, 733-735). The result is a 2px rule and a gap above the header, and the rules also hit
   every p, dt and dd on the page. **Fix:** rename the body class to `page-features` (update any `body.features` / `.features ...`
   page-level selectors first), so `.features` means only the numbered list.
3. **Home + Tour, 390, blocker.** The first and last stepper cells run into the dimension string's end ticks and look clipped at
   the gutters. "Previous phase" and "Play all phases" wrap to two lines. **Fix:** at <640 make the stepper `ol` a
   `grid-template-columns:repeat(7,minmax(0,1fr)); gap:4px`. Inset the dimension line by half a cell
   (`inset-inline:calc(100%/14)`) and hide its end ticks. Give the control buttons `white-space:nowrap; font-size:var(--step--1)`.
   Check that there is no horizontal scroll at 320.
4. **All pages with a band closer, 1280 + 390, should.** The closer (`--band`) and the footer (`--band`) merge into one
   navy block with about 130px of dead space, so the closer looks like it is floating (Home, Construction, Maintenance, National
   accounts, About, Request service, Request a bid, Projects). **Fix:** add a `--band-line` token (band-text at 18% via color-mix, in the
   token blocks) and give the footer `border-top:1px solid var(--band-line)`. Cut band-closer `padding-bottom` to `--s-5`.
5. **Retail build-outs, 1280, should.** The page does not have its specified composition. The content sits in a ~570px column with the right
   half empty, and the head text floats in the middle of a tall row. **Fix (DESIGN §8):** at >=1100 use a grid `14rem minmax(0,1fr)`, with the jump list
   as a sticky left column (`position:sticky; top:calc(var(--head-h) + var(--s-3))`, 48px rows). All sections go in the
   right column, with ruled rows at full width. Set head `align-items:start`. Restyle "Phases in a build-out" as bare accent numerals
   plus a name on the dimension string (like the Construction spine), not boxed tiles.
6. **Request service, 1280, should.** The head band's right half is about 470px of empty navy. **Fix:** make the head `3fr 2fr`
   at >=820. On the right, place a framed phase-7 photo (the maintenance photo of the NMBOC-shirt tech, crop marks in
   `--band-accent`, caption "Phase 7 · Ongoing care 24/7"). Hide it at <820 so the call button stays above the fold.
7. **Careers, 1280, should.** The photo column ends about 850px before the form does, and the photo is the same one as Home's careers
   teaser. **Fix:** give the figure `position:sticky; top:calc(var(--head-h) + var(--s-4)); align-self:start`. Swap it for a different
   crew photo from media.json (one of the NMBOC-shirt maintenance shots). Put the FAQ below at full width
   or in 2 columns so it doesn't leave the right half blank.
8. **About, 1280, should.** There is no photograph on the page and no `.sig` in the head. The anniversary logo and HQ strip were not supplied.
   **Fix:** use media.json `facility-nmboc-building` framed beside the map in "Where we work" (or as the strip after "Where to meet
   us"), with the caption "Headquarters · Ivyland, PA". Put the mark at 8rem in `--band-accent` as the head's `.sig` (right column, above
   the line). Also align "Where to meet us": rows use one fixed grid `11rem 7rem minmax(0,1fr)` (NEXT and RECENTLY now start at
   different x).
9. **Projects, 1280 + 390, should.** The 56-photo wall is about 7,400px at 1280. At 390 the Recent work log sits after the entire grid. The 12px grid gap
   lets the 6px-outset crop marks of neighbouring thumbs touch ("][" noise). **Fix:** set the grid gap to `var(--s-4)`. Show the first 16
   (filtered) with a `.btn-2` "Show all N photos" button (no auto-load, count updates). At 390 place the log after the first 8
   photos, as at 1280.
10. **All pages, 390, should.** The utility row wraps to two rows (about 108px) above the 64px header bar. **Fix:** at <640 hide
    `.util-apply` (Apply is in the phone bar) and `.theme-lbl`, so the call link and the Light/Dark switch fit one 48px row.
11. **Privacy, 1280 + 390, should.** The closer is a rule, about 90px blank, then two buttons with no heading. **Fix:** use the
    shared next-step pair markup with its h2 (from COPY; if COPY has none, the writer adds one first), with the top gap at `--s-5`.
12. **Tour, 1280 + 390, nice.** At phase 1 the camera shows a huge empty foreground lot with the site small at the top. **Fix:** per-phase
    camera target for phases 1-2 lowered and dollied in about 20% so the pad fills about 60% of the canvas. The phase index lines for 4 and 6 are one short
    sentence against 3-4 lines for the others. The writer evens them to about 2 lines in COPY.
13. **Request a bid, all, nice.** The progress list numbers 5 items while the legend says "Step 1 of 4". **Fix:** leave
    Review unnumbered in the progress `ol` (label only), matching "4 steps + review" in DESIGN §6.
14. **Home, 1280, nice.** The hero panel still has about 80px between "Apply for a job" and the 911 box. **Fix:** drop
    `justify-content:space-between`, put the 911 box straight after the actions with `margin-top:var(--s-4)`, and let the panel
    height follow its content (`align-self:start` inside the stage area).
15. **Commercial construction, 1280, nice.** "Turn on 3D view" mounts the Anchor store (A), but the timeline copy (drive-thru,
    kitchen) and its "See it in 3D" links use the restaurant pad (C). **Fix:** mount building C in the head view and update
    DESIGN §8 to match, so the page shows one building.

Blockers 1-3 plus items 4-8 should take the site to about 4.5. Re-shoot 404, features, home/tour at 390, retail,
request-service, careers and about after the round.
