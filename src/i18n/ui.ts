import type { Locale } from '../data/schema';

export interface UiCopy {
  siteTitleSuffix: string;
  homeTitle: string;
  homeDesc: string;
  homeH1: string;
  homeSub: string;
  homeBadge: string;
  // Comparison table
  compareSectionTitle: string;
  compareSectionLink: string;
  colBroker: string;
  colXauRebate: string;
  colMaxRebate: string;
  colSpreadCommitment: string;
  colPayout: string;
  colCode: string;
  colAction: string;
  upToPrefix: string;
  perLotUnit: string;
  viewDetailsBtn: string;
  openAccountBtn: string;
  copyLabel: string;
  copiedLabel: string;
  // No Markup Block
  noMarkupTitle: string;
  noMarkupSubtitle: string;
  noMarkupColFeature: string;
  noMarkupColClean: string;
  noMarkupColTrap: string;
  noMarkupRows: { feature: string; clean: string; trap: string }[];
  noMarkupTakeaway: string;
  // Home 3 Steps 2-Tab
  stepsSectionTitle: string;
  tabNewTrader: string;
  tabExistingTrader: string;
  newSteps: { title: string; desc: string }[];
  existingSteps: { title: string; desc: string }[];
  ibTransferCta: string;
  // Home Guides Preview
  guidesSectionTitle: string;
  guidesAllLink: string;
  readArticleBtn: string;
  // Sidebar Widgets
  sidebarCalcTitle: string;
  sidebarCalcSub: string;
  sidebarVolumeLabel: string;
  sidebarLotsUnit: string;
  sidebarMonthlyLabel: string;
  sidebarYearlyLabel: string;
  sidebarNetCostLabel: string;
  sidebarPartnerCodeLabel: string;
  sidebarCheckBoxTitle: string;
  sidebarCheckBoxDesc: string;
  sidebarCheckBtn: string;
  sidebarContactBtn: string;
  sidebarPayoutTitle: string;
  // Broker Page Specifics
  updatedLabel: string;
  officialSiteLabel: string;
  foundedLabel: string;
  regulatorsLabel: string;
  minDepositLabel: string;
  leverageLabel: string;
  platformsLabel: string;
  existingQuickJump: string;
  ratesSectionTitle: string;
  ratesSectionNote: string;
  colAccountTier: string;
  colSpread: string;
  colCommission: string;
  colRebate: string;
  colNotes: string;
  setupSectionTitle: string;
  setupTabNew: string;
  setupTabExisting: string;
  incognitoTip: string;
  emailLangNote: string;
  sendToLabel: string;
  subjectLabel: string;
  copyEmailBtn: string;
  calcSectionTitlePrefix: string;
  calcAccountLabel: string;
  calcRateLabel: string;
  calcStdCostLabel: string;
  calcNetCostLabel: string;
  calcSavedPrefix: string;
  calcNotEligible: string;
  conditionsSectionTitle: string;
  payoutScheduleLabel: string;
  payoutWalletLabel: string;
  minWithdrawLabel: string;
  feeLabel: string;
  eligibleColTitle: string;
  excludedColTitle: string;
  entitiesLabel: string;
  restrictedLabel: string;
  faqSectionTitle: string;
  tocTitle: string;
  tocRates: string;
  tocSetup: string;
  tocCalc: string;
  tocConditions: string;
  tocFaq: string;
  otherBrokersTitle: string;
  sidebarOfficialLabel: string;
  sidebarXauHeading: string;
  sidebarMaxHeading: string;
  sidebarAutoPayoutHeading: string;
  sidebarWalletHeading: string;
  sidebarOpenCta: string;
  sidebarExistingCta: string;
  sidebarDisclosureShort: string;
  mobileRegisterCta: string;
  // EEAT & Footer
  eeatTitle: string;
  compiledBy: string;
  verifiedBy: string;
  disclosureLabel: string;
  footerUpdated: string;
  footerIndependentNote: string;
}

