# Round 8 direction (designer, 2026-12-10)

Owner: "improve the website to be eye catching but not over bearing and simple yet complex."
This paper is the design direction. It is not code. Nothing under `demo/` was changed and nothing is committed.

## 1. What I looked at

Fresh shots of the site as it is today (local server, SwiftShader for the 3D):

| Set | Where | What |
|---|---|---|
| Full pages | `.work/shots/r8/before/qa/` | Home, tour, 4 service pages, Projects, About, Careers, both forms. 1280 and true 390, light and dark |
| First screens | `.work/shots/r8/before/v-*.png` | The real first screen (sticky header in place) of 8 pages |
| Job page | `.work/shots/r8/before/job-*.jpg` | `projects/ross-sunnyside-ny.html`, 1280 and 390, light and dark |
| Home hero run | `.work/shots/r8/before/hero/` | 8 frames through the scroll build, 1280 and 390, light and dark |
| Prototype | `.work/shots/r8/proto/p-*.png` | Changes 1 to 5 shown on the real pages (section 7) |

I also read the history, so this round does not repeat a judged idea. Two facts from it shape this paper:

- Round 3, owner: "fonts more appealing and refined". The fix removed mono labels, uppercase labels and squeezed
  headings (`docs/review/r3/audit-1.md` B7). So the type stays as it is. The detail in this round comes from lines and
  dots, not from fonts.
- Round 3, owner: "not every page centred; use the sides". Round 5, owner: tour buttons "look jumbled up", buttons
  "cleaner and more seamless". Both still apply and both are used below.

## 2. Verdict, screen by screen

Two tests. First read: one calm, obvious message and action. Second look: depth that rewards attention.

| Screen | First read | Second look | Verdict |
|---|---|---|---|
| Home hero, 1280 | Passes. But the white panel stacks 9 things and the stepper box is a tenth | Best on the site. The drawing builds into the model, with a real photo per phase | Keep. Quiet the panel. In light theme every line has the same weight, so the drawing looks muddy |
| Home hero, 390 | Passes. Headline, two buttons and the drawing are in the first screen | Passes | Leave it |
| Home below the hero | Passes, section by section | Fails. "Three ways" is three text rows with small photos. Job cards carry a grey sentence nobody reads | Flat |
| Virtual tour | The model passes. The controls do not: 13 bordered buttons in the first screen at 1280, then a second stepper with 3 more buttons | The model and its hotspots | Too busy. The owner said so in round 5 |
| Service pages (4) | Passes: heading, one button, one photo | Fails. 6 or 7 rows of "heading left, ruled list right". Photos are 4 small thumbs at the very bottom | Flat and generic |
| Projects | Passes | The job log could be the second look, but 16 of 17 rows say "Store project" | Flat (filters are round 7 item 8) |
| Job page | Passes | Fails. 14 photos in one pile. Captions say "Phase 5" and nothing else | Flat |
| About, Careers | Passes | Fair. Placeholders still show (round 7 item 5) | Fine after round 7 item 5 |
| Request service | Passes. It is the clearest page on the site | Not needed here | Leave it alone |
| Footer, every page | n/a | Nothing. A dark slab of links | Best place for one quiet signature |
| Dark theme | The dark Home hero is the most striking screen on the site | | Keep |

In one line: the hero is rich and the rest is tidy but flat. Where the site is too busy, it is busy with buttons and
boxes, not with colour or motion.

## 3. Visual idea

**One store, drawn and then built.** Every page shows the same two things: a fine line drawing (the plan) and a real
photo (the proof). The first read of any screen stays what it is now: one heading, one photo or drawing, one action.
The second look is one small mark used everywhere: seven dots on a line, the hero's own timeline shrunk down. The dots
are never decoration. They always say which of the seven phases a job, a service or a photo belongs to.

Three rules a coder can hold in mind:

1. **Seven dots mean seven phases.** Same order, same look, on every page. Filled means "covered".
2. **Lines catch the eye, colour does not.** Thin navy lines from the 3D model, on the calm palette we have.
3. **Marks move, nothing else does.** On hover or focus a small drawing mark may move a few pixels. Photos never zoom,
   cards never lift, nothing glows.

## 4. Changes, ranked

Eight changes. Shared tokens first (add to `:root` in `demo/public/css/site.css`, used by all of them):

