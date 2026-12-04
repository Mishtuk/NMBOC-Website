# Attention and scroll storytelling, round 3 (2026-12-04)

Feeds `docs/design/hero-r3.md` (Build-as-you-scroll hero, owner's pick in `docs/design/owner-requests-r3.md`).
Builds on `design-inspiration-r2.md` (type, header, images, 3D viewer, search) and `competitors-r2.md` (10 GC peers,
Paramount anti-patterns); nothing there is redone here. Read-only research: no site code edited, nothing committed.

Owner, verbatim: "I would like to really be amazed with this. I think in general using references from other people and
seeing how other people grab others' attention I would like it to be a little bit more elaborate and more appealing to the eye."

## Method and limits

- 25 live sites opened in headless Chrome with `demo/tools/qa/cdp.mjs` (script kept outside the repo): 1280x800 at the top
  after 5 s, then scrolled to 1.2, 3 and 6 screens, 390x844 at the top, and 1280 with `prefers-reduced-motion: reduce`.
  A probe read the page height, canvas/video counts, fixed or sticky elements and the h1's font and size.
  Contact sheets: `downloads/research/refs-r3/sheet-<slug>.jpg` (gitignored, never shipped).
- Limits: one frame per position, so motion between frames is inferred; scrolling was `window.scrollTo`, so smooth-scroll
  libraries may lag; the probe could only see reduced-motion rules in same-origin stylesheets (a "no" can be a false negative).
  Reduced-motion behaviour is stated only where the screenshots differ visibly.
- Awards: taken from Awwwards and studio pages found by search (Igloo, Likova, Lando Norris); not re-checked on each badge page.
- Blocked or dead (one line each, kept going): elkusmanfredi.com (DNS fails; elkus-manfredi.com works and is used),
  zaha-hadid.com (redirects to a zha.com placeholder), DPR (headless scroll did not move; already covered in r2),
  Awwwards element pages for BYLD and Q Industrial (no description; live sites opened instead), CSS Design Awards
  (no construction winner surfaced in search).

Scores: **Fit** = how well the idea suits a business-appropriate national retail contractor (5 = use it).
**Relevance** = how much it matters to round 3 now (5 = drives the hero).

## Part 1. 25 references

### A. Scroll-built 3D and showcase sites

**1. Igloo Inc**, https://www.igloo.inc/ (Awwwards Site of the Year 2024 and Developer SOTY; case study lists Three.js,
three-mesh-bvh, Svelte, GSAP, Vite). Fit 3 · Relevance 5.
- First 3 s: one object (an igloo) on a snow ridge, wrapped in a thin white wireframe of lines that resolves into the
  solid shape. Only a logo and "Scroll down to discover" in tiny mono at the corners.
- Scroll: scroll-linked. The igloo splits into numbered ice blocks with lit seams and leader-line tags, then reassembles.
  The camera barely moves; the object does the work.
- Technique: monochrome blue-grey, one subject, mono labels pinned to the four corners. Sound toggle (off).
- Mobile / reduced motion: same scene scaled to the phone. The reduced-motion capture shows the same opening frame
  (no visible RM handling). The page has about 1 word of HTML text: nothing for search or screen readers.
- Borrow: **lines first, then solid parts**; numbered part tags; a still camera. This is the closest existing proof of
  Build-as-you-scroll. Reject: text-less page, crypto-brand mood, sound.

**2. Likova business centre**, https://likova.space/ (Awwwards SOTD + Developer Award, CSSDA WOTD, per
https://videinfra.com/work/likova). Fit 3 · Relevance 4.
- First 3 s: preloader. A stepped white panel (a building footprint shape) with the name and a "100%" counter on navy,
  then the panel steps aside to frame a dusk render of the building with its facade lit warm.
- Scroll: stepped panels reshape as you scroll; three WebGL scenes (rotatable building with specs, site plan, glass cube).
- Technique: wide geometric sans h1 at 114 px, navy and white, dusk sky against warm lit glass.
- Mobile / reduced motion: dark single column; RM shows the same loader.
- Borrow: **the dusk payoff** (building lit from inside at blue hour) for opening day and 24/7 care; the footprint-shaped
  panel as a framing device. Reject: the loader gate (a counter before content costs LCP).

**3. Apple AirPods Pro 3**, https://www.apple.com/airpods-pro/ (also opened: https://www.apple.com/macbook-pro/, which is
now a two-model lineup and compare page, not a scroll sequence). Fit 4 · Relevance 5.
- First 3 s: motion art of the product with a person; 52 px h1 sentence bottom-left with a price and Buy pill; a round
  **pause button** in the hero's top-right corner.
