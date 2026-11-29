/* ============================================================
 * app.js — 启动与协调（单一职责：把路由、数据、视图接起来）
 * 不做渲染细节，不含业务数据。
 * ============================================================ */
(function () {
  'use strict';
  const D = window.DATA, U = window.Utils, R = window.Router;
  const $ = U.$, $$ = U.$$, pick = U.pick;

  let lang = 'zh';

  function init() {
    bindLangToggle();
    R.onChange(render);
    render();
  }

  /* 渲染当前路由对应的视图 */
  function render() {
    const route = R.parse();
    U.setLang(lang);
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    const view = $('#view');
    document.body.dataset.view = route.view;
    if (route.view === 'sub') {
      const site = D.SUBS.find(s => s.id === route.id);
      view.innerHTML = site
        ? window.SubView.render(site)
        : window.MainView.render();
      document.title = site ? `${U.t(site.name)} · ${U.t(D.BRAND.product)}` : `${U.t(D.BRAND.name)} · ${U.t(D.BRAND.product)}`;
    } else if (route.view === 'app') {
      const fromSite = route.from
        ? D.SUBS.find(s => s.id === route.from) || null
        : null;
      view.innerHTML = window.ConsoleView.render(route.module, fromSite);
      document.title = `${U.t(D.BRAND.product)} · ${pick('操作台','Console')}`;
    } else {
      view.innerHTML = window.MainView.render();
      document.title = `${U.t(D.BRAND.name)} · ${U.t(D.BRAND.product)}`;
    }
    window.scrollTo(0, 0);
  }

  function bindLangToggle() {
    const btn = $('#langToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      lang = lang === 'zh' ? 'en' : 'zh';
      btn.textContent = lang === 'zh' ? '中 / EN' : 'EN / 中';
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