```css
--ease-pen: cubic-bezier(.2, .7, .2, 1);  /* already used by .rv in layout.css */
--t-fast: 120ms;   /* colour changes */
--t-mark: 180ms;   /* a mark moving */
```

Every change below must also pass section 8 (checks for all changes).

### 1. Phase line on every job

**What.** A row of seven dots on a hairline. A filled dot means the job has photos from that phase. One short text
line follows it. It goes on every job card and into the Projects job log.

**Why.** This is "simple yet complex" in one mark. First read: a small quiet bar. Second look: you can see how far
each job has got without opening it. It also ties every job to the hero's timeline.

**Pages.** Home "Latest jobs", Tour "Recent projects", Projects "Job log".
**Files.** `demo/tools/fill-photos.mjs` (job card renderer and `jobBlurb`, about lines 304 to 332; the `[[joblog]]`
renderer), `demo/public/css/site.css`, `demo/tests/fill-photos.test.mjs`. Data is already there: `photos[].phase` in
`demo/public/data/jobs.json`. Built at build time. No client JS.

**Markup** (replaces `<p class="jobcard-d">` on Home; added on Tour cards):

```html
<p class="pl-row"><span class="pl" role="img" aria-label="Phases 1 to 3 of 7"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i></span>
<span><b>Phases 1 to 3</b> · Anchor store · 7 photos</span></p>
```

**Spec.**

| Part | Value |
|---|---|
| Dot | 8 px circle. Gap 12 px. Whole mark 128 px wide |
| Hairline | 1 px, `--field` at 55% opacity, through the dot centres |
| Off dot | 1.5 px ring in `--field`, filled with the section background (`--bg`, `--bg2` inside `.tint`, `--band` inside `.dark`) |
| On dot | `--accent` fill and border |
| Two on dots side by side | Joined by a 2 px `--accent` bar, so a run reads as one stretch |
| Text | `--step--1` (14 px), `--muted`. The phase words are `--text`, weight 600 |
| Wording | "Phase 5". "Phases 1 to 3". "Phases 1 to 3 and 5". Then store type, then photo count |
| Layout | `display: flex; flex-wrap: wrap; gap: .375rem .75rem; align-items: center`. Dots first |
| Motion, hover | None. The card is the link |

```css
.pl { --d: 8px; --gap: 12px; display: inline-grid; grid-auto-flow: column; grid-auto-columns: var(--d); column-gap: var(--gap); align-items: center; position: relative; }
.pl::before { content: ""; position: absolute; left: calc(var(--d) / 2); right: calc(var(--d) / 2); top: 50%; height: 1px; margin-top: -.5px; background: var(--field); opacity: .55; }
.pl > i { position: relative; width: var(--d); height: var(--d); border-radius: 50%; border: 1.5px solid var(--field); background: var(--pl-bg, var(--bg)); }
.pl > i.on { border-color: var(--accent); background: var(--accent); }
.pl > i.on + i.on::before { content: ""; position: absolute; right: 100%; top: 50%; width: var(--gap); height: 2px; margin-top: -1px; background: var(--accent); }
.tint .pl { --pl-bg: var(--bg2); }  .dark .pl { --pl-bg: var(--band); }
```

**Job log (Projects).** Add a "Phases" column with the same `.pl` (no text beside it, the `aria-label` carries it).
17 rows of dots turn the table into a chart of every job. Column order: Date, Client, Town, Store type, Phases,
Status, Job. Below 820, where rows stack, the dots sit on their own line under the town.

**390 and 1280.** Same sizes at both. At 1280 the row is one line under the card title. At 390 it may wrap to two.
**Light and dark.** Tokens only. Checked in both (`p-home-1280l-jobs.png`, `p-home-1280d-ways.png`).
**Reduced motion.** Nothing moves, so nothing to do.

**Done when.**
- Every job card on Home and Tour shows seven dots, and the filled dots match `jobs.json` (test: Columbia, MD is 1, 2, 3; Sunnyside, NY is 1, 2, 3, 5).
- The sentence "Anchor store. 7 photos, phases 1 to 3: site and demolition to MEP rough-in." is gone from the cards.
- The job log has a Phases column with dots in all 17 rows.
- Card height at 1280 is not taller than today.
- Screenshot matches `.work/shots/r8/proto/p-home-1280l-jobs.png` and `p-home-390l-jobs.png`.

