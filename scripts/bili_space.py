# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://space.bilibili.com/2115962425",
    "Cookie": "buvid3=ABCDEFGH-1234-5678-9ABC-DEF012345678infoc",
}

mid = 2115962425
# wbi might be needed; try old API
url = (
    "https://api.bilibili.com/x/space/arc/search?mid="
    + str(mid)
    + "&ps=50&pn=1&order=pubdate"
)
req = urllib.request.Request(url, headers=HEADERS)
try:
    obj = json.loads(urllib.request.urlopen(req, timeout=20).read().decode())
    print("code", obj.get("code"), obj.get("message"))
    vlist = (((obj.get("data") or {}).get("list") or {}).get("vlist")) or []
    for v in vlist:
        title = v.get("title", "")
        if any(
            k in title
            for k in [
                "Performance",
                "M/V",
                "Stage",
                "O.O",
                "DICE",
                "Love Me",
                "Roller",
                "Soñar",
                "See that",
                "KNOW",
                "Blue Valentine",
                "SPINNIN",
                "DASH",
            ]
        ):
            print(v.get("bvid"), v.get("play"), title)
except Exception as e:
    print("ERR", e)

# also try space/wbi/arc/search via search from keyword site:owner
keywords = [
    "O.O Performance",
    "O.O M/V",
    "DICE Performance",
    "Soñar Performance",
    "See that Performance",
    "See that? M/V",
    "DASH Performance",
    "KNOW ABOUT ME Performance",
    "Blue Valentine Performance",
]
for kw in keywords:
    q = urllib.parse.urlencode(
        {
            "keyword": kw + " NMIXX",
            "search_type": "video",
            "page": 1,
            "pagesize": 5,
        }
    )
    req = urllib.request.Request(
        "https://api.bilibili.com/x/web-interface/search/type?" + q,
        headers=HEADERS,
    )
    try:
        obj = json.loads(urllib.request.urlopen(req, timeout=15).read().decode())
        for item in (obj.get("data", {}).get("result") or [])[:3]:
            if item.get("author") == "NMIXX":
                t = (
                    item.get("title", "")
                    .replace('<em class="keyword">', "")
                    .replace("</em>", "")
                )
                print("OFF", item.get("bvid"), t)
    except Exception as e:
        print("kw ERR", kw, e)
