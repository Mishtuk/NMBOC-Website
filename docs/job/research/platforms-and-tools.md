# Platforms and tools a contractor-side Service Coordinator uses

Researched 2026-11-25 from public pages only (no logins, no contact). Written from the provider's (contractor's) side. "Typical" means general industry practice, not NMBOC's own process. Which client uses which platform comes from job ads and logos (`docs/research/client-platforms.md`) and is unverified: Burlington and Ross likely ServiceChannel, TJX and Ulta probably.

Terms, first use: a work order (WO) is one service request with a number. A provider, trade partner or vendor is the contractor (NMBOC). A client, customer or subscriber is the retailer or landlord sending the work. NTE is "not to exceed", the dollar cap on a WO. SLA is the required response or arrival time. PM is planned preventive maintenance. A proposal or quote is a price request for work beyond the WO.

## 1. ServiceChannel from the provider side

ServiceChannel (SC) is the platform where the client creates WOs and the provider accepts, schedules, checks in, quotes and bills. The provider side is Provider Automation (web) plus the SC Provider mobile app. Training is in ServiceChannel University (servicechannel.atlassian.net).

Important split: the 2026 Trade Partner Guidelines describe "ServiceChannel Managed" (SCM), where ServiceChannel staff run WOs for a client. When a client runs its own program, the same screens exist but the client sets its own SLAs, NTEs, decline rules and invoice rules. Treat the numbers below as SCM defaults. Ask: which of our clients are SCM and which are self-managed.
Primary source (I read its text, 22 pages): https://servicechannel.com/wp-content/uploads/2025/10/Trade-Partner-Guidelines-2026.pdf

### Life of a work order (2026 guide, SCM)
1. WO arrives with scope, location, SLA and NTE. Status Open.
2. Accept or decline within 30 minutes (15 for emergencies). A decline needs a reason; decline rates are tracked from 2026.
3. Tech goes to site and checks in with the mobile app (IVR phone is the back-up). Mobile check-in works only within a quarter mile of the site.
4. Work done, photos attached, check out with root cause and resolution codes. Status Completed / Pending Confirmation.
5. The store gets about 5 days to confirm; no feedback and it closes to Completed / Confirmed.
6. Invoice within 10 days of Completed / Confirmed. After 90 days uninvoiced it becomes ineligible for billing.
7. Providers must warranty work at least 30 days (guide: "per industry standards").

One service issue per WO, one invoice per WO. If a store manager asks for extra work, the guide says ask them to open a new WO.

### Status table (names from guide p11 and SC wiki)
| Status | Meaning for the provider | Coordinator action |
|---|---|---|
| Open | Created, not accepted | Accept or decline fast; the "WO Acceptance" KPI times this |
| Open / Declined | Provider declined | Pick the decline reason, add a note |
| In Progress / Dispatch Confirmed | Accepted, tech assigned | Enter schedule date and ETA, tell the store |
| In Progress / On Site | Tech checked in | Stays until check-out |
| In Progress / Incomplete | Needs follow-up. Guide: only for a temporary check-out (lunch, back tomorrow); never leave a WO here | Move to a real status by day end |
| In Progress / Parts on Order | Parts needed, cost within NTE | Add delivery ETA, tracking number, return date |
| In Progress / Waiting for Quote | A quote must be sent (parts or labor over NTE) | Proposal within 48 hours (24 if emergency) |
| In Progress / Waiting for Approval | Proposal sent, not approved | Chase if the SLA is at risk |
| In Progress / Waiting for Client Approval | SC trade specialist reviewed, now with client | Wait; do not order parts |
| Pending External Approval | SC accepted the proposal, client decides (SCM) | Same |
| In Progress / Proposal Approved | Approved | Order parts, schedule return; the "return to site" clock runs |
| In Progress / Unsatisfactory | Store or FM judged the work not acceptable | Call, fix, re-check in |
| Completed / Pending Confirmation | Work done, awaiting store feedback (only if client enables it) | Wait; cannot invoice yet |
| Completed / Confirmed (or Completed) | Billable | Invoice now |
| Completed / Cancelled, Completed / No Charge | Withdrawn, or done with no fee | No money invoice |

Clients can configure extra statuses. Other source: https://servicechannel.com/learning-channel/stay-on-top-with-the-right-work-order-status

