/* 万物法则 · SellerPilot OS — 整合平台交互
   数据口径全部来自自有资产：OS 九段状态机/六项成本账本、347/123/129/214、10 角色、三条收入线。
   竞品只借鉴前端呈现（signal 芯片、record page、agent 侧栏），不改变自有流程。 */
'use strict';

/* ---------- 双语字典 ---------- */
const I18N = {
  nav:{zh:['概览','操作台','AI 员工','角色网络','商业模式'],en:['Overview','Console','AI Agents','Role Network','Business']},
  overview:{
    eyebrow:{zh:'万物法则 · 一张能自动运转的网',en:'WANWU LAW · A NETWORK THAT RUNS ITSELF'},
    title1:{zh:'让每个人在外贸里，',en:'Give everyone a role'},
    title2:{zh:'承担一个角色',en:'in foreign trade.'},
    lead:{zh:'把中国货和想买中国货的人接成一张网：工厂上架、外贸员跟单、买家验货、导游带路、货代报关——谁都不用干完全部，谁都能凭自己那一段分到钱。确定性规则管钱、AI 管语言，每一单算得清、追得到、可验证。',en:'Connect Chinese goods with the people who want them: factories list, traders follow, buyers inspect, guides lead, freight forwards. No one does it all; everyone earns from their segment. Deterministic rules handle money, AI handles language — every order is counted, tracked and verifiable.'},
    cta1:{zh:'进入操作台',en:'Open the console'},
    cta2:{zh:'看商业模式',en:'See the business model'},
    netTitle:{zh:'角色网络 · 实时',en:'Role network · live'},
    netHint:{zh:'10 个角色',en:'10 roles'},
  },
  stats:{
    a:{n:'347',zh:'采集来源',en:'Sources collected'},
    b:{n:'123',zh:'商品入网',en:'Listings onboarded'},
    c:{n:'129',zh:'自动发布',en:'Auto-published'},
    d:{n:'214',zh:'规则暂缓（安全特性）',en:'Rules held (safety feature)'},
    tag:{zh:'L2 实测 · 2026-11-04 真实批次',en:'L2 measured · real batch 2026-11-04'},
  },
  sections:{
    core:{eyebrow:{zh:'核心差异',en:'THE DIFFERENCE'},title:{zh:'别人卖效率，我们卖可验证的信任',en:'Others sell efficiency. We sell verifiable trust.'},sub:{zh:'四件事别人抄不走——这是「自己的工作flows」，不因竞品而改变。',en:'Four things no one can copy — our own workflows, unchanged by competitors.'}},
    stack:{eyebrow:{zh:'三层能力栈',en:'THREE-LAYER STACK'},title:{zh:'钱、执行、信任，各归其位',en:'Money, execution and trust, each in its place'},sub:{zh:'AI 只做高价值判断；金额与利润由公式产生，不让模型碰数字。',en:'AI only handles high-value judgment; amounts and profit come from formulas, never from the model.'}},
    cmp:{eyebrow:{zh:'竞品参照',en:'COMPETITOR REFERENCE'},title:{zh:'学前端，不学流程',en:'Learn the frontend, not the workflow'},sub:{zh:'三家各上一课，但都改变不了我们的主线。',en:'Three lessons learned — none changes our main line.'}},
  },
  console:{
    crumb:{zh:'OPERATING SYSTEM / 操作台',en:'OPERATING SYSTEM / CONSOLE'},
    side1:{zh:'经营',en:'OPERATIONS'}, side2:{zh:'可信与配置',en:'TRUST & CONFIG'},
    nav:{zh:['驾驶舱','外贸·询单跟单','利润账本','可验证事件','店铺接入','规则与口径'],en:['Cockpit','Orders & Follow-up','Profit Ledger','Verifiable Events','Store Connect','Rules & Policy']},
    navIcon:['▤','⇄','▦','⛓','⇩','⚙'],
  },
  footer:{zh:'法律主体：浙江青釉轩雅服饰有限责任公司 · 一张网，从一个人的一个角色开始',en:'Legal entity: Zhejiang Qingyou Xuan Ya Apparel Co., Ltd. · One network, starting with one person, one role'},
};

/* ---------- 全局状态 ---------- */
let lang = 'zh';
let currentView = 'overview';
let currentConsole = 'cockpit';
let roleFilter = 'all';
let openRole = null;
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>Array.from(el.querySelectorAll(s));
const t = (obj)=> obj ? (obj[lang]||obj.zh) : '';
const cur = (zh,en)=> lang==='zh'?zh:en;

/* ---------- 数据 ---------- */
const CORE = [
  {num:'01',zh:{h:'确定性规则管钱，LLM 管语言',p:'金额、利润、报价全由公式产生；LLM 只处理询单理解、多语言与文案。214 条规则主动暂缓——知道什么时候不该动，本身就是产品力。'},en:{h:'Deterministic rules handle money, LLM handles language',p:'Amounts, profit and quotes come from formulas; the LLM only handles inquiry understanding, languages and copy. 214 rules hold action on purpose — knowing when not to act is the product.'}},
  {num:'02',zh:{h:'九段状态机 + 六项成本账本',p:'一单从询盘到收汇走九段确定性状态机；采购/头程/尾程/佣金/广告/管理六项成本逐单过账，CIF 保本价先算清再报价，杜绝卖一单亏一单。'},en:{h:'Nine-stage state machine + six-item cost ledger',p:'Each order runs a nine-stage deterministic state machine; six costs post per order and CIF break-even is calculated before quoting — no more losing money per sale.'}},
  {num:'03',zh:{h:'可验证事实层',p:'哈希链 + EAS 链下签名 + OTS 比特币锚定，每一步可独立复算。别人讲「AI 帮你干活」，我们讲「AI 干的活，每一笔都能向任何人证明」。'},en:{h:'Verifiable fact layer',p:'Hash chain + EAS off-chain signatures + OTS Bitcoin anchoring; every step independently recomputable. Others say “AI works for you”; we say “what AI did can be proven to anyone.”'}},
  {num:'04',zh:{h:'义乌式角色网络',p:'不是给一家企业装软件，而是让每个人在网络里承担角色、按贡献分润——工厂、外贸员、买家、导游、货代、主播、验货、开发者。多边网络，不是单边 SaaS。'},en:{h:'Yiwu-style role network',p:'Not software for one company — a network where everyone takes a role and earns by contribution: factories, traders, buyers, guides, freight, creators, inspectors, developers. A multi-sided network, not single-sided SaaS.'}},
];

