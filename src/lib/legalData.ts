import type { Lang, LocalizedText } from './i18n';
import { GAME_META } from './site';

export interface PrivacyRow {
  category: LocalizedText;
  details: LocalizedText;
  purpose: LocalizedText;
  status: LocalizedText;
  statusType: 'yes' | 'opt';
}

export const PRIVACY_TABLE: PrivacyRow[] = [
  {
    category: {
      vi: 'Định danh tài khoản',
      en: 'Account Identifiers',
      ko: '계정 식별자',
      th: 'ตัวระบุบัญชี',
      tl: 'Mga Account Identifier',
    },
    details: {
      vi: 'Mã Guest UUID cục bộ; hoặc mã định danh mật mã (sub / Player ID) khi liên kết Sign in with Apple, Google Sign-In hoặc Apple Game Center.',
      en: 'Local Guest UUID; or cryptographic subject ID (sub / Player ID) when you optionally link Sign in with Apple, Google Sign-In, or Apple Game Center.',
      ko: '로컬 게스트 UUID 또는 Apple로 로그인, Google 로그인, Game Center 연동 시 암호화 식별자(sub / Player ID).',
      th: 'รหัส Guest UUID ในเครื่อง หรือรหัสยืนยันตัวตนเข้ารหัส (sub / Player ID) เมื่อเชื่อม Sign in with Apple, Google Sign-In หรือ Game Center',
      tl: 'Lokal na Guest UUID; o cryptographic ID (sub / Player ID) kapag ni-link ang Sign in with Apple, Google Sign-In, o Game Center.',
    },
    purpose: {
      vi: 'Xác thực phiên chơi, đồng bộ tiến trình đa thiết bị và khôi phục quán khi đổi máy.',
      en: 'Authenticate sessions, sync progress across devices, and restore your shop on new hardware.',
      ko: '세션 인증, 기기 간 진행 상황 동기화 및 기기 변경 시 복구.',
      th: 'ยืนยันตัวตนเซสชัน ซิงค์ความคืบหน้าข้ามอุปกรณ์ และกู้คืนร้านเมื่อเปลี่ยนเครื่อง',
      tl: 'Pag-authenticate ng session, cloud sync sa ibang device, at pag-restore ng pwesto.',
    },
    status: { vi: 'Cần cho Cloud', en: 'Cloud Sync', ko: '클라우드 필수', th: 'สำหรับคลาวด์', tl: 'Para sa Cloud' },
    statusType: 'yes',
  },
  {
    category: {
      vi: 'Hồ sơ công khai & Ảnh đại diện',
      en: 'Public Profile & Avatar',
      ko: '공개 프로필 & 아바타',
      th: 'โปรไฟล์สาธารณะและรูปโปรไฟล์',
      tl: 'Public Profile at Avatar',
    },
    details: {
      vi: 'Tên hiển thị do bạn tự đặt và ảnh đại diện vuông 256×256 PNG tự chọn & cắt từ thư viện ảnh (đã xoá EXIF/GPS).',
      en: 'Player-chosen display name and an optional 256×256 square PNG avatar explicitly picked and cropped by you (EXIF/GPS stripped).',
      ko: '사용자가 설정한 닉네임 및 직접 선택·자르기한 256×256 PNG 프로필 사진(EXIF/GPS 자동 제거).',
      th: 'ชื่อร้านที่ผู้เล่นตั้งเอง และรูปโปรไฟล์สี่เหลี่ยม 256×256 PNG ที่เลือกและครอปเอง (ลบ EXIF/GPS แล้ว)',
      tl: 'Display name na pinili mo at opsyonal na 256×256 PNG avatar na ikaw mismo ang nag-crop (tinanggal ang EXIF/GPS).',
    },
    purpose: {
      vi: 'Hiển thị trên Bảng Xếp Hạng toàn cầu và khi người chơi khác ghé thăm quán của bạn.',
      en: 'Displayed on global leaderboards and when other players visit your shop showcase.',
      ko: '글로벌 랭킹 표시 및 다른 유저가 내 가게를 방문할 때 표시.',
      th: 'แสดงบนกระดานผู้นำระดับโลกและเมื่อผู้เล่นอื่นเข้ามาเยี่ยมชมร้านของคุณ',
      tl: 'Ipinapakita sa World Leaderboard at kapag bumibisita ang ibang manlalaro sa tindahan mo.',
    },
    status: { vi: 'Tuỳ chọn', en: 'Optional', ko: '선택 사항', th: 'ไม่บังคับ', tl: 'Opsyonal' },
    statusType: 'opt',
  },
  {
    category: {
      vi: 'Tiến trình & Lưu đám mây',
      en: 'Game Progress & Cloud Save',
      ko: '게임 진행 데이터 & 클라우드 저장',
      th: 'ความคืบหน้าเกมและเซฟคลาวด์',
      tl: 'Game Progress at Cloud Save',
    },
    details: {
      vi: 'Bản lưu JSON (ngày chơi, xu, kim cương, hạng sao 1★–5★, thực đơn, trang trí) và bản tóm tắt công khai đã lọc sạch cho tính năng Thăm quán.',
      en: 'Save JSON (day, coins, gems, 1★–5★ tier, recipes, decor) plus a sanitized public showcase DTO for Visit Top Shop.',
      ko: '저장 JSON(일차, 코인, 보석, 1★~5★ 등급, 메뉴, 인테리어) 및 민감 정보가 제거된 가게 방문 공개 데이터.',
      th: 'ไฟล์เซฟ JSON (วัน เหรียญ เพชร ระดับดาว 1★–5★ เมนู ของตกแต่ง) และข้อมูลสาธารณะที่คัดกรองแล้วสำหรับฟีเจอร์เยี่ยมชมร้าน',
      tl: 'Save JSON (araw, barya, gem, 1★–5★ tier, menu, decor) at nilinis na public showcase para sa Visit Top Shop.',
    },
    purpose: {
      vi: 'Sao lưu an toàn, Bảng Xếp Hạng Doanh thu & Kim cương, tính năng Thăm quán nhà top.',
      en: 'Safe cloud backup, Revenue & Gems leaderboards, and Visit Top Shop feature.',
      ko: '안전한 백업, 매출·보석 랭킹 및 랭커 가게 방문 기능 제공.',
      th: 'สำรองข้อมูลอย่างปลอดภัย กระดานผู้นำรายได้และเพชร และฟีเจอร์เยี่ยมชมร้านท็อป',
      tl: 'Ligtas na cloud backup, Revenue & Gems leaderboard, at Visit Top Shop.',
    },
    status: { vi: 'Vận hành game', en: 'App Functionality', ko: '핵심 기능', th: 'การทำงานของแอป', tl: 'Pangunahing Gamit' },
    statusType: 'yes',
  },
  {
    category: {
      vi: 'Biên lai giao dịch IAP',
      en: 'In-App Purchase Receipts',
      ko: '인앱 결제 영수증',
      th: 'ใบเสร็จการซื้อในแอป (IAP)',
      tl: 'Mga Resibo ng In-App Purchase',
    },
    details: {
      vi: 'Mã sản phẩm gói nạp và biên lai Apple StoreKit 2 / Google Play Billing xác thực qua RevenueCat (không bao giờ thấy thẻ ngân hàng).',
      en: 'Product SKUs and Apple StoreKit 2 / Google Play Billing receipts validated via RevenueCat (we never see payment cards).',
      ko: 'RevenueCat을 통해 검증되는 Apple StoreKit 2 / Google Play 결제 영수증(카드 정보는 절대 수집하지 않음).',
      th: 'รหัสสินค้าและใบเสร็จ Apple StoreKit 2 / Google Play Billing ที่ตรวจสอบผ่าน RevenueCat (ไม่เคยเห็นข้อมูลบัตร)',
      tl: 'Mga SKU at resibo mula Apple StoreKit 2 / Google Play Billing na bine-verify via RevenueCat (walang detalye ng card).',
    },
    purpose: {
      vi: 'Cấp vật phẩm đã mua, chống giả mạo biên lai và Khôi phục giao dịch (Restore Purchases).',
      en: 'Grant purchased items, prevent receipt tampering, and support Restore Purchases.',
      ko: '구매 아이템 지급, 영수증 위변조 방지 및 구매 복원 지원.',
      th: 'มอบไอเทมที่ซื้อ ป้องกันการปลอมใบเสร็จ และรองรับการกู้คืนการซื้อ',
      tl: 'Pagbibigay ng biniling item, pag-iwas sa pandaraya, at Restore Purchases.',
    },
    status: { vi: 'Chỉ khi nạp gói', en: 'Only on IAP', ko: '결제 시에만', th: 'เฉพาะเมื่อซื้อ', tl: 'Kapag Bumili Lang' },
    statusType: 'opt',
  },
  {
    category: {
      vi: 'Phân tích lối chơi & Ổn định',
      en: 'Gameplay Analytics & Stability',
      ko: '게임플레이 분석 & 안정성 진단',
      th: 'การวิเคราะห์การเล่นและความเสถียร',
      tl: 'Gameplay Analytics at Stability',
    },
    details: {
      vi: 'Sự kiện cân bằng game ẩn danh qua Firebase Analytics (kết thúc ca, hạng sao, phiên bản HĐH, báo cáo lỗi crash; không IDFA).',
      en: 'Aggregated balance telemetry via Firebase Analytics (shift summary, star milestones, OS version, crash logs; zero IDFA).',
      ko: 'Firebase Analytics를 통한 익명 통계(영업 종료, 별점 달성, OS 버전, 크래시 로그 — IDFA 추적 없음).',
      th: 'ข้อมูลสมดุลเกมแบบไม่ระบุตัวตนผ่าน Firebase Analytics (สรุปจบกะ ระดับดาว รุ่น OS และบันทึกข้อผิดพลาด — ไม่ใช้ IDFA)',
      tl: 'Aggregated gameplay events via Firebase Analytics (shift results, star milestones, OS version, crash logs; walang IDFA).',
    },
    purpose: {
      vi: 'Cân bằng kinh tế game, sửa lỗi crash và tối ưu mượt mà trên mọi thiết bị.',
      en: 'Balance game economy, fix crashes, and optimize performance across devices.',
      ko: '게임 밸런스 개선, 버그·크래시 수정 및 성능 최적화.',
      th: 'ปรับสมดุลเศรษฐกิจในเกม แก้ไขบั๊ก และเพิ่มความลื่นไหลบนทุกอุปกรณ์',
      tl: 'Pagbalanse ng ekonomiya ng game, pag-aayos ng crash, at mas smooth na performance.',
    },
    status: { vi: 'Ẩn danh', en: 'Aggregated', ko: '익명 집계', th: 'ไม่ระบุตัวตน', tl: 'Aggregated' },
    statusType: 'yes',
  },
];

