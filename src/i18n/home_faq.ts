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
    heading: 'Câu Hỏi Thường Gặp Về Backcom & Hoàn Phí Forex',
    sub: 'Giải đáp trực diện các thắc mắc quan trọng nhất trước khi gắn mã hoàn phí Exness, XM và HFM.',
    faqs: [
      {
        question: 'Lệnh thua lỗ có được hoàn phí không?',
        answer: 'Có. Tiền hoàn phí (backcom) được tính trực tiếp trên khối lượng lot đã đóng từ phí spread hoặc commission bạn đã trả cho sàn — không phân biệt lệnh đó chốt lời hay cắt lỗ, miễn là đáp ứng quy định của sàn (ví dụ giữ lệnh trên 3 phút ở XM, không phải Copy Trading ở Exness).',
      },
      {
        question: 'Sàn trả tiền hoàn trực tiếp hay RebateLab giữ tiền?',
        answer: 'Sàn trả tự động trực tiếp cho bạn mỗi ngày với mức tối thiểu $0 và miễn phí rút: Exness cộng thẳng vào Tài khoản giao dịch buổi trưa (UTC+7), XM cộng vào Ví My Wallet 8–9h sáng (UTC+7), HFM cộng thẳng vào Tài khoản giao dịch buổi sáng (UTC+7). RebateLab không bao giờ cầm giữ tiền nạp hay tiền hoàn của trader.',
      },
      {
        question: 'Nhận backcom Exness, XM, HFM có bị tăng spread hay đổi điều kiện khớp lệnh không?',
        answer: 'Không. Toàn bộ spread, phí commission, đòn bẩy và máy chủ khớp lệnh của bạn giữ nguyên 100% như tài khoản mở trực tiếp. Khoản hoàn được trích từ hoa hồng đối tác chính thức của sàn.',
      },
      {
        question: 'Đã có tài khoản Exness, XM hoặc HFM từ trước thì chuyển mã IB thế nào?',
        answer: 'Bạn không cần đóng lệnh hay mất lịch sử giao dịch: Exness gửi yêu cầu Partner Change về mã i5fxfd7atc rồi mở tài khoản con mới; XM mở thêm tài khoản (Additional Account) nhập mã CHY2C trong 2 phút không cần KYC lại; HFM cập nhật Partner ID 30611541 cho Ví myHF rồi mở tài khoản MT4/MT5 mới.',
      },
      {
        question: 'Mức hoàn phí Vàng XAU/USD và mức tối đa trên từng sàn là bao nhiêu?',
        answer: 'Hoàn thực nhận Vàng XAU/USD: Exness $3.60/lot (tối đa $15.30/lot), XM $5.85/lot (tối đa $15.30/lot) và HFM $5.85/lot (tối đa $11.70/lot). Bạn có thể thử số lot mỗi tháng ngay ở máy tính hoàn phí trên trang.',
      },
      {
        question: 'Làm sao kiểm tra số tài khoản MT4/MT5 đã gắn đúng mã đối tác chưa?',
        answer: 'Sau khi mở mới hoặc chuyển IB, bạn chỉ cần điền số tài khoản MT4/MT5 và Email vào Form Kiểm Tra ID (hoặc gửi thẳng về support@rebatelab.org). Đội ngũ đối soát sẽ kiểm tra và xác nhận qua email trong vòng 12 giờ làm việc.',
      },
    ],
  },
  en: {
    heading: 'Frequently Asked Questions About Forex Rebates',
    sub: 'Direct answers on losing-trade eligibility, automated broker payouts, spread integrity, and existing-account IB transfers.',
    faqs: [
      {
        question: 'Do losing trades also earn forex cashback rebates?',
        answer: 'Yes. Trading rebates accrue from eligible closed volume based on the spread or commission paid to your broker — whether the trade closes in profit or loss — subject to standard broker rules (such as holding >3 minutes on XM and excluding Copy Trading on Exness).',
      },
      {
        question: 'Does the broker pay rebates directly, or does RebateLab hold my money?',
        answer: 'Your broker pays automatically every day ($0 minimum, $0 fee): Exness credits your Trading Account midday (UTC+7), XM credits My Wallet 08:00–09:00 (UTC+7), and HFM credits your Trading Account mornings (UTC+7). RebateLab never holds client deposits or rebates.',
      },
      {
        question: 'Does joining Exness, XM, or HFM rebates widen spreads or alter execution?',
        answer: 'No. Your spreads, Raw/Zero commissions, leverage, and order execution remain 100% identical to opening a direct broker account.',
      },
      {
        question: 'Can I activate rebates on an existing Exness, XM, or HFM profile?',
        answer: 'Yes. Submit a Partner Change request to i5fxfd7atc on Exness and open a new sub-account; open an Additional Account with code CHY2C in 2 minutes on XM (no re-KYC); or update your myHF Wallet Partner ID to 30611541 on HFM and open a new MT4/MT5 account.',
      },
      {
        question: 'What are the verified Gold (XAU/USD) and maximum rebate rates per broker?',
        answer: 'Verified Gold XAU/USD rates are $3.60/lot on Exness (up to $15.30/lot), $5.85/lot on XM (up to $15.30/lot), and $5.85/lot on HFM (up to $11.70/lot) on 100% original spreads.',
      },
      {
        question: 'How do I verify my MT4/MT5 account is properly linked?',
        answer: 'Submit your MT4/MT5 account ID and email via our Account Verification Form (or email support@rebatelab.org directly). We confirm partner linkage within 12 business hours.',
      },
    ],
  },
};
