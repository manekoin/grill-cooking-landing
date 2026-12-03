export type Lang = 'vi' | 'en';

export interface BiText {
  vi: string;
  en: string;
}

export interface ScreenItem {
  key: 'title' | 'bep' | 'quan' | 'menu' | 'shop' | 'summary';
  tabLabel: BiText;
  title: BiText;
  caption: BiText;
}

export const SCREENSHOTS: ScreenItem[] = [
  {
    key: 'bep',
    tabLabel: { vi: 'Bếp than hồng', en: 'Charcoal Grill' },
    title: { vi: 'Canh lửa nướng than hồng 3 phút', en: '3-Minute Charcoal Grill Rush' },
    caption: {
      vi: 'Ướp thịt trên khay inox rồi đặt lên vỉ than. Vòng xanh đang nướng, vòng vàng chín tới là gắp ngay — để đỏ quá tay là cháy mất vốn!',
      en: 'Marinate cuts on stainless trays and drop them over glowing coals. Green means grilling, golden means serve immediately — red means burnt!',
    },
  },
  {
    key: 'quan',
    tabLabel: { vi: 'Sảnh quán đêm', en: 'Night Sidewalk' },
    title: { vi: 'Sảnh quán vỉa hè đông nghịt khách', en: 'Lively Night-Market Sidewalk' },
    caption: {
      vi: 'Từ quán nhỏ vài bộ bàn nhựa thấp cho đến phố nướng rực rỡ đèn lồng — phục vụ khách tại quán lẫn mang về theo đúng đơn gọi món.',
      en: 'Grow from a couple of plastic sidewalk stools into a lantern-lit night-market hotspot serving dine-in and takeaway orders.',
    },
  },
  {
    key: 'menu',
    tabLabel: { vi: 'Chế món & Định giá', en: 'Custom Menu' },
    title: { vi: 'Tự chế công thức & chốt giá bán', en: 'Craft Recipes & Set Your Prices' },
    caption: {
      vi: 'Tự do phối thịt, hải sản, sốt ướp, sốt chấm, rau củ & gia vị rồi đặt giá bán theo chiến lược: bán rẻ kéo khách hay đặc sản lãi cao.',
      en: 'Combine meats, seafood, marinades, dips, herbs & spices, then tune your menu price between crowd-pleasing value and gourmet margin.',
    },
  },
  {
    key: 'shop',
    tabLabel: { vi: 'Chợ nguyên liệu', en: 'Fresh Market' },
    title: { vi: 'Chợ sỉ nguyên liệu & Nâng cấp quán', en: 'Wholesale Market & Upgrades' },
    caption: {
      vi: 'Nhập thêm thịt, hải sản tươi sống, mở rộng tối đa 4 khay ướp inox, thuê phụ bếp và mua Bộ ướp nhanh bằng Xu ở mốc 3★–4★.',
      en: 'Stock premium meats & seafood, expand up to 4 stainless marinate trays, hire staff, and unlock Coin-only Quick Marinators at 3★–4★.',
    },
  },
  {
    key: 'summary',
    tabLabel: { vi: 'Chốt sổ cuối ca', en: 'Shift Ledger' },
    title: { vi: 'Chốt sổ ca bán & Đánh giá sao ngày', en: 'End-of-Shift Ledger & Star Rating' },
    caption: {
      vi: 'Theo dõi rõ doanh thu, tiền bo, vốn nhập nguyên liệu, số món cháy và điểm sao đóng góp vào lộ trình thăng hạng 1★ → 5★.',
      en: 'Review revenue, customer tips, ingredient costs, burnt losses, and daily star points fueling your 1★ → 5★ progression.',
    },
  },
  {
    key: 'title',
    tabLabel: { vi: 'Mặt tiền quán', en: 'Storefront' },
    title: { vi: 'Góc phố hoàng hôn chuẩn chất Việt', en: 'Warm Vietnamese Sunset Storefront' },
    caption: {
      vi: 'Không gian nghệ thuật ấm áp, bảng hiệu rực sáng, huy hiệu sao quán, bảng xếp hạng toàn cầu và đồng bộ đám mây tiện lợi.',
      en: 'Hand-crafted warm street-food atmosphere featuring your shop star badge, global leaderboards, and seamless cloud save.',
    },
  },
];

