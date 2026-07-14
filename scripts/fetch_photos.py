import re
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "assets" / "members"
OUT.mkdir(parents=True, exist_ok=True)

UA = {"User-Agent": "Mozilla/5.0 (compatible; NMIXX-fan-site/1.0)"}

# Official JYP profile photos (current site CDN) as fallback
OFFICIAL = {
    "lily": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042449390-f77243f7.jpg",
    "haewon": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042456467-3b884da3.jpg",
    "sullyoon": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042462763-be9288ce.jpg",
    "bae": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042468612-0c85ce9b.jpg",
    "jiwoo": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042474189-690b0f09.jpg",
    "kyujin": "https://d1al7qj7ydfbpt.cloudfront.net/artists/nmixx/profiles/1777042480509-57f474da.jpg",
}


def download(url, dest):
    try:
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        dest.write_bytes(data)
        print("OK {} ({} bytes)".format(dest.name, len(data)))
        return True
    except Exception as exc:
        print("FAIL {}: {}".format(dest.name, exc))
        return False


def try_fandom():
    """Best-effort: pick one solo Blue Valentine concept photo per member."""
    url = "https://nmixx.fandom.com/wiki/Blue_Valentine/Gallery"
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        html = resp.read().decode("utf-8", "ignore")

    raw = re.findall(r"https://static\.wikia\.nocookie\.net/[^\"' >]+", html)
    cleaned = []
    for u in raw:
        u = u.split("/revision")[0]
        if "Blue_Valentine" in u and u.endswith((".jpeg", ".jpg", ".png", ".webp")):
            cleaned.append(u)

    members = {
        "lily": [],
        "haewon": [],
        "sullyoon": [],
        "bae": [],
        "jiwoo": [],
        "kyujin": [],
    }
    for u in cleaned:
        name = u.rsplit("/", 1)[-1]
        if "&" in name or "%26" in name:
            continue
        low = name.lower()
        for key in members:
            if low.startswith(key + "_") or low.startswith(key + "%"):
                members[key].append(u)
                break

    chosen = {}
    for key, urls in members.items():
        if urls:
            preferred = [u for u in urls if re.search(r"\(([4-9]|1[0-2])\)", u)]
            chosen[key] = (preferred or urls)[0]
            print("fandom {}: {}".format(key, chosen[key]))
    return chosen


def main():
    chosen = {}
    try:
        chosen = try_fandom()
    except Exception as exc:
        print("fandom scrape failed: {}".format(exc))

    for key, official in OFFICIAL.items():
        url = chosen.get(key) or official
        if url.endswith(".jpeg"):
            dest = OUT / "{}.jpeg".format(key)
        elif url.endswith(".png"):
            dest = OUT / "{}.png".format(key)
        elif url.endswith(".webp"):
            dest = OUT / "{}.webp".format(key)
        else:
            dest = OUT / "{}.jpg".format(key)
        download(url, dest)


if __name__ == "__main__":
    main()