const STACK = [
  {idx:'L1',zh:{h:'感知 · 连接器',c:'把散落的店铺、邮件、询单、物流数据接成统一上下文（Universal Context）。',items:['Shopify / Amazon / CSV','邮件与询单解析','物流与报关事件','AI 视觉看图认货（参考 DeepLab / YOLO）']},en:{h:'Sense · Connectors',c:'Unify scattered store, email, inquiry and logistics data into one context.',items:['Shopify / Amazon / CSV','Email & inquiry parsing','Logistics & customs events','Vision AI recognition (ref. DeepLab / YOLO)']}},
  {idx:'L2',zh:{h:'决策 · 确定性内核',c:'规则判断金额、暂缓与恢复；AI 只做高价值判断，不碰关键数字。',items:['九段确定性状态机','CIF 保本价公式','六项成本账本','补货点 ROP = 日销×35 + 1.65σ']},en:{h:'Decide · Deterministic core',c:'Rules decide money, holds and recovery; AI only handles high-value judgment.',items:['Nine-stage deterministic state machine','CIF break-even formula','Six-item cost ledger','Reorder point ROP = daily×35 + 1.65σ']}},
  {idx:'L3',zh:{h:'执行 + 可信',c:'执行 Agent 跑重复活并留痕；每层写进哈希链，事后任何人可复算。',items:['选品/定价/履约/流量 四模块','异常才提醒人介入','EAS 链下签名 + OTS 锚定','一页式可复算回执']},en:{h:'Execute + Trust',c:'Execution agents run routine work with a trace; each step enters a hash chain.',items:['Selection / pricing / fulfillment / traffic','Humans alerted only on exceptions','EAS signatures + OTS anchoring','One-page recomputable receipt']}},
];

const CMP = [
  {zh:{m:'DigLab',learn:'服务边界清晰：先明确范围、再给专属报价；把能力做成可点开的服务卡。',dont:'不学它的项目定制——一次性交付不可规模化。'},en:{m:'DigLab',learn:'Clear service scope: define scope first, then quote; package capabilities as clickable service cards.',dont:'Not its project-based custom work — one-off delivery does not scale.'}},
  {zh:{m:'AgentNine',learn:'按业务场景拆 AI 员工（获客/询盘/履约/回款），用经营结果而非对话轮数衡量；可靠·可控·可审计。',dont:'不学「人只做决策」——我们把人放进网络里承担角色、按贡献分润。'},en:{m:'AgentNine',learn:'Split AI employees by business scenario (acquisition/inquiry/fulfillment/collection); measure by business outcomes, not chat turns. Reliable · controllable · auditable.',dont:'Not “humans only decide” — we put people in the network with roles and revenue share.'}},
  {zh:{m:'Attio',learn:'前端值得学：signal 芯片、记录页、Agent 侧栏、可问任何营收问题、Universal Context。',dont:'不学通用 CRM 与按席位收费——我们按店收月费，执行者是 Agent 不是人。'},en:{m:'Attio',learn:'Frontend worth learning: signal chips, record pages, agent sidebar, ask any revenue question, Universal Context.',dont:'Not generic CRM or per-seat pricing — we charge per store per month; agents execute, not people.'}},
  {zh:{m:'万物法则（我们）',learn:'确定性规则管钱 + 可验证事实层 + 义乌式角色网络——别人卖效率，我们卖可验证的信任。',dont:'主线不变：不因任何竞品改变「让每个人在外贸里承担一个角色」。'},en:{m:'Wanwu Law (us)',learn:'Deterministic rules for money + verifiable fact layer + Yiwu-style role network — others sell efficiency, we sell verifiable trust.',dont:'Main line unchanged: “give everyone a role in foreign trade” — no competitor changes that.'}},
];

const ROLES = [
  {id:'factory',num:'01',cat:'supply',ic:'厂',color:'gold',zh:{name:'工厂 / 供应商',sub:'有货、有产线、想直接接到海外订单',who:'你有工厂或稳定货源，想跳过层层压价。',does:'上架货品、报价、按单生产、接受验货、发货。',system:'货品结构化建档，接询盘先算 CIF 保本价再报价；生产与验货节点进九段状态机。',earn:'按成交订单的供货款结算。',status:'可加入'},en:{name:'Factory / Supplier',sub:'Goods and a line, want overseas orders directly',who:'You run a factory or have reliable supply.',does:'List goods, quote, produce, inspect, ship.',system:'Structured listings, CIF break-even before quoting, production and inspection in the state machine.',earn:'Paid per fulfilled order.',status:'Open'}},
  {id:'trader',num:'02',cat:'supply',ic:'贸',color:'blue',zh:{name:'外贸员 / 买手',sub:'懂询盘、懂报价、能把一单跟到底',who:'你会跟客户、会算价、能把询盘变成回款。',does:'接询盘、核价报价、跟单、催回款。',system:'CIF 保本一键算清，六项成本账本记明细，九段状态机盯节点，异常才提醒你介入。',earn:'按跟成订单提成或服务费。',status:'可加入'},en:{name:'Trader / Buyer',sub:'Know inquiries, quotes and closing deals',who:'You turn inquiries into payment.',does:'Take inquiries, price, follow, collect.',system:'One-click CIF break-even, six-item ledger, nine-stage tracking — you handle exceptions only.',earn:'Commission or fee per closed order.',status:'Open'}},
  {id:'buyer',num:'03',cat:'demand',ic:'买',color:'green',zh:{name:'海外买家 / 采购',sub:'老外找货、验货、来中国',who:'海外采购商、侨胞或第一次来中国找货的人。',does:'看货、发询盘、来中国看样验货、下单。',system:'margueritesbury 官网先看中国货和中国行；注册一个账号就把你和工厂、货代接成工作流。',earn:'需求方价值在于更透明的价格和履约。',status:'官网入口'},en:{name:'Overseas Buyer',sub:'Foreigners sourcing, inspecting, visiting China',who:'Overseas buyers, diaspora or first-time visitors.',does:'Browse, inquire, visit, inspect, order.',system:'margueritesbury shows goods and China trips; one account connects you to factories and freight.',earn:'Transparent pricing and fulfilment.',status:'Site entry'}},
  {id:'guide',num:'04',cat:'demand',ic:'游',color:'green',zh:{name:'导游 / 地接',sub:'带老外来中国看市场',who:'你会外语、能带团、熟悉本地产业带。',does:'接待、带看市场、安排行程与翻译。',system:'旅游是获客，注册是入网——你带来的每个人都是网络里的新角色。',earn:'带团服务费 + 你带来的买家后续成交的引荐分成。',status:'整合中'},en:{name:'Guide / Local Host',sub:'Bring foreigners to see China’s markets',who:'You speak the language and know the local clusters.',does:'Host, show markets, arrange trips and interpreting.',system:'Travel is acquisition; registration is onboarding — everyone you bring becomes a new role.',earn:'Hosting fee + referral share on buyers you bring.',status:'Integrating'}},
  {id:'freight',num:'05',cat:'supply',ic:'运',color:'blue',zh:{name:'货代 / 报关 / 海外仓',sub:'把货安全、准时送到买家手里',who:'你有物流、报关或海外仓能力。',does:'订舱、报关、海外仓配、尾程派送。',system:'物流事件进状态机，买家能查进度；服务对接按技术服务对价结算，我们不垫运费。',earn:'服务费对接 + 供应商返佣（按服务费形式收）。',status:'可加入'},en:{name:'Freight / Customs / Warehouse',sub:'Get goods delivered safely and on time',who:'You have logistics, customs or warehouse capacity.',does:'Booking, customs, warehousing, last mile.',system:'Logistics events enter the state machine; buyers track progress. Settled as service fees.',earn:'Service fees + supplier rebates (as service consideration).',status:'Open'}},
  {id:'inspector',num:'06',cat:'service',ic:'检',color:'purple',zh:{name:'验货 / 质检 / 跟拍',sub:'让「货真」有凭有据',who:'你会验货、能拍照取证、懂质量标准。',does:'验货、拍照取证、出具报告、现场证据入链。',system:'现场证据进入可验证事实层，报告哈希上链；验货不通过自动拦截，避免问题货发出。',earn:'按验货单结算，声誉随履历累积。',status:'整合中'},en:{name:'Inspector / QC',sub:'Make “goods are real” provable',who:'You inspect goods and document evidence.',does:'Inspect, photograph, report, anchor evidence.',system:'Field evidence enters the verifiable layer; failed inspection auto-holds the order.',earn:'Paid per inspection; reputation accumulates.',status:'Integrating'}},
  {id:'creator',num:'07',cat:'demand',ic:'播',color:'green',zh:{name:'主播 / 内容创作者',sub:'把货讲清楚、把人带进来',who:'你会直播、会拍视频、会讲产品故事。',does:'直播带货、短视频、多语言内容。',system:'AI 生成多语言素材与文案（LLM 管语言），发布留痕；内容带来的线索进入角色网络。',earn:'内容服务费 + 带货成交分成。',status:'整合中'},en:{name:'Creator / Streamer',sub:'Explain goods and bring people in',who:'You stream, shoot video and tell product stories.',does:'Livestream, short video, multilingual content.',system:'AI generates multilingual copy (LLM handles language); publishing is traced; leads enter the network.',earn:'Content fees + sales share.',status:'Integrating'}},
  {id:'fintech',num:'08',cat:'service',ic:'金',color:'purple',zh:{name:'支付 / 金融 / 服务商',sub:'让钱动得安全、可验证',who:'你有支付、保理、银行或企业服务能力。',does:'收款通道、资金服务、可验证事实采信。',system:'我们不碰钱、不做资金归集；向资金方提供可复算事实凭证，帮助授信与放款决策。',earn:'通道服务费 / 数据服务费（凭证张数计费）。',status:'生态合作'},en:{name:'Payment / Finance / Service',sub:'Move money safely and verifiably',who:'You provide payment, factoring, banking or enterprise services.',does:'Collection, funding, verifiable fact adoption.',system:'We never hold funds; we provide recomputable fact vouchers for credit and release decisions.',earn:'Channel fees / data service fees per voucher.',status:'Ecosystem'}},
  {id:'chamber',num:'09',cat:'service',ic:'商',color:'purple',zh:{name:'商会 / 政府 / 园区',sub:'把产业带和信任带进来',who:'你连接产业带、园区政策或商会资源。',does:'组织工厂、提供场地与背书、对接政策。',system:'社区沙龙供线索、供案例、供信任；核验徽章给工厂一个可复算的履约档案。',earn:'场馆套餐交易服务费 / 合作分成。',status:'生态合作'},en:{name:'Chamber / Gov / Park',sub:'Bring clusters and trust in',who:'You connect industrial clusters, parks or chambers.',does:'Organize factories, venues, endorsements, policy links.',system:'Community supplies leads, cases and trust; badges give factories a recomputable track record.',earn:'Venue package fees / cooperation share.',status:'Ecosystem'}},
  {id:'dev',num:'10',cat:'system',ic:'码',color:'gold',zh:{name:'开发者 / AI 工程师',sub:'给这张网加一段能力',who:'你会写软件、懂 Agent、想接进真实交易网络。',does:'接连接器、写 Agent、做集成与开源协议。',system:'SDK / API / MCP 开放接入；开源的是协议研究，商业系统闭源。关键路径用确定性规则，不用模型猜数字。',earn:'集成服务费 / 开源贡献声誉。',status:'开源可见'},en:{name:'Developer / AI Engineer',sub:'Add a capability to the network',who:'You build software, understand agents, want real transactions.',does:'Connectors, agents, integrations, open protocol.',system:'SDK / API / MCP open; protocol research is open source, commercial system closed. Critical paths use deterministic rules.',earn:'Integration fees / open-source reputation.',status:'Open source'}},
];

