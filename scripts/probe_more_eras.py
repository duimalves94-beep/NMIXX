# -*- coding: utf-8 -*-
"""Probe JYPE for more member / album images and download era packs."""
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "members" / "eras"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0"}
BASE = "https://d1al7qj7ydfbpt.cloudfront.net"

MEMBERS = ["lily", "haewon", "sullyoon", "bae", "jiwoo", "kyujin"]


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "ignore")


def download(url, dest):
    url = url.rstrip("\\").split("&#")[0]
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    print("OK", dest.relative_to(ROOT), len(data))


def cloudfront_imgs(html):
    found = re.findall(r"https://d1al7qj7ydfbpt\.cloudfront\.net[^\s\"'<>]+", html)
    clean = []
    for u in found:
        u = u.rstrip("\\").split("&#")[0]
        if u not in clean:
            clean.append(u)
    return clean


def main():
    # Discography list pages (Mobile)
    pages = [
        "https://nmixx.jype.com/Mobile/Discography",
        "https://nmixx.jype.com/Default/Discography",
        "https://nmixx.jype.com/Mobile/Profile",
    ]
    # Try sequence of AamSeq around known 273
    for seq in range(250, 290):
        pages.append(
            "https://nmixx.jype.com/Mobile/DiscographyView?AamSeq={}&AmSeq=0&PgIndex=1".format(
                seq
            )
        )

    profile_hits = []
    album_hits = []
    for url in pages:
        try:
            html = get(url)
        except Exception as e:
            continue
        imgs = cloudfront_imgs(html)
        for u in imgs:
            if "/profiles/" in u:
                profile_hits.append(u)
            if "/albums/" in u or "/artist/nmixx/" in u:
                album_hits.append((url, u))

    print("unique profiles", len(set(profile_hits)))
    for u in sorted(set(profile_hits)):
        print("PROFILE", u)

    # Deduce member order from current HS profiles timestamps
    print("\n--- albums sample ---")
    for url, u in album_hits[:40]:
        print(u)

    # Try kprofiles NMIXX member pages for older photos
    kpages = {
        "lily": "https://kprofiles.com/lily-nmixx-profile/",
        "haewon": "https://kprofiles.com/haewon-nmixx-profile/",
        "sullyoon": "https://kprofiles.com/sullyoon-nmixx-profile/",
        "bae": "https://kprofiles.com/bae-nmixx-profile/",
        "jiwoo": "https://kprofiles.com/jiwoo-nmixx-profile/",
        "kyujin": "https://kprofiles.com/kyujin-nmixx-profile/",
    }
    print("\n--- kprofiles ---")
    for mid, url in kpages.items():
        try:
            html = get(url)
            imgs = re.findall(r"https://[^\"']+\.(?:jpg|jpeg|png|webp)", html, re.I)
            # prefer wordpress uploads with nmixx
            cand = [u for u in imgs if "nmixx" in u.lower() or "wp-content" in u.lower()]
            print(mid, len(cand), cand[:3])
        except Exception as e:
            print("FAIL", mid, e)


if __name__ == "__main__":
    main()
