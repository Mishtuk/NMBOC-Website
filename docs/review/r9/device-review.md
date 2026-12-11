# Device review, round 9: laptops and phones

Reviewer: device reviewer (read-only on source). Build tested: the frozen copy of the last commit at
`http://127.0.0.1:4322` only. Tool: headless Chrome through `demo/tools/qa/cdp.mjs`, one instance at a time.
Scripts: `.work/r9/device/`. Raw numbers: `.work/r9/device/out/*.json`. Shots: `.work/shots/r9-device/`.

## Scope

| Profile | Viewport | Scale | Touch | What was run |
|---|---|---|---|---|
| Laptop A | 1366 x 768 | 1 | no | First screen of all 19 pages (+4 dark); full page of the six key pages; Home scroll light and dark; Services drop-down, Colors, theme, Projects filters and viewer, brand dialog, Careers filter and form errors, Request service form (empty, bad values, good); Tour (buildings, phases, zoom, drag, Walk, dark); WebGL off |
| Laptop B | 1536 x 864 | 1.25 (a 1920 x 1080 panel at 125%) | no | First screen and full page of all 19 pages (+4 dark); Home scroll; Services drop-down; image sharpness |
| Phone A | 390 x 844 | 3 | yes | Everything in Laptop A, plus menu, Request a bid (all 5 steps), hotspots at phase 7, reduced motion, 4x CPU + slow 4G, WebGL off, image sharpness |
| Phone B | 360 x 800 | 3 | yes | First screen and full page of all 19 pages (+4 dark); Home scroll; menu; Request service form; Tour |
| Landscape | 844 x 390 | 3 | yes | First screen of all 19 pages (+4 dark); Home scroll; menu; Request service form; Tour |

Extra first screens only: 1366 x 633 (what a laptop shows with the browser's own bars) and 390 x 664 (a phone
with the browser bars showing).

Skipped on the owner's instruction to use less Chrome: 1280 x 720, 1440 x 900 (one early run exists and agrees
with the two laptops above), 125% zoom at 1093 wide, 375 x 667, 412 x 915, 430 x 932, the 768 tablet. Full pages
and interactions were limited to Home, Tour, Projects, Request service, Careers and one job page
(`/projects/ross-sunnyside-ny.html`). Request a bid was walked on Phone A only.

Limits of this review, so nobody reads more into it than is there:

- This is Chrome emulating devices, not real phones. Safari on an iPhone was not tested.
- 3D ran on SwiftShader (software). It proves the 3D starts and responds. Frame time and "seconds until 3D" on it are not real.
- The helper hides scrollbars. A Windows laptop with classic 15 px scrollbars was not tested (`.bleed` is `100vw` under `body { overflow-x: clip }`, so about 7 px a side could be clipped there).
- The Google map on About was blocked (no outside requests), so the map was not checked.
- Full-page captures repeat sticky parts and can show grey boxes for lazy photos. Every grey box was re-checked in a normal viewport shot: the photos load (`complete = true`).
- D4 for short windows is arithmetic from measured sizes, not a shot.

## 1. Verdict

**Laptops.** Sound, with one broken corner. On 1366 x 768 and on 1536 x 864 at 125% every page fits the width,
nothing overlaps, the Home hero pins and steps cleanly in light and dark, and menus, filters, the photo viewer,
Colors and both forms behave. Three things would bother a picky visitor: the Tour page with WebGL turned off
is unreadable on a laptop (D1), Careers shows no way to apply on its first screen (D2), and the two pages with a
big head photo push their headline and buttons to the very bottom of a 768-high screen (D3). The Services
drop-down is 631 px tall and will run off the bottom of a normal laptop browser window (D4).

