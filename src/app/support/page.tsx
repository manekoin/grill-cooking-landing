import type { Metadata } from 'next';
import { SupportClient } from '@/components/SupportClient';
import { GAME_META, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Hỗ Trợ Người Chơi, FAQ & Xoá Tài Khoản (Support)',
  description:
    'Trung tâm hỗ trợ chính thức của Quán Nướng Vỉa Hè (Sidewalk Grill): hướng dẫn xoá tài khoản & dữ liệu 1 chạm, đồng bộ đám mây, khôi phục giao dịch IAP và liên hệ trực tiếp.',
  alternates: {
    canonical: `${SITE_URL}/support/`,
  },
  openGraph: {
    title: 'Hỗ Trợ & Xoá Tài Khoản — Quán Nướng Vỉa Hè (Sidewalk Grill)',
    description:
      'Hướng dẫn xoá tài khoản, khôi phục giao dịch App Store / Google Play và câu hỏi thường gặp cho người chơi Quán Nướng Vỉa Hè.',
    url: `${SITE_URL}/support/`,
  },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Quán Nướng Vỉa Hè', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Support', item: `${SITE_URL}/support/` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Làm sao để xoá tài khoản và toàn bộ dữ liệu trong Quán Nướng Vỉa Hè?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Mở Quán Nướng Vỉa Hè → chạm Cài đặt (⚙️) → chọn Xoá tài khoản để xoá ngay lập tức bản lưu đám mây, điểm xếp hạng và ảnh đại diện trên Cloudflare R2, hoặc gửi email về ${GAME_META.email}.`,
          },
        },
        {
          '@type': 'Question',
          name: 'Đổi sang điện thoại mới có giữ được tiến trình quán không?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Có. Liên kết tài khoản với Sign in with Apple, Google Sign-In hoặc Game Center trong mục Cài đặt để tự động đồng bộ bản lưu đám mây sang thiết bị mới.',
          },
        },
        {
          '@type': 'Question',
          name: 'Game Quán Nướng Vỉa Hè có chơi offline và có quảng cáo không?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Trò chơi ưu tiên lưu offline mượt mà khi không có mạng và hoàn toàn không tích hợp mạng quảng cáo chen ngang.',
          },
        },
      ],
    },
  ],
};

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <SupportClient />
    </>
  );
}
