# HQ 3D model: realism build, round 1 (3D builder, 2026-12-06)

Goal (TODO item 1): the Ivyland HQ must look like the real building; it becomes the realism standard for the other buildings.
Source of truth: `docs/research/hq-reference.md` (realism sheet round 6) and the owner screenshots in `downloads/refs/hq/`.
Nothing is downloaded or copied from Google imagery: every texture is drawn in code. Not committed.

## What changed
Files: `demo/public/js/tour/real.js` (new), `buildings/hq.js` (build rewritten), `kit.js`, `stage.js`.

**Shared pipeline (reusable by the other buildings)**
- `real.js`: procedural canvas textures with bump maps (split-face block in running bond, ribbed metal panel with seams and
  fasteners, fieldstone, concrete with expansion joints and saw cuts, asphalt with aggregate, cracks and sealed patches,
  dormant lawn, roof membrane with roll seams, sectional door, chain-link as an alpha mesh), all at most 1024 px, 1 unit = 1 m;
  `weather()` shader tweak (darker wall base, darker band under the coping, rain streaks below it); `makeSky()` (procedural
  gradient sky with soft clouds and a sun disc: environment map for glass and metal reflections, plus the background);
  `boxUV()` (world-scale UVs, because the kit strips UVs).
- `kit.js`: materials whose key starts with `r_` get world-scale UVs and no edge lines; `b.remap` maps the kit's palette keys
  (cars, rooftop units, light poles) onto a building's own materials; `b.uvSwap` turns stripes on flat faces.
- `stage.js`: `config.realistic` buildings bring their own materials (`mod.materials`), ignore the scheme colours (snow season
  still turns lawn and roofs white), and get their own rig through `applyRig()`: ACES tone mapping, procedural sky as background
  and environment, warm sun with soft sky fill, own ground texture, faded lot paint. Every other building keeps the shared Neutral
  rig (checked: switching A to D to B to D restores the right tone mapping each time).

**HQ geometry (layout, footprint and heights kept: they already matched the aerial)**
- Tan split-face block fronts with a foundation course, coping overhanging both faces, lighter arch surrounds.
- Five arched entries rebuilt with a real 0.34 m reveal (extruded ring with the doorway cut out), dark recess, glass to the arch
  top, bronze door frame, mullions, transom, threshold, wall packs either side.
- Windows: glass recessed behind a bronze frame, mullions, concrete sill; white 6-light vinyl windows on the gable building.
- Round white downspouts with straps, collector heads, elbows and boots; scuppers at the rear.
- Rear: 7 dock doors with dark seals, dock plates, bumper pads, concrete aprons, yellow bollards; 2 drive-in doors with trim and
  ramps; sign panel with a frame; wall packs. White corner and base trim on the blue bar.
- Gable building: ribbed blue panels (ribs now texture, not boxes), stone wainscot with cap, ribbed light-grey roof with ridge cap,
  rake fascia, gutters, downspouts, portico.
- Site: asphalt in three tones (lot, road, yard) with cracks and patches, light concrete curbs and walks with joints, yellow curb
  paint, ADA symbols, faded paint, chain-link fence (alpha mesh, posts, rails), utility poles with three sagging wires, fire
  hydrant, winter-bare branching trees (birch and maple, recursive limbs), young staked trees with mulch rings and ties, dark
  pine belt. The lawn is now the stage's ground plane (dormant olive and straw), so the old display plinth is gone.
- Roof: membrane texture, faded east section, rooftop units, fans, hatch with a safety post, vents (positions unchanged).

## Numbers
- Draw calls 70, 47k triangles, 29 textures; texture generation 154 ms, geometry build
  27 ms, cold first load 0.6 s in headless software rendering. Textures only exist when the HQ is first shown.
- `node --test` 189/189 pass. kit check-site PASS on `/tour.html` (`MSYS_NO_PATHCONV=1 node V:/BaseWebsiteTemplate/tools/check-site.mjs http://127.0.0.1:4321 /tour.html`).
- Reduced motion, WebGL fallback, hotspots and the export API are untouched (HQ has no hotspot anchors).

