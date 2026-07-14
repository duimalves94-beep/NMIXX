# -*- coding: utf-8 -*-
"""Fetch NMIXX solo concept photos per era from Fandom galleries."""
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "members" / "eras"
UA = {"User-Agent": "Mozilla/5.0 (compatible; NMIXX-fan-site/1.0)"}

ERAS = {
    "heavy-serenade": "https://nmixx.fandom.com/wiki/Heavy_Serenade/Gallery",
    "blue-valentine": "https://nmixx.fandom.com/wiki/Blue_Valentine/Gallery",
    "forward": "https://nmixx.fandom.com/wiki/Fe3O4:_FORWARD/Gallery",
    "stick-out": "https://nmixx.fandom.com/wiki/Fe3O4:_STICK_OUT/Gallery",
    "break": "https://nmixx.fandom.com/wiki/Fe3O4:_BREAK/Gallery",
    "ad-mare": "https://nmixx.fandom.com/wiki/AD_MARE/Gallery",
}

MEMBERS = ["lily", "haewon", "sullyoon", "bae", "jiwoo", "kyujin"]


def download(url, dest):
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        print("OK {} ({} bytes)".format(dest.as_posix(), len(data)))
        return True
    except Exception as exc:
        print("FAIL {}: {}".format(dest, exc))
        return False


def pick_urls(html, era_key):
    raw = re.findall(r"https://static\.wikia\.nocookie\.net/[^\"' >]+", html)
    cleaned = []
    for u in raw:
        u = u.split("/revision")[0]
        if not u.lower().endswith((".jpeg", ".jpg", ".png", ".webp")):
            continue
        cleaned.append(u)

    by_member = {m: [] for m in MEMBERS}
    for u in cleaned:
        name = u.rsplit("/", 1)[-1]
        if "&" in name or "%26" in name:
            continue
        # skip group/unit shots that don't start with a member name
        low = name.lower()
        for key in MEMBERS:
            if low.startswith(key + "_") or low.startswith(key + "-") or low.startswith(key + "%"):
                by_member[key].append(u)
                break

    chosen = {}
    for key, urls in by_member.items():
        if not urls:
            print("{} / {}: no solo matches".format(era_key, key))
            continue
        # Prefer numbered later solos / individual concept stills
        preferred = [u for u in urls if re.search(r"\(([4-9]|1[0-9])\)", u)]
        # Prefer names that mention Concept / Individual / Solo hints
        conceptish = [
            u
            for u in urls
            if re.search(r"concept|individual|solo|serenade|heavy|valentine", u, re.I)
        ]
        pick = (preferred or conceptish or urls)[0]
        # Prefer highest resolution style URL if multiple similar
        chosen[key] = pick
        print("{} / {}: {}".format(era_key, key, pick.rsplit("/", 1)[-1]))
    return chosen


def fetch_era(era_key, gallery_url):
    print("\n=== {} ===".format(era_key))
    req = urllib.request.Request(gallery_url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        html = resp.read().decode("utf-8", "ignore")
    chosen = pick_urls(html, era_key)
    for member, url in chosen.items():
        ext = ".jpg"
        low = url.lower()
        if low.endswith(".png"):
            ext = ".png"
        elif low.endswith(".webp"):
            ext = ".webp"
        elif low.endswith(".jpeg"):
            ext = ".jpg"
        dest = OUT / era_key / (member + ext)
        download(url, dest)


def main():
    for era, url in ERAS.items():
        try:
            fetch_era(era, url)
        except Exception as exc:
            print("ERA FAIL {}: {}".format(era, exc))


if __name__ == "__main__":
    main()
