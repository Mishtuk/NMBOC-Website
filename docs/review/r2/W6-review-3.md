# W6 review 3 (final): 3D, after fix 2 (`61a1463`)

Art director, branch `w6-3d-build-1`, server on port 4331. Headless Chrome (swiftshader) through `demo/tools/qa/cdp.mjs`
at 1280 x 800 and true 390 x 844, light and dark. Also: a reduced-motion run, a `--disable-webgl` run, a keyboard pass,
and the glow probe. The probe sets the phase-3 groups to `glowS = GLOW_RISE` (full glow) and compares that frame with
one where the glow is off.

**Verdict: PASS.** No Blocker or Should remains. A few Nice items are left for the close-out.

## Review 2 items
| # | Status | Evidence |
|---|---|---|
| 1 Blocker: daylight glow | Fixed | In light theme at full glow, the phase-3 ducts and rooftop units turn a clear mid-blue against the frame with no glow. The builder measured a mean ΔE76 of 15.6. Dark theme is unchanged and reads. There is still one rise and one fall per piece. |
| 2 Blocker: band focus ring | Fixed | Tab onto the selected cell and press the right arrow. In light theme the cell shows `inset 3px #fff` and `inset 5px #1E3A64`; in dark, `inset 3px #0B1626` and `inset 5px #A9C2E4`. Both are visible in the screenshots. |
| 3 Should: no-WebGL wording | Fixed | Home lede: "Every store goes through the same seven phases. Pick a phase and read about it here." The HQ caption is hidden in the flat stepper on Home and on Tour. The tour hint stays hidden. |
| 4 Home band level with panel | Fixed | Band top and headline panel top are both at 226 px. |
| 5 Card views | Fixed | Views step diagonally (`(i + floor(i/4)) % 4`), so no column repeats. |
| 6 Pad still | Fixed | Re-shot, framed to the pad's own pieces. |
| 7 Label gap | Fixed | One typeface: "Phase 4 · Close-in and finishes". |

## Regressions checked
None found. Under reduced motion the label shows at once, nothing glows, and `autoRotate` is false. Home still opens on
HQ with the band. The HQ model at 390 stays whole and centred. Picking a phase while HQ is shown opens the Anchor store at
that phase. No console errors in either run, no horizontal scroll, and `node --test` passes all 95 tests (builder's
check-site PASS on `/`, `/tour.html`, `/retail-build-outs.html`).

## Leftover Nice items for the close-out
1. At some angles of the 390 Home rotation, the front row of HQ trees touches the right edge of the frame. A slightly
   larger `fitW` (46 -> 50) would keep them inside, if wanted.
2. On a 390 frame, the corner brackets peek out above the band's top corners. Hide them under the band (raise the
   band's z-index over `.frame::before/::after`) or inset the brackets.
3. Not tested on a real GPU: the staged-build timing (about 1.1-1.6 s), the glow fade, and the 3 s + 2 s idle glide back.
   Swiftshader stretches every timing. Record one 2 -> 3 change on a real device before showing the owner.
4. With WebGL off on Tour at 1280, the fallback phase photo is small (about 180 px wide) in a wide empty column. This was
   the same before W6. Let it span the canvas column.
