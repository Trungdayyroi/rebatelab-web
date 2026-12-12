import type { Locale, RouteKey } from '../data/schema';
import { ROUTES } from './routes';

export type { Locale, RouteKey };

export const LOCALES: readonly Locale[] = ['en', 'vi'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr';
  ogLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    dir: 'ltr',
    ogLocale: 'en_US',
  },
  vi: {
    code: 'vi',
    htmlLang: 'vi',
    hreflang: 'vi',
    shortLabel: 'VI',
    nativeName: 'Tiếng Việt',
    dir: 'ltr',
    ogLocale: 'vi_VN',
  },
};

export interface HreflangLink {
  hreflang: string;
  href: string;
}

export function getLocalizedPath(locale: Locale, routeKey: RouteKey): string {
  return ROUTES[routeKey][locale];
}

/**
 * Generates strictly symmetric 3-link hreflang tags (en, vi, x-default -> en).
 */
export function getHreflangLinks(siteUrl: string, routeKey: RouteKey): HreflangLink[] {
  const origin = siteUrl.replace(/\/$/, '');
  const entry = ROUTES[routeKey];
  return [
    { hreflang: 'en', href: `${origin}${entry.en}` },
    { hreflang: 'vi', href: `${origin}${entry.vi}` },
    { hreflang: 'x-default', href: `${origin}${entry.en}` },
  ];
}