## Shots (`.work/shots/hq-r1/`, made by `node .work/hq-shots.mjs <outDir> [dark] [view prefixes]`, needs `npm run serve`)
`0-home-view.png` (the tour's default camera), `1-front-entry.png`, `2-dock-side.png`, `3-aerial.png`, `4-facade-close.png`
(materials), `5-gable-corner.png`, `6-west-wing.png`, plus `0-home-view-dark.png` and `3-aerial-dark.png`. `base/` holds the
previous stylized model from the same cameras for comparison.

## Known gaps (round 2 candidates)
1. Cars are still the kit's boxy sedans, SUVs and pickups with near-black windows; no wheel arches, mirrors are tiny. Biggest
   remaining "model" tell. A realistic car set (shared) would lift every building.
2. Trees: bare limbs are straight struts with uniform thickness; no tapered branches or fine twig mass, pines are plain cones.
3. Far ground (beyond the lot) is one repeating lawn texture with visible tiling at grazing angles; no neighbouring buildings,
   fields or hedgerows as in the reference context.
4. Walls: weathering is procedural (base, band, streaks) not per-wall; no real wall-surface ambient occlusion in corners, no
   expansion joints in the block, no light-fixture glow at dusk (dark theme shows no lit windows or wall packs).
5. Windows reflect the procedural sky only (no interior), arch doors have no handles or signage; wall packs are boxes.
6. Dark theme is a plain dusk (dim ACES), not a night scene with lit fixtures.
7. Asphalt has no tyre-wear darkening in the aisle; sealed patches are rectangles. Curbs are square-topped (no rounded edge).
8. The rear sign keeps the NMBOC mark and name on a white panel (as in D24); swap to a plain unlabeled panel if the rule is read strictly.
9. Real-device frame time not measured (headless software GL only); expect 70 calls plus the shadow pass to be fine on a mid laptop.

## Round 2 (3D builder, 2026-12-06): art-director fix list (hq-realism-r1.md, 6.5/10) applied
Files: `real.js`, `kit.js`, `stage.js`, `buildings/hq.js`. Textures still all procedural; nothing committed.

Done, in the director's order:
1. Asphalt: patches are soft irregular blobs 7% darker (blur 6 px), max 2 per texture; the black rectangle patches on the road are gone.
   Tyre-wear band in the aisle NOT done (needs a soft-edged decal).
2. Blue metal: `#22508f`, roughness 0.55, metalness 0.15; texture tile = full wall height 6.8 m (seam stripe gone, seam now faint);
   rib shading 1.06/0.9.
3. Cars (`kit.js carReal`, used by any building that sets `b.remap`): bevelled side-profile body with wheel arches, raked greenhouse
   at 86% width under a 70%-width roof, black inset tyres with rim centres, sedan 1.42 / SUV 1.64 / pickup 1.76 m tall,
   `MeshPhysicalMaterial` clearcoat paint, mix 30 black / 25 grey / 20 off-white / 15 silver / 5 red / 5 navy (new `PAINT` keys).
4. Contact shadow: second tighter pad under each car; `WALL.base` 0.4 over 0.6 m; coping 0.5 x 0.16 m (a shadow line under it).
5. Fence: the chain-link texture was never applied (`maps()` got the texture, not `{map}`), which is why it rendered as solid white
   panels. Fixed, plus thin wire (1024 px, 2 px), grey `#6f7479`, opacity 0.45, no depth write.
6. Ground context: farmland ring (fades in 120 to 190 m, big tone patches and furrows), ~200 tree-line cones and crowns at
   250 to 400 m, four light-grey neighbour warehouses, fog 150/650 (`config.fog`, `stage.js`).
7. Glass: near-black `#1c2329`, Fresnel `MeshPhysicalMaterial`; arch recess is a `#0e1012` void behind it.
8. Block: jitter 0.98 to 1.02, mortar `#a2998a`, large faint blotches, bump 1.4, base `#a89a82`, streak 0.14.
9. Trees: bark `#5e5348`, birch trunk `#b8b3a8`, crossed twig alpha cards (own UVs: `b.keepUV`) on the three big trees.
10. Sky: overcast zenith `#9fb0c4` / horizon `#dfe3e6`, wide cloud bands, 2 px blur; rig: sun 2.2, hemi 0.75, env 0.8, exposure 1.0,
    shadow radius 4. The equirect background showed a bright vertical streak along its seam (atan branch cut), so the sky is now
    drawn as a camera-following sphere (`stage.skyDome`).
11. Dock: seals `#26282b` and slimmer, sign 3.0 x 1.4 m over a dock door clear of the downspout, small steel wall packs with
    light lens, grey foreground boxes removed.
12. Fieldstone: irregular polygons 0.15 to 0.45 m, dark joints, 10% tan; people: four 1.75 m figures by the entries; ADA squares are
    discs with a glyph. Shot harness: viewport 1100 so the 1600 x 1000 frame has no grey band; two street-level shots added.

Not done: GTAOPass, rain streaks per bay beyond the shader's, dusk fixtures glow, tyre-wear band.
Checks: `node --test` 189/189, check-site PASS on `/tour.html`.

Shots in `.work/shots/hq-r2/` (same cameras as hq-r1, `node .work/hq-shots.mjs .work/shots/hq-r2`): `0-home-view`, `1-front-entry`,
`2-dock-side`, `3-aerial`, `4-facade-close`, `5-gable-corner`, `6-west-wing`, dark `0-home-view-dark`, `3-aerial-dark`, and the
new pass/fail pair `7-street-front` (cam 2.4 m, FOV 45, vs photo 100711) and `8-street-se` (vs 100736).

## Round 3 (3D builder, 2026-12-06): art-director fix list (hq-realism-r2.md, 7.0/10) applied
Files: `real.js`, `kit.js`, `buildings/hq.js`. Procedural only, nothing committed. `node --test` 189/189, check-site PASS on `/tour.html`.
Shots in `.work/shots/hq-r3/` (identical cameras to hq-r2, dark `0-home-view-dark`, `3-aerial-dark` re-shot).

1. **Colour space.** Audit: every colour canvas map already went through `tex()` with `colorSpace = SRGBColorSpace` (block, rib, stone, concrete,
   asphalt, lawn, roof, door, chain, twig, farm, sky, logo); bump maps are linear. So the fix was a no-op and the electric blue was ACES
   darkening and saturating a deep base (`#22508f` rendered `#0d397a`). Fixed by value: rib base `#54698e`, measured mid-wall
   `#3b527a` (shade) and `#506589` (sun), target `#34507a` to `#3c5a86`. Anisotropy 16 on all textures (moire fix, item 9).
2. **Block hue.** Base `#857b6d`, mortar `#7c7264`; measured shot 7 `#8f8475` to `#9c9282` (target `#8a8072` to `#958a7a`). Arch surrounds untinted
   (no weathering, so a touch lighter).
3. **Sky.** 3072 x 1536 canvas: hazy `#dfe3e6` band below 8 deg, blue gaps `#8ea6c4`, about 210 cloud clusters from 8 to 66 deg (tops
   `#eef0f2`, undersides `#a9b0b8`), wider near the horizon. The env map stays uniform overcast. Clouds are soft (texture magnified), not crisp.
4. **Lawn.** Base `#667f39`, three big dry blotches per tile (`#7d8f45` to `#8c8a55`), noise +-6 %; measured `#6d8841` to `#7b9048` (target `#6f8a40` to `#7d8a4a`).
   Kerb strip NOT done (needs geometry). Farmland ring made greener to meet the lawn.
5. **Road.** Lightning cracks replaced by 1 px faint hairlines under 1.5 m; repair blobs base x 0.85, blur 10 px; two soft worn-track bands per tile;
   road base `#55565a`, lot `#2c2e31`. Manhole discs NOT done.
6. **Trees.** Crossed cards gone: about 12 round-alpha cards of 2 to 3.5 m at the level-2 branch tips (random yaw, tilt +-30 deg), twig `#6b5f55` with 20 % `#9a9088`,
   no hole; young trees get one 1.2 m card. Still reads as clumps at 30 m.
7. **Cars.** Roof box a shade darker (it mirrored the bright sky, the "white roof boxes"); car clearcoat env 0.7; glass `#15191d`, roughness 0.05, env 1.2;
   bevel 3 segments; paint 35 black / 25 grey / 15 white / 10 silver / 10 red / 5 slate. Shoulder crease NOT done. Still boxy at street height.
8. **Dock seals.** Sides 0.25 m, header 0.35 m, `#2f3134` rough 0.9, 0.05 m darker inner strips, black 0.1 x 0.3 x 0.25 m bumpers.
9. **Stone / moire.** Stone `#7a7b7c` to `#959189`, joints `#55524d`; anisotropy 16 (rib moire).
10. **Distant context.** Far conifers two-tone, half the far trees are low flattened deciduous clumps (`#5a5a4a`), warehouses get a darker parapet line and 3 dock doors.

Known gaps: car silhouettes, soft sky, kerb-edge lawn strip, manholes, shoulder crease, tree crowns still clumpy.

## Round 4 (3D builder, 2026-12-06): art-director fix list (hq-realism-r3.md, 7.4/10) applied
Files: `kit.js`, `real.js`, `buildings/hq.js`. Procedural only, nothing committed. `node --test` 189/189, check-site PASS on `/tour.html`.
Shots in `.work/shots/hq-r4/` (identical cameras, dark `0-home-view-dark`, `3-aerial-dark`). HQ: 92 draw calls, about 139k triangles, 95 geometries.

1. **Cars (`kit.js carReal`, `carParts`).** Built once per kind (sedan 4.85 m, SUV 4.9 m, compact SUV 4.4 m; the pickup is gone) and cloned per car.
   Lower body = the director's side profile (corners rounded with two Chaikin passes, wheel arches cut in the lower edge) extruded and bevelled
   with `bevelOffset -bevel` so the silhouette keeps its size, creased normals, a small tumblehome loop on the upper body. The cabin is a separate
   loft (roof 82 % of the base width, raked windscreen and backlight) with glass quads inset on windscreen, backlight and both sides (B-pillar gap),
   body-colour roof, no roof box. Dark cladding band (0.22 / 0.30 m) wrapping the arches and both bumpers, dark wall behind the wheels, tyres 0.24 m
   wide with rim discs 4 cm inside the body, lamps, mirrors, grille, SUV roof rails. Paint: clearcoat 1 / 0.08, rough 0.4, metal 0.35. Placement:
   yaw +-2.5 deg, offset +-0.25 m, about 22 % of far bays empty, and the front row of shot 7 is forced to black sedan, grey SUV, red compact SUV, white compact SUV.
2. **Trees (`hq.js bigTree`, `young`, far clumps; `real.js twigTex`).** Big trees 16, 17, 15 m: pale trunk `#8a8279` forking at 2.7 m, four-level recursive skeleton
   (3 children, 25 to 40 deg, length x 0.7, radius x 0.6, children leave at the end, 3/4 and 1/2 of the limb), every segment two tapered sub-segments with a +-8 deg bend,
   branches darken to `#6b625a`. Crown = 130 twig cards of 1.9 to 3.1 m (scaled by height) inside an ellipsoid at 0.62 h (radii 0.37 h x 0.33 h), biased to the
   outer shell (`0.4 + 0.6 cbrt`), random roll and tilt. Card texture: 30 fractal sprays (depth 5, 2 to 3 children, +-35 deg, 0.72 x) in any direction, soft halo copy
   underneath so a minified card keeps alpha, radial falloff; `alphaTest 0.3`, no alpha-to-coverage (it dithered). Young trees: staked trunk and 4 to 5 tapered
   whips, no card. Far deciduous clumps: 3 to 4 smooth squashed icospheres `#6e665c`.
3. **Lawn.** Dormant turf: base `#707245`, green blotches (4) and straw blotches (3) of 6 to 12 m, +-7 % grain, 1 px vertical streaks at 6 %. Measured in shots 7 and 8:
   `#787c4b` to `#81784e` (target `#76784a` to `#7e7a50`). 0.4 m darker edge strips (`#646843`) along the kerbs and walks (boxes 2 cm proud, not polygonOffset). Farmland ring retinted to meet it.
4. **Road.** Street base `#403d3a`, soft lighter patch rectangles, wet-look stains (blur 14 px), mid-frequency mottling, denser aggregate, three long 2 px sealed cracks per tile.
   Measured `#3c3a37` / `#373534` (photo `#3d3936`). Lot stays `#2c2e31`. Manholes: two on the street (lid `#4e4438` in a `#3a3530` ring) and one on the front lawn in a `#8a8780` collar.
5. **Clouds.** 1700 clusters of 6 to 12 small discs (radius 6 to 24 px), grey base `#a4abb4` under white tops `#f2f3f5` offset up a quarter radius, smaller and flatter toward the
   horizon, stretched by 1/cos(el) toward the zenith, blur 1.5 px, blue gaps left. Reads as separate cumulus cells (15+ in shot 8), still more fair-weather than the photos' overcast deck.
6. **Dock seals.** Side pads 0.30 m deep and head pad as bevelled extrusions with a foam texture (lighter top 10 %, pleats every 0.12 m), yellow `#c9a227` guide stripe on each side pad.
   (`RoundedBoxGeometry` is not vendored, so the extrusion bevel does the job.)
7. **Rib wall / fence.** Blue metal bump 1.2 to 0.45, roughness 0.6, metal 0.12: the pale wash and moire on the west wall are gone in shot 6. Chain-link melts into a flat 12 % veil between 18 and 40 m (shader),
   which removes the fence moire.
8. **People.** Shirts navy, khaki, grey, white; jeans or dark trousers; two figures stand on the front walk turned along it.

Known gaps: car glass and trim are very dark in the aerial; clouds are cumulus not overcast stratocumulus; crown cards read as flat leaves from under 15 m; no shoulder crease on the cars; hotspot, fallback and reduced-motion code untouched.

## Round 5 (3D builder, 2026-12-07): art-director fix list (hq-realism-r4.md, 7.7/10) applied
Files: `real.js`, `kit.js`, `stage.js`, `buildings/hq.js`. Procedural only, nothing committed. `node --test` 189/189, check-site PASS on `/tour.html`.
Shots in `.work/shots/hq-r5/` (identical cameras, dark `0-home-view-dark`, `3-aerial-dark`).

1. **Trees.** `twigTex` is now a greyscale alpha map (`alphaMap`, no colour channel, so no bleed): 12 fine sprays, 1 px tips to 2 px base, light 0.6 px blur, no halo copy. Crown
   material `r_twig`: purple-grey `#37333d`, `alphaToCoverage` (MSAA) with alpha boosted 2.2x in the shader so far cards fade to a thin haze, not leaf shapes. 70 cards per tree (was 130).
   A fifth skeleton level of thin twigs (about 2 cm) added; bark `#4a423c`, trunk and first limbs `#756e66`. Sky shows through the crown in shot 6; shot 8 reads as lace.
2. **Overcast sky.** `makeSky`: base `#d3d6dc` over the dome, hazy horizon, 460 elongated soft rolls (4:1, blur 16 px, grey underside `#9ea6b0`, lighter tops), a few thin `#9fb3cc` gaps only above 30 deg,
   no puffs, no drop shadows; env map greyed to match. Rig: sun 2.2 to 1.4, hemisphere 0.75 to 1.2, env 0.8 to 1.0. three r170 `PCFSoftShadowMap` ignores `shadow.radius`, so `applyRig` switches to
   `PCFShadowMap` for realistic buildings (radius 6, diffuse smudges) and back for the others. The Home hero's per-frame sun line now uses the rig value for realistic buildings.
3. **Cars.** New 2015+ specs: nose leading edge 0.92 m on a fascia leaning back 20 deg, short hood, windscreen about 28 deg, high beltline, rear tailgate with a spoiler lip, 3 Chaikin passes
   (rounded nose and shoulder), crease angle 60 so no hard shoulder crease, roof with a 5 cm crown (subdivided plane), wheels r 0.36 to 0.38 in arches 4 cm larger, five-spoke rims
   (silver ring, dark well, hub), lamps and grille follow the leaning fascia, cladding thinner (0.25 / 0.18 m), glass `#1c232b` env 1.4, paint rough 0.32 metal 0.45.
4. **Lot.** Base `#3a3b3e` (measured `#3a3c40` to `#414348`), paint multiplier 0.8, worn-through flecks and scuffs baked into the paint alpha (`stage.bakePaint`), ADA discs `#3e63a8`.
5. **Wall colour.** The pale west wall was the sun-lit side of a brighter rig, not a different material. Blue base `#42587f`, rough 0.8: west `#546e9a`, dock `#334a74` (targets `#506589` / `#3b527a`). Block base `#7e7468` after the rig change.
6. **Dock seals.** Head pad top `#4a4c50`, pad roughness 0.6, 4 cm dark shadow strips where each pad meets the wall.

Known gaps: cars are still a little long and low in the greenhouse (cabin sides are flat quads, no arched roof profile); crowns lit from above look pale lavender in the aerial; cloud rolls have no
parallax or motion; hotspot, fallback and reduced-motion code untouched.

## Round 6 (3D builder, 2026-12-07): art-director fix list (hq-realism-r5.md, 7.9/10) applied
Files: `kit.js`, `real.js`, `stage.js`, `buildings/hq.js`. Procedural only, nothing committed. `node --test` 189/189, check-site PASS on `/tour.html`.
Shots in `.work/shots/hq-r6/` (identical cameras; dark `0-home-view-dark`, `3-aerial-dark`; car close-ups `car-closeup-34.png`, `car-closeup-side.png`, and the set `.work/shots/hq-r6-cars/`,
with the r5 car for comparison in `.work/shots/hq-r5-cars/`; scripts `.work/hq-car-closeup.mjs`, `.work/r6/*`). HQ: 95 draw calls, about 201k triangles (was 92 and 139k; cars about 2.8k each, crowns 130 cards).

**Why the cars looked unchanged in r4 and r5 (root cause).** Not a stale build: the server sends `no-store`, `carParts` is an in-memory per-page cache, `hq.js park()` is the only caller and
goes `b.car -> carReal -> carParts`, the shots' cameras do show the front-row cars, and a close-up of the r5 build shows the r5 details (five-spoke rims, leaning fascia). The new code WAS live. The
problem is that r4 and r5 only re-tuned the numbers of one construction: a side-profile extrusion plus a cabin made of five flat quads (windscreen, backlight, two flat side quads, a flat roof)
sitting on a full-width slab with a dark cladding band. Any spec change (nose 0.92 m, 28 deg windscreen, 3 Chaikin passes) moved vertices by centimetres but left the silhouette a tall flat
glasshouse with square side glass on a box, so shot 7 still read as 80s wagons. Also visible in the r5 close-up: the roof rails and the mirrors floating as separate cubes.

1. **Cars rebuilt (`kit.js carLoft`, `carParts`, `carReal`).** One lofted skin per car through about 48 cross-sections (every 22.5 deg round each wheel arch, dense at the ends), 22 points per section:
   flat underbody, rounded lower corner, rocker cladding, widest point, beltline, glass with 11 deg of tumblehome (0.19 m in per m up), roof edge, arched roof. Side profile = monotone-cubic keyframes
   for roof height, beltline and width taper, so the roof arches (peak over the front seats, falling to the tailgate), the rear glass kicks up and the beltline rises to the rear. Faces are sorted by
   section and ring segment into paint, glass (side glass with a B-pillar, windscreen, backlight), cladding, dark underbody and headlamp lens, so the pillars are real paint. Five shapes: `sedan`, `sedan2`
   (shorter, taller), `suv`, `csuv`, `xsuv` (2 sedan, 3 crossover; KINDS in hq.js). Roof rails on about 1 car in 6 (crossovers only), none elsewhere. Wheels 0.35 to 0.375 m in arches 4 cm larger,
   cladding 0.1 m (sedan) to 0.2 m (crossover) following the arch flares so paint carries down the doors. Front row of shot 7 unchanged in order (black sedan, grey SUV, red and white compact SUV).
   Verified by a close-up (side and 3/4) next to the r5 car: arched roof, small side glass in pillars, rounded shoulder and nose.
2. **Tree crowns (`real.js twigTex`, `hq.js bigTree`, `r_twig`).** Crown cards: 130 per big tree, volume-filled (`0.2 + 0.8 cbrt`) in an ovoid 0.8 H wide with its base 0.29 H (4.6 m on 16 m), card
   texture now has a faint soft 16 % haze under 14 fine sprays, colour `#403b3a` (the brief's `#6e6870` rendered near-white under this light), alpha boost 1.6x. Courtyard trees are birch: bark `#cfcac2`
   with dark horizontal flecks from a world-space hash in the shader (trunk and first limbs).
3. **Contact and AO (`kit.js`, `stage.js`, `hq.js`, `real.js`).** A soft dark blob decal under each car (`r_blob`, alpha map `blobTex`, 2.7 x 5.9 m, 80 %); gradient strips (`r_ao`, `aoTex`) on the ground
   at the foot of every wall (1.8 m) and up the wall (0.6 m), and 0.55 m on the asphalt side of the lot and street kerbs. Both are `overlay` materials: stage.js blends them, no depth write, their own
   polygon offset (`userData.offset`), opacity from `userData.opacity` times the fade. The existing baked contact pads stay under the cars (slightly larger footprint).
4. **Lot paint (`stage.bakePaint`, `rig.paint`).** Stripes 10 cm, paint multiplier 0.66 (about `#b4b3ac`), 3 to 5 gaps of 5 to 20 cm worn out of each stall line (HQ only, flag `gaps`).
5. **Windows (`r_glass`).** Vertical reflection gradient in the shader: sky-grey (`#333c45`) toward the top of the pane, dark at the sill.

Not done: SSAO (decals instead), a 5 cm glass inset (the frames already stand proud of the glass), animated people. Known gaps: the cars' noses are still a little faceted at 22.5 deg stations, no door handles or
shut lines, headlamps are plain dark lenses, crowns in the aerial read pale lavender, tri count rose by about 60k.

