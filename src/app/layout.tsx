import type { Metadata, Viewport } from 'next';
import { Baloo_2, Be_Vietnam_Pro, Noto_Sans_KR, Noto_Sans_Thai } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { GLOBAL_ORG_JSONLD } from '@/lib/jsonLd';
import { asset, GAME_META, SITE_URL } from '@/lib/site';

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

const notoKr = Noto_Sans_KR({
  weight: ['400', '600', '700'],
  preload: false,
  variable: '--font-kr',
  display: 'swap',
});

const notoThai = Noto_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-th',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#261b15',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  authors: [{ name: GAME_META.developer }],
  creator: GAME_META.developer,
  publisher: GAME_META.developer,
  applicationName: 'Quán Nướng Vỉa Hè',
  category: 'Games',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      data-lang="vi"
      className={`${baloo.variable} ${beVietnam.variable} ${notoKr.variable} ${notoThai.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOBAL_ORG_JSONLD) }}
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
