# -*- coding: utf-8 -*-
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Referer": "https://y.qq.com/",
}

urls = [
    "https://i.y.qq.com/n2/m/outchain/player/index.html?songid=609683561&songmid=002vMdtq102Ur1&songtype=0&type=0",
    "https://i.y.qq.com/n2/m/outchain/player/index.html?songid=343872028&songtype=0&type=0",
    "https://y.qq.com/n/ryqq/player?songmid=002vMdtq102Ur1",
]
for u in urls:
    req = urllib.request.Request(u, headers=HEADERS)
    r = urllib.request.urlopen(req, timeout=15)
    body = r.read().decode("utf-8", "ignore")
    print("===", u[:90])
    print("status", r.status)
    for h in ["x-frame-options", "content-security-policy", "content-type"]:
        print(h, r.getheader(h))
    print(body[:800])
    print()
