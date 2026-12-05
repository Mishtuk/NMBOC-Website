# R4 N6: dark-mode and colour-scheme sweep

Method: headless Chrome (demo/tools/qa/cdp.mjs). Every visible text node on each page: computed colour composited over the effective background, ratio vs WCAG 2.2 AA (4.5, or 3 for large text). Run for light and dark x default + 9 data-scheme values (slate, spruce, cyanotype, teal, blueprint, olive, terracotta, graphite, hivis).

Pages at 1440: a job page (projects/burlington-columbia-md), retail-build-outs (service blocks), request-a-bid (side panels), about (trust row, colours panel opened incl. season picker), 404, /, request-service, national-accounts, brands/burlington (cards), projects, where-we-build/maryland, facility-maintenance, commercial-construction, features, careers, news, tour (phase band, docked panel). At 390: about, request-a-bid, retail-build-outs, tour.

Result: 0 text-contrast failures in any combination (footer line and 404 links are on every page).
Tokens: every palettes.css/site.css block checked (30): --focus >= 3:1 on bg/surface/bg2, --field >= 3:1 on surface, band-accent >= 3:1 on band, text/muted/accent/error >= 4.5:1, --signal >= 4.5:1. All pass. Season picker (dark default): selected 11,22,38 on 169,194,228 (high); unselected text 233,237,242 on 24,28,35, border 7A8496 (>= 3:1).
All round-4 CSS uses tokens only (no hard-coded colours; fallbacks in tour.css are tokens' defaults). Purple: none in any dark palette.
--ph (inline photo average, mid-tones) is only a pre-load placeholder behind images, not text; left as is.

Fixes: none needed, no CSS changed.
Not covered: brand-viewer empty state (no data state reachable in static build), focus ring drawn in live pages beyond the kit check's Tab + rings pass (PASS).
Gates: node --test 168/168 pass; kit check-site PASS.
