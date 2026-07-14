# -*- coding: utf-8 -*-
import json
import sys
import time
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Referer": "https://search.bilibili.com/",
    "Cookie": "buvid3=ABCDEFGH-1234-5678-9ABC-DEF012345678infoc",
}


def search(keyword):
    q = urllib.parse.urlencode(
        {
            "keyword": keyword,
            "search_type": "video",
            "page": 1,
            "pagesize": 10,
            "order": "totalrank",
        }
    )
    url = "https://api.bilibili.com/x/web-interface/search/type?" + q
    req = urllib.request.Request(url, headers=HEADERS)
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    return json.loads(raw)


def clean(t):
    return (t or "").replace('<em class="keyword">', "").replace("</em>", "")


queries = [
    '【NMIXX】"O.O" Performance',
    '【NMIXX】"DICE" Performance',
    '【NMIXX】"Love Me Like This" Performance',
    '【NMIXX】"Roller Coaster" Performance Video',
    '【NMIXX】"Soñar (Breaker)" Performance',
    '【NMIXX】"See that?" Performance',
    '【NMIXX】"KNOW ABOUT ME" Performance',
    '【NMIXX】"Blue Valentine" Performance',
    '【NMIXX】"SPINNIN\' ON IT" Performance',
    "NMIXX O.O 音乐银行",
    "NMIXX DICE 音乐银行",
    "NMIXX See that? 打歌舞台",
    "NMIXX Blue Valentine 音乐银行",
]

for q in queries:
    print("\n===", q)
    try:
        time.sleep(0.4)
        obj = search(q)
        result = obj.get("data", {}).get("result") or []
        for item in result[:6]:
            print(
                item.get("bvid"),
                str(item.get("play")),
                item.get("duration"),
                clean(item.get("title"))[:90],
                "|",
                item.get("author"),
            )
    except Exception as e:
        print("ERR", type(e).__name__, e)
