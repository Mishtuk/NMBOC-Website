# Round 9: 3D model review (defect list for the fix orders)

Review pass only. No file under `demo/` was changed, nothing was built, no server was started or stopped, git was not run.

## How this was checked

- 80 stills at 1280x800 through `tour-dev.html` (every phase of A, B, C from the default 3/4 front; rear and eye-level at
  phases 2, 4, 6; close-ups of van, door, tree, cars, interior; front, rear, eye-level and top-down of HQ, E, F, G; dark
  theme for each model), plus every phase on the real `tour.html` at 1280x800 and 390x844. All were opened and looked at.
- A slow-orbit flicker meter (4 degrees in 0.1 degree steps, counts pixels whose brightness zig-zags) on 12 model/phase views.
- Compared with `docs/research/store-refs/*.md`, `store-detail.md`, `parking-lots.md`, `hq-roof-spec.md` and the photos in
  `downloads/refs/` (reference only).
- Shots: `.work/shots/r9-models/` (gitignored). Tools: `.work/r9/shoot.mjs`, `frame.mjs`, `flick.mjs`, `probe.mjs`.
- Limits: headless Chrome, pixel ratio 1. Frame time was not measured (headless numbers are not real); draw calls and
  triangles were. The flicker meter also counts very thin moving lines, so read it as a ranking, not an exact figure.

## 1. Overall state and scores

Buildings are in good shape: scale is right, the construction phases tell the right story, storefronts, roofs and rooftop
units hold up at eye level, and nothing z-fights or floats on the buildings themselves. What lets every model down is
everything around the buildings. The ground is a bright lime lawn out to the horizon, trees are speckled cut-out cards
that shimmer when the camera moves, people are mannequins, and the far context (tree clumps, houses, apartment blocks)
stands on open grass. On top of that, three things asked for in earlier rounds are not there: the per-phase cameras
(the code exists, the data does not), a closed roof with a readable cut-away at anchor phase 4, and the black SUV.

| Model | Score | Why |
|---|---|---|
| A anchor | 6.5 | Best phased model and a strong eye-level storefront; phase 4-5 still reads roofless, lot is empty until phase 6, lime ground |
| B strip center | 5 | Default view is rooftops at all 7 phases; storefront, people and van are never seen; roof hole from phase 1; phases 6 and 7 look the same |
| C pad | 6 | Clear phases and a good finished building; soil and gravel tile in a plaid that fills the frame for 4 phases; lettering blocks on signs; four identical white cars |
| HQ | 6.5 | Roof, yard and gable building match the aerial well; the three big trees are pale ghosts and the saplings bare whips; toy conifers |
| E Sunnyside | 7 | Closest to its photo (brick, ribbon windows, white portal); far apartment blocks sit on grass and their windows shimmer worst of all |
| F Ocean City | 6 | Charming building and terrace; dune grass is zigzag sprites that shimmer; houses on bare lawn; dated cars up close |
| G Staten Island | 6.5 | Tower and storefront match the photo; trees behind shimmer; toy conifers and blank houses on grass |

Draw-call baseline (pixel ratio 1, 1280x800), so fixes can be held to it: A 64 to 120 (phase 7 highest, 95.7k triangles),
B 68 to 90, C 50 to 102, HQ 97 (200.9k triangles), E 62, F 64, G 56. Budget in `tour-builder.md` is about 150.

Flicker meter (flickering pixels per frame of a 640x400 sample, mean): A2 191, A4 181, A6 513, B4 88, B6 89, C2 104,
C4 46, C6 242, HQ 321, **E 1837, F 1228, G 1523**. Where it comes from: leaf-card tree crowns everywhere, far apartment
windows on E, dune grass on F, tree line behind G (`flick-E.jpg`, `flick-F.jpg`, `flick-G.jpg`, `flick-A6.jpg`).

## 2. Defects

Severity: Blocker = wrong or loud enough that the owner will see it first; Should = clear defect; Nice = polish.
Fix size S (under an hour), M (a few hours), L (a day). Risk = frame-time risk.

