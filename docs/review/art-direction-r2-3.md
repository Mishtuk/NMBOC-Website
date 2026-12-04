# Art direction, refine round 2, review 3 (Loop 15, round 2 close-out)

Review only, nothing fixed. Bar: 5.0, flagship tier. Shots: `.work/shots/ad3r2/` (scratch driver on `demo/tools/qa/cdp.mjs`,
same recipe as `shots.mjs` plus job, state, brand and news pages, a 1600 mode and a first-view shot `*-fv.jpg`):
16 pages x 1280-light, 390-light (true 390), 1280-dark, 390-dark, 1600-light; palettes `terracotta/` (Home, Tour,
Projects, Request service at 1280-light + 390-dark) and `spruce/` (Home, Tour, About, Careers at 1280-dark + 390-light);
open Services drop-down `dd-1280.jpg` and phone menu `menu-390.jpg`. Chunk scale 0.4 (1280), 0.55 (390), 0.32 (1600);
y below is page y in CSS px.

Floor (probe, 96 loads): no horizontal scroll at 390/1280/1600; console clean on every load; no h1-h3 starting with
"The"; one target under 44 px on every page (footer "News" 41-43 x 48) and the crumb "Home" on job/state/brand/news
(33 x 48), see S6.

## Scores

| Lens | Score | Why |
|---|---|---|
| Look | 4.6 | Core pages hold the r1 level in all palettes (light, dark, terracotta, spruce recolour cleanly; dark is near-black, no purple). Coloured logo wall, HQ model and the 3-up cards read premium. Held back by the new generated pages (job page bands with one 230 px photo, text-only News) and the tiled-logo leadership stand-ins. |
| Design | 4.5 | Header now refined (drop-down is a clean 2x2 panel, button pair even, phone menu ordered). Compactness (item 9) achieved on service pages; not on job pages and News. Tour page edges no longer line up with the header at 1600. One photo leads three slots. |
| Code quality (as seen) | 4.8 | Tokens only, palettes via one attribute, reduced-motion paths, nobr labels, no console noise, CSS comments trace each rule to its review item. |
| Function | 4.8 | Theme FAB sits in the phone action bar's last slot and bottom-right on desktop; filters, drop-down, menu dialog, 3D building switch all work; Projects "Completed" merged away (item 22). |
| **Overall** | **4.6** | Down from 5.0 only because round 2 added page types (job, state, brand, news) that are a step below the hand-built pages; no Blockers. Seven Shoulds below bring it back to 4.9+. |

Owner items spot-checked: 1 (counters gone, Pause only on the 3D stage), 6 (one round sun/moon button), 7 (header and
drop-down cleaner), 11/13 (same coloured wall on Home and About), 15 (Home first view at 1280/1600 = Ivyland HQ; at 390
see S1), 16 (Tour spans the screen at 1600), 17 (Project models grid), 19 ("Retail we serve" in display type), 20
(Careers opens on a photo), 21 (need cards with photos), 22, 24 (News page + Home news row). All present.

## Findings

No Blockers.

### Should

