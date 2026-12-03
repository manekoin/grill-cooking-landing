'use client';

import React from 'react';
import Link from 'next/link';
import { type Lang, LOCALE_INFO, localePath, type LocalizedText } from '@/lib/i18n';
import { TERMS_SECTIONS } from '@/lib/legalData';
import { GAME_META } from '@/lib/site';

export function TermsClient({ lang }: { lang: Lang }) {
  const info = LOCALE_INFO[lang];
  const t = (text: LocalizedText) => text[lang] || text.en || text.vi;

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            ⚖️ {t({ vi: 'Điều khoản pháp lý chính thức', en: 'Official Legal Terms', ko: '공식 이용약관', th: 'ข้อกำหนดทางกฎหมายอย่างเป็นทางการ', tl: 'Opisyal na Legal Terms' })}
          </div>
          <h1>
            {t({
              vi: 'Điều Khoản Sử Dụng (Terms of Service)',
              en: 'Terms of Service',
              ko: '이용약관 (Terms of Service)',
              th: 'ข้อกำหนดการใช้งาน (Terms of Service)',
              tl: 'Mga Tuntunin ng Serbisyo (Terms of Service)',
            })}
          </h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>
            {t({
              vi: 'Các quy định về quyền sử dụng, chơi công bằng, giao dịch trong ứng dụng và chuẩn mực cộng đồng khi trải nghiệm Quán Nướng Vỉa Hè.',
              en: 'Rules governing gameplay license, fair play, in-app purchases, and community standards when playing Sidewalk Grill.',
              ko: '길거리 꼬치구이 이용 시 공정한 플레이, 인앱 결제 및 커뮤니티 가이드라인에 관한 공식 규정입니다.',
              th: 'กติกาการเล่นอย่างยุติธรรม การซื้อในแอป และมาตรฐานชุมชนสำหรับผู้เล่นเกม ปิ้งย่างริมทาง',
              tl: 'Mga alituntunin para sa patas na paglalaro, in-app purchases, at pamantayan ng komunidad sa Ihawan sa Kanto.',
            })}
          </p>
          <div className="legal-meta">
            <span><strong>{t({ vi: 'Ứng dụng:', en: 'Application:', ko: '앱:', th: 'แอป:', tl: 'App:' })}</strong> {info.gameTitle}</span>
            <span><strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code></span>
            <span><strong>{t({ vi: 'Hiệu lực:', en: 'Effective Date:', ko: '시행일:', th: 'วันที่มีผล:', tl: 'Petsa ng Bisa:' })}</strong> {info.effectiveDate}</span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Terms table of contents">
          <div className="legal-toc-title">{t({ vi: 'Mục lục', en: 'Contents', ko: '목차', th: 'สารบัญ', tl: 'Nilalaman' })}</div>
          <ul>
            {TERMS_SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`}>{t(sec.title)}</a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href={localePath(lang, 'privacy')} className="btn btn-paper btn-sm">
              🛡️ {t({ vi: 'Chính sách Bảo mật', en: 'Privacy Policy', ko: '개인정보처리방침', th: 'นโยบายความเป็นส่วนตัว', tl: 'Privacy Policy' })}
            </Link>
            <Link href={localePath(lang, 'support')} className="btn btn-ember btn-sm">
              💬 {t({ vi: 'Trang Hỗ trợ', en: 'Support & FAQ', ko: '고객 지원 & FAQ', th: 'ช่วยเหลือ & FAQ', tl: 'Suporta at FAQ' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          {TERMS_SECTIONS.map((sec) => (
            <section key={sec.id} id={sec.id} className="legal-card">
              <h2>{t(sec.title)}</h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b, idx) => (
                    <li key={idx}>{t(b)}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
