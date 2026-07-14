# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://space.bilibili.com/",
    "Cookie": "buvid3=ABCDEFGH-1234-5678-9ABC-DEF012345678infoc",
}


def get(url):
    req = urllib.request.Request(url, headers=HEADERS)
    return json.loads(urllib.request.urlopen(req, timeout=20).read().decode())


# Find NMIXX official mid
q = urllib.parse.urlencode({"search_type": "bili_user", "keyword": "NMIXX", "page": 1})
users = get("https://api.bilibili.com/x/web-interface/search/type?" + q)
for u in (users.get("data", {}).get("result") or [])[:8]:
    print("USER", u.get("mid"), u.get("uname"), u.get("usign", "")[:40])

# Known official mid from earlier results author "NMIXX"
# Try mid from video pages via view API
for bvid in [
    "BV1FM411g7gF",
    "BV19V411M7vT",
    "BV1Ug4y1f7pk",
    "BV1aY4y1T7bK",
    "BV1CB4yzJEaH",
    "BV1k1HPz9Ecg",
    "BV1n1QBY7E6R",
    "BV1ST411677Y",
]:
    try:
        info = get("https://api.bilibili.com/x/web-interface/view?bvid=" + bvid)
        d = info.get("data") or {}
        print(
            bvid,
            d.get("title"),
            "| owner",
            (d.get("owner") or {}).get("name"),
            (d.get("owner") or {}).get("mid"),
        )
    except Exception as e:
        print(bvid, e)
