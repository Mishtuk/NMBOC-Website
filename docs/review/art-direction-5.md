# Art direction 5: strict review against a 5.0 bar

Shots: `.work/shots/loop5/` with all 14 pages at 1280 light, 1280 dark and 390 light. Every shot was viewed in full.
y positions are in shot pixels. The 1280 shots are scaled to 1000 px wide, so 1 shot px is about 1.28 CSS px. The 390 shots are 1:1.
The h1 positions and tel-link wraps were measured on the live site (127.0.0.1:4321) with `tools/cdp.mjs`.
No site files were edited.

## Score: 4.4 / 5

AD4 gave 4.5 against a looser bar. At 5.0, five things block: a broken jump list at 390, two pages where sections run
together, h1 positions that drift between pages, uneven numerals in the Home facts band, and dark mode where tint bands,
dark bands and the footer merge into one block. The other items are finish work: the native file input, radios, empty
half-columns, lines that wrap badly, and copy that repeats.

| Page | Score | What keeps it below 5.0 |
|---|---|---|
| Home | 4.6 | Facts band numerals sit at uneven heights, the phone number wraps at 390, the brand grid has a ragged last row, and the stepper controls take two rows |
| Virtual tour | 4.5 | Text in the "Seven phases" index starts at two different heights and is 14px, and the 390 Previous/Next buttons use smaller type |
| Retail build-outs | 4.2 | **The 390 jump list runs together ("What we doWhat to expect")**, and the head has a 185px gap under the CTA |
| Commercial construction | 4.3 | No Request a bid on the page except in the header, the "What you can expect" list fills half the width, and in dark mode the tint, quote and footer merge |
| Facility maintenance | 4.4 | "Work orders" is a whole section for one sentence, "What to expect from us" repeats "What you get", the closer uses text links, and the photo column is empty for 450px |
| National accounts | 4.4 | Label h2s break badly ("multi- / site", "Every / location"), and the head has no action |
| Projects | 4.5 | Captions read "Phase / 6" at 390, "November 2026" wraps, and the closer slogan repeats Home's h2 |
| Request service | 4.3 | **The form starts 22px after the emergency steps**, the h1 is lower than other pages, the file input and radios are native, and the aside h2 touches its rule |
| Request a bid | 4.3 | **The h1 is 60px lower than the other pages** (the head is vertically centred), the FAQ uses a different layout, and the phone number wraps at 390 |
| About | 4.4 | The HQ photo is about 75% sky, the facts row mixes styles, "Where we work" has no space between h2 and text, the Industries list is short lines across the full width, and the date wraps |
| Careers | 4.5 | The arrow is orphaned on its own line at 390, the file input is native, and "Pay: to be confirmed" appears 10 times |
| About this concept | 4.1 | **Sections have no spacing** (`.sec-tight` has no rule), the "Palette" legend style is off, one item is out of date, and the lede touches the rule |
| Privacy note | 4.6 | The h1 is 13px lower than on the service pages, and the 62ch column ends against a full-width closer rule |
| 404 | 4.0 | The buttons sit 13px above the footer, and the page looks unfinished |

**Counts:** Blocker 5 · Should 21 · Nice 8.

## Fixes (ranked; shared CSS first inside each tier)

### Blocker for 5.0

**F1. Retail 390 jump list runs together. Blocker. retail-build-outs-390-light y≈783.**
The links render as "What we doWhat to expectOpen stores / PhasesPhotos" with no gaps. The cause is that `.jump-m { display: block; }`
(site.css:774) overrides `.jump { display: flex; gap }`.
Fix: in site.css:774, change it to `.jump-m { display: flex; }`. The ≥900 rule that hides it stays.

