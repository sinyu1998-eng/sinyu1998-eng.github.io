/* ============================================================
 * views/main.js — 主站视图（浅色米纸主题）
 * 职责：只渲染主站 HTML；交互由 app.js 统一委托。
 * ============================================================ */
window.MainView = (function () {
  'use strict';
  const D = window.DATA, U = window.Utils, R = window.Router;
  const t = U.t, esc = U.esc, pick = U.pick;

  function render() {
    return [
      renderHero(),
      renderLayers(),
      renderSites(),
      renderAgents(),
      renderPricing(),
      renderFaq(),
      renderFooter()
    ].join('');
  }

  function renderHero() {
    const h = D.MAIN.hero;
    return `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${esc(t(h.eyebrow))}</span>
          <h1 class="hero-title">${esc(t(h.title1))}<br><span class="accent">${esc(t(h.title2))}</span></h1>
          <p class="hero-lead">${esc(t(h.lead))}</p>
          <p class="hero-note"><span class="dot"></span>${esc(t(h.note))}</p>
          <div class="hero-cta">
            <a class="btn btn-solid" href="${R.linkApp()}">${esc(t(h.ctaPrimary))} <span>→</span></a>
            <a class="btn btn-line" href="#sites">${esc(t(h.ctaSecondary))}</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="stack-preview">
            ${D.LAYERS.map(layer => `
              <a class="stack-row tone-${layer.tone}" href="${layer.link}">
                <span class="stack-icon">${layer.icon}</span>
                <span class="stack-body">
                  <b>${esc(t(layer.role))}</b>
                  <span>${esc(t(layer.does))}</span>
                </span>
                <span class="stack-num">${layer.num}</span>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  }

  function renderLayers() {
    const s = D.MAIN.layers;
    return `
    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">${esc(t(s.eyebrow))}</span>
          <h2 class="sec-title">${esc(t(s.title))}</h2>
          <p class="sec-sub">${esc(t(s.sub))}</p>
        </div>
        <div class="layer-grid">
          ${D.LAYERS.map(layer => `
            <article class="layer-card tone-${layer.tone}">
              <div class="layer-top">
                <span class="layer-icon">${layer.icon}</span>
                <span class="layer-num">${layer.num}</span>
              </div>
              <h3>${esc(t(layer.role))}<span class="layer-does">${esc(t(layer.does))}</span></h3>
              <p>${esc(t(layer.desc))}</p>
              <a class="layer-link" href="${layer.link}">${esc(t(layer.cta))} →</a>
            </article>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderSites() {
    const s = D.MAIN.sites;
    return `
    <section class="section" id="sites">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">${esc(t(s.eyebrow))}</span>
          <h2 class="sec-title">${esc(t(s.title))}</h2>
          <p class="sec-sub">${esc(t(s.sub))}</p>
        </div>
        <div class="site-grid">
          ${D.SUBS.map(site => `
            <a class="site-card tone-${site.tone}" href="${R.linkSub(site.id)}">
              <span class="site-icon">${site.icon}</span>
              <span class="site-name">${esc(t(site.name))}</span>
              <span class="site-role">${esc(t(site.role))}</span>
              <span class="site-domain">${esc(site.domain)}</span>
              <span class="site-go">${site.num} →</span>
            </a>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderAgents() {
    const s = D.MAIN.agents;
    return `
    <section class="section section-tint">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">${esc(t(s.eyebrow))}</span>
          <h2 class="sec-title">${esc(t(s.title))}</h2>
          <p class="sec-sub">${esc(t(s.sub))}</p>
        </div>
        <div class="agent-grid">
          ${s.items.map(a => `
            <div class="agent-card">
              <span class="agent-icon">${a.icon}</span>
              <div><h3>${esc(t(a.name))}</h3><p>${esc(t(a.desc))}</p></div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderPricing() {
    const s = D.MAIN.pricing;
    return `
    <section class="section" id="pricing">
      <div class="wrap">
        <div class="sec-head">
          <span class="eyebrow">${esc(t(s.eyebrow))}</span>
          <h2 class="sec-title">${esc(t(s.title))}</h2>
          <p class="sec-sub">${esc(t(s.sub))}</p>
        </div>
        <div class="price-grid">
          ${s.plans.map(p => `
            <div class="price-card ${p.featured ? 'featured' : ''}">
              <div class="price-name">${esc(t(p.name))}</div>
              <div class="price-value">${esc(t(p.price))}</div>
              <ul>${p.features.map(f => `<li>${esc(t(f))}</li>`).join('')}</ul>
              <a class="price-btn ${p.featured ? 'solid' : ''}" href="${R.linkApp()}">${esc(pick('进入操作台','Open console'))} →</a>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderFaq() {
    const s = D.MAIN.faq;
    return `
    <section class="section section-tint">
      <div class="wrap-narrow">
        <div class="sec-head">
          <span class="eyebrow">${esc(t(s.eyebrow))}</span>
          <h2 class="sec-title">${esc(t(s.title))}</h2>
        </div>
        <div class="faq-list">
          ${s.items.map(f => `
            <div class="faq-item">
              <h3>${esc(t(f.q))}</h3>
              <p>${esc(t(f.a))}</p>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  }

  function renderFooter() {
    return `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div class="footer-brand">${esc(t(D.BRAND.name))} · ${esc(t(D.BRAND.product))}</div>
        <div class="footer-note">${esc(t(D.BRAND.entity))} · ${esc(pick('一张网，从一个人的一个角色开始','One network, one role at a time'))}</div>
        <div class="footer-links">
          <a href="${R.linkApp()}">${esc(pick('操作台','Console'))} ↗</a>
          <a href="https://${D.BRAND.domain}" target="_blank" rel="noopener">${D.BRAND.domain} ↗</a>
        </div>
      </div>
    </footer>`;
  }

  return { render };
})();
