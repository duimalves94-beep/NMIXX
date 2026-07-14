/* First-person captain voyage boot screen */
(function () {
  const boot = document.getElementById("voyageBoot");
  if (!boot) return;

  const world = boot.querySelector(".boot-world");
  const bar = boot.querySelector(".boot-progress-bar");
  const pctEl = boot.querySelector(".boot-pct");
  const statusEl = boot.querySelector(".boot-status");
  const roleEl = boot.querySelector(".boot-role");
  const enterBtn = boot.querySelector(".boot-enter");
  const islandImg = new Image();

  const MIN_MS = 3200;
  const FADE_MS = 900;
  const started = performance.now();
  let progress = 0;
  let assetsReady = false;
  let finished = false;
  let awaitingEnter = false;

  const COPY = {
    zh: {
      role: "Hello Nswer",
      enter: "确认进入",
      ready: "靠岸完成。点击确认，正式启程。",
      status: [
        "俯视前方的海面，浪纹正向岛屿涌去…",
        "海风掠过甲板，远方轮廓渐渐清晰…",
        "洋流推开雾气，梦幻岛屿越来越近…",
        "浪声放缓——风景已铺到脚边。",
      ],
    },
    en: {
      role: "Hello Nswer",
      enter: "Enter",
      ready: "Docked. Tap confirm to begin.",
      status: [
        "From the deck, looking out over flowing seas…",
        "Wind across the boards; the horizon sharpens…",
        "Currents clear the mist — the dream island nears…",
        "The waves soften — the vista reaches your feet.",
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
    boot.style.setProperty("--sail", progress.toFixed(3));
    if (world) world.style.setProperty("--sail", progress.toFixed(3));
    if (bar) bar.style.width = Math.round(progress * 100) + "%";
    if (pctEl) pctEl.textContent = Math.round(progress * 100) + "%";

    if (awaitingEnter) return;

    if (progress < 0.28) setStatus(0);
    else if (progress < 0.55) setStatus(1);
    else if (progress < 0.82) setStatus(2);
    else setStatus(3);
  }

  function showEnterPrompt() {
    if (awaitingEnter || finished) return;
    awaitingEnter = true;
    setProgress(1);
    boot.classList.add("is-ready");
    boot.setAttribute("aria-busy", "false");
    if (statusEl) statusEl.textContent = copy().ready;
    if (enterBtn) {
      enterBtn.textContent = copy().enter;
      enterBtn.classList.add("is-visible");
      enterBtn.focus();
    }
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
    }, FADE_MS + 50);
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
      window.setTimeout(showEnterPrompt, 220);
      return;
    }
    requestAnimationFrame(tick);
  }

  function markAssets() {
    assetsReady = true;
  }

  islandImg.onload = markAssets;
  islandImg.onerror = markAssets;
  islandImg.src = "assets/voyage/boot-island.webp";

  if (document.readyState === "complete") markAssets();
  else window.addEventListener("load", markAssets);

  if (enterBtn) {
    enterBtn.addEventListener("click", finish);
  }

  document.addEventListener("keydown", function (e) {
    if (!awaitingEnter || finished) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finish();
    }
  });

  document.body.classList.add("is-booting");
  if (roleEl) roleEl.textContent = copy().role;
  if (enterBtn) enterBtn.textContent = copy().enter;
  setStatus(0);
  setProgress(0.02);
  requestAnimationFrame(tick);
})();
