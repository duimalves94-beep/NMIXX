# -*- coding: utf-8 -*-
"""Download Bilibili stage covers per album for album-switch loader."""
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "stages"
UA = {
    "User-Agent": "Mozilla/5.0",
    "Referer": "https://www.bilibili.com/",
}

# albumId -> preferred stage bvid (first stage from albums.js)
ALBUM_BVID = {
    "ad-mare": "BV1Bm4y1R7Cd",
    "entwurf": "BV1aY4y1T7bK",
    "expergo": "BV1FM411g7gF",
    "midsummer": "BV19V411M7vT",
    "break": "BV1Ug4y1f7pk",
    "stick-out": "BV1j2f1YLEsr",
    "forward": "BV1n1QBY7E6R",
    "blue-valentine": "BV1CB4yzJEaH",
    "heavy-serenade": "BV1SY5s6oEpw",
    "funky-glitter": "BV1y24y1175T",
    "mexe": "BV1ZAYozpE5A",
    "tic-tic": "BV1YqZ8BQE9D",
}


def api(bvid):
    url = "https://api.bilibili.com/x/web-interface/view?bvid=" + bvid
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download(url, dest):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    print("OK", dest.name, len(data), url[:80])


def main():
    mapping = {}
    for album_id, bvid in ALBUM_BVID.items():
        try:
            data = api(bvid)
            pic = (data.get("data") or {}).get("pic")
            title = (data.get("data") or {}).get("title")
            safe_title = (title or "").encode("ascii", "replace").decode("ascii")
            print(album_id, bvid, safe_title, pic)
            if not pic:
                continue
            dest = OUT / (album_id + ".jpg")
            download(pic, dest)
            mapping[album_id] = "assets/stages/" + album_id + ".jpg"
        except Exception as e:
            print("FAIL", album_id, repr(e))
    (OUT / "map.json").write_text(json.dumps(mapping, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
