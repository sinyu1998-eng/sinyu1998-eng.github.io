/* 项目索引 · 数据驱动渲染
   每条：tier 标签 / 名称（中英）/ 说明（中英）/ meta 规模 / 链接数组（线上 primary / GitHub / 相关页）
   state: live | build | plan，控制左上角状态点 */
(function () {
  const DATA = {
    g1: [
      {
        key: true, state: "live", tier: "FLAGSHIP · 聚合总站",
        zh: "CloudSail / SellerPilot 聚合总站", en: "CloudSail / SellerPilot Portal",
        dzh: "整套出海系统的对外总入口与门面：工厂只管发货，客户开发、报价、跟单、验货、物流在这里汇合。",
        den: "The public front door to the whole export system — factories just ship; client development, quoting, follow-up, inspection and logistics converge here.",
        meta: "cloudsail-portal · 97 files",
        links: [
          { t: "打开总站 ↗", u: "https://sellerpilot.47-79-34-141.sslip.io", p: 1 },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/cloudsail-portal" }
        ]
      },
      {
        state: "live", tier: "OS · 外贸工作台",
        zh: "SellerPilot OS", en: "SellerPilot OS",
        dzh: "外贸全流程操作系统：九段状态机、CIF 保本报价、成本账本、异常预警。",
        den: "Full-cycle export OS: nine-stage state machine, CIF break-even quotes, cost ledger, exception alerts.",
        meta: "sellerpilot-os · 60 files",
        links: [
          { t: "打开工作台 ↗", u: "https://sellerpilot-os.47-79-34-141.sslip.io", p: 1 },
          { t: "软件页 /os/", u: "/os/" },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/sellerpilot-os" }
        ]
      },
      {
        state: "live", tier: "CRM · 客户关系",
        zh: "EspoCRM 客户关系", en: "EspoCRM · client relations",
        dzh: "基于 EspoCRM 定制的客户与联系人管理，贸易线索与跟进流程的运营中枢。",
        den: "EspoCRM-based hub for clients, contacts, trade leads and follow-up flows.",
        meta: "cloudsail-crm · 4 files",
        links: [
          { t: "打开 CRM ↗", u: "https://crm.47-79-34-141.sslip.io" },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/cloudsail-crm" }
        ]
      },
      {
        state: "live", tier: "CONSOLE · 独立操作台",
        zh: "CloudCell 控制台", en: "CloudCell console",
        dzh: "跨境供应链 AI 操作系统：控制台、手机桥、眼镜路线与客户案例，单文件可离线运行。",
        den: "AI OS for cross-border supply chains: console, phone bridge, glasses roadmap and case studies; single-file, offline-capable.",
        meta: "cloudcell · 41 files",
        links: [
          { t: "打开 CloudCell ↗", u: "/cloudcell/", p: 1 },
          { t: "运营控制台", u: "/cloudsail-app/" },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/cloudcell" }
        ]
      },
      {
        state: "live", tier: "PRODUCT · 产品主站",
        zh: "SellerPilot 产品站", en: "SellerPilot product site",
        dzh: "讲清 SellerPilot 做什么、怎么收费、怎么联系；客户、工厂、资本从这里进来。",
        den: "What SellerPilot does, pricing and contact — the entry for clients, factories and investors.",
        meta: "sellerpilot (repo) · Pages",
        links: [
          { t: "打开产品站 ↗", u: "/sellerpilot/", p: 1 },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/sellerpilot" }
        ]
      },
      {
        state: "build", tier: "DEPLOY · 统一部署栈",
        zh: "SellerPilot Stack 部署栈", en: "SellerPilot deployment stack",
        dzh: "域名与服务器就绪后，一条命令把主站、工作台、商城全站拉起的统一部署脚本。",
        den: "One-command deploy for portal, OS and storefront once domains and servers are ready.",
        meta: "sellerpilot-stack · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/sellerpilot-stack" }]
      }
    ],
    g2: [
      {
        key: true, state: "live", tier: "FLAGSHIP · 品牌商城",
        zh: "Marguerite & Asbury 商城", en: "Marguerite & Asbury Store",
        dzh: "Fashion & Lifestyle 品牌商城，AI 搭配 + USDC 结账；同名公众号背后的线上零售前台，也是老外了解中国货的对外官网。",
        den: "Fashion & lifestyle storefront with AI styling and USDC checkout; the retail front behind the WeChat brand and a public site for overseas buyers discovering Chinese goods.",
        meta: "marguerite-asbury · 77 files",
        links: [
          { t: "打开商城 ↗", u: "https://margueriteasbury.47-79-34-141.sslip.io", p: 1 },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/marguerite-asbury" }
        ]
      },
      {
        state: "live", tier: "SPACE · 灵性空间站",
        zh: "UZËRUO 灵性空间官网", en: "UZËRUO space site",
        dzh: "多页面静态官网，面向身心疗愈与灵性空间的品牌呈现。",
        den: "Multi-page static site presenting a wellbeing and spiritual space brand.",
        meta: "uzeruo-site · Pages",
        links: [
          { t: "打开站点 ↗", u: "/uzeruo-site/", p: 1 },
          { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/uzeruo-site" }
        ]
      },
      {
        state: "build", tier: "SPACE · 疗愈空间",
        zh: "存在主义空间", en: "Existential Space",
        dzh: "瑜伽 / 冥想 / 心理学线上疗愈空间（上海长宁），内容与预约体系搭建中。",
        den: "Yoga, meditation and psychology healing space (Shanghai, Changning); content and booking in progress.",
        meta: "existential-space · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/existential-space" }]
      }
    ],
    g3: [
      {
        key: true, state: "live", tier: "FLAGSHIP · 双向接待平台",
        zh: "SINOWAYS 深行中国", en: "SINOWAYS · Deep China",
        dzh: "不只接待外国人来华：也为中国创业者提供对接海外买家、接待来访客商、把货源与故事带出去的落地服务。四语言官网、预约助手、运营后台完整可跑。",
        den: "More than inbound travel: also a landing platform for Chinese founders to meet overseas buyers, host visiting delegations and take their products and stories global. Four languages, booking assistant and ops backend, fully live.",
        meta: "sinoways · 26 files · EN/中文/PT/عربية",
        links: [
          { t: "打开官网 ↗", u: "/sinoways/", p: 1 },
          { t: "来华指南", u: "/sinoways/travel.html" },
          { t: "扫码预约", u: "/sinoways/book.html" },
          { t: "运营后台", u: "/sinoways/admin.html" },
          { t: "源码 ↗", u: "https://github.com/sinyu1998-eng/sinyu1998-eng.github.io/tree/main/sinoways" }
        ]
      },
      {
        state: "live", tier: "FILM · 内容引流",
        zh: "Documentary China 纪录片", en: "Documentary China films",
        dzh: "YouTube 纪录片频道：拍匠人、市场与山河，把看片的人引到真实行程；官网内嵌影片板块与渠道来源追踪。",
        den: "A YouTube documentary channel filming makers, markets and landscapes — turning viewers into real journeys, with an embedded films section and channel-source tracking.",
        meta: "youtube.com/@documentaryChina",
        links: [
          { t: "订阅频道 ↗", u: "https://www.youtube.com/@documentaryChina?sub_confirmation=1", p: 1 },
          { t: "官网影片板块", u: "/sinoways/#films" }
        ]
      },
      {
        state: "plan", tier: "RELATED · 早期入口",
        zh: "成行 · The Concierge AI", en: "Chengxing · The Concierge AI",
        dzh: "早期的接待 / 礼宾 AI 官网入口（产品介绍 + 种子用户报名），可视为 SINOWAYS 接待思路的前身。",
        den: "An earlier concierge-AI landing page (product intro + early-user signup) — a precursor to the SINOWAYS hosting idea.",
        meta: "chengxing-landing · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/chengxing-landing" }]
      }
    ],
    g4: [
      {
        state: "live", tier: "MIRROR 01",
        zh: "SellerPilot 镜像站", en: "SellerPilot demo mirror",
        dzh: "对外演示与备份环境，无需登录即可浏览产品形态。",
        den: "Public demo and backup environment — browse the product without a login.",
        meta: "site-sellerpilot-demo · 9 files",
        links: [{ t: "打开 ↗", u: "https://sellerpilot-demo.47-79-34-141.sslip.io", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/site-sellerpilot-demo" }]
      },
      {
        state: "live", tier: "MIRROR 02",
        zh: "DigLab AI", en: "DigLab AI",
        dzh: "AI 自动化、网站搭建与支持系统服务商站点（英文市场）。",
        den: "AI automation, websites & support-systems studio (EN market).",
        meta: "site-diglab · 343 files",
        links: [{ t: "打开 ↗", u: "https://diglab.47-79-34-141.sslip.io", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/site-diglab" }]
      },
      {
        state: "live", tier: "MIRROR 03",
        zh: "DropshipLab", en: "DropshipLab",
        dzh: "中国代发货与履约代理站点（英文市场）：选品、仓储、一件代发。",
        den: "China dropshipping agent & fulfilment site (EN market): sourcing, warehousing, direct fulfilment.",
        meta: "site-dropshiplab · 897 files",
        links: [{ t: "打开 ↗", u: "https://dropshiplab.47-79-34-141.sslip.io", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/site-dropshiplab" }]
      },
      {
        state: "live", tier: "MIRROR 04",
        zh: "LingLink AI", en: "LingLink AI",
        dzh: "企业自动化、私有化 AI 与企业软件服务站（中文市场）。",
        den: "Enterprise automation, private AI & business software services (CN market).",
        meta: "site-linglink · 305 files",
        links: [{ t: "打开 ↗", u: "https://linglink.47-79-34-141.sslip.io", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/site-linglink" }]
      }
    ],
    g5: [
      {
        state: "live", tier: "HARDWARE · AI 眼镜",
        zh: "CloudSail AI 眼镜（工厂版）", en: "CloudSail AI glasses (factory edition)",
        dzh: "把消费级眼镜重配为验货 / 巡检设备，第一视角留证并接进工单；Rokid AIUI 现场助手原型。",
        den: "Consumer glasses repurposed for inspection and site audits — first-person evidence linked to work orders; a Rokid AIUI field-assistant prototype.",
        meta: "cloudsail-glasses · repo",
        links: [{ t: "技术路线 ↗", u: "/glasses-route.html", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/cloudsail-glasses" }]
      },
      {
        state: "live", tier: "HARDWARE · 机器狗",
        zh: "机器狗音乐互动原型", en: "Robot-dog music interaction",
        dzh: "音乐上传分析 + 情绪编舞 + RAG 音乐问答 + BLE 协议探测台的机器狗 Web 原型。",
        den: "Robot-dog web prototype: music upload & analysis, emotion-driven choreography, RAG music Q&A and a BLE protocol console.",
        meta: "robot-dog-music-app · Pages",
        links: [{ t: "打开原型 ↗", u: "/robot-dog-music-app/", p: 1 }, { t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/robot-dog-music-app" }]
      },
      {
        state: "build", tier: "NARRATIVE · 叙事底座",
        zh: "AI Steam 无限叙事", en: "AI Steam narrative engine",
        dzh: "无限叙事创作底座：BP + 跑团 MVP + GitHub 任务箱。",
        den: "An infinite-narrative creation stack: business plan + tabletop-RPG MVP + GitHub task box.",
        meta: "ai-steam · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/ai-steam" }]
      },
      {
        state: "plan", tier: "SIDE PROJECT",
        zh: "海岛汉堡快餐店", en: "Burger Shop",
        dzh: "在线订餐单页应用，早期练手的小项目。",
        den: "A single-page online ordering app — an early side project.",
        meta: "burger-shop · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/burger-shop" }]
      }
    ],
    g6: [
      {
        state: "plan", tier: "PROTOCOL · x402",
        zh: "Kite x402 工具集", en: "Kite x402 toolkits",
        dzh: "两个基础设施库：Bun/Hono 的 x402 付费 API 包装，以及 x402 v2 支付凭证校验 CLI / 服务。",
        den: "Two infra libraries: a Bun/Hono wrapper for x402 paid HTTP APIs, and an x402 v2 payment-proof verifier CLI / service.",
        meta: "kite-x402-hono · kite-x402-paywall-guard",
        links: [{ t: "hono ↗", u: "https://github.com/sinyu1998-eng/kite-x402-hono" }, { t: "guard ↗", u: "https://github.com/sinyu1998-eng/kite-x402-paywall-guard" }]
      },
      {
        state: "plan", tier: "RESEARCH · 可验证贸易",
        zh: "Verifiable Trade Events", en: "Verifiable Trade Events",
        dzh: "把贸易事件变成可验证事实的开放研究协议。",
        den: "Open research protocol turning trade events into verifiable facts.",
        meta: "verifiable-trade-events · repo",
        links: [{ t: "GitHub ↗", u: "https://github.com/sinyu1998-eng/verifiable-trade-events" }]
      },
      {
        state: "live", tier: "ARCHIVE · 论文与简历",
        zh: "论文空间 · 学术主页 · CV", en: "Papers · Academic site · CV",
        dzh: "证书、会议报告、发表与简历全部保留在各自原页面，未做删改。",
        den: "Certificates, conference reports, publications and CV all remain on their original pages, unchanged.",
        meta: "papers.html · index-academic.html · CV pdf",
        links: [{ t: "论文空间 ↗", u: "/papers.html", p: 1 }, { t: "学术主页", u: "/index-academic.html" }, { t: "CV PDF", u: "/CV_QianruHuang.pdf" }]
      },
      {
        state: "live", tier: "PERSON · 个人站",
        zh: "个人主页（旧版 / v2）", en: "Personal site (legacy / v2)",
        dzh: "深色叙事版与旧版学术主页的存档入口，时间轴、站点矩阵、留言墙都还在。",
        den: "Archived entries to the dark narrative site and the earlier academic homepage — timeline, site matrix and message wall all intact.",
        meta: "hub/ · v2/ · index-academic.html",
        links: [{ t: "站点矩阵 hub ↗", u: "/hub/", p: 1 }, { t: "旧版 v2", u: "/v2/" }]
      }
    ]
  };

  function lang() { return (document.body.getAttribute("data-lang") || "zh") === "en" ? "en" : "zh"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function render() {
    const en = lang() === "en";
    Object.keys(DATA).forEach((gid) => {
      const grid = document.getElementById("grid" + gid.slice(1));
      if (!grid) return;
      grid.innerHTML = DATA[gid].map((it) => {
        const name = en ? it.en : it.zh;
        const desc = en ? it.den : it.dzh;
        const links = (it.links || []).map((l) => {
          const cls = l.p ? "primary" : (/超时|暂|502/.test(l.t) ? "warn" : "");
          return `<a class="${cls}" href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a>`;
        }).join("");
        return `<article class="px-card${it.key ? " key" : ""}">
          <div class="tier"><i class="px-state${it.state === "build" ? " build" : it.state === "plan" ? " plan" : ""}"></i>${esc(it.tier)}</div>
          <h3>${esc(name)}</h3>
          <p>${esc(desc)}</p>
          <div class="meta">${esc(it.meta)}</div>
          <div class="px-links">${links}</div>
        </article>`;
      }).join("");
    });
  }

  render();
  // 语言切换由页面内联脚本改写 body[data-lang] 驱动；这里只监听变化重渲染
  new MutationObserver(() => render()).observe(document.body, { attributes: true, attributeFilter: ["data-lang"] });
})();