**Phones.** Good. At 390 and 360 wide there is no sideways scroll on any page, no control is hidden under the
bottom bar, the menu, Colors, viewer, filters and all three forms work by touch, and under a slow phone
connection every page shows its main content in 2.0 to 3.7 s with no layout shift. Problems are small and
visible: slideshow arrows sit on top of the tiny service photos on Home (D5), one brand name breaks in the
middle of a word (D6), the menu's Close button scrolls away (D7), and news photos are soft (D8). Landscape works
but was clearly not designed for: on Tour the model is taller than the screen (D9).

| Device | Pages checked | Blocker | Should | Nice | Worst page |
|---|---|---|---|---|---|
| Laptop 1366 x 768 | 19 first screens, 6 full, interactions on 5 | 1 (D1) | 5 (D2 D3 D4 D8 D10) | 5 (D11 to D15) | Tour with WebGL off; then Careers |
| Laptop 1536 x 864 at 125% | 19 first screens, 19 full, Services menu | 1 (D1, same rules, not re-run) | 5 | 5 | Careers |
| Phone 390 x 844 | 19 first screens, 19 full, all interactions | 0 | 4 (D5 D6 D7 D8) | 8 (D14 D15 D17 D18 D21 D22 D24 D25) | Home |
| Phone 360 x 800 | 19 first screens, 19 full, menu, service form, Tour | 0 | 4 (D5 D6 D7 D8) | 7 (D14 D15 D16 D18 D20 D21 D25) | Home |
| Phone landscape 844 x 390 | 19 first screens, Home scroll, menu, service form, Tour | 0 | 3 (D5 D7 D9) | 3 (D14 D19 D23) | Tour |

Totals: laptops 1 Blocker, 5 Should, 5 Nice. Phones (with landscape) 0 Blocker, 5 Should, 12 Nice.
D26 lists items other reviews already hold that were seen again on devices; they are not counted here.

## 2. Findings

Shot names are under `.work/shots/r9-device/`. CSS line numbers are from the frozen snapshot
(`.work/r9-snap/demo/public/css/`); the live tree may have moved by a few lines. Track is the r8 file-ownership
track (ruling section 7). "new" means not in `critique-pages.md`, `scan.md` or the r8 G list.

