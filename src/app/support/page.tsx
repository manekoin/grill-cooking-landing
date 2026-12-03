import type { Metadata } from 'next';
import { SupportClient } from '@/components/SupportClient';
import { buildPageMetadata } from '@/lib/i18n';
import { buildSupportJsonLd } from '@/lib/jsonLd';

export const metadata: Metadata = buildPageMetadata('vi', 'support');

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSupportJsonLd('vi')) }}
      />
      <SupportClient lang="vi" />
    </>
  );
}
