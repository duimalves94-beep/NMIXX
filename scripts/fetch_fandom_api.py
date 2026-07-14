# -*- coding: utf-8 -*-
"""Try MediaWiki API for more era solo concept photos."""
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "members" / "eras"
UA = {
    "User-Agent": "NMIXXFanSite/1.0 (local fan archive; contact: local)",
    "Accept": "application/json",
}

ERAS = {
    "ad-mare": "AD_MARE",
    "entwurf": "ENTWURF",
    "expergo": "Exp%C3%A9rgo",
    "midsummer": "A_Midsummer_NMIXX%27s_Dream",
    "break": "Fe3O4:_BREAK",
    "stick-out": "Fe3O4:_STICK_OUT",
    "forward": "Fe3O4:_FORWARD",
}
MEMBERS = ["lily", "haewon", "sullyoon", "bae", "jiwoo", "kyujin"]


def api(params):
    q = urllib.parse.urlencode(params)
    url = "https://nmixx.fandom.com/api.php?" + q
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download(url, dest):
    req = urllib.request.Request(
        url, headers={"User-Agent": UA["User-Agent"], "Referer": "https://nmixx.fandom.com/"}
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(resp.read())
    print("OK", dest, dest.stat().st_size)


def files_for_prefix(prefix, limit=50):
    data = api(
        {
            "action": "query",
            "list": "allimages",
            "aiprefix": prefix,
            "ailimit": str(limit),
            "aisort": "name",
            "format": "json",
        }
    )
    return data.get("query", {}).get("allimages", [])


def main():
    # Probe API
    try:
        probe = files_for_prefix("Lily_Heavy", 5)
        print("probe", probe[:2])
    except Exception as e:
        print("API probe fail", e)
        return

    for era, album in ERAS.items():
        print("\n===", era, album, "===")
        found = {m: None for m in MEMBERS}
        for member in MEMBERS:
            # Try common filename prefixes used on NMIXX Wiki
            prefixes = [
                member.capitalize() + "_" + album.replace(":", "").replace("%27", "")[:20],
                member.capitalize() + "_",
            ]
        # Broad search via allimages for each member + era keyword tokens
        tokens = {
            "ad-mare": ["AD_MARE", "Ad_Mare", "O.O"],
            "entwurf": ["ENTWURF", "Dice"],
            "expergo": ["Expergo", "Expérgo", "LMLT"],
            "midsummer": ["Midsummer", "Roller"],
            "break": ["BREAK", "Soñar", "DASH"],
            "stick-out": ["STICK_OUT", "See_that"],
            "forward": ["FORWARD", "Know_About"],
        }[era]

        for member in MEMBERS:
            candidates = []
            for token in tokens:
                try:
                    # Title search
                    data = api(
                        {
                            "action": "query",
                            "list": "search",
                            "srsearch": 'File:"' + member + '" ' + token,
                            "srnamespace": "6",
                            "srlimit": "10",
                            "format": "json",
                        }
                    )
                    for hit in data.get("query", {}).get("search", []):
                        title = hit.get("title", "")
                        if not title.lower().startswith("file:" + member):
                            # allow File:Lily_...
                            if member not in title.lower():
                                continue
                        candidates.append(title)
                except Exception as e:
                    print("search fail", member, token, e)

            # Resolve to imageinfo URL
            unique = []
            for t in candidates:
                if t not in unique:
                    unique.append(t)
            for title in unique[:6]:
                try:
                    info = api(
                        {
                            "action": "query",
                            "titles": title,
                            "prop": "imageinfo",
                            "iiprop": "url",
                            "format": "json",
                        }
                    )
                    pages = info.get("query", {}).get("pages", {})
                    for page in pages.values():
                        iis = page.get("imageinfo") or []
                        if not iis:
                            continue
                        url = iis[0].get("url")
                        if not url:
                            continue
                        # Prefer solo: skip "&" unit shots in filename
                        fname = url.rsplit("/", 1)[-1].lower()
                        if "&" in fname or "%26" in fname:
                            continue
                        if not fname.startswith(member):
                            continue
                        found[member] = url
                        break
                except Exception as e:
                    print("info fail", title, e)
                if found[member]:
                    break

            if found[member]:
                dest = OUT / era / (member + ".jpg")
                try:
                    download(found[member], dest)
                except Exception as e:
                    print("dl fail", member, e)
            else:
                print("MISS", era, member)


if __name__ == "__main__":
    main()
