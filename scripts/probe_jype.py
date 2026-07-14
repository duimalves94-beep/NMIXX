# -*- coding: utf-8 -*-
import re
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

print("timestamps:")
for t in [1777042449, 1776134952]:
    print(t, datetime.fromtimestamp(t, timezone.utc))

UA = {"User-Agent": "Mozilla/5.0"}
urls = [
    "https://nmixx.jype.com/Mobile/DiscographyView?AamSeq=273&AmSeq=0&PgIndex=1",
    "https://nmixx.jype.com/",
    "https://nmixx.jype.com/Default/Profile",
    "https://nmixx.jype.com/Mobile/Profile",
]
for url in urls:
    try:
        req = urllib.request.Request(url, headers=UA)
        html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        imgs = re.findall(r"https://d1al7qj7ydfbpt\.cloudfront\.net[^\s\"'<>]+", html)
        print("===", url, "imgs", len(imgs))
        for u in imgs[:30]:
            print(u)
        # also relative /artists paths
        rel = re.findall(r"/artists/nmixx/[^\s\"'<>]+\.(?:jpg|jpeg|png|webp)", html, re.I)
        print("rel", len(rel))
        for u in rel[:20]:
            print(u)
    except Exception as e:
        print("FAIL", url, e)
