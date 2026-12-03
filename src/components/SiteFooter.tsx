'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { LANGS, LOCALE_INFO, localePath } from '@/lib/i18n';
import { asset, GAME_META } from '@/lib/site';

export function SiteFooter() {
  const { lang, t } = useLanguage();
  const info = LOCALE_INFO[lang];
  const homeHref = localePath(lang, 'home');

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href={homeHref} className="brand" style={{ marginBottom: 14 }}>
              <img
                src={asset('/assets/art/app_icon.png')}
                alt={info.gameTitle}
                className="brand-icon"
                width={44}
                height={44}
              />
              <span className="brand-text">
                <span className="brand-name">{info.gameTitle}</span>
                <span className="brand-sub">{info.tagline}</span>
              </span>
            </Link>
            <p style={{ maxWidth: 420, fontSize: '0.92rem', color: '#d9b589' }}>
              {t({
                vi: 'Tựa game mô phỏng nấu nướng & quản lý quán nướng vỉa hè đậm chất phố đêm Việt Nam trên iOS và Android. Không quảng cáo chen ngang, bảo vệ dữ liệu người chơi minh bạch.',
                en: 'An authentic Vietnamese night-market charcoal BBQ & restaurant management game for iOS and Android. Zero intrusive ads and transparent player privacy.',
                ko: '따뜻한 야시장 감성의 숯불구이 요리 & 가게 경영 게임(iOS / Android). 강제 광고 없이 투명한 개인정보 보호를 약속합니다.',
                th: 'เกมทำอาหารปิ้งย่างเตาถ่านและบริหารร้านตลาดกลางคืนสไตล์เวียดนามบน iOS & Android ไร้โฆษณาคั่นและโปร่งใสด้านความเป็นส่วนตัว',
                tl: 'Tunay na night-market charcoal BBQ at restaurant management game para sa iOS at Android. Walang intrusive ads at ligtas ang iyong data.',
              })}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {LANGS.map((l) => (
                <Link
                  key={l}
                  href={localePath(l, 'home')}
                  className="code-chip"
                  style={{ textDecoration: 'none', opacity: l === lang ? 1 : 0.78 }}
                >
                  {LOCALE_INFO[l].nativeName}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-title">
              {t({ vi: 'Khám phá game', en: 'Explore', ko: '게임 둘러보기', th: 'สำรวจเกม', tl: 'Tuklasin' })}
            </div>
            <ul className="footer-links">
              <li><Link href={`${homeHref}#gameplay`}>{t({ vi: 'Vòng lặp ca bán 3 phút', en: '3-Minute Gameplay Loop', ko: '3분 영업 플레이 루프', th: 'เกมเพลย์กะ 3 นาที', tl: '3-Minute Gameplay Loop' })}</Link></li>
              <li><Link href={`${homeHref}#screenshots`}>{t({ vi: 'Ảnh chụp thực tế trong game', en: 'In-Game Screenshots', ko: '실제 인게임 스크린샷', th: 'ภาพหน้าจอในเกม', tl: 'Mga Screenshot sa Laro' })}</Link></li>
              <li><Link href={`${homeHref}#stars`}>{t({ vi: 'Hệ thống hạng quán 1★–5★', en: '1★–5★ Shop Star System', ko: '1★–5★ 가게 별점 시스템', th: 'ระบบระดับดาวร้าน 1★–5★', tl: '1★–5★ Shop Star System' })}</Link></li>
              <li><Link href={`${homeHref}#showcase`}>{t({ vi: 'Thực đơn VIP & Trang trí', en: 'VIP Menu & Decor', ko: 'VIP 메뉴 & 인테리어', th: 'เมนู VIP และของตกแต่ง', tl: 'VIP Menu at Decor' })}</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-title">
              {t({ vi: 'Pháp lý & Hỗ trợ', en: 'Legal & Support', ko: '법적 고지 & 지원', th: 'กฎหมายและช่วยเหลือ', tl: 'Legal at Suporta' })}
            </div>
            <ul className="footer-links">
              <li><Link href={localePath(lang, 'privacy')}>{t({ vi: 'Chính sách Bảo mật & An toàn dữ liệu', en: 'Privacy Policy & Data Security', ko: '개인정보처리방침 및 보안', th: 'นโยบายความเป็นส่วนตัว', tl: 'Patakaran sa Privacy' })}</Link></li>
              <li><Link href={localePath(lang, 'terms')}>{t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service', ko: '이용약관', th: 'ข้อกำหนดการใช้งาน', tl: 'Mga Tuntunin ng Serbisyo' })}</Link></li>
              <li><Link href={localePath(lang, 'support')}>{t({ vi: 'Hỗ trợ & Xoá tài khoản / Dữ liệu', en: 'Support & Account Deletion', ko: '고객 지원 & 계정 삭제', th: 'ช่วยเหลือและลบบัญชี', tl: 'Suporta at Pagbura ng Account' })}</Link></li>
              <li><a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {GAME_META.developer} · {info.gameTitle}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <span className="code-chip">{GAME_META.bundleId}</span>
            <span className="code-chip">iOS · Android · 5 Languages</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
