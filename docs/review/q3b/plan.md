# Q3b build plan: spread the photos (boss planner, 2026-12-16)

Goal (owner): fewer repeated photos, more variety, nothing looks worse or loads slower in a way a visitor would feel.
Planner only: no site code, data, photo or built page was changed. Branch desktop-3d.

Scratch: `V:/Temp/claude-code/q3b/`. Copies of the solver files are in `.work/q3b/`:
- `model.mjs` builds the model.
- `solve.py` is CP-SAT (ortools from `V:/Temp/claude-code/q3/pylib`).
- `evaltable.py` checks a solved table in another scenario.
- `b2bytes.mjs` gives the B2 bytes.
- `card-plan.json` is the table B1 ships.
- `problem-*.json` and `result-*.json` hold the inputs and results.
- `jobs-1.jpg` and `jobs-2.jpg` are the contact sheets of all 93 job photos, used for the pool eye check.

## 1. Baseline (`node V:/Temp/claude-code/q3/usage.mjs`, built tree at 10b4be7)
| measure | now |
|---|---|
| distinct photos shown in page bodies | 144 |
| page-photo slots | 528 |
| most repeated photo | job-anchor-sunnyside-ny-p5-3 on 17 pages |
| photos on 8+ pages | 12 |
| photos on more than 10 pages | 6 |
| slots held by the top 12 | 134 (25.4 %) |
| slots held by the top 40 | 280 (53.0 %) |
| distinct photos on the flexible job cards (job, state and news pages, 85 slots) | 20 |

These are the same numbers as `docs/review/q3/final.md`. Library photos on no page body: 23. Five of them are small upscaled portrait files (build-ceiling-conduit, -ceiling-ducts, -ceiling-lights, -pipe-runs, -ladder-sign) and stay unplaced. The other 18 are the Q3 picks.

## 2. Model
The model covers every photo `<img>` on all 100 built pages, as `usage.mjs` counts them. The menu, og and hidden gallery tiles are left out. Each slot is one of three kinds:

- **Fixed.** Job page head and gallery (the job's own record), brand pages, a news post's own picture and the news cards (r9 H1), state heads (STATE_HEAD), the Projects grid, the tour runtime panel, every first-screen slide, and the walls.
  - The walls are Home "Latest jobs" (5), Projects (17) and Tour (4).
- **Flexible card.** 85 slots:
  - "Related work" on 17 job pages (3 cards each, 51 slots). The solver picks the 3 jobs and each card's photo. The job choice keeps relatedJobs' tiers (brand > state > stage > rest; any subset of the overflowing tier), the R3 rule.
  - State page cards (17). The card may not use a STATE_HEAD photo of that page, so the head slides stay as they are.
  - "See this job" on news posts (17). The card may not use the post's own picture. Tie-break: the phase nearest the post's photo.
- **Src slot (scenario B only).** The marker lists in `demo/src/pages` changed by B2 (section 3).

Rules in the model:
- **No duplicates.** A card may not take a photo already on its page.
- **Count.** A photo's count is the number of pages its fixed slots are on, plus the card slots chosen for it.
- **Exempt.** Lake Grove p2-1 is exempt from the max, because it is the job's only photo.
- **Bytes.** On each page, the card bytes may rise by at most 10 % of that page's total image bytes, at 390 and at 1280. The rule allows 12 %; the 2 points left are measurement slack.
  - How bytes are counted: static count, DPR 2. The rung is the smallest file at least `sizes` × 2 wide, taken from the files on disk. Every shown `<img>` is counted, template slides included.

**Model check.** Today's cards put on top of the fixed slots reproduce the counter's page count for all 167 slugs: 0 differences.

**Usable photos for a card** (eye-checked on jobs-1/jobs-2.jpg, plus curate.md B and C1 and photo-flags).
- Every job photo is usable except 19 skips:
  - noLead: buffalo p5-1, p5-2, columbia p1-3.
  - soft: columbia p1-1, parsippany p4-1, brick p4-1, cheektowaga p6-1, buffalo p4-2, ocean-city p4-1, p4-2, p5-1, p5-2, p5-4, p5-6, bridgeville-pa-2 p3-4, p4-2.
  - person as subject: howell p2-2 (face at the grinder), bridgeville-pa-2 p3-1 (face in profile on the ladder).
  - same room as -demo: galloway-gutted.
- The job's cover is always allowed (it is today's photo).
- Pool sizes: Sunnyside 14, Somers Point 10, Bridgeville 6, Montgomery Village 6, Columbia 5, Cheektowaga 5, Bridgeville-2 4, Parsippany 4, Gaithersburg 4, Staten Island 3, Ocean City 3, Howell 2, Buffalo 2, Brick 2, Cheltenham 2, Galloway 1, Lake Grove 1.

