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
