"use strict";

const rootPrefix = document.documentElement.dataset.root || "";

// ── Theme Toggle ─────────────────────────────────────────
const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

if (themeToggle) {
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === "dark";
    if (themeColor) themeColor.content = dark ? "#111a14" : "#f5f4ea";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", dark ? "切换浅色主题" : "切换深色主题");
  }

  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
    syncTheme();
  });
  syncTheme();
  themeToggle.hidden = false;
}

// ── Focus Reading Mode ───────────────────────────────────
const readingToggle = document.getElementById("reading-toggle");
if (readingToggle) {
  readingToggle.addEventListener("click", () => {
    const reading = document.body.classList.toggle("reading");
    readingToggle.setAttribute("aria-pressed", String(reading));
    readingToggle.textContent = reading ? "退出专注" : "专注阅读";
  });
  readingToggle.hidden = false;
}

// ── Optical Weather Comparison Lab (Research page) ───────
const compare = document.getElementById("compare");
if (compare) {
  const MODE_COPY = {
    blur: {
      label: "模拟模糊",
      caption: "图像退化示意，左侧通过滤镜模拟散焦模糊。"
    },
    haze: {
      label: "模拟雾霭",
      caption: "图像退化示意，左侧通过滤镜与雾层模拟雾霭漫射。"
    },
    rain: {
      label: "模拟雨丝",
      caption: "图像退化示意，左侧通过滤镜与叠加层模拟雨丝斜落。"
    },
    snow: {
      label: "模拟飞雪",
      caption: "图像退化示意，左侧通过滤镜与雪粒层模拟飞雪飘零。"
    }
  };

  const SCENES = {
    koishi: {
      src: `${rootPrefix}assets/koishi-impasto-window.webp`,
      alt: "厚涂油画风格的古明地恋倚在雨后放晴的玻璃花房窗边，远方可见钟楼、湖面与金色银杏叶",
      position: "center 28%"
    },
    study: {
      src: `${rootPrefix}assets/anime-study.webp`,
      alt: "窗边读书的女孩，远处有塔楼、湖面与樱花",
      position: "center 48%"
    }
  };

  const comparison = compare.parentElement;
  const blurLabel = comparison.querySelector(".before");
  const originalLabel = comparison.querySelector(".after");
  const compareCaption = document.getElementById("compare-caption");
  const sharpImg = document.getElementById("compare-sharp-img");
  const blurImg = document.getElementById("compare-blur-img");
  const modeGroup = document.getElementById("degrade-modes");
  const modeButtons = modeGroup ? [...modeGroup.querySelectorAll("button[data-mode]")] : [];
  const sceneGroup = document.getElementById("scene-modes");
  const sceneButtons = sceneGroup ? [...sceneGroup.querySelectorAll("button[data-scene]")] : [];

  function currentModeCopy() {
    return MODE_COPY[comparison.dataset.mode] || MODE_COPY.blur;
  }

  function syncComparison() {
    const value = compare.valueAsNumber;
    const { label } = currentModeCopy();
    comparison.style.setProperty("--split", `${value}%`);
    compare.setAttribute("aria-valuetext", `${label} ${value}%，原始插画 ${100 - value}%`);
    if (blurLabel) blurLabel.hidden = value < 24;
    if (originalLabel) originalLabel.hidden = value > 76;
  }

  function setDegradeMode(mode) {
    if (!MODE_COPY[mode]) return;
    comparison.dataset.mode = mode;
    if (blurLabel) blurLabel.textContent = MODE_COPY[mode].label;
    if (compareCaption) compareCaption.textContent = MODE_COPY[mode].caption;
    for (const button of modeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
    syncComparison();
  }

  function setScene(sceneKey) {
    const scene = SCENES[sceneKey];
    if (!scene || !sharpImg || !blurImg) return;
    sharpImg.src = scene.src;
    sharpImg.alt = scene.alt;
    blurImg.src = scene.src;
    comparison.style.setProperty("--img-pos", scene.position);
    for (const button of sceneButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.scene === sceneKey));
    }
  }

  for (const button of modeButtons) {
    button.addEventListener("click", () => setDegradeMode(button.dataset.mode));
  }
  for (const button of sceneButtons) {
    button.addEventListener("click", () => setScene(button.dataset.scene));
  }

  compare.addEventListener("input", syncComparison);
  setDegradeMode("blur");
  setScene("koishi");
  compare.hidden = false;
  const handle = comparison.querySelector(".comparison-handle");
  if (handle) handle.hidden = false;
  const instructions = document.getElementById("compare-instructions");
  if (instructions) instructions.hidden = false;
  if (modeGroup) modeGroup.hidden = false;
  if (sceneGroup) sceneGroup.hidden = false;
}

// ── Collection Category Filter (Games / Music / Anime) ───
const filterBar = document.getElementById("filter-bar");
const entryGrid = document.getElementById("entry-grid");
const filterStatus = document.getElementById("filter-status");

if (filterBar && entryGrid) {
  const filterButtons = [...filterBar.querySelectorAll("button[data-filter]")];
  const entries = [...entryGrid.querySelectorAll("[data-entry-group]")];
  const totalCount = entries.length;

  function applyFilter(group) {
    let visible = 0;
    for (const card of entries) {
      const match = group === "all" || card.dataset.entryGroup === group;
      card.hidden = !match;
      if (match) visible += 1;
    }
    for (const button of filterButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === group));
    }
    if (filterStatus) {
      filterStatus.textContent = group === "all"
        ? `共收录 ${totalCount} 项代表记录，后续可随时补充具体单篇感想。`
        : `分类「${group}」下共显示 ${visible} / ${totalCount} 项代表记录。`;
    }
  }

  for (const button of filterButtons) {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  }
  filterBar.hidden = false;
}

// ── Subtle Playful Pixel Hop ─────────────────────────────
for (const pixelArt of document.querySelectorAll("[data-pixel-hop]")) {
  pixelArt.addEventListener("click", () => {
    pixelArt.classList.remove("is-hopping");
    void pixelArt.offsetWidth;
    pixelArt.classList.add("is-hopping");
  });
  pixelArt.addEventListener("animationend", () => pixelArt.classList.remove("is-hopping"));
}

// ── Scroll Header Polish & Progress Hairline ─────────────
const header = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress");

let scrollFrame = 0;
function syncScrollUI() {
  scrollFrame = 0;
  const y = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, y / maxScroll));

  if (header) header.classList.toggle("is-scrolled", y > 16);
  if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
}

function scheduleScrollSync() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(syncScrollUI);
}
window.addEventListener("scroll", scheduleScrollSync, { passive: true });
window.addEventListener("resize", scheduleScrollSync, { passive: true });
syncScrollUI();

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
