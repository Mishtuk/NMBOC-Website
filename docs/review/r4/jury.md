# Round 4 jury ruling (2026-12-05)

Five lenses, scored 1-5 (5 = best; for lens 3 a 5 = lowest risk, for lens 4 a 5 = cheapest). One lens each:
G = owner goals, V = visitor value, R = hard-rule risk, C = cost, Q = craft payoff.

## Score table

| ID | G | V | R | C | Q | Total | Juror reasons (one line each) |
|---|---|---|---|---|---|---|---|
| C1 | 5 | 4 | 4 | 2 | 4 | 19 | G: speed is a ranking factor. V: faster on phones in the field. R: must keep 3D motion/reduced-motion intact. C: profiling plus several fixes. Q: real LCP/INP gains. |
| C2 | 4 | 4 | 5 | 4 | 3 | 20 | G: indexable facts text. V: buyers skim for store, town, stage. R: from public posts and job-meta only. C: small. Q: clean, reusable block. |
| C3 | 3 | 4 | 3 | 4 | 3 | 17 | G: modest search value. V: clients check credentials before a bid. R: only publicly stated items; anything unverified is a risk. C: research first, then small. Q: plain strip. |
| C4 | 3 | 4 | 5 | 3 | 4 | 19 | G: neutral for search, required for WCAG. V: keyboard and screen-reader users. R: this is the rule itself. C: audit plus fixes. Q: sliders and dots work for everyone. |
| C5 | 2 | 2 | 5 | 5 | 2 | 16 | G: little search value. V: staff-facing, not visitors. R: no risk. C: cheap. Q: process doc, not site craft. Rejected on value. |
| C6 | 1 | 2 | 5 | 4 | 2 | 14 | G: no effect on the site. V: owner-meeting aid only. R: recording a local preview is fine. C: moderate. Q: a video, not a site change. Rejected. |
| C7 | 5 | 4 | 4 | 3 | 4 | 20 | G: indexable service text. V: answers before the call. R: must read as retail-only, never "any construction", public info only. C: moderate copy work. Q: strong content. |
| C8 | 3 | 4 | 4 | 4 | 3 | 18 | G: neutral. V: fewer abandoned requests. R: forms stay non-submitting in preview. C: small. Q: clear steps and validation. |
| C9 | 4 | 4 | 3 | 3 | 3 | 17 | G: careers pages are indexable. V: a real reason to visit for trades job seekers. R: public boards only, no contact, job data must be quoted exactly. C: research step. Q: solid listing pattern. |
| C10 | 2 | 3 | 5 | 5 | 3 | 18 | G: small speed feel. V: no empty grey boxes. R: no risk. C: cheap. Q: finished feel. |
| R1 | 3 | 3 | 4 | 5 | 3 | 18 | G: local relevance. V: quick "where we work". R: states must match the nationwide statement. C: data-driven, cheap. Q: fine. |
| R2 | 1 | 2 | 5 | 5 | 2 | 15 | G: no search value. V: niche (printing). R: none. C: cheap. Q: small polish. Rejected. |
| R3 | 3 | 3 | 5 | 5 | 2 | 17 | G: 404 pages with useful links keep crawlers and visitors. V: fewer dead ends. R: none. C: cheap. Q: small polish. |

## Vetoes

No candidate breaks a hard rule as written. Conditions attached (not vetoes):
- C3: only items NMBOC has publicly stated. Anything found only in internal or work material is out (rule 3).
- C7: retail-only wording (2026-12-03 decision). Public NMBOC info only.
- C9: public job boards only; no applying, no contact; quote postings exactly.
- C1: test on the local concept, never by load-testing nmboc.com (rule 9a).

## Ruling

Approved (exactly 10), in order:
1. **C2 Facts box** (20). Brief: job/project pages get a facts block (store, town, work type, stage, dates, photo count) from job-meta.json and public posts only. Builder: Sonnet / medium.
2. **C7 Service pages** (20). Brief: "what's included / how it works / common questions" per service, from public NMBOC info, retail wording only. Builder: Sonnet / high (copy accuracy matters).
3. **C1 Phone performance** (19). Brief: Lighthouse mobile on Home, tour, projects, a job page; fix top LCP/INP/CLS items; 3D loads only near view, poster first. Builder: Sonnet / high. Opus not needed; Home 3D is not being redesigned.
4. **C4 Keyboard and screen-reader audit** (19). Brief: news slider, hero dots, brand viewer, tour controls, season switch; fix findings to WCAG 2.2 AA. Builder: Sonnet / high.
5. **C8 Request form UX** (18). Brief: clear steps, inline validation, "what happens next" panel; forms stay non-submitting. Builder: Sonnet / medium.
6. **C10 Loading polish** (18). Brief: dominant-colour placeholder under each photo; no layout shift. Builder: Sonnet / medium.
7. **R1 Footer "where we work"** (18). Brief: states list from states.json in the footer, matching the nationwide statement. Builder: Haiku / low.
8. **C3 Trust strip** (17). Brief: research first (Haiku/low fetcher for public sources), then a strip of public credentials only on About and Request a bid. Builder: Sonnet / medium.
9. **C9 Careers from public boards** (17). Brief: research open roles from public boards only, each with what, where, apply path; quote exactly. Builder: Sonnet / medium; Haiku / low fetcher for listings.
10. **R3 404 page** (17). Brief: links to services and projects, search-like. Builder: Haiku / low.

Rejected:
- **C5 Staff guide + validator** (16): staff-facing, no visitor or search gain this round.
- **C6 Walkthrough recording** (14): does not change the site; the owner's meeting can use the preview directly.
- **R2 Print stylesheet** (15): niche, low payoff.

Cost note: approved set is roughly 6 Sonnet builds, 3 Haiku chores, no Opus. Build one at a time, in order.
