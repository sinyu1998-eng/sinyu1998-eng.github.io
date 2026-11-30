/* ============================================================
 * app.js — 渲染与交互协调
 * 职责：把 i18n 文案渲染成区块、绑定事件。数据见 data.js，
 *       文案见 i18n/*.js，通用工具见 utils.js。
 * ============================================================ */
(function (global) {
  'use strict';

  const D = global.DATA;
  const { t, esc, $, $$, getLang, setLang } = global.U;

  /* ---------- 顶部：公告 / 导航 / 语言下拉 ---------- */
  function headerHTML() {
    const navKeys = ['custom', 'model', 'categories', 'collection', 'process', 'capability', 'rfq', 'faq'];
    const links = navKeys.map(k =>
      `<a href="#${k}" class="nav-link" data-nav="${k}">${esc(t('nav.' + k))}</a>`
    ).join('');
    const cur = getLang();
    const options = D.LANGS.map(l =>
      `<option value="${l.code}" ${l.code === cur ? 'selected' : ''}>${esc(l.label)}</option>`
    ).join('');
    return `
      <div class="announce">${esc(t('announce'))}</div>
      <header class="top">
        <a class="logo" href="#top">Marguerite <span class="amp">&amp;</span> Asbury</a>
        <nav class="nav" id="nav">${links}</nav>
        <div class="top-actions">
          <label class="lang-select">
            <span class="globe">◎</span>
            <select id="langSelect" aria-label="Language">${options}</select>
          </label>
          <a href="#rfq" class="btn btn-sm">${esc(t('quote'))}</a>
        </div>
      </header>`;
  }

  /* ---------- Hero ---------- */
  function heroHTML() {
    const stats = [0, 1, 2, 3].map(i =>
      `<div class="stat"><div class="stat-num">${esc(t('hero.stats.' + i + '.num'))}</div><div class="stat-label">${esc(t('hero.stats.' + i + '.label'))}</div></div>`
    ).join('');
    return `
      <section class="hero" id="top">
        <div class="hero-inner">
          <div class="hero-copy">
            <div class="kicker">${esc(t('hero.kicker'))}</div>
            <h1>${esc(t('hero.title'))}</h1>
            <p class="hero-sub">${esc(t('hero.sub'))}</p>
            <div class="hero-cta">
              <a href="#rfq" class="btn">${esc(t('hero.cta1'))}</a>
              <a href="#custom" class="btn btn-ghost">${esc(t('hero.cta2'))}</a>
            </div>
          </div>
          <div class="hero-visual">
            <img src="img/hero.jpg" alt="Marguerite & Asbury" />
            <div class="hero-badge">${esc(t('brand.product'))}</div>
          </div>
        </div>
        <div class="stats">${stats}</div>
      </section>`;
  }

  /* ---------- 核心卖点：共享模板 ---------- */
  function customHTML() {
    const steps = [0, 1, 2, 3].map(i => `
      <div class="tpl-step">
        <div class="tpl-step-n">0${i + 1}</div>
        <h4>${esc(t('custom.steps.' + i + '.t'))}</h4>
        <p>${esc(t('custom.steps.' + i + '.d'))}</p>
      </div>`).join('');
    return `
      <section class="block custom" id="custom">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('custom.kicker'))}</div>
            <h2 class="title serif">${esc(t('custom.title'))}</h2>
            <p class="sec-intro">${esc(t('custom.intro'))}</p>
          </div>
          <div class="tpl-flow">
            ${steps}
            <div class="tpl-arrow">→</div>
          </div>
          <div class="tpl-bottom">
            <div class="tpl-curve">
              <div class="curve-row"><span class="curve-label">${esc(t('hero.stats.0.label'))}</span><span class="bar bar-high"></span></div>
              <div class="curve-row"><span class="curve-label">${esc(t('hero.stats.3.label'))}</span><span class="bar bar-low"></span></div>
            </div>
            <a href="#rfq" class="btn">${esc(t('custom.cta'))}</a>
          </div>
        </div>
      </section>`;
  }

  /* ---------- OEM / ODM ---------- */
  function modelHTML() {
    const one = (key, alt) => {
      const pts = [0, 1, 2].map(i => `<li>${esc(t('model.' + key + '.points.' + i))}</li>`).join('');
      return `
        <article class="model-card ${alt ? 'alt' : ''}">
          <div class="model-tag">${esc(t('model.' + key + '.tag'))}</div>
          <h3 class="model-who">${esc(t('model.' + key + '.who'))}</h3>
          <p class="model-desc">${esc(t('model.' + key + '.desc'))}</p>
          <ul class="model-points">${pts}</ul>
          <div class="model-fit">${esc(t('model.' + key + '.fit'))}</div>
        </article>`;
    };
    return `
      <section class="block" id="model">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('model.kicker'))}</div>
            <h2 class="title serif">${esc(t('model.title'))}</h2>
            <p class="sec-intro">${esc(t('model.intro'))}</p>
          </div>
          <div class="model-grid">${one('oem', false)}${one('odm', true)}</div>
          <p class="model-note">${esc(t('model.note'))}</p>
        </div>
      </section>`;
  }

  /* ---------- 品类 ---------- */
  function categoriesHTML() {
    const cards = D.CATEGORY_IMAGES.map((img, i) => `
      <article class="cat-card">
        <div class="cat-img"><img src="img/${esc(img)}" alt="${esc(t('categories.items.' + i + '.n'))}" loading="lazy" /></div>
        <div class="cat-body">
          <h3>${esc(t('categories.items.' + i + '.n'))}</h3>
          <p>${esc(t('categories.items.' + i + '.d'))}</p>
        </div>
      </article>`).join('');
    return `
      <section class="block band" id="categories">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('categories.kicker'))}</div>
            <h2 class="title serif">${esc(t('categories.title'))}</h2>
            <p class="sec-intro">${esc(t('categories.intro'))}</p>
          </div>
          <div class="cat-grid">${cards}</div>
        </div>
      </section>`;
  }

  /* ---------- Popular 热门滚动带（智能产品） ---------- */
  function popularHTML() {
    const cards = D.TOYS.map((toy, i) => `
      <article class="pop-card">
        <a href="#collection" class="pop-link" aria-label="${esc(t(toy.nameKey))}">
          <div class="pop-img"><img src="${esc(toy.img)}" alt="${esc(t(toy.nameKey))}" /></div>
          <div class="pop-body">
            <div class="pop-name">${esc(t(toy.nameKey))}</div>
            <div class="pop-price">¥${toy.tierDomestic[0]}<span> / ${esc(t('popular.startAt'))}</span></div>
            <div class="pop-moq">MOQ ${esc(toy.moq)} · ${esc(t('popular.moqShort'))}</div>
          </div>
        </a>
      </article>`).join('');
    return `
      <section class="popular" id="popular">
        <div class="wrap popular-head">
          <div>
            <div class="kicker">${esc(t('popular.kicker'))}</div>
            <h2 class="title serif">${esc(t('popular.title'))}</h2>
          </div>
          <div class="popular-arrows">
            <button type="button" id="popPrev" aria-label="prev">←</button>
            <button type="button" id="popNext" aria-label="next">→</button>
          </div>
        </div>
        <div class="popular-track" id="popularTrack">
          <div class="popular-row">${cards}${cards}</div>
        </div>
      </section>`;
  }

  /* ---------- AI 玩具商品线（可直接下单） ---------- */
  function collectionHTML() {
    const cards = D.TOYS.map((toy, i) => {
      const tiers = toy.tierQty.map((q, j) => {
        const dom = '¥' + toy.tierDomestic[j];
        const fob = toy.fobOnRequest ? esc(t('toys.fobOnRequest')) : '¥' + toy.tierFob[j];
        return `<div class="tier-col${j === toy.tierQty.length - 1 ? ' best' : ''}">
          <div class="tier-qty">${esc(q)}</div>
          <div class="tier-dom">${dom}</div>
          <div class="tier-fob">${fob}</div>
        </div>`;
      }).join('');
      const opts = toy.tierQty.map((q, j) =>
        `<option value="${j}">${esc(q)} · ${toy.tierDomestic[j]}</option>`
      ).join('');
      const sample = toy.sampleFee ? esc(t('toys.sample')) + ' ¥' + toy.sampleFee : '—';
      return `
        <article class="toy-card" data-toy="${i}">
          <div class="toy-img"><img src="${esc(toy.img)}" alt="${esc(t(toy.nameKey))}" loading="lazy" /></div>
          <div class="toy-body">
            <h3 class="toy-name">${esc(t(toy.nameKey))}</h3>
            <p class="toy-desc">${esc(t(toy.textKey + '.desc'))}</p>
            <div class="tier-table">
              <div class="tier-head">
                <span>${esc(t('toys.moqHead'))}</span>
                <span>${esc(t('toys.domesticHead'))}</span>
                <span>FOB</span>
              </div>
              <div class="tier-row">${tiers}</div>
            </div>
            <div class="toy-meta">
              <span>MOQ ${esc(toy.moq)}</span>
              <span>${esc(t('toys.leadtime'))}</span>
              <span>${sample}</span>
            </div>
            <div class="toy-buy">
              <select class="toy-tier" aria-label="${esc(t('toys.tierSelect'))}">${opts}</select>
              <button type="button" class="btn btn-sm toy-add" data-toy="${i}">${esc(t('toys.addBtn'))}</button>
            </div>
          </div>
        </article>`;
    }).join('');

    const mods = D.MODULES.map((m, i) => `
      <article class="module-card">
        <div class="module-img"><img src="${esc(m.img)}" alt="${esc(t(m.nameKey))}" loading="lazy" /></div>
        <div class="module-body">
          <div class="module-tier">${esc(m.tier)}</div>
          <h4>${esc(t(m.nameKey))}</h4>
          <p>${esc(t(m.textKey + '.desc'))}</p>
          <div class="module-price">
            <span>WiFi <strong>¥${m.wifi}</strong></span>
            <span>4G <strong>¥${m.fourG}</strong></span>
          </div>
        </div>
      </article>`).join('');

    return `
      <section class="block collection" id="collection">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('toys.kicker'))}</div>
            <h2 class="title serif">${esc(t('toys.title'))}</h2>
            <p class="sec-intro">${esc(t('toys.intro'))}</p>
          </div>
          <div class="toy-grid">${cards}</div>
          <div class="toys-foot">
            <span class="toy-cert">${esc(t('toys.cert'))}</span>
            <span class="toy-note">${esc(t('toys.note'))}</span>
          </div>
        </div>
      </section>
      <section class="block" id="modules">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('modules.kicker'))}</div>
            <h2 class="title serif">${esc(t('modules.title'))}</h2>
            <p class="sec-intro">${esc(t('modules.intro'))}</p>
          </div>
          <div class="module-grid">${mods}</div>
          <p class="model-note">${esc(t('modules.note'))}</p>
        </div>
      </section>
      <div class="basket-bar" id="basketBar" hidden>
        <span class="basket-count" id="basketCount"></span>
        <span class="basket-hint">${esc(t('basket.hint'))}</span>
        <button type="button" class="btn btn-sm btn-ghost" id="basketClear">${esc(t('basket.clear'))}</button>
        <button type="button" class="btn btn-sm" id="basketGo">${esc(t('basket.go'))}</button>
      </div>`;
  }

  /* ---------- 流程 ---------- */
  function processHTML() {
    const steps = [0,1,2,3,4,5,6,7].map(i => `
      <div class="step">
        <div class="step-n">0${i + 1}</div>
        <div class="step-body">
          <h4>${esc(t('process.steps.' + i + '.n'))}</h4>
          <p>${esc(t('process.steps.' + i + '.d'))}</p>
        </div>
      </div>`).join('');
    return `
      <section class="block" id="process">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('process.kicker'))}</div>
            <h2 class="title serif">${esc(t('process.title'))}</h2>
            <p class="sec-intro">${esc(t('process.intro'))}</p>
          </div>
          <div class="step-grid">${steps}</div>
        </div>
      </section>`;
  }

  /* ---------- 能力 ---------- */
  function capabilityHTML() {
    const icons = ['◈', '◇', '✦', '⊞', '◎', '✧'];
    const items = [0,1,2,3,4,5].map(i => `
      <article class="cap-card">
        <div class="cap-icon">${icons[i]}</div>
        <h3>${esc(t('capability.items.' + i + '.n'))}</h3>
        <p>${esc(t('capability.items.' + i + '.d'))}</p>
      </article>`).join('');
    return `
      <section class="block band" id="capability">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('capability.kicker'))}</div>
            <h2 class="title serif">${esc(t('capability.title'))}</h2>
          </div>
          <div class="cap-grid">${items}</div>
        </div>
      </section>`;
  }

  /* ---------- RFQ ---------- */
  function rfqHTML() {
    const f = 'rfq.fields.';
    const opts = [0,1,2,3,4,5,6].map(i => `<option value="${esc(t('rfq.categoryOptions.' + i))}">${esc(t('rfq.categoryOptions.' + i))}</option>`).join('');
    return `
      <section class="block" id="rfq">
        <div class="wrap">
          <div class="sec-head center">
            <div class="kicker">${esc(t('rfq.kicker'))}</div>
            <h2 class="title serif">${esc(t('rfq.title'))}</h2>
            <p class="sec-intro">${esc(t('rfq.intro'))}</p>
          </div>
          <div class="rfq-layout">
            <form class="rfq-form" id="rfqForm" novalidate>
              <div class="form-row">
                <label>${esc(t(f + 'name'))}<input name="name" type="text" autocomplete="name" /></label>
                <label>${esc(t(f + 'email'))}<input name="email" type="email" autocomplete="email" /></label>
              </div>
              <div class="form-row">
                <label>${esc(t(f + 'type'))}
                  <select name="type">
                    <option value="oem">${esc(t(f + 'typeOEM'))}</option>
                    <option value="odm">${esc(t(f + 'typeODM'))}</option>
                    <option value="unsure">${esc(t(f + 'typeUnsure'))}</option>
                  </select>
                </label>
                <label>${esc(t(f + 'category'))}
                  <select name="category"><option value="">—</option>${opts}</select>
                </label>
              </div>
              <div class="form-row">
                <label>${esc(t(f + 'qty'))}<input name="qty" type="text" placeholder="${esc(t(f + 'qtyHint'))}" /></label>
                <label>${esc(t(f + 'target'))}<input name="target" type="text" placeholder="USD" /></label>
              </div>
              <label>${esc(t(f + 'message'))}
                <textarea name="message" rows="4" placeholder="${esc(t(f + 'msgHint'))}"></textarea>
              </label>
              <div class="form-err" id="rfqErr" role="alert"></div>
              <button type="submit" class="btn btn-block">${esc(t('rfq.submit'))}</button>
              <p class="form-note">${esc(t('rfq.note'))}</p>
            </form>
            <div class="rfq-result" id="rfqResult" hidden>
              <h3>${esc(t('rfq.resultTitle'))}</h3>
              <p class="result-hint">${esc(t('rfq.resultHint'))}</p>
              <pre id="specText" class="spec-text"></pre>
              <div class="result-actions">
                <button class="btn" id="sendMail">${esc(t('rfq.sendMail'))}</button>
                <button class="btn btn-ghost" id="copySpec">${esc(t('rfq.copy'))}</button>
                <button class="btn btn-ghost" id="editSpec">${esc(t('rfq.edit'))}</button>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ---------- FAQ ---------- */
  function faqHTML() {
    const items = [0,1,2,3,4,5].map(i => `
      <div class="faq-item">
        <button class="faq-q" aria-expanded="false">
          <span>${esc(t('faq.items.' + i + '.q'))}</span><span class="faq-sign">+</span>
        </button>
        <div class="faq-a"><p>${esc(t('faq.items.' + i + '.a'))}</p></div>
      </div>`).join('');
    return `
      <section class="block band" id="faq">
        <div class="wrap wrap-narrow">
          <div class="sec-head center">
            <div class="kicker">${esc(t('faq.kicker'))}</div>
            <h2 class="title serif">${esc(t('faq.title'))}</h2>
          </div>
          <div class="faq-list">${items}</div>
        </div>
      </section>`;
  }

  /* ---------- 结尾 CTA ---------- */
  function ctaHTML() {
    return `
      <section class="cta">
        <div class="wrap cta-inner">
          <h2 class="serif">${esc(t('cta.title'))}</h2>
          <p>${esc(t('cta.sub'))}</p>
          <a href="#rfq" class="btn btn-light">${esc(t('cta.button'))}</a>
        </div>
      </section>`;
  }

  /* ---------- 页脚 ---------- */
  function footerHTML() {
    return `
      <footer class="site-footer">
        <div class="wrap footer-grid">
          <div class="footer-brand">
            <div class="logo-sm">Marguerite <span class="amp">&amp;</span> Asbury</div>
            <p>${esc(t('brand.product'))}</p>
            <p class="entity">${esc(t('footer.entity'))}</p>
          </div>
          <div>
            <h4>${esc(t('footer.contact'))}</h4>
            <a href="mailto:${esc(D.BRAND.email)}">${esc(D.BRAND.email)}</a>
            <p>${esc(D.BRAND.whatsapp)}</p>
          </div>
          <div>
            <h4>${esc(t('footer.explore'))}</h4>
            <a href="${esc(D.BRAND.main)}" target="_blank" rel="noopener">${esc(t('footer.backMain'))}</a>
            <a href="${esc(D.BRAND.os)}" target="_blank" rel="noopener">${esc(t('footer.os'))}</a>
          </div>
        </div>
        <div class="wrap footer-bottom">
          © ${new Date().getFullYear()} ${esc(D.BRAND.name)}. ${esc(t('footer.rights'))}.
        </div>
      </footer>`;
  }

  /* ---------- 全量渲染 ---------- */
  function render() {
    $('#site-header').innerHTML = headerHTML();
    $('#app').innerHTML = [
      heroHTML(), customHTML(), modelHTML(), categoriesHTML(),
      popularHTML(), collectionHTML(), processHTML(), capabilityHTML(), rfqHTML(), faqHTML(), ctaHTML()
    ].join('');
    $('#site-footer').innerHTML = footerHTML();
    bindEvents();
    updateActiveNav();
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    const sel = $('#langSelect');
    if (sel) sel.addEventListener('change', e => {
      const code = e.target.value;
      if (code === getLang()) return;
      setLang(code);       // 同时设置 lang / dir（RTL）
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $$('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        $('.faq-sign', btn).textContent = open ? '−' : '+';
      });
    });

    $$('.toy-add').forEach(btn => btn.addEventListener('click', onToyAdd));
    const popTrack = $('#popularTrack');
    const popPrev = $('#popPrev'), popNext = $('#popNext');
    if (popTrack && popPrev && popNext) {
      popPrev.addEventListener('click', () => popTrack.scrollBy({ left: -320, behavior: 'smooth' }));
      popNext.addEventListener('click', () => popTrack.scrollBy({ left: 320, behavior: 'smooth' }));
    }
    const bc = $('#basketClear'); if (bc) bc.addEventListener('click', clearBasket);
    const bg = $('#basketGo'); if (bg) bg.addEventListener('click', goBasket);
    updateBasketBar();

    const form = $('#rfqForm');
    if (form) form.addEventListener('submit', onRFQSubmit);

    const sendBtn = $('#sendMail'), copyBtn = $('#copySpec'), editBtn = $('#editSpec');
    if (sendBtn) sendBtn.addEventListener('click', sendMail);
    if (copyBtn) copyBtn.addEventListener('click', copySpec);
    if (editBtn) editBtn.addEventListener('click', editSpec);

    window.removeEventListener('scroll', updateActiveNav);
    window.addEventListener('scroll', updateActiveNav, { passive: true });
  }

  function updateActiveNav() {
    const secs = ['custom', 'model', 'categories', 'collection', 'process', 'capability', 'rfq', 'faq'];
    let active = '';
    for (const id of secs) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 160) active = id;
    }
    $$('.nav-link').forEach(a => a.classList.toggle('on', a.getAttribute('data-nav') === active));
  }

  /* ---------- 询价下单篮（localStorage 持久化） ---------- */
  const BASKET_KEY = 'ma_oem_basket_v1';

  function loadBasket() {
    try { return JSON.parse(localStorage.getItem(BASKET_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveBasket(list) {
    try { localStorage.setItem(BASKET_KEY, JSON.stringify(list)); } catch (e) { /* noop */ }
  }

  function onToyAdd(e) {
    const i = Number(e.currentTarget.getAttribute('data-toy'));
    const card = document.querySelector(`.toy-card[data-toy="${i}"]`);
    const tierIdx = Number((card.querySelector('.toy-tier') || {}).value || 0);
    const toy = D.TOYS[i];
    const list = loadBasket();
    list.push({
      name: t(toy.nameKey),
      qty: toy.tierQty[tierIdx],
      unit: toy.tierDomestic[tierIdx],
      fob: toy.fobOnRequest ? null : toy.tierFob[tierIdx]
    });
    saveBasket(list);
    updateBasketBar();
    const btn = e.currentTarget;
    const orig = btn.textContent;
    btn.textContent = t('toys.added');
    btn.classList.add('ok');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('ok'); }, 1400);
  }

  function updateBasketBar() {
    const bar = $('#basketBar');
    if (!bar) return;
    const list = loadBasket();
    bar.hidden = list.length === 0;
    $('#basketCount').textContent = t('basket.count').replace('{n}', String(list.length));
  }

  function clearBasket() {
    saveBasket([]);
    updateBasketBar();
  }

  function goBasket() {
    const list = loadBasket();
    if (!list.length) return;
    const lines = list.map(x =>
      `${x.name} × ${x.qty} @ ¥${x.unit}${x.fob ? ` (FOB ¥${x.fob})` : ''}`
    ).join('\n');
    const total = list.reduce((s, x) => s + x.unit, 0);
    const text = `${t('basket.orderTitle')}\n${lines}\n${t('basket.lineCount').replace('{n}', String(list.length))} · ${t('basket.refTotal').replace('{c}', '¥' + total)}`;
    const form = $('#rfqForm');
    if (form) {
      const ta = form.elements.message;
      if (ta) ta.value = text;
      const sel = form.elements.category;
      if (sel) {
        const opt = Array.prototype.slice.call(sel.options).find(o => /AI/.test(o.value));
        if (opt) sel.value = opt.value;
      }
      const qtyEl = form.elements.qty;
      if (qtyEl && !qtyEl.value) qtyEl.value = String(list.length);
    }
    clearBasket();
    const rfq = document.getElementById('rfq');
    if (rfq) rfq.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- RFQ ---------- */
  let lastSpec = '';

  function onRFQSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const val = n => (form.elements[n] ? form.elements[n].value.trim() : '');
    const name = val('name'), email = val('email'), category = val('category');
    const err = $('#rfqErr');
    if (!name || !email || !category) {
      err.textContent = t('rfq.errRequired'); err.classList.add('show'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = t('rfq.errEmail'); err.classList.add('show'); return;
    }
    err.classList.remove('show');

    const typeKey = { oem: 'typeOEM', odm: 'typeODM', unsure: 'typeUnsure' }[val('type')] || 'typeUnsure';
    const f = 'rfq.fields.';
    const lines = [
      (t('rfq.specTitle') || 'Custom project spec'),
      '----------------------------------------',
      `${t(f + 'name')}: ${name}`,
      `${t(f + 'email')}: ${email}`,
      `${t(f + 'type')}: ${t(f + typeKey)}`,
      `${t(f + 'category')}: ${category}`,
      `${t(f + 'qty')}: ${val('qty') || '—'}`,
      `${t(f + 'target')}: ${val('target') || '—'}`,
      `${t(f + 'message')}: ${val('message') || '—'}`,
      '----------------------------------------'
    ];
    lastSpec = lines.join('\n');
    $('#specText').textContent = lastSpec;
    form.hidden = true;
    $('#rfqResult').hidden = false;
  }

  function sendMail() {
    window.location.href = `mailto:${D.BRAND.email}?subject=${encodeURIComponent(t('rfq.specTitle'))}&body=${encodeURIComponent(lastSpec)}`;
  }

  function copySpec() {
    const btn = $('#copySpec');
    const done = () => { btn.textContent = t('rfq.copied'); setTimeout(() => { btn.textContent = t('rfq.copy'); }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastSpec).then(done).catch(fallback);
    } else { fallback(); }
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = lastSpec; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* noop */ }
      document.body.removeChild(ta);
    }
  }

  function editSpec() {
    $('#rfqResult').hidden = true;
    $('#rfqForm').hidden = false;
  }

  /* ---------- 启动 ---------- */
  function init() {
    global.U.applyLangAttrs(getLang());
    render();
  }

  global.APP = { init };
})(window);
