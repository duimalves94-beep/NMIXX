import re
from pathlib import Path

html = Path(r"c:\Users\cyt\cursor\NMIXX\scripts\_gallery.html").read_text(encoding="utf-8", errors="ignore")
pairs = re.findall(
    r'href="(https://d1al7qj7ydfbpt\.cloudfront\.net/artists/nmixx/galleries/[^"]+)"[^>]*>\s*<img[^>]*alt="([^"]*)"',
    html,
)
out = Path(r"c:\Users\cyt\cursor\NMIXX\scripts\_gallery_urls.txt")
lines = ["count {}".format(len(pairs))]
for url, alt in pairs:
    lines.append("{} -> {}".format(alt, url))
out.write_text("\n".join(lines), encoding="utf-8")
print("wrote", out)
