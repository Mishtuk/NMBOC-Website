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
    ("Lighter pages on phones", "Photos sized so pages load faster",
     I('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>')),
    ("Careers in the main menu", "Open jobs where technicians can find them",
     I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>')),
    ("Easier for Google to read", "Page titles, descriptions and image labels",
     I('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>')),
    ("Easier to use on a phone", "Zoom turned on and steadier loading",
     I('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>')),
    ("Details big clients look for", "Service area, response and vendor paperwork",
     I('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>')),
    ("A few small touches", "Tidy-ups and matching details",
     I('<path d="m12 3 2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z"/>')),
]
cards = "".join(f'<div class="card"><div class="ico">{svg}</div><div><div class="num">{n}</div>'
                f'<div class="ct">{html.escape(t)}</div><div class="cs">{html.escape(sub)}</div></div></div>'
                for n, (t, sub, svg) in enumerate(CARDS, 1))
i = body.find("<ul>"); j = body.find("</ul>", i) + len("</ul>")
if i != -1:
    body = body[:i] + f'<div class="cards">{cards}</div>' + body[j:]

CSS = """
@page { size: Letter; margin: 0.75in 0.8in; }
:root { --navy:#0b1a3a; --accent:#e8662c; --ink:#1d2433; --muted:#5b6475; --rule:#d9dde5; --band:#f3f5f9; }
* { box-sizing: border-box; }
body { font-family: "Segoe UI", Calibri, Arial, sans-serif; font-size: 10.5pt; line-height: 1.5;
       color: var(--ink); background: #fff; margin: 0; }
.cover { border-bottom: 3px solid var(--accent); padding-bottom: 14pt; margin-bottom: 18pt; }
.cover .kicker { color: var(--accent); font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 9pt; }
.cover h1 { color: var(--navy); font-size: 24pt; line-height: 1.15; margin: 4pt 0 8pt; }
.cover .meta { color: var(--muted); font-size: 10pt; }
.cover .note { margin-top: 10pt; padding: 8pt 10pt; background: var(--band); border-left: 3px solid var(--navy);
               font-size: 9.5pt; color: var(--muted); }
h2 { color: var(--navy); font-size: 14pt; margin: 20pt 0 6pt; padding-bottom: 3pt; border-bottom: 1px solid var(--rule);
     break-after: avoid; page-break-after: avoid; }
p, li { orphans: 3; widows: 3; }
ul { padding-left: 16pt; margin: 4pt 0 8pt; }
li { margin: 2pt 0; }
strong { color: var(--navy); }
code { font-family: Consolas, monospace; font-size: 9pt; background: var(--band); padding: 0 3pt; border-radius: 2px; }
table { width: 100%; border-collapse: collapse; margin: 8pt 0 10pt; font-size: 9.5pt; break-inside: avoid; }
th { background: var(--navy); color: #fff; text-align: left; padding: 5pt 6pt; font-weight: 600; }
td { padding: 5pt 6pt; border-bottom: 1px solid var(--rule); vertical-align: top; }
tr:nth-child(even) td { background: var(--band); }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt; margin: 8pt 0 6pt; }
.card { display: flex; gap: 9pt; align-items: flex-start; padding: 9pt 10pt; border: 1px solid var(--rule);
        border-radius: 6pt; background: var(--band); break-inside: avoid; }
.ico { flex: 0 0 26pt; height: 26pt; border-radius: 50%; background: var(--navy); display: grid; place-items: center; }
.ico svg { width: 15pt; height: 15pt; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.num { color: var(--accent); font-weight: 700; font-size: 8pt; letter-spacing: .08em; }
.ct { color: var(--navy); font-weight: 700; font-size: 10.5pt; line-height: 1.25; }
.cs { color: var(--muted); font-size: 9pt; line-height: 1.35; margin-top: 2pt; }
.footer { margin-top: 24pt; padding-top: 8pt; border-top: 1px solid var(--rule); color: var(--muted); font-size: 8.5pt; }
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
