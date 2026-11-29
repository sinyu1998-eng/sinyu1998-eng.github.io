/* ============================================================
 * utils.js — 通用工具（唯一实现，各处复用）
 * 职责：语言取值、HTML 转义、DOM 选择、事件绑定。零业务数据。
 * ============================================================ */
window.Utils = (function () {
  'use strict';

  /* 当前语言，由 app.js 维护 */
  let currentLang = 'zh';

  function setLang(lang) { currentLang = lang; }
  function getLang() { return currentLang; }

  /* 双语取值：任何 { zh, en } 对象都走这里 */
  function t(bilingual) {
    if (!bilingual) return '';
    if (typeof bilingual === 'string') return bilingual;
    return bilingual[currentLang] || bilingual.zh || '';
  }

  /* 中英快捷选择 */
  function pick(zh, en) { return currentLang === 'zh' ? zh : en; }

  /* HTML 转义，防止数据里的特殊字符破坏结构 */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* DOM 快捷选择 */
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  /* 事件委托：在 root 上监听，命中 selector 就回调 */
  function delegate(root, eventName, selector, handler) {
    root.addEventListener(eventName, function (event) {
      const target = event.target.closest(selector);
      if (target && root.contains(target)) handler(target, event);
    });
  }

  return { setLang, getLang, t, pick, esc, $, $$, delegate };
})();
