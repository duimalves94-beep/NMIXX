# -*- coding: utf-8 -*-
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "members" / "eras"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0"}

PAGES = {
    "lily": "https://kprofiles.com/lily-nmixx-profile/",
    "haewon": "https://kprofiles.com/haewon-nmixx-profile/",
    "sullyoon": "https://kprofiles.com/sullyoon-nmixx-profile/",
    "bae": "https://kprofiles.com/bae-nmixx-profile/",
    "jiwoo": "https://kprofiles.com/jiwoo-nmixx-profile/",
    "kyujin": "https://kprofiles.com/kyujin-nmixx-profile/",
}

FALLBACK = {
    "debut-wave": {
        "lily": "https://kprofiles.com/wp-content/uploads/2023/11/LILY-8-scaled.jpg",
        "haewon": "https://kprofiles.com/wp-content/uploads/2023/11/HAEWON-7-scaled.jpg",
        "sullyoon": "https://kprofiles.com/wp-content/uploads/2023/11/SULLYOON-5-scaled.jpg",
        "bae": "https://kprofiles.com/wp-content/uploads/2023/11/BAE-5-scaled.jpg",
        "jiwoo": "https://kprofiles.com/wp-content/uploads/2023/11/JIWOO-8-scaled.jpg",
        "kyujin": "https://kprofiles.com/wp-content/uploads/2023/11/KYUJIN-6-scaled.jpg",
    },
    "fe3o4": {
        "lily": "https://kprofiles.com/wp-content/uploads/2025/02/LILY-1-scaled.jpg",
        "haewon": "https://kprofiles.com/wp-content/uploads/2025/02/HAEWON-1-scaled.jpg",
        "sullyoon": "https://kprofiles.com/wp-content/uploads/2025/02/SULLYOON-1-scaled.jpg",
        "bae": "https://kprofiles.com/wp-content/uploads/2025/02/BAE-1-scaled.jpg",
        "jiwoo": "https://kprofiles.com/wp-content/uploads/2025/02/JIWOO-1-scaled.jpg",
        "kyujin": "https://kprofiles.com/wp-content/uploads/2025/02/KYUJIN-1-scaled.jpg",
    },
}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "ignore")


def download(url, dest):
    req = urllib.request.Request(url, headers={**UA, "Referer": "https://kprofiles.com/"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    if len(data) < 5000:
        raise RuntimeError("too small " + str(len(data)))
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    print("OK", dest.relative_to(ROOT), len(data), url.rsplit("/", 1)[-1])


def urls_for(mid, html):
    imgs = re.findall(
        r"https://kprofiles\.com/wp-content/uploads/\d{4}/\d{2}/[^\"'\s>]+\.(?:jpg|jpeg|png|webp)",
        html,
        re.I,
    )
    named = []
    for u in imgs:
        if mid.upper() in u.upper() and u not in named:
            named.append(u)
    return named


def pick(named, prefer_substrings):
    for needle in prefer_substrings:
        for u in named:
            if needle in u:
                return u
    return named[0] if named else None


def main():
    for mid, page in PAGES.items():
        html = get(page)
        named = urls_for(mid, html)
        print("\n", mid, "count", len(named))
        for u in named[:12]:
            print(" ", u.rsplit("/", 2)[-2] + "/" + u.rsplit("/", 1)[-1])

        debut = pick(
            named,
            ["/2023/11/", "/2023/10/", "/2023/09/", "/2023/08/", "/2022/", "/2023/"],
        )
        fe = pick(
            named,
            ["/2025/02/", "/2025/01/", "/2024/12/", "/2024/11/", "/2025/", "/2024/"],
        )
        # ensure debut != fe when possible
        if fe and debut and fe == debut:
            alts = [u for u in named if u != debut]
            fe2 = pick(alts, ["/2025/", "/2024/", "/2023/"])
            if fe2:
                fe = fe2

        mapping = {"debut-wave": debut, "fe3o4": fe}
        for era, url in mapping.items():
            dest = OUT / era / (mid + ".jpg")
            tried = []
            for candidate in [url, FALLBACK[era].get(mid)]:
                if not candidate or candidate in tried:
                    continue
                tried.append(candidate)
                try:
                    download(candidate, dest)
                    break
                except Exception as e:
                    print(" try fail", era, mid, e)


if __name__ == "__main__":
    main()
