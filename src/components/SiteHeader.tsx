'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageContext';
import { LANGS, LOCALE_INFO, localePath } from '@/lib/i18n';
import { asset } from '@/lib/site';

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  const isPrivacy = pathname.includes('/privacy');
  const isTerms = pathname.includes('/terms');
  const isSupport = pathname.includes('/support');
  const isHome = !isPrivacy && !isTerms && !isSupport;

  const homeHref = localePath(lang, 'home');
  const closeMenu = () => setMenuOpen(false);
  const info = LOCALE_INFO[lang];

  return (
    <>
      <div className="awning-strip" aria-hidden="true" />
      <header className="site-header">
        <div className="container nav-inner">
          <Link href={homeHref} className="brand" onClick={closeMenu}>
            <img
              src={asset('/assets/art/app_icon.png')}
              alt={info.gameTitle}
              className="brand-icon"
              width={44}
              height={44}
            />
            <span className="brand-text">
              <span className="brand-name">{info.gameTitle}</span>
              <span className="brand-sub">
                {t({
                  vi: 'Game Nướng Than Phố Đêm',
                  en: 'Night-Market BBQ Tycoon',
                  ko: '야시장 숯불구이 경영',
                  th: 'เกมปิ้งย่างตลาดกลางคืน',
                  tl: 'Night-Market BBQ Tycoon',
                })}
              </span>
            </span>
          </Link>

          <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <Link href={isHome ? '#gameplay' : `${homeHref}#gameplay`} onClick={closeMenu}>
              {t({ vi: 'Gameplay', en: 'Gameplay', ko: '게임플레이', th: 'วิธีเล่น', tl: 'Gameplay' })}
            </Link>
            <Link href={isHome ? '#screenshots' : `${homeHref}#screenshots`} onClick={closeMenu}>
              {t({ vi: 'Ảnh game', en: 'Screenshots', ko: '스크린샷', th: 'ภาพเกม', tl: 'Screenshots' })}
            </Link>
            <Link href={isHome ? '#stars' : `${homeHref}#stars`} onClick={closeMenu}>
              {t({ vi: '1★–5★', en: '1★–5★', ko: '1★–5★', th: '1★–5★', tl: '1★–5★' })}
            </Link>
            <Link href={isHome ? '#showcase' : `${homeHref}#showcase`} onClick={closeMenu}>
              {t({ vi: 'Menu VIP', en: 'VIP Menu', ko: 'VIP 메뉴', th: 'เมนู VIP', tl: 'VIP Menu' })}
            </Link>
            <Link href={localePath(lang, 'privacy')} className={isPrivacy ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Bảo mật', en: 'Privacy', ko: '개인정보', th: 'ความเป็นส่วนตัว', tl: 'Privacy' })}
            </Link>
            <Link href={localePath(lang, 'terms')} className={isTerms ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Điều khoản', en: 'Terms', ko: '약관', th: 'ข้อกำหนด', tl: 'Terms' })}
            </Link>
            <Link href={localePath(lang, 'support')} className={isSupport ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Hỗ trợ', en: 'Support', ko: '지원', th: 'ช่วยเหลือ', tl: 'Support' })}
            </Link>
          </nav>

          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language switcher">
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === code}
                  title={LOCALE_INFO[code].nativeName}
                  onClick={() => setLang(code)}
                >
                  {LOCALE_INFO[code].shortLabel}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="menu-btn"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
