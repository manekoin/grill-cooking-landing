import type { Metadata } from 'next';
import { PrivacyClient } from '@/components/PrivacyClient';
import { buildPageMetadata } from '@/lib/i18n';
import { buildBreadcrumbJsonLd } from '@/lib/jsonLd';

export const metadata: Metadata = buildPageMetadata('vi', 'privacy');

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd('vi', 'privacy', 'Chính Sách Bảo Mật')) }}
      />
      <PrivacyClient lang="vi" />
    </>
  );
}
