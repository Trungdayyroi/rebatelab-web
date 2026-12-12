import site from './site.json';

export function buildOrganizationNode() {
  const origin = site.siteUrl.replace(/\/$/, '');
  return {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: site.brandName,
    url: `${origin}/`,
    email: site.contactEmail,
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/images/logo-square.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.contactEmail,
      availableLanguage: ['en', 'vi', 'th', 'id', 'es', 'ar', 'pt', 'ja', 'zh-Hans', 'ko'],
    },
  };
}
