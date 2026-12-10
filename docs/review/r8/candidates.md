# Round 8 candidates (lead, 2026-12-10)

Every change proposed for this round, one line each, with where the full text is. The jury votes on each; the judge
rules. Sources: `direction.md` (designer, D), `advisor-look.md` (L), `advisor-build.md` (B),
`docs/research/r8-restrained-design.md` last section (R), `docs/review/r7/ruling.md` (round 7 items still unbuilt).
Prototype shots for C1 to C5: `.work/shots/r8/proto/p-*.png`. Before shots: `.work/shots/r8/before/`.

## New ideas (add)
| # | Candidate | Source |
|---|---|---|
| C1 | Phase line on every job: seven dots on Home and Tour job cards, and a Phases column in the Projects job log, from real job data | D1 |
| C2 | Home "Three ways we work with you" becomes one chart: three service rows whose dots share seven numbered columns | D2 |
| C3 | Hero drawing gets three line strengths | D3 (second half) |
| C4 | A line drawing of the store front closes every page, across the top of the footer (small inline SVG, wipes on with scroll) | D4 |
| C5 | Job page: sticky phase index beside the photos, photos in phase order, phase-first captions (replaces round 7 item 6) | D5 |
| C6 | Tour "Seven phases" band becomes a plain 7-row index | D6 (second half) |
| C7 | One hover and focus rule for the whole site: only small drawing marks move (crop marks appear, arrows nudge 3 px); photos and cards never move | D7 |
| C8 | Service pages: phase dots in the page head showing where the service sits in a store's life; real photo band moved up with three job cards | D8, L7 |
| C9 | Hero first frame shows the finished storefront and sign band in faint lines behind the phase 1 lines, so it reads as a retail store at once | L2 |
| C10 | One label and value row per phase in small type (what happens, how long) as the "look closer" layer | R4 |
| C11 | "As of" date on every count and number | R9 |
| C12 | One fixed motion set: one easing curve, 150 to 200 ms hovers, 350 to 650 ms reveals, about 1.2 s only for phase changes | R7 |
| C13 | Scroll-driven reveals that play once, `content-visibility` on long lists, dialog entry transitions (cheap richness from features the site already uses) | B3 |
| C14 | Pull forward round 7 K9: dark-mode storefront glass, sign band and light pools glow at phase 6 and up | D section 6 |

## Remove or quiet
| # | Candidate | Source |
|---|---|---|
| C15 | Home hero panel cut to eyebrow, h1, one-line lede, two buttons, one emergency line; tour and skip links move into the stepper box (designer: five things instead of nine; advisor: remove the boxed panel entirely) | D3, L1 |
| C16 | Home cut from 7 sections after the hero to 5: facts become one line under the brand wall, career row joins the closer, no photo used twice | L3 |
| C17 | Home phase cards trimmed to numeral, title, one sentence, job caption; drop "Phase N of 7"; "Covered by" only on the tour panel | L4 |
| C18 | Tour controls: 13 bordered buttons become 3 quiet groups; stepper and Play stay on the model; auto-rotation stops until asked | D6, L5 |
| C19 | Brand wall starts with one row of the national chains, landlords on a quieter second line, plainer heading than "Trusted by leading brands" | L6 |
| C20 | About: one statement instead of three; leadership as names and titles without initials tiles until real photos exist | L8 |
| C21 | Drop the jump-link row on the Facility maintenance page | L7 |
| C22 | Cut repeats: the phone number shows 7 times and "Request service" 12 times on Home; keep one primary action in the same words | L verdict, R5 |
| C23 | Dark mode paper stays close to the navy band colour, not near-black, so the wireframe does not read as a sci-fi screen | L risks |
| C24 | Light theme 3D ground: the lime green under sky blue is the loudest colour on the site (it came from the owner's round 6 request, so this can only become an option shown to the owner) | D flagged |
| C25 | On phones, replace the scroll-driven hero with a step control or a static strip of seven phases | R10 |

## Round 7 items still unbuilt (already judged once; vote on whether they still belong in this round)
| # | Candidate | Source |
|---|---|---|
| C26 | Item 3: per-phase tour cameras so each phase reads; anchor phase 4 roof closed with a cut-away (half built) | r7 3 |
| C27 | Item 4: theme button in the header, dark menu edge, request-service form fixes, 14 px type floor (half built) | r7 4 |
| C28 | Item 5: About and Careers read as finished (owner notes behind a switch, real HQ photo, layout fixes) | r7 5 |
| C29 | Item 7: one fogged ground plane, soft trees, then a sharper hero within the same frame time | r7 7 |
| C30 | Item 8: Projects page filters in one row, sharp feature tile, one caption pattern, job log columns | r7 8 |
| C31 | Item 9: Ross card cover, news row not cut mid-card, brand wall logos balanced by eye, 4 columns on phones | r7 9 |
| C32 | Item 10: model realism (car, excavator, soil, HQ trees, sign tray), then re-shoot all 21 stills | r7 10 |

## Housekeeping (no vote needed unless a juror objects)
Font preload in the shared head (fixes desktop layout shift), `.gitattributes` for line endings, `fetchpriority` on the
Home main image, `tour.css` no longer loaded on service pages, rebuild the blueprint and tour stills last.

## Open fact question
Home phase cards say build-outs cover phases 3 to 6; `retail-build-outs.html` lists 1, 3, 4, 5, 6. C2 and C8 need one
answer (writer and fact-checker, from `docs/research/`).
