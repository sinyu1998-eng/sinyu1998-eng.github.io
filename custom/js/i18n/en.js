/* English — 基准语言，其他语言按此结构翻译 */
window.I18N = window.I18N || {};
window.I18N.en = {
  announce: 'OEM / ODM · Custom made in China · Every order becomes a template',
  brand: { product: 'Custom manufacturing · Make it yours' },
  quote: 'Get a quote',
  nav: {
    custom: 'Why custom', model: 'OEM / ODM', categories: 'Categories',
    process: 'How it works', capability: 'Why us', rfq: 'Quote', faq: 'FAQ'
  },
  hero: {
    kicker: 'MADE TO ORDER · FOR EVERYONE',
    title: 'Your idea, made real.',
    sub: 'Come to our factory and customise anything. Every order leaves behind a reusable template — so the more people make, the less everyone pays.',
    cta1: 'Start customising',
    cta2: 'See how it works',
    stats: [
      { num: '100%', label: 'Made to order' },
      { num: '10', label: 'Roles in the network' },
      { num: '∞', label: 'Reusable templates' },
      { num: '↓', label: 'Price as it scales' }
    ]
  },
  custom: {
    kicker: 'THE SHARED TEMPLATE MODEL',
    title: 'Every order becomes a template. More orders, lower prices.',
    intro: 'Anyone can come to our factory and customise. Each order leaves behind a reusable pattern, spec and process — a template. The more people order, the more each template is reused, and the development cost is split across everyone. That is why buying more makes it cheaper for all.',
    steps: [
      { t: 'You order', d: 'Bring a design, a sample, or just a description. We make it yours.' },
      { t: 'It becomes a template', d: 'Your piece leaves behind a reusable pattern, spec and workmanship route.' },
      { t: 'Others reuse it', d: 'The next buyer starts from your template and skips part of the development cost.' },
      { t: 'Everyone pays less', d: 'The more a template is reused, the thinner each share gets — prices keep falling.' }
    ],
    cta: 'Start customising'
  },
  model: {
    kicker: 'TWO WAYS TO CUSTOMISE',
    title: 'Your design, or ours — either way, it is yours.',
    intro: 'Two routes to the same result: a product that carries your brand. Pick the one that fits where you are.',
    oem: {
      tag: 'OEM · PRIVATE LABEL', who: 'You design, we make',
      desc: 'You bring the design, tech pack or sample. We sample, produce, inspect and ship under your label.',
      points: ['Sample to your spec', 'Your logo and packaging', 'Your design, protected'],
      fit: 'For brands with their own designs'
    },
    odm: {
      tag: 'ODM · DESIGN MANUFACTURING', who: 'We design, you brand',
      desc: 'No design? Start from our in-house styles, adjust colour, fabric and fit, then add your brand.',
      points: ['Ready styles, fast sampling', 'Customise colour, fabric, details', 'Your brand, ready to list'],
      fit: 'For fast launches and new brands'
    },
    note: 'Not sure which route fits? Send us your idea — we will tell you within one business day.'
  },
  categories: {
    kicker: 'WHAT YOU CAN MAKE',
    title: 'From apparel to lifestyle — all made to order.',
    intro: 'Every category below supports OEM and ODM. Do not see yours? Just ask.',
    items: [
      { n: "Women's & kids' wear", d: 'Dresses, sets, casual and formal' },
      { n: "Men's wear", d: 'Shirts, outerwear, trousers, linen' },
      { n: 'Hair & accessories', d: 'Claws, scrunchies, scarves, jewellery' },
      { n: 'Bags', d: 'Totes, leather minis, woven baskets' },
      { n: 'Home & kitchen', d: 'Table linen, dinnerware, candles, small appliances' },
      { n: 'Tea & lifestyle', d: 'Tea, gongfu sets, incense, vegan goods' }
    ]
  },
  process: {
    kicker: 'HOW IT WORKS',
    title: 'Eight steps, from your idea to your door.',
    intro: 'Every step is tracked on SellerPilot OS — costs by rules, milestones visible, risks flagged early.',
    steps: [
      { n: 'Inquiry', d: 'You share category, quantity, budget, target price' },
      { n: 'Spec', d: 'Lock style, fabric, sizing and workmanship' },
      { n: 'Quotation', d: 'A six-cost ledger gives the floor price and quote' },
      { n: 'Sampling', d: 'Sample made, feel and fit confirmed' },
      { n: 'Confirmation', d: 'Confirm sample, quantity, lead time; sign' },
      { n: 'Production', d: 'Production tracked, milestones auto-alerted' },
      { n: 'QC & inspection', d: 'Pre-ship QC with recomputable receipts' },
      { n: 'Delivery', d: 'Global freight and warehouses, delivered' }
    ]
  },
  capability: {
    kicker: 'WHY WORK WITH US',
    title: 'A network that gets cheaper as it grows.',
    items: [
      { n: 'Yiwu supply chain', d: 'Yiwu manufacturing and global freight — wide choice, fast response, controlled cost.' },
      { n: 'Everyone takes a role', d: 'Factories, traders, buyers, guides, forwarders, inspectors — 10 roles on one network, paid by contribution.' },
      { n: 'Carol, one-sentence styling', d: 'Tell Carol the occasion and budget; one sentence styles a whole look into the cart.' },
      { n: 'Deterministic cost ledger', d: 'A six-item ledger calculates the floor price item by item — traceable rules, no guesswork.' },
      { n: 'Verifiable fact layer', d: 'Hash chain + EAS + OTS timestamps — QC and fulfilment leave recomputable receipts.' },
      { n: 'Low MOQ · flexible payment', d: 'Flexible MOQ to test first; standard settlement or on-chain USDC, both with signed receipts.' }
    ]
  },
  rfq: {
    kicker: 'START A PROJECT',
    title: 'Tell us what you want to make.',
    intro: 'The more specific, the better the quote. We build a spec sheet you can send in one click.',
    fields: {
      name: 'Your name', email: 'Email', type: 'How to customise',
      typeOEM: 'OEM (I have the design)', typeODM: 'ODM (use your design)', typeUnsure: 'Not sure — help me decide',
      category: 'Category', qty: 'Estimated quantity', qtyHint: 'e.g. 300 pcs / 1000 sets',
      target: 'Target unit price (optional)', message: 'Anything else',
      msgHint: 'Fabric, style, packaging, lead time, target market…'
    },
    categoryOptions: [
      "Women's & kids' wear", "Men's wear", 'Hair & accessories', 'Bags',
      'Home & kitchen', 'Tea & lifestyle', 'Other'
    ],
    submit: 'Generate spec sheet',
    note: 'Front-end demo: it builds a spec sheet and opens your mail client; nothing is stored on a server. Production intake needs a backend endpoint.',
    specTitle: 'Custom project spec',
    resultTitle: 'Spec sheet ready',
    resultHint: 'Copied below. Click “Send email” to deliver it to our custom desk.',
    sendMail: 'Send email', copy: 'Copy spec', copied: 'Copied', edit: 'Edit',
    errRequired: 'Please fill in name, email and category.',
    errEmail: 'That email address does not look right.'
  },
  faq: {
    kicker: 'GOOD TO KNOW', title: 'Before you start',
    items: [
      { q: 'What is the minimum order quantity?', a: 'It depends on category and workmanship, typically from 100 units. We can start with samples so you validate before scaling.' },
      { q: 'How long does sampling take, and does it cost?', a: 'Standard styles take about 7–14 days. Sample fees follow actual materials and labour, and can be credited against the order.' },
      { q: 'Why does buying more make it cheaper?', a: 'Every order leaves a reusable template. The more that template is reused, the more the development cost is split — so the price drops for everyone.' },
      { q: 'Will my design and template be protected?', a: 'Yes. Your design and template are used only for your order and are never shown to others. We can sign an NDA first if you prefer.' },
      { q: 'How do you quote and calculate cost?', a: 'We price from a six-cost ledger: floor price first, then quote. Rules and figures are traceable, not guessed.' },
      { q: 'What payment methods and shipping do you support?', a: 'Standard wire settlement or on-chain USDC with a verifiable signed receipt. We ship worldwide via global freight and overseas warehouses.' }
    ]
  },
  cta: {
    title: 'Have an idea? Let us make it.',
    sub: 'You do not need every detail figured out. Share the rough direction and we will work out the rest together.',
    button: 'Get a custom quote'
  },
  footer: {
    contact: 'Contact', explore: 'Explore', legal: 'Legal entity', entity: 'Zhejiang Qingyou Xuanya Apparel Co., Ltd.',
    backMain: 'Back to SellerPilot home', os: 'SellerPilot OS console', rights: 'All rights reserved'
  }
};