## 3. Solver results (CP-SAT, all OPTIMAL)
Stages:
1. Minimise the max pages per photo.
2. At that max, minimise the sum of squares (spread).
3. At that spread, prefer the later phase (or, on a news card, the phase nearest the post).

| scenario | max pages | photos on 8+ | over 10 | distinct shown | top 12 | top 40 | card distinct |
|---|---|---|---|---|---|---|---|
| today | 17 | 12 | 6 | 144 | 25.4 % | 53.0 % | 20 |
| A: card photos + balanced related rows, walls keep covers, bytes +10 % | 8 | 7 | 0 | 144 | 16.7 % | 43.8 % | |
| A, bytes cap off / +12 % | 8 | 7 | 0 | 144 | 16.7 % | 43.6 % | |
| B: A + B2 slots + unplaced picks, bytes +10 % (shipped table) | **8** | **4** | **0** | **162** | **15.8 %** | **42.0 %** | **54** |
| B with Home and Tour walls rotating too | 8 | 4 | 0 | 162 | 15.3 % | 41.5 % | |
| shipped B table measured after B1 alone (A state) | 8 | 7 | 0 | 144 | 16.9 % | 44.5 % | 54 |

**Why 8 is the floor.** The floor comes from data, not from a cap:
- **Bridgeville p6-1.** It is already on 8 pages without any flexible card: Sierra brand, job page, Home wall, Projects wall, Tour wall, its own news post, news.html, and the PA state head (the LCP; every other PA photo is heavier).
- **Howell and Brick.** Each has only 2 usable photos and must fill its brand/state related rows plus state and news cards. The solver proves 8 is the minimum even when the other two floors are exempted.

Exempting Brick p5-1, Howell p3-1 and Howell p2-1 still leaves 8. Exempting Bridgeville p6-1 as well gives 7.

**Walls.** They keep their covers. Rotating Home and Tour lowers nothing that matters (same max, same 8+ count, top 12 −0.5 pt). It would also change each job's face on Home and Tour, and could shift which posts the Home news row shows. The Projects wall lead is the LCP at 1366, so it never moves.

**Bytes of the shipped table.**
- 37 pages change their cards.
- The worst rises: projects/ross-lake-grove-ny +6.2 % at 390 / +10.0 % at 1280; ross-somers-point-nj +3.9 / +9.5; the finished-marshalls news post +9.0 / +7.0.
- 13 pages get lighter at both widths. Per page: `result-B-10.json` "bytes".
- No head, LCP or first-screen image changes.

## 4. Build items (in this order, one source area each)

### B1. Job cards: balanced related rows and spread card photos (from the solver table)
- **Brief:**
  - **Table.** Copy `V:/Temp/claude-code/q3b/card-plan.json` to `demo/data/card-plan.json`. It holds:
    - `related`: job page → 3 job ids.
    - `cards`: page → {job id: photo slug}.
    - `skip`: the 19 photos never used on a flexible card.
  - **seo-pages.mjs.**
    - renderJobPage takes its 3 jobs from `related[j.path]`, shown in relatedJobs' order. A missing or invalid entry falls back to relatedJobs().
    - jobCardList and the news post card pass the page path. jobCard gets a `photo` option, used only when it is a photo of that job on disk, is not `avoid`, and is not already on the page. Otherwise it keeps today's rule.
    - New jobs and new posts fall back to today's behaviour, so the table can go stale without breaking anything.
  - **fill-photos.mjs.** Only the `photo` option in jobCard. jobPhotos is unchanged.
  - **Walls keep their covers:** Home, Projects, Tour.
  - **Tests (seo.test or a new card-plan.test):**
    - every table photo belongs to its job and is not in `skip`
    - every related row is tier-valid, 3 distinct jobs, never the job itself
    - no job, state or news page shows a photo twice in its body (state head slides included)
    - the walls show their covers
    - two builds give byte-identical pages (stability)
  - **If an eye check removes a photo:** add it to EXCL in `V:/Temp/claude-code/q3b/model.mjs`, rerun `node model.mjs A; node model.mjs B; python -I solve.py B 10; python -I evaltable.py result-B-10.json B card-plan.json`, and log the new numbers. The accept lines below still apply.
