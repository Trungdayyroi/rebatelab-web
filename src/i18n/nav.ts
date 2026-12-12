import type { Locale } from './config';

export interface NavLabels {
  home: string;
  brokers: string;
  howItWorks: string;
  tools: string;
  support: string;
  brokersMenuLabel: string;
}

export const NAV_LABELS: Record<Locale, NavLabels> = {
  en: { home: 'Home', brokers: 'Brokers', howItWorks: 'How it works?', tools: 'Tools', support: 'Support', brokersMenuLabel: 'Open brokers menu' },
  vi: { home: 'Trang chủ', brokers: 'Sàn Forex', howItWorks: 'Cách hoạt động?', tools: 'Công cụ', support: 'Hỗ trợ', brokersMenuLabel: 'Mở danh sách sàn' },
  th: { home: 'หน้าแรก', brokers: 'โบรกเกอร์', howItWorks: 'ทำงานอย่างไร?', tools: 'เครื่องมือ', support: 'ช่วยเหลือ', brokersMenuLabel: 'เปิดเมนูโบรกเกอร์' },
  id: { home: 'Beranda', brokers: 'Broker', howItWorks: 'Cara kerja?', tools: 'Alat', support: 'Dukungan', brokersMenuLabel: 'Buka menu broker' },
  es: { home: 'Inicio', brokers: 'Brókers', howItWorks: '¿Cómo funciona?', tools: 'Herramientas', support: 'Soporte', brokersMenuLabel: 'Abrir menú de brókers' },
  ar: { home: 'الرئيسية', brokers: 'الوسطاء', howItWorks: 'كيف يعمل؟', tools: 'الأدوات', support: 'الدعم', brokersMenuLabel: 'فتح قائمة الوسطاء' },
  pt: { home: 'Início', brokers: 'Corretoras', howItWorks: 'Como funciona?', tools: 'Ferramentas', support: 'Suporte', brokersMenuLabel: 'Abrir menu de corretoras' },
  ja: { home: 'ホーム', brokers: 'ブローカー', howItWorks: '仕組み', tools: 'ツール', support: 'サポート', brokersMenuLabel: 'ブローカーメニューを開く' },
  zh: { home: '首页', brokers: '经纪商', howItWorks: '运作原理', tools: '工具', support: '支持', brokersMenuLabel: '打开经纪商菜单' },
  ko: { home: '홈', brokers: '브로커', howItWorks: '작동 방식', tools: '도구', support: '지원', brokersMenuLabel: '브로커 메뉴 열기' },
};