### 2. Home "Three ways we work with you" becomes one chart

**What.** The three service rows stay (photo, title, text, link). Each row gains the phase line, and at 1100 and up
the three lines share seven columns under a numbered header. The result is one small chart: who covers which phase.

**Why.** It turns the headline ("We build your stores. Then we keep them open.") into a picture. It is the one thing
on Home below the hero worth a second look, and it uses the same dots as change 1.

**Pages.** Home, section `#services`.
**Files.** `demo/src/pages/index.html` (that section only), `demo/public/css/site.css`, one lede line in `COPY.md`.

**Spec.**

| Width | Layout |
|---|---|
| 1100 and up | Rail head on the left as today. Body: a header row, then three rows. Columns: photo `11rem`, text `minmax(0, 1fr)`, track `calc(7 * 2.25rem)` |
| Header row | "Service" on the left. Numbers 1 to 7 centred over the seven track columns. 14 px, weight 600, `--muted`. `aria-hidden` |
| Track | `.pl` with 12 px dots at a 2.25 rem pitch, `.5rem` from the row top. Under it, centred: "Phases 3 to 6", 14 px, `--muted` |
| Column guides | 1 px `--line` at 70% opacity down each dot column, the full height of all three rows |
| 640 to 1099 | No header row, no guides. `.pl` (10 px dots, 14 px gap) and the words on one line under the link |
| Under 640 | The same, with today's small photo column (`min(7rem, 22%)`) |

- Rules, borders and the photo slideshows stay as they are (2 px `--text` top and bottom, 1 px `--line` between rows).
- Each track: `role="img"`, `aria-label="Covers phases 3 to 6 of 7"`.
- Lede, for the writer to confirm: "Seven phases in the life of a store. Here is who covers which."
- No motion. No hover on the chart.

**Data, needs one ruling before the build.** The Home phase cards say build-outs cover phases 3 to 6 and ground-up
covers 1 to 6. `retail-build-outs.html` lists phases 1, 3, 4, 5, 6 for a build-out. The chart, the Home cards and that
page must agree. Writer and fact-checker pick one. The prototype uses 3 to 6, 1 to 6 and 7.

**Light and dark.** Tokens only. **Reduced motion.** Nothing moves.

**Done when.**
- At 1280 the dots of all three rows line up in seven shared columns under the numbers 1 to 7 (`p-home-1280l-ways.png`, dark `p-home-1280d-ways.png`).
- At 390 each service shows its own dots and words under its link (`p-home-390l-ways.png`).
- No sideways scroll from 320 to 1600.
- The three places that state coverage (chart, Home phase cards, build-outs page) say the same thing.

### 3. Home hero: a quieter panel and a drawing with three line strengths

**What.** At 1100 and up the panel holds five things, not nine. The drawing gets three line strengths, so the steel
frame reads first and the neighbours fall back.

**Why.** "Eye catching but not over bearing." The drawing is the signature, and today a tall white card and equal
line weights both work against it.

**Pages.** Home hero only. **Files.** `demo/src/pages/index.html` (hero), `demo/public/css/hero.css`,
`demo/public/js/tour/stage.js` (`setProgress`, ghost line opacity). Opus coder. Runs on the same track as round 7 item 7.

**Panel spec (1100 and up).**

| Item | Today | Round 8 |
|---|---|---|
| Eyebrow, rule, h1, lede | In the panel | No change |
| Buttons | Request service, Request a bid, then Apply on its own line | No change |
| Emergency line | Grey filled box with a red left rule | No fill. `border-left: 2px solid var(--error)`, `padding-left: var(--s-3)`, `margin-top: var(--s-4)`. Same words |
| "Open the full tour", "Skip the build" | Bottom of the panel, under a rule | Move into the stepper box, on the right of the "Scroll to watch it go up" row (`margin-left: auto`, gap `--s-4`, weight 600) |

- Below 1100 the panel is unchanged. Keep `.build__foot` there and hide it at 1100 and up. The copy in the stepper box
  shows only at 1100 and up. Use `display: none`, so each link exists once for a screen reader at any width.
- Measured in the prototype at 1280 by 800: the panel goes from about 610 px tall to about 545 px.
- Tab order at 1100 and up: buttons, Apply, emergency phone, tour link, skip link, then the dots.