export const UI: Record<Locale, UiCopy> = {
  vi: {
    siteTitleSuffix: 'RebateLab',
    homeTitle: 'Hoàn Phí Forex Tự Động 2026: Exness, XM, HFM — Spread Gốc 0% Markup',
    homeDesc: 'So sánh mức hoàn phí Forex (Backcom) minh bạch cho Exness ($3.60/lot Vàng), XM ($5.85/lot) và HFM ($5.85/lot 0% Markup). Trả tự động hằng ngày, máy tính hoàn phí & chuyển IB.',
    homeH1: 'Hoàn Phí Giao Dịch Forex Tự Động — Spread Gốc 100% (0% Markup)',
    homeSub: 'Cổng dữ liệu chi phí ròng và hoàn phí (Backcom) minh bạch cho 3 sàn Exness, XM và HFM. Tiền hoàn tự động hằng ngày từ hệ thống sàn, cam kết không cộng giãn spread.',
    homeBadge: 'Spread gốc 0% Markup · Trả tự động hằng ngày',
    compareSectionTitle: 'Bảng Đối Chiếu Hoàn Phí 3 Sàn Cốt Lõi (XAU/USD & Tối Đa)',
    compareSectionLink: 'Xem bảng so sánh chi tiết →',
    colBroker: 'Sàn',
    colXauRebate: 'Hoàn Vàng (XAU)',
    colMaxRebate: 'Mức tối đa (Up to)',
    colSpreadCommitment: 'Cam kết Spread & Trả tiền',
    colPayout: 'Nhận tiền tự động',
    colCode: 'Mã đối tác',
    colAction: 'Chi tiết',
    upToPrefix: 'Tới ',
    perLotUnit: '/lot',
    viewDetailsBtn: 'Xem bảng phí',
    openAccountBtn: 'Mở TK',
    copyLabel: 'Chép',
    copiedLabel: 'Đã chép',
    noMarkupTitle: 'Tại Sao RebateLab Cam Kết 0% Markup — Không Dùng Link Giãn Spread (SP43)?',
    noMarkupSubtitle: 'Đừng chỉ nhìn con số hoàn phí quảng cáo "$18–$20/lot". Hãy tính Chi phí ròng (Spread + Commission − Hoàn phí) thực tế sau mỗi lệnh Vàng XAU/USD.',
    noMarkupColFeature: 'Tiêu chí chi phí thực tế',
    noMarkupColClean: 'Link Sạch 0% Markup (RebateLab)',
    noMarkupColTrap: 'Link Markup Giãn Spread (vd. SP43)',
    noMarkupRows: [
      {
        feature: 'Spread lúc vào lệnh (XAU/USD)',
        clean: 'Giữ nguyên 100% spread gốc của sàn',
        trap: 'Bị cộng thêm phí ẩn vào spread ngay khi mở lệnh',
      },
      {
        feature: 'Chi phí cắt lỗ / khớp SL-TP',
        clean: 'Khớp đúng giá thị trường chuẩn của sàn',
        trap: 'Dễ bị quét SL sớm hơn do chênh lệch Bid/Ask rộng hơn',
      },
      {
        feature: 'Minh bạch trên HFM / Exness / XM',
        clean: '1 mã đối tác duy nhất, không cài Campaign ID giãn phí',
        trap: 'Tách 2 link; thường đặt mặc định link giãn spread để treo mức hoàn ảo',
      },
      {
        feature: 'Tiền hoàn nhận về',
        clean: 'Tiết kiệm ròng thật trên chi phí tiêu chuẩn ($3.60 – $5.85/lot XAU)',
        trap: 'Trả trước thêm tiền spread rồi mới nhận lại một phần',
      },
    ],
    noMarkupTakeaway: 'Toàn bộ đường dẫn đối tác trên RebateLab (Exness i5fxfd7atc · XM CHY2C · HFM 30611541) đều là link trực tiếp 0% Markup — đảm bảo spread của bạn hoàn toàn giống tài khoản mở trực tiếp.',
    stepsSectionTitle: 'Quy Trình Kích Hoạt Hoàn Phí Trong 3 Bước',
    tabNewTrader: 'Chưa có tài khoản sàn',
    tabExistingTrader: 'Đã có tài khoản (Chuyển IB)',
    newSteps: [
      { title: '01. Mở link sạch & Copy mã IB', desc: 'Mở cửa sổ ẩn danh để tránh cookie cũ, đăng ký qua link đối tác 0% Markup hoặc nhập mã đối tác tương ứng.' },
      { title: '02. Xác minh KYC & Mở TK Live', desc: 'Hoàn tất xác minh danh tính trong cổng khách hàng của sàn (Exness/XM/HFM) và tạo tài khoản giao dịch.' },
      { title: '03. Xác nhận ID & Nhận tiền hằng ngày', desc: 'Gửi số tài khoản MT4/MT5 vào form kiểm tra ID để xác nhận. Tiền hoàn tự động trả mỗi ngày với mức tối thiểu $0.' },
    ],
    existingSteps: [
      { title: '01. Chọn đúng cơ chế đổi IB của sàn', desc: 'Exness: gửi Partner Change · XM: mở thêm tài khoản nhập CHY2C · HFM: cập nhật Partner ID 30611541 cho Ví myHF.' },
      { title: '02. Mở TK MT4/MT5 mới & Chuyển tiền nội bộ', desc: 'Sau khi sàn duyệt, mở tài khoản giao dịch con mới trong cùng hồ sơ và chuyển vốn nội bộ (không ảnh hưởng lệnh đang mở).' },
      { title: '03. Gửi ID đối soát 1 lần', desc: 'Điền số tài khoản mới vào form kiểm tra ID (hoặc gửi support@rebatelab.org) để xác nhận hoàn phí tự động hoạt động.' },
    ],
    ibTransferCta: 'Xem trung tâm hướng dẫn chuyển IB 3 sàn →',
    guidesSectionTitle: 'Phân Tích Chi Phí Ròng & Hướng Dẫn Thực Chiến',
    guidesAllLink: 'Xem tất cả bài viết →',
    readArticleBtn: 'Đọc phân tích',
    sidebarCalcTitle: 'Máy Tính Hoàn Phí Nhanh (3 Sàn)',
    sidebarCalcSub: 'Tính theo mức hoàn Vàng XAU/USD thực nhận',
    sidebarVolumeLabel: 'Khối lượng XAU / tháng',
    sidebarLotsUnit: 'lot / tháng',
    sidebarMonthlyLabel: 'Hoàn ước tính / tháng',
    sidebarYearlyLabel: 'Ước tính / năm',
    sidebarNetCostLabel: 'Chi phí ròng ước tính',
    sidebarPartnerCodeLabel: 'Mã đối tác (Copy 1 chạm)',
    sidebarCheckBoxTitle: 'Đã Có Tài Khoản Exness / XM / HFM?',
    sidebarCheckBoxDesc: 'Chuyển sang nhận hoàn phí không mất lịch sử giao dịch hoặc gửi số MT4/MT5 để kiểm tra đã gắn đúng mã IB hay chưa.',
    sidebarCheckBtn: 'Hướng dẫn chuyển IB',
    sidebarContactBtn: 'Kiểm tra ID qua Email / Form',
    sidebarPayoutTitle: 'Lịch Trả Tự Động Hằng Ngày',
    updatedLabel: 'Cập nhật',
    officialSiteLabel: 'Trang chủ sàn',
    foundedLabel: 'Thành lập',
    regulatorsLabel: 'Giấy phép',
    minDepositLabel: 'Nạp tối thiểu',
    leverageLabel: 'Đòn bẩy tối đa',
    platformsLabel: 'Nền tảng',
    existingQuickJump: 'Đã có tài khoản? Xem cách đổi mã IB →',
    ratesSectionTitle: 'Bảng Mức Hoàn Phí & Các Loại Tài Khoản (0% Markup)',
    ratesSectionNote: 'Số liệu hoàn phí ròng thực nhận theo biểu phí đối tác chính thức, giữ nguyên 100% spread gốc của sàn.',
    colAccountTier: 'Loại tài khoản',
    colSpread: 'Spread gốc',
    colCommission: 'Phí Commission',
    colRebate: 'Mức hoàn tham chiếu',
    colNotes: 'Ghi chú chi phí ròng',
    setupSectionTitle: 'Hướng Dẫn Kích Hoạt Hoàn Phí & Kiểm Tra ID',
    setupTabNew: 'Mở tài khoản mới (3 bước)',
    setupTabExisting: 'Đã có tài khoản (Chuyển IB)',
    incognitoTip: 'Mẹo tránh rớt mã IB: Luôn mở đường dẫn đăng ký trong cửa sổ Ẩn danh (Incognito / Private) và kiểm tra mã đối tác trước khi nạp tiền.',
    emailLangNote: 'Mẫu email giữ nguyên tiếng Anh chuẩn để bộ phận IB Desk quốc tế của sàn duyệt nhanh nhất:',
    sendToLabel: 'Gửi tới:',
    subjectLabel: 'Tiêu đề:',
    copyEmailBtn: 'Sao chép mẫu Email',
    calcSectionTitlePrefix: 'Máy Tính Hoàn Phí & Chi Phí Ròng ',
    calcAccountLabel: 'Chọn loại tài khoản',
    calcRateLabel: 'Mức hoàn XAU/USD áp dụng',
    calcStdCostLabel: 'Chi phí tiêu chuẩn ước tính / tháng',
    calcNetCostLabel: 'Chi phí ròng sau hoàn / tháng',
    calcSavedPrefix: 'Tiết kiệm',
    calcNotEligible: 'Không áp dụng hoàn phí',
    conditionsSectionTitle: 'Điều Kiện Áp Dụng & Các Lệnh Không Được Hoàn',
    payoutScheduleLabel: 'Chu kỳ & Giờ trả',
    payoutWalletLabel: 'Kênh nhận tiền',
    minWithdrawLabel: 'Rút tối thiểu',
    feeLabel: 'Phí rút hoàn',
    eligibleColTitle: 'Điều kiện đủ để nhận hoàn',
    excludedColTitle: 'Các trường hợp KHÔNG hoàn phí',
    entitiesLabel: 'Pháp nhân quốc tế đủ điều kiện',
    restrictedLabel: 'Khu vực bị hạn chế quy định',
    faqSectionTitle: 'Câu Hỏi Thường Gặp (FAQ)',
    tocTitle: 'Mục lục nhanh',
    tocRates: 'Bảng hoàn phí & Tài khoản',
    tocSetup: 'Hướng dẫn Mới / Chuyển IB',
    tocCalc: 'Máy tính hoàn phí',
    tocConditions: 'Điều kiện & Lệnh loại trừ',
    tocFaq: 'Câu hỏi thường gặp (FAQ)',
    otherBrokersTitle: 'So Sánh Nhanh 2 Sàn Còn Lại',
    sidebarOfficialLabel: 'HOÀN PHÍ CHÍNH THỨC · 0% MARKUP',
    sidebarXauHeading: 'Hoàn Vàng (XAU/USD)',
    sidebarMaxHeading: 'Mức hoàn tối đa',
    sidebarAutoPayoutHeading: 'Trả tự động',
    sidebarWalletHeading: 'Nhận vào',
    sidebarOpenCta: 'Mở Tài Khoản Nhận Hoàn Phí →',
    sidebarExistingCta: 'Đã Có Tài Khoản? Đổi Mã IB',
    sidebarDisclosureShort: 'Đối tác IB độc lập · Sàn trả tiền hoàn thẳng cho bạn, RebateLab không giữ tiền nạp.',
    mobileRegisterCta: 'Đăng Ký →',
    eeatTitle: 'Kiểm Chứng Dữ Liệu & Công Bố Độc Lập',
    compiledBy: 'Tổng hợp dữ liệu',
    verifiedBy: 'Kiểm chứng đối soát',
    disclosureLabel: 'Công bố đối tác:',
    footerUpdated: 'Dữ liệu bảng phí cập nhật: 12/2026',
    footerIndependentNote: 'Cổng thông tin so sánh & hoàn phí Forex độc lập toàn cầu.',
  },
  en: {
    siteTitleSuffix: 'RebateLab',
    homeTitle: 'Automated Forex Rebates 2026: Exness, XM, HFM — 0% Spread Markup',
    homeDesc: 'Transparent forex cashback comparison for Exness ($3.60/lot Gold), XM ($5.85/lot), and HFM ($5.85/lot guaranteed 0% Markup). Daily automated payouts, rebate calculator & IB transfer guides.',
    homeH1: 'Automated Forex Trading Rebates — 100% Original Spreads (0% Markup)',
    homeSub: 'Independent execution-cost and cashback data portal covering Exness, XM, and HFM. Automated daily payouts straight from your broker with zero spread markup.',
    homeBadge: '0% Spread Markup · Automated Daily Broker Payouts',
    compareSectionTitle: '3 Core Brokers Side-by-Side (XAU/USD & Max Rebate)',
    compareSectionLink: 'Open full comparison table →',
    colBroker: 'Broker',
    colXauRebate: 'Gold (XAU/USD)',
    colMaxRebate: 'Max Rate (Up to)',
    colSpreadCommitment: 'Spread & Payout Guarantee',
    colPayout: 'Auto Payout',
    colCode: 'Partner Code',
    colAction: 'Details',
    upToPrefix: 'Up to ',
    perLotUnit: '/lot',
    viewDetailsBtn: 'Rate Sheet',
    openAccountBtn: 'Open',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    noMarkupTitle: 'Why RebateLab Guarantees 0% Markup — Avoiding Spread-Markup Links (SP43)',
    noMarkupSubtitle: 'Look beyond inflated "$18–$20/lot" rebate headlines. Measure true Net Cost (Spread + Commission minus Cashback) on every XAU/USD trade.',
    noMarkupColFeature: 'Execution Cost Factor',
    noMarkupColClean: 'Clean 0% Markup Link (RebateLab)',
    noMarkupColTrap: 'Spread-Markup Campaign Link (e.g. SP43)',
    noMarkupRows: [
      {
        feature: 'Entry Spread (XAU/USD)',
        clean: '100% identical to direct broker spreads',
        trap: 'Extra hidden spread added onto every order at entry',
      },
      {
        feature: 'Stop-Loss / Execution Accuracy',
        clean: 'Unchanged market Bid/Ask feed from broker',
        trap: 'Wider Bid/Ask increases premature SL triggers',
      },
      {
        feature: 'Link Transparency (HFM / Exness / XM)',
        clean: 'Single verified partner ID, zero markup campaign code',
        trap: 'Often defaults to markup campaign to inflate headline rebate',
      },
      {
        feature: 'Net Cashback Benefit',
        clean: 'True net savings off standard costs ($3.60 – $5.85/lot Gold)',
        trap: 'You overpay spread upfront just to get part of it back',
      },
    ],
    noMarkupTakeaway: 'Every partner link on RebateLab (Exness i5fxfd7atc · XM CHY2C · HFM 30611541) uses strictly 0% Markup attribution — keeping your spreads identical to opening directly.',
    stepsSectionTitle: 'Activate Automated Cashback in 3 Steps',
    tabNewTrader: 'New Broker Account',
    tabExistingTrader: 'Existing Account (IB Transfer)',
    newSteps: [
      { title: '01. Open Clean Link & Copy IB Code', desc: 'Use a private/incognito window to avoid stale cookies, register via our 0% Markup link, and keep the partner code handy.' },
      { title: '02. Complete KYC & Open Live Account', desc: 'Verify identity inside your chosen broker portal (Exness, XM, or HFM) under an eligible international entity.' },
      { title: '03. Verify Account ID & Earn Daily', desc: 'Submit your MT4/MT5 account ID in our verification form. Broker Auto-Rebate pays automatically every day ($0 minimum).' },
    ],
    existingSteps: [
      { title: '01. Follow Broker-Specific IB Flow', desc: 'Exness: Partner Change request · XM: Additional Account with CHY2C · HFM: Set myHF Wallet Partner ID 30611541.' },
      { title: '02. Open Fresh Sub-Account & Transfer Internally', desc: 'Once approved, create a new MT4/MT5 account inside the same portal and move funds internally without closing existing positions.' },
      { title: '03. Submit ID Once for Confirmation', desc: 'Send your new MT4/MT5 ID via our form (or support@rebatelab.org) to confirm automated daily rebate tracking.' },
    ],
    ibTransferCta: 'Open 3-Broker IB Transfer Center →',
    guidesSectionTitle: 'Execution Cost Analysis & Practical Trader Guides',
    guidesAllLink: 'Browse all guides →',
    readArticleBtn: 'Read analysis',
    sidebarCalcTitle: 'Quick Rebate Estimator (3 Brokers)',
    sidebarCalcSub: 'Calculated from verified XAU/USD net rates',
    sidebarVolumeLabel: 'Monthly XAU Volume',
    sidebarLotsUnit: 'lots / mo',
    sidebarMonthlyLabel: 'Est. Monthly Rebate',
    sidebarYearlyLabel: 'Est. Annual',
    sidebarNetCostLabel: 'Est. Net Spread Cost',
    sidebarPartnerCodeLabel: 'Partner Code (1-Tap Copy)',
    sidebarCheckBoxTitle: 'Already Have an Exness, XM, or HFM Account?',
    sidebarCheckBoxDesc: 'Move to automated rebates without losing your profile, or verify whether your MT4/MT5 account ID is linked properly.',
    sidebarCheckBtn: 'IB Transfer Guide',
    sidebarContactBtn: 'Verify ID via Email / Form',
    sidebarPayoutTitle: 'Automated Daily Payout Schedule',
    updatedLabel: 'Updated',
    officialSiteLabel: 'Official Site',
    foundedLabel: 'Founded',
    regulatorsLabel: 'Regulators',
    minDepositLabel: 'Min Deposit',
    leverageLabel: 'Max Leverage',
    platformsLabel: 'Platforms',
    existingQuickJump: 'Already have an account? See IB transfer steps →',
    ratesSectionTitle: 'Rebate Schedule & Account Tiers (0% Markup)',
    ratesSectionNote: 'Verified net client rebate figures published on 100% original broker spreads with zero markup.',
    colAccountTier: 'Account Type',
    colSpread: 'Base Spread',
    colCommission: 'Commission',
    colRebate: 'Reference Rebate',
    colNotes: 'Net Cost Notes',
    setupSectionTitle: 'Activation Steps & Account ID Verification',
    setupTabNew: 'New Account (3 Steps)',
    setupTabExisting: 'Existing Account (IB Transfer)',
    incognitoTip: 'Cookie tip: Always open the partner registration link in a Private/Incognito window and confirm the partner code before funding.',
    emailLangNote: 'Keep the transfer template in standard English for fastest processing by the broker IB Desk:',
    sendToLabel: 'Send To:',
    subjectLabel: 'Subject:',
    copyEmailBtn: 'Copy Email Template',
    calcSectionTitlePrefix: 'Rebate & Net Cost Calculator — ',
    calcAccountLabel: 'Select Account Type',
    calcRateLabel: 'Applied XAU/USD Rate',
    calcStdCostLabel: 'Est. Standard Cost / mo',
    calcNetCostLabel: 'Est. Net Cost After Rebate / mo',
    calcSavedPrefix: 'Saved',
    calcNotEligible: 'Not eligible for rebates',
    conditionsSectionTitle: 'Eligibility Conditions & Excluded Trades',
    payoutScheduleLabel: 'Payout Cycle & Time',
    payoutWalletLabel: 'Credited To',
    minWithdrawLabel: 'Min Payout',
    feeLabel: 'Payout Fee',
    eligibleColTitle: 'Qualifying Trade Criteria',
    excludedColTitle: 'Excluded / Non-Eligible Cases',
    entitiesLabel: 'Eligible International Entities',
    restrictedLabel: 'Restricted Retail Jurisdictions',
    faqSectionTitle: 'Frequently Asked Questions',
    tocTitle: 'On This Page',
    tocRates: 'Rebate Schedule & Tiers',
    tocSetup: 'New Account & IB Transfer',
    tocCalc: 'Rebate Calculator',
    tocConditions: 'Conditions & Exclusions',
    tocFaq: 'Frequently Asked Questions',
    otherBrokersTitle: 'Compare the Other 2 Brokers',
    sidebarOfficialLabel: 'VERIFIED REBATE · 0% MARKUP',
    sidebarXauHeading: 'Gold (XAU/USD)',
    sidebarMaxHeading: 'Maximum Rate',
    sidebarAutoPayoutHeading: 'Auto Payout',
    sidebarWalletHeading: 'Paid To',
    sidebarOpenCta: 'Open Account & Activate Rebates →',
    sidebarExistingCta: 'Existing Account? Transfer IB',
    sidebarDisclosureShort: 'Independent IB portal · Brokers credit cashback directly to you; RebateLab never holds deposits.',
    mobileRegisterCta: 'Open Account →',
    eeatTitle: 'Data Verification & Independent Disclosure',
    compiledBy: 'Data Compiled By',
    verifiedBy: 'Verified By',
    disclosureLabel: 'Partner Disclosure:',
    footerUpdated: 'Rebate schedules verified: 12/2026',
    footerIndependentNote: 'Independent global forex cashback & execution-cost transparency portal.',
  },
};
