import type { Metadata } from 'next';
import { absoluteUrl, SITE_URL } from './site';

export const LANGS = ['vi', 'en', 'ko', 'th', 'tl'] as const;
export type Lang = (typeof LANGS)[number];
export const NON_DEFAULT_LANGS: Exclude<Lang, 'vi'>[] = ['en', 'ko', 'th', 'tl'];

export type LocalizedText = Record<Lang, string>;
export type PageKind = 'home' | 'privacy' | 'terms' | 'support';

export interface LocaleInfo {
  code: Lang;
  shortLabel: string;
  nativeName: string;
  hreflang: string;
  ogLocale: string;
  gameTitle: string;
  tagline: string;
  screenPrefix: 'vi' | 'en' | 'ko';
  effectiveDate: string;
}

export const LOCALE_INFO: Record<Lang, LocaleInfo> = {
  vi: {
    code: 'vi',
    shortLabel: 'VI',
    nativeName: 'Tiếng Việt',
    hreflang: 'vi-VN',
    ogLocale: 'vi_VN',
    gameTitle: 'Quán Nướng Vỉa Hè',
    tagline: 'Tự chế món · ướp · nướng vừa tới · đừng để cháy!',
    screenPrefix: 'vi',
    effectiveDate: '03/12/2026',
  },
  en: {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    hreflang: 'en-US',
    ogLocale: 'en_US',
    gameTitle: 'Sidewalk Grill',
    tagline: "Create dishes · marinate · grill just right · don't burn it!",
    screenPrefix: 'en',
    effectiveDate: 'December 3, 2026',
  },
  ko: {
    code: 'ko',
    shortLabel: '한국어',
    nativeName: '한국어',
    hreflang: 'ko-KR',
    ogLocale: 'ko_KR',
    gameTitle: '길거리 꼬치구이',
    tagline: '메뉴 만들기 · 양념 · 딱 알맞게 굽기 · 태우지 마세요!',
    screenPrefix: 'ko',
    effectiveDate: '2026년 12월 3일',
  },
  th: {
    code: 'th',
    shortLabel: 'ไทย',
    nativeName: 'ภาษาไทย',
    hreflang: 'th-TH',
    ogLocale: 'th_TH',
    gameTitle: 'ปิ้งย่างริมทาง',
    tagline: 'คิดเมนู · หมักเครื่อง · ย่างพอดี · อย่าให้ไหม้!',
    screenPrefix: 'en',
    effectiveDate: '3 ธันวาคม 2026',
  },
  tl: {
    code: 'tl',
    shortLabel: 'TL',
    nativeName: 'Tagalog',
    hreflang: 'fil-PH',
    ogLocale: 'tl_PH',
    gameTitle: 'Ihawan sa Kanto',
    tagline: 'Mag-imbento ng ulam · mag-marinate · ihaw nang sakto · huwag sunugin!',
    screenPrefix: 'en',
    effectiveDate: 'Disyembre 3, 2026',
  },
};

export function isValidLang(value: string | undefined | null): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/** Route path without basePath (Next.js <Link> automatically prepends basePath) */
export function localePath(lang: Lang, page: PageKind = 'home'): string {
  const prefix = lang === 'vi' ? '' : `/${lang}`;
  if (page === 'home') return prefix ? `${prefix}/` : '/';
  return `${prefix}/${page}/`;
}

export function localeAbsoluteUrl(lang: Lang, page: PageKind = 'home'): string {
  const p = localePath(lang, page);
  return `${SITE_URL}${p}`;
}

export function buildAlternates(lang: Lang, page: PageKind): Metadata['alternates'] {
  const languages: Record<string, string> = {
    'x-default': localeAbsoluteUrl('vi', page),
  };
  for (const l of LANGS) {
    languages[LOCALE_INFO[l].hreflang] = localeAbsoluteUrl(l, page);
  }
  return {
    canonical: localeAbsoluteUrl(lang, page),
    languages,
  };
}

