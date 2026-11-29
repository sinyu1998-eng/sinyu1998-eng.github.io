/* ============================================================
 * router.js — Hash 路由解析（单一职责：URL → 路由对象）
 * 路由格式：
 *   #/              主站
 *   #/s/{id}        分站（id 见 DATA.SUBS）
 *   #/app/{module}  操作台（module 见 DATA.CONSOLE.nav）
 * ============================================================ */
window.Router = (function () {
  'use strict';

  const DEFAULT_MODULE = 'cockpit';

  /* 解析当前 hash 为结构化路由（支持 ?from=站点id 传递来源） */
  function parse() {
    const raw = (window.location.hash || '#/').replace(/^#\/?/, '');
    const [path, query] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = new URLSearchParams(query || '');

    if (parts[0] === 's' && parts[1]) {
      return { view: 'sub', id: parts[1] };
    }
    if (parts[0] === 'app') {
      return {
        view: 'app',
        module: parts[1] || DEFAULT_MODULE,
        from: params.get('from') || null
      };
    }
    return { view: 'main' };
  }

  /* 生成各视图链接 */
  function linkMain() { return '#/'; }
  function linkSub(id) { return '#/s/' + id; }
  function linkApp(module, from) {
    const base = '#/app/' + (module || DEFAULT_MODULE);
    return from ? base + '?from=' + encodeURIComponent(from) : base;
  }

  /* 监听路由变化 */
  function onChange(handler) {
    window.addEventListener('hashchange', handler);
  }

  return { parse, linkMain, linkSub, linkApp, onChange, DEFAULT_MODULE };
})();
