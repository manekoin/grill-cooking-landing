'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { GAME_META } from '@/lib/site';

export function TermsClient() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  const toc = [
    { id: 'acceptance', vi: '1. Chấp nhận điều khoản', en: '1. Acceptance of Terms' },
    { id: 'license', vi: '2. Quyền sử dụng & Chơi công bằng', en: '2. License & Fair Play' },
    { id: 'iap', vi: '3. Mua hàng trong game (IAP)', en: '3. In-App Purchases' },
    { id: 'ugc', vi: '4. Tên hiển thị & Ảnh đại diện', en: '4. User Content & Avatars' },
    { id: 'ip', vi: '5. Quyền sở hữu trí tuệ', en: '5. Intellectual Property' },
    { id: 'liability', vi: '6. Miễn trừ & Giới hạn trách nhiệm', en: '6. Availability & Liability' },
    { id: 'contact', vi: '7. Luật áp dụng & Liên hệ', en: '7. Governing Law & Contact' },
  ];

  return (
    <>
      <section className="legal-hero">
        <div className="container">
          <div className="section-kicker" style={{ backgroundColor: '#352319', color: '#f5c14a', borderColor: '#f5c14a' }}>
            ⚖️ {t({ vi: 'Điều khoản pháp lý chính thức', en: 'Official Legal Terms' })}
          </div>
          <h1>{t({ vi: 'Điều Khoản Sử Dụng (Terms of Service)', en: 'Terms of Service' })}</h1>
          <p style={{ maxWidth: 740, color: '#f1e6d2' }}>
            {t({
              vi: 'Các quy định về quyền sử dụng, chơi công bằng, giao dịch trong ứng dụng và chuẩn mực cộng đồng khi bạn trải nghiệm Quán Nướng Vỉa Hè.',
              en: 'Rules governing gameplay license, fair play, in-app purchases, and community standards when playing Sidewalk Grill.',
            })}
          </p>
          <div className="legal-meta">
            <span><strong>{t({ vi: 'Ứng dụng:', en: 'Application:' })}</strong> {GAME_META.nameVi} ({GAME_META.nameEn})</span>
            <span><strong>Bundle ID:</strong> <code>{GAME_META.bundleId}</code></span>
            <span><strong>{t({ vi: 'Hiệu lực:', en: 'Effective Date:' })}</strong> {isEn ? GAME_META.effectiveDateEn : GAME_META.effectiveDateVi}</span>
          </div>
        </div>
      </section>

      <div className="container legal-layout">
        <aside className="legal-toc" aria-label="Terms table of contents">
          <div className="legal-toc-title">{t({ vi: 'Mục lục', en: 'Contents' })}</div>
          <ul>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{isEn ? item.en : item.vi}</a>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '2px solid #e5d2b3', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link href="/privacy" className="btn btn-paper btn-sm">
              🛡️ {t({ vi: 'Chính sách Bảo mật', en: 'Privacy Policy' })}
            </Link>
            <Link href="/support" className="btn btn-ember btn-sm">
              💬 {t({ vi: 'Trang Hỗ trợ', en: 'Support & FAQ' })}
            </Link>
          </div>
        </aside>

        <div className="legal-content">
          <section id="acceptance" className="legal-card">
            <h2>{t({ vi: '1. Chấp nhận điều khoản', en: '1. Acceptance of Terms' })}</h2>
            <p>
              {t({
                vi: `Bằng việc tải xuống, cài đặt hoặc chơi Quán Nướng Vỉa Hè (Sidewalk Grill) do ${GAME_META.developer} phát hành, bạn đồng ý tuân thủ Điều khoản Sử dụng này cùng Chính sách Bảo mật của chúng tôi. Nếu bạn dưới 18 tuổi, hãy đảm bảo có sự đồng ý của phụ huynh hoặc người giám hộ trước khi thực hiện giao dịch mua hàng trong ứng dụng.`,
                en: `By downloading, installing, or playing Sidewalk Grill (Quán Nướng Vỉa Hè) published by ${GAME_META.developer}, you agree to these Terms of Service and our Privacy Policy. If you are under the age of majority in your region, please ensure a parent or legal guardian approves any in-app purchases.`,
              })}
            </p>
          </section>

          <section id="license" className="legal-card">
            <h2>{t({ vi: '2. Quyền sử dụng & Quy tắc Chơi công bằng', en: '2. Limited License & Fair Play' })}</h2>
            <p>
              {t({
                vi: 'Chúng tôi cấp cho bạn quyền sử dụng cá nhân, không độc quyền, không chuyển nhượng và phi thương mại để trải nghiệm trò chơi trên thiết bị iOS hoặc Android hợp pháp. Để bảo vệ môi trường Bảng Xếp Hạng công bằng, nghiêm cấm các hành vi:',
                en: 'We grant you a personal, non-exclusive, non-transferable, non-commercial license to play the game on authorized iOS and Android devices. To keep global leaderboards fair, you agree NOT to:',
              })}
            </p>
            <ul>
              <li>{t({ vi: 'Can thiệp bộ nhớ, chỉnh sửa tệp lưu để gian lận Xu, Kim cương, hạng sao hoặc điểm Bảng Xếp Hạng.', en: 'Tamper with game memory, modified APKs/IPAs, or save files to spoof Coins, Gems, Star Tiers, or leaderboard scores.' })}</li>
              <li>{t({ vi: 'Tấn công, quá tải (DDoS), khai thác lỗ hổng API hoặc giả mạo giao dịch biên lai thanh toán.', en: 'Attack, flood, scrape, or exploit our backend APIs or forge in-app purchase receipts.' })}</li>
              <li>{t({ vi: 'Dịch ngược, phân phối lại trái phép mã nguồn hoặc tài nguyên đồ hoạ của trò chơi.', en: 'Reverse-engineer or redistribute game source code or proprietary art assets without written permission.' })}</li>
            </ul>
            <p>
              {t({
                vi: 'Tài khoản vi phạm quy tắc công bằng có thể bị loại khỏi Bảng Xếp Hạng hoặc đình chỉ tính năng trực tuyến mà không cần báo trước.',
                en: 'Accounts found tampering with fair play may be removed from global leaderboards or restricted from online services.',
              })}
            </p>
          </section>

          <section id="iap" className="legal-card">
            <h2>{t({ vi: '3. Mua hàng trong ứng dụng (In-App Purchases) & Hoàn tiền', en: '3. In-App Purchases & Refunds' })}</h2>
            <p>
              {t({
                vi: 'Quán Nướng Vỉa Hè cho phép tải và chơi miễn phí. Một số vật phẩm tuỳ chọn (như Kim cương, Pass mùa, gói hỗ trợ) có thể mua thông qua Apple App Store hoặc Google Play. Tiền tệ ảo và vật phẩm trong game không có giá trị quy đổi thành tiền mặt ngoài đời thực và không thể chuyển nhượng giữa các tài khoản.',
                en: 'Sidewalk Grill is free to download and play. Optional digital items (such as Gems, Seasonal Pass, or starter bundles) are available via Apple App Store or Google Play. Virtual currency and items hold no real-world monetary value and cannot be transferred or redeemed for cash.',
              })}
            </p>
            <p>
              {t({
                vi: 'Mọi yêu cầu hoàn tiền đều tuân theo chính sách chính thức của Apple App Store (reportaproblem.apple.com) hoặc Google Play. Bạn có thể sử dụng nút Khôi phục giao dịch (Restore Purchases) trong màn Cài đặt bất kỳ lúc nào nếu đổi thiết bị.',
                en: 'All refund requests are handled directly under Apple App Store (reportaproblem.apple.com) or Google Play refund policies. Use the Restore Purchases button inside in-game Settings anytime when switching devices.',
              })}
            </p>
          </section>

          <section id="ugc" className="legal-card">
            <h2>{t({ vi: '4. Nội dung người dùng (Tên hiển thị & Ảnh đại diện)', en: '4. User-Generated Content (Display Names & Avatars)' })}</h2>
            <p>
              {t({
                vi: 'Khi bạn đặt tên quán hoặc tải ảnh đại diện tự cắt hiển thị trên Bảng Xếp Hạng, bạn chịu trách nhiệm về nội dung mình tải lên và cam kết không sử dụng hình ảnh hoặc ngôn từ:',
                en: 'When setting a shop display name or uploading a cropped avatar visible on leaderboards, you are responsible for your content and agree NOT to upload anything that is:',
              })}
            </p>
            <ul>
              <li>{t({ vi: 'Phản cảm, bạo lực, khiêu dâm, kích động thù hằn hoặc vi phạm pháp luật.', en: 'Obscene, sexually explicit, hateful, violent, harassing, or unlawful.' })}</li>
              <li>{t({ vi: 'Xâm phạm bản quyền, thương hiệu hoặc quyền riêng tư cá nhân của người khác.', en: 'Infringing third-party copyrights, trademarks, or another person’s privacy.' })}</li>
            </ul>
            <p>
              {t({
                vi: 'Chúng tôi có quyền gỡ bỏ ảnh đại diện hoặc đặt lại tên hiển thị vi phạm để duy trì cộng đồng game lành mạnh.',
                en: 'We reserve the right to remove offending avatars or reset inappropriate display names to keep the community welcoming.',
              })}
            </p>
          </section>

          <section id="ip" className="legal-card">
            <h2>{t({ vi: '5. Quyền sở hữu trí tuệ', en: '5. Intellectual Property' })}</h2>
            <p>
              {t({
                vi: `Toàn bộ tên thương hiệu, logo, hình vẽ nhân vật, món ăn, huy hiệu 1★–5★, âm thanh, giao diện và mã nguồn của Quán Nướng Vỉa Hè thuộc quyền sở hữu của ${GAME_META.developer} và được bảo hộ theo pháp luật về sở hữu trí tuệ.`,
                en: `All trademarks, logos, artwork, dishes, 1★–5★ badges, audio, UI design, and software code in Sidewalk Grill are owned by ${GAME_META.developer} and protected by applicable intellectual property laws.`,
              })}
            </p>
          </section>

          <section id="liability" className="legal-card">
            <h2>{t({ vi: '6. Tính sẵn sàng dịch vụ & Giới hạn trách nhiệm', en: '6. Service Availability & Limitation of Liability' })}</h2>
            <p>
              {t({
                vi: 'Trò chơi và dịch vụ đám mây được cung cấp theo hiện trạng ("as-is"). Chúng tôi luôn nỗ lực bảo đảm máy chủ ổn định và sao lưu định kỳ, nhưng có thể tạm bảo trì, cập nhật cân bằng lối chơi hoặc điều chỉnh tính năng trực tuyến khi cần thiết. Trong phạm vi tối đa pháp luật cho phép, nhà phát triển không chịu trách nhiệm cho các thiệt hại gián tiếp phát sinh từ việc gián đoạn mạng hoặc thiết bị người dùng.',
                en: 'The game and cloud services are provided on an "as-is" basis. While we strive for high uptime and regular backups, we may perform maintenance, rebalance gameplay, or update online features as needed. To the maximum extent permitted by law, we are not liable for indirect or consequential damages arising from network outages or user device issues.',
              })}
            </p>
          </section>

          <section id="contact" className="legal-card">
            <h2>{t({ vi: '7. Luật áp dụng & Liên hệ', en: '7. Governing Law & Contact' })}</h2>
            <p>
              {t({
                vi: 'Điều khoản này được điều chỉnh theo pháp luật Việt Nam (không làm ảnh hưởng đến các quyền bảo vệ người tiêu dùng bắt buộc tại quốc gia cư trú của bạn). Mọi câu hỏi hoặc báo cáo vi phạm xin gửi về:',
                en: 'These Terms are governed by the laws of Vietnam, without limiting mandatory consumer protection rights in your country of residence. For questions or reports, contact:',
              })}
            </p>
            <ul>
              <li><strong>{t({ vi: 'Nhà phát triển:', en: 'Developer:' })}</strong> {GAME_META.developer}</li>
              <li><strong>Email:</strong> <a href={`mailto:${GAME_META.email}`}>{GAME_META.email}</a></li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
