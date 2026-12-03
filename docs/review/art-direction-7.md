# Art direction 7: strict review against a 5.0 bar

Shots: `.work/shots/loop7/`, all 14 pages at 1280 light, 1280 dark and 390 light. Every 1280-light and 390 shot was viewed in full, and the dark shots were checked as a contact sheet.
The 1280 shots are 1000 px wide (1 shot px is about 1.28 CSS px), and the 390 shots are 1:1. Positions marked "CSS" were measured on the live site
(127.0.0.1:4321) with `demo/tools/cdp.mjs`, and each proposed CSS fix was injected live to confirm it works. No site files were edited.

Note on the shots: `index-390-light` and `features-390-light` stop at 8100 px, so the bottom of the footer is cut off. This comes from the
shooter's height cap, not from the site. Both footers match every other page in the parts that are shown.

## 1. Score: 4.8 / 5 (AD6: 4.7)

The G round worked: all 15 items are verified. Eight pages are now at 5.0. The page scores average 4.92, but one Blocker of the same kind
as G1 is still open: on Careers the Apply form sits 36 CSS px under the list above it at 1280. That holds the overall at 4.8. All four items
that keep pages below 5.0 (H1-H4) are one-line CSS changes. Fixing them brings the overall to 4.9 or higher, with 12 of 14 pages at 5.0.

