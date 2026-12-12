import type { Locale, RouteKey } from './schema';

export type GuideRouteKey = 'guide-markup-trap' | 'guide-xau-cost' | 'guide-dns-access';

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: {
    cells: string[];
    tone?: 'default' | 'good' | 'warn';
  }[];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; detail: string }[];
  table?: GuideTable;
  callout?: {
    tone: 'info' | 'warn';
    title: string;
    body: string;
  };
  ctaLinks?: { label: string; routeKey: RouteKey }[];
}

export interface GuideLocaleContent {
  slug: string;
  category: string;
  readTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  summaryPoints: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

export interface GuideDefinition {
  routeKey: GuideRouteKey;
  publishedAt: string;
  updatedAt: string;
  vi: GuideLocaleContent;
  en: GuideLocaleContent;
}

export const GUIDES: GuideDefinition[] = [
  {
    routeKey: 'guide-markup-trap',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-12',
    vi: {
      slug: 'backcom-la-gi-va-bay-markup-spread',
      category: 'Cơ chế Hoàn Phí',
      readTime: '5 phút đọc',
      seoTitle: 'Backcom Là Gì? Cách Tránh Bẫy Markup Giãn Spread (SP43) 2026',
      metaDescription:
        'Hiểu rõ backcom Forex là gì, tiền hoàn lấy từ đâu và cách nhận diện link Markup giãn spread (SP43) khiến bạn lỗ ngầm khi giao dịch Exness, XM, HFM.',
      h1: 'Backcom Là Gì? Cơ Chế Hoàn Phí & Bẫy Link Markup Giãn Spread (SP43)',
      directAnswer:
        'Backcom (hoàn phí Forex) là khoản tiền sàn trích lại từ spread hoặc commission bạn đã trả để hoàn trực tiếp về tài khoản sau mỗi lệnh đóng — kể cả lệnh thua lỗ. Điểm quyết định lời thật hay lỗ ngầm nằm ở việc bạn đăng ký qua Link Spread Gốc (0% Markup) hay dính Link Markup bị cộng thêm phí ẩn.',
      summaryPoints: [
        'Lệnh thắng hay lệnh thua đều được hoàn tiền tự động hằng ngày từ sàn.',
        'Công thức chuẩn để chọn sàn là Chi phí Ròng = Spread + Commission − Tiền hoàn.',
        'Link Markup (ví dụ nhóm SP43) cộng thêm 3–5 pip vào giá khớp lệnh để quảng cáo mức hoàn cao ảo.',
      ],
      sections: [
        {
          id: 'co-che-backcom',
          heading: '1. Backcom Forex là gì và tiền hoàn lấy từ đâu?',
          paragraphs: [
            'Mỗi khi bạn mở và đóng một lệnh Forex hay Vàng (XAU/USD), sàn thu phí giao dịch thông qua chênh lệch giá mua/bán (spread) hoặc phí hoa hồng cố định (commission). Với tài khoản mở trực tiếp không gắn mã đối tác, sàn giữ lại 100% khoản phí này.',
            'Khi bạn mở tài khoản hoặc chuyển IB qua đối tác giới thiệu như RebateLab, sàn trích một phần ngân sách tiếp thị ngay từ khoản spread tiêu chuẩn sẵn có để trả ngược về tài khoản hoặc ví của bạn mỗi ngày. Tiền hoàn đến thẳng từ hệ thống tự động của Exness, XM hoặc HFM — không qua trung gian giữ tiền.',
          ],
          bullets: [
            'Không thay đổi điều kiện khớp lệnh, đòn bẩy, tốc độ nạp rút hay hỗ trợ từ sàn.',
            'Áp dụng cho cả lệnh lời lẫn lệnh cắt lỗ (chỉ cần lệnh đóng hợp lệ theo quy tắc từng sàn).',
            'Tích lũy đều từ 0.01 lot trở lên, không cần chờ đủ hạn mức rút tối thiểu.',
          ],
        },
        {
          id: 'bay-markup-spread',
          heading: '2. Bẫy Link Markup giãn spread (SP43) hoạt động thế nào?',
          paragraphs: [
            'Một số kênh quảng cáo mức hoàn phí Vàng cao bất thường ($12–$18/lot) nhưng giấu cơ chế Markup. Họ tạo đường dẫn đăng ký gắn mã giãn spread (thường thấy ký hiệu SP43 hoặc tài khoản cộng thêm 3–5 pip/lot vào giá khớp lệnh).',
            'Về bản chất, bạn bị thu thêm $30–$50 tiền spread ngay lúc bấm mở lệnh, rồi họ hoàn lại một phần từ chính tiền chênh lệch vừa thu thêm đó. Tổng chi phí thực tế của bạn cao hơn rất nhiều so với giao dịch trên spread gốc.',
          ],
          table: {
            caption: 'So sánh thực tế: Link Spread Gốc 0% Markup vs Link Markup Giãn Spread',
            headers: ['Tiêu chí kiểm chứng', 'Link Spread Gốc (RebateLab)', 'Link Markup Giãn Spread (SP43 / ẩn)'],
            rows: [
              {
                cells: [
                  'Spread trên MT4 / MT5',
                  'Giữ nguyên 100% bảng giá gốc niêm yết trên trang chủ sàn',
                  'Cộng thêm 2–5 pip ngầm trên mỗi lệnh (dễ quét SL hơn)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Chi phí ròng thực trả (Net Cost)',
                  'Thấp hơn tài khoản tự mở không hoàn phí',
                  'Cao hơn tài khoản thường dù số tiền backcom hiển thị lớn',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Ai giữ và chi trả tiền hoàn?',
                  'Sàn Exness / XM / HFM tự động cộng thẳng mỗi ngày',
                  'Thường gom thủ công hoặc trả chậm cuối tuần/tháng',
                ],
              },
              {
                cells: [
                  'Khả năng tự kiểm chứng',
                  'So trực tiếp spread 2 tài khoản song song trên MT5 khớp 100%',
                  'Khó nhận ra nếu chỉ nhìn tiền hoàn mà không soi spread',
                ],
                tone: 'warn',
              },
            ],
          },
          callout: {
            tone: 'warn',
            title: 'Nguyên tắc vàng khi xem bảng hoàn phí',
            body: 'Đừng bao giờ nhìn riêng con số "$/lot hoàn lại". Luôn lấy (Spread thực tế + Commission) trừ đi Tiền hoàn. Chỉ khi Spread bằng đúng tài khoản gốc thì tiền hoàn mới thực sự là khoản tiết kiệm ròng.',
          },
        },
        {
          id: 'cach-tu-kiem-tra',
          heading: '3. 3 bước tự kiểm tra tài khoản của bạn có bị dính Markup không',
          steps: [
            {
              title: 'Mở song song 2 biểu đồ MT4/MT5 cùng loại tài khoản',
              detail:
                'So sánh chênh lệch giá Bid/Ask (cột Spread trong Market Watch) trên cặp XAU/USD và EUR/USD giữa tài khoản đang đánh với tài khoản Demo/Standard mở gốc từ trang chủ sàn vào cùng một thời điểm.',
            },
            {
              title: 'Kiểm tra lịch sử lệnh (Commission & Swap)',
              detail:
                'Trên tài khoản Raw/Zero, kiểm tra xem phí hoa hồng mỗi lot có đúng mức công bố của sàn hay bị cộng thêm $2–$4/lot.',
            },
            {
              title: 'Đối chiếu mức hoàn chuẩn trên 3 sàn tại RebateLab',
              detail:
                'Hiện tại mức hoàn trên spread gốc 100% gồm Exness ($3.60/lot Vàng, tối đa $15.30/lot), XM ($5.85/lot Vàng, tối đa $15.30/lot) và HFM ($5.85/lot Vàng, tối đa $11.70/lot).',
            },
          ],
          ctaLinks: [
            { label: 'Xem bảng so sánh 3 sàn Exness · XM · HFM', routeKey: 'compare' },
            { label: 'Mở máy tính hoàn phí 3 sàn', routeKey: 'tool-rebate-calc' },
            { label: 'Hướng dẫn chuyển IB giữ nguyên spread gốc', routeKey: 'ib-transfer' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Nhận backcom có làm lệnh bị giãn spread hoặc trượt giá không?',
          answer:
            'Không, miễn là bạn đăng ký đúng link Spread Gốc 0% Markup. Sàn trích tiền hoàn từ nguồn spread/commission tiêu chuẩn sẵn có và không can thiệp vào luồng khớp lệnh MT4/MT5.',
        },
        {
          question: 'Lệnh thua lỗ có được nhận backcom không?',
          answer:
            'Có. Backcom được tính theo khối lượng lot đã đóng lệnh hợp lệ, không phụ thuộc kết quả thắng hay thua. Trên lệnh thua, khoản hoàn phí giúp giảm bớt tổng chi phí giao dịch thực tế.',
        },
        {
          question: 'Làm sao nhận biết nhanh link đăng ký có cài Markup (SP43)?',
          answer:
            'Dấu hiệu dễ thấy nhất là quảng cáo mức hoàn Vàng cao gấp 2–3 lần mặt bằng spread gốc (như $12–$18/lot trên HFM hoặc tài khoản Standard) và khi mở MT5 thấy spread XAU/USD rộng hơn 2–5 pip so với tài khoản gốc.',
        },
        {
          question: 'Đã mở tài khoản trực tiếp trên sàn trước đây thì có bật hoàn phí được không?',
          answer:
            'Được. Bạn hoàn toàn có thể chuyển đối tác IB trên Exness (mã i5fxfd7atc), mở thêm tài khoản phụ trên XM (mã CHY2C) hoặc chuyển/mở ví HFM (mã 30611541) chỉ mất vài phút mà không mất dữ liệu cũ.',
        },
      ],
    },
    en: {
      slug: 'what-is-forex-rebate-and-markup-trap',
      category: 'Rebate Mechanics',
      readTime: '5 min read',
      seoTitle: 'What Is a Forex Rebate? Avoid Spread Markup Traps (2026)',
      metaDescription:
        'Learn how automated forex cashback works, where broker payouts come from, and how to detect hidden spread markup links (SP43) on Exness, XM, and HFM.',
      h1: 'What Is a Forex Rebate? How Cashback Works & Avoiding Spread Markup Traps',
      directAnswer:
        'A forex rebate (cashback) returns a portion of the standard spread or commission you already pay on every eligible closed trade—win or lose. The crucial factor is verifying you use a 0% Spread Markup partner link instead of an inflated markup link that widens your execution cost.',
      summaryPoints: [
        'Winning and losing closed trades both earn automated daily broker cashback.',
        'Always evaluate Net Effective Cost = Spread + Commission − Rebate.',
        'Hidden markup links (such as SP43 tiers) widen spreads by 2–5 pips to advertise artificially high cashback.',
      ],
      sections: [
        {
          id: 'how-rebates-work',
          heading: '1. How Forex Cashback Works & Where Payouts Come From',
          paragraphs: [
            'Every time you open and close a Forex or Gold (XAU/USD) trade, your broker earns revenue via the bid/ask spread or a fixed round-turn commission. When you open an account directly with no partner code, the broker keeps 100% of that fee.',
            'When you link your account to an independent introducing broker such as RebateLab, the broker shares part of its existing marketing budget from that standard spread directly back to your trading account or wallet every day. RebateLab never touches or holds client funds.',
          ],
          bullets: [
            'Identical execution speed, leverage tiers, deposit/withdrawal rails, and official broker support.',
            'Paid on both profitable and stop-loss trades once closed under broker eligibility rules.',
            'Scales down to 0.01 micro lots with zero minimum payout threshold.',
          ],
        },
        {
          id: 'spread-markup-trap',
          heading: '2. How Hidden Spread Markup Links (SP43) Inflate Your Real Cost',
          paragraphs: [
            'Some promoters advertise eye-catching Gold rebates ($12–$18/lot) by routing traders through marked-up affiliate groups (commonly tagged SP43 or hidden pip-added account tiers).',
            'In reality, the markup widens your spread by $30–$50 per lot on entry, and then refunds a fraction of the extra surcharge you were just charged. Your net cost ends up worse than trading with no rebate at all.',
          ],
          table: {
            caption: '0% Markup Original Spread Link vs Hidden Spread Markup Link',
            headers: ['Audit Metric', 'Original Spread Link (RebateLab)', 'Marked-Up Link (SP43 / Hidden)'],
            rows: [
              {
                cells: [
                  'MT4 / MT5 Live Spread',
                  '100% identical to official broker homepage specifications',
                  'Widened by 2–5 extra pips on every fill (more stop-outs)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Net Effective Trading Cost',
                  'Lower than an unlinked direct retail account',
                  'Higher net cost despite a larger headline rebate number',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Payout Mechanism',
                  'Credited directly by Exness, XM, or HFM daily',
                  'Often delayed manual payouts or opaque balance adjustments',
                ],
              },
              {
                cells: [
                  'Verification Method',
                  'Side-by-side MT5 Market Watch spread matches 100%',
                  'Hidden unless you benchmark live spreads directly',
                ],
                tone: 'warn',
              },
            ],
          },
          callout: {
            tone: 'warn',
            title: 'The Only Metric That Matters',
            body: 'Never compare headline "$/lot" rebate banners in isolation. Calculate (Live Spread + Commission) − Rebate. Cashback only reduces trading cost when base spreads remain 100% untouched.',
          },
        },
        {
          id: 'verify-zero-markup',
          heading: '3. Three Steps to Verify Your Account Has Zero Spread Markup',
          steps: [
            {
              title: 'Compare Live Bid/Ask Spreads Side-by-Side',
              detail:
                'Open two MT4/MT5 terminals of the same account class (e.g., Standard or Ultra Low) and check XAU/USD and EUR/USD spreads simultaneously against a fresh unlinked demo feed.',
            },
            {
              title: 'Inspect Raw / Zero Commission Statements',
              detail:
                'Verify that round-turn commission per standard lot matches the broker public contract specification with zero extra $2–$4/lot surcharge.',
            },
            {
              title: 'Benchmark Verified 0% Markup Rates',
              detail:
                'Current verified 0% markup baselines at RebateLab: Exness ($3.60/lot XAU, up to $15.30/lot), XM ($5.85/lot XAU, up to $15.30/lot), and HFM ($5.85/lot XAU, up to $11.70/lot).',
            },
          ],
          ctaLinks: [
            { label: 'Compare Exness, XM & HFM side-by-side', routeKey: 'compare' },
            { label: 'Open 3-Broker Rebate Calculator', routeKey: 'tool-rebate-calc' },
            { label: 'Read the IB Transfer Guide', routeKey: 'ib-transfer' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Does linking a rebate code widen my spread or cause slippage?',
          answer:
            'No—provided you use a verified 0% Spread Markup partner code. The broker pays rebates from its existing standard spread or commission without altering MT4/MT5 pricing.',
        },
        {
          question: 'Do losing trades qualify for forex rebates?',
          answer:
            'Yes. Cashback is calculated strictly on closed eligible trading volume regardless of profit or loss, directly offsetting transaction drag on losing setups.',
        },
        {
          question: 'How can I spot a marked-up SP43 affiliate offer quickly?',
          answer:
            'Watch out for offers promising 2x–3x standard Gold cashback rates ($12–$18/lot on standard tiers) and verify whether live MT5 XAU/USD spreads sit 2–5 pips wider than official broker quotes.',
        },
        {
          question: 'Can I enable cashback on an existing broker profile?',
          answer:
            'Yes. You can switch IB on Exness (code i5fxfd7atc), open an additional trading account inside XM (code CHY2C), or link/open an HFM account (code 30611541) in just a few minutes.',
        },
      ],
    },
  },

  {
    routeKey: 'guide-xau-cost',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-12',
    vi: {
      slug: 'so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm',
      category: 'Phân Tích Chi Phí Vàng',
      readTime: '6 phút đọc',
      seoTitle: 'Hoàn Phí Vàng XAUUSD 2026: So Sánh Exness, XM & HFM Từng Lot',
      metaDescription:
        'So sánh chi tiết hoàn phí Vàng XAU/USD và chi phí ròng trên Exness ($3.60/lot), XM ($5.85/lot) và HFM ($5.85/lot). Bảng tính 10–50 lot/tháng & lưu ý quan trọng.',
      h1: 'Hoàn Phí Vàng XAU/USD 2026: So Sánh Chi Phí Thực Tế Exness, XM & HFM',
      directAnswer:
        'Trên spread gốc 100%, mức hoàn phí Vàng (XAU/USD) hiện đạt $5.85/lot tại XM và HFM, và $3.60/lot tại Exness. Tuy nhiên để chọn đúng sàn đánh Vàng tiết kiệm nhất, cần đặt song song 3 yếu tố: tiền backcom mỗi lot, quy tắc giữ lệnh tối thiểu (như luật 3 phút của XM) và loại tài khoản bạn sử dụng.',
      summaryPoints: [
        'XM & HFM dẫn đầu hoàn phí Vàng ở mức $5.85/lot (đánh 10 lot/tháng hoàn $58.50, 50 lot hoàn $292.50).',
        'Exness hoàn $3.60/lot Vàng, trả thẳng vào tài khoản giao dịch mỗi ngày và không áp quy tắc giữ lệnh 3 phút.',
        'Đánh nhỏ 0.01–0.10 lot vẫn được cộng backcom đều hằng ngày mà không cần chờ hạn mức rút.',
      ],
      sections: [
        {
          id: 'bang-so-sanh-xau',
          heading: '1. Bảng so sánh hoàn phí Vàng XAU/USD & dòng tiền 3 sàn',
          paragraphs: [
            'Vàng (XAU/USD) chiếm hơn 60% khối lượng giao dịch của trader Việt Nam, nên chỉ cần chênh lệch $2–$5/lot sau hoàn phí đã tạo ra khoảng cách hàng nghìn USD mỗi năm. Dưới đây là bảng đối chiếu dữ liệu kiểm chứng trên spread gốc của 3 sàn:',
          ],
          table: {
            caption: 'Bảng hoàn phí Vàng XAU/USD (Spread gốc 100%, cập nhật 12/2026)',
            headers: ['Sàn giao dịch', 'Hoàn XAU/USD', 'Hoàn tối đa', '10 lot/tháng', '50 lot/tháng', 'Nơi nhận & Luật lưu ý'],
            rows: [
              {
                cells: [
                  'XM (Mã CHY2C)',
                  '$5.85 / lot',
                  '$15.30 / lot',
                  '$58.50 / tháng',
                  '$292.50 / tháng',
                  'Ví My Wallet · Hằng ngày (Giữ lệnh > 3 phút)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'HFM (Mã 30611541)',
                  '$5.85 / lot',
                  '$11.70 / lot',
                  '$58.50 / tháng',
                  '$292.50 / tháng',
                  'TK giao dịch · Hằng ngày (Spread gốc)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Exness (Mã i5fxfd7atc)',
                  '$3.60 / lot',
                  '$15.30 / lot',
                  '$36.00 / tháng',
                  '$180.00 / tháng',
                  'TK giao dịch · Hằng ngày (Hợp scalping nhanh)',
                ],
              },
            ],
          },
          ctaLinks: [
            { label: 'Thử tính số lot riêng của bạn bằng Máy tính hoàn phí', routeKey: 'tool-rebate-calc' },
            { label: 'Tính lot Vàng chuẩn 1% rủi ro', routeKey: 'tool-position-size' },
          ],
        },
        {
          id: 'chon-san-theo-phong-cach',
          heading: '2. Nên chọn sàn nào để đánh Vàng tối ưu chi phí nhất?',
          bullets: [
            'Scalping nhanh dưới 3 phút / Đánh tin mạnh / Social Copy: Chọn Exness ($3.60/lot Vàng). Exness không giới hạn thời gian giữ lệnh 3 phút, nạp rút tự động nhanh và tiền hoàn trả thẳng vào số dư tài khoản giao dịch mỗi ngày.',
            'Intraday / Swing giữ lệnh trên 3 phút muốn hoàn phí cao: Chọn XM ($5.85/lot Vàng). Nếu lệnh của bạn luôn giữ tối thiểu 3 phút (180 giây), XM mang lại mức hoàn Vàng cao hơn 62% so với Exness cùng mức tối đa lên tới $15.30/lot.',
            'Đánh đều các dòng tài khoản Zero / Pro / Premium / Cent cần hoàn tự động mỗi sáng: Chọn HFM ($5.85/lot Vàng). Tiền hoàn tự động cộng thẳng vào tài khoản giao dịch mỗi sáng trên spread gốc 100%, không cần rút tối thiểu.',
          ],
          callout: {
            tone: 'info',
            title: 'Lưu ý quan trọng về tài khoản Ultra Low / Raw / Zero',
            body: 'Tài khoản Standard/Premium có spread đầu vào lớn hơn nên mức hoàn USD/lot cao hơn; tài khoản Pro/Raw/Zero có spread cực mỏng nên mức hoàn USD/lot nhỏ hơn tương ứng. Dù chọn loại nào, tổng chi phí ròng sau backcom vẫn luôn thấp hơn tài khoản không gắn mã.',
          },
        },
        {
          id: 'quy-tac-ngoai-le',
          heading: '3. Các điều kiện loại trừ cần tránh để không mất tiền hoàn',
          paragraphs: [
            'Trước khi giao dịch khối lượng lớn, bạn nên nắm 3 quy tắc kỹ thuật phổ biến khiến lệnh đóng không sinh tiền hoàn:',
          ],
          bullets: [
            'Quy tắc 3 phút trên XM: Lệnh đóng trước 180 giây kể từ lúc mở sẽ không được tính hoa hồng hoàn phí trên XM.',
            'Bonus tín dụng & Giao dịch tiền thưởng: Các lệnh sử dụng hoàn toàn tiền Credit Bonus (không có vốn nạp thật) có thể bị sàn khấu trừ tỷ lệ hoàn tương ứng.',
            'Đặt lệnh ở khung giờ nghỉ Vàng: Vàng tạm nghỉ quanh 04:00–05:00 sáng giờ Việt Nam (XM nghỉ 70 phút từ 04:00–05:10). Spread giãn mạnh ngay trước và sau giờ mở lại sẽ ăn mòn lợi thế backcom.',
          ],
          ctaLinks: [
            { label: 'Xem chi tiết hoàn phí Exness', routeKey: 'broker-exness' },
            { label: 'Xem chi tiết hoàn phí XM', routeKey: 'broker-xm' },
            { label: 'Xem chi tiết hoàn phí HFM', routeKey: 'broker-hfm' },
            { label: 'Kiểm tra giờ giao dịch Vàng (UTC+7)', routeKey: 'tool-market-hours' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Đánh 0.01 lot hoặc 0.05 lot Vàng có được tính hoàn phí không?',
          answer:
            'Có. Cả Exness, XM và HFM đều tính hoàn phí tỷ lệ chính xác đến 0.01 lot. Ví dụ 0.10 lot Vàng trên XM hoặc HFM hoàn $0.585, còn trên Exness hoàn $0.36 và tự động cộng mỗi ngày.',
        },
        {
          question: 'Tại sao XM hoàn Vàng $5.85/lot cao hơn Exness ($3.60/lot)?',
          answer:
            'Do cấu trúc spread và chính sách phân bổ hoa hồng đối tác trên tài khoản Standard giữa mỗi sàn khác nhau. Tuy nhiên XM áp dụng luật giữ lệnh tối thiểu 3 phút, còn Exness không giới hạn thời gian giữ lệnh.',
        },
        {
          question: 'Tài khoản Cent đánh Vàng có nhận backcom không?',
          answer:
            'Có. Tài khoản Standard Cent trên Exness hay Cent trên HFM vẫn được hoàn phí tự động theo đúng tỷ lệ quy đổi khối lượng (100 lot Cent = 1 lot tiêu chuẩn).',
        },
        {
          question: 'Mình muốn chuyển tài khoản cũ sang nhận backcom có phải rút hết tiền không?',
          answer:
            'Không nhất thiết rút tiền ra ngoài. Bạn chỉ cần thực hiện đổi mã đối tác (trên Exness/HFM) hoặc tạo tài khoản phụ mới nhập mã CHY2C (trên XM) rồi chuyển nội bộ sang tài khoản mới để bắt đầu nhận hoàn.',
        },
      ],
    },
    en: {
      slug: 'xauusd-trading-cost-exness-xm-hfm',
      category: 'Gold Cost Analysis',
      readTime: '6 min read',
      seoTitle: 'XAU/USD Rebates 2026: Exness vs XM vs HFM Gold Cost Guide',
      metaDescription:
        'Compare verified Gold XAU/USD cashback and net execution costs across Exness ($3.60/lot), XM ($5.85/lot), and HFM ($5.85/lot) with monthly volume tables.',
      h1: 'Gold (XAU/USD) Trading Cost & Rebates 2026: Exness vs XM vs HFM',
      directAnswer:
        'On 100% original broker spreads, verified Gold (XAU/USD) cashback reaches $5.85/lot on XM and HFM, and $3.60/lot on Exness. Picking the lowest-cost Gold broker depends on three factors together: cashback per lot, minimum holding rules (such as XM’s 3-minute rule), and your preferred account class.',
      summaryPoints: [
        'XM and HFM lead on Gold rebates at $5.85/lot ($58.50/mo at 10 lots, $292.50/mo at 50 lots).',
        'Exness returns $3.60/lot directly to your trading account daily with no 3-minute minimum holding restriction.',
        'Micro lots (0.01–0.10 lot) earn proportional cashback automatically every day.',
      ],
      sections: [
        {
          id: 'gold-rebate-matrix',
          heading: '1. Side-by-Side XAU/USD Cashback & Monthly Return Table',
          paragraphs: [
            'Gold accounts for the largest share of active retail lot turnover, meaning a $2–$5/lot cost difference compounds into thousands of dollars over a year. Here is the verified 0% markup comparison across all three brokers:',
          ],
          table: {
            caption: 'Verified XAU/USD Cashback Matrix (100% Original Spreads · Dec 2026)',
            headers: ['Broker', 'XAU/USD Rebate', 'Max Rebate', '10 Lots / Mo', '50 Lots / Mo', 'Payout & Key Rule'],
            rows: [
              {
                cells: [
                  'XM (Code CHY2C)',
                  '$5.85 / lot',
                  '$15.30 / lot',
                  '$58.50 / mo',
                  '$292.50 / mo',
                  'My Wallet · Daily (> 3-min hold rule)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'HFM (Code 30611541)',
                  '$5.85 / lot',
                  '$11.70 / lot',
                  '$58.50 / mo',
                  '$292.50 / mo',
                  'Trading Account · Daily (0% markup)',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'Exness (Code i5fxfd7atc)',
                  '$3.60 / lot',
                  '$15.30 / lot',
                  '$36.00 / mo',
                  '$180.00 / mo',
                  'Trading Account · Daily (Scalper-friendly)',
                ],
              },
            ],
          },
          ctaLinks: [
            { label: 'Model your exact monthly volume in the Rebate Calculator', routeKey: 'tool-rebate-calc' },
            { label: 'Size Gold lots safely with the 1% Position Calculator', routeKey: 'tool-position-size' },
          ],
        },
        {
          id: 'match-broker-to-style',
          heading: '2. Matching the Right Gold Broker to Your Trading Style',
          bullets: [
            'Sub-3-minute scalping & news trading: Choose Exness ($3.60/lot XAU). There is no 180-second hold requirement, payouts land directly in your trading balance daily, and execution stays fast during peak volatility.',
            'Intraday & swing trades held > 3 minutes: Choose XM ($5.85/lot XAU). When trades consistently stay open past 3 minutes, XM pays 62% more per Gold lot than Exness alongside up to $15.30/lot max rebates.',
            'Zero / Pro / Premium / Cent accounts with direct morning payouts: Choose HFM ($5.85/lot XAU). Automated daily cashback credits straight into your trading balance every morning on 100% original spreads.',
          ],
          callout: {
            tone: 'info',
            title: 'Standard vs Raw / Zero / Ultra Low Rebate Scaling',
            body: 'Standard and Premium tiers carry wider retail spreads and therefore higher USD/lot rebates; Raw, Pro, Zero, and Ultra Low tiers feature compressed base spreads with proportionally lower cashback. In every class, net cost after rebates beats an unlinked account.',
          },
        },
        {
          id: 'exclusions-checklist',
          heading: '3. Eligibility Rules to Avoid Missed Cashback',
          paragraphs: [
            'Keep three operational rules in mind before scaling Gold lot volume:',
          ],
          bullets: [
            'XM 3-minute minimum holding rule: Trades closed inside 180 seconds do not generate cashback on XM.',
            'Bonus-funded margin: Volume funded strictly by non-withdrawable trading bonuses may have rebates adjusted proportionally.',
            'Daily Gold rollover window: Gold pauses daily around 21:00–22:00 UTC (04:00–05:00 UTC+7; XM breaks for 70 minutes). Avoid opening positions around rollover spread spikes.',
          ],
          ctaLinks: [
            { label: 'Exness Rebate Specifications', routeKey: 'broker-exness' },
            { label: 'XM Rebate Specifications', routeKey: 'broker-xm' },
            { label: 'HFM Rebate Specifications', routeKey: 'broker-hfm' },
            { label: 'Check Forex Market Hours & Gold Rollover', routeKey: 'tool-market-hours' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Do 0.01 or 0.05 micro lots of Gold earn rebates?',
          answer:
            'Yes. Exness, XM, and HFM all calculate rebates proportionally down to 0.01 lot—for example, 0.10 lot of XAU/USD credits $0.585 on XM/HFM and $0.36 on Exness daily.',
        },
        {
          question: 'Why does XM pay $5.85/lot on Gold compared to $3.60/lot on Exness?',
          answer:
            'Each broker structures standard spreads and partner revenue pools differently. XM offers higher per-lot Gold cashback with a 3-minute minimum holding rule, whereas Exness imposes no minimum hold duration.',
        },
        {
          question: 'Do Cent accounts qualify for Gold rebates?',
          answer:
            'Yes. Standard Cent accounts on Exness and Cent accounts on HFM earn rebates proportionally (100 Cent lots equal 1 standard lot).',
        },
        {
          question: 'Do I have to withdraw funds to activate rebates on an existing profile?',
          answer:
            'Usually no external withdrawal is needed. You can update your partner code (Exness/HFM) or open an additional account with code CHY2C (XM) and transfer funds internally.',
        },
      ],
    },
  },

  {
    routeKey: 'guide-dns-access',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-12',
    vi: {
      slug: 'cach-vao-san-exness-xm-hfm-khi-bi-chan',
      category: 'Truy Cập & Bảo Mật',
      readTime: '4 phút đọc',
      seoTitle: 'Vào Sàn Exness, XM, HFM Bị Chặn: Đổi DNS 1.1.1.1 Trong 30s',
      metaDescription:
        'Hướng dẫn 5 bước đổi DNS 1.1.1.1 trên Chrome và điện thoại để vào sàn Exness, XM, HFM khi bị nhà mạng chặn, kèm cách kiểm tra tên miền chính chủ tránh lừa đảo.',
      h1: 'Cách Vào Sàn Exness, XM, HFM Khi Bị Chặn Bằng DNS 1.1.1.1 (An Toàn 100%)',
      directAnswer:
        'Khi nhà mạng chặn truy cập website sàn Forex (báo lỗi ERR_CONNECTION_TIMED_OUT hoặc không tải được trang), bạn không cần cài VPN lạ dễ lộ mật khẩu. Chỉ cần bật Secure DNS Cloudflare 1.1.1.1 trực tiếp trong Chrome/Edge (máy tính) hoặc ứng dụng 1.1.1.1 (điện thoại) mất chưa tới 30 giây.',
      summaryPoints: [
        'Bật DNS 1.1.1.1 trong Chrome không đổi IP, không làm chậm mạng và không bị sàn cảnh báo đăng nhập bất thường.',
        'Luôn kiểm tra đúng tên miền gốc chính chủ của sàn trước khi nhập mật khẩu hay chuyển IB.',
        'Khi bấm link đăng ký mới hoặc chuyển IB, hãy dùng tab trình duyệt sạch (hoặc xóa cookie cũ) để sàn ghi nhận mã đối tác chính xác.',
      ],
      sections: [
        {
          id: 'doi-dns-chrome-may-tinh',
          heading: '1. 5 bước vào sàn Exness, XM, HFM trên máy tính (Chrome / Edge / Cốc Cốc)',
          paragraphs: [
            'Cách an toàn và ổn định nhất trên máy tính là bật DNS bảo mật (DNS-over-HTTPS) có sẵn bên trong trình duyệt. Bạn không cần cài phần mềm bên thứ ba:',
          ],
          steps: [
            {
              title: 'Bước 1: Mở cài đặt Bảo mật của trình duyệt',
              detail:
                'Mở Chrome (hoặc Cốc Cốc / Edge), gõ trực tiếp vào thanh địa chỉ: chrome://settings/security rồi nhấn Enter.',
            },
            {
              title: 'Bước 2: Tìm mục "Sử dụng DNS bảo mật" (Use secure DNS)',
              detail: 'Cuộn xuống phần Nâng cao và gạt công tắc "Sử dụng DNS bảo mật" sang trạng thái Bật (màu xanh).',
            },
            {
              title: 'Bước 3: Chọn nhà cung cấp Cloudflare (1.1.1.1)',
              detail:
                'Chuyển từ tùy chọn "Với nhà cung cấp dịch vụ hiện tại" sang "Chọn nhà cung cấp tùy chỉnh" → chọn Cloudflare (1.1.1.1).',
            },
            {
              title: 'Bước 4: Đóng và mở lại trình duyệt',
              detail: 'Khởi động lại tab trình duyệt để cấu hình DNS mới có hiệu lực tức thì trên toàn bộ tên miền sàn.',
            },
            {
              title: 'Bước 5: Truy cập đúng đường dẫn chính chủ để đăng nhập hoặc chuyển IB',
              detail:
                'Kiểm tra biểu tượng ổ khóa HTTPS và tên miền gốc trước khi đăng nhập Khu vực Cá nhân (Personal Area).',
            },
          ],
        },
        {
          id: 'vao-san-tren-dien-thoai',
          heading: '2. Cách truy cập trên điện thoại iOS & Android',
          bullets: [
            'Tải ứng dụng chính chủ "1.1.1.1: Faster Internet" của Cloudflare trên App Store hoặc Google Play.',
            'Mở app → vào Cài đặt (góc trên phải) → chọn chế độ chỉ bật 1.1.1.1 (DNS thuần, không bật WARP VPN nếu không cần đổi IP).',
            'Gạt nút Kết nối ngoài màn hình chính → mở lại Safari/Chrome hoặc app Exness Trade / XM / HFM để đăng nhập bình thường.',
          ],
          callout: {
            tone: 'warn',
            title: 'Tránh dùng VPN miễn phí không rõ nguồn gốc',
            body: 'VPN miễn phí thường đổi IP liên tục qua nhiều quốc gia (có thể rơi vào IP bị hạn chế EEA/US) khiến sàn tự động khóa phiên đăng nhập hoặc yêu cầu xác minh lại danh tính (KYC). DNS 1.1.1.1 chỉ giải quyết phân giải tên miền mà giữ nguyên IP Việt Nam sạch.',
          },
        },
        {
          id: 'checklist-chong-gia-mao-va-cookie-ib',
          heading: '3. Danh sách tên miền chính chủ & lưu ý khi gắn mã hoàn phí',
          paragraphs: [
            'Nhiều trang giả mạo lợi dụng lúc trader tìm "link vào Exness/XM không bị chặn" để đánh cắp tài khoản. Hãy đối chiếu đúng cấu trúc đường dẫn và mã đối tác 0% Markup bên dưới:',
          ],
          table: {
            caption: 'Bảng tên miền chính chủ & mã đối tác 0% Markup tại RebateLab',
            headers: ['Sàn', 'Tên miền đăng ký chính chủ', 'Mã đối tác (1 chạm)', 'Ghi chú khi mở / chuyển IB'],
            rows: [
              {
                cells: [
                  'Exness',
                  'one.toexness.com/intl/vi/a/i5fxfd7atc',
                  'i5fxfd7atc',
                  'Đổi IB trực tiếp qua Chat hỗ trợ trong Personal Area',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'XM',
                  'affs.click/RYNi2 (chuyển hướng thẳng xm.com)',
                  'CHY2C',
                  'Bắt buộc nhập tay mã CHY2C ở ô Mã đối tác khi mở TK mới/phụ',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'HFM',
                  'www.hfm.com/sv/vn/?refid=30611541',
                  '30611541',
                  'Kiểm tra mã 30611541 hiển thị đúng ở bước đăng ký hoặc gửi yêu cầu đổi IB',
                ],
                tone: 'good',
              },
            ],
          },
          ctaLinks: [
            { label: 'Xem hướng dẫn chuyển IB 3 sàn từng bước', routeKey: 'ib-transfer' },
            { label: 'Kiểm tra ID tài khoản đã gắn mã thành công', routeKey: 'contact' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Đổi DNS 1.1.1.1 có làm vi phạm quy định của Exness, XM hay HFM không?',
          answer:
            'Hoàn toàn không. DNS 1.1.1.1 chỉ giúp trình duyệt tra cứu đúng địa chỉ máy chủ sàn mà không che giấu hay thay đổi IP quốc gia của bạn, an toàn 100% khi giao dịch và nạp rút.',
        },
        {
          question: 'Nếu đã bật 1.1.1.1 mà vẫn không vào được trang sàn thì xử lý sao?',
          answer:
            'Hãy xóa cache/cookie trình duyệt hoặc mở cửa sổ Ẩn danh (Ctrl + Shift + N), sau đó thử chuyển từ Wi-Fi sang 4G/5G hoặc bật chế độ WARP trên ứng dụng Cloudflare 1.1.1.1.',
        },
        {
          question: 'Vì sao nên mở tab Ẩn danh khi bấm link đăng ký mới nhận backcom?',
          answer:
            'Nếu trước đó bạn từng bấm vào quảng cáo hoặc link sàn khác, trình duyệt có thể lưu sẵn cookie cũ làm ghi đè mã đối tác. Mở tab Ẩn danh (hoặc nhập tay mã đối tác như CHY2C trên XM) đảm bảo tài khoản gắn đúng 0% Markup ngay lần đầu.',
        },
        {
          question: 'Làm sao chắc chắn tài khoản sau khi đăng ký đã vào đúng hệ thống hoàn phí?',
          answer:
            'Sau khi mở tài khoản hoặc chuyển IB xong, bạn chỉ cần gửi Sàn + Số tài khoản MT4/MT5 qua form kiểm tra trên trang Liên hệ hoặc email support@rebatelab.org để được đối chiếu xác nhận trước khi nạp tiền giao dịch.',
        },
      ],
    },
    en: {
      slug: 'access-exness-xm-hfm-dns-guide',
      category: 'Access & Security',
      readTime: '4 min read',
      seoTitle: 'Access Exness, XM & HFM Safely via Cloudflare 1.1.1.1 DNS',
      metaDescription:
        'Step-by-step 30-second guide to enabling Cloudflare 1.1.1.1 Secure DNS in Chrome and mobile to reach Exness, XM, and HFM safely without shady free VPNs.',
      h1: 'How to Access Exness, XM & HFM When ISP-Blocked Using 1.1.1.1 DNS',
      directAnswer:
        'If your local ISP blocks broker portals with ERR_CONNECTION_TIMED_OUT, avoid untrusted free VPNs that trigger KYC lockouts. Enable built-in Cloudflare 1.1.1.1 Secure DNS inside Chrome/Edge or the official 1.1.1.1 mobile app in under 30 seconds while keeping your real local IP.',
      summaryPoints: [
        'Chrome Secure DNS (1.1.1.1) resolves broker domains cleanly without routing your IP through restricted regions.',
        'Always verify official broker SSL domains before signing in or submitting IB transfer requests.',
        'Open partner links in a clean private tab so stale affiliate cookies do not overwrite your 0% markup code.',
      ],
      sections: [
        {
          id: 'chrome-secure-dns',
          heading: '1. Five Steps to Enable 1.1.1.1 Secure DNS on Desktop (Chrome / Edge)',
          paragraphs: [
            'Enabling DNS-over-HTTPS directly inside your browser requires zero third-party installs and preserves full connection speed:',
          ],
          steps: [
            {
              title: 'Step 1: Open Browser Security Settings',
              detail: 'Type chrome://settings/security directly into the address bar and press Enter.',
            },
            {
              title: 'Step 2: Toggle "Use secure DNS" On',
              detail: 'Scroll to the Advanced security section and turn on "Use secure DNS".',
            },
            {
              title: 'Step 3: Select Cloudflare (1.1.1.1)',
              detail: 'Choose "Select DNS provider" and pick Cloudflare (1.1.1.1) from the dropdown list.',
            },
            {
              title: 'Step 4: Restart Your Browser Window',
              detail: 'Close and reopen the browser so encrypted DNS lookups activate immediately.',
            },
            {
              title: 'Step 5: Verify HTTPS & Official Domain Before Login',
              detail: 'Confirm the exact official domain and valid SSL padlock before entering your Personal Area credentials.',
            },
          ],
        },
        {
          id: 'mobile-dns-setup',
          heading: '2. Fast Setup on iOS & Android',
          bullets: [
            'Install the official "1.1.1.1: Faster Internet" app published by Cloudflare from the App Store or Google Play.',
            'Open Settings (top right) and select pure "1.1.1.1" DNS mode rather than full VPN tunneling.',
            'Toggle Connected on the home screen, then open your browser or official Exness, XM, or HFM mobile app.',
          ],
          callout: {
            tone: 'warn',
            title: 'Avoid Untrusted Free VPN Extensions',
            body: 'Free VPNs frequently exit through restricted jurisdictions (such as the US or EEA), triggering broker compliance alerts or security freezes on withdrawals. Pure 1.1.1.1 DNS resolves domain blocks without changing your IP country.',
          },
        },
        {
          id: 'official-domains-and-cookies',
          heading: '3. Verified Official Partner Links & Clean Cookie Checklist',
          paragraphs: [
            'Bookmark the official verified 0% markup links and partner codes below to avoid lookalike phishing domains:',
          ],
          table: {
            caption: 'Verified Official Partner Domains & 0% Markup Codes',
            headers: ['Broker', 'Official Verified Path', 'Partner Code', 'Registration / Transfer Note'],
            rows: [
              {
                cells: [
                  'Exness',
                  'one.toexness.com/a/i5fxfd7atc',
                  'i5fxfd7atc',
                  'Request partner change directly via Personal Area live support',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'XM',
                  'affs.click/RYNi2 (redirects to xm.com)',
                  'CHY2C',
                  'Enter Partner Code CHY2C manually when creating a new or additional account',
                ],
                tone: 'good',
              },
              {
                cells: [
                  'HFM',
                  'www.hfm.com/sv/en/?refid=30611541',
                  '30611541',
                  'Verify refid 30611541 during sign-up or request partner link update',
                ],
                tone: 'good',
              },
            ],
          },
          ctaLinks: [
            { label: 'Step-by-step IB Transfer Guide', routeKey: 'ib-transfer' },
            { label: 'Verify your linked account ID before funding', routeKey: 'contact' },
          ],
        },
      ],
      faqs: [
        {
          question: 'Does using Cloudflare 1.1.1.1 DNS violate Exness, XM, or HFM terms?',
          answer:
            'No. Pure 1.1.1.1 DNS only resolves domain addresses securely while keeping your real local IP intact, making it completely safe for trading and withdrawals.',
        },
        {
          question: 'What if the broker page still fails to load after enabling 1.1.1.1?',
          answer:
            'Clear browser cache/cookies or open an Incognito window, switch briefly between Wi-Fi and mobile data, or enable Cloudflare WARP inside the official 1.1.1.1 app.',
        },
        {
          question: 'Why use an Incognito window when opening a cashback account?',
          answer:
            'Previously visited ads or comparison sites may leave older affiliate cookies in your browser. An Incognito tab (plus typing the code manually on XM) ensures clean 0% markup attribution.',
        },
        {
          question: 'How can I confirm my account is linked before depositing?',
          answer:
            'Submit your broker name and MT4/MT5 account ID via our Contact verification form or email support@rebatelab.org so we can verify attribution before you place live trades.',
        },
      ],
    },
  },
];

export function getGuideBySlug(locale: Locale, slug: string): GuideDefinition | undefined {
  return GUIDES.find((g) => g[locale].slug === slug);
}

export function getGuideByKey(key: GuideRouteKey): GuideDefinition | undefined {
  return GUIDES.find((g) => g.routeKey === key);
}
