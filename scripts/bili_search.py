# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://www.bilibili.com/",
}


def search(keyword):
    q = urllib.parse.urlencode(
        {
            "keyword": keyword,
            "search_type": "video",
            "page": 1,
            "pagesize": 8,
            "order": "totalrank",
        }
    )
    url = "https://api.bilibili.com/x/web-interface/search/type?" + q
    req = urllib.request.Request(url, headers=HEADERS)
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    return json.loads(raw)


queries = [
    "NMIXX O.O Music Bank",
    "NMIXX DICE Music Bank",
    "NMIXX Love Me Like This Music Bank",
    "NMIXX Roller Coaster Music Bank",
    "NMIXX Soñar Breaker",
    "NMIXX See that Music Bank",
    "NMIXX KNOW ABOUT ME M Countdown",
    "NMIXX Blue Valentine Music Bank",
    "NMIXX SPINNIN ON IT Performance",
    "NMIXX KNOW ABOUT ME 打歌",
    "NMIXX Blue Valentine 打歌",
]

for q in queries:
    print("\n===", q)
    try:
        obj = search(q)
        result = obj.get("data", {}).get("result") or []
        for item in result[:5]:
            title = (
                item.get("title", "")
                .replace('<em class="keyword">', "")
                .replace("</em>", "")
            )
            print(
                item.get("bvid"),
                item.get("play"),
                item.get("duration"),
                title[:80],
                "|",
                item.get("author"),
            )
    except Exception as e:
        print("ERR", e)
