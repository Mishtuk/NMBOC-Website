# Round 3 art-direction review 2 (2026-12-04)

Reviewer: art director, judged the way the owner would. Read-only: no site files changed. Main at 6f1e9c5.
Evidence:
- Full pages: `.work/shots/qa/<page>-<1280-light|390-light|1280-dark>-<n>.jpg` (`node demo/tools/qa/shots.mjs "" "" 1280-light,390-light,1280-dark`, all 15 pages, 0 console errors, no horizontal scroll anywhere).
- Generated pages, Home viewport shots mid-scroll and metrics: `.work/shots/r3rev2/*.jpg` from `node .work/r3rev2-gen.mjs` (projects/burlington-columbia-md, brands/burlington, where-we-build/maryland; Home at scrollY 1500/4000/6200 at 1280 and 390).
- `split-phrases.mjs` exits 0.

Note on Home full-page shots: the hero frame is sticky, so a full-page capture shows the seven phase cards stacked in the left column with an empty right side. That is a capture artefact. In the viewport shots (r3rev2/home-vp-1280-1500) the model builds beside the card as intended.

## Score

| Area | Score | Why |
|---|---|---|
| Look | 3.9 / 5 | Home hero is the best thing on the site: the steel going up beside a real job photo reads "amazing" and business-like. Type is now calm (h1 100% / 600, 0 uppercase on Home). The rest of the site is plain light-grey stacks, so Home looks like a different, better site. |
| Design | 3.7 / 5 | The 12-col grid and four patterns landed on Home, About, Careers, NA and Tour. Retail build-outs, Ground-up, Facility maintenance and all generated pages (projects/brands/states) are still a left-stacked column or, on RBO, jumbled. |
| Code | 4.2 / 5 | `layout.css` 57 lines, tokens only, no scroll overflow, split-phrases clean. One regression (tour controls at x=0), one lazy first-view image, mono still on a status column. |
| Function | 4.3 / 5 | Header, forms, chevrons, filters, reels and hero timeline work. News reel buttons are always visible, against r2 #1. |

**Owner test.** "Still jumbled?" Home and About no; Retail build-outs yes (worst page now). "Still barren?" Generated project/brand/state pages and the NA/GU lower halves, yes. "Still centred?" Fixed on the pages that got patterns; service pages and generated pages still read as one centred column. "Still dull?" Everything after the hero is static and same-y: no motion, no reveal, uniform grids. **Verdict: it feels like two sites.** Fixing that is the main job of this round.

## Audit-1 items: landed?

| Item | Result | Evidence |
|---|---|---|
| B1 grid + patterns | Pass | `layout.css` 57 lines; `.g12/.rail/.offset/.split-head` used on index, about, careers, tour, projects, cc. |
| B2 Home three ways | Pass | P1 rail with lede, rows image + text, no middle gap (home-1280-light-3, home-vp-1280-6200). |
| B3 Home closer | Pass | Chips gone; H2, phone as display type, 911 line, 3 cards, 2 quiet links (home-1280-light-4). |
| B4 About | Pass, 2 flaws | Intro P2 with right bleed, leadership compact rows, 6 retail tiles without numbers. Flaws: the "Family-owned" fact wraps alone onto a second row (about-1280-light-0); the initials frames show ghost text behind the initials ("NM JF") at 390 (about-390-light-0). |
| B5 Careers band | Half | P3 band + panel landed and aside has 3 steps. Photo is about 45% of the first viewport (target 55%), and the crop cuts the worker off at the shoulders with his face under the hard-hat brim (careers-1280-light-0). |
| B6 Header one row | Pass | `.strip` gone; header 65 px + concept bar about 28 px; phone in row; no duplicates; shadow after scroll (home-vp-1280-1500). Services dropdown (S1) not re-shot. |
| B7 Type | Pass, 2 leftovers | h1 `100% 600`, 0 uppercase elements on Home. Leftovers: `.jl-status` (site.css 1091) still mono ("In construction" in Latest jobs), and tour "Building" picker label is mono uppercase (1 uppercase element on tour). |
| B8 Line breaks | Pass | split-phrases exit 0; NA "Built for / multi-site programs" breaks cleanly. |
| B9 Tour full width | Pass, 1 regression | Canvas width 1280. But the "Play all phases / Previous / Next" row sits at x=0 with no gutter (tour-1280-light-0). |
| S1 Services dropdown | Not verified | No hover shot this run. |
| S2 Selects + FAQ chevrons | Pass | `appearance: none` on both careers selects; chevrons match FAQ (careers-1280-light-1). |
| S3 Projects head + cards | Half | Filter right-aligned, captions 3 lines. Line 3 still mixes "Sierra · 6 photos" with "NMBOC job photo"; the hint line still sits on its own row (proj-1280-light-0). |
| S4 Careers roles rail | Pass | Rail + one-column list, no title wraps. |
| S5 About Safety/meet | Pass, height miss | Both P1. About is 4,924 px at 1280 (target 4,400) and 8,025 at 390 (target 7,000). |
| S6 Home off-centre | Half | Facts band, brands P4 and career P2 landed. Latest jobs is a P4 split head over a full-width table, not the P1 rail asked. Height without the hero is about 4,600 px (pass). |
| S7 NA width | Pass | Rollout photo on the right, no empty third (na-1280-light-0). |
| S8 No flash | Half | Scroll mode starts on the drawn paper SVG (fine). The fallback still `model-a-6` (reduced motion / no WebGL first view) still has `loading="lazy"`. |
| N1 numerals | Pass | Big numerals only on the hero phase cards and tour phase panel. |
| N2 marks | Pass | 4 rail marks on Home. |
| N3 project models | Pass | One scroll row (tour-1280-light-1). |
| N4 brackets | Fail | Still on gallery thumbnails: GU "Construction photos", RBO "Build-out photos", About map + HQ photo, FM, NA (gu-1280-light-0, rbo-1280-light-0). |