- Scroll: 36 screens. Sticky blocks, scrubbed sequences, giant two-word stat moments ("2x more" / "4x more" with a small
  line under each), a horizontal card rail with a dot pager plus pause. Sticky local nav (Overview, Tech Specs, Buy).
- Technique: SF Pro, near-white grey, one blue action colour, big type as the image.
- Mobile / reduced motion: stacked, centred, same content. **Under reduced motion the hero is a designed still of the
  product with a Play button instead of Pause** (seen in the RM capture). RM rules present in CSS.
- Borrow: RM = a composed still, not an empty box; a visible pause on anything that plays; stat moments as type.
  Technique write-up: https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/
  (fixed canvas, body about 5 screens tall, frame = floor(progress x count), preload, rAF; 148 images is "a lot").

**4. Lusion**, https://lusion.co/. Fit 3 · Relevance 3.
- First 3 s: a one-sentence statement at 32 px top-left, then a large rounded WebGL "window" of glossy blue, white and
  black parts, with `+` crop marks at the frame's corners and "SCROLL TO EXPLORE" between them.
- Scroll: the window stays; parts tumble with physics.
- Mobile / RM: the window turns portrait; RM capture looks the same.
- Borrow: **canvas as a framed window with crop marks and a label row under it** (NMBOC already owns a crop-mark frame
  motif). Reject: physics toy, no story.

**5. Active Theory**, https://activetheory.net/. Fit 1 · Relevance 1.
- First 3 s: black screen while loading, then particles and an iridescent logo ring. 5 words of HTML.
- Reject: dark, text-less, glow and rainbow sheen, nothing for a facility manager.

**6. Immersive Garden**, https://immersive-g.com/. Fit 2 · Relevance 2.
- First 3 s: grey paper texture, a small serif line, a loader counting to 100; then plaster-relief birds rise out of the paper.
- Scroll: the relief morphs; the one line of text stays centred. Mobile: a sound "Off" toggle.
- RM: the RM capture shows plain paper and no relief (possibly honoured; unverified).
- Borrow: **material rising out of a flat drawing** (our blueprint paper to solid building). Reject: loader, sound.

**7. Lando Norris**, https://landonorris.com/ (OFF+BRAND; listed as Awwwards Site of the Year 2025). Fit 2 · Relevance 2.
- First 3 s: a 3D helmet visor overlaid on a portrait that follows the cursor, faint topographic lines behind.
- Scroll: 15 screens; a lime marker signature **draws itself** over a dark section; a photo collage at offset positions
  with tiny date/place captions.
- Mobile: "Tap to look". RM: same frame.
- Borrow: the draw-on line as a signature moment; offset collage with tiny captions (Projects). Reject: lime, marquee
  rows, face overlays.

**8. Q Industrial (industrial coatings)**, https://www.q-industrial.com/. Fit 3 · Relevance 3.
- First 3 s: split headline "Industrial | Coatings" in two outlined capsules with one red 3D coil between them; black;
  red CTA bottom-left.
- Scroll: industries as ruled rows with line icons; a sunset photo band; numbered circles 1-5 for reasons.
- Borrow: proof that a **single 3D object + plain headline** reads premium for an industrial B2B firm; ruled rows with
  line icons. Reject: black-only theme, the split-word trick (gimmicky with a long headline).

**9. BYLD**, https://byld.dev/. Fit 1 · Relevance 2.
- First 3 s: a huge blurred blue wordmark on black, orange HUD frames, decorative katakana.
- Scroll: process steps "[3] Build & iterate" in HUD boxes; a case-study table (name, stack, one metric per row).
- Borrow: the one-metric-per-row table only. Reject: neon HUD look, fake foreign script, blur.

### B. Studios (motion and type craft)

**10. 14islands**, https://14islands.com/. Fit 4 · Relevance 3.
- First 3 s: a left-aligned three-line sentence h1, a two-line eyebrow above, a showreel card below. Nothing moves on its own.
- Scroll: a **two-tone headline** ("Digital Products" in grey, "from vision to launch" in black); an offset two-column work
  grid with "Client — Sector" captions.
- Mobile / RM: single column; RM rules present.
- Borrow: two-tone headline as a type moment; caption pattern "Brand — Town"; text left, not centred.

**11. Locomotive**, https://locomotive.ca/en. Fit 2 · Relevance 2.
- First 3 s: blue duotone portrait video with projected type and a pixel-mosaic dissolve.
- Scroll: a 70 px condensed-serif manifesto paragraph; ruled "Featured work" rows with year ranges.
- RM: the RM capture still shows the mosaic mid-dissolve (not honoured, as far as one frame shows).
- Borrow: one oversized statement paragraph under a ruled label. Reject: **pixel mosaic** (blocky luminance jumps over a
  large area: a flash risk), duotone portrait.

