/* =========================================================================
 * CPK · Contact / Pay / Agent / A-B Kit  v1.0.0
 * 单文件、零依赖、Shadow DOM 隔离；一处配置，全站生效。
 * 引入方式（放在 </body> 前）：
 *   <script src="https://sinyu1998-eng.github.io/pay/kit/config.js?v=1.0.0"></script>
 *   <script src="https://sinyu1998-eng.github.io/pay/kit/contact-pay-kit.js?v=1.0.0"></script>
 *
 * 原则：宁可显示「索取收款信息」，也绝不渲染假二维码、假支付链接或假 AI。
 * ========================================================================= */
(function () {
  'use strict';

  var CFG = window.CPK_CONFIG || {};
  var C = CFG.contact || {}, P = CFG.pay || {}, A = CFG.agent || {},
      AB = CFG.ab || {}, UI = CFG.ui || {}, B = CFG.brand || {};
  var KIT = CFG.kitBase || 'https://sinyu1998-eng.github.io/pay/kit/';
  var ASSETS = KIT.replace(/\/kit\/?$/, '/assets/');

  if (new URLSearchParams(location.search).get('cpk') === 'off') return;
  var FORCE = (new URLSearchParams(location.search).get('ab') || '').toUpperCase();
  var ADMIN = new URLSearchParams(location.search).get('admin') === '1' || UI.showAdmin === true;

  /* ---------- 站点与实验编号 ---------- */
  var sitePath = location.hostname + (location.pathname === '/' ? '/' : '/' + (location.pathname.split('/')[1] || ''));
  var expMap = AB.experiments || {};
  var expId = expMap[sitePath] || expMap[sitePath.replace(/\/$/, '')]
           || expMap[location.hostname] || expMap[location.hostname.replace(/^www\./, '')]
           || 'EXP-00';

  /* ---------- 稳定分桶 ---------- */
  function variant() {
    if (FORCE === 'A' || FORCE === 'B') return FORCE;
    if (!AB.enabled) return 'A';
    try {
      var saved = localStorage.getItem(AB.storageKey || 'cpk_ab_v1');
      if (saved === 'A' || saved === 'B') return saved;
      var w = (AB.weights || [0.5, 0.5])[1] || 0.5;
      var v = Math.random() < w ? 'B' : 'A';
      localStorage.setItem(AB.storageKey || 'cpk_ab_v1', v);
      return v;
    } catch (e) { return 'A'; }
  }
  var V = variant();

  /* ---------- 埋点：未配端点时只入本地队列，不外发 ---------- */
  var QKEY = 'cpk_events_v1';
  function track(evt, extra) {
    var rec = Object.assign({
      ts: new Date().toISOString(), event: evt, site: sitePath,
      exp: expId, variant: V, url: location.href, ver: CFG.version || '1.0.0'
    }, extra || {});
    try {
      var q = JSON.parse(localStorage.getItem(QKEY) || '[]');
      q.push(rec); if (q.length > 500) q = q.slice(-500);
      localStorage.setItem(QKEY, JSON.stringify(q));
    } catch (e) {}
    if (AB.eventEndpoint && navigator.sendBeacon) {
      try { navigator.sendBeacon(AB.eventEndpoint, new Blob([JSON.stringify(rec)], {type:'application/json'})); } catch (e) {}
    }
    if (typeof console !== 'undefined' && console.debug) console.debug('[CPK]', rec);
    return rec;
  }
  window.CPK = { track: track, variant: V, experiment: expId, config: CFG };

  /* ---------- 文案 ---------- */
  var T = (UI.lang === 'zh') ? {
    fab: V === 'A' ? '联系与付款' : '合作 / 付款',
    title: V === 'A' ? '找到我 · 付我款' : 'Let us do business',
    sub: V === 'A' ? 'Contact & Pay' : 'Pay first, talk anytime',
    cContact: '联系方式', cPay: '付款方式', cAgent: 'AI 助手',
    email: '邮件', phone: '电话 / 微信', copy: '复制', copied: '已复制',
    gh: 'GitHub', store: '产品货架', coursework: '课程与训练', research: '研究档案', sdk: 'SDK 接入台', compute: '算力价格台', opensilicon: '裸金属对标', film: '眼镜宣传片', repro: '复现台', buildlog: '公开构建', a2a: 'A2A 柜台', community: 'FDE 社区', delivery: '交付总台', lab: 'Lab 门户',
    payPending: '按订单提供安全收款信息',
    payPendingDesc: '为避免错付，收款通道按订单与合同发放；对公电汇已可用（按订单提供）。点下方按钮，我会在 1 个工作日内回复完整收款信息。',
    requestPay: '索取收款方式',
    agentPending: 'AI 助手接入中，先直接留言给我',
    send: '发送', ask: '输入你的问题…',
    admin: '内部 · 待你提供的资料'
  } : {
    fab: V === 'A' ? 'Contact & Pay' : 'Pay / Work with me',
    title: V === 'A' ? 'Contact & Pay' : 'Let us do business',
    sub: V === 'A' ? 'One door for everything' : 'Payment first, talk anytime',
    cContact: 'Contact', cPay: 'Payment', cAgent: 'AI assistant',
    email: 'Email', phone: 'Phone / WeChat', copy: 'Copy', copied: 'Copied',
    gh: 'GitHub', store: 'Product shelf', coursework: 'Coursework', research: 'Research', sdk: 'SDK console', compute: 'Compute desk', opensilicon: 'OpenSilicon', film: 'Glasses film', repro: 'Repro lab', buildlog: 'Build log', a2a: 'A2A counter', community: 'FDE community', delivery: 'Delivery index', lab: 'CloudSail Lab',
    payPending: 'Secure payment details, issued per order',
    payPendingDesc: 'To protect your order, payment rails are issued against a confirmed order or contract; corporate bank transfer is available on request. Request details below and I will reply within one business day.',
    requestPay: 'Request payment details',
    agentPending: 'Assistant is being connected — message me directly',
    send: 'Send', ask: 'Type your question…',
    admin: 'INTERNAL · Items needed from you'
  };

  /* ---------- 样式（Shadow DOM，宿主站 CSS 零污染） ---------- */
  var CSS = `
  :host{all:initial;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
  *{box-sizing:border-box}
  .fab{position:fixed;right:20px;bottom:20px;z-index:2147483000;border:0;border-radius:999px;
    padding:13px 20px;font-size:14px;font-weight:700;color:#fff;cursor:pointer;
    background:${V==='A'?'#111827':'#e11d48'};box-shadow:0 8px 28px rgba(0,0,0,.24);letter-spacing:.2px}
  .fab:hover{transform:translateY(-2px)}
  .panel{position:fixed;right:20px;bottom:76px;z-index:2147483001;width:min(380px,calc(100vw - 40px));
    max-height:min(620px,calc(100vh - 110px));overflow:auto;background:#fff;color:#111827;
    border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.22);display:none}
  .panel.on{display:block}
  .hd{padding:18px 18px 14px;border-bottom:1px solid #f1f3f5}
  .hd h3{margin:0;font-size:17px;font-weight:750}
  .hd p{margin:4px 0 0;font-size:12px;color:#6b7280}
  .sec{padding:15px 18px;border-bottom:1px solid #f1f3f5}
  .sec h4{margin:0 0 10px;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9ca3af;font-weight:700}
  .row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;font-size:13.5px}
  .row a{color:#111827;text-decoration:none;word-break:break-all}
  .row a:hover{text-decoration:underline}
  .k{color:#6b7280;font-size:12px;min-width:62px}
  .v{flex:1;font-weight:600}
  button.mini{border:1px solid #e5e7eb;background:#f9fafb;border-radius:8px;padding:5px 9px;font-size:11.5px;cursor:pointer;color:#374151}
  button.mini:hover{background:#eef1f4}
  .btn{display:block;width:100%;border:0;border-radius:11px;padding:12px;font-size:14px;font-weight:700;
    color:#fff;background:${V==='A'?'#111827':'#e11d48'};cursor:pointer;text-align:center;text-decoration:none}
  .btn.sec2{background:#f3f4f6;color:#111827;margin-top:8px}
  .note{font-size:12px;line-height:1.6;color:#6b7280;margin:0 0 12px}
  .warn{background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:10px;padding:11px;font-size:12px;line-height:1.55;margin-bottom:11px}
  .qrbox{display:flex;gap:10px;justify-content:center;margin:10px 0}
  .qrbox figure{margin:0;text-align:center;font-size:11px;color:#6b7280}
  .qrbox img{width:118px;height:118px;object-fit:contain;border:1px solid #e5e7eb;border-radius:9px;background:#fff}
  .links{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}
  .links a{font-size:12px;border:1px solid #e5e7eb;border-radius:8px;padding:7px 10px;color:#111827;text-decoration:none}
  .chat{display:flex;gap:7px;margin-top:9px}
  .chat input{flex:1;border:1px solid #e5e7eb;border-radius:9px;padding:9px;font-size:13px;min-width:0}
  .chat button{border:0;border-radius:9px;padding:9px 13px;background:#111827;color:#fff;font-size:13px;cursor:pointer}
  .reply{font-size:12.5px;line-height:1.55;background:#f9fafb;border-radius:9px;padding:10px;margin-top:9px;white-space:pre-wrap}
  .admin{background:#fef2f2;border-top:2px solid #fecaca;padding:14px 18px;font-size:12px;color:#991b1b}
  .admin b{display:block;margin-bottom:7px;font-size:11px;letter-spacing:1px}
  .admin ul{margin:0;padding-left:17px;line-height:1.8}
  .ft{padding:10px 18px 16px;font-size:11px;color:#9ca3af;text-align:center}
  @media(max-width:480px){.fab{right:14px;bottom:14px;padding:12px 16px}.panel{right:14px;bottom:70px;width:calc(100vw - 28px)}}
  `;

  var host = document.createElement('div');
  host.id = 'cpk-root';
  var sr = host.attachShadow ? host.attachShadow({mode:'open'}) : host;
  var style = document.createElement('style'); style.textContent = CSS;
  var wrap = document.createElement('div');
  sr.appendChild(style); sr.appendChild(wrap);
  (document.body || document.documentElement).appendChild(host);

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }
  function copy(text, btn){
    try { navigator.clipboard.writeText(text); } catch(e){}
    var old=btn.textContent; btn.textContent=T.copied; setTimeout(function(){btn.textContent=old;},1400);
    track('copy', {value_type: text.indexOf('@')>0?'email':'text'});
  }

  /* ---------- 区块构造 ---------- */
  function contactSection(){
    var s = el('div','sec','<h4>'+T.cContact+'</h4>');
    function row(k, val, href, copyable){
      var r = el('div','row');
      r.appendChild(el('span','k',esc(k)));
      var v = el('span','v');
      if(href){ var a=el('a','',esc(val)); a.href=href; a.addEventListener('click',function(){track('contact_click',{channel:k});}); v.appendChild(a); }
      else v.textContent = val;
      r.appendChild(v);
      if(copyable){ var b=el('button','mini',T.copy); b.type='button'; b.onclick=function(){copy(val,b);}; r.appendChild(b); }
      s.appendChild(r);
    }
    if(C.email) row(T.email, C.email, 'mailto:'+C.email, true);
    if(C.phone) row(T.phone, C.phone, 'tel:'+C.phone.replace(/[^+\d]/g,''), true);
    if(C.whatsapp) row('WhatsApp', C.whatsapp, 'https://wa.me/'+String(C.whatsapp).replace(/[^+\d]/g,''), false);
    if(C.github || C.store || C.coursework || C.research || C.sdk || C.compute || C.opensilicon || C.film || C.repro || C.buildlog || C.a2a || C.community || C.delivery || C.lab){
      var l = el('div','links');
      if(C.github){ var g=el('a','',T.gh); g.href=C.github; g.target='_blank'; g.rel='noopener'; l.appendChild(g); }
      if(C.store){ var st=el('a','',T.store); st.href=C.store; st.target='_blank'; st.rel='noopener'; l.appendChild(st); }
      if(C.coursework){ var cw=el('a','',T.coursework); cw.href=C.coursework; cw.target='_blank'; cw.rel='noopener'; l.appendChild(cw); }
      if(C.research){ var rs=el('a','',T.research); rs.href=C.research; rs.target='_blank'; rs.rel='noopener'; l.appendChild(rs); }
      if(C.sdk){ var sk=el('a','',T.sdk); sk.href=C.sdk; sk.target='_blank'; sk.rel='noopener'; l.appendChild(sk); }
      if(C.compute){ var cp=el('a','',T.compute); cp.href=C.compute; cp.target='_blank'; cp.rel='noopener'; l.appendChild(cp); }
      if(C.opensilicon){ var os=el('a','',T.opensilicon); os.href=C.opensilicon; os.target='_blank'; os.rel='noopener'; l.appendChild(os); }
      if(C.film){ var fl=el('a','',T.film); fl.href=C.film; fl.target='_blank'; fl.rel='noopener'; l.appendChild(fl); }
      if(C.repro){ var rp=el('a','',T.repro); rp.href=C.repro; rp.target='_blank'; rp.rel='noopener'; l.appendChild(rp); }
      if(C.buildlog){ var bl=el('a','',T.buildlog); bl.href=C.buildlog; bl.target='_blank'; bl.rel='noopener'; l.appendChild(bl); }
      if(C.a2a){ var aa=el('a','',T.a2a); aa.href=C.a2a; aa.target='_blank'; aa.rel='noopener'; l.appendChild(aa); }
      if(C.community){ var cm=el('a','',T.community); cm.href=C.community; cm.target='_blank'; cm.rel='noopener'; l.appendChild(cm); }
      if(C.delivery){ var dv=el('a','',T.delivery); dv.href=C.delivery; dv.target='_blank'; dv.rel='noopener'; l.appendChild(dv); }
      if(C.lab){ var lb=el('a','',T.lab); lb.href=C.lab; lb.target='_blank'; lb.rel='noopener'; l.appendChild(lb); }
      s.appendChild(l);
    }
    return s;
  }

  function paySection(){
    var s = el('div','sec','<h4>'+T.cPay+'</h4>');
    var qr = [];
    if(P.wechatQr) qr.push(['WeChat 微信', P.wechatQr]);
    if(P.alipayQr) qr.push(['Alipay 支付宝', P.alipayQr]);
    var links = [['PayPal',P.paypal],['Stripe',P.stripe],['Wise',P.wise],['Bank / SWIFT',P.bank]].filter(function(x){return !!x[1];});
    var hasReal = qr.length || links.length;

    if(qr.length){
      var box = el('div','qrbox');
      qr.forEach(function(q){
        var f=el('figure'); var im=el('img'); im.src = /^https?:/.test(q[1]) ? q[1] : ASSETS+q[1]; im.alt=q[0];
        im.addEventListener('click',function(){track('pay_click',{channel:'qr',method:q[0]});});
        f.appendChild(im); f.appendChild(el('figcaption','',esc(q[0]))); box.appendChild(f);
      });
      s.appendChild(box);
    }
    if(links.length){
      var l=el('div','links');
      links.forEach(function(x){
        var a=el('a','',esc(x[0])+' ↗'); a.href=/^https?:/.test(x[1])?x[1]:('#'+encodeURIComponent(x[1]));
        a.target='_blank'; a.rel='noopener';
        a.addEventListener('click',function(){track('pay_click',{channel:'link',method:x[0]});});
        l.appendChild(a);
      });
      s.appendChild(l);
    }
    if(!hasReal){
      var w=el('div','warn','<strong>'+esc(T.payPending)+'</strong><br>'+esc(T.payPendingDesc));
      s.appendChild(w);
    }
    /* 无论是否已配收款码，都保留「按订单索取」通道（B2B 合同/发票场景必需） */
    if(P.fallback && P.fallback.enabled !== false){
      var body = [
        'Hi Qianru,', '', 'I would like to receive the official payment details for:',
        '  - Product / service:', '  - Order amount & currency:', '  - Company / billing name:',
        '', 'Source page: '+location.href, 'Ref: '+expId+' / '+V, ''
      ].join('\n');
      var href = 'mailto:'+(C.email||'')+'?subject='+encodeURIComponent((P.fallback.subject||'Request payment details'))+'&body='+encodeURIComponent(body);
      var b=el('a','btn',T.requestPay); b.href=href;
      b.addEventListener('click',function(){track('payment_request',{fallback:true,has_real_pay:!!hasReal});});
      s.appendChild(b);
    }
    return s;
  }

  function agentSection(){
    var s = el('div','sec','<h4>'+T.cAgent+'</h4>');
    if(A.endpoint){
      var chat=el('div','chat');
      var inp=el('input'); inp.type='text'; inp.placeholder=T.ask; inp.setAttribute('aria-label',T.ask);
      var btn=el('button','',T.send); btn.type='button';
      var reply=el('div','reply'); reply.style.display='none';
      btn.onclick=function(){
        var msg=(inp.value||'').trim(); if(!msg) return;
        track('agent_send',{provider:A.provider||'custom'});
        reply.style.display='block'; reply.textContent='…'; inp.value='';
        fetch(A.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({message:msg,site:sitePath,exp:expId,variant:V,ts:Date.now()})})
          .then(function(r){return r.text();}).then(function(t){reply.textContent=t.slice(0,1200);})
          .catch(function(){reply.textContent=T.agentPending;});
      };
      inp.addEventListener('keydown',function(e){if(e.key==='Enter')btn.click();});
      chat.appendChild(inp); chat.appendChild(btn); s.appendChild(chat); s.appendChild(reply);
      var g=el('p','note',esc(A.greeting||'')); s.insertBefore(g,chat);
    } else {
      var n=el('p','note',esc(T.agentPending)); s.appendChild(n);
      if(A.fallbackToEmail!==false && C.email){
        var a=el('a','btn sec2','✉ '+esc(C.email)); a.href='mailto:'+C.email;
        a.addEventListener('click',function(){track('contact_click',{channel:'agent_fallback'});});
        s.appendChild(a);
      }
    }
    return s;
  }

  function adminSection(){
    var miss=[];
    if(!P.wechatQr) miss.push('微信收款码图片');
    if(!P.alipayQr) miss.push('支付宝收款码图片');
    if(!P.paypal && !P.stripe) miss.push('PayPal / Stripe 收款链接（国际客户）');
    if(!P.bank && !(P.corporateBank && P.corporateBank.available)) miss.push('对公账户信息（合同 / 形式发票）');
    if(!C.whatsapp) miss.push('WhatsApp Business 号码');
    if(!C.booking) miss.push('预约/会议链接');
    if(!A.endpoint) miss.push('AI Agent chat webhook');
    if(!AB.eventEndpoint) miss.push('A/B 埋点接收端点（可选）');
    if(!C.domainEmailReady) miss.push('margueriteasbury.com 的 MX/SPF（域名已注册，尚无 A/MX 记录）');
    var d=el('div','admin','<b>'+esc(T.admin)+'</b>');
    var ul=el('ul');
    miss.forEach(function(m){ul.appendChild(el('li','',esc(m)));});
    d.appendChild(ul);
    d.appendChild(el('p','', '实验 '+esc(expId)+' · 变体 '+V+' · 共 '+miss.length+' 项待补'));
    return d;
  }

  /* ---------- 组装 ---------- */
  var fab = el('button','fab',esc(T.fab));
  fab.type='button'; fab.setAttribute('aria-label',T.fab); fab.setAttribute('aria-expanded','false');
  var panel = el('div','panel');
  var hd = el('div','hd','<h3>'+esc(T.title)+'</h3><p>'+esc(B.name||'')+' · '+esc(T.sub)+'</p>');
  panel.appendChild(hd);
  var sections = V === 'A' ? [contactSection(), paySection(), agentSection()] : [paySection(), contactSection(), agentSection()];
  sections.forEach(function(x){panel.appendChild(x);});
  if(ADMIN) panel.appendChild(adminSection());
  panel.appendChild(el('div','ft','CPK v'+esc(CFG.version||'1.0.0')+' · '+esc(expId)+' · '+V));
  wrap.appendChild(fab); wrap.appendChild(panel);

  var opened=false;
  fab.onclick=function(){
    opened=!opened; panel.classList.toggle('on',opened);
    fab.setAttribute('aria-expanded',String(opened));
    if(opened) track('panel_open'); else track('panel_close');
    if(opened) track('impression');
  };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&opened){fab.click();} });
  track('kit_load');
})();