Count: 13 pass (4 with small flaws), 4 half, 1 fail, 1 not verified.

## Site-wide wow: pick from hero-r3 §16

Build these 8, in this order. All: tokens only, no gradients or glow, nothing flashing, reduced motion = final state, no JS scroll listeners.

| Pick | §16 | Where exactly | Why now |
|---|---|---|---|
| W1 | #2 dimension rule draw-on | The existing `.rail-head > h2::before` mark (layout.css last rule) on every page that has rails | Cheapest motion that ties every page to the hero's drafting look. |
| W2 | #7 clip reveal | P2 `.offset-fig`, P3 `.photo-band` images, About retail tiles, Home need-cards; never on the hero or thumbnails | Makes the static second half feel alive like the hero. |
| W3 | #5 asymmetric pairs | Retail build-outs, Ground-up, Facility maintenance bodies (see B-R1, S-R2, S-R3) and generated project page heads | Removes the "two sites" gap on the pages the owner opens from Services. |
| W4 | #6 named photos | Projects grid line 3, GU/RBO/FM galleries, brand and state galleries | Proof everywhere, and fixes the mixed captions (S3). |
| W5 | #3 facts band, adapted | Home facts band and About facts. Keep audit B7: 100% stretch, not wdth 75 | The four facts are now two sizes ("25", "24/7" large; "13-month", "Nationwide" small), which looks unplanned. |
| W6 | #10 shared-element transitions | Projects card photo to project page hero; Home news reel to news.html card | Feels app-like at almost no cost. |
| W7 | #8 before/after slider | Project pages that have phase-1 and phase-6 photos of the same job | Strong proof moment for buyers. Skip any job without both photos. |
| W8 | #1 spine line (detail) | Home only, after the hero, through the rail sections | Carries the hero's timeline down the page. Needs pixel judgement. |

Not now: #4 two-tone statement (copy work, low visual gain), #9 pictograms (small gain, new icon set).

## Fix list

"Shots" = `node demo/tools/qa/shots.mjs "" <key> 1280-light,390-light,1280-dark` looked at by eye. Heights are `document.documentElement.scrollHeight` at 1280x900 / 390x844, light. Items marked **(detail)** need pixel-level design judgement: give them to the stronger model.

### Blocker

