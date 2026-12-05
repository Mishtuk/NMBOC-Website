# N4 JSON-LD validation (round 4)

Checker: `demo/tools/qa/jsonld-check.mjs` (test: `demo/tests/jsonld.test.mjs`). Run `node tools/qa/jsonld-check.mjs` from `demo/`.

Scope: 34 source pages with markup, 58 blocks. Types: GeneralContractor (Home, About), WebSite (Home), WebPage (5 brand pages), Service (4 service pages), Article (13 job pages), BreadcrumbList (33), plus nested ImageObject, PostalAddress, ContactPoint, OpeningHoursSpecification, Place.

Checks: JSON parses; `@context`; required fields per type (Google), recommended fields as warnings; no empty strings, arrays or nulls; absolute http(s) URLs for url/item/contentUrl/hasMap/image/logo/sameAs; ISO 8601 dates; `@id` on-origin and every `@id` reference (`#org`) defined; breadcrumb positions 1..n, names, item URL on all but the last; Article headline <= 110 chars and image URLs; address has street, locality, region.

Result: 0 errors, 0 warnings. No generator gaps found, so no generator change.

Notes:
- No FAQPage is emitted and none was added (Google limits FAQ rich results to a few authoritative sites).
- No ratings, reviews or aggregateRating; foundingDate stays 2001 per CONTEXT.md (the 1991 figure is ruled wrong there).
- Article is used for job pages (no NewsArticle); fine for Google. Job pages carry a Place, not JobPosting (they are completed projects).
- Preview check: `OUT=.work/jsonld-preview node tools/build-pages.mjs` leaves 0 files containing application/ld+json (D17/D18 hold).
