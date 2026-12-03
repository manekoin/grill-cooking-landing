'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { GAME_META } from '@/lib/site';

export function SupportClient() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  const faqs = [
    {
      q: {
        vi: 'Làm sao để xoá tài khoản và toàn bộ dữ liệu trên máy chủ?',
        en: 'How do I permanently delete my account and server data?',
      },
      a: {
        vi: 'Mở Quán Nướng Vỉa Hè → chạm biểu tượng Cài đặt (⚙️) ở góc màn hình chính → chọn "Xoá tài khoản" và bấm xác nhận. Toàn bộ bản lưu đám mây, thứ hạng Bảng Xếp Hạng và ảnh đại diện trên Cloudflare R2 sẽ bị xoá ngay lập tức. Nếu đã gỡ game, hãy gửi email tới buiductoan20799@gmail.com để được xử lý trong tối đa 7 ngày làm việc.',
        en: 'Open Sidewalk Grill → tap the Settings (⚙️) gear on the Title screen → choose "Delete Account" and confirm. Your cloud save, leaderboard entry, and Cloudflare R2 avatar are purged immediately. If you already uninstalled the app, email buiductoan20799@gmail.com and we will erase everything within 7 business days.',
      },
    },
    {
      q: {
        vi: 'Đổi sang điện thoại mới có giữ được tiến trình quán không?',
        en: 'Can I keep my shop progress when switching to a new phone?',
      },
      a: {
        vi: 'Có! Hãy vào Cài đặt (⚙️) trên máy cũ và liên kết tài khoản với Sign in with Apple, Google Sign-In hoặc Game Center. Sau đó đăng nhập lại đúng tài khoản đó trên máy mới — bản lưu đám mây mới nhất sẽ tự động tải về.',
        en: 'Yes! Open Settings (⚙️) on your old device and link Sign in with Apple, Google Sign-In, or Game Center. Sign in with the same account on your new device to automatically restore your latest cloud save.',
      },
    },
    {
      q: {
        vi: 'Tôi đã mua gói trong game nhưng chưa thấy nhận hoặc mới cài lại máy?',
        en: 'I bought an in-app item or reinstalled the game — how do I restore purchases?',
      },
      a: {
        vi: 'Vào Cài đặt (⚙️) → bấm "Khôi phục giao dịch" (Restore Purchases) khi đang đăng nhập đúng Apple ID / tài khoản Google Play đã thanh toán. Nếu vẫn chưa nhận được, hãy gửi mã đơn hàng (GPA.xxxx hoặc Apple Order ID) về email hỗ trợ để chúng tôi kiểm tra trong 24 giờ.',
        en: 'Open Settings (⚙️) → tap "Restore Purchases" while signed in to the same Apple ID or Google Play account. If an item is still missing, email your store receipt/order ID to our support email and we will resolve it within 24 hours.',
      },
    },
    {
      q: {
        vi: 'Cách đổi ảnh đại diện chủ quán hiển thị trên Bảng Xếp Hạng?',
        en: 'How do I set a custom avatar on the leaderboard?',
      },
      a: {
        vi: 'Chạm vào khung ảnh đại diện ở góc màn hình chính hoặc trong mục Cài đặt → chọn ảnh từ thư viện máy → kéo & phóng to để căn đúng khung cắt vuông → bấm Lưu. Ảnh được cắt sạch 256×256 PNG (xoá toàn bộ EXIF/GPS) và tải lên Cloudflare R2.',
        en: 'Tap your avatar frame on the Title screen or inside Settings → pick a photo via the system picker → pan and zoom inside the square crop frame → tap Save. Only the clean 256×256 PNG (with EXIF/GPS stripped) is uploaded to Cloudflare R2.',
      },
    },
    {
      q: {
        vi: 'Game có chơi offline được không và có quảng cáo chen ngang không?',
        en: 'Can I play offline, and are there intrusive ads?',
      },
      a: {
        vi: 'Game ưu tiên chơi offline mượt mà mọi lúc mọi nơi — tiến trình lưu tự động trên máy và chỉ đồng bộ khi có mạng. Quán Nướng Vỉa Hè hoàn toàn KHÔNG có quảng cáo chen ngang.',
        en: 'Yes! Sidewalk Grill is offline-first and saves locally so you can play anywhere, syncing automatically when back online. There are zero intrusive third-party ads.',
      },
    },
  ];

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            💬 {t({ vi: 'Trung tâm Hỗ trợ & Xoá dữ liệu', en: 'Player Support & Data Deletion' })}
          </div>
          <h1>{t({ vi: 'Hỗ Trợ Người Chơi & Hướng Dẫn Xoá Tài Khoản', en: 'Player Support, FAQ & Account Deletion' })}</h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>
            {t({
              vi: 'Gặp sự cố đồng bộ đám mây, khôi phục giao dịch hay muốn yêu cầu xoá tài khoản & dữ liệu cá nhân? Đội ngũ phát triển Quán Nướng Vỉa Hè luôn sẵn sàng hỗ trợ trực tiếp.',
              en: 'Need help with cloud sync, restoring purchases, reporting a bug, or deleting your account and personal data? Reach the Sidewalk Grill developer directly.',
            })}
          </p>
          <div className="legal-meta">
            <span><strong>Email:</strong> <a href={`mailto:${GAME_META.email}`} style={{ color: '#f5c14a' }}>{GAME_META.email}</a></span>
            <span><strong>{t({ vi: 'Thời gian phản hồi:', en: 'Response Time:' })}</strong> {t({ vi: 'Trong vòng 24–48 giờ', en: 'Within 24–48 hours' })}</span>
            <span><strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code></span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Support quick links">
          <div className="legal-toc-title">{t({ vi: 'Hỗ trợ nhanh', en: 'Quick Actions' })}</div>
          <ul>
            <li><a href="#delete-data">{t({ vi: 'Xoá tài khoản & Dữ liệu', en: 'Delete Account & Data' })}</a></li>
            <li><a href="#faq">{t({ vi: 'Câu hỏi thường gặp (FAQ)', en: 'Frequently Asked Questions' })}</a></li>
            <li><a href="#direct-contact">{t({ vi: 'Liên hệ trực tiếp', en: 'Direct Contact' })}</a></li>
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href="/privacy" className="btn btn-paper btn-sm">
              🛡️ {t({ vi: 'Chính sách Bảo mật', en: 'Privacy Policy' })}
            </Link>
            <Link href="/terms" className="btn btn-paper btn-sm">
              ⚖️ {t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          {/* Dedicated Account & Data Deletion section (Google Play Delete Account URL compliant) */}
          <section id="delete-data" className="legal-card">
            <h2>{t({ vi: '🗑️ Hướng dẫn Xoá Tài Khoản & Dữ Liệu (Account Deletion)', en: '🗑️ Account & Data Deletion Instructions' })}</h2>
            <p>
              {t({
                vi: 'Bạn có thể xoá vĩnh viễn tài khoản Quán Nướng Vỉa Hè cùng toàn bộ dữ liệu liên quan theo một trong hai cách sau:',
                en: 'You can permanently delete your Sidewalk Grill (Quán Nướng Vỉa Hè) account and all associated data using either method below:',
              })}
            </p>

            <h3>{t({ vi: 'Cách 1: Xoá ngay lập tức trong game (Khuyên dùng)', en: 'Option 1: Instant In-App Deletion (Recommended)' })}</h3>
            <ol>
              <li>{t({ vi: 'Mở ứng dụng Quán Nướng Vỉa Hè trên iOS hoặc Android.', en: 'Open Sidewalk Grill on your iOS or Android device.' })}</li>
              <li>{t({ vi: 'Tại màn hình chính (Title Screen), chạm vào nút bánh răng Cài đặt (⚙️).', en: 'On the Title Screen, tap the Settings (⚙️) gear icon.' })}</li>
              <li>{t({ vi: 'Chọn mục "Xoá tài khoản" (Delete Account) và xác nhận.', en: 'Select "Delete Account" and confirm the prompt.' })}</li>
            </ol>

            <h3>{t({ vi: 'Cách 2: Gửi yêu cầu xoá qua Email (khi đã gỡ game)', en: 'Option 2: Request Deletion via Email (if uninstalled)' })}</h3>
            <p>
              {isEn ? (
                <>
                  Email <a href={`mailto:${GAME_META.email}?subject=%5BDelete%20Account%5D%20Quan%20Nuong%20Via%20He`}>{GAME_META.email}</a>{' '}
                  with subject <code>[Delete Account] Quán Nướng Vỉa Hè</code> and include your in-game Display Name or linked
                  Apple/Google sign-in email. Deletion is completed within <strong>7 business days</strong>.
                </>
              ) : (
                <>
                  Gửi email đến{' '}
                  <a href={`mailto:${GAME_META.email}?subject=%5BXoa%20Tai%20Khoan%5D%20Quan%20Nuong%20Via%20He`}>{GAME_META.email}</a>{' '}
                  với tiêu đề <code>[Xoá tài khoản] Quán Nướng Vỉa Hè</code> kèm Tên hiển thị quán hoặc email Apple/Google đã liên kết.
                  Yêu cầu được xử lý triệt để trong tối đa <strong>7 ngày làm việc</strong>.
                </>
              )}
            </p>

            <div className="callout">
              <strong>{t({ vi: 'Phạm vi dữ liệu được xoá vĩnh viễn:', en: 'Data Permanently Erased:' })}</strong>{' '}
              {t({
                vi: 'Hồ sơ tài khoản & token phiên (PostgreSQL/Redis), bản lưu đám mây (Cloud Save), thứ hạng trên Bảng Xếp Hạng (Leaderboard), hồ sơ Thăm quán công khai và tệp ảnh đại diện PNG trên Cloudflare R2.',
                en: 'Account profile & auth sessions (PostgreSQL/Redis), Cloud Save JSON, Leaderboard rankings, public Visit-Shop showcase record, and uploaded PNG avatar on Cloudflare R2.',
              })}
            </div>
          </section>

          {/* FAQ Accordion */}
          <section id="faq" className="legal-card">
            <h2>{t({ vi: '❓ Câu hỏi thường gặp (FAQ)', en: '❓ Frequently Asked Questions' })}</h2>
            <div style={{ marginTop: 14 }}>
              {faqs.map((item, idx) => (
                <details key={idx} className="faq-item" open={idx === 0}>
                  <summary>{t(item.q)}</summary>
                  <div className="faq-body">{t(item.a)}</div>
                </details>
              ))}
            </div>
          </section>

          {/* Direct Contact */}
          <section id="direct-contact" className="legal-card">
            <h2>{t({ vi: '✉️ Liên hệ trực tiếp nhà phát triển', en: '✉️ Contact the Developer Directly' })}</h2>
            <p>
              {t({
                vi: 'Khi báo lỗi game hoặc yêu cầu hỗ trợ giao dịch, bạn vui lòng đính kèm dòng máy (iPhone/Android), phiên bản hệ điều hành và ảnh chụp màn hình lỗi (nếu có) để chúng tôi khắc phục nhanh nhất.',
                en: 'When reporting a bug or purchase issue, please include your device model (iOS/Android), OS version, and a screenshot if available so we can help you quickly.',
              })}
            </p>
            <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a
                href={`mailto:${GAME_META.email}?subject=%5BSupport%5D%20Quan%20Nuong%20Via%20He`}
                className="btn btn-ember"
              >
                📧 {t({ vi: 'Gửi Email Hỗ Trợ Ngay', en: 'Send Support Email' })}
              </a>
              <Link href="/privacy" className="btn btn-paper">
                🛡️ {t({ vi: 'Xem Chính sách Bảo mật', en: 'Read Privacy Policy' })}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
