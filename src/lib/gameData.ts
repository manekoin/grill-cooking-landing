import type { LocalizedText } from './i18n';

export interface ScreenItem {
  key: 'title' | 'bep' | 'quan' | 'menu' | 'shop' | 'summary';
  tabLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
}

export const SCREENSHOTS: ScreenItem[] = [
  {
    key: 'bep',
    tabLabel: {
      vi: 'Bếp than hồng',
      en: 'Charcoal Grill',
      ko: '숯불 그릴',
      th: 'เตาถ่านปิ้งย่าง',
      tl: 'Ihawan ng Uling',
    },
    title: {
      vi: 'Canh lửa nướng than hồng 3 phút',
      en: '3-Minute Charcoal Grill Rush',
      ko: '3분 숯불구이 타이밍 승부',
      th: 'คุมไฟเตาถ่านสุดมันส์ในกะ 3 นาที',
      tl: '3-Minutong Rush sa Ihawan',
    },
    caption: {
      vi: 'Ướp thịt trên khay inox rồi đặt lên vỉ than. Vòng xanh đang nướng, vòng vàng chín tới là gắp ngay — để đỏ quá tay là cháy mất vốn!',
      en: 'Marinate cuts on stainless trays and drop them over glowing coals. Green means grilling, golden means serve immediately — red means burnt!',
      ko: '스테인리스 트레이에서 양념해 숯불에 올리세요. 초록은 굽는 중, 노랑은 딱 알맞게 익음 — 빨간색이 되면 타서 재료비를 잃습니다!',
      th: 'หมักเนื้อบนถาดสแตนเลสแล้ววางบนเตาถ่าน วงสีเขียวกำลังย่าง สีทองสุกพอดีต้องรีบเสิร์ฟ หากแดงคือไหม้เสียทุน!',
      tl: 'I-marinate ang karne sa stainless tray at ilagay sa baga. Berde ay niluluto, ginto ay sakto na — pula ay sunog at lugi!',
    },
  },
  {
    key: 'quan',
    tabLabel: {
      vi: 'Sảnh quán đêm',
      en: 'Night Sidewalk',
      ko: '야시장 홀',
      th: 'หน้าร้านกลางคืน',
      tl: 'Pwesto sa Gabi',
    },
    title: {
      vi: 'Sảnh quán vỉa hè đông nghịt khách',
      en: 'Lively Night-Market Sidewalk',
      ko: '손님으로 북적이는 길거리 야시장',
      th: 'ร้านปิ้งย่างริมทางคึกคักยามค่ำคืน',
      tl: 'Masiglang Street BBQ sa Kanto',
    },
    caption: {
      vi: 'Từ quán nhỏ vài bộ bàn nhựa thấp cho đến phố nướng rực rỡ đèn lồng — phục vụ khách tại quán lẫn mang về theo đúng đơn gọi món.',
      en: 'Grow from a couple of plastic sidewalk stools into a lantern-lit night-market hotspot serving dine-in and takeaway orders.',
      ko: '작은 플라스틱 의자 몇 개로 시작해 등불이 빛나는 인기 야시장 맛집으로 성장하며 매장 식사와 포장 주문을 소화하세요.',
      th: 'เริ่มจากโต๊ะพลาสติกเล็กๆ ริมทางสู่ร้านดังประดับโคมไฟ รับทั้งลูกค้าทานที่ร้านและสั่งกลับบ้าน',
      tl: 'Mula sa maliit na pwesto hanggang sa maliwanag na night-market spot na puno ng dine-in at takeout orders.',
    },
  },
  {
    key: 'menu',
    tabLabel: {
      vi: 'Chế món & Định giá',
      en: 'Custom Menu',
      ko: '메뉴 조합·가격',
      th: 'คิดเมนูและราคา',
      tl: 'Menu at Presyo',
    },
    title: {
      vi: 'Tự chế công thức & chốt giá bán',
      en: 'Craft Recipes & Set Your Prices',
      ko: '나만의 레시피 제작 및 판매가 설정',
      th: 'สร้างสูตรเมนูเองและตั้งราคาขาย',
      tl: 'Gumawa ng Resipi at Magtakda ng Presyo',
    },
    caption: {
      vi: 'Tự do phối thịt, hải sản, sốt ướp, sốt chấm, rau củ & gia vị rồi đặt giá bán theo chiến lược: bán rẻ kéo khách hay đặc sản lãi cao.',
      en: 'Combine meats, seafood, marinades, dips, herbs & spices, then tune your menu price between crowd-pleasing value and gourmet margin.',
      ko: '고기, 해산물, 양념장, 디핑 소스, 채소를 자유롭게 조합하고 박리다매 또는 프리미엄 고마진 전략에 맞춰 가격을 설정하세요.',
      th: 'ผสมผสานเนื้อ ซีฟู้ด ซอสหมัก น้ำจิ้ม และผักเครื่องเคียงได้อย่างอิสระ พร้อมตั้งราคาขายตามกลยุทธ์ของคุณ',
      tl: 'Pagsamahin ang karne, seafood, marinade, sawsawan at pampalasa, at itakda ang presyo para sa mas maraming suki o malaking tubo.',
    },
  },
  {
    key: 'shop',
    tabLabel: {
      vi: 'Chợ nguyên liệu',
      en: 'Fresh Market',
      ko: '식재료 시장',
      th: 'ตลาดวัตถุดิบ',
      tl: 'Palengke',
    },
    title: {
      vi: 'Chợ sỉ nguyên liệu & Nâng cấp quán',
      en: 'Wholesale Market & Upgrades',
      ko: '식재료 시장 & 주방 장비 업그레이드',
      th: 'ตลาดวัตถุดิบสดและอัปเกรดร้าน',
      tl: 'Palengke ng Sangkap at Upgrade',
    },
    caption: {
      vi: 'Nhập thêm thịt, hải sản tươi sống, mở rộng tối đa 4 khay ướp inox, thuê phụ bếp và mua Bộ ướp nhanh bằng Xu ở mốc 3★–4★.',
      en: 'Stock premium meats & seafood, expand up to 4 stainless marinate trays, hire staff, and unlock Coin-only Quick Marinators at 3★–4★.',
      ko: '프리미엄 육류와 해산물을 입고하고 양념 트레이를 최대 4개까지 확장하며, 3★~4★ 달성 시 코인으로 쾌속 양념기를 구매하세요.',
      th: 'เลือกซื้อเนื้อและซีฟู้ด ขยายถาดหมักสูงสุด 4 ถาด จ้างผู้ช่วย และปลดล็อกชุดหมักเร็วด้วยเหรียญเมื่อถึงระดับ 3★–4★',
      tl: 'Bumili ng karne at seafood, dagdagan hanggang 4 ang marinate tray, mag-hire ng staff, at i-unlock ang Quick Marinator gamit ang barya sa 3★–4★.',
    },
  },
  {
    key: 'summary',
    tabLabel: {
      vi: 'Chốt sổ cuối ca',
      en: 'Shift Ledger',
      ko: '영업 결산',
      th: 'สรุปยอดปิดกะ',
      tl: 'Ulat ng Kita',
    },
    title: {
      vi: 'Chốt sổ ca bán & Đánh giá sao ngày',
      en: 'End-of-Shift Ledger & Star Rating',
      ko: '일일 영업 결산 & 별점 평가',
      th: 'สรุปยอดขายปลายกะและคะแนนดาว',
      tl: 'Talaan ng Kita at Bituin sa Araw',
    },
    caption: {
      vi: 'Theo dõi rõ doanh thu, tiền bo, vốn nhập nguyên liệu, số món cháy và điểm sao đóng góp vào lộ trình thăng hạng 1★ → 5★.',
      en: 'Review revenue, customer tips, ingredient costs, burnt losses, and daily star points fueling your 1★ → 5★ progression.',
      ko: '매출, 팁, 재료비, 탄 음식 손실과 일일 별점 포인트를 한눈에 확인하고 1★→5★ 승급을 향해 나아가세요.',
      th: 'ตรวจสอบรายรับ ทิป ต้นทุนวัตถุดิบ ของไหม้ และคะแนนดาวประจำวันที่ช่วยอัปเกรดร้านจาก 1★ สู่ 5★',
      tl: 'Suriin ang kita, tip, gastos sa sangkap, nasunog na ulam, at puntos ng bituin patungo sa 5★.',
    },
  },
  {
    key: 'title',
    tabLabel: {
      vi: 'Mặt tiền quán',
      en: 'Storefront',
      ko: '가게 외관',
      th: 'หน้าร้านยามเย็น',
      tl: 'Harapan ng Pwesto',
    },
    title: {
      vi: 'Góc phố hoàng hôn chuẩn chất Việt',
      en: 'Warm Vietnamese Sunset Storefront',
      ko: '따뜻한 노을빛 길거리 가게 감성',
      th: 'บรรยากาศร้านปิ้งย่างริมทางยามอาทิตย์ตก',
      tl: 'Mainit na Atmospera ng Street BBQ',
    },
    caption: {
      vi: 'Không gian nghệ thuật ấm áp, bảng hiệu rực sáng, huy hiệu sao quán, bảng xếp hạng toàn cầu và đồng bộ đám mây tiện lợi.',
      en: 'Hand-crafted warm street-food atmosphere featuring your shop star badge, global leaderboards, and seamless cloud save.',
      ko: '따뜻한 수작업 일러스트, 가게 별점 배지, 글로벌 랭킹, 클라우드 저장까지 깔끔하게 담아냈습니다.',
      th: 'งานภาพวาดมือโทนอบอุ่น พร้อมตราประดับดาวร้าน กระดานผู้นำระดับโลก และระบบเซฟคลาวด์',
      tl: 'Mainit na hand-crafted art na may star badge ng tindahan, global leaderboard, at maayos na cloud save.',
    },
  },
];

