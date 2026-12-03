'use client';

import React from 'react';
import Link from 'next/link';
import { type Lang, LOCALE_INFO, localePath, type LocalizedText } from '@/lib/i18n';
import { PRIVACY_COPY, PRIVACY_TABLE } from '@/lib/legalData';
import { GAME_META } from '@/lib/site';

export function PrivacyClient({ lang }: { lang: Lang }) {
  const c = PRIVACY_COPY[lang];
  const info = LOCALE_INFO[lang];
  const t = (text: LocalizedText) => text[lang] || text.en || text.vi;

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            🛡️ {c.kicker}
          </div>
          <h1>{c.h1}</h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>{c.lead}</p>
          <div className="legal-meta">
            <span>
              <strong>{t({ vi: 'Ứng dụng:', en: 'Application:', ko: '앱 이름:', th: 'แอปพลิเคชัน:', tl: 'Aplikasyon:' })}</strong>{' '}
              {info.gameTitle} ({GAME_META.nameEn})
            </span>
            <span>
              <strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code>
            </span>
            <span>
              <strong>{t({ vi: 'Hiệu lực:', en: 'Effective Date:', ko: '시행일:', th: 'วันที่มีผล:', tl: 'Petsa ng Bisa:' })}</strong>{' '}
              {info.effectiveDate}
            </span>
            <span>
              <strong>{t({ vi: 'Nhà phát triển:', en: 'Developer:', ko: '개발자:', th: 'ผู้พัฒนา:', tl: 'Developer:' })}</strong>{' '}
              {GAME_META.developer}
            </span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Table of contents">
          <div className="legal-toc-title">{c.tocTitle}</div>
          <ul>
            {c.toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href={localePath(lang, 'terms')} className="btn btn-paper btn-sm">
              ⚖️ {t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service', ko: '이용약관', th: 'ข้อกำหนดการใช้งาน', tl: 'Mga Tuntunin' })}
            </Link>
            <Link href={localePath(lang, 'support')} className="btn btn-ember btn-sm">
              🗑️ {t({ vi: 'Hướng dẫn Xoá tài khoản', en: 'Account Deletion Guide', ko: '계정 삭제 안내', th: 'วิธีลบบัญชี', tl: 'Pagbura ng Account' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          <section id="overview" className="legal-card">
            <h2>{c.sec1Title}</h2>
            <p>{c.sec1P1}</p>
            <p>{c.sec1P2}</p>
            <div className="callout">{c.coreCallout}</div>
          </section>

          <section id="data-collected" className="legal-card">
            <h2>{c.sec2Title}</h2>
            <p>{c.sec2Intro}</p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{c.thCat}</th>
                    <th>{c.thDet}</th>
                    <th>{c.thPurp}</th>
                    <th>{c.thReq}</th>
                  </tr>
                </thead>
                <tbody>
                  {PRIVACY_TABLE.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{t(row.category)}</strong></td>
                      <td>{t(row.details)}</td>
                      <td>{t(row.purpose)}</td>
                      <td>
                        <span className={row.statusType === 'yes' ? 'pill-yes' : 'pill-opt'}>
                          {t(row.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="not-collected" className="legal-card">
            <h2>{c.sec3Title}</h2>
            <ul>
              {c.sec3Items.map((item, idx) => (
                <li key={idx}>
                  <span className="pill-no">NO</span> <strong>{item.bold}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>

          <section id="avatar-r2" className="legal-card">
            <h2>{c.sec4Title}</h2>
            <p>{c.sec4Intro}</p>
            <ul>
              {c.sec4Bullets.map((b, idx) => (
                <li key={idx}>
                  <strong>{b.bold}</strong> {b.text}
                </li>
              ))}
            </ul>
          </section>

          <section id="security" className="legal-card">
            <h2>{c.sec5Title}</h2>
            <ul>
              {c.sec5Bullets.map((b, idx) => (
                <li key={idx}>
                  <strong>{b.bold}</strong> {b.text}
                </li>
              ))}
            </ul>
          </section>

          <section id="subprocessors" className="legal-card">
            <h2>{c.sec6Title}</h2>
            <p>{c.sec6Intro}</p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{c.thProv}</th>
                    <th>{c.thRole}</th>
                    <th>{c.thPolicy}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.providers.map((p, idx) => (
                    <tr key={idx}>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.role}</td>
                      <td>
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          {p.label}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="retention-rights" className="legal-card">
            <h2>{c.sec7Title}</h2>
            <p>{c.sec7Intro}</p>
            <h3>{c.sec7Sub}</h3>
            <ol>
              {c.sec7Steps.map((s, idx) => (
                <li key={idx}>
                  <strong>{s.bold}</strong> {s.text}
                </li>
              ))}
            </ol>
            <div className="callout callout-warn">{c.sec7Warn}</div>
          </section>

          <section id="children" className="legal-card">
            <h2>{c.sec8Title}</h2>
            <p>{c.sec8Text}</p>
          </section>

          <section id="contact" className="legal-card">
            <h2>{c.sec9Title}</h2>
            <p>{c.sec9Text}</p>
            <ul>
              <li>
                <strong>{t({ vi: 'Nhà phát triển / Chủ thể dữ liệu:', en: 'Developer / Data Controller:', ko: '개발자 / 개인정보 책임자:', th: 'ผู้พัฒนา / ผู้ควบคุมข้อมูล:', tl: 'Developer / Data Controller:' })}</strong>{' '}
                {GAME_META.developer}
              </li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a>
              </li>
              <li>
                <strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
