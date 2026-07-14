/* Album switch loading curtain — era member lineup + stage cover */
(function () {
  const STAGE_COVER = {
    "ad-mare": "assets/stages/ad-mare.jpg",
    entwurf: "assets/stages/entwurf.jpg",
    expergo: "assets/stages/expergo.jpg",
    midsummer: "assets/stages/midsummer.jpg",
    break: "assets/stages/break.jpg",
    "stick-out": "assets/stages/stick-out.jpg",
    forward: "assets/stages/forward.jpg",
    "blue-valentine": "assets/stages/blue-valentine.jpg",
    "heavy-serenade": "assets/stages/heavy-serenade.jpg",
    "funky-glitter": "assets/stages/funky-glitter.jpg",
    mexe: "assets/stages/mexe.jpg",
    "tic-tic": "assets/stages/tic-tic.jpg",
  };

  const COPY = {
    zh: {
      kicker: "作品切换",
      sub: "本时期成员舞台写真进场中…",
      staging: "舞台画面铺展",
    },
    en: {
      kicker: "Switching release",
      sub: "Era stage portraits for this album…",
      staging: "Stage still warming up",
    },
  };

  let root;
  let bgEl;
  let stageEl;
  let kickerEl;
  let titleEl;
  let subEl;
  let lineupEl;
  let barEl;
  let busy = false;

  function reducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function ensureDom() {
    if (root) return;
    root = document.createElement("div");
    root.id = "albumLoad";
    root.className = "album-load";
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("role", "status");
    root.innerHTML =
      '<div class="album-load-bg" aria-hidden="true">' +
      '<div class="album-load-stage"></div>' +
      "</div>" +
      '<div class="album-load-inner">' +
      '<p class="album-load-kicker"></p>' +
      '<h2 class="album-load-title"></h2>' +
      '<p class="album-load-sub"></p>' +
      '<div class="album-load-lineup"></div>' +
      '<div class="album-load-bar" aria-hidden="true"><i></i></div>' +
      "</div>";
    document.body.appendChild(root);
    bgEl = root.querySelector(".album-load-bg");
    stageEl = root.querySelector(".album-load-stage");
    kickerEl = root.querySelector(".album-load-kicker");
    titleEl = root.querySelector(".album-load-title");
    subEl = root.querySelector(".album-load-sub");
    lineupEl = root.querySelector(".album-load-lineup");
    barEl = root.querySelector(".album-load-bar");
  }

  function copyFor(lang) {
    if (typeof I18N !== "undefined" && I18N[lang]) {
      return {
        kicker: I18N[lang]["album.loadKicker"] || (COPY[lang] || COPY.zh).kicker,
        sub: I18N[lang]["album.loadSub"] || (COPY[lang] || COPY.zh).sub,
      };
    }
    return COPY[lang] || COPY.zh;
  }

  function fill(album, lang, members) {
    const copy = copyFor(lang);
    const type =
      album.type && (album.type[lang] || album.type.en)
        ? album.type[lang] || album.type.en
        : "";
    kickerEl.textContent = copy.kicker;
    titleEl.textContent = album.title || album.short || album.id;
    subEl.textContent = type
      ? type + " · " + (album.date || "") + " — " + copy.sub
      : copy.sub;

    const cover = STAGE_COVER[album.id];
    if (cover) {
      root.classList.add("has-stage");
      const coverUrl =
        typeof assetUrl === "function" ? assetUrl(cover) : cover;
      stageEl.style.backgroundImage = 'url("' + coverUrl + '")';
    } else {
      root.classList.remove("has-stage");
      stageEl.style.backgroundImage = "";
    }

    const list = Array.isArray(members) ? members : [];
    lineupEl.innerHTML = list
      .map(function (m) {
        const src =
          typeof memberPhotoPath === "function"
            ? memberPhotoPath(m.id, album.id)
            : "assets/members/" + m.id + ".jpg";
        const url = typeof assetUrl === "function" ? assetUrl(src) : src;
        return (
          '<figure class="album-load-card">' +
          '<img src="' +
          url +
          '" alt="' +
          m.name +
          '" loading="lazy" />' +
          "<span>" +
          m.name +
          "</span></figure>"
        );
      })
      .join("");

    if (barEl) {
      const next = barEl.cloneNode(true);
      barEl.parentNode.replaceChild(next, barEl);
      barEl = next;
    }
  }

  /**
   * Show era lineup while album theme commits underneath.
   * opts: { lang, members, commit }
   */
  function albumSwitch(album, opts) {
    opts = opts || {};
    ensureDom();

    if (busy) {
      if (typeof opts.commit === "function") opts.commit();
      return Promise.resolve();
    }

    if (reducedMotion()) {
      if (typeof opts.commit === "function") opts.commit();
      return Promise.resolve();
    }

    busy = true;
    fill(album, opts.lang || "zh", opts.members);
    root.classList.add("is-on");
    root.setAttribute("aria-hidden", "false");

    return new Promise(function (resolve) {
      window.setTimeout(function () {
        if (typeof opts.commit === "function") opts.commit();
        window.setTimeout(function () {
          root.classList.remove("is-on");
          root.setAttribute("aria-hidden", "true");
          window.setTimeout(function () {
            busy = false;
            resolve();
          }, 420);
        }, 220);
      }, 1180);
    });
  }

  window.nmixxAlbumSwitch = albumSwitch;
  window.NMIXX_STAGE_COVER = STAGE_COVER;
})();
