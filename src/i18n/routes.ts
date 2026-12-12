import type { Locale, RouteKey } from '../data/schema';

export interface RouteEntry {
  key: RouteKey;
  en: string;
  vi: string;
  lastmod: string;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
}

export const ROUTES: Record<RouteKey, RouteEntry> = {
  home: {
    key: 'home',
    en: '/',
    vi: '/vi/',
    lastmod: '2026-12-12',
    priority: '1.0',
    changefreq: 'daily',
  },
  compare: {
    key: 'compare',
    en: '/compare/',
    vi: '/vi/so-sanh-hoan-phi/',
    lastmod: '2026-12-12',
    priority: '0.9',
    changefreq: 'weekly',
  },
  'ib-transfer': {
    key: 'ib-transfer',
    en: '/ib-transfer/',
    vi: '/vi/huong-dan-chuyen-ib/',
    lastmod: '2026-12-12',
    priority: '0.9',
    changefreq: 'weekly',
  },
  'broker-exness': {
    key: 'broker-exness',
    en: '/brokers/exness/',
    vi: '/vi/san/exness/',
    lastmod: '2026-12-12',
    priority: '0.95',
    changefreq: 'weekly',
  },
  'broker-xm': {
    key: 'broker-xm',
    en: '/brokers/xm/',
    vi: '/vi/san/xm/',
    lastmod: '2026-12-12',
    priority: '0.95',
    changefreq: 'weekly',
  },
  'broker-hfm': {
    key: 'broker-hfm',
    en: '/brokers/hfm/',
    vi: '/vi/san/hfm/',
    lastmod: '2026-12-12',
    priority: '0.95',
    changefreq: 'weekly',
  },
  tools: {
    key: 'tools',
    en: '/tools/',
    vi: '/vi/cong-cu/',
    lastmod: '2026-12-12',
    priority: '0.8',
    changefreq: 'monthly',
  },
  'tool-rebate-calc': {
    key: 'tool-rebate-calc',
    en: '/tools/rebate-calculator/',
    vi: '/vi/cong-cu/tinh-hoan-phi/',
    lastmod: '2026-12-12',
    priority: '0.85',
    changefreq: 'monthly',
  },
  'tool-position-size': {
    key: 'tool-position-size',
    en: '/tools/position-size-calculator/',
    vi: '/vi/cong-cu/tinh-lot-vang-forex/',
    lastmod: '2026-12-12',
    priority: '0.8',
    changefreq: 'monthly',
  },
  'tool-market-hours': {
    key: 'tool-market-hours',
    en: '/tools/forex-market-hours/',
    vi: '/vi/cong-cu/gio-giao-dich-forex/',
    lastmod: '2026-12-12',
    priority: '0.8',
    changefreq: 'monthly',
  },
  about: {
    key: 'about',
    en: '/about/',
    vi: '/vi/gioi-thieu/',
    lastmod: '2026-12-12',
    priority: '0.6',
    changefreq: 'monthly',
  },
  contact: {
    key: 'contact',
    en: '/contact/',
    vi: '/vi/lien-he/',
    lastmod: '2026-12-12',
    priority: '0.7',
    changefreq: 'monthly',
  },
  'risk-disclaimer': {
    key: 'risk-disclaimer',
    en: '/risk-disclaimer/',
    vi: '/vi/canh-bao-rui-ro/',
    lastmod: '2026-12-12',
    priority: '0.5',
    changefreq: 'monthly',
  },
  privacy: {
    key: 'privacy',
    en: '/privacy/',
    vi: '/vi/chinh-sach-bao-mat/',
    lastmod: '2026-12-12',
    priority: '0.5',
    changefreq: 'monthly',
  },
  terms: {
    key: 'terms',
    en: '/terms/',
    vi: '/vi/dieu-khoan-su-dung/',
    lastmod: '2026-12-12',
    priority: '0.5',
    changefreq: 'monthly',
  },
  guides: {
    key: 'guides',
    en: '/guides/',
    vi: '/vi/kien-thuc/',
    lastmod: '2026-12-12',
    priority: '0.8',
    changefreq: 'weekly',
  },
  'guide-markup-trap': {
    key: 'guide-markup-trap',
    en: '/guides/what-is-forex-rebate-and-markup-trap/',
    vi: '/vi/kien-thuc/backcom-la-gi-va-bay-markup-spread/',
    lastmod: '2026-12-12',
    priority: '0.85',
    changefreq: 'monthly',
  },
  'guide-xau-cost': {
    key: 'guide-xau-cost',
    en: '/guides/xauusd-trading-cost-exness-xm-hfm/',
    vi: '/vi/kien-thuc/so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm/',
    lastmod: '2026-12-12',
    priority: '0.85',
    changefreq: 'monthly',
  },
  'guide-dns-access': {
    key: 'guide-dns-access',
    en: '/guides/access-exness-xm-hfm-dns-guide/',
    vi: '/vi/kien-thuc/cach-vao-san-exness-xm-hfm-khi-bi-chan/',
    lastmod: '2026-12-12',
    priority: '0.8',
    changefreq: 'monthly',
  },
};

export const ALL_ROUTE_ENTRIES: RouteEntry[] = Object.values(ROUTES);

export function getRoutePath(locale: Locale, key: RouteKey): string {
  return ROUTES[key][locale];
}
