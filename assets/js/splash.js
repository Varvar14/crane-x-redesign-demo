/**
 * IKSCRANE splash intro — DEMO mode: show on every load.
 * Skip, Esc, overlay KP; hard-cap 4s; prefers-reduced-motion.
 * Laser overlay: viewport corner → centered stage TL (extends in-video beam).
 */
(function () {
  const HARD_CAP_MS = 4000;
  const SKIP_VISIBLE_MS = 400;
  const BG_CLICK_MS = 800;
  const FADE_MS = 320;
  const LASER_MIN_PX = 28;

  const root = document.querySelector("[data-splash]");
  if (!root) return;

  const video = root.querySelector(".splash__video");
  const stage = root.querySelector(".splash__stage");
  const laserSvg = root.querySelector("[data-splash-laser]");
  const laserLines = laserSvg
    ? Array.from(laserSvg.querySelectorAll("line"))
    : [];
  const laserGrad = laserSvg
    ? laserSvg.querySelector("#splashLaserGrad")
    : null;
  const skipBtn = root.querySelector("[data-splash-skip]");
  const kpLink = root.querySelector("[data-splash-kp]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let closed = false;
  let openedAt = Date.now();
  let hardCapTimer = null;

  function updateLaser() {
    if (!laserSvg || !stage || reduceMotion || closed) return;

    const rootRect = root.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();

    // Start slightly outside the viewport so the beam reads as «из-за кадра»
    const x1 = -12;
    const y1 = -12;
    const x2 = Math.max(0, stageRect.left - rootRect.left);
    const y2 = Math.max(0, stageRect.top - rootRect.top);
    const len = Math.hypot(x2 - x1, y2 - y1);

    if (len < LASER_MIN_PX) {
      laserSvg.classList.add("is-short");
      return;
    }

    laserSvg.classList.remove("is-short");

    laserLines.forEach((line) => {
      line.setAttribute("x1", String(x1));
      line.setAttribute("y1", String(y1));
      line.setAttribute("x2", String(x2));
      line.setAttribute("y2", String(y2));
    });

    if (laserGrad) {
      laserGrad.setAttribute("x1", String(x1));
      laserGrad.setAttribute("y1", String(y1));
      laserGrad.setAttribute("x2", String(x2));
      laserGrad.setAttribute("y2", String(y2));
    }
  }

  function focusAfterClose() {
    const target =
      document.querySelector(".brand-mark") ||
      document.querySelector(".hero .btn-primary") ||
      document.querySelector("h1");
    if (target && typeof target.focus === "function") {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }

  function closeSplash() {
    if (closed) return;
    closed = true;
    if (hardCapTimer) clearTimeout(hardCapTimer);
    if (video) {
      try {
        video.pause();
      } catch (_) {}
    }
    if (laserSvg) laserSvg.classList.add("is-short");
    root.classList.add("is-leaving");
    document.body.classList.remove("splash-lock");
    setTimeout(() => {
      root.hidden = true;
      root.setAttribute("aria-hidden", "true");
      root.classList.remove("is-open", "is-leaving");
      document.body.classList.add("splash-done");
      focusAfterClose();
    }, FADE_MS);
  }

  function openSplash() {
    document.body.classList.remove("splash-pending");
    root.hidden = false;
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
    document.body.classList.add("splash-lock");
    openedAt = Date.now();

    requestAnimationFrame(() => {
      updateLaser();
      requestAnimationFrame(updateLaser);
    });

    if (skipBtn) {
      skipBtn.hidden = true;
      setTimeout(() => {
        if (!closed) skipBtn.hidden = false;
        skipBtn.focus({ preventScroll: true });
      }, SKIP_VISIBLE_MS);
    }

    if (reduceMotion) {
      setTimeout(closeSplash, 600);
      return;
    }

    if (video) {
      video.preload = "auto";
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => closeSplash());
      }
      video.addEventListener("ended", closeSplash, { once: true });
    }

    hardCapTimer = setTimeout(closeSplash, HARD_CAP_MS);
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSplash();
    });
  }

  if (kpLink) {
    kpLink.addEventListener("click", () => {
      closeSplash();
    });
  }

  root.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    if (Date.now() - openedAt < BG_CLICK_MS) return;
    closeSplash();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !closed && root.classList.contains("is-open")) {
      closeSplash();
    }
  });

  window.addEventListener("resize", updateLaser);

  // DEMO: always show splash on homepage load
  openSplash();
})();
