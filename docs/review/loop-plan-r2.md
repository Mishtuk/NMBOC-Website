# Refine round 2: workstream loops (owner, 2026-12-03)

Owner: "delegate tasks so you can spend time on each one, so each one is as good as it can be ... do loop tasks for each one."
Source of truth: `docs/design/owner-requests-r2.md` (24 items) -> `docs/design/refine-2.md` (designer spec) -> jury on the
ambiguous calls (`docs/review/jury-r2.md`, one Haiku/low agent, 5 lenses, D21 format). Before any build, the designer
amends refine-2.md with `docs/research/design-inspiration-r2.md` (kit + repos) and `docs/research/competitors-r2.md`
(best peers: borrow what fits, "don't overdo it" list wins ties). Owner: "done with the rough concepts" -> refine + standards.

Each workstream (W) gets its own dedicated loop: **build -> dedicated review -> fix**, repeated until the reviewer writes
PASS (max 3 rounds; the header gets 3 rounds minimum). Reviewer writes `docs/review/r2/<W>-review-<n>.md`; builder fixes
only that list. Lead commits after every build and every fix (author Alex Mishtuk, no AI lines).

Same-file workstreams run in order on the main tree (Track A). Workstreams with their own files run in parallel in git
worktrees (Tracks B, C) and the lead merges them.

| W | Items | Track | Builder | Reviewer |
|---|---|---|---|---|
| W1 Type + compact + no-break | 8, 9, 10 | A1 | Sonnet / high | Opus / medium (art director) |
| W2 Header, dropdowns, request buttons, theme button | 6, 7 | A2 | Sonnet / high | Opus / medium, 3+ rounds |
| W3 Image system (always-play 6.5 s, hover-cycle 2.5 s, controls on hover, arrows, first-load flash) | 1-5 | A3 | Sonnet / high | Sonnet / medium (behaviour, CDP) + art director glance |
| W4 Brands (colour logos, brand viewer, About wall) | 11-13 | A4 | Sonnet / high | Opus / medium |
| W5 Pages (About visuals, Careers, Home "What do you need", news spot, Projects filters, Recent work names) | 19-24 | A5 | Sonnet / high | Opus / medium + Haiku fact-check of names/news |
| W6 3D (Ivyland HQ stylized, Home first view, compact type buttons + HQ, full-width tour, visual polish, project placeholders) | 14-17 | B (worktree) | Opus / high | Opus / medium |
| W7 Search-ready source (titles/meta, JSON-LD, sitemap, project/news pages, preview strips + stays noindex) | 18 | C (worktree) | Sonnet / high | Sonnet / medium (SEO + security) |

Close-out (after all W PASS): refine-1 loops 12-20 as the final checks (copy, widths 320/768/1600 + Edge, security
regression, art director 3, palette sweep, slideshow banks, phones, regression, art director final + fix), then the jury
"more loops?", then publish to am-concept-d15 and post on board #1.

Owner (2026-12-03): Paramount Realty's website is a what-NOT-to-do reference only (anti-patterns in competitors-r2.md); never borrow from it.

Hard rules unchanged: preview stays noindex; reduced motion = nothing moves on its own; WCAG 2.2 AA; real photos only
(stand-ins are labelled frames, never fake photos); no "The ..." headings; no purple dark; no HTML injection; HQ model has
nothing discernible (massing only).
