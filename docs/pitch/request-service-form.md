# Request Service form: a starting point

*A rough draft for the service team to change as they see fit. Nothing here is decided. Items marked
**[team to decide]** need someone who knows how service calls are handled today.*

## Top of the page (before the form)

> **Emergency?** Water leak, no heat or cooling, power out, a security problem, or the store can't open:
> **call [24/7 number] now.** The form is best for everything else.

A large tap-to-call button sits here so someone on a phone can call with one tap.

## Questions on the form

Kept to one short page that works on a phone. Required questions are marked *.

| # | Question | Notes |
|---|---|---|
| 1 | Brand or company * | Suggestions appear as you type (TJ Maxx, Ross, Ulta...), with "Other" allowed |
| 2 | Store or site number * | "N/A" is fine |
| 3 | Store address * | Street, city, state, ZIP |
| 4 | Your name * | |
| 5 | Your role | For example store manager or facility manager |
| 6 | Best phone number * | |
| 7 | Email * | The confirmation goes here |
| 8 | What kind of problem? * | HVAC; Electrical or lighting; Plumbing or water; Roof or leak; Doors, locks or storefront; Floors, ceilings or walls; Fire or life safety; Signage; Other **[team to decide: match our trades]** |
| 9 | How urgent? * | **Emergency** (safety, flooding, no power, store can't open): shows the phone number again. **Urgent** (affects the store but it can stay open). **Routine** (can be scheduled). **[team to decide: the exact choices; no response times are promised on the form]** |
| 9b | Priority shown on your work order | Optional. Only for clients who have one |
| 10 | What's going on? * | A few sentences |
| 11 | Photos | Up to 5; on a phone this opens the camera. Needs the form tool's paid add-on (see below); if it's skipped, photos can be added later by replying to the confirmation email |
| 12 | Best time to visit / site access | For example "after 9 PM" or an on-site contact |
| 13 | Work order or PO number | Optional, so nothing gets entered twice. Next to it, a platform choice: **[ServiceChannel, Corrigo, Other, None: team to confirm which platforms we work in]**, so dispatch knows whether to check in there |
| 14 | Not-to-exceed amount on the work order, if you know it | Optional |

## What the person sees after sending

> **Thanks, we've got it.** Your reference is **SR-20261130-4K7Q**. We'll contact you at [phone]
> **[team to decide: what to say about next steps]**. If this is an emergency and you haven't called yet,
> please call [24/7 number] now.

They also get the same message by email, with a copy of what they sent.

## Where it goes

- Each request arrives as an email with a subject the team can sort easily, for example:
  `SR-20261130-4K7Q | URGENT | Ross #1234 Philadelphia PA | Plumbing`
- **[team to decide]** Who receives it, and who gets Emergency and Urgent requests after hours.
- Every request is also saved in the website's form tool as a backup.

## Free or paid version

The form tool the site already has (Ninja Forms) covers the questions, the email to the service team, spam
protection for free; the "we got it" reply is usually a second email action (check it when building). Two things need its paid add-on, about $60 the first year and
about $100 a year after (if the site's plan doesn't already include it): the photo upload (question 11) and sending emergencies to a different person than
routine requests. The free version drops the photo (photos come by reply email) and uses two simple forms,
one for Emergency and one for Routine, each with its own recipient, or a single form with a choice field.
Either way the form is mostly a backup for stores that don't use a client platform.

## Keeping spam out

A free, invisible check from Cloudflare (called Turnstile, no puzzles to solve) plus a hidden trap field that
only bots fill in. Whoever looks after the website would set this up.

## Questions for the service team

1. Is "call first, form second" right for emergencies?
2. Do the problem types match the trades we cover?
3. What should the confirmation message say about next steps, given that clients set response times in their own contracts?
4. Who should receive these, during the day and after hours?
5. Anything you always have to call back and ask for? It could become a question on the form.
6. Which platforms do we check in on, and do we ever get calls for a work order that was never entered in a platform?