**F2. Sections with no spacing. Blocker. Features + Request service.**
- features-1280-light y≈290-310 (lede to "Try the palettes"), y≈585-620 (theme switch to "What is in the concept"),
  y≈3620 ("Facts to confirm" dim rule sits on the last item's rule). The same happens at 390. The cause is that `.sec-tight` has no padding rule.
- request-service-1280-light y≈795-817: "Send a service request" starts 22px under the emergency steps. At 390 it is about 30px (y≈1020).
  `.emerg` has bottom padding 0 and `.bid-grid` has top padding `--s-4`.
Fix (site.css): `.page-features .sec-tight { padding-top: var(--section); }` and `.req .bid-grid { padding-top: var(--section); }`.

**F3. h1 position drifts (kit check-site rule). Blocker. All pages except Home.**
Measured h1 top in CSS px at 1280: tour, retail, maintenance, projects and careers 185; national 190; about, features, privacy and 404 201;
request-service 229; request-a-bid 246. At 390 the spread is 137-185. Some heads use `--head-top` (36px), some 4.5rem and some `--section`. The bid head
is also `align-items: center`.
Fix (site.css):
- In `:root`, set `--head-top: clamp(2.25rem, 1rem + 4vw, 4.5rem);`.
- Use `padding-top: var(--head-top)` for `.head-plain` (257), `.head-call` (402), `.head-tour` (431), `.head-split.head-top` (755),
  and `.head-alert, .head-band` (270 and 647).
- Delete the 4.5rem and `--section` top values.
- Change `.bid .head-split` (664) and `.service .head-split` (398) to `align-items: start`.
- Re-run check-site afterwards.

**F4. Home facts band numerals sit at uneven heights. Blocker. index-1280-light y≈2400-2470 (dark is the same).**
"13-month" and "Nationwide" are 0.7× size, so their line box is shorter, and their labels sit about 20px above "25" and "24/7". "Nationwide" also
nearly touches the right gutter.
Fix (site.css:242): `.facts dd.word { font-size: calc(var(--numeral) * .62); line-height: 1.613; }`. The line box then equals
`--numeral` and all four labels align. Afterwards, check the national-accounts head facts block, which shares `.facts`.

**F5. Dark mode bands merge. Blocker. Every `-1280-dark` shot.**
In dark mode `--bg2` is #1C2330 and `--band` is #1B2433, which are almost identical. The tint section, the dark closer and the footer read as one block. Examples:
commercial-construction-1280-dark y≈1500-2786 (expect list, pull quote and footer), about-1280-dark y≈0-560 (head band runs straight into the
leadership tint), and index-1280-dark (facts band against the brand tint).
Fix (DESIGN.md §3 and site.css, Harbor Navy dark blocks under both selectors): `--bg2:#161B23; --band:#22304A;`. Then run
`node demo/tools/contrast.mjs`. My estimates are band-text about 12:1, band-accent about 7.3:1 and muted on bg2 about 7.8:1. #22304A is navy, not purple.

### Should

**F6. Phone numbers wrap across lines. 390.** index-390-light y≈572 ("888-340- / 6900" in the emergency line) and
request-a-bid-390-light y≈1475 (aside "Prefer to talk?").
Fix (site.css): `a[href^="tel:"] { white-space: nowrap; }`.

**F7. Native file input and grey radios look unfinished.** request-service-1280-light y≈1740 (file), y≈1395-1490 (radios);
careers-1280-light y≈2520. In dark mode the file button is a light-grey system button.
Fix (site.css, after line 543):
`input[type="file"]::file-selector-button { min-height: 2.25rem; margin-right: var(--s-3); padding: 0 var(--s-3); border: 2px solid var(--text); border-radius: var(--radius); background: var(--surface); color: var(--text); font: 700 var(--step--1)/1 var(--font-body); cursor: pointer; }`
`input[type="radio"], input[type="checkbox"] { accent-color: var(--accent); width: 1.25rem; height: 1.25rem; }`

**F8. FAQ layout differs between pages.** request-a-bid-1280-light y≈940-1210 is a single 44rem column. Careers and Request service use a
label column plus a list.
Fix (site.css): make the grid shared. `@media (min-width: 820px) { .faq-wrap { display: grid; grid-template-columns: 16rem minmax(0, 1fr); gap: var(--s-2) var(--s-5); align-items: start; max-width: none; margin-inline: 0; } .faq-wrap > h2 { grid-row: 1 / span 9; margin: 0; } .faq-wrap > details { grid-column: 2; } }`.
Then delete the page-scoped copies at 698, 748, 764 and 783-784.

**F9. Short ruled lists leave half the width empty.** commercial-construction-1280-light y≈1600-1840 (list in the left 58%);
about-1280-light y≈1900-2190 (Industries: 7 short lines across the full width); features-1280-light y≈3720-4210 (facts list at 58% while the closer rule
is full width).
Fix: add `class="rules cols"` to those three lists and in site.css add
`.rules.cols { max-width: none; columns: 2 18rem; column-gap: var(--s-5); } .rules.cols > li { break-inside: avoid; }`.

**F10. Main action missing on two service heads and two quote closers.** commercial-construction-1280-light y≈640-690 (the head panel has only
"Turn on 3D view") and y≈1990-2140 (the quote closer has no action); national-accounts-1280-light y≈150-290 (no head action);
projects-1280-light y≈2170-2330 (quote closer).
Fix (markup):
- In commercial-construction.html, add `<a class="btn" href="/request-a-bid.html">Request a bid</a>` before the toggle in the head's
  `.still-actions`, and add `<p class="actions"><a class="btn" href="/request-a-bid.html">Request a bid</a></p>` after `.pull-by` in the closer.
  On `--band` it takes the band-accent fill, as on national-accounts.
- In national-accounts.html, add `<p class="actions"><a class="btn" href="/request-a-bid.html">Request a bid</a></p>` under the lede.
- In projects.html, add the same `.actions` to its closer.

**F11. Service closers use plain text links for the call.** facility-maintenance-1280-light y≈3100-3160 and request-service-1280-light
y≈2970-3020 ("Call 888-340-6900   Email ...").
Fix (markup): in `.line-end .row`, make the call link `<a class="btn btn-call" href="tel:+18883406900">Call 888-340-6900</a>` with the same band styling as the
request-a-bid closer, and keep email as the text link.

**F12. National label-column h2s break badly.** national-accounts-1280-light y≈385-430 ("Built for multi- / site programs") and y≈745-805
("Every / location, 24/7").
Fix: in national-accounts.html, write the h2 as "Built for multi‑site programs" (U+2011). In site.css, widen the `.rs` label column from `16rem`
to `18rem` at ≥1100.

**F13. Tour "Seven phases" index is ragged and uses small text.** tour-1280-light y≈1290-1420: the descriptions start about 20px apart because names
run 1 or 2 lines, and `.pi-line` is 14px. DESIGN says body is never under 16px.
Fix (site.css, inside the 7-column media block at 482-486): `.pi-list strong { display: block; min-height: 2.5em; }` and
`.pi-list .pi-line { font-size: var(--step-0); line-height: 1.45; }`.

**F14. Projects captions are redundant and break badly.** projects-1280-light y≈640 and 905 ("COMPLETED · PHASE 6 OPENING DAY", where the
separator is missing before the name); projects-390-light y≈750 onward ("COMPLETED · PHASE / 6 OPENING DAY"). Every completed photo is phase 6,
so the category repeats the phase.
Fix (tools/fill-photos.mjs:97): `const cap = ph ? \`Phase ${ph}${name ? \` · ${name}\` : ''}\` : (CAT_LABEL[e.category] || 'Project');`.
This also matches the "Phase 4 · Close-in and finishes" captions used everywhere else.

**F15. Dates wrap in log rows.** projects-1280-light y≈1090 ("NOVEMBER / 2026" while the other rows take one line) and about-1280-light y≈2914 ("9-10 December /
2026").
Fix (site.css): `.recent-rows .when, .dated .when { white-space: nowrap; }`. Also widen `.recent-rows li` (710) from `8rem` to `9.5rem`, and `.dated li` (760)
from `11rem` to `12.5rem`.

**F16. About HQ photo is mostly sky.** about-1280-light y≈2330-2670. The building fills the bottom fifth and the frame is tall.
Fix: in data/media.json, set `facility-nmboc-building` focal to `{ "x": 0.6, "y": 0.8 }`, then rebuild.

**F17. About facts row mixes styles.** about-1280-light y≈560-660: one numeral beside three text dds, and the last dd runs 4 lines. DESIGN says 3
columns.
Fix (about.html): keep 3 items (25 years · Ivyland, PA (Headquarters) · Family-owned), all as `dd.txt` except the numeral. Move "Project managers,
service professionals and a vetted national trade partner network" into the statement paragraph. Do not add new wording.

**F18. Headings collide with the next element.** request-service-1280-light y≈862 and request-service-390-light y≈3642: the "Have this ready"
descenders touch the 2px list rule. about-1280-light y≈2366-2390: the "Where we work" h2 has no gap above the paragraph. features-1280-light y≈3713: the facts
lede touches the list rule.
Fix (site.css): `.svc-aside h2, .where-grid h2 { margin-bottom: var(--s-3); } .sec-lede + .rules { margin-top: var(--s-3); }`.

**F19. Retail head left column is empty under the CTA.** retail-build-outs-1280-light y≈305-490 leaves about 185px of nothing beside the photo.
Fix (retail-build-outs.html): under `.actions`, add the careers-style ledger `<dl class="head-ledger">` with 3 items taken only from this page's
copy: "Schedule / Off-hours and phased", "Stores / Stay open", "Standards / Your brand's, every location". Reuse the `.head-ledger` CSS. Do not add new facts.

**F20. 404 looks cramped and unfinished.** 404-1280-light y≈297-310: the action row sits 13px above the footer. The page has about 220px of content.
Fix: in site.css add `.error-page main { padding-bottom: var(--section); }`. In 404.html, under the actions, add the jump row
`<nav class="jump" aria-label="Services">` with Retail build-outs, Commercial construction, Facility maintenance and Virtual tour.

**F21. Maintenance has a thin section and a repeated section.** facility-maintenance-1280-light y≈1925-2145: "Work orders" is a full section with
about 220px of padding for one sentence. y≈2720-2955: "What to expect from us" repeats the lede and "What you get".
Fix (facility-maintenance.html):
- Move the Work orders sentence under the "Have this ready" list in `#breaks` as a `p.sec-lede`, and delete `#work-orders`.
- Delete `#expect`.
- Remove both links from the head jump list, which leaves 4 links.

**F22. Maintenance photo column is empty beside the long list.** facility-maintenance-1280-light y≈1145-1330: there is about 450px under "Turn on 3D view".
Fix (site.css): `@media (min-width: 820px) { #look-after .still { position: sticky; top: 8rem; align-self: start; } }`.

**F23. Careers arrow is orphaned at 390.** careers-390-light y≈1997: "Don't see your role? Send us your details anyway." wraps, and the arrow
sits alone at the right edge.
Fix (COPY.md + careers.html): change the copy to "Don't see your role? Apply anyway", which fits on one line at 320.

**F24. Features "Palette" legend does not match "THEME".** features-1280-light y≈420 and features-390-light y≈580: it is bold display type and inset 2px,
while the theme control uses the small uppercase label.
Fix (site.css): `.page-features fieldset legend { padding: 0; font: 700 var(--step--1)/1.3 var(--font-body); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin-bottom: var(--s-2); }`.

**F25. Features has an out-of-date item.** features-1280-light y≈4193: "The 25th-anniversary badge and a headquarters photo for the About page", but About
now shows the HQ photo.
Fix (COPY.md + features.html): change it to "The 25th-anniversary badge for the About page".

**F26. Tour 390 buttons use mixed type sizes.** tour-390-light y≈1190-1250: "Previous phase" and "Next phase" are 14px, while "Play all phases" and "Reset view" are 16px.
Fix:
- In tour.css:143, drop `font-size: 0.875rem`.
- Make the visible labels "Previous" and "Next" with `<span class="vh"> phase</span>`, so they fit the 2-column row at 320.
- Keep the aria-labels as they are.

### Nice

**F27. Repeated slogan copy.** projects-1280-light y≈2170 ("Your big box retail specialist, delivering consistency at scale.") repeats Home's facts h2
(index y≈2340). Fix: rename Home's facts h2 to "NMBOC in four facts" (unique, no "The"), and keep the Projects quote.

**F28. Brand grid last row is ragged.** index-1280-light y≈2925 and about-1280-light y≈1680: the grid fills 5/5/5/5/5 then 2. Fix (site.css on the brand-name `ul`):
`display: block; columns: 5 10rem; column-gap: var(--s-3);` with `li { break-inside: avoid; }`. The columns then end within one row of each other.

**F29. Footer contact labels run into the values.** On every page, e.g. index-1280-light y≈4055-4130, "Sales sales@nmboc.com". Fix (partials/footer.html):
`<a href="mailto:sales@nmboc.com"><span class="k">Sales</span> sales@nmboc.com</a>` with `.foot .k { display: block; font: 700 var(--step--1)/1.3 var(--font-body); letter-spacing: .08em; text-transform: uppercase; color: var(--band-accent); }`.
Do the same for Phone, Service and Careers.

**F30. Home stepper controls take two rows.** index-1280-light y≈1120-1205: "See phase 7, ongoing care" sits alone under Previous/Next. Fix:
put all three in one `.actions` row.

**F31. Home hero "Apply for a job" is alone on its own row.** index-1280-light y≈527. Fix: make it an inline text line under the buttons ("Looking for
work? Apply for a job") with `margin-top: var(--s-2)`, or drop it, since the header and action bar already carry Apply.

**F32. Projects "Recent work" box is inset.** projects-1280-light y≈945-1395: the text sits 26px in from the gallery gutter. DESIGN says it is a full-width
band. Fix: remove the inner padding-inline so the text aligns to the gutter, or make it full-bleed with an inner `.wrap`.

**F33. Careers pay line repeats.** careers-1280-light y≈590-925: "Pay: to be confirmed by NMBOC" appears 10 times and reads unfinished. Fix: one line above the list,
"Pay for every role is set by NMBOC and shown when confirmed", with the per-row line removed. This changes the DESIGN spec, so it is the owner's call.

**F34. Construction intro floats.** commercial-construction-1280-light y≈700-800: there is a 100px gap after the head panel, and then an intro paragraph with no heading.
Fix: reduce the gap to `--s-5`, or open with the "Seven phases, one schedule" h2 and set the intro as its `.sec-lede`.

## Hard-rule check on these fixes

No fix adds a heading that starts with "The". No fix adds a new fact: F17, F19 and F25 only move, reuse or delete copy. The new dark band is navy, not purple.
None of the fixes adds motion. Before closing, run contrast.mjs (F5), check-site for h1 position and duplicate h2s (F3, F27), and a 320px overflow check (F26, F6).

## Coder fix round 5

| Item | Status | Note |
|---|---|---|
| F1 retail jump list | done | `.jump-m` is now flex |
| F2 section spacing | done | `.page-features .sec-tight` and `.req .bid-grid` get `--section` top padding |
| F3 h1 position | done | `--head-top` is a clamp; plain, call, tour, alert, band and split heads use it; bid and service heads align start |
| F4 facts numerals | done | `.facts dd.word` at .62 with line-height 1.613 |
| F5 dark tokens | done | `--bg2:#161B23; --band:#22304A` in both Harbor Navy dark blocks; DESIGN.md and tools/contrast.mjs updated (contrast.mjs had the old values hardcoded); all pairs pass (band text 11.24, band accent 7.25, muted/bg2 7.80). Palettes B and C dark left as they were |
| F6 tel nowrap | done | |
| F7 file input and radios | done | |
| F8 shared FAQ grid | done | page-scoped copies removed |
| F9 two-column short lists | done | commercial, about industries, features facts |
| F10 missing actions | done | commercial head and closer, national head, projects closer |
| F11 closer call buttons | done | facility maintenance and request service |
| F12 national h2s | done | non-breaking hyphen, label column 18rem at 1100+ |
| F13 tour phase index | done | |
| F14 project captions | done | tools/fill-photos.mjs |
| F15 dates nowrap | done | |
| F16 HQ photo | done | focal 0.6 / 0.8 |
| F17 about facts | done | 3 items, people line moved under the statement, no new wording |
| F18 heading collisions | done | |
| F19 retail ledger | done | three items from the page's own copy |
| F20 404 | done | bottom padding and service jump row |
| F21 maintenance sections | done | Work orders folded into "When something breaks", "What to expect" removed, jump list has 4 links |
| F22 sticky maintenance photo | done | |
| F23 careers copy | done | "Don't see your role? Apply anyway" (COPY.md too) |
| F24 palette legend | done | |
| F25 features copy | done | COPY.md too |
| F26 tour 390 buttons | done | 14px rule dropped; visible Previous / Next, accessible name still "Previous phase" / "Next phase" |
| F27 Home h2 | done | "NMBOC in four facts" |
| F28 brand grid | done | CSS columns |
| F29 footer labels | done | stacked label above value |
| F30 stepper row | done | "See phase 7" joins Previous / Next (home.js moves it) |
| F31 hero Apply | done | "Looking for work? Apply for a job" line |
| F32 Recent work | done | inner padding and fill removed so text aligns to the gutter |
| F33 pay line | skipped | changes the DESIGN spec; owner's call (review says so) |
| F34 construction intro | done | intro is now the lede of "Seven phases, one schedule" |
| QA N2 hash `#p=` | done | `phaseFromHash` in home-core.js, used by tour parseHash; test added |
| QA tour-dev out of dist | skipped | the build has no dist step (it stamps into public/), nothing to exclude |
