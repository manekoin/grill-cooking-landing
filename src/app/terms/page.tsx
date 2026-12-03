import type { Metadata } from 'next';
import { TermsClient } from '@/components/TermsClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Điều Khoản Sử Dụng (Terms of Service)',
  description:
    'Điều khoản sử dụng chính thức của trò chơi Quán Nướng Vỉa Hè (Sidewalk Grill): quyền sử dụng, quy tắc chơi công bằng, giao dịch IAP, quy chuẩn ảnh đại diện & bản quyền.',
  alternates: {
    canonical: `${SITE_URL}/terms/`,
  },
  openGraph: {
    title: 'Điều Khoản Sử Dụng — Quán Nướng Vỉa Hè (Sidewalk Grill)',
    description:
      'Quy định về chơi công bằng, giao dịch App Store / Google Play và tiêu chuẩn cộng đồng của Quán Nướng Vỉa Hè.',
    url: `${SITE_URL}/terms/`,
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Quán Nướng Vỉa Hè', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${SITE_URL}/terms/` },
  ],
};

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <TermsClient />
    </>
  );
}
