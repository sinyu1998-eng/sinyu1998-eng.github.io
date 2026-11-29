/* ============================================================
 * utils.js — 通用工具
 * 职责：多语言状态与取值、RTL 切换、HTML 转义、DOM 助手。唯一实现。
 * ============================================================ */
(function (global) {
  'use strict';

  const LANG_KEY = 'ma_oem_lang_v2';

  function supported() { return global.DATA.LANGS; }

  function isRTL(code) {
    const l = supported().find(x => x.code === code);
    return !!(l && l.rtl);
  }

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && supported().some(x => x.code === saved)) return saved;
    } catch (e) { /* noop */ }
    return 'en';
  }

  function setLang(code) {
    if (!supported().some(x => x.code === code)) code = 'en';
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* noop */ }
    applyLangAttrs(code);
  }

  /* 设置 html 的 lang / dir，供 RTL 排版使用 */
  function applyLangAttrs(code) {
    const html = document.documentElement;
    html.lang = code;
    html.dir = isRTL(code) ? 'rtl' : 'ltr';
  }

  /*
   * 按路径取当前语言文案：t('hero.title')。
   * 当前语言字典缺失时回退英文，保证任何语言都无空白。
   */
  function t(path) {
    const code = getLang();
    const dict = global.I18N[code] || {};
    const en = global.I18N.en || {};
    const v = getPath(dict, path);
    if (v !== undefined && v !== null && v !== '') return v;
    const e = getPath(en, path);
    return e === undefined || e === null ? '' : e;
  }

  function getPath(obj, path) {
    return String(path).split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  }

  /* HTML 转义，防止表单输入注入 */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  global.U = { supported, getLang, setLang, applyLangAttrs, isRTL, t, esc, $, $$ };
})(window);
