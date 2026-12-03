# Design inspiration for refine round 2 (2026-12-03)

Feeds `docs/design/owner-requests-r2.md` (24 numbered items). Read-only research: nothing in `demo/` or the kit was edited.
"Opened" = fetched or viewed in Chrome this session. Search-result-only pages are NOT cited as references. Licences were read from the repo page where stated; "not re-checked" means taken from the project's usual licence and not confirmed on the page.
Scores are 1-5 for how much this workstream gains from outside research for NMBOC (5 = act on it now).

Blocked or dead this pass (one line each, kept going): Gilbane news (404), Poettker About (404), three.js manual "rendering-on-demand" (404 to fetcher), modelviewer.dev docs (no text returned), Awwwards construction pages (search only, none opened: no construction Site of the Day was confirmed).

## 0. What the kit already holds (do not redo) and the rules that bind this round

Read: `CLAUDE.md`, `research/README.md`, `research/design.md`, `research/menus.md`, `research/search-ranking.md`, `standards/accessibility-and-motion.md`, `patterns/auto-motion.md`, grep of taste-skill / awesome-design-md (in `design.md` and `context/resources-used.md`).

Already in the kit: awesome-design-md, shadcn/Radix/daisyUI/Pico/USWDS repo list; Typewolf/Fontshare/Utopia; 26 menu patterns (#1 underline bar, #8 mega menu score 5, #20 disclosure dropdown score 9, #21 popover); 26 transitions; LocalBusiness JSON-LD, canonical, sitemap, image SEO rows in `search-ranking.md`; fonts per preset (Anton, Archivo Black, Public Sans, Bricolage, Space Grotesk ...); pause-button recipe and a 6 s carousel in `patterns/auto-motion.md`.

Kit rules that matter here:
- Epilepsy-safe: crossfade never under 0.5 s; no flashing. Reduced motion: nothing moves on its own (first slide, poster). Anything moving over 5 s beside other content needs a visible pause (WCAG 2.2.2).
- 48 px tap targets; two typefaces at most; no "The" headings; real photos only; Utopia fluid type.
- No site-wide Motion switch unless the owner asks (owner has not).
- NMBOC rules: concept site is noindex with no JSON-LD (CONTEXT.md owner exception, 2026-12-03); never publish a page using NMBOC's name, logo, photos or client logos (Hard rule 1); demo currently uses Barlow Semi Condensed 700 (display only) + DM Sans 400/700 (read from `demo/public/css`, not edited).

Conflicts this research found (need a DECISIONS entry, owner call):
1. Owner item 1 (Pause only on hover) vs kit "pause always visible". WCAG 2.2.2 text (opened) does not say the control must be always visible, but a control that works only while focus/hover stays on the element fails. Safe form: Pause button fades in on `:hover` and `:focus-within`, is permanently visible when `(hover: none)`, and pausing sticks. Document as a deliberate kit deviation.
2. Owner item 14 ("from Google Earth and Maps") vs Google's Geo guidelines (opened): Earth/Earth Studio output may not be used to reconstruct 3D models where that breaches the ToS, Street View may not be traced or digitised, Earth imagery is not for commercial/promotional use. Do not trace Google imagery. See W6.
3. Owner item 18 (search is top priority) vs "concept = noindex, no JSON-LD". Build the structure and generators now; switch indexing and JSON-LD on only for the real nmboc.com deployment, or get the owner's OK to relax for the concept. See W7.

## W1. Type and compact layout (score 5)

References
1. Geist (Vercel), https://github.com/vercel/geist-font (opened). SIL OFL 1.1, 3.8k stars; Sans, Mono, Pixel, Serif; `npm i geist`; Sans and Mono also on Google Fonts. Borrow: Geist Mono for small spec labels (dimension rules, phase numbers); Vercel.com (viewed live) runs compact 12-13 px nav text and tight vertical rhythm, which is the "compact" feel the owner wants.
2. Archivo (Omnibus-Type), https://github.com/Omnibus-Type/Archivo (opened). OFL 1.1; six widths (ExtraCondensed to Expanded), nine weights, variable (v2.000, 2020). Borrow: one family doing both a semi-condensed headline and a normal-width subhead, which replaces today's Barlow Semi Condensed 700 single weight with a full range and keeps the "industrial sign" voice.
3. Instrument Sans, https://github.com/Instrument/instrument-sans (opened). OFL 1.1; variable width 75-100 and weight 400-700, 12 stylistic sets, neo-grotesque with "subtle playfulness". Borrow: body and UI face with more character than DM Sans, width axis for tight table cells.
4. IBM Plex, https://github.com/IBM/plex (opened). OFL, 11.8k stars; Sans, Sans Condensed, Mono, Serif; npm `@ibm/plex-sans` etc. Borrow: the all-Plex option (Sans Condensed heads, Sans body, Mono labels) is the most "engineering drawing" fit for a contractor and is one superfamily, so it counts as one voice.
5. Barlow (current display family), https://github.com/jpt/barlow (opened). OFL 1.1, 54 styles over three widths, variable GX file, drawn from California highway/plate signage. Borrow: keep the family but load 500/600 and the GX file; the "sign" tone suits NMBOC and costs nothing to keep.
6. Inter, https://github.com/rsms/inter (opened). OFL 1.1, 20.2k stars, variable, tabular numbers, slashed zero. Borrow: body fallback and phone/number styling. The page says a Display optical size is "in the works", so do not count on it.
7. awesome-design-md, https://github.com/VoltAgent/awesome-design-md (opened). MIT; 134 DESIGN.md files (Vercel "Black and white precision, Geist font", Linear, Stripe, Airbnb ...), nine fixed sections (atmosphere, colour roles, typography rules, component styling, layout, depth, do/don't, responsive, agent prompt). Borrow: write `docs/design/DESIGN.md` for NMBOC in those nine sections so every later agent sets type the same way. (Kit already lists the repo; the new part is using its section order.)

Shortlist (my judgement, none rendered yet; screenshot each at 390 and 1280 before choosing):
- A: Archivo (700, wdth 100-112 for H1; 600 for H2) + Instrument Sans body + Geist Mono labels. Distinct, all OFL, two variable files.
- B: IBM Plex Sans Condensed + Plex Sans + Plex Mono. Safest, one family, very "spec sheet".
- C: Keep Barlow Semi Condensed (add 600) + Instrument Sans. Smallest change.

Do
- Self-host woff2 under `downloads/fonts/` then `public/fonts/` (kit rule), `font-display: swap`, preload the display file, subset to Latin.
- Make it compact by scale, not by shrinking text: body 16 px, H1 about 2.5-3 rem, section padding clamp(2rem, 4vw, 3.5rem), line length 60-70ch, `text-wrap: balance` on headings.
- Tabular lining figures on phones, counts, dates (`font-variant-numeric: tabular-nums lining-nums`).
- Stop short phrases breaking: `text-wrap: balance`, `white-space: nowrap` or a non-breaking hyphen (U+2011) for "Ground-up", "Big-box", "Build-out", and a check script that flags any heading or label wrapping with a one-word last line (owner item 10).

Don't
- Three or more families (kit rule); display weights below 600 for H1 (looks thin in dark mode).
- Fluid type that grows past 1280 px; the owner wants tighter pages, not bigger.
- Use Fontshare or a font whose licence is not OFL without reading its licence (not opened this session).

Rejected (kept): Typewolf "Five Fresh Headline & Body Pairings" (opened, dated 2016, stale); Playfair Display, Merriweather, Oswald pairings from a 2026 listicle (search result only, not opened; serif editorial tone and overused Oswald do not fit a retail contractor); Geist as the only family (too "dev tool" for a contractor; fine for labels).

## W2. Header, dropdowns, buttons, sun/moon theme button (score 5)

References
1. W3C APG disclosure navigation, https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/ (opened). W3C document licence. Borrow: top-level button with `aria-expanded` + `aria-controls`; links inside; no `menu` role; Esc closes and returns focus to the button; focus leaving the nav closes it; optional Arrow/Home/End keys; `aria-current="page"` on the current link. This is the target markup for the cleaner dropdowns (matches kit menus #20).
2. Radix NavigationMenu docs, https://www.radix-ui.com/primitives/docs/components/navigation-menu (opened). Radix primitives are MIT (not re-checked this session). Borrow behaviours only (site is static, no React): open delay 200 ms, skip-delay 300 ms when moving between triggers, one shared panel sized to its content, an active indicator, and "triggers toggle, links navigate" kept separate.
3. Vercel.com header and Products menu (viewed live in Chrome). Not code. Borrow: a ~40 px header; a full-width flat panel under the bar (no card, no shadow box); text-only columns with small grey group labels ("Core Platform", "Tools"); tiny chevrons; two small buttons at right (outline secondary, solid primary). This is the cleanest answer to "drop-down looks messy".
4. Turner Construction homepage (viewed live). Not code. Borrow: six short top-level links, a utility cluster and a hamburger; no hover dropdowns at all, depth lives on the pages. For NMBOC: cap the top level at about six and use dropdowns only for Services and Retail we serve.
5. web.dev "Building a theme switch component", https://web.dev/articles/building/a-theme-switch-component (opened; code licence not re-checked, web.dev samples are normally Apache 2.0). Borrow: one `<button>` with decorative SVG (`aria-hidden`); sun = circle + beams, moon = an SVG mask that cuts a crescent from the sun, so one icon morphs; transitions only inside `prefers-reduced-motion: no-preference`; a small blocking inline script in `<head>` sets the theme before first paint (this is also a fix for the "flash on load" item 4 when the theme flashes); `matchMedia` listener to follow the OS until the visitor chooses.
6. MDN `light-dark()` and `color-scheme`, https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark (opened). Baseline widely available since May 2024. Borrow only if palettes are rebuilt; NMBOC already switches `data-scheme` / `data-theme` across 10 palettes, so keep that and just add `color-scheme` per scheme so form controls and scrollbars match.

Theme button spec derived from the above (for the designer)
- 44-48 px circle (kit tap rule), icon 20 px, fixed bottom-right, above the phone action bar: `bottom: calc(var(--bar-h, 0px) + env(safe-area-inset-bottom) + 12px)`; add `scroll-padding-bottom` and bottom padding on `main`/footer so it never covers the last line.
- Show the target: moon while in light (click goes dark), sun while in dark. `aria-label` names the action ("Switch to dark theme"), updated on click; no `aria-pressed` and no `aria-live` needed because the label is the state.
- Persist in `localStorage` inside try/catch; fall back to `prefers-color-scheme`. The existing palette picker from refine-1 stays separate.

Buttons ("Request service", "Request a bid")
- One primary (solid, 40-44 px tall on desktop header, 48 on touch), one secondary (outline); same radius and weight; no icon, no arrows; sentence-case label of 2-3 words; hover is a colour step, not movement. Vercel's header pair is the model.

Do
- Click/Enter opens, Esc closes; hover is an enhancement only (WCAG 1.4.13 dismissable, hoverable, persistent).
- Keep a visible focus ring, 4.5:1 text contrast in every palette in both schemes.
- Group labels in panels are plain text, not links; at most 5-7 links per column.
Don't
- No hover-only menus; no `role="menu"`; no shadow-heavy mega cards with icons and descriptions.
- Do not change state on focus alone.
- No theme button in the header too (owner wants one control, bottom-right).

Rejected: full-screen overlay menu on desktop (kit #3, heavy for a 6-link site); Turner's transparent header over a video hero (needs a flash check and hurts contrast on a light theme); command palette (kit score 3).

## W3. Images: always-playing slideshows vs hover-cycle (score 5)

References
1. WCAG 2.2 Understanding 2.2.2, https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html (opened). Rule: auto-start motion over 5 s beside other content needs pause/stop/hide. A control that stops motion only while focus sits on the element fails. Suggests one shared control for a page. Silent on whether the button must always be visible, which is the room the hover-reveal needs.
2. Splide accessibility guide, https://splidejs.com/guides/accessibility/ (opened). MIT (not re-checked). Borrow semantics, not the library: `pauseOnHover` and `pauseOnFocus` on by default; a play/pause toggle with its own label; under reduced motion speed 0 and autoplay paused; slides as `role="group" aria-roledescription="slide"`; off-screen slides `aria-hidden`.
3. Inclusive Components "A Content Slider", https://inclusive-components.design/a-content-slider/ (opened). Borrow: native scroll-snap as base, region + label, focusable track with arrow keys, lazy-load later slides with a `<noscript>` fallback, "spell out how to operate it". Its "do not auto-rotate" advice is overridden by owner item 3 for lone hero slideshows; keep everything else.
4. web.dev Optimize LCP, https://web.dev/articles/optimize-lcp (opened). Fix for item 4 (image flash on first load): render slide 1 as a real `<img>` in the HTML with `fetchpriority="high"` and never `loading="lazy"`; later slides `fetchpriority="low"`; do not build slider markup in JS; give the box a fixed `aspect-ratio` and a background colour so nothing pops in; hide non-first slides in CSS before JS runs (`.slide:not(:first-child){visibility:hidden}`) so no stacked-image flash.
5. MDN `@media (hover)`, https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover (opened). Gate the hover-cycle and zoom with `@media (hover:hover)`; on `hover:none` show the first image statically with a tap to step.
6. MDN `prefers-reduced-motion`, https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion (opened). Scaling and panning large objects is the vestibular trigger; replace with an opacity change or nothing. The owner's "zoom out a little on hover" is scaling, so it lives inside `no-preference`.
7. Chrome CSS carousels, https://developer.chrome.com/blog/carousels-with-css (opened, 2025-03-20). `::scroll-button()`, `::scroll-marker`; Chrome/Edge 135 only. Progressive enhancement at most.
8. Embla, https://github.com/davidjerleke/embla-carousel (opened). MIT, 8.5k stars, dependency-free. Only if swipe feel is wanted; the kit's ~80-line `auto-motion.md` carousel is enough.

Spec derived (two clearly different kinds, owner items 1-5)
- Kind A, "always-playing": a lone image or hero slideshow on a page. 6.5 s per slide, crossfade 0.8-1.0 s, no counters, controls (Pause, Prev, Next) fade in on `:hover`/`:focus-within`, always shown on touch. Pause sticks; timer also stops while hovered/focused (WCAG 2.2.2 note above means this alone is not enough, hence the button). Under reduced motion: slide 1, no timer, arrows still work.
- Kind B, "hover-cycle": grids (Projects) and small thumbnails ("3 ways we work with you"). At rest: image 1, slightly zoomed (scale 1.04). On hover/focus: ease to scale 1 over 0.6 s and cycle every 2.5 s with a 1.0-1.2 s crossfade (kit minimum is 0.5 s). Stops on leave and returns to image 1. Visibly different cue: a small dot row or "n photos" badge on Kind B only; a thin progress bar on Kind A only. No numeric "n / N" anywhere (owner item 1).
- Arrows: two 40-48 px round buttons, equal 8 px gap, same vertical centre, no text.

Do
- One shared `matchMedia` gate and one timer manager; stop all timers when the tab is hidden (`visibilitychange`) and when off-screen (IntersectionObserver).
- Alt text per image (real, from `media.json`); decorative duplicates `aria-hidden`.
- Test at 390 and 1280, motion on and off (kit).
Don't
- No slideshow on a grid card that is itself a link without keyboard parity (focus triggers the cycle too).
- No flicker: never swap opacity 0 to 1 in under 0.5 s; no zoom beyond about 8 %.
- Don't autoplay grids (owner: too many images).

Rejected: Pure CSS hover crossfade of two images (cannot cycle N images); Ken Burns drift on autoplay slides (adds a second motion layer, vestibular risk); full-library carousel (Swiper/Splide) for a static site (weight).

## W4. Colour logo wall and brand pages (score 4)

References
1. simple-icons, https://github.com/simple-icons/simple-icons (opened). CC0 repo, 26.3k stars, 3,400+ SVG icons, each with a brand `hex`; `npm i simple-icons`. Borrow: where a retail brand is listed, take the SVG and its official hex for the colour version. Its DISCLAIMER (opened) says CC0 does not make every icon free of trademark; seek permission and follow each brand's guidelines. Brands missing from it need a press-kit logo, not a scrape.
2. Vercel.com logo row (viewed live). Monochrome white, six across, one baseline, equal optical height. Borrow the alignment and spacing; the owner wants colour, so skip the monochrome.
3. Vercel customers, https://vercel.com/customers (opened). Text index of cards: customer, "Industry:" label, one metric, link to a detail page; detail has an "Impact at a glance" block. Borrow for `/brands/<slug>/`: name, "Sector: Off-price retail" style label, a facts row (only facts NMBOC can source), then photo gallery and the brand's own link.
4. Stripe customers, https://stripe.com/customers (opened). Card = logo + headline + "Read story", filters by size and use case, URL `/customers/<slug>`. Borrow: whole tile is one link; filter chips (Sector) later if there are 15+ brands.
5. Logo alt text, https://sc.edu/about/offices_and_divisions/digital-accessibility/toolbox/best_practices/alternative_text/logo-alt-text/ (opened) with Google crawlable-links guidance (opened, W7): image-link alt acts as the anchor text. Rule: a linked tile says what it opens ("Burlington projects"), an unlinked logo says "Burlington logo".

Do
- Equal-size plates (fixed aspect, `object-fit: contain`, padding), white/off-white plate with a 1 px line in BOTH themes so colour logos keep their original colours on dark.
- Inline or `<img>` SVG with width/height set; lazy-load below the fold; same component on Home and About ("Who we work for", item 13).
- Each tile is a real `<a href="/brands/<slug>/">`; the brand page links out with `rel="noopener"` and says "Opens the brand's own site".
- Brand page content: NMBOC photos for that brand, town list, years, building type, link to a news post if one exists. Only facts from NMBOC's own posts.
Don't
- No hover-only name reveal; no grayscale-on-hover (owner wants original colours); no recolouring, stretching, or adding effects to a logo.
- Do not imply endorsement ("trusted by") on a public page without NMBOC's sign-off; client logos are trademarks and Hard rule 1 applies. Fine in the private concept; flag before anything public.
- No invented stats on brand pages.

Rejected: Logo marquee/ticker (unpausable motion over 5 s, kit pause rule, and logos unreadable); grayscale wall (owner request); Brandfetch-style logo API hotlinking (third-party calls, terms not opened).

## W5. Pages and news/posts (score 3)

References
1. Turner News & Insights, https://www.turnerconstruction.com/news (opened). Single-column cards: thumbnail, tag (News or Event), headline, bold date; full card links; search box and a filter panel; numbered pagination (9 pages). Borrow: card anatomy, two tags only, bold date. Skip the 40-office filter.
2. Poettker Construction "Year in review 2025", https://poettkerconstruction.com/se-year-in-review-2025/ (opened). Retail/commercial GC press-release shape: headline, dateline lead, one CEO quote, sections (safety, recognition, projects, retail), "About" boilerplate, share links, three "Related posts". Milestones used: 45 years, no lost-time incidents, training hours, ranked-list placements. Borrow: an annual "Year in review" post for NMBOC, with related-post cards at the end.
3. Vercel customers index (opened, see W4): title + label + metric card, good for Recent work cards ("Brand, Town" title, building type label, one fact).
4. NMBOC's own evidence, `docs/research/news-posts.md` and `social-posts.md` (read): Instagram captions are mostly birthdays, holidays, ICSC New York, hiring, safety tips, project posts. That is the real content mix to design for.
5. Kit `research/search-ranking.md` (read): posts need unique titles, dates that are not faked, crawlable links.

Spec derived
- Home: a "News" strip of 3 cards (latest 3) + "All news". News index with 3 tags: Projects, Team, Events. Birthdays and holidays are a quiet "Team" strip (first name + date, no photos unless NMBOC supplies and OKs them), never a headline.
- Post page: title, date, tag, one image, 2-4 sentences, source link to the NMBOC post. Related posts x3.
- About: replace paragraphs with a stat row (only sourced numbers), a milestone timeline, a photo mosaic with stand-ins (labelled placeholders), and the shared logo wall. Careers: welcoming hero image above the roles; the sticky image gets a caption block below it, not over it.
- "What do you need today?": 3-4 tiles with icon-free thumbnails and a one-line outcome each, not bare links.

Do
- Use first names exactly as NMBOC posted; offer a remove-me note in the handoff; keep dates real.
- Static post pages (HTML), not an Instagram embed.
Don't
- No embeds of Instagram/Facebook scripts (privacy, CSP, weight); no staff photos or last names; no minors; no filler posts.

Rejected: Social wall widget (third-party script); blog with comments (spam, moderation burden); "Employee of the month" (HR risk, invented).

## W6. Full-width 3D viewer and the Ivyland HQ model (score 4)

References
1. Nordic RT live viewer, https://nordic-rt.nourtin.com/ (viewed in Chrome; write-up https://discourse.threejs.org/t/nordic-rt-interactive-architectural-viewer-with-section-clay-inspection-three-js/97562 opened). No code licence stated, so copy no code. Borrow UX: canvas edge to edge with a floating icon toolbar top-left, a small dismissable intro card ("Click icons to explore", "Drag to rotate"), preset camera views (Front/Rear/Left/Right/Top), auto-orbit, a white "clay" mode, hotspot cards, neighbours placed around the subject for scale. Stack: three.js + vanilla JS + Vite.
2. three.js, https://github.com/mrdoob/three.js (opened). MIT, 120k stars, WebGL and WebGPU builds. Already the tour's engine; nothing new to adopt.
3. "Optimizing Three.js: 4 key techniques", https://dev.to/didof/optimizing-threejs-4-key-techniques-4lad (opened). Borrow: lazy-import the scene when it nears the viewport; `IntersectionObserver` calling `renderer.setAnimationLoop(null)` off-screen and the loop back on re-entry.
4. glTF-Transform, https://github.com/donmccurdy/glTF-Transform (opened). MIT, 2.1k stars; CLI `optimize`, Draco, Meshopt, WebP/KTX2 textures. Use at build time for per-project GLBs (item 17).
5. google/model-viewer, https://github.com/google/model-viewer (opened). Apache-2.0, 8.4k stars. Possible later wrapper for per-project GLBs (poster, lazy, AR). Its attribute docs did not load for the fetcher, so verify at modelviewer.dev before relying on it.
6. Google Geo guidelines, https://about.google/brand-resource-center/products-and-services/geo-guidelines/ (opened). The restrictions that affect item 14 (see section 0).
7. OpenStreetMap copyright, https://www.openstreetmap.org/copyright (opened) and ODbL summary, https://opendatacommons.org/licenses/odbl/summary/ (opened). OSM data may be used with "(c) OpenStreetMap contributors" and an ODbL pointer; derived databases must stay ODbL. The summary does not say how a stylised 3D model counts, so keep the OSM footprint (if used at all) as a loose reference and credit it.

Recommendation for Ivyland HQ (items 14-15): build a generic stylised massing by hand (simple box + canopy + parking apron + a few trees) from general public knowledge, labelled "Stylised view, not to scale". Do not trace Google Earth or Street View, and add no entrances, signage, door positions, cameras, fences or interior. Credit OSM only if its footprint was used.

Full-width page spec (item 16)
- Canvas `width: 100%` of the viewport (no centred max-width box), height `calc(100svh - header)` capped near 860 px; page text sits below on the normal measure. Toolbar floats top-left; building-type buttons become a compact segmented control ("Big box, Strip, Warehouse, Ivyland HQ"), keeping all models.
- Placeholder cards for per-project models (item 17): a grid of poster stills with a "3D model coming" tag and the project name; real model swaps in later via the same poster-to-canvas click.

Do
- Poster `<img>` first (LCP, no-WebGL, no-JS); canvas loads on click or when near view.
- Cap device pixel ratio (about 2), render on demand when idle; pause when off-screen or tab hidden.
- Keyboard: arrow keys orbit, +/- zoom, a "Reset view" button; text description under the canvas; auto-orbit needs a Pause button (over 5 s) and is off under reduced motion.
- Recolour with the active palette (existing `js/tour/theme.js`).
Don't
- No sound; no camera fly-throughs faster than a few seconds; no flashing light changes.
- No real client names or logos on 3D buildings (existing DECISIONS rule).

Rejected: Embedding Google Earth or Maps 3D (not permitted on web); photogrammetry of the real site (security and Hard rule); WebGPU-only path (support still uneven); copying Nordic RT code (no licence).

## W7. Search readiness (score 5, owner's highest priority)

References
1. Google crawlable links, https://developers.google.com/search/docs/crawling-indexing/links-crawlable (opened). Use `<a href>`; no `onclick`-only or `javascript:` links; descriptive anchor text; an image link's alt is its anchor text; every page you want indexed needs at least one link from another page.
2. Google image SEO, https://developers.google.com/search/docs/appearance/google-images (opened). Google does not index CSS background images; use `<img>` (with `srcset`/`<picture>` plus an `<img src>`); informative alt; descriptive filenames; image sitemap; image in structured data for Images eligibility.
3. Google LocalBusiness structured data, https://developers.google.com/search/docs/appearance/structured-data/local-business (opened). Required: `name`, `address`; recommended: `geo` (5+ decimals), `openingHoursSpecification`, `telephone`, `url`, `priceRange`, nested `department`; use the most specific subtype.
4. schema.org GeneralContractor, https://schema.org/GeneralContractor (opened). Path LocalBusiness > HomeAndConstructionBusiness > GeneralContractor. Useful fields: `areaServed`, `knowsAbout`, `hasOfferCatalog`, `hasCertification`, `legalName`, `geo`, `hasMap`.
5. Google Article structured data, https://developers.google.com/search/docs/appearance/structured-data/article (opened). No required fields; `headline`, `image` (50K+ pixels; 16x9, 4x3, 1x1), `datePublished`/`dateModified` with timezone, `author`.
6. Google Organization structured data, https://developers.google.com/search/docs/appearance/structured-data/organization (opened). Put it on Home or About only; `logo` at least 112x112, `sameAs`, `address`, `contactPoint`, `foundingDate`.
7. web.dev Optimize LCP (opened, see W3). The 3D stage and slideshows must not delay the LCP image.
8. Kit `research/search-ranking.md` (read): structured data is eligibility, not a ranking boost; canonical and one trailing-slash policy; sitemap plus real links; noindex on search-result pages; do not fake dates.

Structure to build (the "show up in more posts" item)
- One indexable URL per thing: `/projects/<slug>/` (brand + town + type, 2-3 real sentences, 2-4 photos with alt and descriptive filenames), `/brands/<slug>/`, `/news/<slug>/`, `/services/<slug>/`. Each has a unique `<title>` and meta description, one `<h1>`, a self-canonical, and breadcrumb links; all reachable by plain links from nav, index pages and footer.
- Home/About: `GeneralContractor` (subtype of LocalBusiness) + `Organization` (logo, sameAs: Instagram, Facebook, LinkedIn if real). Posts: `Article` (or BlogPosting). Breadcrumbs: `BreadcrumbList`. Facts must match the visible page and NMBOC's own public listing (address, phone, hours); cite no number you cannot source.
- `sitemap.xml` (+ optional image entries), `robots.txt`, a real 404, HTTPS, Search Console domain property at launch (kit).
- 3D and slideshows: poster `<img>` and text caption in the HTML, canvas as enhancement; hover-cycle images all present in the DOM as `<img>` (not JS-injected) so crawlers see them.

Do
- Generate JSON-LD from one data file so it cannot drift from the page text.
- Keep thin pages out: a project page needs real details; merge near-duplicates rather than spinning one per town/keyword.
Don't
- No markup for facts not on the page; no star ratings unless real and allowed; no hidden text; no CSS-only background hero as the only image; no `onclick` cards.
- Do not turn on indexing or JSON-LD on the private concept without the owner's say (see section 0, conflict 3).

Rejected: llms.txt or special AI markup (kit myth list); infinite-scroll news (Google needs paginated links); client-side-only routing for projects (crawl risk, per Google's JS-links note).

## Kit gaps (add to V:/BaseWebsiteTemplate later; kit not edited)

1. `patterns/theme-button-corner.md`: round fixed sun/moon toggle, mask-morph SVG, head inline script, above the mobile action bar, `aria-label` states the action.
2. `patterns/auto-motion.md` update: add Kind B hover-cycle, hover/focus-revealed controls with `(hover: none)` fallback, 6.5 s default, per-element pause deviation and why (WCAG 2.2.2 wording).
3. `patterns/logo-wall-and-brand-page.md`: plates that keep colour in dark mode, one component reused on Home and About, tile-to-page links, alt rules, trademark/endorsement caution.
4. `patterns/full-bleed-3d-stage.md`: poster-first, lazy, IntersectionObserver pause, DPR cap, keyboard orbit, no-WebGL fallback, reduced motion, toolbar and preset views.
5. `patterns/news-posts.md` + `components/post-card.md`: three tags, year-in-review shape, related posts x3, "Team" strip policy (first names only, ask first), no social embeds.
6. `research/fonts.md`: OFL-verified shortlist with axes (Archivo, Instrument Sans, IBM Plex, Geist, Barlow GX, Inter), pairing recipes and "compact scale" numbers; note Fontshare licences differ.
7. `research/menus.md` addition: #27 "flat text-column panel" (Vercel style) and "fewer top-level, no dropdown" (Turner style) with the APG/Radix timing numbers (200/300 ms).
8. `research/search-ranking.md` addition: contractor JSON-LD set (GeneralContractor, Organization, Article, BreadcrumbList, ImageObject), the CSS-background-image rule for slideshows, one-URL-per-project structure.
9. `research/security-and-quality.md` addition: Google Geo guidelines (no 3D reconstruction from Earth, no tracing Street View, no promotional Earth imagery) and OSM ODbL attribution/share-alike for map-derived models.
10. `standards/accessibility-and-motion.md`: clarify that the pause button may be revealed on hover/focus-within if always available on touch and keyboard; keep "always visible" as the default.
11. Add a "first-load flash" checklist item: server-rendered first slide, fixed aspect-ratio, theme script in head.

## Relevance scores by workstream

| Workstream | Score | Why |
|---|---|---|
| W1 type/compact | 5 | Owner named fonts and compactness; shortlist ready, needs a specimen test |
| W2 header/theme | 5 | Direct match for items 6-7; Vercel/APG give a concrete clean pattern |
| W3 images | 5 | Items 1-5; WCAG nuance and flash fix are the valuable parts |
| W4 brands | 4 | Patterns solid; trademark/endorsement risk needs the owner's call |
| W5 pages/news | 3 | Few strong B2B examples opened; mostly spec from NMBOC's own post mix |
| W6 3D | 4 | One strong live UX reference; the Google ToS finding changes the HQ method |
| W7 search | 5 | Highest priority; all Google docs opened; concept noindex conflict to resolve |
