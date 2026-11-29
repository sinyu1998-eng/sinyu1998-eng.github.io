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
    't-longjing.jpg'
  ];

  global.DATA = { LANGS, BRAND, CATEGORY_IMAGES };
})(window);