- **Accept** (build, then `node V:/Temp/claude-code/q3/usage.mjs`; solver result in brackets):
  - Top photo ≤ 9 pages [8] (was 17). 0 photos on more than 10 pages [0] (was 6). Photos on 8+ pages ≤ 8 [7] (was 12).
  - Top 12 ≤ 17.5 % [16.9] (was 25.4 %). Top 40 ≤ 45.5 % [44.5] (was 53.0 %). Distinct shown = 144 [144].
  - Distinct photos on the 85 flexible cards ≥ 50 [54] (was 20).
  - Every job page still has 3 related cards. 0 noLead or `skip` photos on a flexible card, except a cover that today's rule already shows.
  - Image bytes per changed page (static, DPR 2, every shown img) ≤ +12 % at 390 and at 1280. Log every page; the solver's worst is +10.0 %.
  - The fetchpriority=high image is identical (same file and attributes) on all 100 pages before vs after.
  - Contact sheet of every photo newly on a card, at card crop (4:3 and 3:2): no face as subject, no readable plate.
  - Build exit 0, `node --test` green (467 + new), jsonld-check exit 0.
- **Model:** sonnet. **Chrome:** false (sheets and static bytes; no layout change).

### B2. Page slots: the useful part of the PS3 patch, plus the unplaced picks
- **Brief.** Edit only these markers in `demo/src/pages` (the lists checked in the model; `model:` entries stay where they are). Every other marker, and every `first` set, stays unchanged.
  - **index.html**
    - :51 → `cons-site-gravel-facade,cons-site-wood-frame,cons-demo-wall,brand-starbucks-galloway-gutted,job-anchor-somers-point-nj-p1-1`
    - :69 → `job-anchor-brick-nj-p4-2,job-anchor-brick-nj-p4-1` (soft p4-1 no longer leads)
    - :113 → `cons-steel-frame-crane`
  - **about.html**
    - :45 → `comp-burlington,brand-tjmaxx-storefront,build-burlington-facade-banner,comp-strip-dusk-stone`
    - :46 → `comp-ulta,brand-ulta-storefront,comp-strip-brick-row,brand-fivebelow-staten-island-inside,brand-dds-cheltenham-shell`
    - :47 → `comp-trader-joes,comp-strip-green-market,brand-petco-storefront,brand-michaels-storefront,brand-michaels-brick`
    - :48 → `comp-mod-pizza,comp-sandwich-shop,brand-cava-storefront,comp-timber-restaurant,comp-boardwalk-front`
    - :49 → `comp-restaurant-pad,comp-corner-building,comp-corner-tower-stone`
    - :50 → `comp-homesense,comp-strip-center,build-tyvek-lift,comp-medical-retail`
  - **careers.html**
    - :58 → `build-storefront-glass,build-fixtures-white,build-entry-doors-framing,build-stud-walls,build-entry-vestibule`
    - :59 → `cons-steel-frame-lift,cons-site-wood-frame,cons-steel-frame-crane,cons-roof-parapet,cons-steel-frame-two-story`
    - :159 → `build-burlington-facade-lift,build-sheathing-lift,build-closing-in,cons-steel-frame-corner,build-green-wrap`
  - **commercial-construction.html** (:12 head unchanged: the patch's crane slide there cost +82 KB at 390)
    - :25 → `comp-strip-brick-row,comp-corner-building,comp-restaurant-pad,comp-mod-pizza`
    - :38 → `cons-roof-parapet,cons-roofline-parapet,cons-slab-heat-grid`
  - **national-accounts.html**
    - :38 → `job-anchor-brick-nj-p5-1,job-anchor-brick-nj-p4-2`
    - :39 → `brand-fivebelow-gaithersburg-floor,brand-fivebelow-gaithersburg-polished,brand-fivebelow-gaithersburg-grind`
    - :40 → `job-anchor-cheektowaga-ny-p6-2,job-anchor-cheektowaga-ny-p6-4,job-anchor-cheektowaga-ny-p6-5,job-anchor-cheektowaga-ny-p6-6`
  - **retail-build-outs.html**
    - :40 → `job-anchor-bridgeville-pa-2-p3-2,job-anchor-bridgeville-pa-2-p3-1,job-anchor-bridgeville-pa-2-p3-3`
    - :41 → `job-anchor-sunnyside-ny-p5-6,job-anchor-sunnyside-ny-p5-8,job-anchor-sunnyside-ny-p3-1`
  - **tour.html**
    - :22 → `cons-steel-frame-two-story,cons-steel-frame-lift,cons-steel-frame-crane,cons-roof-parapet,cons-roofline-parapet,cons-steel-frame-corner,build-reface-lift-red,build-reface-lift-blue,build-reface-yellow-band,build-burlington-facade-lift`
    - :23 → `build-green-wrap,build-facade-wrap,build-metal-stud-rooms,build-sheathing-lift,model:a-3,build-stud-grid`
    - :24 → `build-closing-in,build-atrium-entry,build-open-shell,build-stud-walls,build-entry-doors-framing,build-ductwork-shell`
    - :25 → `build-lift-red-wall,job-anchor-brick-nj-p5-1,build-fixtures-white,build-wall-finish,build-storefront-glass,build-entry-vestibule`
    - :26 → `comp-homesense,comp-trader-joes,comp-ulta,comp-village-tower,comp-restaurant-pad,comp-medical-retail,comp-mod-pizza,comp-floor-glass,comp-strip-green-market`
  - **Rules for the lists:**
    - Line numbers are as of 10b4be7; match the marker text, not the number.
    - Update r9-fixb.test's index:113 expectation (as the patch did).
    - build-atrium-entry is noLead, so it is never slide 1.
    - A fixed caption naming a job ("Real NMBOC job · X") must hold only that job's photos.
  - **Swaps.** One swap is allowed per failing check, from the same category, among photos on ≤ 3 pages. Log each one.
    - If about.html measures over +12 % at 390, drop comp-boardwalk-front from :48 first (static estimate +11.4 %, −1.7 pt without it).
- **Accept** (B1 in; build + usage.mjs; solver result in brackets):
  - Top photo ≤ 9 [8]. Photos on 8+ pages ≤ 5 [4]. Over 10 pages: 0 [0].
  - Distinct shown ≥ 160 [162]. Top 12 ≤ 16.5 % [15.8]. Top 40 ≤ 43.0 % [42.0].
  - 0 photos twice in the body of the 7 edited pages.
  - The fetchpriority=high image is identical on all 7 pages. Every newly added photo is `loading="lazy"`.
  - Image bytes per page (static, as B1) ≤ +12 % at 390 and 1280. Estimates: about +11.4 / +6.3, commercial +5.1 / +3.9, index +1.7 / +2.1, careers +1.1 / +1.2, tour +1.6 / +1.6, national −9.4 / −11.6, retail −19.3 / −12.5.
  - perf.mjs (4x CPU, 4g, 2 runs) on about, commercial-construction, careers, index and tour, at 390x844 and 1280x800, before vs after: same LCP element, LCP time within run-to-run spread.
  - Shots at 390 and 1280 of the edited sections show no empty frame and no broken image.
  - Contact sheet of the 18 newly shown photos in their slot crops: no face as subject, no readable plate, no stamp.
  - Tests green, jsonld-check exit 0.
- **Model:** opus (fit of each photo to its set's label). **Chrome:** true (one headless Chrome for perf and shots, closed after).

### B3. Faithful enhancement of the 6 photos Q3 verified, plus the upscale tool fix
- **Brief:**
  - **Tool fix (PE1, L153).** In `demo/tools/media-upscaled.mjs`, the old-file regex becomes `\\d+\\.webp` (today the template string turns `\d` into `d`, so stale sizes are never deleted). The ladder becomes `[480, 640, 768, 960, 1600, 2400]`, with 640 for news only. Add a small assert or test that the regex matches `<slug>-960.webp` and not `<slug>-x-960.webp`.
  - **Keep mode (PE2, L161).** Re-add `--keep`: rewrite only the files already on disk, each at its own pixel width, and keep a file's old bytes when the new one is not lighter. width and sizes stay; read the old file from a buffer.
  - **Masters.** Use the masters already on disk from PE2, `downloads/media/upscaled/<slug>.png` (Dec 15, x4plus, down to the widest rung; blends 0.5 on p5-1 and 0.6 on Somers p2-2). They are for:
    - job-anchor-sunnyside-ny-p5-1, -p5-2
    - job-anchor-columbia-md-p1-4, -p2-1
    - job-anchor-somers-point-nj-p2-2
    - comp-floor-glass
  - **Before running.** Check that each master's pixel size matches the photo's current widest webp, and that no later crop changed the photo. Then run `node demo/tools/media-upscaled.mjs --keep <slugs>`.
  - **Not included:** dds floor and shell, and Ulta (they failed the texture check in L177). No count targets (GRAIN and BLOCKY are not accept lines).
  - **Eye check.** Side-by-side: old served 960 | new 960 at 100 %, plus 2x crops of the busiest texture and any letters. Also the L176 texture check: 160 px windows against a Lanczos copy. No window may lose more than 40 % of its detail or gain more than 60 %. Any photo the eye doubts stays as it is.
- **Accept:**
  - Each of the 6 passes the side-by-side and texture check, or is left unchanged with the reason logged.
  - Same rung set and pixel size per slug. 0 files heavier. The total bytes of the 6 photos' files are at least 5 % lower (PE2 measured −8.2 %: 2,565 → 2,354 KB).
  - Every head that shows one of them keeps fetchpriority and sizes.
  - The tool regex test passes. A dry run of upscale mode on a scratch copy deletes a stale `-768` file.
  - Usage counts unchanged.
  - Build exit 0, tests green.
- **Model:** opus (faithful-vs-invented call). **Chrome:** false.

No other item is needed. The solver shows that the walls (section 3) and more src swaps cannot lower the max of 8. The floors are data: Bridgeville p6-1's fixed pages and Howell's and Brick's 2-photo pools. Only more real photos of those jobs would move it (owner list in Q3 plan, item 1).

## Items: summary
| # | item | files | model | chrome |
|---|---|---|---|---|
| B1 | card table: related rows + card photos | data/card-plan.json (new), seo-pages.mjs, fill-photos.mjs (jobCard photo option), tests | sonnet | false |
| B2 | page slots + 18 unplaced picks | src/pages index, about, careers, commercial-construction, national-accounts, retail-build-outs, tour; r9-fixb.test | opus | true |
| B3 | 6 faithful enhancements + tool fix | media-upscaled.mjs, media.json (upscaled flag), 6 photos' webps | opus | false |

## Dropped (with why)
- **Rotating the Home and Tour walls:** no change in max or 8+ (section 3). The job's face changes, and the Home news row could shift.
- **The patch's commercial :12 crane slide:** +82 KB at 390 in PS3. Not needed for the counts.
- **comp-village-tower on about :50 and commercial :25:** heaviest pick (71 / 263 KB at 1280 in those slots). It put about at +14.0 % and commercial at +12.7 %. It stays on tour :26 only.
- **The 5 small upscaled portrait photos** (build-ceiling-conduit, -ducts, -lights, -pipe-runs, -ladder-sign): too small and too soft for these slots.
- **Galloway -gutted on cards:** same room as -demo. It is on index :51 only, as a phase-1 example.
- **A max below 8:** proven infeasible without new photos of Howell, Brick or Bridgeville (Sierra).
