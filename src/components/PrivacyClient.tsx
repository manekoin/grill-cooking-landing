'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { GAME_META } from '@/lib/site';

export function PrivacyClient() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  const toc = [
    { id: 'overview', vi: '1. Tổng quan & Chủ thể dữ liệu', en: '1. Overview & Controller' },
    { id: 'data-collected', vi: '2. Dữ liệu chúng tôi thu thập', en: '2. Data We Collect' },
    { id: 'not-collected', vi: '3. Dữ liệu KHÔNG thu thập', en: '3. What We Never Collect' },
    { id: 'avatar-r2', vi: '4. Ảnh đại diện & Cloudflare R2', en: '4. Custom Avatar & R2' },
    { id: 'security', vi: '5. Kiến trúc bảo mật & Mã hoá', en: '5. Security Architecture' },
    { id: 'subprocessors', vi: '6. Đối tác hạ tầng & Bên thứ ba', en: '6. Third-Party Services' },
    { id: 'retention-rights', vi: '7. Lưu trữ, Quyền & Xoá tài khoản', en: '7. Retention & Deletion' },
    { id: 'children', vi: '8. Quyền riêng tư trẻ em', en: '8. Children’s Privacy' },
    { id: 'contact', vi: '9. Cập nhật & Liên hệ', en: '9. Updates & Contact' },
  ];

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            🛡️ {t({ vi: 'Chính sách chính thức · App Store & Google Play', en: 'Official Policy · App Store & Google Play' })}
          </div>
          <h1>
            {t({
              vi: 'Chính Sách Bảo Mật & An Toàn Dữ Liệu',
              en: 'Privacy Policy & Data Security',
            })}
          </h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>
            {t({
              vi: 'Tài liệu này giải thích minh bạch cách Quán Nướng Vỉa Hè thu thập, sử dụng, bảo vệ và xoá dữ liệu người chơi trên nền tảng iOS, Android và hệ thống máy chủ đám mây.',
              en: 'This policy transparently explains how Sidewalk Grill (Quán Nướng Vỉa Hè) collects, uses, safeguards, and deletes player data across iOS, Android, and our cloud services.',
            })}
          </p>
          <div className="legal-meta">
            <span>
              <strong>{t({ vi: 'Ứng dụng:', en: 'Application:' })}</strong> {GAME_META.nameVi} ({GAME_META.nameEn})
            </span>
            <span>
              <strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code>
            </span>
            <span>
              <strong>{t({ vi: 'Hiệu lực:', en: 'Effective Date:' })}</strong>{' '}
              {isEn ? GAME_META.effectiveDateEn : GAME_META.effectiveDateVi}
            </span>
            <span>
              <strong>{t({ vi: 'Nhà phát triển:', en: 'Developer:' })}</strong> {GAME_META.developer}
            </span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Table of contents">
          <div className="legal-toc-title">{t({ vi: 'Mục lục nhanh', en: 'Quick Contents' })}</div>
          <ul>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{isEn ? item.en : item.vi}</a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href="/terms" className="btn btn-paper btn-sm">
              ⚖️ {t({ vi: 'Điều khoản Sử dụng', en: 'Terms of Service' })}
            </Link>
            <Link href="/support" className="btn btn-ember btn-sm">
              🗑️ {t({ vi: 'Hướng dẫn Xoá tài khoản', en: 'Account Deletion Guide' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          {/* 1. Overview */}
          <section id="overview" className="legal-card">
            <h2>{t({ vi: '1. Tổng quan & Chủ thể kiểm soát dữ liệu', en: '1. Overview & Data Controller' })}</h2>
            {isEn ? (
              <>
                <p>
                  <strong>{GAME_META.developer}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;) develops and operates the mobile game{' '}
                  <strong>Quán Nướng Vỉa Hè</strong> (English title: <strong>Sidewalk Grill</strong>, package/bundle identifier{' '}
                  <code>{GAME_META.bundleId}</code>) for Apple iOS and Google Android.
                </p>
                <p>
                  We build this game around <strong>data minimization</strong> and <strong>offline-first design</strong>: you can play
                  the core game immediately as a local Guest without creating an account. Optional cloud features (cross-device backup,
                  global leaderboards, visiting top players&apos; shops, and custom cropped avatars) process only the minimum data needed
                  to operate reliably and safely.
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong>{GAME_META.developer}</strong> (&ldquo;chúng tôi&rdquo;) là nhà phát triển và vận hành trò chơi di động{' '}
                  <strong>Quán Nướng Vỉa Hè</strong> (tên tiếng Anh: <strong>Sidewalk Grill</strong>, mã gói ứng dụng{' '}
                  <code>{GAME_META.bundleId}</code>) trên nền tảng Apple iOS và Google Android.
                </p>
                <p>
                  Trò chơi được xây dựng theo nguyên tắc <strong>thu thập dữ liệu tối thiểu</strong> và <strong>ưu tiên chơi ngoại tuyến (Offline-First)</strong>:
                  bạn có thể bắt đầu mở quán ngay với chế độ Khách (Guest) mà không cần đăng nhập. Các tính năng trực tuyến tuỳ chọn
                  (lưu đám mây đa thiết bị, bảng xếp hạng, ghé thăm quán top và ảnh đại diện tự cắt) chỉ xử lý đúng lượng dữ liệu cần thiết
                  để vận hành ổn định và an toàn.
                </p>
              </>
            )}
            <div className="callout">
              {t({
                vi: 'Cam kết cốt lõi: Quán Nướng Vỉa Hè KHÔNG tích hợp mạng quảng cáo bên thứ ba, KHÔNG dùng Facebook SDK, KHÔNG theo dõi chéo ứng dụng (IDFA) và KHÔNG bao giờ bán dữ liệu người chơi.',
                en: 'Core Commitment: Sidewalk Grill contains NO third-party ad networks, NO Facebook SDK, NO cross-app ad tracking (IDFA), and we NEVER sell or rent player data.',
              })}
            </div>
          </section>

          {/* 2. Data Collected Table */}
          <section id="data-collected" className="legal-card">
            <h2>{t({ vi: '2. Danh mục dữ liệu chúng tôi thu thập & mục đích sử dụng', en: '2. Data We Collect & Why' })}</h2>
            <p>
              {t({
                vi: 'Bảng dưới đây liệt kê đầy đủ từng loại dữ liệu tương ứng với nhãn Apple App Store Privacy và biểu mẫu Google Play Data Safety:',
                en: 'The table below transparently maps every data category to Apple App Store Privacy Nutrition Labels and Google Play Data Safety disclosures:',
              })}
            </p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{t({ vi: 'Loại dữ liệu', en: 'Data Category' })}</th>
                    <th>{t({ vi: 'Chi tiết kỹ thuật', en: 'Specific Details' })}</th>
                    <th>{t({ vi: 'Mục đích', en: 'Purpose' })}</th>
                    <th>{t({ vi: 'Trạng thái', en: 'Requirement' })}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>{t({ vi: 'Định danh tài khoản', en: 'Account Identifiers' })}</strong></td>
                    <td>
                      {t({
                        vi: 'Mã Guest UUID cục bộ; hoặc mã định danh mật mã (sub / Player ID) khi bạn chọn liên kết Sign in with Apple, Google Sign-In hoặc Apple Game Center.',
                        en: 'Local Guest UUID; or cryptographic subject ID (sub / Player ID) when you optionally link Sign in with Apple, Google Sign-In, or Apple Game Center.',
                      })}
                    </td>
                    <td>
                      {t({
                        vi: 'Xác thực phiên chơi, đồng bộ tiến trình giữa các thiết bị và khôi phục quán khi đổi máy.',
                        en: 'Authenticate game sessions, sync progress across devices, and restore your shop on new hardware.',
                      })}
                    </td>
                    <td><span className="pill-yes">{t({ vi: 'Cần cho Cloud', en: 'Cloud Sync' })}</span></td>
                  </tr>
                  <tr>
                    <td><strong>{t({ vi: 'Hồ sơ công khai & Ảnh đại diện', en: 'Public Profile & Avatar' })}</strong></td>
                    <td>
                      {t({
                        vi: 'Tên hiển thị do bạn tự đặt và ảnh đại diện vuông 256×256 PNG do bạn tự chọn & cắt từ thư viện ảnh.',
                        en: 'Player-chosen display name and an optional 256×256 square PNG avatar explicitly picked and cropped by you.',
                      })}
                    </td>
                    <td>
                      {t({
                        vi: 'Hiển thị trên Bảng Xếp Hạng và khi người chơi khác ghé thăm quán của bạn.',
                        en: 'Displayed on global leaderboards and when other players visit your shop showcase.',
                      })}
                    </td>
                    <td><span className="pill-opt">{t({ vi: 'Tuỳ chọn', en: 'Optional' })}</span></td>
                  </tr>
                  <tr>
                    <td><strong>{t({ vi: 'Tiến trình & Lưu đám mây', en: 'Game Progress & Cloud Save' })}</strong></td>
                    <td>
                      {t({
                        vi: 'Bản lưu JSON (ngày chơi, xu, kim cương, hạng sao 1★–5★, thực đơn, trang trí, nâng cấp) và bản tóm tắt công khai đã lọc sạch thông tin nhạy cảm cho tính năng Thăm quán.',
                        en: 'Save JSON (day, coins, gems, 1★–5★ tier, recipes, decor, upgrades) plus a sanitized public showcase DTO for Visit Top Shop.',
                      })}
                    </td>
                    <td>
                      {t({
                        vi: 'Sao lưu an toàn, bảng xếp hạng Doanh thu & Kim cương, tính năng Thăm quán nhà top.',
                        en: 'Safe cloud backup, Revenue & Gems leaderboards, and Visit Top Shop feature.',
                      })}
                    </td>
                    <td><span className="pill-yes">{t({ vi: 'Vận hành game', en: 'App Functionality' })}</span></td>
                  </tr>
                  <tr>
                    <td><strong>{t({ vi: 'Lịch sử giao dịch IAP', en: 'In-App Purchase Receipts' })}</strong></td>
                    <td>
                      {t({
                        vi: 'Mã sản phẩm gói nạp, biên lai giao dịch từ Apple StoreKit 2 / Google Play Billing được xác thực qua RevenueCat và máy chủ.',
                        en: 'Product SKUs and platform purchase receipts from Apple StoreKit 2 / Google Play Billing validated via RevenueCat and our backend.',
                      })}
                    </td>
                    <td>
                      {t({
                        vi: 'Cấp vật phẩm đã mua, chống gian lận biên lai và hỗ trợ Khôi phục giao dịch (Restore Purchases).',
                        en: 'Grant purchased items, prevent receipt tampering, and support Restore Purchases.',
                      })}
                    </td>
                    <td><span className="pill-opt">{t({ vi: 'Chỉ khi nạp gói', en: 'Only on IAP' })}</span></td>
                  </tr>
                  <tr>
                    <td><strong>{t({ vi: 'Phân tích lối chơi & Ổn định', en: 'Gameplay Analytics & Diagnostics' })}</strong></td>
                    <td>
                      {t({
                        vi: 'Sự kiện cân bằng game ẩn danh qua Firebase Analytics (kết thúc ca, tỉ lệ thắng/cháy món, hạng sao, phiên bản hệ điều hành, lỗi crash).',
                        en: 'Aggregated gameplay balance events via Firebase Analytics (shift summary, star milestones, OS/device model, crash stability).',
                      })}
                    </td>
                    <td>
                      {t({
                        vi: 'Cải thiện cân bằng kinh tế game, sửa lỗi hiệu năng và nâng cao trải nghiệm người chơi.',
                        en: 'Balance game economy, fix crashes/bugs, and improve frame-rate performance.',
                      })}
                    </td>
                    <td><span className="pill-yes">{t({ vi: 'Phân tích ẩn danh', en: 'Aggregated' })}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Not Collected */}
          <section id="not-collected" className="legal-card">
            <h2>{t({ vi: '3. Dữ liệu chúng tôi TUYỆT ĐỐI KHÔNG thu thập', en: '3. Data We Strictly DO NOT Collect' })}</h2>
            <ul>
              <li>
                <span className="pill-no">NO</span>{' '}
                <strong>{t({ vi: 'Thông tin thẻ ngân hàng / thanh toán:', en: 'Credit card or banking details:' })}</strong>{' '}
                {t({
                  vi: 'Mọi giao dịch mua hàng trong ứng dụng được xử lý trực tiếp bởi Apple App Store hoặc Google Play. Chúng tôi không bao giờ nhìn thấy số thẻ hay tài khoản ngân hàng của bạn.',
                  en: 'All purchases are processed exclusively by Apple App Store or Google Play. We never see or store payment card numbers.',
                })}
              </li>
              <li>
                <span className="pill-no">NO</span>{' '}
                <strong>{t({ vi: 'Vị trí GPS chính xác, Danh bạ, Tin nhắn, Micro hay Camera nền:', en: 'Precise GPS location, Contacts, SMS, Microphone, or background Camera:' })}</strong>{' '}
                {t({
                  vi: 'Trò chơi không xin các quyền nhạy cảm này và không theo dõi vị trí thực tế của bạn.',
                  en: 'The game never requests these permissions and never tracks your physical location.',
                })}
              </li>
              <li>
                <span className="pill-no">NO</span>{' '}
                <strong>{t({ vi: 'Quét thư viện ảnh:', en: 'Photo library scanning:' })}</strong>{' '}
                {t({
                  vi: 'Khi bạn đổi ảnh đại diện, ứng dụng chỉ gọi bộ chọn ảnh hệ thống an toàn (iOS PHPicker / Android Photo Picker) và chỉ nhận đúng 1 ảnh bạn bấm chọn.',
                  en: 'When updating your avatar, the game invokes the native OS photo picker (iOS PHPicker / Android Photo Picker) and receives only the single image you pick.',
                })}
              </li>
              <li>
                <span className="pill-no">NO</span>{' '}
                <strong>{t({ vi: 'Theo dõi quảng cáo chéo ứng dụng (IDFA / AdTech / Facebook SDK):', en: 'Cross-app ad tracking (IDFA / AdTech / Facebook SDK):' })}</strong>{' '}
                {t({
                  vi: 'Chúng tôi không tích hợp mạng quảng cáo và không chia sẻ dữ liệu cho môi giới dữ liệu.',
                  en: 'We embed zero ad networks and never share player profiles with data brokers.',
                })}
              </li>
            </ul>
          </section>

          {/* 4. Avatar & R2 */}
          <section id="avatar-r2" className="legal-card">
            <h2>{t({ vi: '4. Cơ chế xử lý Ảnh Đại Diện Tự Cắt & Cloudflare R2', en: '4. Custom Cropped Avatar & Cloudflare R2 Storage' })}</h2>
            {isEn ? (
              <>
                <p>
                  Players may optionally customize their chef avatar displayed on the leaderboard. Our avatar pipeline is engineered
                  for strict privacy and safety:
                </p>
                <ul>
                  <li>
                    <strong>On-device interactive cropping:</strong> After selecting a single image via the OS picker, you pan and zoom
                    directly on your device. Only the final cropped <code>256×256</code> PNG square is exported.
                  </li>
                  <li>
                    <strong>Metadata (EXIF / GPS) stripping:</strong> Re-encoding the cropped pixel buffer to a fresh PNG automatically
                    strips original camera metadata, timestamps, and GPS coordinates before upload.
                  </li>
                  <li>
                    <strong>Server validation &amp; CDN delivery:</strong> Our backend enforces strict MIME/magic-byte validation and file size
                    limits before uploading the PNG to dedicated Cloudflare R2 object storage (<code>quannuong-media</code>).
                  </li>
                  <li>
                    <strong>Instant removal:</strong> Replacing your avatar or deleting your account removes the previous avatar reference
                    and purges the object from Cloudflare R2.
                  </li>
                </ul>
              </>
            ) : (
              <>
                <p>
                  Người chơi có thể tuỳ chọn đặt ảnh đại diện chủ quán hiển thị trên Bảng Xếp Hạng. Quy trình xử lý ảnh được thiết kế
                  bảo vệ tối đa quyền riêng tư:
                </p>
                <ul>
                  <li>
                    <strong>Cắt ảnh ngay trên thiết bị:</strong> Sau khi chọn 1 bức ảnh qua bộ chọn hệ thống, bạn tự kéo và phóng to chọn
                    vùng cắt vuông ngay trên máy. Chỉ duy nhất vùng cắt cuối cùng kích thước <code>256×256</code> PNG mới được gửi lên máy chủ.
                  </li>
                  <li>
                    <strong>Tự động loại bỏ EXIF &amp; toạ độ GPS:</strong> Quá trình mã hoá lại thành ảnh PNG sạch trên thiết bị giúp loại bỏ
                    hoàn toàn thông tin máy ảnh, thời gian chụp và toạ độ GPS gốc trước khi tải lên.
                  </li>
                  <li>
                    <strong>Kiểm duyệt định dạng &amp; lưu trữ Cloudflare R2:</strong> Máy chủ kiểm tra chặt định dạng PNG/JPEG hợp lệ và giới hạn
                    dung lượng trước khi lưu lên kho đối tượng chuyên biệt Cloudflare R2 (<code>quannuong-media</code>).
                  </li>
                  <li>
                    <strong>Gỡ bỏ tức thì:</strong> Khi bạn thay ảnh mới hoặc xoá tài khoản, hệ thống cập nhật liên kết mới và xoá đối tượng ảnh
                    cũ khỏi Cloudflare R2.
                  </li>
                </ul>
              </>
            )}
          </section>

          {/* 5. Security Architecture */}
          <section id="security" className="legal-card">
            <h2>{t({ vi: '5. Kiến trúc bảo mật & Biện pháp bảo vệ kỹ thuật', en: '5. Security Architecture & Technical Safeguards' })}</h2>
            <ul>
              <li>
                <strong>{t({ vi: 'Mã hoá đường truyền (Encryption in Transit):', en: 'Encryption in Transit:' })}</strong>{' '}
                {t({
                  vi: '100% kết nối giữa ứng dụng game và máy chủ API (https://api-grill.polove.app) cùng CDN Cloudflare R2 đều bắt buộc HTTPS/TLS 1.3.',
                  en: '100% of traffic between the game client, our API backend (https://api-grill.polove.app), and Cloudflare R2 CDN is enforced over HTTPS/TLS 1.3.',
                })}
              </li>
              <li>
                <strong>{t({ vi: 'Xác thực mật mã JWT & JWKS:', en: 'Cryptographic JWT & JWKS Verification:' })}</strong>{' '}
                {t({
                  vi: 'Token đăng nhập từ Apple, Google và Game Center được kiểm chứng chữ ký công khai trực tiếp tại máy chủ (JWKS/OIDC) trước khi cấp phiên JWT ngắn hạn kèm refresh token có thể thu hồi.',
                  en: 'Identity tokens from Apple, Google, and Game Center are cryptographically verified server-side against official JWKS endpoints before issuing short-lived JWTs and revocable refresh tokens.',
                })}
              </li>
              <li>
                <strong>{t({ vi: 'Cô lập cơ sở dữ liệu & phân quyền tối thiểu:', en: 'Database Isolation & Least Privilege:' })}</strong>{' '}
                {t({
                  vi: 'Cơ sở dữ liệu PostgreSQL và bộ nhớ đệm Redis chạy trong mạng nội bộ riêng biệt, không mở cổng công khai; khoá API Cloudflare R2 được cấp quyền giới hạn đúng 1 bucket duy nhất.',
                  en: 'PostgreSQL and Redis run on isolated private network interfaces with no public database exposure; Cloudflare R2 credentials are strictly scoped to a single media bucket.',
                })}
              </li>
              <li>
                <strong>{t({ vi: 'Lọc sạch dữ liệu công khai (Sanitized Public DTO):', en: 'Sanitized Public Showcase DTOs:' })}</strong>{' '}
                {t({
                  vi: 'Khi người chơi khác sử dụng tính năng Thăm quán top, máy chủ chỉ trả về tên quán, ảnh đại diện, hạng sao, trang trí và thực đơn — tuyệt đối không bao giờ lộ email, token hay định danh nội bộ.',
                  en: 'When rival players visit a top shop, the API returns only sanitized public showcase fields (shop name, avatar URL, star tier, decor, menu) — never emails, tokens, or internal auth identifiers.',
                })}
              </li>
            </ul>
          </section>

          {/* 6. Third-Party Subprocessors */}
          <section id="subprocessors" className="legal-card">
            <h2>{t({ vi: '6. Đối tác hạ tầng & Dịch vụ bên thứ ba', en: '6. Infrastructure & Third-Party Service Providers' })}</h2>
            <p>
              {t({
                vi: 'Chúng tôi chỉ hợp tác với các nhà cung cấp hạ tầng uy tín đạt chuẩn bảo mật quốc tế để vận hành đúng chức năng cốt lõi của trò chơi:',
                en: 'We rely strictly on reputable, industry-standard infrastructure providers solely to deliver core game functionality:',
              })}
            </p>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{t({ vi: 'Nhà cung cấp', en: 'Provider' })}</th>
                    <th>{t({ vi: 'Vai trò trong game', en: 'Role in Game' })}</th>
                    <th>{t({ vi: 'Chính sách bảo mật', en: 'Privacy Policy' })}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Apple Inc.</strong></td>
                    <td>{t({ vi: 'Sign in with Apple, Game Center, StoreKit 2 IAP', en: 'Sign in with Apple, Game Center, StoreKit 2 IAP' })}</td>
                    <td><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">apple.com/legal/privacy</a></td>
                  </tr>
                  <tr>
                    <td><strong>Google LLC (Firebase &amp; Play)</strong></td>
                    <td>{t({ vi: 'Google Sign-In, Google Play Billing, Firebase Analytics (không quảng cáo)', en: 'Google Sign-In, Google Play Billing, Firebase Analytics (no ads)' })}</td>
                    <td><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></td>
                  </tr>
                  <tr>
                    <td><strong>RevenueCat Inc.</strong></td>
                    <td>{t({ vi: 'Xác thực biên lai nạp gói & Khôi phục giao dịch đa nền tảng', en: 'Cross-platform IAP receipt validation & Restore Purchases' })}</td>
                    <td><a href="https://www.revenuecat.com/privacy/" target="_blank" rel="noopener noreferrer">revenuecat.com/privacy</a></td>
                  </tr>
                  <tr>
                    <td><strong>Cloudflare Inc. (R2)</strong></td>
                    <td>{t({ vi: 'Lưu trữ và phân phối ảnh đại diện 256×256 PNG qua CDN toàn cầu', en: 'Object storage & CDN delivery for cropped 256×256 PNG avatars' })}</td>
                    <td><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">cloudflare.com/privacypolicy</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. Retention & Deletion */}
          <section id="retention-rights" className="legal-card">
            <h2>{t({ vi: '7. Thời gian lưu trữ, Quyền người dùng & Xoá tài khoản', en: '7. Data Retention, Your Rights & Account Deletion' })}</h2>
            {isEn ? (
              <>
                <p>
                  We retain your cloud save, leaderboard score, and uploaded avatar only for as long as your account remains active.
                  Under applicable privacy frameworks (GDPR, CCPA/CPRA, Apple/Google policies, and Vietnamese Personal Data Protection Decree 13/2023/ND-CP),
                  you have the right to access, correct, export, or permanently delete your data at any time.
                </p>
                <h3>How to Delete Your Account &amp; Data</h3>
                <ol>
                  <li>
                    <strong>Instant 1-Tap In-App Deletion (Recommended):</strong> Open <em>Quán Nướng Vỉa Hè</em> → tap the{' '}
                    <strong>Settings (⚙️)</strong> button on the Title screen → select <strong>Delete Account</strong> and confirm.
                    This immediately revokes active sessions and permanently deletes your account record, cloud save, leaderboard entry,
                    and Cloudflare R2 avatar, as well as local device save data.
                  </li>
                  <li>
                    <strong>Email Request (if you already uninstalled the app):</strong> Send an email to{' '}
                    <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a> with subject{' '}
                    <code>[Delete Account] Quán Nướng Vỉa Hè</code> and your display name or linked account ID. We verify and complete
                    permanent deletion within <strong>7 business days</strong>.
                  </li>
                </ol>
              </>
            ) : (
              <>
                <p>
                  Chúng tôi chỉ lưu giữ bản lưu đám mây, điểm bảng xếp hạng và ảnh đại diện khi tài khoản của bạn còn hoạt động.
                  Theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, GDPR và chính sách Apple/Google, bạn có toàn quyền truy cập,
                  chỉnh sửa, rút lại sự đồng ý hoặc yêu cầu xoá vĩnh viễn dữ liệu bất cứ lúc nào.
                </p>
                <h3>Cách xoá tài khoản &amp; toàn bộ dữ liệu</h3>
                <ol>
                  <li>
                    <strong>Xoá ngay 1 chạm trong game (Khuyên dùng):</strong> Mở game <em>Quán Nướng Vỉa Hè</em> → chạm nút{' '}
                    <strong>Cài đặt (⚙️)</strong> ở màn hình chính → chọn <strong>Xoá tài khoản</strong> và xác nhận. Hệ thống sẽ lập tức
                    thu hồi phiên đăng nhập, xoá vĩnh viễn hồ sơ tài khoản, bản lưu đám mây, điểm xếp hạng, ảnh đại diện trên Cloudflare R2
                    và dữ liệu lưu cục bộ trên máy.
                  </li>
                  <li>
                    <strong>Gửi yêu cầu qua Email (nếu đã gỡ ứng dụng):</strong> Gửi email tới{' '}
                    <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a> với tiêu đề{' '}
                    <code>[Yêu cầu xoá tài khoản] Quán Nướng Vỉa Hè</code> kèm tên hiển thị quán hoặc ID liên kết. Chúng tôi sẽ xác minh
                    và hoàn tất xoá vĩnh viễn trong vòng <strong>7 ngày làm việc</strong>.
                  </li>
                </ol>
              </>
            )}
            <div className="callout callout-warn">
              {t({
                vi: 'Lưu ý: Sau khi xoá tài khoản vĩnh viễn, tiến trình quán và thứ hạng bảng xếp hạng không thể khôi phục. Các giao dịch IAP tiêu hao đã dùng không được hoàn tự động, nhưng gói không tiêu hao (nếu có) vẫn tuân theo chính sách Apple / Google.',
                en: 'Note: Permanent account deletion is irreversible — your shop progression and leaderboard rank cannot be recovered. Non-consumable store purchases remain governed by Apple App Store / Google Play policies.',
              })}
            </div>
          </section>

          {/* 8. Children */}
          <section id="children" className="legal-card">
            <h2>{t({ vi: '8. Quyền riêng tư đối với trẻ em', en: '8. Children’s Privacy' })}</h2>
            <p>
              {t({
                vi: 'Quán Nướng Vỉa Hè là trò chơi giải trí ẩm thực lành mạnh, không chủ đích thu thập dữ liệu cá nhân từ trẻ em dưới 13 tuổi (hoặc dưới độ tuổi đồng ý tối thiểu theo luật địa phương như 16 tuổi tại một số quốc gia EU). Nếu phụ huynh hoặc người giám hộ phát hiện trẻ đã liên kết tài khoản hoặc tải ảnh đại diện mà chưa có sự đồng ý, vui lòng liên hệ email hỗ trợ bên dưới để chúng tôi xoá dữ liệu ngay lập tức.',
                en: 'Sidewalk Grill is a wholesome culinary game and does not knowingly collect personal information from children under 13 (or the minimum age required in your jurisdiction, such as 16 in certain EEA states). If a parent or guardian believes a child has linked an account or uploaded an avatar without consent, please contact us below and we will promptly purge the data.',
              })}
            </p>
          </section>

          {/* 9. Updates & Contact */}
          <section id="contact" className="legal-card">
            <h2>{t({ vi: '9. Cập nhật chính sách & Thông tin liên hệ', en: '9. Policy Changes & Contact Us' })}</h2>
            <p>
              {t({
                vi: 'Khi bổ sung tính năng mới hoặc theo yêu cầu pháp lý, chúng tôi có thể cập nhật Chính sách Bảo mật này và ghi rõ ngày hiệu lực mới nhất ở đầu trang. Mọi thắc mắc về quyền riêng tư, bảo mật hoặc khiếu nại dữ liệu vui lòng liên hệ trực tiếp:',
                en: 'We may update this Privacy Policy as we add new features or adapt to legal requirements, always posting the revised Effective Date at the top of this page. For any privacy questions, security reports, or data requests, please reach out directly:',
              })}
            </p>
            <ul>
              <li><strong>{t({ vi: 'Nhà phát triển / Người kiểm soát dữ liệu:', en: 'Developer / Data Controller:' })}</strong> {GAME_META.developer}</li>
              <li><strong>Email:</strong> <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a></li>
              <li><strong>{t({ vi: 'Mã ứng dụng (Bundle ID):', en: 'App Bundle ID:' })}</strong> <code>{GAME_META.bundleId}</code></li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
