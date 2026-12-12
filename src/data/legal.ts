import type { Locale, RouteKey } from './schema';

export type LegalKey = Extract<RouteKey, 'about' | 'contact' | 'risk-disclaimer' | 'privacy' | 'terms'>;

export interface LegalPageSpec {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  breadcrumb: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  showContactForm?: boolean;
}

export const LEGAL_CONTENT: Record<LegalKey, Record<Locale, LegalPageSpec>> = {
  about: {
    vi: {
      seoTitle: 'Giới Thiệu RebateLab — Cổng So Sánh & Hoàn Phí Forex Độc Lập',
      metaDescription: 'Tìm hiểu mô hình đối tác IB độc lập toàn cầu: hoàn phí tự động Exness, XM, HFM trên spread gốc 100%, không giữ tiền nạp và công bố rõ khu vực ngoại lệ.',
      h1: 'Giới Thiệu RebateLab',
      breadcrumb: 'Giới thiệu',
      intro: 'RebateLab (rebatelab.org) là cổng thông tin độc lập toàn cầu chuyên đối chiếu chi phí giao dịch thực tế và cung cấp chương trình hoàn phí (backcom/rebate) minh bạch cho 3 sàn CFD đa pháp nhân: Exness, XM và HFM.',
      sections: [
        {
          heading: '1. Mô hình Đối tác Giới thiệu (IB) độc lập — Không giữ tiền khách hàng',
          paragraphs: [
            'RebateLab không phải sàn giao dịch, không khớp lệnh, không tư vấn đầu tư và tuyệt đối không nắm giữ tiền nạp hay tiền hoàn của trader. Toàn bộ vốn giao dịch của bạn nằm trực tiếp trong tài khoản tại sàn được quản lý.',
            'Khi bạn mở tài khoản mới hoặc chuyển mã đối tác (IB) về RebateLab trên Exness (i5fxfd7atc), XM (CHY2C) hoặc HFM (30611541), sàn trích một phần hoa hồng đối tác từ spread/commission tiêu chuẩn và trả hoàn tự động hằng ngày về thẳng tài khoản giao dịch hoặc Ví My Wallet của bạn — giữ nguyên 100% spread gốc.',
          ],
        },
        {
          heading: '2. Nguyên tắc công bố số liệu minh bạch',
          paragraphs: [
            'Mọi mức hoàn phí niêm yết trên RebateLab đều là mức thực nhận tính theo USD mỗi lot tiêu chuẩn (tham chiếu Vàng XAU/USD và mức tối đa theo sản phẩm), kèm rõ lịch trả tự động, ví nhận tiền và danh mục các lệnh loại trừ của từng sàn.',
          ],
          bullets: [
            'Exness (mã i5fxfd7atc): Hoàn $3.60/lot Vàng · Tối đa $15.30/lot · Tự động vào TK giao dịch mỗi trưa.',
            'XM (mã CHY2C): Hoàn $5.85/lot Vàng · Tối đa $15.30/lot · Tự động vào Ví My Wallet mỗi sáng.',
            'HFM (mã 30611541): Hoàn $5.85/lot Vàng · Tối đa $11.70/lot · Tự động vào TK giao dịch mỗi sáng.',
          ],
        },
        {
          heading: '3. Phạm vi pháp lý & Khu vực ngoại lệ',
          paragraphs: [
            'Chương trình hoàn phí IB chỉ áp dụng cho các tài khoản mở dưới pháp nhân quốc tế đủ điều kiện (như FSA Seychelles, FSCA Nam Phi, FSC Belize/BVI). Khách hàng bán lẻ cư trú hoặc đăng ký dưới các khu vực hạn chế — bao gồm Liên minh Châu Âu (EEA/CySEC), Vương quốc Anh (UK FCA), Úc (ASIC bán lẻ) và Hoa Kỳ (USA) — không thuộc diện áp dụng.',
          ],
        },
        {
          heading: '4. Kênh hỗ trợ & Đối soát chính thức',
          paragraphs: [
            'Mọi yêu cầu kiểm tra số tài khoản MT4/MT5 hoặc hỗ trợ chuyển mã IB được tiếp nhận duy nhất qua Email support@rebatelab.org và Form Kiểm Tra Tài Khoản trên website (phản hồi trong 12 giờ làm việc, Thứ 2 – Thứ 7).',
          ],
        },
      ],
    },
    en: {
      seoTitle: 'About RebateLab — Independent Global Forex Cashback Portal',
      metaDescription: 'How our independent introducing broker portal works for Exness, XM, and HFM with 100% original spreads, daily broker payouts, and zero custody of funds.',
      h1: 'About RebateLab',
      breadcrumb: 'About',
      intro: 'RebateLab (rebatelab.org) is an independent global execution-cost transparency and forex cashback portal covering three multi-regulated CFD brokers: Exness, XM, and HFM.',
      sections: [
        {
          heading: '1. Independent Introducing Broker Model — Zero Custody of Funds',
          paragraphs: [
            'RebateLab is not a brokerage, does not execute client orders, does not offer investment advice, and never holds client deposits or cashback balances. Your capital stays exclusively with your regulated broker.',
            'When you link an eligible account via our partner codes on Exness (i5fxfd7atc), XM (CHY2C), or HFM (30611541), the broker credits automated daily rebates directly into your trading account or My Wallet while keeping spreads and execution 100% unchanged.',
          ],
        },
        {
          heading: '2. Transparent Net Rate Publishing Standards',
          paragraphs: [
            'Every broker schedule publishes verified net client rebate figures (Gold XAU/USD reference and maximum instrument rate), exact daily payout destinations, and transparent trade exclusions.',
          ],
          bullets: [
            'Exness (Code i5fxfd7atc): $3.60/lot Gold · Up to $15.30/lot · Daily Auto-Rebate to Trading Account.',
            'XM (Code CHY2C): $5.85/lot Gold · Up to $15.30/lot · Daily Auto-Rebate to My Wallet.',
            'HFM (ID 30611541): $5.85/lot Gold · Up to $11.70/lot · Daily Auto-Rebate to Trading Account.',
          ],
        },
        {
          heading: '3. Regulatory Scope & Restricted Jurisdictions',
          paragraphs: [
            'IB cashback programs apply exclusively to eligible international broker entities (such as Seychelles FSA, South Africa FSCA, and Belize/BVI FSC). Retail accounts under restricted jurisdictions — including EEA/EU (CySEC), the United Kingdom (UK FCA), Australia (ASIC retail restrictions), and the United States — are excluded.',
          ],
        },
        {
          heading: '4. Official Support Channel',
          paragraphs: [
            'All MT4/MT5 account verification checks and existing-account IB transfer questions are handled exclusively via support@rebatelab.org and our on-site Verification Form (responses within 12 business hours, Mon–Sat).',
          ],
        },
      ],
    },
  },
  contact: {
    vi: {
      seoTitle: 'Liên Hệ & Kiểm Tra ID Tài Khoản Hoàn Phí | RebateLab',
      metaDescription: 'Gửi số tài khoản MT4/MT5 Exness, XM hoặc HFM để kiểm tra mã IB đối tác, hoặc liên hệ trực tiếp bộ phận hỗ trợ qua email support@rebatelab.org.',
      h1: 'Liên Hệ & Kiểm Tra Số Tài Khoản Hoàn Phí',
      breadcrumb: 'Liên hệ',
      intro: 'Dùng Form bên dưới để kiểm tra tài khoản MT4/MT5 đã gắn đúng mã đối tác (Exness i5fxfd7atc, XM CHY2C, HFM 30611541) hay chưa, hoặc gửi email trực tiếp tới support@rebatelab.org.',
      showContactForm: true,
      sections: [
        {
          heading: 'Kênh hỗ trợ chính thức duy nhất của RebateLab',
          paragraphs: [
            'Để đảm bảo an toàn và tránh giả mạo, RebateLab chỉ tiếp nhận yêu cầu qua Email chính thức và Form trực tuyến trên tên miền rebatelab.org:',
          ],
          bullets: [
            'Email hỗ trợ & đối soát: support@rebatelab.org',
            'Thời gian phản hồi: Thứ 2 – Thứ 7 · 09:00–21:00 (UTC+7), phản hồi trong vòng 12 giờ làm việc.',
            'Cảnh báo an toàn: RebateLab KHÔNG bao giờ yêu cầu mật khẩu đăng nhập sàn, mật khẩu MT4/MT5 hay ảnh giấy tờ KYC của bạn.',
          ],
        },
      ],
    },
    en: {
      seoTitle: 'Contact & Account ID Verification | RebateLab',
      metaDescription: 'Submit your Exness, XM, or HFM MT4/MT5 account ID to verify partner attribution or contact our support desk directly via support@rebatelab.org.',
      h1: 'Contact & Trading Account ID Verification',
      breadcrumb: 'Contact',
      intro: 'Use the form below to verify that your Exness (i5fxfd7atc), XM (CHY2C), or HFM (30611541) trading account is linked properly, or email support@rebatelab.org directly.',
      showContactForm: true,
      sections: [
        {
          heading: 'Official RebateLab Support Channels',
          paragraphs: [
            'To protect traders from impersonators, RebateLab operates exclusively through our official domain email and on-site verification form:',
          ],
          bullets: [
            'Official Email Desk: support@rebatelab.org',
            'Response Hours: Mon – Sat · 02:00–14:00 UTC (replied within 12 business hours).',
            'Security Notice: RebateLab will NEVER ask for your broker login password, MT4/MT5 trading password, or KYC identity documents.',
          ],
        },
      ],
    },
  },
  'risk-disclaimer': {
    vi: {
      seoTitle: 'Cảnh Báo Rủi Ro Giao Dịch CFD & Miễn Trừ | RebateLab',
      metaDescription: 'Tuyên bố cảnh báo rủi ro giao dịch Forex/CFD đòn bẩy cao, giới hạn của chương trình hoàn phí và danh sách khu vực pháp lý hạn chế (EEA, UK, USA).',
      h1: 'Cảnh Báo Rủi Ro & Miễn Trừ Trách Nhiệm',
      breadcrumb: 'Cảnh báo rủi ro',
      intro: 'Vui lòng đọc kỹ tuyên bố rủi ro và giới hạn trách nhiệm dưới đây trước khi mở tài khoản giao dịch hoặc tham gia bất kỳ chương trình hoàn phí (backcom/rebate) nào.',
      sections: [
        {
          heading: '1. Rủi ro cao từ sản phẩm tài chính đòn bẩy (Forex & CFD)',
          paragraphs: [
            'Giao dịch ngoại hối (Forex), kim loại quý (XAU/USD) và hợp đồng chênh lệch (CFD) có đòn bẩy tiềm ẩn rủi ro mất vốn rất nhanh. Biến động giá bất lợi kết hợp đòn bẩy cao có thể làm tài khoản sụt giảm toàn bộ vốn ký quỹ trong thời gian ngắn.',
            'Bạn chỉ nên giao dịch bằng số tiền có thể chấp nhận rủi ro và đảm bảo đã hiểu rõ cơ chế ký quỹ, cắt lỗ (Stop Loss) và phí qua đêm (Swap).',
          ],
        },
        {
          heading: '2. Bản chất của hoàn phí (Rebate / Backcom)',
          paragraphs: [
            'Hoàn phí giao dịch chỉ giúp giảm một phần chi phí spread hoặc commission phát sinh trên các lệnh đóng hợp lệ. Hoàn phí KHÔNG đảm bảo lợi nhuận giao dịch, KHÔNG giảm rủi ro thua lỗ thị trường và không thể biến một chiến lược giao dịch thua lỗ thành có lãi.',
          ],
        },
        {
          heading: '3. Không cung cấp tư vấn đầu tư & Vị thế độc lập',
          paragraphs: [
            'Toàn bộ bảng số liệu, máy tính và bài viết trên rebatelab.org chỉ mang mục đích cung cấp thông tin tham khảo khách quan. RebateLab không cung cấp tín hiệu giao dịch, quản lý quỹ, ủy thác đầu tư hay tư vấn tài chính/thuế.',
          ],
        },
        {
          heading: '4. Hạn chế pháp lý theo khu vực (EEA / UK / USA)',
          paragraphs: [
            'Nội dung và liên kết đối tác trên website này không nhắm tới và không áp dụng cho khách hàng bán lẻ tại các khu vực pháp lý cấm hoặc hạn chế hoàn phí IB bán lẻ — bao gồm Khu vực Kinh tế Châu Âu (EEA/EU), Vương quốc Anh (UK FCA), Úc (ASIC bán lẻ) và Hoa Kỳ (USA). Người dùng tự chịu trách nhiệm tuân thủ quy định pháp luật tại quốc gia cư trú.',
          ],
        },
      ],
    },
    en: {
      seoTitle: 'Risk Warning & Independent Disclaimer | RebateLab',
      metaDescription: 'High-leverage Forex and CFD risk disclosure, rebate program limitations, no-investment-advice notice, and restricted jurisdictions (EEA, UK, USA).',
      h1: 'Risk Warning & Independent Disclaimer',
      breadcrumb: 'Risk Disclaimer',
      intro: 'Please read this risk disclosure carefully before opening a trading account or linking an existing brokerage profile for trading rebates.',
      sections: [
        {
          heading: '1. High Risk of Leveraged Forex & CFD Trading',
          paragraphs: [
            'Trading leveraged Forex, precious metals (XAU/USD), and Contracts for Difference (CFDs) carries a high level of risk and may result in rapid loss of your invested capital. Ensure you fully understand margin requirements, stop-loss mechanics, and market volatility before trading.',
          ],
        },
        {
          heading: '2. Scope and Limits of Cashback Rebates',
          paragraphs: [
            'Rebates reduce effective transaction costs on qualifying closed volume only. Rebates do NOT guarantee profitable outcomes, do NOT eliminate market losses, and should never be a reason to over-trade or increase leverage.',
          ],
        },
        {
          heading: '3. No Financial Advice & Independent Status',
          paragraphs: [
            'All rate tables, calculators, and editorial comparisons on rebatelab.org are strictly informational. RebateLab does not provide investment advice, trade signals, portfolio management, or tax advice, and never holds client deposits.',
          ],
        },
        {
          heading: '4. Restricted Jurisdictions (EEA / UK / USA)',
          paragraphs: [
            'Information and partner links on this portal are not directed at retail residents of jurisdictions where third-party IB rebates are prohibited or restricted, including the European Economic Area (EEA/EU), the United Kingdom (UK FCA), Australia (ASIC retail restrictions), and the United States. Visitors remain solely responsible for local compliance.',
          ],
        },
      ],
    },
  },
  privacy: {
    vi: {
      seoTitle: 'Chính Sách Bảo Mật Dữ Liệu | RebateLab',
      metaDescription: 'Chính sách bảo mật tối giản: chỉ thu thập Số tài khoản MT4/MT5 và Email để đối soát mã IB, không thu thập mật khẩu và không gắn trình theo dõi quảng cáo.',
      h1: 'Chính Sách Bảo Mật',
      breadcrumb: 'Chính sách bảo mật',
      intro: 'RebateLab (rebatelab.org) áp dụng nguyên tắc thu thập dữ liệu tối giản: chỉ xử lý đúng thông tin cần thiết để xác minh liên kết mã đối tác IB của bạn.',
      sections: [
        {
          heading: '1. Thông tin chúng tôi thu thập',
          paragraphs: [
            'Khi bạn gửi Form Kiểm Tra Tài Khoản hoặc email tới support@rebatelab.org, chúng tôi chỉ tiếp nhận: tên sàn (Exness, XM hoặc HFM), số tài khoản giao dịch MT4/MT5, địa chỉ email nhận phản hồi và ghi chú tùy chọn của bạn.',
            'Thông tin chúng tôi TUYỆT ĐỐI KHÔNG thu thập: mật khẩu đăng nhập sàn, mật khẩu giao dịch/xem MT4/MT5, giấy tờ tùy thân (CCCD/Hộ chiếu — mọi bước KYC thực hiện trực tiếp tại sàn), hay thông tin thẻ ngân hàng.',
          ],
        },
        {
          heading: '2. Mục đích sử dụng dữ liệu',
          bullets: [
            'Xác minh số tài khoản giao dịch đã gắn chính xác mã đối tác Exness (i5fxfd7atc), XM (CHY2C) hoặc HFM (30611541).',
            'Phản hồi kết quả kiểm tra và hỗ trợ xử lý sự cố chuyển mã IB cho tài khoản cũ.',
            'Tuyệt đối không bán, cho thuê hay chia sẻ địa chỉ email của bạn cho bên thứ ba làm quảng cáo.',
          ],
          paragraphs: [],
        },
        {
          heading: '3. Cookie & Liên kết ngoài tới sàn giao dịch',
          paragraphs: [
            'RebateLab không cài đặt trình theo dõi quảng cáo bên thứ ba hay popup thu thập cookie xâm lấn. Khi bạn bấm vào đường dẫn đăng ký đối tác của Exness, XM hoặc HFM, trình duyệt sẽ chuyển sang tên miền chính thức của sàn đó và chịu sự điều chỉnh của chính sách bảo mật từ phía sàn.',
          ],
        },
        {
          heading: '4. Quyền truy cập & Xóa dữ liệu',
          paragraphs: [
            'Bạn có thể yêu cầu xem lại, chỉnh sửa hoặc xóa vĩnh viễn lịch sử email và số tài khoản đã gửi bất kỳ lúc nào bằng cách gửi yêu cầu tới support@rebatelab.org.',
          ],
        },
      ],
    },
    en: {
      seoTitle: 'Privacy Policy & Account ID Data Protection | RebateLab',
      metaDescription: 'Minimal data collection limited to MT4/MT5 Account ID and email for IB verification, zero passwords collected, and zero third-party ad trackers.',
      h1: 'Privacy Policy',
      breadcrumb: 'Privacy Policy',
      intro: 'RebateLab (rebatelab.org) follows a strict data-minimization policy, collecting only the minimum information required to confirm your partner account attribution.',
      sections: [
        {
          heading: '1. Information We Collect',
          paragraphs: [
            'When you submit our Account Verification Form or email support@rebatelab.org, we receive only your selected broker (Exness, XM, or HFM), MT4/MT5 Trading Account ID, contact email address, and any optional note you include.',
            'What we NEVER request: broker login passwords, MT4/MT5 investor or master passwords, government ID / KYC documents (handled exclusively inside your regulated broker portal), or payment card credentials.',
          ],
        },
        {
          heading: '2. How We Use Your Information',
          paragraphs: [],
          bullets: [
            'Confirm that your trading account ID is properly attributed under our partner code (Exness i5fxfd7atc, XM CHY2C, or HFM 30611541).',
            'Reply to account verification requests and existing-account IB transfer questions.',
            'We never sell, rent, or distribute your email address to third-party marketers.',
          ],
        },
        {
          heading: '3. Cookies & External Broker Links',
          paragraphs: [
            'RebateLab deploys zero third-party advertising networks or intrusive cookie walls. Clicking a partner link redirects you to the official domain of Exness, XM, or HFM, where that broker’s privacy and cookie policies apply.',
          ],
        },
        {
          heading: '4. Retention & Deletion Requests',
          paragraphs: [
            'You may request access, correction, or complete deletion of any correspondence or account ID records at any time by emailing support@rebatelab.org.',
          ],
        },
      ],
    },
  },
  terms: {
    vi: {
      seoTitle: 'Điều Khoản Sử Dụng & Chính Sách Hoàn Phí | RebateLab',
      metaDescription: 'Điều khoản sử dụng website và chương trình hoàn phí: điều kiện tài khoản, lịch sàn trả tự động hằng ngày, điều khoản loại trừ và thời hạn tra soát 30 ngày.',
      h1: 'Điều Khoản Sử Dụng & Chính Sách Hoàn Phí',
      breadcrumb: 'Điều khoản sử dụng',
      intro: 'Khi truy cập rebatelab.org hoặc liên kết tài khoản giao dịch dưới mã đối tác của RebateLab, bạn đồng ý với các nguyên tắc hoạt động và điều khoản hoàn phí sau.',
      sections: [
        {
          heading: '1. Điều kiện đủ nhận hoàn phí',
          paragraphs: [
            'Chương trình hoàn phí áp dụng cho tài khoản giao dịch thực (live) thuộc pháp nhân quốc tế hợp lệ đã gắn đúng mã đối tác của RebateLab trên Exness (i5fxfd7atc), XM (CHY2C) hoặc HFM (30611541). Các khu vực hạn chế theo quy định (EEA/EU, UK FCA, USA, ASIC bán lẻ) không thuộc diện áp dụng.',
          ],
        },
        {
          heading: '2. Cơ chế chi trả tự động trực tiếp từ sàn',
          paragraphs: [
            'Tiền hoàn phí trên cả 3 sàn được hệ thống Auto-Rebate chính thức của sàn thanh toán tự động hằng ngày với mức tối thiểu $0 và phí rút $0:',
          ],
          bullets: [
            'Exness: Cộng trực tiếp vào Tài khoản giao dịch vào buổi trưa hằng ngày (UTC+7).',
            'XM: Cộng tự động vào Ví My Wallet vào 8–9h sáng hằng ngày (UTC+7).',
            'HFM: Cộng trực tiếp vào Tài khoản giao dịch vào buổi sáng hằng ngày (UTC+7).',
          ],
        },
        {
          heading: '3. Điều chỉnh hoa hồng & Các trường hợp loại trừ từ phía sàn',
          paragraphs: [
            'Tiền hoàn phí phụ thuộc hoàn toàn vào khối lượng đóng lệnh hợp lệ được sàn xác nhận thanh toán hoa hồng đối tác. Nếu sàn hủy hoặc không tính hoa hồng do vi phạm quy tắc sàn (như lệnh giữ ≤ 3 phút ở XM, Copy Trading ở Exness, lệnh dùng tín dụng Bonus, tài khoản mở trước khi đổi đối tác ví HFM, hoặc hành vi churning/trục lợi), lệnh đó sẽ không phát sinh tiền hoàn.',
          ],
        },
        {
          heading: '4. Thời hạn đối soát & Hỗ trợ khiếu nại',
          paragraphs: [
            'Nếu phát hiện tài khoản chưa tự động ghi nhận tiền hoàn sau 48 giờ giao dịch đủ điều kiện, vui lòng gửi Số tài khoản MT4/MT5 và khoảng thời gian giao dịch trong vòng 30 ngày kể từ ngày phát sinh lệnh về email support@rebatelab.org để được hỗ trợ kiểm tra với bộ phận IB của sàn.',
          ],
        },
      ],
    },
    en: {
      seoTitle: 'Terms of Use & Rebate Conditions | RebateLab',
      metaDescription: 'Operating terms and broker rebate policy: eligible international accounts, daily automated broker payouts, trade exclusions, and 30-day audit window.',
      h1: 'Terms of Use & Rebate Policy',
      breadcrumb: 'Terms of Use',
      intro: 'By accessing rebatelab.org or linking a trading account under our partner codes, you agree to the following operating terms and broker rebate conditions.',
      sections: [
        {
          heading: '1. Account Eligibility & Attribution',
          paragraphs: [
            'Rebates apply exclusively to live trading accounts onboarded under qualifying international entities and attributed to RebateLab partner codes on Exness (i5fxfd7atc), XM (CHY2C), or HFM (30611541). Retail accounts under EEA/EU, UK FCA, Australia ASIC (where restricted), and USA entities are ineligible.',
          ],
        },
        {
          heading: '2. Automated Daily Broker Payouts',
          paragraphs: [
            'Across all three supported brokers, rebates are settled automatically every day by the broker’s native Auto-Rebate infrastructure ($0 minimum threshold, $0 fee):',
          ],
          bullets: [
            'Exness: Credited directly to your Trading Account daily around midday (UTC+7).',
            'XM: Credited automatically to XM My Wallet daily around 08:00–09:00 (UTC+7).',
            'HFM: Credited directly to your Trading Account daily every morning (UTC+7).',
          ],
        },
        {
          heading: '3. Broker Exclusions & Commission Adjustments',
          paragraphs: [
            'Cashback is funded strictly from partner commissions settled by the broker. If a broker excludes or voids commission on trades due to broker rules (such as XM positions held ≤ 3 minutes, Exness Copy Trading, non-withdrawable Bonus volume, legacy HFM accounts opened prior to wallet partner reassignment, or churning/arbitrage), no rebate applies to those trades.',
          ],
        },
        {
          heading: '4. 30-Day Reconciliation Window',
          paragraphs: [
            'If eligible trades do not reflect automated cashback within 48 hours of closing, please email support@rebatelab.org within 30 calendar days with your broker name, MT4/MT5 Account ID, and trade dates so our desk can verify attribution.',
          ],
        },
      ],
    },
  },
};
