# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://y.qq.com/",
}


def get_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    if raw.startswith("callback("):
        raw = raw[raw.find("(") + 1 : raw.rfind(")")]
    return json.loads(raw)


singer_mid = "003UR8QX3M2GO4"

# singer MVs
payload = {
    "comm": {"ct": 24, "cv": 0},
    "req": {
        "module": "mv.MvServiceFan",
        "method": "GetSingerMvList",
        "param": {"singermid": singer_mid, "order": 1, "begin": 0, "num": 50},
    },
}
url = "https://u.y.qq.com/cgi-bin/musicu.fcg?data=" + urllib.parse.quote(
    json.dumps(payload)
)
try:
    print("singer mv", json.dumps(get_json(url), ensure_ascii=False)[:4000])
except Exception as e:
    print("ERR1", e)

# alternate
payload2 = {
    "comm": {"ct": 24, "cv": 0},
    "singerMV": {
        "module": "mb_music.MusicInfoServer",
        "method": "GetSingerMvList",
        "param": {"singermid": singer_mid, "order": 1, "begin": 0, "num": 40},
    },
}
url2 = "https://u.y.qq.com/cgi-bin/musicu.fcg?data=" + urllib.parse.quote(
    json.dumps(payload2)
)
try:
    print("\nsingerMV2", json.dumps(get_json(url2), ensure_ascii=False)[:4000])
except Exception as e:
    print("ERR2", e)

# GetSongRelatedMv
for name, mid in [
    ("O.O", "000U23931F0tJ5"),
    ("Blue Valentine", "002vMdtq102Ur1"),
    ("DASH", "001MJEyP0KJaEa"),
]:
    payload3 = {
        "comm": {"ct": 24, "cv": 0},
        "mv": {
            "module": "MvService.MvInfoProServer",
            "method": "GetSongRelatedMv",
            "param": {"songmid": mid, "songtype": 0},
        },
    }
    url3 = "https://u.y.qq.com/cgi-bin/musicu.fcg?data=" + urllib.parse.quote(
        json.dumps(payload3)
    )
    try:
        print(f"\nrelated {name}", json.dumps(get_json(url3), ensure_ascii=False)[:2000])
    except Exception as e:
        print("ERR", name, e)

# open embed song player page check
print("\n=== embed test ===")
for mid in ["000U23931F0tJ5", "002vMdtq102Ur1"]:
    for embed in [
        f"https://i.y.qq.com/n2/m/outchain/player/index.html?songid=&songmid={mid}&songtype=0&type=0",
        f"https://y.qq.com/n/ryqq/songDetail/{mid}",
        f"https://y.qq.com/iframe/player.html?songmid={mid}&songtype=0",
    ]:
        try:
            req = urllib.request.Request(embed, headers=HEADERS)
            r = urllib.request.urlopen(req, timeout=15)
            body = r.read()[:200]
            print(embed[:70], r.status, r.getheader("content-type"), len(body))
        except Exception as e:
            print(embed[:70], type(e).__name__, e)