const COSTS = [
  {zh:'采购成本',en:'Procurement',v:42,c:'#C8A45D'},
  {zh:'头程物流',en:'Inbound freight',v:18,c:'#4C7EF3'},
  {zh:'尾程履约',en:'Last-mile',v:12,c:'#7FA2F7'},
  {zh:'平台佣金',en:'Platform fee',v:15,c:'#8E7BCF'},
  {zh:'广告分摊',en:'Ad spend',v:8,c:'#D8A23C'},
  {zh:'管理分摊',en:'Overhead',v:5,c:'#3FA37B'},
];
const STAGES = [
  {n:'01',zh:{t:'询盘受理',d:'读取邮件与询单，AI 理解意图、识别关键决策点。',s:'自动执行'},en:{t:'Inquiry intake',d:'Read email and inquiries; AI understands intent and key decision points.',s:'Auto'}},
  {n:'02',zh:{t:'CIF 保本核价',d:'公式算清六项成本与保本底价，低于底价自动拦截。',s:'确定性规则'},en:{t:'CIF break-even',d:'Formula computes six costs and floor price; below floor auto-holds.',s:'Deterministic'}},
  {n:'03',zh:{t:'报价发送',d:'LLM 生成多语言报价文案，金额由公式填入，模型不碰数字。',s:'AI + 规则'},en:{t:'Quote sent',d:'LLM writes multilingual copy; formulas fill the amounts.',s:'AI + rules'}},
  {n:'04',zh:{t:'下单生产',d:'生成采购单，供应商按类目匹配，生产节点进状态机。',s:'自动执行'},en:{t:'Order & produce',d:'Purchase order generated; supplier matched by category; nodes tracked.',s:'Auto'}},
  {n:'05',zh:{t:'验货质检',d:'现场证据入链，验货不通过自动拦截，问题货不发出。',s:'合规拦截'},en:{t:'Inspection',d:'Field evidence anchored; failed inspection auto-holds shipment.',s:'Compliance hold'}},
  {n:'06',zh:{t:'报关发货',d:'物流与报关事件进状态机，买家可查进度。',s:'自动执行'},en:{t:'Customs & ship',d:'Logistics and customs events tracked; buyers see progress.',s:'Auto'}},
  {n:'07',zh:{t:'收汇跟踪',d:'盯住逾期回款与客户沉默，异常才提醒人介入。',s:'AI 盯梢'},en:{t:'Collection',d:'Watch overdue payments and silence; humans alerted only on exceptions.',s:'AI watch'}},
  {n:'08',zh:{t:'结算过账',d:'逐单写入单一成本账本，六项成本全含，净利实时可见。',s:'确定性规则'},en:{t:'Settlement',d:'Each order posts to one cost ledger; net profit visible in real time.',s:'Deterministic'}},
  {n:'09',zh:{t:'回执生成',d:'一页式可复算回执，客户自己会转发——转发的是「我这单做成了」的证明。',s:'可验证'},en:{t:'Receipt',d:'One-page recomputable receipt customers forward — proof their order succeeded.',s:'Verifiable'}},
];
const AGENTS = [
  {ic:'◎',zh:{n:'外贸获客 Agent',sub:'找目标买家、研究背景、首轮触达',li:['匹配目标买家并研究背景','生成首轮触达并持续推进','线索不停在表格里']},en:{n:'Acquisition Agent',sub:'Find buyers, research, first outreach',li:['Match target buyers and research','Generate first outreach and follow up','No lead left in a spreadsheet']}},
  {ic:'✉',zh:{n:'询盘报价 Agent',sub:'读邮件与历史报价，推动成交',li:['识别未回复、未追价、关键决策点','CIF 保本价由公式算，AI 只写文案','推动下一步成交动作']},en:{n:'Inquiry & Quote Agent',sub:'Read email and quotes, drive deals',li:['Spot unanswered and key decision points','Formulas compute CIF; AI writes copy','Drive the next closing action']}},
  {ic:'▣',zh:{n:'订单履约 Agent',sub:'盯交期、库存、付款、异常',li:['持续追踪交期与异常状态','验货不通过自动拦截','结果写回业务系统并留痕']},en:{n:'Fulfillment Agent',sub:'Watch delivery, inventory, payment',li:['Track delivery and exceptions continuously','Failed inspection auto-holds','Write results back with a trace']}},
  {ic:'↺',zh:{n:'回款复购 Agent',sub:'盯逾期回款与复购窗口',li:['识别客户沉默与逾期回款','抓住复购窗口主动经营','重要动作由企业确认']},en:{n:'Collection Agent',sub:'Watch overdue payments and repeat',li:['Spot silence and overdue payments','Catch repeat-purchase windows','Key actions confirmed by the enterprise']}},
];

