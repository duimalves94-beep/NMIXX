import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

OUT = Path(r"c:\Users\cyt\cursor\NMIXX\assets\members")
OUT.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "NMIXXFanSite/1.0 (educational personal project)"}

MEMBERS = ["Lily", "Haewon", "Sullyoon", "Bae", "Jiwoo", "Kyujin"]


def api_get(params):
    q = urllib.parse.urlencode(params)
    url = "https://nmixx.fandom.com/api.php?" + q
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def find_file(member):
    # Search for Blue Valentine solo concept photos
    data = api_get(
        {
            "action": "query",
            "list": "search",
            "srsearch": "{} Blue Valentine concept photo".format(member),
            "srnamespace": 6,  # File
            "srlimit": 20,
            "format": "json",
        }
    )
    titles = [hit["title"] for hit in data.get("query", {}).get("search", [])]
    # Prefer solo Blue Valentine files without &
    preferred = []
    for t in titles:
        name = t.replace("File:", "")
        if "Blue_Valentine" not in name.replace(" ", "_") and "Blue Valentine" not in name:
            # loose check
            if "Blue Valentine" not in name and "Blue_Valentine" not in name:
                continue
        if "&" in name:
            continue
        if not name.lower().startswith(member.lower()):
            continue
        preferred.append(t)
    return preferred[0] if preferred else (titles[0] if titles else None)


def file_url(title):
    data = api_get(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "url",
            "format": "json",
        }
    )
    pages = data["query"]["pages"]
    for page in pages.values():
        info = page.get("imageinfo")
        if info:
            return info[0]["url"]
    return None


def download(url, dest):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as resp:
        dest.write_bytes(resp.read())
    print("saved", dest.name, dest.stat().st_size)


def main():
    mapping = {}
    for member in MEMBERS:
        title = find_file(member)
        print(member, "->", title)
        if not title:
            continue
        url = file_url(title)
        print(" ", url)
        if not url:
            continue
        key = member.lower()
        ext = ".jpeg" if url.lower().endswith(".jpeg") else ".jpg"
        if url.lower().endswith(".png"):
            ext = ".png"
        dest = OUT / (key + ext)
        download(url, dest)
        mapping[key] = "assets/members/" + dest.name

    Path(r"c:\Users\cyt\cursor\NMIXX\scripts\_photo_map.json").write_text(
        json.dumps(mapping, indent=2), encoding="utf-8"
    )


if __name__ == "__main__":
    main()
