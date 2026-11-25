# NMBOC game plan

2026-11-25, Laptop (updated the same day after the whole-site crawl, peer scorecard and security review: PROPOSAL v5). Built by the strategist (Opus, high effort) from the 2026-11-25 deep dive:
`docs/research/wordpress-howto.md` (how each fix is done in Divi 4 + Ninja Forms + Yoast + WP Engine +
Cloudflare, with costs), `docs/research/client-platforms.md` (which work-order systems the named clients use),
`docs/research/hiring.md` (pay-range laws, Google job search, local pay data), `docs/review/laptop-factcheck.md`
(24 OK, 9 soften, 6 fix; live site unchanged since 2026-11-24). Private; nothing here is shown at work.

## What is best, in one paragraph

Keep the proposal's shape (small additions inside their WordPress, never a rebuild pitch) but re-rank idea 1.
Burlington and Ross very likely send work through ServiceChannel, and TJX and Ulta probably do, so for national
accounts the fastest path to service is a **24/7 number in the header plus one line naming the work-order
systems NMBOC works in**, with a Request Service form as the backup for stores without a platform. Offer the
**free** version only: two Ninja Forms ("Emergency" and "Routine"), no photo upload (photos and routing need the
paid Plus add-on, $59.40 first year). Careers stays second, worded so HR owns the pay numbers. Everything is
handed over by trigger, not by date, and the earliest default is the first half of January.

## Re-ranked ideas

| # | Idea | Change from the 2026-11-24 version | Cost |
|---|---|---|---|
| 1 | 24/7 number + work-order line + Request Service | Lead with phone + platform line (owner confirms which platforms first); form = free two-form route | Free |
| 2 | Careers page with open roles | Pay ranges come from HR; NJ and MD (and NY if work is there) require a range and benefits in posts for jobs there; PA has no such rule | Free (WP Job Manager) |
| 3 | Google titles, descriptions, alt text | Unchanged; the easiest win | Free |
| 4 | Faster and easier to use | Zoom = small snippet or free plugin, not "one setting"; fonts need a free font plugin; image link names are per image; bulk images = EWWW free or one $9.99 month | Free to about $10 |
| 5 | Details big clients look for | Demoted: needs inside facts. No named prequal tools (none found for these clients) | Free, but needs company input |
| - | Security headers, login protection | In person only, to whoever runs the hosting. All on Cloudflare's free plan | Free |
| - | Gallery lazy-load, GeneralContractor schema | Demoted: no documented gallery setting; schema needs code or Yoast Premium ($118.80/yr) | Varies |

Divi 4 is supported until at least February 2027 (Divi 5 launched 2026-02-26), so prefer fixes that survive a
theme change: titles, alt text, CSS, a zoom plugin. A planned Divi 5 move is a natural trigger for the demo.

## Phases (each starts on a trigger)

**P0, now to 2026-11-29: prepare.** Team finishes the repo work below. Owner decides the terms privately
(below). Nothing at work.

**P1, weeks 1-4: learn the job.** Owner does the core coordinator job and quietly learns these. Record only a
yes/no or a name in `CONTEXT.md` "Open questions", never company data:

| Learn | Unlocks |
|---|---|
| Who owns the website and the agency relationship | Who receives the note |
| Care plan or WordPress access? | Whether fixes cost agency hours |
| Which work-order platforms clients use | Exact wording of the platform line |
| Is after-hours answered by a person? | Whether "a person answers" can be printed |
| Do service calls ever come in through the website? | Whether the form is worth raising at all |
| Is technician hiring active? | Careers second, or parked |
| What 888-242-6100 is | The fax label |
| Does the handbook cover outside work, IP or social media? | Gates any demo |

Handed over: nothing, unless a manager raises the website or the owner's web skills first. Then: "I jotted a
few ideas, happy to share", and go to P2. Risk: looking unfocused. Guard: talk only about the core job.

**P2, the first ask.** Starts only when all four hold: core work is going well, the owner knows who owns the
site, it is week 3 or later, and it is not a crisis week. In a 1:1, one sentence about the 24/7 number and the
platform line, tied to something seen on the job, then offer the note. Hand over the PDF only if they show
interest. Risk: sounding presumptuous. Guard: one idea, asked as a question, agency credited.

**P3, a yes.** Give the matching file from `docs/pitch/` to whoever the manager names, then ask: "Should I do
this on the clock, or would you like the agency to handle it?" Risk: silent free work (see terms).

