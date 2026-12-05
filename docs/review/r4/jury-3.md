# Round 4 jury ruling, batch 3 (2026-12-05)

Five lenses, scored 1-5 (5 = best; for R a 5 = lowest risk; for C a 5 = cheapest). One lens each:
G = owner goals, V = visitor value, R = hard-rule risk, C = token/time cost, Q = craft payoff.

Already-done checks (Grep/Glob in demo/): no `demo/public/news/` folder, so B2 is still open. No Staten Island, Gaithersburg,
Cheltenham or Galloway job page exists, so B1 is open. `features.html` still reads "WCAG 2.2 AA accessibility standard.",
so B4's softening is open. Job pages still have `fetchpriority="high"` on brand pages, so B3 is open. Nothing vetoed as done.

## Score table

| ID | G | V | R | C | Q | Total | Juror reasons (one line each) |
|---|---|---|---|---|---|---|---|
| B1 | 5 | 4 | 3 | 2 | 4 | 18 | G: more indexable real work. V: visitors see real NMBOC jobs. R: only jobs NMBOC's own posts show as theirs; medium risk. C: M, careful sourcing. Q: same generator as other jobs. |
| B2 | 5 | 4 | 4 | 3 | 4 | 20 | G: news pages are new indexable URLs. V: shareable posts. R: quote only public NMBOC posts, invent nothing. C: M, one generator. Q: unique titles, real JSON-LD. |
| B3 | 4 | 3 | 5 | 4 | 3 | 19 | G: Core Web Vitals. V: faster phones. R: measurement only, no content change. C: one measure, fix only if over 2.5 s. Q: modest. |
| B4 | 4 | 3 | 5 | 5 | 4 | 21 | G: one service name, no over-claim. V: consistent wording. R: softer claim, no new claims. C: S, a few text edits. Q: finished feel. |
| B5 | 3 | 3 | 4 | 3 | 3 | 16 | G: sharing looks right. V: sharper lead photo. R: upscale is an AI step, needs artefact check. C: tool install plus checks. Q: overlaps N5 (already approved). |
| B6 | 4 | 5 | 5 | 4 | 4 | 22 | G: owner asked captions name the store. V: visitors see where the work was. R: only where job data confirms it. C: S, text only. Q: specific captions. |
| B7 | 3 | 4 | 5 | 3 | 5 | 20 | G: owner asked for clean lighting. V: no jump on phones. R: none. C: S-M, meter work. Q: real craft fix. |
| B8 | 4 | 3 | 5 | 4 | 3 | 19 | G: keeps round-4 changes safe. V: no broken pages. R: none. C: one sweep of 37 pages. Q: QA only. Do last. |

## Vetoes

- None. No candidate is already done, and none breaks a hard rule as written.
- B5: vetoed as a duplicate. Its og:image part is N5 (approved in batch 2). Its upscale part is low value for the cost.

## Ruling

Approved (7 of the 8 cap, in order):
1. **B6 Phase captions name the store** (22). Brief: home hero phase-card captions name the store and town only where
   `demo/public/data/jobs.json` confirms it; leave the rest generic. Builder: Sonnet / medium.
2. **B4 Proofread flags** (21). Brief: one service name ("Ground-up retail construction") everywhere, short form in nav
   only; change features.html to "built and tested against WCAG 2.2 AA"; keep restaurant-pad wording retail-centre framed.
   Builder: Sonnet / medium.
3. **B2 News pages** (20). Brief: one page per news item at /news/<slug>.html, unique titles (dedupe the "Team birthdays"
   posts by date), NewsArticle JSON-LD, linked from the news list and Home reels. Quote only public NMBOC posts. Builder:
   Sonnet / high.
4. **B7 Tour luminance jump** (20). Brief: find the ~7-point jump on the first building switch on phones with the lighting
   meter, fix the cause, keep epilepsy-safe and reduced-motion rules. Builder: Sonnet / high.
5. **B3 Job-page LCP** (19). Brief: re-measure LCP on the live preview on a throttled phone profile; only if above 2.5 s,
   set below-fold thumbs to fetchpriority low or smaller sizes. Builder: Sonnet / medium.
6. **B1 Instagram-sourced job pages** (18). Brief: add the Five Below Staten Island NY and Gaithersburg MD, dd's DISCOUNTS
   Cheltenham PA, and Starbucks Galloway NJ job entries only where the post caption or date shows NMBOC's own job. Same
   generator; a brand page for Five Below only if the brand-page rule is met. No claims beyond the post. Builder:
   Sonnet / high.
7. **B8 Full regression QA** (19). Brief: kit check on all 37 pages, screenshots at 320/768/1600 and Edge, console errors,
   broken links; fix what breaks. Run last, after 1-6. Builder: Sonnet / medium.

Rejected:
- **B5 Sunnyside upscale and og crops** (16): low value; og part duplicates N5; upscale needs a tool download and artefact
  checks for little gain.

Cost note: 7 Sonnet builds (medium and high), no Opus, no Haiku. Build one at a time, in order; B8 is the gate.
