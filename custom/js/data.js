/* ============================================================
 * data.js — 唯一结构数据（不含文案）
 * 职责：语言清单、产品图映射、品牌固定值。所有文案见 js/i18n/*.js。
 * ============================================================ */
(function (global) {
  'use strict';

  /* 支持的语言。rtl: 从右到左排版 */
  const LANGS = [
    { code: 'en', label: 'English', zh: '英语', rtl: false },
    { code: 'zh', label: '中文', zh: '中文', rtl: false },
    { code: 'es', label: 'Español', zh: '西班牙语', rtl: false },
    { code: 'fr', label: 'Français', zh: '法语', rtl: false },
    { code: 'de', label: 'Deutsch', zh: '德语', rtl: false },
    { code: 'pt', label: 'Português', zh: '葡萄牙语', rtl: false },
    { code: 'ja', label: '日本語', zh: '日语', rtl: false },
    { code: 'ko', label: '한국어', zh: '韩语', rtl: false },
    { code: 'ru', label: 'Русский', zh: '俄语', rtl: false },
    { code: 'ar', label: 'العربية', zh: '阿拉伯语', rtl: true }
  ];

  /* 品牌固定值（不随语言变化的联系方式与链接） */
  const BRAND = {
    name: 'Marguerite & Asbury',
    email: 'oem@margueritesbury.com',
    whatsapp: '+86 138 0000 0000',
    main: 'https://sinyu1998-eng.github.io/',
    os: 'https://sellerpilot-os.47-79-34-141.sslip.io/'
  };

  /* 品类图片映射（顺序与 i18n 的 categories.items 对应） */
  const CATEGORY_IMAGES = [
    'k-dress-daisy.jpg',
    'm-shirt-linen-camp.jpg',
    'h-claw-large.jpg',
    'bag-leather-mini.jpg',
    'hm-tablecloth.jpg',
    't-longjing.jpg',
    'toys/toy-scruffy-cat.jpg'   // 第 7 类：智能产品 / AI toys
  ];

  /* AI 玩具成品（POPKUKU 系列）。
   * tierQty / tierDomestic / tierFob：四档阶梯；价格数字为供应商报价单事实数据。
   * sampleFee：样品费（一件代发）；moq：最小起订；retailCap：建议零售/控价。
   * img：站点本地图；nameKey/textKey：i18n 文案键。 */
  const TOYS = [
    {
      img: 'img/toys/toy-scruffy-cat.jpg',
      nameKey: 'toys.items.0.name', textKey: 'toys.items.0',
      tierQty: ['27', '200', '500', '1000+'],
      tierDomestic: [180, 175, 168, 162],
      tierFob: [190, 185, 175, 165],
      sampleFee: 199, retailCap: 309, moq: '27'
    },
    {
      img: 'img/toys/toy-curious-cat.jpg',
      nameKey: 'toys.items.1.name', textKey: 'toys.items.1',
      tierQty: ['30', '200', '500', '1000+'],
      tierDomestic: [180, 175, 168, 162],
      tierFob: [190, 185, 175, 165],
      sampleFee: 199, retailCap: 299, moq: '30'
    },
    {
      img: 'img/toys/toy-scruffy-dog.jpg',
      nameKey: 'toys.items.2.name', textKey: 'toys.items.2',
      tierQty: ['27', '200', '500', '1000'],
      tierDomestic: [210, 205, 195, 190],
      tierFob: [220, 215, 205, 195],
      sampleFee: 269, retailCap: 369, moq: '27'
    },
    {
      img: 'img/toys/toy-bingboo-wifi.jpg',
      nameKey: 'toys.items.3.name', textKey: 'toys.items.3',
      tierQty: ['36', '200', '500', '1000'],
      tierDomestic: [185, 180, 175, 170],
      tierFob: [195, 190, 180, 175],
      sampleFee: 199, retailCap: 299, moq: '36'
    },
    {
      img: 'img/toys/toy-bingboo-4g.jpg',
      nameKey: 'toys.items.4.name', textKey: 'toys.items.4',
      tierQty: ['36', '200', '500', '1000'],
      tierDomestic: [210, 205, 195, 190],
      tierFob: [null, null, null, null],
      sampleFee: null, retailCap: 359, moq: '36',
      fobOnRequest: true
    },
    {
      img: 'img/toys/toy-cat-noscreen.jpg',
      nameKey: 'toys.items.5.name', textKey: 'toys.items.5',
      tierQty: ['27', '100', '1000', '2000+'],
      tierDomestic: [120, 115, 105, 99],
      tierFob: [null, null, null, null],
      sampleFee: null, retailCap: 199, moq: '27',
      fobOnRequest: true
    }
  ];

  /* OEM 机芯模块（G4/G5/G6）。
   * 不含毛绒外壳、包装及模具费；4G 版含 3 年流量费；大模型 token 已含。 */
  const MODULES = [
    { img: 'img/toys/module-g4.jpg', tier: 'G4',
      wifi: 55, fourG: 75,
      nameKey: 'modules.items.0.name', textKey: 'modules.items.0' },
    { img: 'img/toys/module-g5.jpg', tier: 'G5',
      wifi: 83, fourG: 103,
      nameKey: 'modules.items.1.name', textKey: 'modules.items.1' },
    { img: 'img/toys/module-g6.jpg', tier: 'G6',
      wifi: 90, fourG: 110,
      nameKey: 'modules.items.2.name', textKey: 'modules.items.2' }
  ];

  global.DATA = { LANGS, BRAND, CATEGORY_IMAGES, TOYS, MODULES };
})(window);
