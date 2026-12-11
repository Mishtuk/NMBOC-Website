# Round 9 brief (Desktop, 2026-12-10 night)

## Owner's words (2026-12-10, before bed)
"Do a review with Fable 5.2 subagents: coders, designers, 3D modelers, a boss that keeps everyone on task, a judge, a
jury of five, and a mediator. Work on fixing 3D models. Do a full scan of the website, see what needs to be done and
reviewed, and based off judge and jury votes criticize every single page and see what could be done. I would really
like this to be a good website. Make a backup copy first. Keep working through the night. Don't ask me questions."
Models: Fable 5.2 for visual direction, daring layouts, motion and complex builds; Opus 5.5 for everyday building and
iteration, with specific styling instructions from the boss.

## What that means here (lead's reading)
- Backup: `V:\Backups\NMBOCWebsite-2026-12-10` (full folder copy at f85f7bd, before the pull). Work is on branch
  `desktop-r9`, so the Laptop's unpushed round 8 work (A1 header, C1 tour cameras) cannot be overwritten by a pull.
- Round 8's ruling (`docs/review/r8/ruling.md`, judged today by 7 jurors) stands. Its 20 build items are already
  judged: build them, do not vote on them again. Its "Do not touch" and "Never do" lists stand.
- New tonight: (1) a fresh page-by-page critique of every page, (2) a 3D model review and fixes. The owner asked for
  3D model fixes directly, so r8's deferral of model realism (C32) is lifted. Frame time must still not get worse.
- New findings go to a 5-juror vote, a mediator for disagreements, then the judge. Owner is asleep: nobody asks him.

## Fixed limits
- `CONTEXT.md` hard rules, `DECISIONS.md`, r8 ruling sections 3 "Never do", 5 and 8. Nothing published, pushed
  only to this private repo. No contact with anyone. Real photos only. No client names or logos on 3D buildings.
- Palette and dark-paper changes are owner options (shown side by side, not rolled out).
- One working tree. Coders never run git; the lead commits per order. Never update a staleness hash by hand.
- Local server is already running on http://127.0.0.1:4321 (do not start or stop it). Build: `node tools/build.mjs`
  from `demo/`. Tests: `node --test` from `demo/` (2 staleness tests red until the Final order).

## Team
| Role | Model / effort | Writes |
|---|---|---|
| Designer (art director) | Fable high | `critique-pages.md`, later `review-N.md` |
| 3D modeler (review, then fixes) | Fable high | `models-review.md`, then `js/tour/buildings/*` |
| Scanner (code, tests, speed, access) | Opus medium | `scan.md` |
| Jurors x5, one lens each | Sonnet medium | `jury/<lens>.md` |
| Mediator | Sonnet medium | `mediation.md` |
| Judge | Opus high | `ruling.md` |
| Boss | Opus high | `orders.md`, checks every finished order against its brief |
| Coders | Opus high (chrome, Home, tour page), Opus medium (other pages, tools) | code + `log.md` |

Jury lenses: retail buyer; company owner; craft and restraint; phone, access and speed; 3D realism and trust.

## Order of work
1. Baseline: build, tests, shots of every page at 1280 and 390, light and dark (`.work/shots/r9-before/`).
2. In parallel: designer critique, 3D model review, scanner. Also in parallel (already judged, r8 order table):
   A1 header and C1 tour cameras, restarted from checkpoint abafdd8.
3. Lead lists the new candidates in `candidates.md`. Jury votes. Mediator settles conflicts. Judge rules.
4. Boss writes `orders.md` (r8 orders still unbuilt + r9 ruling), tracks that never share files.
5. Builds, wave by wave. After each order: tests, boss check, lead commits and pushes, HANDOFF updated.
6. Final order (r8 section 7), fresh shots, designer review, one fix pass. Then repeat from 2 while it still pays.