export interface StarTier {
  star: number;
  badge: string;
  shortName: LocalizedText;
  tierLabel: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  perks: { text: LocalizedText; vip?: boolean }[];
}

export const STAR_TIERS: StarTier[] = [
  {
    star: 1,
    badge: '/assets/art/star_badge_1.png',
    shortName: { vi: 'Khởi nghiệp', en: 'Street Cart', ko: '노점 시작', th: 'เริ่มเปิดร้าน', tl: 'Simula' },
    tierLabel: {
      vi: 'Hạng 1★ · Khởi Nghiệp Vỉa Hè',
      en: '1★ Tier · Humble Street Cart',
      ko: '1★ 등급 · 골목 노점의 시작',
      th: 'ระดับ 1★ · รถเข็นปิ้งย่างริมทาง',
      tl: 'Antas 1★ · Maliit na Ihawan',
    },
    title: {
      vi: 'Xe Nướng Nhỏ Góc Phố',
      en: 'Corner Sidewalk Cart',
      ko: '골목 모퉁이 작은 구이 수레',
      th: 'รถเข็นปิ้งย่างมุมซอย',
      tl: 'Maliit na Ihawan sa Kanto',
    },
    desc: {
      vi: 'Giai đoạn khởi đầu chân thực với số vốn 120k, hai món nền tảng và vỉ than cơ bản. Từng xiên thịt nướng chuẩn độ chín giúp bạn giữ chân khách quen đầu tiên.',
      en: 'A gritty, authentic start with 120k seed cash, two starter recipes, and a compact charcoal grill. Every golden-seared skewer earns your first loyal regulars.',
      ko: '초기 자본 120k와 기본 메뉴 2개, 작은 숯불 그릴로 시작하는 리얼한 창업 단계! 완벽하게 구워낸 한 접시마다 첫 단골 손님이 생깁니다.',
      th: 'เริ่มต้นอย่างท้าทายด้วยทุน 120k เมนูพื้นฐาน 2 อย่าง และเตาถ่านขนาดเล็ก ทุกไม้ที่ย่างสุกพอดีคือลูกค้าประจำคนแรกของคุณ',
      tl: 'Totoong hamon sa pagsisimula gamit ang 120k puhunan, 2 pangunahing ulam, at simpleng ihawan para makuha ang unang mga suki.',
    },
    perks: [
      { text: { vi: 'Vốn khởi đầu 120k — cân đối từng đồng lãi', en: '120k starter cash — every margin counts', ko: '초기 자본 120k — 알뜰한 마진 운영', th: 'ทุนเริ่มต้น 120k — บริหารกำไรทุกบาท', tl: '120k panimulang puhunan — mahalaga bawat tubo' } },
      { text: { vi: '2 khay ướp inox & 1 vỉ than hồng chuẩn chất', en: '2 stainless marinate trays & charcoal grill', ko: '스테인리스 양념 트레이 2개 & 숯불 그릴', th: 'ถาดหมักสแตนเลส 2 ถาด & เตาถ่าน', tl: '2 stainless marinate tray at ihawan' } },
      { text: { vi: 'Tự chế thực đơn & điều chỉnh giá bán linh hoạt', en: 'Custom recipe crafting & dynamic pricing', ko: '자유로운 레시피 조합 및 가격 설정', th: 'สร้างสูตรอาหารและตั้งราคาเองได้', tl: 'Sariling paggawa ng menu at presyo' } },
    ],
  },
  {
    star: 2,
    badge: '/assets/art/star_badge_2.png',
    shortName: { vi: 'Quán quen', en: 'Local Hit', ko: '동네 단골집', th: 'ร้านประจำย่าน', tl: 'Paborito' },
    tierLabel: {
      vi: 'Hạng 2★ · Quán Quen Khu Phố',
      en: '2★ Tier · Neighborhood Favorite',
      ko: '2★ 등급 · 동네 인기 맛집',
      th: 'ระดับ 2★ · ร้านโปรดประจำย่าน',
      tl: 'Antas 2★ · Paborito ng Barangay',
    },
    title: {
      vi: 'Quán Nướng Đông Khách',
      en: 'Bustling Street Eatery',
      ko: '손님으로 붐비는 동네 구이집',
      th: 'ร้านปิ้งย่างลูกค้าแน่นทุกเย็น',
      tl: 'Dinadagsang Ihawan sa Gabi',
    },
    desc: {
      vi: 'Khách văn phòng, sinh viên và gia đình ghé đều mỗi tối. Bắt đầu mở rộng lên tối đa 4 khay ướp inox (bố cục 2×2), thêm hải sản, sốt chấm và nhiều bàn vỉa hè hơn.',
      en: 'Office crowds, students, and families line up every evening. Expand up to 4 stainless marinate trays (2×2 grid), unlock seafood & dipping sauces, and seat more tables.',
      ko: '직장인, 학생, 가족 손님이 매일 저녁 찾아옵니다. 양념 트레이를 최대 4개(2×2)로 늘리고 해산물, 소스, 테이블을 확장하세요.',
      th: 'พนักงานออฟฟิศ นักศึกษา และครอบครัวแวะมาทุกเย็น ขยายถาดหมักได้สูงสุด 4 ถาด (2×2) เพิ่มซีฟู้ด น้ำจิ้ม และโต๊ะเพิ่ม',
      tl: 'Dumarami ang empleyado, estudyante, at pamilya gabi-gabi. Mag-upgrade hanggang 4 na marinate tray (2×2) at dagdagan ng seafood at mesa.',
    },
    perks: [
      { text: { vi: 'Mở rộng tối đa 4 khay ướp inox (bố cục 2×2)', en: 'Expand up to 4 stainless trays (2×2 layout)', ko: '양념 트레이 최대 4개 확장 (2×2 배치)', th: 'ขยายถาดหมักสูงสุด 4 ถาด (จัดวาง 2×2)', tl: 'Hanggang 4 na stainless tray (2×2 grid)' } },
      { text: { vi: 'Mở khoá hải sản, sốt nướng & rau thơm tại Chợ', en: 'Unlock seafood, marinades & herbs at Market', ko: '시장에서 해산물·양념·허브 해금', th: 'ปลดล็อกซีฟู้ด ซอสหมัก และสมุนไพรที่ตลาด', tl: 'I-unlock ang seafood, marinade at pampalasa' } },
      { text: { vi: 'Thuê phụ bếp hỗ trợ nướng & bưng món giờ cao điểm', en: 'Hire helpers to grill & serve peak rush', ko: '피크 타임 보조 직원 고용', th: 'จ้างผู้ช่วยย่างและเสิร์ฟช่วงเวลาเร่งด่วน', tl: 'Mag-hire ng katulong sa rush hour' } },
    ],
  },
  {
    star: 3,
    badge: '/assets/art/star_badge_3.png',
    shortName: { vi: 'Nổi tiếng', en: 'Night Star', ko: '야시장 명소', th: 'ร้านดังกลางคืน', tl: 'Sikat na' },
    tierLabel: {
      vi: 'Hạng 3★ · Quán Nổi Tiếng',
      en: '3★ Tier · Night-Market Famous',
      ko: '3★ 등급 · 야시장 유명 맛집',
      th: 'ระดับ 3★ · ร้านดังประจำถนนคนเดิน',
      tl: 'Antas 3★ · Sikat sa Night Market',
    },
    title: {
      vi: 'Thương Hiệu Phố Đêm',
      en: 'Famous Night-Market Spot',
      ko: '소문난 야시장 대표 브랜드',
      th: 'แบรนด์ปิ้งย่างชื่อดังยามค่ำคืน',
      tl: 'Sikat na Street BBQ Spot',
    },
    desc: {
      vi: 'Cột mốc bước ngoặt! Từ 3★ trở lên hệ thống đánh giá đa tiêu chí khắt khe hơn về sự đa dạng thực đơn, tỉ lệ phục vụ và uy tín mỗi ca. Mở khoá Bộ ướp nhanh Lv.1 mua bằng Xu!',
      en: 'A major milestone! From 3★ upward, promotion evaluates menu diversity, service consistency, and daily star points. Unlocks Coin-only Quick Marinator Lv.1!',
      ko: '중요한 전환점! 3★부터는 메뉴 다양성, 서비스 완성도, 일일 별점 등 다중 기준이 까다로워집니다. 코인으로 구매하는 쾌속 양념기 Lv.1이 해금됩니다!',
      th: 'จุดเปลี่ยนสำคัญ! ตั้งแต่ 3★ ขึ้นไปต้องผ่านเกณฑ์หลากหลายทั้งความหลากหลายของเมนูและคะแนนดาว พร้อมปลดล็อกชุดหมักเร็ว Lv.1 ซื้อได้ด้วยเหรียญ!',
      tl: 'Malaking hakbang! Mula 3★ pataas, mas mahigpit ang pamantayan sa menu diversity at daily star points. Mabibili na ang Quick Marinator Lv.1 gamit ang barya!',
    },
    perks: [
      { text: { vi: 'Mở mua Bộ ướp nhanh Lv.1 bằng Xu (2.500k)', en: 'Unlocks Coin-only Quick Marinator Lv.1 (2,500k)', ko: '코인으로 쾌속 양념기 Lv.1 구매 해금 (2,500k)', th: 'ปลดล็อกชุดหมักเร็ว Lv.1 ซื้อด้วยเหรียญ (2,500k)', tl: 'Quick Marinator Lv.1 mabibili ng barya (2,500k)' }, vip: true },
      { text: { vi: 'Khách VIP & thực khách sành ăn ghé quán mỗi tối', en: 'VIP gourmets & food critics visit nightly', ko: 'VIP 미식가 & 평론가 방문 시작', th: 'ลูกค้า VIP และนักชิมแวะมาทุกคืน', tl: 'Mga VIP guest at food critic gabi-gabi' } },
      { text: { vi: 'Tích luỹ điểm sao mỗi ca theo nhiều tiêu chí', en: 'Multi-criteria daily star progression', ko: '다중 평가 기준 기반 일일 별점 누적', th: 'สะสมคะแนนดาวหลายเกณฑ์ทุกกะ', tl: 'Multi-criteria star rating bawat shift' } },
    ],
  },
  {
    star: 4,
    badge: '/assets/art/star_badge_4.png',
    shortName: { vi: 'Trứ danh', en: 'Grill Master', ko: '숯불 장인', th: 'เซียนเตาถ่าน', tl: 'Dalubhasa' },
    tierLabel: {
      vi: 'Hạng 4★ · Tinh Hoa Nướng Than',
      en: '4★ Tier · Charcoal Craft Master',
      ko: '4★ 등급 · 숯불 요리의 장인',
      th: 'ระดับ 4★ · ปรมาจารย์ปิ้งย่างเตาถ่าน',
      tl: 'Antas 4★ · Master ng Ihawan',
    },
    title: {
      vi: 'Quán Nướng Trứ Danh',
      en: 'Renowned Grill House',
      ko: '명성 높은 프리미엄 구이집',
      th: 'ร้านปิ้งย่างเลื่องชื่อ',
      tl: 'Kilalang Grill House',
    },
    desc: {
      vi: 'Chặng leo hạng cam go nhất trước đỉnh cao 5★. Thực đơn phải hội tụ đặc sản thượng hạng, tốc độ ra món chuẩn xác và không gian trang trí lộng lẫy đèn lồng.',
      en: 'The toughest climb before 5★ mastery. Requires a diverse gourmet menu, near-zero burnt dishes during 3-minute rushes, and atmospheric lantern-lit decor.',
      ko: '5★ 정상을 향한 가장 치열한 관문! 프리미엄 특선 메뉴, 3분 피크 타임 무결점 서빙, 화려한 등불 인테리어가 모두 필요합니다.',
      th: 'ด่านทดสอบสุดโหดก่อนถึง 5★ ต้องมีเมนูพิเศษหลากหลาย ย่างแม่นยำแทบไม่ไหม้ และตกแต่งร้านด้วยโคมไฟอย่างสวยงาม',
      tl: 'Pinakamahirap na yugto bago ang 5★. Kailangan ng VIP menu, mabilis na serbisyo na walang sunog, at magandang dekorasyon.',
    },
    perks: [
      { text: { vi: 'Mở mua Bộ ướp nhanh Lv.2 bằng Xu (5.500k)', en: 'Unlocks Coin-only Quick Marinator Lv.2 (5,500k)', ko: '코인으로 쾌속 양념기 Lv.2 구매 해금 (5,500k)', th: 'ปลดล็อกชุดหมักเร็ว Lv.2 ซื้อด้วยเหรียญ (5,500k)', tl: 'Quick Marinator Lv.2 mabibili ng barya (5,500k)' }, vip: true },
      { text: { vi: 'Thực đơn Đặc sản VIP (Wagyu, Tomahawk, Tôm hùm)', en: 'Signature VIP dishes (Wagyu, Tomahawk, Lobster)', ko: 'VIP 특선 메뉴 (와규, 토마호크, 랍스터)', th: 'เมนูพิเศษ VIP (วากิว โทมาฮอว์ก ล็อบสเตอร์)', tl: 'Mga VIP dish (Wagyu, Tomahawk, Lobster)' } },
      { text: { vi: 'Tiền bo hậu hĩnh & trang trí quán hút khách VIP', en: 'Generous tips & artisan decor boost VIP flow', ko: '높은 팁 수익 & VIP 유입 인테리어 효과', th: 'ทิปงามและของตกแต่งดึงดูดลูกค้า VIP', tl: 'Malaking tip at dekorasyong pang-VIP' } },
    ],
  },
  {
    star: 5,
    badge: '/assets/art/star_badge_5.png',
    shortName: { vi: 'Huyền thoại', en: '5★ Legend', ko: '5★ 전설', th: 'ตำนาน 5★', tl: 'Alamat 5★' },
    tierLabel: {
      vi: 'Hạng 5★ · Huyền Thoại Vỉa Hè',
      en: '5★ Tier · Sidewalk Legend',
      ko: '5★ 등급 · 길거리 미식의 전설',
      th: 'ระดับ 5★ · ตำนานปิ้งย่างริมทาง',
      tl: 'Antas 5★ · Alamat ng Street BBQ',
    },
    title: {
      vi: 'Đỉnh Cao Ẩm Thực Đêm',
      en: 'Pinnacle of Street BBQ',
      ko: '야시장 숯불구이의 정점',
      th: 'จุดสูงสุดแห่งปิ้งย่างยามค่ำคืน',
      tl: 'Tuktok ng Night-Market BBQ',
    },
    desc: {
      vi: 'Danh hiệu danh giá nhất dành cho chủ quán bền bỉ! Huy hiệu 5★ vàng rực xuất hiện nổi bật trên Bảng Xếp Hạng toàn cầu khi người chơi khác ghé thăm quán của bạn.',
      en: 'The ultimate prestige reserved for dedicated grill masters! Your gleaming 5★ emblem shines on global leaderboards whenever rival players visit your decorated shop.',
      ko: '끈기 있는 마스터 셰프에게만 허락되는 최고 영예! 황금빛 5★ 배지가 글로벌 랭킹과 가게 방문 화면에 빛납니다.',
      th: 'เกียรติยศสูงสุดสำหรับเจ้าของร้านตัวจริง! ตรา 5★ สีทองโดดเด่นบนกระดานผู้นำระดับโลกเมื่อผู้เล่นอื่นเข้ามาเยี่ยมชมร้านของคุณ',
      tl: 'Pinakamataas na karangalan para sa matiyagang chef! Kumikinang ang iyong 5★ badge sa World Leaderboard tuwing may bumibisita sa tindahan mo.',
    },
    perks: [
      { text: { vi: 'Huy hiệu 5★ vinh danh trên Bảng Xếp Hạng toàn cầu', en: 'Prestigious 5★ Emblem on Global Leaderboards', ko: '글로벌 랭킹 황금 5★ 배지 표시', th: 'ตรา 5★ โดดเด่นบนกระดานผู้นำระดับโลก', tl: '5★ Emblem sa World Leaderboard' }, vip: true },
      { text: { vi: 'Khoe không gian quán & ảnh đại diện tự cắt khi khách thăm', en: 'Showcase your decorated shop & custom avatar to visitors', ko: '방문객에게 인테리어와 커스텀 프로필 공개', th: 'อวดร้านสวยและรูปโปรไฟล์เมื่อเพื่อนมาเยี่ยมชม', tl: 'Ipagmalaki ang tindahan at custom avatar sa bisita' } },
      { text: { vi: 'Đua Top Doanh thu & Kim cương cùng hàng nghìn đầu bếp', en: 'Compete on Revenue & Gems top rankings', ko: '매출 & 보석 부문 글로벌 톱 랭킹 경쟁', th: 'แข่งขันอันดับรายได้และเพชรระดับโลก', tl: 'Makipagkumpitensya sa Revenue at Gems ranking' } },
    ],
  },
];

