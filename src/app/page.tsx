import type { Metadata } from 'next';
import { LandingClient } from '@/components/LandingClient';
import { buildPageMetadata } from '@/lib/i18n';
import { buildGameJsonLd } from '@/lib/jsonLd';

export const metadata: Metadata = buildPageMetadata('vi', 'home');

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGameJsonLd('vi')) }}
      />
      <LandingClient lang="vi" />
    </>
  );
}
