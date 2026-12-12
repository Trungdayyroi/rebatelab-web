import type { Locale } from '../data/schema';

export interface FormStrings {
  heading: string;
  sub: string;
  brokerLabel: string;
  accountIdLabel: string;
  accountIdPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  typeLabel: string;
  typeNew: string;
  typeTransfer: string;
  typeHighVol: string;
  noteLabel: string;
  notePlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  directEmailLabel: string;
  deliveredMsg: string;
  fallbackTitle: string;
  fallbackDesc: string;
  openMailtoBtn: string;
  copyManualBtn: string;
  copiedManualBtn: string;
  privacyNote: string;
}

export const FORM_STRINGS: Record<Locale, FormStrings> = {
  vi: {
    heading: 'Đăng Ký & Kiểm Tra Số Tài Khoản Hoàn Phí (MT4/MT5)',
    sub: 'Sau khi mở tài khoản mới hoặc hoàn tất chuyển IB, hãy điền số tài khoản live để RebateLab đối soát mã đối tác và xác nhận trạng thái hoàn phí tự động.',
    brokerLabel: 'Sàn giao dịch',
    accountIdLabel: 'Số tài khoản MT4 / MT5',
    accountIdPlaceholder: 'VD: 12345678',
    emailLabel: 'Email nhận phản hồi',
    emailPlaceholder: 'ban@email.com',
    typeLabel: 'Loại yêu cầu',
    typeNew: 'Kiểm tra tài khoản mở mới (xác nhận gắn mã IB)',
    typeTransfer: 'Kiểm tra tài khoản đã chuyển IB / mở thêm TK',
    typeHighVol: 'Hỗ trợ khối lượng lớn / Tài khoản chạy EA',
    noteLabel: 'Ghi chú thêm (Tùy chọn)',
    notePlaceholder: 'VD: Loại tài khoản Standard / Zero, ngày mở...',
    submitBtn: 'Gửi Kiểm Tra Tài Khoản',
    submittingBtn: 'Đang xử lý...',
    directEmailLabel: 'Hoặc gửi email trực tiếp tới:',
    deliveredMsg: 'Đã tiếp nhận yêu cầu! Đội ngũ RebateLab sẽ kiểm tra mã IB và phản hồi qua email trong vòng 12 giờ làm việc.',
    fallbackTitle: 'Hoàn tất gửi qua Email (không bị mất thông tin đăng ký)',
    fallbackDesc: 'Trình duyệt đã chuẩn bị sẵn mẫu email điền đủ Sàn + Số tài khoản + Email gửi tới support@rebatelab.org. Nếu ứng dụng email chưa tự mở, hãy bấm nút "Mở ứng dụng Email" hoặc "Sao chép nội dung gửi tay" bên dưới.',
    openMailtoBtn: 'Mở ứng dụng Email (support@rebatelab.org)',
    copyManualBtn: 'Sao chép nội dung gửi tay',
    copiedManualBtn: 'Đã sao chép nội dung!',
    privacyNote: 'RebateLab chỉ dùng Số tài khoản giao dịch và Email để đối soát liên kết đối tác. Tuyệt đối không cung cấp mật khẩu đăng nhập sàn hay mật khẩu MT4/MT5.',
  },
  en: {
    heading: 'Verify Your Trading Account ID (MT4/MT5)',
    sub: 'After opening a new account or completing an IB transfer, submit your live trading account number so RebateLab can confirm partner linkage and daily Auto-Rebate status.',
    brokerLabel: 'Broker',
    accountIdLabel: 'MT4 / MT5 Account ID',
    accountIdPlaceholder: 'e.g. 12345678',
    emailLabel: 'Your Email',
    emailPlaceholder: 'you@domain.com',
    typeLabel: 'Request Type',
    typeNew: 'Verify newly opened account linkage',
    typeTransfer: 'Verify IB transfer / additional account',
    typeHighVol: 'High-volume / automated EA account inquiry',
    noteLabel: 'Optional Note',
    notePlaceholder: 'e.g. Standard or Zero account, date opened...',
    submitBtn: 'Submit Account Verification',
    submittingBtn: 'Submitting...',
    directEmailLabel: 'Or email directly:',
    deliveredMsg: 'Verification request received! Our IB Desk will confirm your partner attribution by email within 12 business hours.',
    fallbackTitle: 'Complete Submission via Email (Zero Lead Loss)',
    fallbackDesc: 'We prepared a pre-filled email to support@rebatelab.org containing your Broker, Account ID, and Email. If your mail app did not open automatically, click Open Email App or Copy Details below to send manually.',
    openMailtoBtn: 'Open Email App (support@rebatelab.org)',
    copyManualBtn: 'Copy Details to Send Manually',
    copiedManualBtn: 'Copied Email Details!',
    privacyNote: 'RebateLab only uses your Trading Account ID and email to verify partner linkage. Never share your broker password or MT4/MT5 login credentials.',
  },
};