| ID | Device | Page | What is wrong | Evidence | Likely cause | Fix | Sev | Size | Track | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| D1 | Laptop 1366 (1536 uses the same rules) | Tour, WebGL off | The photo fallback appears but cannot be read. The photo is 99 px wide, the phase text wraps one or two words a line in that 99 px column, the stepper labels are cut inside words ("Structu re and", "Openin g day") and the middle of the page is empty. On phones the same fallback is fine. | `L1366/nogl/tour-stage.jpg`, sheet `no-webgl-L1366.jpg` | `tour.css:503-504`: at 1280 and up `[data-tour-root].tour` is a two-column grid (`minmax(0,1fr) auto`). In fallback mode `.tour-nogl` and `.tour-fallback` become plain grid children and land in the narrow `auto` column; the stepper keeps its over-the-canvas position with no canvas under it. | In `tour.css`, for `[data-tour-mode="fallback"]` at 1100 and up: root `grid-template-columns: minmax(0,1fr)`; `.tour-nogl, .tour-fallback { grid-column: 1 / -1; max-width: 44rem }`; `.tour-band { position: static; width: auto }`. Add a 1366-wide WebGL-off shot to `tools/qa`. | Blocker (only for browsers with WebGL off) | S | C | new |
| D2 | Laptop 1366, 1536 | Careers | No way to apply on the first screen: photo, title card and four facts only. Laptops have no bottom bar and the header buttons are bid and service. First "Apply" (role row) is at about y 1,000; "Apply now" is at y 4,308 (1366) and 4,388 (1536). At 1366 x 768 the facts row is also cut by the fold. | `sheets/first-L1366-1.jpg`, `first-L1536-1.jpg`, `full-L1366-careers-light-1.jpg` | `careers.html` head card has no action; photo frame has inline `--ratio:21/9` (585 px high at 1366). | Add one primary button "Apply now" (to `#apply`) and a text link "See open roles" inside the head card; apply the D3 height cap to this frame. | Should | S | D | new (P-careers-4 is a different button pair) |
| D3 | Laptop 1366 x 768 | Ground-up retail, Careers | Head photo fills the screen: on Ground-up the photo runs to y 500, the headline sits at 503 to 613 and the buttons at 702 to 750, 18 px above the fold. In a real 633 px window only the photo and half the headline show. | `sheets/first-L1366-1.jpg`, `first-L1366-real-window-633.jpg` | `site.css:423` `.photo-band .frame { --ratio: 3 / 1 }` at 820 and up, no height cap; Careers overrides to 21/9. | Add `@media (min-width: 820px) and (max-height: 820px) { .photo-band .frame { max-height: max(14rem, calc(100svh - 26rem)); } }` (image is already `object-fit: cover`). | Should | S | A | new (P-gu-2 is about the later photo band) |
| D4 | Laptops in a normal browser window | Header, all pages | Services drop-down is 640 x 631 px and ends at y 732. It fits a bare 768 screen by 36 px. With browser bars (about 633 to 660 px of page) the last row, "View all services" and "Request a bid", falls off the bottom, and it cannot be scrolled to because the panel hangs from the sticky header. | `out/ix-L1366-menu_colors_projects_wall_careers_service.json` (`svc-panel` rect 203,101,640,631), `L1366/ix/menu-1-services.jpg` | `site.css:211` `.svc-panel` has no `max-height`; four photo tiles at 4:3. | `.svc-panel { max-height: calc(100dvh - var(--hdr, 6rem) - 1rem); overflow-y: auto; }` and under `(max-height: 720px)` set the tile photos to `aspect-ratio: 16 / 9`. | Should | S | A | new |
| D5 | Phones, landscape | Home, "Three ways we work with you" | Each service photo is a 79 x 59 px thumbnail with a 48 px slideshow arrow on top that hides most of it. In landscape all three slideshow buttons cover the whole thumbnail. | `P390/home-scroll/light-after.jpg`, sheets `home-scroll-P390-light.jpg`, `home-scroll-PL844-landscape.jpg` | `site.css:725-734`: `.slides-ctl` is hidden until hover only under `(hover: hover)`; on touch it always shows, at a fixed 48 px, whatever the photo size. | `#services .slides-ctl { display: none; }` under `(max-width: 819px), (hover: none)`: the row's link is the action, and the photo can stay a still or keep fading on its own. | Should | S | A (rule) or B (markup) | new |
| D6 | Phones | Home, brand wall | The text tile "Metro Commercial" breaks inside the word: "Commercia / l". A client's name looks misspelt. | `sheets/full-P390-home-light-2.jpg`, `full-P360-home-light-1.jpg` | `site.css:394` `.logo-name { overflow-wrap: anywhere }` in a tile with 1rem side padding (text box about 82 px). | `.logo-name { overflow-wrap: break-word; }` and `.logo-btn:has(.logo-name) { padding-inline: .375rem; font-size: .8125rem; }` so the 10-letter word fits on one line at 360. | Should | S | A | new |
| D7 | Phones, landscape | Menu | Close scrolls out of view. With Services open the menu is 916 px in an 844 (or 800) px screen; in landscape it is 676 px in 390 px before anything is opened. There is no Esc key on a phone, so the visitor has to scroll back up to leave. | `out/ix-P360.log` ("CLOSE OFF SCREEN 237,-108"), `ix-PL844.log` ("600,-518"), sheet `ix-PL844-landscape-menu-service.jpg` | `site.css:245` `.menu-top` is not sticky inside `.menu-dialog { overflow-y: auto }` (`site.css:242`). | `.menu-top { position: sticky; top: 0; z-index: 1; background: var(--surface); }` | Should | S | A | new |
| D8 | Phones and laptops | News, Home news reel | Tall 9:16 cards crop wide or square photos, so the browser picks a file far too small. Phone (scale 3): Home reel 5 of 8 cards soft, up to 2.8x enlarged; News 33 of 55 soft, 12 of them over 2x, worst a 152 x 151 px file in a 173 x 308 box (6.1x). Laptop 125%: Home reel 5 of 8 (up to 2.1x), News 28 of 55. | `out/img-P390.json`, `out/img-L1536.json` | `sizes` describes the card width only (`tools/fill-photos.mjs:418`, `tools/seo-pages.mjs:431`: `… 50vw`; Home reel `78vw`). With `object-fit: cover` in a 9:16 box a 16:9 photo needs about 3.2 times that width. | In `renderReels`, multiply the `sizes` width by `max(1, (16/9) × photo ratio)` per photo (ratio is known at build time). For sources under 480 px (the 152 px one) run the existing Real-ESRGAN upscale or show them at their own ratio on a plain ground. | Should | M | E (generator), B (Home reel) | new |
| D9 | Phone landscape | Tour | The 3D stage is 844 x 528 px in a 390 px high screen. The first screen shows 21% of the model; the model and its toolbar can never be on screen together; the Walk pad is partly off screen. | `out/tour-PL844.log`, sheet `tour-PL844-landscape.jpg` | `tour.css:54-56` stage height comes from `aspect-ratio` only; no cap for short screens. | `@media (orientation: landscape) and (max-height: 34em) { .tour-page .tour-stage, .tour-page .tour-loading { aspect-ratio: auto; height: calc(100svh - 4.5rem); } }` and keep the tools overlaid on the stage as at 1100 and up. | Should | S | C | new |
| D10 | Laptop 1366 x 768 | Request a bid | No form field on the first screen; "Next" is at y 1,005. | `sheets/first-L1366-2.jpg` | Four pieces of chrome above the first question. | As P-rab-1. | Should | S | D | known: P-rab-1 (device evidence added) |
| D11 | Laptop 1366 x 768 | Tour | Tight: model and toolbar just fit; the Play / Previous / Next row and the panel text sit on the fold. In a 633 px window the toolbar is out of sight. | `L1366/tour/00-top.jpg`, `first-L1366-real-window-633.jpg` | Stage height `--stage-h` plus 154 px of head above it. | Under `(max-height: 720px)` at 1100 and up, drop the head to one line (title and lede side by side already) and set `--stage-h: calc(100svh - 15rem)`. | Nice | S | C | new |
| D12 | Laptops (mouse) | Tour, Project models | "Anchor store" is a sideways row of 12 cards with about 4.3 in view, the last one cut, no arrows. A mouse user needs Shift + wheel or a thin scrollbar. | `L1366/tour/10-models.jpg` | `tour.css:339` flex row with `overflow-x: auto`. | As P-tour-2 (fewer, different cards); if the row stays, add Previous / Next buttons at 1100 and up. | Nice | S | C | known: P-tour-2 (add) |
| D13 | Laptop 125% | Projects, job page | Lead photos slightly soft: Projects lead tile 960 x 545 file in a 600 x 600 box (1.38x); job page lead 480 x 640 in 600 x 481 (1.56x). | `out/img-L1536.json` | Same cause as D8 (cover crop, width-only `sizes`). | Same fix as D8 for `.frame` leads. | Nice | S | E | new |
| D14 | Phones; chips on all devices | Home, Projects, Tour | Targets under 48 px wide: Home news dots 45 x 48 at 390 and 41 x 48 at 360 (8 of them); Projects state chips NJ 42, PA 44, NY 46 wide; Tour "Covered by" links 132 x 44 and 134 x 44 on laptops. | `out/static-*.json` (`tiny`) | `site.css:1182` `.reels-dots button { flex: 0 1 48px; min-width: 0 }`; `site.css:919` `.chip` has no `min-width`. | `.chip { min-width: var(--tap); }`. Dots: 8 x 48 = 384 px cannot fit 328 px, so under 420 px show Previous / Next (48 px) with "3 of 8" instead of dots. Links: `min-height: var(--tap)`. | Nice | S | A | new (links: known S19) |
| D15 | All | Tour | Text under 14 px: "3D model" tag 12 px (3 of them); hotspot numbers 12.8 px. Everything else on the six pages is 14 px or more. | `out/static-*.json` (`smallText`), `out/hot-P390.json` | `tour.css:573` `.model-tag`; `tour.css:85-88` `.tour-hot-dot { font-size: .8rem }`. | Both to `.875rem`. | Nice | S | C | new |
| D16 | Phone 360 x 800; 390 with browser bars | Home | At 360 x 800 the 911 line is half under the bottom bar on the first screen. At 390 x 664 the drawing strip and the lede are below the fold (both buttons stay in view). | `sheets/first-P360-1.jpg`, `first-P390-safari-bars-664.jpg` | Panel is 754 px at 360 against 678 px free. | Under `(max-height: 820px)` on phones, cut the drawing strip height by about 60 px so the 911 line clears the bar. r8 "do not touch" #12 covers 390 x 844, which is fine. | Nice | S | B | new |
| D17 | Phone 390 | Home | Eyebrow wraps and leaves "25 years" alone on a second line. | `P390/home-scroll/light-back-top.jpg` | `index.html` eyebrow: only "Ivyland, PA" is in `.nobr`. | Put "Ivyland, PA · 25 years" in one `.nobr`, so the break falls after "national brands". | Nice | S | B | new |
| D18 | Phones | Tour, Walk | The hint under the model says "Use the arrow keys or W A S D to move." A phone has neither; the on-screen pad is the control. | `P390/tour/09-walk-forward.jpg` | One hint string for all pointers. | On `(pointer: coarse)` show "Use the arrows on the picture to move." | Nice | S | C | new |
| D19 | Phone landscape | Home | First screen is the drawing and the stepper with Previous / Next: no headline and no button (headline at y 468, "Request service" at y 561). After scrolling there is no header and no bottom bar, so no call or request control stays in reach. | sheet `home-scroll-PL844-landscape.jpg` | `site.css:287` header is static under 34em high (by design); the action bar ends at 819 px wide; the short-screen hero puts the stage first. | In the short-screen hero put the text panel before the stage; show the action bar under `(max-height: 34em) and (pointer: coarse)` as well. | Nice | S | B, A | new |
| D20 | Phone 360 | State, brand and job pages | Related-job cards drop to one a row at 360 (two a row at 390), so the New Jersey page is 5,598 px against 4,371 px. | `sheets/full-P360-state-light-1.jpg`, `out/static-P360.json` | `seo-pages.css:17` `minmax(min(10rem, 100%), 1fr)`: two 160 px columns plus the gap need a little over 328 px. | `minmax(min(9.5rem, 100%), 1fr)`. Large text still falls to one column. | Nice | S | E | new |
| D21 | Phones, reduced motion | Home | With "reduce motion" on, the drawing and the stepper come first and the headline starts at y 563 of 844; lede and 911 line are below the fold. It works (Next phase changes picture and text, nothing moves by itself). | `P390/reduce/home-first.jpg`, `out/hot-P390.json` | Reduced-motion layout orders the stage before the panel. | Order the panel first, as in the normal layout. | Nice | S | B | new |
| D22 | Phones | Photo viewer | A wide photo is small with empty bands above and below, and the related strip is far from it. | sheet `ix-P390-2-projects-brand.jpg` | `.pv-img` is contained in a full-height stage. | On phones size the stage to the photo (`aspect-ratio` from the image, `max-height: 60svh`) so caption and strip sit right under it. | Nice | S | A | new |
| D23 | Phone landscape | Request service | Two columns at 844 wide squeeze the fields: "(required)" wraps under the label and the ZIP error takes three lines. | sheet `ix-PL844-landscape-menu-service.jpg` | The side column starts at 820 px. | Start the side column at 960 px. | Nice | S | A | new |
| D24 | Phone, slow (4x CPU) | Home, Tour | While 3D starts the page is busy: Home 2.4 s blocked in total, longest single block 1.7 s; Tour 3.3 s and 2.7 s. Taps in that window answer late. Measured on software 3D, so treat as a prompt to check on a real mid-range phone, not as a number. | `out/perf-P390.json` | 3D start-up on the main thread. | Check on a real phone first. If it holds, start 3D on first scroll or tap, or split start-up across frames. | Nice | M | B, C | new |
| D25 | Phones | Tour | First screen: the model starts at y 505 (390 x 844) or y 404 (360 x 800); with browser bars only sky shows. Scrolled so the picker sits under the header, picker, stepper, model and tools need 690 px of the 722 px free at 390 x 844: it fits, just. | `sheets/first-P390-1.jpg`, `out/tour-P390.json`, `tour-P360.log` | Title, lede and picker above the stage. | As r8 G13. | Nice | S | C | known: r8 G13 |
| D26 | Phones, laptops | several | Seen again on devices, nothing to add: Facility maintenance jump links wrap (G16); "2023–26" breaks at 390 and 360 (P-where-1); lone "›" in the news breadcrumb, also in landscape (P-newsitem-4); "Before and after" heading (P-newsitem-1); brand page's only button leaves the site (P-brand-1); 404 link pile (P-404-1/2); "Placeholder photos" and "Owner to fill" on Careers (G17, P-careers-1); Projects first screen is all filters on phones (G15); Home is 12,402 px at 390, about 14.7 screens, with a footer near 1,800 px (X7) and a light strip under it (X10); Home shift 0.04 at 390 (S11). | first-screen and full-page sheets | as filed | as filed | as filed | | | known |

