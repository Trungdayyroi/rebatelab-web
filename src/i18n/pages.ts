import type { Locale, RouteKey } from '../data/schema';

export interface GuideCardMeta {
  routeKey: Extract<RouteKey, 'guide-markup-trap' | 'guide-xau-cost' | 'guide-dns-access'>;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export interface CorePagesContent {
  homeGuides: GuideCardMeta[];
  compare: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    directAnswer: string;
    matrixTitle: string;
    costTableTitle: string;
    costTableSub: string;
    verdictTitle: string;
    verdicts: { broker: string; bestFor: string; highlight: string; slug: 'exness' | 'xm' | 'hfm' }[];
  };
  ibTransfer: {
    seoTitle: string;
    metaDescription: string;
    h1: string;
    directAnswer: string;
    quickSummaryTitle: string;
    cardsTitle: string;
    faqTitle: string;
    faqs: { question: string; answer: string }[];
  };
}

export const CORE_PAGES: Record<Locale, CorePagesContent> = {
  vi: {
    homeGuides: [
      {
        routeKey: 'guide-markup-trap',
        tag: 'Phân tích chi phí',
        title: 'Backcom là gì và cách nhận diện bẫy Link Markup giãn spread (SP43)',
        excerpt: 'Giải thích cơ chế chia hoa hồng IB không tăng phí và chứng minh vì sao mức hoàn cao bất thường từ link Markup có thể làm tăng chi phí ròng.',
        date: '12/12/2026',
        readTime: '5 phút đọc',
      },
      {
        routeKey: 'guide-xau-cost',
        tag: 'So sánh XAU/USD',
        title: 'So sánh chi phí giao dịch Vàng XAU/USD thực tế: Exness vs XM vs HFM',
        excerpt: 'Đặt cả 3 sàn lên cùng một bàn cân spread + commission − hoàn phí ($3.60 Exness, $5.85 XM, $5.85 HFM No-Markup) theo từng nhóm tài khoản.',
        date: '12/12/2026',
        readTime: '6 phút đọc',
      },
      {
        routeKey: 'guide-dns-access',
        tag: 'Kỹ thuật truy cập',
        title: 'Cách vào sàn Exness, XM, HFM khi bị chặn DNS & Checklist tránh link giả mạo',
        excerpt: 'Hướng dẫn cấu hình DNS 1.1.1.1 trên Chrome/điện thoại và danh sách tên miền chính chủ 0% Markup để không bị rớt mã IB khi đăng ký.',
        date: '12/12/2026',
        readTime: '4 phút đọc',
      },
    ],
    compare: {
      seoTitle: 'So Sánh Hoàn Phí Exness vs XM vs HFM 2026 (Chi Phí Ròng & 0% Markup)',
      metaDescription: 'Đối chiếu trực diện hoàn phí 3 sàn Exness ($3.60/lot Vàng), XM ($5.85/lot), HFM ($5.85/lot 0% Markup): mức tối đa, giờ trả tự động, quy tắc lệnh loại trừ và cách chuyển IB.',
      h1: 'So Sánh Hoàn Phí 3 Sàn Cốt Lõi: Exness vs XM vs HFM (2026)',
      directAnswer: 'Trên cùng tiêu chuẩn Spread gốc 0% Markup và trả tự động hằng ngày ($0 tối thiểu): XM và HFM đều hoàn $5.85/lot Vàng XAU/USD (HFM cam kết không dùng link giãn spread SP43), còn Exness hoàn $3.60/lot Vàng và tối đa $15.30/lot với thế mạnh nạp rút tức thì và không giới hạn thời gian giữ lệnh 3 phút.',
      matrixTitle: 'Bảng Đối Chiếu 12 Tiêu Chí Kỹ Thuật & Hoàn Phí',
      costTableTitle: 'Ước Tính Tiền Hoàn Thực Tế Theo Khối Lượng Vàng XAU/USD',
      costTableSub: 'Tính trực tiếp từ số liệu SSOT: Exness $3.60/lot · XM $5.85/lot · HFM $5.85/lot (0% Markup).',
      verdictTitle: 'Nên Chọn Sàn Nào Theo Phong Cách Giao Dịch?',
      verdicts: [
        {
          slug: 'exness',
          broker: 'Exness (Mã i5fxfd7atc)',
          bestFor: 'Scalping nhanh, nạp rút tức thì 24/7, không giới hạn lệnh ≤ 3 phút',
          highlight: 'Hoàn $3.60/lot XAU · Tối đa $15.30/lot · Trả thẳng vào TK giao dịch mỗi trưa.',
        },
        {
          slug: 'xm',
          broker: 'XM (Mã CHY2C)',
          bestFor: 'Trader giữ lệnh trên 3 phút, thích nhận hoàn tách riêng vào Ví My Wallet',
          highlight: 'Hoàn $5.85/lot XAU · Tối đa $15.30/lot · Mở thêm TK gắn mã mất 2 phút không cần KYC lại.',
        },
        {
          slug: 'hfm',
          broker: 'HFM (Mã 30611541)',
          bestFor: 'Trader Vàng cần spread gốc sạch tuyệt đối 0% Markup (không dính bẫy SP43) & nạp min $0',
          highlight: 'Hoàn $5.85/lot XAU No-Markup · Tối đa $11.70/lot · Trả hằng ngày vào TK giao dịch.',
        },
      ],
    },
    ibTransfer: {
      seoTitle: 'Hướng Dẫn Chuyển IB Exness, XM, HFM Không Mất Tài Khoản (2026)',
      metaDescription: 'Trung tâm hướng dẫn chuyển mã IB cho tài khoản đã mở trên Exness (i5fxfd7atc), XM (CHY2C) và HFM (30611541). Kèm mẫu email tiếng Anh copy 1 chạm & form kiểm tra ID.',
      h1: 'Trung Tâm Hướng Dẫn Chuyển IB Tài Khoản Cũ — Exness, XM & HFM',
      directAnswer: 'Đã có tài khoản tại Exness, XM hoặc HFM vẫn có thể kích hoạt hoàn phí hằng ngày mà không ảnh hưởng lệnh đang mở hay lịch sử giao dịch: Exness gửi yêu cầu Partner Change, XM mở thêm tài khoản nhập mã CHY2C (2 phút), HFM cập nhật Partner ID 30611541 cho Ví myHF rồi mở tài khoản con mới.',
      quickSummaryTitle: 'Tóm Tắt Cơ Chế Đổi IB Của 3 Sàn',
      cardsTitle: 'Hướng Dẫn Từng Bước & Mẫu Email Copy 1 Chạm',
      faqTitle: 'Câu Hỏi Thường Gặp Khi Chuyển Mã IB',
      faqs: [
        {
          question: 'Chuyển mã IB có làm đóng các lệnh đang chạy hoặc mất tiền trong tài khoản không?',
          answer: 'Không. Toàn bộ lệnh đang mở, số dư và lịch sử giao dịch trên tài khoản cũ giữ nguyên 100%. Sau khi hoàn tất đổi đối tác (hoặc mở tài khoản bổ sung trên XM), bạn chỉ cần tạo một ID MT4/MT5 mới trong cùng hồ sơ và chuyển tiền nội bộ sang khi thuận tiện.',
        },
        {
          question: 'Tại sao mẫu email gửi sàn lại viết bằng tiếng Anh?',
          answer: 'Bộ phận xử lý đối tác (IB Desk) của Exness, XM và HFM xử lý nhanh nhất khi yêu cầu chứa đúng thuật ngữ chuẩn ("Partner Change", "Partner Code", "Affiliate ID") bằng tiếng Anh. Bạn chỉ cần bấm Sao chép 1 chạm và điền số tài khoản của mình vào ngoặc vuông.',
        },
        {
          question: 'Sau khi đổi IB xong bao lâu thì bắt đầu nhận tiền hoàn phí?',
          answer: 'Ngay khi bạn giao dịch trên tài khoản MT4/MT5 mới mở sau thời điểm sàn xác nhận gắn mã, các lệnh đóng hợp lệ trong ngày sẽ được sàn tự động tính và cộng tiền hoàn vào ngày làm việc kế tiếp.',
        },
      ],
    },
  },
  en: {
    homeGuides: [
      {
        routeKey: 'guide-markup-trap',
        tag: 'Cost Analysis',
        title: 'What Are Forex Rebates & How to Spot Spread-Markup Traps (SP43)',
        excerpt: 'How introducing broker cashback works with 0% spread markup — and why chasing inflated markup-link offers increases your true net cost.',
        date: '2026-12-12',
        readTime: '5 min read',
      },
      {
        routeKey: 'guide-xau-cost',
        tag: 'XAU/USD Comparison',
        title: 'Gold (XAU/USD) Net Trading Cost Compared: Exness vs XM vs HFM',
        excerpt: 'Side-by-side breakdown of spreads, commissions, and real cashback ($3.60 Exness, $5.85 XM, $5.85 HFM No-Markup) across account tiers.',
        date: '2026-12-12',
        readTime: '6 min read',
      },
      {
        routeKey: 'guide-dns-access',
        tag: 'Access & Security',
        title: 'Safe Access to Exness, XM & HFM: DNS 1.1.1.1 & Anti-Phishing Checklist',
        excerpt: 'Configure Cloudflare 1.1.1.1 DNS cleanly, verify official broker domains, and avoid broken partner cookies or clone sites.',
        date: '2026-12-12',
        readTime: '4 min read',
      },
    ],
    compare: {
      seoTitle: 'Compare Forex Rebates 2026: Exness vs XM vs HFM (0% Markup)',
      metaDescription: 'Side-by-side comparison of Exness ($3.60/lot Gold), XM ($5.85/lot), and HFM ($5.85/lot guaranteed 0% Markup): max rates, daily auto-payouts, exclusions, and IB transfer.',
      h1: 'Compare 3 Core Brokers: Exness vs XM vs HFM Rebates (2026)',
      directAnswer: 'All three brokers on RebateLab run on 0% Spread Markup with automated daily payouts ($0 min): XM and HFM both pay $5.85/lot on Gold XAU/USD (HFM strictly zero SP43 markup), while Exness pays $3.60/lot on Gold and up to $15.30/lot with instant withdrawals and no 3-minute holding restriction.',
      matrixTitle: '12-Point Execution & Rebate Comparison Matrix',
      costTableTitle: 'Monthly Cashback by XAU/USD Volume (Verified SSOT Figures)',
      costTableSub: 'Calculated directly from verified Gold rates: Exness $3.60/lot · XM $5.85/lot · HFM $5.85/lot (0% Markup).',
      verdictTitle: 'Which Broker Fits Your Trading Style?',
      verdicts: [
        {
          slug: 'exness',
          broker: 'Exness (Code i5fxfd7atc)',
          bestFor: 'Fast Gold scalpers, instant 24/7 withdrawals, zero 3-minute hold restriction',
          highlight: '$3.60/lot XAU · Up to $15.30/lot · Credited daily to Trading Account.',
        },
        {
          slug: 'xm',
          broker: 'XM (Code CHY2C)',
          bestFor: 'Intraday/swing traders holding >3 min who want separate My Wallet cashback payouts',
          highlight: '$5.85/lot XAU · Up to $15.30/lot · Add a new account in 2 min with no re-KYC.',
        },
        {
          slug: 'hfm',
          broker: 'HFM (ID 30611541)',
          bestFor: 'Gold traders prioritizing clean 0% Markup original spreads (no SP43 widening) & $0 min deposit',
          highlight: '$5.85/lot XAU No-Markup · Up to $11.70/lot · Credited daily to Trading Account.',
        },
      ],
    },
    ibTransfer: {
      seoTitle: 'Existing-Account IB Transfer Guide: Exness, XM & HFM (2026)',
      metaDescription: 'Move an existing Exness (i5fxfd7atc), XM (CHY2C), or HFM (30611541) profile to automated daily rebates with 1-click English templates and account ID verification.',
      h1: 'Existing-Account IB Transfer Center — Exness, XM & HFM',
      directAnswer: 'Already trading on Exness, XM, or HFM? You can activate automated daily rebates without disturbing open positions: request a Partner Change on Exness, open an Additional Account with code CHY2C on XM (~2 min), or update your myHF Wallet Partner ID to 30611541 on HFM before opening a fresh trading account.',
      quickSummaryTitle: 'How Existing-Account Transfers Work Across All 3 Brokers',
      cardsTitle: 'Step-by-Step Instructions & 1-Click English Templates',
      faqTitle: 'IB Transfer Frequently Asked Questions',
      faqs: [
        {
          question: 'Will changing my IB partner close open trades or erase account history?',
          answer: 'No. Your existing positions, balance, and history remain untouched. After partner confirmation (or adding a new account on XM), you simply open a fresh MT4/MT5 sub-account inside the same portal and move funds internally when ready.',
        },
        {
          question: 'Why are the broker transfer email templates written in English?',
          answer: 'Broker IB compliance desks process requests fastest when standard English terminology ("Partner Change", "Partner Code", "Affiliate ID") is used. Copy the template in one click and replace the bracketed placeholders.',
        },
        {
          question: 'How soon do daily rebates begin after transferring?',
          answer: 'Once you trade on the new MT4/MT5 sub-account opened after broker confirmation, eligible closed volume starts accruing automated daily rebates on the very next settlement cycle.',
        },
      ],
    },
  },
};
