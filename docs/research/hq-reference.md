# Ivyland HQ: reference for the 3D model (round 3, item 1)

Owner request (owner-requests-r3.md item 1): build the Ivyland HQ model from Google Earth / Maps views. Reference
only: the model in `demo/public/js/tour/buildings/hq.js` is hand-built boxes; no Google mesh, tile or image is in the
site or the repo. Captures (2026-12-04, headless Chrome, no sign-in) are in `downloads/media/hq-ref/` (gitignored):
Earth 3D at headings -64 (owner's view), 26, 116, 206, Earth top-down, Earth low oblique from the owner's Street View
spot, Maps satellite. Street View itself rendered black headless (blocked: noted, the low Earth oblique stands in).

The NMBOC place pin sits on the roof of the middle building (a multi-tenant one-storey flex building); the
white-roofed gable building next door is a separate building and is not modelled.

## Measured vs estimated

| Item | Value | How |
|---|---|---|
| Footprint shape | long bar with a centred block on the front: a "T" with two notches | measured, top-down |
| Main bar | ~73 x 28 m | measured on the Earth top-down with its 30 m scale bar (160 px = 30 m), roof edges corrected ~3% for height |
| Front block (office) | ~35 m wide x 18 m deep, starting ~18 m from the right-hand end | measured, same |
| Overall | ~73 x 46 m, ~2,850 m2 (~30,000 sq ft) | derived |
| Storeys / height | one storey, ~6.5-7 m to the roof edge (model: 6.8 m) | estimated from wall height vs door and entry heights in the obliques |
| Roof | flat, one roof line over bar and front block, dark (near-black) membrane with seams, thin light coping, no tall parapet | seen |
| Rooftop units | ~25 small light-grey units scattered over the roof | seen; the model uses 17 on a seeded grid, not the real layout |
| Walls | bar: blue painted metal-panel / block walls with white downspouts; front block: tan/beige panel facade with vertical joints | seen (colours approximate, sun-dependent) |
| Office vs warehouse | front block = office front (tan); bar = warehouse (blue) | seen |
| Loading side | the back (yard) face: overhead doors along it, paved work yard behind | seen; the model shows 6 generic door panels at even spacing, not the real ones |
| Lot | strip lot along the front: one aisle, stalls on both sides, ~20 m wide, running past both ends of the building, grass strip to the street | seen, width estimated |
| Yard | large paved yard behind the bar | seen, depth estimated (~28 m in the model) |
| Trees | large deciduous trees in the two front notches by the office corners; a few along the lot; a tree belt on the side lawn | seen, sizes stylized |

## Left out on purpose (security, owner's earlier rule)
Signs, tenant names, the arched entries and every real door or entrance position, cameras, fences and gates,
vehicles, stored equipment in the yard, neighbours, the street, real orientation (the model stays yawed 20 degrees).
