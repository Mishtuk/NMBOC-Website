# HQ realism check, round 3 (art director, 2026-12-06)

Looked at: `.work/shots/hq-r3/*` next to `hq-r2/*`, judged on `7-street-front` vs photo 100711 and `8-street-se` vs
100736 (`downloads/refs/hq/`), plus `0`, `1`, `2`, `6`. Read the Round 3 section of `hq-build-r1.md`. Pixel samples taken
with System.Drawing (listed under "Samples").

**Overall: 7.4 / 10. Fails the 8 bar.** Colour landed. The block is now taupe-grey, the dock-side blue is a believable
painted metal, and there is a sky with cloud in it. That cleared the "wrong colours" layer. What is left is **objects that
read as toys**: cars are still extruded wedges with flat roofs, and the trees still look like stick figures holding
dandelion heads. With colour fixed, those two now carry most of the CG look. Next after them: the lawn is a spring/golf green
against the photos' dormant olive-brown, and the clouds are a few huge airbrushed blobs, not a stratocumulus deck.

## Scores (r2 in brackets)
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8.5 (8.5) | Unchanged, right. |
| Facade materials | 7.5 (6.5) | Block hue landed (mid-wall `#8c8376`; photo is slightly warmer `#7f6e57`, acceptable). Front-gable blue landed (`#52678c` sun side). West-wing side wall in shot 6 is still pale washed blue with visible rib moire. Fieldstone calmer, OK. |
| Windows / glass | 7 (7) | Unchanged. Arches flat black. Fine at street range. |
| Roof / parapets | 8 (8) | Fine. |
| Dock side | 7 (6.5) | Blue right, bumpers in. Seals still read as thick black picture frames: no depth, no fabric shading. |
| Site | 6 (6) | Lawn too green and saturated (render `#6f8b40`/`#779146`, photo `#7e7f4e`/`#7c6e47`). Road too light and clean (render `#53555a`, photo `#3d3936`, which is darker with lighter grey patching and dark wet-look blotches); in shot 8 the street reads as a blank grey plane. No manholes. **Cars**: still box-plus-box, flat roof slab, no windscreen rake, the white "pickup" silhouettes read like toys; front row in shot 7 is still mostly white/silver. **Trees**: straight equal-thickness sticks with a sharp elbow, tan pompom cards at the tips; the photos show tall (about 2x building height) dense, fine-twigged grey crowns that read as one soft mass. |
| Lighting / shadows / tone | 7 (6.5) | Sky now has cloud and blue (landed), but it is 3 to 4 giant blurred ovals; the photos show many smaller layered cumulus with crisp-ish tops and darker grey bases. Overall tone otherwise right. |
| Scale cues | 7.5 (7.5) | Unchanged. |

## Round-2 fixes: what landed
| # | Fix | Status |
|---|---|---|
| 1 | Colour / blue metal | Landed (by value; dock and gable read right) |
| 2 | Block hue | Landed |
| 3 | Sky with cloud | Partly: cloud present, shapes too big and soft |
| 4 | Lawn | Hit the number I gave, but the number was too green: my miss. Retarget below |
| 5 | Road | Partly: cracks gone, but too light and featureless; manholes not done |
| 6 | Tree crowns | Not landed visually: cards cluster at tips and read as pompoms |
| 7 | Cars | Partly: paint mix and glass in, silhouette unchanged, still toys |
| 8 | Dock seals | Partly: sized right, still flat black frames |
| 9 | Stone / moire | Stone landed; rib moire still on west-wing side wall (shot 6) |
| 10 | Distant context | Landed, fine for its job |

## Fix list for round 4 (ranked, most realism per effort first)

