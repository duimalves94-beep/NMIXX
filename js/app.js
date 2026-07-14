(() => {
  const STORAGE_KEY = "nmixx-favorites";
  const LANG_KEY = "nmixx-lang";
  const ALBUM_KEY = "nmixx-album";

  const rail = document.getElementById("memberRail");
  const panel = document.getElementById("memberPanel");
  const panelBackdrop = document.getElementById("panelBackdrop");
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
  const panelStages = document.getElementById("panelStages");
  const panelGallery = document.getElementById("panelGallery");
  const galleryLightbox = document.getElementById("galleryLightbox");
  const galleryLightboxImg = document.getElementById("galleryLightboxImg");
  const galleryLightboxCap = document.getElementById("galleryLightboxCap");
  const galleryLightboxClose = document.getElementById("galleryLightboxClose");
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
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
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
  const voyageMap = document.getElementById("voyageMap");
  const voyagePanel = document.getElementById("voyagePanel");
  const voyageRoute = voyageMap;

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
        if (stage.bvid === activeStageId && stageReady) {
          syncStagePicks();
          updateStageCaption();
          return;
        }
        activeStageId = stage.bvid;
        syncStagePicks();
        updateStageCaption();
        // Only hot-swap once the player has been loaded for this album
        if (stageReady) {
          loadStage(true);
        }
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
    const next =
      "https://player.bilibili.com/player.html?" +
      new URLSearchParams({
        isOutside: "true",
        bvid: activeStageId,
        high_quality: "1",
        danmaku: "0",
        as_wide: "1",
        autoplay: autoplay ? "1" : "0",
      }).toString();
    // Avoid tearing down the frame if we're already showing this video
    if (stageReady && stagePlayer.src.indexOf("bvid=" + activeStageId) !== -1) {
      stageFrame.classList.add("is-loaded");
      syncStagePicks();
      return;
    }
    stagePlayer.src = next;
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

  function setNavOpen(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? t("nav.close") : t("nav.open"));
    document.body.classList.toggle("nav-open", open);
  }

  function selectAlbum(id, scrollToAlbum, opts) {
    opts = opts || {};
    const album = ALBUMS.find((a) => a.id === id);
    if (!album) return;

    const changed = !currentAlbum || currentAlbum.id !== album.id;
    const instant = !!opts.instant;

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
      // Keep players unloaded until user taps 加载；song switches after that hot-swap
      updateStageCaption();
      refreshMemberPhotos();
      renderAlbumDossier();
      if (scrollToAlbum) {
        const albumSection = document.getElementById("album");
        if (albumSection) {
          albumSection.scrollIntoView({
            behavior: instant ? "auto" : "auto",
            block: "start",
          });
        }
        if (history.replaceState) {
          history.replaceState(null, "", "#album");
        }
      }
    }

    setAlbumMenuOpen(false);

    if (!changed) {
      if (scrollToAlbum) {
        if (!instant && typeof window.nmixxSailTo === "function") {
          window.nmixxSailTo("#album");
        } else {
          const albumSection = document.getElementById("album");
          if (albumSection) {
            albumSection.scrollIntoView({ behavior: "auto", block: "start" });
          }
          if (history.replaceState) {
            history.replaceState(null, "", "#album");
          }
        }
      }
      return;
    }

    if (!instant && typeof window.nmixxAlbumSwitch === "function") {
      window.nmixxAlbumSwitch(album, {
        lang: lang,
        members: MEMBERS,
        commit: commitAlbum,
      });
      return;
    }

    commitAlbum();
    if (scrollToAlbum && !instant && typeof window.nmixxSailTo === "function") {
      window.nmixxSailTo("#album");
    }
  }

  window.nmixxSelectAlbum = selectAlbum;

  function refreshMemberPhotos() {
    rail.querySelectorAll(".member-tile").forEach(function (btn) {
      const member = MEMBERS.find((m) => m.id === btn.dataset.id);
      if (!member) return;
      let img = btn.querySelector(".tile-photo");
      if (!img) {
        img = document.createElement("img");
        img.className = "tile-photo";
        img.loading = "lazy";
        const swatch = btn.querySelector(".tile-swatch");
        if (swatch && swatch.nextSibling) {
          btn.insertBefore(img, swatch.nextSibling);
        } else {
          btn.appendChild(img);
        }
      }
      const next = photoForMember(member);
      btn.classList.remove("has-photo");
      img.alt = member.name + " · " + creditForActiveEra();
      if (typeof setAssetSrc === "function") {
        setAssetSrc(
          img,
          next,
          function () {
            btn.classList.add("has-photo");
          },
          function () {
            btn.classList.remove("has-photo");
          }
        );
      } else {
        img.onload = function () {
          btn.classList.add("has-photo");
        };
        img.onerror = function () {
          btn.classList.remove("has-photo");
        };
        img.src = next;
      }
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

  function memberNameById(id) {
    const m = MEMBERS.find((x) => x.id === id);
    if (!m) return id;
    return lang === "zh" ? m.nameZh || m.name : m.name;
  }

  function voyageText(dict, fallback) {
    if (!dict) return fallback || "";
    if (typeof dict === "string") return dict;
    return dict[lang] || dict.en || fallback || "";
  }

  function renderVoyagePanel(stop) {
    if (!voyagePanel) return;
    voyagePanel.classList.toggle("is-open", !!stop);
    if (!stop) {
      voyagePanel.innerHTML =
        '<p class="voyage-panel-placeholder">' + t("voyage.pickStop") + "</p>";
      return;
    }
    const name = voyageText(stop.name, stop.id);
    const caption = voyageText(stop.caption);
    const concept =
      voyageText(stop.concept) || voyageText(stop.blurb) || "";
    const songs = Array.isArray(stop.songs) ? stop.songs : [];
    const albumId =
      stop.albumId || (songs[0] && songs[0].albumId) || "";
    const songsHtml = songs
      .map(function (song) {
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

    const focals = Array.isArray(stop.focalMembers) ? stop.focalMembers : [];
    const focalHtml = focals.length
      ? '<p class="voyage-focal-label">' +
        t("voyage.focalLabel") +
        '</p><div class="voyage-focal-rail" role="list">' +
        focals
          .map(function (f) {
            const mid = typeof f === "string" ? f : f.id;
            const role = voyageText(f && f.role);
            const src =
              typeof memberPhotoPath === "function"
                ? memberPhotoPath(mid, albumId)
                : "assets/members/" + mid + ".jpg";
            const url = typeof assetUrl === "function" ? assetUrl(src) : src;
            return (
              '<figure class="voyage-focal-card" role="listitem">' +
              '<img src="' +
              url +
              '" alt="' +
              memberNameById(mid) +
              '" loading="lazy" decoding="async" />' +
              "<figcaption><strong>" +
              memberNameById(mid) +
              "</strong>" +
              (role ? "<span>" + role + "</span>" : "") +
              "</figcaption></figure>"
            );
          })
          .join("") +
        "</div>"
      : "";

    const artHtml = stop.image
      ? '<figure class="voyage-art">' +
        '<img src="' +
        (typeof assetUrl === "function" ? assetUrl(stop.image) : stop.image) +
        '" alt="' +
        name +
        '" loading="lazy" decoding="async" />' +
        (caption
          ? '<figcaption class="voyage-art-caption">' + caption + "</figcaption>"
          : "") +
        "</figure>"
      : "";

    voyagePanel.innerHTML =
      '<div class="voyage-drawer-scroll">' +
      artHtml +
      '<p class="voyage-panel-key">' +
      (stop.key || "") +
      "</p><h3>" +
      name +
      "</h3>" +
      '<p class="voyage-section-label">' +
      t("voyage.styleLabel") +
      '</p><p class="voyage-panel-style">' +
      voyageText(stop.style) +
      "</p>" +
      '<p class="voyage-section-label">' +
      t("voyage.conceptLabel") +
      '</p><p class="voyage-panel-blurb">' +
      concept +
      "</p>" +
      focalHtml +
      '<p class="voyage-songs-label">' +
      t("voyage.songsLabel") +
      '</p><div class="voyage-songs">' +
      songsHtml +
      "</div>" +
      (albumId
        ? '<button type="button" class="btn btn-primary voyage-open-album" data-album-id="' +
          albumId +
          '">' +
          t("voyage.openAlbum") +
          "</button>"
        : "") +
      "</div>";

    voyagePanel.querySelectorAll(".voyage-song, .voyage-open-album").forEach(
      function (btn) {
        btn.addEventListener("click", function () {
          selectAlbum(btn.dataset.albumId, true);
        });
      }
    );
  }

  function voyageRoutePolyline(stops) {
    return stops
      .map(function (s, i) {
        const x = s.coords && s.coords.x != null ? s.coords.x : 50;
        const y = s.coords && s.coords.y != null ? s.coords.y : 40;
        return (i === 0 ? "M " : "L ") + x + " " + y;
      })
      .join(" ");
  }

  function voyageStops() {
    const list = window.VOYAGE_STOPS;
    return Array.isArray(list) ? list : [];
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, attrs[key]);
      });
    }
    return el;
  }

  function buildVoyageEarth(pathD) {
    const svg = svgEl("svg", {
      class: "voyage-earth",
      viewBox: "0 0 100 70",
      preserveAspectRatio: "xMidYMid slice",
      "aria-hidden": "true",
    });

    const defs = svgEl("defs");

    const oceanGrad = svgEl("linearGradient", {
      id: "voyageOceanGrad",
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
    });
    oceanGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#0b2740" })
    );
    oceanGrad.appendChild(
      svgEl("stop", { offset: "42%", "stop-color": "#124a6a" })
    );
    oceanGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#07182a" })
    );
    defs.appendChild(oceanGrad);

    const landGrad = svgEl("linearGradient", {
      id: "voyageLandGrad",
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%",
    });
    landGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#6f9b6a" })
    );
    landGrad.appendChild(
      svgEl("stop", { offset: "45%", "stop-color": "#4d7a58" })
    );
    landGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#3a5f4a" })
    );
    defs.appendChild(landGrad);

    const desertGrad = svgEl("linearGradient", {
      id: "voyageDesertGrad",
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
    });
    desertGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#c4b07a" })
    );
    desertGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#9a8458" })
    );
    defs.appendChild(desertGrad);

    const iceGrad = svgEl("linearGradient", {
      id: "voyageIceGrad",
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%",
    });
    iceGrad.appendChild(
      svgEl("stop", { offset: "0%", "stop-color": "#e8f2f8" })
    );
    iceGrad.appendChild(
      svgEl("stop", { offset: "100%", "stop-color": "#b8d0e0" })
    );
    defs.appendChild(iceGrad);

    const atmos = svgEl("radialGradient", {
      id: "voyageAtmos",
      cx: "50%",
      cy: "42%",
      r: "62%",
    });
    atmos.appendChild(
      svgEl("stop", {
        offset: "0%",
        "stop-color": "#7ec8e8",
        "stop-opacity": "0.18",
      })
    );
    atmos.appendChild(
      svgEl("stop", {
        offset: "55%",
        "stop-color": "#1a5070",
        "stop-opacity": "0.08",
      })
    );
    atmos.appendChild(
      svgEl("stop", {
        offset: "100%",
        "stop-color": "#020810",
        "stop-opacity": "0.55",
      })
    );
    defs.appendChild(atmos);

    const routeGlow = svgEl("filter", {
      id: "voyageRouteGlow",
      x: "-20%",
      y: "-20%",
      width: "140%",
      height: "140%",
    });
    routeGlow.appendChild(
      svgEl("feGaussianBlur", { stdDeviation: "0.45", result: "blur" })
    );
    const merge = svgEl("feMerge");
    merge.appendChild(svgEl("feMergeNode", { in: "blur" }));
    merge.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    routeGlow.appendChild(merge);
    defs.appendChild(routeGlow);

    const wavePattern = svgEl("pattern", {
      id: "voyageWaves",
      width: "8",
      height: "4",
      patternUnits: "userSpaceOnUse",
    });
    wavePattern.appendChild(
      svgEl("path", {
        d: "M0 2 Q2 0 4 2 T8 2",
        fill: "none",
        stroke: "rgba(160,220,255,0.07)",
        "stroke-width": "0.25",
      })
    );
    defs.appendChild(wavePattern);

    svg.appendChild(defs);

    svg.appendChild(
      svgEl("rect", {
        class: "voyage-ocean",
        x: "0",
        y: "0",
        width: "100",
        height: "70",
        fill: "url(#voyageOceanGrad)",
      })
    );
    svg.appendChild(
      svgEl("rect", {
        x: "0",
        y: "0",
        width: "100",
        height: "70",
        fill: "url(#voyageWaves)",
        opacity: "0.9",
      })
    );

    // Depth bands
    svg.appendChild(
      svgEl("ellipse", {
        class: "voyage-depth",
        cx: "28",
        cy: "48",
        rx: "18",
        ry: "10",
        fill: "#0a2a40",
        opacity: "0.35",
      })
    );
    svg.appendChild(
      svgEl("ellipse", {
        class: "voyage-depth",
        cx: "72",
        cy: "38",
        rx: "22",
        ry: "12",
        fill: "#0a2a40",
        opacity: "0.28",
      })
    );

    // Graticule
    const grid = svgEl("g", { class: "voyage-graticule", "aria-hidden": "true" });
    for (let i = 1; i < 10; i++) {
      const x = i * 10;
      grid.appendChild(
        svgEl("line", {
          x1: String(x),
          y1: "0",
          x2: String(x),
          y2: "70",
          stroke: "rgba(180,220,255,0.08)",
          "stroke-width": "0.12",
        })
      );
    }
    for (let j = 1; j < 7; j++) {
      const y = j * 10;
      grid.appendChild(
        svgEl("line", {
          x1: "0",
          y1: String(y),
          x2: "100",
          y2: String(y),
          stroke: "rgba(180,220,255,0.08)",
          "stroke-width": "0.12",
        })
      );
    }
    svg.appendChild(grid);

    // Continents — stylized but recognizable equirectangular silhouettes
    const continents = [
      {
        // North America
        d: "M8 12 C12 8 16 7 20 9 C24 8 28 10 29 14 C30 18 27 22 24 24 C22 28 18 30 14 28 C10 30 7 26 6 22 C5 18 6 14 8 12 Z M12 28 C14 30 15 34 13 36 C11 35 10 32 12 28 Z",
        kind: "land",
      },
      {
        // Greenland
        d: "M28 6 C31 4 34 5 35 8 C34 11 31 12 28 11 C26 9 26 7 28 6 Z",
        kind: "ice",
      },
      {
        // South America
        d: "M22 36 C26 34 29 36 30 40 C31 46 28 52 25 56 C22 58 20 54 19 48 C18 42 19 38 22 36 Z",
        kind: "land",
      },
      {
        // Europe
        d: "M46 14 C50 12 54 13 56 16 C55 19 52 20 49 19 C47 21 45 19 46 16 Z",
        kind: "land",
      },
      {
        // Africa
        d: "M48 22 C54 20 58 24 59 30 C60 38 56 44 52 46 C48 45 46 40 46 34 C45 28 46 24 48 22 Z",
        kind: "desert",
      },
      {
        // Asia (main mass)
        d: "M58 10 C66 8 74 9 80 12 C86 14 90 18 91 24 C90 30 84 32 78 30 C74 34 68 34 64 30 C60 28 56 24 56 18 C56 14 56 12 58 10 Z",
        kind: "land",
      },
      {
        // India subcontinent
        d: "M72 30 C76 30 78 34 76 38 C74 39 71 36 72 30 Z",
        kind: "land",
      },
      {
        // SE Asia / Indonesia arc
        d: "M80 34 C84 33 88 36 86 39 C83 40 80 38 80 34 Z M82 40 C86 40 90 43 88 45 C85 46 81 44 82 40 Z",
        kind: "land",
      },
      {
        // Japan
        d: "M90 20 C92 19 93 21 92 23 C91 24 89 22 90 20 Z",
        kind: "land",
      },
      {
        // Australia
        d: "M84 46 C90 44 96 47 95 52 C93 56 88 56 84 54 C82 51 82 48 84 46 Z",
        kind: "desert",
      },
      {
        // Antarctica fringe
        d: "M10 64 C25 62 40 63 55 62 C70 63 85 62 95 64 L95 70 L5 70 Z",
        kind: "ice",
      },
    ];

    continents.forEach(function (c) {
      const fill =
        c.kind === "ice"
          ? "url(#voyageIceGrad)"
          : c.kind === "desert"
            ? "url(#voyageDesertGrad)"
            : "url(#voyageLandGrad)";
      svg.appendChild(
        svgEl("path", {
          class:
            "voyage-land" +
            (c.kind === "ice"
              ? " voyage-land-ice"
              : c.kind === "desert"
                ? " voyage-land-desert"
                : ""),
          d: c.d,
          fill: fill,
        })
      );
    });

    // Soft coast highlight pass
    continents.forEach(function (c) {
      if (c.kind === "ice") return;
      svg.appendChild(
        svgEl("path", {
          class: "voyage-coast",
          d: c.d,
          fill: "none",
        })
      );
    });

    // City night lights (subtle)
    const lights = svgEl("g", { class: "voyage-lights" });
    [
      [16, 18],
      [20, 20],
      [24, 22],
      [48, 16],
      [52, 18],
      [70, 18],
      [78, 22],
      [82, 20],
      [86, 22],
      [26, 44],
      [50, 28],
    ].forEach(function (pt) {
      lights.appendChild(
        svgEl("circle", {
          cx: String(pt[0]),
          cy: String(pt[1]),
          r: "0.28",
          fill: "#ffe9b0",
          opacity: "0.55",
        })
      );
    });
    svg.appendChild(lights);

    // Cloud bands
    const clouds = svgEl("g", { class: "voyage-clouds", opacity: "0.35" });
    [
      "M5 20 C12 16 22 18 30 20 C38 22 46 18 55 20",
      "M40 34 C50 30 62 32 72 30 C80 29 88 32 95 31",
      "M8 44 C18 40 28 42 38 44",
    ].forEach(function (d) {
      clouds.appendChild(
        svgEl("path", {
          d: d,
          fill: "none",
          stroke: "rgba(230,245,255,0.45)",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
        })
      );
    });
    svg.appendChild(clouds);

    // Route underglow + line
    svg.appendChild(
      svgEl("path", {
        class: "voyage-route-glow",
        fill: "none",
        d: pathD,
        filter: "url(#voyageRouteGlow)",
      })
    );
    svg.appendChild(
      svgEl("path", {
        class: "voyage-route-line",
        fill: "none",
        d: pathD,
      })
    );

    // Atmosphere vignette
    svg.appendChild(
      svgEl("rect", {
        x: "0",
        y: "0",
        width: "100",
        height: "70",
        fill: "url(#voyageAtmos)",
        "pointer-events": "none",
      })
    );

    return svg;
  }

  function activateVoyageStop(stopId) {
    const stops = voyageStops();
    const stop = stops.find(function (s) {
      return s.id === stopId;
    });
    if (!stop) return;
    activeVoyageStop = stop.id;
    if (voyageMap) {
      voyageMap.querySelectorAll(".voyage-pin").forEach(function (node) {
        const on = node.dataset.stopId === stop.id;
        node.classList.toggle("is-active", on);
        node.setAttribute("aria-pressed", String(on));
      });
    }
    const legend = document.getElementById("voyageLegend");
    if (legend) {
      legend.querySelectorAll(".voyage-legend-btn").forEach(function (node) {
        const on = node.dataset.stopId === stop.id;
        node.classList.toggle("is-active", on);
        node.setAttribute("aria-pressed", String(on));
      });
    }
    try {
      renderVoyagePanel(stop);
    } catch (panelErr) {
      console.error("voyage panel failed", panelErr);
      if (voyagePanel) {
        voyagePanel.classList.add("is-open");
        voyagePanel.innerHTML =
          '<p class="voyage-panel-placeholder">' +
          voyageText(stop.name, stop.id) +
          "<br />" +
          voyageText(stop.style) +
          "</p>";
      }
    }
  }

  function renderVoyageMap() {
    if (!voyageMap) return;
    const stops = voyageStops();
    if (!stops.length) {
      voyageMap.innerHTML =
        '<p class="voyage-map-empty">' +
        t("voyage.pickStop") +
        "（航行数据未加载）</p>";
      return;
    }

    if (!activeVoyageStop) activeVoyageStop = stops[0].id;

    const pathD = voyageRoutePolyline(stops);
    while (voyageMap.firstChild) voyageMap.removeChild(voyageMap.firstChild);

    const bg = document.createElement("div");
    bg.className = "voyage-map-bg";
    bg.setAttribute("aria-hidden", "true");
    bg.appendChild(buildVoyageEarth(pathD));
    voyageMap.appendChild(bg);

    const pinLayer = document.createElement("div");
    pinLayer.className = "voyage-map-pins";
    voyageMap.appendChild(pinLayer);

    stops.forEach(function (stop, index) {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "voyage-pin";
      pin.dataset.stopId = stop.id;
      pin.style.left =
        (stop.coords && stop.coords.x != null ? stop.coords.x : 50) + "%";
      pin.style.top =
        (stop.coords && stop.coords.y != null ? stop.coords.y : 40) + "%";
      pin.setAttribute(
        "aria-label",
        voyageText(stop.name, stop.id) + " · " + (stop.key || "")
      );
      const marker = document.createElement("span");
      marker.className = "voyage-pin-marker";
      marker.setAttribute("aria-hidden", "true");
      const pulse = document.createElement("span");
      pulse.className = "voyage-pin-pulse";
      const orb = document.createElement("span");
      orb.className = "voyage-pin-orb";
      const num = document.createElement("span");
      num.className = "voyage-pin-num";
      num.textContent = String(index + 1);
      orb.appendChild(num);
      marker.appendChild(pulse);
      marker.appendChild(orb);
      const label = document.createElement("span");
      label.className = "voyage-pin-label";
      const nameEl = document.createElement("span");
      nameEl.className = "voyage-pin-name";
      nameEl.textContent = voyageText(stop.name, stop.id);
      label.appendChild(nameEl);
      pin.appendChild(marker);
      pin.appendChild(label);
      pin.addEventListener("click", function (e) {
        e.preventDefault();
        activateVoyageStop(stop.id);
      });
      pinLayer.appendChild(pin);
    });

    let legend = document.getElementById("voyageLegend");
    const shell = voyageMap.parentNode;
    if (!legend && shell) {
      legend = document.createElement("div");
      legend.id = "voyageLegend";
      legend.className = "voyage-legend";
      shell.appendChild(legend);
    }
    if (legend) {
      while (legend.firstChild) legend.removeChild(legend.firstChild);
      stops.forEach(function (stop, index) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "voyage-legend-btn";
        btn.dataset.stopId = stop.id;
        btn.setAttribute("aria-pressed", "false");
        const idx = document.createElement("span");
        idx.className = "voyage-legend-idx";
        idx.textContent = String(index + 1).padStart(2, "0");
        const nameEl = document.createElement("span");
        nameEl.textContent = voyageText(stop.name, stop.id);
        btn.appendChild(idx);
        btn.appendChild(nameEl);
        btn.addEventListener("click", function () {
          activateVoyageStop(stop.id);
        });
        legend.appendChild(btn);
      });
    }

    activateVoyageStop(activeVoyageStop);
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
      const displayName =
        lang === "zh" ? m.nameZh || m.name : m.name;
      btn.innerHTML =
        '<span class="tile-swatch" aria-hidden="true"></span>' +
        '<img class="tile-photo" alt="' +
        displayName +
        " · " +
        creditForActiveEra() +
        '" loading="lazy" decoding="async" />' +
        '<span class="tile-initial" aria-hidden="true">' +
        (lang === "zh" && m.nameZh ? m.nameZh.charAt(0) : m.name.charAt(0)) +
        "</span>" +
        '<span class="tile-meta"><span class="tile-name">' +
        displayName +
        '</span><span class="tile-role">' +
        m.positions[0] +
        "</span></span>";
      const img = btn.querySelector(".tile-photo");
      if (typeof setAssetSrc === "function") {
        setAssetSrc(
          img,
          photo,
          function () {
            btn.classList.add("has-photo");
          },
          function () {
            btn.classList.remove("has-photo");
          }
        );
      } else {
        img.addEventListener("load", () => btn.classList.add("has-photo"));
        img.addEventListener("error", () => {
          btn.classList.remove("has-photo");
        });
        img.src = photo;
        if (img.complete && img.naturalWidth) btn.classList.add("has-photo");
      }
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
    if (typeof setAssetSrc === "function") {
      setAssetSrc(
        panelPhoto,
        photoForMember(member),
        function () {
          panelPhoto.hidden = false;
          panelPortrait.classList.add("has-photo");
        },
        function () {
          panelPhoto.hidden = true;
          panelPortrait.classList.remove("has-photo");
        }
      );
    } else {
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
    renderGallery(member);
    renderStages(member);
    renderMemes(member);
    updateFavButton(member.id);
  }

  function closeGalleryLightbox() {
    if (!galleryLightbox) return;
    galleryLightbox.hidden = true;
    if (galleryLightboxImg) galleryLightboxImg.removeAttribute("src");
  }

  function openGalleryLightbox(src, caption, name) {
    if (!galleryLightbox || !galleryLightboxImg) return;
    const url = typeof assetUrl === "function" ? assetUrl(src) : src;
    if (typeof setAssetSrc === "function") {
      setAssetSrc(galleryLightboxImg, src);
    } else {
      galleryLightboxImg.src = url;
    }
    galleryLightboxImg.alt = name + " — " + caption;
    if (galleryLightboxCap) galleryLightboxCap.textContent = caption;
    galleryLightbox.hidden = false;
  }

  function renderGallery(member) {
    if (!panelGallery) return;
    const items =
      typeof memberGalleryItems === "function"
        ? memberGalleryItems(member.id, lang)
        : [];
    if (!items.length) {
      panelGallery.innerHTML =
        '<p class="panel-gallery-empty">' + t("members.galleryEmpty") + "</p>";
      return;
    }
    panelGallery.innerHTML = items
      .map(function (item, index) {
        const url =
          typeof assetUrl === "function" ? assetUrl(item.src) : item.src;
        return (
          '<button type="button" class="panel-gallery-item" role="listitem" data-index="' +
          index +
          '" aria-label="' +
          member.name +
          " · " +
          item.short +
          '">' +
          '<img src="' +
          url +
          '" alt="" loading="lazy" decoding="async" data-asset-rel="' +
          item.src +
          '" />' +
          '<span class="panel-gallery-era">' +
          item.short +
          "</span></button>"
        );
      })
      .join("");

    panelGallery.querySelectorAll(".panel-gallery-item").forEach(function (btn) {
      const img = btn.querySelector("img");
      if (img && typeof setAssetSrc === "function") {
        setAssetSrc(img, img.dataset.assetRel || items[Number(btn.dataset.index)].src);
      }
      btn.addEventListener("click", function () {
        const item = items[Number(btn.dataset.index)];
        if (!item) return;
        openGalleryLightbox(item.src, item.label, member.name);
      });
    });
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

  function wireBiliPlayButtons(root) {
    if (!root) return;
    root.querySelectorAll(".meme-play, .stage-play").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const frame = btn.nextElementSibling;
        if (
          !frame ||
          (!frame.classList.contains("meme-frame") &&
            !frame.classList.contains("stage-frame"))
        ) {
          return;
        }
        const iframe = frame.querySelector("iframe");
        if (!iframe) return;
        iframe.src = bilibiliEmbedUrl(btn.dataset.bvid);
        frame.hidden = false;
        btn.hidden = true;
      });
    });
  }

  function renderStages(member) {
    if (!panelStages) return;
    const stages = Array.isArray(member.stages) ? member.stages : [];
    if (!stages.length) {
      panelStages.innerHTML =
        '<li><span class="meme-note">' + t("members.stagesEmpty") + "</span></li>";
      return;
    }
    panelStages.innerHTML = stages
      .map(function (s) {
        const title = s.show || "";
        const label = s.label
          ? s.label[lang] || s.label.en || ""
          : "";
        const note = s.note
          ? s.note[lang] || s.note.en || ""
          : "";
        const date = s.date || "";
        const meta = [label, date].filter(Boolean).join(" · ");
        const bvid = s.bvid || "";
        const videoBlock = bvid
          ? '<button type="button" class="stage-play meme-play" data-bvid="' +
            bvid +
            '">' +
            t("members.stagePlay") +
            "</button>" +
            '<div class="stage-frame meme-frame" hidden>' +
            '<iframe title="' +
            title +
            '" allowfullscreen allow="encrypted-media; fullscreen" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src=""></iframe>' +
            "</div>" +
            '<a class="meme-open" href="https://www.bilibili.com/video/' +
            bvid +
            '/" target="_blank" rel="noopener">' +
            t("members.stageOpen") +
            "</a>"
          : "";
        return (
          "<li><strong>" +
          title +
          "</strong>" +
          (meta ? '<span class="stage-meta">' + meta + "</span>" : "") +
          (note ? '<span class="meme-note">' + note + "</span>" : "") +
          videoBlock +
          "</li>"
        );
      })
      .join("");
    wireBiliPlayButtons(panelStages);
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
    wireBiliPlayButtons(panelMemes);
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
    if (panelBackdrop) {
      panelBackdrop.hidden = false;
      requestAnimationFrame(() => panelBackdrop.classList.add("is-open"));
    }
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      const body = panel.querySelector(".panel-body");
      if (body) body.scrollTop = 0;
    });
    document.body.classList.add("panel-open");
    setNavOpen(false);
    setAlbumMenuOpen(false);
    renderRail();
    panelClose.focus();
  }

  function closePanel() {
    closeGalleryLightbox();
    panel.classList.remove("is-open");
    if (panelBackdrop) panelBackdrop.classList.remove("is-open");
    document.body.classList.remove("panel-open");
    activeId = null;
    renderRail();
    window.setTimeout(() => {
      if (!panel.classList.contains("is-open")) {
        panel.hidden = true;
        if (panelBackdrop) panelBackdrop.hidden = true;
      }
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
    const next = qqEmbedUrl(song);
    // Same song already in the frame — keep the iframe, just sync UI
    if (
      qqReady &&
      qqPlayer.getAttribute("src") &&
      qqPlayer.src.indexOf("songid=" + encodeURIComponent(song.songId)) !== -1
    ) {
      qqFrame.classList.add("is-loaded");
      updateQqOpenLink();
      markPlayingTrack();
      syncVideoPicks();
      return;
    }
    qqPlayer.src = next;
    qqFrame.classList.add("is-loaded");
    qqReady = true;
    updateQqOpenLink();
    markPlayingTrack();
    syncVideoPicks();
  }

  function playQqSong(songId) {
    const changed = songId !== activeSongId;
    activeSongId = songId;
    syncVideoPicks();
    updateQqOpenLink();
    markPlayingTrack();

    const play = function () {
      if (!qqReady || changed) {
        loadQq();
      }
    };

    // First open or first load: sail to the player. Later song switches stay put.
    if (!qqReady) {
      if (typeof window.nmixxSailTo === "function") {
        window.nmixxSailTo("#album").then(play);
      } else {
        document.getElementById("album").scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        play();
      }
      return;
    }

    play();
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
  if (panelBackdrop) {
    panelBackdrop.addEventListener("click", closePanel);
  }
  panel.addEventListener("click", (e) => {
    if (e.target === panel) closePanel();
  });
  if (galleryLightboxClose) {
    galleryLightboxClose.addEventListener("click", closeGalleryLightbox);
  }
  if (galleryLightbox) {
    galleryLightbox.addEventListener("click", function (e) {
      if (e.target === galleryLightbox) closeGalleryLightbox();
    });
  }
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
    if (navToggle) {
      navToggle.setAttribute(
        "aria-label",
        header.classList.contains("nav-open") ? t("nav.close") : t("nav.open")
      );
    }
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
    setNavOpen(false);
    setAlbumMenuOpen(albumMenu.hidden);
  });

  if (navToggle) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setAlbumMenuOpen(false);
      setNavOpen(!header.classList.contains("nav-open"));
    });
  }

  if (siteNav) {
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!albumMenu.hidden && !e.target.closest(".album-switch")) {
      setAlbumMenuOpen(false);
    }
    if (
      header &&
      header.classList.contains("nav-open") &&
      !e.target.closest(".site-header")
    ) {
      setNavOpen(false);
    }
  });

  qqLoadBtn.addEventListener("click", loadQq);
  stageLoadBtn.addEventListener("click", () => loadStage(true));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (galleryLightbox && !galleryLightbox.hidden) {
        closeGalleryLightbox();
        return;
      }
      if (!albumMenu.hidden) {
        setAlbumMenuOpen(false);
        return;
      }
      if (header && header.classList.contains("nav-open")) {
        setNavOpen(false);
        return;
      }
      if (panel.classList.contains("is-open")) closePanel();
    }
    if (!panel.classList.contains("is-open")) return;
    if (galleryLightbox && !galleryLightbox.hidden) return;
    if (e.key === "ArrowLeft") stepMember(-1);
    if (e.key === "ArrowRight") stepMember(1);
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
  try {
    renderVoyageMap();
  } catch (err) {
    console.error("voyage map failed", err);
    if (voyageMap && !voyageMap.querySelector(".voyage-pin")) {
      voyageMap.innerHTML =
        '<p class="voyage-map-empty">地图加载失败，请刷新页面重试。</p>';
    }
  }
  renderAlbumDossier();
  updateStageCaption();
})();