const SEO_COPY: Record<PageKind, Record<Lang, { title: string; description: string; keywords: string[] }>> = {
  home: {
    vi: {
      title: 'Quán Nướng Vỉa Hè — Game Nấu Nướng & Quản Lý Quán BBQ Đêm Việt Nam',
      description:
        'Tự chế thực đơn, ướp nhanh 4 khay inox, nướng than hồng ca bán 3 phút, leo hạng 1★–5★, đua Top Doanh Thu & Kim Cương và thăm quán top trên iOS & Android. Không quảng cáo.',
      keywords: ['Quán Nướng Vỉa Hè', 'game nấu nướng', 'game quản lý quán nướng', 'game BBQ Việt Nam', 'Sidewalk Grill'],
    },
    en: {
      title: 'Sidewalk Grill — Vietnamese Night-Market BBQ Cooking & Management Game',
      description:
        'Craft custom menus, marinate across 4 trays, master intense 3-minute charcoal grill shifts, climb from 1★ to 5★, visit top chefs’ shops, and compete on global leaderboards. Zero ads.',
      keywords: ['Sidewalk Grill', 'Vietnamese BBQ game', 'cooking tycoon', 'street food game', 'iOS Android cooking game'],
    },
    ko: {
      title: '길거리 꼬치구이 — 야시장 숯불구이 요리 & 가게 경영 게임',
      description:
        '나만의 메뉴를 만들고 4개의 양념 트레이로 빠르게 준비해 3분 숯불구이 영업에 도전하세요! 1★에서 5★ 전설의 맛집까지 성장하고 글로벌 랭킹과 맛집 방문을 즐겨보세요. 광고 없음.',
      keywords: ['길거리 꼬치구이', '요리 게임', '가게 경영 게임', '숯불구이 게임', '야시장 타이쿤', 'Sidewalk Grill'],
    },
    th: {
      title: 'ปิ้งย่างริมทาง — เกมทำอาหารปิ้งย่างเตาถ่านและบริหารร้านตลาดกลางคืน',
      description:
        'คิดค้นเมนูและตั้งราคาเอง หมักวัตถุดิบในถาดสแตนเลส 4 ถาด ย่างเตาถ่านสุดมันส์ในกะ 3 นาที ไต่ระดับร้าน 1★ ถึง 5★ แข่งกระดานผู้นำและเยี่ยมชมร้านท็อปบน iOS & Android ไร้โฆษณาคั่น',
      keywords: ['ปิ้งย่างริมทาง', 'เกมทำอาหาร', 'เกมบริหารร้านอาหาร', 'เกมปิ้งย่าง', 'Sidewalk Grill'],
    },
    tl: {
      title: 'Ihawan sa Kanto — Larong Pagluluto at Pamamahala ng Street BBQ',
      description:
        'Mag-imbento ng sariling menu, mag-marinate sa 4 na stainless tray, mag-ihaw sa 3-minutong rush shift, umangat mula 1★ hanggang 5★, at bumisita sa top ihawan sa iOS at Android. Walang ads.',
      keywords: ['Ihawan sa Kanto', 'larong pagluluto', 'street BBQ game', 'tycoon game', 'Sidewalk Grill'],
    },
  },
  privacy: {
    vi: {
      title: 'Chính Sách Bảo Mật & An Toàn Dữ Liệu | Quán Nướng Vỉa Hè',
      description:
        'Chính sách bảo mật chính thức của Quán Nướng Vỉa Hè: Apple/Google/Game Center JWKS, ảnh đại diện Cloudflare R2 xoá EXIF, mã hoá TLS 1.3, không quảng cáo và xoá tài khoản 1 chạm.',
      keywords: ['Chính sách bảo mật', 'Quán Nướng Vỉa Hè privacy', 'an toàn dữ liệu game'],
    },
    en: {
      title: 'Privacy Policy & Data Security | Sidewalk Grill',
      description:
        'Official Privacy Policy & Data Security for Sidewalk Grill (Quán Nướng Vỉa Hè): Apple/Google/Game Center JWKS auth, Cloudflare R2 avatars with EXIF stripped, TLS 1.3, zero ads, and 1-tap account deletion.',
      keywords: ['Sidewalk Grill privacy policy', 'data security', 'account deletion'],
    },
    ko: {
      title: '개인정보처리방침 및 데이터 보안 | 길거리 꼬치구이',
      description:
        '길거리 꼬치구이(Sidewalk Grill) 공식 개인정보처리방침: Apple/Google/Game Center 인증, Cloudflare R2 프로필 사진(EXIF 제거), TLS 1.3 암호화, 광고 없음, 앱 내 원터치 계정 삭제.',
      keywords: ['길거리 꼬치구이 개인정보처리방침', '데이터 보안', '계정 삭제'],
    },
    th: {
      title: 'นโยบายความเป็นส่วนตัวและความปลอดภัยข้อมูล | ปิ้งย่างริมทาง',
      description:
        'นโยบายความเป็นส่วนตัวทางการของเกม ปิ้งย่างริมทาง (Sidewalk Grill): เข้าสู่ระบบ Apple/Google/Game Center, รูปโปรไฟล์ Cloudflare R2 ลบ EXIF, เข้ารหัส TLS 1.3 ไร้โฆษณา และลบบัญชีใน 1 แตะ',
      keywords: ['นโยบายความเป็นส่วนตัว', 'ปิ้งย่างริมทาง', 'ความปลอดภัยข้อมูล'],
    },
    tl: {
      title: 'Patakaran sa Privacy at Seguridad ng Data | Ihawan sa Kanto',
      description:
        'Opisyal na Privacy Policy ng Ihawan sa Kanto (Sidewalk Grill): Apple/Google/Game Center JWKS, Cloudflare R2 avatar na walang EXIF, TLS 1.3 encryption, walang ads, at 1-tap account deletion.',
      keywords: ['Patakaran sa Privacy', 'Ihawan sa Kanto', 'seguridad ng data'],
    },
  },
  terms: {
    vi: {
      title: 'Điều Khoản Sử Dụng | Quán Nướng Vỉa Hè',
      description:
        'Điều khoản sử dụng chính thức của Quán Nướng Vỉa Hè: quy tắc chơi công bằng, giao dịch App Store / Google Play, quy chuẩn tên & ảnh đại diện và bản quyền.',
      keywords: ['Điều khoản sử dụng', 'Quán Nướng Vỉa Hè terms'],
    },
    en: {
      title: 'Terms of Service | Sidewalk Grill',
      description:
        'Official Terms of Service for Sidewalk Grill: fair play rules, Apple App Store & Google Play purchases, avatar & display name guidelines, and intellectual property.',
      keywords: ['Sidewalk Grill terms of service', 'fair play', 'IAP terms'],
    },
    ko: {
      title: '이용약관 | 길거리 꼬치구이',
      description:
        '길거리 꼬치구이(Sidewalk Grill) 공식 이용약관: 공정한 플레이 규칙, 인앱 결제 및 환불 정책, 프로필 사진 및 닉네임 가이드라인, 지식재산권.',
      keywords: ['길거리 꼬치구이 이용약관', '인앱 결제', '공정 플레이'],
    },
    th: {
      title: 'ข้อกำหนดการใช้งาน | ปิ้งย่างริมทาง',
      description:
        'ข้อกำหนดการใช้งานทางการของเกม ปิ้งย่างริมทาง (Sidewalk Grill): กติกาการเล่นอย่างยุติธรรม การซื้อในแอป App Store / Google Play และมาตรฐานรูปโปรไฟล์',
      keywords: ['ข้อกำหนดการใช้งาน', 'ปิ้งย่างริมทาง'],
    },
    tl: {
      title: 'Mga Tuntunin ng Serbisyo | Ihawan sa Kanto',
      description:
        'Opisyal na Terms of Service ng Ihawan sa Kanto (Sidewalk Grill): patas na paglalaro, in-app purchases sa App Store / Google Play, at alituntunin sa avatar.',
      keywords: ['Mga Tuntunin ng Serbisyo', 'Ihawan sa Kanto'],
    },
  },
  support: {
    vi: {
      title: 'Hỗ Trợ Người Chơi, FAQ & Xoá Tài Khoản | Quán Nướng Vỉa Hè',
      description:
        'Trung tâm hỗ trợ chính thức của Quán Nướng Vỉa Hè: hướng dẫn xoá tài khoản 1 chạm, đồng bộ đám mây, khôi phục giao dịch IAP và liên hệ trực tiếp.',
      keywords: ['Hỗ trợ Quán Nướng Vỉa Hè', 'xoá tài khoản', 'khôi phục giao dịch'],
    },
    en: {
      title: 'Player Support, FAQ & Account Deletion | Sidewalk Grill',
      description:
        'Official Support Center for Sidewalk Grill: instant 1-tap account & data deletion instructions, cross-device cloud sync, Restore Purchases, and direct developer support.',
      keywords: ['Sidewalk Grill support', 'delete account', 'restore purchases'],
    },
    ko: {
      title: '고객 지원, FAQ 및 계정 삭제 안내 | 길거리 꼬치구이',
      description:
        '길거리 꼬치구이 공식 고객 지원: 앱 내 원터치 계정 및 데이터 삭제 방법, 클라우드 동기화, 구매 복원(Restore Purchases) 및 개발자 문의.',
      keywords: ['길거리 꼬치구이 고객 지원', '계정 삭제', '구매 복원'],
    },
    th: {
      title: 'ศูนย์ช่วยเหลือ คำถามที่พบบ่อย และการลบบัญชี | ปิ้งย่างริมทาง',
      description:
        'ศูนย์ช่วยเหลือทางการของ ปิ้งย่างริมทาง (Sidewalk Grill): วิธีลบบัญชีและข้อมูลใน 1 แตะ การซิงค์คลาวด์ การกู้คืนการซื้อ และช่องทางติดต่อผู้พัฒนา',
      keywords: ['ช่วยเหลือ ปิ้งย่างริมทาง', 'ลบบัญชี', 'กู้คืนการซื้อ'],
    },
    tl: {
      title: 'Suporta sa Manlalaro, FAQ at Pagbura ng Account | Ihawan sa Kanto',
      description:
        'Opisyal na Support Center ng Ihawan sa Kanto (Sidewalk Grill): gabay sa 1-tap pagbura ng account at data, cloud sync, Restore Purchases, at direktang suporta.',
      keywords: ['Suporta Ihawan sa Kanto', 'pagbura ng account', 'restore purchases'],
    },
  },
};

export function buildPageMetadata(lang: Lang, page: PageKind): Metadata {
  const copy = SEO_COPY[page][lang];
  const info = LOCALE_INFO[lang];
  const otherLocales = LANGS.filter((l) => l !== lang).map((l) => LOCALE_INFO[l].ogLocale);

  return {
    title: { absolute: copy.title },
    description: copy.description,
    keywords: copy.keywords,
    alternates: buildAlternates(lang, page),
    openGraph: {
      type: 'website',
      locale: info.ogLocale,
      alternateLocale: otherLocales,
      url: localeAbsoluteUrl(lang, page),
      siteName: `${info.gameTitle} · Sidewalk Grill`,
      title: copy.title,
      description: copy.description,
      images: [
        {
          url: absoluteUrl('/og-cover.jpg'),
          width: 1200,
          height: 630,
          alt: copy.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [absoluteUrl('/og-cover.jpg')],
    },
  };
}
