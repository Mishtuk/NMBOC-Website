"""Stitch every PDF page into one preview image: python tools/pdf-preview.py [pdf] [out.png]"""
import sys, pathlib, pypdfium2 as pdfium
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
src = sys.argv[1] if len(sys.argv) > 1 else root / "docs/pitch/NMBOC-Website-Ideas.pdf"
out = sys.argv[2] if len(sys.argv) > 2 else root / ".work/preview.png"
pages = [p.render(scale=0.75).to_pil() for p in pdfium.PdfDocument(str(src))]
w, h = pages[0].size
sheet = Image.new("RGB", (w * len(pages) + 10 * (len(pages) - 1), h), "#888")
for i, p in enumerate(pages):
    sheet.paste(p, (i * (w + 10), 0))
sheet.save(out)
print(len(pages), "pages ->", out)