1. **Cars, rebuild the silhouette** (`kit.js carReal`). Build every body from a **side-profile Shape, extruded across the
   width**, not from stacked boxes.
   - Profiles (x along length, y up, origin at the front ground point). Wheel arches are cut as `absarc` holes in the lower edge.
     - Sedan 4.85 x 1.85 x 1.45 m: points (0,0.35) (0.05,0.62) (0.9,0.78) hood line, (1.75,0.85) windscreen base,
       (2.55,1.42) roof front, (3.6,1.42) roof back, (4.35,0.98) trunk lid, (4.85,0.92), (4.85,0.35). That gives a
       windscreen raked about 30 deg from horizontal and a backlight about 25 deg.
     - SUV 4.9 x 1.95 x 1.75: (0,0.45) (0.05,0.85) (1.1,1.0) (1.65,1.08) (2.35,1.72) (4.55,1.70) (4.85,1.15) (4.9,0.45).
       Windscreen about 55 deg from horizontal, near-vertical tailgate.
     - Compact SUV 4.4 x 1.8 x 1.62 (same shape scaled). Drop the white pickup-cab variant entirely.
   - `ExtrudeGeometry` depth = width - 0.12, `bevelEnabled`, bevelThickness 0.06, bevelSize 0.06, bevelSegments 3.
     **Tumblehome**: after building, loop over position vertices and, for y > beltline (sedan 0.95, SUV 1.10), scale z
     toward the centre by `1 - 0.14 * (y - belt) / (roof - belt)`. That one loop is what makes it stop reading as a box.
   - Greenhouse glass: the same profile clipped above the beltline (second Shape: the window outline inset 0.06 m from
     the pillars), extruded at width + 0.01 so it sits just proud of the body sides, material `MeshPhysicalMaterial`
     `#101317`, roughness 0.05, envMapIntensity 1.2. Leave a 0.10 m B-pillar gap (two window shapes) so it is not one black band.
     The roof stays body colour, with **no** separate roof box (that box is still what shows white in shot 7).
   - Lower trim: a 0.22 m band `#1b1c1e` roughness 0.8 along the rocker and both bumpers (SUVs: 0.30 m, wraps the arches).
   - Wheels: tyre `CylinderGeometry(0.34, 0.34, 0.24, 20)` `#1a1a1a`, rim disc r 0.22 `#9a9ea3` metalness 0.8, set
     0.04 m inside the body face, inside a black arch recess (a half-cylinder `#0c0c0c` BackSide, r 0.40).
   - Lights: head 0.28 x 0.10 planes `#e6e8ea` emissive 0.1 at the front corners; tails 0.30 x 0.10 `#7a1212`. Mirrors 0.18 x
     0.12 x 0.06 boxes in body colour at the A-pillar base.
   - Paint: `MeshPhysicalMaterial` clearcoat 1, clearcoatRoughness 0.08, roughness 0.4, metalness 0.35 (metallics 0.6).
   - Placement: random yaw ±2.5 deg and ±0.25 m offset in the bay; about 15% of bays empty. Shot 7 front row
     left to right must read: black sedan, dark-grey SUV, red compact SUV `#8e1f1f`, white compact SUV (100711).
   - Done check: in shot 1 the nearest SUV shows a raked windscreen, side windows narrower than the body, and dark lower
     cladding. The reviewer should not be able to name it a "box".

2. **Trees, crown as a volume, not tip pompoms** (`hq.js` tree builder; the big front trees and the far deciduous clumps).
   - Size: the mature front trees in 100711/100736 are 15 to 18 m tall (about 2x the 7.5 m parapet), crown 12 to 14 m wide,
     trunk forks low (2 to 3 m). Scale the current ones up to that.
   - Branch skeleton: recursive, 4 levels. Children per node 3 (level 0 to 1: 2 to 3), child angle 25 to 40 deg off the parent,
     length ratio 0.7, **radius ratio 0.6 and taper inside each segment** (`CylinderGeometry(rTop = 0.7 r, rBot = r)`).
     Each segment is 2 sub-segments with a ±8 deg random bend, so there are no straight sticks or sharp elbows. Trunk r 0.25 to 0.3 m,
     colour pale grey-brown `#8a8279` (the photo trees are birch-like, pale), branches darken to `#6b625a`. Merge per tree
     (`BufferGeometryUtils.mergeGeometries`).
   - Twig mass: delete the tip cards. Fill an **ellipsoid crown envelope** (centre at 0.62 h, radii 0.45 w, 0.33 h) with
     40 to 60 alpha cards per tree, 2.5 to 4 m each, positions random inside the ellipsoid but biased to the outer 60% of the radius
     (`r = R * (0.4 + 0.6 * Math.cbrt(Math.random()))`), random yaw, tilt ±35 deg, `DoubleSide`, `alphaTest 0.35`,
     `depthWrite true`. Card texture (512 px, transparent canvas): draw a recursive fractal twig spray from the bottom centre:
     depth 6, 2 to 3 children, angle ±35 deg, length 0.72x, line width from 3 px down to 1 px, colour `#5e564f` at alpha 0.9.
     Multiply by a radial alpha falloff so the card edge never shows. With that many cards the crown reads as a soft grey
     haze with branches visible through it, as in the photos.
   - Young staked trees: keep them (they match 100736), but give each 4 to 5 tapered whips and no card.
   - Far deciduous clumps: same idea at low cost, 3 to 4 merged squashed icosahedrons (detail 1, `flatShading false`) `#6e665c`
     at alpha 0.85, not flat grey balls.

