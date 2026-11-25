# Planner review: red team

Date 2026-11-25. Lens: a hostile reader (a manager who wants the new hire to coordinate, the agency's lead
developer, a facilities buyer who has seen many contractor sites). Read: CONTEXT, DECISIONS, PROPOSAL, GAMEPLAN,
the gift, pitch README, proposal-items, all of `docs/research/`, factcheck-v5, factcheck-v6, laptop-factcheck.
No request was made to nmboc.com (rule 9a). One WebSearch tested the Ivyland/Warminster claim. Scores are my view.

## Verdict in five lines

1. The proposal is accurate in most places but too big. 50 items is a project plan, not a goodwill note. A 1-page
   version keeps three asks (below).
2. The #1 item (Request Service) rests on demand nobody has shown. The gift itself says most service work probably
   arrives through client platforms (`website-ideas.md:38-39`), and `GAMEPLAN.md:46-47` lists "do service calls ever
   come through the website?" as unknown. If the answer is no, the lead idea is weak. The owner, as Service
   Coordinator, would also likely become the form's inbox (after hours too).
3. About 15 items are the agency's, HR's, IT's, legal's or the founder's call and read as presumptuous from a
   $20/hr coordinator in week 3. They should leave the written proposal.
4. Our own research trail is a risk: `site-audit.md:46-48` requested `/wp-json/wp/v2/users`, `/xmlrpc.php`,
   `/readme.html` and `/wp-login.php`; `security.md:5` fetched `/.well-known/security.txt` and listed subdomains from
   certificate logs. All were before or outside rule 9a. PROPOSAL.md:45 even praises "users endpoint and xmlrpc
   locked down" as a Keep. That line proves the owner requested those paths.
5. Hourly-employee blind spot: the gift says it was done "on my own time" (`website-ideas.md:2`). For a non-exempt
   hourly employee, HR may read unpaid extra work for the company as a problem, not a gift (see N1).

## Scores for every ID

Verdict, Value 1-5, Effort S/M/L, Owner-risk 1-5, Evidence 1-5.

