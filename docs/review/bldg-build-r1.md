# Other 3D buildings (A anchor, B inline, C pad): realism build, round 1 (3D builder, 2026-12-07)

Goal (TODO item 2): bring A, B and C up to the finished HQ's realism standard (`hq-realism-r6.md` "Realism standard" and "Cut for speed"). All seven phases still work.
Procedural textures only, 1 unit = 1 m, no names, logos or brands on the buildings. Not committed. Not yet seen by the art director (no realism score).

## How it is wired
- **`photo` stage option.** `tour/index.js` passes `photo: true` to its Stage; `stage.js` `realCfg(cfg)` then treats A, B and C as realistic (`config.real = { rig, fog, ground }`),
  sets `b.photo` before `build()`, and uses the module's `materials`. The Home hero builds its own Stage without `photo`, so its blueprint-to-building drawing of A is unchanged
  (checked: stylized builds are triangle-for-triangle identical, A 52,962 / B 11,498 / C 10,994). The HQ is untouched (`realistic: true` as before; only `export` added to its texture cache `T`).
- **`buildings/retail.js` (new, shared by A, B, C).** `makeMaterials({panel, trim, eifs, accent, brick, nbr, topY, center})` gives each building its own paint colours while reusing the HQ's
  cars, glass (sky gradient), asphalt, concrete, steel, ducts, people, bark, pine, blob and AO materials. `REMAP` maps the kit's palette keys onto them. Site helpers: `footRect` (AO at wall feet),
  `person`, `bed` and `shrub`, `roadRing` (the parcel's street), `roofCap` (neighbour roofs), `farContext` (farmland ring and a thin tree line). Rig, fog and lawn are the HQ's overcast light
  (ACES, procedural sky, soft sun, shadow radius 6, dark theme variant); the lawn is summer turf (`grassTex(..., lush)`).
- **`real.js`** new textures: `plasterTex` (painted tilt-up with 1.8 m reveals, EIFS), `brickTex`, `soilTex` (soil, crushed stone, ruts); `concreteTex` gets `joints:false` (formed concrete).
- **`kit.js`**: `carLoft/carParts(lo)` far-car LOD; `b.photo`; `careVisitReal` (white cargo van with stripe, tyres, glass; handyman with hard hat and toolbox); rooftop-unit and fan casings follow the remap;
  groups carry `e1` so the van's wordmark still finds its body. **`common.js`**: `park` uses real paints, five car shapes, yaw and offset jitter and the LOD; `lightPole` is a dark-bronze pole on a
  pedestal with two flat heads; lot islands are a kerb ring round turf.

## What each building got (photo build only; the drawn build is unchanged)
- **A anchor.** Tilt-up panels in greige with reveals and dark caulked joints, EIFS entry tower, split-face wainscot, cornice and pilasters in a darker paint, white single-ply roof with seams, bronze storefront
  mullions (frames proud of the glass), yellow bollards, dark-teal sign band (blank). Phase 1: soil with ruts, yellow excavator, formed footings with rebar dowels, rubble heaps, silt-fence-style site fence (chain-link
  alpha mesh), dumpster. Phase 2: red-oxide columns and girders, primed joists, galvanized ribbed deck, yellow crane, orange scissor lift. Phase 3: red sprinkler mains, galvanized duct, yellow gas line, RTUs.
  Phase 6: faded lot paint, mixed cars, trees, shrub beds, people, AO at every wall foot, neighbours with roofs, a street round the parcel, farmland and tree line.
- **B inline.** Brick-veneer shell with a brick right-hand neighbour and an EIFS left-hand one, bronze storefront, galvanized studs then drywall, acoustic ceiling grid and tile, red sprinkler mains, primed bar
  joists, rubble heaps and a dumpster in demolition, white roof, planters with shrubs.
- **C pad.** Brick entry tower and brick base course round cream EIFS walls, bronze storefront with a head rail, a rust-orange blank sign panel, stainless kitchen line and hood duct, wood tables, galvanized studs,
  silt fence, survey stakes, storm pipe, pad-mount transformer, drive-thru queue of real cars, shrubs, people.
- Snow season (roofs, lawn, farmland, turf, car and unit caps; leaf crowns hidden, bare branches stay) and dark theme work (checked with a shot each).

## Numbers (`node .work/bldg-count.mjs`; drawn model in brackets)
| | triangles, finished (p6) | triangles, all phases | draw calls, finished (visible meshes) | cars |
|---|---|---|---|---|
| A | 145,500 (50,800) | 149,200 | about 83 | 66 (full detail within 28 m of the door) |
| B | 61,600 (9,400) | 63,900 | about 68 | 18 |
| C | 55,000 (9,300) | 57,500 | about 72 | 15 |
HQ for comparison: 95 calls, about 201k. Phase 1 is 4.7k to 7.5k, phase 2 is 5.6k to 20.7k. Cuts for speed: far cars use a 12-segment tyre, 45 degree arch stations and a 0.8 m loft step (about 40 %
of a hero car), merged-by-material meshes (no per-object meshes), shared textures and materials, AO and blob decals only (a few quads), farmland ring and tree line as 6-sided cones and three round crowns
(far trees about 1.1k triangles in all). Textures are built only when the building is first shown.

## Checks
`node --test` 189/189. check-site PASS on `/tour.html`, `/` and `/retail-build-outs.html`. Page errors: none (all seven phases stepped with animation, walk mode, dark theme and snow on each building).
**One real bug found and fixed:** `.frame::before { inset: -6px }` made the full-bleed `.tour-loading` frame 6 px too wide at 768 and 1024 px while the model loaded (check-site failed once the realistic
buildings made the load longer). Fixed in `css/tour.css` (`.tour-page .tour-loading.frame::before { inset: 0 }`).

## Shots (`.work/shots/bldg-r1/`, made by `node .work/bldg-shots.mjs <outDir> <A|B|C|ABC> [name prefixes]`, needs `npm run serve`; `DARK=1`, `SEASON=snow` for variants)
- A: `A-fin-front`, `A-fin-aerial`, `A-fin-rear` (finished, three angles); `A-p1-site`, `A-p2-steel`, `A-p3-mep`, `A-p4-closein`, `A-p5-storefront`. `base/` holds the old look (A fin-front, p2).
- B: `B-fin-front`, `B-fin-aerial`, `B-fin-lot`; `B-p1-demo`, `B-p2-framing`, `B-p3-mep`, `B-p4-closein`.
- C: `C-fin-front`, `C-fin-aerial`, `C-fin-dtlane`; `C-p1-site`, `C-p2-framing`, `C-p3-mep`, `C-p4-closein`.
- `qa/A-fin-front-dark.png`, `qa/C-fin-aerial-snow.png`. Other scripts: `.work/bldg-count.mjs` (triangles), `.work/bldg-keys.mjs` (every material used exists), `.work/bldg-qa.mjs` (phases, walk, theme).

## Known gaps (round 2 candidates)
1. **No reference photos for these types**, so the rule "check against a photo at the same camera" is not met; colours were judged by eye against typical big-box, strip-centre and drive-thru construction.
2. New-piece highlight tint and the lit-from-inside glow are gone in the photo look (realistic materials ignore the scheme palette; same as the HQ). Lights are plain lamps, no emission at dusk.
3. Far cars show 12-sided wheels if the camera comes close (walk mode in the outer lot); the box truck and the stylized cart corrals are still plain boxes.
4. Leaf crowns are 6 smooth blobs with a position hash for breakup, not alpha cards; trees read as clumps up close. Interiors (B, A sales floor) have no product, signage or fixtures beyond boxes.
5. Panel and EIFS colours render a little pale under the ACES exposure; no per-wall dirt, no tyre-wear band on the lot.
6. The people are still rigid capsules.
