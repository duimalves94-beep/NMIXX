# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

mids = [
    "0026A1cV3cVeRZ",  # SPINNIN
    "001MJEyP0KJaEa",  # DASH
    "002pYCJ00xAM5S",  # High Horse
    "004ATBjU0zdrLE",  # Roller Coaster
    "000BtOuh3pX2IV",  # Run For Roses
]

for mid in mids:
    url = (
        "https://c.y.qq.com/v8/fcg-bin/fcg_play_single_song.fcg?songmid="
        + mid
        + "&tpl=yqq_song_detail&format=json&platform=yqq.json"
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0",
            "Referer": "https://y.qq.com/",
        },
    )
    obj = json.loads(urllib.request.urlopen(req, timeout=15).read().decode())
    s = obj["data"][0]
    print(s["id"], s["mid"], s["name"], s["album"]["mid"], s["album"]["name"])
