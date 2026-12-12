import { getHomeFaq } from './home_faq';
import type { Locale } from './config';

export interface HowItWorksContent {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  mechanicsHeading: string;
  mechanicsCards: { title: string; desc: string }[];
  verifyHeading: string;
  verifyPoints: string[];
  howToSteps: { name: string; text: string }[];
  ctaLabel: string;
}

export interface ToolsPageContent {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  multiCalcTitle: string;
  multiCalcSub: string;
  selectBrokerLabel: string;
  selectAccountLabel: string;
  lotsLabel: string;
  monthlyOutLabel: string;
  yearlyOutLabel: string;
  rateStatusLabel: string;
  viewBrokerBtn: string;
  appDescription: string;
}

export interface SupportPageContent {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  transferHubTitle: string;
  transferHubSub: string;
  channelsTitle: string;
  channels: { label: string; value: string; note: string }[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
}

export interface LocalizedPages {
  howItWorks: HowItWorksContent;
  tools: ToolsPageContent;
  support: SupportPageContent;
}

const EN_PAGES: LocalizedPages = {
  howItWorks: {
    seoTitle: 'How Forex Rebates Work | IB Revenue Sharing | RebateLab',
    metaDescription: 'Learn how RebateLab forex rebates work: IB revenue sharing mechanics, 0% spread markup guarantee, 3-step account linking, entity checks, and risk disclosure.',
    h1: 'How Forex Rebates Work',
    directAnswer: 'Forex rebates return a verified portion of the introducing broker (IB) commission that Exness, XM, Tickmill, and HFM pay RebateLab on every eligible closed trade. Your spreads, raw commissions, and server execution remain 100% identical to opening a direct account, with transparent entity eligibility checks and zero hidden markups.',
    mechanicsHeading: 'IB Revenue Sharing & 0% Spread Markup',
    mechanicsCards: [
      { title: '1. You Trade Normally', desc: 'You execute trades on MT4, MT5, or broker apps with identical spreads, raw commissions, and leverage as a direct client.' },
      { title: '2. Broker Shares IB Commission', desc: 'Instead of keeping 100% of your trading cost, the broker shares a partner commission with RebateLab for referring or supporting your account.' },
      { title: '3. RebateLab Refunds Net Cashback', desc: 'RebateLab returns a major share of IB commissions as net client cashback (USD/lot or % of spread) with zero spread markup on winning and losing eligible trades alike.' },
    ],
    verifyHeading: 'Verification Methodology & Eligibility Checks',
    verifyPoints: [
      'Entity Mapping: Every broker page specifies qualifying international entities (such as FSA, FSCA, FSC) and excluded regions (such as EEA/UK retail accounts).',
      'Transparent Net Client Rates: All published figures reflect net client rebates (USD/lot or % of spread) with zero spread markup and clear payout schedules.',
      'Independent IB Status: RebateLab never holds client trading deposits or executes trades on your behalf; your funds stay directly with your chosen regulated broker.',
    ],
    howToSteps: [
      { name: 'Select a Supported Broker', text: 'Compare Exness, XM, Tickmill, and HFM account types and verify your regulatory entity qualifies for IB rebates.' },
      { name: 'Open New or Transfer IB', text: 'Register a new account via our partner link or submit our 1-click English IB transfer email template for an existing profile.' },
      { name: 'Trade & Earn Ongoing Cashback', text: 'Trade with unchanged spreads and execution while rebates accrue automatically on every eligible closed lot.' },
    ],
    ctaLabel: 'Compare 4 Core Brokers',
  },
  tools: {
    seoTitle: 'Forex Rebate Calculator & Cost Tools | RebateLab',
    metaDescription: 'Use RebateLab interactive forex rebate calculator and With vs. Without Rebates simulator across Exness, XM, Tickmill, and HFM account types.',
    h1: 'Forex Rebate Calculator & Cost Tools',
    directAnswer: 'Use RebateLab interactive tools to estimate monthly and annual forex cashback across Exness, XM, Tickmill, and HFM account types, and compare your standard broker spread cost against your net effective cost after rebates. All calculators run locally in your browser using verified net client rebate schedules across all five supported brokers.',
    multiCalcTitle: 'Multi-Broker Cashback Calculator',
    multiCalcSub: 'Select a broker, choose an account type, and slide monthly volume to simulate estimated cashback.',
    selectBrokerLabel: 'Select Broker',
    selectAccountLabel: 'Account Type',
    lotsLabel: 'Monthly Trading Volume',
    monthlyOutLabel: 'Estimated Monthly Cashback ($3/lot sample)',
    yearlyOutLabel: 'Estimated Annual Cashback',
    rateStatusLabel: 'Official Rate Status',
    viewBrokerBtn: 'Open Full Broker Schedule',
    appDescription: 'Free browser-based forex rebate calculator and net trading cost comparison tool for Exness, XM, Tickmill, and HFM traders.',
  },
  support: {
    seoTitle: 'Support & 1-Click IB Transfer Center | RebateLab',
    metaDescription: 'Access 1-click English IB transfer email templates for Exness, XM, Tickmill, and HFM, plus consolidated rebate FAQs and RebateLab support channels.',
    h1: 'Support & 1-Click IB Transfer Center',
    directAnswer: 'Need to move an existing Exness, XM, Tickmill, or HFM trading account under RebateLab? Use our 1-click English IB transfer templates below for fastest broker IB Desk processing, review consolidated answers on exclusions and payouts, or reach our support team through the channels listed on this page.',
    transferHubTitle: '1-Click Existing Account IB Transfer Hub',
    transferHubSub: 'Select your broker below to view the exact support email and copy the English transfer request template.',
    channelsTitle: 'Direct Support Channels',
    channels: [
      { label: 'Email Support', value: 'support@rebatelab.org', note: 'General inquiries & IB verification' },
      { label: 'Response Hours', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'Response within 12 hours' },
    ],
    faqTitle: 'Consolidated Forex Rebate FAQs',
    faqs: [
      { question: 'Why should I send my IB transfer email in English?', answer: 'Global broker IB desks process standardized English transfer requests fastest, minimizing back-and-forth verification delays regardless of your local language.' },
      { question: 'Does RebateLab ever touch or hold my trading deposits?', answer: 'No. RebateLab is an independent introducing broker (IB) partner. Your trading funds remain strictly inside your regulated broker account.' },
      { question: 'How are RebateLab payouts processed and what are the minimum thresholds?', answer: 'Exness credits Daily via Auto-Rebate directly to your trading account ($0 minimum, $0 fee). XM, Tickmill, HFM, and Vantage pay Weekly or Monthly via USDT (TRC20/ERC20) or Broker Internal Transfer ($10 minimum, $0 fee).' },
      { question: 'Can I link accounts across multiple brokers at the same time?', answer: 'Yes. You can link eligible accounts across Exness, XM, Tickmill, and HFM simultaneously and track cashback across all four brokers.' },
      { question: 'What happens if my broker declines an existing-account IB transfer?', answer: 'Each broker approves transfers at its sole discretion. On XM you can open an Additional Account in the Members Area; on Exness, Tickmill, or HFM check our fallback guidance on each broker page.' },
    ],
  },
};

const EXTRA_PAGES: Partial<Record<Exclude<Locale, 'en'>, LocalizedPages>> = {
  vi: {
    howItWorks: {
      seoTitle: 'Cách Hoạt Động Của Hoàn Phí Forex (Backcom) | RebateLab',
      metaDescription: 'Tìm hiểu cơ chế chia sẻ hoa hồng IB, cam kết 0% tăng spread, quy trình 3 bước gắn tài khoản, kiểm chứng pháp nhân và cảnh báo rủi ro tại RebateLab.',
      h1: 'Hoàn Phí Forex Hoạt Động Như Thế Nào?',
      directAnswer: 'Hoàn phí Forex (backcom) trả lại cho bạn một phần hoa hồng đối tác (IB) mà Exness, XM, Tickmill và HFM chi trả cho RebateLab trên mỗi lệnh đóng hợp lệ. Spread, commission tài khoản Raw và tốc độ khớp lệnh của bạn giữ nguyên 100% như mở trực tiếp tại sàn, minh bạch pháp nhân và không phụ phí ẩn.',
      mechanicsHeading: 'Cơ Chế Chia Sẻ Hoa Hồng IB & 0% Tăng Spread',
      mechanicsCards: [
        { title: '1. Giao dịch hoàn toàn bình thường', desc: 'Bạn đặt lệnh trên MT4, MT5 hoặc app của sàn với spread, commission và đòn bẩy giữ nguyên 100%.' },
        { title: '2. Sàn chia sẻ hoa hồng IB', desc: 'Thay vì giữ lại toàn bộ phí giao dịch, sàn trích một phần hoa hồng giới thiệu chi trả cho đối tác RebateLab.' },
        { title: '3. RebateLab hoàn tiền lại cho bạn', desc: 'RebateLab hoàn trả minh bạch phần lớn hoa hồng IB đó về cho bạn trên cả lệnh thắng lẫn lệnh thua hợp lệ.' },
      ],
      verifyHeading: 'Phương Pháp Xác Minh & Minh Bạch Dữ Liệu',
      verifyPoints: [
        'Đối chiếu pháp nhân rõ ràng: Mỗi trang sàn liệt kê chi tiết pháp nhân quốc tế hợp lệ (FSA, FSCA, FSC) và vùng loại trừ (EEA/UK).',
        'Hoàn phí ròng minh bạch: Mọi con số đều là mức hoàn phí ròng thực nhận (USD/lot hoặc % spread) với 0% tăng spread và lịch chi trả rõ ràng.',
        'Đối tác IB độc lập: RebateLab không giữ tiền nạp giao dịch; toàn bộ vốn nằm trực tiếp trong tài khoản sàn của bạn.',
      ],
      howToSteps: [
        { name: 'Chọn sàn Forex cốt lõi', text: 'So sánh loại tài khoản Exness, XM, Tickmill, HFM và xác nhận pháp nhân đủ điều kiện.' },
        { name: 'Mở tài khoản mới hoặc Đổi mã IB', text: 'Đăng ký qua link đối tác hoặc gửi mẫu email tiếng Anh 1 chạm để chuyển tài khoản cũ.' },
        { name: 'Giao dịch & Nhận hoàn phí định kỳ', text: 'Giao dịch với spread nguyên bản trong khi tiền hoàn tích lũy tự động theo từng lot đóng.' },
      ],
      ctaLabel: 'So sánh 5 sàn cốt lõi',
    },
    tools: {
      seoTitle: 'Máy Tính Hoàn Phí Forex & Mô Phỏng Chi Phí | RebateLab',
      metaDescription: 'Sử dụng máy tính hoàn phí Forex đa sàn và công cụ mô phỏng Có vs. Không Có Rebate cho các loại tài khoản Exness, XM, Tickmill và HFM tại RebateLab.',
      h1: 'Máy Tính Hoàn Phí Forex & Công Cụ Chi Phí',
      directAnswer: 'Sử dụng bộ công cụ tương tác của RebateLab để ước tính tiền hoàn phí hàng tháng và hàng năm cho từng loại tài khoản Exness, XM, Tickmill, HFM, đồng thời so sánh trực quan chi phí spread gốc với chi phí ròng sau backcom. Công cụ chạy tức thì trên trình duyệt dựa trên biểu phí hoàn phí ròng thực tế của cả 5 sàn giao dịch.',
      multiCalcTitle: 'Máy Tính Hoàn Phí Đa Sàn',
      multiCalcSub: 'Chọn sàn, chọn loại tài khoản và kéo khối lượng hàng tháng để ước tính mức hoàn phí.',
      selectBrokerLabel: 'Chọn sàn giao dịch',
      selectAccountLabel: 'Loại tài khoản',
      lotsLabel: 'Khối lượng giao dịch / tháng',
      monthlyOutLabel: 'Hoàn phí ước tính / tháng (mẫu $3/lot)',
      yearlyOutLabel: 'Hoàn phí ước tính / năm',
      rateStatusLabel: 'Trạng thái biểu phí chính thức',
      viewBrokerBtn: 'Xem bảng phí chi tiết của sàn',
      appDescription: 'Công cụ tính hoàn phí forex và so sánh chi phí giao dịch ròng miễn phí cho trader Exness, XM, Tickmill và HFM.',
    },
    support: {
      seoTitle: 'Trung Tâm Hỗ Trợ & Đổi Mã IB 1 Chạm | RebateLab',
      metaDescription: 'Truy cập trung tâm mẫu email đổi mã IB 1 chạm chuẩn tiếng Anh cho Exness, XM, Tickmill và HFM, cùng bộ câu hỏi FAQ tổng hợp và kênh hỗ trợ RebateLab.',
      h1: 'Trung Tâm Hỗ Trợ & Đổi Mã IB 1 Chạm',
      directAnswer: 'Cần chuyển tài khoản Exness, XM, Tickmill hoặc HFM đã mở sẵn về mã đối tác RebateLab? Sao chép ngay mẫu email tiếng Anh chuẩn bên dưới để bộ phận IB Desk của sàn duyệt nhanh nhất, tra cứu bộ câu hỏi FAQ tổng hợp về ngoại lệ/rút tiền hoặc liên hệ trực tiếp qua các kênh hỗ trợ của chúng tôi.',
      transferHubTitle: 'Trung Tâm Mẫu Email Đổi Mã IB (5 Sàn)',
      transferHubSub: 'Chọn sàn bên dưới để lấy đúng email hỗ trợ và sao chép mẫu yêu cầu bằng tiếng Anh trong 1 chạm.',
      channelsTitle: 'Kênh Hỗ Trợ Trực Tiếp',
      channels: [
        { label: 'Email Hỗ Trợ', value: 'support@rebatelab.org', note: 'Giải đáp chung & xác nhận gắn IB' },
        { label: 'Giờ Làm Việc', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'Phản hồi trong vòng 12 giờ' },
      ],
      faqTitle: 'Câu Hỏi Thường Gặp Tổng Hợp Về Hoàn Phí',
      faqs: [
        { question: 'Vì sao nên gửi email yêu cầu đổi mã IB bằng tiếng Anh?', answer: 'Bộ phận IB Desk toàn cầu của các sàn xử lý mẫu yêu cầu tiếng Anh chuẩn nhanh nhất, tránh tình trạng yêu cầu xác minh lại nhiều lần.' },
        { question: 'RebateLab có giữ tiền nạp giao dịch của trader không?', answer: 'Không. RebateLab là đối tác IB độc lập; toàn bộ tiền nạp và giao dịch của bạn nằm trực tiếp tại sàn môi giới được cấp phép.' },
        { question: 'Lịch chi trả hoàn phí và mức rút tối thiểu tại RebateLab là bao nhiêu?', answer: 'Exness tự động hoàn phí hàng ngày trực tiếp vào tài khoản giao dịch (tối thiểu $0, phí $0). XM, Tickmill, HFM và Vantage chi trả hàng tuần hoặc hàng tháng qua USDT (TRC20/ERC20) hoặc chuyển khoản nội bộ sàn (tối thiểu $10, phí $0).' },
        { question: 'Tôi có thể liên kết tài khoản ở nhiều sàn cùng lúc không?', answer: 'Có. Bạn có thể liên kết đồng thời các tài khoản hợp lệ tại Exness, XM, Tickmill và HFM để nhận hoàn phí trên cả 4 sàn.' },
        { question: 'Nếu sàn từ chối chuyển IB tài khoản cũ thì xử lý thế nào?', answer: 'Mỗi sàn có chính sách xét duyệt riêng. Với XM bạn chỉ cần mở Tài khoản bổ sung trong Khu vực Thành viên; với Exness, Tickmill và HFM hãy xem phương án dự phòng trong trang chi tiết từng sàn.' },
      ],
    },
  },
  th: {
    howItWorks: {
      seoTitle: 'รีเบต Forex ทำงานอย่างไร? | กลไก IB | RebateLab',
      metaDescription: 'เรียนรู้กลไกการแบ่งรายได้ IB ของ RebateLab การันตีไม่บวกสเปรดเพิ่ม ขั้นตอนเชื่อมบัญชี 3 ขั้นตอน การตรวจสอบใบอนุญาต และคำเตือนความเสี่ยง',
      h1: 'รีเบต Forex ทำงานอย่างไร?',
      directAnswer: 'รีเบต Forex คืนส่วนแบ่งค่าคอมมิชชั่น IB ที่ Exness, XM, Tickmill และ HFM จ่ายให้ RebateLab ในทุกออเดอร์ที่ปิดอย่างถูกต้อง สเปรด ค่าคอมมิชชั่น Raw และการส่งคำสั่งของคุณยังคงเหมือนเปิดบัญชีตรง 100% พร้อมตรวจสอบนิติบุคคลอย่างโปร่งใสและไม่มีการบวกสเปรดเพิ่ม',
      mechanicsHeading: 'กลไกแบ่งค่าคอมมิชชั่น IB และไม่บวกสเปรดเพิ่ม',
      mechanicsCards: [
        { title: '1. เทรดตามปกติ 100%', desc: 'ส่งคำสั่งบน MT4, MT5 หรือแอปโบรกเกอร์ด้วยสเปรดและเงื่อนไขเดียวกับบัญชีตรง' },
        { title: '2. โบรกเกอร์แบ่งค่าคอมมิชชั่น IB', desc: 'โบรกเกอร์แบ่งส่วนหนึ่งของต้นทุนเทรดเป็นค่าคอมมิชชั่นพาร์ทเนอร์ให้ RebateLab' },
        { title: '3. RebateLab คืนเงินให้คุณ', desc: 'RebateLab คืนส่วนแบ่งคอมมิชชั่นนั้นเป็นเงินรีเบตทั้งออเดอร์กำไรและขาดทุนที่เข้าเงื่อนไข' },
      ],
      verifyHeading: 'วิธีตรวจสอบข้อมูลและคุณสมบัติบัญชี',
      verifyPoints: [
        'ตรวจสอบนิติบุคคลชัดเจน: ทุกหน้าโบรกเกอร์ระบุใบอนุญาตที่เข้าเกณฑ์ (FSA, FSCA, FSC) และภูมิภาคยกเว้น',
        'อัตรารีเบตสุทธิโปร่งใส: แสดงตัวเลขที่ลูกค้าได้รับจริง (USD/lot หรือ % สเปรด) โดยไม่บวกสเปรดเพิ่มพร้อมรอบการจ่ายที่ชัดเจน',
        'พาร์ทเนอร์ IB อิสระ: RebateLab ไม่ถือครองเงินฝากของลูกค้า เงินทุนอยู่กับโบรกเกอร์โดยตรง',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: 'เปรียบเทียบ 5 โบรกเกอร์หลัก',
    },
    tools: {
      seoTitle: 'เครื่องคำนวณรีเบต Forex และจำลองต้นทุน | RebateLab',
      metaDescription: 'ใช้เครื่องคำนวณรีเบต Forex หลายโบรกเกอร์และตัวจำลองต้นทุนแบบมี vs ไม่มีรีเบตสำหรับ Exness, XM, Tickmill และ HFM บน RebateLab',
      h1: 'เครื่องคำนวณรีเบต Forex และเครื่องมือต้นทุน',
      directAnswer: 'ใช้เครื่องมือโต้ตอบของ RebateLab เพื่อประมาณการรีเบตรายเดือนและรายปีสำหรับบัญชี Exness, XM, Tickmill และ HFM พร้อมเปรียบเทียบต้นทุนสเปรดปกติกับต้นทุนสุทธิหลังหักรีเบต เครื่องมือทำงานบนเบราว์เซอร์ทันทีโดยอ้างอิงตารางรีเบตสุทธิของทั้ง 5 โบรกเกอร์หลัก',
      multiCalcTitle: 'เครื่องคำนวณรีเบตหลายโบรกเกอร์',
      multiCalcSub: 'เลือกโบรกเกอร์ ประเภทบัญชี และเลื่อนปริมาณล็อตรายเดือนเพื่อดูประมาณการเงินคืน',
      selectBrokerLabel: 'เลือกโบรกเกอร์',
      selectAccountLabel: 'ประเภทบัญชี',
      lotsLabel: 'ปริมาณการเทรดต่อเดือน',
      monthlyOutLabel: 'เงินคืนประมาณต่อเดือน (ตัวอย่าง $3/ล็อต)',
      yearlyOutLabel: 'เงินคืนประมาณต่อปี',
      rateStatusLabel: 'สถานะอัตราทางการ',
      viewBrokerBtn: 'ดูตารางรีเบตฉบับเต็ม',
      appDescription: 'เครื่องคำนวณรีเบต Forex และเครื่องมือเปรียบเทียบต้นทุนสุทธิฟรีสำหรับเทรดเดอร์ Exness, XM, Tickmill และ HFM',
    },
    support: {
      seoTitle: 'ศูนย์ช่วยเหลือและย้ายรหัส IB คลิกเดียว | RebateLab',
      metaDescription: 'เข้าถึงเทมเพลตอีเมลย้ายรหัส IB ภาษาอังกฤษคลิกเดียวสำหรับ Exness, XM, Tickmill และ HFM พร้อมคำถามที่พบบ่อยและช่องทางติดต่อ RebateLab',
      h1: 'ศูนย์ช่วยเหลือและย้ายรหัส IB คลิกเดียว',
      directAnswer: 'ต้องการย้ายบัญชี Exness, XM, Tickmill หรือ HFM ที่มีอยู่แล้วมาอยู่ใต้ RebateLab ใช่ไหม? คัดลอกเทมเพลตอีเมลภาษาอังกฤษด้านล่างเพื่อให้ฝ่าย IB Desk อนุมัติได้เร็วที่สุด ตรวจสอบคำถามที่พบบ่อยเกี่ยวกับเงื่อนไข หรือติดต่อทีมสนับสนุนผ่านช่องทางด้านล่าง',
      transferHubTitle: 'ศูนย์เทมเพลตอีเมลย้าย IB บัญชีเดิม (5 โบรกเกอร์)',
      transferHubSub: 'เลือกโบรกเกอร์ด้านล่างเพื่อดูอีเมลฝ่ายสนับสนุนและคัดลอกเทมเพลตภาษาอังกฤษในคลิกเดียว',
      channelsTitle: 'ช่องทางติดต่อฝ่ายสนับสนุน',
      channels: [
        { label: 'อีเมลสนับสนุน', value: 'support@rebatelab.org', note: 'สอบถามทั่วไปและยืนยันการเชื่อม IB' },
        { label: 'เวลาทำการ', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'ตอบกลับภายใน 12 ชั่วโมง' },
      ],
      faqTitle: 'คำถามที่พบบ่อยรวมเกี่ยวกับรีเบต Forex',
      faqs: getHomeFaq('th').faqs.slice(0, 4),
    },
  },
  id: {
    howItWorks: {
      seoTitle: 'Cara Kerja Rebate Forex | Bagi Hasil IB | RebateLab',
      metaDescription: 'Pelajari cara kerja rebate forex RebateLab: mekanisme bagi hasil komisi IB, jaminan 0% markup spread, 3 langkah pendaftaran, cek entitas, dan peringatan risiko.',
      h1: 'Cara Kerja Rebate Forex',
      directAnswer: 'Rebate forex mengembalikan sebagian komisi introducing broker (IB) yang dibayarkan Exness, XM, Tickmill, dan HFM kepada RebateLab pada setiap transaksi tertutup yang memenuhi syarat. Spread, komisi Raw, dan eksekusi server tetap 100% identik dengan akun langsung tanpa markup tersembunyi.',
      mechanicsHeading: 'Bagi Hasil Komisi IB & 0% Markup Spread',
      mechanicsCards: [
        { title: '1. Trading Seperti Biasa', desc: 'Anda bertransaksi di MT4, MT5, atau aplikasi broker dengan spread dan eksekusi identik klien langsung.' },
        { title: '2. Broker Membagi Komisi IB', desc: 'Alih-alih menahan 100% biaya trading, broker membagikan komisi mitra kepada RebateLab.' },
        { title: '3. RebateLab Mengembalikan Cashback', desc: 'RebateLab meneruskan sebagian komisi IB tersebut kepada Anda sebagai cashback pada transaksi profit maupun loss.' },
      ],
      verifyHeading: 'Metodologi Verifikasi & Kelayakan Entitas',
      verifyPoints: [
        'Pemetaan Entitas: Setiap halaman broker merinci entitas regulasi internasional yang memenuhi syarat (FSA, FSCA, FSC) serta wilayah terbatas.',
        'Tarif Rebate Bersih Transparan: Semua angka mencerminkan cashback bersih klien (USD/lot atau % spread) tanpa markup spread.',
        'Mitra IB Independen: RebateLab tidak pernah menyimpan dana trading klien; dana Anda tetap berada langsung di broker.',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: 'Bandingkan 5 Broker Utama',
    },
    tools: {
      seoTitle: 'Kalkulator Rebate Forex & Simulasi Biaya | RebateLab',
      metaDescription: 'Gunakan kalkulator rebate forex multi-broker dan simulator Dengan vs. Tanpa Rebate untuk tipe akun Exness, XM, Tickmill, dan HFM di RebateLab.',
      h1: 'Kalkulator Rebate Forex & Alat Biaya Trading',
      directAnswer: 'Gunakan alat interaktif RebateLab untuk menghitung estimasi cashback bulanan dan tahunan pada akun Exness, XM, Tickmill, HFM, dan Vantage, serta membandingkan biaya spread standar dengan biaya bersih setelah rebate berdasarkan jadwal tarif publik.',
      multiCalcTitle: 'Kalkulator Cashback Multi-Broker',
      multiCalcSub: 'Pilih broker, tentukan tipe akun, lalu geser volume bulanan untuk simulasi cashback.',
      selectBrokerLabel: 'Pilih Broker',
      selectAccountLabel: 'Tipe Akun',
      lotsLabel: 'Volume Trading Bulanan',
      monthlyOutLabel: 'Estimasi Cashback Bulanan (sampel $3/lot)',
      yearlyOutLabel: 'Estimasi Cashback Tahunan',
      rateStatusLabel: 'Status Tarif Resmi',
      viewBrokerBtn: 'Buka Jadwal Lengkap Broker',
      appDescription: 'Kalkulator rebate forex gratis dan alat perbandingan biaya trading bersih untuk trader Exness, XM, Tickmill, dan HFM.',
    },
    support: {
      seoTitle: 'Pusat Dukungan & Pindah IB 1 Klik | RebateLab',
      metaDescription: 'Akses template email pindah kode IB bahasa Inggris 1 klik untuk Exness, XM, Tickmill, dan HFM, plus FAQ lengkap dan saluran dukungan resmi RebateLab.',
      h1: 'Pusat Dukungan & Pindah IB 1 Klik',
      directAnswer: 'Ingin memindahkan akun Exness, XM, Tickmill, atau HFM yang sudah ada ke bawah RebateLab? Salin template email bahasa Inggris 1 klik di bawah ini agar diproses paling cepat oleh IB Desk broker, baca kumpulan FAQ pengecualian dan penarikan, atau hubungi tim dukungan kami.',
      transferHubTitle: 'Pusat Template Email Pindah IB Akun Lama (5 Broker)',
      transferHubSub: 'Pilih broker di bawah ini untuk melihat alamat email resmi dan menyalin template bahasa Inggris dalam 1 klik.',
      channelsTitle: 'Saluran Dukungan Langsung',
      channels: [
        { label: 'Dukungan Email', value: 'support@rebatelab.org', note: 'Pertanyaan umum & verifikasi IB' },
        { label: 'Jam Operasional', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'Balasan dalam 12 jam' },
      ],
      faqTitle: 'Kumpulan FAQ Rebate Forex',
      faqs: getHomeFaq('id').faqs.slice(0, 4),
    },
  },
  es: {
    howItWorks: {
      seoTitle: 'Cómo Funcionan Los Rebates Forex | IB | RebateLab',
      metaDescription: 'Descubre cómo funcionan los rebates forex: reparto de comisión IB, 0% recargo en spread, proceso en 3 pasos, verificación de entidades y aviso de riesgo.',
      h1: 'Cómo Funcionan Los Rebates Forex',
      directAnswer: 'Los rebates forex devuelven una parte verificada de la comisión de bróker introductor (IB) que Exness, XM, Tickmill y HFM pagan a RebateLab por cada operación cerrada elegible. Tus spreads, comisiones Raw y ejecución permanecen 100% idénticos a abrir cuenta directa, con claridad regulatoria y sin recargos.',
      mechanicsHeading: 'Reparto de Comisión IB y 0% Recargo en Spread',
      mechanicsCards: [
        { title: '1. Operas Con Normalidad', desc: 'Ejecutas órdenes en MT4, MT5 o apps del bróker con los mismos spreads y apalancamiento que un cliente directo.' },
        { title: '2. El Bróker Comparte Comisión IB', desc: 'En lugar de retener el 100% del coste, el bróker comparte una comisión de socio con RebateLab.' },
        { title: '3. RebateLab Te Devuelve Cashback', desc: 'RebateLab reintegra una parte transparente de esa comisión en operaciones ganadoras y perdedoras elegibles.' },
      ],
      verifyHeading: 'Metodología de Verificación y Elegibilidad',
      verifyPoints: [
        'Mapeo de Entidades: Cada página detalla entidades internacionales elegibles (FSA, FSCA, FSC) y regiones excluidas (EEA/UK).',
        'Tarifas Netas Transparentes: Todas las cifras reflejan el rebate neto al cliente (USD/lote o % del spread) con cero sobrecargo.',
        'Socio IB Independiente: RebateLab nunca custodia depósitos de clientes; tus fondos permanecen en tu bróker regulado.',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: 'Comparar 5 Brókers Principales',
    },
    tools: {
      seoTitle: 'Calculadora de Rebates Forex y Costes | RebateLab',
      metaDescription: 'Utiliza la calculadora interactiva de rebates forex y el simulador Con vs. Sin Rebates para cuentas de Exness, XM, Tickmill y HFM en RebateLab.',
      h1: 'Calculadora de Rebates Forex y Herramientas',
      directAnswer: 'Usa las herramientas interactivas de RebateLab para estimar tu cashback mensual y anual en cuentas de Exness, XM, Tickmill, HFM y Vantage, y comparar el coste de spread estándar frente al coste neto después de rebates.',
      multiCalcTitle: 'Calculadora Multi-Bróker de Cashback',
      multiCalcSub: 'Selecciona un bróker, elige tipo de cuenta y ajusta el volumen mensual para simular el retorno.',
      selectBrokerLabel: 'Seleccionar Bróker',
      selectAccountLabel: 'Tipo de Cuenta',
      lotsLabel: 'Volumen Mensual',
      monthlyOutLabel: 'Cashback Mensual Estimado (muestra $3/lote)',
      yearlyOutLabel: 'Cashback Anual Estimado',
      rateStatusLabel: 'Estado de Tarifa Oficial',
      viewBrokerBtn: 'Abrir Tabla Completa del Bróker',
      appDescription: 'Calculadora gratuita de rebates forex y comparador de costes netos para traders de Exness, XM, Tickmill y HFM.',
    },
    support: {
      seoTitle: 'Soporte y Centro de Cambio de IB en 1 Clic | RebateLab',
      metaDescription: 'Obtén plantillas de correo en inglés en 1 clic para cambiar tu código IB en Exness, XM, Tickmill y HFM, además de FAQ consolidadas y canales de soporte.',
      h1: 'Soporte y Centro de Cambio de IB en 1 Clic',
      directAnswer: '¿Necesitas trasladar una cuenta existente de Exness, XM, Tickmill o HFM bajo RebateLab? Copia nuestras plantillas de correo en inglés en 1 clic para agilizar la gestión del IB Desk del bróker, consulta nuestras preguntas frecuentes consolidadas o contacta directamente por nuestros canales de soporte.',
      transferHubTitle: 'Centro de Plantillas de Cambio de IB (5 Brókers)',
      transferHubSub: 'Selecciona tu bróker para ver el correo de soporte exacto y copiar la plantilla en inglés en 1 clic.',
      channelsTitle: 'Canales Directos de Soporte',
      channels: [
        { label: 'Soporte por Correo', value: 'support@rebatelab.org', note: 'Consultas generales y verificación IB' },
        { label: 'Horario de Atención', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'Respuesta en menos de 12 horas' },
      ],
      faqTitle: 'Preguntas Frecuentes Consolidadas',
      faqs: getHomeFaq('es').faqs.slice(0, 4),
    },
  },
  ar: {
    howItWorks: {
      seoTitle: 'كيف يعمل كاش باك الفوركس؟ | آلية الشريك IB | RebateLab',
      metaDescription: 'تعرف على آلية عمل كاش باك الفوركس في RebateLab: مشاركة عمولة الشريك IB، ضمان 0% زيادة سبريد، خطوات الربط الثلاث، التحقق من التراخيص وتحذير المخاطر.',
      h1: 'كيف يعمل كاش باك الفوركس؟',
      directAnswer: 'يعيد كاش باك الفوركس جزءاً موثقاً من عمولة الوسيط المعرّف (IB) التي تدفعها شركات Exness و XM و Tickmill و HFM إلى RebateLab على كل صفقة مغلقة مؤهلة. تبقى فروق الأسعار وعمولات Raw وسرعة التنفيذ مطابقة 100% للحساب المباشر دون أي زيادة خفية.',
      mechanicsHeading: 'مشاركة عمولة IB وضمان 0% زيادة في السبريد',
      mechanicsCards: [
        { title: '1. تداول بشكل طبيعي تماماً', desc: 'نفّذ صفقاتك على MT4 أو MT5 بنفس السبريد والرافعة المالية للعميل المباشر.' },
        { title: '2. يشارك الوسيط عمولة IB', desc: 'بدلاً من احتفاظ الوسيط بكامل تكلفة التداول، يشارك جزءاً منها كعمولة شريك مع RebateLab.' },
        { title: '3. تعيد RebateLab الكاش باك إليك', desc: 'تُعاد حصة واضحة من تلك العمولة إليك ككاش باك مستمر على الصفقات الرابحة والخاسرة المؤهلة.' },
      ],
      verifyHeading: 'منهجية التحقق وأهلية الهيئات الرقابية',
      verifyPoints: [
        'وضوح التراخيص: توضح كل صفحة وسيط الهيئات الدولية المؤهلة (FSA و FSCA و FSC) والمناطق المستثناة.',
        'شفافية صافي الكاش باك: تعكس جميع الأرقام صافي الاسترداد للعميل (دولار/لوت أو % من السبريد) دون أي زيادة.',
        'شريك IB مستقل: لا تحتفظ RebateLab بإيداعات المتداولين؛ تبقى أموالك مباشرة لدى وسيطك المرخص.',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: 'قارن الوسطاء الأربعة',
    },
    tools: {
      seoTitle: 'حاسبة كاش باك الفوركس وأدوات التكلفة | RebateLab',
      metaDescription: 'استخدم حاسبة كاش باك الفوركس التفاعلية ومحاكي مقارنة التكلفة مع وبدون كاش باك لحسابات Exness و XM و Tickmill و HFM عبر RebateLab.',
      h1: 'حاسبة كاش باك الفوركس وأدوات التكلفة',
      directAnswer: 'استخدم أدوات RebateLab التفاعلية لتقدير الكاش باك الشهري والسنوي عبر حسابات Exness و XM و Tickmill و HFM و Vantage، ومقارنة تكلفة السبريد القياسية بالتكلفة الصافية بعد الكاش باك.',
      multiCalcTitle: 'حاسبة الكاش باك متعددة الوسطاء',
      multiCalcSub: 'اختر الوسيط ونوع الحساب وحرّك حجم التداول الشهري لمعاينة الكاش باك التقديري.',
      selectBrokerLabel: 'اختر الوسيط',
      selectAccountLabel: 'نوع الحساب',
      lotsLabel: 'حجم التداول الشهري',
      monthlyOutLabel: 'الكاش باك الشهري التقديري (نموذج $3/لوت)',
      yearlyOutLabel: 'الكاش باك السنوي التقديري',
      rateStatusLabel: 'حالة النسبة الرسمية',
      viewBrokerBtn: 'فتح جدول الوسيط الكامل',
      appDescription: 'حاسبة كاش باك فوركس مجانية وأداة مقارنة صافي تكلفة التداول لعملاء Exness و XM و Tickmill و HFM.',
    },
    support: {
      seoTitle: 'مركز الدعم ونقل رمز IB بنقرة واحدة | RebateLab',
      metaDescription: 'احصل على نماذج بريد إنجليزية بنقرة واحدة لنقل رمز الشريك IB لدى Exness و XM و Tickmill و HFM مع الأسئلة الشائعة المجمعة وقنوات دعم RebateLab.',
      h1: 'مركز الدعم ونقل رمز IB بنقرة واحدة',
      directAnswer: 'تريد نقل حسابك الحالي في Exness أو XM أو Tickmill أو HFM تحت RebateLab؟ انسخ نموذج البريد الإنجليزي الجاهز أدناه لضمان أسرع معالجة من فريق الشركاء IB Desk، وراجع الأسئلة الشائعة حول الاستثناءات والمدفوعات أو تواصل معنا عبر قنوات الدعم.',
      transferHubTitle: 'مركز نماذج نقل رمز IB للحسابات الحالية (5 وسطاء)',
      transferHubSub: 'اختر وسيطك أدناه لعرض بريد الدعم الرسمي ونسخ نموذج الطلب باللغة الإنجليزية بنقرة واحدة.',
      channelsTitle: 'قنوات الدعم المباشر',
      channels: [
        { label: 'دعم البريد الإلكتروني', value: 'support@rebatelab.org', note: 'الاستفسارات العامة وتأكيد ربط IB' },
        { label: 'ساعات العمل', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'الرد خلال 12 ساعة' },
      ],
      faqTitle: 'الأسئلة الشائعة المجمعة حول الكاش باك',
      faqs: getHomeFaq('ar').faqs.slice(0, 4),
    },
  },
  pt: {
    howItWorks: {
      seoTitle: 'Como Funcionam os Rebates Forex | IB | RebateLab',
      metaDescription: 'Entenda como funcionam os rebates forex: divisão de comissão IB, garantia de 0% markup de spread, processo em 3 passos, verificação e aviso de risco.',
      h1: 'Como Funcionam os Rebates Forex',
      directAnswer: 'Os rebates forex devolvem uma parte verificada da comissão de introducing broker (IB) que Exness, XM, Tickmill e HFM pagam à RebateLab em cada ordem fechada elegível. Seus spreads, comissões Raw e execução permanecem 100% idênticos à conta direta, sem nenhum markup oculto.',
      mechanicsHeading: 'Divisão de Comissão IB e 0% Markup de Spread',
      mechanicsCards: [
        { title: '1. Você Opera Normalmente', desc: 'Execute suas ordens no MT4, MT5 ou app da corretora com spreads e alavancagem idênticos.' },
        { title: '2. A Corretora Divide a Comissão IB', desc: 'Em vez de reter 100% do custo operacional, a corretora repassa comissão de parceiro à RebateLab.' },
        { title: '3. A RebateLab Devolve o Cashback', desc: 'A RebateLab retorna parte transparente dessa comissão em operações elegíveis vencedoras e perdedoras.' },
      ],
      verifyHeading: 'Metodologia de Verificação e Elegibilidade',
      verifyPoints: [
        'Mapeamento Regulatório: Cada página lista entidades internacionais elegíveis (FSA, FSCA, FSC) e regiões restritas.',
        'Taxas Líquidas Transparentes: Todos os números refletem o rebate líquido ao cliente (USD/lote ou % do spread) sem markup.',
        'Parceiro IB Independente: A RebateLab não custodia depósitos; seu capital fica diretamente na corretora regulada.',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: 'Comparar 5 Corretoras Principais',
    },
    tools: {
      seoTitle: 'Calculadora de Rebates Forex e Custos | RebateLab',
      metaDescription: 'Use a calculadora interativa de rebates forex e o simulador Com vs. Sem Rebates para contas da Exness, XM, Tickmill e HFM na RebateLab.',
      h1: 'Calculadora de Rebates Forex e Ferramentas',
      directAnswer: 'Use as ferramentas interativas da RebateLab para estimar seu cashback mensal e anual nas contas Exness, XM, Tickmill e HFM e comparar seu custo padrão com o custo líquido após rebates. Tudo roda localmente no navegador usando as tabelas líquidas verificadas das 5 corretoras principais.',
      multiCalcTitle: 'Calculadora Multi-Corretora de Cashback',
      multiCalcSub: 'Selecione a corretora, escolha o tipo de conta e deslize o volume mensal para simular seu retorno.',
      selectBrokerLabel: 'Selecionar Corretora',
      selectAccountLabel: 'Tipo de Conta',
      lotsLabel: 'Volume Mensal',
      monthlyOutLabel: 'Cashback Mensal Estimado (amostra $3/lote)',
      yearlyOutLabel: 'Cashback Anual Estimado',
      rateStatusLabel: 'Status da Tarifa Oficial',
      viewBrokerBtn: 'Abrir Tabela Completa da Corretora',
      appDescription: 'Calculadora gratuita de rebates forex e simulador de custo líquido para traders de Exness, XM, Tickmill e HFM.',
    },
    support: {
      seoTitle: 'Suporte e Central de Troca de IB em 1 Clique | RebateLab',
      metaDescription: 'Acesse modelos de e-mail em inglês em 1 clique para trocar seu código IB na Exness, XM, Tickmill e HFM, além de FAQs consolidadas e canais de suporte.',
      h1: 'Suporte e Central de Troca de IB em 1 Clique',
      directAnswer: 'Precisa transferir uma conta existente da Exness, XM, Tickmill ou HFM para a RebateLab? Copie nossos modelos de e-mail em inglês em 1 clique para aprovação mais rápida pelo IB Desk da corretora, consulte nossas FAQs consolidadas ou fale com o suporte.',
      transferHubTitle: 'Central de Modelos de Troca de IB (5 Corretoras)',
      transferHubSub: 'Selecione sua corretora abaixo para ver o e-mail de suporte e copiar o modelo em inglês em 1 clique.',
      channelsTitle: 'Canais Diretos de Suporte',
      channels: [
        { label: 'Suporte por E-mail', value: 'support@rebatelab.org', note: 'Dúvidas gerais e verificação IB' },
        { label: 'Horário de Atendimento', value: 'Mon–Sat, 09:00–21:00 UTC', note: 'Resposta em até 12 horas' },
      ],
      faqTitle: 'Perguntas Frequentes Consolidadas',
      faqs: getHomeFaq('pt').faqs.slice(0, 4),
    },
  },
  ja: {
    howItWorks: {
      seoTitle: '海外FXキャッシュバックの仕組み｜IB報酬還元｜RebateLab',
      metaDescription: 'RebateLabの海外FXキャッシュバックの仕組みを解説。IB報酬シェア構造、スプレッド上乗せ0%保証、3ステップ導入手順、対象法人確認、リスク開示を網羅。',
      h1: '海外FXキャッシュバックの仕組み',
      directAnswer: '海外FXキャッシュバックは、Exness・XM・Tickmill・HFMが決済ごとにRebateLabへ支払うIBパートナー報酬の一部をトレーダーへ還元する仕組みです。スプレッド・Raw手数料・約定環境は直接口座と100%同一で、対象法人の明示と上乗せゼロを徹底しています。',
      mechanicsHeading: 'IB報酬シェアとスプレッド上乗せ0%保証',
      mechanicsCards: [
        { title: '1. 通常どおり取引する', desc: 'MT4・MT5・各社アプリで通常口座と同一のスプレッド・レバレッジのまま取引します。' },
        { title: '2. ブローカーがIB報酬を共有', desc: 'ブローカーは取引コストの一部をパートナー報酬としてRebateLabへ支払います。' },
        { title: '3. RebateLabがキャッシュバック還元', desc: 'RebateLabはそのIB報酬の一部を、勝ちトレード・負けトレード問わず対象ロットごとに還元します。' },
      ],
      verifyHeading: '検証方法および透明性ポリシー',
      verifyPoints: [
        '規制法人マッピング：各ブローカーページで対象法人（FSA・FSCA・FSC等）と対象外地域を明記しています。',
        '透明な顧客純還元レート：すべての掲載数値はスプレッド上乗せゼロの顧客純還元（USD/ロットまたはスプレッド比率）です。',
        '独立系IBパートナー：RebateLabが顧客資金を預かることは一切なく、資金は規制ブローカー口座内で管理されます。',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: '主要5ブローカーを比較',
    },
    tools: {
      seoTitle: '海外FXキャッシュバック計算機・コスト比較ツール｜RebateLab',
      metaDescription: 'Exness・XM・Tickmill・HFMの各口座に対応した海外FXキャッシュバック計算機と、リベート有無の実質取引コスト比較シミュレーターを無料で利用できます。',
      h1: '海外FXキャッシュバック計算機＆コスト比較ツール',
      directAnswer: 'RebateLabの対話型ツールを使えば、Exness・XM・Tickmill・HFMの各口座タイプにおける月間・年間リベートを試算し、通常コストと実質コストを比較できます。計算はブラウザ内で即座に実行され、5社の公開純還元レートに基づいて即座に試算できます。',
      multiCalcTitle: 'マルチブローカー・キャッシュバック計算機',
      multiCalcSub: 'ブローカーと口座タイプを選び、月間取引量をスライドして還元額を試算できます。',
      selectBrokerLabel: 'ブローカーを選択',
      selectAccountLabel: '口座タイプ',
      lotsLabel: '月間取引量',
      monthlyOutLabel: '月間キャッシュバック試算（$3/ロット例）',
      yearlyOutLabel: '年間キャッシュバック試算',
      rateStatusLabel: '公式レート状況',
      viewBrokerBtn: 'ブローカー詳細表を開く',
      appDescription: 'Exness・XM・Tickmill・HFM対応の無料海外FXキャッシュバック計算機および取引コスト比較ツール。',
    },
    support: {
      seoTitle: '海外FXサポート・ワンクリックIB移管センター｜RebateLab',
      metaDescription: 'Exness・XM・Tickmill・HFMの既存口座向けワンクリック英語IB移管メールテンプレート、総合FAQ、およびRebateLab公式サポート窓口をまとめています。',
      h1: 'サポート＆ワンクリックIB移管センター',
      directAnswer: '既存のExness・XM・Tickmill・HFM口座をRebateLabへ紐付けたい場合は、下のワンクリック英語テンプレートをご利用ください。英語での申請は各社IB部署で最速処理されます。総合FAQや直接サポート窓口もこちらから確認できます。',
      transferHubTitle: '既存口座向けワンクリックIB移管ハブ（5社対応）',
      transferHubSub: 'ブローカーを選ぶと公式サポート宛先と英語申請テンプレートをワンクリックでコピーできます。',
      channelsTitle: '公式サポート窓口',
      channels: [
        { label: 'メールサポート', value: 'support@rebatelab.org', note: '一般的なお問い合わせ・IB紐付け確認' },
        { label: '対応時間', value: 'Mon–Sat, 09:00–21:00 UTC', note: '12時間以内に返信' },
      ],
      faqTitle: 'キャッシュバック総合FAQ',
      faqs: getHomeFaq('ja').faqs.slice(0, 4),
    },
  },
  zh: {
    howItWorks: {
      seoTitle: '外汇返佣如何运作｜IB 佣金分成与零加点机制｜RebateLab',
      metaDescription: '了解 RebateLab 外汇返佣的底层机制：IB 佣金分成原理、0% 点差加点保障、3 步绑定流程、监管主体核验标准以及透明的风险提示声明。',
      h1: '外汇返佣如何运作？',
      directAnswer: '外汇返佣会将 Exness、XM、Tickmill 与 HFM 按每笔合规平仓向 RebateLab 支付的介绍经纪人（IB）佣金的一部分透明返还给您。您的点差、Raw 账户佣金与服务器执行速度与官网直开账户 100% 一致，全程零隐藏加点且监管资格透明。',
      mechanicsHeading: 'IB 佣金分成与 0% 点差加点保障',
      mechanicsCards: [
        { title: '1. 保持原始交易体验', desc: '在 MT4、MT5 或官方 App 中以与直客完全相同的点差、佣金和杠杆正常交易。' },
        { title: '2. 经纪商分成 IB 佣金', desc: '经纪商将您交易成本的一部分作为合作伙伴佣金结算给 RebateLab。' },
        { title: '3. RebateLab 返现给交易者', desc: 'RebateLab 将该笔 IB 佣金的透明比例按手返还给您，无论订单盈亏均计入合规返佣。' },
      ],
      verifyHeading: '数据核验方法与合规资格检查',
      verifyPoints: [
        '监管主体映射：每页清晰列明符合返佣资格的国际监管牌照（FSA、FSCA、FSC）与受限地区。',
        '透明净返佣标准：所有公开数值均为客户实际净返佣（USD/手或点差比例），零点差加点且结算规则明确。',
        '独立 IB 身份：RebateLab 从不托管客户交易资金，您的资金始终安全存放在受监管经纪商账户中。',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: '对比 5 大核心经纪商',
    },
    tools: {
      seoTitle: '多经纪商外汇返佣计算器与净交易成本对比分析工具｜RebateLab',
      metaDescription: '免费使用 RebateLab 多经纪商外汇返佣计算器以及有返佣 vs. 无返佣成本对比模拟器，全面覆盖 Exness、XM、Tickmill 与 HFM 各类账户。',
      h1: '外汇返佣计算器与成本对比工具',
      directAnswer: '使用 RebateLab 交互式工具快速测算 Exness、XM、Tickmill 与 HFM 各类账户的月度与年度返佣收益，并直观对比原始点差成本与返佣后的净交易成本。所有计算均在浏览器本地实时运行，直接基于 5 大核心经纪商的公开净返佣标准测算。',
      multiCalcTitle: '多经纪商外汇返佣计算器',
      multiCalcSub: '选择经纪商与账户类型，拖动月交易手数即可实时查看示例返佣收益。',
      selectBrokerLabel: '选择经纪商',
      selectAccountLabel: '账户类型',
      lotsLabel: '每月交易手数',
      monthlyOutLabel: '预计月返佣（$3/手示例）',
      yearlyOutLabel: '预计年返佣',
      rateStatusLabel: '官方费率状态',
      viewBrokerBtn: '打开该经纪商完整费率表',
      appDescription: '面向 Exness、XM、Tickmill 与 HFM 交易者的免费外汇返佣计算器与净交易成本对比工具。',
    },
    support: {
      seoTitle: '外汇返佣支持中心与老账户一键转 IB 邮件模板｜RebateLab',
      metaDescription: '获取 Exness、XM、Tickmill 与 HFM 老账户一键复制英文转 IB 邮件模板、外汇返佣综合常见问题解答以及 RebateLab 官方支持渠道。',
      h1: '支持中心与一键转 IB 邮件中心',
      directAnswer: '需要将现有的 Exness、XM、Tickmill 或 HFM 老账户换挂至 RebateLab 名下？使用下方一键复制标准英文转 IB 邮件模板可让经纪商 IB 部门最快审核，同时可查阅返佣综合常见问题或通过官方渠道联系我们。',
      transferHubTitle: '老账户一键转 IB 邮件模板中心（5 家经纪商）',
      transferHubSub: '选择您的经纪商以查看官方客服邮箱，并一键复制标准英文转代理申请模板。',
      channelsTitle: '官方支持渠道',
      channels: [
        { label: '邮箱支持', value: 'support@rebatelab.org', note: '常规咨询与 IB 绑定确认' },
        { label: '服务时间', value: 'Mon–Sat, 09:00–21:00 UTC', note: '12 小时内回复' },
      ],
      faqTitle: '外汇返佣综合常见问题',
      faqs: getHomeFaq('zh').faqs.slice(0, 4),
    },
  },
  ko: {
    howItWorks: {
      seoTitle: '외환 리베이트 작동 방식｜IB 수익 공유｜RebateLab',
      metaDescription: 'RebateLab 외환 리베이트 작동 원리를 확인하세요: IB 커미션 공유 메커니즘, 스프레드 마크업 0% 보장, 3단계 연동 절차, 규제 법인 검증 및 위험 고지.',
      h1: '외환 리베이트는 어떻게 작동하나요?',
      directAnswer: '외환 리베이트는 Exness, XM, Tickmill, HFM이 적격 청산 거래마다 RebateLab에 지급하는 IB 커미션의 일부를 트레이더에게 투명하게 환급하는 구조입니다. 스프레드, Raw 수수료, 체결 속도는 직접 개설 계좌와 100% 동일하며 숨겨진 마크업이 없습니다.',
      mechanicsHeading: 'IB 수익 공유 및 스프레드 마크업 0% 원칙',
      mechanicsCards: [
        { title: '1. 평소와 동일하게 거래', desc: 'MT4, MT5 또는 브로커 앱에서 직접 계좌와 100% 동일한 스프레드와 레버리지로 거래합니다.' },
        { title: '2. 브로커가 IB 커미션 공유', desc: '브로커는 거래 비용 중 일부를 파트너 커미션으로 RebateLab에 배분합니다.' },
        { title: '3. RebateLab이 캐시백 환급', desc: 'RebateLab은 해당 IB 커미션의 투명한 비중을 수익·손실 여부와 무관하게 적격 랏마다 돌려드립니다.' },
      ],
      verifyHeading: '검증 기준 및 적격성 안내',
      verifyPoints: [
        '규제 법인 매핑: 모든 브로커 페이지에 적격 국제 법인(FSA, FSCA, FSC)과 제외 지역(EEA/UK)을 명시합니다.',
        '투명한 고객 순 리베이트: 모든 공개 수치는 스프레드 마크업 0% 기준 고객 실수령액(USD/랏 또는 스프레드 %)입니다.',
        '독립 IB 파트너: RebateLab은 고객 거래 자금을 보관하지 않으며 자금은 규제 브로커 계좌에 안전하게 유지됩니다.',
      ],
      howToSteps: EN_PAGES.howItWorks.howToSteps,
      ctaLabel: '5개 핵심 브로커 비교',
    },
    tools: {
      seoTitle: '외환 리베이트 계산기 및 거래 비용 도구｜RebateLab',
      metaDescription: 'Exness, XM, Tickmill, HFM 계좌 유형별 월간·연간 외환 캐시백 계산기와 리베이트 적용 전후 실질 비용 비교 시뮬레이터를 무료로 이용해 보세요.',
      h1: '외환 리베이트 계산기 및 비용 비교 도구',
      directAnswer: 'RebateLab 대화형 도구로 Exness, XM, Tickmill, HFM 계좌 유형별 월간·연간 예상 캐시백을 계산하고 기본 스프레드 비용 대비 리베이트 적용 후 순 비용을 비교하세요. 모든 계산은 브라우저에서 즉시 실행되며 5개 핵심 브로커의 공개 순 리베이트 요율 기준으로 즉시 계산됩니다.',
      multiCalcTitle: '멀티 브로커 캐시백 계산기',
      multiCalcSub: '브로커와 계좌 유형을 선택하고 월간 거래량을 조절해 예상 환급액을 시뮬레이션하세요.',
      selectBrokerLabel: '브로커 선택',
      selectAccountLabel: '계좌 유형',
      lotsLabel: '월간 거래량',
      monthlyOutLabel: '예상 월간 캐시백 ($3/랏 예시)',
      yearlyOutLabel: '예상 연간 캐시백',
      rateStatusLabel: '공식 요율 상태',
      viewBrokerBtn: '브로커 전체 요율표 열기',
      appDescription: 'Exness, XM, Tickmill, HFM 트레이더를 위한 무료 외환 리베이트 계산기 및 순 거래 비용 비교 도구.',
    },
    support: {
      seoTitle: '지원 센터 및 원클릭 IB 이전 허브｜RebateLab',
      metaDescription: 'Exness, XM, Tickmill, HFM 기존 계좌용 원클릭 영문 IB 이전 이메일 템플릿, 통합 리베이트 FAQ 및 RebateLab 공식 지원 채널을 확인하세요.',
      h1: '지원 센터 & 원클릭 IB 이전 허브',
      directAnswer: '기존 Exness, XM, Tickmill 또는 HFM 계좌를 RebateLab 산하로 이전하고 싶으신가요? 브로커 IB 부서의 가장 빠른 승인을 위해 아래 원클릭 영문 이메일 템플릿을 복사하거나 통합 FAQ와 공식 지원 채널을 이용해 보세요.',
      transferHubTitle: '기존 계좌 원클릭 IB 이전 템플릿 허브 (5개 브로커)',
      transferHubSub: '아래에서 브로커를 선택하면 공식 지원 이메일 주소와 영문 이전 신청 템플릿을 원클릭으로 복사할 수 있습니다.',
      channelsTitle: '공식 지원 채널',
      channels: [
        { label: '이메일 지원', value: 'support@rebatelab.org', note: '일반 문의 및 IB 연동 확인' },
        { label: '운영 시간', value: 'Mon–Sat, 09:00–21:00 UTC', note: '12시간 이내 답변' },
      ],
      faqTitle: '통합 외환 리베이트 자주 묻는 질문',
      faqs: getHomeFaq('ko').faqs.slice(0, 4),
    },
  },
};

export function getPageContent(locale: Locale): LocalizedPages {
  if (locale === 'en') return EN_PAGES;
  return EXTRA_PAGES[locale] ?? EN_PAGES;
}
