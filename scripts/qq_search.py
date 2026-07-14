# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")


def search(w, t=0):
    q = urllib.parse.urlencode(
        {
            "g_tk": 5381,
            "uin": 0,
            "format": "json",
            "inCharset": "utf-8",
            "outCharset": "utf-8",
            "notice": 0,
            "platform": "h5",
            "needNewCode": 1,
            "w": w,
            "zhidaqu": 1,
            "catZhida": 1,
            "t": t,
            "flag": 1,
            "ie": "utf-8",
            "sem": 1,
            "aggr": 0,
            "perpage": 40,
            "n": 40,
            "p": 1,
            "remoteplace": "txt.mqq.all",
        }
    )
    url = "https://c.y.qq.com/soso/fcgi-bin/search_for_qq_cp?" + q
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
            "Referer": "https://y.qq.com/",
        },
    )
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    return json.loads(raw)


queries = [
    "NMIXX",
    "NMIXX O.O",
    "NMIXX DICE",
    "NMIXX Love Me Like This",
    "NMIXX Party O'Clock",
    "NMIXX Soñar",
    "NMIXX DASH",
    "NMIXX Know About Me",
    "NMIXX Blue Valentine",
    "NMIXX Heavy Serenade",
]

seen = set()
print("=== SONGS ===")
for q in queries:
    try:
        obj = search(q, 0)
    except Exception as e:
        print("ERR", q, e)
        continue
    songs = obj.get("data", {}).get("song", {}).get("list", [])
    for s in songs:
        mid = s.get("songmid")
        if mid in seen:
            continue
        singers = ",".join(x["name"] for x in s.get("singer", []))
        if "NMIXX" not in singers.upper() and "엔믹스" not in singers:
            # keep if album suggests NMIXX
            if "NMIXX" not in (s.get("albumname") or "").upper():
                continue
        seen.add(mid)
        print(
            f"{mid}\t{s.get('songname')}\t{s.get('albumname')}\t"
            f"album={s.get('albummid')}\tvid={s.get('vid')}\t{singers}"
        )

print("\n=== MVS ===")
for q in ["NMIXX", "O.O NMIXX", "Blue Valentine NMIXX", "DASH NMIXX"]:
    try:
        obj = search(q, 12)
    except Exception as e:
        print("ERR MV", q, e)
        continue
    mv = obj.get("data", {}).get("mv", {})
    print(q, json.dumps(mv, ensure_ascii=False)[:2000])
    print("---")
