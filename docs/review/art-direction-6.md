# Art direction 6: strict review against a 5.0 bar

Shots: `.work/shots/loop6/`, all 14 pages at 1280 light, 1280 dark and 390 light. Every shot was viewed in full.
y positions are in shot pixels. The 1280 shots are 1000 px wide (1 shot px is about 1.28 CSS px), and the 390 shots are 1:1.
Positions marked "CSS" were measured on the live site (127.0.0.1:4321) with `demo/tools/cdp.mjs`, and each proposed CSS fix
was injected live to confirm it works. No site files were edited.

Note on the shots: only home-390 and 404 were re-shot after the final footer tweak. In the other shots the footer
labels appear centred, but on the live site they are left-aligned on every page at 1280, 390 and 320. That is not an issue.

## 1. Score: 4.7 / 5 (AD5: 4.4)

The F round fixed the big problems. h1 tops are now 180 CSS px on 12 pages at 1280 and 149 at 390. Dark bands are distinct,
the jump list works, and the native controls are styled. Two blockers remain. Both are spacing and alignment slips of the
same kind AD5 called blockers: the FAQ sections sit 36 px under the forms, and the facts labels are misaligned on National
and About, which the F4 change caused.

| Page | Score | What keeps it below 5.0 |
|---|---|---|
| Home | 4.8 | The footer labels are underlined, and the last brand column has 3 names where the others have 6 |
| Virtual tour | 4.8 | The descriptions in the phase index still start about 12 CSS px apart |
| Retail build-outs | 4.7 | The page has one flat background and no band closer, unlike the other service pages, and the closer repeats the photos link |
| Commercial construction | 4.7 | At 1280×800 the head's Request a bid sits below the fold |
| Facility maintenance | 4.8 | Shared items only (footer labels) |
| National accounts | 4.6 | **The head facts labels are 22 px out of line**, and "Every / location, 24/7" breaks badly |
| Projects | 4.6 | The same strip center appears twice in the first 16 photos, captions wrap to 2-3 lines at 390, and "4 Phase 4" repeats itself |
| Request service | 4.6 | **The FAQ starts 36 px under the form** |
| Request a bid | 4.6 | **The FAQ starts 36 px under the form**, and the head's left column is empty for 150 px |
| About | 4.6 | **The "25 years" label sits 54 px below the other two**, and the HQ photo is still mostly sky |
| Careers | 4.6 | **The FAQ starts 36 px under the form**, and "Pay: to be confirmed" still appears 10 times (F33, owner's call) |
| About this concept | 4.7 | The "PALETTE" legend touches the lede |
| Privacy note | 4.9 | Shared items only |
| 404 | 4.8 | Shared items only. The page is now finished |

**Counts:** Blocker 2 · Should 8 · Nice 5.

**Ruling: the commercial-construction h1 at y≈460 (390).** This is fine. It is a different head type: a photo-band hero,
the one service page that leads with a full-bleed job-site photo. The h1 rule is about drift between heads of the same type,
and all the plain and split heads now agree to the pixel. The test that matters is whether the main action is one tap away
in the first screen. At 390×844, Request a bid ends at y 695, above the 56 px action bar (788). At 320×640 it falls below
the fold, but the action bar's Bid button covers that case. Keep it. The same head does fail at 1280, where the CTA ends at
877 CSS on an 800-tall screen. G4 fixes that without changing the 390 layout.

## 2. F-item status

| Item | Status | Evidence |
|---|---|---|
| F1 retail jump list | Verified | retail-390 y≈988-1036: links have gaps and wrap to 2 rows |
| F2 section spacing | Verified | features y≈300-360 and 650-730; request-service y≈780-850. The same defect remains under the forms: see G1 |
| F3 h1 position | Verified | Live h1 top is 180 on 12 pages at 1280 and 149 at 390. Home's hero panel is 212. Commercial is ruled fine above |
| F4 facts numerals | Verified on Home, regressed elsewhere | Home labels align (2936-3019 for all four dds). National and About are now off: see G2 |
| F5 dark bands | Verified | index-dark facts band against the brand section; commercial-dark expect, closer and footer read as separate blocks |
| F6 tel nowrap | Verified | index-390 y≈597 and request-a-bid-390 aside: the number stays on one line |
| F7 file input and radios | Verified | Styled file button in light and dark. The radio size line was not added, but the native size reads fine, so no action |
| F8 shared FAQ grid | Verified | Service, bid and careers use the same label column plus list |
| F9 two-column short lists | Verified | commercial y≈410-530, about y≈700-865, features y≈320-565 |
| F10 missing actions | Verified | commercial head and closer, national head, projects closer |
| F11 closer call buttons | Verified | maintenance y≈2615 and request-service y≈2695 |
| F12 national h2s | Partly | "multi-site" is fixed. "Every / location, 24/7" still breaks (G11) |
| F13 tour phase index | Partly | Text is 16 px now, but the descriptions start at 1493 vs 1505 CSS (G7) |
| F14 project captions | Verified at 1280 | At 390 they now wrap as "OPENING / DAY" (G6) |
| F15 dates nowrap | Verified | projects y≈1093, about y≈2800 |
| F16 HQ photo | Not effective | The 1280 frame is portrait, so the y focal point does nothing (G8) |
| F17 about facts | Done, new defect | 3 items, no new wording, but the labels are misaligned (G2) |
| F18 heading collisions | Verified | request-service y≈882-915, about y≈2040-2075 |
| F19 retail ledger | Verified | retail y≈320-385 |
| F20 404 | Verified | 404-1280 y≈312-413: the jump row and padding are in |
| F21 maintenance sections | Verified | 4 jump links; Work orders folded into "When something breaks" |
| F22 sticky photo | Verified in code | site.css:794. A full-page shot cannot show sticky |
| F23 careers copy | Verified | careers y≈968: one line |
| F24 palette legend | Verified style, new collision | The legend touches the lede (G9) |
| F25 features copy | Verified | features y≈4143 |
| F26 tour 390 buttons | Verified | tour-390 y≈1211: same size type |
| F27 Home h2 | Verified | "NMBOC in four facts" |
| F28 brand grid | Done | CSS columns give 6/6/6/6/3 (G12) |
| F29 footer labels | Done, new defect | Left-aligned live, but the labels are underlined because they sit inside the link (G3) |
| F30 stepper row | Verified | index y≈1136 |
| F31 hero Apply | Verified | index y≈527 |
| F32 Recent work | Verified | projects y≈1060-1190 aligns to the gutter |
| F33 pay line | Open (owner) | Still 10× on careers y≈587-920 |
| F34 construction intro | Verified | commercial y≈835-895 |

## 3. Still left (ranked; shared CSS first inside each tier)

### Blocker for 5.0

**G1. FAQ sections sit 36 px under the forms. Blocker. Three pages, both widths.**
request-service-1280-light y≈2612→2655 (privacy line to "Questions about service"); request-a-bid-1280-light y≈912→955;
careers-1280-light y≈2656→2700. Live at 390, `.faq-sec` starts directly at the bottom of `.bid-grid` / `.apply-grid` with
36 px top padding: request-service y 3955 CSS, request-a-bid y 1622 CSS, careers y 4749 CSS. Every other section break is `--section` (up to 96 px).
Cause: site.css:649 `.form-sec, .faq-sec { padding-block: var(--s-5) 0; }`.
Fix (site.css:650): `.faq-sec { padding-block: var(--section); }`.

**G2. Facts labels are out of line on National and About. Blocker.**
- national-accounts-1280-light y≈170-235: the "ACROSS THE UNITED STATES" label starts 22 CSS px below "EMERGENCY RESPONSE" (dt 270 vs 248).
  At 390 the gap is 16 px (y≈440-520). Cause: F4's `.facts dd.word { line-height: 1.613 }` still applies after `.nat-facts` shrinks the font.
  Fix (site.css:427): `.nat-facts dd, .nat-facts dd.word { font-size: var(--step-2); line-height: 1.1; }`. Tested live: all four labels land at 252/252/352/352.
- about-1280-light y≈590-660: the "IN BUSINESS" label is 54 CSS px below "HEADQUARTERS" and "OWNERSHIP" (dt 832 vs 778).
  Fix (site.css:732, append): `.facts dd.txt { min-height: var(--numeral); display: flex; align-items: flex-end; }`. Tested live: all three labels land at 832.

### Should

**G3. Footer contact labels are underlined. Should. Every page.** index-390-light y≈7080-7235 and 404-1280-light y≈615-740:
"PHONE", "SALES" and the other labels carry the link underline, so they look like separate links. The cause is that the label `span` sits inside the `<a>`.
Fix:
- In partials/footer.html, wrap each value: `<a href="tel:+18883406900"><span class="k">Phone</span> <span class="v">888-340-6900</span></a>`, and the same for the 3 emails.
- In site.css (after 190): `.foot address a { text-decoration: none; } .foot address a .v { text-decoration: underline; text-underline-offset: .2em; }`.

**G4. Commercial head CTA is below the fold at 1280. Should.** commercial-construction-1280-light y≈485-685. At 1280×800, the 21:9 photo is
549 px tall, the h1 starts at 616 CSS and Request a bid ends at 877 CSS. Fix (site.css:273, in the ≥820 rule): `.photo-band .frame { --ratio: 3 / 1; }`.
Tested live: the photo is 427 px, the h1 starts at 494 and the button ends at 755. The 390 layout does not change.

**G5. Same building twice in the first gallery screen. Should.** projects-1280-light y≈660-885 (row 2, col 4, `comp-strip-center`)
and y≈1500-1665 (row 3, col 3, `comp-strip-evening`): the same strip center from almost the same angle. Fix: delete the
`comp-strip-evening` row in tools/media-build.mjs:53 and its data/media.json entry (line ≈877), then rebuild. Home's poster uses `comp-strip-center`, so keep that one.

**G6. Gallery captions wrap to 2-3 lines at 390. Should.** projects-390-light y≈715-740, 955-980, 1195-1220 ("PHASE 6 · OPENING / DAY"),
and y≈2895-2935 ("PHASE 2 · / STRUCTURE AND / FRAMING"). The rows end ragged. Fix:
- In tools/fill-photos.mjs:97-100, render the caption as two pieces, each escaped:
  `<span class="tag">${esc(\`Phase ${ph}\`)}${name ? \`<span class="cap-name">${esc(' · ' + name)}</span>\` : ''}</span>`.
- In site.css: `@media (max-width: 599px) { .gallery .cap-name { display: none; } }`.
- Keep the full name in the lightbox.

**G7. Tour phase index is still ragged. Should.** tour-1280-light y≈1325 vs 1335: descriptions under one-line names start about 12 CSS px higher than under
two-line names (1493 vs 1505). `min-height: 2.5em` is shorter than two lines at line-height 27.2 px. Fix (site.css:494): `.pi-list strong { display: block; min-height: 2lh; }`.
Tested live: all seven start at 1505.

**G8. About HQ photo is still mostly sky and lawn. Should.** about-1280-light y≈2205-2555: the building is a thin band at about 55-65%.
The frame is portrait (about 460×555), so the source is cropped from the sides and F16's y focal point has no effect. Fix (site.css, beside .where-grid):
`@media (min-width: 820px) { .where-grid .frame { --ratio: 16 / 9; align-self: center; } }` and set the media.json focal for `facility-nmboc-building` to `{ "x": 0.6, "y": 0.6 }`.

**G9. Features "PALETTE" legend touches the lede. Should.** features-1280-light y≈450→467 and features-390-light y≈590→613: there is no gap
between "Your pick changes this page only." and the legend. Fix (site.css:762): `.page-features fieldset { margin-top: var(--s-4); }`.

**G10. Retail has no band anywhere. Should.** retail-build-outs-1280-light and -dark, y≈90-1940: the whole page is one background with
rules. Commercial, maintenance and national all end on a navy closer. The secondary button "See build-out photos" (y≈651) also repeats the
"All build-out photos" link 220 px above it (y≈428). Fix (retail-build-outs.html:66-69): make the closer
`<section class="sec dark"><div class="wrap">` around the existing h2 and actions, matching commercial-construction.html:44, and drop the "See build-out photos" button.

### Nice

**G11. "Every / location, 24/7".** national-accounts-1280-light y≈818-850: `text-wrap: balance` leaves "Every" alone on line 1.
Fix (national-accounts.html:36): `Every&nbsp;location, 24/7`, which breaks as "Every location, / 24/7". The copy does not change.

**G12. Brand grid's last column is short.** index-1280-light y≈2690-2900 and about-1280-light y≈1490-1700: the columns hold 6/6/6/6/3 names.
Fix (the brand-list rule from F28): `columns: 4 12rem;`, which gives 7/7/7/6 at 1280. Phone keeps its 2 columns.

**G13. "4 Phase 4" repeats.** projects-1280-light y≈1093, 1157, 1221, 1285 and projects-390 y≈1820: the numeral and the text say the same thing.
Fix (projects recent-rows markup): make the visible text "See in 3D" (`<span class="numeral" aria-hidden="true">4</span> See in 3D`). The aria-label already names the phase.

**G14. Request-a-bid head is empty on the left.** request-a-bid-1280-light y≈250-400: there is 150 px of nothing under the lede beside the blueprint.
Fix (site.css:678): `.bid .head-split .scene { max-width: 16rem; justify-self: end; }`. This shortens the head by about 110 px.

**G15. Careers ledger runs into "Open roles".** careers-1280-light y≈290→335: the gap is 58 CSS px, which reads as part of the head. Fix (site.css:760): `.careers .head-ledger + .sec-tight { margin-top: var(--section); }`.

## Hard-rule check

No fix adds a heading that starts with "The" or any new copy. G11 is a no-break space, and G13 reuses the "See in 3D" wording from commercial.
G6 keeps every caption piece escaped. Nothing adds motion. After fixing, re-shoot all pages and re-run the h1 and facts-label checks.
Check G2 and G4 again at 390 and 320.

## Coder fix round 6

| Item | Status | Change |
|---|---|---|
| G1 FAQ spacing | Done | site.css: `.faq-sec { padding-block: var(--section); }` |
| G2 facts labels | Done | `.nat-facts dd` line-height 1.1; `.facts dd.txt` min-height + flex-end |
| G3 footer labels | Done | footer.html wraps values in `.v`; underline only on the value |
| G4 commercial CTA | Done | `.photo-band .frame` 3 / 1 at 820+ |
| G5 duplicate strip | Done | `comp-strip-evening` removed from media-build.mjs and media.json |
| G6 captions | Done | fill-photos.mjs: `.cap-name` piece (escaped), hidden under 600 px |
| G7 phase index | Done | `.pi-list strong { min-height: 2lh }` |
| G8 HQ photo | Done | where-grid frame 16 / 9 at 820+; focal y 0.6 |
| G9 palette legend | Done | `.page-features fieldset { margin-top: var(--s-4) }` |
| G10 retail closer | Done | closer is now `section.sec.dark`; photos button dropped |
| G11 Every location | Done | no-break space |
| G12 brand grid | Done | `.names` columns 4 12rem at 1100+ |
| G13 Phase repeat | Done | visible text "See in 3D"; aria-label unchanged |
| G14 bid head | Done | `.bid .head-split .scene` max-width 16rem |
| G15 careers ledger | Done | margin-top var(--section) |
| F33 | Left open for owner | |
