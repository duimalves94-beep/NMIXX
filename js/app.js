(() => {
  const STORAGE_KEY = "nmixx-favorites";
  const LANG_KEY = "nmixx-lang";
  const ALBUM_KEY = "nmixx-album";

  const rail = document.getElementById("memberRail");
  const panel = document.getElementById("memberPanel");
  const panelPortrait = document.getElementById("panelPortrait");
  const panelInitial = document.getElementById("panelInitial");
  const panelPhoto = document.getElementById("panelPhoto");
  const panelPhotoCredit = document.getElementById("panelPhotoCredit");
  const panelEras = document.getElementById("panelEras");
  const panelKicker = document.getElementById("panelKicker");
  const panelName = document.getElementById("panelName");
  const panelNameKo = document.getElementById("panelNameKo");
  const panelPositions = document.getElementById("panelPositions");
  const panelMeta = document.getElementById("panelMeta");
  const panelBio = document.getElementById("panelBio");
  const panelFacts = document.getElementById("panelFacts");
  const panelMemes = document.getElementById("panelMemes");
  const favBtn = document.getElementById("favBtn");
  const favBtnLabel = favBtn.querySelector("[data-i18n]");
  const panelClose = document.getElementById("panelClose");
  const prevBtn = document.getElementById("prevMember");
  const nextBtn = document.getElementById("nextMember");
  const searchInput = document.getElementById("memberSearch");
  const favList = document.getElementById("favList");
  const favEmpty = document.getElementById("favEmpty");
  const tracklist = document.getElementById("tracklist");
  const langToggle = document.getElementById("langToggle");
  const header = document.querySelector(".site-header");
  const videoPicks = document.getElementById("videoPicks");
  const qqPlayer = document.getElementById("qqPlayer");
  const qqLoadBtn = document.getElementById("qqLoadBtn");
  const qqCover = document.getElementById("qqCover");
  const qqOpenLink = document.getElementById("qqOpenLink");
  const qqFrame = qqPlayer.closest(".media-frame");
  const albumSwitchBtn = document.getElementById("albumSwitchBtn");
  const albumMenu = document.getElementById("albumMenu");
  const albumTitleEl = document.getElementById("album-title");
  const albumSubEl = document.getElementById("albumSub");
  const albumBlurbEl = document.getElementById("albumBlurb");
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  const heroLine = document.querySelector(".hero-line");
  const heroCtaAlbum = document.querySelector('[data-i18n="hero.ctaAlbum"]');
  const listenNote = document.querySelector(".listen-note");
  const dossierKpis = document.getElementById("dossierKpis");
  const salesChart = document.getElementById("salesChart");
  const streamChart = document.getElementById("streamChart");
  const rankChart = document.getElementById("rankChart");
  const dossierScore = document.getElementById("dossierScore");
  const dossierCopy = document.getElementById("dossierCopy");
  const stagePicks = document.getElementById("stagePicks");
  const stagePlayer = document.getElementById("stagePlayer");
  const stageLoadBtn = document.getElementById("stageLoadBtn");
  const stageFrame = document.getElementById("stageFrame");
  const stageCaption = document.getElementById("stageCaption");
  const heroCtaStage = document.querySelector('[data-i18n="hero.ctaStage"]');
  const voyageRoute = document.getElementById("voyageRoute");
  const voyagePanel = document.getElementById("voyagePanel");

  let lang = localStorage.getItem(LANG_KEY) || "zh";
  let filter = "all";
  let query = "";
  let activeId = null;
  let favorites = loadFavorites();
  let currentAlbum =
    ALBUMS.find((a) => a.id === localStorage.getItem(ALBUM_KEY)) ||
    ALBUMS.find((a) => a.id === "heavy-serenade") ||
    ALBUMS[ALBUMS.length - 1];
  let activeSongId = currentAlbum.videos[0]
    ? currentAlbum.videos[0].songId
    : null;
  let activeStageId =
    currentAlbum.stages && currentAlbum.stages[0]
      ? currentAlbum.stages[0].bvid
      : null;
  let qqReady = false;
  let stageReady = false;
  let activeVoyageStop = null;
  let photoEraOverride = null;

  function activePhotoEra() {
    if (photoEraOverride && MEMBER_PHOTO_ERAS[photoEraOverride]) {
      return photoEraOverride;
    }
    return photoEraForAlbum(currentAlbum.id);
  }

  function photoForMember(member) {
    const era = activePhotoEra();
    const pack = MEMBER_PHOTO_ERAS[era];
    if (pack && pack.photos && pack.photos[member.id]) {
      return pack.photos[member.id];
    }
    return memberPhotoPath(member.id, currentAlbum.id);
  }

  function creditForActiveEra() {
    const era = activePhotoEra();
    const pack = MEMBER_PHOTO_ERAS[era];
    if (pack && pack.credit) {
      return pack.credit[lang] || pack.credit.en;
    }
    return memberPhotoCredit(currentAlbum.id, lang) || t("members.photoCredit");
  }

  function t(key) {
    return I18N[lang][key] ?? I18N.en[key] ?? key;
  }

  function tracks() {
    return currentAlbum.tracks || [];
  }

  function videos() {
    return currentAlbum.videos || [];
  }

  function stages() {
    return currentAlbum.stages || [];
  }

  function loadFavorites() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(raw)
        ? raw.filter((id) => MEMBERS.some((m) => m.id === id))
        : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }

  function applyTheme(album) {
    const root = document.documentElement;
    Object.keys(album.theme).forEach((key) => {
      root.style.setProperty(key, album.theme[key]);
    });
    if (typeof applyAlbumFx === "function") {
      applyAlbumFx(album.id);
    }
  }

  function applyAlbumCopy() {
    const type = currentAlbum.type[lang] || currentAlbum.type.en;
    albumTitleEl.textContent = currentAlbum.title;
    albumSubEl.textContent = type + " · " + currentAlbum.date;
    albumSubEl.removeAttribute("data-i18n");
    albumBlurbEl.textContent =
      currentAlbum.blurb[lang] || currentAlbum.blurb.en;

    heroEyebrow.textContent = type;
    heroEyebrow.removeAttribute("data-i18n");
    heroLine.textContent =
      currentAlbum.heroLine[lang] || currentAlbum.heroLine.en;
    heroLine.removeAttribute("data-i18n");
    if (heroCtaAlbum) {
      heroCtaAlbum.textContent = currentAlbum.short || currentAlbum.title;
      heroCtaAlbum.removeAttribute("data-i18n");
    }
    if (heroCtaStage) {
      heroCtaStage.textContent = t("hero.ctaStage");
    }

    document.title = "NMIXX — " + currentAlbum.title;
    qqPlayer.title = "NMIXX " + currentAlbum.title + " · QQ Music";
    stagePlayer.title = "NMIXX " + currentAlbum.title + " Stage";

    updateStageCaption();
    updateQqCover();
    updateQqOpenLink();
    listenNote.textContent = t("album.qqNote");
    renderAlbumDossier();
  }

  function formatSalesDisplay(n) {
    if (lang === "zh") {
      if (n >= 10000) {
        const wan = n / 10000;
        return {
          value: wan >= 100 ? Math.round(wan).toLocaleString("zh-CN") : wan.toFixed(1),
          unit: "万",
        };
      }
      return { value: String(n), unit: "" };
    }
    if (n >= 1000000) {
      return { value: (n / 1000000).toFixed(2), unit: "M" };
    }
    if (n >= 1000) {
      return { value: Math.round(n / 1000).toLocaleString("en-US"), unit: "K" };
    }
    return { value: String(n), unit: "" };
  }

  function currentStats() {
    return (
      (typeof ALBUM_STATS !== "undefined" && ALBUM_STATS[currentAlbum.id]) ||
      null
    );
  }

  function renderBarChart(container, rows, maxValue) {
    container.innerHTML = "";
    const max = maxValue || Math.max.apply(
      null,
      rows.map((r) => r.value).concat([1])
    );
    rows.forEach((row) => {
      const el = document.createElement("div");
      el.className = "chart-bar-row";
      const pct = Math.max(4, Math.round((row.value / max) * 100));
      el.innerHTML =
        '<span class="chart-bar-label">' +
        row.label +
        '</span><span class="chart-bar-track"><span class="chart-bar-fill" style="width:0%"></span></span><span class="chart-bar-value">' +
        row.display +
        "</span>";
      container.appendChild(el);
      requestAnimationFrame(() => {
        const fill = el.querySelector(".chart-bar-fill");
        if (fill) fill.style.width = pct + "%";
      });
    });
  }

  function renderAlbumDossier() {
    const stats = currentStats();
    if (!stats || !dossierKpis) return;

    const isDigital = stats.mode === "digital" || !stats.sales;

    if (isDigital) {
      const format =
        (stats.digital && (stats.digital.format[lang] || stats.digital.format.en)) ||
        t("dossier.digital");
      const partner =
        stats.digital && stats.digital.partner
          ? stats.digital.partner
          : t("dossier.solo");
      dossierKpis.innerHTML =
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiFormat") +
        '</span><span class="kpi-value" style="font-size:1.05rem">' +
        format +
        "</span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiPartner") +
        '</span><span class="kpi-value" style="font-size:1.05rem">' +
        partner +
        "</span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">Spotify</span><span class="kpi-value">' +
        stats.streams.spotifyTitleM +
        '<span class="kpi-unit">' +
        t("dossier.unitMillion") +
        "</span></span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">YouTube</span><span class="kpi-value">' +
        stats.streams.youtubeMvM +
        '<span class="kpi-unit">' +
        t("dossier.unitMillion") +
        "</span></span></div>";

      salesChart.innerHTML = "";
      const salesFig = salesChart.closest("figure");
      const salesCaption = salesFig
        ? salesFig.querySelector("figcaption")
        : null;
      if (salesCaption) {
        salesCaption.textContent = t("dossier.digitalNote");
      }
    } else {
      const salesHw = formatSalesDisplay(stats.sales.hanteoFirstWeek);
      const salesTotal = formatSalesDisplay(stats.sales.circleTotal);
      const cert = stats.sales.cert[lang] || stats.sales.cert.en;
      const circlePeak =
        (
          stats.ranks.find((r) =>
            /Circle Album|Circle 专辑/.test(r.name.en + r.name.zh)
          ) ||
          stats.ranks[0] ||
          {}
        ).peak || "—";

      dossierKpis.innerHTML =
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiWeek") +
        '</span><span class="kpi-value">' +
        salesHw.value +
        (salesHw.unit
          ? '<span class="kpi-unit">' + salesHw.unit + "</span>"
          : "") +
        "</span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiTotal") +
        '</span><span class="kpi-value">' +
        salesTotal.value +
        (salesTotal.unit
          ? '<span class="kpi-unit">' + salesTotal.unit + "</span>"
          : "") +
        "</span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiCircle") +
        '</span><span class="kpi-value">#' +
        circlePeak +
        "</span></div>" +
        '<div class="dossier-kpi"><span class="kpi-label">' +
        t("dossier.kpiCert") +
        '</span><span class="kpi-value" style="font-size:1.05rem">' +
        cert +
        "</span></div>";

      const salesFig = salesChart.closest("figure");
      const salesCaption = salesFig
        ? salesFig.querySelector("figcaption")
        : null;
      if (salesCaption) salesCaption.textContent = t("dossier.salesChart");

      const salesMax = Math.max(
        stats.sales.hanteoFirstWeek,
        stats.sales.circleTotal
      );
      renderBarChart(
        salesChart,
        [
          {
            label: t("dossier.barHanteo"),
            value: stats.sales.hanteoFirstWeek,
            display:
              formatSalesDisplay(stats.sales.hanteoFirstWeek).value +
              formatSalesDisplay(stats.sales.hanteoFirstWeek).unit,
          },
          {
            label: t("dossier.barCircle"),
            value: stats.sales.circleTotal,
            display:
              formatSalesDisplay(stats.sales.circleTotal).value +
              formatSalesDisplay(stats.sales.circleTotal).unit,
          },
        ],
        salesMax
      );
    }

    const spotify = stats.streams.spotifyTitleM;
    const youtube = stats.streams.youtubeMvM;
    const streamMax = Math.max(spotify, youtube, 1);
    renderBarChart(
      streamChart,
      [
        {
          label: "Spotify · " + stats.streams.titleTrack,
          value: spotify,
          display: spotify + t("dossier.unitMillion"),
        },
        {
          label: "YouTube MV",
          value: youtube,
          display: youtube + t("dossier.unitMillion"),
        },
      ],
      streamMax
    );

    rankChart.innerHTML = "";
    stats.ranks.forEach((rank) => {
      const row = document.createElement("div");
      row.className = "chart-rank";
      row.setAttribute("role", "listitem");
      row.innerHTML =
        '<span class="chart-rank-name">' +
        (rank.name[lang] || rank.name.en) +
        '</span><span class="chart-rank-peak">#' +
        rank.peak +
        "<span>" +
        t("dossier.peak") +
        "</span></span>";
      rankChart.appendChild(row);
    });

    const score = stats.rating.score;
    dossierScore.innerHTML =
      '<div class="score-ring" style="--p:' +
      score +
      '"><div class="score-ring-inner">' +
      score +
      '</div></div><div class="score-meta"><strong>' +
      (stats.rating.label[lang] || stats.rating.label.en) +
      "</strong>" +
      t("dossier.scoreHint") +
      "</div>";

    dossierCopy.textContent = stats.summary[lang] || stats.summary.en;
  }

  function activeSong() {
    const fromVideos = videos().find((v) => v.songId === activeSongId);
    if (fromVideos) return fromVideos;
    const fromTracks = tracks().find((t) => t.qqSongId === activeSongId);
    if (fromTracks) {
      return {
        songId: fromTracks.qqSongId,
        songMid: fromTracks.qqSongMid,
        label: fromTracks.title,
      };
    }
    return videos()[0] || null;
  }

  function qqEmbedUrl(song) {
    if (!song) return "";
    return (
      "https://i.y.qq.com/n2/m/outchain/player/index.html?songid=" +
      encodeURIComponent(song.songId) +
      "&songmid=" +
      encodeURIComponent(song.songMid) +
      "&songtype=0&type=0"
    );
  }

  function qqCoverUrl(albumMid) {
    if (!albumMid) return "";
    return (
      "https://y.gtimg.cn/music/photo_new/T002R800x800M000" +
      albumMid +
      ".jpg"
    );
  }

  function updateQqCover() {
    const url = qqCoverUrl(currentAlbum.qqAlbumMid);
    qqCover.style.setProperty("--qq-cover", url ? 'url("' + url + '")' : "none");
  }

  function updateQqOpenLink() {
    const song = activeSong();
    if (!song) {
      qqOpenLink.href =
        "https://y.qq.com/n/ryqq/search?w=" +
        encodeURIComponent("NMIXX " + currentAlbum.title);
      return;
    }
    qqOpenLink.href =
      "https://y.qq.com/n/ryqq/songDetail/" + song.songMid;
  }

  function resetPlayers() {
    qqReady = false;
    stageReady = false;
    qqPlayer.src = "";
    stagePlayer.src = "";
    qqFrame.classList.remove("is-loaded");
    stageFrame.classList.remove("is-loaded");
    activeSongId = videos()[0] ? videos()[0].songId : null;
    activeStageId = stages()[0] ? stages()[0].bvid : null;
    updateQqCover();
    updateQqOpenLink();
  }

  function updateStageCaption() {
    const stage = stages().find((s) => s.bvid === activeStageId) || stages()[0];
    if (!stage) {
      stageCaption.textContent = t("stage.empty");
      return;
    }
    const label = stage.label[lang] || stage.label.en;
    stageCaption.textContent =
      currentAlbum.title +
      " · " +
      stage.show +
      " · " +
      label +
      (stage.date ? " · " + stage.date : "");
  }

  function syncStagePicks() {
    stagePicks.querySelectorAll(".stage-pick").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.id === activeStageId);
    });
  }

  function buildStagePicks() {
    stagePicks.innerHTML = "";
    stages().forEach((stage) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-pick";
      btn.dataset.id = stage.bvid;
      btn.setAttribute("role", "tab");
      btn.innerHTML =
        "<span>" +
        stage.show +
        "</span><small>" +
        (stage.label[lang] || stage.label.en) +
        "</small>";
      btn.addEventListener("click", () => {
        activeStageId = stage.bvid;
        syncStagePicks();
        updateStageCaption();
        loadStage(stageReady);
      });
      stagePicks.appendChild(btn);
    });
    syncStagePicks();
    updateStageCaption();
  }

  function loadStage(autoplay) {
    if (!activeStageId) {
      stagePlayer.src = "";
      stageFrame.classList.remove("is-loaded");
      stageReady = false;
      syncStagePicks();
      return;
    }
    const params = new URLSearchParams({
      isOutside: "true",
      bvid: activeStageId,
      high_quality: "1",
      danmaku: "0",
      as_wide: "1",
      autoplay: autoplay ? "1" : "0",
    });
    stagePlayer.src =
      "https://player.bilibili.com/player.html?" + params.toString();
    stageFrame.classList.add("is-loaded");
    stageReady = true;
    syncStagePicks();
  }

  function buildAlbumMenu() {
    albumMenu.innerHTML = "";
    const sorted = ALBUMS.slice().sort((a, b) => a.date.localeCompare(b.date));
    const albums = sorted.filter((a) => a.kind !== "single");
    const singles = sorted.filter((a) => a.kind === "single");

    function appendGroup(labelKey, list) {
      if (!list.length) return;
      const label = document.createElement("div");
      label.className = "album-menu-group";
      label.textContent = t(labelKey);
      albumMenu.appendChild(label);
      list.forEach((album) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "album-option";
        btn.setAttribute("role", "option");
        btn.dataset.id = album.id;
        btn.classList.toggle("is-active", album.id === currentAlbum.id);
        btn.style.setProperty("--opt-a", album.theme["--ice"]);
        btn.style.setProperty("--opt-b", album.theme["--ember"]);
        btn.innerHTML =
          '<span class="swatch" aria-hidden="true"></span><span>' +
          '<span class="opt-short">' +
          album.short +
          '</span><span class="opt-title">' +
          album.title +
          '</span><span class="opt-date">' +
          album.date +
          "</span></span>";
        btn.addEventListener("click", () => selectAlbum(album.id, true));
        albumMenu.appendChild(btn);
      });
    }

    appendGroup("album.groupAlbums", albums);
    appendGroup("album.groupSingles", singles);
  }

  function setAlbumMenuOpen(open) {
    albumMenu.hidden = !open;
    albumSwitchBtn.setAttribute("aria-expanded", String(open));
  }

  function selectAlbum(id, scrollToAlbum) {
    const album = ALBUMS.find((a) => a.id === id);
    if (!album) return;

    const changed = !currentAlbum || currentAlbum.id !== album.id;

    function commitAlbum() {
      currentAlbum = album;
      photoEraOverride = null;
      localStorage.setItem(ALBUM_KEY, album.id);
      applyTheme(album);
      applyAlbumCopy();
      resetPlayers();
      buildAlbumMenu();
      buildVideoPicks();
      buildStagePicks();
      buildTracklist();
      observeTracks();
      loadStage(false);
      refreshMemberPhotos();
      if (scrollToAlbum) {
        const albumSection = document.getElementById("album");
        if (albumSection) {
          albumSection.scrollIntoView({ behavior: "auto", block: "start" });
        }
        if (history.replaceState) {
          history.replaceState(null, "", "#album");
        }
      }
    }

    setAlbumMenuOpen(false);

    if (!changed) {
      if (scrollToAlbum) {
        if (typeof window.nmixxSailTo === "function") {
          window.nmixxSailTo("#album");
        } else {
          document.getElementById("album").scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
      return;
    }

    if (typeof window.nmixxAlbumSwitch === "function") {
      window.nmixxAlbumSwitch(album, {
        lang: lang,
        members: MEMBERS,
        commit: commitAlbum,
      });
      return;
    }

    commitAlbum();
    if (scrollToAlbum && typeof window.nmixxSailTo === "function") {
      window.nmixxSailTo("#album");
    }
  }

  function refreshMemberPhotos() {
    rail.querySelectorAll(".member-tile").forEach(function (btn) {
      const member = MEMBERS.find((m) => m.id === btn.dataset.id);
      if (!member) return;
      const img = btn.querySelector(".tile-photo");
      if (!img) return;
      const next = photoForMember(member);
      if (img.getAttribute("src") === next) return;
      btn.classList.remove("has-photo");
      img.onload = function () {
        btn.classList.add("has-photo");
      };
      img.onerror = function () {
        btn.classList.remove("has-photo");
      };
      img.alt = member.name + " · " + creditForActiveEra();
      img.src = next;
    });
    if (activeId) {
      const member = MEMBERS.find((m) => m.id === activeId);
      if (member) fillPanel(member);
    }
  }

  function albumShortFor(albumId) {
    const album = ALBUMS.find((a) => a.id === albumId);
    return album ? album.short : albumId;
  }

  function renderVoyagePanel(stop) {
    if (!voyagePanel) return;
    if (!stop) {
      voyagePanel.innerHTML =
        '<p class="voyage-panel-placeholder">' + t("voyage.pickStop") + "</p>";
      return;
    }
    const name = stop.name[lang] || stop.name.en;
    const caption = stop.caption
      ? stop.caption[lang] || stop.caption.en
      : "";
    const songsHtml = stop.songs
      .map((song) => {
        return (
          '<button type="button" class="voyage-song" data-album-id="' +
          song.albumId +
          '">' +
          song.title +
          "<small>" +
          albumShortFor(song.albumId) +
          "</small></button>"
        );
      })
      .join("");
    const artHtml = stop.image
      ? '<figure class="voyage-art">' +
        '<img src="' +
        stop.image +
        '" alt="' +
        name +
        '" loading="lazy" />' +
        (caption
          ? '<figcaption class="voyage-art-caption">' + caption + "</figcaption>"
          : "") +
        "</figure>"
      : "";
    voyagePanel.innerHTML =
      artHtml +
      '<p class="voyage-panel-key">' +
      stop.key +
      "</p><h3>" +
      name +
      '</h3><p class="voyage-panel-style">' +
      (stop.style[lang] || stop.style.en) +
      '</p><p class="voyage-panel-blurb">' +
      (stop.blurb[lang] || stop.blurb.en) +
      '</p><p class="voyage-songs-label">' +
      t("voyage.songsLabel") +
      '</p><div class="voyage-songs">' +
      songsHtml +
      "</div>";
    voyagePanel.querySelectorAll(".voyage-song").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectAlbum(btn.dataset.albumId, true);
      });
    });
  }

  function renderVoyageMap() {
    if (!voyageRoute || typeof VOYAGE_STOPS === "undefined") return;
    voyageRoute.innerHTML = "";
    VOYAGE_STOPS.forEach((stop) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "voyage-node";
      btn.dataset.stopId = stop.id;
      btn.classList.toggle("is-active", stop.id === activeVoyageStop);
      btn.setAttribute("aria-pressed", String(stop.id === activeVoyageStop));
      const thumb = stop.image
        ? '<span class="voyage-node-thumb" aria-hidden="true" style="background-image:url(\'' +
          stop.image +
          "')\"></span>"
        : "";
      btn.innerHTML =
        '<span class="voyage-node-dot" aria-hidden="true"></span>' +
        '<span class="voyage-node-body">' +
        thumb +
        '<span class="voyage-node-copy"><span class="voyage-node-key">' +
        stop.key +
        '</span><span class="voyage-node-name">' +
        (stop.name[lang] || stop.name.en) +
        '</span><span class="voyage-node-style">' +
        (stop.style[lang] || stop.style.en) +
        "</span></span></span>";
      btn.addEventListener("click", () => {
        activeVoyageStop = stop.id;
        voyageRoute.querySelectorAll(".voyage-node").forEach((node) => {
          const on = node.dataset.stopId === stop.id;
          node.classList.toggle("is-active", on);
          node.setAttribute("aria-pressed", String(on));
        });
        renderVoyagePanel(stop);
      });
      li.appendChild(btn);
      voyageRoute.appendChild(li);
    });
    const active =
      VOYAGE_STOPS.find((s) => s.id === activeVoyageStop) || null;
    renderVoyagePanel(active);
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });
    langToggle.textContent = lang === "zh" ? "EN" : "中文";
    applyAlbumCopy();
  }

  function visibleMembers() {
    return MEMBERS.filter((m) => {
      const tagOk = filter === "all" || m.tags.includes(filter);
      if (!tagOk) return false;
      if (!query) return true;
      const hay = [
        m.name,
        m.nameKo,
        m.nameZh,
        m.birthName,
        m.mbti,
        m.positions.join(" "),
        m.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });
  }

  function renderRail() {
    const visible = new Set(visibleMembers().map((m) => m.id));
    rail.querySelectorAll(".member-tile").forEach((btn) => {
      const id = btn.dataset.id;
      btn.classList.toggle("is-hidden", !visible.has(id));
      btn.classList.toggle("is-active", id === activeId);
    });
  }

  function buildRail() {
    rail.innerHTML = "";
    MEMBERS.forEach((m, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "member-tile";
      btn.dataset.id = m.id;
      btn.setAttribute("role", "listitem");
      btn.style.setProperty("--member-color", m.color);
      btn.style.animation =
        "riseIn 0.7s var(--ease) " + 0.05 * index + "s both";
      const photo = photoForMember(m);
      btn.innerHTML =
        '<span class="tile-swatch" aria-hidden="true"></span>' +
        '<img class="tile-photo" src="' +
        photo +
        '" alt="' +
        m.name +
        " · " +
        creditForActiveEra() +
        '" loading="lazy" />' +
        '<span class="tile-initial" aria-hidden="true">' +
        m.name.charAt(0) +
        "</span>" +
        '<span class="tile-meta"><span class="tile-name">' +
        m.name +
        '</span><span class="tile-role">' +
        m.positions[0] +
        "</span></span>";
      const img = btn.querySelector(".tile-photo");
      img.addEventListener("load", () => btn.classList.add("has-photo"));
      img.addEventListener("error", () => {
        img.remove();
        btn.classList.remove("has-photo");
      });
      if (img.complete && img.naturalWidth) btn.classList.add("has-photo");
      btn.addEventListener("click", () => openMember(m.id));
      rail.appendChild(btn);
    });
    renderRail();
  }

  function metaLabel(key) {
    return I18N[lang].meta[key];
  }

  function renderPanelEras(member) {
    if (!panelEras) return;
    const eras = availablePhotoEras(member.id);
    const active = activePhotoEra();
    panelEras.innerHTML = eras
      .map(function (era) {
        const label = t("members.era." + era) || era;
        return (
          '<button type="button" class="panel-era' +
          (era === active ? " is-active" : "") +
          '" data-era="' +
          era +
          '">' +
          label +
          "</button>"
        );
      })
      .join("");
    panelEras.querySelectorAll(".panel-era").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        photoEraOverride = btn.dataset.era;
        refreshMemberPhotos();
      });
    });
  }

  function fillPanel(member) {
    panelPortrait.style.setProperty("--member-color", member.color);
    panelInitial.textContent = member.name.charAt(0);
    const credit = creditForActiveEra();
    panelPhoto.alt = member.name + " — " + credit;
    panelPhoto.hidden = true;
    panelPortrait.classList.remove("has-photo");
    panelPhoto.onload = () => {
      panelPhoto.hidden = false;
      panelPortrait.classList.add("has-photo");
    };
    panelPhoto.onerror = () => {
      panelPhoto.hidden = true;
      panelPortrait.classList.remove("has-photo");
    };
    panelPhoto.src = photoForMember(member);
    if (panelPhoto.complete && panelPhoto.naturalWidth) {
      panelPhoto.hidden = false;
      panelPortrait.classList.add("has-photo");
    }
    panelPhotoCredit.textContent = credit;
    renderPanelEras(member);
    panelKicker.textContent =
      "NMIXX · " +
      String(MEMBERS.findIndex((m) => m.id === member.id) + 1).padStart(2, "0");
    panelName.textContent = member.name;
    panelNameKo.textContent =
      lang === "zh"
        ? member.nameZh + " · " + member.nameKo
        : member.nameKo;
    panelPositions.textContent = member.positions.join(" · ");

    const rows = [
      ["birthName", member.birthName],
      ["birthday", member.birthday],
      ["height", member.height],
      ["blood", member.bloodType],
      ["mbti", member.mbti],
      ["nationality", member.nationality[lang] || member.nationality.en],
      ["color", member.colorName[lang] || member.colorName.en],
      ["animal", member.animal[lang] || member.animal.en],
    ];

    panelMeta.innerHTML = rows
      .map(function (pair) {
        return (
          "<div><dt>" +
          metaLabel(pair[0]) +
          "</dt><dd>" +
          pair[1] +
          "</dd></div>"
        );
      })
      .join("");

    panelBio.textContent = member.bio[lang] || member.bio.en;
    const facts = member.facts[lang] || member.facts.en;
    panelFacts.innerHTML = facts.map((f) => "<li>" + f + "</li>").join("");
    renderMemes(member);
    updateFavButton(member.id);
  }

  function bilibiliEmbedUrl(bvid) {
    const params = new URLSearchParams({
      isOutside: "true",
      bvid: bvid,
      high_quality: "1",
      danmaku: "0",
      as_wide: "1",
      autoplay: "0",
    });
    return "https://player.bilibili.com/player.html?" + params.toString();
  }

  function renderMemes(member) {
    if (!panelMemes) return;
    const memes = (member.memes && (member.memes[lang] || member.memes.en)) || [];
    if (!memes.length) {
      panelMemes.innerHTML =
        '<li><span class="meme-note">' + t("members.memesEmpty") + "</span></li>";
      return;
    }
    panelMemes.innerHTML = memes
      .map(function (m) {
        const bvid = m.bvid || "";
        const videoBlock = bvid
          ? '<button type="button" class="meme-play" data-bvid="' +
            bvid +
            '">' +
            t("members.memePlay") +
            "</button>" +
            '<div class="meme-frame" hidden>' +
            '<iframe title="' +
            m.title +
            '" allowfullscreen allow="encrypted-media; fullscreen" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src=""></iframe>' +
            "</div>" +
            '<a class="meme-open" href="https://www.bilibili.com/video/' +
            bvid +
            '/" target="_blank" rel="noopener">' +
            t("members.memeOpen") +
            "</a>"
          : "";
        return (
          "<li><strong>" +
          m.title +
          '</strong><span class="meme-note">' +
          m.note +
          "</span>" +
          videoBlock +
          "</li>"
        );
      })
      .join("");

    panelMemes.querySelectorAll(".meme-play").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const frame = btn.nextElementSibling;
        if (!frame || !frame.classList.contains("meme-frame")) return;
        const iframe = frame.querySelector("iframe");
        if (!iframe) return;
        iframe.src = bilibiliEmbedUrl(btn.dataset.bvid);
        frame.hidden = false;
        btn.hidden = true;
      });
    });
  }

  function updateFavButton(id) {
    const isFav = favorites.includes(id);
    favBtnLabel.setAttribute(
      "data-i18n",
      isFav ? "members.favRemove" : "members.favAdd"
    );
    favBtnLabel.textContent = t(isFav ? "members.favRemove" : "members.favAdd");
    favBtn.classList.toggle("is-fav", isFav);
  }

  function openMember(id) {
    const member = MEMBERS.find((m) => m.id === id);
    if (!member) return;
    activeId = id;
    fillPanel(member);
    panel.hidden = false;
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      const body = panel.querySelector(".panel-body");
      if (body) body.scrollTop = 0;
    });
    document.body.classList.add("panel-open");
    renderRail();
    panelClose.focus();
  }

  function closePanel() {
    panel.classList.remove("is-open");
    document.body.classList.remove("panel-open");
    activeId = null;
    renderRail();
    window.setTimeout(() => {
      if (!panel.classList.contains("is-open")) panel.hidden = true;
    }, 480);
  }

  function stepMember(delta) {
    const list = visibleMembers();
    if (!list.length) return;
    let idx = list.findIndex((m) => m.id === activeId);
    if (idx < 0) idx = 0;
    else idx = (idx + delta + list.length) % list.length;
    openMember(list[idx].id);
  }

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter((x) => x !== id);
    } else {
      favorites = favorites.concat([id]);
    }
    saveFavorites();
    updateFavButton(id);
    renderFavorites();
  }

  function renderFavorites() {
    favList.innerHTML = "";
    favorites.forEach((id) => {
      const m = MEMBERS.find((x) => x.id === id);
      if (!m) return;
      const chip = document.createElement("div");
      chip.className = "fav-chip";
      chip.style.setProperty("--member-color", m.color);
      chip.innerHTML =
        '<span class="dot" aria-hidden="true"></span>' +
        '<button type="button" class="open">' +
        m.name +
        "</button>" +
        '<button type="button" class="remove" aria-label="remove">×</button>';
      chip.querySelector(".open").addEventListener("click", () => {
        const go = function () {
          openMember(m.id);
        };
        if (typeof window.nmixxSailTo === "function") {
          window.nmixxSailTo("#members").then(go);
        } else {
          document
            .getElementById("members")
            .scrollIntoView({ behavior: "smooth" });
          go();
        }
      });
      chip.querySelector(".remove").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(m.id);
      });
      favList.appendChild(chip);
    });
    favEmpty.classList.toggle("is-hidden", favorites.length > 0);
  }

  function buildTracklist() {
    tracklist.innerHTML = "";
    tracks().forEach((track, i) => {
      const li = document.createElement("li");
      const playable = Boolean(track.qqSongId);
      if (playable) li.classList.add("is-playable");
      if (track.qqSongId === activeSongId && qqReady) {
        li.classList.add("is-playing");
      }
      li.innerHTML =
        '<span class="track-title' +
        (track.titleTrack ? " is-title" : "") +
        '">' +
        track.title +
        '</span><span class="track-len">' +
        track.length +
        '</span><span class="track-play">' +
        t("album.play") +
        "</span>";
      li.style.transitionDelay = i * 40 + "ms";
      if (playable) {
        li.setAttribute("role", "button");
        li.tabIndex = 0;
        li.addEventListener("click", () => playQqSong(track.qqSongId));
        li.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            playQqSong(track.qqSongId);
          }
        });
      }
      tracklist.appendChild(li);
    });
  }

  function markPlayingTrack() {
    tracklist.querySelectorAll("li").forEach((li, i) => {
      const track = tracks()[i];
      li.classList.toggle(
        "is-playing",
        Boolean(track && track.qqSongId === activeSongId && qqReady)
      );
    });
  }

  function loadQq() {
    const song = activeSong();
    if (!song) return;
    qqPlayer.src = qqEmbedUrl(song);
    qqFrame.classList.add("is-loaded");
    qqReady = true;
    updateQqOpenLink();
    markPlayingTrack();
    syncVideoPicks();
  }

  function playQqSong(songId) {
    activeSongId = songId;
    const play = function () {
      loadQq();
    };
    if (typeof window.nmixxSailTo === "function") {
      window.nmixxSailTo("#album").then(play);
    } else {
      document.getElementById("album").scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      play();
    }
  }

  function syncVideoPicks() {
    videoPicks.querySelectorAll(".video-pick").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.id === activeSongId);
    });
  }

  function buildVideoPicks() {
    videoPicks.innerHTML = "";
    videos().forEach((video) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "video-pick";
      btn.dataset.id = video.songId;
      btn.innerHTML =
        "<span>" +
        video.label +
        "</span><small>" +
        (video.title[lang] || video.title.en) +
        "</small>";
      btn.addEventListener("click", () => playQqSong(video.songId));
      videoPicks.appendChild(btn);
    });
    syncVideoPicks();
  }

  function observeTracks() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    tracklist.querySelectorAll("li").forEach((li) => io.observe(li));
  }

  panelClose.addEventListener("click", closePanel);
  prevBtn.addEventListener("click", () => stepMember(-1));
  nextBtn.addEventListener("click", () => stepMember(1));
  favBtn.addEventListener("click", () => {
    if (activeId) toggleFavorite(activeId);
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    renderRail();
  });

  document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter;
      document.querySelectorAll(".chip[data-filter]").forEach((c) => {
        c.classList.toggle("is-active", c === chip);
      });
      renderRail();
    });
  });

  langToggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    localStorage.setItem(LANG_KEY, lang);
    applyI18n();
    if (activeId) fillPanel(MEMBERS.find((m) => m.id === activeId));
    renderFavorites();
    buildVideoPicks();
    buildStagePicks();
    buildTracklist();
    observeTracks();
    markPlayingTrack();
    buildAlbumMenu();
    renderVoyageMap();
  });

  albumSwitchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setAlbumMenuOpen(albumMenu.hidden);
  });

  document.addEventListener("click", (e) => {
    if (!albumMenu.hidden && !e.target.closest(".album-switch")) {
      setAlbumMenuOpen(false);
    }
  });

  qqLoadBtn.addEventListener("click", loadQq);
  stageLoadBtn.addEventListener("click", () => loadStage(true));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!albumMenu.hidden) {
        setAlbumMenuOpen(false);
        return;
      }
      if (panel.classList.contains("is-open")) closePanel();
    }
    if (!panel.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") stepMember(-1);
    if (e.key === "ArrowRight") stepMember(1);
  });

  panel.addEventListener("click", (e) => {
    if (e.target === panel) closePanel();
  });

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    },
    { passive: true }
  );

  applyTheme(currentAlbum);
  applyI18n();
  buildAlbumMenu();
  buildRail();
  buildVideoPicks();
  buildStagePicks();
  buildTracklist();
  observeTracks();
  renderFavorites();
  renderAlbumDossier();
  renderVoyageMap();
  loadStage(false);
})();
