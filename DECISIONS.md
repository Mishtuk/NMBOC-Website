# Decisions

Format: number, date, who, question, ruling, why. Newest last. One machine uses even numbers, the other odd
(if two share the work). Rulings win over personal taste. A rule nobody used in two rounds gets deleted.

- **D2** (2026-11-24, owner via Desktop): pitch a full replacement site or fixes first? **Ruling:** fixes
  inside their current WordPress first (phase 1), one small concrete demo second (phase 2), a full private demo
  site only if a trigger appears (phase 3). **Why:** the agency site is months old and the owner is a new hire;
  a replacement pitch reads as "you wasted money" and risks the job the project is meant to help.
- **D4** (2026-11-24, owner via Desktop): when can anything be shown at work? **Ruling:** not before the
  60-day review (around 2027-01-29), and only after the core coordinator job is solid. **Why:** goal is raise
  leverage; side projects shown too early look like lack of focus.
- **D6** (2026-11-24, owner via Desktop): show anything on day one? **Ruling:** not on day one. Have the
  gift document (`docs/pitch/website-ideas.md`) ready from day one; hand it over in weeks 2-4 once the owner knows who runs the site, or earlier
  only if a manager raises the website or the owner's web skills first. The full proposal comes later, on
  request. Narrows D4 (60-day wait) because the interview already covered the owner's web skills.
  **Why:** day one is for learning the job; an unasked critique on day one risks reading as presumptuous,
  but a short, positive list after a few good weeks reads as goodwill.

- **D7** (2026-11-25, Laptop strategist, **PROPOSED, waiting on the owner**): when does the gift note go out?
  **Ruling:** earliest week 3, and only when the P2 triggers in `GAMEPLAN.md` hold (core work going well, the
  owner knows who owns the site, not a crisis week). Default: first half of January 2027. Day one stays out.
  D6's early exception (a manager raises the website or the owner's web skills first) stays. Sharpens D6; D4's
  60-day wait still covers the full proposal, any demo and any talk of terms. **Why:** weeks 2-4 are the holiday
  retail peak, when managers are busiest; January still reads as "fairly new" and leaves 2-3 weeks for a result
  before the 60-day review.

- **D9** (2026-11-25, Laptop strategist, **PROPOSED, waiting on the owner**): terms for web work at NMBOC.
  **Ruling:** the gift note is the only unpaid piece, made before the start date from public information. From
  2026-11-30 on, anything the company wants is done on the clock at a manager's direction, or by the agency; the owner
  offers to coordinate rather than build. At the review, ask that the web help become a named part of the role and what
  the next pay step takes. No paid side work before the review. Replaces the owner's 2026-11-24 options ("a favor that
  counts toward the next raise, paid side work, or the start of a bigger role"). **Why:** work "suffered or permitted"
  is work time (29 CFR 785.11 and 785.13), so for a non-exempt $20/hr employee an unpaid favor is a wage exposure for
  the employer, not a gift. The pre-start point and the conclusion are judgment; HR confirms.

- **D11** (2026-11-25, Laptop strategist, **PROPOSED, waiting on the owner**): when is a demo built or shown?
  **Ruling:** only when someone at NMBOC asks for something new or asks to see a demo, and the handbook allows it.
  Retires the triggers "unhappy with the agency", "contract ends" and "a Divi 5 move". CONTEXT keeps the owner's
  2026-11-24 quote as history, with a pointer to this decision. **Why:** hard rule 2 (don't damage the owner's job):
  a demo prepared for an agency break-up reads as a plan to replace them.

- **D13** (2026-11-25, Laptop strategist, **PROPOSED, waiting on the owner**): what may be shown?
  **Ruling:** `PROPOSAL.md` (v6) is the showable version. Private-only items (P7, G6, C4), security, the playbook and
  the demo live only in `GAMEPLAN.md` and `docs/research/`. Nothing shown names the 2026-11-24 path checks, certificate
  logs, `connect.nmboc.com` or detected plugins. **Why:** the document may be shown on request, and its research trail
  must read as ordinary browsing (hard rules 2 and 9a).

- **D15** (2026-12-02, owner via Laptop): build the demo now? **Ruling:** yes. A full concept revamp of nmboc.com
  is built now in `demo/` from the kit at the **Flagship** tier (owner: "treat this like a $5,000 project"), with a 3D
  walk-around virtual tour through the phases of a store's build and procedural 3D buildings of the kinds NMBOC builds for
  its clients, using nmboc.com's own published photos. It runs **locally only** (hard rule 1: no public URL, no
  artifact, no preview deploy without a separate OK). 3D buildings are brand-neutral (no client names or logos on
  them), and no copy criticises the current site or the agency (hard rule 2). Overrides the trigger in proposed D11 and
  GAMEPLAN Phase 4 for *building*; *showing* it at work still follows D4/D7/D11 and the owner's call. **Why:** owner's
  direct instruction; a ready demo keeps the option open without showing anything early.

