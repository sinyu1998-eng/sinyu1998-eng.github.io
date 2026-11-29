/* ============================================================
 * data.js — 唯一数据源（Single Source of Truth）
 * 规则：纯数据，零渲染逻辑；所有文案统一扁平结构 { zh, en }。
 * 竞品只借鉴前端呈现，业务口径全部来自自有资产（总盘/商业模型/OS）。
 * ============================================================ */
window.DATA = (function () {
  'use strict';

  /* 品牌与主体 */
  const BRAND = {
    name: { zh: '万物法则', en: 'Wanwu Law' },
    product: { zh: 'SellerPilot OS', en: 'SellerPilot OS' },
    entity: { zh: '浙江青釉轩雅服饰有限责任公司', en: 'Zhejiang Qingyou Xuanya Apparel Co., Ltd.' },
    domain: 'margueritesbury.com'
  };

  /* 三层框架 —— 回答朋友「独立网站还是内部系统」的核心叙事 */
  const LAYERS = [
    {
      key: 'main', num: '01', icon: '◎', tone: 'gold',
      role: { zh: '主站', en: 'Main site' },
      does: { zh: '负责被信任', en: 'Earns trust' },
      desc: { zh: '一个品牌、一套口径、可核验的履约档案。外人来到这里，先相信我们是谁。', en: 'One brand, one set of facts, verifiable track records. Outsiders learn who we are.' },
      link: '#/', cta: { zh: '看主站', en: 'View main site' }
    },
    {
      key: 'sub', num: '02', icon: '▦', tone: 'blue',
      role: { zh: '分站', en: 'Sub-sites' },
      does: { zh: '负责被看见', en: 'Gets discovered' },
      desc: { zh: '每个角色一个独立子站：工厂、外贸员、买家、导游、货代……各自能被搜索、能被直接访问。', en: 'One independent sub-site per role: factory, trader, buyer, guide, freight — each searchable and directly reachable.' },
      link: '#/s/factory', cta: { zh: '看分站', en: 'View a sub-site' }
    },
    {
      key: 'console', num: '03', icon: '⇄', tone: 'green',
      role: { zh: '操作台', en: 'Console' },
      does: { zh: '把询盘变成订单', en: 'Turns inquiries into orders' },
      desc: { zh: '内部寻单、跟单、算价、验货、结算。九段状态机自动跑，异常才需要人。', en: 'Internal sourcing, follow-up, pricing, inspection, settlement. A nine-stage machine runs it; humans handle exceptions.' },
      link: '#/app/cockpit', cta: { zh: '进操作台', en: 'Open console' }
    }
  ];

  /* 主站文案 */
  const MAIN = {
    hero: {
      eyebrow: { zh: 'SELLERPILOT OS · 外贸角色网络操作系统', en: 'SELLERPILOT OS · FOREIGN TRADE ROLE NETWORK' },
      title1: { zh: '让每个人在外贸里，', en: 'Give everyone a role' },
      title2: { zh: '承担一个角色', en: 'in foreign trade.' },
      lead: { zh: '主站负责被信任，分站负责被看见，操作台把询盘变成订单。三层共用一套品牌与数据口径。', en: 'The main site earns trust, sub-sites get discovered, and the console turns inquiries into orders. Three layers, one brand and one set of data.' },
      ctaPrimary: { zh: '进入操作台', en: 'Open the console' },
      ctaSecondary: { zh: '浏览分站', en: 'Browse sub-sites' },
      note: { zh: '三层协同 · 同一套品牌与数据', en: 'Three layers · one brand and data' }
    },
    layers: {
      eyebrow: { zh: '三层结构', en: 'THREE LAYERS' },
      title: { zh: '不是二选一，是三层一起用', en: 'Not either-or — three layers working together' },
      sub: { zh: '对外有独立网站矩阵，对内有寻单跟单操作台。它们不是两套东西，是同一张网的三个面。', en: 'An independent site matrix outward, a sourcing console inward — not two systems, but three faces of one network.' }
    },
    sites: {
      eyebrow: { zh: '分站矩阵', en: 'SUB-SITE MATRIX' },
      title: { zh: '每个角色，一个能被找到的独立站', en: 'One findable site per role' },
      sub: { zh: '点开任意分站看它长什么样，再从分站直接进入操作台。', en: 'Open any sub-site to see it, then step straight into the console.' }
    },
    agents: {
      eyebrow: { zh: 'AGENTS', en: 'AGENTS' },
      title: { zh: '几个 Agent，替你把重复的事做掉', en: 'A few agents handle the repetitive work' },
      sub: { zh: '金额与关键判断走确定性规则；LLM 只管语言与理解。AI 做的事，事后都能复算。', en: 'Amounts and key decisions follow deterministic rules; the LLM handles language and understanding. Every AI action is recomputable.' },
      items: [
        { icon: '建', name: { zh: '建站 Agent', en: 'Site Agent' }, desc: { zh: '根据资料生成页面结构、文案与产品分类。', en: 'Generate page structure, copy and categories from materials.' } },
        { icon: '文', name: { zh: '内容 Agent', en: 'Content Agent' }, desc: { zh: '把工厂语言改写成海外客户看得懂的产品描述。', en: 'Rewrite factory jargon into product copy overseas buyers understand.' } },
        { icon: '询', name: { zh: '询盘 Agent', en: 'Inquiry Agent' }, desc: { zh: '识别询盘意图、补齐关键信息、分配给对应业务员。', en: 'Detect intent, fill gaps, route to the right trader.' } },
        { icon: '价', name: { zh: '报价 Agent', en: 'Quote Agent' }, desc: { zh: '按成本账本给出底价与建议价，超权限必须人工确认。', en: 'Compute floor and suggested price from the ledger; out-of-policy needs approval.' } },
        { icon: '履', name: { zh: '履约 Agent', en: 'Fulfillment Agent' }, desc: { zh: '跟进生产、验货、订舱与出运节点，异常自动提醒。', en: 'Track production, inspection, booking and shipping; alert on exceptions.' } },
        { icon: '客', name: { zh: '客户 Agent', en: 'Customer Agent' }, desc: { zh: '记录每次沟通，提示谁该跟进、下次该说什么。', en: 'Log every touch, prompt who to follow up and what to say next.' } }
      ]
    },
    pricing: {
      eyebrow: { zh: 'PRICING', en: 'PRICING' },
      title: { zh: '先能用，再谈升级', en: 'Start usable, upgrade later' },
      sub: { zh: '以下为建议价格，正式发布前可能调整；首批商家按合作价执行。', en: 'Suggested prices, subject to change before launch; first merchants get partner pricing.' },
      plans: [
        { name: { zh: '试用', en: 'Trial' }, price: { zh: '¥0 / 14 天', en: '¥0 / 14 days' }, features: [{ zh: '1 个子域站点', en: '1 sub-site' }, { zh: '产品上限 20 个', en: 'Up to 20 products' }, { zh: '询盘直达邮箱', en: 'Inquiries to your inbox' }] },
        { name: { zh: '建站', en: 'Build' }, price: { zh: '¥1,999 起 / 一次', en: 'from ¥1,999 / once' }, featured: true, features: [{ zh: '独立子域 + 中英双语', en: 'Own subdomain + bilingual' }, { zh: '产品不限，含基础 SEO', en: 'Unlimited products, basic SEO' }, { zh: '可绑定自有域名', en: 'Bring your own domain' }, { zh: '一次人工润色', en: 'One human polish pass' }] },
        { name: { zh: '托管', en: 'Managed' }, price: { zh: '¥299 / 月起', en: 'from ¥299 / mo' }, features: [{ zh: '站点维护与内容更新', en: 'Maintenance and content updates' }, { zh: '询盘汇总与月度报告', en: 'Inquiry digest and monthly report' }, { zh: '对接操作台工作流', en: 'Connected to the console workflow' }] }
      ]
    },
    faq: {
      eyebrow: { zh: 'FAQ', en: 'FAQ' },
      title: { zh: '你可能想问', en: 'You may ask' },
      items: [
        { q: { zh: '子域名是我的，还是你们的？', en: 'Is the subdomain mine or yours?' }, a: { zh: '子域挂在 margueritesbury.com 下，由主站统一维护；你也可以随时绑定自己的域名，内容不变。', en: 'Subdomains sit under margueritesbury.com and are maintained centrally; you can bind your own domain anytime, content unchanged.' } },
        { q: { zh: '这是独立网站，还是内部系统？', en: 'Is this an independent site or an internal system?' }, a: { zh: '两者都是，且共用一套数据。分站是对外的独立网站；操作台是内部寻单跟单系统；主站负责让两者被信任。', en: 'Both, sharing one dataset. Sub-sites are outward-facing sites; the console is the internal sourcing system; the main site makes both trustworthy.' } },
        { q: { zh: '数据能自己带走吗？', en: 'Can I take my data with me?' }, a: { zh: '产品、询盘与订单记录都可导出；密钥由你自己保管。', en: 'Products, inquiries and orders are exportable; you keep your own credentials.' } }
      ]
    }
  };

  /* 分站 —— 10 个角色，每个含独立站该有的完整信息 */
  const SUBS = [
    {
      id: 'factory', num: '01', icon: '厂', tone: 'gold', cat: 'supply', domain: 'factory.margueritesbury.com',
      name: { zh: '工厂站', en: 'Factory Site' }, role: { zh: '工厂 / 供应商', en: 'Factory / Supplier' },
      tagline: { zh: '工厂只管发货', en: 'Factories only ship' },
      hero: { zh: '把你的货，直接摆到海外买家面前。', en: 'Put your goods directly in front of overseas buyers.' },
      intro: { zh: '跳过层层压价，接询盘先算清 CIF 保本价再报价。你和买家的每一步都在九段状态机里，进度可查、账目可算。', en: 'Skip layers of markups. Calculate CIF break-even before quoting. Every step with the buyer runs in a nine-stage machine — progress visible, books clear.' },
      features: [
        { h: { zh: '独立产品站', en: 'Independent product site' }, d: { zh: '中英双语、可被搜索、可绑自有域名。', en: 'Bilingual, searchable, bring your own domain.' } },
        { h: { zh: '先算保本价', en: 'Break-even first' }, d: { zh: '六项成本逐单过账，低于底价自动拦截。', en: 'Six costs per order; below-floor quotes auto-held.' } },
        { h: { zh: '验货可核验', en: 'Verifiable inspection' }, d: { zh: '现场证据入链，买家敢按徽章下单。', en: 'Field evidence anchored; buyers order by badge.' } }
      ],
      consoleModule: 'ledger'
    },
    {
      id: 'trader', num: '02', icon: '贸', tone: 'blue', cat: 'supply', domain: 'trader.margueritesbury.com',
      name: { zh: '外贸员站', en: 'Trader Site' }, role: { zh: '外贸员 / 买手', en: 'Trader / Buyer' },
      tagline: { zh: '询盘到回款，一单跟到底', en: 'From inquiry to payment, end to end' },
      hero: { zh: '别再让线索死在表格里。', en: 'Stop letting leads die in spreadsheets.' },
      intro: { zh: '接询盘、核价、跟单、催回款。CIF 保本一键算清，六项成本账本记明细，异常才提醒你介入——重复活交给系统。', en: 'Take inquiries, price, follow up, collect. One-click break-even, a six-item ledger, and alerts only on exceptions — the system does the routine.' },
      features: [
        { h: { zh: '询盘分配', en: 'Inquiry routing' }, d: { zh: '识别意图与关键信息，分给对应业务员。', en: 'Detect intent and route to the right person.' } },
        { h: { zh: '九段跟单', en: 'Nine-stage follow-up' }, d: { zh: '状态机盯节点，跳段与低价自动拦截。', en: 'State machine tracks stages; skips and low prices held.' } },
        { h: { zh: '客户提醒', en: 'Customer prompts' }, d: { zh: '记录每次沟通，提示下一步该说什么。', en: 'Log each touch and prompt the next move.' } }
      ],
      consoleModule: 'orders'
    },
    {
      id: 'buyer', num: '03', icon: '买', tone: 'green', cat: 'demand', domain: 'buy.margueritesbury.com',
      name: { zh: '买家站', en: 'Buyer Site' }, role: { zh: '海外买家 / 采购', en: 'Overseas Buyer' },
      tagline: { zh: '老外找货、验货、来中国', en: 'Source, inspect, visit China' },
      hero: { zh: '先看中国货，也看看中国。', en: 'See Chinese goods — and see China.' },
      intro: { zh: '一个账号把买家和工厂、货代接成一条工作流。看图认货、AI 视觉辅助识别，价格与履约都透明。', en: 'One account connects buyers with factories and freight. Vision-assisted recognition, transparent pricing and fulfilment.' },
      features: [
        { h: { zh: '看货与看行', en: 'Goods and trips' }, d: { zh: '产品目录与中国行内容在同一站。', en: 'Catalog and China-trip content in one place.' } },
        { h: { zh: '进度可查', en: 'Progress visible' }, d: { zh: '下单后生产、验货、出运节点都能查。', en: 'Track production, inspection and shipping.' } },
        { h: { zh: '一页回执', en: 'One-page receipt' }, d: { zh: '每单生成可复算回执，可独立验真。', en: 'A recomputable receipt per order.' } }
      ],
      consoleModule: 'events'
    },
    {
      id: 'guide', num: '04', icon: '游', tone: 'green', cat: 'demand', domain: 'travel.margueritesbury.com',
      name: { zh: '导游站', en: 'Guide Site' }, role: { zh: '导游 / 地接', en: 'Guide / Local Host' },
      tagline: { zh: '带老外来中国看市场', en: 'Bring buyers to China’s markets' },
      hero: { zh: '旅游是获客，注册是入网。', en: 'Travel is acquisition; registration is onboarding.' },
      intro: { zh: '你会外语、能带团、熟悉产业带。你带来的每个人，都是这张网里的新角色——带团服务费加上后续成交的引荐分成。', en: 'You speak the language, know the clusters. Everyone you bring becomes a new role — hosting fees plus referral share.' },
      features: [
        { h: { zh: '行程与带看', en: 'Trips and viewings' }, d: { zh: '发布带看路线与市场行程。', en: 'Publish market routes and itineraries.' } },
        { h: { zh: '带来即入网', en: 'Bring and onboard' }, d: { zh: '带团的人注册后成为网络新角色。', en: 'Visitors register and join the network.' } },
        { h: { zh: '引荐分成', en: 'Referral share' }, d: { zh: '你带来的买家后续成交，你分到一份。', en: 'You share in deals from buyers you brought.' } }
      ],
      consoleModule: 'cockpit'
    },
    {
      id: 'freight', num: '05', icon: '运', tone: 'blue', cat: 'supply', domain: 'logistics.margueritesbury.com',
      name: { zh: '货代站', en: 'Freight Site' }, role: { zh: '货代 / 报关 / 海外仓', en: 'Freight / Customs / Warehouse' },
      tagline: { zh: '把货安全准时送到', en: 'Deliver safely and on time' },
      hero: { zh: '订舱、报关、仓配，一段都不能漏。', en: 'Booking, customs, warehousing — nothing slips.' },
      intro: { zh: '你有物流、报关或海外仓能力。物流事件进状态机，买家能查进度；服务对接按技术服务对价结算，我们不垫运费。', en: 'You have logistics, customs or warehouse capacity. Events enter the state machine; buyers track progress; settled as service fees.' },
      features: [
        { h: { zh: '节点可查', en: 'Trackable nodes' }, d: { zh: '物流与报关事件进入统一状态机。', en: 'Logistics and customs events in one machine.' } },
        { h: { zh: '服务对接', en: 'Service matching' }, d: { zh: '按类目与距离匹配订单。', en: 'Match orders by category and distance.' } },
        { h: { zh: '不碰资金', en: 'No fund custody' }, d: { zh: '按服务费结算，不做货运主体。', en: 'Settled as service fees, no freight principal.' } }
      ],
      consoleModule: 'orders'
    },
    {
      id: 'inspect', num: '06', icon: '检', tone: 'purple', cat: 'service', domain: 'inspect.margueritesbury.com',
      name: { zh: '验货站', en: 'Inspection Site' }, role: { zh: '验货 / 质检 / 跟拍', en: 'Inspector / QC' },
      tagline: { zh: '让货真，有凭有据', en: 'Make “goods are real” provable' },
      hero: { zh: '现场证据入链，验货不通过就拦下。', en: 'Field evidence anchored; failed inspection holds the order.' },
      intro: { zh: '你会验货、能拍照取证、懂质量标准。报告哈希进可验证事实层，问题货自动拦截，声誉随履历累积。', en: 'You inspect and document. Reports enter the verifiable layer; bad goods auto-held; reputation accumulates.' },
      features: [
        { h: { zh: '现场取证', en: 'Field evidence' }, d: { zh: '拍照与单据进入可验证事实层。', en: 'Photos and documents enter the fact layer.' } },
        { h: { zh: '自动拦截', en: 'Auto-hold' }, d: { zh: '验货不通过，问题货不发出。', en: 'Failed inspection stops shipment.' } },
        { h: { zh: '声誉累积', en: 'Reputation' }, d: { zh: '按验货单结算，履历可查。', en: 'Paid per job, with a visible track record.' } }
      ],
      consoleModule: 'events'
    },
    {
      id: 'creator', num: '07', icon: '播', tone: 'green', cat: 'demand', domain: 'create.margueritesbury.com',
      name: { zh: '内容站', en: 'Creator Site' }, role: { zh: '主播 / 内容创作者', en: 'Creator / Streamer' },
      tagline: { zh: '把货讲清楚，把人带进来', en: 'Explain goods, bring people in' },
      hero: { zh: '内容带来的线索，直接进网。', en: 'Leads from content go straight into the network.' },
      intro: { zh: '你会直播、会拍视频、会讲产品故事。AI 生成多语言素材与文案，发布留痕；内容服务费加上带货成交分成。', en: 'You stream and tell stories. AI writes multilingual copy, publishing is traced; content fees plus sales share.' },
      features: [
        { h: { zh: '多语言素材', en: 'Multilingual copy' }, d: { zh: 'LLM 写文案，金额由公式填。', en: 'LLM writes copy; formulas fill amounts.' } },
        { h: { zh: '发布留痕', en: 'Traced publishing' }, d: { zh: '每次发布都进事件链。', en: 'Every post enters the event chain.' } },
        { h: { zh: '线索入网', en: 'Leads onboard' }, d: { zh: '内容带来的客户成为新角色。', en: 'Content leads become new roles.' } }
      ],
      consoleModule: 'cockpit'
    },
    {
      id: 'finance', num: '08', icon: '金', tone: 'purple', cat: 'service', domain: 'finance.margueritesbury.com',
      name: { zh: '金融站', en: 'Finance Site' }, role: { zh: '支付 / 金融 / 服务商', en: 'Payment / Finance / Service' },
      tagline: { zh: '让钱动得安全、可验证', en: 'Move money safely and verifiably' },
      hero: { zh: '我们不碰钱，只让事实能被采信。', en: 'We never hold funds — we make facts adoptable.' },
      intro: { zh: '你有支付、保理或银行能力。我们向资金方提供可复算事实凭证，帮助授信与放款决策——不碰钱、不做资金归集。', en: 'You provide payment or funding. We give funders recomputable fact vouchers for credit decisions — never holding funds.' },
      features: [
        { h: { zh: '可验事实', en: 'Verifiable facts' }, d: { zh: '凭证张数计费，来源可追。', en: 'Per-voucher fees, traceable origin.' } },
        { h: { zh: '放款依据', en: 'Release basis' }, d: { zh: '政策哈希绑定合同条款。', en: 'Policy hash binds contract terms.' } },
        { h: { zh: '不碰资金', en: 'No custody' }, d: { zh: '通道由你提供，我们只出凭证。', en: 'You run the rail; we issue vouchers.' } }
      ],
      consoleModule: 'rules'
    },
    {
      id: 'chamber', num: '09', icon: '商', tone: 'purple', cat: 'service', domain: 'cluster.margueritesbury.com',
      name: { zh: '产业站', en: 'Cluster Site' }, role: { zh: '商会 / 政府 / 园区', en: 'Chamber / Gov / Park' },
      tagline: { zh: '把产业带和信任带进来', en: 'Bring clusters and trust in' },
      hero: { zh: '沙龙供线索、供案例、供信任。', en: 'Community supplies leads, cases and trust.' },
      intro: { zh: '你连接产业带、园区政策或商会资源。核验徽章给工厂一个可复算的履约档案，场馆套餐把同行、货代、资金方放进同一个房间。', en: 'You connect clusters and policy. Badges give factories a recomputable record; venues bring peers, freight and funders together.' },
      features: [
        { h: { zh: '组织工厂', en: 'Organize factories' }, d: { zh: '产业带批量接入网络。', en: 'Onboard clusters at once.' } },
        { h: { zh: '核验徽章', en: 'Badges' }, d: { zh: '履约档案可复算、可展示。', en: 'Recomputable, displayable records.' } },
        { h: { zh: '场馆套餐', en: 'Venue packages' }, d: { zh: '沙龙与路演的线上入口。', en: 'Online entry for salons and demos.' } }
      ],
      consoleModule: 'stores'
    },
    {
      id: 'dev', num: '10', icon: '码', tone: 'gold', cat: 'system', domain: 'dev.margueritesbury.com',
      name: { zh: '开发站', en: 'Developer Site' }, role: { zh: '开发者 / AI 工程师', en: 'Developer / AI Engineer' },
      tagline: { zh: '给这张网加一段能力', en: 'Add a capability to the network' },
      hero: { zh: '协议研究开源，商业系统闭源。', en: 'Protocol research open; commercial system closed.' },
      intro: { zh: '你会写软件、懂 Agent、想接进真实交易网络。SDK / API / MCP 开放接入；关键路径用确定性规则，不用模型猜数字。', en: 'You build software and want real transactions. SDK / API / MCP are open; critical paths use deterministic rules, not guessed numbers.' },
      features: [
        { h: { zh: '开放接入', en: 'Open integration' }, d: { zh: 'SDK / API / MCP 三类入口。', en: 'SDK, API and MCP entry points.' } },
        { h: { zh: '确定性优先', en: 'Deterministic first' }, d: { zh: '金额走规则，AI 只做高价值判断。', en: 'Rules for money; AI for high-value judgment.' } },
        { h: { zh: '可验证', en: 'Verifiable' }, d: { zh: '哈希链 + EAS + OTS 锚定。', en: 'Hash chain + EAS + OTS anchoring.' } }
      ],
      consoleModule: 'rules'
    }
  ];

  /* 分类筛选 */
  const CATS = [
    { id: 'all', name: { zh: '全部分站', en: 'All sites' } },
    { id: 'supply', name: { zh: '供货与物流', en: 'Supply & logistics' } },
    { id: 'demand', name: { zh: '需求与流量', en: 'Demand & traffic' } },
    { id: 'service', name: { zh: '服务与信任', en: 'Service & trust' } },
    { id: 'system', name: { zh: '系统与开发', en: 'System & dev' } }
  ];

  /* 操作台数据 —— 六模块 */
  const CONSOLE = {
    nav: [
      { id: 'cockpit', icon: '▤', name: { zh: '驾驶舱', en: 'Cockpit' }, group: 'ops' },
      { id: 'orders', icon: '⇄', name: { zh: '外贸·询单跟单', en: 'Orders & Follow-up' }, group: 'ops' },
      { id: 'ledger', icon: '▦', name: { zh: '利润账本', en: 'Profit Ledger' }, group: 'ops' },
      { id: 'events', icon: '⛓', name: { zh: '可验证事件', en: 'Verifiable Events' }, group: 'trust' },
      { id: 'stores', icon: '⇩', name: { zh: '店铺接入', en: 'Store Connect' }, group: 'trust' },
      { id: 'rules', icon: '⚙', name: { zh: '规则与口径', en: 'Rules & Policy' }, group: 'trust' }
    ],
    groups: {
      ops: { zh: '经营', en: 'OPERATIONS' },
      trust: { zh: '可信与配置', en: 'TRUST & CONFIG' }
    },
    kpis: [
      { icon: '▦', label: { zh: '在网 SKU', en: 'Listed SKUs' }, value: '123', delta: { zh: '+ 从 347 来源采集', en: '+ from 347 sources' } },
      { icon: '◈', label: { zh: '净利率', en: 'Net margin' }, value: '18.4%', delta: { zh: '六项成本全含', en: 'all six costs included' } },
      { icon: '⇧', label: { zh: '自动发布', en: 'Auto-published' }, value: '129', delta: { zh: '本批次', en: 'this batch' } },
      { icon: '⚠', label: { zh: '异常拦截', en: 'Exceptions held' }, value: '214', delta: { zh: '规则暂缓 · 安全特性', en: 'rule holds · safety feature' }, warn: true }
    ],
    costs: [
      { name: { zh: '采购成本', en: 'Procurement' }, value: 42, color: '#C8A45D' },
      { name: { zh: '头程物流', en: 'Inbound freight' }, value: 18, color: '#4C7EF3' },
      { name: { zh: '尾程履约', en: 'Last-mile' }, value: 12, color: '#7FA2F7' },
      { name: { zh: '平台佣金', en: 'Platform fee' }, value: 15, color: '#8E7BCF' },
      { name: { zh: '广告分摊', en: 'Ad spend' }, value: 8, color: '#D8A23C' },
      { name: { zh: '管理分摊', en: 'Overhead' }, value: 5, color: '#3FA37B' }
    ],
    funnel: [
      { n: '01', name: { zh: '询盘受理', en: 'Inquiry' }, value: 100, state: 'done' },
      { n: '02', name: { zh: '保本核价', en: 'Pricing' }, value: 84, state: 'done' },
      { n: '03', name: { zh: '报价发送', en: 'Quoted' }, value: 71, state: 'done' },
      { n: '04', name: { zh: '下单生产', en: 'Producing' }, value: 58, state: 'auto' },
      { n: '05', name: { zh: '验货质检', en: 'Inspection' }, value: 42, state: 'hold' },
      { n: '06', name: { zh: '报关发货', en: 'Shipping' }, value: 30, state: 'auto' }
    ],
    alerts: [
      { tone: 'red', title: { zh: '低于底价被拦截', en: 'Below floor price held' }, msg: { zh: 'SP-014 报价低于 CIF 保本价，系统已自动拦下，需人工确认。', en: 'SP-014 below CIF floor; auto-held for confirmation.' }, time: { zh: '刚刚', en: 'just now' } },
      { tone: 'amber', title: { zh: '验货不通过', en: 'Inspection failed' }, msg: { zh: 'PO-2291 第三方验货合格率低于阈值，问题货未发出。', en: 'PO-2291 below QC threshold; goods not shipped.' }, time: { zh: '12 分钟前', en: '12m ago' } },
      { tone: 'blue', title: { zh: '参数已变 · 旧建议作废', en: 'Params changed · old advice void' }, msg: { zh: '汇率更新，上一版报价建议自动失效，已重新计算。', en: 'FX updated; previous quote suggestions voided and recomputed.' }, time: { zh: '38 分钟前', en: '38m ago' } }
    ],
    stages: [
      { n: '01', t: { zh: '询盘受理', en: 'Inquiry intake' }, d: { zh: '读取邮件与询单，AI 理解意图、识别关键决策点。', en: 'Read mail and inquiries; AI detects intent and decisions.' }, s: { zh: '自动执行', en: 'Auto' }, state: 'done' },
      { n: '02', t: { zh: 'CIF 保本核价', en: 'CIF break-even' }, d: { zh: '公式算清六项成本与保本底价，低于底价自动拦截。', en: 'Formula computes six costs and floor; below floor auto-holds.' }, s: { zh: '确定性规则', en: 'Deterministic' }, state: 'done' },
      { n: '03', t: { zh: '报价发送', en: 'Quote sent' }, d: { zh: 'LLM 生成多语言报价文案，金额由公式填入，模型不碰数字。', en: 'LLM writes multilingual copy; formulas fill the amounts.' }, s: { zh: 'AI + 规则', en: 'AI + rules' }, state: 'done' },
      { n: '04', t: { zh: '下单生产', en: 'Order & produce' }, d: { zh: '生成采购单，供应商按类目匹配，生产节点进状态机。', en: 'Purchase order generated; supplier matched by category.' }, s: { zh: '自动执行', en: 'Auto' }, state: 'auto' },
      { n: '05', t: { zh: '验货质检', en: 'Inspection' }, d: { zh: '现场证据入链，验货不通过自动拦截，问题货不发出。', en: 'Field evidence anchored; failed inspection auto-holds.' }, s: { zh: '合规拦截', en: 'Compliance hold' }, state: 'hold' },
      { n: '06', t: { zh: '报关发货', en: 'Customs & ship' }, d: { zh: '物流与报关事件进状态机，买家可查进度。', en: 'Logistics and customs events tracked; buyers see progress.' }, s: { zh: '自动执行', en: 'Auto' }, state: 'auto' },
      { n: '07', t: { zh: '收汇跟踪', en: 'Collection' }, d: { zh: '盯住逾期回款与客户沉默，异常才提醒人介入。', en: 'Watch overdue payments and silence; humans alerted on exceptions.' }, s: { zh: 'AI 盯梢', en: 'AI watch' }, state: 'auto' },
      { n: '08', t: { zh: '结算过账', en: 'Settlement' }, d: { zh: '逐单写入单一成本账本，六项成本全含，净利实时可见。', en: 'Each order posts to one cost ledger; net profit visible.' }, s: { zh: '确定性规则', en: 'Deterministic' }, state: 'auto' },
      { n: '09', t: { zh: '回执生成', en: 'Receipt' }, d: { zh: '一页式可复算回执，客户自己会转发。', en: 'One-page recomputable receipt customers forward.' }, s: { zh: '可验证', en: 'Verifiable' }, state: 'done' }
    ],
    ledger: [
      { id: '#1042', sku: 'SP-003 收纳套装', cat: { zh: '收纳', en: 'Storage' }, revenue: '¥186.40', cost: '¥152.10', net: '¥34.30', margin: '+18.4%', profit: true },
      { id: '#1043', sku: 'SP-011 厨房挂架', cat: { zh: '厨房', en: 'Kitchen' }, revenue: '¥242.00', cost: '¥205.70', net: '¥36.30', margin: '+15.0%', profit: true },
      { id: '#1044', sku: 'SP-007 旅行收纳包', cat: { zh: '旅行', en: 'Travel' }, revenue: '¥98.50', cost: '¥88.90', net: '¥9.60', margin: '+9.7%', profit: true },
      { id: '#1045', sku: 'SP-014 折叠箱', cat: { zh: '收纳', en: 'Storage' }, revenue: '¥312.00', cost: '¥318.60', net: '-¥6.60', margin: '-2.1%', profit: false },
      { id: '#1046', sku: 'SP-019 桌面收纳', cat: { zh: '办公', en: 'Office' }, revenue: '¥156.00', cost: '¥128.90', net: '¥27.10', margin: '+17.4%', profit: true }
    ],
    verify: [
      { t: { zh: '订单事件发生', en: 'Order event occurs' }, m: 'order.created · SKU/数量/金额', b: { zh: '店铺连接器或人工录入，进入单一成本账本。', en: 'Connector or manual entry enters the ledger.' } },
      { t: { zh: '逐步写入哈希链', en: 'Each step enters hash chain' }, m: 'hash(prev + event + policyHash)', b: { zh: '链式哈希，改一步后面全变，篡改可检。', en: 'Chained hashes; tampering detectable.' } },
      { t: { zh: 'EAS 链下签名', en: 'EAS off-chain signature' }, m: 'attest(schema, attester 0x71A1…0b0)', b: { zh: '可验证作证，不把每单数据上链。', en: 'Verifiable attestation; digests only.' } },
      { t: { zh: 'OTS 锚定比特币', en: 'OTS anchors to Bitcoin' }, m: 'OpenTimestamps → Bitcoin #974847', b: { zh: '链头锚定到比特币，获得时间戳存在性证明。', en: 'Chain head anchored for a timestamp proof.' } },
      { t: { zh: '一页式可复算回执', en: 'One-page receipt' }, m: 'receipt.html · 任何人可独立复算', b: { zh: '客户、资金方、验货方拿同一份回执。', en: 'Customers, funders, inspectors share one receipt.' } }
    ],
    stores: [
      { icon: 'S', name: 'Shopify', d: { zh: 'Admin REST API 拉取商品（含成本/库存）+ 90 天订单。', en: 'Admin REST API pulls products and 90-day orders.' }, tag: { zh: '可接入', en: 'Connectable' }, tone: 'g' },
      { icon: 'A', name: 'Amazon', d: { zh: 'SP-API：LWA 换 token → Orders v3 → FBA 库存。', en: 'SP-API: LWA token → Orders v3 → FBA inventory.' }, tag: { zh: '可接入', en: 'Connectable' }, tone: 'g' },
      { icon: 'C', name: 'CSV', d: { zh: '自动识别 Shopify / Amazon 导出与通用模板。', en: 'Auto-detect Shopify / Amazon exports and templates.' }, tag: { zh: '零门槛', en: 'Zero barrier' }, tone: 'b' },
      { icon: 'D', name: { zh: '演示数据', en: 'Demo data' }, d: { zh: '一键生成真实分布数据集，接入后即刻替换。', en: 'One-click realistic dataset, replaced on connect.' }, tag: { zh: '体验', en: 'Try' }, tone: 'a' }
    ],
    rules: [
      { n: '1', h: { zh: '确定性优先', en: 'Deterministic first' }, d: { zh: '利润核算、清货梯度、补货点全部规则计算，可复现、可回测、可审计。', en: 'Profit, markdown and reorder points are rule-based — reproducible and auditable.' } },
      { n: '2', h: { zh: '暂缓与拦截', en: 'Holds & blocks' }, d: { zh: '低于底价、跳段、验货不通过、超信用额度——系统先拦下，异常才提醒人。', en: 'Below floor, stage skip, failed inspection — the system holds first.' } },
      { n: '3', h: { zh: 'policyHash 绑定', en: 'policyHash binding' }, d: { zh: '合同规则哈希后绑进凭证；合同变更 = policyHash 变更 = 旧凭证失效。', en: 'Contract rules hashed into vouchers; a change voids old vouchers.' } }
    ],
    aiUse: {
      yes: { zh: 'AI 做：爆品预测、内容生成、非结构化解析、异常归因、多语言询单理解。', en: 'AI does: prediction, content, parsing, anomaly attribution, multilingual understanding.' },
      no: { zh: 'AI 不做：金额、利润、报价、清货梯度、补货点——关键数字一律规则产生。', en: 'AI does not: amounts, profit, quotes, markdown, reorder points — rules only.' }
    }
  };

  return { BRAND, LAYERS, MAIN, SUBS, CATS, CONSOLE };
})();
