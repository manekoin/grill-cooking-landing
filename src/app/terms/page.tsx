import type { Metadata } from 'next';
import { TermsClient } from '@/components/TermsClient';
import { buildPageMetadata } from '@/lib/i18n';
import { buildBreadcrumbJsonLd } from '@/lib/jsonLd';

export const metadata: Metadata = buildPageMetadata('vi', 'terms');

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd('vi', 'terms', 'Điều Khoản Sử Dụng')) }}
      />
      <TermsClient lang="vi" />
    </>
  );
}