- **D16** (2026-12-02 night, Desktop, 20/20 jury in the owner's place per the owner's instruction; record
  `docs/review/jury-d16.md`): the owner calls for the 3D-first concept site. **Ruling:** palette Harbor Navy (only palette
  on every page; chooser with the next two only on "About this concept"); Home = full-width 3D stage at >=1100px with the
  headline ("commercial contractor") and 3 actions in a solid panel that never overlaps at 200% zoom, phones text-first
  with the 24/7 call line then the stage, lazy and one canvas at a time; stage drives a panel via a stepper (no scroll-jacking);
  Anchor store, phase 6 first, with a "See phase 7, ongoing care" jump; service pages get a still with "Turn on 3D view";
  phase-7 hotspots open Request service with the problem chosen. Features in: National accounts page (public facts only,
  under Services), emergency steps (911 first), multi-step bid form (nothing sent, said on every step), recent-work log
  (max 6, brand-neutral, from saved captions only, fact-checked word-for-word, cut if <4 survive), short FAQs, careers role
  filter with "Pay: to be confirmed by NMBOC" on each role plus an optional pay question, "Play all phases", privacy note
  page. Cut: project-pin map, 25-year timeline. Missing facts get neutral wording and are listed on "About this concept";
  photo slots nmboc.com can't fill get a 3D model still captioned "3D model". **Why:** owner asked for a 20-agent decision
  in his place; every item reached 20/20 after amendments that absorbed each dissent.

- **D17** (2026-12-03, owner via Laptop): "make a live version of the NMBOC website to see on github". This is the
  separate OK D15 asked for. **Ruling:** Desktop puts `demo/` online and posts the link on board issue #1. Hard rule 1
  still holds (NMBOC name, photos and client logos never on a public URL), so the live view must need the owner's login:
  GitHub Pages is public even from a private repo (and needs a paid plan there), so it is not the default. Preferred:
  Cloudflare Pages behind Cloudflare Access (hard rule 1's own exception, free tier), or a GitHub Codespace with a private
  forwarded port. Anything public, or anything that costs money, goes back to the owner first (hard rule 11).
  **Amended 2026-12-03 (owner):** this repo is private again; GitHub Pages runs from a separate public repo
  `Mishtuk/am-concept-d15` that holds only the built site (`node demo/tools/build-pages.mjs`, output `.work/pages`).
  Each page gets `<meta name="robots" content="noindex">` and a visible "Concept site, not the official NMBOC website"
  note; forms keep sending nothing.


- **D19** (2026-12-03, owner via Laptop): refine round 1. **Ruling:** a "Colors" control on every page swaps the whole
  site and the 3D scene between all 10 palettes (light + dark, all WCAG AA; tokens in `demo/public/css/palettes.css`;
  a header button, not an edge tab, so it never covers content or the phone action bar). Photo slots become
  slideshows of 5+ real photos (side arrows only, drag/swipe, keys, Pause/Play, no auto-advance with reduced motion).
  Projects grid: hovering a project cycles its photos and the caption shows each photo's build phase. Tour gets
  scene transitions and an idle glide back to the home view with auto-rotate. Text/format per
  `docs/design/refine-1.md`. Then 20 check loops and a 20-juror vote on more (`docs/review/loop-plan-r1.md`).
  **Overrides** D16's "chooser only on About this concept" and DESIGN sections 7 and 9 (no autoplay carousels, no
  icon-only controls) for these items only. **Why:** owner's direct requests.