export interface PrivacyCopy {
  kicker: string;
  h1: string;
  lead: string;
  tocTitle: string;
  toc: { id: string; label: string }[];
  sec1Title: string;
  sec1P1: string;
  sec1P2: string;
  coreCallout: string;
  sec2Title: string;
  sec2Intro: string;
  thCat: string;
  thDet: string;
  thPurp: string;
  thReq: string;
  sec3Title: string;
  sec3Items: { bold: string; text: string }[];
  sec4Title: string;
  sec4Intro: string;
  sec4Bullets: { bold: string; text: string }[];
  sec5Title: string;
  sec5Bullets: { bold: string; text: string }[];
  sec6Title: string;
  sec6Intro: string;
  thProv: string;
  thRole: string;
  thPolicy: string;
  providers: { name: string; role: string; url: string; label: string }[];
  sec7Title: string;
  sec7Intro: string;
  sec7Sub: string;
  sec7Steps: { bold: string; text: string }[];
  sec7Warn: string;
  sec8Title: string;
  sec8Text: string;
  sec9Title: string;
  sec9Text: string;
}

export const PRIVACY_COPY: Record<Lang, PrivacyCopy> = {
  vi: {
    kicker: 'Chính sách chính thức · App Store & Google Play',
    h1: 'Chính Sách Bảo Mật & An Toàn Dữ Liệu',
    lead: 'Tài liệu này giải thích minh bạch cách Quán Nướng Vỉa Hè thu thập, sử dụng, bảo vệ và xoá dữ liệu người chơi trên nền tảng iOS, Android và hệ thống máy chủ đám mây.',
    tocTitle: 'Mục lục nhanh',
    toc: [
      { id: 'overview', label: '1. Tổng quan & Chủ thể dữ liệu' },
      { id: 'data-collected', label: '2. Dữ liệu chúng tôi thu thập' },
      { id: 'not-collected', label: '3. Dữ liệu KHÔNG thu thập' },
      { id: 'avatar-r2', label: '4. Ảnh đại diện & Cloudflare R2' },
      { id: 'security', label: '5. Kiến trúc bảo mật & Mã hoá' },
      { id: 'subprocessors', label: '6. Đối tác hạ tầng & Bên thứ ba' },
      { id: 'retention-rights', label: '7. Lưu trữ, Quyền & Xoá tài khoản' },
      { id: 'children', label: '8. Quyền riêng tư trẻ em' },
      { id: 'contact', label: '9. Cập nhật & Liên hệ' },
    ],
    sec1Title: '1. Tổng quan & Chủ thể kiểm soát dữ liệu',
    sec1P1: `${GAME_META.developer} ("chúng tôi") là nhà phát triển và vận hành trò chơi di động Quán Nướng Vỉa Hè (Sidewalk Grill, mã gói ${GAME_META.bundleId}) trên Apple iOS và Google Android.`,
    sec1P2: 'Trò chơi ưu tiên chơi ngoại tuyến (Offline-First) và thu thập dữ liệu tối thiểu: bạn có thể mở quán ngay bằng chế độ Khách (Guest) mà không cần đăng nhập. Các tính năng trực tuyến tuỳ chọn (lưu đám mây, bảng xếp hạng, thăm quán top, ảnh đại diện tự cắt) chỉ xử lý đúng phần dữ liệu tối thiểu cần thiết.',
    coreCallout: 'Cam kết cốt lõi: Quán Nướng Vỉa Hè KHÔNG tích hợp mạng quảng cáo bên thứ ba, KHÔNG dùng Facebook SDK, KHÔNG theo dõi chéo ứng dụng (IDFA) và KHÔNG bao giờ bán dữ liệu người chơi.',
    sec2Title: '2. Danh mục dữ liệu thu thập & mục đích sử dụng',
    sec2Intro: 'Bảng dưới đây ánh xạ đầy đủ từng hạng mục dữ liệu theo nhãn Apple App Store Privacy và Google Play Data Safety:',
    thCat: 'Loại dữ liệu',
    thDet: 'Chi tiết kỹ thuật',
    thPurp: 'Mục đích',
    thReq: 'Trạng thái',
    sec3Title: '3. Dữ liệu chúng tôi TUYỆT ĐỐI KHÔNG thu thập',
    sec3Items: [
      { bold: 'Thông tin thẻ ngân hàng / thanh toán:', text: 'Mọi giao dịch IAP do Apple App Store hoặc Google Play xử lý trực tiếp. Chúng tôi không bao giờ thấy số thẻ hay tài khoản ngân hàng của bạn.' },
      { bold: 'GPS chính xác, Danh bạ, Tin nhắn, Micro, Camera nền:', text: 'Trò chơi không xin các quyền nhạy cảm này và không theo dõi vị trí thực tế.' },
      { bold: 'Quét thư viện ảnh:', text: 'Khi đổi ảnh đại diện, game chỉ gọi bộ chọn ảnh hệ thống (iOS PHPicker / Android Photo Picker) và chỉ nhận đúng 1 ảnh bạn bấm chọn.' },
      { bold: 'Theo dõi quảng cáo (IDFA / AdTech / Facebook SDK):', text: 'Không tích hợp SDK quảng cáo và không chia sẻ dữ liệu với môi giới dữ liệu.' },
    ],
    sec4Title: '4. Cơ chế Ảnh Đại Diện Tự Cắt & Cloudflare R2',
    sec4Intro: 'Người chơi có thể tuỳ chọn đặt ảnh đại diện hiển thị trên Bảng Xếp Hạng với quy trình bảo vệ riêng tư nghiêm ngặt:',
    sec4Bullets: [
      { bold: 'Cắt ảnh ngay trên thiết bị:', text: 'Bạn tự kéo và phóng to chọn vùng cắt vuông ngay trên máy; chỉ duy nhất ảnh vuông 256×256 PNG cuối cùng được tải lên.' },
      { bold: 'Tự động xoá EXIF & toạ độ GPS:', text: 'Quá trình mã hoá lại thành PNG sạch loại bỏ hoàn toàn thông tin máy ảnh, ngày chụp và toạ độ GPS gốc.' },
      { bold: 'Kiểm duyệt định dạng & lưu Cloudflare R2:', text: 'Máy chủ kiểm tra chặt chữ ký tệp ảnh và dung lượng trước khi lưu lên kho đối tượng riêng Cloudflare R2 (quannuong-media).' },
      { bold: 'Gỡ bỏ tức thì:', text: 'Khi đổi ảnh mới hoặc xoá tài khoản, hệ thống xoá đối tượng ảnh cũ khỏi Cloudflare R2.' },
    ],
    sec5Title: '5. Kiến trúc bảo mật & Biện pháp bảo vệ kỹ thuật',
    sec5Bullets: [
      { bold: 'Mã hoá đường truyền TLS 1.3:', text: '100% kết nối tới máy chủ API (https://api-grill.polove.app) và CDN Cloudflare R2 đều bắt buộc HTTPS/TLS 1.3.' },
      { bold: 'Xác thực mật mã JWT & JWKS:', text: 'Token Apple, Google và Game Center được kiểm chứng chữ ký công khai trực tiếp tại máy chủ (JWKS/OIDC) trước khi cấp phiên JWT ngắn hạn.' },
      { bold: 'Cô lập cơ sở dữ liệu & phân quyền tối thiểu:', text: 'PostgreSQL và Redis chạy trong mạng nội bộ riêng biệt; khoá API Cloudflare R2 chỉ giới hạn đúng 1 bucket duy nhất.' },
      { bold: 'Lọc sạch dữ liệu công khai (Sanitized DTO):', text: 'Tính năng Thăm quán top chỉ trả về tên quán, ảnh đại diện, hạng sao, trang trí và thực đơn — tuyệt đối không lộ email hay token.' },
    ],
    sec6Title: '6. Đối tác hạ tầng & Dịch vụ bên thứ ba',
    sec6Intro: 'Chúng tôi chỉ sử dụng các nhà cung cấp hạ tầng uy tín đạt chuẩn bảo mật quốc tế cho chức năng cốt lõi:',
    thProv: 'Nhà cung cấp',
    thRole: 'Vai trò trong game',
    thPolicy: 'Chính sách bảo mật',
    providers: [
      { name: 'Apple Inc.', role: 'Sign in with Apple, Game Center, StoreKit 2 IAP', url: 'https://www.apple.com/legal/privacy/', label: 'apple.com/legal/privacy' },
      { name: 'Google LLC', role: 'Google Sign-In, Google Play Billing, Firebase Analytics (không quảng cáo)', url: 'https://policies.google.com/privacy', label: 'policies.google.com/privacy' },
      { name: 'RevenueCat Inc.', role: 'Xác thực biên lai nạp gói & Khôi phục giao dịch đa nền tảng', url: 'https://www.revenuecat.com/privacy/', label: 'revenuecat.com/privacy' },
      { name: 'Cloudflare Inc. (R2)', role: 'Lưu trữ & phân phối ảnh đại diện 256×256 PNG qua CDN toàn cầu', url: 'https://www.cloudflare.com/privacypolicy/', label: 'cloudflare.com/privacypolicy' },
    ],
    sec7Title: '7. Thời gian lưu trữ, Quyền người dùng & Xoá tài khoản',
    sec7Intro: 'Chúng tôi chỉ lưu giữ dữ liệu khi tài khoản còn hoạt động. Theo Nghị định 13/2023/NĐ-CP, GDPR, CCPA và chính sách Apple/Google, bạn có toàn quyền truy cập, chỉnh sửa hoặc xoá vĩnh viễn dữ liệu bất kỳ lúc nào.',
    sec7Sub: 'Cách xoá tài khoản & toàn bộ dữ liệu',
    sec7Steps: [
      { bold: 'Xoá ngay 1 chạm trong game (Khuyên dùng):', text: 'Mở Quán Nướng Vỉa Hè → chạm Cài đặt (⚙️) → chọn Xoá tài khoản và xác nhận. Hệ thống lập tức thu hồi phiên và xoá sạch hồ sơ, bản lưu đám mây, điểm xếp hạng và ảnh đại diện trên Cloudflare R2.' },
      { bold: 'Gửi yêu cầu qua Email (nếu đã gỡ game):', text: `Gửi email về ${GAME_META.email} với tiêu đề [Delete Account] Quán Nướng Vỉa Hè kèm tên quán hoặc tài khoản liên kết. Xoá hoàn tất trong vòng 7 ngày làm việc.` },
    ],
    sec7Warn: 'Lưu ý: Sau khi xoá tài khoản vĩnh viễn, tiến trình quán và thứ hạng không thể khôi phục. Các giao dịch cửa hàng tuân theo chính sách Apple App Store / Google Play.',
    sec8Title: '8. Quyền riêng tư đối với trẻ em',
    sec8Text: 'Trò chơi không chủ đích thu thập dữ liệu cá nhân từ trẻ em dưới 13 tuổi (hoặc dưới độ tuổi đồng ý tối thiểu tại địa phương như 16 tuổi ở EU). Nếu phụ huynh phát hiện trẻ đã liên kết tài khoản hoặc tải ảnh đại diện chưa được cho phép, hãy liên hệ email hỗ trợ để chúng tôi xoá ngay lập tức.',
    sec9Title: '9. Cập nhật chính sách & Thông tin liên hệ',
    sec9Text: 'Khi bổ sung tính năng mới hoặc cập nhật pháp lý, chúng tôi sẽ ghi rõ ngày hiệu lực mới nhất ở đầu trang. Mọi câu hỏi về quyền riêng tư và bảo mật vui lòng liên hệ trực tiếp:',
  },

  en: {
    kicker: 'Official Policy · App Store & Google Play',
    h1: 'Privacy Policy & Data Security',
    lead: 'This policy transparently explains how Sidewalk Grill (Quán Nướng Vỉa Hè) collects, uses, safeguards, and deletes player data across iOS, Android, and our cloud services.',
    tocTitle: 'Quick Contents',
    toc: [
      { id: 'overview', label: '1. Overview & Controller' },
      { id: 'data-collected', label: '2. Data We Collect' },
      { id: 'not-collected', label: '3. What We Never Collect' },
      { id: 'avatar-r2', label: '4. Custom Avatar & R2' },
      { id: 'security', label: '5. Security Architecture' },
      { id: 'subprocessors', label: '6. Third-Party Services' },
      { id: 'retention-rights', label: '7. Retention & Deletion' },
      { id: 'children', label: '8. Children’s Privacy' },
      { id: 'contact', label: '9. Updates & Contact' },
    ],
    sec1Title: '1. Overview & Data Controller',
    sec1P1: `${GAME_META.developer} ("we", "us") develops and operates the mobile game Sidewalk Grill (Vietnamese title: Quán Nướng Vỉa Hè, bundle identifier ${GAME_META.bundleId}) on Apple iOS and Google Android.`,
    sec1P2: 'We build around data minimization and offline-first play: you can start immediately as a local Guest without signing in. Optional online features (cloud backup, global leaderboards, Visit Top Shop, and custom cropped avatars) process only the minimum data needed.',
    coreCallout: 'Core Commitment: Sidewalk Grill contains NO third-party ad networks, NO Facebook SDK, NO cross-app ad tracking (IDFA), and we NEVER sell or rent player data.',
    sec2Title: '2. Data We Collect & Why',
    sec2Intro: 'The table below maps every data category to Apple App Store Privacy Nutrition Labels and Google Play Data Safety disclosures:',
    thCat: 'Data Category',
    thDet: 'Specific Details',
    thPurp: 'Purpose',
    thReq: 'Requirement',
    sec3Title: '3. Data We Strictly DO NOT Collect',
    sec3Items: [
      { bold: 'Credit card or banking details:', text: 'All purchases are processed exclusively by Apple App Store or Google Play. We never see or store payment card numbers.' },
      { bold: 'Precise GPS, Contacts, SMS, Microphone, or background Camera:', text: 'The game never requests these permissions and never tracks your physical location.' },
      { bold: 'Photo library scanning:', text: 'When updating your avatar, the game opens the native OS picker (iOS PHPicker / Android Photo Picker) and receives only the single photo you choose.' },
      { bold: 'Cross-app ad tracking (IDFA / AdTech / Facebook SDK):', text: 'Zero ad SDKs embedded and no sharing with data brokers.' },
    ],
    sec4Title: '4. Custom Cropped Avatar & Cloudflare R2 Storage',
    sec4Intro: 'Players may optionally set a custom chef avatar for leaderboards using a privacy-first pipeline:',
    sec4Bullets: [
      { bold: 'On-device interactive cropping:', text: 'You pan and zoom directly on your device; only the final cropped 256×256 square PNG is uploaded.' },
      { bold: 'EXIF & GPS metadata stripping:', text: 'Re-encoding to a fresh PNG automatically strips camera metadata, timestamps, and original GPS coordinates.' },
      { bold: 'Server validation & Cloudflare R2:', text: 'Our API enforces strict magic-byte and size checks before storing the PNG in dedicated Cloudflare R2 object storage (quannuong-media).' },
      { bold: 'Instant removal:', text: 'Replacing your avatar or deleting your account removes previous references and purges the object from Cloudflare R2.' },
    ],
    sec5Title: '5. Security Architecture & Technical Safeguards',
    sec5Bullets: [
      { bold: 'TLS 1.3 Encryption in Transit:', text: '100% of traffic to our API backend (https://api-grill.polove.app) and Cloudflare R2 CDN enforces HTTPS/TLS 1.3.' },
      { bold: 'Cryptographic JWT & JWKS Verification:', text: 'Apple, Google, and Game Center identity tokens are verified server-side against official JWKS endpoints before issuing short-lived JWT sessions.' },
      { bold: 'Database Isolation & Least Privilege:', text: 'PostgreSQL and Redis run on isolated private interfaces; Cloudflare R2 API credentials are scoped to a single media bucket.' },
      { bold: 'Sanitized Public Showcase DTOs:', text: 'Visit Top Shop returns only shop name, avatar URL, star tier, decor, and menu — never emails, tokens, or internal IDs.' },
    ],
    sec6Title: '6. Infrastructure & Third-Party Service Providers',
    sec6Intro: 'We rely strictly on reputable, industry-standard providers solely to deliver core game functionality:',
    thProv: 'Provider',
    thRole: 'Role in Game',
    thPolicy: 'Privacy Policy',
    providers: [
      { name: 'Apple Inc.', role: 'Sign in with Apple, Game Center, StoreKit 2 IAP', url: 'https://www.apple.com/legal/privacy/', label: 'apple.com/legal/privacy' },
      { name: 'Google LLC', role: 'Google Sign-In, Google Play Billing, Firebase Analytics (no ads)', url: 'https://policies.google.com/privacy', label: 'policies.google.com/privacy' },
      { name: 'RevenueCat Inc.', role: 'Cross-platform IAP receipt validation & Restore Purchases', url: 'https://www.revenuecat.com/privacy/', label: 'revenuecat.com/privacy' },
      { name: 'Cloudflare Inc. (R2)', role: 'Object storage & global CDN for cropped 256×256 PNG avatars', url: 'https://www.cloudflare.com/privacypolicy/', label: 'cloudflare.com/privacypolicy' },
    ],
    sec7Title: '7. Data Retention, Your Rights & Account Deletion',
    sec7Intro: 'We retain cloud saves, rankings, and avatars only while your account is active. Under GDPR, CCPA/CPRA, Vietnam Decree 13/2023, and Apple/Google rules, you may access, correct, or permanently delete your data anytime.',
    sec7Sub: 'How to Delete Your Account & Data',
    sec7Steps: [
      { bold: 'Instant 1-Tap In-App Deletion (Recommended):', text: 'Open Sidewalk Grill → tap Settings (⚙️) on the Title screen → choose Delete Account and confirm. Active sessions are revoked and your profile, cloud save, leaderboard entry, and Cloudflare R2 avatar are purged immediately.' },
      { bold: 'Email Request (if already uninstalled):', text: `Email ${GAME_META.email} with subject [Delete Account] Sidewalk Grill and your display name or linked account ID. Completed within 7 business days.` },
    ],
    sec7Warn: 'Note: Permanent account deletion is irreversible — shop progression and rankings cannot be recovered. Store purchases remain governed by Apple App Store / Google Play policies.',
    sec8Title: '8. Children’s Privacy',
    sec8Text: 'Sidewalk Grill does not knowingly collect personal data from children under 13 (or the minimum consent age in your jurisdiction, e.g., 16 in certain EEA states). Parents or guardians may email us anytime for immediate removal.',
    sec9Title: '9. Policy Updates & Contact Us',
    sec9Text: 'We may update this Privacy Policy as features evolve, posting the latest Effective Date at the top. For privacy inquiries, security disclosures, or data requests, contact:',
  },

  ko: {
    kicker: '공식 정책 · App Store & Google Play',
    h1: '개인정보처리방침 및 데이터 보안',
    lead: '본 방침은 길거리 꼬치구이(Sidewalk Grill)가 iOS, Android 및 클라우드 서버에서 플레이어 데이터를 어떻게 수집·이용·보호·삭제하는지 투명하게 안내합니다.',
    tocTitle: '빠른 목차',
    toc: [
      { id: 'overview', label: '1. 개요 및 개인정보 책임자' },
      { id: 'data-collected', label: '2. 수집하는 데이터 항목' },
      { id: 'not-collected', label: '3. 수집하지 않는 데이터' },
      { id: 'avatar-r2', label: '4. 프로필 사진 & Cloudflare R2' },
      { id: 'security', label: '5. 보안 아키텍처 및 암호화' },
      { id: 'subprocessors', label: '6. 제3자 인프라 서비스' },
      { id: 'retention-rights', label: '7. 보관 기간 및 계정 삭제' },
      { id: 'children', label: '8. 아동 개인정보 보호' },
      { id: 'contact', label: '9. 변경 안내 및 문의처' },
    ],
    sec1Title: '1. 개요 및 개인정보 처리 주체',
    sec1P1: `${GAME_META.developer}("당사")는 Apple iOS 및 Google Android용 모바일 게임 길거리 꼬치구이(영문명: Sidewalk Grill, 패키지 ID: ${GAME_META.bundleId})를 개발 및 운영합니다.`,
    sec1P2: '당사는 데이터 최소화 및 오프라인 우선(Offline-First) 원칙을 따릅니다. 로그인 없이 게스트로 즉시 플레이할 수 있으며, 클라우드 백업·글로벌 랭킹·맛집 방문·커스텀 아바타 등 선택 기능에만 최소한의 데이터를 처리합니다.',
    coreCallout: '핵심 약속: 길거리 꼬치구이는 제3자 광고 네트워크, Facebook SDK, 앱 간 광고 추적(IDFA)을 일절 포함하지 않으며, 플레이어 데이터를 절대 판매하지 않습니다.',
    sec2Title: '2. 수집하는 데이터 및 이용 목적',
    sec2Intro: '아래 표는 Apple App Store 개인정보 라벨 및 Google Play 데이터 보안 기준에 맞춰 모든 항목을 공개합니다:',
    thCat: '데이터 유형',
    thDet: '세부 내용',
    thPurp: '이용 목적',
    thReq: '필수 여부',
    sec3Title: '3. 절대 수집하지 않는 데이터',
    sec3Items: [
      { bold: '신용카드 및 결제 계좌 정보:', text: '모든 인앱 결제는 Apple App Store 또는 Google Play가 직접 처리하며 당사는 카드 번호를 절대 열람·저장하지 않습니다.' },
      { bold: '정밀 GPS 위치, 연락처, 문자, 마이크, 백그라운드 카메라:', text: '해당 민감 권한을 요청하지 않으며 실제 위치를 추적하지 않습니다.' },
      { bold: '사진첩 전체 스캔:', text: '아바타 변경 시 OS 기본 사진 선택기(iOS PHPicker / Android Photo Picker)를 통해 사용자가 직접 고른 1장의 이미지만 전달받습니다.' },
      { bold: '광고 추적(IDFA / AdTech / Facebook SDK):', text: '광고 SDK를 탑재하지 않으며 데이터 브로커와 정보를 공유하지 않습니다.' },
    ],
    sec4Title: '4. 커스텀 프로필 사진 및 Cloudflare R2 저장 방식',
    sec4Intro: '랭킹에 표시되는 셰프 프로필 사진은 철저한 프라이버시 보호 절차로 처리됩니다:',
    sec4Bullets: [
      { bold: '기기 내 직접 자르기:', text: '사용자가 기기 화면에서 직접 확대·이동해 잘라낸 최종 256×256 정사각형 PNG만 업로드됩니다.' },
      { bold: 'EXIF 및 GPS 메타데이터 자동 제거:', text: '깨끗한 PNG로 재인코딩하는 과정에서 원본 카메라 정보, 촬영 시각, GPS 좌표가 완전히 삭제됩니다.' },
      { bold: '서버 검증 및 Cloudflare R2 저장:', text: '파일 시그니처와 용량 제한을 엄격히 검증한 뒤 전용 Cloudflare R2 버킷(quannuong-media)에 저장합니다.' },
      { bold: '즉시 삭제:', text: '사진을 교체하거나 계정을 삭제하면 기존 프로필 이미지가 Cloudflare R2에서 즉시 제거됩니다.' },
    ],
    sec5Title: '5. 보안 아키텍처 및 기술적 보호 조치',
    sec5Bullets: [
      { bold: 'TLS 1.3 전송 구간 암호화:', text: '게임 클라이언트와 API 서버(https://api-grill.polove.app) 및 Cloudflare R2 CDN 간 모든 통신은 HTTPS/TLS 1.3으로 암호화됩니다.' },
      { bold: '암호화 JWT 및 JWKS 검증:', text: 'Apple, Google, Game Center 로그인 토큰은 서버에서 공식 JWKS 공개키로 검증한 후 단기 JWT 세션을 발급합니다.' },
      { bold: '데이터베이스 격리 및 최소 권한:', text: 'PostgreSQL과 Redis는 내부 전용 네트워크에 격리되며 Cloudflare R2 API 키는 단일 미디어 버킷으로 권한이 제한됩니다.' },
      { bold: '공개 데이터 정제(Sanitized DTO):', text: '가게 방문 기능은 가게 이름, 아바타 URL, 별점, 인테리어, 메뉴만 반환하며 이메일이나 인증 토큰은 절대 노출하지 않습니다.' },
    ],
    sec6Title: '6. 제3자 인프라 및 서비스 제공업체',
    sec6Intro: '게임의 핵심 기능을 안정적으로 제공하기 위해 국제 보안 표준을 충족하는 파트너만 사용합니다:',
    thProv: '제공업체',
    thRole: '역할',
    thPolicy: '개인정보처리방침',
    providers: [
      { name: 'Apple Inc.', role: 'Apple로 로그인, Game Center, StoreKit 2 인앱 결제', url: 'https://www.apple.com/legal/privacy/', label: 'apple.com/legal/privacy' },
      { name: 'Google LLC', role: 'Google 로그인, Google Play 결제, Firebase Analytics(광고 없음)', url: 'https://policies.google.com/privacy', label: 'policies.google.com/privacy' },
      { name: 'RevenueCat Inc.', role: '크로스 플랫폼 인앱 결제 영수증 검증 및 구매 복원', url: 'https://www.revenuecat.com/privacy/', label: 'revenuecat.com/privacy' },
      { name: 'Cloudflare Inc. (R2)', role: '256×256 PNG 아바타 오브젝트 스토리지 및 글로벌 CDN', url: 'https://www.cloudflare.com/privacypolicy/', label: 'cloudflare.com/privacypolicy' },
    ],
    sec7Title: '7. 데이터 보관 기간, 이용자 권리 및 계정 삭제',
    sec7Intro: '계정이 활성화된 동안에만 클라우드 저장, 랭킹, 아바타를 보관합니다. 관련 개인정보 보호법 및 스토어 정책에 따라 언제든 데이터 열람·수정·영구 삭제를 요청할 수 있습니다.',
    sec7Sub: '계정 및 모든 데이터 삭제 방법',
    sec7Steps: [
      { bold: '앱 내 원터치 즉시 삭제(권장):', text: '길거리 꼬치구이 실행 → 타이틀 화면 설정(⚙️) → 계정 삭제 선택 및 확인. 즉시 세션이 만료되며 계정, 클라우드 저장, 랭킹 기록, Cloudflare R2 아바타가 영구 삭제됩니다.' },
      { bold: '이메일 삭제 요청(앱 삭제 후):', text: `${GAME_META.email}로 제목 [Delete Account] Sidewalk Grill과 함께 닉네임 또는 연동 계정 ID를 보내주시면 영업일 기준 7일 이내에 영구 삭제합니다.` },
    ],
    sec7Warn: '주의: 계정 영구 삭제는 되돌릴 수 없으며 진행 데이터와 랭킹을 복구할 수 없습니다. 스토어 결제 내역은 Apple App Store / Google Play 정책을 따릅니다.',
    sec8Title: '8. 아동의 개인정보 보호',
    sec8Text: '본 게임은 만 13세 미만(또는 대한민국 만 14세 미만 등 현지 법정 동의 연령 미만) 아동의 개인정보를 의도적으로 수집하지 않습니다. 법정대리인이 아동의 계정 연동 또는 사진 업로드를 확인한 경우 이메일로 연락해 주시면 즉시 삭제하겠습니다.',
    sec9Title: '9. 정책 변경 안내 및 문의처',
    sec9Text: '기능 추가나 법령 변경 시 상단 시행일을 갱신하여 공지합니다. 개인정보 및 보안 관련 문의는 아래로 연락해 주세요:',
  },

  th: {
    kicker: 'นโยบายอย่างเป็นทางการ · App Store & Google Play',
    h1: 'นโยบายความเป็นส่วนตัวและความปลอดภัยข้อมูล',
    lead: 'เอกสารนี้อธิบายอย่างโปร่งใสว่าเกม ปิ้งย่างริมทาง (Sidewalk Grill) จัดเก็บ ใช้งาน ปกป้อง และลบข้อมูลผู้เล่นบน iOS, Android และเซิร์ฟเวอร์คลาวด์อย่างไร',
    tocTitle: 'สารบัญด่วน',
    toc: [
      { id: 'overview', label: '1. ภาพรวมและผู้ควบคุมข้อมูล' },
      { id: 'data-collected', label: '2. ข้อมูลที่เราจัดเก็บ' },
      { id: 'not-collected', label: '3. ข้อมูลที่เราไม่จัดเก็บ' },
      { id: 'avatar-r2', label: '4. รูปโปรไฟล์ & Cloudflare R2' },
      { id: 'security', label: '5. สถาปัตยกรรมความปลอดภัย' },
      { id: 'subprocessors', label: '6. ผู้ให้บริการโครงสร้างพื้นฐาน' },
      { id: 'retention-rights', label: '7. การเก็บรักษาและลบบัญชี' },
      { id: 'children', label: '8. ความเป็นส่วนตัวของเด็ก' },
      { id: 'contact', label: '9. การอัปเดตและติดต่อเรา' },
    ],
    sec1Title: '1. ภาพรวมและผู้ควบคุมข้อมูล',
    sec1P1: `${GAME_META.developer} ("เรา") เป็นผู้พัฒนาและดูแลเกมมือถือ ปิ้งย่างริมทาง (Sidewalk Grill, รหัสแพ็กเกจ ${GAME_META.bundleId}) สำหรับ Apple iOS และ Google Android`,
    sec1P2: 'เกมออกแบบให้เล่นแบบออฟไลน์ได้ก่อน (Offline-First) และเก็บข้อมูลให้น้อยที่สุด คุณเริ่มเล่นแบบผู้เยี่ยมชม (Guest) ได้ทันทีโดยไม่ต้องล็อกอิน ฟีเจอร์ออนไลน์เสริม (เซฟคลาวด์ กระดานผู้นำ เยี่ยมชมร้านท็อป และรูปโปรไฟล์) จะประมวลผลเฉพาะข้อมูลเท่าที่จำเป็นเท่านั้น',
    coreCallout: 'คำมั่นสัญญาหลัก: เกม ปิ้งย่างริมทาง ไม่มีเครือข่ายโฆษณาภายนอก ไม่มี Facebook SDK ไม่ติดตามข้ามแอป (IDFA) และไม่ขายข้อมูลผู้เล่นโดยเด็ดขาด',
    sec2Title: '2. ข้อมูลที่เราจัดเก็บและวัตถุประสงค์',
    sec2Intro: 'ตารางด้านล่างแสดงประเภทข้อมูลทั้งหมดให้สอดคล้องกับ Apple App Store Privacy และ Google Play Data Safety:',
    thCat: 'ประเภทข้อมูล',
    thDet: 'รายละเอียดทางเทคนิค',
    thPurp: 'วัตถุประสงค์',
    thReq: 'สถานะ',
    sec3Title: '3. ข้อมูลที่เราไม่จัดเก็บอย่างเด็ดขาด',
    sec3Items: [
      { bold: 'ข้อมูลบัตรเครดิตหรือบัญชีธนาคาร:', text: 'การซื้อในแอปทั้งหมดดำเนินการโดย Apple App Store หรือ Google Play โดยตรง เราไม่เคยเห็นหรือเก็บหมายเลขบัตรของคุณ' },
      { bold: 'ตำแหน่ง GPS แม่นยำ รายชื่อติดต่อ SMS ไมโครโฟน หรือกล้องเบื้องหลัง:', text: 'เกมไม่ขอสิทธิ์ที่ละเอียดอ่อนเหล่านี้และไม่ติดตามตำแหน่งจริงของคุณ' },
      { bold: 'การสแกนคลังรูปภาพ:', text: 'เมื่อเปลี่ยนรูปโปรไฟล์ เกมใช้ตัวเลือกรูปของระบบ (iOS PHPicker / Android Photo Picker) และได้รับเฉพาะรูปเดียวที่คุณกดเลือก' },
      { bold: 'การติดตามเพื่อโฆษณา (IDFA / AdTech / Facebook SDK):', text: 'ไม่มี SDK โฆษณาและไม่แบ่งปันข้อมูลให้ตัวกลางข้อมูล' },
    ],
    sec4Title: '4. รูปโปรไฟล์ที่ครอปเองและการจัดเก็บบน Cloudflare R2',
    sec4Intro: 'ผู้เล่นสามารถตั้งรูปโปรไฟล์ร้านเพื่อแสดงบนกระดานผู้นำผ่านกระบวนการที่ปลอดภัย:',
    sec4Bullets: [
      { bold: 'ครอปรูปบนเครื่องของคุณเอง:', text: 'คุณเลื่อนและซูมกรอบสี่เหลี่ยมบนอุปกรณ์ได้เอง มีเพียงไฟล์ PNG สี่เหลี่ยมขนาด 256×256 สุดท้ายเท่านั้นที่ถูกอัปโหลด' },
      { bold: 'ลบข้อมูล EXIF และพิกัด GPS อัตโนมัติ:', text: 'การเข้ารหัสเป็นไฟล์ PNG ใหม่จะล้างข้อมูลกล้อง เวลาถ่าย และพิกัด GPS เดิมออกทั้งหมดก่อนส่งขึ้นเซิร์ฟเวอร์' },
      { bold: 'ตรวจสอบไฟล์และจัดเก็บบน Cloudflare R2:', text: 'เซิร์ฟเวอร์ตรวจสอบชนิดไฟล์และขนาดอย่างเข้มงวดก่อนเก็บไว้ใน Cloudflare R2 (quannuong-media)' },
      { bold: 'ลบทันทีเมื่อเปลี่ยนหรือลบบัญชี:', text: 'เมื่อเปลี่ยนรูปใหม่หรือลบบัญชี ไฟล์รูปเดิมจะถูกลบออกจาก Cloudflare R2 ทันที' },
    ],
    sec5Title: '5. สถาปัตยกรรมความปลอดภัยและมาตรการป้องกัน',
    sec5Bullets: [
      { bold: 'เข้ารหัสการรับส่งข้อมูลด้วย TLS 1.3:', text: 'การเชื่อมต่อทั้งหมดไปยัง API (https://api-grill.polove.app) และ Cloudflare R2 CDN บังคับใช้ HTTPS/TLS 1.3' },
      { bold: 'ยืนยันตัวตนด้วย JWT และ JWKS:', text: 'โทเค็นจาก Apple, Google และ Game Center ถูกตรวจสอบลายเซ็นดิจิทัลบนเซิร์ฟเวอร์ผ่าน JWKS ทางการก่อนออกเซสชัน JWT ระยะสั้น' },
      { bold: 'แยกฐานข้อมูลและจำกัดสิทธิ์ขั้นต่ำ:', text: 'PostgreSQL และ Redis ทำงานในเครือข่ายส่วนตัวที่แยกออกต่างหาก และคีย์ Cloudflare R2 จำกัดสิทธิ์เฉพาะ 1 บักเก็ตเท่านั้น' },
      { bold: 'คัดกรองข้อมูลสาธารณะ (Sanitized DTO):', text: 'ฟีเจอร์เยี่ยมชมร้านส่งคืนเฉพาะชื่อร้าน รูปโปรไฟล์ ดาว ของตกแต่ง และเมนู — ไม่มีวันเปิดเผยอีเมลหรือโทเค็น' },
    ],
    sec6Title: '6. ผู้ให้บริการโครงสร้างพื้นฐานและบุคคลที่สาม',
    sec6Intro: 'เราใช้เฉพาะผู้ให้บริการมาตรฐานความปลอดภัยระดับสากลเพื่อการทำงานหลักของเกม:',
    thProv: 'ผู้ให้บริการ',
    thRole: 'หน้าที่ในเกม',
    thPolicy: 'นโยบายความเป็นส่วนตัว',
    providers: [
      { name: 'Apple Inc.', role: 'Sign in with Apple, Game Center, StoreKit 2 IAP', url: 'https://www.apple.com/legal/privacy/', label: 'apple.com/legal/privacy' },
      { name: 'Google LLC', role: 'Google Sign-In, Google Play Billing, Firebase Analytics (ไร้โฆษณา)', url: 'https://policies.google.com/privacy', label: 'policies.google.com/privacy' },
      { name: 'RevenueCat Inc.', role: 'ตรวจสอบใบเสร็จ IAP ข้ามแพลตฟอร์มและกู้คืนการซื้อ', url: 'https://www.revenuecat.com/privacy/', label: 'revenuecat.com/privacy' },
      { name: 'Cloudflare Inc. (R2)', role: 'จัดเก็บและส่งมอบรูปโปรไฟล์ 256×256 PNG ผ่าน CDN ทั่วโลก', url: 'https://www.cloudflare.com/privacypolicy/', label: 'cloudflare.com/privacypolicy' },
    ],
    sec7Title: '7. ระยะเวลาเก็บรักษา สิทธิ์ผู้เล่น และการลบบัญชี',
    sec7Intro: 'เราเก็บข้อมูลเซฟคลาวด์ อันดับ และรูปโปรไฟล์เฉพาะช่วงที่บัญชีใช้งานอยู่ ภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA), GDPR และนโยบายร้านค้า คุณสามารถเข้าถึง แก้ไข หรือลบข้อมูลถาวรได้ทุกเมื่อ',
    sec7Sub: 'วิธีลบบัญชีและข้อมูลทั้งหมด',
    sec7Steps: [
      { bold: 'ลบได้ทันทีใน 1 แตะภายในเกม (แนะนำ):', text: 'เปิดเกม ปิ้งย่างริมทาง → แตะปุ่มการตั้งค่า (⚙️) หน้าแรก → เลือกลบบัญชีและยืนยัน ระบบจะยกเลิกเซสชันและลบบัญชี เซฟคลาวด์ อันดับ และรูปบน Cloudflare R2 ทันที' },
      { bold: 'ส่งคำขอทางอีเมล (กรณีลบแอปไปแล้ว):', text: `ส่งอีเมลมาที่ ${GAME_META.email} หัวข้อ [Delete Account] Sidewalk Grill พร้อมชื่อร้านหรือบัญชีที่ผูกไว้ เราจะดำเนินการลบถาวรภายใน 7 วันทำการ` },
    ],
    sec7Warn: 'หมายเหตุ: การลบบัญชีถาวรไม่สามารถย้อนกลับได้ ความคืบหน้าร้านและอันดับจะไม่สามารถกู้คืนได้ การซื้อในร้านค้าเป็นไปตามนโยบาย Apple App Store / Google Play',
    sec8Title: '8. ความเป็นส่วนตัวของเด็ก',
    sec8Text: 'เกมนี้ไม่ได้มีเจตนาเก็บข้อมูลส่วนบุคคลจากเด็กอายุต่ำกว่า 13 ปี (หรือต่ำกว่าอายุที่กฎหมายท้องถิ่นกำหนด) หากผู้ปกครองพบว่าบุตรหลานผูกบัญชีหรืออัปโหลดรูปโดยไม่ได้รับความยินยอม โปรดติดต่ออีเมลด้านล่างเพื่อลบข้อมูลทันที',
    sec9Title: '9. การอัปเดตนโยบายและช่องทางติดต่อ',
    sec9Text: 'เราอาจปรับปรุงนโยบายนี้เมื่อเพิ่มฟีเจอร์ใหม่โดยระบุวันที่มีผลบังคับใช้ล่าสุดไว้ด้านบน หากมีคำถามด้านความเป็นส่วนตัวหรือความปลอดภัย โปรดติดต่อ:',
  },

  tl: {
    kicker: 'Opisyal na Patakaran · App Store at Google Play',
    h1: 'Patakaran sa Privacy at Seguridad ng Data',
    lead: 'Malinaw na ipinapaliwanag ng dokumentong ito kung paano kinokolekta, ginagamit, pinoprotektahan, at binubura ng Ihawan sa Kanto (Sidewalk Grill) ang data sa iOS, Android, at cloud servers.',
    tocTitle: 'Mabilis na Nilalaman',
    toc: [
      { id: 'overview', label: '1. Pangkalahatang-ideya' },
      { id: 'data-collected', label: '2. Data na Kinokolekta' },
      { id: 'not-collected', label: '3. Hindi Kinokolekta' },
      { id: 'avatar-r2', label: '4. Custom Avatar at R2' },
      { id: 'security', label: '5. Seguridad at Encryption' },
      { id: 'subprocessors', label: '6. Mga Partner sa Infrastruktura' },
      { id: 'retention-rights', label: '7. Pag-iimbak at Pagbura' },
      { id: 'children', label: '8. Privacy ng mga Bata' },
      { id: 'contact', label: '9. Mga Update at Pakikipag-ugnayan' },
    ],
    sec1Title: '1. Pangkalahatang-ideya at Data Controller',
    sec1P1: `Si ${GAME_META.developer} ("kami") ang gumawa at nagpapatakbo ng mobile game na Ihawan sa Kanto (Sidewalk Grill, bundle ID ${GAME_META.bundleId}) para sa Apple iOS at Google Android.`,
    sec1P2: 'Nakabatay ang laro sa data minimization at offline-first design: maaari kang maglaro agad bilang Guest nang walang sign-in. Ang opsyonal na online features (cloud sync, leaderboard, Visit Top Shop, at custom avatar) ay kumukuha lamang ng pinakamaliit na kinakailangang data.',
    coreCallout: 'Pangunahing Pangako: WALANG third-party ad networks, WALANG Facebook SDK, WALANG cross-app ad tracking (IDFA), at HINDI kami nagbebenta ng data ng manlalaro.',
    sec2Title: '2. Data na Kinokolekta at Layunin',
    sec2Intro: 'Ipinapakita ng talahanayan sa ibaba ang bawat kategorya ng data alinsunod sa Apple App Store Privacy at Google Play Data Safety:',
    thCat: 'Kategorya ng Data',
    thDet: 'Mga Detalye',
    thPurp: 'Layunin',
    thReq: 'Katayuan',
    sec3Title: '3. Data na HINDI Namin Kinokolekta',
    sec3Items: [
      { bold: 'Detalye ng credit card o bangko:', text: 'Lahat ng pagbili ay pinoproseso ng Apple App Store o Google Play. Hindi namin nakikita o iniimbak ang numero ng card mo.' },
      { bold: 'Eksaktong GPS, Contacts, SMS, Microphone, o background Camera:', text: 'Hindi humihingi ng mga sensitibong permiso na ito ang laro at hindi sinusubaybayan ang iyong lokasyon.' },
      { bold: 'Pag-scan ng buong photo library:', text: 'Sa pagpapalit ng avatar, native OS photo picker (iOS PHPicker / Android Photo Picker) ang ginagamit at ang nag-iisang larawang pinili mo lang ang natatanggap.' },
      { bold: 'Ad tracking (IDFA / AdTech / Facebook SDK):', text: 'Walang naka-embed na ad SDK at hindi nagbabahagi ng data sa mga data broker.' },
    ],
    sec4Title: '4. Custom Cropped Avatar at Cloudflare R2',
    sec4Intro: 'Maaaring pumili ang manlalaro ng sariling chef avatar para sa leaderboard gamit ang ligtas na proseso:',
    sec4Bullets: [
      { bold: 'Pag-crop sa mismong device:', text: 'Ikaw ang mag-aayos ng pan at zoom sa device; tanging ang pinal na 256×256 square PNG lamang ang ina-upload.' },
      { bold: 'Awtomatikong pagtanggal ng EXIF at GPS:', text: 'Ang pag-encode sa bagong PNG ay awtomatikong nagtatanggal ng camera metadata, petsa, at lokasyong GPS.' },
      { bold: 'Validation sa server at Cloudflare R2:', text: 'Mahigpit na sinusuri ng server ang file type at laki bago i-save sa dedikadong Cloudflare R2 bucket (quannuong-media).' },
      { bold: 'Agarang pagbura:', text: 'Kapag nagpalit ka ng avatar o nagbura ng account, binubura rin ang lumang larawan mula sa Cloudflare R2.' },
    ],
    sec5Title: '5. Seguridad at Mga Teknikal na Proteksyon',
    sec5Bullets: [
      { bold: 'TLS 1.3 Encryption:', text: '100% ng trapiko papunta sa API backend (https://api-grill.polove.app) at Cloudflare R2 CDN ay gumagamit ng HTTPS/TLS 1.3.' },
      { bold: 'Cryptographic JWT at JWKS:', text: 'Bine-verify sa server ang mga token ng Apple, Google, at Game Center gamit ang opisyal na JWKS bago maglabas ng short-lived JWT.' },
      { bold: 'Hiwalay na Database at Least Privilege:', text: 'Nakatakbo ang PostgreSQL at Redis sa pribadong network; nakalimit lang sa iisang media bucket ang Cloudflare R2 API key.' },
      { bold: 'Nilinis na Public Showcase (Sanitized DTO):', text: 'Sa Visit Top Shop, tanging pangalan ng tindahan, avatar URL, star tier, decor, at menu lang ang ipinapakita — walang email o token.' },
    ],
    sec6Title: '6. Mga Partner sa Infrastruktura',
    sec6Intro: 'Gumagamit lang kami ng mga kilalang cloud provider na may mataas na pamantayan sa seguridad:',
    thProv: 'Provider',
    thRole: 'Tungkulin sa Laro',
    thPolicy: 'Privacy Policy',
    providers: [
      { name: 'Apple Inc.', role: 'Sign in with Apple, Game Center, StoreKit 2 IAP', url: 'https://www.apple.com/legal/privacy/', label: 'apple.com/legal/privacy' },
      { name: 'Google LLC', role: 'Google Sign-In, Google Play Billing, Firebase Analytics (walang ads)', url: 'https://policies.google.com/privacy', label: 'policies.google.com/privacy' },
      { name: 'RevenueCat Inc.', role: 'Pag-verify ng IAP receipt at Restore Purchases', url: 'https://www.revenuecat.com/privacy/', label: 'revenuecat.com/privacy' },
      { name: 'Cloudflare Inc. (R2)', role: 'Imbakan at CDN para sa 256×256 PNG avatar', url: 'https://www.cloudflare.com/privacypolicy/', label: 'cloudflare.com/privacypolicy' },
    ],
    sec7Title: '7. Pag-iimbak, Mga Karapatan at Pagbura ng Account',
    sec7Intro: 'Iniimbak lamang namin ang cloud save, ranking, at avatar habang aktibo ang account mo. Maaari kang humiling ng access, pagwawasto, o permanenteng pagbura anumang oras.',
    sec7Sub: 'Paano Burahin ang Account at Lahat ng Data',
    sec7Steps: [
      { bold: '1-Tap Pagbura sa Loob ng Laro (Inirerekomenda):', text: 'Buksan ang Ihawan sa Kanto → i-tap ang Mga Setting (⚙️) → piliin ang Delete Account at kumpirmahin. Agad na buburahin ang account, cloud save, leaderboard entry, at Cloudflare R2 avatar.' },
      { bold: 'Kahilingan sa Email (kung na-uninstall na ang app):', text: `Mag-email sa ${GAME_META.email} na may paksang [Delete Account] Sidewalk Grill at ilagay ang display name o naka-link na account ID. Matatapos sa loob ng 7 araw ng trabaho.` },
    ],
    sec7Warn: 'Paalala: Hindi na maibabalik ang naburang account at progreso ng tindahan. Ang mga pagbili sa store ay sakop ng patakaran ng Apple App Store / Google Play.',
    sec8Title: '8. Privacy ng mga Bata',
    sec8Text: 'Hindi sinasadyang nangongolekta ang laro ng personal na impormasyon mula sa mga batang wala pang 13 taong gulang. Maaaring makipag-ugnayan ang magulang sa aming email para sa agarang pagbura.',
    sec9Title: '9. Mga Update at Pakikipag-ugnayan',
    sec9Text: 'Maaari naming i-update ang patakarang ito kapag may bagong feature at ilalagay ang pinakabagong petsa sa itaas. Para sa tanong tungkol sa privacy o seguridad, makipag-ugnayan sa:',
  },
};

