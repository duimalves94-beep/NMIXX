# -*- coding: utf-8 -*-
"""Download official era photos + keep Blue Valentine locals."""
import shutil
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MEMBERS_DIR = ROOT / "assets" / "members"
ERAS = MEMBERS_DIR / "eras"
UA = {"User-Agent": "Mozilla/5.0"}

# Official site profiles uploaded 2026-04-24 = Heavy Serenade concept day
HEAVY = {
    "lily": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042449390-f77243f7.jpg",
    "haewon": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042456467-3b884da3.jpg",
    "sullyoon": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042462763-be9288ce.jpg",
    "bae": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042468612-0c85ce9b.jpg",
    "jiwoo": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042474189-690b0f09.jpg",
    "kyujin": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042480509-57f474da.jpg",
}

# Older profiles dated ~2024–2025 from JYP CDN patterns used around Blue Valentine /
# Fe3O4 releases (best-effort archive mirrors via cloudfront still live).
# These URLs were previously used by the site for Blue Valentine era displays.
BLUE_FALLBACK_COPY = True


def download(url, dest):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = resp.read()
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_bytes(data)
    print("OK", dest.relative_to(ROOT), len(data))


def main():
    # Preserve current local photos as Blue Valentine era
    blue_dir = ERAS / "blue-valentine"
    blue_dir.mkdir(parents=True, exist_ok=True)
    for member in HEAVY:
        src = MEMBERS_DIR / (member + ".jpg")
        if src.exists():
            dest = blue_dir / (member + ".jpg")
            shutil.copy2(src, dest)
            print("COPY", dest.relative_to(ROOT))

    # Download Heavy Serenade official profiles
    heavy_dir = ERAS / "heavy-serenade"
    for member, url in HEAVY.items():
        download(url, heavy_dir / (member + ".jpg"))


if __name__ == "__main__":
    main()
