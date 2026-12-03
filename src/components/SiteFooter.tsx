'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { asset, GAME_META } from '@/lib/site';

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand" style={{ marginBottom: 14 }}>
              <img
                src={asset('/assets/art/app_icon.png')}
                alt="Quán Nướng Vỉa Hè"
                className="brand-icon"
                width={44}
                height={44}
              />
              <span className="brand-text">
                <span className="brand-name">{t({ vi: 'Quán Nướng Vỉa Hè', en: 'Sidewalk Grill' })}</span>
                <span className="brand-sub">{t({ vi: 'Tự chế món · Ướp · Nướng than hồng', en: 'Craft · Marinate · Grill Over Coals' })}</span>
              </span>
            </Link>
            <p style={{ maxWidth: 420, fontSize: '0.92rem', color: '#d9b589' }}>
              {t({
                vi: 'Tựa game mô phỏng nấu nướng & quản lý quán nướng vỉa hè đậm chất phố đêm Việt Nam trên iOS và Android. Không quảng cáo chen ngang, bảo vệ dữ liệu người chơi minh bạch.',
                en: 'An authentic Vietnamese night-market charcoal BBQ & restaurant management game for iOS and Android. Zero intrusive ads and transparent player privacy.',
              })}
            </p>
          </div>

          <div>
            <div className="footer-title">{t({ vi: 'Khám phá game', en: 'Explore' })}</div>
            <ul className="footer-links">
              <li><Link href="/#gameplay">{t({ vi: 'Vòng lặp ca bán 3 phút', en: '3-Minute Gameplay Loop' })}</Link></li>
              <li><Link href="/#screenshots">{t({ vi: 'Ảnh chụp thực tế trong game', en: 'In-Game Screenshots' })}</Link></li>
              <li><Link href="/#stars">{t({ vi: 'Hệ thống hạng quán 1★–5★', en: '1★–5★ Shop Star System' })}</Link></li>
              <li><Link href="/#showcase">{t({ vi: 'Thực đơn VIP & Trang trí', en: 'VIP Menu & Decor' })}</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-title">{t({ vi: 'Pháp lý & Hỗ trợ', en: 'Legal & Support' })}</div>
            <ul className="footer-links">
              <li><Link href="/privacy">{t({ vi: 'Chính sách Bảo mật & An toàn dữ liệu', en: 'Privacy Policy & Data Security' })}</Link></li>
              <li><Link href="/terms">{t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service' })}</Link></li>
              <li><Link href="/support">{t({ vi: 'Hỗ trợ & Xoá tài khoản / Dữ liệu', en: 'Support & Account Deletion' })}</Link></li>
              <li>
                <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {GAME_META.developer} ·{' '}
            {t({ vi: 'Quán Nướng Vỉa Hè', en: 'Sidewalk Grill' })}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <span className="code-chip">{GAME_META.bundleId}</span>
            <span className="code-chip">iOS · Android</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
