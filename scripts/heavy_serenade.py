# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

H = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
    "Referer": "https://y.qq.com/",
}
H2 = {
    "User-Agent": "Mozilla/5.0",
    "Referer": "https://search.bilibili.com/",
    "Cookie": "buvid3=ABCDEFGH-1234-5678-9ABC-DEF012345678infoc",
}


def qq_search(w):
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
            "t": 0,
            "flag": 1,
            "ie": "utf-8",
            "sem": 1,
            "aggr": 0,
            "perpage": 20,
            "n": 20,
            "p": 1,
            "remoteplace": "txt.mqq.all",
        }
    )
    url = "https://c.y.qq.com/soso/fcgi-bin/search_for_qq_cp?" + q
    req = urllib.request.Request(url, headers=H)
    return json.loads(urllib.request.urlopen(req, timeout=20).read().decode())


def qq_song(mid):
    url = (
        "https://c.y.qq.com/v8/fcg-bin/fcg_play_single_song.fcg?songmid="
        + mid
        + "&tpl=yqq_song_detail&format=json&platform=yqq.json"
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Referer": "https://y.qq.com/"})
    return json.loads(urllib.request.urlopen(req, timeout=15).read().decode())


def bili(kw):
    q = urllib.parse.urlencode(
        {"keyword": kw, "search_type": "video", "page": 1, "pagesize": 8}
    )
    req = urllib.request.Request(
        "https://api.bilibili.com/x/web-interface/search/type?" + q, headers=H2
    )
    return json.loads(urllib.request.urlopen(req, timeout=15).read().decode())


print("=== QQ songs ===")
obj = qq_search("NMIXX Heavy Serenade")
for s in obj.get("data", {}).get("song", {}).get("list", []):
    singers = ",".join(x["name"] for x in s.get("singer", []))
    if "NMIXX" not in singers.upper():
        continue
    print(s.get("songmid"), s.get("songname"), s.get("albumname"), s.get("albummid"))

print("\n=== QQ detail ===")
for mid in [
    "003Sl3JF2IbA7n",
    "0000ZdzH2bCniy",
    "0031xgrv064rup",
    "000nKXBz2K0dxL",
    "000YB98F0cIYxm",
    "000hGEDw44Tdbn",
]:
    try:
        d = qq_song(mid)["data"][0]
        print(
            d["id"],
            d["mid"],
            d["name"],
            d["interval"],
            d["album"]["mid"],
            d["album"]["name"],
            d["time_public"],
        )
    except Exception as e:
        print(mid, e)

print("\n=== Bilibili ===")
for kw in [
    "NMIXX Heavy Serenade M/V",
    "【NMIXX】Heavy Serenade",
    "NMIXX Heavy Serenade Performance",
]:
    try:
        res = bili(kw)
        print("---", kw)
        for item in (res.get("data", {}).get("result") or [])[:6]:
            t = (
                (item.get("title") or "")
                .replace('<em class="keyword">', "")
                .replace("</em>", "")
            )
            print(item.get("bvid"), item.get("author"), item.get("play"), t[:90])
    except Exception as e:
        print("ERR", kw, e)