**12. Unseen Studio**, https://unseen.co/. Fit 1 · Relevance 1.
- First 3 s: a pink gate with cartoon eyes, "Enter" or "Enter without audio".
- Reject: an entry gate is a click between a facility manager and the phone number.

**13. Resn**, https://resn.co.nz/. Fit 1 · Relevance 1.
- First 3 s: crystal shards on near-black, 12 words of text, "Click & hold". RM: a loader bar.
- Reject: hold-to-interact, hidden navigation, dark.

### C. General contractors and architects

**14. Suffolk Construction**, https://www.suffolk.com/. Fit 5 · Relevance 5.
- First 3 s: "Redefining how America builds" at 130 px (Favorit, sentence case) over a dark construction video, small
  squares drifting slowly over it, a red-square eyebrow "Proud to be America's contractor", "Explore" with a down arrow,
  one thin rule across the bottom.
- Scroll: statement over video, then **"How we build" as a ruled list** with one photo and one paragraph per row, then
  **"Suffolk at a glance" as a ruled cell grid** (text cell, big numeral "17" cell, photo cell).
- Mobile: same composition scaled; h1 still dominant.
- Borrow: big sentence h1 set left; square-bullet eyebrows; ruled lists with one image; an "at a glance" ruled grid with a
  big numeral. The most business-appropriate "elevated" GC in the set.

**15. Elkus Manfredi Architects**, https://www.elkus-manfredi.com/. Fit 5 · Relevance 4.
- First 3 s: a serif caption over a hotel-interior slideshow; arrows and a dot pager; **a thin red vertical line drops from
  the slider into the next section**.
- Scroll: the red line continues as a spine, joining outlined cards placed alternately left and right (news, awards).
- Mobile: the spine stays, cards stack.
- Borrow: **one accent spine that runs down Home from the hero's dots timeline**, joining offset sections: the owner's
  "line and dots" and "not everything centred" in one device.

**16. Mortenson**, https://www.mortenson.com/. Fit 4 · Relevance 3.
- First 3 s: green duotone aerial of a wind farm; condensed caps h1 at 100 px (DIN semi condensed); eyebrow
  "Builder. Innovator. Partner."
- Scroll: dark section with a two-tone headline and an offset photo collage with a dot-matrix decoration; "Seeing is
  believing" project strip.
- Mobile: hero shows **numbered slide buttons 1-5 with a pause button**.
- Borrow: condensed display for construction voice; numbered pager plus pause; offset collage. Reject: full-colour duotone.

**17. Shawmut Design and Construction**, https://www.shawmut.com/. Fit 3 · Relevance 4.
- First 3 s: muted video of a steel frame at dawn with **a faint line grid laid over the footage**; pause button bottom-right.
- Scroll: red diagonal slab transitions; a stacked project card with a magenta caption box.
- Mobile: "A better building experience." with a Scroll cue.
- Borrow: drawing lines over real construction (blueprint over reality); visible pause. Reject: diagonal slabs and three
  accent colours.

**18. Gensler**, https://www.gensler.com/. Fit 4 · Relevance 3.
- First 3 s: big condensed white headline over a full-bleed interior slideshow; **project caption bottom-left**
  ("William Morris Endeavor, Beverly Hills, California"); dot pager.
- Scroll: alternating image/text rows; a dark mission band; a project tile grid with captions on the image.
- Borrow: name every hero photo; alternating offset rows. Reject: cookie bar over the hero's lower edge.

**19. Gilbane**, https://www.gilbaneco.com/. Fit 3 · Relevance 3.
- First 3 s: white for a beat, then "One Partner. End-to-End Solutions" over video.
- Scroll: **scroll-linked word highlight** (a statement whose words turn from muted to solid as you scroll); big curved
  masks between full-colour bands (red, then purple). Stats row read "155+ · 3924+ · 10+ · **0+** · **$0B**" two seconds
  after scrolling into view: counters that start at zero, the same fault as Paramount.
- Borrow: the word-highlight statement (type only, no layout motion). Reject: counters from 0, purple band, curved masks.

**20. Heatherwick Studio**, https://heatherwick.com/. Fit 4 · Relevance 3.
- First 3 s: full-bleed dusk video of people in a project; serif "Heatherwick studio" over it; down chevron.
- Scroll: **staggered asymmetric text and image pairs** on warm off-white, inline underlined links inside statements;
  horizontal news carousel. RM rules present.
