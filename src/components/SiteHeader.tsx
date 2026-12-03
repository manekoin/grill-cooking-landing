'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from './LanguageContext';
import { asset } from '@/lib/site';

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === '/' || pathname === '';
  const isPrivacy = pathname.startsWith('/privacy');
  const isTerms = pathname.startsWith('/terms');
  const isSupport = pathname.startsWith('/support');

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="awning-strip" aria-hidden="true" />
      <header className="site-header">
        <div className="container nav-inner">
          <Link href="/" className="brand" onClick={closeMenu}>
            <img
              src={asset('/assets/art/app_icon.png')}
              alt="Quán Nướng Vỉa Hè"
              className="brand-icon"
              width={44}
              height={44}
            />
            <span className="brand-text">
              <span className="brand-name">{t({ vi: 'Quán Nướng Vỉa Hè', en: 'Sidewalk Grill' })}</span>
              <span className="brand-sub">{t({ vi: 'Game Nướng Than Phố Đêm', en: 'Night-Market BBQ Tycoon' })}</span>
            </span>
          </Link>

          <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <Link href={isHome ? '#gameplay' : '/#gameplay'} onClick={closeMenu}>
              {t({ vi: 'Gameplay', en: 'Gameplay' })}
            </Link>
            <Link href={isHome ? '#screenshots' : '/#screenshots'} onClick={closeMenu}>
              {t({ vi: 'Ảnh game', en: 'Screenshots' })}
            </Link>
            <Link href={isHome ? '#stars' : '/#stars'} onClick={closeMenu}>
              {t({ vi: 'Hạng 1★–5★', en: '1★–5★ Ranks' })}
            </Link>
            <Link href={isHome ? '#showcase' : '/#showcase'} onClick={closeMenu}>
              {t({ vi: 'Thực đơn VIP', en: 'VIP Menu' })}
            </Link>
            <Link href="/privacy" className={isPrivacy ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Bảo mật', en: 'Privacy' })}
            </Link>
            <Link href="/terms" className={isTerms ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Điều khoản', en: 'Terms' })}
            </Link>
            <Link href="/support" className={isSupport ? 'active' : undefined} onClick={closeMenu}>
              {t({ vi: 'Hỗ trợ', en: 'Support' })}
            </Link>
          </nav>

          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className="lang-btn"
                aria-pressed={lang === 'vi'}
                onClick={() => setLang('vi')}
              >
                VI
              </button>
              <button
                type="button"
                className="lang-btn"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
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
