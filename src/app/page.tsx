import type { Metadata } from 'next';
import { LandingClient } from '@/components/LandingClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Quán Nướng Vỉa Hè — Game Nấu Nướng & Quản Lý Quán BBQ Đêm Việt Nam',
  description:
    'Tự chế thực đơn, ướp nhanh 4 khay inox, nướng than hồng ca bán 3 phút, leo hạng 1★–5★, đua Top Doanh Thu & Kim Cương và thăm quán top trên iOS & Android.',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export default function HomePage() {
  return <LandingClient />;
}
