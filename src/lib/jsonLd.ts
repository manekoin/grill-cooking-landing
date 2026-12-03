import { type Lang, LOCALE_INFO, localeAbsoluteUrl, type PageKind } from './i18n';
import { SUPPORT_FAQS } from './legalData';
import { absoluteUrl, GAME_META, SITE_URL } from './site';

export function buildGameJsonLd(lang: Lang) {
  const info = LOCALE_INFO[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': `${localeAbsoluteUrl(lang, 'home')}#game`,
    name: info.gameTitle,
    alternateName: ['Quán Nướng Vỉa Hè', 'Sidewalk Grill', '길거리 꼬치구이', 'ปิ้งย่างริมทาง', 'Ihawan sa Kanto'],
    description: info.tagline,
    applicationCategory: 'GameApplication',
    gamePlatform: ['iOS', 'Android'],
    operatingSystem: 'iOS, Android',
    genre: ['Simulation', 'Cooking', 'Time Management', 'Tycoon'],
    inLanguage: info.hreflang,
    image: absoluteUrl('/og-cover.jpg'),
    url: localeAbsoluteUrl(lang, 'home'),
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/PreOrder',
    },
  };
}

export function buildBreadcrumbJsonLd(lang: Lang, page: Exclude<PageKind, 'home'>, pageName: string) {
  const info = LOCALE_INFO[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: info.gameTitle,
        item: localeAbsoluteUrl(lang, 'home'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageName,
        item: localeAbsoluteUrl(lang, page),
      },
    ],
  };
}

export function buildSupportJsonLd(lang: Lang) {
  const info = LOCALE_INFO[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(lang, 'support', 'Support'),
      {
        '@type': 'FAQPage',
        inLanguage: info.hreflang,
        mainEntity: SUPPORT_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a[lang],
          },
        })),
      },
    ],
  };
}

export const GLOBAL_ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Quán Nướng Vỉa Hè · Sidewalk Grill',
      inLanguage: ['vi-VN', 'en-US', 'ko-KR', 'th-TH', 'fil-PH'],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: GAME_META.developer,
      url: `${SITE_URL}/`,
      email: GAME_META.email,
      logo: absoluteUrl('/assets/art/app_icon.png'),
    },
  ],
};
