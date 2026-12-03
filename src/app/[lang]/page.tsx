import type { Metadata } from 'next';
import { LandingClient } from '@/components/LandingClient';
import { buildPageMetadata, isValidLang, type Lang, NON_DEFAULT_LANGS } from '@/lib/i18n';
import { buildGameJsonLd } from '@/lib/jsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isValidLang(raw) ? raw : 'en';
  return buildPageMetadata(lang, 'home');
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang: Lang = isValidLang(raw) ? raw : 'en';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGameJsonLd(lang)) }}
      />
      <LandingClient lang={lang} />
    </>
  );
}
