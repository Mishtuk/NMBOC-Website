"""Build the formal PDF of the gift document.

    python tools/make-pdf.py [--date "December 2026"]

Reads docs/pitch/website-ideas.md, writes docs/pitch/NMBOC-Website-Ideas.pdf (via headless Chrome).
Needs: pip install markdown; Google Chrome.
"""
import argparse, html, pathlib, subprocess, sys
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "docs/pitch/website-ideas.md"
OUT = ROOT / "docs/pitch/NMBOC-Website-Ideas.pdf"
TMP = ROOT / ".work/website-ideas.html"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

ap = argparse.ArgumentParser()
ap.add_argument("--date", default="")
date = ap.parse_args().date

lines = SRC.read_text(encoding="utf-8").splitlines()
title = lines[0].lstrip("# ").strip()
byline = " ".join(l.strip().strip("*").strip() for l in lines
                  if "Put together by Alex Mishtuk" in l or "I've only been here a few weeks" in l)
byline = byline.replace("Put together by Alex Mishtuk ", "Put together ")  # name is already in the cover line
# Drop the markdown title and the two-line italic byline; the cover block replaces them.
body_md = "\n".join(l for l in lines[1:]
                    if "Put together by Alex Mishtuk" not in l and "I've only been here a few weeks" not in l)
# Python-Markdown needs a blank line before a list; the source often has none after "**What to do.**".
fixed = []
for l in body_md.splitlines():
    if l.startswith("- ") and fixed and fixed[-1].strip() and not fixed[-1].startswith(("- ", "  ")):
        fixed.append("")
    fixed.append(l)
body_md = "\n".join(fixed)
body = markdown.markdown(body_md, extensions=["tables", "sane_lists"])

