# HQ realism check, round 4 (art director, 2026-12-06)

Looked at: `.work/shots/hq-r4/*` next to `hq-r3/*`. I judged them on `7-street-front` vs photo 100711 and `8-street-se` vs 100736
(`downloads/refs/hq/`), plus shots `1`, `2` and `6`. I read the Round 4 section of `hq-build-r1.md`.

**Overall: 7.7 / 10. Fails the 8 bar (up from 7.4).** The ground plane is now right: the turf is dormant olive and the street
in shot 8 is dark, patched and stained, very close to 100736. The cars are now plainly cars, not wedges. Three things still
mark it as CG: (1) the **tree crowns read as beige foliage or paper leaves**, not bare winter twigs; (2) the **sky is
clip-art fair-weather puffs with drop shadows**, while both photos show a low grey overcast deck; (3) the **cars look 1980s**
(flat fronts, low hoods, slab sides, small wheels), while the photo lot is modern rounded crossovers.

## Scores (r3 in brackets)
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8.5 (8.5) | Unchanged, right. |
| Facade materials | 7.5 (7.5) | Block and gable are fine. The west-wing side wall in shot 6 is still a pale, washed sky-blue next to the dock blue. The moire is gone. |
| Windows / glass | 7 (7) | Unchanged. |
| Roof / parapets | 8 (8) | Fine. |
| Dock side | 7.5 (7) | Pads have depth and the yellow guide stripes help. At shot-2 range they still read as flat black frames, with no top-light or foam sheen. |
| Ground (lawn, road) | 8 (6) | Lawn landed (olive with straw blotches, matches the photos). Street in shot 8 landed: dark, patched and stained, the best surface in the scene. The lot is still jet black with paint that is too white. In the photos the lot is a mid charcoal and the lines are worn. |
| Cars | 6.5 (5) | Silhouettes, glass, cladding and the shot-7 colour order all landed, and nobody would call them boxes now. But they read as a 1985 Volvo or Civic: vertical flat nose, hood too low and long, hard horizontal crease, small wheels in big black arches, near-flat roof. 100711 shows modern crossovers with a high, rounded nose, steep fast windscreens, a curved roof and big wheels. |
| Trees | 6 (5) | The scale and skeleton landed: 15-17 m, pale forked trunk, tapered bending limbs. The crown failed. The cards render as opaque tan leaf clusters, so shot 6 reads as an autumn tree in leaf and shot 8 as grey-beige cauliflowers. The likely cause is the "soft halo copy" under each spray, which minifies into a leaf blob. The photos show a see-through, fine purple-grey twig haze with sky clearly visible through it. |
| Sky / lighting | 6.5 (7) | Clouds are now distinct, but they are cartoon cumulus with a hard grey drop-shadow under each puff, on a saturated blue. In both photos about 85 % of the sky is a soft grey-white stratocumulus deck with little blue. This is now the loudest CG tell in shots 7 and 8. Shadows: the hard tree-shadow strips on the lawn in shot 6 contradict an overcast sky. |
| Scale cues | 7.5 (7.5) | People are better tinted, but they are still rigid capsules. |

## Round-3 fixes: what landed
| # | Fix | Status |
|---|---|---|
| 1 | Car silhouette | Landed as specced; the spec itself gave a dated body (my part of the miss). Retarget below |
| 2 | Tree crowns as a volume | Partly: skeleton and size landed; card texture reads as leaves, not twigs |
| 3 | Dormant lawn | Landed |
| 4 | Road and manholes | Landed (street); lot not touched, as specced, but now looks too new |
| 5 | Clouds | Partly: cells are distinct, but the style is wrong (fair-weather clip-art, not overcast) |
| 6 | Dock seals | Mostly landed |
| 7 | Rib wall / fence moire | Moire landed; west-wall colour is still pale |
| 8 | People | Landed (minor) |

## Fix list for round 5 (ranked)

1. **Tree crowns: twigs, not leaves** (`real.js twigTex`, `hq.js bigTree`).
   - Delete the soft halo copy.
   - Draw the sprays at 1 px (tips) to 2 px (base) in `#5a5560`, which is slightly purple-grey like the photos. Paint only
     about 12-18 % of the card's pixels.
   - Generate mipmaps from a pre-blurred alpha so the far cards fade to a 25-35 % grey haze, not solid blobs.
     `alphaTest` 0.3 is what turns them into leaf shapes: switch the crown cards to alpha blend (`transparent`,
     `depthWrite false`, opacity 0.85, sorted per tree), or `alphaToCoverage` with MSAA on.
   - Cut to about 70 cards per tree, and let the skeleton carry more: add a 5th branch level of thin twigs (r < 1.5 cm).
   - Done check: in shot 6, sky is visible through at least 40 % of the crown area, and nothing reads as a leaf.
     In shot 8, the crowns read as grey lace, not cauliflower.
2. **Overcast sky** (`real.js makeSky`). Replace the puff pass with a deck:
   - Base `#d3d6dc` over about 85 % of the dome.
   - Large, soft stratocumulus rolls (elongated 4:1 ellipses, blur 20-40 px) with undersides darkened to `#a9b0b9`.
     Thin, irregular blue gaps `#9fb3cc` only above about 30 deg elevation.
   - No hard edges, no per-puff drop shadows.
   - Lower sun intensity about 35 % and raise the hemisphere/ambient to match. Soften the shadow-map radius (PCF soft,
     radius 6+) so tree and car shadows are diffuse smudges.
   - Done check: shot 8's sky could sit beside 100736 without the eye stopping on it.
3. **Cars: modern crossover profile** (`kit.js carParts`). Change the profile, not the method.
   - Raise the hood leading edge to 0.85-0.95 m and round the nose: use 4 Chaikin passes on the front, and slope the
     fascia 20 deg back from vertical.
   - Shorten the hood to about 1.2 m. Make the windscreen faster (about 30 deg from horizontal on the SUVs too) and
     continuous with the A-pillar.
   - Crown the roof with a 4-6 cm arc and give it a rear spoiler lip. Taper the cabin side 10 deg.
   - Wheels: r 0.38 with a five-spoke rim disc; shrink the arch recess to r 0.42.
   - Remove the sharp body crease; use a soft shoulder line at the beltline.
   - Make the glass a touch lighter (`#1c232b`, reflective) so it is not a black hole in the aerial.
   - Done check: the shot-7 front row reads like 100711 (Chrysler 300, Explorer, Sportage, Trax), not an 80s lot.
4. **Lot surface** (`real.js`, lot material).
   - Lot base `#3a3b3e` with faint aggregate and tyre-polish darkening in the drive lanes.
   - Stall paint `#d9d8d0` at 80 % with worn-through noise. Make the blue ADA discs duller (`#3e63a8`).
   - Done check: the lot is distinguishable from the street but no longer looks freshly sealed.
5. **West-wing wall colour** (`hq.js` west-wing material). Use the same material instance as the dock wall (`#54698e`
   base). It is still pale in shot 6.
6. **Dock seals: light catch** (`hq.js` rear). Head pad top face `#4a4c50`. Give the pad faces a `roughness` 0.6 sheen,
   plus a darker 4 cm shadow line where each pad meets the wall, so they read as raised foam.

Pass bar for round 5: overall 8, with no area below 7. Fixes 1 and 2 alone should take it to about 8.0, and 3 makes it safe.
