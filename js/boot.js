/* Pixel album-cover boot — mosaic of NMIXX covers */
(function () {
  const boot = document.getElementById("voyageBoot");
  if (!boot) return;

  const world = boot.querySelector(".boot-world");
  const grid = document.getElementById("bootCoverGrid");
  const bar = boot.querySelector(".boot-progress-bar");
  const pctEl = boot.querySelector(".boot-pct");
  const statusEl = document.getElementById("bootStatus");
  const roleEl = document.getElementById("bootRole");
  const enterBtn = document.getElementById("bootEnter");

  const MIN_MS = 3400;
  const FADE_MS = 900;
  const PIXEL = 42;
  const started = performance.now();
  let progress = 0;
  let assetsReady = false;
  let finished = false;
  let awaitingEnter = false;
  let focusIndex = 0;
  let pendingAlbumId = null;
  let focusTimer = null;
  const cells = [];

  const COVERS = [
    { id: "ad-mare", label: "AD MARE" },
    { id: "entwurf", label: "ENTWURF" },
    { id: "expergo", label: "expergo" },
    { id: "midsummer", label: "MIDsummer" },
    { id: "break", label: "BREAK" },
    { id: "stick-out", label: "STICK OUT" },
    { id: "forward", label: "FORWARD" },
    { id: "blue-valentine", label: "Blue Val." },
    { id: "heavy-serenade", label: "Heavy Ser." },
  ];

  const COPY = {
    zh: {
      role: "Hello Nswer",
      enter: "直接进入",
      ready: "点选一张专辑封面，进入对应介绍；或点「直接进入」。",
      pick: "已选择 · 正在进入…",
      status: [
        "像素封面机启动中…",
        "正在拼贴 NMIXX 专辑封面…",
        "像素化渲染 · 主题色校色中…",
        "封面阵列就绪。",
      ],
    },
    en: {
      role: "Hello Nswer",
      enter: "Enter site",
      ready: "Tap a cover to open that album — or enter without picking.",
      pick: "Selected · entering…",
      status: [
        "Booting pixel cover deck…",
        "Assembling NMIXX album covers…",
        "Pixel render · color check…",
        "Cover grid ready.",
      ],
    },
  };

  function lang() {
    try {
      return localStorage.getItem("nmixx-lang") || "zh";
    } catch (e) {
      return "zh";
    }
  }

  function copy() {
    return COPY[lang()] || COPY.zh;
  }

  function setStatus(i) {
    const list = copy().status;
    if (statusEl) statusEl.textContent = list[Math.min(i, list.length - 1)];
  }

  function setProgress(value) {
    progress = Math.max(progress, Math.min(1, value));
    if (world) world.style.setProperty("--sail", progress.toFixed(3));
    if (bar) bar.style.width = Math.round(progress * 100) + "%";
    if (pctEl) pctEl.textContent = Math.round(progress * 100) + "%";

    const lit = Math.ceil(progress * cells.length);
    cells.forEach(function (cell, i) {
      cell.classList.toggle("is-lit", i < lit || progress >= 0.96);
    });

    if (awaitingEnter) return;
    if (progress < 0.28) setStatus(0);
    else if (progress < 0.55) setStatus(1);
    else if (progress < 0.82) setStatus(2);
    else setStatus(3);
  }

  function cycleFocus() {
    if (!cells.length || finished || awaitingEnter) return;
    cells.forEach(function (c) {
      c.classList.remove("is-focus");
    });
    const litCells = cells.filter(function (c) {
      return c.classList.contains("is-lit");
    });
    const pool = litCells.length ? litCells : cells;
    focusIndex = (focusIndex + 1) % pool.length;
    pool[focusIndex].classList.add("is-focus");
  }

  function enableCoverPick() {
    cells.forEach(function (cell) {
      cell.tabIndex = 0;
      cell.setAttribute("role", "button");
      cell.setAttribute(
        "aria-label",
        (lang() === "zh" ? "进入专辑 " : "Open album ") +
          (cell.dataset.label || cell.dataset.id)
      );
      cell.classList.add("is-pickable");
    });
  }

  function showEnterPrompt() {
    if (awaitingEnter || finished) return;
    awaitingEnter = true;
    if (focusTimer) {
      window.clearInterval(focusTimer);
      focusTimer = null;
    }
    setProgress(1);
    boot.classList.add("is-ready");
    boot.setAttribute("aria-busy", "false");
    cells.forEach(function (c) {
      c.classList.add("is-lit");
      c.classList.remove("is-focus");
    });
    enableCoverPick();
    if (statusEl) statusEl.textContent = copy().ready;
    if (enterBtn) {
      enterBtn.textContent = copy().enter;
      enterBtn.classList.add("is-visible");
    }
  }

  function goToPendingAlbum() {
    const id = pendingAlbumId;
    pendingAlbumId = null;
    if (!id) return;
    function run() {
      if (typeof window.nmixxSelectAlbum === "function") {
        window.nmixxSelectAlbum(id, true, { instant: true });
      } else {
        try {
          localStorage.setItem("nmixx-album", id);
        } catch (e) {}
        if (history.replaceState) history.replaceState(null, "", "#album");
      }
    }
    window.setTimeout(run, 40);
  }

  function finish() {
    if (finished) return;
    finished = true;
    setProgress(1);
    boot.classList.add("is-done");
    boot.setAttribute("aria-busy", "false");
    document.body.classList.remove("is-booting");
    window.setTimeout(function () {
      if (boot.parentNode) boot.parentNode.removeChild(boot);
      goToPendingAlbum();
    }, FADE_MS + 50);
  }

  function pickCover(albumId, label) {
    if (finished) return;
    if (!awaitingEnter) {
      // Allow early pick once nearly ready
      if (progress < 0.85) return;
      showEnterPrompt();
    }
    pendingAlbumId = albumId;
    try {
      localStorage.setItem("nmixx-album", albumId);
    } catch (e) {}
    cells.forEach(function (c) {
      c.classList.toggle("is-selected", c.dataset.id === albumId);
      c.classList.remove("is-focus");
    });
    if (statusEl) {
      statusEl.textContent =
        (label || albumId) + " — " + copy().pick;
    }
    finish();
  }

  function pixelateToCanvas(img) {
    const tiny = document.createElement("canvas");
    tiny.width = PIXEL;
    tiny.height = PIXEL;
    const tctx = tiny.getContext("2d");
    tctx.imageSmoothingEnabled = false;
    tctx.drawImage(img, 0, 0, PIXEL, PIXEL);

    const out = document.createElement("canvas");
    out.width = 256;
    out.height = 256;
    out.setAttribute("aria-hidden", "true");
    const octx = out.getContext("2d");
    octx.imageSmoothingEnabled = false;
    octx.drawImage(tiny, 0, 0, 256, 256);
    return out;
  }

  function loadCover(item) {
    return new Promise(function (resolve) {
      const img = new Image();
      img.decoding = "async";
      const rel = "assets/covers/" + item.id + ".jpg";
      const done = function (canvas) {
        resolve({ item: item, canvas: canvas });
      };
      if (typeof setAssetSrc === "function") {
        setAssetSrc(
          img,
          rel,
          function () {
            done(pixelateToCanvas(img));
          },
          function () {
            done(null);
          }
        );
      } else {
        img.onload = function () {
          done(pixelateToCanvas(img));
        };
        img.onerror = function () {
          done(null);
        };
        img.src = rel;
      }
    });
  }

  function buildGrid(results) {
    if (!grid) return;
    grid.innerHTML = "";
    results.forEach(function (res) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "boot-cover-cell";
      cell.dataset.id = res.item.id;
      cell.dataset.label = res.item.label;
      cell.disabled = true;
      if (res.canvas) {
        cell.appendChild(res.canvas);
      } else {
        const fallback = document.createElement("div");
        fallback.className = "boot-cover-fallback";
        fallback.textContent = res.item.label;
        cell.appendChild(fallback);
      }
      const tag = document.createElement("span");
      tag.className = "boot-cover-tag";
      tag.textContent = res.item.label;
      cell.appendChild(tag);
      cell.addEventListener("click", function () {
        pickCover(res.item.id, res.item.label);
      });
      grid.appendChild(cell);
      cells.push(cell);
    });
  }

  function unlockCells() {
    cells.forEach(function (cell) {
      cell.disabled = false;
    });
  }

  function tick(now) {
    if (finished || awaitingEnter) return;
    const elapsed = now - started;
    const timeTarget = Math.min(0.92, elapsed / (MIN_MS * 1.15));
    const assetBoost = assetsReady ? 0.08 : 0;
    const next = Math.min(
      0.97,
      timeTarget + assetBoost * Math.min(1, elapsed / MIN_MS)
    );
    setProgress(next);

    if (assetsReady && elapsed >= MIN_MS) {
      setProgress(1);
      unlockCells();
      window.setTimeout(showEnterPrompt, 220);
      return;
    }
    requestAnimationFrame(tick);
  }

  document.body.classList.add("is-booting");
  if (roleEl) roleEl.textContent = copy().role;
  if (enterBtn) enterBtn.textContent = copy().enter;
  setStatus(0);
  setProgress(0.02);

  Promise.all(COVERS.map(loadCover)).then(function (results) {
    buildGrid(results);
    assetsReady = true;
    setProgress(Math.max(progress, 0.2));
    cycleFocus();
    focusTimer = window.setInterval(cycleFocus, 520);
  });

  if (enterBtn) {
    enterBtn.addEventListener("click", function () {
      pendingAlbumId = null;
      finish();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (!awaitingEnter || finished) return;
    if (e.key === "Enter" && document.activeElement === enterBtn) return;
    if (e.key === "Enter" || e.key === " ") {
      const active = document.activeElement;
      if (active && active.classList.contains("boot-cover-cell")) return;
      if (document.activeElement === enterBtn) return;
      e.preventDefault();
      pendingAlbumId = null;
      finish();
    }
  });

  requestAnimationFrame(tick);
})();