**Line strengths.** Same values in the SVG first paint (`.bp-*` in `hero.css`) and in the WebGL ghost lines
(`stage.js`), so nothing jumps when the canvas takes over.

| Class | What it draws | Opacity today | Round 8 |
|---|---|---|---|
| `bp-grid` | 5 m grid | .12 | .09 |
| `bp-c` | Neighbours and the lot | .7 | .34 |
| `bp-0` | Site | .9 | .5 |
| `bp-1` | Structure: columns, girders, joists | .9 | 1, and `stroke-width: 1.35` in the SVG |
| `bp-2`, `bp-3` | Systems and finishes | .9 | .55 |

- In `stage.js` multiply each ghost line material's opacity by the same factor for its rank (rank 0 or less: .5,
  rank 1: 1, rank 2 and up: .55; context lines: .34 against .7 today).
- WebGL lines are always 1 px. If the 1.35 px SVG width makes a visible jump at the swap, set it back to 1.
- This is opacity only. No new draw calls, no change to frame time.

**390.** No change to layout. The line strengths apply to the strip and the stage.
**Light and dark.** Both use `--tour-line`. Checked: `p-home-1280l-hero.png`, `p-home-1280d-hero.png`.
**Reduced motion.** Nothing here moves.

**Done when.**
- At 1280 by 800 the panel ends at least 60 px higher than today and holds no boxed fill.
- In `hero-shots.mjs` frames `first` and `000` (light and dark) the structure lines are clearly the strongest and there is no visible change between the two frames.
- `flicker.mjs` and the hero frame time are no worse. CLS stays 0. `hero.test.mjs` passes.

### 4. A line drawing of the store closes every page

**What.** A front elevation of the anchor store between its two neighbours, drawn as thin lines, across the top of
the footer on every page. It is made from the live 3D model by a build tool, the same way the hero drawing is made.

**Why.** "The rest of the site should feel like it belongs to the hero." Every page now ends on the signature, in
its best-looking form (light lines on navy), and it costs 4 KB and no JavaScript.

**Pages.** All (footer partial). **Files.** New `demo/tools/elevation.mjs`, new `demo/src/partials/elev-a.html`
(generated), `demo/src/partials/footer.html`, `demo/public/css/site.css`, one staleness test beside
`demo/tests/hero-model.test.mjs`. Tour-builder or Opus coder for the tool; the CSS is small.

**Tool spec.** Start from `demo/tools/blueprint.mjs`. A working prototype is `.work/r8/proto/elev.mjs`.

| Setting | Value |
|---|---|
| Camera | Orthographic. Pitch 0. Looks at the storefront from the lot. Target `(0, 0, -23)` |
| View | 150 m wide. Canvas 2400 by 600. Ground line lands at y 516 |
| Lines | The finished-store ghost lines plus the context lines, hidden ones dropped by the depth pass. No grid |
| Output | One inline SVG, `viewBox="0 0 2400 600"`, `fill="none" stroke="currentColor"`, paths classed `el-c`, `el-0`, `el-1`, `el-2`, `el-3`, sorted left to right |
| Size | About 4 KB raw, 290 segments |
| Staleness | `data-model` hash like the hero drawing, and a test that fails when the model changes |

**Footer spec.**

```html
<div class="foot-street" aria-hidden="true">{{> elev-a}}</div>   <!-- first child of <footer class="foot"> -->
```

- On the `<svg>`: `viewBox="0 296 2400 222" preserveAspectRatio="xMidYMax slice"`.
- Box: full footer width, not the wrap. `height: clamp(5.25rem, 9.6vw, 8.5rem)`, `padding-top: var(--s-4)`,
  `margin: calc(-1 * var(--section)) 0 var(--s-5)`, `overflow: hidden`.
- Ground line: the box's bottom border, edge to edge, `1px solid color-mix(in srgb, var(--band-accent) 55%, transparent)`.
- Lines: `color: var(--band-accent)`, 1 px, `vector-effect: non-scaling-stroke`. Opacity: `el-c` .38, `el-0` .5,
  `el-1` .95, `el-2` and `el-3` .6.
- 1280: the anchor store and both neighbours show. 390: the slice crops to the anchor store, 84 px tall.

