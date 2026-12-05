# Round 4 improvement loop, batch 2: candidates (lead, 2026-12-05)

Same owner brief as candidates.md (benefit, don't overdo; Google visibility first; amaze; public info only; real photos
only; conserve tokens). Batch 1 done: facts box, service-page blocks, forms panel, loading colours, footer, trust row,
careers wording, 404, a11y audit; phone performance in progress. Owner rulings to respect: no Pause/Prev/Next on the Home
news slider (owner's explicit design); generic store models stay unbranded; HQ keeps logos/wording.

| # | Candidate | Why | Rough cost |
|---|---|---|---|
| N1 | Brand photos from NMBOC's public Facebook and LinkedIn pages (owner's signed-in Chrome, read-only) for the 13 brands still empty | owner asked for photos per logo | M |
| N2 | Alt-text quality pass over all photos (specific: store, town, what is shown; no "image of") | Google Images + accessibility | S |
| N3 | Internal links: job pages link to 2-3 related jobs (same brand/state/stage) and the matching service page; service pages link to 3 example jobs | crawl depth + visitors find proof | S |
| N4 | Source structured data check: validate every JSON-LD block (Organization, LocalBusiness, BreadcrumbList, job pages) against schema.org required fields; fix gaps (preview still strips it) | rich results at launch | S |
| N5 | Share images: per-page og:image (source only; the preview strips og) from the page's lead photo, 1200x630 | links look good when shared at launch | S |
| N6 | Dark-mode and colour-scheme sweep of everything added in round 4 (facts box, FAQ, forms panel, trust row, snow/Christmas, brand viewer) | consistency; dark mode is a first-class mode | S |
| N7 | Copy proofread across all pages: typos, repeated phrases, tone consistency, no "The" headings, no invented claims | polish; credibility | S |
| N8 | Home phone: a "Skip the build" link at the top of the scroll-built hero that jumps past it (keyboard and touch) | long scroll section on phones; usability | S |
| N9 | Projects: filter chips by brand and by state (client-side, progressive enhancement, URL-hash state) if not already there | visitors look for their brand/area | M |
| N10 | Virtual tour on phones: check walk-mode and orbit controls with touch emulation; fix any control that is hard to hit or hidden | phones are most visitors | S |
| R4 | Reserve: founding year conflict (2001 vs 1991) -> ask owner later, no build | needs owner | - |
| R5 | Reserve: news posts as individual indexable pages (check whether they exist first) | Google | S-M |
