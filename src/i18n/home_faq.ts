import type { Locale } from '../data/schema';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export interface HomeFaqSection {
  heading: string;
  sub: string;
  faqs: HomeFaqItem[];
}

export const HOME_FAQ: Record<Locale, HomeFaqSection> = {
  vi: {
    heading: 'Câu Hỏi Thường Gặp Về Hoàn Phí Forex (Backcom)',
    sub: 'Giải đáp ngắn gọn về cam kết 0% Markup spread, cách kiểm chứng tiền hoàn tự động hằng ngày và quy trình chuyển IB trên Exness, XM, HFM.',
    faqs: [
      {
        question: 'Tham gia hoàn phí qua RebateLab có làm tăng spread hay phí commission không?',
        answer: 'Không. Toàn bộ đường dẫn trên RebateLab (Exness i5fxfd7atc, XM CHY2C, HFM 30611541) là link gốc 0% Markup. Spread, phí commission, đòn bẩy và máy chủ khớp lệnh của bạn giữ nguyên 100% so với mở trực tiếp tại sàn.',
      },
      {
        question: 'Tại sao một số nơi quảng cáo hoàn HFM tới $18/lot còn RebateLab niêm yết $5.85/lot?',
        answer: 'Các mức $18/lot trên HFM thường sử dụng Link Markup 1 (SP43) cộng thêm phí giãn spread ngay khi bạn mở lệnh. RebateLab chỉ cung cấp link sạch 0% Markup ($5.85/lot Vàng trên spread gốc) để bảo vệ chi phí ròng thực tế của trader.',
      },
      {
        question: 'Tiền hoàn phí được sàn trả thẳng hay RebateLab giữ hộ?',
        answer: 'Sàn tự động trả thẳng cho bạn mỗi ngày với mức tối thiểu $0 và miễn phí rút: Exness trả vào Tài khoản giao dịch buổi trưa (UTC+7), XM trả vào Ví My Wallet 8–9h sáng (UTC+7), HFM trả vào Tài khoản giao dịch buổi sáng (UTC+7). RebateLab không bao giờ giữ tiền của khách hàng.',
      },
      {
        question: 'Đã có sẵn tài khoản Exness, XM hoặc HFM thì có chuyển sang nhận hoàn phí được không?',
        answer: 'Được. Exness hỗ trợ gửi yêu cầu Partner Change trong Khu vực Cá nhân rồi mở tài khoản con mới; XM hỗ trợ Mở thêm tài khoản nhập mã CHY2C ngay trong hồ sơ cũ (không cần KYC lại); HFM hỗ trợ đổi Partner ID 30611541 cho Ví myHF rồi mở tài khoản giao dịch mới.',
      },
      {
        question: 'Lệnh thắng và lệnh thua có đều nhận được hoàn phí không?',
        answer: 'Có. Tiền hoàn phí được tính trên khối lượng đóng lệnh hợp lệ (từ spread hoặc commission phát sinh), không phân biệt lệnh đó chốt lời hay cắt lỗ — miễn là tuân thủ điều kiện loại trừ của từng sàn (như lệnh giữ trên 3 phút ở XM, không phải Copy Trading ở Exness).',
      },
      {
        question: 'Làm sao kiểm tra tài khoản của tôi đã gắn đúng mã đối tác chưa?',
        answer: 'Bạn chỉ cần gửi Số tài khoản MT4/MT5 và Email qua Form Kiểm Tra ID trên trang sàn / trang Liên hệ (hoặc gửi trực tiếp về support@rebatelab.org). Đội ngũ đối soát sẽ phản hồi trong vòng 12 giờ làm việc.',
      },
    ],
  },
  en: {
    heading: 'Frequently Asked Questions About Forex Rebates',
    sub: 'Straightforward answers on our 0% spread markup guarantee, daily broker auto-payouts, and existing-account IB transfers on Exness, XM, and HFM.',
    faqs: [
      {
        question: 'Does linking my trading account to RebateLab widen spreads or commissions?',
        answer: 'No. All partner links on RebateLab (Exness i5fxfd7atc, XM CHY2C, HFM 30611541) are strictly 0% Markup links. Your spreads, Raw/Zero commissions, leverage, and order execution remain 100% identical to opening directly.',
      },
      {
        question: 'Why do some sites advertise $18/lot on HFM while RebateLab publishes $5.85/lot?',
        answer: 'Inflated $18/lot HFM offers typically route clients through a Markup-1 (SP43) campaign link that widens your live trading spread at entry. RebateLab strictly uses clean 0% Markup links ($5.85/lot Gold on original spreads) to keep your true net trading cost lower.',
      },
      {
        question: 'Does the broker pay rebates automatically, or does RebateLab hold client funds?',
        answer: 'Brokers credit rebates automatically every day ($0 minimum, $0 fee): Exness pays midday (UTC+7) to your Trading Account, XM pays 08:00–09:00 (UTC+7) to My Wallet, and HFM pays mornings (UTC+7) to your Trading Account. RebateLab never holds client deposits.',
      },
      {
        question: 'Can I activate rebates on an existing Exness, XM, or HFM profile?',
        answer: 'Yes. Exness accepts Partner Change requests followed by opening a new sub-account; XM lets verified clients open an Additional Account with code CHY2C in minutes (no re-KYC); HFM allows updating myHF Wallet Partner ID to 30611541 before opening a new trading account.',
      },
      {
        question: 'Do both winning and losing trades earn forex rebates?',
        answer: 'Yes. Cashback accrues on all eligible closed trading volume regardless of profit or loss, subject to standard broker rules (such as trades held over 3 minutes on XM and excluding Copy Trading on Exness).',
      },
      {
        question: 'How do I verify my MT4/MT5 account is correctly linked?',
        answer: 'Submit your MT4/MT5 account ID and email via our on-page Verification Form (or email support@rebatelab.org directly). We confirm partner attribution within 12 business hours.',
      },
    ],
  },
};
