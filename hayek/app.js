/* 哈耶克思想页 — 与官网一致的 data-zh/data-en 双语机制 */
(function () {
  'use strict';
  var doc = document;
  var lang = doc.body.getAttribute('data-lang') === 'en' ? 'en' : 'zh';

  function apply(l) {
    lang = l;
    doc.body.setAttribute('data-lang', l);
    doc.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
    doc.title = l === 'en'
      ? 'Hayek & This Network — Wanwu Law · SellerPilot'
      : '哈耶克与这张网 — 万物法则 · SellerPilot';
    doc.querySelectorAll('[data-zh]').forEach(function (el) {
      var v = el.getAttribute(l === 'en' ? 'data-en' : 'data-zh');
      if (v !== null) el.innerHTML = v;
    });
    doc.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-l') === l);
    });
  }

  doc.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-l')); });
  });

  var nav = doc.getElementById('nav');
  function sc() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', sc, { passive: true });

  apply(lang);
  sc();
})();
