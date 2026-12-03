import type { Metadata } from 'next';
import { PrivacyClient } from '@/components/PrivacyClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Chính Sách Bảo Mật & An Toàn Dữ Liệu (Privacy Policy)',
  description:
    'Chính sách bảo mật & an toàn dữ liệu chính thức của game Quán Nướng Vỉa Hè (Sidewalk Grill): xác thực Apple/Google/Game Center, ảnh đại diện Cloudflare R2, lưu đám mây TLS 1.3, không quảng cáo & xoá tài khoản 1 chạm.',
  alternates: {
    canonical: `${SITE_URL}/privacy/`,
  },
  openGraph: {
    title: 'Chính Sách Bảo Mật — Quán Nướng Vỉa Hè (Sidewalk Grill)',
    description:
      'Minh bạch tuyệt đối về dữ liệu người chơi: Không quảng cáo, mã hoá TLS 1.3 & JWKS, ảnh đại diện tự cắt trên Cloudflare R2 và xoá tài khoản 1 chạm.',
    url: `${SITE_URL}/privacy/`,
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Quán Nướng Vỉa Hè', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy/` },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PrivacyClient />
    </>
  );
}