## 3. Measured numbers

| Check | Laptop 1366 x 768 | Laptop 1536 x 864 | Phone 390 x 844 | Phone 360 x 800 | Landscape 844 x 390 | Result |
|---|---|---|---|---|---|---|
| Page wider than screen (19 pages + 4 dark) | 0 | 0 | 0 | 0 | 0 | Pass |
| Elements wider than the screen outside scrollers | 0 | 0 | 0 | 0 | 0 | Pass (only the hidden "Skip the build" link sits off-screen, by design) |
| Console errors / failed requests | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | Pass |
| Requests to other hosts | 2 (Google map on About, blocked) | 2 | 2 | 2 | 2 | Map not tested |
| Text under 14 px | Tour tag 12 px x3 | same | same, hotspot numbers 12.8 px | same | same | D15 |
| Targets under 48 px | 3 chips, 2 links (44 high) | same | 8 dots (45 wide), 3 chips | 8 dots (41 wide), 3 chips | 3 chips | D14 |
| Controls covered by a fixed bar | 0 | 0 | 0 | 0 | 0 | Pass |
| Fixed bars while scrolling | header 65 px = 8.5% | 65 px = 7.5% | header 65 + bar 57 = 122 px = 14.5% | 122 px = 15.3% | none (header not sticky, no bar) | Fine; D19 for landscape |
| Broken or stretched images | 0 | 0 | 0 | 0 | 0 | Pass |
| Soft photos (shown over 1.3x their file) | not run | Home 5 of 42, News 28 of 55, Projects 5 of 17, job 2 of 18, Tour 0, Careers 0 | Home 5 of 23, News 33 of 55, job 2 of 18, Tour 0, Projects 0, Careers 0 | not run | not run | D8, D13 |
| Layout shift, normal load | 0 on 16 pages; 404 0.013, build-outs 0.008, bid 0.007 | 0; build-outs 0.009, bid 0.008 | Home 0.040; rest 0 | 0 | 0 | Pass (Home 390 is S11) |
| Home page height | 10,584 px | 10,878 px | 12,402 px | 12,211 px | 7,812 px | X7 |
| Home hero while scrolling | stage pinned 1366 x 703 under the header, stepper at y 569, cards pass on the left; phases 1 to 7 reached | same at 1536 x 799 | stage pinned 390 x 334 under the header, stepper under it, text below, photo inset 132 x 99; phases 1 to 7 reached | same, stage 360 x 290 | stepped version: one card, Previous / Next | Pass |

