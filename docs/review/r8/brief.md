# Round 8 brief (Laptop, 2026-12-10)

## Owner's words
"Through your better models and more tokens improve the website to be eye catching but not over bearing and simple
yet complex." Then: "make subagents coders designers boss and advisors."

## What that means here (lead's reading, not the owner's words)
- **Eye-catching, not overbearing:** one clear visual idea per screen that earns a second look. No loud colour, no
  motion that fights the reading, nothing that slows the page.
- **Simple yet complex:** the first read of any screen is calm and obvious (one message, one action). The depth is
  there for people who look closer: fine detail, layered information, small considered interactions.
- The 3D build-phase store is the signature. The rest of the site should feel like it belongs to it.

## Fixed limits (do not reopen)
- `CONTEXT.md` hard rules and `DECISIONS.md` rulings stand. Private repo, nothing published, no contact with anyone.
- Retail stores only. Real NMBOC photos only. No client names or logos on the 3D buildings.
- Keep the current palettes and the labelled light/dark switch. A palette change is shown to the owner as options
  first, never rolled out.
- Performance does not get worse: laptop iGPU hero frame time, CLS about 0, LCP. Reduced motion keeps working (D20).
- Round 7 is half built (checkpoint abafdd8). Its unbuilt items are in `docs/review/r7/ruling.md` (items 3 to 10);
  they are already judged, so fold them in instead of judging them again.

## Team and models (owner is on the larger plan since 2026-12-10)
| Role | Model / effort | Writes |
|---|---|---|
| Designer | Fable high | `direction.md`, later `review-N.md` |
| Advisor (first impression, buyer's eye) | Opus medium | `advisor-look.md` |
| Advisor (build cost, speed, access) | Sonnet medium | `advisor-build.md` |
| Boss | Opus high | `orders.md` |
| Coders | Sonnet high; Opus high for hero, header, 3D | code + `log.md` |

Each role follows its file in `.claude/agents/`. The lead (main session) starts the agents, commits and pushes.

## Order of work
1. Designer and both advisors, in parallel.
2. Boss turns the three papers plus the open round 7 items into `orders.md`: tracks that never share files.
3. Coders build the orders. Tests and check-site pass after each order.
4. Designer reviews fresh shots; one fix pass; commit; HANDOFF and board.
