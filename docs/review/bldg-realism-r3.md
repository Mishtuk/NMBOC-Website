# Buildings A, B, C realism check, round 3 (art director, 2026-12-07)

Looked at: `.work/shots/bldg-r3/` (22 round-2 cameras plus `B-p1-street`, `A-crew-closeup`, `A-crew-p3`, `A-car-closeup`,
`B-car-closeup`) next to `.work/shots/bldg-r2/`, with the passed HQ (`.work/shots/hq-r6/`) as the standard. Read
`bldg-realism-r2.md` and the Round 3 section of `bldg-build-r1.md`.

**Overall: 7.5 / 10. FAIL (pass bar: each building 8).** Real gains again: the rear of every hero car, the tree line, the
crew, the A p2 crane, the A p4 enclosure, the B street view and the C door all landed. What still holds all three under 8:
the sedan/coupe nose (the exact cars named as the test in r2 look almost the same), the dirt piles (radial streaks are gone but
they now show contour-line rings), and a handful of close-range props (dark crown core, excavator, oversized vest).

## Scores
| Area | A anchor | B inline | C pad | r2 (A/B/C) | Notes |
|---|---|---|---|---|---|
| Massing / proportions | 8 | 7.5 | 8 | 8 / 7.5 / 8 | Unchanged. B neighbour roofs still bare. |
| Facade materials | 8 | 7.5 | 7.5 | same | Unchanged. |
| Glass / storefront | 8.5 | 8 | 8 | 8.5 / 8 / 7 | C door pair landed (`C-fin-front`). |
| Signs / details | 8 | 8 | 7.5 | 8 / 8 / 7.5 | Cart-corral signs now dark panel with text bars: landed. |
| Rear / service side | 7.5 | n/a | 7 | same | Grey open enclosure on the A dock still reads as empty concrete bins (not on the r2 list). |
| Construction phases | 7.5 | 7 | 7.5 | 7 / 6.5 / 7.5 | See below. |
| Ground / lot | 8 | 8 | 7.5 | 7.5 / 7.5 / 7.5 | Islands and lawns olive: landed. Dirt piles now show concentric topo rings (`C-p1-site`, `A-p1-site`, `A-crew-closeup`). |
| Cars | 7 | 6.5 | 7 | 6.5 / 6 / 6.5 | Hero rears landed: dark bumper band, lamps, plate, no flat white rear face (`A-fin-front` foreground). Noses did not: red/blue in `B-fin-front` still end in a low pointed wedge, the grey coupe in `B-fin-lot` is unchanged, the two grey sedans mid-left in `A-fin-front` are long flat wedges, and the C aerial rows (`C-fin-aerial`, top-left) still read as wedges. `A-car-closeup` is blocked by a light pole over half the frame and proves nothing. |
| Trees | 8 | 7.5 | 7.5 | 7 / 7 / 7 | Far line: sits on the ground with a shadow, no pale rim, fog takes it (`A-p3-mep`, `A-crew-p3`): landed. Near crown fine-leafed with no white fringe, but in `C-fin-dtlane` the dark core shows as an opaque green egg through the right side of the crown. |
| Sky / lighting | 8.5 | 8.5 | 8.5 | same | HQ rig; HQ re-render pixel-identical. |
| Scale cues | 8 | 8 | 8 | 7.5 / 7 / 7.5 | Jointed figures with poses read as people at tour distance (`A-crew-p3`, `C-p1-site`, `B-p1-street`). Close up (`A-crew-closeup`) the vest shell is a big box that reads as a backpack, no neck. |
| **Building score** | **7.7** | **7.3** | **7.6** | **7.4 / 7.0 / 7.3** | |

Phases detail: A p2 crane carrier and outriggers in frame (yes). A p3 mains darker and lower (yes), still a red grid from this
camera but now plausibly sprinkler mains. A p4 plywood plus poly closure (yes, reads as a hoarding). B: section edge with tan
insulation and dark slab removed the veil (yes); `B-p1-street` is the best B shot so far. B p1 aerial (`B-p1-demo`) shows two
pale translucent discs among the joists (about 830,330 and 700,510) that read as ghosts. Excavator close up
(`A-crew-closeup`): boom has a visible gap at the knuckle, cab is a plain block, tracks have no contact shadow and look lifted.

## Which round-2 fixes landed
1. **Cars: half.** (a) hero LOD near cameras: yes. (c) rear: yes. (b) nose: no visible change on the test cars.
2. **Far tree line: yes.** Near-crown core: not fully (`C-fin-dtlane`).
3. **Workers: yes** at tour distance; close-up vest proportions off.
4. **B phases: yes** (section edge, veil gone, angle chords, street camera). New ghost discs in p1.
5. **A p2 to p4: yes.**
6. **Ground and props: mostly.** Olive turf, C door, corral signs yes; piles traded streaks for rings.

## Fix list for round 4 (ranked; procedural only)
1. **Sedan/coupe nose, all LODs including aerial-only.** Measure the profile, do not tune a factor: bumper face vertical
   from 0.25 m to 0.65 m above ground; hood leading edge at 0.75 to 0.8 m; hood rises to 0.9 m at the windscreen base; hood
   length (bumper face to windscreen base) 1.0 to 1.2 m on sedans, 0.9 m on crossovers; windscreen raked about 30 deg from
   horizontal. No station forward of the front axle below 0.6 m on top. Test cars: red and blue in `B-fin-front`, grey in
   `B-fin-lot`, the two grey sedans mid-left in `A-fin-front`, the grey rows in `C-fin-aerial`. Re-take `A-car-closeup`
   with the pole out of frame (side and three-quarter, like HQ `car-closeup-side` / `car-closeup-34`).
2. **Dirt piles.** The rings are the box projection slicing the soil texture on the slopes. Use world XZ planar UVs only
   (top-down, same scale as the ground soil) so pile and ground match, keep sides at angle of repose (30 to 35 deg), and add
   vertex-colour darkening toward the base. No visible bands on any pile in `A-p1-site`, `C-p1-site`, `A-crew-closeup`.
3. **Near crown core.** For crowns within 20 m of a hero point, drop the core entirely or set it to the mean leaf colour at
   0.3 of crown height, fully inside the leaf envelope; nothing opaque may show as a smooth shape (`C-fin-dtlane`).
4. **B p1 ghost discs.** Find the two pale translucent round objects in `B-p1-demo` (likely a transparent material on
   ducts, dust or a light) and make them opaque or remove them.
5. **Close-range crew and excavator.** Vest shell 2 to 3 cm over the torso, following its taper (not a box), add a neck and
   shoulder width about 0.45 m. Excavator: close the boom knuckle, give the cab glass and a door line, sit tracks on the
   ground with a contact blob. Test: `A-crew-closeup`.

## Budget note
A p6 is 96.9k (HQ 201k); all five fixes are geometry-neutral or small. Do not touch the HQ.
