# HQ realism check, round 5 (art director, 2026-12-07)

Looked at: `.work/shots/hq-r5/*` next to `hq-r4/*`, judged mainly on `7-street-front` vs photo 100711 and `8-street-se` vs 100736
(`downloads/refs/hq/`), plus shots `1`, `2`, `3` and `6`. Read the Round 5 section of `hq-build-r1.md`.

**Overall: 7.9 / 10. Fails the 8 bar (up from 7.7), and two areas are still below 7.** The sky is the big win. Shot 8 now
sits beside 100736 without the eye stopping on it: a grey stratocumulus deck, soft light and diffuse shadows. The wall
colour landed. Two things still mark it as CG: (1) the **cars look the same as round 4** and still read as 1980s
wagons and hatchbacks; (2) the **tree crowns read as black ink spatter**, not a twig haze.

## Code safety (round-5 diff, `demo/public/js/tour`)
The diff is clean. I found no network calls (`fetch`, XHR, WebSocket, `sendBeacon`), no `eval`, `new Function` or dynamic
`import()`, no `innerHTML` or `document.write`, and no storage. Every change is rendering: geometry, materials, the sky
canvas, `stage.bakePaint` wear flecks (a seeded LCG), the sun intensity taken from the rig, and the shadow-map type
switch. Nothing unrelated to rendering.

## Scores (r4 in brackets)
| Area | Score | Why |
|---|---|---|
| Massing / proportions | 8.5 (8.5) | Unchanged, right. |
| Facade materials | 8 (7.5) | The west-wing blue in shot 6 now matches the dock blue. The block reads well under the overcast light. The wall bases have no AO or grime line. |
| Windows / glass | 7 (7) | Unchanged: flat dark insets. |
| Roof / parapets | 8 (8) | Fine in the aerial. |
| Dock side | 7.5 (7.5) | Pad tops and sheen are there, but they still read as black frames at shot-2 range. Now a minor issue. |
| Ground (lawn, road, lot) | 8 (8) | The lot base changed, but at shots 1 and 7 it still reads near-black with crisp, bright-white, full-width stripes. The wear flecks are invisible at this range. The street and lawn are still good. |
| Cars | 6.5 (6.5) | Hard to tell r4 from r5 in shots 1 and 7. The bodies are still slab boxes: a tall flat glasshouse with big square side glass, a vertical-looking nose, roof racks, a flat beltline, and small wheels in big black lower bodies. 100711 shows a Chrysler 300, an Explorer, a Sportage and a Trax: rounded, high-shouldered bodies with small side glass and big wheels filling the arches. |
| Trees | 6.5 (6) | Leaves are gone and sky shows through (the done check is half met). But the crown is a few long bare sticks with **dark, high-contrast blotches** at the ends. It reads as dead leaf clumps or mistletoe, and sparse, not as a dome. 100711 and 100736 show a **full rounded crown envelope** filled with an even, fine **grey-brown haze** (lighter and softer than the limbs), and **pale birch bark**. |
| Sky / lighting | 8.5 (6.5) | Landed. Shadows are now soft smudges. The flip side: with no direct light, nothing grounds the objects, because there is no contact or AO darkening under cars, at wall bases or under the sign. |
| Scale cues | 7.5 (7.5) | People are still rigid capsules. |

## Round-4 fixes: what landed
| # | Fix | Status |
|---|---|---|
| 1 | Tree crowns: twigs, not leaves | Partly: no leaves and see-through, but the blotchy dark sprays and the sparse envelope read wrong |
| 2 | Overcast sky + soft shadows | Landed (the best change this round) |
| 3 | Cars: modern crossover profile | Not visible in the shots. The spec numbers may be in code, but the silhouette reads as before |
| 4 | Lot surface | Partly: the base is lighter in numbers, but the paint still reads stark at street range |
| 5 | West-wing wall colour | Landed |
| 6 | Dock seals light catch | Landed (minor) |

## Fix list for round 6 (ranked)

1. **Cars: make the change visible** (`kit.js carParts`).
   - Before any spec work, render one car side-on and 3/4 front next to the r4 car and confirm the profile changed. The r5 notes
     already admit the "cabin sides are flat quads, no arched roof profile".
   - Loft the cabin from 3-4 cross-sections with 8-10 deg tumblehome and an arched roofline (highest at the B-pillar, falling
     to the tailgate).
   - Raise the beltline so side glass is about 1/3 of the body side (now about 1/2). Make the rear DLO kick up toward the C-pillar.
   - Remove the roof racks from all but 1 in 6 cars.
   - Wheels at about 0.36 m are fine: lift the body so the tyre fills the arch with 3-5 cm of gap, and cut the black lower band
     to a thin cladding strip so paint carries down the doors.
   - Use 2 sedan specs and 3 crossover specs. In shot 7, the front row's order should be dark sedan, grey Explorer-like,
     red small SUV, white small SUV.
   - Done check: shot 7's front row reads like 100711, not an 80s lot.
2. **Tree crowns: an even haze in a full envelope** (`real.js twigTex`, `hq.js bigTree`).
   - Spray colour `#6e6870` (lighter, not `#37333d`). Cut the alpha boost from 2.2x to about 1.3x so the far cards are an even
     30 % haze, not dark specks.
   - Place the cards to fill an ovoid crown envelope (width about 0.8 of height, base about 4 m up), not only at the branch
     tips. Add more level-3 and level-4 limbs so the silhouette is a dome.
   - Make the courtyard trees birch-like: bark `#cfcac2` with dark flecks on the trunk and first limbs (100711 left and centre trees).
   - Done check: at shot-7 and shot-8 range each crown reads as one soft grey-brown dome with sky glowing through. No black dots.
3. **Ground contact under the overcast light** (`kit.js` cars, `hq.js` walls and sign, `stage.js`).
   - Under each car, a blurred dark blob decal (opacity about 0.5, 10 % larger than the footprint).
   - A 30-40 cm darkening gradient at the base of the walls (block and blue), plus faint vertical runoff streaks under the coping.
   - Use SSAO/GTAO if the budget allows. If not, use the decals.
   - Done check: nothing in shots 1, 7 and 8 looks like it hovers.
4. **Lot paint at street range** (`stage.bakePaint`, `real.js` lot).
   - Stripe colour about `#b9b8b0`, line width 10 cm, and larger worn-out gaps (5-20 cm missing segments) that survive mipmapping.
   - Lift the lot base about 6 % so it separates from the black car tyres.
   - Done check: the stripes in shot 1 look 5 years old, not freshly painted.
5. **Windows** (`hq.js`). Give the glass a vertical reflection gradient (sky-grey at the top, darker at the bottom) and a 5 cm
   inset reveal, so the windows stop reading as black stickers.

Pass bar for round 6: overall 8, with no area below 7. Fixes 1 and 2 take it there. Fix 3 is the cheapest realism gain left.
