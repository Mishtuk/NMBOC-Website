# A few ideas for nmboc.com

*Put together by Alex Mishtuk from the public website, before I started. I haven't logged in to or changed anything.
I'm still fairly new here, so I may be missing context. Please tell me where I'm off.*

The site has a clear wall of the national brands we work for and a 13-month warranty up front. These are a few places
where it might get even better. They are small additions and tune-ups, not a redesign, and most could be done inside the
site we already have. Here's what I put together, with a bit of detail on each below:

- A quick path to service: the 24/7 number and a "Request Service" button at the top of every page
- Careers in the main menu, with open jobs listed
- Showing up better on Google
- Lighter photos and a few small usability touches

## 1. A quick path to service at the top of every page

**What I noticed.** The main number and the service email are at the bottom of every page, and the number is also on the
homepage buttons, which is handy. They aren't at the top of the page yet, and most pages don't have a call or request button. The homepage
button is "Request a Consultation", which fits new clients planning a project. An existing client with a leak or a broken
door might like a more direct "I need service" path.

**One way to do it.**

- In the menu bar at the top, add the main number as a tap-to-call "24/7 Emergency" link and a "Request Service" button.
  The menu bar looks like one shared template in the theme, so one change should put them on every page.
- The button opens a short page. "Call now" comes first, then the service email, then a line for clients who send jobs
  through an online work-order system (platforms many national chains use): "Already have a work order? Keep using your
  platform." We'd confirm which platforms we work in first.
- Optionally, one line naming the states we cover, and the same number on the page that shows when a link is broken.

**Making it work.** A lot of service work probably already arrives through client platforms, so a web form may not be
needed. If requests ever do come in through the site, a short form could be a later step, once the service team picks who
receives them, including after hours, and we've tested that its emails arrive.

**Why it might help.** When something breaks, the store calls whoever is easiest to reach. Of the 12 other company sites I
looked at, Rycon has separate "Service Request" and "Urgent Emergency" forms (a few others have a partial version), so
there is a good example to learn from. I also looked at 10 contractors doing similar work (Rycon is in both groups), and 4
of them already put a 24/7 line on their homepage.

**How big a job.** Small: one shared header change, one short page, and a check on phones.

## 2. Careers in the main menu, with open jobs

**What I noticed.** Careers is a short paragraph at the bottom of the Contact page asking people to email a resume.
There's no list of open jobs, and the job-board ads I could find have expired.

**One way to do it.**

- Add "Careers" to the main menu, with its own page.
- List open roles (for example Service Technician, Carpenter, Superintendent), each with the basics people look for (pay,
  schedule, travel, benefits), as much as HR is comfortable sharing, and a short way to apply from a phone.
- Add the small piece of behind-the-scenes code Google uses to show jobs in its free job search.

**Why it might help.** Good technicians are hard to find, and many job-hunt on their phones. 7 of the 12 other sites I
looked at link to a Careers page, and of 10 other contractors doing similar work, 9 link to one from their homepage (7 in
the main menu). Shorter applications also tend to get finished more often: Indeed reports that forms with 20 screening
questions lose about 40% of candidates (their own data). Some states, including New Jersey and Maryland, ask for a pay
range on job posts for work there; HR would know what applies to us.

**How big a job.** Small for the page and the menu link; the job details would come from HR.

## 3. Show up better on Google

**What I noticed.** When Google lists our pages, there's no short description written for it, so it picks text on its
own, and page titles read like "Home - NMBOC". Lighthouse, Google's free website test, scores our search basics 92 out of
100, and the missing descriptions were the one thing it flagged (7 of the 10 other contractors I looked at have them).
Most photos also have no text label ("alt text", a hidden description Google and screen readers use), including all of the
Gallery photos.

**One way to do it.**

- Give every page a clear title and a one-sentence description. Example: *"Retail Build-Outs and National Facility
  Maintenance | NMBOC, Ivyland PA"*. This can be done in Yoast, the SEO tool already installed.
- Add the brand name to each logo on the homepage and other pages. Gallery photos could get a short caption later, like
  "Ross remodel, Philadelphia, PA", once we have the project names.

**Why it might help.** The title and description are what people read on Google before deciding to click, so clear ones
could bring in more of the right visitors. Labels also help anyone using a screen reader.

**How big a job.** Small: a few minutes per page. Logo and homepage labels are quick; Gallery captions would need project
names from us.

## 4. Lighter photos and a few small usability touches

**What I noticed.** Many photos are saved larger than they're shown. The Gallery page downloads about 51 MB, and one
anniversary logo file is over 13,000 pixels wide but shows about 480 pixels wide. On a desktop computer the pages I tested
showed in about 1.5 to 3 seconds. On Lighthouse's slow-phone setting, the Gallery and Contact pages took about 18 seconds
to show their main content (one test per page; real phones are often faster). A free accessibility check also showed a few
small things: no visible outline showing what's selected when you tab through a page, and a few image links with no name
for a screen reader to announce. Pages also can't be pinched larger on many phones.

**One way to do it.**

- Resize the two anniversary logo files and the largest Gallery image.
- Check what the site already uses for images, then shrink the existing photos once.
- Look into why the Gallery loads 184 images for 93 photos.
- Three small touches: allow pinch-zoom, a visible outline for keyboard users, and names for the image-only links.

**Why it might help.** Facility and construction managers may well look us up on a phone, in a store or on a job site, and
the Gallery shows our work, so it would be nice for it to open quickly. The zoom, outline and link names help every
visitor and line the site up with the accessibility guidelines (WCAG) many companies follow.

**How big a job.** Small. The look stays the same; the pages get lighter.

## A couple of questions I had

- Who looks after the website day to day? That way any ideas can go to the right person.
- If the Request Service idea sounds useful, who would be the best person to receive those requests, including after hours?
- Which client work-order platforms are we set up on, so the Request Service page can say so?

## Thanks for taking a look

I'm happy to talk through any of them, or write up more detail for whoever looks after the site. Whether any of it is
worth the agency's time is your call. Some of this may already be on someone's list, and you know the bigger picture
better than I do. Thank you for reading.
