/* ============================================================
 * app.js — 渲染 + 语言切换 + 复制
 * 语言存 localStorage；事件用 view 级委托，重渲染不丢监听。
 * ============================================================ */
(function () {
  'use strict';
  const I = window.I18N;
  if (!I) { document.getElementById('view').innerHTML = '<p style="padding:40px">数据未加载</p>'; return; }

  const KEY = 'ww_lang';
  let lang = 'zh';
  try { lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'zh'; } catch (_) {}
  let L = I[lang];

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function render() {
    L = I[lang];
    const base = lang === 'en' ? '' : '/sellerpilot/';
    /* 英文版也部署在同一路径下，入口链接统一相对根路径 */
    const rel = (p) => p;

    document.getElementById('view').innerHTML = `
    <section class="hero" id="top">
      <div class="wrap">
        <div class="eyebrow">${esc(L.hero.eyebrow)}</div>
        <h1>${esc(L.hero.t1)}<br><span class="l2">${esc(L.hero.t2)}</span></h1>
        <p class="hero-lead">${esc(L.hero.lead)}</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="#apply">${esc(L.hero.cta1)} →</a>
          <a class="btn btn-ghost" href="#map">${esc(L.hero.cta2)}</a>
        </div>
        <div class="chips">${L.hero.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div>
      </div>
    </section>

    <section class="alt" id="product">
      <div class="wrap">
        <div class="eyebrow">${esc(L.pain.eyebrow)}</div>
        <h2 class="h2">${esc(L.pain.title)}</h2>
        <p class="sub">${esc(L.pain.sub)}</p>
        <div class="grid3">
          ${L.pain.items.map((p) => `
            <div class="pain-card">
              <div class="pain-icon">${esc(p.icon)}</div>
              <h3>${esc(p.h)}</h3>
              <p>${esc(p.d)}</p>
            </div>`).join('')}
        </div>
        <div class="divider"></div>
        <div class="eyebrow">${esc(L.product.eyebrow)}</div>
        <h2 class="h2">${esc(L.product.title)}</h2>
        <p class="sub">${esc(L.product.sub)}</p>
        <div class="grid3">
          ${L.product.items.map((p) => `
            <div class="cap-card">
              <div class="cap-num">${esc(p.num)}</div>
              <h3>${esc(p.h)}</h3>
              <p>${esc(p.d)}</p>
              <span class="cap-tag">${esc(p.tag)}</span>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="dark" id="scene">
      <div class="wrap">
        <div class="eyebrow">${esc(L.scene.eyebrow)}</div>
        <h2 class="h2">${esc(L.scene.title)}</h2>
        <div class="scene-grid">
          <ol class="scene-steps">${L.scene.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          <div class="scene-result">${esc(L.scene.result)}</div>
        </div>
      </div>
    </section>

    <section id="map">
      <div class="wrap">
        <div class="eyebrow">${esc(L.map.eyebrow)}</div>
        <h2 class="h2">${esc(L.map.title)}</h2>
        <p class="sub">${esc(L.map.sub)}</p>
        <div class="map-main">
          <div class="mm-label">${esc(L.map.main.label)}</div>
          <h3>${esc(L.map.main.h)}</h3>
          <p>${esc(L.map.main.d)}</p>
          <a class="btn btn-primary" href="#apply">${esc(L.map.main.cta)} →</a>
        </div>
        <div class="grid2">
          ${L.map.bases.map((b) => `
            <div class="base-card">
              <div class="b-label">${esc(b.label)}</div>
              <h4>${esc(b.h)}</h4>
              <p>${esc(b.d)}</p>
              <a class="b-link" href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.cta)} ↗</a>
            </div>`).join('')}
        </div>
        <div class="lab">
          <div class="mm-label">${esc(L.map.labs.label)}</div>
          <h4 class="lab-title">${esc(L.map.labs.title)}</h4>
          <div class="grid4">
            ${L.map.labs.items.map((it) => `
              <a class="lab-card" href="${esc(it.url)}" target="_blank" rel="noopener">
                <h5>${esc(it.h)}</h5>
                <p>${esc(it.d)}</p>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="alt" id="beta">
      <div class="wrap">
        <div class="eyebrow">${esc(L.beta.eyebrow)}</div>
        <h2 class="h2">${esc(L.beta.title)}</h2>
        <p class="sub">${esc(L.beta.sub)}</p>
        <table class="beta-table">
          <tbody>${L.beta.rows.map((r) => `<tr><th>${esc(r.k)}</th><td>${esc(r.v)}</td></tr>`).join('')}</tbody>
        </table>
        <h3 class="h3">${esc(L.beta.faqTitle)}</h3>
        <div class="faq-list">
          ${L.beta.faqs.map((f) => `
            <details class="faq-item">
              <summary>${esc(f.q)}<span class="faq-arrow">▾</span></summary>
              <p>${esc(f.a)}</p>
            </details>`).join('')}
        </div>
      </div>
    </section>

    <section id="apply">
      <div class="wrap apply-wrap">
        <div class="eyebrow">${esc(L.apply.eyebrow)}</div>
        <h2 class="h2">${esc(L.apply.title)}</h2>
        <p class="sub">${esc(L.apply.sub)}</p>
        <button class="btn btn-primary btn-big" id="applyCopy">${esc(L.apply.copyBtn)}</button>
        <p class="copy-tip">${esc(L.apply.copyTip)}</p>
        <p class="apply-contact">${esc(L.apply.contact)}</p>
      </div>
    </section>
  `;

    /* 顶部导航与页脚（不随 view 重渲染的骨架更新） */
    document.querySelectorAll('#nav a').forEach((a, i) => {
      const keys = ['product', 'map', 'beta', 'apply'];
      a.textContent = L.nav[keys[i]];
    });
    document.getElementById('navCta').textContent = L.nav.cta;
    document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中文';
    document.getElementById('footer').innerHTML = `
      <div class="wrap footer-in">
        <div class="f-slogan">${esc(L.foot.slogan)}</div>
        <div class="f-links">
          <span class="f-label">${esc(L.foot.links)}</span>
          <a href="/custom/" target="_blank" rel="noopener">Custom</a>
          <a href="/qianruhuang/" target="_blank" rel="noopener">Profile</a>
          <a href="/assistant/" target="_blank" rel="noopener">Assistant</a>
          <a href="/hayek/" target="_blank" rel="noopener">Hayek</a>
          <a href="/network/" target="_blank" rel="noopener">Network</a>
        </div>
        <div class="f-meta">
          <span class="f-brand">${esc(L.foot.brand)}</span>
          <span>${esc(L.foot.entity)}</span>
          <span class="f-note">${esc(L.foot.note)}</span>
        </div>
      </div>`;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh' ? 'SellerPilot — 外贸 AI 副驾 · 万物法则' : 'SellerPilot — Foreign-Trade AI Copilot · Wanwu Law';
  }

  /* 首次渲染 */
  render();

  /* 语言切换：重渲染 + 持久化 */
  document.getElementById('langToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem(KEY, lang); } catch (_) {}
    render();
    bindReveal();
  });

  /* 复制报名模板：view 级委托，重渲染不丢 */
  document.getElementById('view').addEventListener('click', async (e) => {
    const btn = e.target.closest('#applyCopy');
    if (!btn) return;
    const text = I.APPLY_TEXT[lang];
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      document.body.removeChild(ta);
    }
    if (ok) {
      btn.classList.add('copied');
      btn.textContent = L.apply.copied;
      setTimeout(() => { btn.classList.remove('copied'); render(); }, 1800);
    }
  });

  /* 进场动画 + 兜底 */
  function bindReveal() {
    const targets = document.querySelectorAll('.pain-card, .cap-card, .scene-steps, .scene-result, .map-main, .base-card, .lab-card, .beta-table, .faq-item, .apply-wrap > *');
    targets.forEach((el) => el.classList.add('reveal'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { threshold: 0.06 });
      targets.forEach((el) => io.observe(el));
      setTimeout(() => targets.forEach((el) => el.classList.add('in')), 1800);
    } else {
      targets.forEach((el) => el.classList.add('in'));
    }
  }
  bindReveal();

  const toTop = document.querySelector('.totop');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });
})();
