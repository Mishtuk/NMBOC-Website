# To-do 5 juror: PASS WITH FIXES

Checked the 1280 and 390 brand shots, the demo diff, and kit check-site on `/` (PASS, exit 0). The 27 tiles split 15 clickable / 12 plain as the owner asked. Clickable tiles keep button/link, aria-label and keyboard; plain tiles are spans with alt text and no role, tabindex or pointer.

| file:line | issue | level | exact fix |
|---|---|---|---|
| demo/public/css/site.css (`.ph-tag`) | Class is now unused in JS, tools and src (only the "Photos coming" tag went away). | NIT | Delete the `.ph-tag` rule. |
| demo/tests/fill-photos.test.mjs:125 | `.replace(/x/,'x')` is a no-op left in the assertion. | NIT | Remove `.replace(/x/,'x')`. |
| demo/public/sitemap.xml:85 | `tour.html` lastmod bumped to 2026-12-07; unrelated to this change. | NIT | Revert to `2026-12-04` unless tour content changed. |
| .work/shots/todo/brands-1280.png | Sticky header covers the section heading in the capture. Capture artifact, not a layout bug. | NIT | Re-shoot with the header hidden or scrolled to the heading. |

390 check: three-column grid, logos aligned, no overflow, Metro Commercial and Pretium wrap cleanly. 1280: tiles aligned in a 9x3 grid.
Kit check-site `/`: PASS (overflow 320-1600, animations, ids, CSP, keyboard, contrast, labels, links, 200% text). About and careers not re-run here.
