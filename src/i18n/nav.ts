import type { Locale } from '../data/schema';

export interface NavLabels {
  home: string;
  compare: string;
  ibTransfer: string;
  tools: string;
  guides: string;
  contact: string;
  about: string;
  riskDisclaimer: string;
  privacy: string;
  terms: string;
  menuToggle: string;
  footerColBrokers: string;
  footerColTools: string;
  footerColLegal: string;
  toolRebateCalc: string;
  toolPositionSize: string;
  toolMarketHours: string;
}

export const NAV_LABELS: Record<Locale, NavLabels> = {
  vi: {
    home: 'Trang chủ',
    compare: 'So sánh',
    ibTransfer: 'Chuyển IB',
    tools: 'Công cụ',
    guides: 'Kiến thức',
    contact: 'Liên hệ',
    about: 'Giới thiệu',
    riskDisclaimer: 'Cảnh báo rủi ro',
    privacy: 'Chính sách bảo mật',
    terms: 'Điều khoản sử dụng',
    menuToggle: 'Mở menu điều hướng',
    footerColBrokers: '3 Sàn Hoàn Phí',
    footerColTools: 'Công Cụ & Hướng Dẫn',
    footerColLegal: 'Thông Tin & Pháp Lý',
    toolRebateCalc: 'Máy tính hoàn phí 3 sàn',
    toolPositionSize: 'Tính lot Vàng & Forex',
    toolMarketHours: 'Giờ giao dịch Forex',
  },
  en: {
    home: 'Home',
    compare: 'Compare',
    ibTransfer: 'IB Transfer',
    tools: 'Tools',
    guides: 'Guides',
    contact: 'Contact',
    about: 'About',
    riskDisclaimer: 'Risk Disclaimer',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    menuToggle: 'Toggle navigation menu',
    footerColBrokers: '3 Verified Brokers',
    footerColTools: 'Tools & Guides',
    footerColLegal: 'About & Legal',
    toolRebateCalc: 'Rebate Calculator',
    toolPositionSize: 'Position Size Calculator',
    toolMarketHours: 'Forex Market Hours',
  },
};
