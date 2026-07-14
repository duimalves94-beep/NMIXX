# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")
H = {
    "User-Agent": "Mozilla/5.0",
    "Referer": "https://search.bilibili.com/",
    "Cookie": "buvid3=ABCDEFGH-1234-5678-9ABC-DEF012345678infoc",
}
for kw in [
    "NMIXX O.O M/V",
    "NMIXX O.O Performance Video",
    "NMIXX Soñar Performance Video",
    "NMIXX KNOW ABOUT ME Performance Video",
    "NMIXX DICE Performance Video",
    "NMIXX See that Performance Video",
    "NMIXX TANK",
]:
    q = urllib.parse.urlencode(
        {"keyword": kw, "search_type": "video", "page": 1, "pagesize": 8}
    )
    req = urllib.request.Request(
        "https://api.bilibili.com/x/web-interface/search/type?" + q, headers=H
    )
    try:
        obj = json.loads(urllib.request.urlopen(req, timeout=15).read().decode())
        print("===", kw)
        for item in (obj.get("data", {}).get("result") or [])[:5]:
            t = (
                (item.get("title") or "")
                .replace('<em class="keyword">', "")
                .replace("</em>", "")
            )
            print(item.get("bvid"), item.get("author"), t[:100])
    except Exception as e:
        print("ERR", kw, e)
