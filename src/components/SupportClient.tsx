'use client';

import React from 'react';
import Link from 'next/link';
import { type Lang, LOCALE_INFO, localePath, type LocalizedText } from '@/lib/i18n';
import { SUPPORT_FAQS } from '@/lib/legalData';
import { GAME_META } from '@/lib/site';

export function SupportClient({ lang }: { lang: Lang }) {
  const info = LOCALE_INFO[lang];
  const t = (text: LocalizedText) => text[lang] || text.en || text.vi;

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            💬 {t({ vi: 'Trung tâm Hỗ trợ & Xoá dữ liệu', en: 'Player Support & Data Deletion', ko: '고객 지원 & 계정 삭제 센터', th: 'ศูนย์ช่วยเหลือและลบบัญชี', tl: 'Suporta at Pagbura ng Account' })}
          </div>
          <h1>
            {t({
              vi: 'Hỗ Trợ Người Chơi & Hướng Dẫn Xoá Tài Khoản',
              en: 'Player Support, FAQ & Account Deletion',
              ko: '고객 지원, 자주 묻는 질문 및 계정 삭제 안내',
              th: 'ศูนย์ช่วยเหลือ คำถามที่พบบ่อย และการลบบัญชี',
              tl: 'Suporta sa Manlalaro, FAQ at Pagbura ng Account',
            })}
          </h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>
            {t({
              vi: 'Gặp sự cố đồng bộ đám mây, khôi phục giao dịch hay muốn yêu cầu xoá tài khoản & dữ liệu cá nhân? Liên hệ trực tiếp nhà phát triển.',
              en: 'Need help with cloud sync, restoring purchases, reporting a bug, or deleting your account and personal data? Reach the developer directly.',
              ko: '클라우드 동기화, 구매 복원, 버그 제보 또는 계정·데이터 삭제가 필요하시면 개발자에게 직접 문의해 주세요.',
              th: 'ต้องการความช่วยเหลือด้านซิงค์คลาวด์ กู้คืนการซื้อ แจ้งบั๊ก หรือขอลบบัญชีและข้อมูลส่วนตัว? ติดต่อผู้พัฒนาได้โดยตรง',
              tl: 'Kailangan ng tulong sa cloud sync, Restore Purchases, bug report, o pagbura ng account? Direktang makipag-ugnayan sa developer.',
            })}
          </p>
          <div className="legal-meta">
            <span><strong>Email:</strong> <a href={`mailto:${GAME_META.email}`} style={{ color: '#f5c14a' }}>{GAME_META.email}</a></span>
            <span><strong>{t({ vi: 'Phản hồi:', en: 'Response:', ko: '응답 시간:', th: 'เวลาตอบกลับ:', tl: 'Tugon:' })}</strong> {t({ vi: 'Trong 24–48 giờ', en: 'Within 24–48h', ko: '24~48시간 이내', th: 'ภายใน 24–48 ชม.', tl: 'Sa loob ng 24–48 oras' })}</span>
            <span><strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code></span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Support quick links">
          <div className="legal-toc-title">{t({ vi: 'Hỗ trợ nhanh', en: 'Quick Actions', ko: '빠른 메뉴', th: 'เมนูด่วน', tl: 'Mabilisang Aksyon' })}</div>
          <ul>
            <li><a href="#delete-data">{t({ vi: 'Xoá tài khoản & Dữ liệu', en: 'Delete Account & Data', ko: '계정 및 데이터 삭제', th: 'ลบบัญชีและข้อมูล', tl: 'Burahin ang Account' })}</a></li>
            <li><a href="#faq">{t({ vi: 'Câu hỏi thường gặp (FAQ)', en: 'Frequently Asked Questions', ko: '자주 묻는 질문 (FAQ)', th: 'คำถามที่พบบ่อย (FAQ)', tl: 'FAQ' })}</a></li>
            <li><a href="#direct-contact">{t({ vi: 'Liên hệ trực tiếp', en: 'Direct Contact', ko: '직접 문의하기', th: 'ติดต่อโดยตรง', tl: 'Direktang Makipag-ugnayan' })}</a></li>
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href={localePath(lang, 'privacy')} className="btn btn-paper btn-sm">
              🛡️ {t({ vi: 'Chính sách Bảo mật', en: 'Privacy Policy', ko: '개인정보처리방침', th: 'นโยบายความเป็นส่วนตัว', tl: 'Privacy Policy' })}
            </Link>
            <Link href={localePath(lang, 'terms')} className="btn btn-paper btn-sm">
              ⚖️ {t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service', ko: '이용약관', th: 'ข้อกำหนดการใช้งาน', tl: 'Mga Tuntunin' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          <section id="delete-data" className="legal-card">
            <h2>
              🗑️ {t({
                vi: 'Hướng dẫn Xoá Tài Khoản & Dữ Liệu (Account Deletion)',
                en: 'Account & Data Deletion Instructions',
                ko: '계정 및 데이터 영구 삭제 방법',
                th: 'วิธีลบบัญชีและข้อมูลถาวร (Account Deletion)',
                tl: 'Gabay sa Pagbura ng Account at Data',
              })}
            </h2>
            <p>
              {t({
                vi: `Bạn có thể xoá vĩnh viễn tài khoản ${info.gameTitle} cùng toàn bộ dữ liệu liên quan theo một trong hai cách sau:`,
                en: `You can permanently delete your ${info.gameTitle} account and all associated data using either method below:`,
                ko: `아래 두 가지 방법 중 하나로 ${info.gameTitle} 계정과 모든 관련 데이터를 영구 삭제할 수 있습니다:`,
                th: `คุณสามารถลบบัญชี ${info.gameTitle} และข้อมูลที่เกี่ยวข้องทั้งหมดอย่างถาวรได้ 2 วิธีดังนี้:`,
                tl: `Maaari mong permanenteng burahin ang iyong ${info.gameTitle} account at lahat ng data gamit ang alinman sa dalawang paraan:`,
              })}
            </p>

            <h3>{t({ vi: 'Cách 1: Xoá ngay lập tức trong game (Khuyên dùng)', en: 'Option 1: Instant In-App Deletion (Recommended)', ko: '방법 1: 앱 내 즉시 삭제 (권장)', th: 'วิธีที่ 1: ลบทันทีภายในเกม (แนะนำ)', tl: 'Paraan 1: Agarang Pagbura sa Laro (Inirerekomenda)' })}</h3>
            <ol>
              <li>{t({ vi: `Mở ứng dụng ${info.gameTitle} trên iOS hoặc Android.`, en: `Open ${info.gameTitle} on your iOS or Android device.`, ko: `iOS 또는 Android에서 ${info.gameTitle} 앱을 실행합니다.`, th: `เปิดแอป ${info.gameTitle} บน iOS หรือ Android`, tl: `Buksan ang ${info.gameTitle} sa iyong iOS o Android device.` })}</li>
              <li>{t({ vi: 'Tại màn hình chính (Title Screen), chạm vào nút bánh răng Cài đặt (⚙️).', en: 'On the Title Screen, tap the Settings (⚙️) gear icon.', ko: '타이틀 화면에서 설정(⚙️) 아이콘을 누릅니다.', th: 'แตะไอคอนฟันเฟือง การตั้งค่า (⚙️) บนหน้าจอหลัก', tl: 'Sa Title Screen, i-tap ang Settings (⚙️) gear icon.' })}</li>
              <li>{t({ vi: 'Chọn mục "Xoá tài khoản" (Delete Account) và xác nhận.', en: 'Select "Delete Account" and confirm the prompt.', ko: '"계정 삭제(Delete Account)"를 선택하고 확인을 누릅니다.', th: 'เลือก "ลบบัญชี" (Delete Account) แล้วกดยืนยัน', tl: 'Piliin ang "Delete Account" at kumpirmahin.' })}</li>
            </ol>

            <h3>{t({ vi: 'Cách 2: Gửi yêu cầu xoá qua Email (khi đã gỡ game)', en: 'Option 2: Request Deletion via Email (if uninstalled)', ko: '방법 2: 이메일 삭제 요청 (앱 삭제 후)', th: 'วิธีที่ 2: ส่งคำขอลบทางอีเมล (กรณีลบแอปไปแล้ว)', tl: 'Paraan 2: Kahilingan sa Email (kung na-uninstall na)' })}</h3>
            <p>
              <a href={`mailto:${GAME_META.email}?subject=%5BDelete%20Account%5D%20Sidewalk%20Grill`}>{GAME_META.email}</a> —{' '}
              {t({
                vi: 'Gửi email với tiêu đề [Delete Account] Quán Nướng Vỉa Hè kèm tên quán hoặc tài khoản Apple/Google đã liên kết. Hoàn tất trong tối đa 7 ngày làm việc.',
                en: 'Email with subject [Delete Account] Sidewalk Grill including your Display Name or linked Apple/Google account. Completed within 7 business days.',
                ko: '제목 [Delete Account] Sidewalk Grill로 닉네임 또는 연동된 Apple/Google 계정을 보내주시면 영업일 기준 7일 이내에 완료됩니다.',
                th: 'ส่งอีเมลหัวข้อ [Delete Account] Sidewalk Grill พร้อมชื่อร้านหรือบัญชี Apple/Google ที่ผูกไว้ ดำเนินการเสร็จสิ้นภายใน 7 วันทำการ',
                tl: 'Mag-email na may paksang [Delete Account] Sidewalk Grill kasama ang Display Name o naka-link na Apple/Google account. Matatapos sa loob ng 7 araw ng trabaho.',
              })}
            </p>

            <div className="callout">
              <strong>{t({ vi: 'Phạm vi dữ liệu xoá vĩnh viễn:', en: 'Data Permanently Erased:', ko: '영구 삭제 대상 데이터:', th: 'ข้อมูลที่ถูกลบถาวร:', tl: 'Mga Data na Permanenteng Buburahin:' })}</strong>{' '}
              {t({
                vi: 'Hồ sơ tài khoản & phiên (PostgreSQL/Redis), bản lưu đám mây, thứ hạng Bảng Xếp Hạng, hồ sơ Thăm quán và ảnh đại diện PNG trên Cloudflare R2.',
                en: 'Account profile & sessions (PostgreSQL/Redis), Cloud Save JSON, Leaderboard rankings, public Visit-Shop record, and uploaded PNG avatar on Cloudflare R2.',
                ko: '계정 정보 및 세션(PostgreSQL/Redis), 클라우드 저장, 랭킹 기록, 가게 방문 공개 프로필, Cloudflare R2 프로필 PNG 이미지.',
                th: 'ข้อมูลบัญชีและเซสชัน (PostgreSQL/Redis), เซฟคลาวด์, อันดับกระดานผู้นำ, โปรไฟล์เยี่ยมชมร้าน และรูป PNG บน Cloudflare R2',
                tl: 'Account profile at session (PostgreSQL/Redis), Cloud Save JSON, Leaderboard rankings, public Visit-Shop showcase, at PNG avatar sa Cloudflare R2.',
              })}
            </div>
          </section>

          <section id="faq" className="legal-card">
            <h2>❓ {t({ vi: 'Câu hỏi thường gặp (FAQ)', en: 'Frequently Asked Questions (FAQ)', ko: '자주 묻는 질문 (FAQ)', th: 'คำถามที่พบบ่อย (FAQ)', tl: 'Mga Madalas Itanong (FAQ)' })}</h2>
            <div style={{ marginTop: 14 }}>
              {SUPPORT_FAQS.map((item, idx) => (
                <details key={idx} className="faq-item" open={idx === 0}>
                  <summary>{t(item.q)}</summary>
                  <div className="faq-body">{t(item.a)}</div>
                </details>
              ))}
            </div>
          </section>

          <section id="direct-contact" className="legal-card">
            <h2>✉️ {t({ vi: 'Liên hệ trực tiếp nhà phát triển', en: 'Contact the Developer Directly', ko: '개발자에게 직접 문의하기', th: 'ติดต่อผู้พัฒนาโดยตรง', tl: 'Direktang Makipag-ugnayan sa Developer' })}</h2>
            <p>
              {t({
                vi: 'Khi báo lỗi hoặc cần hỗ trợ giao dịch, vui lòng ghi rõ dòng máy (iOS/Android), phiên bản HĐH và ảnh chụp màn hình (nếu có) để chúng tôi hỗ trợ nhanh nhất.',
                en: 'When reporting a bug or purchase issue, please include your device model (iOS/Android), OS version, and a screenshot if available.',
                ko: '버그 제보나 결제 문의 시 기기 모델(iOS/Android), OS 버전 및 스크린샷을 함께 보내주시면 더욱 빠르게 도와드릴 수 있습니다.',
                th: 'หากแจ้งบั๊กหรือปัญหาการซื้อ โปรดระบุรุ่นอุปกรณ์ (iOS/Android), เวอร์ชัน OS และภาพหน้าจอ (ถ้ามี) เพื่อการช่วยเหลือที่รวดเร็ว',
                tl: 'Kapag nag-uulat ng bug o problema sa pagbili, pakilagay ang modelo ng device (iOS/Android), bersyon ng OS, at screenshot kung mayroon.',
              })}
            </p>
            <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href={`mailto:${GAME_META.email}?subject=%5BSupport%5D%20Sidewalk%20Grill`}
                className="btn btn-ember"
              >
                📧 {t({ vi: 'Gửi Email Hỗ Trợ Ngay', en: 'Send Support Email', ko: '지원 이메일 보내기', th: 'ส่งอีเมลขอความช่วยเหลือ', tl: 'Magpadala ng Support Email' })}
              </a>
              <Link href={localePath(lang, 'privacy')} className="btn btn-paper">
                🛡️ {t({ vi: 'Xem Chính sách Bảo mật', en: 'Read Privacy Policy', ko: '개인정보처리방침 보기', th: 'อ่านนโยบายความเป็นส่วนตัว', tl: 'Basahin ang Privacy Policy' })}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