### ETAs, check-in and check-out
- Check-in is how the client knows you showed up. Methods: mobile app (GPS), IVR phone line, or API/software link. IVR flow: call the number in the dispatch email, enter your PIN, enter the WO number, press # to confirm; check-out repeats it, press 1 for complete, say how many techs. The guide lists an IVR hotline (516) 500-7776; confirm from your own WO email. Sources: https://developer.servicechannel.com/guides/checkin/about-check-in-out ; https://servicechannel.atlassian.net/wiki/spaces/SCUCP/pages/579764555 (older page).
- Why it matters: guide FAQ says verified check-in and out times drive several KPIs. Scorecard rules (search summary, unverified wording): compliance needs a matching check-in and check-out and at least 10 minutes on site; first-time completion is one check-in and one check-out the same day; each on-site stretch is capped at 24 hours in case a provider forgot to check out. https://servicechannel.atlassian.net/wiki/x/roAKJ
- Guide goals: Check In Compliance 90%; Emergency SLA Compliance 62% (arrived before the scheduled time); Schedule Date Compliance 85% (not 8+ hours late, and note who approved a schedule change); PM Expiration Compliance 90% (GPS or IVR only).
- If a tech forgets: that visit stops counting as a compliant check-in and can break first-time-completion credit. The guide says report check-in/out errors to your Provider Development Manager. SC's public pages state no payment penalty; one G2 reviewer says failed mobile check-ins hurt scores anyway (anecdote: https://g2.com/products/servicechannel/reviews). Typical habit (inference): scan "On Site" WOs at day end and chase techs for missing check-outs.
- Photos: before and after photos attach to the WO and to proposals.

### NTE and proposals (quotes)
- NTE is the cap the client pays without new approval. A proposal can be linked to a WO to raise the NTE or change scope; start from the WO or the Proposal tab. https://servicechannel.atlassian.net/wiki/x/lIDoJ ; https://developer.servicechannel.com/guides/proposals/about-proposals-and-RFPs/
- Ask before going over. If parts exceed the NTE, the proposal must be approved before parts are ordered. The guide adds that you cannot check in while a proposal is unapproved, and clients may refuse invoices for unapproved work. If the job can finish in one visit but will exceed NTE, call for approval first.
- If two proposals are approved, the NTE becomes the last approved total, not the sum (search summary, unverified).
- Proposal must include (guide p13): diagnostics from the first visit, before/after photos, costs to date, parts with manufacturer and part number, model/serial/RTU number for equipment, labor as hours x client rate x techs, travel, freight, total. No sales tax if SC pays you. "New Business Fees" cannot appear on proposals or invoices (auto-rejected). Honor quotes for 30 days.
- KPI goals: proposal submission 3 days, proposal approval to return visit 3 days, parts on order 10 days.

