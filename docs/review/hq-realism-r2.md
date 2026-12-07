# HQ realism check, round 2 (art director, 2026-12-06)

Looked at: `.work/shots/hq-r2/*` next to `hq-r1/*`, judged mainly on the new street pair `7-street-front` vs photo 100711
and `8-street-se` vs 100736 (both in `downloads/refs/hq/`), plus `0`, `2` and `6`. Read the Round 2 section of `hq-build-r1.md`.

**Overall: 7.0 / 10. Fails the 8 bar.** Real progress: the site no longer floats on an endless carpet, the ground has
context, the asphalt is clean, the dock sign is right, glass is dark, and people give scale. At street height, though, the
side-by-side shows four things that still read as CG at once: **colour** (electric-blue metal, cream-yellow block, flat
yellow-green lawn against the photos' muted slate blue, grey-taupe block and patchy green), **cars** (still boxy wedges
with odd white roof blocks), **trees** (crossed twig cards show as flat squares with holes), and **a flat sky with no
cloud**. Most of it is about colour and texture, so it costs little to fix.

## Scores (r1 in brackets)
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8.5 (8) | Street shots match 100711/100736 framing well; parapet heights, wing step, gable pitch, portico all read right. |
| Facade materials | 6.5 (6.5) | Block courses are calmer (fix landed), but the hue is wrong: cream/yellow-tan (~#c8b890 rendered) vs photo grey-taupe (~#8c8274). Blue metal *still* renders electric royal (~#0b3fa0 on shot 2), nowhere near #22508f; looks like a colour-space bug, not a value problem. Rib moire visible on the west wing (shot 6). Fieldstone now has the right shapes but too high contrast, reads as cobbles. |
| Windows / glass | 7 (6) | Near-black glass and arch voids landed; reads as glass. Arches are a uniform black with no top sky reflection; frames OK. |
| Roof / parapets | 8 (7.5) | Coping with shadow line landed. Fine. |
| Dock side | 6.5 (6) | Sign size and position right, wall packs right, foreground boxes gone. Seals still read as thick pure-black frames; same blue problem dominates the whole shot. |
| Site | 6 (5) | Fence now renders as mesh (fix landed, still a touch dense/moire at mid range). Asphalt patches fixed, but the new road cracks are thin black "lightning" strokes on a flat, even grey road (photo: soft dark repair patches, faded wear). Lawn is one flat yellow-green (#9a9a4a-ish) vs the photo's green with brown patches. Cars: bodies are better but still read as toys (flat sides, white roof boxes on SUVs, no glass reflection, too many white/silver, the red cars from 100711 missing in the front row). Trees: twig cards read as square haze with a hole in the middle; cone evergreens and box warehouses are plain at aerial. |
| Lighting / shadows / tone | 6.5 (6.5) | Overcast rig is right and soft, but the sky is a blank flat grey: the photos' most visible element is the broken cumulus/stratocumulus with blue gaps. Overall image is low contrast and slightly greenish-yellow. Contact pads under cars landed. |
| Scale cues | 7.5 (6) | Street-level cameras, people, no grey band: all landed. People are featureless black capsules standing on the drive aisle and in doorways; fine at 30 m. |

## Round-1 fixes: what landed
| # | Fix | Status |
|---|---|---|
| 1 | Asphalt patches | Landed (tyre-wear band skipped; new crack strokes are a regression) |
| 2 | Blue metal | Not visible in renders: value changed, render still electric royal |
| 3 | Cars | Partly: proportions and tyres better, still toy-like |
| 4 | Contact shadows / base | Landed (no GTAO) |
| 5 | Fence | Landed (root cause was a real bug) |
| 6 | Ground context | Landed; far trees/warehouses plain but they do their job |
| 7 | Glass | Landed |
| 8 | Block scale | Landed for course contrast; hue still wrong |
| 9 | Trees | Partly: twig cards show as flat squares |
| 10 | Sky | Partly: tone right, no clouds visible |
| 11 | Dock details | Mostly: seals still too heavy |
| 12 | Stone + shots + people | Landed |

## Fix list for round 3 (most realism per effort first)
1. **Colour management, blue metal** (`real.js` canvas textures, `hq.js T.blue`): every `CanvasTexture` used as a `map`
   must have `tex.colorSpace = THREE.SRGBColorSpace` (and data maps, meaning bump/rough, must stay `NoColorSpace`). A
   colour map treated as linear renders darker and more saturated, which is exactly what the blue does. Then check by sampling
   a pixel of shot 2 in mid-wall: target about `#34507a` to `#3c5a86` rendered (photo 100736 gable). If still hot after the
   colour-space fix, drop the material base to `#2e4f80` and add `saturation 0.85` in the texture draw. Same check for the
   gable building.
2. **Block hue** (`hq.js r_tan`, `real.js blockTex`): base `#8f8576`, mortar `#857b6d`, per-block jitter unchanged.
   Rendered mid-wall in shot 7 should sample about `#8a8072` to `#958a7a` (photo 100711). Downspouts and coping stay
   white/light grey, which then contrast like the photo. Arch surrounds `#9c9282`, only slightly lighter than the wall.
3. **Sky with cloud** (`real.js makeSky` / `stage.skyDome`): the dome must show the clouds. Paint 2 octaves of soft noise
   (blur 8 to 16 px on a 2048 x 1024 canvas) as cumulus: cloud white `#eef0f2`, undersides `#a9b0b8`, coverage ~70%
   with irregular gaps of `#8ea6c4` blue above the horizon (elevation 10 to 60 deg); horizon band below 8 deg a hazy
   `#dfe3e6`. Clouds should be big: 5 to 15% of frame width each in shot 7. Keep the env map uniform so lighting stays soft.
4. **Lawn** (`hq.js` grass / `real.js` grass texture): base `#6f8a3c` (green, not olive-yellow), 3 to 5 big low-frequency
   blotches per 40 m between `#7d8f45` and `#8c8a55` (dry patches), fine per-pixel noise ±6%, and a 0.4 m slightly
   browner strip along kerbs and walks. Rendered target in shot 7 foreground: about `#6f8a40` to `#7d8a4a`.
5. **Road surface** (`real.js asphaltTex`, road material): remove the black crack strokes (or draw them at 1 px, colour
   base*0.8, alpha 0.5, length under 1.5 m). Instead add 3 to 6 soft dark repair blobs per 30 m (base*0.85, blur 10 px)
   and lighter worn tyre tracks (two 0.6 m bands at base*1.08 per lane). Road base `#55565a`, lot `#2c2e31` (fresh, as in
   100736). Add one or two round manhole covers (0.8 m disc `#5a4a3c`) on the street in shot 8's view.
6. **Tree crowns** (`hq.js` twig cards): crossed cards read as flat squares. Replace with 6 to 10 smaller cards per tree,
   each 2 to 3.5 m, placed at the ends of the level-2 branches, random yaw and tilt ±30 deg, round-ish alpha falloff (radial
   gradient multiplied into the twig alpha so no square edges), twig colour `#6b5f55` with 20% `#9a9088`. Add the same to
   the young staked trees in miniature (one card, 1.2 m). Remove the hole at the centre of the card texture.
7. **Cars** (`kit.js carReal`): delete the white roof boxes on SUVs (or make them a 0.05 m roof rail pair `#222`). Glass
   band: `MeshPhysicalMaterial` `#15191d`, roughness 0.05, envMapIntensity 1.2 so windows pick up the sky. Add a 0.08 m
   shoulder crease (a second bevelled extrude 4% narrower on the upper half) and round the nose/tail in plan view (extrude
   bevelSegments 3, bevelSize 0.12). Paint mix: lower white to 15% and silver to 10%, add 10% red `#8e1f1f`, 5% mid-grey
   blue `#4a5a6e`. Front row in shot 7 should match 100711: black, dark grey, red, white.
8. **Dock seals** (`hq.js` rear): seal frame 0.25 m wide at the sides, 0.35 m header, colour `#2f3134`, roughness 0.9;
   add a 0.05 m darker inner shadow strip so they read as foam, not paint. Bumpers below each door as two 0.1 x 0.3 x 0.25
   m black blocks.
9. **Fieldstone + rib moire** (`real.js stoneTex`, `ribbedTex`): stone colour range narrowed to `#7a7b7c` to `#959189`,
   joints `#55524d` not black, so it reads as a stone wainscot from 30 m. Ribbed metal: set `anisotropy` to
   `renderer.capabilities.getMaxAnisotropy()` and `generateMipmaps` true on the rib texture to kill the shot 6 moire.
10. **Distant context** (`stage.js`): give the far trees two-tone crowns (a darker bottom ring) and replace half the cones
    with low round deciduous clumps (`#5a5a4a`, flattened spheres 8 to 12 m); give neighbour warehouses a darker parapet
    line and 2 or 3 dock-door rectangles. Low priority: fog already hides most of it at street level.

Pass bar for round 3: overall 8 with no area below 7, judged on `7-street-front` vs 100711 and `8-street-se` vs 100736.
Items 1 to 5 alone should reach about 7.8; with 6 and 7, 8+.
