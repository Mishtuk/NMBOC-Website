# Palette options (2026-12-02, lead)

Owner asked for a few colour options made by the lead. `palettes.png` / `preview.html` show each in light and dark;
`pal.mjs` holds the values, `node check.mjs` checks contrast (all pairs >= 4.5:1, lowest 5.15), `node build.mjs`
rebuilds the preview.

1. Blueprint (designer's default in DESIGN.md, NMBOC menu blue, reference)
2. Harbor Navy (lead's recommendation: calm, closest to the logo navy)
3. Slate & Steel (runner-up, quietest)
4. Spruce (plan-room green)
5. Graphite & Signal (near-monochrome, small safety-orange signal)

**Waiting on the owner's pick.** Then the pick becomes the default `:root` block in DESIGN.md and demo CSS; the
footer/features.html palette chooser keeps the others for comparison (DESIGN.md's Brass and Brick may be replaced).

## Set 2 (owner asked for 5 more variations)
`palettes-2.png` / `preview-2.html`, values in `pal2.mjs` (`node check.mjs ./pal2.mjs`: all pass, lowest 6.04;
`node build.mjs ./pal2.mjs preview-2.html " (set 2)"` rebuilds).

6. Cyanotype (blueprint-paper ink blue)
7. Ivyland Teal (deep teal, cool stone greys)
8. Limestone & Terracotta (warm limestone, muted clay accent)
9. Work Olive (work-wear olive, canvas greys)
10. Charcoal & Hi-Vis (charcoal buttons, safety yellow only on dark bands and phase numbers)