3. **Lawn retarget to dormant turf** (`real.js` grass). The photos are late-autumn/winter: base `#7a7c4c`, green patches
   (about 40% area, low-frequency blotches of 6 to 12 m) `#6c7a42`, straw/brown patches (25%) `#867650`, per-pixel noise ±7%,
   plus a fine directional stripe noise (1 px vertical streaks at 6% contrast) so it is not felt-like up close. Darker
   `#5f6340` 0.4 m strip at kerbs and walk edges (a second thin plane on top, offset 0.005 m, `polygonOffset`).
   Rendered target in shot 7 and shot 8 foreground: `#76784a` to `#7e7a50`. Farmland ring follows.

4. **Road and lot surface** (`real.js asphaltTex`). Street base `#45423f` (warm dark), with 4 to 8 large lighter
   patch rectangles per 30 m (`#5a5854`, slightly rotated, soft 3 px edge) for old patching, and 6 to 10 dark irregular blotches
   (`#2f2d2b`, blur 14 px, alpha 0.6) for the stains. Keep the hairline cracks but run 2 or 3 long sealed cracks per tile as
   2 px `#2a2826` meandering lines (real crack sealant reads as dark, wider lines; see 100736 foreground). Lot stays fresh
   `#2c2e31`. Add 2 manhole covers on the street (disc r 0.4 `#4e4438` with a 0.05 m `#3a3530` ring) and one on the front
   lawn (r 0.45, concrete ring `#8a8780` r 0.6) at the spot in 100736.

5. **Clouds, smaller and layered** (`real.js makeSky`). Replace the large-blob pass with 3 layers on the 3072 x 1536 canvas:
   (a) 400 to 600 cumulus puffs, each a cluster of 6 to 12 overlapping circles r 20 to 70 px, top half `#f2f3f5`, bottom
   third `#a4abb4` (draw the dark base first, then the white offset up 25% of r), blur only 3 to 5 px. (b) Puff size scales
   with elevation (horizon puffs flattened 0.35 in y and 0.5x size), which gives perspective. (c) Gaps of `#8ea6c4` showing
   through about 25% of the dome above 15 deg. Target in shot 8: at least 15 distinct cloud cells visible, edges readable.

6. **Dock seals as foam** (`hq.js` rear). Give the side pads depth: 0.30 m deep boxes, front face `#2a2c2f`, with a
   vertical gradient canvas map (top 10% lighter `#3a3c40`, faint vertical pleat lines every 0.12 m at 8% contrast) and a
   0.08 m bevel (`RoundedBoxGeometry`, which is in three/examples). Header pad the same, lighter yellow guide stripe 0.05 m
   `#c9a227` near the bottom of each side pad (very common on real seals). It stops reading as paint.

7. **West-wing rib wall** (`real.js ribbedTex`, west-wing material). Shot 6 side wall is pale and moire. Same base
   colour as the dock wall (`#54698e`), and use a **normal/bump-only** rib on that wall with the rib period at least
   8 texels at the texture's mip 0; if moire persists, fade bump scale with distance (set `bumpScale` 0.4) and use
   `LinearMipmapLinearFilter`. Fence mesh in shot 6 shows moire too: same fix (or swap to a 50% alpha grey plane past 25 m).

8. **People** (minor, `kit.js`). Black capsules at the door read as mannequins. Give them 3 to 4 tints (navy, khaki,
   grey, white shirt `#d8d8d4`, jeans `#3c4a5e`), split torso and legs, and turn half of them to walk along the walk, not
   stand in doorways. Low priority.

Pass bar for round 4: overall 8, no area below 7, on shot 7 vs 100711 and shot 8 vs 100736. Items 1 to 3 should reach
about 7.9; with 4 and 5, 8+. Cars and trees are where most of the gain is.

## Samples (render vs photo)
| Spot | Render r3 | Photo |
|---|---|---|
| Lawn foreground | `#6f8b40`, `#779146` | `#7e7f4e`, `#7c6e47` |
| Block mid-wall | `#8c8376` | `#7f6e57` / `#766d63` |
| Blue gable | `#52678c` | `#46596c` to `#4f5562` (cloud-lit, greyer) |
| Street | `#53555a`, `#5a5c62` | `#3d3936` |
