export const LOCALES = ['en', 'vi', 'th', 'id', 'es', 'ar', 'pt', 'ja', 'zh', 'ko'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const NON_DEFAULT_LOCALES = ['vi', 'th', 'id', 'es', 'ar', 'pt', 'ja', 'zh', 'ko'] as const;

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  shortLabel: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { code: 'en', htmlLang: 'en', hreflang: 'en', shortLabel: 'EN', nativeName: 'English', dir: 'ltr', ogLocale: 'en_US' },
  vi: { code: 'vi', htmlLang: 'vi', hreflang: 'vi', shortLabel: 'VI', nativeName: 'Tiếng Việt', dir: 'ltr', ogLocale: 'vi_VN' },
  th: { code: 'th', htmlLang: 'th', hreflang: 'th', shortLabel: 'TH', nativeName: 'ภาษาไทย', dir: 'ltr', ogLocale: 'th_TH' },
  id: { code: 'id', htmlLang: 'id', hreflang: 'id', shortLabel: 'ID', nativeName: 'Bahasa Indonesia', dir: 'ltr', ogLocale: 'id_ID' },
  es: { code: 'es', htmlLang: 'es', hreflang: 'es', shortLabel: 'ES', nativeName: 'Español', dir: 'ltr', ogLocale: 'es_ES' },
  ar: { code: 'ar', htmlLang: 'ar', hreflang: 'ar', shortLabel: 'AR', nativeName: 'العربية', dir: 'rtl', ogLocale: 'ar_AR' },
  pt: { code: 'pt', htmlLang: 'pt', hreflang: 'pt', shortLabel: 'PT', nativeName: 'Português (BR)', dir: 'ltr', ogLocale: 'pt_BR' },
  ja: { code: 'ja', htmlLang: 'ja', hreflang: 'ja', shortLabel: 'JA', nativeName: '日本語', dir: 'ltr', ogLocale: 'ja_JP' },
  zh: { code: 'zh', htmlLang: 'zh-Hans', hreflang: 'zh-Hans', shortLabel: 'ZH', nativeName: '简体中文', dir: 'ltr', ogLocale: 'zh_CN' },
  ko: { code: 'ko', htmlLang: 'ko', hreflang: 'ko', shortLabel: 'KO', nativeName: '한국어', dir: 'ltr', ogLocale: 'ko_KR' },
};

/**
 * Given a locale and a locale-agnostic basePath (e.g. "/", "/tools/", "/brokers/exness-rebates/"),
 * returns the localized path with trailing slash.
 */
export function getLocalizedPath(locale: Locale, basePath: string): string {
  const clean = basePath.startsWith('/') ? basePath : `/${basePath}`;
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  if (locale === DEFAULT_LOCALE) {
    return withTrailing;
  }
  return withTrailing === '/' ? `/${locale}/` : `/${locale}${withTrailing}`;
}

export interface HreflangLink {
  hreflang: string;
  href: string;
}

/**
 * Generates the full symmetric 11-link hreflang set (10 locales + x-default).
 */
export function getHreflangLinks(siteUrl: string, basePath: string): HreflangLink[] {
  const origin = siteUrl.replace(/\/$/, '');
  const links: HreflangLink[] = LOCALES.map((loc) => ({
    hreflang: LOCALE_META[loc].hreflang,
    href: `${origin}${getLocalizedPath(loc, basePath)}`,
  }));
  links.push({
    hreflang: 'x-default',
    href: `${origin}${getLocalizedPath(DEFAULT_LOCALE, basePath)}`,
  });
  return links;
}