Phone 390 x 844 under 4x CPU and slow 4G (150 ms, 1.6 Mbit down), the same throttle as `tools/qa/perf.mjs`:

| Page | Main content shown (LCP) | What it was | Layout shift | Blocked time | Weight | What shows while 3D loads |
|---|---|---|---|---|---|---|
| Home | 2.63 s | headline | 0 | 2.38 s (longest 1.66 s) | 1,845 KB, 53 requests | Headline, buttons and the line drawing from 2 s on; nothing jumps when 3D takes over |
| Tour | 3.71 s | still picture of the store | 0 | 3.28 s (longest 2.72 s) | 2,223 KB, 57 requests | Empty stage at 2 s, still picture from under 5 s with "Loading the 3D model", then 3D |
| Projects | 2.89 s | first photo | 0 | 0 | 996 KB | no 3D |
| Request service | 2.04 s | alert line | 0 | 0 | 383 KB | no 3D |
| Careers | 2.62 s | head photo | 0 | 0 | 1,412 KB | no 3D |
| Job page | 2.40 s | head photo | 0 | 0 | 1,334 KB | no 3D |

3D checks:

| Case | Home | Tour |
|---|---|---|
| WebGL on (SwiftShader) | 3D takes over on all five profiles, light and dark; scroll drives phases 1 to 7; hotspot dots at phase 7 | All four buildings, phases 1 to 7 by tap, zoom in / out / reset, drag to turn (`touch-action: pan-y`, so the page still scrolls), Walk with a 48 px pad, dark: all work on 1366, 390, 360 and landscape. Phase 7 on the phone: 5 dots, each 48 x 48, none closer than 48 px, tap opens a 358 x 217 card with a 48 px Close and a "Request service for this" button. Time to 3D is not real on this renderer. |
| WebGL off | Fallback is right on laptop and phone: a rendered still per phase swaps as you scroll, no errors | Phone: note plus photos per phase, fine. Laptop: broken layout, D1 |
| Reduced motion (phone) | 0 running animations; drawing with Previous / Next; Next phase changes picture and text; D21 on order | 3D shown, auto-rotate off, 0 running animations |