export interface StarTier {
  star: number;
  badge: string;
  shortName: BiText;
  tierLabel: BiText;
  title: BiText;
  desc: BiText;
  perks: { text: BiText; vip?: boolean }[];
}

export const STAR_TIERS: StarTier[] = [
  {
    star: 1,
    badge: '/assets/art/star_badge_1.png',
    shortName: { vi: 'Khởi nghiệp', en: 'Street Cart' },
    tierLabel: { vi: 'Hạng 1★ · Khởi Nghiệp Vỉa Hè', en: '1★ Tier · Humble Street Cart' },
    title: { vi: 'Xe Nướng Nhỏ Góc Phố', en: 'Corner Sidewalk Cart' },
    desc: {
      vi: 'Giai đoạn khởi đầu chân thực với số vốn 120k, hai món nền tảng và vỉ than cơ bản. Từng xiên thịt nướng chuẩn độ chín giúp bạn giữ chân khách quen đầu tiên.',
      en: 'A gritty, authentic start with 120k seed cash, two starter recipes, and a compact charcoal grill. Every golden-seared skewer earns your first loyal regulars.',
    },
    perks: [
      { text: { vi: 'Vốn khởi đầu 120k — cân đối từng đồng lãi', en: '120k starter cash — every margin counts' } },
      { text: { vi: '2 khay ướp inox & 1 vỉ than hồng chuẩn chất', en: '2 stainless marinate trays & charcoal grill' } },
      { text: { vi: 'Tự chế thực đơn & điều chỉnh giá bán linh hoạt', en: 'Custom recipe crafting & dynamic pricing' } },
    ],
  },
  {
    star: 2,
    badge: '/assets/art/star_badge_2.png',
    shortName: { vi: 'Quán quen', en: 'Local Hit' },
    tierLabel: { vi: 'Hạng 2★ · Quán Quen Khu Phố', en: '2★ Tier · Neighborhood Favorite' },
    title: { vi: 'Quán Nướng Đông Khách', en: 'Bustling Street Eatery' },
    desc: {
      vi: 'Khách văn phòng, sinh viên và gia đình ghé đều mỗi tối. Bắt đầu mở rộng lên tối đa 4 khay ướp inox (bố cục 2×2), thêm hải sản, sốt chấm và nhiều bàn vỉa hè hơn.',
      en: 'Office crowds, students, and families line up every evening. Expand up to 4 stainless marinate trays (2×2 grid), unlock seafood & dipping sauces, and seat more tables.',
    },
    perks: [
      { text: { vi: 'Mở rộng tối đa 4 khay ướp inox (bố cục 2×2)', en: 'Expand up to 4 stainless trays (2×2 layout)' } },
      { text: { vi: 'Mở khoá hải sản, sốt nướng & rau thơm tại Chợ', en: 'Unlock seafood, marinades & herbs at Market' } },
      { text: { vi: 'Thuê phụ bếp hỗ trợ nướng & bưng món giờ cao điểm', en: 'Hire helpers to grill & serve peak rush' } },
    ],
  },
  {
    star: 3,
    badge: '/assets/art/star_badge_3.png',
    shortName: { vi: 'Nổi tiếng', en: 'Night Star' },
    tierLabel: { vi: 'Hạng 3★ · Quán Nổi Tiếng', en: '3★ Tier · Night-Market Famous' },
    title: { vi: 'Thương Hiệu Phố Đêm', en: 'Famous Night-Market Spot' },
    desc: {
      vi: 'Cột mốc bước ngoặt! Từ 3★ trở lên hệ thống đánh giá đa tiêu chí khắt khe hơn về sự đa dạng thực đơn, tỉ lệ phục vụ và uy tín mỗi ca. Mở khoá Bộ ướp nhanh Lv.1 mua bằng Xu!',
      en: 'A major milestone! From 3★ upward, promotion evaluates menu diversity, service consistency, and daily star points. Unlocks Coin-only Quick Marinator Lv.1!',
    },
    perks: [
      { text: { vi: 'Mở mua Bộ ướp nhanh Lv.1 bằng Xu (2.500k)', en: 'Unlocks Coin-only Quick Marinator Lv.1 (2,500k)' }, vip: true },
      { text: { vi: 'Khách VIP & thực khách sành ăn ghé quán mỗi tối', en: 'VIP gourmets & food critics visit nightly' } },
      { text: { vi: 'Tích luỹ điểm sao mỗi ca theo nhiều tiêu chí', en: 'Multi-criteria daily star progression' } },
    ],
  },
  {
    star: 4,
    badge: '/assets/art/star_badge_4.png',
    shortName: { vi: 'Trứ danh', en: 'Grill Master' },
    tierLabel: { vi: 'Hạng 4★ · Tinh Hoa Nướng Than', en: '4★ Tier · Charcoal Craft Master' },
    title: { vi: 'Quán Nướng Trứ Danh', en: 'Renowned Grill House' },
    desc: {
      vi: 'Chặng leo hạng cam go nhất trước đỉnh cao 5★. Thực đơn phải hội tụ đặc sản thượng hạng, tốc độ ra món chuẩn xác và không gian trang trí lộng lẫy đèn lồng.',
      en: 'The toughest climb before 5★ mastery. Requires a diverse gourmet menu, near-zero burnt dishes during 3-minute rushes, and atmospheric lantern-lit decor.',
    },
    perks: [
      { text: { vi: 'Mở mua Bộ ướp nhanh Lv.2 bằng Xu (5.500k)', en: 'Unlocks Coin-only Quick Marinator Lv.2 (5,500k)' }, vip: true },
      { text: { vi: 'Thực đơn Đặc sản VIP (Wagyu, Tomahawk, Tôm hùm)', en: 'Signature VIP dishes (Wagyu, Tomahawk, Lobster)' } },
      { text: { vi: 'Tiền bo hậu hĩnh & trang trí quán hút khách VIP', en: 'Generous tips & artisan decor boost VIP flow' } },
    ],
  },
  {
    star: 5,
    badge: '/assets/art/star_badge_5.png',
    shortName: { vi: 'Huyền thoại', en: '5★ Legend' },
    tierLabel: { vi: 'Hạng 5★ · Huyền Thoại Vỉa Hè', en: '5★ Tier · Sidewalk Legend' },
    title: { vi: 'Đỉnh Cao Ẩm Thực Đêm', en: 'Pinnacle of Street BBQ' },
    desc: {
      vi: 'Danh hiệu danh giá nhất dành cho chủ quán bền bỉ! Huy hiệu 5★ vàng rực xuất hiện nổi bật trên Bảng Xếp Hạng toàn cầu khi người chơi khác ghé thăm quán của bạn.',
      en: 'The ultimate prestige reserved for dedicated grill masters! Your gleaming 5★ emblem shines on global leaderboards whenever rival players visit your decorated shop.',
    },
    perks: [
      { text: { vi: 'Huy hiệu 5★ vinh danh trên Bảng Xếp Hạng toàn cầu', en: 'Prestigious 5★ Emblem on Global Leaderboards' }, vip: true },
      { text: { vi: 'Khoe không gian quán & ảnh đại diện tự cắt khi khách thăm', en: 'Showcase your decorated shop & custom avatar to visitors' } },
      { text: { vi: 'Đua Top Doanh thu & Kim cương cùng hàng nghìn đầu bếp', en: 'Compete on Revenue & Gems top rankings' } },
    ],
  },
];

