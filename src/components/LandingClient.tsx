'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DECOR_ITEMS, MENU_ITEMS, SCREENSHOTS, STAR_TIERS } from '@/lib/gameData';
import { type Lang, LOCALE_INFO, localePath, type LocalizedText } from '@/lib/i18n';
import { asset } from '@/lib/site';

export function LandingClient({ lang }: { lang: Lang }) {
  const [heroScreen, setHeroScreen] = useState<'bep' | 'quan' | 'menu' | 'shop'>('bep');
  const [activeStar, setActiveStar] = useState<number>(5);
  const [showcaseTab, setShowcaseTab] = useState<'menu' | 'decor'>('menu');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const t = (text: LocalizedText) => text[lang] || text.en || text.vi;
  const info = LOCALE_INFO[lang];
  const screenPrefix = info.screenPrefix;

  const selectedTier = STAR_TIERS.find((s) => s.star === activeStar) || STAR_TIERS[4];
  const showcaseItems = showcaseTab === 'menu' ? MENU_ITEMS : DECOR_ITEMS;

  const openLightboxByKey = (key: string) => {
    const idx = SCREENSHOTS.findIndex((s) => s.key === key);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % SCREENSHOTS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx]);

  const heroTabs: { key: 'bep' | 'quan' | 'menu' | 'shop'; label: LocalizedText }[] = [
    { key: 'bep', label: { vi: 'Bếp than hồng', en: 'Charcoal Grill', ko: '숯불 그릴', th: 'เตาถ่าน', tl: 'Ihawan' } },
    { key: 'quan', label: { vi: 'Sảnh quán đêm', en: 'Night Sidewalk', ko: '야시장 홀', th: 'หน้าร้าน', tl: 'Pwesto' } },
    { key: 'menu', label: { vi: 'Tự chế món', en: 'Custom Menu', ko: '메뉴 조합', th: 'คิดเมนู', tl: 'Menu' } },
    { key: 'shop', label: { vi: 'Chợ & Nâng cấp', en: 'Market & Gear', ko: '시장·장비', th: 'ตลาด', tl: 'Palengke' } },
  ];

  const loopSteps = [
    {
      num: '01',
      art: '/assets/art/ba_chi_heo.png',
      title: { vi: 'Tự chế món & Chốt giá', en: 'Craft Recipes & Price', ko: '나만의 레시피 & 가격 설정', th: 'คิดสูตรเมนู & ตั้งราคา', tl: 'Gumawa ng Menu at Presyo' },
      desc: {
        vi: 'Phối thịt, hải sản, sốt ướp, sốt chấm & rau thơm thành công thức riêng. Đặt giá bán hợp lý để giữ dòng khách hay tối ưu lợi nhuận.',
        en: 'Mix meats, seafood, marinades, dips & herbs into signature plates. Balance fair prices for rush volume or gourmet margins.',
        ko: '고기, 해산물, 양념, 디핑 소스, 채소를 조합해 시그니처 메뉴를 만들고 손님 수와 마진의 균형을 맞추세요.',
        th: 'ผสมเนื้อ ซีฟู้ด ซอสหมัก น้ำจิ้ม และผักเครื่องเคียงเป็นสูตรเฉพาะของคุณ ตั้งราคาขายได้เองตามกลยุทธ์',
        tl: 'Pagsamahin ang karne, seafood, marinade, sawsawan at herbs, at itakda ang presyo para sa mas maraming suki o malaking tubo.',
      },
      tag: { vi: 'Tối đa 8 món đang bán', en: 'Up to 8 active dishes', ko: '최대 8개 메뉴 판매', th: 'ขายพร้อมกันได้ 8 เมนู', tl: 'Hanggang 8 aktibong ulam' },
    },
    {
      num: '02',
      art: '/assets/art/suon_cuu.png',
      title: { vi: 'Ướp nhanh 4 khay inox', en: '4 Stainless Prep Trays', ko: '스테인리스 양념 트레이 4칸', th: 'ถาดหมักสแตนเลส 4 ถาด', tl: '4 Stainless Prep Tray' },
      desc: {
        vi: 'Nâng cấp mở rộng lên 4 khay ướp (2×2). Đạt 3★–4★ mở khoá Bộ ướp nhanh mua bằng Xu giúp thao tác mượt mà trong giờ cao điểm.',
        en: 'Upgrade up to 4 prep trays (2×2 grid). Reach 3★–4★ to unlock Coin-only Quick Marinators for smooth rush-hour prep.',
        ko: '양념 트레이를 최대 4개(2×2)까지 확장하고 3★~4★ 달성 시 코인으로 쾌속 양념기를 구매해 피크 타임을 쾌적하게 소화하세요.',
        th: 'อัปเกรดถาดหมักสูงสุด 4 ถาด (2×2) และเมื่อถึง 3★–4★ ปลดล็อกชุดหมักเร็วซื้อได้ด้วยเหรียญ!',
        tl: 'I-upgrade hanggang 4 na prep tray (2×2) at sa 3★–4★ i-unlock ang Quick Marinator gamit ang barya lang!',
      },
      tag: { vi: 'Mua bằng Xu · Không Pay-to-Win', en: 'Coin-unlocked · Fair Play', ko: '코인 구매 · 공정 밸런스', th: 'ซื้อด้วยเหรียญ · ยุติธรรม', tl: 'Barya lang · Fair Play' },
    },
    {
      num: '03',
      art: '/assets/art/vi_than.png',
      title: { vi: 'Nướng than hồng 3 phút', en: '3-Min Charcoal Rush', ko: '짜릿한 3분 숯불구이 영업', th: 'ย่างเตาถ่านสุดมันส์ 3 นาที', tl: '3-Minutong Rush sa Uling' },
      desc: {
        vi: 'Mỗi ca bán 17:00–23:00 kéo dài trọn 3 phút sôi động. Vòng xanh đang chín, vòng vàng gắp ra ngay — chậm tay sang đỏ là cháy mất vốn!',
        en: 'Each 17:00–23:00 shift lasts 3 intense minutes. Green is cooking, golden is peak perfection — red burns your profit!',
        ko: '17:00~23:00 영업은 3분간 박진감 넘치게 펼쳐집니다. 초록은 굽는 중, 노랑은 딱 적당, 빨간색이 되면 타서 손해!',
        th: 'แต่ละกะ 17:00–23:00 ยาวเต็ม 3 นาทีสุดเข้มข้น สีเขียวกำลังย่าง สีทองสุกพอดี สีแดงคือไหม้เสียทุน!',
        tl: 'Bawat shift (17:00–23:00) ay 3 minutong puno ng aksyon. Berde niluluto, ginto sakto — pula sunog!',
      },
      tag: { vi: 'Ca bán 180 giây gay cấn', en: '180s Action-Packed Shifts', ko: '180초 집중 피크 타임', th: 'กะขาย 180 วินาทีสุดเร้าใจ', tl: '180s Punong-puno ng Aksyon' },
    },
    {
      num: '04',
      art: '/assets/art/coin.png',
      title: { vi: 'Chốt sổ & Thăng sao quán', en: 'Ledger & 5★ Climb', ko: '일일 결산 & 5★ 승급 도전', th: 'สรุปยอดและไต่ระดับ 5★', tl: 'Talaan at 5★ Pag-angat' },
      desc: {
        vi: 'Tổng kết doanh thu, tiền bo, vốn nhập và số sao ngày. Tích luỹ uy tín để leo từ xe nướng 1★ lên quán 5★ huyền thoại phố đêm.',
        en: 'Track revenue, tips, ingredient costs, and daily star points to rise from a 1★ sidewalk cart to a 5★ night-market legend.',
        ko: '매출, 팁, 재료비, 일일 별점을 정산하고 1★ 노점에서 5★ 전설의 야시장 맛집으로 도약하세요.',
        th: 'สรุปรายได้ ทิป ต้นทุน และคะแนนดาวประจำวัน เพื่อไต่จากร้านรถเข็น 1★ สู่ตำนาน 5★',
        tl: 'Subaybayan ang kita, tip, puhunan, at daily star points mula 1★ hanggang 5★ alamat!',
      },
      tag: { vi: 'Lộ trình 1★ → 5★ chiều sâu', en: 'Deep 1★ → 5★ Progression', ko: '깊이 있는 1★ → 5★ 성장', th: 'เส้นทางเติบโต 1★ → 5★', tl: 'Malalim na 1★ → 5★ Progress' },
    },
  ];

  const socialFeatures = [
    {
      icon: '/assets/art/app_trophy.png',
      title: {
        vi: 'Bảng Xếp Hạng Doanh Thu & Kim Cương',
        en: 'Revenue & Gems Leaderboards',
        ko: '매출 & 보석 글로벌 랭킹',
        th: 'กระดานผู้นำรายได้และเพชร',
        tl: 'Revenue & Gems Leaderboards',
      },
      desc: {
        vi: 'Cạnh tranh công bằng theo tổng doanh thu quy đổi (Xu + Kim cương) cùng top chủ quán trên toàn hệ thống, cập nhật theo thời gian thực.',
        en: 'Compete fairly across combined Revenue & Gems rankings with grill masters worldwide, updated cleanly in real time.',
        ko: '코인 매출과 보석 가치를 모두 반영한 공정한 글로벌 랭킹에서 전 세계 셰프들과 실력을 겨루세요.',
        th: 'แข่งขันอย่างยุติธรรมทั้งยอดรายได้รวมและเพชรกับเจ้าของร้านทั่วโลกแบบเรียลไทม์',
        tl: 'Makipagkumpitensya sa Revenue at Gems ranking laban sa mga grill master sa buong mundo.',
      },
    },
    {
      icon: '/assets/art/den_long.png',
      title: {
        vi: 'Ghé Thăm Quán Nhà Top',
        en: 'Visit Top Chefs’ Shops',
        ko: '랭커 맛집 직접 방문',
        th: 'เยี่ยมชมร้านของท็อปแรงก์',
        tl: 'Bisitahin ang Tindahan ng Top Chefs',
      },
      desc: {
        vi: 'Chạm trực tiếp vào người chơi trên Bảng Xếp Hạng để ghé thăm không gian quán, xem huy hiệu sao, trang trí đèn lồng và thực đơn nổi bật.',
        en: 'Tap any chef on the leaderboard to step inside their decorated night-market shop, inspect their star badge, and admire their menu.',
        ko: '랭킹의 다른 유저를 눌러 인테리어, 별점 배지, 시그니처 메뉴가 꾸며진 실제 가게를 직접 구경할 수 있습니다.',
        th: 'แตะที่ผู้เล่นบนกระดานผู้นำเพื่อแวะชมหน้าร้าน ตราดาว การตกแต่งโคมไฟ และเมนูเด็ดของพวกเขา',
        tl: 'I-tap ang sinumang chef sa leaderboard para bisitahin ang tindahan, star badge, decor, at menu nila.',
      },
    },
    {
      icon: '/assets/art/star_badge_5.png',
      title: {
        vi: 'Ảnh Đại Diện Tự Cắt Lưu Trên Cloudflare R2',
        en: 'Custom Cropped Avatar via Cloudflare R2',
        ko: '직접 자르는 프로필 사진 (Cloudflare R2)',
        th: 'ครอปรูปโปรไฟล์เองบน Cloudflare R2',
        tl: 'Custom Cropped Avatar sa Cloudflare R2',
      },
      desc: {
        vi: 'Chọn ảnh từ thư viện máy qua bộ chọn hệ thống, tự kéo và phóng to chọn vùng cắt vuông 256×256 sắc nét để hiển thị nổi bật trên Bảng Xếp Hạng.',
        en: 'Pick a photo with the native OS picker, pan and zoom to frame your exact 256×256 square crop, and shine on global rankings via R2 CDN.',
        ko: 'OS 사진 선택기에서 사진을 고르고 직접 확대·이동해 정사각형 256×256 프로필을 만들어 글로벌 랭킹에 뽐내세요.',
        th: 'เลือกรูปผ่านตัวเลือกของระบบ เลื่อนและซูมครอปสี่เหลี่ยม 256×256 คมชัดเพื่อโชว์บนกระดานผู้นำ',
        tl: 'Pumili ng larawan, i-pan at i-zoom sa 256×256 square crop frame, at magningning sa World Leaderboard.',
      },
    },
    {
      icon: '/assets/art/u2B50.png',
      title: {
        vi: 'Lưu Offline Trước · Đồng Bộ Đám Mây Đa Nền Tảng',
        en: 'Offline-First Play & Cross-Device Cloud Sync',
        ko: '오프라인 우선 플레이 · 크로스 기기 클라우드 저장',
        th: 'เล่นออฟไลน์ลื่นไหล · ซิงค์คลาวด์ข้ามอุปกรณ์',
        tl: 'Offline-First Play & Cross-Device Cloud Sync',
      },
      desc: {
        vi: 'Chơi mượt không cần mạng khi đi đường, tự động đồng bộ an toàn khi liên kết Apple, Google hoặc Game Center. Xoá tài khoản 1 chạm trong Cài đặt.',
        en: 'Play smoothly offline anywhere and sync securely with Sign in with Apple, Google, or Game Center — with 1-tap Account Deletion inside Settings.',
        ko: '인터넷 없이도 쾌적하게 즐기고 Apple, Google, Game Center 연동으로 안전하게 백업하세요. 설정에서 원터치 계정 삭제를 지원합니다.',
        th: 'เล่นลื่นแม้ไม่มีเน็ต และซิงค์ปลอดภัยด้วย Apple, Google หรือ Game Center พร้อมปุ่มลบบัญชีใน 1 แตะ',
        tl: 'Maglaro kahit offline at mag-sync nang ligtas sa Apple, Google, o Game Center — may 1-tap Delete Account sa Mga Setting.',
      },
    },
  ];

  const trustPillars = [
    {
      icon: '✓',
      title: {
        vi: 'Không Quảng Cáo & Không Bán Dữ Liệu',
        en: 'Zero Ad Networks & No Data Selling',
        ko: '광고 SDK 없음 · 데이터 판매 금지',
        th: 'ไร้โฆษณาคั่น · ไม่ขายข้อมูล',
        tl: 'Walang Ad SDK · Hindi Nagbebenta ng Data',
      },
      desc: {
        vi: 'Không tích hợp Facebook SDK, không mạng quảng cáo theo dõi chéo ứng dụng (IDFA) và không bao giờ bán thông tin người chơi.',
        en: 'No Facebook SDK, no cross-app ad tracking (IDFA), and we never sell or rent your personal information.',
        ko: 'Facebook SDK, 광고 추적(IDFA)을 포함하지 않으며 플레이어 개인정보를 절대 판매하지 않습니다.',
        th: 'ไม่มี Facebook SDK ไม่ติดตามข้ามแอป (IDFA) และไม่ขายข้อมูลส่วนตัวของผู้เล่น',
        tl: 'Walang Facebook SDK, walang IDFA ad tracking, at hindi kailanman ibinebenta ang data mo.',
      },
    },
    {
      icon: '🔒',
      title: {
        vi: 'Mã Hoá TLS 1.3 & Xác Thực JWKS',
        en: 'TLS 1.3 & Cryptographic JWKS Auth',
        ko: 'TLS 1.3 암호화 & JWKS 서명 검증',
        th: 'เข้ารหัส TLS 1.3 & ยืนยันตัวตน JWKS',
        tl: 'TLS 1.3 Encryption & JWKS Auth',
      },
      desc: {
        vi: 'Mọi lưu trữ đám mây và đăng nhập Apple / Google / Game Center đều đi qua HTTPS TLS 1.3 và kiểm chứng chữ ký số chính hãng.',
        en: 'All cloud saves and Apple / Google / Game Center sign-ins use HTTPS TLS 1.3 with official server-side JWKS verification.',
        ko: '모든 클라우드 저장과 Apple / Google / Game Center 로그인은 HTTPS TLS 1.3과 공식 JWKS 검증을 거칩니다.',
        th: 'การซิงค์คลาวด์และการล็อกอิน Apple / Google / Game Center ทั้งหมดใช้ HTTPS TLS 1.3 และตรวจลายเซ็น JWKS',
        tl: 'Lahat ng cloud save at Apple / Google / Game Center sign-in ay protektado ng HTTPS TLS 1.3 at JWKS.',
      },
    },
    {
      icon: '🖼️',
      title: {
        vi: 'Ảnh Đại Diện Chọn Tay & Xoá EXIF',
        en: 'User-Picked Avatar & EXIF Stripped',
        ko: '직접 선택한 프로필 · EXIF 자동 삭제',
        th: 'เลือกรูปเอง & ลบข้อมูล EXIF อัตโนมัติ',
        tl: 'User-Picked Avatar & Walang EXIF',
      },
      desc: {
        vi: 'Chỉ nhận duy nhất bức ảnh bạn chọn qua bộ chọn hệ thống (PHPicker / Android Photo Picker), tự cắt 256×256 PNG và loại bỏ hoàn toàn metadata vị trí.',
        en: 'Only accesses the single photo you choose via native OS picker, re-encodes to a clean 256×256 PNG with EXIF/GPS stripped on Cloudflare R2.',
        ko: 'OS 선택기로 고른 사진 1장만 받아 256×256 PNG로 재인코딩하며 카메라·GPS 메타데이터를 완전히 제거합니다.',
        th: 'รับเฉพาะรูปเดียวที่คุณเลือกผ่านระบบ ครอปเป็น PNG 256×256 สะอาดโดยลบพิกัด GPS และ EXIF ออกทั้งหมด',
        tl: 'Tanging ang napiling larawan lang ang kinukuha at ginagawang malinis na 256×256 PNG na walang EXIF/GPS.',
      },
    },
    {
      icon: '🗑️',
      title: {
        vi: 'Xoá Tài Khoản 1 Chạm Trong Game',
        en: '1-Tap In-App Account Deletion',
        ko: '앱 내 원터치 계정 즉시 삭제',
        th: 'ลบบัญชีใน 1 แตะภายในเกม',
        tl: '1-Tap Pagbura ng Account sa Laro',
      },
      desc: {
        vi: 'Xoá ngay toàn bộ bản lưu đám mây, điểm xếp hạng và ảnh đại diện trên R2 trực tiếp trong Cài đặt của game hoặc qua email hỗ trợ.',
        en: 'Instantly purge your cloud save, leaderboard entry, and R2 avatar right inside in-game Settings or via support email.',
        ko: '게임 내 설정에서 클라우드 저장, 랭킹 기록, Cloudflare R2 아바타를 클릭 한 번으로 즉시 삭제할 수 있습니다.',
        th: 'ลบเซฟคลาวด์ อันดับ และรูปบน Cloudflare R2 ได้ทันทีในหน้าการตั้งค่าของเกมหรือผ่านอีเมลช่วยเหลือ',
        tl: 'Agad na burahin ang cloud save, leaderboard entry, at R2 avatar sa Mga Setting o sa support email.',
      },
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(108deg, rgba(29, 20, 15, 0.94) 0%, rgba(38, 27, 21, 0.88) 46%, rgba(53, 35, 25, 0.72) 100%), url('${asset('/assets/art/title_bg.jpg')}')`,
        }}
      >
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <span>🔥</span>
              <span>
                {t({
                  vi: 'Game Nấu Nướng & Quản Lý Quán Phố Đêm',
                  en: 'Vietnamese Night-Market BBQ Tycoon',
                  ko: '야시장 숯불구이 요리 & 가게 경영 게임',
                  th: 'เกมทำอาหารปิ้งย่างและบริหารร้านตลาดกลางคืน',
                  tl: 'Night-Market BBQ Cooking & Shop Tycoon',
                })}
              </span>
            </div>

            <h1 className="sr-only">
              {info.gameTitle} — {info.tagline}
            </h1>

            <img
              src={asset(`/assets/art/game_logo_${lang}.png`)}
              alt={info.gameTitle}
              className="hero-logo"
              width={390}
              height={160}
            />

            <p className="hero-tagline">
              {t({
                vi: 'Khởi nghiệp từ xe nướng nhỏ với 120k vốn, tự chế món và định giá, cháy hết mình trong ca bán 3 phút trên 4 khay ướp và leo từ 1★ lên 5★ huyền thoại phố đêm!',
                en: 'Start with a humble 120k street grill, craft custom charcoal recipes, juggle 3-minute evening rushes across 4 marinate trays, and climb from 1★ to 5★ night-market legend.',
                ko: '초기 자본 120k의 작은 노점에서 시작해 나만의 꼬치 메뉴를 만들고, 4개 양념 트레이와 3분 피크 타임 영업을 정복해 1★에서 5★ 전설의 맛집으로 성장하세요!',
                th: 'เริ่มต้นจากรถเข็นเล็กๆ ด้วยทุน 120k คิดเมนูและตั้งราคาเอง สนุกสุดมันส์ในกะขาย 3 นาทีบนถาดหมัก 4 ถาด และไต่ระดับจาก 1★ สู่ตำนาน 5★!',
                tl: 'Magsimula sa 120k puhunan, mag-imbento ng menu at presyo, humataw sa 3-minutong rush shift gamit ang 4 na marinate tray, at umakyat mula 1★ hanggang 5★ alamat!',
              })}
            </p>

            <div className="hero-cta-row">
              <a href="#screenshots" className="btn btn-ember">
                <span>🍖</span>
                <span>
                  {t({
                    vi: 'Xem ảnh thực tế trong game',
                    en: 'Explore In-Game Screens',
                    ko: '인게임 스크린샷 보기',
                    th: 'ดูภาพจริงในเกม',
                    tl: 'Tingnan ang Screenshots',
                  })}
                </span>
              </a>
              <Link href={localePath(lang, 'privacy')} className="btn btn-paper">
                <span>🛡️</span>
                <span>
                  {t({
                    vi: 'Chính sách Bảo mật',
                    en: 'Privacy & Security',
                    ko: '개인정보 & 보안',
                    th: 'ความเป็นส่วนตัว',
                    tl: 'Privacy at Seguridad',
                  })}
                </span>
              </Link>
            </div>

            <div className="store-chips">
              <div className="store-chip">
                <span className="dot-live" />
                <span>
                  iOS · App Store ({t({ vi: 'Sắp ra mắt', en: 'Coming Soon', ko: '출시 예정', th: 'เร็วๆ นี้', tl: 'Malapit na' })})
                </span>
              </div>
              <div className="store-chip">
                <span className="dot-live" />
                <span>
                  Android · Google Play ({t({ vi: 'Sắp ra mắt', en: 'Coming Soon', ko: '출시 예정', th: 'เร็วๆ นี้', tl: 'Malapit na' })})
                </span>
              </div>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-val">3:00</div>
                <div className="hero-stat-lbl">{t({ vi: 'Ca bán sôi động', en: 'Rush Shift', ko: '영업 피크', th: 'กะขาย 3 นาที', tl: 'Rush Shift' })}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">1★ → 5★</div>
                <div className="hero-stat-lbl">{t({ vi: 'Thăng hạng quán', en: 'Shop Tiers', ko: '별점 승급', th: 'ระดับร้าน', tl: 'Antas ng Pwesto' })}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">0 Ads</div>
                <div className="hero-stat-lbl">{t({ vi: 'Không quảng cáo', en: 'Zero Ad SDKs', ko: '광고 없음', th: 'ไร้โฆษณา', tl: 'Walang Ads' })}</div>
              </div>
            </div>
          </div>

          <div className="hero-device-wrap">
            <div className="device-frame">
              <button
                type="button"
                className="device-screen"
                aria-label={t({ vi: 'Phóng to ảnh chụp màn hình game', en: 'Zoom in-game screenshot', ko: '스크린샷 확대', th: 'ขยายภาพเกม', tl: 'Palakihin ang screenshot' })}
                onClick={() => openLightboxByKey(heroScreen)}
              >
                <img
                  src={asset(`/assets/screens/${screenPrefix}_${heroScreen}.jpg`)}
                  alt={`${info.gameTitle} screenshot`}
                  width={1440}
                  height={810}
                />
              </button>
              <img
                src={asset('/assets/art/star_badge_5.png')}
                alt="5★ Emblem"
                className="device-badge-float"
                width={78}
                height={78}
              />
            </div>

            <div className="hero-screen-tabs" role="tablist" aria-label="Preview game screens">
              {heroTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={heroScreen === tab.key}
                  className={`hero-tab-btn${heroScreen === tab.key ? ' active' : ''}`}
                  onClick={() => setHeroScreen(tab.key)}
                >
                  {t(tab.label)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-MINUTE GAMEPLAY LOOP */}
      <section id="gameplay" className="section section-paper">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              🔥 {t({ vi: 'Lối chơi cốt lõi', en: 'Core Gameplay Loop', ko: '핵심 게임플레이', th: 'รูปแบบการเล่นหลัก', tl: 'Core Gameplay Loop' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Đầu game gian khổ · Lên tay cực cuốn',
                en: 'Gritty Start · Addictive Charcoal Mastery',
                ko: '땀 흘려 키우는 리얼한 초반 · 중독성 강한 손맛',
                th: 'เริ่มต้นสุดท้าทาย · เล่นเพลินจนวางไม่ลง',
                tl: 'Mabigat sa Simula · Nakaka-adik na Mastery',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Không kiếm tiền quá dễ dãi — mỗi đồng vốn 120k đầu tiên đều quý giá. Biết chế món khéo, canh lửa chuẩn và đầu tư nâng cấp đúng lúc mới bứt phá được lên 5★.',
                en: 'Success is earned, not handed out — every coin of your 120k starter cash matters. Craft smart menus, master grill timing, and upgrade wisely to reach 5★.',
                ko: '쉽게 돈이 벌리지 않는 진짜 경영의 재미! 초기 자본 120k를 알뜰하게 굴려 메뉴 조합, 불 조절, 업그레이드 타이밍을 완벽히 설계하세요.',
                th: 'เงินไม่ได้หาง่ายๆ ทุกเหรียญจากทุน 120k ล้วนมีค่า ต้องรู้จักคิดเมนู คุมไฟ และลงทุนอัปเกรดอย่างชาญฉลาดเพื่อก้าวสู่ 5★',
                tl: 'Pinaghihirapan ang bawat kita — mahalaga ang bawat barya sa 120k puhunan. Gumawa ng magandang menu at mag-upgrade sa tamang oras para umabot sa 5★.',
              })}
            </p>
          </div>

          <div className="loop-grid">
            {loopSteps.map((step) => (
              <article key={step.num} className="paper-card loop-card">
                <div className="loop-top">
                  <span className="loop-step-badge">{step.num}</span>
                  <img src={asset(step.art)} alt={t(step.title)} className="loop-art" width={58} height={58} />
                </div>
                <h3>{t(step.title)}</h3>
                <p>{t(step.desc)}</p>
                <span className="loop-tag">{t(step.tag)}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REAL IN-GAME SCREENSHOTS GALLERY */}
      <section id="screenshots" className="section section-kraft">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              📸 {t({ vi: 'Ảnh chụp thực tế', en: 'Real In-Game Captures', ko: '실제 인게임 캡처', th: 'ภาพแคปเจอร์จริงจากเกม', tl: 'Mga Totoong Screenshot' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Trải nghiệm trực quan từng góc bếp vỉa hè',
                en: 'Step Inside the Sidewalk Grill',
                ko: '생생한 길거리 숯불구이 현장',
                th: 'สัมผัสบรรยากาศร้านปิ้งย่างทุกมุมมอง',
                tl: 'Silipin ang Bawat Sulok ng Ihawan',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Chạm vào bất kỳ màn hình nào để phóng to 16:9 sắc nét. Hỗ trợ đầy đủ 5 ngôn ngữ trong game: Tiếng Việt, English, 한국어, ภาษาไทย và Tagalog!',
                en: 'Click any screenshot to inspect full 16:9 detail. Fully localized in 5 languages: Vietnamese, English, Korean, Thai, and Tagalog!',
                ko: '스크린샷을 클릭하면 선명한 16:9 전체 화면으로 볼 수 있습니다. 한국어·영어·베트남어·태국어·타갈로그어 5개 언어를 지원합니다!',
                th: 'แตะที่ภาพใดก็ได้เพื่อขยายเต็มจอ 16:9 รองรับครบ 5 ภาษาในเกม: ไทย, เวียดนาม, อังกฤษ, เกาหลี และตากาล็อก!',
                tl: 'I-click ang alinmang screenshot para palakihin sa 16:9. Suportado ang 5 wika sa laro: Tagalog, Vietnamese, English, Korean, at Thai!',
              })}
            </p>
          </div>

          <div className="gallery-grid">
            {SCREENSHOTS.map((shot, idx) => (
              <button
                key={shot.key}
                type="button"
                className="shot-card"
                onClick={() => setLightboxIdx(idx)}
              >
                <div className="shot-thumb">
                  <img
                    src={asset(`/assets/screens/${screenPrefix}_${shot.key}.jpg`)}
                    alt={t(shot.title)}
                    loading="lazy"
                    width={720}
                    height={405}
                  />
                  <span className="shot-zoom-pill">
                    🔍 {t({ vi: 'Phóng to', en: 'Zoom', ko: '확대', th: 'ขยาย', tl: 'Zoom' })}
                  </span>
                </div>
                <div className="shot-body">
                  <h3>{t(shot.title)}</h3>
                  <p>{t(shot.caption)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 1★ -> 5★ INTERACTIVE SHOP STAR RATING */}
      <section id="stars" className="section section-wood">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              ⭐ {t({ vi: 'Hệ thống hạng sao quán', en: '1★ – 5★ Shop Star System', ko: '1★ – 5★ 가게 별점 시스템', th: 'ระบบระดับดาวร้าน 1★ – 5★', tl: '1★ – 5★ Shop Star System' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Hành trình chinh phục 5 huy hiệu danh giá',
                en: 'Earn All 5 Prestigious Shop Badges',
                ko: '5단계 명예 별점 배지를 모두 정복하세요',
                th: 'พิชิตตราประดับร้านอันทรงเกียรติทั้ง 5 ระดับ',
                tl: 'Abutin ang Lahat ng 5 Star Badge',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Hạng sao quán được đánh giá theo nhiều tiêu chí thực chất: điểm sao tích luỹ mỗi ca, độ đa dạng thực đơn và độ chuyên nghiệp khi phục vụ. Giai đoạn 3★ → 5★ là thử thách đỉnh cao nhất!',
                en: 'Your shop star tier evaluates daily shift star points, menu diversity, and service mastery. Climbing from 3★ to 5★ is the ultimate late-game challenge!',
                ko: '일일 별점, 메뉴 다양성, 서빙 완성도 등 다중 기준으로 평가됩니다. 3★에서 5★로 오르는 구간이 최고의 엔드게임 도전입니다!',
                th: 'ประเมินระดับดาวจากหลายเกณฑ์ ทั้งคะแนนดาวประจำกะ ความหลากหลายของเมนู และความแม่นยำ ช่วง 3★ → 5★ คือบททดสอบสุดเข้มข้น!',
                tl: 'Sinusuri ang antas ng bituin sa daily star points, menu diversity, at serbisyo. Pinakamatindi ang hamon mula 3★ hanggang 5★!',
              })}
            </p>
          </div>

          <div className="star-selector" role="group" aria-label="Select shop star tier">
            {STAR_TIERS.map((tier) => (
              <button
                key={tier.star}
                type="button"
                className={`star-btn${activeStar === tier.star ? ' active' : ''}`}
                aria-pressed={activeStar === tier.star}
                onClick={() => setActiveStar(tier.star)}
              >
                <img src={asset(tier.badge)} alt={`${tier.star}★ badge`} width={78} height={78} />
                <span className="star-btn-num">{'★'.repeat(tier.star)}</span>
                <span className="star-btn-name">{t(tier.shortName)}</span>
              </button>
            ))}
          </div>

          <div className="star-detail-panel">
            <img
              src={asset(selectedTier.badge)}
              alt={`${selectedTier.star}★ Shop Badge`}
              className="star-detail-badge"
              width={146}
              height={146}
            />
            <div>
              <div className="star-detail-tier">{t(selectedTier.tierLabel)}</div>
              <h3 className="star-detail-title">{t(selectedTier.title)}</h3>
              <p className="star-detail-desc">{t(selectedTier.desc)}</p>
              <div className="star-perks">
                {selectedTier.perks.map((perk, idx) => (
                  <span key={idx} className={`star-perk${perk.vip ? ' vip' : ''}`}>
                    ★ {t(perk.text)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIP MENU & NIGHT-MARKET DECOR SHOWCASE */}
      <section id="showcase" className="section section-paper">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              🥩 {t({ vi: 'Bộ sưu tập ẩm thực & trang trí', en: 'Gourmet Menu & Night Decor', ko: '프리미엄 메뉴 & 야시장 인테리어', th: 'เมนูเด็ดและของตกแต่งร้าน', tl: 'VIP Menu at Night Decor' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Từ ba chỉ bình dân tới Wagyu & Đèn lồng phố đêm',
                en: 'From Street Pork Belly to A5 Wagyu & Lanterns',
                ko: '서민 삼겹살부터 A5 와규 & 야시장 등불까지',
                th: 'ตั้งแต่หมูสามชั้นริมทางสู่วากิว A5 และโคมไฟสวยงาม',
                tl: 'Mula Pork Belly hanggang A5 Wagyu at Parol',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Mở khoá hàng chục nguyên liệu nướng, đồ uống giải nhiệt và vật phẩm trang trí quán vẽ tay đồng bộ theo tông màu gỗ – than hồng ấm cúng.',
                en: 'Unlock dozens of hand-crafted grilled delicacies, chilled drinks, and lantern-lit shop decor designed in our warm wood-and-ember art style.',
                ko: '따뜻한 원목과 숯불 톤으로 손수 그린 수십 가지 구이 식재료, 시원한 음료, 야시장 인테리어 소품을 수집해 보세요.',
                th: 'ปลดล็อกวัตถุดิบปิ้งย่าง เครื่องดื่มเย็นชื่นใจ และของตกแต่งร้านวาดมือโทนไม้และถ่านไฟอันอบอุ่น',
                tl: 'I-unlock ang dose-dosenang inihaw, inumin, at dekorasyong hand-crafted sa mainit na kulay ng kahoy at baga.',
              })}
            </p>
          </div>

          <div className="showcase-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'menu'}
              className={`showcase-tab${showcaseTab === 'menu' ? ' active' : ''}`}
              onClick={() => setShowcaseTab('menu')}
            >
              🍖 {t({ vi: 'Thực đơn Đặc sản & VIP', en: 'Signature & VIP Dishes', ko: '시그니처 & VIP 메뉴', th: 'เมนูพิเศษ & VIP', tl: 'Mga VIP Dish' })}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'decor'}
              className={`showcase-tab${showcaseTab === 'decor' ? ' active' : ''}`}
              onClick={() => setShowcaseTab('decor')}
            >
              🏮 {t({ vi: 'Trang trí & Thiết bị quán', en: 'Shop Decor & Gear', ko: '가게 인테리어 & 장비', th: 'ตกแต่งร้านและอุปกรณ์', tl: 'Decor at Kagamitan' })}
            </button>
          </div>

          <div className="item-grid">
            {showcaseItems.map((item, idx) => (
              <article key={idx} className="item-card">
                <div className="item-art-box">
                  <img src={asset(item.img)} alt={t(item.name)} loading="lazy" width={84} height={84} />
                </div>
                <span className={`item-chip ${item.vip ? 'vip' : 'coin'}`}>
                  <img
                    src={asset(item.vip ? '/assets/art/gem.png' : '/assets/art/coin.png')}
                    alt=""
                    width={15}
                    height={15}
                  />
                  <span>{t(item.tag)}</span>
                </span>
                <h3>{t(item.name)}</h3>
                <p>{t(item.desc)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ONLINE FEATURES */}
      <section className="section section-kraft">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              🏆 {t({ vi: 'Cộng đồng & Đám mây', en: 'Social & Cloud Features', ko: '소셜 & 클라우드 기능', th: 'ชุมชนและระบบคลาวด์', tl: 'Social at Cloud' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Đua Top · Thăm Quán · Đổi Ảnh Đại Diện Cực Chất',
                en: 'Rank Up · Visit Rival Shops · Custom Avatars',
                ko: '글로벌 랭킹 · 맛집 탐방 · 나만의 프로필 사진',
                th: 'ไต่อันดับ · เยี่ยมร้านเพื่อน · ตั้งรูปโปรไฟล์สุดเท่',
                tl: 'Mag-Rank Up · Bumisita · Custom Avatar',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Trải nghiệm chơi đơn trọn vẹn kể cả khi ngoại tuyến, kết hợp tính năng xã hội tinh gọn giúp tôn vinh thành quả xây quán của bạn.',
                en: 'Enjoy complete single-player fun offline, enhanced by thoughtful online features that celebrate your hard-earned restaurant.',
                ko: '오프라인 싱글 플레이의 완벽한 재미에 내 가게의 성과를 뽐내는 소셜 기능을 더했습니다.',
                th: 'สนุกกับการเล่นคนเดียวแบบออฟไลน์ได้อย่างเต็มที่ พร้อมฟีเจอร์ออนไลน์สุดพิเศษเพื่ออวดร้านที่คุณสร้างมากับมือ',
                tl: 'Kumpletong single-player kahit offline, at may online features para ipagmalaki ang pinaghirapan mong tindahan.',
              })}
            </p>
          </div>

          <div className="feature-grid">
            {socialFeatures.map((feat, idx) => (
              <article key={idx} className="paper-card feature-card">
                <div className="feature-icon-box">
                  <img src={asset(feat.icon)} alt={t(feat.title)} width={44} height={44} />
                </div>
                <div>
                  <h3>{t(feat.title)}</h3>
                  <p>{t(feat.desc)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY & DATA SECURITY TRUST BANNER */}
      <section className="section section-wood">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">
              🛡️ {t({ vi: 'Quyền riêng tư & An toàn dữ liệu', en: 'Privacy & Data Security', ko: '개인정보 보호 & 보안', th: 'ความเป็นส่วนตัวและความปลอดภัย', tl: 'Privacy at Seguridad' })}
            </div>
            <h2 className="section-title">
              {t({
                vi: 'Chơi yên tâm · Minh bạch tuyệt đối về dữ liệu',
                en: 'Play With Peace of Mind · Transparent Security',
                ko: '안심하고 즐기세요 · 투명한 데이터 보안',
                th: 'เล่นได้อย่างสบายใจ · โปร่งใสเรื่องข้อมูล 100%',
                tl: 'Maglaro nang Panatag · Ligtas ang Data Mo',
              })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Chúng tôi thiết kế game theo nguyên tắc thu thập dữ liệu tối thiểu, mã hoá đường truyền và trao toàn quyền kiểm soát tài khoản cho người chơi.',
                en: 'Built on data minimization, end-to-end encrypted transport, and full player ownership over every account and uploaded avatar.',
                ko: '최소 수집 원칙, 전송 구간 암호화, 그리고 플레이어 본인의 완벽한 계정 통제권을 최우선으로 설계했습니다.',
                th: 'ออกแบบด้วยหลักการเก็บข้อมูลน้อยที่สุด เข้ารหัสทุกการเชื่อมต่อ และให้สิทธิ์ผู้เล่นควบคุมบัญชีได้เต็มที่',
                tl: 'Dinisenyo gamit ang data minimization, encrypted connection, at buong kontrol ng manlalaro sa account.',
              })}
            </p>
          </div>

          <div className="trust-grid">
            {trustPillars.map((pillar, idx) => (
              <div key={idx} className="trust-item">
                <div className="trust-badge">{pillar.icon}</div>
                <h3>{t(pillar.title)}</h3>
                <p>{t(pillar.desc)}</p>
              </div>
            ))}
          </div>

          <div className="trust-actions">
            <Link href={localePath(lang, 'privacy')} className="btn btn-gold">
              <span>📜</span>
              <span>
                {t({
                  vi: 'Đọc Chính sách Bảo mật & An toàn dữ liệu',
                  en: 'Read Full Privacy & Security Policy',
                  ko: '개인정보처리방침 전체 보기',
                  th: 'อ่านนโยบายความเป็นส่วนตัวฉบับเต็ม',
                  tl: 'Basahin ang Buong Privacy Policy',
                })}
              </span>
            </Link>
            <Link href={localePath(lang, 'terms')} className="btn btn-paper">
              <span>⚖️</span>
              <span>{t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service', ko: '이용약관', th: 'ข้อกำหนดการใช้งาน', tl: 'Mga Tuntunin' })}</span>
            </Link>
            <Link href={localePath(lang, 'support')} className="btn btn-wood">
              <span>💬</span>
              <span>{t({ vi: 'Hỗ trợ & Xoá dữ liệu', en: 'Support & Data Deletion', ko: '지원 & 계정 삭제', th: 'ช่วยเหลือ & ลบข้อมูล', tl: 'Suporta at Pagbura' })}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREENSHOT LIGHTBOX */}
      {lightboxIdx !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(SCREENSHOTS[lightboxIdx].title)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="lightbox-inner">
            <div className="lightbox-img-wrap">
              <img
                src={asset(`/assets/screens/${screenPrefix}_${SCREENSHOTS[lightboxIdx].key}.jpg`)}
                alt={t(SCREENSHOTS[lightboxIdx].title)}
              />
            </div>
            <div className="lightbox-bar">
              <div className="lightbox-caption">
                {lightboxIdx + 1} / {SCREENSHOTS.length} · {t(SCREENSHOTS[lightboxIdx].title)}
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length)
                  }
                >
                  ← {t({ vi: 'Trước', en: 'Prev', ko: '이전', th: 'ก่อนหน้า', tl: 'Nakaraan' })}
                </button>
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % SCREENSHOTS.length)}
                >
                  {t({ vi: 'Sau', en: 'Next', ko: '다음', th: 'ถัดไป', tl: 'Susunod' })} →
                </button>
                <button type="button" className="lb-btn" onClick={() => setLightboxIdx(null)}>
                  ✕ {t({ vi: 'Đóng', en: 'Close', ko: '닫기', th: 'ปิด', tl: 'Isara' })}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
