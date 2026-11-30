/* ============================================================
 * data.js — 万物法则官网唯一数据源（双语字典）
 * 结构：I18N.zh / I18N.en 完全同构；取值缺失时回退英文。
 * 业务线收敛后对外口径：一条主线 + 两个底座 + 实验室。
 * ============================================================ */
window.I18N = (function () {
  'use strict';

  const zh = {
    langName: '中',
    nav: {
      product: '产品',
      map: '业务版图',
      beta: '内测',
      apply: '报名',
      cta: '报名内测'
    },
    hero: {
      eyebrow: 'SELLERPILOT · BY 万物法则',
      t1: '外贸 AI 副驾，',
      t2: '越用越懂你。',
      lead: '替你记住每个客户：沟通自动归档、承诺自动提取、次日跟进提醒、按你的语气起草回复——你审核后才发出。不碰资金，不做代运营。',
      cta1: '报名内测',
      cta2: '看业务版图',
      chips: ['内测免费', '48 小时开通', '你审核才发出', '数据仅为你服务']
    },
    pain: {
      eyebrow: 'WHY · 为什么需要它',
      title: '外贸人每天都在丢的三样东西',
      sub: '不是订单丢了，是订单之间的信息丢了。',
      items: [
        { icon: '散', h: '客户信息散', d: '脑子里、微信里、表格里各一份。谁都不爱录入，换个人接手就断档。' },
        { icon: '忘', h: '跟进靠记性', d: '“下周寄样”“报价再压 5 个点”——说过的话没人记，漏掉的跟进没人提醒。' },
        { icon: '乱', h: '对外口径乱', d: '发给客户的材料版本不一，每个客户都要从头讲一遍你是谁。' }
      ]
    },
    product: {
      eyebrow: 'WHAT · 它做什么',
      title: '三个能力，一个副驾',
      sub: '金额与关键判断走确定性规则，模型只做理解与起草。AI 做的事，事后都能复算。',
      items: [
        { num: '01', h: '客户记忆', d: '聊完对着手机说一遍，自动归档到对应客户，提取承诺与待办。交互越多，越懂这个客户。', tag: '越用越聪明' },
        { num: '02', h: '可验证事实', d: '关键动作留痕，生成一页可复算回执。报价、验货、进度，凭什么可信？凭证据。', tag: '信任资产' },
        { num: '03', h: '角色编排', d: '谁找货、谁验货、谁跟单，各担一角。副驾把重复环节跑掉，异常才需要人。', tag: '分工即网络' }
      ]
    },
    scene: {
      eyebrow: 'IN USE · 一天怎么用',
      title: '你是工厂主，今天开了三个客户的会',
      steps: [
        '对着手机说出刚才聊了什么——不用填任何表。',
        '副驾归档到对应客户，提取出承诺：“下周寄样”“报价再压 5 个点”。',
        '第二天早上，它提醒你该跟进了，并给你一版按你语气写的回复草稿。',
        '你改两句，审核后发出。它记住了你的改法，下次更接近你的说法。'
      ],
      result: '三个月后，它不是一个工具，是你客户关系的记忆本身。'
    },
    map: {
      eyebrow: 'MAP · 业务版图',
      title: '一条主线，两个底座，一个实验室',
      sub: '我们收敛为一条业务主线，其余资产为主线服务。',
      main: {
        label: '主线 · 内测中',
        h: 'SellerPilot 外贸 AI 副驾',
        d: '当前唯一产品主线。面向外贸业务员、外贸公司与工厂负责人，内测免费。',
        cta: '报名内测'
      },
      bases: [
        { label: '实业底座', h: 'Margueritesbury 定制', d: 'OEM / ODM 服饰定制站，十种语言面向海外买家。真实的工厂业务，是副驾的第一块试验田。', url: '/custom/', cta: '访问定制站' },
        { label: '信任底座', h: '创始人 & 学术', d: '黄倩如的个人站与学术记录——这家公司背后是一个真实的人。', url: '/qianruhuang/', cta: '访问个人站' }
      ],
      labs: {
        label: '实验室 · 探索存档',
        title: '过程中的探索，在线可看',
        items: [
          { h: 'AI 助手演示', d: '三层记忆、越用越聪明的交互原型。', url: '/assistant/' },
          { h: '哈耶克与价格信号', d: '我们为什么相信分散知识与自发秩序。', url: '/hayek/' },
          { h: '角色网络', d: '每个角色一个独立站， ten roles, one network。', url: '/network/' },
          { h: '整合平台', d: '五视图一体化演示。', url: '/platform/' }
        ]
      }
    },
    beta: {
      eyebrow: 'BETA · 内测说明',
      title: '首批各 10 席，现在报名',
      sub: '免费换取你的真实反馈，共同决定这个产品的形状。',
      rows: [
        { k: '招谁', v: '外贸业务员 / 外贸公司老板 / 工厂负责人，首批各 10 席。' },
        { k: '费用', v: '内测期免费。正式版会收费，内测用户锁定老用户价。' },
        { k: '回报', v: '每周一次 15 分钟真实反馈。' },
        { k: '开通', v: '报名后 48 小时内开通。' },
        { k: '边界', v: '不碰资金、不代运营；物流仓储类暂不做。' }
      ],
      faqTitle: '常见问题',
      faqs: [
        { q: '我的客户数据安全吗？', a: '内测期数据仅用于为你提供服务，不对外提供。详细口径以内测协议为准。' },
        { q: '我一个人 / 小团队能用吗？', a: '内测就是为你们设计的，反而是最合适的。' },
        { q: '跟 CRM / AI 客服有什么区别？', a: 'CRM 要你自己录入，它替你记；AI 客服对外回答，它对内帮你记客户、备跟进。' },
        { q: '什么时候正式上线？', a: '内测反馈收敛后，暂无固定日期。内测用户优先，并且免费期优先。' }
      ]
    },
    apply: {
      eyebrow: 'APPLY · 报名',
      title: '两步完成报名',
      sub: '复制下面的模板，填写后发给我们。收到后 48 小时内开通。',
      copyBtn: '一键复制报名模板',
      copyTip: '点击复制，粘贴到微信或邮件，填好发送即可。',
      copied: '已复制 ✓ 去粘贴吧',
      contact: '发送至：你的对接微信 / 邮箱（内测群二维码见公众号“万物法则”）'
    },
    foot: {
      slogan: '把靠人记性跑的岗位，做成越用越懂你的软件。',
      entity: '浙江青釉轩雅服饰有限责任公司',
      brand: '万物法则 · SellerPilot',
      links: '全部入口',
      note: '内测数据口径以内测协议为准。本站由万物法则维护。'
    }
  };

  const en = {
    langName: 'EN',
    nav: {
      product: 'Product',
      map: 'Map',
      beta: 'Beta',
      apply: 'Apply',
      cta: 'Join the Beta'
    },
    hero: {
      eyebrow: 'SELLERPILOT · BY WANWU LAW',
      t1: 'A foreign-trade AI copilot',
      t2: 'that learns you by use.',
      lead: 'It remembers every client for you: conversations auto-filed, promises extracted, next-day follow-up reminders, replies drafted in your voice — sent only after your review. No funds touched, no agency work.',
      cta1: 'Join the Beta',
      cta2: 'See the map',
      chips: ['Free during beta', '48h activation', 'You approve before sending', 'Your data serves you only']
    },
    pain: {
      eyebrow: 'WHY',
      title: 'Three things traders lose every day',
      sub: 'Not orders lost — the information between orders.',
      items: [
        { icon: 'A', h: 'Client info scattered', d: 'In your head, in chats, in sheets. Nobody likes data entry; handovers break.' },
        { icon: 'B', h: 'Follow-up by memory', d: '"Sample next week", "push price 5%" — nobody logs it, nobody reminds you.' },
        { icon: 'C', h: 'Mixed messages', d: 'Materials in different versions; every prospect needs the story retold.' }
      ]
    },
    product: {
      eyebrow: 'WHAT',
      title: 'Three capabilities, one copilot',
      sub: 'Money and key judgments follow deterministic rules; models only understand and draft. Every AI action is recomputable.',
      items: [
        { num: '01', h: 'Client memory', d: 'Speak once after each meeting; it files, extracts promises and todos. The more you use it, the better it knows each client.', tag: 'Learns by use' },
        { num: '02', h: 'Verifiable facts', d: 'Key actions leave traces; one-page recomputable receipts. Why trust a quote? Because of evidence.', tag: 'Trust asset' },
        { num: '03', h: 'Role orchestration', d: 'Sourcing, inspection, follow-up — roles split the work. The copilot runs the routine; humans handle exceptions.', tag: 'Roles as network' }
      ]
    },
    scene: {
      eyebrow: 'IN USE · A DAY',
      title: 'You run a factory and had three client meetings today',
      steps: [
        'Speak into your phone about what was discussed — no forms to fill.',
        'The copilot files to each client and extracts promises: "samples next week", "price down 5%".',
        'Next morning it reminds you to follow up, with a draft written in your voice.',
        'You tweak two words, approve, send. It remembers your edits — closer to your voice next time.'
      ],
      result: 'Three months in, it is not a tool. It is the memory of your client relationships.'
    },
    map: {
      eyebrow: 'MAP',
      title: 'One main line, two foundations, one lab',
      sub: 'We run one product main line; everything else serves it.',
      main: {
        label: 'MAIN LINE · IN BETA',
        h: 'SellerPilot — foreign-trade AI copilot',
        d: 'Our single product line, for traders, trade companies and factory owners. Free during beta.',
        cta: 'Join the Beta'
      },
      bases: [
        { label: 'INDUSTRY FOUNDATION', h: 'Margueritesbury Custom', d: 'OEM / ODM apparel site in ten languages for overseas buyers. The real factory business — first proving ground of the copilot.', url: '/custom/', cta: 'Visit the site' },
        { label: 'TRUST FOUNDATION', h: 'Founder & Academia', d: 'Qianru Huang\'s personal site and academic record — a real person behind this company.', url: '/qianruhuang/', cta: 'Visit profile' }
      ],
      labs: {
        label: 'LAB · ARCHIVE',
        title: 'Explorations along the way, still online',
        items: [
          { h: 'AI assistant demo', d: 'Three-layer memory, learns by use. Interactive prototype.', url: '/assistant/' },
          { h: 'Hayek & price signals', d: 'Why we believe in dispersed knowledge and spontaneous order.', url: '/hayek/' },
          { h: 'Role network', d: 'One independent site per role. Ten roles, one network.', url: '/network/' },
          { h: 'Integrated platform', d: 'Five-view unified demo.', url: '/platform/' }
        ]
      }
    },
    beta: {
      eyebrow: 'BETA',
      title: 'First 10 seats each — apply now',
      sub: 'Free, in exchange for your honest weekly feedback.',
      rows: [
        { k: 'Who', v: 'Trader / trade-company owner / factory owner. First 10 seats each.' },
        { k: 'Cost', v: 'Free during beta. Paid later — beta users keep a legacy price.' },
        { k: 'Ask', v: 'One 15-minute honest feedback session per week.' },
        { k: 'Speed', v: 'Activated within 48 hours of applying.' },
        { k: 'Boundaries', v: 'No funds touched, no agency work; no logistics/warehousing for now.' }
      ],
      faqTitle: 'FAQ',
      faqs: [
        { q: 'Is my client data safe?', a: 'During beta, data is used only to serve you, never shared outward. Details in the beta agreement.' },
        { q: 'Solo or small team?', a: 'The beta is designed exactly for you.' },
        { q: 'How is it different from CRM / AI chatbots?', a: 'CRM makes you type; this remembers for you. Chatbots answer outward; this memorizes and prepares follow-ups inward.' },
        { q: 'When is the official launch?', a: 'After beta feedback converges. No fixed date — beta users go first, free.' }
      ]
    },
    apply: {
      eyebrow: 'APPLY',
      title: 'Apply in two steps',
      sub: 'Copy the template below, fill it in and send it over. Activated within 48 hours.',
      copyBtn: 'Copy application template',
      copyTip: 'Click to copy, paste into WeChat or email, fill in and send.',
      copied: 'Copied ✓ Now paste it',
      contact: 'Send to: your contact WeChat / email (QR code of the beta group is on our official account "Wanwu Law")'
    },
    foot: {
      slogan: 'Turn memory-run jobs into software that learns you by use.',
      entity: 'Zhejiang Qingyou Xuanya Apparel Co., Ltd.',
      brand: 'Wanwu Law · SellerPilot',
      links: 'All entry points',
      note: 'Beta terms subject to the beta agreement. Maintained by Wanwu Law.'
    }
  };

  /* 报名模板（不走字典，直接按语言取） */
  const APPLY_TEXT = {
    zh: '【SellerPilot 内测报名】\n姓名：\n身份：外贸业务员 / 外贸公司老板 / 工厂负责人（选一个）\n公司 / 团队规模：\n主要产品或行业：\n最大的三个痛点：\n联系方式（微信）：\n—— 提交后 48 小时内开通，内测期免费。',
    en: '[SellerPilot Beta Application]\nName:\nRole: trader / trade-company owner / factory owner (pick one)\nCompany / team size:\nMain products or industry:\nTop three pain points:\nContact (WeChat):\n— Activated within 48h. Free during beta.'
  };

  return { zh, en, APPLY_TEXT };
})();
