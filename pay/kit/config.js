/* =========================================================================
 * CPK 统一配置源 · Contact / Pay / Agent / A-B Test
 * 唯一需要改的文件。改完推到 GitHub Pages 后，所有接入站点同时生效。
 * 最后更新：2026-12-22  GMT+8（v1.0.16：登记对公电汇收款通道，按订单提供）
 *
 * 标记说明：
 *   null + TODO  = 必须由你（Qianru）提供，AI 不得编造、不得占位成假链接
 *   已填值        = 来自已上线页面 / 注册局核验的可验证事实
 * ========================================================================= */
window.CPK_CONFIG = {
  version: '1.0.16',
  kitBase: 'https://sinyu1998-eng.github.io/pay/kit/',

  brand: {
    name: 'Qianru (Carol) Huang · CloudSail',
    entity: '杭州青袖科技有限公司',
    entityCode: '91330110MAKRCGJ88C',
    tagline: 'Cross-border commerce & AI agent systems'
  },

  /* ---------- 联系方式：已核验，可直接对外 ---------- */
  contact: {
    email: 'sinyu1998@gmail.com',              // 已在线上使用，主联系入口
    phone: '+86 181-0654-7185',                // 来自英文 Bio 站 schema.org / Contact 区
    wechatId: '+86 181-0654-7185',             // 同号；微信号是否另设，待你确认
    github: 'https://github.com/sinyu1998-eng',
    portfolio: 'https://sinyu1998-eng.github.io/',
    bio: 'https://sinyu1998-eng.github.io/qianru-huang-bio/',
    store: 'https://workbuddy.link/p/WhsHTHHEAgLWW1ZgMypvry',
    coursework: 'https://sinyu1998-eng.github.io/ai-frontier-under-30/courses/', // 课程与训练页（2026-12-18 上线）
    research: 'https://sinyu1998-eng.github.io/research/',
    compute: 'https://sinyu1998-eng.github.io/compute/',  // GPT 算力价格台（2026-12-19 上线）
    opensilicon: 'https://sinyu1998-eng.github.io/opensilicon/', // OpenSilicon 对标项目（2026-12-21 上线）
    film: 'https://sinyu1998-eng.github.io/glasses-film/', // CloudSail 眼镜宣传片（2026-12-21 上线）
    repro: 'https://sinyu1998-eng.github.io/research-repro/', // 科研成果复现台（2026-12-22 上线）
    buildlog: 'https://sinyu1998-eng.github.io/buildinpublic/', // Build in Public 站点（2026-12-22 上线）
    a2a: 'https://sinyu1998-eng.github.io/a2a/', // A2A 交付柜台（2026-12-22 上线）
    community: 'https://sinyu1998-eng.github.io/fde-community/', // FDE 社区 / AI STEAM 社区版（2026-12-22 上线）
    delivery: 'https://sinyu1998-eng.github.io/delivery/', // 统一交付台（2026-12-22 上线）
    lab: 'https://sinyu1998-eng.github.io/lab/', // CloudSail Lab 门户（工作名，2026-12-22 上线）
    sdk: 'https://sinyu1998-eng.github.io/sdk/',       // SDK / broker 接入台（2026-12-19 上线）
    intent: 'https://sinyu1998-eng.github.io/intent/',   // 客户意向登记页（2026-12-18 上线）  // 研究档案页（据 20251024CV，2026-12-18 上线）
    whatsapp: null,                            // TODO_需你提供：WhatsApp Business 号码（国际客户）
    telegram: null,                            // TODO_需你提供
    booking: null,                             // TODO_需你提供：Calendly / 腾讯会议预约链接
    domainEmail: 'cofounder@margueriteasbury.com', // MX/SPF/DMARC 已配（Tucows hosted email），但邮箱账户是否开通待确认 → 暂不作主入口
    domainEmailReady: false                    // A 记录/证书/邮箱测试信全绿后由大管家改为 true
  },

  /* ---------- 收款方式：对公电汇已具备（按订单提供）；二维码/国际链接仍缺 ---------- */
  pay: {
    /* 中资客户：微信 / 支付宝收款码图片，放进 pay/assets/ 后填文件名 */
    wechatQr: null,        // TODO_需你提供：微信收款码 PNG/JPG（建议 800x800 以上，去掉个人头像可打码）
    alipayQr: null,        // TODO_需你提供：支付宝收款码 PNG/JPG
    /* 国际客户：以下任一即可，优先 PayPal / Stripe Payment Link */
    paypal: null,          // TODO_需你提供：paypal.me/xxx 或 PayPal 收款链接
    stripe: null,          // TODO_需你提供：Stripe Payment Link (buy.stripe.com/...)
    wise: null,            // TODO_需你提供：Wise 收款链接
    /* 该字段由浮标按「可点链接」渲染，故只接受 https 链接，不填文字账号。
       完整账号按订单/合同以文字提供，不写入公开前端；状态见下方 corporateBank。 */
    bank: null,
    corporateBank: {
      available: true,                        // 2026-12-22 收到真实对公账户信息，非编造
      accountName: '杭州青袖科技有限公司',    // 与 brand.entity / entityCode 一致
      bankName: '中国工商银行杭州开元支行',   // 开户行全称待银行回单最终确认
      accountNo: null,                      // 完整 19 位账号不写入公开前端，按订单/合同提供
      swift: null,                          // 未提供，跨境电汇需银行凭证后补
      cnaps: null,                          // 未提供
      channel: 'bank_transfer_cn',
      providedAt: '2026-12-22',
      note: 'Full account details are issued per order or contract / 为保障订单安全，完整账号按订单或合同提供'
    },
    /* 未配齐时的兜底：绝不显示假二维码，改为「按订单索取安全收款信息」 */
    fallback: {
      enabled: true,
      subject: 'Request payment details — CloudSail / 索取收款方式',
      note: 'For order security, payment details are issued per order / 为保障订单安全，收款信息按订单提供'
    }
  },

  /* ---------- AI Agent：只做接口挂载，不代登录任何账号 ---------- */
  agent: {
    name: 'CloudSail Assistant',
    endpoint: null,        // TODO_需你提供：已部署的 Agent chat webhook (HTTPS, POST JSON)
    apiKeyPublic: null,    // TODO 仅可放公开可暴露的 key；私密凭证一律不得写入前端
    provider: null,        // TODO 'workbuddy' | 'openai' | 'deepseek' | 'self-host' ...
    greeting: 'Hi! Ask me about products, pricing or cooperation. / 咨询产品、报价与合作',
    fallbackToEmail: true  // endpoint 未配时，降级为邮件留言，不伪装成 AI
  },

  /* ---------- A/B 测试：上线前已铺好，每个项目/站点一个实验号 ---------- */
  ab: {
    enabled: true,
    variants: ['A', 'B'],
    weights: [0.5, 0.5],
    storageKey: 'cpk_ab_v1',
    eventEndpoint: null,   // TODO_可选：自建埋点接收端点；未配时事件只存本地队列，不外发
    /* A = 联系方式优先；B = 付款/询价优先 */
    /* key = hostname + 第一级路径（无尾斜杠）；根站用 hostname + '/' */
    experiments: {
      'sinyu1998-eng.github.io/':                   'EXP-01',
      'sinyu1998-eng.github.io/research':           'EXP-13',
      'sinyu1998-eng.github.io/intent':             'EXP-14',
      'sinyu1998-eng.github.io/sdk':                'EXP-15',
      'sinyu1998-eng.github.io/compute':            'EXP-16',
      'sinyu1998-eng.github.io/opensilicon':       'EXP-17',
      'sinyu1998-eng.github.io/glasses-film':       'EXP-18',
      'sinyu1998-eng.github.io/research-repro':     'EXP-19',
      'sinyu1998-eng.github.io/buildinpublic':      'EXP-20',
      'sinyu1998-eng.github.io/a2a':               'EXP-21',
      'sinyu1998-eng.github.io/fde-community':    'EXP-22',
      'sinyu1998-eng.github.io/delivery':         'EXP-23',
      'sinyu1998-eng.github.io/lab':               'EXP-24',
      'sinyu1998-eng.github.io/qianru-huang-bio':  'EXP-02',
      'sinyu1998-eng.github.io/cloudsail-products':'EXP-03',
      'sinyu1998-eng.github.io/pay':               'EXP-04',
      'sinyu1998-eng.github.io/boli':              'EXP-07',
      'sinyu1998-eng.github.io/raumplus':          'EXP-08',
      'sinyu1998-eng.github.io/ai-steam':          'EXP-10',
      'sinyu1998-eng.github.io/ai-frontier-under-30': 'EXP-12',
      'margueriteasbury.github.io/boli-home':      'EXP-09',
      'margueriteasbury.com':                      'EXP-05',
      'www.margueriteasbury.com':                  'EXP-05',
      'sinoways.com':                              'EXP-06',
      'sinoways.cn':                               'EXP-06',
      'www.sinoways.com.cn':                       'EXP-06'
    },
    /* 判定规则：主指标 = 付款入口点击率；护栏指标 = 联系点击率不得下降 >10% */
    primaryMetric: 'pay_click',
    guardrailMetric: 'contact_click',
    minSamplePerArm: 200,
    minRunDays: 14
  },

  ui: {
    position: 'bottom-right',
    lang: 'auto',          // 'auto' | 'zh' | 'en'
    showAdmin: false       // ?admin=1 时显示「待你提供」清单，仅给内部看，客户不可见
  }
};
