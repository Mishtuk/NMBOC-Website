# Work-order lifecycle

How one work order (WO) moves, from the coordinator's seat. Typical industry practice, not NMBOC's own process.

Caveat: the numbers below come from ServiceChannel's 2026 Trade Partner Guidelines for "ServiceChannel Managed" (SCM), where ServiceChannel staff run WOs for a client. When a client runs its own program ("self-managed"), the screens are the same but the client sets its own timers, caps and invoice rules. Ask: which of our clients are SCM and which are self-managed. Keep a one-page cheat sheet per client.

## Steps, with ServiceChannel statuses

| Step | What you do | Status you see | Clock (ServiceChannel Managed defaults) |
|---|---|---|---|
| 1. Receive | Check store number, address, contact, trade, problem, priority, NTE. Watch for duplicates. | Open | Accept or decline within 30 min (15 for emergencies) |
| 2. Triage | Set urgency by the client's priority, not your opinion. Flag safety at once. | Open | Same clock |
| 3. Dispatch | Pick your tech or a sub. Confirm they accept and understand. Enter schedule date and ETA, tell the store. | In Progress / Dispatch Confirmed | Arrive by the scheduled time |
| 4. Check-in | Tech logs arrival (app, within a quarter mile of the site; IVR phone as backup). | In Progress / On Site | Stays until check-out |
| 5. Updates | Tell the store: on the way, on site, parts needed, back tomorrow. | Varies | Ongoing |
| 6. NTE and proposals | If more is needed than the NTE allows, send a proposal before ordering parts. | Waiting for Quote, Waiting for Approval, Proposal Approved | Proposal in 48 h (24 h emergency) |
| 7. Parts or return | Order parts after approval; schedule the return visit. | Parts on Order, Proposal Approved | Parts on order within 10 days (goal) |
| 8. Completion | Tech checks out with root cause and resolution codes, notes and before/after photos. | Completed / Pending Confirmation | Store has about 5 days to confirm |
| 9. Invoice | Bill in the platform, inside the NTE, with breakouts. One invoice per WO. | Completed / Confirmed | Within 10 days; ineligible after 90 |
| 10. Close | Verify done, invoice in, WO closed. | Completed | none |
| 11. Recalls | If it returns, find the original job and warranty, send the same tech back, do not bill twice. (typical) | Client reopens or opens a recall (not a named ServiceChannel status) | Per client |

Other statuses: Declined (reason needed), Incomplete (temporary only; never leave a WO here), Unsatisfactory (store says no; call, fix, re-check in), Cancelled and No Charge (no invoice).

## Check-in and check-out
- It is how the client knows you showed up. Missing check-out can sink a visit's credit even if the work was perfect.
- Use the same method for in and out. Make sure the WO number is right.
- Typical habit: at day end, scan "On Site" WOs and chase missing check-outs.
- Guide goals: check-in compliance 90%; emergency SLA 62% (arrived early); schedule date 85%.

## NTE and proposals
- NTE: the dollar cap approved without new sign-off. Ask before going over.
- A proposal needs: diagnostics, before/after photos, costs to date, parts with part numbers, model/serial, labor as hours x rate x techs, travel, freight, total. No sales tax if ServiceChannel pays you.
- Do not order parts above the NTE before approval. Clients may refuse unapproved work.
- In ServiceChannel Managed the platform may block a check-in while a proposal is unapproved (from the 2026 guide; confirm). If check-in is blocked, call your lead; do not skip it silently.
- If a one-visit job will exceed the NTE, call for approval first.

## Invoicing
- Submit in the platform only. Break out labor, techs, materials, trip charge, freight. Attach sub invoices.
- Likely rejection causes (inference): over NTE, no approved proposal, tax included, missing photos or sub invoices, wrong WO.

## Mistakes that hurt the score
1. Letting a WO sit Open past the accept window.
2. Declining without a reason, or declining often.
3. Tech forgets to check in or out, or switches methods.
4. Checking in on the wrong WO or outside the radius.
5. Leaving a WO in Incomplete, or not updating status at each step.
6. Missing the scheduled arrival without noting who approved the new date.
7. Working past the NTE without an approved proposal.
8. Thin proposals (no photos or part numbers).
9. Vague notes. Write what was found and what was done.
10. Invoicing late, adding tax, or combining WOs.
11. Repeat visits for one problem.
12. Expired COI or a certificate holder name that does not match.

Scoring (SCM): Top 90%+, Mid 70-89%, Bottom 69% or less, across Communication, Speed, Quality and Cost.

Other platforms (Corrigo, Fexa, ServiceNow) have the same shape with different names. Details: [research/platforms-and-tools.md](research/platforms-and-tools.md). Terms: [glossary.md](glossary.md).