| ID | Model | Phase / view | What is wrong | Evidence | Where in code | Severity | Size | Risk |
|---|---|---|---|---|---|---|---|---|
| M1 | All | every view, light theme | Ground is a saturated lime lawn rolling to the horizon; it is the loudest thing in every frame. The realistic look does not read the `--tour-ground` token at all (ground colour is white times a grass texture), so the r8 C24 "token swap" would change nothing | `A6-front`, `C6-rear`, `sheet1280-*` | `stage.js:applyRig` (ground map and colour); `retail.js:ground`, `lawn`, `makeMaterials` (`r_farmX`, `r_turf`); `real.js:grassTex`; `hq.js` `r_farm` | Blocker | M | none |
| M2 | A, B, C (and Home hero) | phase 7 | Care vehicle is a white windowless box van about 7 m long and 2.35 m tall; longer than a 5.5 m stall and about 1.5 times a car. Owner list r5 item 5 asks for a black SUV with the NMBOC logo | `A7-van`, `B7-van`, `C7-van` | `kit.js:careVisitReal` and `careVisit` (Home); `stage.js:load` (logo planes, sized for the van side at y 1.62) | Blocker | M | none |
| M3 | All | default view, desktop and phone | Per-phase cameras were never put in the data: `tour.json` has no `cams` for any building, so the r7 item 3 camera code never runs and every phase uses one fixed view. Worst on B (see M8 row and `sheet1280-B`): roofs only, storefront hidden under the canopy, van out of frame, phase 6 and 7 identical. At 390 wide A's sides are cropped and C's van is half out of frame | `sheet1280-B`, `sheet390-A`, `sheet390-B`, `sheet390-C` | `demo/public/data/tour.json`; `stage.js:setViews`, `viewFor`, `orbitPose`; each building's `config.cam` | Blocker | M | none |
| M4 | A | phases 4-5 | Roof cut-away reads as a missing roof. The ghost deck is 0.3 opacity over bright steel and is close to invisible, so "Close-in and finishes" looks roofless from the front, rear and above | `A4-front`, `A4-rear`, `A4-roof`, `A4-front-dark` | `anchor.js:build` (CUT block, about lines 248-257); `retail.js:makeMaterials` `r_ghost` | Blocker | S-M | low |
| M5 | All | phase 6-7 and as-built | Leaf trees are hard-edged alpha cards: black and white speckle up close, pixel-stepped outline, and the main source of shimmer on orbit. r7 item 7 ("soft trees") is not met | `A6-tree`, `G-rear`, `C6-drive`, `flick-G`, `flick-A6`, `flick-C6` | `kit.js:tree`, `leafCrown`; `retail.js:makeMaterials` `r_leafc` (alphaTest 0.45); leaf texture in `real.js` | Blocker | M | low |
| M6 | HQ | as-built | The three big front trees are pale, see-through foliage on bare dark branches (the real site has three dense dark-green crowns). In dark theme the leaves vanish. Saplings are bare whips with a black dot under each. r7 K8b ("trees in leaf") is not met | `D-tree`, `D-front`, `D-front-dark`; ref `08-earth-3d-from-front.jpg` | `hq.js` `r_twig` material (line 111: alpha-to-coverage with no alpha test, so thin leaves blend to white); `twigCards`, `bigTree` (724-776); sapling (776) | Blocker | M | low |
| M7 | E | as-built, default view | Far apartment blocks stand on open lime grass with no streets or lots (r7 K8c not met), and their tiny window grids shimmer on orbit: highest flicker of any model | `E-front`, `E-rear`, `flick-E` | `sunnyside.js:build`, neighbours and far blocks (about 203-257) | Blocker | M | low |
| M8 | B | phases 1-5 | The unit's roof is an open hole for five phases with no ghost deck and no cut edge, in a centre whose other roofs are complete. A tenant build-out does not take the roof off | `sheet1280-B`, `B4-rear` | `inline.js:build` (roof and `roofCap`, about line 199) | Should | M | low |
| M9 | C | phases 4-5 | Pad roof is open at close-in and fixtures with no ghost; not the same treatment as A | `sheet1280-C` (phase 4, 5) | `pad.js:build` (roof section) | Should | S | low |
| M10 | A, B, C | all, horizon | Far tree clumps are dark cut-out sprites standing alone on open grass; stepped edges and shimmer | `A6-front-dark`, `B6-front34`, `flick-A6` | `retail.js:farContext` (`r_tlineC`) | Should | S | none |
| M11 | A, B, C | all; worst C phases 1-4 | Ground textures repeat: asphalt has a grid of dark blotches, soil and gravel show a plaid of dark bands. On C the bare site fills the frame for four phases | `C2-rear`, `C4-eye`, `B6-top`, `sheet1280-C` | `retail.js:makeMaterials` (`r_asph`, `r_dirt`, `r_gravel`); `real.js` soil and asphalt textures | Should | S-M | none |
| M12 | A, B, C | all | Parking islands are flat bright-green slabs: no mulch, no grass texture, most with only a pole. They read as painted rectangles | `A6-cars`, `C6-eye`, `A6-top` | `common.js:bay` (islands); `retail.js` `r_turf` (`#64883f`) | Should | S | none |
| M13 | A, B | phases 1-5 | The shopping-centre lot has no stall lines and no cars until phase 6, although the neighbours are open stores. Lines and about 60 cars pop in at once | `sheet1280-A`, `A4-front-dark`, `B4-rear` | `anchor.js:build` (`bay(b, 6, …)` line 48, `park` line 448); `inline.js:build` (lines 95, 188) | Should | S | low |
| M14 | A | phase 4, rear | Site fence (phases 1-4) runs through the new dock wing walls and apron and across the dock doors | `A4-rear` | `anchor.js:build` (`fence(b, [1, 4], …)` line 94) | Should | S | none |
| M15 | A | all | A 1 m gap between the anchor and each neighbour shows a strip of lime grass; the spec says the sides abut | `A2-rear`, `A6-tree` | `anchor.js:build` (neighbour boxes) | Should | S | none |
| M16 | A | phases 5-7 | Sign band is a blue panel with a cream bar straight across its middle; reads as a strike-through or a placeholder | `A6-cars`, `A6-eye-dark` | `anchor.js:build` (line 365 and the raceway box); `site.js:signBand` | Should | S | none |
| M17 | C | phases 5-7 | Both sign bands carry cream letter-shaped blocks on an orange band: a stand-in for a brand name. A and B are blank. Brief says signs stay blank or generic | `C6-eye`, `C7-van` | `pad.js:build` (line 168, `signBand(…, true)`); `site.js:signBand` text branch | Should | S | none |
| M18 | B | phases 1-3 | Old slab renders near-black navy; from the default view the unit is a dark void with white bars | `sheet1280-B` (phases 1, 2) | `inline.js:build` (line 76, `r_asphL`) | Should | S | none |
| M19 | B | rear | Service lane behind the strip is glossy navy blue (reads as water) and a lime sliver shows between the wall and the paving | `B4-rear` | `inline.js:build` (rear paving); `retail.js` `r_asphL` | Should | S | none |
| M20 | E | default view | Neighbour roofs across the street fill the bottom third of the default frame as blank grey planes; rear neighbours are blank too | `E-front`, `E-top` | `sunnyside.js:build` (neighbours, 203); `config` camera | Should | S | none |
| M21 | F | as-built | Dune-grass cards are pale zigzag sprites and shimmer (second-worst flicker); from above they read as saw-teeth | `F-front`, `F-eye`, `flick-F` | `oceancity.js` `r_dune` (line 82) and the bed loop (line 203) | Should | S | none |
| M22 | F | rear and context | Houses stand on open lawn with no lots or drives; far ones are untextured pale-blue boxes; the back door is a pure black rectangle | `F-rear`, `F-top` | `oceancity.js:build` (`house`, 246-255; rear wall 116, 161) | Should | M | low |
| M23 | All | eye-level | Cars read as 1980s wedge coupes (long hood, slab tail, pop-up-lamp nose); real lots in the reference photos are mostly crossovers. C's drive-through is four identical white cars | `C6-drive`, `F-eye`, `A6-cars`, `C7-van` | `kit.js:carLoft`, `carReal`, `CARSPEC` / `RETAIL`; `pad.js:build` line 229 (default body colour) | Should | M-L | low |
| M24 | All | eye-level, phase 6-7 | People are mannequins: cylinder body, stick arms held away from the sides, head floating about 3 cm above the body with no neck. Fine from orbit, poor in Walk | `A6-door`, `B6-eye`, `G-eye` | `retail.js:person` | Should | S-M | low |
| M25 | All | dark theme | Night is a dimmed day: pole lamps, canopy lights and store windows do not glow, an open store is black inside, HQ foliage disappears | `A6-eye-dark`, `A6-front-dark`, `D-front-dark` | `stage.js:applyRig` (night values); `retail.js` `r_lamp`, glass; `theme.js` | Should | M | low |
| M26 | HQ | as-built | Conifers are flat-shaded stacked cones (toy look) beside a detailed building; far ones are a cone on a blob | `D-tree`, `D-rear` | `hq.js:build` (`pine`, line 799; tree line 810-812) | Should | M | low |
| M27 | HQ | top and rear | Service yard has a regular grid of dark blotches; the lawn ends in a visible circle where it meets the farmland ring | `D-top`, `D-rear` | `hq.js:build` (ground 563, yard 660, `r_farm` ring 804) | Should | S | none |
| M28 | A, B, C | phases 1-5 | Site props are crude next to the buildings: boxy pickup, job trailer is a blank white slab from behind, dumpster is a plain dark-green box in the lot, pallets are white cubes | `sheet1280-C`, `A2-rear`, `B4-eye` | `site.js:pickup`, `pallet`; `anchor.js:build` (lines 84-97) | Nice | M | low |
| M29 | A, B, C | eye-level | Light poles are 0.34 m thick at the base (real ones 0.15 to 0.2 m) and read as black columns | `A6-eye-dark`, `A6-cars` | `common.js:lightPole` (radius 0.17) | Nice | S | none |
| M30 | A | rear, phases 4-7 | Grime streaks under the scuppers read as grey pilasters | `A4-rear`, `A6-rear` | `anchor.js:build` (`aoStrip`, lines 492-493) | Nice | S | none |
| M31 | A, B, C | all | Wall plaster is cloud-mottled and reads water-stained on the big panels | `A6-tree`, `A6-cars` | `retail.js:makeMaterials` (`r_panel`, `r_eifs`); plaster texture in `real.js` | Nice | S | none |
| M32 | A | all | Neighbour roofs are large blank planes (no units, drains or seams) beside the detailed anchor roof | `A6-front-dark`, `A6-top` | `anchor.js:build` (neighbours); `retail.js:roofCap` | Nice | S | low |
| M33 | HQ | entrance | Wall meets paving bare at both arches; the real entrance has shrubs each side and accessible-parking sign posts | `D-eye`; ref `13-sv-front-entry.png` | `hq.js:build` (arches 418, ground 563) | Nice | S | none |
| M34 | HQ | context | Setting is open rolling farmland; the real site sits among other buildings, roads and wooded edges | `D-front`; ref `08-earth-3d-from-front.jpg` | `hq.js:build` (context, 802-812) | Nice | M | low |
| M35 | G | default view | Default camera is a low flat front view (matches the photo, but roof and lot are never seen without orbiting); one person stands in the drive aisle | `sheet1280-DEFG`, `G-front34` | `statenisland.js` `config` (elevation 8); person list line 246 | Nice | S | none |
| M36 | F, G | context | Flat-shaded cone conifers beside card trees; houses are blank white boxes on grass | `G-rear`, `G-front34` | `statenisland.js:build` (224-236); `kit.js:tree` (evergreen) | Nice | S | low |
| M37 | G | sign field | The blank box in the sign field is a slightly lighter rectangle with a soft doubled edge; reads as a ghost image, not a cabinet | `G-eye`, `G-front34` | `statenisland.js:build` (lines 148-150, `r_signF`, `r_signBx`) | Nice | S | none |