**Motion.** One, and it is tied to the scroll, not to a clock:

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  .foot-street svg { animation: pen linear both; animation-timeline: view(); animation-range: entry 10% entry 100%; } } }
@keyframes pen { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
```

The drawing wipes on from left to right as the footer comes into view. In browsers without scroll timelines, and
under reduced motion, it is simply there, fully drawn. Nothing loops.

**Second drawing, if cheap.** `elev-d`, the Ivyland headquarters, used on About and Careers in place of `elev-a`
(a page setting such as `<!--@ street: d -->`). The HQ model is as-built and has no ghost lines, so the tool must take
its visible edges. If that is more than a small change, ship `elev-a` everywhere this round.

**Order.** Generate after round 7 item 10 changes the anchor model, or generate now and let the staleness test ask
for a re-run.

**Light and dark.** The footer is dark navy in both themes, so one look. Checked: `p-home-1280l-foot.png`,
`p-home-1280d-foot.png`, `p-home-390d-foot.png`, `p-about-1280l-foot.png`.

**Done when.**
- Every page ends with the drawing standing on a full-width ground line above the footer columns.
- HTML grows by no more than 5 KB per page. No new request. CLS stays 0.
- With reduced motion on, `document.getAnimations()` is empty and the drawing is fully visible.
- `footer-where.test.mjs` and check-site pass.

### 5. Job page: a phase index beside the photos

**What.** The "Photos" section gets a sticky side rail: the seven phases as a list, each with its dot, name and
photo count. The photos sit in phase order beside it. Picking a phase jumps to its first photo.

**Why.** The job page is the proof page. Today it is a pile of 14 photos. With the index a buyer sees the job as a
build with a start and a current state. It also uses the sides, which the owner asked for.

**Pages.** All 17 pages under `projects/`. **Files.** `demo/tools/jobs-build.mjs` and its template, the job page
rules (`.sp-*`) in `demo/public/css/site.css`. No client JS. This replaces round 7 item 6 (section 6 below).

**Head.** Three facts: Store, Town, Stage. The date is already in the line above the title. The photo count moves
to the rail. At 390 the order is breadcrumb, date line, h1, photo, facts, quote, so the photo is in the first screen.

**Rail and grid.**

```html
<div class="wrap g12 rail">
  <div class="rail-head sticky"><h2 id="sp-photos">Photos</h2>
    <ol class="plx" aria-label="Photos by build phase">
      <li><a href="#ph-1"><i></i><span class="num">1</span><span class="nm">Site and demolition</span><span class="ct">1 photo</span></a></li>
      <li><span class="off"><i></i><span class="num">4</span><span class="nm">Close-in and finishes</span><span class="ct">none yet</span></span></li> ...
    </ol>
    <p class="plx-say">Phases 1 to 3 and 5 of 7 have photos so far.</p></div>
  <div class="rail-body"><ul class="sp-grid sp-gal"> ... </ul></div>
</div>
```

| Part | 1100 and up | Below 1100 |
|---|---|---|
| `.plx` | A vertical list. Rows 48 px. A 2 px `--line` rule joins the dot centres | One row of seven dots with the number under each. Names and counts hidden |
| Dot | 14 px. With photos: `--accent` fill. Without: 2 px `--field` ring, `--bg` fill | Same |
| Row with photos | A link. Name underlined. Count right-aligned in `--muted` | A link, 48 px target |
| Row without photos | Plain text in `--muted`, count reads "none yet" | Hollow dot and number |
| Rail | `position: sticky` (the existing `.rail-head.sticky`) | Not sticky. Sits above the grid |

- Grid: photos in phase order. No 2 by 2 tile. Four columns at 1280 in the rail body, two at 390.
- First photo of each phase: `id="ph-N"`, caption "05 Fixtures and storefront" in `--text`, weight 600, number in `--accent`.
- Other photos: caption "Phase 5" in `--muted`.
- `scroll-margin-top: 7rem` on the grid items.

**Interaction.**

| State | What happens |
|---|---|
| Hover or focus on a phase link | The dot gains a ring: `box-shadow: 0 0 0 3px var(--bg), 0 0 0 5px var(--accent)`, `--t-mark`, `--ease-pen` |
| Activate | Native anchor jump to the first photo of that phase. Smooth scroll only inside `prefers-reduced-motion: no-preference` |
| Arrived | The target photo shows `outline: 2px solid var(--accent); outline-offset: 4px` through `:target` |
| While scrolling | The current phase name in the rail turns weight 600: `scroll-target-group: auto` on the list and `:target-current` on the link. Chrome 140 and up. Other browsers show plain links, which is fine |

**Light and dark.** Tokens only. Checked: `p-job-1280l-photos.png`, `p-job-1280d-photos.png`, `p-job-390l-photos.png`.
**Reduced motion.** The jump is instant. The ring and outline still show.

**Done when.**
- On every job page the rail lists seven phases and the counts add up to the job's photo total.
- Each phase link lands on a photo whose caption names that phase.
- At 1280 the rail stays in view while the grid scrolls. At 390 the dots row sits above the grid and the first photo of the page is inside the first screen.
- The round 7 item 6 points that still apply are met: no empty band above the breadcrumb, "Columbia, MD" with the comma, headings "Photos", "In 3D", "Related work".

### 6. Tour: one control language

**What.** The tour keeps every control, but they stop looking like 13 separate boxes. The "Seven phases" band under
the stage becomes a plain index.

**Why.** "Not over bearing." This is the busiest screen on the site, and the owner called its buttons jumbled.

**Pages.** `tour.html`. **Files.** `demo/public/css/tour.css`, `demo/src/pages/tour.html`,
`demo/public/js/tour-page.js`, tests `tour-r7`, `tour-static`, `tour-phone`. Starts only after round 7 item 3 is
finished in these files.

**Spec.**

| Group | Today | Round 8 |
|---|---|---|
| Tool bar on the canvas (`.tour-tools`) | A bordered bar holding 5 buttons that each have their own border and white fill | One bar. Keep its 1 px `--line` border and 92% `--surface`. Buttons inside: no border, no fill, weight 600, 48 px tall, a 1 px `--line` divider between them. Selected view (Orbit or Walk): `--accent` fill, `--accent-ink` text |
| Building picker | A 2 by 2 grid of 4 separate bordered buttons, 4 px apart | One group. No gaps. Shared 1 px `--field` borders. Radius on the 4 outer corners only. Selected: accent fill |
| Play, Previous, Next | 3 bordered buttons | One group, same style as the picker |
| Hover in all three | Mixed | `background: color-mix(in srgb, var(--text) 7%, transparent)`, `--t-fast` |
| "Seven phases" band | 7 pills, then a panel that repeats the side panel, then 3 more buttons | 7 ruled rows, each one button, 48 px min: number (`--accent`, `--step-2`), short name (weight 600), first sentence of the phase text (`--muted`, hidden under 640). Pressing a row sets the phase and scrolls the stage into view. The current row has `aria-current="step"` and a 3 px `--accent` left rule |

- After this the phase can be changed from three places only: the stepper, Previous and Next, and the index rows.
- Before building the index, check the round 6 notes. If the pills came from the owner's own words, keep the pills
  and only remove the three buttons under them.
- 390: the two-row control layout from round 7 item 1 stays. Only borders and fills change.
- No new motion. Focus rings unchanged. All targets stay 48 px.

**Light and dark.** Tokens only. **Reduced motion.** No change to behaviour.

**Done when.**
- At 1280 by 800 the first screen shows at most 5 bordered boxes around controls (stepper box, tool bar, picker group, play group, one more at most), against 13 today.
- The band under the stage has 7 rows and no second panel.
- `tour-phone.mjs` and check-site pass. Shots at 1280 and 390, light and dark.

### 7. Marks move, nothing else does

**What.** One small rule for hover and focus across the site, and one rule for where crop marks appear.

**Why.** Considered small interactions are half of "complex". Today hover does almost nothing on cards, and crop
marks sit on some photos and not others with no reason a visitor could see.

**Pages.** All. **Files.** `demo/public/css/site.css`, `demo/public/css/layout.css`. No JS.

| Element | At rest | Hover and `:focus-visible` |
|---|---|---|
| Photo card that opens something (`.jobcard`, Projects tiles, brand viewer cards) | No crop marks | The four corner marks appear 6 px outside the photo: `opacity 0 to 1`, `transform: scale(.975) to none`, `--t-mark`, `--ease-pen` |
| Arrow link (`.arrow-link`) | Arrow in place | Arrow moves 3 px right (`translate: 3px 0`), `--t-mark` |
| Phase dots that are links (hero, tour stepper, `.plx`) | Dot | The ring from change 5 |
| Buttons | As today | As today (colour mix, 120 ms). Pressed: 1 px down, as today |
| The one object in a page head (`.sig .frame`) | Crop marks on, always | No change |
| Every other photo | No crop marks | None |

- Crop marks: flip the default. `.frame::before { opacity: 0 }`, then on for `.sig .frame` and for the hover states
  above. This replaces the long "no marks here" list at `site.css` line 1365.
- Job card frames need `overflow: visible`, and the 4 px radius moves from the frame to the image, so the marks can sit outside.
- Under 640 the marks sit 6 px inside the photo (no overflow), and show on focus only. Touch has no hover.
- Under reduced motion: `transition: none`. The end state still shows at once.

**Done when.**
- A hover shot of a Home job card shows four corner marks and no change in the photo's size.
- `grep` finds no `scale(` on any `:hover` image rule and no `box-shadow` added on hover.
- With reduced motion on, `document.getAnimations()` is empty at load on every page.

### 8. Service pages: say where the service sits, and show the photos sooner

**What.** Two small moves on the four service pages.

1. Under the head facts, one `.pl-row`: the dots, then "Phases 3 to 6 of a store's life", then an arrow link
   "See them in 3D" to the tour. National accounts shows all seven.
2. The photo section moves up, to right after "What's included" (or its match on each page), and grows: 3 photos at
   3:2 across the full wrap at 820 and up, one column at 390. Captions: "Phase 4 · Close-in and finishes". Under
   them, the "Examples" links become 3 job cards with phase lines (the Home component).

**Why.** These pages are the flattest on the site: about 1,500 px of ruled text before a real photo. The owner's
taste is real client photos. This puts proof in the middle of the page and repeats the one mark.

**Pages and files.** `demo/src/pages/retail-build-outs.html`, `commercial-construction.html`,
`facility-maintenance.html`, `national-accounts.html`; `demo/public/css/site.css`. On the build-outs page the
"Phases in a build-out" row (`.phase-links`) becomes the horizontal `.plx` from change 5: links for its phases to the
tour, a hollow dot for phase 2.

**Spec.** No new components. `.pl-row` from change 1, `.plx` from change 5, job cards from change 1. Photo band:
`grid-template-columns: repeat(3, minmax(0, 1fr))`, gap `--s-4`, no crop marks (change 7), `loading="lazy"`,
width and height set.

**Light and dark.** Tokens only. **Reduced motion.** Nothing new moves.

**Done when.**
- At 1280, on each service page, a real photo band shows within the first two screens (1,600 px) of the page.
- Each service page head shows the dots, and they match the Home chart.
- No page gets longer than today by more than 200 px at 1280.

## 5. Do not do

- No mono labels, no uppercase labels, no squeezed headings. The owner had these removed in round 3.
- No new font, no icon set, no second accent colour, no gradient, no glow, no glass blur.
- No photo zoom, card lift, tilt, parallax, cursor effect or number count-up.
- No shadow added on hover.
- No dots that fill one by one on their own. The phase line is still, everywhere except the hero's own timeline.
- No text labels or callouts on the 3D canvas. The hero has enough layers.
- The elevation drawing appears once per page, in the footer. Not behind text, not as wallpaper, not in page heads.
- Request service gets nothing decorative. It is the calmest page and must stay that way.
- No third way to do a thing that already has two. Remove a control before adding one.
- No motion on a timer, other than the slideshows that already have Pause. Never two moving things in one screen.
- Do not change the palettes or the 3D colours (see the note in section 9).

## 6. Round 7 items 3 to 10: what this direction changes

| Item | Change |
|---|---|
| 3. Tour camera, anchor phase 4 | None. Finish it first. Change 6 here waits for it. Change 3 here makes the Home panel about 65 px shorter, so re-check the hero framing after it |
| 4. Header theme button, dark menu, form, 14 px floor | None. Every new label here is 14 px or more |
| 5. About and Careers read as finished | None. If `elev-d` (HQ) is made, About and Careers use it in the footer |
| 6. Job page (K19) | **Replaced by change 5.** Kept from it: no empty band, the comma in "Columbia, MD", 3 facts, the three short headings, photo first at 390. Changed: captions. Not "Phase 1 · Site and demolition" on every photo. The first photo of a phase reads "01 Site and demolition", the rest read "Phase 1" |
| 7. Horizon and sharpness | None. Change 3's line strengths touch `stage.js` too, so give both to the same builder, item 7 first |
| 8. Projects (K20, K21) | Filters, feature tile and captions: none. **Job log changes:** add the Phases column (change 1). Keep the store type column. Status stays plain text at 14 px in `--text`, not chips. Dots plus chips in every row would be too busy |
| 9. Home below the fold (K13, K15, K16) | None to the Ross cover, the news row or the brand wall. The job cards lose their grey sentence to the phase line (change 1), in the same file, so build them in one order |
| 10. Model realism, dark lights, stills | None, and K9 (lights on in dark theme at phases 6 and 7) is worth pulling forward: the dark hero is the best screen on the site. Run `elevation.mjs` after the anchor model changes |
| K7. Burlington Columbia model (deferred) | Stays deferred. Nothing here needs it |

## 7. Prototype

The prototype shows changes 1 to 5 on the real pages. It does not edit `demo/`. A small proxy adds one stylesheet
and one script to each page as it is served.

- Start: `node demo/tools/serve.mjs`, then `node .work/r8/proto/serve.mjs`. Open `http://127.0.0.1:4322/`.
- Add `?r8=off` to any address to see the page unchanged.
- Files: `.work/r8/proto/r8.css` (the styles, close to final), `r8.js` (builds the markup in the browser; the real
  build makes it at build time), `elev.mjs` (the elevation tool), `elev-a.svg` (its output).
- `.work/` is not in git and exists on the Laptop only. Everything a coder needs is written in section 4.
- Shots: `.work/shots/r8/proto/`. Tool: `node .work/r8/vshot.mjs <jobs.json> <outDir>` with `BASE=http://127.0.0.1:4322`.

| Shot | Shows |
|---|---|
| `p-home-1280l-hero.png`, `p-home-1280d-hero.png` | Change 3: shorter panel, links in the stepper box, line strengths |
| `p-home-1280l-ways.png`, `p-home-1280d-ways.png`, `p-home-390l-ways.png` | Change 2: the chart |
| `p-home-1280l-jobs.png`, `p-home-390l-jobs.png` | Change 1: phase line on job cards |
| `p-home-1280l-foot.png`, `p-home-1280d-foot.png`, `p-home-390l-foot.png`, `p-home-390d-foot.png`, `p-about-1280l-foot.png` | Change 4: the elevation strip |
| `p-job-1280l-top.png`, `p-job-1280l-photos.png`, `p-job-1280d-photos.png`, `p-job-390l-photos.png` | Change 5: three facts, phase index, captions |

Not prototyped: changes 6, 7 (only the job card marks and arrow nudge are in `r8.css`) and 8.

## 8. Checks for all changes

- `node --test` from `demo/` passes. check-site passes on every page.
- CLS stays about 0. Hero frame time on the laptop and `flicker.mjs` are no worse.
- No sideways scroll from 320 to 1600. Targets stay 48 px. Contrast script prints no FAIL.
- Under reduced motion nothing moves by itself and `document.getAnimations()` is empty at load.
- No colour literal outside the token blocks. No new request to another host.
- Shots at 1280 and true 390, light and dark, of everything a change touched.

## 9. Notes for the boss

- **Tracks.** Changes 3, 4 (tool) and 6 touch tour and hero files: track A, after round 7 items 3 and 7.
  Changes 1, 2, 5, 7 and 8 are page work: track B. Changes 1 and 2 both touch Home and `site.css`. Change 1 and round 7
  item 9 both touch `fill-photos.mjs`. Change 5 and round 7 item 6 are one order.
- **One ruling needed:** which phases a build-out covers (change 2).
- **Light theme 3D colours.** In light theme the built model sits on a lime green ground under a sky blue
  (`before/hero/1280-light-030.png`). It is the loudest colour on the site and it is not in the palette. It came from the
  owner's round 6 request for vivid buildings, so this paper does not touch it. If the owner wants a calmer day look
  later, it should be shown as options first, as the brief says.
- **Unused font.** `site.css` still declares IBM Plex Mono, and no rule uses `--font-mono` any more. Confirm nothing
  loads the file, then the two `@font-face` blocks can go. Small, optional.
