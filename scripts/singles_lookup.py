# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")
Hq = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
    "Referer": "https://y.qq.com/",
}
Hb = {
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
            "platform": "h5",
            "needNewCode": 1,
            "w": w,
            "t": 0,
            "flag": 1,
            "ie": "utf-8",
            "sem": 1,
            "aggr": 0,
            "perpage": 15,
            "n": 15,
            "p": 1,
            "remoteplace": "txt.mqq.all",
        }
    )
    url = "https://c.y.qq.com/soso/fcgi-bin/search_for_qq_cp?" + q
    req = urllib.request.Request(url, headers=Hq)
    return json.loads(urllib.request.urlopen(req, timeout=20).read().decode())


def qq_detail(mid):
    url = (
        "https://c.y.qq.com/v8/fcg-bin/fcg_play_single_song.fcg?songmid="
        + mid
        + "&tpl=yqq_song_detail&format=json&platform=yqq.json"
    )
    req = urllib.request.Request(
        url, headers={"User-Agent": "Mozilla/5.0", "Referer": "https://y.qq.com/"}
    )
    return json.loads(urllib.request.urlopen(req, timeout=15).read().decode())


def bili(kw):
    q = urllib.parse.urlencode(
        {"keyword": kw, "search_type": "video", "page": 1, "pagesize": 8}
    )
    req = urllib.request.Request(
        "https://api.bilibili.com/x/web-interface/search/type?" + q, headers=Hb
    )
    return json.loads(urllib.request.urlopen(req, timeout=15).read().decode())


for w in ["NMIXX MEXE", "NMIXX TIC TIC", "NMIXX Kiss", "NMIXX Funky Glitter", "NMIXX Young Dumb Stupid"]:
    print("\n=== QQ", w)
    obj = qq_search(w)
    for s in obj.get("data", {}).get("song", {}).get("list", [])[:8]:
        singers = ",".join(x["name"] for x in s.get("singer", []))
        if "NMIXX" not in singers.upper() and "Pabllo" not in singers:
            continue
        print(s.get("songmid"), s.get("songname"), s.get("albumname"), s.get("albummid"), singers)

mids = []
print("\n=== details ===")
# will fill after search
for mid in [
    "000Zlwfp1zT8Kv",  # TIC TIC from earlier
    "002pYCJ00xAM5S",  # High Horse
    "0036lThP1VfN5k",  # Kiss
    "002nTUsT2NiXgt",  # YDS
    "002OAEnN3OtNKs",  # Funky Glitter
]:
    try:
        d = qq_detail(mid)["data"][0]
        print(d["id"], d["mid"], d["name"], d["interval"], d["album"]["mid"], d["album"]["name"], d["time_public"])
    except Exception as e:
        print(mid, e)

print("\n=== Bili ===")
for kw in [
    "NMIXX MEXE M/V",
    "【NMIXX】MEXE",
    "NMIXX TIC TIC M/V",
    "【NMIXX】TIC TIC",
    "NMIXX Kiss M/V",
    "NMIXX Funky Glitter Christmas",
]:
    try:
        res = bili(kw)
        print("---", kw)
        for item in (res.get("data", {}).get("result") or [])[:4]:
            t = (
                (item.get("title") or "")
                .replace('<em class="keyword">', "")
                .replace("</em>", "")
            )
            print(item.get("bvid"), item.get("author"), item.get("play"), t[:90])
    except Exception as e:
        print("ERR", kw, e)