export interface ShowcaseItem {
  img: string;
  name: LocalizedText;
  desc: LocalizedText;
  tag: LocalizedText;
  vip?: boolean;
}

export const MENU_ITEMS: ShowcaseItem[] = [
  {
    img: '/assets/art/bo_wagyu.png',
    name: { vi: 'Bò Wagyu A5 Nướng Đá', en: 'A5 Wagyu Charcoal Cut', ko: 'A5 와규 숯불구이', th: 'เนื้อวากิว A5 ย่างถ่าน', tl: 'A5 Wagyu Charcoal Cut' },
    desc: {
      vi: 'Vân mỡ cẩm thạch mềm tan — biên lãi khủng & tiền bo cao từ khách VIP.',
      en: 'Rich marbled perfection — huge profit margins & generous VIP tips.',
      ko: '입에서 녹는 마블링 — 압도적인 수익률과 높은 VIP 팁을 선사합니다.',
      th: 'ลายหินอ่อนนุ่มละลายในปาก กำไรสูงและได้ทิปงามจากลูกค้า VIP',
      tl: 'Malambot at malinamnam — malaking tubo at malaking tip mula sa mga VIP.',
    },
    tag: { vi: 'Đặc sản VIP', en: 'VIP Signature', ko: 'VIP 특선', th: 'เมนู VIP', tl: 'VIP Signature' },
    vip: true,
  },
  {
    img: '/assets/art/bo_tomahawk.png',
    name: { vi: 'Sườn Bò Tomahawk', en: 'Tomahawk Ribeye Steak', ko: '토마호크 스테이크', th: 'สเต๊กโทมาฮอว์ก', tl: 'Tomahawk Ribeye Steak' },
    desc: {
      vi: 'Miếng sườn khổng lồ áp lửa than hồng, điểm nhấn đắt giá của quán 4★–5★.',
      en: 'Show-stopping bone-in steak seared over hot embers for 4★–5★ crowds.',
      ko: '숯불 위에서 압도적 비주얼을 뽐내는 4★~5★ 가게의 대표 메뉴.',
      th: 'สเต๊กชิ้นโตย่างไฟถ่านร้อนระอุ จุดเด่นประจำร้านระดับ 4★–5★',
      tl: 'Malaking bone-in steak na paborito sa 4★–5★ ihawan.',
    },
    tag: { vi: 'Đặc sản VIP', en: 'VIP Signature', ko: 'VIP 특선', th: 'เมนู VIP', tl: 'VIP Signature' },
    vip: true,
  },
  {
    img: '/assets/art/tom_hum.png',
    name: { vi: 'Tôm Hùm Nướng Bơ Tỏi', en: 'Garlic Butter Lobster', ko: '갈릭버터 랍스터', th: 'ล็อบสเตอร์ย่างเนยกระเทียม', tl: 'Garlic Butter Lobster' },
    desc: {
      vi: 'Hải sản cao cấp chín nhanh trên vỉ, kéo doanh thu vọt đỉnh cuối ca.',
      en: 'High-value grilled seafood that skyrockets your shift revenue.',
      ko: '빠르게 익는 고급 해산물 — 마감 직전 매출을 폭발적으로 끌어올립니다.',
      th: 'ซีฟู้ดพรีเมียมสุกไวบนเตา ดันยอดขายพุ่งทะยานท้ายกะ',
      tl: 'Premium na seafood na mabilis maluto at nagpapataas ng kita.',
    },
    tag: { vi: 'Hải sản VIP', en: 'VIP Seafood', ko: 'VIP 해산물', th: 'ซีฟู้ด VIP', tl: 'VIP Seafood' },
    vip: true,
  },
  {
    img: '/assets/art/bao_ngu.png',
    name: { vi: 'Bào Ngư Nướng Mỡ Hành', en: 'Chargrilled Abalone', ko: '전복 파기름 숯불구이', th: 'เป๋าฮื้อย่างน้ำมันต้นหอม', tl: 'Chargrilled Abalone' },
    desc: {
      vi: 'Món khoái khẩu của thực khách sành ăn — ghi điểm đa dạng thực đơn.',
      en: 'Critic favorite that boosts your menu diversity score.',
      ko: '미식가들이 사랑하는 별미 — 메뉴 다양성 점수를 높여줍니다.',
      th: 'ของโปรดนักชิม ช่วยเพิ่มคะแนนความหลากหลายของเมนู',
      tl: 'Paborito ng mga food critic at pampataas ng menu diversity.',
    },
    tag: { vi: 'Hải sản VIP', en: 'VIP Seafood', ko: 'VIP 해산물', th: 'ซีฟู้ด VIP', tl: 'VIP Seafood' },
    vip: true,
  },
  {
    img: '/assets/art/ba_chi_heo.png',
    name: { vi: 'Ba Chỉ Heo Nướng Sa Tế', en: 'Satay Pork Belly', ko: '사테 삼겹살 구이', th: 'หมูสามชั้นย่างซอสสะเต๊ะ', tl: 'Satay Pork Belly' },
    desc: {
      vi: 'Món tủ quốc dân ngay từ Ngày 1, dễ bán, ổn định dòng tiền khởi nghiệp.',
      en: 'Day-1 street-food classic with steady orders and reliable margins.',
      ko: '1일차부터 사랑받는 국민 메뉴 — 안정적인 현금 흐름의 핵심.',
      th: 'เมนูคลาสสิกตั้งแต่วันแรก ขายง่าย สร้างกระแสเงินสดมั่นคง',
      tl: 'Classic na ulam mula Araw 1 — mabenta at maaasahan ang kita.',
    },
    tag: { vi: 'Món quốc dân', en: 'Street Classic', ko: '기본 인기', th: 'เมนูยอดนิยม', tl: 'Street Classic' },
  },
  {
    img: '/assets/art/suon_cuu.png',
    name: { vi: 'Sườn Cừu Thảo Mộc', en: 'Herb-Crusted Lamb Rack', ko: '허브 양갈비 구이', th: 'ซี่โครงแกะย่างสมุนไพร', tl: 'Herb-Crusted Lamb Rack' },
    desc: {
      vi: 'Chín chậm cần canh lửa khéo tay — phần thưởng xứng đáng cho đầu bếp chắc tay.',
      en: 'Longer grill time rewards careful timing with premium returns.',
      ko: '세심한 불 조절이 필요한 만큼 넉넉한 수익으로 보답하는 고급 메뉴.',
      th: 'ใช้เวลาย่างนานขึ้นแต่คุ้มค่าสำหรับเชฟที่คุมไฟเก่ง',
      tl: 'Mas matagal ihawin pero sulit ang mataas na kita.',
    },
    tag: { vi: 'Chợ đặc sản', en: 'Market Special', ko: '시장 특선', th: 'พิเศษจากตลาด', tl: 'Market Special' },
  },
  {
    img: '/assets/art/tra_dao_cam_sa.png',
    name: { vi: 'Trà Đào Cam Sả', en: 'Peach Lemongrass Tea', ko: '복숭아 레몬그라스 티', th: 'ชาพีชส้มตะไคร้', tl: 'Peach Lemongrass Tea' },
    desc: {
      vi: 'Thức uống giải ngấy chuẩn vị vỉa hè, tăng thêm doanh thu phụ mỗi bàn.',
      en: 'Refreshing street beverage that lifts every table check.',
      ko: '구이 요리와 찰떡궁합인 상큼한 음료로 객단가를 높여줍니다.',
      th: 'เครื่องดื่มสดชื่นแก้เลี่ยน ช่วยเพิ่มยอดบิลทุกโต๊ะ',
      tl: 'Preskong inumin na nagpapataas ng kita sa bawat mesa.',
    },
    tag: { vi: 'Đồ uống quán', en: 'House Drink', ko: '인기 음료', th: 'เครื่องดื่ม', tl: 'House Drink' },
  },
  {
    img: '/assets/art/bia_thu_cong.png',
    name: { vi: 'Bia Thủ Công Lạnh', en: 'Chilled Craft Beer', ko: '시원한 수제 맥주', th: 'คราฟต์เบียร์เย็นเจี๊ยบ', tl: 'Chilled Craft Beer' },
    desc: {
      vi: 'Cặp bài trùng của đồ nướng đêm — kéo thêm khách nhóm & tiền bo.',
      en: 'The ultimate charcoal-BBQ pairing for lively evening groups.',
      ko: '야시장 숯불구이의 완벽한 짝꿍 — 단체 손님과 팁을 불러옵니다.',
      th: 'คู่แท้ของปิ้งย่างยามดึก ดึงดูดลูกค้ากลุ่มและเพิ่มทิป',
      tl: 'Perpektong kapares ng inihaw para sa barkada at mas malaking tip.',
    },
    tag: { vi: 'Đồ uống VIP', en: 'VIP Drink', ko: 'VIP 음료', th: 'เครื่องดื่ม VIP', tl: 'VIP Drink' },
    vip: true,
  },
];