- Borrow: asymmetric pairs with generous space (About, Services). Reject: serif-and-video luxury tone as a whole.

**21. BIG (Bjarke Ingels Group)**, https://big.dk/. Fit 3 · Relevance 3.
- First 3 s: a project index, not a hero: a small black pictogram per project plus a right-aligned caption, images in an
  offset column. 135 screens long.
- Borrow: **a line pictogram per building type** (anchor, strip, pad, HQ) beside each project caption.

**22. KPF**, https://www.kpf.com/. Fit 3 · Relevance 2.
- First 3 s: night photo of a lit tower; a consent panel covers the lower half.
- Scroll: award logos row; mission statement; "Craft" label column with three ruled columns (Project / In-depth / Press).
- Borrow: ruled three-column label rows. Reject: consent covering the hero.

**23. Clark Construction**, https://www.clarkconstruction.com/. Fit 3 · Relevance 2.
- First 3 s: "Building What Matters, Together" at 92 px over a photo; the consent box sits on top of the headline.
- Scroll: news carousel, a video block, "Business with us".
- Borrow: nothing new beyond r2. Reject: anything that covers the h1 on first load.

**24. Skanska USA**, https://www.usa.skanska.com/. Fit 2 · Relevance 2.
- First 3 s: a consent modal that blurs the whole page; 87 px weight-800 h1 behind it.
- Reject: blur-wall consent. Nothing else readable in the first screen.

**25. STO Building Group (Structure Tone)**, https://www.structuretone.com/. Fit 2 · Relevance 2.
- First 3 s: in normal mode the hero was still blank white at 5 s (video not painted). **Under reduced motion the video
  hero shows paused with a Play button** (honoured).
- Borrow: RM = paused frame + Play. Reject: a hero that paints nothing until a video loads.

Paramount Realty stays a what-not-to-do reference (`competitors-r2.md`, 10 items). Gilbane's zero counters repeat it.

## Part 2. What grabs attention, ranked for NMBOC

| # | Pattern | Seen on | Fit | Where it goes |
|---|---|---|---|---|
| 1 | One object assembles itself, scroll-linked, lines first then solid parts, camera calm | Igloo, Immersive Garden, Shawmut (lines over footage) | 5 | Home hero (hero-r3) |
| 2 | A designed still under reduced motion plus a visible pause/play on anything that plays | Apple, STO, Mortenson | 5 | Hero RM mode; every slideshow |
| 3 | Big sentence h1 set left, square-bullet eyebrow, one thin rule | Suffolk, 14islands | 5 | Hero intro panel |
| 4 | A single accent spine (line + dots) joining offset sections | Elkus Manfredi | 5 | Hero timeline continues down Home |
| 5 | Real photo named beside the render (caption = brand/town) | Gensler, A F Alber (r2) | 5 | Hero phase cards |
| 6 | Payoff lighting: building lit from inside at dusk | Likova, Heatherwick (dusk video) | 4 | Hero phases 6-7 |
| 7 | Ruled lists and "at a glance" grids with one big numeral | Suffolk, KPF, Q Industrial | 4 | Services, About, facts band |
| 8 | Stat moments as type (two words, giant) | Apple | 4 | Facts band |
| 9 | Framed canvas with crop marks and a label row | Lusion | 4 | Hero frame (motif already in DESIGN.md) |
| 10 | Scroll-linked word highlight in one statement | Gilbane | 3 | One About statement (RM: solid) |
| 11 | Offset collage with tiny captions | Lando Norris, Mortenson | 3 | Projects, Careers |
| 12 | Pictogram per building type in indexes | BIG | 3 | Projects index |

What every strong one shares in the first 3 seconds: **one subject, one sentence, one action**, and the motion explains
the subject (Igloo's blocks are the product idea; Apple's sequence is the product). The weak ones open on a gate, a
loader, a consent wall or a black screen.

## Part 3. Technique notes (verified)

