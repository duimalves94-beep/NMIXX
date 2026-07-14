# -*- coding: utf-8 -*-
import json
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
    "Referer": "https://y.qq.com/",
}


def get(url):
    req = urllib.request.Request(url, headers=HEADERS)
    return urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")


def song_detail(mid):
    # vkey / track info
    q = urllib.parse.urlencode(
        {
            "songmid": mid,
            "platform": "yqq",
            "format": "json",
            "outCharset": "utf-8",
        }
    )
    urls = [
        f"https://c.y.qq.com/v8/fcg-bin/fcg_play_single_song.fcg?songmid={mid}&tpl=yqq_song_detail&format=json&g_tk=5381&loginUin=0&hostUin=0&inCharset=utf8&outCharset=utf-8&notice=0&platform=yqq.json&needNewCode=0",
        f"https://u.y.qq.com/cgi-bin/musicu.fcg?data="
        + urllib.parse.quote(
            json.dumps(
                {
                    "comm": {"ct": 24, "cv": 0},
                    "songinfo": {
                        "module": "music.pf_song_detail_svr",
                        "method": "get_song_detail_yqq",
                        "param": {"song_mid": mid},
                    },
                    "mv": {
                        "module": "MvService.MvInfoProServer",
                        "method": "GetSongRelatedMv",
                        "param": {"songmid": mid},
                    },
                }
            )
        ),
    ]
    for u in urls:
        try:
            raw = get(u)
            print("URL", u[:80], "len", len(raw))
            print(raw[:2500])
            print("---")
        except Exception as e:
            print("ERR", e)


mids = {
    "O.O": "000U23931F0tJ5",
    "DICE": "000dkzCW3p8bBM",
    "Love Me Like This": "000XIrs732RJ7W",
    "Party O'Clock": "002vVM8r0zthns",
    "Soñar": "004LS02m1M3NGX",
    "DASH": "001MJEyP0KJaEa",
    "See that?": "000KhKlI0N4L47",
    "KNOW ABOUT ME": "001KEcUI1J8He5",
    "Blue Valentine": "002vMdtq102Ur1",
}

for name, mid in mids.items():
    print(f"\n######## {name} {mid}")
    song_detail(mid)