### Invoicing and rejections
- Submit in SC only, within 10 days of Completed / Confirmed, inside NTE, with labor, number of techs, materials, trip charge and freight broken out. Attach subcontractor invoices. No sales tax when billing SC (resale exemption).
- Rejected invoice status means cost or detail was not agreed and you may need to resubmit; price-mismatch warnings can show while building the invoice. https://servicechannel.atlassian.net/wiki/x/UgHIJ (search summary)
- No public page lists every rejection reason. Likely causes (inference from the guide's rules): over NTE, no approved proposal, tax included, no breakout, missing photos or sub invoices, wrong WO.

### Scorecard and what the client sees
- SCM ranks providers Top (90%+), Mid (70-89%), Bottom (69% or less): business reviews, quarterly emails, or corrective action calls; three straight bad quarters can mean de-ranking or removal. Four score areas: Communication, Speed, Quality, Cost (cost per invoice, not hourly rate).
- Scorecard 2.0 shows client and provider the same data, using that client's WOs only; Provider Search scores use all clients' work (https://servicechannel.com/blog/scorecard/ is marketing). Around 10 WOs are needed before a score appears (`client-platforms.md`).

### Compliance (insurance, COI)
- Onboarding (guide p4): return store list (2 business days), accept the Fixxbook invite (2), upload COI with Required Limits filled in and certificate holder matching exactly (3), finish custom requirements, signed, all pages (2). No WOs until done.
- Compliance Manager tracks expiry; a client can flag a provider "Do Not Dispatch" (stops PM WOs being generated). Whether an expired COI automatically blocks WOs was not confirmed. https://servicechannel.com/solutions/compliance ; https://servicechannel.atlassian.net/wiki/spaces/SCU/pages/812548755
- Ask: who renews the COI and keeps the SC profile current.

### Common mistakes that hurt the score
1. Letting a WO sit Open past the accept window (30 min, 15 emergency).
2. Declining without a reason, or declining often.
3. Tech forgets to check in or out, or switches methods (guide: use the same method).
4. Checking in on the wrong WO number or outside the quarter-mile radius.
5. Leaving a WO in Incomplete or not updating status at each step.
6. Missing the scheduled arrival without noting who approved the new date.
7. Working past NTE without an approved proposal; ordering parts early.
8. Thin proposals (no photos, no part numbers) that bounce and add days.
9. Vague notes. The guide calls detailed notes "the foundation" of communication.
10. Invoicing late (over 10 days), adding tax, or combining WOs on one invoice.
11. Repeat visits for one problem (hurts first-time completion).
12. Expired COI or a certificate holder name that does not match.

## 2. Other platforms: how they differ for the provider
Mostly vendor documentation; confirm against real WO emails.
| Platform | What the provider sees | Differences and notes |
|---|---|---|
| CorrigoPro (JLL) | Vendor web and mobile app; WOs in the work order chat ("CruChat") and by email. Accept in app or by replying "Accept" | Accept only from New status and acceptance is final. Invoice only after Completed; time on site prints on the invoice. NTE includes tax; over NTE means a quote in the chat. Payment happens outside Corrigo (help site). A 2021 fee FAQ said one service is in the membership and extras cost $2.50 a month; current fees unverified. https://developer.corrigopro.com/docs/accepting-work-orders ; https://developer.corrigopro.com/docs/working-with-invoices ; https://help.corrigopro.com/wp-content/uploads/2021/02/Pro-Membership-Fees-FAQ_v02252021_FINAL-003.pdf |
| Corrigo Enterprise / CorrigoPro Direct | Client runs Corrigo; the vendor uses CorrigoPro or an API link | Same steps; SLA timers per order. API vendors accept with PUT /api/workOrder/accept. |
| Fexa | Email Accept (green) and Decline (red) buttons, IVR check-in, vendor login | Vendor says free to providers; compliance docs and NTE travel with the WO; dispatch can be blocked if compliance is missing (marketing). https://help.fexa.io/hc/en-us/articles/360021320872 ; https://fexa.io/integrated-vendor-operations/ |
| ServiceNow | Field Service Contractor Portal: My Tasks, then Accept or Reject (reason required) | Task must be Assigned first; each client customizes it. https://www.servicenow.com/docs/r/IJyAGf92oiTtn3C0u_FeaQ/xSmKWHnNkY8aY9JeUusC3g |
| Verisae / Accruent vx | Browser-based mobile app; no work without a WO number | Accruent documents syncing with ServiceChannel. No public vendor guide found. https://help.accruent.com/vxsuite/Content/Online%20Help/vxMaintain/9_vxObserve/servicechannel_configuration.htm |
| FMX | Nothing provider-specific found | Unknown; likely an owner-side maintenance system. |

Pattern: all have accept/decline, scheduling, check-in/out, notes and photos, NTE with a quote path, and invoice after completion. Names and timers differ, so keep a one-page cheat sheet per client.

## 3. Internal tools at a small contractor
| Tool type | Examples | Typical? | What it does for a coordinator |
|---|---|---|---|
| Field service / dispatch software | ServiceTitan, Jobber, FieldEdge, BuildOps | Common in service firms; some use only spreadsheets | Dispatch board, tech schedules, job status. ServiceTitan's SC integration pulls WOs into its Dispatch Board and syncs status, check-in/out, notes (invoice status hourly); do not accept in both places. https://help.servicetitan.com/docs/servicetitan-integration-with-servicechannel . BuildOps lists SC too (vendor marketing): https://buildops.com/partner-library |
| Construction project software | Procore, Buildertrend | Typical for build-outs, not service tickets | Projects, RFIs, change orders. Likely the construction side of NMBOC. |
| Accounting | QuickBooks, Sage | Typical | Invoices, AR, AP; ask AR who matches platform payments. Procore connects to both: https://support.procore.com/integrations/category-accounting |
| Microsoft 365 | Outlook shared mailbox (service@), Teams, Excel trackers, OneDrive | Very typical | WO emails land in a shared mailbox; Excel holds aging, PM and quote logs. |
| Phones | Main line plus answering service or on-call cell rotation, voicemail to email | Typical | Emergency calls and check-in problems arrive after hours. |

Ask: which ones we use. Is there dispatch software or only SC plus spreadsheets? Is SC linked to it or typed twice? Who invoices? Which mailbox do WO emails hit? Who is on call and how does it rotate? NMBOC's own stack is unknown.

## 4. Excel skills worth having
Sources: https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 ; https://support.microsoft.com/en-us/Excel/get-started/create-a-pivottable-to-analyze-worksheet-data
- Filter and sort (Ctrl+Shift+L): pull all open WOs for one store or tech, oldest first.
- Tables (Ctrl+T): formulas and filters grow with new rows, so a tracker does not break.
- Freeze panes and conditional formatting: headers stay visible, overdue or over-NTE rows turn red.
- TRIM and Text to Columns: clean WO numbers pasted from emails so lookups match.
- VLOOKUP and XLOOKUP: fetch a store's address or NTE from a master list by number; XLOOKUP is the newer form and takes an "if not found" message.
- COUNTIFS and SUMIFS: open WOs per store, invoiced dollars per client.
- Pivot tables: build the aging report (invoice or WO age buckets by client or status) without formulas.
- Date math (TODAY, NETWORKDAYS): days since completed or since quote sent, to check the 10-day and 48-hour rules.