| # | Page | Shot · y | What is wrong | Exact fix |
|---|---|---|---|---|
| S1 | Home 390 (light + dark) | home-390-light-fv · y 640-800 | The 3D is the centrepiece, but the only part of the stage in the first phone screen is the phase strip plus empty sky; Ivyland HQ starts ~y 850 (item 15: first view = HQ). | (a) `demo/src/pages/index.html:19` `.looking` is repeated by the action bar's "Apply" at <640: site.css `@media (max-width: 639px) { .hero .looking { display: none; } }` (~50 px back). (b) `demo/public/js/tour/stage.js:19` `NARROW.fitTilt: 0.15` -> `0.3` so roof and trees fill the top of the 4:5 frame. Re-shoot Home 390 for all 4 buildings; tune the knob only. |
| S2 | Job pages (all 13+) | job-1280-light-0 · y 500-1250; job-390-light-0 | Each phase is its own full-width band (alternating tint) holding 1-2 photos at 25 % width, so ~75 % of each band is empty and a 3-photo job runs 3,200 px. Headings "Tour a store like HomeGoods, Brick, NJ in 3D" / "More work like HomeGoods, Brick, NJ" read as keyword strings. | `demo/tools/seo-pages.mjs:155-162`: render ONE `<section class="sec" aria-labelledby="sp-photos">` with `<h2 id="sp-photos">Job photos</h2>` and, per phase, `<h3 class="label">${phaseWord}</h3><ul class="sp-grid">...</ul>` inside it (no per-phase section/tint). Line 177: `<h2 id="sp-3d">See this kind of store in 3D</h2>`; line 184: `<h2 id="sp-more">More retail work</h2>` (the job name is already in h1, title and crumbs). Then in seo-pages.css add `.sp-grid + h3 { margin-top: var(--s-4); }`. |
| S3 | Tour, 1600 | tour-1600-light-0 · x 40 vs 192 | Tour head (h1, lede, building switch) starts at the gutter (x 40) while header, footer and every section below start at the 76rem wrap (x 192): the page has two left edges. | `demo/src/pages/tour.html:10`: `class="head-tour tour-wide sig"` -> `class="wrap head-tour sig"`. Only `.tour-layout.tour-wide` (the stage + panel) stays full width, which is what item 16 asked for. Check the building switch still sits right of the lede at >=1100. |
| S4 | About (all widths, all palettes) | about-1280-light-0 · y 1150-2150; about-1280-dark-0 | Leadership stand-ins tile the NMBOC mark edge-to-edge (`mask ... space`), so eight frames read as watermark wallpaper behind the initials. Busy, and cheap next to the clean logo wall below. | `demo/public/css/site.css:1136` `.tm-mark`: replace the mask shorthand with `center top var(--s-3) / 2.5rem auto no-repeat` (both `-webkit-mask` and `mask`) and `opacity: .3`: one small mark at the top, the initials carry the tile. Optional compactness: same file 1135 `.tm-frame { aspect-ratio: 1; }` at >=820. |
| S5 | Home 1280 + 1600 | home-1280-light-2 · y 4470-4900 | Two of three news cards show a grey NMBOC-logo plate as their image: reads as missing photos, the Paramount "placeholder" feel the owner flagged. Phones already hide it. | `demo/public/css/site.css:1092`: drop the `@media (max-width: 819px)` wrapper so `.nc-media:has(.nc-ph) { display: none; }` applies at all widths; add `.news-cards { align-items: start; }` (site.css:1088). Text-only posts become clean text cards; photo posts keep their photo. |
| S6 | Every page (footer), job/state/brand/news (crumbs) | probe `*.txt` | Footer "News" link is 41-43 x 48 and crumb "Home" 33 x 48, under the kit's 44 px floor (only width fails). | `demo/public/css/site.css:302` `.flist a, .foot address a { ... min-width: var(--tap); }`; `demo/public/css/seo-pages.css:10` `.crumbs a { ... min-width: var(--tap); }` (W1-review-3 leftover 2). |
| S7 | Home + Careers | home-1280-light-2 · y 5100; home-1280-light-3 · y 5260; careers-1280-light-0 | The same `team-field-measure` photo (hard hat, yellow shirt) opens Home's career teaser, Home's "Looking for work" card 1,000 px lower, and the Careers head. A visitor sees one person three times. | `demo/src/pages/index.html:142`: move `team-field-measure` to last (`build-shelving-install,...,team-field-measure`); `index.html:117`: start on `build-slatwall`. Careers head (careers.html:11) keeps it first. |

### Nice

| # | Page | Shot · y | What is wrong | Exact fix |
|---|---|---|---|---|
| N1 | News (1280 7,981 px; 390 13,758 px) | news-1280-light-0 | Item 9 compactness: ~50 rows at 78 px each; text only. | `demo/public/css/seo-pages.css:38` `.sp-news li { padding-block: var(--s-2); }` (~800 px saved). Thumbnails for project posts can follow when the bank allows. |
| N2 | Tour, 1280+ | tour-1280-light-1 · y 2100-2800 | 12 anchor-store model placeholders in 4 columns = 3 rows of near-identical drawings (~700 px). | `demo/public/css/tour.css:216`: `@media (min-width: 1200px) { .models-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); } }` (2 rows). Label "Bridgeville, PA, job 2" -> use the brand ("HomeGoods, Bridgeville, PA") from jobs.json. |
| N3 | Home + About logo wall, 1280+ | home-1280-light-2 · y 4000; about-1280-light-1 | 27 logos in 6 columns leave a centred orphan row of 3 (r1-2 S8c, still open). | site.css logo grid at >=1100: `grid-template-columns: repeat(9, minmax(0, 1fr))` (3 full rows). |
| N4 | Phone menu, header nav | menu-390.jpg | News (the item-18/24 page) is only reachable from the footer and Home. | `demo/src/partials/header.html:41`: add `<li><a href="/news.html">News</a></li>` after Careers in the menu dialog (desktop nav can stay as is). |
| N5 | Footer, all pages | e404-1280-light-0 · y 500-1200 | "Pages" column is a 12-link list, making the footer taller than the 404 content above it. | site.css: `@media (min-width: 1100px) { .foot nav[aria-label="Footer: pages"] .flist { columns: 2; column-gap: var(--s-4); } }`. |

## Carried from close-out (not re-scored)
Header logo's small line illegible at 52-60 px (asset decision, owner); Home phase strip at 200 % text; W6 Nice 1-4
(390 HQ trees at frame edge, corner brackets over band, real-GPU timing, no-WebGL Tour photo size).

## Not findings (checked)
Drop-down panel (2x2, descriptions, active dot) and button pair are clean; menu dialog ordered with services grouped.
Theme FAB never covers a control (phone: last slot of the action bar). Terracotta and spruce recolour model, buttons,
filters and bands; spruce-dark tour reads. Service-page heads differ on purpose (split photo / photo hero / call panel)
and each keeps a photo in the first screen. Brand page (logo tile + visit link + photo grid) and state page are compact
and on-system. Projects filters now All / Build-outs / Ground-up / Maintenance (no duplicate "Completed").