## 4. Looks right

- No sideways scroll on any of the 19 pages at 1366, 1536, 390, 360 or in landscape. No console errors, no failed requests.
- Home hero first screen at 1366 x 768 and 1536 x 864: headline, lede, both buttons, Apply link and the 911 line are all in view beside the drawing; at 390 x 844 headline and both buttons are in view. Light and dark.
- Home scroll on laptops and phones: the stage stays pinned, the stepper follows, cards never sit under the header or the bottom bar when read, and the next section arrives without a jump.
- Phone bottom bar: five cells, all 48 px or more, theme switch included; it never covers a control at the end of a page.
- Phone menu: opens full screen, Services expands in place, the three actions are reachable, focus returns to Menu on close.
- Colors panel: fits on the phone (358 x 631) and the laptop (544 x 575), palette and season apply at once, Close is 48 px.
- Projects filters: 17 of 148, then 2, then 0 with "No photos in this group yet" and a Clear control. Viewer opens full screen, Next works, Esc or Close returns focus to the tile.
- Brand dialog on Home (CAVA): fits on both, Close is 48 px high.
- Request service form on 1366, 390, 360 and landscape: empty submit lists 12 errors with 48 px links and moves focus to the list; bad values list 5; a good submit shows "Not sent: this is a concept site" with focus on that heading. Nothing leaves the browser.
- Request a bid on the phone: all five steps, errors per step, review, "Not sent" panel.
- Careers: filter 10 to 5 roles; empty submit lists 8 errors. On phones the bottom bar's Apply covers what D2 misses on laptops.
- Services drop-down on a full 768 screen: opens on click, stays with the header when scrolled, Esc closes.
- Tour by touch: building buttons 177 x 48, phase steps 55 x 64, tools 48 px; dragging turns the model and the page still scrolls.
- Slow phone: every page paints its main content within 3.7 s and nothing shifts.
- Dark first screens on Home, Tour, Projects and Request service on all five profiles.