| Page | Score | What keeps it below 5.0 |
|---|---|---|
| Home | 4.8 | "Build a career with us" sits directly on its lede, with a 0 px gap (H3) |
| Virtual tour | **5.0** | Nothing |
| Retail build-outs | **5.0** | Nothing |
| Commercial construction | 4.8 | The head's two buttons nearly touch, 4 px apart, at both widths (H2) |
| Facility maintenance | **5.0** | Nothing |
| National accounts | **5.0** | Nothing |
| Projects | 4.9 | The Recent-work dates sit lower than their titles (H6) |
| Request service | **5.0** | Nothing |
| Request a bid | 4.8 | At 390, the blueprint pushes the first form field below the fold (H4) |
| About | 4.9 | At 390, the facts stack has gaps of empty space (H5) |
| Careers | 4.7 | **The Apply form starts 36 px under "Why work here" at 1280** (H1). "Pay: to be confirmed" is still repeated 10 times (F33, owner's call) |
| About this concept | **5.0** | Nothing |
| Privacy note | **5.0** | Nothing |
| 404 | **5.0** | Nothing |

**Counts:** Blocker 1 · Should 3 · Nice 2. F33 is still open for the owner and is not counted.

Kit floor: no horizontal scroll at 390 on any page, and no heading starts with "The" + a word (checked with grep across `src/pages`).
No build notes or criticism appear in visible copy. The main action is in the first screen on every page at 390×844, except Request a bid (H4).
The 3D tour still reads as the centrepiece at both widths. The dark theme is near-black and navy with no purple, and its bands stay distinct.

## 2. G-status

| Item | Status | Evidence |
|---|---|---|
| G1 FAQ spacing | Verified | request-service-1280 y≈2611→2693, request-a-bid-1280 y≈800→880, careers-1280 y≈2706→2785: each is now `--section` (about 105 CSS px at 1280, 44 px at 390) |
| G2 facts labels | Verified | national-1280 y≈203/281: both label rows line up. national-390 y≈483/571 line up. about-1280 y≈657: all three labels line up. New 390 side effect: H5 |
| G3 footer labels | Verified | Only the values are underlined on every page. index-1280 y≈3510-3550, about-390 y≈5150-5330 |
| G4 commercial CTA | Verified | Live at 1280×800, Request a bid ends at 755 CSS, inside the fold. The 390 layout is unchanged (ends at 695). Button spacing is a separate issue: H2 |
| G5 duplicate strip | Verified | `comp-strip-evening` is gone. The two Phase 2 photos in row 3 are the same job from two different angles, which is normal for a progress gallery, so no action |
| G6 captions | Verified | projects-390: every caption is one line ("PHASE 6") and the rows end level |
| G7 phase index | Verified | tour-1280 y≈1335: all seven descriptions start on the same line |
| G8 HQ photo | Verified | about-1280 y≈2290-2545: the frame is 16:9 and the building now reads as the subject. It still has a lot of sky, but that is acceptable |
| G9 palette legend | Verified | features-1280 y≈450→487 and features-390 y≈590→636: there is now a clear gap |
| G10 retail closer | Verified | retail-1280 y≈1695: navy closer. The repeated photos button is gone |
| G11 Every location | Verified | national-1280 y≈790: the heading breaks as "Every location, / 24/7" |
| G12 brand grid | Verified | index-1280 y≈2700 and about-1280 y≈1490: the columns hold 7/7/7/6 |
| G13 Phase repeat | Verified | projects-1280 y≈1093-1290: the rows read "4 See in 3D" |
| G14 bid head | Verified at 1280, new issue at 390 | request-a-bid-1280 y≈145-285: the blueprint is smaller and the left column is no longer empty. At 390 the same rule causes H4 |
| G15 careers ledger | Verified | careers-1280 y≈290→385 (about 120 CSS px). The same kind of gap two sections lower is H1 |
| F33 pay line | Open (owner) | careers y≈637-970, 10 times |

## 3. Still left (ranked; shared CSS first inside each tier)

### Blocker for 5.0

**H1. Careers: the Apply form sits 36 px under "Why work here". Blocker. 1280.**
careers-1280-light y≈1288→1320: the last rule of the Why list is 32 shot px (36 CSS) above the Apply section's dimension rule and the photo's corner marks.
The Apply form is the page's main action, and it reads as part of the list above it. This is the same kind of defect that G1 fixed on the FAQs.
"Why work here" also starts only 64 CSS px under "Don't see your role?" (y≈1018→1068).
Live: the list ends at 1650 CSS, `.apply-grid` starts at 1650, and its only top padding is `--s-5` (36 px).
Cause: site.css:750 `.apply-grid { … padding-top: var(--s-5); }` and site.css:764 `.careers .sec-tight { margin-top: var(--s-5); }`.
Fix (site.css:764-765): replace both careers rules with `.careers .sec-tight { margin-top: var(--section); } .careers .apply-grid { padding-top: var(--section); }`.
Tested live at 1280: "Why work here" moves down 52 px and the Apply heading lands 104 px under the list. At 390 the gaps become 44 px, which matches every other section there.

### Should

**H2. Commercial head buttons nearly touch. Should. Both widths.**
commercial-construction-1280-light y≈552-590 and -390 y≈647-695: "Request a bid" and "Turn on 3D view" are 4 CSS px apart, set only by a space character.
Every other button pair has a 16 px gap. Cause: site.css:394 `.still-actions` is a plain block and does not get the `.actions` flex gap.
Fix (site.css:394): `.still-actions { margin-top: var(--s-2); display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-3); }`.
Tested live: the gap is 16 px at 1280 and 390, and the buttons do not wrap at 390. Retail and maintenance use the same class for a single button, so nothing changes there.

**H3. Home: "Build a career with us" sits on its lede. Should. Both widths.**
index-1280-light y≈3229→3246 and index-390 y≈4145→4170: the h2's box ends exactly where the paragraph begins (live: 4088/4088 CSS), so the heading looks glued to the text.
Every other h2 has `--s-3` below it. Cause: the h2 is inside a `div` in `.career-teaser`, so `.sec > .wrap > h2` (site.css:76) does not reach it.
Fix (site.css:348, append): `.career-teaser h2 { margin-bottom: var(--s-3); }`. Tested live: the gap is 16 px.

**H4. Request a bid at 390: the blueprint pushes the form below the fold. Should.**
request-a-bid-390-light y≈313-457: G14's `max-width: 16rem; justify-self: end` also applies at 390. The drawing now sits alone at the right, with an empty
left half, and it pushes "Project details" to y 505. The first project-type radio is at 813 CSS, under the 56 px action bar (fold at 788).
On a phone the drawing is decoration and the form is the action.
Fix (site.css:683, after the rule): `@media (max-width: 819px) { .bid .head-split .scene { display: none; } }`.
Tested live: "Project details" moves up to 337, and the first radio to 645, inside the first screen.

### Nice

**H5. About at 390: the facts stack is loose.** about-390-light y≈600-880: G2's `min-height: var(--numeral)` on the text facts (needed at 1280 to align the labels)
leaves about 22 px of empty space above "Ivyland, PA" and "Family-owned" when the facts stack in one column. The three items then sit about 100 px apart.
Fix (site.css:737, append): `@media (max-width: 599px) { .facts dd.txt { min-height: 0; } }`. Tested live: the gaps close by 23 px each, and 1280 does not change.

**H6. Projects: the Recent-work dates sit lower than their titles.** projects-1280-light y≈1080-1250: `align-items: center` puts "NOVEMBER 2026"
between the title line and the description line (live: date top 1391, title top 1373). The dated list on About ("Where to meet us") aligns its dates to the first line.
Fix (site.css:727, inside the ≥820 rule): `.recent-rows li { align-items: baseline; }`. Tested live: the date and the title share a baseline.

## Hard-rule check

No fix adds copy, a heading or motion. H4 hides a decorative SVG only below 820 px, and the form, aside and action bar are untouched. After fixing,
re-shoot careers-1280, commercial at both widths, index at both widths, request-a-bid-390, about-390 and projects-1280. Raise the shooter's
8100 px cap so that index-390 and features-390 show the whole footer.

## AD7 re-check

Shots: `.work/shots/loop8/` (the 9 re-shot files). I checked each H item against the shots and the live site (`demo/tools/cdp.mjs`).

| Item | Status | Evidence |
|---|---|---|
| H1 careers gap | Verified | careers-1280 y≈1018→1110 and 1330→1400: "Why work here" and "Apply in about 2 minutes" each start a full `--section` below the block above them. The FAQ and the photo are unchanged |
| H2 commercial buttons | Verified | commercial-1280 y≈553 and -390 y≈647: 16 px gap, one row at both widths |
| H3 home career h2 | Verified | index-1280 y≈3223→3259: the lede now sits 16 px under the heading |
| H4 bid at 390 | Verified | request-a-bid-390: "Project details" is at y≈376 and the first radio at y≈668, in the first screen. 1280 is unchanged |
| H5 about facts at 390 | Verified | about-390 y≈620-830: even, tight stack. The labels at 1280 still line up (unchanged rule) |
| H6 recent rows | Verified | projects-1280 y≈1090-1320: each date shares a baseline with its title, and the rows stay evenly padded |

Nothing broke. The only odd things in the new shots come from the shooter, not the site:
- index-1280 y≈2840-3500: the "Three ways" thumbnails and the career photo are blank. Live at 1280 and 390, the career image loads (`complete`, 471×471 px).
- index-390 below y≈7880 and features-390 below y≈8200: the page header repeats instead of the end of the footer. Live, both footers end normally (8503 and 8825 CSS px).

To fix the shooter (`tools/shoot-pages.mjs`), capture pages taller than 8000 px in slices of 8000 px or less and stitch them. Before capturing,
wait for every `img` to finish decoding, for example with `Promise.all([...document.images].map(i => i.decode().catch(() => {})))`.

| Page | Final |
|---|---|
| Home, Virtual tour, Retail build-outs, Commercial construction, Facility maintenance, National accounts, Projects, Request service, Request a bid, About, Careers, About this concept, Privacy note, 404 | **5.0** each |

**Overall: 5.0 / 5.** No design items are open.

**Owner's item (separate, not scored): F33.** "Pay: to be confirmed by NMBOC" still appears 10 times on Careers. It needs NMBOC's pay answer or the owner's ruling to drop the line.
Until then, Careers is 5.0 on design but its copy is not final.
