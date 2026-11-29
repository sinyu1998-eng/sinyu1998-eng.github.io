/* ============================================================
 * views/console.js — 操作台视图（深色专业主题）
 * 职责：渲染内部寻单跟单操作台；按模块拆分，每函数只画一块。
 * ============================================================ */
window.ConsoleView = (function () {
  'use strict';
  const D = window.DATA, U = window.Utils, R = window.Router;
  const t = U.t, esc = U.esc, pick = U.pick, C = D.CONSOLE;

  function render(module, fromSite) {
    return [
      consoleHead(fromSite),
      '<div class="console-layout">',
      renderSide(module, fromSite),
      '<div class="console-main">',
      renderModule(module),
      '</div></div>'
    ].join('');
  }

  /* 操作台顶栏：显示来自哪个分站，提供回分站/回主站 */
  function consoleHead(fromSite) {
    const from = fromSite
      ? `${esc(t(fromSite.name))} <span class="hc-sep">/</span> `
      : '';
    return `
    <header class="console-topbar">
      <div class="console-topbar-inner">
        <a class="console-brand" href="${R.linkMain()}">
          <span class="cb-mark">⇄</span>
          <span>${esc(t(D.BRAND.product))}</span>
          <span class="cb-tag">${esc(pick('操作台','Console'))}</span>
        </a>
        <div class="console-context">${from}${esc(pick('内部寻单 · 跟单 · 结算','Sourcing · follow-up · settlement'))}</div>
        <div class="console-actions">
          ${fromSite ? `<a href="${R.linkSub(fromSite.id)}">${esc(pick('返回分站','Back to site'))}</a>` : ''}
          <a href="${R.linkMain()}">${esc(pick('主站','Main'))}</a>
          <span class="live"><span class="dot"></span>${esc(pick('系统就绪','Ready'))}</span>
        </div>
      </div>
    </header>`;
  }

  function renderSide(module, fromSite) {
    const groupOps = C.nav.filter(n => n.group === 'ops');
    const groupTrust = C.nav.filter(n => n.group === 'trust');
    function buttons(list) {
      return list.map(n => `
        <a class="side-item ${n.id === module ? 'on' : ''}" href="${R.linkApp(n.id, fromSite && fromSite.id)}">
          <span class="side-icon">${n.icon}</span>${esc(t(n.name))}
        </a>`).join('');
    }
    return `
    <aside class="console-side">
      <div class="side-group">${esc(t(C.groups.ops))}</div>
      ${buttons(groupOps)}
      <div class="side-group">${esc(t(C.groups.trust))}</div>
      ${buttons(groupTrust)}
      <div class="side-foot">${esc(pick('流程数据来自真实资产口径','Data from real operating assets'))}</div>
    </aside>`;
  }

  function renderModule(module) {
    switch (module) {
      case 'orders': return moduleOrders();
      case 'ledger': return moduleLedger();
      case 'events': return moduleEvents();
      case 'stores': return moduleStores();
      case 'rules': return moduleRules();
      default: return moduleCockpit();
    }
  }

  function moduleHead(title, sub) {
    return `<div class="mod-head"><h2>${esc(title)}</h2><p>${esc(sub)}</p></div>`;
  }

  function moduleCockpit() {
    return [
      moduleHead(
        pick('驾驶舱','Cockpit'),
        pick('一条真实批次的经营全貌：采集 → 判断 → 发布 → 暂缓。','One real batch: collect → decide → publish → hold.')
      ),
      '<div class="kpi-grid">' + C.kpis.map(k => `
        <div class="kpi">
          <div class="kpi-top"><span>${esc(t(k.label))}</span><span class="kpi-icon">${k.icon}</span></div>
          <div class="kpi-value">${esc(k.value)}</div>
          <div class="kpi-delta ${k.warn ? 'warn' : ''}">${esc(t(k.delta))}</div>
        </div>`).join('') + '</div>',
      '<div class="mod-two">',
      panel(pick('六项成本结构','Six-item cost structure'), pick('逐单过账 · 占比','per-order · share'),
        C.costs.map(c => `
          <div class="cost-row">
            <span class="cost-name">${esc(t(c.name))}</span>
            <span class="cost-bar"><i style="width:${c.value * 2}%;background:${c.color}"></i></span>
            <span class="cost-val">${c.value}%</span>
          </div>`).join('') +
        `<div class="panel-note">${esc(pick('金额由公式产生，不让 LLM 碰数字 · 来源：单一成本账本','Amounts from formulas, never from the LLM · source: single cost ledger'))}</div>`),
      panel(pick('九段状态机','Nine-stage state machine'), pick('本批次','this batch'),
        '<div class="funnel">' + C.funnel.map(f => `
          <div class="fstep ${f.state}">
            <span class="fnum">${f.n}</span>
            <span class="fbar"><i style="width:${f.value}%"></i><span>${esc(t(f.name))}</span></span>
            <span class="fval">${f.value}</span>
          </div>`).join('') + '</div>'),
      '</div>',
      panel(pick('此刻 · 异常预警','Now · exception alerts'), pick('异常才提醒人介入','humans alerted only on exceptions'),
        C.alerts.map(a => `
          <div class="alert">
            <span class="alert-dot ${a.tone}"></span>
            <div><div class="alert-title">${esc(t(a.title))}</div><div class="alert-msg">${esc(t(a.msg))}</div></div>
            <span class="alert-time">${esc(t(a.time))}</span>
          </div>`).join(''))
    ].join('');
  }

  function moduleOrders() {
    return [
      moduleHead(
        pick('外贸 · 询单跟单','Orders & Follow-up'),
        pick('九段确定性状态机：AI 管语言，规则管金额，异常才找人。','Nine-stage machine: AI for language, rules for money, humans for exceptions.')
      ),
      '<div class="stage-grid">' + C.stages.map(s => `
        <article class="stage ${s.state}">
          <div class="stage-num">STAGE ${s.n}</div>
          <h3>${esc(t(s.t))}</h3>
          <p>${esc(t(s.d))}</p>
          <span class="stage-tag ${s.state}">${esc(t(s.s))}</span>
        </article>`).join('') + '</div>'
    ].join('');
  }

  function moduleLedger() {
    return [
      moduleHead(
        pick('利润账本','Profit Ledger'),
        pick('六项成本逐单过账：采购 / 头程 / 尾程 / 佣金 / 广告 / 管理。','Six costs per order: procurement, freight, last-mile, fee, ads, overhead.')
      ),
      `<div class="ledger-note"><span class="dot"></span>${esc(pick('成本来自真实数据占比 100%','100% of costs from real data'))}</div>`,
      '<div class="table-wrap"><table class="data-table"><thead><tr>' +
        [pick('订单','Order'), pick('商品','SKU'), pick('类目','Category'), pick('营收','Revenue'), pick('六项成本','6 costs'), pick('净利','Net'), pick('净利率','Margin')]
          .map(x => `<th>${esc(x)}</th>`).join('') +
      '</tr></thead><tbody>' +
        C.ledger.map(r => `
          <tr>
            <td class="name">${esc(r.id)}</td><td>${esc(r.sku)}</td><td>${esc(t(r.cat))}</td>
            <td class="num">${esc(r.revenue)}</td><td class="num">${esc(r.cost)}</td>
            <td class="num ${r.profit ? 'pos' : 'neg'}">${esc(r.net)}</td>
            <td class="num ${r.profit ? 'pos' : 'neg'}">${esc(r.margin)}</td>
          </tr>`).join('') +
      '</tbody></table></div>'
    ].join('');
  }

  function moduleEvents() {
    return [
      moduleHead(
        pick('可验证事件','Verifiable Events'),
        pick('哈希链 + EAS 链下签名 + OTS 比特币锚定，每一步可独立复算。','Hash chain + EAS + OTS anchoring; every step recomputable.')
      ),
      panel(pick('一单的信任链','Trust chain of one order'), '#1042',
        '<div class="chain">' + C.verify.map((v, i) => `
          <div class="chain-item">
            <span class="chain-dot">${i + 1}</span>
            <div><div class="chain-title">${esc(t(v.t))}</div>
            <div class="chain-meta">${esc(v.m)}</div>
            <div class="chain-body">${esc(t(v.b))}</div></div>
          </div>`).join('') + '</div>')
    ].join('');
  }

  function moduleStores() {
    return [
      moduleHead(
        pick('店铺接入','Store Connect'),
        pick('四种接入方式。所有结论来自真实数据计算，缺失字段会明确降级并提示。','Four ways in. All conclusions from real data; missing fields degrade explicitly.')
      ),
      '<div class="store-grid">' + C.stores.map(s => `
        <div class="store-card">
          <div class="store-top"><span class="store-icon">${s.icon}</span><h3>${esc(t(s.name))}</h3><span class="pill ${s.tone}">${esc(t(s.tag))}</span></div>
          <p>${esc(t(s.d))}</p>
        </div>`).join('') + '</div>'
    ].join('');
  }

  function moduleRules() {
    return [
      moduleHead(
        pick('规则与口径','Rules & Policy'),
        pick('金额与关键路径全走确定性规则；214 条暂缓是安全特性，不是缺陷。','Amounts follow deterministic rules; 214 holds are a safety feature.')
      ),
      '<div class="rule-grid">' + C.rules.map(r => `
        <article class="rule-card">
          <span class="rule-num">${r.n}</span>
          <h3>${esc(t(r.h))}</h3>
          <p>${esc(t(r.d))}</p>
        </article>`).join('') + '</div>',
      panel(pick('AI 用在哪、不用在哪','Where AI is and is not used'), '',
        `<div class="alert"><span class="alert-dot blue"></span><div class="alert-msg">${esc(t(C.aiUse.yes))}</div></div>
         <div class="alert"><span class="alert-dot red"></span><div class="alert-msg">${esc(t(C.aiUse.no))}</div></div>`)
    ].join('');
  }

  /* 通用面板 */
  function panel(title, hint, bodyHtml) {
    return `
    <div class="panel">
      <div class="panel-head"><h3>${esc(title)}</h3>${hint ? `<span class="panel-hint">${esc(hint)}</span>` : ''}</div>
      <div class="panel-body">${bodyHtml}</div>
    </div>`;
  }

  return { render };
})();