const REVENUE = [
  {n:'01',zh:{h:'订阅 · 现金流底盘',price:'¥3,000 + ¥1,500/店/月',p:'8 步链路自动跑，工厂只管发货。按店收月费——因为执行者是 Agent 不是人，成本随规模次线性增长。'},en:{h:'Subscription · cash-flow base',price:'¥3,000 + ¥1,500/store/month',p:'8 steps run automatically; factories only ship. Per-store monthly fee because agents execute, not people — cost grows sub-linearly.'},c:'#C8A45D'},
  {n:'02',zh:{h:'核验凭证 · 护城河',price:'¥8,000–15,000/年（建议）',p:'给工厂发可复算履约徽章，客户敢按徽章下单。每多一个被核验工厂，客户多一个下单理由——五条线里唯一有网络效应的一条。'},en:{h:'Verification · moat',price:'¥8,000–15,000/yr (proposed)',p:'Recomputable track-record badges; buyers dare order. Each verified factory gives buyers another reason — the only line with network effects.'},c:'#4C7EF3'},
  {n:'03',zh:{h:'分润 · 规模弹性',price:'GMV 0.5%–1%（建议）',p:'成交服务费、物流对接返佣、资金方数据服务费。三条红线：不碰钱、不做货运主体、分润基数可复算。'},en:{h:'Revenue share · scale',price:'0.5%–1% of GMV (proposed)',p:'Success fees, logistics rebates, data service fees. Three red lines: never hold funds, no freight principal, recomputable basis.'},c:'#3FA37B'},
];
const PHASES = [
  {t:'S1 · 立信',zh:{time:'0–3 月',d:'把 L2 做成 L3：首批付费客户 + 首张核验徽章 + 首笔成交服务费。',v:'验收：≥3 家订阅回款；1 笔按徽章成交'},en:{time:'0–3 mo',d:'Move L2 to L3: first paying customers, first badge, first success fee.',v:'Verify: ≥3 subscriptions paid; 1 badge-based deal'}},
  {t:'S2 · 复制',zh:{time:'3–9 月',d:'把「单店人效」做成可复述的数字；供应商目录到 30 家。',v:'验收：人托管店数 ≥8；核验→成交转化率实测'},en:{time:'3–9 mo',d:'Turn “stores per operator” into a repeatable number; 30 suppliers.',v:'Verify: ≥8 stores/operator; measured conversion'}},
  {t:'S3 · 放大',zh:{time:'9 月+',d:'凭证层接入资金方，抽「信任过路费」；绿色凭证成第二曲线。',v:'验收：≥1 家资金方采信凭证；GREEN_COMPUTE 首单'},en:{time:'9 mo+',d:'Connect vouchers to funders for a trust toll; green vouchers as second curve.',v:'Verify: ≥1 funcer adopts vouchers; first GREEN_COMPUTE order'}},
];
const VERIFY = [
  {zh:{t:'订单事件发生',m:'order.created · SKU/数量/金额',b:'店铺连接器或人工录入，进入单一成本账本。'},en:{t:'Order event occurs',m:'order.created · SKU/qty/amount',b:'Store connector or manual entry enters the single cost ledger.'}},
  {zh:{t:'逐步写入哈希链',m:'hash(prev + event + policyHash)',b:'每一步链式哈希，改一步后面全变，篡改可检。'},en:{t:'Each step enters hash chain',m:'hash(prev + event + policyHash)',b:'Chained hashes; changing one step breaks the rest — tampering detectable.'}},
  {zh:{t:'EAS 链下签名',m:'attest(schema, attester 0x71A1…0b0)',b:'可验证作证，不把每单数据上链，只签摘要与锚点。'},en:{t:'EAS off-chain signature',m:'attest(schema, attester 0x71A1…0b0)',b:'Verifiable attestation; digest and anchor only, not every order on-chain.'}},
  {zh:{t:'OTS 锚定比特币',m:'OpenTimestamps → Bitcoin block #974847',b:'把链头锚定到比特币，获得时间戳存在性证明。'},en:{t:'OTS anchors to Bitcoin',m:'OpenTimestamps → Bitcoin block #974847',b:'Anchor the chain head to Bitcoin for a timestamped existence proof.'}},
  {zh:{t:'一页式可复算回执',m:'receipt.html · 任何人可独立复算',b:'客户、资金方、验货方拿同一份回执，口径一致。'},en:{t:'One-page recomputable receipt',m:'receipt.html · anyone can recompute',b:'Customers, funders and inspectors share one receipt and one set of facts.'}},
];

/* ---------- 视图渲染 ---------- */
function render(){ buildTopnav(); const v=$('#view');
  if(currentView==='overview') v.innerHTML=viewOverview();
  else if(currentView==='console') v.innerHTML=viewConsole();
  else if(currentView==='agents') v.innerHTML=viewAgents();
  else if(currentView==='roles') v.innerHTML=viewRoles();
  else if(currentView==='business') v.innerHTML=viewBusiness();
  bindView();
}

function buildTopnav(){
  const labels=I18N.nav[lang];
  $('#topnav').innerHTML=labels.map((l,i)=>`<button data-view="${['overview','console','agents','roles','business'][i]}" class="${currentView===['overview','console','agents','roles','business'][i]?'on':''}">${l}</button>`).join('');
}

