# Planner review: through the company's eyes

Lens: the founder who paid the agency in June 2026, the operations manager who would staff an after-hours inbox,
HR who owns pay ranges, and the office manager who handles invoices. Read: CONTEXT, PROPOSAL v5, GAMEPLAN,
website-ideas v7, proposal-items, wordpress-howto, hiring, security, site-crawl, site-audit. No request was made
to nmboc.com (rule 9a). One web search for agency care-plan terms (below). 2026-11-25.

## What the company is really buying

Cost model (estimates, labelled): if there is no care plan, agency time is billed. Agency rates are reported at
about $100-250 an hour ([Freshy Sites 2026 rate guide](https://freshysites.com/blog/how-much-do-wordpress-developers-charge/));
care plans usually include 30 minutes to a few hours a month, with overflow billed hourly
([Atarim](https://atarim.io/how-to-structure-and-price-wordpress-care-plans-without-adding-staff/), vendor source,
rough benchmark only). Using the time estimates in `wordpress-howto.md`:

| Bundle | Agency time | If billed at $100-250/hr | Staff time every month after |
|---|---|---|---|
| Quick fixes: G1, G2, A1, A2, F1, C1, C2, G7, H1 page shell | 6-9 hrs | about $600-2,250 | none |
| Header phone and button, 404, two forms | 3-6 hrs | about $300-1,500 | ops: someone watches the inbox 24/7 |
| Images, alt text, fonts, schema, privacy page | 8-14 hrs | about $800-3,500 | none |
| Careers with open roles and JobPosting | 3-5 hrs | about $300-1,250 | HR: about 1 hr per opening, plus removing filled jobs |
| Proof content (P1-P5) | days, mostly NMBOC staff time | n/a | ops and marketing: refresh yearly |

The cheap, one-time, no-upkeep items are the ones a founder says yes to. The expensive ones are not the
dollars, they are the promises that someone must keep true every month.

## Scores

Verdict / Value (to the company) / Effort / Owner-risk / Evidence / why.

| ID | Verdict | V | Eff | Risk | Ev | Why |
|---|---|---|---|---|---|---|
| S1 | Keep | 5 | S | 1 | 5 | One template edit, biggest gap for existing clients; the phone must be answered after hours (see N2) |
| S2 | Keep | 2 | S | 1 | 4 | Free rider in the same agency ticket; no upkeep |
| S3 | Keep | 4 | S | 3 | 3 | One line, true only once confirmed; "very likely ServiceChannel" is inference, a wrong name looks bad |
| S4 | Lower | 3 | M | 3 | 3 | Most national work arrives by client platform; a form adds an inbox someone must watch, and the auto-reply is an implied promise |
| S5 | Cut | 1 | S | 2 | 3 | $59.40 then $99 a year plus routing someone must own; the free two-form route is enough, and a plugin ask early reads as scope creep |
| P1 | Keep | 3 | S | 1 | 4 | A plain list of states, no upkeep, easy for ops to approve |
| P2 | Cut | 2 | M | 4 | 2 | Any public response time becomes the yardstick for a missed call; set per client; only 1 peer states one |
| P3 | Lower | 3 | L | 3 | 3 | Saves the office manager repeat COI emails only if documents exist and someone answers requests; never post W-9 or COI |
| P4 | Keep | 4 | L | 3 | 3 | Best proof for buyers, but needs client permission (chains often restrict naming), staff hours per project; start with 2 |
| P5 | Keep | 3 | S | 3 | 3 | Cheap to print, but every number must be true and refreshed; ops or HR supplies them, not us |
| P6 | Keep | 2 | S | 1 | 4 | Visible copy error (empty Industries page); agency wording job, ops signs off |
| P7 | Lower | 3 | M | 4 | 4 | Real exposure ("real-time tracking") but "your claims are unsupported" is the riskiest sentence in the repo; raise in person as "which can we back with a number" |
| P8 | Cut | 1 | M | 3 | 2 | Needs consent from 8 people (4 are family), low payoff; a direct service line belongs to N2 |
| H1 | Raise | 5 | S | 1 | 5 | Company is recruiting techs; minutes of agency time; no upkeep. Confirm hiring is active first |
| H2 | Keep | 4 | M | 4 | 4 | Strong for hiring, but HR sets the range and the founder must accept public pay beside current staff pay; NJ/MD law applies only if recruiting there |
| H3 | Lower | 2 | M | 2 | 4 | Only matters once real postings exist; stale postings risk Google action; do after H2 is working |
| G1 | Raise | 4 | S | 1 | 5 | Minutes per page, free, visible on Google; the safest first win |
| G2 | Keep | 2 | S | 1 | 5 | One-minute tidy-up; frame as housekeeping |
| G3 | Cut | 2 | M | 1 | 3 | Needs code or $118.80 a year for an unproven gain on a 7-page B2B site |
| G4 | Merge with G1 | 1 | S | 1 | 4 | Favicon and share image in the same sitting |
| G5 | Keep | 3 | S | 2 | 3 | Free, what a facility manager sees on a name search; first find out who controls the Google profile |
| G6 | Keep | 3 | M | 3 | 4 | Wrong year or address on Blue Book costs vendor approvals; the 1991 vs 2001 question is the founder's own history, ask in person, never print |
| G7 | Keep | 2 | S | 1 | 4 | Label the fax; only after the owner learns what the number is |
| G8 | Keep | 3 | M | 1 | 5 | 243 of 254 images lack alt text; repetitive agency hours, so do logos and key photos first |
| F1 | Raise | 4 | S | 1 | 5 | Two logos and one PNG are most of the weight; ten minutes; frame as "photos arrived full size" |
| F2 | Keep | 3 | M | 1 | 3 | Smush already appears installed (`security.md` #11): check it first, do not stack EWWW on top; WP Engine caching rules apply |
| F3 | Lower | 2 | M | 1 | 3 | May mean a module swap, i.e. rebuild hours; re-test the Gallery after F1/F2 before touching structure |
| F4 | Lower | 2 | M | 1 | 3 | Font plugin untested on Divi 4.27.9; small gain, some risk of breaking text |
| F5 | Merge with F1 | 1 | M | 1 | 3 | Partly fixed by smaller images; not worth a separate ask |
| A1 | Keep | 3 | S | 1 | 5 | A plugin, minutes; removes an easy accessibility complaint |
| A2 | Keep | 3 | S | 1 | 5 | One CSS rule; same ticket as A1 |
| A3 | Merge with G8 | 2 | S | 1 | 5 | Same job: alt text on image links |
| A4 | Lower | 2 | M | 2 | 4 | Hours of agency time for a non-visible gain; group with a later accessibility pass |
| A5 | Cut | 1 | M | 1 | 4 | A kit rule, not a business concern; keep in `minor-notes.md` |
| A6 | Merge with A2 | 2 | M | 1 | 4 | Phone tap targets matter for field staff but fold into one "touch and keyboard" ask |
| X1 | Keep | 3 | S | 3 | 5 | Minutes at the host, in person to whoever has the login |
| X2 | Raise | 4 | M | 3 | 4 | Lookalike domains plus mailbox rules protect invoices, where a small contractor loses real money; about $10-40 per domain a year; office manager and founder decide |
| X3 | Keep | 2 | S | 2 | 5 | Yoast 28.9 fixes a private-content leak; mention once, agency or care plan does it |
| X4 | Lower | 2 | S | 2 | 4 | No visible business gain; fold into one hosting visit; skip CSP |
| X5 | Keep | 3 | M | 2 | 3 | Privacy page: analytics load before notice and resumes are collected; procurement forms ask for one; have someone with legal sense approve the text |
| X6 | Merge with X2 | 3 | S | 3 | 4 | Registrar lock and 2FA on domain, DNS and host accounts: a hijacked domain takes the company email too |
| X7 | Keep | 2 | S | 3 | 3 | A question, never a claim; zero cost |
| X8 | Merge with X7 | 1 | S | 1 | 3 | One conversation with whoever runs IT |
| C1 | Keep | 1 | S | 1 | 5 | Free rider |
| C2 | Keep | 1 | S | 1 | 4 | Free rider; tidies Google results |
| C3 | Keep | 2 | S | 1 | 4 | Directions link is useful to techs and visitors; add hours only if true |
| C4 | Keep | 2 | S | 4 | 2 | A licence problem would be the founder's or agency's; one quiet question in person, never in writing |
| D1 | Lower | 2 | L | 4 | 3 | A demo reads as "replace the agency" and costs 6-10 owner hours; only on a real trigger |
| D2 | Keep | 4 | S | 1 | 4 | Sound; add N4 |

## New items

| ID | Verdict | V | Eff | Risk | Ev | Why |
|---|---|---|---|---|---|---|
| N1 | Add | 4 | S | 1 | 3 | One agency ticket: the whole quick-fix bundle (G1, G2, G4, A1, A2, F1, C1, C2, G7) as one page the agency can quote in an hour. The founder sees one small bill, not 20 requests |
| N2 | Add | 5 | S | 2 | 3 | Before S1/S4 go live: a half-page internal answer to "who answers the phone and the inbox at 2 am, and what do we promise?" A button with no owner is worse than no button |
| N3 | Add | 3 | S | 1 | 3 | A named owner for each living claim (jobs list, stats, hours, plugin updates, the Let's Encrypt certificate that renews every 90 days). Fifteen minutes a quarter. Stops the site rotting again |
| N4 | Add | 4 | S | 3 | 3 | Before any work, one line from the manager: web ideas are welcome, any time spent counts as paid time, and the owner makes no edits and asks for no logins. Protects the company on hourly-pay rules (GAMEPLAN cites the DOL "suffered or permitted" rule; HR confirms) and the owner |

## Top 5 for the gift note

1. S1 (24/7 number and Request Service in the header; ask about the form second)
2. H1 (Careers in the menu, with H2 as the follow-up)
3. G1 (real titles and descriptions, with G2 and C2 as tidy-ups)
4. F1 (resize the big logos and the gallery PNG)
5. S3 (one line on work-order platforms, worded as a question)

## Cut list

- S5: paid plugin before the free route is proven.
- P2: public response times become promises.
- P8: leader photos need personal consent for little gain.
- G3: schema gain unproven; code or $118.80 a year.
- A5: kit rule, not a business case.
- F5, A3, A6, X6, X8, G4: merged into F1, G8, A2, X2, X7, G1.
- H3 and F3, F4 are not cut but are held until their parent items work.

## Order of work

- **Phase 0, no trigger, nothing at work.** Learn: who owns the site, care plan or hourly agency, is the after-hours
  line answered by a person, are techs being hired, platforms, what 888-242-6100 is. Handbook check on outside work.
- **Phase 1, trigger: a manager raises the site or the P2 conditions hold, and N4 is agreed.** N1 bundle (G1, G2, G4,
  A1, A2, F1, C1, C2, G7), then S1 (phone first, button after N2), H1 (page shell), S2.
- **Phase 2, trigger: a yes and a named inbox owner (N2) and HR on board.** S3, S4 (free two forms), H2 with HR's
  ranges, G5, G8/A3, F2 (check Smush first), X5, C3, P1, P6.
- **Phase 3, trigger: a sales or ops leader asks for proof content.** P5, P4 (2 projects), P3 (as a request line),
  P7 in conversation, G6, N3.
- **Hosting and money track, in person, independent of phases, only to whoever holds the logins.** X1, X3, then
  X2 (with X6) to the owner or office manager as invoice-fraud protection, X7, X4, C4. Demo (D1) and anything
  after the 60-day review stay trigger-only.

## What I would change in the gift wording

1. Opening: add "I haven't logged in to or changed anything" so a manager reads it as look-only.
2. Idea 1: lead with the phone number in the header; move the form, its photo upload and the $60 add-on to the
   end of that section. Say the "we got it" reply should promise only what the team can keep.
3. Idea 2: shrink seven bullets to "one pass over image sizes, plus three small accessibility switches". Say the photos
   "arrived at full size" (true: raw exports) so it reads as a one-time pass, not a build flaw. Drop the minute-by-minute
   detail; the speed table can stay, with "on a slow-phone test".
4. Idea 3: replace the law sentence with "some states, including NJ and MD, ask for pay ranges on jobs there; HR
   would know what applies to us". Do not quote pay figures.
5. Idea 5: remove "founding year or address" from the listings sentence (founder's own history, bring up in
   person). Make "how we respond" read as "a clear way to reach a person at any hour", no tiers.
6. Closing: add "whether any of it is worth the agency's time is your call" so the founder keeps control of spend.
7. Keep Security out, as planned. Mention only Lighthouse and normal browsing as the method, not the crawl or
   header and DNS checks, which a manager could read as probing.

## Disagreements with PROPOSAL/GAMEPLAN

1. **Most important: the Request Service form should not be the lead ask.** GAMEPLAN calls it the first idea (still
   the form as backup). From operations, a form is a promise of after-hours attention, and national accounts mostly
   send work through client platforms. Lead with the phone in the header and a question ("who should receive
   these?"); the form follows N2.
2. **Terms.** "A favor that counts toward the next raise" does not fit an hourly role: once the company asks, the
   work is paid time. Do not offer to build or edit anything; offer to coordinate with the agency. This is also
   safer for the company (wage rules, site access, IP).
3. **PROPOSAL Phase 2 "days" is one lump.** The founder will want a number. Ask the agency for one quote on the N1
   bundle, then add items by value, stopping when the quote stops being small.
4. **Security order.** PROPOSAL lists it near the end; money-wise X2 (invoice fraud) is the item the office manager
   and founder will care about most. Keep it in person, but raise it first of the hosting items.
5. **D1 demo.** The company reads a demo as an agency replacement. Keep it trigger-only; do not mention it in any
   note, and treat "6-10 owner hours" as unpaid time to avoid (see 2).
6. **Evidence limits to remember.** Platform names (S3), response and after-hours claims, and pay ranges all depend
   on facts only the company has; every one needs confirmation before it is printed.
