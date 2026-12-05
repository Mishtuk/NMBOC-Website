# Round 4 jury ruling, batch 2 (2026-12-05)

Five lenses, scored 1-5 (5 = best; for R a 5 = lowest risk; for C a 5 = cheapest). One lens each:
G = owner goals, V = visitor value, R = hard-rule risk, C = token/time cost, Q = craft payoff.

Already-done checks (Grep in demo/): N8 "Skip the build" link already in `public/index.html` (lines 94 and 104), so vetoed.
N9: Projects has only a type filter (All / Build-outs / Ground-up / Maintenance); no brand or state filter, so still open.
R5: no `demo/public/news/` folder; news items have no own pages, so still open.

## Score table

| ID | G | V | R | C | Q | Total | Juror reasons (one line each) |
|---|---|---|---|---|---|---|---|
| N1 | 4 | 3 | 2 | 2 | 3 | 14 | G: photos per logo wanted. V: real photos help. R: "owner's signed-in Chrome" breaks rule 2 (no logins) and social-platform terms. C: manual, slow. Q: unclear rights and quality. |
| N2 | 4 | 4 | 5 | 4 | 3 | 20 | G: image search and accessibility. V: screen-reader users get the store and town. R: must describe only what is seen. C: one pass. Q: specific, honest alt text. |
| N3 | 5 | 4 | 5 | 4 | 4 | 22 | G: crawl depth and internal links for search. V: visitors find proof and related jobs. R: links to existing pages only. C: small template change. Q: strong structure. |
| N4 | 5 | 3 | 5 | 4 | 4 | 21 | G: rich-result eligibility at launch. V: little visible change. R: validation only, no new claims. C: one script and fixes. Q: clean markup. |
| N5 | 4 | 3 | 5 | 4 | 3 | 19 | G: links look right when shared. V: nicer previews. R: source only, real site photos. C: scripted crops. Q: fine. |
| N6 | 3 | 4 | 5 | 4 | 4 | 20 | G: consistency and dark mode as a first-class mode. V: no broken contrast at night. R: none. C: a sweep with screenshots. Q: polish. |
| N7 | 4 | 4 | 4 | 4 | 3 | 19 | G: credibility with the employer. V: clearer pages. R: must not invent claims or read as "any construction". C: one read-through. Q: tone consistency. |
| N9 | 4 | 5 | 5 | 3 | 4 | 21 | G: visitors look for their brand or area. V: direct value for national-account buyers. R: data from public job pages only. C: moderate client-side work. Q: progressive enhancement. |
| N10 | 4 | 4 | 4 | 4 | 4 | 20 | G: phones are most visitors. V: controls that are easy to hit. R: test locally; keep epilepsy-safe and reduced-motion rules. C: touch emulation pass. Q: finished feel. Overlaps C1/C4, so do after them. |
| R5 | 4 | 3 | 4 | 3 | 3 | 17 | G: one indexable page per news item. V: moderate. R: quote only public NMBOC posts. C: template plus data work. Q: fine. Good, but over the cap. |

## Vetoes

- N1: vetoed as written. Rule 2 says never log in to their systems; reading a company page through the owner's signed-in
  Chrome is the same risk. Could return as a logged-out, public-only read, but that is a new candidate, not this one.
- N8: already done (see above).

## Ruling

Approved (exactly 8, cap reached), in order:
1. **N3 Internal links** (22). Brief: job pages link to 2-3 related jobs (same brand, state or stage) and the matching service page; service pages link to 3 example jobs. Only links to pages that exist. Builder: Sonnet / medium.
2. **N4 Structured data check** (21). Brief: validate every JSON-LD block (Organization, LocalBusiness, BreadcrumbList, job pages) against schema.org required fields; fix gaps in source. Builder: Sonnet / medium.
3. **N9 Projects brand and state filters** (21). Brief: add brand and state chips beside the existing type filter; client-side, progressive enhancement, URL-hash state, keyboard and label support. Builder: Sonnet / high.
4. **N5 Share images** (19). Brief: per-page og:image, 1200x630 crop from the page's lead photo, source only. Builder: Haiku / low (scripted crops; check a few by eye).
5. **N2 Alt-text pass** (20). Brief: specific alt text over all photos (store, town, what is shown); no "image of"; describe only what is visible. Builder: Sonnet / medium.
6. **N6 Dark-mode sweep** (20). Brief: check every round-4 addition (facts box, FAQ, forms panel, trust row, snow/Christmas, brand viewer) in both colour schemes; fix contrast. Builder: Sonnet / medium.
7. **N7 Copy proofread** (19). Brief: typos, repeated phrases, tone, no "The" headings, no invented claims; retail-only wording. Builder: Sonnet / medium.
8. **N10 Tour phone controls** (20). Brief: touch-emulated check of walk and orbit controls on phones; fix hard-to-hit or hidden controls; keep reduced-motion and epilepsy-safe rules. Run after C1 and C4 land. Builder: Sonnet / high.

Rejected:
- **R5 News pages** (17): good for search but cut by the 8-item cap. Keep for the next round; no news pages exist yet, so it is still open.
- **N1 Brand photos from social pages** (14): vetoed, see above.
- **N8 Skip link** (18 on paper): already done in `public/index.html`.

Cost note: approved set is 6 Sonnet builds (medium and high), 1 Haiku/low chore, no Opus. Build one at a time, in order.