# Visual overview: swap the first bullet list (the idea list under the intro) for icon cards.
# ponytail: card lines are kept here, not in the markdown; update both if an idea is added or renamed.
I = lambda d: f'<svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
CARDS = [
    ("Request Service and 24/7 at the top", "A quicker way for clients to reach the service team",
     I('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>')),
    ("Faster, and easier for everyone", "Lighter photos and fonts, zoom and keyboard access",
     I('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>')),
    ("Careers in the main menu", "Open jobs where technicians can find them",
     I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>')),
    ("Showing up better on Google", "Page titles, descriptions and photo captions",
     I('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')),
    ("Details big clients look for", "Service area, response and vendor paperwork",
     I('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>')),
]
cards = "".join(f'<div class="card"><div class="ico">{svg}</div><div class="cb"><div class="ct"><span class="cn">{n}</span><span>{html.escape(t)}</span></div>'
                f'<div class="cs">{html.escape(sub)}</div></div></div>'
                for n, (t, sub, svg) in enumerate(CARDS, 1))
i = body.find("<ul>"); j = body.find("</ul>", i) + len("</ul>")
if i != -1:
    body = body[:i] + f'<div class="cards">{cards}</div>' + body[j:]

# Typography touches: numbered idea headings, small labels for the "What I noticed." style lead-ins.
import re
def _idea(m, first=[True]):
    cls = "idea first" if first[0] else "idea"; first[0] = False
    return f'<h2 class="{cls}"><span class="n">{m.group(1)}</span><span>{m.group(2)}</span></h2>'
body = re.sub(r"<h2>(\d+)\. (.*?)</h2>", _idea, body)
body = re.sub(r"<p><strong>([A-Z][^<]{2,30}?)\.</strong>\s*", lambda m: f'<p><span class="lbl">{m.group(1)}</span>', body)

# Keep each section (heading + its content) on one page when it fits, so nothing splits mid-idea.
_parts = re.split(r"(?=<h2)", body)
_secs = [x for x in _parts if x.startswith("<h2")]
_ideas = [x for x in _secs if 'class="idea' in x]
_closing = [x for x in _secs if 'class="idea' not in x]  # questions + thanks stay together as one block
body = ("".join(x for x in _parts if not x.startswith("<h2"))
        + "".join(f'<section class="sec">{x}</section>' for x in _ideas)
        + (f'<section class="sec closing">{"".join(_closing)}</section>' if _closing else ""))

CSS = """
@page { size: Letter; margin: 0.7in 0.75in 0.75in; }
:root { --navy:#0d1f44; --navy2:#1c3366; --accent:#e8662c; --ink:#262d3b; --muted:#667085; --rule:#e3e7ee;
        --band:#f5f7fa; --tint:#fdf1ea; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Segoe UI Variable Text", "Segoe UI", Calibri, Arial, sans-serif; font-size: 10pt;
       line-height: 1.6; color: var(--ink); background: #fff; margin: 0; }
.cover { background: var(--navy); color: #fff; border-radius: 10pt; padding: 22pt 24pt 20pt; margin-bottom: 18pt;
         position: relative; overflow: hidden; }
.cover::after { content: ""; position: absolute; left: 24pt; right: 24pt; bottom: 0; height: 3pt; background: var(--accent); }
.cover .kicker { color: #f6b08d; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; font-size: 7.5pt; }
.cover h1 { font-family: "Segoe UI Variable Display", "Segoe UI", sans-serif; font-weight: 600; font-size: 26pt;
            line-height: 1.1; margin: 8pt 0 6pt; letter-spacing: -.01em; }
.cover .meta { color: #c9d3e6; font-size: 9.5pt; }
.cover .note { margin-top: 14pt; padding-top: 10pt; border-top: 1px solid rgba(255,255,255,.18);
               font-size: 9pt; color: #dfe6f2; font-style: italic; }
p { margin: 0 0 7pt; }
p, li { orphans: 3; widows: 3; }
ul { padding-left: 14pt; margin: 2pt 0 9pt; }
li { margin: 2.5pt 0; }
li::marker { color: var(--accent); }
strong { color: var(--navy); font-weight: 600; }
code { font-family: Consolas, monospace; font-size: 8.5pt; background: var(--band); padding: 0 3pt; border-radius: 3px; }
h2 { font-family: "Segoe UI Variable Display", "Segoe UI", sans-serif; color: var(--navy); font-size: 14.5pt;
     font-weight: 600; margin: 26pt 0 10pt; padding-bottom: 7pt; border-bottom: 1px solid var(--rule);
     break-after: avoid; page-break-after: avoid; letter-spacing: -.005em; }
h2.idea { display: flex; align-items: center; gap: 10pt; }
h2.idea .n { flex: 0 0 22pt; height: 22pt; border-radius: 50%; background: var(--accent); color: #fff;
             font-size: 10.5pt; font-weight: 700; display: grid; place-items: center; }
h2.first { break-before: page; page-break-before: always; margin-top: 0; }
.lbl { display: block; color: var(--accent); font-weight: 700; font-size: 7.5pt; letter-spacing: .12em;
       text-transform: uppercase; margin: 10pt 0 2pt; break-after: avoid; }
table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 8pt 0 12pt; font-size: 9pt;
        break-inside: avoid; border: 1px solid var(--rule); border-radius: 6pt; overflow: hidden; }
th { background: var(--band); color: var(--navy); text-align: left; padding: 6pt 8pt; font-weight: 600;
     font-size: 8pt; letter-spacing: .06em; text-transform: uppercase; border-bottom: 1px solid var(--rule); }
td { padding: 6pt 8pt; border-bottom: 1px solid var(--rule); vertical-align: top; }
tr:last-child td { border-bottom: 0; }
.intro { font-size: 10.5pt; color: var(--ink); }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 9pt; margin: 10pt 0 6pt; }
.card { display: flex; gap: 10pt; align-items: flex-start; padding: 11pt 12pt; border: 1px solid var(--rule);
        border-radius: 8pt; background: #fff; break-inside: avoid; box-shadow: 0 1px 0 rgba(13,31,68,.04); }
.ico { flex: 0 0 28pt; height: 28pt; border-radius: 8pt; background: var(--tint); display: grid; place-items: center; }
.ico svg { width: 15pt; height: 15pt; fill: none; stroke: var(--accent); stroke-width: 1.8; stroke-linecap: round;
           stroke-linejoin: round; }
.cb { min-width: 0; padding-top: 1pt; }
.ct { color: var(--navy); font-weight: 600; font-size: 10.5pt; line-height: 1.3; display: flex; align-items: flex-start; gap: 6pt; }
.cn { flex: 0 0 14pt; height: 14pt; margin-top: 1pt; border-radius: 50%; background: var(--accent); color: #fff;
      font-size: 7.5pt; font-weight: 700; display: grid; place-items: center; }
.cs { padding-left: 20pt; }
.cs { color: var(--muted); font-size: 8.8pt; line-height: 1.4; margin-top: 2pt; }
.sec { break-inside: avoid; page-break-inside: avoid; }
.sec:has(h2.first) { break-before: page; page-break-before: always; }
h2.first { break-before: auto; page-break-before: auto; }
li, tr { break-inside: avoid; }
.footer { margin-top: 28pt; padding-top: 9pt; border-top: 1px solid var(--rule); color: var(--muted); font-size: 8pt; }
"""

page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>{html.escape(title)}</title><style>{CSS}</style></head><body>
<div class="cover">
  <div class="kicker">For the team at National Maintenance &amp; Build Out Company</div>
  <h1>{html.escape(title)}</h1>
  <div class="meta">From Alex Mishtuk, Service Coordinator{(" &middot; " + html.escape(date)) if date else ""}</div>
  <div class="note">{html.escape(byline)}</div>
</div>
{body}
<div class="footer">Figures from Google Lighthouse tests and a review of the public site and 12 competitor sites,
November 2026. Sizes and times are estimates, not quotes.</div>
</body></html>"""

TMP.parent.mkdir(exist_ok=True)
TMP.write_text(page, encoding="utf-8")
r = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={OUT}", TMP.as_uri()], capture_output=True, text=True)
if not OUT.exists():
    sys.exit(f"PDF not written: {r.stderr[-500:]}")
print(OUT)
