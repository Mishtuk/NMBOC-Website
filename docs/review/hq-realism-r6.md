# HQ realism check, round 6 (art director, 2026-12-07)

Looked at: `.work/shots/hq-r6/*` next to `hq-r5/*`, mainly `7-street-front` vs photo 100711 and `8-street-se` vs 100736,
plus shots `1`, `2`, `3` and the car close-ups (`car-closeup-34`, `car-closeup-side`). Read the Round 6 section of `hq-build-r1.md`.

**Overall: 8.0 / 10. PASS (narrow), and no area is below 7.** The cars finally changed where it counts. The side close-up shows
an arched roof, small side glass between real pillars, a rounded shoulder and tyres that fill the arches. In shot 7 the red and
white front-row cars now read as compact SUVs, not 80s hatchbacks. Shot 8 is the best frame so far: the lot reads as a modern
lot, and the birch trunks match 100711. What keeps this a narrow pass: (1) the car **fronts** are a flat "face" of two big
dark headlamp squares over a black grille bar, so the cars facing the camera in shots 1 and 7 still look toy-like; (2) the
crowns overshot from black spatter to **white frost**, which reads as hoar-frost or snow, not the grey-brown haze in the photos.

## Scores (r5 in brackets)
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8.5 (8.5) | Unchanged, right. |
| Facade materials | 8 (8) | The wall-foot AO strips help a little in shot 1. The wall bases now sit down. |
| Windows / glass | 7.5 (7) | The vertical gradient works: the arch glass in shots 1 and 7 reads as glass, not stickers. The small windows are still dark. |
| Roof / parapets | 8 (8) | Fine in the aerial. |
| Dock side | 7.5 (7.5) | Unchanged. Clean and believable, a little too clean (no tyre marks or stains on the pads). |
| Ground (lawn, road, lot) | 8 (8) | Stripes are thinner and greyer. Gaps are not visible at street range, but the paint no longer shouts. |
| Cars | 7.5 (6.5) | Silhouette landed (side and 3/4). Shot 8 at distance is convincing. Fronts let it down: oversized flat dark lamp patches and a full-width black bar. Faceting is visible at the arches and nose only in the close-up. |
| Trees | 7 (6.5) | The envelope is now a full dome and the birch bark is right. But the crown haze renders near-white with white-edged twigs (shot 7 right tree, aerial "lavender frost"). The real crowns are a warm grey-brown, darker than the sky at the top. |
| Sky / lighting | 8.5 (8.5) | Unchanged. The car blobs ground the cars in shots 7 and 8. |
| Scale cues | 7.5 (7.5) | People are still rigid capsules, small enough that it rarely matters. |

## Round-5 fixes: what landed
| # | Fix | Status |
|---|---|---|
| 1 | Cars: visible profile change | Landed (root cause found: flat-quad cabin). Fronts still weak |
| 2 | Tree crowns: even haze in a full envelope | Envelope and birch bark landed. The colour overshot to white |
| 3 | Ground contact | Landed (blobs and wall-foot strips) |
| 4 | Lot paint | Landed, a subtle change |
| 5 | Windows gradient | Landed |

## Polish for later (not blocking; do them when HQ is touched again)
1. **Car fronts**: make the headlamps thin, swept slits (about 0.12 m tall, following the bonnet edge). Make the grille a
   smaller body-coloured or dark-grey trapezoid, not a full-width black bar. Add the same treatment to the tail-lights in red.
2. **Crown colour**: target warm grey-brown `#8a7f76` *as rendered* (measure pixels in shot 7 against 100711, don't trust the
   hex). Set the twig line colour darker than the haze, and darken the crown slightly toward the top.
3. People: a two-tone silhouette with legs split. Only if a tour stop puts them close.

## Realism standard (rules for the other buildings)
1. **Check against a reference photo at the same camera and focal length before scoring.** Every review shot needs a matching real photo.
2. **Overcast, soft light by default.** A grey stratus sky, no hard sun shadows, and ground contact faked with blob and AO decals
   under everything that touches the ground (cars, walls, signs, bins, bollards).
3. **Judge colour as rendered, not as hex.** Sample the pixels from the shot and compare them with the photo. The r5 and r6 tree colours both missed because they were chosen as hex values.
4. **Silhouette before detail.** A shape change must show in a side-on and a 3/4 close-up next to the previous version before any
   spec tuning. Re-tuning the numbers of the wrong construction wastes rounds (cars, r4 and r5).
5. **Cars are lofted modern bodies**: an arched roof, glass about 1/3 of the body side, 8-11 deg tumblehome, tyres filling the arches, thin
   cladding. Mix 2 sedans and 3 crossovers, use real-world paint (mostly white, grey, black and silver, one red per row), and put roof rails on 1 car in 6 or fewer.
6. **Bare trees are a dome of haze**: a full ovoid crown envelope, a fine warm grey-brown haze that lets the sky show through and is darker than the
   sky, and species bark where the photo shows it (birch = pale with dark flecks).
7. **Materials carry wear**: a grime or AO line at wall feet, faded and gapped lot paint (about `#b4b3ac`, 10 cm), and no pure white or
   pure black surfaces anywhere.
8. **Glass is never flat black**: a vertical sky-to-dark reflection gradient, with frames standing proud of the glass.
9. **Scale props at real sizes** (people 1.7 m, bollards, light poles, kerbs 15 cm). Static people are fine if they stay small in frame.
10. **Spend detail where the tour camera goes.** Anything only seen from the aerial gets the low-detail version (see below).

## Cut for speed (about 201k triangles; most of the +62k is cars)
- **Car LOD (the biggest win).** At about 2.8k triangles each, the cars are most of the rise. Only the 4-6 front-row cars in shots 1 and 7 are ever seen at
  under about 25 m. Give every other car (the back lot, the far rows, the aerial-only lots) a low version of 12-16 sections x 12 points
  (about 400-600 triangles), and swap by distance or simply by slot. The saving is about 40-50k triangles with no visible change.
- **Wheels**: five-spoke rims are readable only in the close-up. On the low LOD, use a flat disc with the rim baked into the texture.
- **Loft density at the ends**: the dense end sections are invisible past about 10 m. Drop to about 32 sections even on the hero cars.
- **Crown cards**: 130 per big tree is fine for the street trees, but the small staked saplings and any tree seen only from the aerial
  can use 40-60 cards. Cards are cheap in triangles but expensive in overdraw: cut them for frame time on phones.
- **Keep**: the AO and blob decals (a few quads each, a large realism gain), the wall-foot strips, and the glass gradient (shader only).