Count: 7 Blocker, 20 Should, 10 Nice.

Checked and fine (do not spend fix time here): stall size 2.75 x 5.5 m and car fit, curb 0.15 m, rooftop units
2.6 x 1.6 x 1.3 m on curbs, bollards about 1.1 m, doors and storefront glazing heights, parapets and coping, pole height
9 m, interior fit-out at phase 5 (A and B), steel, joists and temporary closure at phases 2-4, no logos or client names
on any building (NMBOC's own name appears only on HQ and its trucks), no page or console errors, all models under the
draw-call budget. No z-fighting was found on any building surface; the dark rectangles on C's ground are real shadows
of the neighbour boxes.

## 3. Proposed fix order

Four groups that do not share files. Two modelers can work at once: one takes Group 1 then Group 2, the other takes
Group 3 then Group 4. Group 2 should start after Group 1's ground, tree and ghost-material changes land, because the
phased buildings are judged against them.

**Group 1: shared files (one modeler only, in this order).**
Files: `kit.js`, `stage.js`, `common.js`, `site.js`, `retail.js`, `real.js`, `theme.js`, `data/tour.json`.
1. M1 ground: wire the realistic ground to one colour source first, then apply the colour the owner or jury picks.
2. M2 black SUV (both `careVisit` and `careVisitReal`, and the logo plane size in `stage.js:load`).
3. M3 per-phase cameras in `tour.json` (check first whether order C1 already owns this; if so, hand over this row).
4. M5 leaf trees and M10 far tree clumps (same material family).
5. M11 ground texture tiling, M12 islands, M24 people, M23 cars.
6. M25 night look, then M29, M31, M28 (pickup and pallet part).
Also the `r_ghost` strength for M4 lives in `retail.js`: Group 1 changes the value, Group 2 does the geometry.

**Group 2: phased buildings.** Files: `anchor.js`, `inline.js`, `pad.js`.
M4 (A roof cut-away), M8 and M9 (same treatment on B and C), M13, M14, M15, M16, M17, M18, M19, then M30, M32, M28
(trailer and dumpster part).

**Group 3: HQ.** File: `hq.js` only.
M6 (big trees and saplings), M26, M27, the `r_farm` part of M1, then M33, M34.
Caution: `retail.js` imports `materials` from `hq.js`. Change only `r_twig`, `r_farm` and the `build` body; do not rename
or remove any exported material.

**Group 4: as-built stores.** Files: `sunnyside.js`, `oceancity.js`, `statenisland.js` (one modeler, because F and G
import E's materials).
M7, M20 (E); M21, M22 (F); M35, M36, M37 (G).

Frame-time notes for the orders: nothing here needs new lights, new render passes or more shadow casters. Trees (M5,
M6) must stay alpha-tested or alpha-to-coverage, not blended, or sorting cost and popping come in. M13 adds stall lines
to early phases of A and B (one merged mesh each); keep cars out of phases 1-5 or add only a dozen. M7 should remove
far windows, not add geometry. Re-run `tour.stats()` against the baseline in section 1 after each group.

## 4. Taste calls versus plain defects

Needs the owner or the jury before a modeler starts:
- **M1 ground colour.** Wiring is a plain defect; the colour is taste. Options to show: (a) muted olive-khaki like the real
  HQ lawn in the reference photos, (b) a pale neutral ground with grass only on the site's own planting, (c) more paved
  context (streets, lots) so less ground shows. r8 C24 already lists this as an owner option.
- **M2 SUV look.** Black body is given. Open: logo on the front doors only or doors plus tailgate; white logo or brand
  blue on black; parked in a stall nose-in or at the kerb by the entrance.
- **M4, M8, M9 cut-away style.** Stronger ghost deck, or a solid roof with a clean rectangular cut and a visible deck
  edge, or a fully closed roof with the per-phase camera going inside. One answer should apply to A, B and C.
- **M17 lettering blocks on C** (and M16 bar on A): blank cabinets everywhere, or keep abstract blocks everywhere.
  Recommended: blank everywhere.
- **M25 night look.** r8 forbids glow. Lit lamp faces and warm store windows without bloom may or may not count; ask.
- **M31 wall mottling, M34 HQ surroundings, M35 G default camera, M23 how modern the cars should look.**

Plain defects (no ruling needed): M3, M5, M6, M7, M10, M11, M12, M13, M14, M15, M18, M19, M20, M21, M22, M24, M26,
M27, M28, M29, M30, M32, M33, M36, M37.
