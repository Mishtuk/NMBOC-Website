# R4 N7 copy proofread

Scope: src/pages (except projects.html, tour.html), src/partials, tools/seo-pages.mjs fixed strings, data/news.json, data/org.json, data/states.json.

## Changed
- careers.html: "Roles as posted on December 2026" -> "in December 2026".
- careers.html title: "Construction and maintenance jobs ..." -> "Retail construction jobs in PA, NJ, MD, DE" (retail-only framing).
- news.json: "A NMBOC superintendent" -> "An NMBOC superintendent".
- media.json and brand-photos.mjs alt: "a NMBOC trash cart" -> "an NMBOC trash cart".

## Checked, no change
Phone is 888-340-6900 everywhere; no "N.M.B.O.C.", "buildout" in visible copy (only CSS classes/ids); no headings starting "The"; no doubled words.

## Flagged, not changed
- about.html "Where to meet us": the 18 November 2026 Philly show is already past (today is December 2026). Remove or move to past events once NMBOC confirms.
- features.html: "Built to the WCAG 2.2 AA accessibility standard" is a conformance claim; confirm with an audit or soften to "built toward".
- Service naming: "Retail construction" (nav, footer, home cards) vs "Ground-up retail construction" (page, JSON-LD). Pick one.
- commercial-construction.html phases mention kitchen exhaust, grease interceptor, drive-thru: restaurant pad detail; fine for pads, but check it does not read as "any construction".
- news.json: repeated titles ("Team birthdays" x6, Ross Somers Point x2, Ross Sunnyside x2). Matters if per-item news pages (R5) are built: headings must stay unique.
- "Where to next?" heading is reused on privacy.html and generated pages; kit duplicate check may flag it.
- projects.html and tour.html skipped (other agents). Only a quick grep done: projects.html line 17 contains a class name "buildout", nothing else reviewed.