**B-R1. Retail build-outs body is jumbled** (retail-build-outs.html, sections "What we do" to "Build-out photos")
- Now: a left in-page nav, then each H2 at x≈290 and its content pushed to different x positions (text at about 540, list at about 870, phases at about 830), with empty blocks to the left (rbo-1280-light-0).
- Change: drop the left in-page nav at 1100 px and up (keep it as the existing anchor row under the head, like FM's "What we look after · When something breaks ..." links). Make each of the 5 sections a P1 `.rail`: rail = H2 (+ one lede line if present); body = cols 5-12, all content starting at the same left edge. "Phases in a build-out": the 5 phases as one row of 5 equal cells in cols 5-12 (2 columns at 390). "Build-out photos": P4 split head + 4-up gallery full width.
- Accept: at 1280 every body block's left edge is the same x (±2 px; check with `getBoundingClientRect().left` on each `.rail-body`). No empty block wider than 200 px left of any content. Page height ≤ 2,800 at 1280 (now 3,000).

**B-R2. Generated pages look like another site** (tools/seo-pages.mjs templates: /projects/*.html, /brands/*.html, /where-we-build/*.html; css/seo-pages.css)
- Now: text-only head, small facts, a plain table, then a grid with orphans (one photo alone on a row, projpg-0, brand-0, state-0).
- Change:
  1. Head becomes P2 `.offset.offset--r.offset--wide`: crumbs, label, H1, quote/lede and facts in the text column; the job's best photo (phase 6 if present, else the last photo) in the figure, bleeding right, 4:3, loaded eager with `fetchpriority="high"`. Brand pages: the brand's newest job photo; the logo tile moves under the facts. State pages: the newest job photo in that state.
  2. Galleries: phases with one photo span 1 cell but sit in a row with the next phase (`.sp-phases` grid already exists at 820+; make it apply to the project page too, and fill rows so no row has a single photo while the next row has room). Brand/state galleries: 4-up, and if the last row has 1 photo, make that photo span 2 columns.
  3. "Tour a store like … in 3D": replace the text block with a P2 pair: the `model-a-6` still (or the matching building-type still) left, text and link right.
- Accept: on projpg, brand and state at 1280 the first viewport is at least 40% photo. No gallery row holds a single photo with ≥2 empty cells after it. Run `node tools/seo-pages.mjs` (or the repo's build) and re-shoot the three pages plus one more of each type.

**B-R3. Tour controls flush to the viewport edge** (tour.html / tour.css, the row with "Play all phases", "Previous", "Next" and the hint line)
- Now: the button row starts at x=0 (tour-1280-light-0), a B9 side effect.
- Change: put the hint and button row back inside `.wrap` (or give them `padding-inline: var(--bleed)`), left-aligned with the H1.
- Accept: at 1280 the row's left edge equals the H1's left edge (34 px); at 390 it is 16 px.

**B-R4. Two sites: motion and reveal after the hero (W1 + W2)** (layout.css, site.css; all pages)
- W1 change: `main .rail-head > h2::before` animates `transform: scaleX(0)` → `scaleX(1)` with `transform-origin: left`, `animation-timeline: view()`, `animation-range: entry 0% entry 40%`, wrapped in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. End ticks are the existing borders, so draw them with a second `::after` or keep the borders static (simplest: static ticks, line scales).
- W2 change: `.offset-fig img, .photo-band img, .retail-tiles img, .need-card img` (use the real class names) get `@keyframes clipin { from { clip-path: inset(8% 0 0 0); opacity: .001 } to { clip-path: inset(0); opacity: 1 } }`, run once via `animation-timeline: view(); animation-range: entry 10% entry 60%`; same `@supports` + no-preference guard. No scale.
- Accept: with reduced motion emulated, every image and mark is in its final state on load. No JS added. Shots unchanged in final state. check-site clean.

### Should

**S-R1. Careers band crop and share** (careers.html `.photo-band`)
- Change: band height `min(62svh, 560px)` at 1100+; set `object-position` so the worker's face is in frame (try `50% 20%`), or switch to the people-at-work frame with faces visible. Keep one 6.5 s loop.
- Accept: first viewport at 1280x900 is ≥ 55% photo; no face cut by the frame edge or covered by the panel.

**S-R2. Ground-up page off the centre column (W3)** (commercial-construction.html "Seven phases, one schedule", "What you can expect")
- Change: "Seven phases" becomes P1: rail = H2 + lede; body = the 7 rows as a grid `3rem 14rem 1fr auto` (number, name, sentence, "See it in 3D"), which already exists in shape; just move it to cols 5-12. "What you can expect" becomes P2 with a phase-6 photo. Remove corner brackets from "Construction photos" thumbnails (N4).
- Accept: no section on the page is a plain left stack; brackets on ≤ 2 images per viewport.

**S-R3. Facility maintenance lower half (W3)** (facility-maintenance.html "When something breaks" / "Before it breaks", "Maintenance photos")
- Change: keep the two-column pair, but turn "Maintenance photos" into P4 split head + gallery, and remove brackets from its thumbnails. Add one P2 pair (photo left bleeding) for "Before it breaks" with `maint-ceiling-lift` or another existing maintenance slug.
- Accept: one P2 per page at most once mirrored; brackets ≤ 2 per viewport.

**S-R4. Home Latest jobs as P1 + no mono status** (index.html `#job-log`; site.css 1091)
- Change: P1 rail (H2, "Dated from our own project posts, newest first.", "See every job") with the table in cols 5-12. Drop the Town column at 1100-1279 if the table gets tight (Client + Town as one cell "Burlington · Columbia, MD"). `.jl-status` → body font 600, step--1, `--muted`, sentence case; date column stays mono.
- Accept: no mono except the date column; table fits cols 5-12 with no wrap in the Status cell.

**S-R5. Facts band, one size (W5)** (index.html `.facts-band`, about.html head facts, site.css `.facts dd`)
- Change: all four Home facts at the same size (step-4 or the current "25" size), 100% stretch, 600; long values ("13-month", "Nationwide") get the same size and the cell grid becomes `repeat(4, minmax(0,1fr))` with hairline rules between cells. About head: 3 facts on one row at 1280 (`repeat(3, auto)` with a gap) so "Family-owned" never sits alone.
- Accept: the four `dd` share one computed font-size; About facts are one row at 1280.

**S-R6. Named captions everywhere (W4)** (projects-core.js caption builder; seo-pages.mjs galleries; GU/RBO/FM galleries)
- Change: every photo caption = "Brand · Town, ST · Phase n" from the job data. Loose photos without a job: "Phase n · Phase name". Never "NMBOC job photo" or a bare status. Move the Projects hint line into the filter `legend` area or drop it.
- Accept: a grep of built HTML for "NMBOC job photo" returns 0; Projects head ≤ 220 px.

**S-R7. News reels controls only on hover/focus** (index.html news section, site.css 1080-1083)
- Change: apply the `.slides-ctl` reveal rule to `.reels-ctl` (visible on `:hover`, `:focus-within` of the reels block, and always on touch via `@media (hover: none)`).
- Accept: at 1280 the Pause/Previous/Next row is invisible until hover or Tab; keyboard users still reach it.

**S-R8. About leadership initials ghost text** (about.html leadership frames)
- Change: the `data-frame` placeholder shows the "NMBOC" watermark under the initials; hide the watermark inside the 64 px frames (initials only, `--muted` on `--bg2`, hairline border).
- Accept: at 390 and 1280 each frame shows two clean letters.

**S-R9. Careers FAQ rail aligned** (careers.html "Questions about applying")
- Change: use the same `.rail` (cols 1-4 / 5-12) as "Open roles"; it is currently on a narrower rail so its content starts about 120 px left of the other sections.
- Accept: the FAQ list's left edge equals the roles list's left edge.

**S-R10. Shared-element transitions (W6)** (site.css; projects-core.js card markup; seo-pages.mjs project head)
- Change: `@view-transition { navigation: auto; }` inside `@media (prefers-reduced-motion: no-preference)`. Give a project card's image and that project page's head image the same `view-transition-name: p-<slug>` (set inline). Duration 300 ms via `::view-transition-group(*)`.
- Accept: in Chrome, card → project page morphs the photo; in other browsers navigation is unchanged; reduced motion = no transition.

**S-R11. Fallback still eager** (index.html `.build__still img`)
- Change: remove `loading="lazy"` from the `model-a-6` still and add `fetchpriority="high"`.
- Accept: with reduced motion emulated, a screenshot 100 ms after load shows the still.

### Nice

**N-R1. Before/after slider (W7)** (seo-pages.mjs project template) - only for jobs with a phase-1 and a phase-6 photo. Two stacked images, the top one clipped by `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`, driven by an `<input type="range">` (48 px thumb, arrow keys 5%), labels "Before" / "Opening day". Accept: works with keyboard only; no JS other than setting `--pos` on input.

**N-R2. Projects grid lead card** (projects.html) - the first card of the current filter spans 2x2 at 1100+. Accept: grid still has no holes (`grid-auto-flow: dense`).

**N-R3. Brackets off thumbnails (N4 remainder)** - About map + HQ photo, NA rollout photo, RBO head photo keep them only if they are the page's one hero image; gallery thumbnails never. Accept: ≤ 2 bracketed images per viewport on every page.

**N-R4. Request service duplicate** (request-service.html) - "Emergency? Don't use this form" appears in the form and again in the aside; keep the form one. Accept: one occurrence.

**N-R5. About "Where we build" state column** (about.html `.areas`) - state codes are tiny underlined mono; show the full state name in body 600 linking to /where-we-build/<state>.html. Accept: no mono in that table.

**N-R6. Home spine line (W8) (detail)** (index.html after `#build`; layout.css) - a 2 px `--accent` line in the left gutter of the rail sections from "Three ways" to the closer, with a 10 px dot level with each rail H2, drawn with `animation-timeline: view()`; static under reduced motion; hidden under 820 px. Accept: the line never crosses text or images; ≤ 6 dots; dark mode uses the same token.

**N-R7. Services dropdown re-check (detail)** - shoot the open panel (S1 acceptance from audit-1) and judge it beside the new header.

## Order for the builder

B-R3 (5 min), B-R1, B-R2, B-R4, then S-R1 to S-R11, then Nice. After each item: shots for that page (1280-light, 390-light, 1280-dark) and `split-phrases.mjs`; at the end the kit check-site on all pages and a reduced-motion pass.