export interface ShowcaseItem {
  img: string;
  name: BiText;
  desc: BiText;
  tag: BiText;
  vip?: boolean;
}

export const MENU_ITEMS: ShowcaseItem[] = [
  {
    img: '/assets/art/bo_wagyu.png',
    name: { vi: 'Bò Wagyu A5 Nướng Đá', en: 'A5 Wagyu Charcoal Cut' },
    desc: { vi: 'Vân mỡ cẩm thạch mềm tan — biên lãi khủng & tiền bo cao từ khách VIP.', en: 'Rich marbled perfection — huge profit margins & generous VIP tips.' },
    tag: { vi: 'Đặc sản VIP', en: 'VIP Signature' },
    vip: true,
  },
  {
    img: '/assets/art/bo_tomahawk.png',
    name: { vi: 'Sườn Bò Tomahawk', en: 'Tomahawk Ribeye Steak' },
    desc: { vi: 'Miếng sườn khổng lồ áp lửa than hồng, điểm nhấn đắt giá của quán 4★–5★.', en: 'Show-stopping bone-in steak seared over hot embers for 4★–5★ crowds.' },
    tag: { vi: 'Đặc sản VIP', en: 'VIP Signature' },
    vip: true,
  },
  {
    img: '/assets/art/tom_hum.png',
    name: { vi: 'Tôm Hùm Nướng Bơ Tỏi', en: 'Garlic Butter Lobster' },
    desc: { vi: 'Hải sản cao cấp chín nhanh trên vỉ, kéo doanh thu vọt đỉnh cuối ca.', en: 'High-value grilled seafood that skyrockets your shift revenue.' },
    tag: { vi: 'Hải sản VIP', en: 'VIP Seafood' },
    vip: true,
  },
  {
    img: '/assets/art/bao_ngu.png',
    name: { vi: 'Bào Ngư Nướng Mỡ Hành', en: 'Chargrilled Abalone' },
    desc: { vi: 'Món khoái khẩu của thực khách sành ăn — ghi điểm đa dạng thực đơn.', en: 'Critic favorite that boosts your menu diversity score.' },
    tag: { vi: 'Hải sản VIP', en: 'VIP Seafood' },
    vip: true,
  },
  {
    img: '/assets/art/ba_chi_heo.png',
    name: { vi: 'Ba Chỉ Heo Nướng Sa Tế', en: 'Satay Pork Belly' },
    desc: { vi: 'Món tủ quốc dân ngay từ Ngày 1, dễ bán, ổn định dòng tiền khởi nghiệp.', en: 'Day-1 street-food classic with steady orders and reliable margins.' },
    tag: { vi: 'Món quốc dân', en: 'Street Classic' },
  },
  {
    img: '/assets/art/suon_cuu.png',
    name: { vi: 'Sườn Cừu Thảo Mộc', en: 'Herb-Crusted Lamb Rack' },
    desc: { vi: 'Chín chậm cần canh lửa khéo tay — phần thưởng xứng đáng cho đầu bếp chắc tay.', en: 'Longer grill time rewards careful timing with premium returns.' },
    tag: { vi: 'Chợ đặc sản', en: 'Market Special' },
  },
  {
    img: '/assets/art/tra_dao_cam_sa.png',
    name: { vi: 'Trà Đào Cam Sả', en: 'Peach Lemongrass Tea' },
    desc: { vi: 'Thức uống giải ngấy chuẩn vị vỉa hè, tăng thêm doanh thu phụ mỗi bàn.', en: 'Refreshing street beverage that lifts every table check.' },
    tag: { vi: 'Đồ uống quán', en: 'House Drink' },
  },
  {
    img: '/assets/art/bia_thu_cong.png',
    name: { vi: 'Bia Thủ Công Lạnh', en: 'Chilled Craft Beer' },
    desc: { vi: 'Cặp bài trùng của đồ nướng đêm — kéo thêm khách nhóm & tiền bo.', en: 'The ultimate charcoal-BBQ pairing for lively evening groups.' },
    tag: { vi: 'Đồ uống VIP', en: 'VIP Drink' },
    vip: true,
  },
];