## 5. Contact sheets

All in `.work/shots/r9-device/sheets/`.

| Sheet | What it shows |
|---|---|
| `first-L1366-1.jpg` to `-6.jpg` | First screens, 1366 x 768, all pages, then dark |
| `first-L1366-real-window-633.jpg` | First screens in a 1366 x 633 window (with browser bars) |
| `first-L1536-1.jpg` to `-6.jpg` | First screens, 1536 x 864 at 125% |
| `first-P390-1.jpg` to `-6.jpg` | First screens, 390 x 844 |
| `first-P390-safari-bars-664.jpg` | First screens at 390 x 664 (browser bars showing) |
| `first-P360-1.jpg` to `-6.jpg` | First screens, 360 x 800 |
| `first-PL844-1.jpg` to `-4.jpg` | First screens, landscape 844 x 390 |
| `full-L1366-{home,tour,proj,rs,careers,job}-light-1.jpg` | Full pages, 1366, as columns |
| `full-P390-{home,tour,proj,rs,careers}-light-{1,2}.jpg`, `full-P390-job-light-1.jpg`, `full-P390-state-light-1.jpg` | Full pages, 390 |
| `full-P360-{home,tour,proj,rs,careers,job,state}-light-1.jpg` | Full pages, 360 |
| `home-scroll-L1366-light.jpg`, `home-scroll-L1366-dark.jpg`, `home-scroll-L1536-light.jpg` | Home hero at 0, 25, 50, 75, 100% and just after, laptops |
| `home-scroll-P390-light.jpg`, `home-scroll-P390-dark.jpg`, `home-scroll-P360-light.jpg` | Same on phones, plus back at top |
| `home-scroll-P390-reduced-motion.jpg`, `reduced-motion-P390.jpg` | Home and Tour with reduced motion |
| `home-scroll-PL844-landscape.jpg` | Home in landscape |
| `ix-L1366-1-menu-colors-viewer.jpg`, `ix-L1366-2-forms.jpg` | Laptop: Services drop-down, Colors, theme, filters, viewer, brand dialog; Careers and service form errors |
| `ix-P390-1-menu-colors.jpg`, `ix-P390-2-projects-brand.jpg`, `ix-P390-3-forms.jpg`, `ix-P390-4-bid.jpg` | Phone 390: menu, Colors, filters, viewer, brand page, forms, bid steps |
| `ix-P360-menu-service.jpg`, `ix-PL844-landscape-menu-service.jpg` | Menu and service form at 360 and in landscape |
| `tour-L1366-1.jpg`, `tour-L1366-2.jpg` | Tour on the laptop: buildings, phases, zoom, drag, Walk, models, dark |
| `tour-P390.jpg`, `tour-P390-2.jpg`, `tour-P390-3-hotspots-and-reduced-next.jpg`, `tour-P360.jpg` | Tour on phones, hotspot dots and card at phase 7 |
| `tour-PL844-landscape.jpg` | Tour in landscape |
| `slow-P390-4xcpu-slow4g.jpg` | Home and Tour at 2, 5, 10 and 20 s on a slow phone |
| `no-webgl-P390.jpg`, `no-webgl-L1366.jpg` | WebGL off: Home and Tour fallbacks (D1 is the bottom row of the laptop sheet) |