function viewOverview(){
  const o=I18N.overview, s=I18N.stats, sec=I18N.sections;
  return `
  <section class="hero"><div class="wrap"><div class="hero-grid">
    <div>
      <span class="eyebrow">${t(o.eyebrow)}</span>
      <h1 class="hero-title">${t(o.title1)}<br><span class="gold">${t(o.title2)}</span></h1>
      <p class="hero-lead">${t(o.lead)}</p>
      <div class="hero-cta">
        <button class="btn btn-primary" data-go="console">${t(o.cta1)} <span>→</span></button>
        <button class="btn btn-ghost" data-go="business">${t(o.cta2)}</button>
      </div>
    </div>
    <div class="hero-visual"><div class="net-card">
      <div class="net-head"><span class="t">${t(o.netTitle)}</span><span class="pill g">● ${t(o.netHint)}</span></div>
      ${[['厂','工厂上架','gold'],['贸','外贸员核价','b'],['买','买家验货','g'],['游','导游带路','g'],['运','货代报关','b'],['检','验货入链','gold'],['码','开发者接入','b']].map(x=>`<div class="net-node"><span class="ic ${x[2]==='gold'?'':x[2]}">${x[0]}</span><span>${cur(x[1],({厂:'Factory lists',贸:'Trader prices',买:'Buyer inspects',游:'Guide leads',运:'Freight clears',检:'Inspection anchored',码:'Developer builds'})[x[0]])}</span><span class="arrow">→ 网</span></div>`).join('')}
    </div></div>
  </div></div></section>

  <section class="section"><div class="wrap">
    <div class="stats">
      ${[s.a,s.b,s.c,s.d].map((x,i)=>`<div class="stat"><div class="n ${i===3?'gold':''}">${x.n}</div><div class="l">${t(x)}</div>${i===0?`<div class="tag">${t(s.tag)}</div>`:''}</div>`).join('')}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">${t(sec.core.eyebrow)}</span><h2 class="sec-title" style="margin-top:14px">${t(sec.core.title)}</h2><p class="sec-sub">${t(sec.core.sub)}</p></div>
    <div class="grid-2">${CORE.map(c=>`<div class="feat"><span class="num">${c.num}</span><h3>${HF(c).h}</h3><p>${HF(c).p}</p></div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">${t(sec.stack.eyebrow)}</span><h2 class="sec-title" style="margin-top:14px">${t(sec.stack.title)}</h2><p class="sec-sub">${t(sec.stack.sub)}</p></div>
    <div class="stack">${STACK.map(x=>`<div class="stack-col"><div class="top"><span class="idx">${x.idx}</span><h4>${HF(x).h}</h4></div><div class="body"><p style="color:var(--tx2);font-size:12.5px;margin:0 0 10px">${HF(x).c}</p><ul>${(HF(x).items||[]).map((it,i)=>`<li>${it}</li>`).join('')}</ul></div></div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><span class="eyebrow">${t(sec.cmp.eyebrow)}</span><h2 class="sec-title" style="margin-top:14px">${t(sec.cmp.title)}</h2><p class="sec-sub">${t(sec.cmp.sub)}</p></div>
    <div class="tbl-wrap"><table class="cmp"><thead><tr><th>${cur('参照','Reference')}</th><th>${cur('学什么','Learn')}</th><th>${cur('不学什么','Do not learn')}</th></tr></thead><tbody>
      ${CMP.map((c,i)=>`<tr class="${i===3?'me':''}"><td>${HF(c).m}</td><td>${HF(c).learn}</td><td>${HF(c).dont}</td></tr>`).join('')}
    </tbody></table></div>
  </div></section>`;
}

/* 修复：CORE/STACK/CMP 的数据是 {zh:{...},en:{...}}，t() 需要能取到对象内的字段 */
function HF(x){ return (x[lang]||x.zh); }

function viewConsole(){
  const c=I18N.console;
  const nav=c.nav[lang], icons=c.navIcon;
  const body = currentConsole==='cockpit'?cockpit():
    currentConsole==='orders'?orders():
    currentConsole==='ledger'?ledger():
    currentConsole==='events'?events():
    currentConsole==='stores'?stores():rules();
  return `<div class="console"><aside class="side">
    <div class="grp">${c.side1[lang]}</div>
    ${nav.slice(0,3).map((n,i)=>`<button data-console="${['cockpit','orders','ledger'][i]}" class="${currentConsole===['cockpit','orders','ledger'][i]?'on':''}"><span class="si">${icons[i]}</span>${n}</button>`).join('')}
    <div class="grp">${c.side2[lang]}</div>
    ${nav.slice(3).map((n,i)=>`<button data-console="${['events','stores','rules'][i]}" class="${currentConsole===['events','stores','rules'][i]?'on':''}"><span class="si">${icons[i+3]}</span>${n}</button>`).join('')}
  </aside><div class="console-main">${body}</div></div>`;
}

function consoleHead(title,sub){
  return `<div class="crumb">${I18N.console.crumb[lang]}</div><div class="console-head"><div><h2>${title}</h2><p>${sub}</p></div><span class="pill a">● ${cur('真实数据结构','Real data structure')}</span></div>`;
}

function cockpit(){
  const kp=[
    {l:cur('在网 SKU','Listed SKUs'),ic:'▦',v:'123',d:cur('+ 从 347 来源采集','+ from 347 sources')},
    {l:cur('净利率','Net margin'),ic:'◈',v:'18.4%',d:cur('六项成本全含','all six costs included')},
    {l:cur('自动发布','Auto-published'),ic:'⇧',v:'129',d:cur('本批次','this batch')},
    {l:cur('异常拦截','Exceptions held'),ic:'⚠',v:'214',d:cur('规则暂缓 · 安全特性','rule holds · safety feature'),warn:true},
  ];
  return `${consoleHead(cur('驾驶舱','Cockpit'),cur('一条真实批次的经营全貌：采集 → 判断 → 发布 → 暂缓。','One real batch end-to-end: collect → decide → publish → hold.'))}
  <div class="kpis">${kp.map(x=>`<div class="kpi"><div class="kl"><span>${x.l}</span><span class="ic" style="background:rgba(200,164,93,.14);color:var(--gold-soft)">${x.ic}</span></div><div class="kv">${x.v}</div><div class="kd ${x.warn?'warn':''}">${x.d}</div></div>`).join('')}</div>
  <div class="two-col">
    <div class="panel"><div class="ph"><h3>${cur('六项成本结构','Six-item cost structure')}</h3><span class="hint">${cur('逐单过账 · 占比','per-order · share')}</span></div><div class="pb">
      ${COSTS.map(x=>`<div class="cost-row"><span class="cn">${t(x)}</span><div class="cost-bar"><i style="width:${x.v*2}%;background:${x.c}"></i></div><span class="cv">${x.v}%</span></div>`).join('')}
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:11.5px;color:var(--tx3)">${cur('金额由公式产生，不让 LLM 碰数字 · 来源：单一成本账本','Amounts from formulas, never from the LLM · source: single cost ledger')}</div>
    </div></div>
    <div class="panel"><div class="ph"><h3>${cur('九段状态机','Nine-stage state machine')}</h3><span class="hint">${cur('本批次','this batch')}</span></div><div class="pb"><div class="funnel">
      ${[['01',cur('询盘受理','Inquiry'),100,'done'],['02',cur('保本核价','Pricing'),84,'done'],['03',cur('报价发送','Quoted'),71,'done'],['04',cur('下单生产','Producing'),58,''],['05',cur('验货质检','Inspection'),42,'hold'],['06',cur('报关发货','Shipping'),30,'']].map(x=>`<div class="fstep ${x[3]}"><span class="fn">${x[0]}</span><div class="fbar"><i style="width:${x[2]}%"></i><span>${x[1]}</span></div><span class="fv">${x[2]}</span></div>`).join('')}
    </div></div></div>
  </div>
  <div class="panel"><div class="ph"><h3>${cur('此刻 · 异常预警','Now · exception alerts')}</h3><span class="hint">${cur('异常才提醒人介入','humans alerted only on exceptions')}</span></div><div class="pb">
    ${[[cur('低于底价被拦截','Below floor price held'),cur('SP-014 报价低于 CIF 保本价，系统已自动拦下，需人工确认。','SP-014 quoted below CIF floor; auto-held for confirmation.'),'var(--red)',cur('刚刚','just now')],[cur('验货不通过','Inspection failed'),cur('PO-2291 第三方验货合格率低于阈值，问题货未发出。','PO-2291 below QC threshold; goods not shipped.'),'var(--amber)',cur('12 分钟前','12m ago')],[cur('参数已变 · 旧建议作废','Params changed · old advice void'),cur('汇率更新，上一版报价建议自动失效，已重新计算。','FX updated; previous quote suggestions voided and recomputed.'),'var(--blue)',cur('38 分钟前','38m ago')]].map(a=>`<div class="alert"><span class="adot" style="background:${a[2]}"></span><div><div class="at">${a[0]}</div><div class="am">${a[1]}</div></div><span class="atime">${a[3]}</span></div>`).join('')}
  </div></div>`;
}

function orders(){
  return `${consoleHead(cur('外贸 · 询单跟单','Orders & Follow-up'),cur('九段确定性状态机：AI 管语言，规则管金额，异常才找人。','Nine-stage deterministic state machine: AI for language, rules for money, humans for exceptions.'))}
  <div class="stages">${STAGES.map((s,i)=>`<div class="stage ${i<3?'done':i===4?'hold':i<7?'auto':''}"><div class="sn">STAGE ${s.n}</div><div class="st">${HF(s).t}</div><div class="sd">${HF(s).d}</div><div class="ss"><span class="pill ${i===4?'a':i<3?'g':i>=7?'b':''}">${HF(s).s}</span></div></div>`).join('')}</div>`;
}

function ledger(){
  const rows=[
    ['#1042','SP-003 收纳套装',cur('收纳','Storage'),'¥186.40','¥152.10','¥34.30','+18.4%',true],
    ['#1043','SP-011 厨房挂架',cur('厨房','Kitchen'),'¥242.00','¥205.70','¥36.30','+15.0%',true],
    ['#1044','SP-007 旅行收纳包',cur('旅行','Travel'),'¥98.50','¥88.90','¥9.60','+9.7%',true],
    ['#1045','SP-014 折叠箱',cur('收纳','Storage'),'¥312.00','¥318.60','-¥6.60','-2.1%',false],
    ['#1046','SP-019 桌面 organizer',cur('办公','Office'),'¥156.00','¥128.90','¥27.10','+17.4%',true],
  ];
  return `${consoleHead(cur('利润账本','Profit Ledger'),cur('六项成本逐单过账：采购 / 头程 / 尾程 / 佣金 / 广告 / 管理，净利实时可见。','Six costs per order; net profit visible in real time.'))}
  <div class="tbl-tools">${[cur('全部订单','All orders'),cur('盈利','Profitable'),cur('亏损','Loss')].map((x,i)=>`<button class="chip ${i===0?'on':''}">${x}</button>`).join('')}<span class="pill g">${cur('成本来自真实数据占比 100%','100% of costs from real data')}</span></div>
  <div class="panel"><table class="dtable"><thead><tr><th>${cur('订单','Order')}</th><th>${cur('商品','SKU')}</th><th>${cur('类目','Category')}</th><th>${cur('营收','Revenue')}</th><th>${cur('六项成本','6 costs')}</th><th>${cur('净利','Net')}</th><th>${cur('净利率','Margin')}</th></tr></thead><tbody>
  ${rows.map(r=>`<tr><td class="name">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td><td class="num ${r[7?'6':'6']} ${r[7]?'pos':'neg'}">${r[5]}</td><td class="num ${r[7]?'pos':'neg'}">${r[6]}</td></tr>`).join('')}
  </tbody></table></div>`;
}

function events(){
  return `${consoleHead(cur('可验证事件','Verifiable Events'),cur('哈希链 + EAS 链下签名 + OTS 比特币锚定，每一步可独立复算。','Hash chain + EAS signatures + OTS Bitcoin anchoring; every step recomputable.'))}
  <div class="two-col"><div class="panel"><div class="ph"><h3>${cur('一单的信任链','Trust chain of one order')}</h3><span class="hint">#1042</span></div><div class="pb"><div class="verify-chain">
    ${VERIFY.map((v,i)=>`<div class="vc"><div class="vd">${i+1}</div><div><div class="vt">${HF(v).t}</div><div class="vm">${HF(v).m}</div><div class="vb">${HF(v).b}</div></div></div>`).join('')}
  </div></div></div>
  <div class="panel"><div class="ph"><h3>${cur('口径红线','Messaging red lines')}</h3></div><div class="pb">
    <div class="alert"><span class="adot" style="background:var(--green)"></span><div><div class="at">${cur('说：签名可验 / 来源可追 / 篡改可检','Say: verifiable signature / traceable origin / detectable tampering')}</div><div class="am">${cur('每一步都能向任何一方独立复算。','Every step independently recomputable to any party.')}</div></div></div>
    <div class="alert"><span class="adot" style="background:var(--red)"></span><div><div class="at">${cur('不说：上链即真','Do not say: on-chain means true')}</div><div class="am">${cur('链头锚定 + 每步可复算，不等于数据本身一定真实。','Anchoring and recomputation do not make the underlying data true.')}</div></div></div>
    <div class="alert"><span class="adot" style="background:var(--red)"></span><div><div class="at">${cur('不说：每单上链','Do not say: every order on-chain')}</div><div class="am">${cur('只签摘要与锚点，不把每单数据上链。','Only digests and anchors are signed, not every order.')}</div></div></div>
  </div></div></div>`;
}

function stores(){
  const rows=[
    {ic:'S',t:cur('Shopify','Shopify'),d:cur('Admin REST API 真实拉取商品（含成本/库存）+ 90 天订单','Admin REST API pulls products (cost/inventory) + 90-day orders'),pill:cur('可接入','Connectable'),cls:'g'},
    {ic:'A',t:cur('Amazon','Amazon'),d:cur('SP-API：LWA 换 token → Orders v3 → FBA 库存；成本用 CSV 补齐','SP-API: LWA token → Orders v3 → FBA inventory; cost via CSV'),pill:cur('可接入','Connectable'),cls:'g'},
    {ic:'C',t:'CSV',d:cur('自动识别 Shopify / Amazon 导出与通用模板——零门槛通道','Auto-detect Shopify / Amazon exports and generic template — zero barrier'),pill:cur('零门槛','Zero barrier'),cls:'b'},
    {ic:'D',t:cur('演示数据','Demo data'),d:cur('一键生成真实分布数据集，接自己的店铺后即刻替换','One-click realistic dataset, replaced once you connect your store'),pill:cur('体验','Try'),cls:'a'},
  ];
  return `${consoleHead(cur('店铺接入','Store Connect'),cur('四种接入方式。所有结论来自真实数据计算，无法从 API 获取的字段会明确降级并提示。','Four ways in. All conclusions from real data; fields unavailable via API degrade explicitly.'))}
  <div class="grid-2">${rows.map(r=>`<div class="feat"><div style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><div class="agent-ic" style="width:38px;height:38px;font-size:15px">${r.ic}</div><h3 style="margin:0;font-size:16px">${r.t}</h3><span class="pill ${r.cls}" style="margin-left:auto">${r.pill}</span></div><p>${r.d}</p></div>`).join('')}</div>`;
}

function rules(){
  return `${consoleHead(cur('规则与口径','Rules & Policy'),cur('金额与关键路径全走确定性规则；214 条暂缓是安全特性，不是缺陷。','Amounts and critical paths use deterministic rules; 214 holds are a safety feature, not a bug.'))}
  <div class="grid-3">
    ${[[cur('确定性优先','Deterministic first'),cur('利润核算、清货梯度、补货点全部规则计算，可复现、可回测、可审计。','Profit, markdown ladder and reorder points are all rule-based — reproducible, backtestable, auditable.'),'1'],[cur('暂缓与拦截','Holds & blocks'),cur('低于底价、跳段、验货不通过、超信用额度——系统先拦下，异常才提醒人。','Below floor, stage skip, failed inspection, over credit — the system holds first and alerts on exceptions.'),'2'],[cur('policyHash 绑定','policyHash binding'),cur('合同里的放款/分润规则哈希后绑进凭证；合同变更 = policyHash 变更 = 旧凭证自动失效。','Contract rules are hashed into vouchers; contract change = policyHash change = old vouchers void.'),'3']].map(x=>`<div class="feat"><span class="num">${x[2]}</span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}
  </div>
  <div class="panel" style="margin-top:16px"><div class="ph"><h3>${cur('AI 用在哪、不用在哪','Where AI is and is not used')}</h3></div><div class="pb">
    <div class="alert"><span class="adot" style="background:var(--blue)"></span><div><div class="at">${cur('AI 做','AI does')}</div><div class="am">${cur('爆品预测、内容生成、非结构化解析、异常归因、多语言询单理解。','Hit prediction, content generation, unstructured parsing, anomaly attribution, multilingual inquiry understanding.')}</div></div></div>
    <div class="alert"><span class="adot" style="background:var(--red)"></span><div><div class="at">${cur('AI 不做','AI does not')}</div><div class="am">${cur('金额、利润、报价、清货梯度、补货点——关键数字一律规则产生。','Amounts, profit, quotes, markdown ladders and reorder points — all key numbers from rules.')}</div></div></div>
  </div></div>`;
}

function viewAgents(){
  return `<div class="wrap" style="padding-top:44px;padding-bottom:70px">
    <span class="eyebrow">${cur('AI-NATIVE · 业务 AGENT','AI-NATIVE · BUSINESS AGENTS')}</span>
    <h1 class="hero-title" style="font-size:clamp(28px,4vw,46px)">${cur('老板做决策，',lang==='zh'?'':'')}${cur('Agent 负责执行','Agents execute')}</h1>
    <p class="hero-lead">${cur('把外贸最容易漏掉、最需要人盯的长程任务交给 AI 员工，再沉淀为企业级执行能力。用业务状态和经营结果衡量 AI 员工，而不是对话轮数——每一次行动都有依据、边界、回执和验收标准。','Give AI employees the long-tail tasks most often missed in foreign trade, then accumulate them into enterprise execution capability. Measure agents by business outcomes, not chat turns — every action has evidence, boundaries, receipts and acceptance criteria.')}</p>
    <div class="agent-grid" style="margin-top:34px">${AGENTS.map(a=>`<div class="agent"><div class="agent-top"><div class="agent-ic">${a.ic}</div><div><h3>${HF(a).n}</h3><div class="asub">${HF(a).sub}</div></div></div><ul>${(HF(a).li||[]).map(li=>`<li>${li}</li>`).join('')}</ul><div class="tri"><div><div class="tv">${cur('可靠','Reliable')}</div><div class="tl">${cur('拆解执行 · 逐步检查','decompose & check')}</div></div><div><div class="tv">${cur('可控','Controllable')}</div><div class="tl">${cur('权限边界 · 人工确认','boundaries & approval')}</div></div><div><div class="tv">${cur('可审计','Auditable')}</div><div class="tl">${cur('完整执行日志','full execution log')}</div></div></div></div>`).join('')}</div>
    <div class="panel" style="margin-top:18px"><div class="ph"><h3>${cur('AI Native 的五句话（对外统一口径）','Five AI-native statements (unified messaging)')}</h3></div><div class="pb">
      ${[cur('Agent 是执行者，不是建议者——发布与报价是自动执行留痕。','Agents execute, not advise — publishing and quoting leave an execution trace.'),cur('规则引擎管钱，LLM 管语言——金额全由公式产生。','Rules handle money, LLM handles language — amounts come from formulas.'),cur('知道什么时候不该动——214 条暂缓是产品力。','Know when not to act — 214 holds are a feature.'),cur('AI 做的事事后说得清——哈希链 + EAS + OTS，每一步可独立复算。','What AI did stays explainable — hash chain + EAS + OTS, recomputable.'),cur('人效随规模次线性——按店收费，因为执行者是 Agent 不是人。','Efficiency scales sub-linearly — per-store pricing because agents execute.')].map((x,i)=>`<div class="alert"><span class="adot" style="background:var(--gold)"></span><div><div class="at">0${i+1}</div><div class="am">${x}</div></div></div>`).join('')}
    </div></div>
  </div>`;
}

function viewRoles(){
  const cats=[
    {id:'all',zh:'全部角色',en:'All roles'},{id:'supply',zh:'供货与物流',en:'Supply & logistics'},
    {id:'demand',zh:'需求与流量',en:'Demand & traffic'},{id:'service',zh:'服务与信任',en:'Service & trust'},
    {id:'system',zh:'系统与开发',en:'System & dev'},
  ];
  const list=ROLES.filter(r=>roleFilter==='all'||r.cat===roleFilter);
  return `<div class="wrap" style="padding-top:44px;padding-bottom:70px">
    <span class="eyebrow">${cur('义乌式角色网络','YIWU-STYLE ROLE NETWORK')}</span>
    <h1 class="hero-title" style="font-size:clamp(28px,4vw,46px)">${cur('每个人都能在这里，','Everyone can find')}<br><span class="gold">${cur('找到一个角色','a role here')}</span></h1>
    <p class="hero-lead">${cur('谁都不用一个人干完全部，谁都能凭自己那一段赚到钱。点开一个角色，看它做什么、系统怎么帮、收益从哪来。','No one does it all; everyone earns from their segment. Open a role to see what it does, how the system helps and where the income comes from.')}</p>
    <div class="role-filters">${cats.map(c=>`<button class="chip ${roleFilter===c.id?'on':''}" data-role-filter="${c.id}">${t(c)}</button>`).join('')}</div>
    <div class="role-grid">${list.map(r=>{
      const d=r[lang]||r.zh; const isOpen=openRole===r.id;
      return `<div class="role ${isOpen?'open':''}" data-role="${r.id}"><div class="role-head"><div class="role-ic" style="background:rgba(200,164,93,.14);color:var(--gold-soft)">${r.ic}</div><div><h3>${d.name}</h3><div class="rsub">${d.sub}</div></div><span class="role-st pill ${r.status==='可加入'||r.status==='Open'?'g':r.status==='官网入口'||r.status==='Site entry'?'b':'a'}">${d.status}</span></div>
      <div class="role-body">
        <div class="rb"><b>${cur('你是谁：','Who: ')}</b><span>${d.who}</span></div>
        <div class="rb"><b>${cur('你做什么：','You do: ')}</b><span>${d.does}</span></div>
        <div class="rb"><b>${cur('系统怎么帮：','System helps: ')}</b><span>${d.system}</span></div>
        <div class="rb"><b>${cur('收益从哪来：','Income: ')}</b><span>${d.earn}</span></div>
        <a class="join-btn" href="mailto:hello@wanwulaw.com?subject=${encodeURIComponent(cur('我想加入角色网络：','Join role network: ')+d.name)}">${cur('登记这个角色 →','Register this role →')}</a>
      </div></div>`;
    }).join('')}</div>
    <div class="panel" style="margin-top:20px"><div class="pb" style="font-size:13px;color:var(--tx2)">${cur('这张网里还有：主播 / 内容创作者、支付 / 金融 / 服务商、商会 / 政府 / 园区、开发者 / AI 工程师。没有你要的角色？把你的能力发给我们，我们帮你在网络里定位。','Also in the network: creators, payment/finance providers, chambers/government/parks, developers/AI engineers. Missing your role? Send us your capability and we will place you.')}</div></div>
  </div>`;
}

function viewBusiness(){
  return `<div class="wrap" style="padding-top:44px;padding-bottom:70px">
    <span class="eyebrow">${cur('业务模式 · 三条收入曲线','BUSINESS MODEL · THREE REVENUE CURVES')}</span>
    <h1 class="hero-title" style="font-size:clamp(28px,4vw,46px)">${cur('把运营交出去，','Hand operations over,')}<br><span class="gold">${cur('把信任装进单据','put trust into documents')}</span></h1>
    <p class="hero-lead">${cur('订阅收现金流、凭证收护城河、分润收规模弹性。共同纪律：不靠差价赚钱——差价要垫资、持货、担价格波动；服务费/凭证费不需要。','Subscriptions for cash flow, vouchers for the moat, revenue share for scale. One discipline: no margin arbitrage — that needs capital, inventory and price risk; service and voucher fees do not.')}</p>
    <div class="rev-grid" style="margin-top:34px">${REVENUE.map(r=>`<div class="rev"><div class="rline" style="background:${r.c}"></div><div class="rnum">${r.n}</div><h3>${HF(r).h}</h3><div class="rprice">${HF(r).price}</div><p>${HF(r).p}</p></div>`).join('')}</div>

    <div class="section-head" style="margin-top:56px"><h2 class="sec-title" style="font-size:24px">${cur('两个飞轮，一个接合点','Two flywheels, one junction')}</h2><p class="sec-sub">${cur('数据飞轮在 products 内、社区飞轮在产品外；接合点是「一页式可复算回执」——客户自己会转发。','Data flywheel inside the product, community flywheel outside; the junction is the one-page recomputable receipt — customers forward it themselves.')}</p></div>
    <div class="loop">${[cur('更多店铺订阅','More subscriptions'),'→',cur('更多真实履约批次','More real batches'),'→',cur('更强核验徽章','Stronger badges'),'→',cur('更多按徽章成交','More badge-based deals'),'→',cur('更低获客成本','Lower CAC')].map(x=>x==='→'?`<span class="la">→</span>`:`<span class="ln">${x}</span>`).join('')}</div>

    <div class="section-head" style="margin-top:56px"><h2 class="sec-title" style="font-size:24px">${cur('三阶段增长模型','Three-stage growth')}</h2><p class="sec-sub">${cur('S3 之前不写任何收入绝对值进对外材料——收入结构是方向，不是财务预测。','No absolute revenue figures before S3 — structure is direction, not a financial forecast.')}</p></div>
    <div class="phase">${PHASES.map(p=>`<div class="phase-col"><div class="pt">${p.t}</div><h4>${HF(p).time}</h4><div class="pdesc">${HF(p).d}</div><div class="pverify">✓ ${HF(p).v}</div></div>`).join('')}</div>

    <div class="panel" style="margin-top:26px"><div class="ph"><h3>${cur('诚实边界','Honest boundaries')}</h3><span class="hint">${cur('当前公司整体处于 L2','Company overall at L2')}</span></div><div class="pb">
      ${[cur('全部收入是 L0 模型；第一笔真实回款（L3）之前，只用于内部对齐与讲清商业模式。','All revenue is L0 modelling; before the first real payment (L3), used only for alignment and explaining the model.'),cur('人效 ≥8 店/人是假设，首批试点必须实测；若实测 <5，定价与成本模型重做。','≥8 stores/operator is an assumption; pilots must measure it; if <5, redo pricing and cost model.'),cur('成交服务费抽佣比例需律师过一遍，避免被认定为无证经营支付结算。','Success fee rates need legal review to avoid being treated as unlicensed payment settlement.')].map(x=>`<div class="alert"><span class="adot" style="background:var(--amber)"></span><div><div class="am">${x}</div></div></div>`).join('')}
    </div></div>
  </div>`;
}

/* ---------- 交互绑定 ---------- */
function bindView(){
  $$('#topnav button').forEach(b=>b.onclick=()=>{currentView=b.dataset.view;window.scrollTo(0,0);render();});
  $$('[data-go]').forEach(b=>b.onclick=()=>{currentView=b.dataset.go;window.scrollTo(0,0);render();});
  $$('[data-console]').forEach(b=>b.onclick=()=>{currentConsole=b.dataset.console;render();});
  $$('[data-role-filter]').forEach(b=>b.onclick=()=>{roleFilter=b.dataset.roleFilter;openRole=null;render();});
  $$('[data-role]').forEach(r=>r.onclick=()=>{openRole=openRole===r.dataset.role?null:r.dataset.role;render();});
  $$('.chip:not([data-role-filter])').forEach(b=>b.onclick=()=>{$$('.chip:not([data-role-filter])').forEach(x=>x.classList.remove('on'));b.classList.add('on');});
  $('#brandHome').onclick=()=>{currentView='overview';window.scrollTo(0,0);render();};
}

$('#langToggle').onclick=()=>{
  lang=lang==='zh'?'en':'zh';
  document.body.dataset.lang=lang;
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  $$('[data-zh]').forEach(el=>{ el.textContent = t({zh:el.dataset.zh,en:el.dataset.en}); });
  render();
};

/* ---------- 启动 ---------- */
render();
