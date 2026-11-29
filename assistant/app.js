/* SellerPilot Copilot — 三层记忆交互演示
 * 纯前端、localStorage 持久化、确定性规则（不调用真实 LLM，已在页面标注演示态）。 */
(function () {
  'use strict';

  var KEY = 'sp_copilot_memory_v1';

  /* ---------- 双语文案 ---------- */
  var I18N = {
    zh: {
      statusBase: '在线 · ',
      statusNew: '正在认识你',
      statusKnown: '记住你了',
      smartLevel: function (n) { return 'Lv.' + n; },
      memUnit: function (n) { return n + ' 条记忆'; },
      skillUnit: function (n) { return n + ' 个技能'; },
      emptyMem: '还没有记忆，聊两句试试。',
      emptySkill: '还没有技能，跑通一个流程就会沉淀。',
      memTag: { role: '角色', pref: '偏好', fact: '事实', skill: '技能' },
      greet: '你好，我是 SellerPilot Copilot。你说一句你的角色或想干的事，我就开始记住你。比如「我是工厂，想报个 CIF 价」。',
      prompts: [
        '我是工厂，想报个 CIF 价',
        '帮我算这单的到岸成本',
        '把这套报价流程存成技能',
        '上次那个客户是谁来着？',
        '记一下：我习惯用美元报价'
      ],
      placeholder: '说点什么，比如「我是工厂，报个 CIF 价」…',
      resetConfirm: '确定清空所有记忆，重新开始吗？'
    },
    en: {
      statusBase: 'Online · ',
      statusNew: 'getting to know you',
      statusKnown: 'I remember you',
      smartLevel: function (n) { return 'Lv.' + n; },
      memUnit: function (n) { return n + (n === 1 ? ' memory' : ' memories'); },
      skillUnit: function (n) { return n + (n === 1 ? ' skill' : ' skills'); },
      emptyMem: 'No memory yet — say something.',
      emptySkill: 'No skills yet — complete a flow to learn one.',
      memTag: { role: 'role', pref: 'pref', fact: 'fact', skill: 'skill' },
      greet: 'Hi, I\'m SellerPilot Copilot. Tell me your role or what you want to do, and I\'ll start remembering. Try "I\'m a factory, quote a CIF price".',
      prompts: [
        'I\'m a factory, quote a CIF price',
        'Help me calculate landed cost',
        'Save this quoting flow as a skill',
        'Who was that client last time?',
        'Remember: I quote in USD'
      ],
      placeholder: 'Say something, e.g. "I\'m a factory, quote CIF"…',
      resetConfirm: 'Clear all memory and start over?'
    }
  };

  /* ---------- 对话规则：命中关键词 → 回复 + 记忆/技能动作 ---------- */
  var RULES = [
    {
      id: 'role',
      test: /(工厂|供应商|factory|supplier|我是.*厂)/i,
      reply: {
        zh: '记住了：你是工厂 / 供应商。以后报价我会先按产能和出厂成本算，再叠运费和保险。你在这张网里的角色已经存进 L2 持久记忆。',
        en: 'Got it: you\'re a factory / supplier. From now on I quote from capacity and ex-works cost first, then freight and insurance. Your role is stored in L2 persistent memory.'
      },
      mem: { kind: 'role', zh: '角色：工厂 / 供应商', en: 'Role: factory / supplier' }
    },
    {
      id: 'trader',
      test: /(外贸员|买手|trader|buyer|我做外贸)/i,
      reply: {
        zh: '记住了：你是外贸员 / 买手。我会帮你盯询盘、算 CIF 保本价、跟九段状态机。角色已存入 L2 持久记忆。',
        en: 'Got it: you\'re a trader / buyer. I\'ll watch inquiries, calculate CIF break-even and follow the nine-stage state machine. Role stored in L2 memory.'
      },
      mem: { kind: 'role', zh: '角色：外贸员 / 买手', en: 'Role: trader / buyer' }
    },
    {
      id: 'guide',
      test: /(导游|地接|guide|host|海外买家|买家|buyer)/i,
      reply: {
        zh: '记住了：你在这张网里的角色。老外来中国、注册成一个角色，是这张网的入口——我会帮你把获客和入网接起来。',
        en: 'Got it: your role in the network. Foreigners visiting China and registering a role is the entry point — I\'ll help you connect acquisition and onboarding.'
      },
      mem: { kind: 'role', zh: '角色：网络成员', en: 'Role: network member' }
    },
    {
      id: 'usd',
      test: /(美元|USD|美金|dollar)/i,
      reply: {
        zh: '记住了：你习惯用美元报价。以后所有价格我默认给 USD，需要换算成别的币种我会先问你汇率口径。偏好已存入 L2。',
        en: 'Got it: you quote in USD. I\'ll default all prices to USD and ask your rate basis before converting. Preference stored in L2.'
      },
      mem: { kind: 'pref', zh: '偏好：美元 (USD) 报价', en: 'Pref: quote in USD' }
    },
    {
      id: 'saveSkill',
      test: /(存成技能|保存技能|记住这个流程|下次直接用|save.*skill|as a skill|remember this flow)/i,
      reply: {
        zh: '已经把刚才的报价流程固化成技能「按我的口径算 CIF 报价」。下次你只要说「按上次的来」，我直接调用——这就是 L3 技能沉淀，越用越熟。',
        en: 'Saved the quoting flow as a skill: "calculate CIF my way". Next time just say "do it like last time" and I\'ll call it directly — that\'s L3 skill accumulation, sharpening with use.'
      },
      mem: { kind: 'skill', zh: '技能：按我的口径算 CIF 报价', en: 'Skill: calculate CIF my way' },
      addSkill: true
    },
    {
      id: 'client',
      test: /(客户|上次|谁来着|client|last time|who was)/i,
      reply: {
        zh: '从情景记忆里翻了一下：这是我们当前会话聊过的对象。要长期记住某个具体客户，你可以告诉我「记一下：客户 X 要 Y」，我会写进 L2 持久记忆，下次开新对话也还在。',
        en: 'From episodic memory: this is what we\'ve discussed this session. To remember a specific client long-term, say "remember: client X wants Y" and I\'ll write it to L2 persistent memory — there next session too.'
      }
    },
    {
      id: 'remember',
      test: /(记一下|记住|remember|note that)/i,
      reply: {
        zh: '好的，记下了。这条会写进 L2 持久记忆，关掉窗口再打开也还在——普通聊天机器人做不到这一点。',
        en: 'Noted. This goes into L2 persistent memory — here even after you close and reopen. A normal chatbot can\'t do that.'
      },
      mem: { kind: 'fact', zh: '记录：用户自定义事实', en: 'Fact: user-defined note' }
    },
    {
      id: 'cif',
      test: /(CIF|保本|到岸|成本|报价|quote|cost|landed|价格)/i,
      reply: {
        zh: '按确定性规则算：CIF 保本价 = 出厂成本 + 国内物流 + 运费 + 保险 + 平台费 + 预留利润，六项逐项列清。钱由公式算，不由我猜——我只负责把账算明白、把话说清楚。这类算法已经可以作为技能沉淀。',
        en: 'By deterministic rules: CIF break-even = ex-works + inland logistics + freight + insurance + platform fee + margin, six items itemized. Money comes from formulas, not guesses — I just make the books clear. This calculation can be saved as a skill.'
      },
      mem: { kind: 'fact', zh: '问过：CIF 保本价算法', en: 'Asked: CIF break-even formula' },
      hint: 'skill'
    }
  ];

  var FALLBACK = {
    zh: '收到。我会把这句话放进 L1 情景记忆，作为这次对话的上下文。你可以试着说「我是工厂」「帮我算 CIF 报价」或「存成技能」，看我怎么一层层记住你。',
    en: 'Got it. I\'ll put that in L1 episodic memory as context for this chat. Try "I\'m a factory", "calculate CIF" or "save as a skill" to watch me remember layer by layer.'
  };

  /* ---------- 状态 ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && Array.isArray(d.mems) && Array.isArray(d.skills)) return d;
      }
    } catch (e) { /* ignore */ }
    return { mems: [], skills: [] };
  }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
  }

  var state = load();
  var lang = 'zh';
  var $ = function (s) { return document.querySelector(s); };

  function t() { return I18N[lang]; }

  /* ---------- 渲染 ---------- */
  function msgHTML(text, who, learn) {
    var div = document.createElement('div');
    div.className = 'msg ' + who;
    div.textContent = text;
    if (learn) {
      var span = document.createElement('span');
      span.className = 'learn';
      span.textContent = learn;
      div.appendChild(span);
    }
    return div;
  }

  function addMessage(text, who, learn) {
    var log = $('#chatLog');
    log.appendChild(msgHTML(text, who, learn));
    log.scrollTop = log.scrollHeight;
  }

  function renderBrain() {
    var T = t();
    var mems = state.mems, skills = state.skills;
    // 熟练度：记忆 + 技能，最高 8 级封顶
    var points = mems.length + skills.length * 2;
    var level = Math.min(8, 1 + Math.floor(points / 2));
    var pct = Math.min(100, points / 16 * 100);

    $('#smartBadge').textContent = T.smartLevel(level);
    $('#smartBar').style.width = pct + '%';
    $('#memCount').textContent = T.memUnit(mems.length);
    $('#skillCount').textContent = T.skillUnit(skills.length);

    var ml = $('#memList');
    if (!mems.length) {
      ml.innerHTML = '<div class="empty">' + T.emptyMem + '</div>';
    } else {
      ml.innerHTML = mems.map(function (m) {
        var tag = T.memTag[m.kind] || m.kind;
        var txt = lang === 'en' ? (m.en || m.zh) : m.zh;
        return '<div class="mem-item"><span class="t">' + esc(tag) + '</span><span>' + esc(txt) + '</span></div>';
      }).join('');
    }

    var sl = $('#skillList');
    if (!skills.length) {
      sl.innerHTML = '<div class="empty">' + T.emptySkill + '</div>';
    } else {
      sl.innerHTML = skills.map(function (s) {
        return '<div class="skill-item">✦ ' + esc(lang === 'en' ? (s.en || s.zh) : s.zh) + '</div>';
      }).join('');
    }

    $('#statusLine').textContent = T.statusBase + (mems.length || skills.length ? T.statusKnown : T.statusNew);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderPrompts() {
    $('#prompts').innerHTML = t().prompts.map(function (p) {
      return '<button type="button">' + esc(p) + '</button>';
    }).join('');
    $('#chatInput').setAttribute('placeholder', t().placeholder);
  }

  /* ---------- 对话处理 ---------- */
  function dedupe(list, item) {
    var key = item.zh;
    return list.some(function (x) { return x.zh === key; }) ? list : list.concat([item]);
  }

  function respond(text) {
    var rule = RULES.find(function (r) { return r.test.test(text); });
    var reply = rule ? rule.reply[lang] : FALLBACK[lang];
    var learnParts = [];
    var changed = false;

    if (rule && rule.mem) {
      state.mems = dedupe(state.mems, rule.mem);
      if (rule.mem.kind === 'role' || rule.mem.kind === 'pref' || rule.mem.kind === 'fact') {
        learnParts.push((lang === 'en' ? 'Saved to L2 · ' : '已存入 L2 · ') + (t().memTag[rule.mem.kind] || rule.mem.kind));
      }
      changed = true;
    }
    if (rule && rule.addSkill) {
      var sk = { zh: '技能：按我的口径算 CIF 报价', en: 'Skill: calculate CIF my way' };
      state.skills = dedupe(state.skills, sk);
      learnParts.push(lang === 'en' ? 'Learned skill · L3' : '沉淀技能 · L3');
      changed = true;
    } else if (rule && rule.hint === 'skill' && state.mems.length >= 1) {
      learnParts.push(lang === 'en' ? 'Tip: say "save as skill"' : '提示：可说「存成技能」');
    } else {
      learnParts.push(lang === 'en' ? 'In L1 · episodic memory' : '已记入 L1 · 情景记忆');
    }

    if (changed) save(state);
    addMessage(reply, 'bot', learnParts.join(' · '));
    renderBrain();
  }

  function send(text) {
    text = (text || '').trim();
    if (!text) return;
    addMessage(text, 'user');
    // 用一点延迟让"思考"更自然
    window.setTimeout(function () { respond(text); }, 380);
  }

  /* ---------- 事件绑定 ---------- */
  function bind() {
    $('#chatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#chatInput');
      send(inp.value);
      inp.value = '';
    });
    $('#prompts').addEventListener('click', function (e) {
      if (e.target.tagName === 'BUTTON') send(e.target.textContent);
    });
    $('#resetBtn').addEventListener('click', function () {
      if (window.confirm(t().resetConfirm)) {
        state = { mems: [], skills: [] };
        save(state);
        $('#chatLog').innerHTML = '';
        addMessage(t().greet, 'bot');
        renderBrain();
      }
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); });
    });
    var nav = $('#nav');
    function sc() { nav.classList.toggle('scrolled', window.scrollY > 10); }
    window.addEventListener('scroll', sc, { passive: true }); sc();
  }

  /* ---------- 双语（与官网 data-zh/data-en 机制一致） ---------- */
  function setLang(l) {
    lang = l;
    document.body.setAttribute('data-lang', l);
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
    document.title = l === 'en'
      ? 'SellerPilot Copilot — An assistant that grows with your business'
      : 'SellerPilot Copilot — 越用越懂你生意的助手';
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      var v = el.getAttribute(l === 'en' ? 'data-en' : 'data-zh');
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-l') === l);
    });
    // 重渲染最后一条 bot 问候（若只有它）
    var log = $('#chatLog');
    if (log.children.length === 1) {
      log.innerHTML = '';
      addMessage(t().greet, 'bot');
    }
    renderPrompts();
    renderBrain();
  }

  /* ---------- 启动 ---------- */
  function init() {
    var start = document.body.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
    bind();
    // 先按初始语言填充问候与提示
    lang = start;
    addMessage(t().greet, 'bot');
    renderPrompts();
    renderBrain();
    setLang(start);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