export interface TermsSection {
  id: string;
  title: LocalizedText;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'acceptance',
    title: {
      vi: '1. Chấp nhận điều khoản',
      en: '1. Acceptance of Terms',
      ko: '1. 약관의 동의',
      th: '1. การยอมรับข้อกำหนด',
      tl: '1. Pagtanggap sa mga Tuntunin',
    },
    paragraphs: [
      {
        vi: `Bằng việc tải xuống hoặc chơi Quán Nướng Vỉa Hè (Sidewalk Grill) do ${GAME_META.developer} phát hành, bạn đồng ý tuân thủ Điều khoản Sử dụng này cùng Chính sách Bảo mật. Người chơi chưa đủ tuổi thành niên cần có sự đồng ý của phụ huynh trước khi mua hàng trong ứng dụng.`,
        en: `By downloading or playing Sidewalk Grill (Quán Nướng Vỉa Hè) published by ${GAME_META.developer}, you agree to these Terms of Service and our Privacy Policy. Minors should obtain parent or guardian approval before making in-app purchases.`,
        ko: `${GAME_META.developer}가 제공하는 길거리 꼬치구이(Sidewalk Grill)를 다운로드하거나 플레이함으로써 본 이용약관 및 개인정보처리방침에 동의하게 됩니다. 미성년자는 인앱 결제 전 법정대리인의 동의를 받아야 합니다.`,
        th: `การดาวน์โหลดหรือเล่นเกม ปิ้งย่างริมทาง (Sidewalk Grill) ที่เผยแพร่โดย ${GAME_META.developer} ถือว่าคุณยอมรับข้อกำหนดนี้และนโยบายความเป็นส่วนตัว ผู้เยาว์ควรได้รับความยินยอมจากผู้ปกครองก่อนทำการซื้อในแอป`,
        tl: `Sa pag-download o paglalaro ng Ihawan sa Kanto (Sidewalk Grill) mula kay ${GAME_META.developer}, sumasang-ayon ka sa mga Tuntuning ito at sa aming Privacy Policy. Kailangan ng pahintulot ng magulang para sa menor de edad bago bumili sa app.`,
      },
    ],
  },
  {
    id: 'license',
    title: {
      vi: '2. Quyền sử dụng & Chơi công bằng',
      en: '2. Limited License & Fair Play',
      ko: '2. 이용 라이선스 및 공정 플레이',
      th: '2. สิทธิ์การใช้งานและการเล่นอย่างยุติธรรม',
      tl: '2. Lisensya at Patas na Paglalaro',
    },
    paragraphs: [
      {
        vi: 'Bạn được cấp quyền sử dụng cá nhân, phi thương mại trên thiết bị iOS và Android hợp pháp. Để giữ Bảng Xếp Hạng công bằng, nghiêm cấm các hành vi:',
        en: 'We grant you a personal, non-commercial license to play on authorized iOS and Android devices. To preserve fair leaderboards, you agree NOT to:',
        ko: '적법한 iOS 및 Android 기기에서 비상업적·개인적 용도로 플레이할 수 있는 라이선스가 부여됩니다. 공정한 랭킹을 위해 다음 행위는 금지됩니다:',
        th: 'เราอนุญาตสิทธิ์การใช้งานส่วนบุคคลและไม่เพื่อการค้าบนอุปกรณ์ iOS และ Android ที่ถูกต้อง เพื่อความยุติธรรมของกระดานผู้นำ ห้ามกระทำการดังต่อไปนี้:',
        tl: 'Binibigyan ka ng personal at non-commercial na lisensya sa iOS at Android. Para manatiling patas ang leaderboard, mahigpit na ipinagbabawal ang:',
      },
    ],
    bullets: [
      {
        vi: 'Can thiệp bộ nhớ, chỉnh sửa tệp lưu để gian lận Xu, Kim cương, hạng sao hoặc thứ hạng.',
        en: 'Tamper with game memory, modified builds, or save data to spoof Coins, Gems, Star Tiers, or leaderboard scores.',
        ko: '메모리 변조, 불법 개조 앱, 저장 파일 조작을 통한 코인·보석·별점·랭킹 부정 취득.',
        th: 'ดัดแปลงหน่วยความจำ ไฟล์เซฟ หรือแอปเพื่อโกงเหรียญ เพชร ระดับดาว หรืออันดับ',
        tl: 'Pag-tamper sa memory, modded apps, o save files para mandaya sa barya, gem, o ranking.',
      },
      {
        vi: 'Tấn công API, gửi yêu cầu quá tải (DDoS) hoặc giả mạo biên lai nạp gói.',
        en: 'Attack or flood our backend APIs, or forge in-app purchase receipts.',
        ko: '백엔드 API 공격(DDoS), 무단 크롤링 또는 인앱 결제 영수증 위조.',
        th: 'โจมตีเซิร์ฟเวอร์ API หรือปลอมแปลงใบเสร็จการซื้อในแอป',
        tl: 'Pag-atake sa backend API o pamemeke ng resibo ng in-app purchase.',
      },
      {
        vi: 'Dịch ngược hoặc phân phối lại trái phép mã nguồn và tài nguyên đồ hoạ của game.',
        en: 'Reverse-engineer or redistribute game source code or proprietary art assets.',
        ko: '게임 소스 코드나 고유 아트워크의 무단 역설계 및 재배포.',
        th: 'วิศวกรรมย้อนกลับหรือนำซอร์สโค้ดและงานศิลป์ของเกมไปเผยแพร่โดยไม่ได้รับอนุญาต',
        tl: 'Pag-reverse-engineer o ilegal na pamamahagi ng source code o sining ng laro.',
      },
    ],
  },
  {
    id: 'iap',
    title: {
      vi: '3. Mua hàng trong game (IAP) & Hoàn tiền',
      en: '3. In-App Purchases & Refunds',
      ko: '3. 인앱 결제 및 환불 정책',
      th: '3. การซื้อในแอป (IAP) และการคืนเงิน',
      tl: '3. In-App Purchases at Refund',
    },
    paragraphs: [
      {
        vi: 'Trò chơi tải và chơi miễn phí. Vật phẩm kỹ thuật số mua qua Apple App Store hoặc Google Play không có giá trị quy đổi tiền mặt. Mọi yêu cầu hoàn tiền tuân theo chính sách chính thức của Apple hoặc Google; bạn luôn có thể dùng nút Khôi phục giao dịch trong Cài đặt khi đổi thiết bị.',
        en: 'The game is free to download and play. Digital items purchased via Apple App Store or Google Play hold no real-world cash value. All refund requests follow official Apple or Google policies; use Restore Purchases inside Settings anytime on a new device.',
        ko: '본 게임은 무료로 다운로드해 즐길 수 있습니다. Apple App Store 또는 Google Play에서 구매한 디지털 아이템은 현금으로 환전되지 않습니다. 환불은 각 스토어 공식 정책을 따르며, 기기 변경 시 설정 내 구매 복원 기능을 이용할 수 있습니다.',
        th: 'เกมนี้ดาวน์โหลดและเล่นได้ฟรี ไอเทมดิจิทัลที่ซื้อผ่าน Apple App Store หรือ Google Play ไม่สามารถแลกเป็นเงินสดได้ การขอคืนเงินเป็นไปตามนโยบายของ Apple หรือ Google และสามารถใช้ปุ่มกู้คืนการซื้อในหน้าการตั้งค่าได้เสมอ',
        tl: 'Libreng i-download at laruin ang laro. Walang halagang pera sa totoong buhay ang mga digital item. Ang mga refund ay saklaw ng opisyal na patakaran ng Apple App Store o Google Play; gamitin ang Restore Purchases sa Mga Setting kapag lumipat ng device.',
      },
    ],
  },
  {
    id: 'ugc',
    title: {
      vi: '4. Tên hiển thị & Ảnh đại diện người dùng',
      en: '4. Display Names & Custom Avatars',
      ko: '4. 닉네임 및 프로필 사진 규정',
      th: '4. ชื่อร้านและรูปโปรไฟล์ของผู้เล่น',
      tl: '4. Display Name at Custom Avatar',
    },
    paragraphs: [
      {
        vi: 'Khi đặt tên quán hoặc tải ảnh đại diện lên Bảng Xếp Hạng, bạn cam kết không dùng nội dung phản cảm, bạo lực, kích động thù hằn hay xâm phạm bản quyền. Chúng tôi có quyền gỡ bỏ ảnh hoặc đặt lại tên vi phạm để giữ cộng đồng lành mạnh.',
        en: 'When setting a shop name or uploading an avatar visible on leaderboards, you agree not to use obscene, hateful, violent, or copyright-infringing content. We reserve the right to remove offending avatars or reset inappropriate names.',
        ko: '랭킹에 표시되는 가게 이름이나 프로필 사진을 설정할 때 음란·폭력·혐오·저작권 침해 콘텐츠를 사용할 수 없습니다. 위반 시 사전 통보 없이 이미지 삭제 또는 닉네임 초기화 조치를 할 수 있습니다.',
        th: 'เมื่อตั้งชื่อร้านหรืออัปโหลดรูปโปรไฟล์บนกระดานผู้นำ ห้ามใช้เนื้อหาลามก รุนแรง สร้างความเกลียดชัง หรือละเมิดลิขสิทธิ์ เราขอสงวนสิทธิ์ในการลบรูปหรือรีเซ็ตชื่อที่ละเมิดกฎ',
        tl: 'Sa paglalagay ng pangalan ng tindahan o pag-upload ng avatar, bawal ang malaswa, marahas, mapoot, o lumalabag sa copyright. May karapatan kaming burahin o i-reset ang mga lumalabag.',
      },
    ],
  },
  {
    id: 'ip',
    title: {
      vi: '5. Quyền sở hữu trí tuệ',
      en: '5. Intellectual Property',
      ko: '5. 지식재산권',
      th: '5. ทรัพย์สินทางปัญญา',
      tl: '5. Intellectual Property',
    },
    paragraphs: [
      {
        vi: `Toàn bộ tên game, logo, đồ hoạ món ăn, huy hiệu 1★–5★, âm thanh và mã nguồn của Quán Nướng Vỉa Hè thuộc quyền sở hữu của ${GAME_META.developer}.`,
        en: `All trademarks, logos, artwork, dishes, 1★–5★ badges, audio, and code in Sidewalk Grill are owned by ${GAME_META.developer}.`,
        ko: `길거리 꼬치구이(Sidewalk Grill)의 모든 상표, 로고, 음식 일러스트, 1★~5★ 배지, 사운드 및 코드는 ${GAME_META.developer}의 소유입니다.`,
        th: `เครื่องหมายการค้า โลโก้ ภาพอาหาร ตรา 1★–5★ เสียง และซอร์สโค้ดทั้งหมดของ ปิ้งย่างริมทาง เป็นกรรมสิทธิ์ของ ${GAME_META.developer}`,
        tl: `Lahat ng trademark, logo, artwork, ulam, 1★–5★ badge, tunog, at code ng Ihawan sa Kanto ay pag-aari ni ${GAME_META.developer}.`,
      },
    ],
  },
  {
    id: 'liability',
    title: {
      vi: '6. Sẵn sàng dịch vụ & Giới hạn trách nhiệm',
      en: '6. Service Availability & Liability',
      ko: '6. 서비스 제공 및 책임의 제한',
      th: '6. ความพร้อมให้บริการและข้อจำกัดความรับผิด',
      tl: '6. Serbisyo at Limitasyon ng Pananagutan',
    },
    paragraphs: [
      {
        vi: 'Trò chơi và dịch vụ đám mây được cung cấp theo hiện trạng ("as-is"). Chúng tôi có thể bảo trì máy chủ hoặc cập nhật cân bằng lối chơi khi cần thiết và không chịu trách nhiệm cho thiệt hại gián tiếp phát sinh từ lỗi mạng hay thiết bị cá nhân trong phạm vi pháp luật cho phép.',
        en: 'The game and cloud services are provided "as-is". We may perform maintenance or rebalance gameplay as needed and, to the fullest extent permitted by law, are not liable for indirect damages from network or device issues.',
        ko: '게임 및 클라우드 서비스는 "있는 그대로(as-is)" 제공되며 필요 시 점검 또는 밸런스 패치를 진행할 수 있습니다. 법률이 허용하는 범위 내에서 네트워크·기기 오류로 인한 간접 손해에 대해 책임지지 않습니다.',
        th: 'เกมและบริการคลาวด์ให้บริการตามสภาพ ("as-is") เราอาจบำรุงรักษาเซิร์ฟเวอร์หรือปรับสมดุลเกมตามความเหมาะสม และไม่รับผิดชอบต่อความเสียหายทางอ้อมจากปัญหาเครือข่ายหรืออุปกรณ์ในขอบเขตที่กฎหมายอนุญาต',
        tl: 'Ibinibigay ang laro at cloud services nang "as-is". Maaari kaming magsagawa ng maintenance o balance update, at hindi kami mananagot sa indirect damages mula sa problema ng network o device ayon sa batas.',
      },
    ],
  },
  {
    id: 'contact',
    title: {
      vi: '7. Luật áp dụng & Liên hệ',
      en: '7. Governing Law & Contact',
      ko: '7. 준거법 및 문의처',
      th: '7. กฎหมายที่ใช้บังคับและการติดต่อ',
      tl: '7. Batas at Pakikipag-ugnayan',
    },
    paragraphs: [
      {
        vi: `Điều khoản này tuân theo pháp luật Việt Nam (không giới hạn quyền bảo vệ người tiêu dùng bắt buộc tại nơi bạn sinh sống). Mọi liên hệ gửi về ${GAME_META.email}.`,
        en: `These Terms are governed by the laws of Vietnam without limiting mandatory consumer rights in your jurisdiction. Contact ${GAME_META.email} for any inquiries.`,
        ko: `본 약관은 거주 지역의 강행 소비자 보호 규정을 침해하지 않는 범위에서 베트남 법률을 준거법으로 합니다. 문의: ${GAME_META.email}`,
        th: `ข้อกำหนดนี้อยู่ภายใต้กฎหมายเวียดนามโดยไม่จำกัดสิทธิ์คุ้มครองผู้บริโภคที่บังคับใช้ในประเทศของคุณ ติดต่อได้ที่ ${GAME_META.email}`,
        tl: `Saklaw ng batas ng Vietnam ang mga Tuntuning ito nang hindi nililimitahan ang mandatory consumer rights sa iyong lugar. Makipag-ugnayan sa ${GAME_META.email}.`,
      },
    ],
  },
];

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export const SUPPORT_FAQS: FaqItem[] = [
  {
    q: {
      vi: 'Làm sao để xoá tài khoản và toàn bộ dữ liệu trên máy chủ?',
      en: 'How do I permanently delete my account and server data?',
      ko: '계정과 서버에 저장된 모든 데이터를 영구 삭제하려면 어떻게 하나요?',
      th: 'จะลบบัญชีและข้อมูลทั้งหมดบนเซิร์ฟเวอร์ถาวรได้อย่างไร?',
      tl: 'Paano ko permanenteng mabubura ang account at data ko sa server?',
    },
    a: {
      vi: 'Mở Quán Nướng Vỉa Hè → chạm Cài đặt (⚙️) ở góc màn hình chính → chọn "Xoá tài khoản" và bấm xác nhận. Bản lưu đám mây, thứ hạng Bảng Xếp Hạng và ảnh đại diện trên Cloudflare R2 sẽ bị xoá ngay lập tức. Nếu đã gỡ game, gửi email tới buiductoan20799@gmail.com để xoá trong tối đa 7 ngày làm việc.',
      en: 'Open Sidewalk Grill → tap Settings (⚙️) on the Title screen → choose "Delete Account" and confirm. Your cloud save, leaderboard entry, and Cloudflare R2 avatar are purged immediately. If uninstalled, email buiductoan20799@gmail.com for erasure within 7 business days.',
      ko: '길거리 꼬치구이 실행 → 타이틀 화면 설정(⚙️) → "계정 삭제"를 선택해 확인하면 클라우드 저장, 랭킹, Cloudflare R2 아바타가 즉시 삭제됩니다. 앱을 이미 삭제한 경우 buiductoan20799@gmail.com으로 요청하시면 7영업일 이내에 삭제해 드립니다.',
      th: 'เปิดเกม ปิ้งย่างริมทาง → แตะการตั้งค่า (⚙️) หน้าแรก → เลือก "ลบบัญชี" และยืนยัน ระบบจะลบเซฟคลาวด์ อันดับ และรูปบน Cloudflare R2 ทันที หากลบแอปไปแล้วส่งอีเมลมาที่ buiductoan20799@gmail.com เพื่อลบภายใน 7 วันทำการ',
      tl: 'Buksan ang Ihawan sa Kanto → i-tap ang Mga Setting (⚙️) → piliin ang "Delete Account" at kumpirmahin. Agad buburahin ang cloud save, leaderboard entry, at Cloudflare R2 avatar. Kung na-uninstall na, mag-email sa buiductoan20799@gmail.com (hanggang 7 araw ng trabaho).',
    },
  },
  {
    q: {
      vi: 'Đổi sang điện thoại mới có giữ được tiến trình quán không?',
      en: 'Can I keep my shop progress when switching to a new phone?',
      ko: '새 휴대폰으로 바꾸면 가게 진행 상황을 이어서 할 수 있나요?',
      th: 'เปลี่ยนมือถือใหม่แล้วความคืบหน้าร้านยังอยู่ไหม?',
      tl: 'Maitutuloy ko ba ang progreso ng tindahan sa bagong cellphone?',
    },
    a: {
      vi: 'Có! Vào Cài đặt (⚙️) trên máy cũ và liên kết với Sign in with Apple, Google Sign-In hoặc Game Center. Khi đăng nhập đúng tài khoản đó trên máy mới, bản lưu đám mây mới nhất sẽ tự động tải về.',
      en: 'Yes! Open Settings (⚙️) on your old device and link Sign in with Apple, Google Sign-In, or Game Center. Sign in with the same account on your new phone to automatically download your latest cloud save.',
      ko: '네! 기존 기기의 설정(⚙️)에서 Apple, Google 또는 Game Center 계정을 연동한 뒤 새 기기에서 같은 계정으로 로그인하면 최신 클라우드 저장 데이터가 자동으로 복원됩니다.',
      th: 'ได้แน่นอน! เข้าหน้าการตั้งค่า (⚙️) บนเครื่องเก่าแล้วผูกบัญชี Sign in with Apple, Google Sign-In หรือ Game Center จากนั้นล็อกอินบัญชีเดิมบนเครื่องใหม่ เซฟคลาวด์จะโหลดกลับมาอัตโนมัติ',
      tl: 'Oo! Pumunta sa Mga Setting (⚙️) sa lumang phone at i-link ang Sign in with Apple, Google Sign-In, o Game Center. Mag-sign in sa bagong phone gamit ang parehong account para awtomatikong ma-restore ang cloud save.',
    },
  },
  {
    q: {
      vi: 'Tôi đã mua gói trong game nhưng chưa thấy nhận hoặc mới cài lại máy?',
      en: 'I purchased an item or reinstalled the game — how do I restore purchases?',
      ko: '아이템을 구매했거나 앱을 재설치했는데 어떻게 복원하나요?',
      th: 'ซื้อแพ็กเกจแล้วหรือเพิ่งลงเกมใหม่ จะกู้คืนการซื้ออย่างไร?',
      tl: 'Bumili ako ng item o nag-reinstall — paano mag-restore ng purchases?',
    },
    a: {
      vi: 'Vào Cài đặt (⚙️) → bấm "Khôi phục giao dịch" (Restore Purchases) khi đang đăng nhập đúng Apple ID / Google Play đã mua. Nếu vẫn thiếu, gửi mã đơn hàng về buiductoan20799@gmail.com để được hỗ trợ trong 24 giờ.',
      en: 'Open Settings (⚙️) → tap "Restore Purchases" while signed in to the same Apple ID or Google Play account. If anything is missing, email your order ID to buiductoan20799@gmail.com and we will resolve it within 24 hours.',
      ko: '구매에 사용한 Apple ID / Google 계정으로 로그인한 상태에서 설정(⚙️) → "구매 복원(Restore Purchases)"을 눌러주세요. 누락된 경우 주문 번호를 buiductoan20799@gmail.com으로 보내주시면 24시간 내에 확인해 드립니다.',
      th: 'ไปที่การตั้งค่า (⚙️) → กด "กู้คืนการซื้อ" (Restore Purchases) ด้วย Apple ID / บัญชี Google Play เดิม หากยังไม่ได้รับ ส่งรหัสคำสั่งซื้อมาที่ buiductoan20799@gmail.com เราจะตรวจสอบภายใน 24 ชม.',
      tl: 'Buksan ang Mga Setting (⚙️) → pindutin ang "Restore Purchases" gamit ang parehong Apple ID o Google Play account. Kung kulang pa rin, i-email ang Order ID sa buiductoan20799@gmail.com at tutugon kami sa loob ng 24 oras.',
    },
  },
  {
    q: {
      vi: 'Cách đổi ảnh đại diện chủ quán hiển thị trên Bảng Xếp Hạng?',
      en: 'How do I set a custom avatar on the leaderboard?',
      ko: '랭킹에 표시되는 셰프 프로필 사진은 어떻게 바꾸나요?',
      th: 'เปลี่ยนรูปโปรไฟล์เจ้าของร้านบนกระดานผู้นำอย่างไร?',
      tl: 'Paano maglagay ng sariling avatar sa World Leaderboard?',
    },
    a: {
      vi: 'Chạm vào khung ảnh đại diện ở màn hình chính hoặc trong Cài đặt → chọn ảnh từ thư viện máy → kéo & phóng to căn khung cắt vuông → bấm Lưu. Ảnh được cắt sạch 256×256 PNG (xoá EXIF/GPS) và lưu trên Cloudflare R2.',
      en: 'Tap your avatar frame on the Title screen or inside Settings → pick a photo via the OS picker → pan and zoom inside the square crop frame → tap Save. Only the clean 256×256 PNG (EXIF/GPS stripped) is uploaded to Cloudflare R2.',
      ko: '타이틀 화면 또는 설정의 프로필 아이콘을 눌러 사진을 선택하고, 정사각형 크롭 영역을 드래그·확대해 저장하세요. EXIF/GPS가 제거된 256×256 PNG만 Cloudflare R2에 업로드됩니다.',
      th: 'แตะกรอบรูปโปรไฟล์หน้าแรกหรือในหน้าการตั้งค่า → เลือกรูปจากเครื่อง → เลื่อนและซูมกรอบสี่เหลี่ยมให้พอดี → กดบันทึก ระบบจะอัปโหลดเฉพาะไฟล์ PNG 256×256 ที่ลบ EXIF/GPS แล้วขึ้น Cloudflare R2',
      tl: 'I-tap ang avatar frame sa Title screen o Mga Setting → pumili ng larawan → i-pan at i-zoom sa square crop frame → i-Save. Ang malinis na 256×256 PNG (walang EXIF/GPS) lang ang ia-upload sa Cloudflare R2.',
    },
  },
  {
    q: {
      vi: 'Game có chơi offline được không và có quảng cáo chen ngang không?',
      en: 'Can I play offline, and are there intrusive ads?',
      ko: '오프라인에서도 플레이할 수 있나요? 강제 광고가 있나요?',
      th: 'เล่นแบบออฟไลน์ได้ไหม และมีโฆษณาคั่นหรือไม่?',
      tl: 'Pwede bang maglaro offline, at may nakakainis bang ads?',
    },
    a: {
      vi: 'Game ưu tiên chơi offline mượt mà mọi lúc mọi nơi — tự động đồng bộ khi có mạng. Quán Nướng Vỉa Hè hoàn toàn KHÔNG có quảng cáo chen ngang.',
      en: 'Yes! Sidewalk Grill is offline-first and syncs automatically when you reconnect. There are zero intrusive third-party ads.',
      ko: '네! 오프라인 우선으로 설계되어 인터넷 없이도 쾌적하게 플레이할 수 있으며 연결 시 자동 동기화됩니다. 강제 광고는 전혀 없습니다.',
      th: 'เล่นออฟไลน์ได้ลื่นไหลทุกที่ทุกเวลา และซิงค์ให้อัตโนมัติเมื่อต่อเน็ต โดยเกมนี้ไม่มีโฆษณาคั่นกวนใจเลย',
      tl: 'Oo! Offline-first ang laro at awtomatikong nagsi-sync kapag may internet. Walang kahit anong intrusive ads.',
    },
  },
];
