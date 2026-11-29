/* ============================================================
 * views/sub.js — 分站视图（每个角色一个独立站的外观）
 * 职责：渲染单个分站；由 app.js 传入 site 对象。
 * ============================================================ */
window.SubView = (function () {
  'use strict';
  const D = window.DATA, U = window.Utils, R = window.Router;
  const t = U.t, esc = U.esc, pick = U.pick;

  function render(site) {
    return [
      renderTopbar(site),
      renderHero(site),
      renderFeatures(site),
      renderBridge(site),
      renderFooter(site)
    ].join('');
  }

  /* 分站自己的顶栏：品牌换成该分站，但保留回主站入口 */
  function renderTopbar(site) {
    return `
    <header class="sub-topbar tone-${site.tone}">
      <div class="wrap sub-topbar-inner">
        <a class="sub-brand" href="${R.linkMain()}">
          <span class="sub-brand-icon">${site.icon}</span>
          <span>${esc(t(site.name))}</span>
        </a>
        <nav class="sub-nav">
          <a href="${R.linkMain()}">${esc(pick('主站','Main site'))}</a>
          <a href="#features">${esc(pick('能力','Features'))}</a>
          <a href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('操作台','Console'))}</a>
        </nav>
        <a class="sub-enter" href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('进入操作台','Open console'))} →</a>
      </div>
    </header>`;
  }

  function renderHero(site) {
    return `
    <section class="sub-hero tone-${site.tone}">
      <div class="wrap sub-hero-grid">
        <div>
          <div class="sub-crumb">
            <a href="${R.linkMain()}">${esc(t(D.BRAND.name))}</a> / ${esc(t(site.name))}
            <span class="sub-domain">${esc(site.domain)}</span>
          </div>
          <span class="eyebrow">${esc(t(site.role))}</span>
          <h1 class="sub-title">${esc(t(site.hero))}</h1>
          <p class="sub-tagline">${esc(t(site.tagline))}</p>
          <p class="sub-intro">${esc(t(site.intro))}</p>
          <div class="sub-cta">
            <a class="btn btn-solid" href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('进入操作台','Open console'))} →</a>
            <a class="btn btn-line" href="${R.linkMain()}">${esc(pick('返回主站','Back to main'))}</a>
          </div>
        </div>
        <div class="sub-hero-art">
          <div class="sub-art-card">
            <div class="art-label">${esc(pick('这个角色在操作台里','This role in the console'))}</div>
            <div class="art-row"><span>${site.icon}</span> ${esc(t(site.role))}</div>
            <div class="art-row muted">⇄ ${esc(pick('共用同一套数据','Shares one dataset'))}</div>
            <div class="art-row muted">⛓ ${esc(pick('每一步可复算','Every step recomputable'))}</div>
            <a class="art-link" href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('打开对应模块','Open the module'))} →</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function renderFeatures(site) {
    return `
    <section class="section" id="features">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">${esc(pick('这个站能做什么','WHAT THIS SITE DOES'))}</span>
          <h2 class="sec-title">${esc(t(site.tagline))}</h2>
        </div>
        <div class="feature-grid">
          ${site.features.map((f, i) => `
            <article class="feature-card">
              <span class="feature-num">0${i + 1}</span>
              <h3>${esc(t(f.h))}</h3>
              <p>${esc(t(f.d))}</p>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
  }

  /* 桥接区：清楚告诉朋友分站和操作台是一体的 */
  function renderBridge(site) {
    return `
    <section class="bridge-section">
      <div class="wrap bridge-inner">
        <div class="bridge-text">
          <span class="eyebrow">${esc(pick('三层协同','THREE LAYERS'))}</span>
          <h2>${esc(pick('这个站是对外的脸，操作台是背后的手','This site is the face; the console is the hands'))}</h2>
          <p>${esc(pick('分站负责被看见，主站负责被信任，操作台把询盘变成订单。你在分站留的信息，直接进入操作台的工作流。','Sub-sites get discovered, the main site earns trust, and the console turns inquiries into orders. What you leave here flows straight into the console.'))}</p>
        </div>
        <div class="bridge-actions">
          <a class="btn btn-solid" href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('进操作台看看','See the console'))} →</a>
          <a class="btn btn-line" href="${R.linkMain()}">${esc(pick('看完整三层','See all three layers'))}</a>
        </div>
      </div>
    </section>`;
  }

  function renderFooter(site) {
    return `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div class="footer-brand">${esc(t(site.name))} · ${esc(t(D.BRAND.product))}</div>
        <div class="footer-note">${esc(t(D.BRAND.entity))}</div>
        <div class="footer-links">
          <a href="${R.linkMain()}">${esc(pick('主站','Main'))} ↗</a>
          <a href="${R.linkApp(site.consoleModule, site.id)}">${esc(pick('操作台','Console'))} ↗</a>
        </div>
      </div>
    </footer>`;
  }

  return { render };
})();