| ID | Verdict | Val | Eff | Risk | Ev | Why |
|---|---|---|---|---|---|---|
| S1 | Keep | 4 | S | 2 | 4 | Phone + button in header. Say "24/7" only if a person answers after hours (unknown, GAMEPLAN:48). Header phone is also contradicted in `peer-scorecard.md:41` |
| S2 | Merge with S1 | 2 | S | 1 | 4 | Same Theme Builder session; not worth its own line |
| S3 | Keep (gated) | 4 | S | 2 | 2 | Best value per word if true, but platform evidence is job-ad snippets (`client-platforms.md:13-16`). Owner confirms at work first |
| S4 | Lower | 3 | M | 4 | 2 | No demand baseline. Public "Request Service" invites homeowners, vendors, spam, and off-platform work orders clients may not pay (`site-requirements.md:83`) |
| S5 | Cut | 2 | M | 3 | 2 | Paid add-on for a form nobody has asked for. Remove from the gift |
| P1 | Keep | 4 | S | 2 | 3 | States served as plain text; cheap; needs one fact from NMBOC |
| P2 | Cut | 3 | S | 4 | 2 | "Only what we can always keep" means nothing publishable yet; a promise is a liability. Fold into P1 |
| P3 | Lower | 4 | L | 4 | 3 | Real value, but COI/W-9/licences belong to insurance, finance and the owner. Later, on request |
| P4 | Keep (later) | 5 | L | 3 | 4 | Strongest proof item (6 of 10 peers). Needs client permission, so a P5 item, not a gift item |
| P5 | Lower | 3 | S | 3 | 3 | Wrong or unapproved numbers are worse than none; the owner must not repeat 47 staff or $18.6M |
| P6 | Merge with P7 | 2 | S | 3 | 4 | Content edits; "layout slip" wording points at the agency |
| P7 | Cut | 3 | S | 5 | 3 | "Your claims have no backing" to the founder's own copy. Say nothing in writing |
| P8 | Cut | 2 | M | 4 | 3 | Leader photos (4 of 8 are the owner's family) and a direct service line are internal decisions |
| H1 | Raise | 4 | S | 1 | 5 | 7 of 10 peers have it in the menu. Safest hiring win. Needs a page behind the link |
| H2 | Keep (template only) | 4 | M | 3 | 4 | Pay is HR's call. Hiring need is unproven: past ads are expired, one from 2022; "is hiring active?" is unknown (GAMEPLAN:50) |
| H3 | Merge with H2 | 2 | M | 2 | 4 | Needs custom pay field and manual expiry (`wordpress-howto.md:78`); overkill for 0 listed jobs |
| G1 | Raise | 4 | S | 1 | 5 | Titles and descriptions. Free, no controversy, 7 of 10 peers do it |
| G2 | Merge with G1 | 2 | S | 1 | 5 | Two-click delete; bundle in one "tidy-up" |
| G3 | Cut | 2 | M | 1 | 3 | Code filter for schema; no shown payoff; developer-only |
| G4 | Cut | 1 | S | 1 | 3 | Share images and favicon; trivia |
| G5 | Lower | 3 | S | 3 | 3 | Footer link only after someone confirms the LinkedIn page is NMBOC's; the Google profile is the owner's or marketing's |
| G6 | Lower | 3 | M | 4 | 2 | Ivyland vs Warminster is not a conflict: Ivyland is an accepted USPS name for 18974 (Warminster is the primary). 1991 rests on one directory. Third-party listings |
| G7 | Merge with C3 | 2 | S | 1 | 4 | Label the fax |
| G8 | Keep | 3 | M | 1 | 5 | Do the 27 logos and 34 homepage images first; 184 gallery images is a chore, not a gift |
| F1 | Raise | 4 | S | 1 | 5 | Two 3 MB logos and a 3.2 MB PNG; hard facts a developer cannot dispute |
| F2 | Lower | 3 | M | 2 | 3 | Smush appears in the site's plugin list (`security.md:31`). Check it before recommending EWWW or ShortPixel; two optimizers conflict |
| F3 | Lower | 3 | M | 2 | 2 | Cause of 184 tags unverified; fix may be a module swap (a rebuild) |
| F4 | Cut | 2 | M | 2 | 2 | Font plugin untested on Divi 4.27.9; US B2B privacy argument is thin; speed gain unmeasured |
| F5 | Cut | 2 | M | 2 | 3 | CLS on home only, cause unknown; needs the editor |
| A1 | Keep | 2 | S | 1 | 4 | Say honestly: iPhones already ignore the block (`wordpress-howto.md:30`); real gain is Android and the audit |
| A2 | Keep | 3 | S | 1 | 4 | One CSS rule |
| A3 | Merge with G8 | 2 | S | 1 | 4 | Same alt-text pass |
| A4 | Cut | 2 | M | 3 | 3 | Edits the agency's structure; low payoff |
| A5 | Cut | 1 | S | 1 | 4 | Already parked in minor-notes |
| A6 | Cut | 1 | S | 1 | 2 | Lighthouse `target-size` passed (`lighthouse.md:39`) while the kit checker flagged 24 px; the two tools disagree |
| X1 | Keep (in person) | 3 | S | 3 | 5 | Only security item with firm evidence. Never in writing |
| X2 | Keep (in person, last) | 4 | S | 3 | 4 | Real invoice-fraud value; ask as a question to accounting or the office manager |
| X3 | Merge with X1 | 2 | S | 3 | 5 | Yoast 28.9 is rated Low and affects private pages; "two-minute fixes" |
| X4 | Merge with X1 | 1 | S | 2 | 4 | Headers; the host's call |
| X5 | Lower | 2 | S | 2 | 3 | A privacy page is cheap; evidence is modest |
| X6 | Cut | 2 | S | 4 | 4 | Registrar and DNS account advice from a new hire |
| X7 | Cut | 2 | S | 5 | 2 | Subdomain found in certificate logs reads as reconnaissance of the employer (rule 9a spirit) |
| X8 | Cut | 1 | S | 3 | 2 | "Wordfence appears installed" is an inference |
| C1 | Cut | 1 | S | 4 | 5 | A grammar fix is not worth pointing at anyone's copy |
| C2 | Merge with G1 | 2 | S | 1 | 5 | Noindex four empty archive pages |
| C3 | Keep | 3 | S | 1 | 4 | Hours, directions link, label the fax |
| C4 | Cut | 1 | S | 5 | 2 | A file name is not proof of licensing; reads as accusing the agency of copyright infringement |
| D1 | Lower | 3 | L | 4 | 3 | Reword triggers (see disagreements); handbook check first |
| D2 | Raise | 5 | S | 1 | 4 | The playbook is the real safety net. Add the HR and handbook step |

New items (same columns):

| ID | Verdict | Val | Eff | Risk | Ev | Why |
|---|---|---|---|---|---|---|
| N1 | Add | 5 | S | 1 | 3 | Before any handover: read the offer letter and handbook for outside work, IP and confidentiality, and settle the hourly-pay question. Reword "on my own time" |
| N2 | Add | 5 | S | 1 | 4 | Two-week tally of how service requests actually arrive (phone, email, platform, form). This decides S4 and S5 |
| N3 | Add | 5 | S | 1 | 4 | A 1-page version of the gift (below) |
| N4 | Add | 3 | S | 1 | 4 | Plugin inventory (Smush, Wordfence, Redirection, WP Engine cache) before proposing any plugin |
| N5 | Add | 3 | S | 1 | 5 | Fix the stale numbers in `peer-scorecard.md` (lines 41, 64, 69, 76, 78, 89) so nobody quotes them |

## Top 5 for the gift note

S1, H1, G1, F1, G8. All are visible, low-argument and cheap; S1 is asked as a question and gated by N2.

## Cut list

S5, P2, P7, P8, G3, G4, F4, F5, A4, A5, A6, X6, X7, X8, C1, C4. Reasons: presumptuous (P7, P8, X6, X7, C1, C4),
unproven or untested (S5, F4, F5, G3, A6, X8), too small to carry a line (G4, A4, A5), promises we cannot keep (P2).
Merge: S2 into S1, H3 into H2, G2 and C2 into G1, G7 into C3, A3 into G8, X3 and X4 into X1, P6 into P7.

## Order of work

N1, N2, N5, then G1 + G2 + C2 + F1 + A1 + A2 (one small bundle), H1, S1 + S2 + S3 (after the owner confirms
platforms and the after-hours phone), C3 + G7, G8, H2, then S4 (only if N2 shows demand), P1, P4, X1, X2.
Later and only on request: P3, P5, F2, F3, G5, G6, X5, D1.

## One-page version

Three asks: (1) the number and a "Request Service" button in the header, asked as a question; (2) Careers in the
menu with its own page; (3) real page titles and descriptions, plus resizing the two 3 MB logos. Closing line: "Who
looks after the site, so I can send this to the right person?" Everything else lives in the private repo.

## What I would change in the gift wording

- `website-ideas.md:2-3`: "on my own time, using only the public website and free testing tools" becomes "put
  together before I started, from the public website" (only if true; see N1). Do not add a claim about how it was
  tested beyond "ordinary browsing".
- `:10-16` and `:142-169`: drop idea 5 from the first note. It asks other departments for documents and
  permissions. Keep four ideas, then three after cuts.
- `:20-25`: open with "a lot of service work probably already comes through client systems" (now buried at `:38-39`),
  then the button as the fallback. A buyer's first reaction is "we have a phone number and service@ in every footer".
- `:46-51`: keep the Rycon example and the 4 of 10 line; drop anything else about peers. A developer will open the
  peer sites.
- `:53-66`: lead with the hard facts (51 MB Gallery, 3 MB logo shown at 480 px, desktop 1.5 to 3 s). Cut the
  phone-score table or label it "one lab test". It is one local run per page on a throttled profile.
- `:77`: "pinch-to-zoom is switched off on phones" becomes "can't be pinched larger on many phones".
- `:81-86`: change "add an image-shrinking add-on" to "check whether the site's image plugin is set to compress"
  (N4); two optimizers conflict.
- `:112-117`: remove the pay-law sentence. A new hire summarizing employment law invites "HR does that". Keep it in
  `careers-template.md` only.
- `:155-164`: remove the directory list (Blue Book, Siteline). Say "a few listings show older details".
- `:178-182`: end on one question (who looks after the site) instead of "a nice place to start".

## Disagreements with PROPOSAL and GAMEPLAN

1. PROPOSAL.md:17-21 "No path to service". The phone is on the home hero and in every footer, and service@ is in
   every footer (`site-crawl.md:50`). Say "no labeled, fast path".
2. PROPOSAL.md:60-61 "ahead of most peers" because only Rycon splits requests. `peer-scorecard.md:77` counts 4 of 10
   peers with a separate request path, and `client-platforms.md:54-55` shows T&J and Chain Store with "Request Service"
   in the nav.
3. GAMEPLAN.md:11 and PROPOSAL.md:57 re-rank on "very likely ServiceChannel" for Burlington and Ross; the evidence
   is a logo wall and job-ad snippets (`client-platforms.md:13-16`, marked UNVERIFIED). The owner will know in a day;
   do not build the ranking on it.
4. Order: GAMEPLAN.md:23-24 and PROPOSAL.md:211 say careers second; the gift puts speed second (`:55-98`). Pick one.
5. Timing has four layers: CONTEXT.md:38 (nothing before 60 days), D6 (weeks 2-4), D7 (January, still PROPOSED),
   and `docs/pitch/README.md:5` plus PROPOSAL.md:203 still say weeks 2-4. State one rule in one place.
6. Warranty: PROPOSAL.md:41-42 says none of 12 competitors claim one and "make it more prominent". RMM says "100%
   guaranteed" (factcheck-v5 item 5, not fixed at line 41), and `site-crawl.md:120` says "qualifying" is undefined.
7. PROPOSAL.md:35 "almost all free" and :183 "a few hours total": free of cash, not of labor, and Phase 1 has
   over a dozen tasks. Also "no rebuild" conflicts with F3 (may need a module swap).
8. PROPOSAL.md:92 lists Ivyland vs Warminster as a conflict. It is not (both valid for 18974). Founded 1991 vs 2001
   rests on one directory; the domain dates from 2002 (`security.md:64`), which supports neither.
9. PROPOSAL.md:45 (users/xmlrpc "locked down") and :121 "passive" against rule 9a: delete the Keep line and never
   cite those tests.
10. GAMEPLAN.md:80 "a favor that counts toward the next raise" next to :81-84, which says the work goes on the
    clock under US wage rules. For an hourly employee the first sentence may not be available at all; ask HR (N1).
11. Rule 2 against the triggers: PROPOSAL.md:194-196, GAMEPLAN.md:32 and :104-105, CONTEXT.md:38-40 list
    "unhappy with the agency", "contract ends" and "a Divi 5 move" as demo triggers. If this repo is ever seen, that
    reads as waiting for the agency to fail. Reword as "if they ask for something new".
12. `peer-scorecard.md:41,64` says NMBOC has a header phone; PROPOSAL.md:18 and factcheck-v5 say it does not.
    `site-audit.md:110` also says "header CTA". Settle with one look at the live header.
13. `site-requirements.md:246` baseline "0 (no form today)" ignores the existing contact form.

## Weakest claims

1. PROPOSAL.md:17-21 and `website-ideas.md:20-25`: "no path to service". A phone and service@ exist everywhere.
2. PROPOSAL.md:60-61 against `peer-scorecard.md:77`: "only 1 of 12 ... ahead of most peers".
3. GAMEPLAN.md:11 and PROPOSAL.md:57: "very likely ServiceChannel" (snippet-level, UNVERIFIED).
4. `website-ideas.md:53-66` and PROPOSAL.md:104-109: "about 18 seconds" is one local, throttled Lighthouse run per
   page (`lighthouse.md:3,23`); `:77` zoom claim ignores that iPhones already allow zoom.
5. PROPOSAL.md:99 and `website-ideas.md:81-86`: recommends installing an image optimizer although Smush appears in
   the site's plugin list (`security.md:31`); the site may already have one.

## Blind spots no research covered

- Who receives the form and after-hours calls; whether the founder's family (4 of 8 leaders) chose the agency.
- Whether clients' contracts forbid work orders outside their platform.
- The offer letter, handbook, IP and moonlighting terms (only the demo is gated today, not the gift).
- Whether the agency holds the WP Engine account, Theme Builder access, or a care plan (all unknown).
- Lead quality: a public "Request Service" on a B2B site will draw homeowners and spam.
