# -*- coding: utf-8 -*-
"""Download additional member portrait eras from kprofiles."""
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

# Hand-picked primary portrait from each page (checked via probe + naming).
# debut-wave ~2023 concept-adjacent portraits
# mixx-pop ~2025 portraits closer to Fe3O4 / pre-Blue Valentine
PICKS = {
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
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    print("OK", dest.relative_to(ROOT), len(data))


def discover_picks():
    """Refine picks by listing available member-named uploads per page."""
    refined = {"debut-wave": {}, "fe3o4": {}}
    for mid, page in PAGES.items():
        html = get(page)
        imgs = re.findall(
            r"https://kprofiles\.com/wp-content/uploads/\d{4}/\d{2}/[^\"']+\.(?:jpg|jpeg|png|webp)",
            html,
            re.I,
        )
        # unique preserve order
        seen = []
        for u in imgs:
            if u not in seen:
                seen.append(u)
        name = mid.upper()
        named = [u for u in seen if name in u.upper() and "scaled" in u.lower()]
        # Prefer 2023/11 for debut-wave, 2025/02 for fe3o4
        debut = [u for u in named if "/2023/11/" in u] or [u for u in named if "/2023/" in u]
        fe = [u for u in named if "/2025/02/" in u] or [u for u in named if "/2025/" in u] or named
        if debut:
            refined["debut-wave"][mid] = debut[0]
        if fe:
            refined["fe3o4"][mid] = fe[0]
        print(mid, "debut", refined["debut-wave"].get(mid), "fe", refined["fe3o4"].get(mid))
    return refined


def main():
    picks = PICKS
    try:
        picks = discover_picks()
    except Exception as e:
        print("discover failed, using static picks", e)

    for era, mapping in picks.items():
        for mid, url in mapping.items():
            try:
                download(url, OUT / era / (mid + ".jpg"))
            except Exception as e:
                # try fallback static
                fb = PICKS.get(era, {}).get(mid)
                if fb and fb != url:
                    try:
                        download(fb, OUT / era / (mid + ".jpg"))
                        continue
                    except Exception as e2:
                        print("FAIL", era, mid, e2)
                print("FAIL", era, mid, e)


if __name__ == "__main__":
    main()
