const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/profile.js"), "utf8"), context);
const profile = context.window.PROFILE;

const VERSION = "garden-20261211-mp";
const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escape = value => String(value).replace(/[&<>"']/g, ch => entities[ch]);
const paragraphs = items => items.map(item => `<p>${escape(item)}</p>`).join("\n");
const conference = paper => `${escape(paper.venue)} ${escape(paper.year)}`;

function writePage(relPath, html) {
  const full = path.join(root, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html);
}

const arrowUpRight = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5l7-7m0 0H5.5m6 0v6" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowRight = `<svg class="btn-arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9m0 0L8.75 4.25M12.5 8l-3.75 3.75" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowDownRight = `<svg class="btn-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8m0 0V6m0 6H6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowUp = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 12.5v-9m0 0L4.25 7.25M8 3.5l3.75 3.75" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function renderShell({ title, description, activeNav, prefix, bodyHtml, is404 = false }) {
  const href = target => (is404 ? `/${target}` : `${prefix}${target}`);
  const navItems = [
    { key: "home", label: "首页", path: is404 ? "" : "index.html" },
    { key: "research", label: "研究", path: "research/index.html" },
    { key: "interests", label: "兴趣", path: "interests/index.html" },
    { key: "notes", label: "札记", path: "notes/index.html" },
    { key: "about", label: "关于", path: "about/index.html" }
  ];

  return `<!doctype html>
<html lang="zh-CN" data-root="${escape(is404 ? "/" : prefix)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f5f4ea">
  <title>${escape(title)}</title>
  <link rel="icon" href="${href("assets/favicon.svg")}" type="image/svg+xml">
  <link rel="stylesheet" href="${href(`css/styles.css?v=${VERSION}`)}">
  <script>
    try {
      const theme = localStorage.getItem("theme");
      if (theme === "dark" || (!theme && matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.documentElement.dataset.theme = "dark";
      }
    } catch {}
  </script>
  <script src="${href(`js/script.js?v=${VERSION}`)}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">跳转到正文</a>
  <header class="site-header" id="site-header">
    <div class="shell header-inner">
      <a class="wordmark" href="${href(is404 ? "" : "index.html")}">
        <img src="${href("assets/favicon.svg")}" alt="" width="40" height="40">
        <span>${escape(profile.name)}<small>${escape(profile.siteName)}</small></span>
      </a>
      <nav aria-label="主导航">
        ${navItems.map(item => {
          const active = item.key === activeNav;
          return `<a href="${href(item.path)}"${active ? ' class="is-active" aria-current="page"' : ""}>${escape(item.label)}</a>`;
        }).join("\n        ")}
      </nav>
      <div class="header-tools">
        <button id="reading-toggle" type="button" aria-pressed="false" hidden>专注阅读</button>
        <button id="theme-toggle" type="button" aria-label="切换深色主题" aria-pressed="false" hidden>
          <span class="theme-symbol" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <span class="scroll-progress" id="scroll-progress" aria-hidden="true"></span>
  </header>

  <main id="main" class="shell" tabindex="-1">
${bodyHtml}
  </main>

  <footer id="contact" class="shell site-footer">
    <span class="footer-brand"><span class="footer-spark" aria-hidden="true">✦</span> © <span id="year">2026</span> ${escape(profile.name)} · ${escape(profile.siteName)}</span>
    <div class="footer-links">
      <a class="text-link" href="${href("cv.html")}">主题概览</a>
      <a class="text-link back-top" href="#top" id="back-to-top">
        <span>回到页首</span>
        ${arrowUp}
      </a>
    </div>
  </footer>
</body>
</html>
`;
}

function renderBreadcrumb(crumbs) {
  return `<nav class="breadcrumb" aria-label="页面路径">
  <ol>
    ${crumbs.map((c, idx) =>
      idx === crumbs.length - 1
        ? `<li aria-current="page">${escape(c.label)}</li>`
        : `<li><a href="${escape(c.href)}">${escape(c.label)}</a></li>`
    ).join("\n    ")}
  </ol>
</nav>`;
}

function renderInterestSubnav(activeSlug, prefix) {
  const links = [
    { slug: "all", label: "全部总览", count: profile.interests.reduce((sum, item) => sum + item.entries.length, 0), href: `${prefix}interests/index.html` },
    ...profile.interests.map(item => ({
      slug: item.slug,
      label: item.category,
      count: item.entries.length,
      href: `${prefix}interests/${item.slug}/index.html`
    }))
  ];
  return `<nav class="subnav" aria-label="兴趣分馆导航">
  ${links.map(link => `<a href="${escape(link.href)}"${link.slug === activeSlug ? ' class="is-active" aria-current="page"' : ""}><span>${escape(link.label)}</span><span class="subnav-count">${link.count}</span></a>`).join("\n  ")}
</nav>`;
}

function renderPublicationCards(prefix) {
  return profile.publications.map(paper => `<div class="publication-stage">
  <img class="chibi-peeker" src="${prefix}assets/koishi-chibi-peeker.webp" alt="Q版古明地恋趴在卡片边缘眨眼微笑" width="640" height="545" loading="lazy">
  <article class="publication">
    <div class="paper-date">
      <time class="paper-year" datetime="${escape(paper.year)}">${escape(paper.year)}</time>
      <span class="paper-venue">${escape(paper.venue)}</span>
    </div>
    <div class="paper-copy">
      <div class="paper-meta">
        <p class="paper-status">${escape(paper.status)}</p>${paper.note ? `
        <span class="paper-tag">${escape(paper.note)}</span>` : ""}
      </div>
      <h3 lang="en">${paper.url ? `<a class="paper-title-link" href="${escape(paper.url)}" target="_blank" rel="noopener noreferrer">${escape(paper.title)}</a>` : escape(paper.title)}</h3>${paper.url ? `
      <div class="paper-actions">
        <a class="paper-link" href="${escape(paper.url)}" target="_blank" rel="noopener noreferrer">
          <span>阅读论文${paper.publisher ? ` · ${escape(paper.publisher)}` : ""}</span>
          ${arrowUpRight}
        </a>
      </div>` : ""}
    </div>
  </article>
</div>`).join("\n");
}

function renderComparisonLab(prefix) {
  return `<div class="vision">
  <div class="vision-copy">
    <div class="vision-eyebrow-row">
      <p class="vision-kicker" lang="en">Past Vision Work · Visual Degradation</p>
      <img class="vision-prop" src="${prefix}assets/prop-optical-lens.webp" alt="" width="460" height="406" loading="lazy">
    </div>
    <h3>模糊与天气带走了什么？</h3>
    <p>这是过去研究图像复原时留下的一组互动示意。远处钟楼的边缘、花房窗框的轮廓，还有枝梢细碎的银杏纹理——无论散焦、雾霭还是雨雪，复原模型关心的都是如何从退化画面里找回这些细节。</p>
    <div class="vision-controls">
      <div class="degrade-modes" id="degrade-modes" role="group" aria-label="切换图像退化模拟模式" hidden>
        <button type="button" data-mode="blur" aria-pressed="true">散焦模糊</button>
        <button type="button" data-mode="haze" aria-pressed="false">雾霭漫射</button>
        <button type="button" data-mode="rain" aria-pressed="false">雨丝斜落</button>
        <button type="button" data-mode="snow" aria-pressed="false">飞雪飘零</button>
      </div>
      <div class="scene-modes" id="scene-modes" role="group" aria-label="切换对比插画场景" hidden>
        <button type="button" data-scene="koishi" aria-pressed="true">恋恋花房</button>
        <button type="button" data-scene="study" aria-pressed="false">樱花书窗</button>
      </div>
    </div>
    <p id="compare-instructions" hidden>拖动分界线，或用方向键，比较退化示意和原始插画。</p>
  </div>
  <figure class="demo">
    <div class="comparison" data-mode="blur">
      <img id="compare-sharp-img" src="${prefix}assets/koishi-impasto-window.webp" alt="厚涂油画风格的古明地恋倚在雨后放晴的玻璃花房窗边，远方可见钟楼、湖面与金色银杏叶" width="1536" height="1024" loading="lazy">
      <div class="comparison-blur" aria-hidden="true">
        <img id="compare-blur-img" src="${prefix}assets/koishi-impasto-window.webp" alt="" width="1536" height="1024" loading="lazy">
        <div class="fx-haze"></div>
        <svg class="fx-rain" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="rain-drop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#eaf2ff" stop-opacity="0"/>
              <stop offset="55%" stop-color="#f3f8ff" stop-opacity=".75"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity=".1"/>
            </linearGradient>
          </defs>
          <g stroke="url(#rain-drop)" stroke-linecap="round">
            <g stroke-width="1.6" opacity=".78">
              <line x1="78" y1="-20" x2="26" y2="130"/><line x1="158" y1="30" x2="104" y2="195"/>
              <line x1="242" y1="-10" x2="184" y2="160"/><line x1="336" y1="50" x2="278" y2="220"/>
              <line x1="422" y1="-30" x2="365" y2="145"/><line x1="518" y1="22" x2="460" y2="190"/>
              <line x1="612" y1="-15" x2="554" y2="165"/><line x1="704" y1="40" x2="646" y2="215"/>
              <line x1="802" y1="-20" x2="742" y2="155"/><line x1="896" y1="32" x2="838" y2="205"/>
              <line x1="112" y1="210" x2="54" y2="380"/><line x1="204" y1="255" x2="144" y2="430"/>
              <line x1="298" y1="190" x2="240" y2="365"/><line x1="392" y1="270" x2="334" y2="445"/>
              <line x1="486" y1="220" x2="428" y2="395"/><line x1="582" y1="265" x2="524" y2="440"/>
              <line x1="674" y1="205" x2="616" y2="380"/><line x1="766" y1="260" x2="708" y2="435"/>
              <line x1="862" y1="215" x2="804" y2="390"/><line x1="944" y1="280" x2="886" y2="455"/>
              <line x1="64" y1="390" x2="12" y2="540"/><line x1="172" y1="415" x2="120" y2="565"/>
              <line x1="268" y1="380" x2="216" y2="535"/><line x1="364" y1="420" x2="312" y2="570"/>
              <line x1="458" y1="395" x2="406" y2="545"/><line x1="554" y1="425" x2="502" y2="575"/>
              <line x1="648" y1="388" x2="596" y2="540"/><line x1="742" y1="418" x2="690" y2="568"/>
              <line x1="838" y1="392" x2="786" y2="545"/><line x1="924" y1="430" x2="872" y2="580"/>
            </g>
            <g stroke-width="1" opacity=".48">
              <line x1="42" y1="60" x2="4" y2="175"/><line x1="126" y1="115" x2="88" y2="230"/>
              <line x1="210" y1="78" x2="172" y2="192"/><line x1="288" y1="130" x2="250" y2="245"/>
              <line x1="378" y1="88" x2="340" y2="202"/><line x1="468" y1="142" x2="430" y2="258"/>
              <line x1="558" y1="96" x2="520" y2="212"/><line x1="646" y1="145" x2="608" y2="262"/>
              <line x1="740" y1="92" x2="702" y2="208"/><line x1="832" y1="138" x2="794" y2="252"/>
              <line x1="918" y1="85" x2="880" y2="200"/><line x1="152" y1="322" x2="114" y2="438"/>
              <line x1="246" y1="348" x2="208" y2="462"/><line x1="342" y1="316" x2="304" y2="432"/>
              <line x1="436" y1="354" x2="398" y2="470"/><line x1="530" y1="324" x2="492" y2="440"/>
              <line x1="624" y1="352" x2="586" y2="468"/><line x1="718" y1="318" x2="680" y2="434"/>
              <line x1="812" y1="350" x2="774" y2="466"/><line x1="902" y1="326" x2="864" y2="442"/>
            </g>
          </g>
        </svg>
        <svg class="fx-snow" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="flake-soft">
              <stop offset="0%" stop-color="#ffffff" stop-opacity=".95"/>
              <stop offset="45%" stop-color="#f4f8ff" stop-opacity=".6"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <g fill="url(#flake-soft)">
            <circle cx="84" cy="76" r="14"/><circle cx="218" cy="142" r="18"/><circle cx="386" cy="88" r="15"/>
            <circle cx="534" cy="166" r="20"/><circle cx="692" cy="96" r="14"/><circle cx="842" cy="154" r="17"/>
            <circle cx="146" cy="296" r="19"/><circle cx="312" cy="252" r="13"/><circle cx="462" cy="322" r="16"/>
            <circle cx="624" cy="276" r="19"/><circle cx="776" cy="312" r="15"/><circle cx="904" cy="268" r="13"/>
            <circle cx="96" cy="442" r="16"/><circle cx="258" cy="412" r="14"/><circle cx="418" cy="466" r="18"/>
            <circle cx="578" cy="428" r="15"/><circle cx="734" cy="458" r="17"/><circle cx="868" cy="416" r="14"/>
          </g>
          <g fill="#ffffff" opacity=".88">
            <circle cx="48" cy="42" r="3.2"/><circle cx="128" cy="112" r="4.2"/><circle cx="174" cy="54" r="2.6"/>
            <circle cx="264" cy="94" r="3.8"/><circle cx="322" cy="168" r="4.5"/><circle cx="432" cy="52" r="3"/>
            <circle cx="488" cy="126" r="4"/><circle cx="584" cy="76" r="3.4"/><circle cx="642" cy="148" r="4.6"/>
            <circle cx="748" cy="64" r="3.2"/><circle cx="804" cy="118" r="4.1"/><circle cx="892" cy="72" r="3.5"/>
            <circle cx="68" cy="214" r="4"/><circle cx="182" cy="238" r="3"/><circle cx="244" cy="312" r="4.4"/>
            <circle cx="358" cy="204" r="3.6"/><circle cx="412" cy="278" r="4.2"/><circle cx="518" cy="232" r="3.1"/>
            <circle cx="566" cy="318" r="4.5"/><circle cx="668" cy="218" r="3.6"/><circle cx="722" cy="286" r="4.2"/>
            <circle cx="826" cy="234" r="3.4"/><circle cx="888" cy="324" r="4.4"/><circle cx="126" cy="378" r="3.8"/>
            <circle cx="198" cy="468" r="4.2"/><circle cx="316" cy="364" r="3.2"/><circle cx="364" cy="494" r="4"/>
            <circle cx="482" cy="396" r="4.4"/><circle cx="534" cy="488" r="3.3"/><circle cx="646" cy="374" r="4.1"/>
            <circle cx="696" cy="492" r="3.6"/><circle cx="808" cy="382" r="4.3"/><circle cx="916" cy="464" r="3.5"/>
          </g>
        </svg>
      </div>
      <span class="comparison-line" aria-hidden="true"></span>
      <span class="comparison-handle" aria-hidden="true" hidden>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M7.25 6L3.5 10l3.75 4M12.75 6l3.75 4-3.75 4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="comparison-label before" aria-hidden="true">模拟模糊</span>
      <span class="comparison-label after" aria-hidden="true">原始插画</span>
      <input id="compare" type="range" min="0" max="100" value="50" aria-label="图像对比分界线" aria-describedby="compare-instructions" hidden>
    </div>
    <figcaption id="compare-caption">图像退化示意，左侧通过滤镜模拟散焦模糊。</figcaption>
  </figure>
</div>`;
}

// ── 1. Home Portal (index.html) ──────────────────────────
const totalInterestEntries = profile.interests.reduce((sum, item) => sum + item.entries.length, 0);
const primaryPaper = profile.publications[0];

const homeBody = `    <section id="top" class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-intro"><span class="intro-spark" aria-hidden="true">✦</span> ${escape(profile.hero.intro)}</p>
        <h1 id="hero-title">${escape(profile.hero.titleLines[0])}<br>${escape(profile.hero.titleLines[1])}<span>。</span></h1>
        <p class="hero-description">${escape(profile.hero.descriptionLines[0])}<br class="desktop-break">${escape(profile.hero.descriptionLines[1])}</p>
        <div class="hero-actions">
          <a class="button primary" href="research/index.html">
            <span>进入研究页</span>
            ${arrowDownRight}
          </a>
          <a class="text-link hero-secondary" href="interests/index.html">
            <span>逛逛兴趣分馆</span>
            ${arrowRight}
          </a>
        </div>
      </div>
      <figure class="hero-art">
        <img src="assets/koishi-garden-v2.png" alt="古明地恋戴着缀有黄缎带的黑帽，站在洒满阳光的银杏庭院里" width="1536" height="1024" fetchpriority="high">
        <div class="hero-petals" aria-hidden="true">
          <svg class="petal petal-1" viewBox="0 0 32 32"><path d="M16 28c-.6-4.5-.6-7.5 0-11C9 15 4.5 11.5 5 7c4.5-1.5 8 1.5 11 4.8C19 8.5 22.5 5.5 27 7c.5 4.5-4 8-11 10 .6 3.5.6 6.5 0 11Z" fill="currentColor"/></svg>
          <svg class="petal petal-2" viewBox="0 0 32 32"><path d="M16 28c-.6-4.5-.6-7.5 0-11C9 15 4.5 11.5 5 7c4.5-1.5 8 1.5 11 4.8C19 8.5 22.5 5.5 27 7c.5 4.5-4 8-11 10 .6 3.5.6 6.5 0 11Z" fill="currentColor"/></svg>
          <svg class="petal petal-3" viewBox="0 0 32 32"><path d="M16 28c-.6-4.5-.6-7.5 0-11C9 15 4.5 11.5 5 7c4.5-1.5 8 1.5 11 4.8C19 8.5 22.5 5.5 27 7c.5 4.5-4 8-11 10 .6 3.5.6 6.5 0 11Z" fill="currentColor"/></svg>
          <svg class="petal petal-4" viewBox="0 0 32 32"><path d="M16 28c-.6-4.5-.6-7.5 0-11C9 15 4.5 11.5 5 7c4.5-1.5 8 1.5 11 4.8C19 8.5 22.5 5.5 27 7c.5 4.5-4 8-11 10 .6 3.5.6 6.5 0 11Z" fill="currentColor"/></svg>
          <svg class="petal petal-5" viewBox="0 0 32 32"><path d="M16 28c-.6-4.5-.6-7.5 0-11C9 15 4.5 11.5 5 7c4.5-1.5 8 1.5 11 4.8C19 8.5 22.5 5.5 27 7c.5 4.5-4 8-11 10 .6 3.5.6 6.5 0 11Z" fill="currentColor"/></svg>
        </div>
        <figcaption><span class="caption-spark" aria-hidden="true">✧</span> 古明地恋 · 同人插画</figcaption>
      </figure>
    </section>

    <section class="page-section" aria-labelledby="portal-title">
      <div class="section-heading">
        <div>
          <p class="section-label" lang="en">Explore</p>
          <h2 id="portal-title">庭院导览</h2>
        </div>
        <a class="text-link overview-link" href="cv.html">
          <span>可打印概览</span>
          ${arrowUpRight}
        </a>
      </div>
      <div class="portal-grid">
        <article class="portal-card">
          <div class="portal-head">
            <span class="portal-kicker" lang="en">Research</span>
            <div class="portal-thumb">
              <img src="assets/prop-optical-lens.webp" alt="" width="460" height="406" loading="lazy">
            </div>
          </div>
          <h3><a class="portal-title-link" href="research/index.html">研究与论文</a></h3>
          <p>当前主攻大语言模型与推理实践，同时保留过往发表于 ICIG 2026 的图像复原论文与全天候退化互动示意。</p>
          <div class="portal-foot">
            <span class="portal-meta">LLM · ICIG 2026 已发表</span>
            <a class="text-link" href="research/index.html"><span>前往研究页</span>${arrowRight}</a>
          </div>
        </article>

        <article class="portal-card">
          <div class="portal-head">
            <span class="portal-kicker" lang="en">Interests</span>
            <div class="portal-thumb is-pixel" data-pixel-hop="true">
              <img src="assets/koishi-pixel-walk.webp" alt="像素风格的古明地恋提灯漫步" width="405" height="560" loading="lazy">
            </div>
          </div>
          <h3><a class="portal-title-link" href="interests/index.html">兴趣收藏室</a></h3>
          <p>拆分为游戏、音乐、动漫三个独立分馆，收录 ${totalInterestEntries} 项代表收藏，支持按分类筛选并持续记录新入坑的作品。</p>
          <div class="portal-sublinks">
            ${profile.interests.map(item => `<a href="interests/${escape(item.slug)}/index.html">${escape(item.category)} (${item.entries.length})</a>`).join("\n            ")}
          </div>
        </article>

        <article class="portal-card">
          <div class="portal-head">
            <span class="portal-kicker" lang="en">Notebook</span>
            <div class="portal-thumb">
              <img src="assets/prop-garden-notebook.webp" alt="" width="460" height="411" loading="lazy">
            </div>
          </div>
          <h3><a class="portal-title-link" href="notes/index.html">学习札记</a></h3>
          <p>围绕大模型工程实验、论文阅读取舍与日常灵感，把零散的想法慢慢沉淀成可回看的笔记。</p>
          <div class="portal-foot">
            <span class="portal-meta">${profile.notes.length} 个主题方向</span>
            <a class="text-link" href="notes/index.html"><span>翻开札记</span>${arrowRight}</a>
          </div>
        </article>

        <article class="portal-card">
          <div class="portal-head">
            <span class="portal-kicker" lang="en">About</span>
            <div class="portal-thumb">
              <img src="assets/koishi-exlibris-stamp.webp" alt="" width="560" height="559" loading="lazy">
            </div>
          </div>
          <h3><a class="portal-title-link" href="about/index.html">庭院的主人</a></h3>
          <p>关于 Sunrikis 与「无意识庭院」的来历，以及站内 6 种不同画风古明地恋插画的完整陈列图鉴。</p>
          <div class="portal-foot">
            <span class="portal-meta">自述 · ${profile.artworks.length} 幅画风图鉴</span>
            <a class="text-link" href="about/index.html"><span>认识主人</span>${arrowRight}</a>
          </div>
        </article>
      </div>
    </section>

    <section class="page-section" aria-labelledby="spotlight-title">
      <div class="section-heading">
        <div>
          <p class="section-label" lang="en">Spotlight</p>
          <h2 id="spotlight-title">近况与分馆直达</h2>
        </div>
      </div>
      <div class="spotlight-grid">
        <article class="spotlight-research">
          <p class="focus-badge">${escape(profile.currentFocus.label)} · ${escape(profile.currentFocus.title)}</p>
          <h3>${escape(profile.currentFocus.description)}</h3>
          <div class="spotlight-paper">
            <p class="paper-status">${escape(primaryPaper.venue)} ${escape(primaryPaper.year)} · ${escape(primaryPaper.status)}</p>
            <p class="spotlight-paper-title" lang="en"><a class="paper-title-link" href="${escape(primaryPaper.url)}" target="_blank" rel="noopener noreferrer">${escape(primaryPaper.title)}</a></p>
            <div class="spotlight-actions">
              <a class="paper-link" href="${escape(primaryPaper.url)}" target="_blank" rel="noopener noreferrer"><span>阅读论文 · ${escape(primaryPaper.publisher)}</span>${arrowUpRight}</a>
              <a class="text-link" href="research/index.html"><span>体验退化对比</span>${arrowRight}</a>
            </div>
          </div>
        </article>

        <div class="channel-stack">
          ${profile.interests.map(item => `<a class="channel-row" href="interests/${escape(item.slug)}/index.html">
            <div class="channel-thumb">
              <img src="${escape(item.art)}" alt="" width="${escape(item.artWidth)}" height="${escape(item.artHeight)}" loading="lazy">
            </div>
            <div class="channel-copy">
              <p class="channel-kicker">${escape(item.category)}分馆 · ${item.entries.length} 项</p>
              <h3>${escape(item.title)}</h3>
              <p>${escape(item.lead)}</p>
            </div>
            <span class="channel-go" aria-hidden="true">${arrowRight}</span>
          </a>`).join("\n          ")}
        </div>
      </div>
    </section>`;

writePage("index.html", renderShell({
  title: `${profile.name} · ${profile.siteName}`,
  description: profile.description,
  activeNav: "home",
  prefix: "",
  bodyHtml: homeBody
}));

// ── 2. Research Page (research/index.html) ───────────────
const researchBody = `    <section id="top" class="subpage-hero" aria-labelledby="page-title">
      ${renderBreadcrumb([{ label: "首页", href: "../index.html" }, { label: "研究与论文" }])}
      <div class="subpage-hero-row">
        <div>
          <p class="section-label" lang="en">Research</p>
          <h1 id="page-title">研究与论文</h1>
          <p class="subpage-lead">当前精力转向大模型与推理实践；同时在这里完整保留过往计算机视觉阶段的已发表论文与可交互视觉退化示意。</p>
        </div>
        <a class="text-link overview-link" href="../cv.html">
          <span>可打印概览</span>
          ${arrowUpRight}
        </a>
      </div>
    </section>

    <section class="page-section subpage-section" aria-label="研究内容">
      <div class="focus-banner">
        <p class="focus-badge">${escape(profile.currentFocus.label)}</p>
        <div class="focus-body">
          <h2>${escape(profile.currentFocus.title)}</h2>
          <p>${escape(profile.currentFocus.description)}</p>
        </div>
      </div>
      ${renderPublicationCards("../")}
      ${renderComparisonLab("../")}
    </section>`;

writePage("research/index.html", renderShell({
  title: `研究与论文 · ${profile.name}`,
  description: "Sunrikis 的研究方向（大语言模型）与过往计算机视觉已发表论文及全天候退化对比实验。",
  activeNav: "research",
  prefix: "../",
  bodyHtml: researchBody
}));

// ── 3. Interests Hub (interests/index.html) ──────────────
const interestsHubBody = `    <section id="top" class="subpage-hero" aria-labelledby="page-title">
      ${renderBreadcrumb([{ label: "首页", href: "../index.html" }, { label: "兴趣与日常" }])}
      <div class="subpage-hero-row">
        <div>
          <p class="section-label" lang="en">Interests</p>
          <h1 id="page-title">兴趣收藏室</h1>
          <p class="subpage-lead">把研究之外的热爱拆成三个独立分馆。点击任一分馆，即可按题材浏览每一款游戏、社团歌单或番剧的详细清单。</p>
        </div>
        <p class="section-note">当前共收录 ${totalInterestEntries} 项 · 持续扩充</p>
      </div>
      ${renderInterestSubnav("all", "../")}
    </section>

    <section class="page-section subpage-section" aria-label="兴趣分馆总览">
      <div class="interest-grid">
        ${profile.interests.map(item => `<article class="interest-card">
          <div class="interest-head">
            <p class="interest-category">${escape(item.category)}</p>
            <div class="${escape(item.artClass || "interest-art")}"${item.interactive ? ' data-pixel-hop="true"' : ""}>
              <img src="../${escape(item.art)}" alt="${escape(item.artAlt)}" width="${escape(item.artWidth)}" height="${escape(item.artHeight)}" loading="lazy">
            </div>
          </div>
          <h2><a class="portal-title-link" href="${escape(item.slug)}/index.html">${escape(item.title)}</a></h2>
          <p>${escape(item.description)}</p>
          <dl class="interest-highlights">
            ${item.highlights.map(group => `<div class="interest-highlight">
              <dt>${escape(group.label)}</dt>
              <dd>${escape(group.items)}</dd>
            </div>`).join("\n            ")}
          </dl>
          <ul class="interest-tags" aria-label="${escape(item.category)}关键词">
            ${item.tags.map(tag => `<li>${escape(tag)}</li>`).join("\n            ")}
          </ul>
          <div class="interest-card-foot">
            <a class="paper-link" href="${escape(item.slug)}/index.html">
              <span>进入${escape(item.category)}分馆（${item.entries.length}）</span>
              ${arrowRight}
            </a>
          </div>
        </article>`).join("\n        ")}
      </div>
    </section>`;

writePage("interests/index.html", renderShell({
  title: `兴趣收藏室 · ${profile.name}`,
  description: "Sunrikis 的兴趣总览：游戏、音乐与动漫三大独立分馆。",
  activeNav: "interests",
  prefix: "../",
  bodyHtml: interestsHubBody
}));

// ── 4. Individual Interest Subpages (games / music / anime) ──
for (const item of profile.interests) {
  const counts = {};
  for (const entry of item.entries) {
    counts[entry.group] = (counts[entry.group] || 0) + 1;
  }

  const subBody = `    <section id="top" class="subpage-hero channel-hero" aria-labelledby="page-title">
      ${renderBreadcrumb([
        { label: "首页", href: "../../index.html" },
        { label: "兴趣与日常", href: "../index.html" },
        { label: item.category }
      ])}
      <div class="channel-hero-inner">
        <div class="channel-hero-copy">
          <p class="section-label" lang="en">Interests · ${escape(item.en)}</p>
          <h1 id="page-title">${escape(item.category)} · ${escape(item.title)}</h1>
          <p class="subpage-lead">${escape(item.description)}</p>
          <ul class="interest-tags" aria-label="${escape(item.category)}风格标签">
            ${item.tags.map(tag => `<li>${escape(tag)}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="channel-hero-art${item.interactive ? " is-pixel" : ""}"${item.interactive ? ' data-pixel-hop="true"' : ""}>
          <img src="../../${escape(item.art)}" alt="${escape(item.artAlt)}" width="${escape(item.artWidth)}" height="${escape(item.artHeight)}" fetchpriority="high">
        </div>
      </div>
      ${renderInterestSubnav(item.slug, "../../")}
    </section>

    <section class="page-section subpage-section" aria-labelledby="entries-heading">
      <div class="catalog-toolbar">
        <div>
          <h2 id="entries-heading">代表收藏清单</h2>
          <p class="catalog-status" id="filter-status">共收录 ${item.entries.length} 项代表记录，后续可随时补充具体单篇感想。</p>
        </div>
        <div class="filter-bar" id="filter-bar" role="group" aria-label="按分类筛选${escape(item.category)}" hidden>
          <button type="button" data-filter="all" aria-pressed="true">全部 (${item.entries.length})</button>
          ${item.groups.map(group => `<button type="button" data-filter="${escape(group)}" aria-pressed="false">${escape(group)} (${counts[group] || 0})</button>`).join("\n          ")}
        </div>
      </div>
      <div class="entry-grid" id="entry-grid">
        ${item.entries.map(entry => `<article class="entry-card" data-entry-group="${escape(entry.group)}">
          <p class="entry-group">${escape(entry.group)}</p>
          <h3>${escape(entry.title)}</h3>
          <p>${escape(entry.note)}</p>
          <ul class="interest-tags" aria-label="标签">
            ${entry.tags.map(tag => `<li>${escape(tag)}</li>`).join("\n            ")}
          </ul>
        </article>`).join("\n        ")}
      </div>
    </section>`;

  writePage(`interests/${item.slug}/index.html`, renderShell({
    title: `${item.category}分馆 · ${profile.name}`,
    description: `${profile.name} 的${item.category}收藏清单：${item.lead}`,
    activeNav: "interests",
    prefix: "../../",
    bodyHtml: subBody
  }));
}

// ── 5. Notes Page (notes/index.html) ─────────────────────
const notesBody = `    <section id="top" class="subpage-hero" aria-labelledby="page-title">
      ${renderBreadcrumb([{ label: "首页", href: "../index.html" }, { label: "学习札记" }])}
      <div class="subpage-hero-row">
        <div class="heading-with-prop">
          <div>
            <p class="section-label" lang="en">Notebook</p>
            <h1 id="page-title">学习札记</h1>
          </div>
          <img class="heading-prop" src="../assets/prop-garden-notebook.webp" alt="" width="460" height="411" fetchpriority="high">
        </div>
        <p class="section-note">大模型实践 · 方法阅读 · 日常摘录</p>
      </div>
      <p class="subpage-lead">把大模型实验中的小验证、论文阅读里的取舍直觉，以及平时随手记下的语言表达与作品细节分类安放。</p>
    </section>

    <section class="page-section subpage-section" aria-label="札记主题">
      <div class="note-grid">
        ${profile.notes.map(note => `<article class="note">
          <p class="note-category">${escape(note.category)}</p>
          <h2>${escape(note.title)}</h2>
          <p>${escape(note.description)}</p>${note.topics && note.topics.length ? `
          <ul class="interest-tags" aria-label="主题方向">
            ${note.topics.map(topic => `<li>${escape(topic)}</li>`).join("\n            ")}
          </ul>` : ""}
        </article>`).join("\n        ")}
      </div>
    </section>`;

writePage("notes/index.html", renderShell({
  title: `学习札记 · ${profile.name}`,
  description: "Sunrikis 的学习札记：大模型与实践、论文与方法、日常积累。",
  activeNav: "notes",
  prefix: "../",
  bodyHtml: notesBody
}));

// ── 6. About Page (about/index.html) ─────────────────────
const aboutBody = `    <section id="top" class="subpage-hero" aria-labelledby="page-title">
      ${renderBreadcrumb([{ label: "首页", href: "../index.html" }, { label: "关于" }])}
      <div class="subpage-hero-row">
        <div>
          <p class="section-label" lang="en">About</p>
          <h1 id="page-title">关于无意识庭院</h1>
        </div>
        <a class="text-link overview-link" href="../cv.html">
          <span>可打印概览</span>
          ${arrowUpRight}
        </a>
      </div>
    </section>

    <section class="page-section subpage-section about" aria-labelledby="about-card-title">
      <svg class="about-ornament" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <path d="M-20 185C45 140 92 175 135 128c32-36 16-84-20-82-32 2-38 42-10 66 44 37 128 16 195-56" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>
        <path d="M168 158c3-18 8-30 16-42-22-14-34-31-28-47 16-4 28 8 36 22 12-10 27-19 42-11-2 17-18 28-44 33-4 14-8 27-12 45Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/>
        <path d="M242 186c2-11 5-19 10-27-14-9-22-20-18-30 10-3 18 5 23 14 8-6 17-12 27-7-1 11-11 18-28 21-3 9-5 17-8 29Z" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" opacity=".75"/>
      </svg>
      <div class="about-title">
        <p class="section-label" lang="en">Host</p>
        <h2 id="about-card-title">庭院的主人</h2>
        <p class="about-motto" aria-hidden="true"><span>✦</span> 银杏、代码与清晰的思路</p>
        <img class="about-seal" src="../assets/koishi-exlibris-stamp.webp" alt="复古藏书票风格的古明地恋与光学棱镜印章" width="560" height="559" loading="lazy">
      </div>
      <div class="about-copy">
        ${paragraphs(profile.bio).split("\n").join("\n        ")}
      </div>
      <figure class="about-figure">
        <img src="../assets/koishi-watercolor-sketch.webp" alt="淡彩水彩手绘风格的古明地恋戴着银杏草帽，怀抱素描本微笑" width="397" height="840" loading="lazy">
      </figure>
    </section>

    <section class="page-section" aria-labelledby="gallery-title">
      <div class="section-heading">
        <div>
          <p class="section-label" lang="en">Gallery</p>
          <h2 id="gallery-title">庭院画风图鉴</h2>
        </div>
        <p class="section-note">全站 6 种不同画风的古明地恋同人插画（非站主肖像）</p>
      </div>
      <div class="gallery-grid">
        ${profile.artworks.map(art => `<figure class="gallery-card">
          <div class="gallery-frame is-${escape(art.mode)}">
            <img src="../${escape(art.src)}" alt="${escape(art.alt)}" width="${escape(art.width)}" height="${escape(art.height)}" loading="lazy">
          </div>
          <figcaption>
            <span class="gallery-style">${escape(art.style)}</span>
            <strong>${escape(art.title)}</strong>
          </figcaption>
        </figure>`).join("\n        ")}
      </div>
    </section>`;

writePage("about/index.html", renderShell({
  title: `关于 · ${profile.name}`,
  description: "关于 Sunrikis 与无意识庭院，以及站内多画风古明地恋插画图鉴。",
  activeNav: "about",
  prefix: "../",
  bodyHtml: aboutBody
}));

// ── 7. Not Found Page (404.html) ─────────────────────────
const notFoundBody = `    <section id="top" class="not-found" aria-labelledby="page-title">
      <img class="not-found-art" src="/assets/koishi-chibi-peeker.webp" alt="Q版古明地恋眨眼探头" width="640" height="545">
      <p class="section-label" lang="en">404 · Lost in the Garden</p>
      <h1 id="page-title">这一页好像藏进了银杏叶里</h1>
      <p class="subpage-lead">访问的地址不存在或已经搬到新的分馆路径，可以从下面直接回到庭院首页或逛逛兴趣收藏室。</p>
      <div class="hero-actions not-found-actions">
        <a class="button primary" href="/"><span>回到庭院首页</span>${arrowRight}</a>
        <a class="text-link" href="/interests/index.html"><span>前往兴趣收藏室</span>${arrowRight}</a>
      </div>
    </section>`;

writePage("404.html", renderShell({
  title: `页面未找到 · ${profile.name}`,
  description: "页面未找到，返回 Sunrikis 无意识庭院首页。",
  activeNav: "",
  prefix: "",
  bodyHtml: notFoundBody,
  is404: true
}));

// ── 8. Printable Overview (cv.html) ──────────────────────
const overview = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(profile.name)} · 主题概览</title>
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/styles.css?v=${VERSION}">
  <script>
    try {
      const theme = localStorage.getItem("theme");
      if (theme === "dark" || (!theme && matchMedia("(prefers-color-scheme: dark)").matches)) {
        document.documentElement.dataset.theme = "dark";
      }
    } catch {}
  </script>
  <style>
    .overview-wrap { width: min(92%, 820px); margin: clamp(28px, 5vw, 56px) auto; }
    .overview-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 24px; }
    .overview-sheet {
      padding: clamp(28px, 5vw, 56px);
      border: 1px solid var(--line);
      border-radius: 24px;
      background: var(--surface);
      box-shadow: var(--shadow-md);
    }
    .overview-sheet header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--line);
    }
    .overview-seal {
      width: 88px;
      height: auto;
      flex: none;
      opacity: .92;
      filter: drop-shadow(0 4px 10px rgba(24, 46, 32, .12));
    }
    .overview-sheet h1 {
      font: italic 700 clamp(40px, 6.5vw, 72px)/1.02 var(--serif-latin);
      margin-bottom: 12px;
      letter-spacing: -.02em;
    }
    .overview-sheet header p { color: var(--accent); font-size: 17px; font-weight: 500; }
    .overview-sheet section { margin-top: 30px; }
    .overview-sheet h2 {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 24px;
      margin: 0 0 14px;
    }
    .overview-sheet h2::before {
      width: 18px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--gold-bright), var(--accent));
      content: "";
    }
    .overview-sheet article {
      break-inside: avoid;
      padding: 16px 20px;
      border: 1px solid var(--line);
      border-radius: 14px;
      background: color-mix(in srgb, var(--page) 55%, var(--surface));
      margin-bottom: 12px;
    }
    .overview-sheet h3 { font-size: 19px; font-family: var(--serif); margin-bottom: 4px; }
    .overview-sheet article h3[lang="en"] { font-family: var(--serif-latin); }
    .overview-sheet article p, .overview-sheet > section > p { color: var(--muted); }
    .overview-sheet p + p { margin-top: 10px; }
    .overview-sublist { margin-top: 8px; font-size: 16px; color: var(--muted); }
    .overview-sublist strong { color: var(--accent); font-weight: 600; }
    .overview-doi { display: inline-block; margin-top: 6px; color: var(--accent); font-size: 16px; word-break: break-all; }
    @media (max-width: 520px) {
      .overview-seal { width: 68px; }
    }
    @media print {
      @page { margin: 16mm; }
      body { background: white; color: black; font-size: 11pt; line-height: 1.55; }
      .overview-wrap { width: 100%; margin: 0; }
      .overview-actions { display: none; }
      .overview-sheet { padding: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
      .overview-sheet header { border-bottom: 1px solid #bbb; padding-bottom: 12pt; }
      .overview-seal { width: 58pt; filter: none; }
      .overview-sheet h1 { font-size: 28pt; color: black; }
      .overview-sheet header p { color: #333; font-size: 11pt; }
      .overview-sheet h2 { font-size: 14pt; color: black; break-after: avoid; margin-top: 16pt; }
      .overview-sheet h2::before { display: none; }
      .overview-sheet article { padding: 0; border: 0; background: transparent; margin-bottom: 10pt; }
      .overview-sheet h3 { font-size: 11.5pt; color: black; }
      .overview-sheet article p, .overview-sheet > section > p, .overview-sublist { color: #333; font-size: 10pt; }
      .overview-sublist strong { color: black; }
      .overview-doi { color: #222; font-size: 9.5pt; text-decoration: none; }
    }
  </style>
</head>
<body>
  <main class="overview-wrap">
    <div class="overview-actions">
      <a class="text-link" href="index.html">← 返回个人主页</a>
      <button class="button primary" type="button" onclick="window.print()">打印 / 保存 PDF</button>
    </div>
    <div class="overview-sheet">
      <header>
        <div>
          <h1>${escape(profile.name)}</h1>
          <p>${escape(profile.role)}</p>
        </div>
        <img class="overview-seal" src="assets/koishi-exlibris-stamp.webp" alt="无意识庭院藏书票印章" width="560" height="559">
      </header>
      <section>
        <h2>关于</h2>
        ${paragraphs(profile.bio).split("\n").join("\n        ")}
      </section>
      <section>
        <h2>研究与论文</h2>${profile.currentFocus ? `
        <article>
          <h3>${escape(profile.currentFocus.label)} · ${escape(profile.currentFocus.title)}</h3>
          <p>${escape(profile.currentFocus.description)}</p>
        </article>` : ""}
        ${profile.publications.map(paper => `<article>
          <h3 lang="en">${escape(paper.title)}</h3>
          <p>${conference(paper)} · ${escape(paper.status)}${paper.note ? ` · ${escape(paper.note)}` : ""}</p>${paper.url ? `
          <a class="overview-doi" href="${escape(paper.url)}" target="_blank" rel="noopener noreferrer">${escape(paper.url)}</a>` : ""}
        </article>`).join("\n        ")}
      </section>
      <section>
        <h2>兴趣与日常</h2>
        ${profile.interests.map(item => `<article>
          <h3>${escape(item.category)} · ${escape(item.title)}</h3>
          <p>${escape(item.description)}</p>${item.highlights && item.highlights.length ? `
          <p class="overview-sublist">${item.highlights.map(group => `<strong>${escape(group.label)}：</strong>${escape(group.items)}`).join(" ｜ ")}</p>` : ""}
        </article>`).join("\n        ")}
      </section>
      <section>
        <h2>学习札记</h2>
        ${profile.notes.map(note => `<article>
          <h3>${escape(note.category)} · ${escape(note.title)}</h3>
          <p>${escape(note.description)}</p>
        </article>`).join("\n        ")}
      </section>
    </div>
  </main>
</body>
</html>
`;
writePage("cv.html", overview);
console.log("Generated all 10 multi-page static routes and printable overview.");
