# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")


def search(w, t=12):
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
            "perpage": 20,
            "n": 20,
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
    return json.loads(
        urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    )


for q in [
    "O.O",
    "Blue Valentine MV",
    "NMIXX 官方MV",
    "엔믹스",
    "DASH 官方",
    "Love Me Like This MV",
]:
    obj = search(q, 12)
    mv = obj.get("data", {}).get("mv", {})
    print(q, "total", mv.get("totalnum"), "curnum", mv.get("curnum"))
    for item in mv.get("list", [])[:8]:
        print(
            " ",
            item.get("vid") or item.get("v_id"),
            item.get("mv_name") or item.get("name") or item.get("title"),
            item.get("singer_name") or item.get("singer"),
        )
    # also dump keys of first item
    if mv.get("list"):
        print("  keys", list(mv["list"][0].keys())[:20])
