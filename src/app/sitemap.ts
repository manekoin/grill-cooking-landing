import type { MetadataRoute } from 'next';
import { LANGS, LOCALE_INFO, localeAbsoluteUrl, type PageKind } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-03T00:00:00Z');
  const pages: { kind: PageKind; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { kind: 'home', priority: 1.0, changeFrequency: 'weekly' },
    { kind: 'privacy', priority: 0.9, changeFrequency: 'monthly' },
    { kind: 'terms', priority: 0.8, changeFrequency: 'monthly' },
    { kind: 'support', priority: 0.85, changeFrequency: 'monthly' },
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const page of pages) {
    const languages: Record<string, string> = {};
    for (const l of LANGS) {
      languages[LOCALE_INFO[l].hreflang] = localeAbsoluteUrl(l, page.kind);
    }

    for (const l of LANGS) {
      entries.push({
        url: localeAbsoluteUrl(l, page.kind),
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: l === 'vi' || l === 'en' ? page.priority : Math.max(0.7, page.priority - 0.05),
        alternates: { languages },
      });
    }
  }
  return entries;
}
