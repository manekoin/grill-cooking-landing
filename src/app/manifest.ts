import type { MetadataRoute } from 'next';
import { asset, BASE_PATH } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Quán Nướng Vỉa Hè — Sidewalk Grill',
    short_name: 'Quán Nướng',
    description:
      'Game nấu nướng & quản lý quán nướng than vỉa hè đậm chất phố đêm Việt Nam trên iOS & Android.',
    start_url: BASE_PATH ? `${BASE_PATH}/` : '/',
    display: 'standalone',
    background_color: '#261b15',
    theme_color: '#d9532e',
    icons: [
      {
        src: asset('/icon.png'),
        sizes: '128x128',
        type: 'image/png',
      },
      {
        src: asset('/assets/art/app_icon.png'),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