export const DECOR_ITEMS: ShowcaseItem[] = [
  {
    img: '/assets/art/den_long.png',
    name: { vi: 'Dây Đèn Lồng Phố Cổ', en: 'Warm Lantern Garland', ko: '따뜻한 야시장 등불', th: 'สายโคมไฟเมืองเก่า', tl: 'Warm Lantern Garland' },
    desc: {
      vi: 'Thắp sáng không gian nướng đêm ấm cúng, giúp khách kiên nhẫn chờ món hơn.',
      en: 'Bathes your sidewalk in cozy glow and boosts guest patience.',
      ko: '아늑한 야시장 분위기를 연출해 손님들의 대기 인내심을 높여줍니다.',
      th: 'เพิ่มบรรยากาศอบอุ่นยามค่ำคืน ช่วยให้ลูกค้ารออาหารได้นานขึ้น',
      tl: 'Nagbibigay ng mainit na liwanag at mas mahabang pasensya ng customer.',
    },
    tag: { vi: 'Trang trí quán', en: 'Shop Decor', ko: '가게 인테리어', th: 'ตกแต่งร้าน', tl: 'Shop Decor' },
  },
  {
    img: '/assets/art/meo_than_tai.png',
    name: { vi: 'Mèo Thần Tài Vàng', en: 'Golden Lucky Cat', ko: '황금 마네키네코', th: 'แมวกวักสีทอง', tl: 'Golden Lucky Cat' },
    desc: {
      vi: 'Linh vật chiêu tài đặt quầy thu ngân — tăng tỉ lệ tiền bo từ thực khách.',
      en: 'Countertop charm that lifts customer tip generosity.',
      ko: '카운터 위 행운의 마스코트 — 손님들의 팁 확률을 높여줍니다.',
      th: 'เครื่องรางเรียกทรัพย์ประจำเคาน์เตอร์ ช่วยเพิ่มโอกาสได้รับทิป',
      tl: 'Pampaswerte sa counter na nagpapataas ng tip ng mga customer.',
    },
    tag: { vi: 'Trang trí VIP', en: 'VIP Decor', ko: 'VIP 장식', th: 'ตกแต่ง VIP', tl: 'VIP Decor' },
    vip: true,
  },
  {
    img: '/assets/art/rem_noren.png',
    name: { vi: 'Rèm Vải Noren Thủ Công', en: 'Artisan Noren Curtain', ko: '장인 노렌 커튼', th: 'ม่านโนเร็นทำมือ', tl: 'Artisan Noren Curtain' },
    desc: {
      vi: 'Điểm nhấn thẩm mỹ sang trọng cho mặt tiền quán khi người chơi khác ghé thăm.',
      en: 'Signature storefront canopy showcased when rival chefs visit.',
      ko: '다른 유저가 가게를 방문할 때 시선을 사로잡는 고급 외관 포인트.',
      th: 'จุดเด่นหน้าร้านสุดพรีเมียม โชว์ความเท่เมื่อผู้เล่นอื่นแวะชมร้าน',
      tl: 'Magarang harapan ng tindahan na kapansin-pansin sa mga bisita.',
    },
    tag: { vi: 'Trang trí VIP', en: 'VIP Decor', ko: 'VIP 장식', th: 'ตกแต่ง VIP', tl: 'VIP Decor' },
    vip: true,
  },
  {
    img: '/assets/art/bien_neon.png',
    name: { vi: 'Biển Đèn Quán Đêm', en: 'Night-Market Signboard', ko: '야시장 네온 간판', th: 'ป้ายไฟร้านกลางคืน', tl: 'Night-Market Signboard' },
    desc: {
      vi: 'Kéo khách đi đường ghé vào quán liên tục trong khung giờ cao điểm 17:00–23:00.',
      en: 'Draws hungry passersby during the 17:00–23:00 evening rush.',
      ko: '17:00~23:00 피크 타임 동안 지나가는 행인들을 가게로 이끕니다.',
      th: 'ดึงดูดลูกค้าเดินผ่านให้แวะเข้าร้านตลอดช่วง 17:00–23:00',
      tl: 'Umaakit ng mga nagdaraan tuwing 17:00–23:00 rush hour.',
    },
    tag: { vi: 'Mặt tiền quán', en: 'Storefront', ko: '가게 외관', th: 'หน้าร้าน', tl: 'Storefront' },
  },
  {
    img: '/assets/art/gian_hoa_giay.png',
    name: { vi: 'Giàn Hoa Giấy Vỉa Hè', en: 'Sidewalk Bougainvillea', ko: '길거리 부겐빌레아 덩굴', th: 'ซุ้มเฟื่องฟ้าริมทาง', tl: 'Sidewalk Bougainvillea' },
    desc: {
      vi: 'Góc check-in đậm chất phố Việt, tạo dấu ấn riêng biệt cho quán 4★–5★.',
      en: 'Iconic Vietnamese street canopy giving 4★–5★ shops real character.',
      ko: '4★~5★ 가게에 독보적인 감성을 더하는 포토존 꽃 아치.',
      th: 'มุมเช็กอินสุดมีเสน่ห์ เติมเอกลักษณ์ให้ร้านระดับ 4★–5★',
      tl: 'Makulay na bulaklak na nagbibigay ng karakter sa 4★–5★ ihawan.',
    },
    tag: { vi: 'Trang trí quán', en: 'Shop Decor', ko: '가게 인테리어', th: 'ตกแต่งร้าน', tl: 'Shop Decor' },
  },
  {
    img: '/assets/art/vi_than.png',
    name: { vi: 'Vỉ Nướng Than Inox Nâng Cấp', en: 'Upgraded Charcoal Grill', ko: '업그레이드 숯불 그릴', th: 'เตาถ่านสแตนเลสอัปเกรด', tl: 'Upgraded Charcoal Grill' },
    desc: {
      vi: 'Tăng sức chứa vỉ nướng, xử lý nhiều đơn cùng lúc không lo quá tải giờ vàng.',
      en: 'Expands grill capacity to handle simultaneous rush-hour orders.',
      ko: '그릴 수용량을 늘려 피크 타임 동시 주문도 거뜬히 처리합니다.',
      th: 'เพิ่มพื้นที่ปิ้งย่าง รับมือออเดอร์พร้อมกันได้สบายในช่วงพีค',
      tl: 'Mas maluwag na ihawan para sa sabay-sabay na order.',
    },
    tag: { vi: 'Thiết bị bếp', en: 'Kitchen Gear', ko: '주방 장비', th: 'อุปกรณ์ครัว', tl: 'Kitchen Gear' },
  },
  {
    img: '/assets/art/app_trophy.png',
    name: { vi: 'Cúp Top Bảng Xếp Hạng', en: 'Global Leaderboard Trophy', ko: '글로벌 랭킹 트로피', th: 'ถ้วยกระดานผู้นำระดับโลก', tl: 'World Leaderboard Trophy' },
    desc: {
      vi: 'Vinh danh chủ quán dẫn đầu Doanh thu & Kim cương trên toàn máy chủ.',
      en: 'Honors top chefs leading global Revenue & Gems rankings.',
      ko: '전 세계 매출 및 보석 랭킹 1위 셰프에게 주어지는 명예.',
      th: 'เกียรติยศสำหรับสุดยอดเชฟผู้นำอันดับรายได้และเพชรทั่วเซิร์ฟเวอร์',
      tl: 'Parangal sa nangunguna sa Revenue at Gems sa buong server.',
    },
    tag: { vi: 'Vinh danh', en: 'Prestige', ko: '명예 보상', th: 'เกียรติยศ', tl: 'Prestige' },
    vip: true,
  },
  {
    img: '/assets/art/gem.png',
    name: { vi: 'Kim Cương & Pass Mùa', en: 'Gems & Seasonal Pass', ko: '보석 & 시즌 패스', th: 'เพชรและพาสฤดูกาล', tl: 'Gems & Night Pass' },
    desc: {
      vi: 'Săn nhiệm vụ ngày, mở rương thành tích và sưu tầm trang trí giới hạn theo mùa.',
      en: 'Complete daily quests, open reward chests, and collect seasonal decor.',
      ko: '일일 미션을 완료하고 보상 상자를 열어 시즌 한정 장식을 수집하세요.',
      th: 'ทำภารกิจรายวัน เปิดหีบรางวัล และสะสมของตกแต่งลิมิเต็ดตามฤดูกาล',
      tl: 'Tapusin ang daily quest, buksan ang chest, at kolektahin ang seasonal decor.',
    },
    tag: { vi: 'Thành tích', en: 'Rewards', ko: '시즌 보상', th: 'รางวัล', tl: 'Rewards' },
    vip: true,
  },
];