- **Sticky graphic + scrolling steps** (The Pudding, https://pudding.cool/process/scrollytelling-sticky/): the graphic is
  `position: sticky` inside its section, steps scroll past in normal flow; JS only decides which step is active. Two lines
  of CSS beat scroll-listener pinning, which jumps. Side-by-side or overlay layouts both work.
- **NRK case study** (https://developer.chrome.com/blog/nrk-casestudy): motion is a progressive enhancement inside
  `prefers-reduced-motion: no-preference`; under reduce the driver sets a **static progress point**; "All page content must be
  available" with RM on; avoid animations that hide content; "avoiding large changes in brightness or contrast" for seizure
  safety; a rAF-batched scroll listener feeding a `--fallback-progress` custom property where scroll timelines are missing;
  their component drives three.js and canvas as well as CSS.
- **CSS scroll-driven animations** (MDN, https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations;
  caniuse `animation-timeline: scroll()`): Chrome/Edge 115+, Safari and iOS Safari 26+, Firefox 159+, about 90% global.
  Good for small CSS moments (a rule drawing under a heading); a three.js scene still needs one JS progress value.
- **WCAG**: 2.3.3 Animation from Interactions (AAA, https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html):
  scroll-linked motion that is not essential must be possible to turn off; "Moving new content into the viewport is essential
  for scrolling", the extra motion is not. 2.3.1 (A) three flashes: a large canvas changing brightness counts by area, so
  lighting changes must be slow and damped. 2.2.2: anything moving on its own over 5 s needs pause.
- **GSAP ScrollTrigger** docs (https://gsap.com/docs/v3/Plugins/ScrollTrigger/): pin, `scrub: 1` (seconds of catch-up),
  snap to labels, `anticipatePin`. Useful vocabulary; the same results come from native sticky + one damped value, so no
  library is added (see Rejected).

## Part 4. Kept for later (applies when · relevance)

| Idea | Source | Applies when | Relevance |
|---|---|---|---|
| Numbered part tags with leader lines on the model | Igloo | Tour page "Explain this phase" mode, or hero v2 if phases need labels on the model (no text on canvas today) | 3 |
| Dusk render as the poster for social/OG image | Likova | When the site goes public and needs an og:image | 2 |
| Horizontal card rail with dot pager + pause | Apple | News reels (owner item 8) on desktop | 4 |
| Sticky local sub-nav (Overview / Specs / Request) | Apple | Long service pages over 6 screens | 3 |
| Case-study table, one metric per row | BYLD | Projects page once metrics are confirmed by the owner | 3 |
| Pictogram per building type | BIG | Projects index and the tour building picker | 3 |
| Scroll-driven CSS (`animation-timeline: view()`) for rules and small reveals | MDN, NRK | Any decorative reveal; RM = static end state | 4 |
| Image-sequence scrub (pre-rendered frames) instead of live WebGL | Apple, CSS-Tricks | If WebGL proves too slow on target laptops: 7 x 24 frames of the hero at 1280, about 2.5 MB; heavier than three.js, so only as a fallback idea | 2 |
| Visible line grid over real job footage | Shawmut | A future video hero, if NMBOC supplies footage | 2 |

## Part 5. Rejected (kept with why)

| Idea | Seen on | Why not |
|---|---|---|
| Preloader with a % counter or gate page | Likova, Immersive Garden, Unseen, Resn | Delays LCP and the phone number; nothing to show a buyer for 2-4 s |
| Smooth-scroll libraries (Lenis, Locomotive Scroll) | Studio sites, the three.js case study via search | Takes over native scrolling (feels laggy, breaks find-in-page and keyboard paging); native sticky does the job |
| GSAP / ScrollTrigger as a dependency | Igloo stack | One damped progress value is about 40 lines; the kit forbids third-party CDNs and a 70 KB+ library for this |
| CSS scroll-snap mandatory between phases | (common) | Feels like scroll-jacking and can trap trackpads; phases dwell by layout instead |
| Pixel-mosaic or block dissolves | Locomotive, Suffolk's drifting squares (mild) | Blocky luminance changes over large areas; flash risk; Suffolk's slow squares are OK in spirit but add nothing |
| Counters that animate from 0 | Gilbane, Paramount | Show "0" to crawlers, screenshots and slow devices; numbers live in the HTML |
| Iridescent / glow / neon / purple bands | Active Theory, BYLD, Gilbane | Owner's no-purple rule; AI-tell; DESIGN.md bans glow |
| Cursor-reactive 3D on portraits, hold-to-interact | Lando Norris, Resn | Toy, not information; fails on touch and keyboard |
| Sound and "enter with audio" | Igloo, Unseen, Immersive Garden | No value for B2B; surprise audio is an accessibility fault |
| Consent banners over the hero | Skanska, Clark, KPF, Gensler | Covers h1 and actions; the concept site sets no tracking cookies, so it needs none |
| Full-bleed duotone video hero | Mortenson, Locomotive | Needs footage NMBOC has not published; tinting real photos hides the work |
| Text-less WebGL page | Igloo, Active Theory | Nothing to index or read; NMBOC's top priority is search |
| Diagonal slab and curved mask transitions | Shawmut, Gilbane | Dated and busy; one straight spine line does the job |
