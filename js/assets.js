/* Asset URLs — prefer CDN off localhost so CN mobile doesn't rely on github.io alone */
(function (w) {
  var REPO = "duimalves94-beep/NMIXX";
  var REF = "main";
  var CDNS = [
    "https://cdn.jsdelivr.net/gh/" + REPO + "@" + REF + "/",
    "https://cdn.jsdmirror.com/gh/" + REPO + "@" + REF + "/",
    "https://fastly.jsdelivr.net/gh/" + REPO + "@" + REF + "/",
  ];

  function host() {
    try {
      return (w.location && w.location.hostname) || "";
    } catch (e) {
      return "";
    }
  }

  function isLocal() {
    var h = host();
    return h === "127.0.0.1" || h === "localhost" || h === "";
  }

  function normalize(rel) {
    return String(rel || "")
      .replace(/^\.\//, "")
      .replace(/^\//, "");
  }

  function isAbsolute(url) {
    return /^https?:\/\//i.test(url) || /^data:/i.test(url) || /^blob:/i.test(url);
  }

  /** Relative path → best URL for current environment */
  function assetUrl(rel) {
    rel = normalize(rel);
    if (!rel || isAbsolute(rel)) return rel;
    if (isLocal()) return rel;
    return CDNS[0] + rel;
  }

  /**
   * Set img.src with CDN fallbacks on error.
   * Sources tried: CDN0 → CDN1 → CDN2 → relative (same origin / Pages)
   */
  function setAssetSrc(img, rel, onLoad, onFail) {
    if (!img) return;
    rel = normalize(rel);
    if (!rel) return;

    if (isAbsolute(rel)) {
      img.removeAttribute("data-asset-rel");
      img.onload = onLoad || null;
      img.onerror = onFail || null;
      img.src = rel;
      return;
    }

    img.dataset.assetRel = rel;
    img.dataset.assetTry = "0";

    var sources = isLocal()
      ? [rel]
      : CDNS.map(function (base) {
          return base + rel;
        }).concat([rel]);

    function tryAt(i) {
      img.dataset.assetTry = String(i);
      img.onload = function () {
        if (typeof onLoad === "function") onLoad();
      };
      img.onerror = function () {
        if (i + 1 < sources.length) {
          tryAt(i + 1);
          return;
        }
        if (typeof onFail === "function") onFail();
      };
      img.src = sources[i];
    }

    tryAt(0);
  }

  w.NMIXX_ASSET_CDNS = CDNS;
  w.assetUrl = assetUrl;
  w.setAssetSrc = setAssetSrc;
})(window);