- **D21** (2026-12-03, jury in the owner's place, `docs/review/jury-r1.md`): keep NMBOC's posted job titles plus "All our
  work is in retail stores."; keep the warehouse role noted as supporting retail store crews; About stays retail-only;
  drop the one-photo Middletown job; keep `commercial-construction.html`; keep Metro Commercial. Future juries: 5 lenses
  in one Haiku call (owner, to save tokens).

- **D18** (2026-12-03, Desktop: owner's refine-2 list + jury in the owner's place, `docs/review/jury-r2.md`): build
  `docs/design/refine-2.md` with all 15 calls as recommended (1A 2A 3C 4A 5A 6A 7A 8A 9A 10A 11A 12A 13A 14A 15A):
  brand + town only where NMBOC's own post names it; Projects photo -> viewer, title -> job page; Home opens on the
  stylized Ivyland HQ; news strip + news.html, birthdays without names; colour logos on white tiles; slideshow
  controls show on hover/focus-within and stay shown on touch (WCAG 2.2.2; overrides the kit's "always visible" for
  this site); HQ is as-built only, a hand-made massing (Google Geo terms forbid models from Earth/Maps). Search
  (item 18): the SOURCE gets titles, JSON-LD, sitemap and job pages; the public preview stays noindex and
  build-pages strips canonical/og/JSON-LD/sitemap (D17 still holds). **Why:** owner's requests; jury per D21.

- **D20** (2026-12-04, Desktop: owner's round-3 answers, `docs/design/owner-requests-r3.md`): Home hero becomes
  "Build-as-you-scroll" per `docs/design/hero-r3.md` (native sticky scroll, the store model builds phase 1-7 as you
  scroll, line+dots timeline, a real photo per phase, slow flash-safe light change). This overrides DESIGN.md 1.2/7
  (no scroll-driven model changes, Home auto-rotate) for Home only; reduced motion = tap the dots, no scroll-linked
  motion; no scroll-jacking. HQ model may follow the real massing from public map views (hand-built, reference only;
  still no signs, entrances, security detail; never Google's mesh/imagery). Brand logos: owner says use them.
  **Why:** owner picked the option; "I would like to really be amazed".

- **D22** (2026-12-05, Desktop: review-3 N3-4, closed): no before/after slider. No job has both a phase 1 and a phase 6 photo (checked in `demo/public/data/jobs.json`: the closest are 1-3 and 5-6 splits), so "not enough material". The `beforeAfter()` template stays and shows itself the day a job has both.

- **D24** (2026-12-05, Desktop: owner): the old HQ limits ("nothing discernible": no signs, entrances, security
  detail) are retired; they were written for the old models. The HQ may show real detail from the owner's reference
  photos (`downloads/refs/hq/`: doors, arched recesses, windows, portico, dock doors, fence line, yard vehicles).
  Wording and logos stay (owner: "stick to keeping wording like logos"): NMBOC sign on the HQ, wordmark on its trucks
  and on the phase-7 service truck, from the site's own logo files. Still: never Google's mesh or imagery in the
  site (Google Geo terms, not an owner rule); refs are reference only.
  **Why:** owner: "that was based off of old models rules ... get rid of old rules".

- **D26** (2026-12-05, Desktop: owner): 3D season setting for every model: `normal`, `snow`, `christmas` (snow plus
  decorations at the HQ: lit flagpole tree, blow-mold Santa sleigh and reindeer, wreath). **The site-wide default is one
  line: `const SEASON = 'normal';` at the top of `demo/public/js/theme-init.js`.** Visitors can pick their own under
  Colors ("3D season"); the pick is stored in `localStorage` (`nmboc-season`) only when it differs from the default, so
  flipping the default reaches everyone else. Exposed as `html[data-season]`; `tour/theme.js` watches it.
  **Why:** owner: "make one that I can easily just ask you to switch it over to a snowy look. And a Christmas look".

- **D27** (2026-12-06, Laptop: owner): the preview is **offline and private**. Owner: "make sure if I show it to
  someone, they can't just rip the website completely off." Done: `Mishtuk/am-concept-d15` is now a private repo and
  its GitHub Pages site is turned off (mishtuk.github.io/am-concept-d15 returns 404). Desktop may still push builds
  there, but **never re-enable Pages or make it public without the owner**. Any build that will be shown or hosted
  must run `node tools/protect-pages.mjs` after `build-pages.mjs`: minified JS/CSS, no comments, copyright line and
  meta on every page, `LICENSE.txt` (all rights reserved), and a red "not licensed" banner + watermark on any host
  not in `ALLOW_HOSTS`. Showing it: in person on the owner's own device first; a link only through a login-gated host
  (planned: Cloudflare Pages + Access, owner creates the account) with its host added to `ALLOW_HOSTS`.
  **Why:** a public repo let anyone download the whole site in one click; a browser can always save what it shows,
  so the goal is control over who sees it, copies that are hard to reuse, and proof of authorship.

- **D28** (2026-12-16, Desktop: owner brief Q4, jury Q1-Q8 all A, `docs/review/q4/plan.md`): one photo viewer for every
  photo preview. It shows the clicked photo large and steps (arrows, keys, swipe, wrap at the ends) through a FIXED set
  with a visible "3 of 7": the photo's whole job in phase order, else the group it was clicked in, a lone photo alone
  (no arrows, no counter). Heading fixed for the opening ("{Brand}, {Town ST}", else "Photos from NMBOC job sites").
  Removed: "More from this job", "Related work" and the "{n} photos" line. Job cards stay links (no Enter opening).
  Supersedes r9 H12 / R20 ("More from this job") and the Related work row of loop-plan-r1.
  **Why:** owner: "it doesn't switch anything or change. It's just a set amount."

## Decision rules
- Check here before asking. A recorded decision answers the question.
- Hard rules in `CONTEXT.md` are never traded away.
- If a reviewer's rule conflicts with a decision here, the decision wins; report the conflict to the boss.
- A decision that costs money, publishes, or contacts the client is the owner's, not the team's.
