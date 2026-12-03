'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { DECOR_ITEMS, MENU_ITEMS, SCREENSHOTS, STAR_TIERS } from '@/lib/gameData';
import { asset } from '@/lib/site';

export function LandingClient() {
  const { lang, t } = useLanguage();
  const [heroScreen, setHeroScreen] = useState<'bep' | 'quan' | 'menu' | 'shop'>('bep');
  const [activeStar, setActiveStar] = useState<number>(5);
  const [showcaseTab, setShowcaseTab] = useState<'menu' | 'decor'>('menu');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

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

  const heroTabs: { key: 'bep' | 'quan' | 'menu' | 'shop'; vi: string; en: string }[] = [
    { key: 'bep', vi: 'Bếp than hồng', en: 'Charcoal Grill' },
    { key: 'quan', vi: 'Sảnh quán đêm', en: 'Night Sidewalk' },
    { key: 'menu', vi: 'Tự chế món', en: 'Custom Menu' },
    { key: 'shop', vi: 'Chợ & Nâng cấp', en: 'Market & Gear' },
  ];

  const loopSteps = [
    {
      num: '01',
      art: '/assets/art/ba_chi_heo.png',
      title: { vi: 'Tự chế món & Chốt giá', en: 'Craft Recipes & Price' },
      desc: {
        vi: 'Phối thịt, hải sản, sốt ướp, sốt chấm & rau thơm thành công thức riêng. Đặt giá bán hợp lý để giữ dòng khách hay tối ưu lợi nhuận.',
        en: 'Mix meats, seafood, marinades, dips & herbs into signature plates. Balance fair prices for rush volume or gourmet margins.',
      },
      tag: { vi: 'Tối đa 8 món đang bán', en: 'Up to 8 active dishes' },
    },
    {
      num: '02',
      art: '/assets/art/suon_cuu.png',
      title: { vi: 'Ướp nhanh 4 khay inox', en: '4 Stainless Prep Trays' },
      desc: {
        vi: 'Nâng cấp mở rộng lên 4 khay ướp (2×2). Đạt 3★–4★ mở khoá Bộ ướp nhanh mua bằng Xu giúp thao tác mượt mà trong giờ cao điểm.',
        en: 'Upgrade up to 4 prep trays (2×2 grid). Reach 3★–4★ to unlock Coin-only Quick Marinators for smooth rush-hour prep.',
      },
      tag: { vi: 'Mua bằng Xu · Không Pay-to-Win', en: 'Coin-unlocked · Fair Play' },
    },
    {
      num: '03',
      art: '/assets/art/vi_than.png',
      title: { vi: 'Nướng than hồng 3 phút', en: '3-Min Charcoal Rush' },
      desc: {
        vi: 'Mỗi ca bán 17:00–23:00 kéo dài trọn 3 phút sôi động. Vòng xanh đang chín, vòng vàng gắp ra ngay — chậm tay sang đỏ là cháy mất vốn!',
        en: 'Each 17:00–23:00 shift lasts 3 intense minutes. Green is cooking, golden is peak perfection — red burns your profit!',
      },
      tag: { vi: 'Ca bán 180 giây gay cấn', en: '180s Action-Packed Shifts' },
    },
    {
      num: '04',
      art: '/assets/art/coin.png',
      title: { vi: 'Chốt sổ & Thăng sao quán', en: 'Ledger & 5★ Climb' },
      desc: {
        vi: 'Tổng kết doanh thu, tiền bo, vốn nhập và số sao ngày. Tích luỹ uy tín để leo từ xe nướng 1★ lên quán 5★ huyền thoại phố đêm.',
        en: 'Track revenue, tips, ingredient costs, and daily star points to rise from a 1★ sidewalk cart to a 5★ night-market legend.',
      },
      tag: { vi: 'Lộ trình 1★ → 5★ chiều sâu', en: 'Deep 1★ → 5★ Progression' },
    },
  ];

  const socialFeatures = [
    {
      icon: '/assets/art/app_trophy.png',
      title: { vi: 'Bảng Xếp Hạng Doanh Thu & Kim Cương', en: 'Revenue & Gems Leaderboards' },
      desc: {
        vi: 'Cạnh tranh công bằng theo tổng doanh thu quy đổi (Xu + Kim cương) cùng top chủ quán trên toàn hệ thống, cập nhật theo thời gian thực.',
        en: 'Compete fairly across combined Revenue & Gems rankings with grill masters worldwide, updated cleanly in real time.',
      },
    },
    {
      icon: '/assets/art/den_long.png',
      title: { vi: 'Ghé Thăm Quán Nhà Top', en: 'Visit Top Chefs’ Shops' },
      desc: {
        vi: 'Chạm trực tiếp vào người chơi trên Bảng Xếp Hạng để ghé thăm không gian quán, xem huy hiệu sao, trang trí đèn lồng và thực đơn nổi bật.',
        en: 'Tap any chef on the leaderboard to step inside their decorated night-market shop, inspect their star badge, and admire their menu.',
      },
    },
    {
      icon: '/assets/art/star_badge_5.png',
      title: { vi: 'Ảnh Đại Diện Tự Cắt Lưu Trên Cloudflare R2', en: 'Custom Cropped Avatar via Cloudflare R2' },
      desc: {
        vi: 'Chọn ảnh từ thư viện máy qua bộ chọn hệ thống, tự kéo và phóng to chọn vùng cắt vuông 256×256 sắc nét để hiển thị nổi bật trên Bảng Xếp Hạng.',
        en: 'Pick a photo with the native OS picker, pan and zoom to frame your exact 256×256 square crop, and shine on global rankings via R2 CDN.',
      },
    },
    {
      icon: '/assets/art/u2B50.png',
      title: { vi: 'Lưu Offline Trước · Đồng Bộ Đám Mây Đa Nền Tảng', en: 'Offline-First Play & Cross-Device Cloud Sync' },
      desc: {
        vi: 'Chơi mượt không cần mạng khi đi đường, tự động đồng bộ an toàn khi liên kết Apple, Google hoặc Game Center. Xoá tài khoản 1 chạm trong Cài đặt.',
        en: 'Play smoothly offline anywhere and sync securely with Sign in with Apple, Google, or Game Center — with 1-tap Account Deletion inside Settings.',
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
                })}
              </span>
            </div>

            <h1 className="sr-only">
              {t({
                vi: 'Quán Nướng Vỉa Hè — Game Nấu Nướng & Quản Lý Quán BBQ Đêm Việt Nam',
                en: 'Sidewalk Grill — Vietnamese Night-Market BBQ Cooking & Management Game',
              })}
            </h1>

            <img
              src={asset(lang === 'en' ? '/assets/art/game_logo_en.png' : '/assets/art/game_logo_vi.png')}
              alt={t({ vi: 'Logo Quán Nướng Vỉa Hè', en: 'Sidewalk Grill Logo' })}
              className="hero-logo"
              width={390}
              height={160}
            />

            <p className="hero-tagline">
              {lang === 'en' ? (
                <>
                  Start with a humble <strong>120k</strong> street grill, craft custom charcoal recipes,
                  juggle <strong>3-minute evening rushes</strong> across 4 marinate trays, and climb from{' '}
                  <strong>1★ to 5★</strong> night-market legend.
                </>
              ) : (
                <>
                  Khởi nghiệp từ xe nướng nhỏ với <strong>120k vốn</strong>, tự chế món và định giá,
                  cháy hết mình trong <strong>ca bán 3 phút</strong> trên 4 khay ướp và leo từ{' '}
                  <strong>1★ lên 5★</strong> huyền thoại phố đêm!
                </>
              )}
            </p>

            <div className="hero-cta-row">
              <a href="#screenshots" className="btn btn-ember">
                <span>🍖</span>
                <span>{t({ vi: 'Xem ảnh thực tế trong game', en: 'Explore In-Game Screens' })}</span>
              </a>
              <Link href="/privacy" className="btn btn-paper">
                <span>🛡️</span>
                <span>{t({ vi: 'Chính sách Bảo mật', en: 'Privacy & Security' })}</span>
              </Link>
            </div>

            <div className="store-chips">
              <div className="store-chip">
                <span className="dot-live" />
                <span>iOS · App Store ({t({ vi: 'Sắp ra mắt', en: 'Coming Soon' })})</span>
              </div>
              <div className="store-chip">
                <span className="dot-live" />
                <span>Android · Google Play ({t({ vi: 'Sắp ra mắt', en: 'Coming Soon' })})</span>
              </div>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-val">3:00</div>
                <div className="hero-stat-lbl">{t({ vi: 'Ca bán sôi động', en: 'Rush Shift' })}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">1★ → 5★</div>
                <div className="hero-stat-lbl">{t({ vi: 'Thăng hạng quán', en: 'Shop Tiers' })}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val">0 Ads</div>
                <div className="hero-stat-lbl">{t({ vi: 'Không quảng cáo', en: 'Zero Ad SDKs' })}</div>
              </div>
            </div>
          </div>

          <div className="hero-device-wrap">
            <div className="device-frame">
              <button
                type="button"
                className="device-screen"
                aria-label={t({ vi: 'Phóng to ảnh chụp màn hình game', en: 'Zoom in-game screenshot' })}
                onClick={() => openLightboxByKey(heroScreen)}
              >
                <img
                  src={asset(`/assets/screens/${lang}_${heroScreen}.jpg`)}
                  alt={t({ vi: 'Ảnh màn hình thực tế Quán Nướng Vỉa Hè', en: 'Sidewalk Grill real in-game screenshot' })}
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
                  {lang === 'en' ? tab.en : tab.vi}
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
            <div className="section-kicker">🔥 {t({ vi: 'Lối chơi cốt lõi', en: 'Core Gameplay Loop' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Đầu game gian khổ · Lên tay cực cuốn', en: 'Gritty Start · Addictive Charcoal Mastery' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Không kiếm tiền quá dễ dãi — mỗi đồng vốn 120k đầu tiên đều quý giá. Biết chế món khéo, canh lửa chuẩn và đầu tư nâng cấp đúng lúc mới bứt phá được lên 5★.',
                en: 'Success is earned, not handed out — every coin of your 120k starter cash matters. Craft smart menus, master grill timing, and upgrade wisely to reach 5★.',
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
            <div className="section-kicker">📸 {t({ vi: 'Ảnh chụp thực tế', en: 'Real In-Game Captures' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Trải nghiệm trực quan từng góc bếp vỉa hè', en: 'Step Inside the Sidewalk Grill' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Chạm vào bất kỳ màn hình nào để phóng to 16:9 sắc nét. Đổi ngôn ngữ VI / EN trên thanh menu để xem giao diện đa ngôn ngữ trực tiếp trong game!',
                en: 'Click any screenshot to inspect full 16:9 detail. Switch VI / EN in the header to preview localized in-game UI live!',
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
                    src={asset(`/assets/screens/${lang}_${shot.key}.jpg`)}
                    alt={t(shot.title)}
                    loading="lazy"
                    width={720}
                    height={405}
                  />
                  <span className="shot-zoom-pill">🔍 {t({ vi: 'Phóng to', en: 'Zoom' })}</span>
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
            <div className="section-kicker">⭐ {t({ vi: 'Hệ thống hạng sao quán', en: '1★ – 5★ Shop Star System' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Hành trình chinh phục 5 huy hiệu danh giá', en: 'Earn All 5 Prestigious Shop Badges' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Hạng sao quán được đánh giá theo nhiều tiêu chí thực chất: điểm sao tích luỹ mỗi ca, độ đa dạng thực đơn và độ chuyên nghiệp khi phục vụ. Giai đoạn 3★ → 5★ là thử thách đỉnh cao nhất!',
                en: 'Your shop star tier evaluates daily shift star points, menu diversity, and service mastery. Climbing from 3★ to 5★ is the ultimate late-game challenge!',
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
            <div className="section-kicker">🥩 {t({ vi: 'Bộ sưu tập ẩm thực & trang trí', en: 'Gourmet Menu & Night Decor' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Từ ba chỉ bình dân tới Wagyu & Đèn lồng phố đêm', en: 'From Street Pork Belly to A5 Wagyu & Lanterns' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Mở khoá hàng chục nguyên liệu nướng, đồ uống giải nhiệt và vật phẩm trang trí quán vẽ tay đồng bộ theo tông màu gỗ – than hồng ấm cúng.',
                en: 'Unlock dozens of hand-crafted grilled delicacies, chilled drinks, and lantern-lit shop decor designed in our warm wood-and-ember art style.',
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
              🍖 {t({ vi: 'Thực đơn Đặc sản & VIP', en: 'Signature & VIP Dishes' })}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'decor'}
              className={`showcase-tab${showcaseTab === 'decor' ? ' active' : ''}`}
              onClick={() => setShowcaseTab('decor')}
            >
              🏮 {t({ vi: 'Trang trí & Thiết bị quán', en: 'Shop Decor & Gear' })}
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

      {/* ONLINE FEATURES: LEADERBOARD, VISIT SHOP, R2 AVATAR, CLOUD SAVE */}
      <section className="section section-kraft">
        <div className="container">
          <div className="section-head">
            <div className="section-kicker">🏆 {t({ vi: 'Cộng đồng & Đám mây', en: 'Social & Cloud Features' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Đua Top · Thăm Quán · Đổi Ảnh Đại Diện Cực Chất', en: 'Rank Up · Visit Rival Shops · Custom Avatars' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Trải nghiệm chơi đơn trọn vẹn kể cả khi ngoại tuyến, kết hợp tính năng xã hội tinh gọn giúp tôn vinh thành quả xây quán của bạn.',
                en: 'Enjoy complete single-player fun offline, enhanced by thoughtful online features that celebrate your hard-earned restaurant.',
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
            <div className="section-kicker">🛡️ {t({ vi: 'Quyền riêng tư & An toàn dữ liệu', en: 'Privacy & Data Security' })}</div>
            <h2 className="section-title">
              {t({ vi: 'Chơi yên tâm · Minh bạch tuyệt đối về dữ liệu', en: 'Play With Peace of Mind · Transparent Security' })}
            </h2>
            <p className="section-desc">
              {t({
                vi: 'Chúng tôi thiết kế Quán Nướng Vỉa Hè theo nguyên tắc thu thập dữ liệu tối thiểu, mã hoá đường truyền và trao toàn quyền kiểm soát tài khoản cho người chơi.',
                en: 'Built on data minimization, end-to-end encrypted transport, and full player ownership over every account and uploaded avatar.',
              })}
            </p>
          </div>

          <div className="trust-grid">
            <div className="trust-item">
              <div className="trust-badge">✓</div>
              <h3>{t({ vi: 'Không Quảng Cáo & Không Bán Dữ Liệu', en: 'Zero Ad Networks & No Data Selling' })}</h3>
              <p>
                {t({
                  vi: 'Không tích hợp Facebook SDK, không mạng quảng cáo theo dõi chéo ứng dụng (IDFA) và không bao giờ bán thông tin người chơi.',
                  en: 'No Facebook SDK, no cross-app ad tracking (IDFA), and we never sell or rent your personal information.',
                })}
              </p>
            </div>
            <div className="trust-item">
              <div className="trust-badge">🔒</div>
              <h3>{t({ vi: 'Mã Hoá TLS 1.3 & Xác Thực JWKS', en: 'TLS 1.3 & Cryptographic JWKS Auth' })}</h3>
              <p>
                {t({
                  vi: 'Mọi lưu trữ đám mây và đăng nhập Apple / Google / Game Center đều đi qua HTTPS TLS 1.3 và kiểm chứng chữ ký số chính hãng.',
                  en: 'All cloud saves and Apple / Google / Game Center sign-ins use HTTPS TLS 1.3 with official server-side JWKS verification.',
                })}
              </p>
            </div>
            <div className="trust-item">
              <div className="trust-badge">🖼️</div>
              <h3>{t({ vi: 'Ảnh Đại Diện Chọn Tay & Xoá EXIF', en: 'User-Picked Avatar & EXIF Stripped' })}</h3>
              <p>
                {t({
                  vi: 'Chỉ nhận duy nhất bức ảnh bạn chọn qua bộ chọn hệ thống (PHPicker / Android Photo Picker), tự cắt 256×256 PNG và loại bỏ hoàn toàn metadata vị trí.',
                  en: 'Only accesses the single photo you choose via native OS picker, re-encodes to a clean 256×256 PNG with EXIF/GPS stripped on Cloudflare R2.',
                })}
              </p>
            </div>
            <div className="trust-item">
              <div className="trust-badge">🗑️</div>
              <h3>{t({ vi: 'Xoá Tài Khoản 1 Chạm Trong Game', en: '1-Tap In-App Account Deletion' })}</h3>
              <p>
                {t({
                  vi: 'Xoá ngay toàn bộ bản lưu đám mây, điểm xếp hạng và ảnh đại diện trên R2 trực tiếp trong Cài đặt của game hoặc qua email hỗ trợ.',
                  en: 'Instantly purge your cloud save, leaderboard entry, and R2 avatar right inside in-game Settings or via support email.',
                })}
              </p>
            </div>
          </div>

          <div className="trust-actions">
            <Link href="/privacy" className="btn btn-gold">
              <span>📜</span>
              <span>{t({ vi: 'Đọc Chính sách Bảo mật & An toàn dữ liệu', en: 'Read Full Privacy & Security Policy' })}</span>
            </Link>
            <Link href="/terms" className="btn btn-paper">
              <span>⚖️</span>
              <span>{t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service' })}</span>
            </Link>
            <Link href="/support" className="btn btn-wood">
              <span>💬</span>
              <span>{t({ vi: 'Hỗ trợ & Xoá dữ liệu', en: 'Support & Data Deletion' })}</span>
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
                src={asset(`/assets/screens/${lang}_${SCREENSHOTS[lightboxIdx].key}.jpg`)}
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
                  ← {t({ vi: 'Trước', en: 'Prev' })}
                </button>
                <button
                  type="button"
                  className="lb-btn"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % SCREENSHOTS.length)}
                >
                  {t({ vi: 'Sau', en: 'Next' })} →
                </button>
                <button type="button" className="lb-btn" onClick={() => setLightboxIdx(null)}>
                  ✕ {t({ vi: 'Đóng', en: 'Close' })}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
