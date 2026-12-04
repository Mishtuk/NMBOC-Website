# W6 build 1: 3D (refine-2 section 8, owner items 14-17)

Branch `w6-3d-build-1` (worktree `.claude/worktrees/w6-3d`, from `1b1b321`). Tour-builder, Opus. Built against
refine-2 8.1-8.6 and jury calls 4 and 12.

## What was built
| Spec | Done |
|---|---|
| 8.1 Ivyland HQ | `js/tour/buildings/hq.js`: hall 64 x 40 x 8.5 with a 0.6 m parapet, front wing 30 x 10 x 5.5 on the left third (accent colour), one 0.9 m glass ribbon at 2.2 m round the wing (no mullions), 3 roof boxes 12 m apart, 70 x 26 lot with two rows of stall stripes at 2.8 m, a 140 x 110 lawn plinth with drawn edges (reads as an architect's massing model), 10 icosahedron trees on 1.6 m trunks in two rows 7 m apart. Whole root yawed 20 deg. No doors, docks, fences, signs, text, roads, neighbours or equipment layout. As built only: `tour.json` building `D` (`asBuilt`, `note`, empty phases/hotspots). Tour page: stepper and Previous/Next give way to the note line; `?building=D` opens it. 20 draw calls. |
| 8.2 Home first view | Home opens on D, azimuth 35 deg / elevation 24 deg, auto-rotate one turn per 60 s (none under reduced motion; Pause as before). The phases section shows Anchor store text; with HQ on stage no phase is checked, and any stepper press (or Previous/Next, or "See phase 7") loads Anchor at that phase (call 4). Poster before the model is now an HQ still (`media/model-hq{,-dark}-{480,960,1600}.webp`, light/dark by theme), so no photo comes before the model; the poster also stays as the no-WebGL view. |
| 8.3 Picker | 4 cells, order Ivyland HQ, Anchor, Strip center, Pad; 16 px outline glyphs (stroke 1.5, aria-hidden); 48 px tall, 0 .75rem padding, .875rem 600, nowrap; mono legend "Building"; full names as the radios' accessible names ("Anchor store", "Strip center store", "Pad building"); 2 x 2 under 640, one joined row from 640. |
| 8.4 Full width | `.tour-layout` and `.head-tour` leave `.wrap` (gutter only). >=1100: grid `1fr clamp(20rem, 24vw, 27rem)`, canvas `clamp(32rem, 100svh - 72px - 9rem, 56rem)`, panel sticky at 72px + s-3. 700-1099: 16:10 canvas, panel under it in 2 columns (text, photo). <700 unchanged. Seven phases and Project models stay in `.wrap`. |
| 8.5 Polish | `MeshStandardMaterial` (walls/roof/concrete .85/0, glass .15/.1, steel .45/.6); self-hosted `vendor/addons/environments/RoomEnvironment.js` (three r170) through PMREM, `environmentIntensity .35`; sun 32 deg / az 225 deg `#FFF4E5` 2.6; dark theme dusk `#C9D6EA` 0.9, hemi 1.2, glass emissive = `--tour-accent` at .35; shadow map 2048 at >=820, 1024 below; fog, flat sky and edges unchanged; budget: 60 back-to-back frames averaging over 20 ms drop to shadow map 1024 and pixel ratio 1 (once). Render-on-demand loop unchanged. |
| 8.6 Project models | Section "Project models" after Seven phases with the spec line. Grouped by store type: h3 "Anchor store 12 jobs", a card per job (line drawing of its type + town), one "Open the anchor store model" button per group; any card or the button sets the picker to that building and scrolls the stage into view (smooth only when motion is allowed), focus to the panel title. Line drawings `media/model-line-{a,b,c}-{480,960}.webp` are black lines on transparent (hidden lines removed), inverted in dark. |

## Deviations (for the reviewer)
- **Camera distance**: the spec's "bounding radius x 1.35" with the hall's ~54 m radius cropped the hall at 1280; framing radius is 88 m (centre moved toward the lot) so hall, wing, lot and both tree rows fit right of the headline panel. Phone fit width 38 m.
- **Project cards**: the spec's per-card chip, store-type line and button repeated the same words 12-13 times, which fails the kit's check-site ("same text repeated in a list") and "card fill" rules. So the store type, chip ("Model to come", once at list level) and the Open button are said once per group; each job still gets its own placeholder card (owner item 17). Two Bridgeville, PA jobs show as "Bridgeville, PA" and "Bridgeville, PA, job 2" until W5 names land (`job.name` wins when jobs.json gets one).
- **HQ panel on the Tour page**: kicker and numeral hidden, title "Ivyland HQ", no body text (the note sits under the stage, in the stepper's place, so it is not said twice). Copy of the note, "Project models" heading/line and "Model to come" still go to the writer (as refine-2 says).
- **Pre-existing bug fixed**: with no WebGL, `mountTour` threw (`setHint` used before its `const` line), so the fallback page had no tour API. Now a hoisted function; fallback verified on Home and Tour with `--disable-webgl`.

## Checks
- `node --test`: 93 pass, 0 fail.
- check-site (kit) on `/` and `/tour.html` (port 4331): **PASS, exit 0**.
- Shots (headless Chrome, swiftshader): Home 1280 light/dark, 390 light/dark (reduced and moving), Tour 1280 light (HQ), 900 dark (Anchor), 390 light (HQ + models), no-WebGL Home and Tour. Zero console errors. Under reduced motion: `autoRotate` false, Pause hidden, swaps instant.
- Draw calls (steady): HQ 20, Anchor 61, Pad 64.
- Not done: no real-GPU fps measurement (headless swiftshader only); the line/poster stills were shot with a scratch script (adapted from `tools/shoot-models.mjs`: tour-dev.html at 960 x 720, `tour.lineArt('#fff')`, sharp alpha); re-shoot if the models change.

## Files
`demo/public/js/tour/{buildings/hq.js,index.js,kit.js,stage.js,transition.js,ui.js}`, `demo/public/js/{home.js,tour-page.js}`,
`demo/public/css/tour.css` (new block at the end + poster switch), `demo/public/data/tour.json`, `demo/src/pages/{index,tour}.html`
(+ built `demo/public/{index,tour}.html`), `demo/public/js/vendor/addons/environments/RoomEnvironment.js`, 12 new WebP stills in `demo/public/media/`.

## Fix 1 (all 12 items of W6-review-1)
| # | Fix |
|---|---|
| 1 Owner | Staged build: `LEAVE .5`, `ENTER .55`, `LEAD .3`, `STEP .14`, stagger by the ranks that change (`stagger()`), whole entry capped at 1.6 s; swaps unchanged. Landed groups glow in `--tour-accent` (rise .15 s, ease-out 1.2 s, peak .55 light / .7 dark), edges to the accent at .8 for the same time; the glow is mixed into each group's own material (no clones, same draw calls). On-model label "Phase N · name" under the band (centred over the model, right of the headline panel on Home), shown at the change, faded 0.2 s after everything settles. Reduced motion: instant, no glow, label at once and gone after 4 s. Tests: `stagger()` order and 1.6 s cap, glow curve (one peak, never above .7). |
| 2 Owner | The one stepper is a band along the stage's top edge on Home, Tour and the service-page stills (`.tour-band`, legend visually hidden); Previous/Next (and Play all, See phase 7) stay under it. 7 cells of 48+ px, flush full-width under 700 px, names under the numbers when the stage is 620 px or wider (container query, 2 lines max). On Home from 1100 px the band starts right of the headline panel. Tour tools moved to bottom-left (card above them). The framing moves down by half the band (`stage.setInsets`, ResizeObserver). HQ on both pages: no step checked, caption "Ivyland HQ · as built. Pick a phase to see a store built." and a press opens the Anchor store at that phase. Home lede: "Pick a phase on the model above and read about it here." No glass blur (DESIGN 9 forbids it): a 90% surface instead. |
| 3 | HQ phone framing: `fitW 46` + `targetCompact`; measured over a 12-step turn at 390: hall inside the frame at every angle (max NDC .97), centre 54-61% of the area under the band. |
| 4 | Tour panel with HQ: note as body, mono label "See a store built", three full-width buttons (Anchor store, Strip center store, Pad building) that open that type. |
| 5 | Line stills re-shot framed to each store's drawn pieces with an 8% margin, 4 azimuths: `model-line-{a,b,c}-{1..4}-{480,960}.webp` (old single views removed). Cards cycle the 4 views. Under 640 the cards are horizontal (drawing 40%, town right, min-height 96). |
| 6 | `demo/tools/shoot-stills.mjs [posters|lines|all] [baseUrl]` committed; all posters and line stills in this round were made with it. |
| 7 | No WebGL: hint hidden; the band leaves the hidden stage and sits above Previous/Next as a plain row, still switching the phase photos. |
| 8 | HQ hall walls on `concrete` (mid tone), roof and parapet on `roof`. Posters re-shot. |
| 9 | HQ trees on a new `foliage` tone (ground 70% + #6f8a72 30%). |
| 10 | Plinth 120 x 96. |
| 11 | Anchor after a press on Home: the target pose is right (distance 138 at 1280, stage shift and its own config); the tight look in shots is the 0.8 s swap tween caught mid-way under swiftshader (about 5 fps). No change; check on a real GPU. |
| 12 | `text-wrap: pretty` on the Tour and Home panel text. |

Checks: `node --test` 95 pass; check-site `/` and `/tour.html` PASS (exit 0); shots Home 1280 light/dark (phase 3 -> 4 mid-change: label on, 25 groups glowing), Home 390 HQ, Tour 1280 HQ, Tour 390 no-WebGL, Retail build-outs 3D still (band, numbers only). Zero console errors. Not done: a real-GPU recording of a 2 -> 3 change (headless only here).

## Fix 2 (all items of W6-review-2)
| # | Fix |
|---|---|
| 1 Blocker | Daylight glow: new pieces tint toward `--tour-glow` (palette colour; default accent 55% + `#6fa8ff`, about `#4a7fc9`) at 0.9 x the glow curve, colour restored as it falls; dark theme keeps the additive accent emissive only. Probe (Tour, phase-3 groups at peak vs off, light): mean ΔE76 15.6 over the changed pixels (dark 11.3, unchanged). One rise, one fall; none under reduced motion. |
| 2 Blocker | Band focus: two-colour inner ring (`--surface` 2px + `--focus` 5px; on the selected cell `--accent-ink` 3px + `--accent` 5px). Checked by focusing the selected cell: ring drawn inside the accent fill. |
| 3 Should | No WebGL: Home lede becomes "Every store goes through the same seven phases. Pick a phase and read about it here."; the HQ caption hides while the band is a flat row (both pages). |
| 4 | Home 1100+: band top = `var(--s-4)`, level with the headline panel. |
| 5 | Card views step diagonally: `(i + floor(i / 4)) % 4`. |
| 6 | Pad line stills framed to its own pieces (building, lane, lot and its cars; context hidden) via `OWN.c` in `shoot-stills.mjs`; all line stills re-shot. |
| 7 | Label in one face (the mono "Phase N" read as a double space). |
| Service pages | Checked the 3D views on Commercial construction (1280: band with names, Structure and framing) and Facility maintenance (390 dark, phase 7 only: band hidden, hotspots). Found HQ offered in the service-page picker: a page locked to some phases now lists the three stores only. |

Checks: `node --test` 95 pass; check-site `/`, `/tour.html`, `/retail-build-outs.html` PASS (exit 0); zero console errors. Real-GPU timing still unverified.
