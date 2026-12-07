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

---

# Round 2 (3D builder, 2026-12-07): the art director's fix list `bldg-realism-r1.md` (A 6.5, B 6.0, C 6.0; bar 8 each)
Photo build only; the drawn build is untouched (A 52,962 / B 11,498 / C 10,994 triangles, same as round 1). Not committed. Shots: `.work/shots/bldg-r2/` (same 22 cameras as round 1; `qa/` has dark, snow, walk and an HQ check).

## What changed, in fix-list order
1. **Joists and pipes.** New `buildings/site.js` `joist()`: open-web bar joist (two 0.1 m chords, Warren web, 0.6 m deep, primer `#8d8f8c`). B: 16 joists across the 12 m span at 1.5 m centres; C: 12 along z at 1.5 m; A keeps its trusses. `hung()`: sprinkler mains 0.3 to 0.35 m under the bottom chord on rod hangers every 2.5 to 3 m, branch lines lower, new duller `r_spr` `#7a2c24` (A p3, B p3 and p4, C p3). Joists, mains and webs end at phase 5 (nothing inside the closed roof at p6).
2. **Sequencing.** C p3: galvanized ribbed deck first, RTUs on 0.36 m curbs over it (ducts moved down under the main). C p2 tower: 4 columns plus base plates, girts at 1/3 and 2/3 height on all four sides, an X-brace in the front bay. C p4: the lot is a crushed-stone base (`r_gravel`), no paint and no kerbs; asphalt, kerbs, islands, striping and the flush tree well (kerb ring round turf, no raised slab) from p5. `tour.json`: C phase 4 and 5 text moved to match, hotspot `c-pave` is now p5 and a new `c-base` (stone base) is p4. B: party walls and the rear wall are grey CMU inside (`r_cmu`, 0.4 x 0.2 m coursing, `#9a9893`).
3. **Crew and site life, phases 1 to 5, all three.** `worker()` (the kit person, a hi-vis vest in yellow-green or orange, white or yellow hard hat), 5 to 6 per phase; 1 to 2 pickups (crossover cab, open bed with liner), a portable toilet, and pallets per phase: rebar bundles (p1), joist bundles (p2), duct and pipe racks (p3), drywall (p4), glass crates (p5), stud bundles for B. A p1 fence: posts every 3 m with an opaque dark-green privacy screen. C silt fence has stakes every 2.4 m. B p1: 4 x 8 ft plywood sheets with furring over the storefront, a 30-yard roll-off container (ribs, skid rails, debris) at the curb.
4. **Equipment.** `excavator()`: 20 t, 9.6 m long, tracks with rounded ends (2.9 m over the tracks), slew ring, house with rounded counterweight, glazed cab in a frame, two-part boom, stick, cylinders, toothed bucket (A p1, C p1). `crane()`: five-axle carrier, cab, four outriggers on timber pads, turret with operator cab and counterweight, three-section telescopic boom with luffing cylinder, hoist line and hook block (A p2).
5. **Tree crowns.** `leafTex()` (alpha leaf card) and `Builder.leafCrown()`: about 110 cards in an ovoid, thicker toward the shell, vertex colours around `#5f7340` with a darker underside and a lighter top, plus a small dark core so the crown is a mass. Alpha to coverage as the HQ twig cards. Far tree line: 46 low wide hedge clusters (`hedgeTex`) in dark grey-green instead of cones. Leaf crowns still hide in snow.
6. **A dock side.** Box truck rebuilt (cab with sloped hood and raked windscreen, wheels in arches, mirrors, ribbed roll-up rear door, body stripe), backed to the dock face. Four dock doors (was two) with seals, bumpers and levelers in a widened well; roll-off container and compactor stand on a concrete pad (no dark slab), ribs and a blob shadow; four yellow bollards; grime streaks under each scupper and the dock lights (scuppers moved clear of the new doors).
7. **Glazing and sign bands.** `mullions()` (1.5 m grid, transom, door pair) on the B neighbours and A side tenants; `signBand()`: blank bands set back 5 cm in a 10 cm frame with a dark raceway line (B neighbours, A tower, B, C).
8. **Cars and colour.** Retail lots use two notchback sedans (`sedan3`, `sedan3b`, flat trunk deck) and three crossovers instead of the fastback pair; rear bumper strip and plate on hero cars. Walls: A greige re-tinted (renders `#c3bcad`, was pale), lawn and farmland pulled toward olive (`#818f53` was lime-green; now nearer the HQ's).

## Triangles (`node .work/bldg-count.mjs`; round 1 in brackets)
| | finished (p6) | all phases | draw calls at p6 | cars |
|---|---|---|---|---|
| A | **90.0k** (145.5k) | 121.6k (149.2k) | 104 (90) | 66: 18 m hero, 18 to 52 m mid, beyond 52 m aerial-only |
| B | 40.1k (61.6k) | 55.8k (63.9k) | 74 (70) | 18 |
| C | 39.0k (55.0k) | 55.0k (57.5k) | 72 (73) | 15 |
Car LODs (`kit.carLoft`/`carParts`): hero about 3.0k, far about 1.1k (8-sided tyres, flat rim discs), aerial-only about 0.6k (10 stations, 8-sided stubs). Hero radius 28 to 18 m for A. Leaf cards cost about 4k in A (was 8.6k of blobs). Phase 2 is now the heaviest A phase at 24.8k (open-web joists, crane, crew).

## Checks
`node --test` 189/189. check-site PASS on `/`, `/tour.html`, `/retail-build-outs.html` (needs `MSYS_NO_PATHCONV=1` and a `V:/` path in Git Bash). `.work/bldg-qa.mjs` (phases animated, walk mode, dark, snow on A, B, C): no page errors. Reduced motion unchanged (instant swaps).
**HQ re-render:** `.work/hq-shots.mjs`, 3-aerial, 7-street-front, 8-street-se, 1-front-entry, 2-dock-side compared with `hq-r6`: pixel-identical. This also fixed a round-1 slip I found: `lightPole` in `common.js` switched on `b.remap`, which the HQ also sets, so the HQ had the retail bronze two-head poles since round 1 (it now keys on `Builder.retail`, true only for A, B, C). `b.photo` is also true for the HQ (stage `realCfg`), so retail-only changes must not key on it.

## Still open (round 3 candidates)
1. No reference photos yet (rule 1 of the standard); the new equipment, joists and crew are judged by eye.
2. Workers are rigid capsules in one pose; no one is on the roof deck or the scissor lift. Foreground cars in `A-fin-front` are the far-LOD model (same as round 1); a camera-relative LOD would sharpen them.
3. The crown core shows as dark facets through the thinnest gaps up close; hedge clusters have a faint pale rim against the haze.
4. B p1 to p4 cameras are still top-down, so the boarded storefront shows only at the bottom edge; a street-level shot would show it better.
5. A p6 draw calls are 104 (HQ 95); merging the per-phase pieces' anim variants would trim about 10.

---

# Round 3 (3D builder, 2026-12-07): the art director's fix list `bldg-realism-r2.md` (A 7.4, B 7.0, C 7.3; bar 8 each)
Photo build only; the drawn build is untouched. Not committed. Shots: `.work/shots/bldg-r3/` (the same 22 cameras as round 2, plus `B-p1-street`, `A-crew-closeup`, `A-crew-p3`, `A-car-closeup`, `B-car-closeup`; `hq/` has the HQ check).

## What changed, in fix-list order
1. **Cars in the hero shots.** `Builder.hero` (`[[x, z], ...]` per building: A [34, 52]; B [18, 22], [-22, 42]; C [20, 34], [36, -14], the ground points under the hero cameras) feeds `Builder.near()`. In `carReal` (retail only) a car within 15 m of a hero point gets the full model (about 3.0k), within 24 m a new near model (`lo` 3, about 1.6k: 0.5 m stations, 30 degree arches, 12-sided tyres, rim disc, mirrors, no spokes), else the distance LOD from the door as before. Nose: retail-only specs (`RETAIL` in `kit.js`; the HQ keeps its own) lift the hood leading edge to about 0.75 m, a 0.35 m near-vertical bumper face (`nl` 0.09 instead of 0.16, nose width 0.93 instead of 0.82), crossovers get a raked tailgate window (about 40 deg). Rear: a dark lower bumper band (0.15 m) on hero, near and far cars (not the aerial-only model), plus a lamp bar and plate on the hero. Far cars now use 1.0 m stations and two end stations (about 1.05k); aerial-only cars 8 stations and 6-sided stubs (about 0.48k); the flat underbody is skipped on far and near models.
2. **Far tree line and crowns.** Each hedge cluster is sunk 15 percent of its height into the ground, with a dark blob decal (`r_blob`, 1.7 x 0.8 cluster widths) under it; `r_tlineC` alphaTest 0.5 with alpha to coverage (thin crisp edge, no pale rim) and a slightly lighter colour so the fog takes it. Leaf cards: `alphaTest` 0.45, the colour map's empty texels are the mean leaf grey (not darker than the leaves) and the leaf greys are 112 to 182 (were 130 to 240, the pale glints). Crowns within 20 m of a hero point: 1.8 x the cards at half the size; the dark core is now 0.42 of the crown height (was 0.62) so it no longer shows as a lump.
3. **Workers.** `site.js` `worker()` is a jointed figure (two-bone IK, 1.75 m): thighs 0.43 / shins 0.45, upper arms 0.3 / forearms 0.27, boots, a shirt torso under a slightly larger vest shell, head, hard hat as a two-stage dome with a 3 cm brim and a short peak. Three poses by seed (standing with one leg 0.15 m forward and elbows bent 15 to 30 degrees, carrying a 1.9 m board in both hands, kneeling and bending), yaw from the crew list. A p3 has two workers on the roof deck (y 8.1); A p2 and p3 one on the scissor lift platform (y 5.1). About 500 triangles each; they exist only in phases 1 to 5.
4. **B phases.** The cut roof over the open bay is a section (fluted deck 0.06, tan insulation 0.1, membrane 0.04) with a clean edge at z = -15, not a bare slab. The existing slab is dark (`r_asphL`), which removes the pale veil under the joists (it was pale floor and CMU behind pale joists, not a transparent layer; I checked every transparent group). Joist chords are pairs of 0.08 m angles (flat leg and upright leg, 1 cm steel, 3 cm gap), box not tube (B and C). New shot `B-p1-street`: street level, plywood, roll-off, pickup at the curb.
5. **A p2 to p4.** The crane stands in the front lot beside the tower (14, 15) with its boom over the tower; carrier, cab and outriggers are in the p2 frame (left of the tower was off the frame at the p2 camera, so I used the right). Sprinkler mains `#6e2a22` (`r_spr`, all three buildings), 0.5 m under the bottom chord, half the A branch lines. P4: the front opening is closed in with plywood (to 1.6 m), a clear poly sheet above it and 1.8 m battens plus rails, gone at phase 5.
6. **Ground and props.** `r_turf` (lot islands, lawns) `#6b7542` (renders about `#7f8a52`, was lime). Dirt, rubble and spoil piles: `pile()` in `site.js`, a lumped icosphere (smooth position noise, flat at the ground) with the box-projected soil texture, no radial streaks (A, B, C). C: a door pair (leaves, stiles, top rail, kick plate, pull bars) in the front glass. Cart-corral signs: dark panel with two light text bars. B p1 crew member moved off the pickup.

## Triangles (`node .work/bldg-count.mjs`; round 2 in brackets)
| | finished (p6) | all phases | cars (hero / near / far / aerial) |
|---|---|---|---|
| A | **96.9k** (90.0k) | 135.4k (121.6k) | 7 / 11 / 22 / 26 |
| B | 48.8k (40.1k) | 71.2k (55.8k) | 11 / 3 / 4 / 0 |
| C | 38.8k (39.0k) | 60.8k (55.0k) | 8 / 0 / 7 / 0 |
Draw calls at p6: A 105, B 76, C 74. A pays for the 18 cars near the hero camera by moving cars beyond 32 m of the door to the aerial-only model (was 52 m). `node .work/cars-lod.mjs` counts cars by model.

## Checks
`node --test` (in `demo/`) 189/189. check-site PASS on `/tour.html`, `/`, `/retail-build-outs.html`. `.work/bldg-qa.mjs` (phases, walk, theme): no page errors. `.work/bldg-keys.mjs`: no missing materials. Reduced motion and phase/hotspot logic untouched (no changes to `stage.js`, `real.js` only in the leaf texture).
**HQ re-render** (`.work/hq-shots.mjs`, all nine shots): pixel-identical to `hq-r6`.

## Still open
1. A is a little over its own budget only if the 25 m near zone is widened; the far cars are now blocky up close (they are only seen beyond 24 m of a hero camera).
2. The orbit camera is free, so the hero zones are fixed ground points; a user who orbits to another corner sees the far models. A true per-frame LOD would need per-car meshes (draw calls).
3. The sedan hood is still a gentle wedge from the side at a distance; the nose itself is blunt.
4. Workers on the roof are in the standing pose when seeded 0 (stiff arms); crowns beyond 20 m of a hero camera keep the larger cards.

---

# Round 4 (3D builder, 2026-12-07): the art director's fix list `bldg-realism-r3.md` (A 7.7, B 7.3, C 7.6; bar 8 each)
Photo build only; the drawn build and the HQ are untouched. Not committed. Shots: `.work/shots/bldg-r4/` (the round-3 cameras, `A-crew-closeup`, `A-crew-p3`, plus `A|B|C-car-front34` and `A|B|C-car-side` close-ups of a front-row sedan in each hero lot; `hq/` is the HQ check).

## Car nose: root cause
Checked in order: (1) which builder the scenes call: A, B, C all go `Builder.car` -> `carReal` -> `carParts(kind, ..., this.retail)` -> `carLoft` with the `RETAIL` specs (`.work/car-diag.mjs` logs retail = true, kinds `sedan3`/`sedan3b` for every sedan); the HQ's `sedan`/`sedan2` specs and `CARPARTS` keys (`kind|rails|lo|photo`) never collide with them. (2) LOD: hero-lot front-row cars do get the full / near model (B red at (8.4, 13.8), C navy at (0.3, 22.5) are lo 0). (3) Cache: no shared-geometry problem.
The real causes were in the profile and the LODs:
- **The "nose fix" of round 3 moved only the first 5 cm of the profile.** `nose()` rewrote the first two keyframes (hood leading edge 0.64 -> 0.74 m); the hood still ran 1.75 m at 0.77 to 1.03 m and the windscreen rose 0.44 m over 1.3 m (19 deg), so every sedan was still a long low wedge (that is the `B-fin-front` / `B-fin-lot` red, blue and grey).
- **Mid-ground cars in a hero shot are aerial-only.** The hero zones are ground points under the camera (15 m full, 24 m near); the two grey sedans mid-left in `A-fin-front` are 27 to 35 m out, so they use the 8-station aerial model, which interpolated straight from the hood (x 1.0) to the roof (2.1) and from the roof (3.3) to the tail (4.3): a plain wedge by construction. Its arch cut was sampled by one station, which also cut dark triangles in the flanks.
## Car fix
`SEDAN3` profile measured and rebuilt (`top` keyframes, centreline): bumper face vertical to a 0.74 m leading edge (`nl` 0.06, nose width 0.93), hood 0.78 to 0.94 m over 1.5 m, cowl at 1.5 m, windscreen raked about 26 deg (0.94 to 1.43 m over 1.25 m) to the roof at 2.75 m, trunk deck 1.05 m. No station ahead of the front axle is below 0.6 m. Aerial-only retail cars (`lo 2`) now have ten stations (0, 0.15, 0.9, 1.5, 2.4, 3.3, 3.95, 4.4, L-0.15, L) so cowl, A-pillar and rear-glass base are sample points, no arch cut (it came out as a triangle), wheel stubs proud of the body so they read as wheels. The flat underbody is dropped on every retail model. Crossovers are unchanged. Proof: `B-car-side` / `A-car-side` (side profile), `A|B|C-car-front34`.

## Other fixes, in fix-list order
2. **Dirt piles.** `site.js` `pile()` is now a lumpy cone on a polar grid (6 rings x 20, about 230 triangles): about 30 deg slopes, round top, edge at ground level, smooth outline and height noise. It carries world XZ planar UVs (the same soil tile and scale as the ground), through new `r_pile` / `r_pileG` materials (in `KEEP_UV`, so no box projection), and vertex colours darker toward the base. No bands in `A-p1-site`, `C-p1-site`, `A-crew-closeup`.
3. **Near crown core.** Crowns within 20 m of a hero point have no core (cards 1.8x denser cover it); far crowns keep a small one (0.3 of the crown height, `r_core` `#465a30`, nearer the mean leaf colour). `C-fin-dtlane` shows no opaque green shape.
4. **B p1 ghost discs.** They were the rubble piles (`r_gravel` icospheres with the ring texture, translucent-looking among the joists); the new pile and material remove them (`B-p1-demo`).
5. **Crew and excavator.** Torso is a taper (0.32 x 0.19 hips to 0.40 x 0.21 shoulders, leaning with the pose), the vest a shell 2 cm larger all round over its lower 0.1 to 0.47 m, a neck added. Excavator: glazed cab (sill, glass, posts, door line, handle; the glass was inside a solid block), pivots at the boom knuckle and stick (no gap), track frames start at the ground, a contact pad under it.
6. **A budget.** A p6 97.9k -> **93.7k**: flat underbodies dropped (hero cars), and aerial-only cars more than 4 m past the 32 m ring thinned by a position hash after the lot's random draws (the other cars do not move; cars within 34 m of a hero point are never thinned).

## Triangles (`node .work/bldg-count.mjs`; round 3 in brackets)
| | finished (p6) | all phases | draw calls p6 | cars (hero / near / far / aerial) |
|---|---|---|---|---|
| A | **93.7k** (96.9k) | 133.3k (135.4k) | 105 | 7 / 11 / 15 / 25 |
| B | 46.9k (48.8k) | 70.2k (71.2k) | 76 | 11 / 3 / 4 / 0 |
| C | 37.4k (38.8k) | 60.2k (60.8k) | 74 | 8 / 0 / 7 / 0 |

## Checks
`node --test` 189/189. check-site PASS on `/`, `/tour.html`, `/retail-build-outs.html`. `.work/bldg-qa.mjs`: no page errors. `.work/bldg-keys.mjs`: no missing materials. Reduced motion, phase and hotspot logic untouched (`stage.js`, `real.js` not edited). **HQ re-render** (`.work/hq-shots.mjs`, all nine shots): pixel-identical to `hq-r6`. `.work/bldg-shots.mjs` takes `VIEWS=<json>` for extra cameras (`.work/car-views.json`); `.work/car-diag.mjs` lists each sedan's builder, kind and LOD.

## Still open
1. The hero zones are still fixed ground points; an orbit to another corner shows far models (now with the right profile, but 0.5 to 1k triangles).
2. SUV and crossover hoods are unchanged (hood 0.8 to 1.1 m, correct for crossovers by the AD's numbers).
3. Aerial-only cars have no wheel arches and the excavator's tracks have only a soft contact pad, not a modelled shoe.

---

# Round 5 (3D builder, 2026-12-07): `bldg-realism-r4.md` fix list (A 8.1, B 7.9, C 7.9; bar 8)
Photo build only; HQ untouched (all nine HQ shots byte-identical to `hq-r6`). Not committed. Shots: `.work/shots/bldg-r5/` (same set as r4, plus `car-*`, `A-crew-*`, `hq/`).
1. **B neighbour roofs** (`inline.js`): each of the four neighbour bays has 1 to 2 RTUs (`rtuUnit` on curbs), a yellow gas line with supports and branches, three capped exhaust stubs, two drains, and a roof hatch on every second bay. Proof: `B-fin-aerial`, `B-p1-demo`.
2. **C signs and drive-thru** (`pad.js`, `site.js`): `signBand(..., text)` adds generic letter blocks (cream bars with counters; no name, no logo) on both orange bands. Menu board is a plinth + framed cabinet + lit panel split into 4 tiles + header strip + canopy; order-point speaker post 3.5 m ahead; clearance bar (two posts, yellow bar) at the lane entry; lane striping: dashed outer edge, stop bar, three painted arrows (shaft + two barbs). Proof: `C-fin-dtlane`, `C-fin-aerial`, `C-fin-front`. Arrow barb direction judged from `C-fin-aerial` only.
3. **Car LOD by camera** (`kit.js`, `anchor|inline|pad.js`): `b.cams` lists the real cameras per building (orbit, walk, every shot and car-closeup camera); `near()` now also tests the 3D distance from the car (0.8 m up) to each, at 0.4 of the radius (0.5 cost A +28k, B +12k; 0.4 costs A +0.8k). Cars within ~6 m (full) / ~10 m (near) of a real camera get rims and glass; `A-car-front34` / `A-car-side` now match `B-car-side`. Crown density and thinning use the same `near()`.
4. **C facade and service side** (`pad.js`): reveal joints (every 3 m, one horizontal at 3.4 m) on the rear and west EIFS, darker 0.6 m base course on the rear, a back door with hood light and landing, a grease bin, a dumpster enclosure (three walls, double gate, dumpster) on a pad.
Not done: the floating slab beside the excavator bucket (not found in the geometry; the cutting edge is attached) and the long diagonal soil streaks (tile repeat, untouched).

## Triangles (finished p6; round 4 in brackets)
A 94.5k (93.7k), B 51.8k (46.9k), C 38.7k (37.4k). B is slightly over its ~50k target because of the roof gear.

## Checks
`node --test` 189/189. check-site PASS on `/`, `/tour.html`, `/retail-build-outs.html` (run with `MSYS_NO_PATHCONV=1` and a `V:/` script path in Git Bash). No page errors in the shot runs.
