import type { Metadata, Viewport } from 'next';
import { Baloo_2, Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { absoluteUrl, asset, GAME_META, SITE_URL } from '@/lib/site';

const baloo = Baloo_2({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#261b15',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: 'Quán Nướng Vỉa Hè — Game Nấu Nướng & Quản Lý Quán BBQ Đêm Việt Nam',
    template: '%s | Quán Nướng Vỉa Hè',
  },
  description:
    'Tự chế thực đơn, ướp thịt trên 4 khay inox, canh lửa than hồng trong ca bán 3 phút gay cấn và xây dựng quán nướng vỉa hè từ 1★ lên 5★ huyền thoại trên iOS & Android. Không quảng cáo chen ngang.',
  keywords: [
    'Quán Nướng Vỉa Hè',
    'Sidewalk Grill',
    'game nấu nướng Việt Nam',
    'game quản lý quán nướng',
    'game BBQ vỉa hè',
    'game ẩm thực đêm',
    'Vietnamese street BBQ game',
    'cooking tycoon mobile game',
    'iOS cooking game',
    'Android restaurant game',
    GAME_META.bundleId,
  ],
  authors: [{ name: GAME_META.developer }],
  creator: GAME_META.developer,
  publisher: GAME_META.developer,
  applicationName: 'Quán Nướng Vỉa Hè',
  category: 'Games',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US'],
    url: `${SITE_URL}/`,
    siteName: 'Quán Nướng Vỉa Hè (Sidewalk Grill)',
    title: 'Quán Nướng Vỉa Hè — Game Nướng Than Hồng & Quản Lý Quán 1★→5★',
    description:
      'Tự chế món, định giá, ướp nhanh 4 khay inox, nướng than hồng ca bán 3 phút, đua top bảng xếp hạng & ghé thăm quán top trên iOS & Android.',
    images: [
      {
        url: absoluteUrl('/og-cover.jpg'),
        width: 1200,
        height: 630,
        alt: 'Quán Nướng Vỉa Hè — Game Nướng Than Phố Đêm Việt Nam',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quán Nướng Vỉa Hè — Sidewalk Grill',
    description:
      'Tự chế món, ướp nhanh 4 khay inox, canh lửa nướng than hồng 3 phút và chinh phục huy hiệu 5★ huyền thoại!',
    images: [absoluteUrl('/og-cover.jpg')],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: asset('/icon.png'),
    shortcut: asset('/icon.png'),
    apple: asset('/assets/art/app_icon.png'),
  },
  appleWebApp: {
    capable: true,
    title: 'Quán Nướng Vỉa Hè',
    statusBarStyle: 'black-translucent',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Quán Nướng Vỉa Hè (Sidewalk Grill)',
      inLanguage: ['vi-VN', 'en-US'],
      description:
        'Trang chủ chính thức, chính sách bảo mật và hỗ trợ người chơi của tựa game Quán Nướng Vỉa Hè trên iOS & Android.',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: GAME_META.developer,
      url: `${SITE_URL}/`,
      email: GAME_META.email,
      logo: absoluteUrl('/assets/art/app_icon.png'),
    },
    {
      '@type': 'VideoGame',
      '@id': `${SITE_URL}/#game`,
      name: 'Quán Nướng Vỉa Hè',
      alternateName: 'Sidewalk Grill',
      description:
        'Game mô phỏng nấu nướng và quản lý quán nướng vỉa hè đậm chất phố đêm Việt Nam: tự chế món, định giá, ướp nhanh 4 khay inox, ca bán 3 phút, thăng hạng 1★–5★, bảng xếp hạng & thăm quán top.',
      applicationCategory: 'GameApplication',
      gamePlatform: ['iOS', 'Android'],
      operatingSystem: 'iOS, Android',
      genre: ['Simulation', 'Cooking', 'Time Management', 'Tycoon'],
      inLanguage: ['vi', 'en', 'ko', 'ja', 'zh'],
      image: absoluteUrl('/og-cover.jpg'),
      url: `${SITE_URL}/`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'VND',
        availability: 'https://schema.org/PreOrder',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-lang="vi" className={`${baloo.variable} ${beVietnam.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
