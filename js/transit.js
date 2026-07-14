/* Creative sail transition between page sections */
(function () {
  const LABELS = {
    zh: {
      kicker: "航行转场",
      to: "驶向",
      top: "首页",
      members: "成员",
      voyage: "乌托邦航行",
      stage: "舞台",
      album: "专辑",
      favorites: "最爱",
    },
    en: {
      kicker: "Sailing transit",
      to: "Heading to",
      top: "Home",
      members: "Members",
      voyage: "Utopia Voyage",
      stage: "Stage",
      album: "Album",
      favorites: "Favorites",
    },
  };

  const ORDER = ["top", "voyage", "members", "stage", "album", "favorites"];

  let busy = false;
  let veil;
  let kickerEl;
  let labelEl;
  let routeEl;
  let lastId = "top";

  function lang() {
    try {
      return localStorage.getItem("nmixx-lang") || "zh";
    } catch (e) {
      return "zh";
    }
  }

  function copy() {
    return LABELS[lang()] || LABELS.zh;
  }

  function ensureDom() {
    if (document.getElementById("pageTransit")) return;
    const root = document.createElement("div");
    root.id = "pageTransit";
    root.className = "page-transit";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML =
      '<div class="page-transit-veil" aria-hidden="true">' +
      '<div class="page-transit-wave page-transit-wave-a"></div>' +
      '<div class="page-transit-wave page-transit-wave-b"></div>' +
      '<div class="page-transit-wave page-transit-wave-c"></div>' +
      '<div class="page-transit-compass" aria-hidden="true"></div>' +
      '</div><div class="page-transit-hud">' +
      '<p class="page-transit-kicker"></p>' +
      '<p class="page-transit-label"></p>' +
      '<p class="page-transit-route"></p>' +
      "</div>";
    document.body.appendChild(root);
    veil = root;
    kickerEl = root.querySelector(".page-transit-kicker");
    labelEl = root.querySelector(".page-transit-label");
    routeEl = root.querySelector(".page-transit-route");
  }

  function sectionName(id) {
    const c = copy();
    return c[id] || id || c.top;
  }

  function reducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function goInstant(target) {
    if (!target) return;
    target.scrollIntoView({ behavior: "auto", block: "start" });
  }

  function setDirection(fromId, toId) {
    const a = ORDER.indexOf(fromId);
    const b = ORDER.indexOf(toId);
    let dir = "down";
    if (a >= 0 && b >= 0) dir = b >= a ? "down" : "up";
    veil.dataset.dir = dir;
  }

  function sailTo(hash, opts) {
    opts = opts || {};
    ensureDom();
    const id = (hash || "").replace(/^#/, "") || "top";
    const target = document.getElementById(id) || document.getElementById("top");
    if (!target) return Promise.resolve();

    if (busy || reducedMotion() || opts.instant) {
      goInstant(target);
      lastId = id;
      if (history.replaceState) {
        history.replaceState(null, "", "#" + id);
      } else {
        location.hash = id;
      }
      return Promise.resolve();
    }

    busy = true;
    const c = copy();
    setDirection(lastId, id);
    kickerEl.textContent = c.kicker;
    labelEl.textContent = sectionName(id);
    routeEl.textContent = sectionName(lastId) + "  →  " + sectionName(id);

    veil.classList.add("is-active", "is-covering");
    veil.classList.remove("is-revealing");
    veil.setAttribute("aria-hidden", "false");

    return new Promise(function (resolve) {
      window.setTimeout(function () {
        goInstant(target);
        lastId = id;
        if (history.replaceState) {
          history.replaceState(null, "", "#" + id);
        } else {
          location.hash = id;
        }
        veil.classList.remove("is-covering");
        veil.classList.add("is-revealing");
        window.setTimeout(function () {
          veil.classList.remove("is-active", "is-revealing");
          veil.setAttribute("aria-hidden", "true");
          busy = false;
          resolve();
        }, 780);
      }, 720);
    });
  }

  function onClick(e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    if (href.indexOf("://") !== -1) return;
    e.preventDefault();
    sailTo(href);
  }

  document.addEventListener("click", onClick);
  window.nmixxSailTo = sailTo;

  if (location.hash && location.hash.length > 1) {
    document.addEventListener("DOMContentLoaded", function () {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        goInstant(el);
        lastId = id;
      }
    });
  }
})();