**P4, the 60-day review (around 2027-01-29).** Core results first, then one line on the website item and its
status.

**P5, after the review.** Careers, then the details big clients look for, then the full proposal on request. A
demo only on a trigger (below).

## Timing

D6 stands for the note, sharpened by proposed **D7** (in `DECISIONS.md`, waiting on the owner): earliest
handover is week 3 and only when the P2 triggers hold; the default is the first half of January. Why: weeks 2-4
fall in the holiday retail peak, when managers are busiest; January still reads as "fairly new" and leaves 2-3
weeks for a result before the review. D4's 60-day wait still covers the full proposal, any demo and any talk
of terms.

## Terms and leverage

Treat it as a favor that counts toward the next raise; don't offer paid side work. The unsolicited note, made on
your own time before handover, is fine. Once the company asks for more, that work goes on the clock: US wage
rules say work "suffered or permitted" is work time that must be paid
(https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked; not legal advice, HR can confirm). That is
the polite, clean way to keep it from becoming silent free work.

Keep a private brag log **outside this repo**, updated every two weeks: date, who heard the idea, what they
said, the outcome (method: https://jvns.ca/blog/brag-documents/). At the review (judgment): a one-page list of
contributions, core job first; ask what reaching the next pay step takes and whether the web help can become a
named extra responsibility.

## Security, in person (added 2026-11-25, `docs/research/security.md`)

Never in the printed note, never in an email. Only once the owner knows who runs the hosting and IT, and only as
a quiet "I noticed a couple of quick things, want me to send the list to whoever handles it?". Order:
1. The two-minute fixes: the bare domain going through plain http first (plus HSTS), and the Yoast 28.9 update.
2. Lookalike domains (nmboc.net, .org, .co are unregistered) and the Microsoft 365 checks, framed as invoice-fraud
   protection, which matters to the office manager and accounting more than to marketing.
3. `connect.nmboc.com`: a question for IT ("is this ours and up to date?"), never a claim.
Say how it was found if asked: ordinary browsing and public records, no scanning. Email protection (DMARC) is
already strong, which is worth saying as a compliment.

## Kit's role (Base-Website-Design-Template)

A demo is built only on a trigger: the agency relationship ends, a Divi 5 move is planned, they ask for
something new, or a manager asks to see one, and the handbook allows it. Then: **Launch tier**, professional
services / trades row (`site-types/professional-services.md`: "Call 24/7 in the header"), warm-craft preset,
text-first, no NMBOC logos or photos. Smallest convincing demo: one Request Service page with the two-path form
and platform line, plus the phone action bar (`patterns/mobile-action-bar.md`: "Call 24/7", "Request
Service"). Shown locally on the owner's laptop at phone width. About one session and 6-10 owner hours.

## Repo work next, in order

1. Writer (Sonnet/high): gift v6 with the fact-check fixes, the how-to corrections, the platform line and the
   free two-form route, the corrected careers sentence; `request-service-form.md` and `careers-template.md`.
   (Running 2026-11-25.)
2. Fact-checker (Sonnet/high): check v6. Then the 5-juror vote the owner requires before a PDF rebuild.
3. Desktop: rebuild the PDF (`python tools/make-pdf.py`; the Laptop has no Python).
4. Owner: approve or change D7 and decide the terms.
5. Fetcher (Haiku/low): re-check the live site the week before P2 is expected (titles, viewport, meta
   descriptions, sample page), since the agency may have fixed things.
6. Researcher: nothing now; reopen after the owner learns the platforms. Designer and coder only on a demo
   trigger.

## Top risks to the owner's job

| Risk | Guard |
|---|---|
| Looks unfocused or presumptuous | P2 triggers; one verbal idea; core job first |
| Reads as criticism of the agency or of the owner of NMBOC's choice | Credit their work; additions only; security kept out of the note |
| Policy or data breach | No work data in the repo; check the handbook before any demo; never log in to their systems |
| Silent free work | After a yes, the work goes on the clock; outcomes go in the brag log |
| Our own research shows up in their logs (crawl drew Cloudflare 429s on 2026-11-25) | CONTEXT rule 9a: one request every 10 s, passive only; no more crawls unless needed |
| A wrong claim (platforms, "a person answers", pay laws, "one setting") | Fact-checker pass; owner confirms at work before saying it; HR confirms any law |
