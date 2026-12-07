# HQ realism check, round 1 (art director, 2026-12-06)

Looked at: `.work/shots/hq-r1/*` (renders) and `base/*` (before), against owner screenshots 100711 (front), 100736
(south-east), 100821 (rear) and the realism sheet in `docs/research/hq-reference.md`. Read `docs/review/hq-build-r1.md`.

**Overall: 6.5 / 10. Fails the 8 bar.** A big step from the base (flat cartoon, 3/10): the materials pipeline is right and
the massing is right. What still reads as CG is mostly *around* the building: toy cars, endless tiled ground to the horizon,
black rectangles on the asphalt, solid-looking fence, stick trees and a saturated electric blue. Fix those and it reaches 8.

## Scores
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8 | Footprint, heights, wing/block step and gable pitch match the aerial and 100711/100736. |
| Facade materials | 6.5 | Block reads as large-scale "brick wallpaper": courses too contrasty, too even; real wall reads almost smooth from 30 m. Blue metal is too saturated (royal, not #1f4f9e) and has a horizontal seam stripe at 3.6 m that the real wall does not show. Fieldstone wainscot is a regular grey checker, not fieldstone. |
| Windows / glass | 6 | Inset, frames and sills are right. Glass is a flat opaque blue (#4f677d + low env); arch glass reads as a painted blue panel. Real glass is near-black with a soft sky reflection at the top. |
| Roof / parapets | 7.5 | Membrane, faded east section, RTUs, fans all good. Coping slightly too thin and has no shadow line under it at street distance. |
| Dock side | 6 | Doors, bollards, aprons present. Seals are pure-black thick frames; sign is ~2x too big vs 100821; foreground grey boxes in shot 2 read as unlabelled blocks; same blue/seam problem as above. |
| Site | 5 | Biggest gap. Cars are boxy toys with tall cabins and no rounding; asphalt "sealed patches" are hard black rectangles; fence renders as solid white panels at distance (shot 6); lawn tiles to the horizon with visible repetition and no context (no tree lines, roads or neighbour warehouses); ADA marks are solid blue squares. |
| Lighting / shadows / tone | 6.5 | ACES + sky env is right. Sky background is flat pale grey with a dither pattern; no contact darkening where walls, cars and posts meet the ground; whites (cars, downspouts) clip. |
| Scale cues | 6 | Door and window sizes right, but no people, cars too tall (cabins), wall packs read as black holes, and the shots are taken from 6 to 8 m height so nothing feels human-scale. Every shot also has a ~100 px grey band at the bottom (harness viewport). |

## Fix list (most realism per effort first)
1. **Asphalt patches** (`real.js asphaltTex`): replace rectangle patches with irregular blobs (polygon of 8 to 14 jittered
   points, or overlapping `blotch` circles), patch colour only 4 to 8% darker than base (`base * 0.93`), soft 6 px edge
   blur (`ctx.filter = 'blur(6px)'`). Cap `patches` at 2 for the lot. Tyre-wear: a 2.5 m wide darker band (-5%) along the
   aisle centre in `hq.js`.
2. **Blue metal** (`hq.js T.blue`, `T` for the gable building): base `#22508f` (not `#1b4688`), roughness 0.55, metalness
   0.15 (currently 0.4 / 0.35, which makes it glow royal). On the bar's walls set `th` = the full wall height (6.8) so the
   seam stripe disappears (real panels run full height); keep 3.6 only on the gable building if wanted. Rib pitch 0.3 is
   right; lower rib shading contrast in `ribbedTex` from slope 1.12/0.8 to 1.06/0.9 to kill moire at distance.
3. **Cars** (`kit.js car()`): sedan height 1.45 m, SUV 1.70 m, pickup 1.85 m (now visually ~1.9 to 2.1). Taper the
   greenhouse: top of cabin 70% of body width and 55% of body length, windscreen raked ~30 deg (use a `ExtrudeGeometry` side
   profile with 6 points instead of stacked boxes, bevelSize 0.05). Body `r_car` roughness 0.25, metalness 0.6, clearcoat
   via `MeshPhysicalMaterial` clearcoat 0.6. Visible black tyres 0.66 m dia inset 0.15 under arches. Paint mix to match
   100711: 30% black `#1a1b1e`, 25% grey `#6b6f74`, 20% white `#d9dadb` (not `#ffffff`, it clips), 15% silver `#a9adb2`,
   5% red `#8e1f1f`, 5% dark blue `#1f2d4a`.
4. **Contact shadows / AO** (`stage.js`, `kit.js car()`): a blurred dark quad under every car (4.9 x 2.1 m, radial alpha
   0.55 at centre to 0, `depthWrite:false`, y 0.02), and under light poles, hydrant, bollards. Wall bases: raise `WALL.base`
   to 0.4, `baseH` 0.6. If budget allows, `GTAOPass` (radius 1.5, intensity 0.8) only for the realistic rig.
5. **Fence** (`hq.js r_chain`): at distance mip levels average to solid light grey. Set `color '#6f7479'`, `transparent:
   true`, `opacity 0.45`, `depthWrite:false`, keep `alphaTest 0.02`, and in `chainTex` draw wire lineWidth 2 (not 4) on a
   1024 canvas so mesh coverage is ~20%. Target: reads as a faint grey haze, cars behind clearly visible (100821).
6. **Ground context** (`stage.js` realistic ground / `hq.js config.ground`): stop the lawn texture at ~120 m from the
   site; beyond it a farmland plane with large-scale tone variation (2 or 3 low-frequency noise blotches 40 to 80 m,
   `#8a8a5a` to `#a59a6a`), a dark tree-line ring (boxes or instanced cones, 8 to 14 m tall, `#3a4632`, 250 to 400 m
   out), two or three neighbour warehouse boxes (light grey `#b8b6ae`, 6 m tall, 60 x 40 m) to the east and north, and fog
   `near 150, far 650` with fog colour = sky horizon. This removes the "model on an infinite carpet" read in shots 0 and 3.
7. **Glass** (`hq.js r_glass`, `r_tintg`): colour `#1c2329`, roughness 0.04, metalness 0.0, `envMapIntensity` 1.0, and
   use `MeshPhysicalMaterial` with `reflectivity` 0.5 / `ior` 1.5 so reflection is Fresnel (bright at grazing, dark head-on).
   Inside each arch recess add a dark interior plane 0.6 m behind the glass `#0e1012`, so the arch reads as glass, not paint.
8. **Split-face block scale** (`real.js blockTex`, `hq.js r_tan`): keep 0.4 x 0.2 courses but cut per-block brightness
   jitter from `0.95 + 0.1` to `0.98 + 0.04`, mortar `#a2998a` (closer to block), blotch alpha 0.03 to 0.06 over larger 150
   to 300 px radius; bump 2.2 to 1.4. Wall base colour `#a89a82`. From 30 m the courses should be barely visible, as in
   100711. Add 3 to 4 large-scale vertical rain streaks per bay via `weather()` (`streak` 0.14).
9. **Trees** (`hq.js` branching tree): bark `r_birch` `#b8b3a8` trunk, branches `#5e5348`; add a fine-twig crown: 2 or 3
   crossed alpha cards per tree (procedural canvas: 300 to 500 recursive 1 px twigs, alpha), `alphaTest 0.3`, sized to the
   branch envelope, so the crown reads as a soft grey-brown haze like 100711. Branch radius taper to 0.015 m at tips.
10. **Sky** (`real.js makeSky`, rig in `hq.js`): match the reference's overcast: zenith `#9fb0c4`, horizon `#dfe3e6`,
    broad cloud bands (low-frequency noise, alpha 0.35 to 0.6, grey `#c9cdd2` with darker undersides `#9ea4ab`); remove
    the fine dither (use 1024 px and a 2 px blur). Then soften the sun: `sun.light` intensity 2.2, hemi 0.75, env 0.8,
    shadow radius 4 (PCFSoft), exposure 1.0. Overcast is the photos' look and hides CG edges.
11. **Dock details** (`hq.js` rear): seals `#26282b` (not near-black) and 0.35 m wide, not 0.6; sign panel 3.0 x 1.4 m
    (now ~5 x 3), centred above the middle doors at 5.0 m; wall packs everywhere as 0.35 x 0.25 x 0.2 m `r_steel` boxes with
    an emissive-off lens `#d8d4c4`, not black 0.6 m holes (also on the front: shot 1 and 6). Identify / remove the grey
    foreground boxes in shot 2.
12. **Stone wainscot + shots** (`real.js stoneTex`; shot harness): fieldstone as irregular polygons 0.15 to 0.45 m in
    random sizes, colours `#6f7275` to `#9a9690` with 10% warm tan stones, recessed dark joints; cap `#c7c4bc`. Shots: fix
    the viewport so the canvas fills the 1600 x 1000 frame; add a street-level pair that copies 100711 and 100736 (camera
    at y 2.4 m on the south street, vertical FOV 45, looking slightly up so the parapet sits at ~40% frame height) and
    use those as the pass/fail comparison shots. Add 2 or 3 standing people (1.75 m, simple capsule + box, dark clothes)
    by the entries for scale.

Pass bar for round 2: overall 8 with no area below 7, judged on the two street-level shots side by side with 100711 and 100736.