export const DECOR_ITEMS: ShowcaseItem[] = [
  {
    img: '/assets/art/den_long.png',
    name: { vi: 'Dây Đèn Lồng Phố Cổ', en: 'Warm Lantern Garland' },
    desc: { vi: 'Thắp sáng không gian nướng đêm ấm cúng, giúp khách kiên nhẫn chờ món hơn.', en: 'Bathes your sidewalk in cozy glow and boosts guest patience.' },
    tag: { vi: 'Trang trí quán', en: 'Shop Decor' },
  },
  {
    img: '/assets/art/meo_than_tai.png',
    name: { vi: 'Mèo Thần Tài Vàng', en: 'Golden Lucky Cat' },
    desc: { vi: 'Linh vật chiêu tài đặt quầy thu ngân — tăng tỉ lệ tiền bo từ thực khách.', en: 'Countertop charm that lifts customer tip generosity.' },
    tag: { vi: 'Trang trí VIP', en: 'VIP Decor' },
    vip: true,
  },
  {
    img: '/assets/art/rem_noren.png',
    name: { vi: 'Rèm Vải Noren Thủ Công', en: 'Artisan Noren Curtain' },
    desc: { vi: 'Điểm nhấn thẩm mỹ sang trọng cho mặt tiền quán khi người chơi khác ghé thăm.', en: 'Signature storefront canopy showcased when rival chefs visit.' },
    tag: { vi: 'Trang trí VIP', en: 'VIP Decor' },
    vip: true,
  },
  {
    img: '/assets/art/bien_neon.png',
    name: { vi: 'Biển Đèn Quán Đêm', en: 'Night-Market Signboard' },
    desc: { vi: 'Kéo khách đi đường ghé vào quán liên tục trong khung giờ cao điểm 17:00–23:00.', en: 'Draws hungry passersby during the 17:00–23:00 evening rush.' },
    tag: { vi: 'Mặt tiền quán', en: 'Storefront' },
  },
  {
    img: '/assets/art/gian_hoa_giay.png',
    name: { vi: 'Giàn Hoa Giấy Vỉa Hè', en: 'Sidewalk Bougainvillea' },
    desc: { vi: 'Góc check-in đậm chất phố Việt, tạo dấu ấn riêng biệt cho quán 4★–5★.', en: 'Iconic Vietnamese street canopy giving 4★–5★ shops real character.' },
    tag: { vi: 'Trang trí quán', en: 'Shop Decor' },
  },
  {
    img: '/assets/art/vi_than.png',
    name: { vi: 'Vỉ Nướng Than Inox Nâng Cấp', en: 'Upgraded Charcoal Grill' },
    desc: { vi: 'Tăng sức chứa vỉ nướng, xử lý nhiều đơn cùng lúc không lo quá tải giờ vàng.', en: 'Expands grill capacity to handle simultaneous rush-hour orders.' },
    tag: { vi: 'Thiết bị bếp', en: 'Kitchen Gear' },
  },
  {
    img: '/assets/art/app_trophy.png',
    name: { vi: 'Cúp Top Bảng Xếp Hạng', en: 'Global Leaderboard Trophy' },
    desc: { vi: 'Vinh danh chủ quán dẫn đầu Doanh thu & Kim cương trên toàn máy chủ.', en: 'Honors top chefs leading global Revenue & Gems rankings.' },
    tag: { vi: 'Vinh danh', en: 'Prestige' },
    vip: true,
  },
  {
    img: '/assets/art/gem.png',
    name: { vi: 'Kim Cương & Pass Mùa', en: 'Gems & Seasonal Pass' },
    desc: { vi: 'Săn nhiệm vụ ngày, mở rương thành tích và sưu tầm trang trí giới hạn theo mùa.', en: 'Complete daily quests, open reward chests, and collect seasonal decor.' },
    tag: { vi: 'Thành tích', en: 'Rewards' },
    vip: true,
  },
];
