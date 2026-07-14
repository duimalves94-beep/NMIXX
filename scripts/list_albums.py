# -*- coding: utf-8 -*-
"""Helper: print album id list from albums.js for stats wiring."""
import re
from pathlib import Path
text = Path(r"c:\Users\cyt\cursor\NMIXX\js\albums.js").read_text(encoding="utf-8")
ids = re.findall(r'id:\s*"([^"]+)"', text)
print("\n".join(ids))
