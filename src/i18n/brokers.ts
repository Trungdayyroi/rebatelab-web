import type { BrokerData } from '../data/schema';
import type { Locale } from './config';
import { brokers as enBrokers } from '../data/brokers';
import { VANTAGE_OVERRIDES } from './vantage_i18n';
import { buildLocalizedBrokerDetails } from './brokers_localized_gen';

type BrokerLocalizedOverride = Partial<
  Pick<
    BrokerData,
    | 'seoTitle'
    | 'metaDescription'
    | 'h1'
    | 'directAnswer'
    | 'overview'
    | 'rebateUnitNote'
    | 'exclusions'
    | 'newAccountSteps'
    | 'faqs'
  > & {
    existingAccountFlow?: Partial<
      Pick<BrokerData['existingAccountFlow'], 'supported' | 'channel' | 'steps' | 'fallbackNote'>
    >;
  }
>;

const OVERRIDES: Record<Exclude<Locale, 'en'>, Record<string, BrokerLocalizedOverride>> = {
  vi: {
    'exness-rebates': {
      seoTitle: 'Hoàn Phí Exness (Backcom) | Tới 18% Spread & $1.35 XAU',
      metaDescription: 'Nhận hoàn phí ròng Exness: 18% spread (Standard/Cent), 15.3% spread (Pro), $0.39/lot EURUSD và $1.35/lot XAUUSD (Raw/Zero) qua mã IB i5fxfd7atc.',
      h1: 'Hoàn Phí Exness (Backcom)',
      directAnswer: 'Hoàn phí ròng Exness chi trả 18% spread trên tài khoản Standard/Cent, 15.3% spread trên Pro, và $0.39/lot EURUSD hoặc $1.35/lot XAUUSD trên Raw Spread và Zero với cam kết 0% tăng spread. Đăng ký qua mã IB i5fxfd7atc hoặc chuyển đối tác cho tài khoản cũ; lịch chi trả và mức rút tối thiểu hiện là xác nhận theo hợp đồng sàn.',
      overview: 'Exness là sàn CFD đa tài sản hoạt động từ năm 2008 trên MT4, MT5 và Exness Trade App. Khi liên kết Khu vực cá nhân Exness hợp lệ dưới mã đối tác i5fxfd7atc, trader nhận hoàn phí ròng đều đặn theo khối lượng giao dịch trong khi spread, đòn bẩy và tốc độ khớp lệnh giữ nguyên bản.',
      rebateUnitNote: 'Mọi con số là Hoàn phí ròng thực nhận (% spread hoặc USD/lot tiêu chuẩn) với 0% tăng spread. Các sản phẩm ngoài EURUSD/XAUUSD trên Raw & Zero thay đổi theo mã giao dịch.',
      exclusions: [
        'Các lệnh sử dụng tín dụng khuyến mãi EXD-Cashback không được tính vào khối lượng hoàn phí IB.',
        'Chỉ các tài khoản thuộc pháp nhân quốc tế hợp lệ (như FSA Seychelles, FSCA Nam Phi, FSC BVI) mới đủ điều kiện; pháp nhân EEA/UK bị loại trừ.',
        'Hành vi tạo khối lượng ảo (churning) hoặc lạm dụng chênh lệch giá có thể bị sàn hủy hoa hồng theo quy định đối tác.',
        'Quy định thời gian giữ lệnh tối thiểu hoặc khoảng cách pip tối thiểu (nếu có): xác nhận theo hợp đồng sàn.',
      ],
      newAccountSteps: [
        'Xóa cookie trình duyệt hoặc mở cửa sổ ẩn danh, sau đó bấm link đăng ký đối tác Exness .',
        'Hoàn tất đăng ký Khu vực cá nhân Exness và xác minh danh tính (KYC) dưới pháp nhân đủ điều kiện.',
        'Mở loại tài khoản live mong muốn (Standard, Standard Cent, Pro, Raw Spread hoặc Zero).',
        'Nhập số tài khoản giao dịch live vào form đăng ký tài khoản ngay bên dưới để hệ thống tự động theo dõi khối lượng.',
      ],
      existingAccountFlow: {
        supported: 'Hỗ trợ qua yêu cầu Chuyển Đối Tác (Partner Change) tùy thuộc phê duyệt của Exness',
        channel: 'Exness Live Chat hoặc Email Hỗ trợ',
        steps: [
          'Đăng nhập Khu vực cá nhân Exness và liên hệ hỗ trợ qua Live Chat hoặc email support@exness.com.',
          'Gửi yêu cầu "Partner Change" sử dụng mẫu email tiếng Anh bên dưới kèm mã IB .',
          'Chờ Exness xác nhận (thường 1–3 ngày làm việc). Sau khi duyệt, mở 1 tài khoản giao dịch mới ngay trong Khu vực cá nhân đó để các lệnh mới được tính backcom.',
          'Gửi số tài khoản giao dịch mới tạo vào form đăng ký tài khoản ngay bên dưới để kích hoạt theo dõi.',
        ],
        fallbackNote: 'Lưu ý: Việc chuyển đối tác do Exness toàn quyền phê duyệt. Nếu Exness từ chối chuyển Khu vực cá nhân cũ, bạn có thể cần đăng ký Khu vực cá nhân mới bằng email khác qua link đối tác  theo đúng quy định của sàn.',
      },
      faqs: [
        { question: 'Tham gia hoàn phí Exness có bị tăng spread hay commission không?', answer: 'Không. Spread, commission, đòn bẩy và khớp lệnh trên Exness giữ nguyên 100% như tài khoản mở trực tiếp. Tiền hoàn phí được trích từ hoa hồng Exness chia sẻ cho đối tác IB.' },
        { question: 'Những loại tài khoản Exness nào được nhận hoàn phí?', answer: 'Các tài khoản Standard, Standard Cent, Pro, Raw Spread và Zero đều đủ điều kiện về mặt cấu trúc nếu thuộc pháp nhân Exness hợp lệ. Standard & Standard Cent hoàn 18% spread, Pro hoàn 15.3% spread, Raw Spread & Zero hoàn $0.39/lot EURUSD và $1.35/lot XAUUSD.' },
        { question: 'Tài khoản Exness đã mở từ trước có đổi mã IB để nhận hoàn phí được không?', answer: 'Có. Bạn có thể yêu cầu Partner Change qua Exness Live Chat hoặc gửi email tới support@exness.com kèm mã IB . Sau khi Exness duyệt, bạn cần mở tài khoản giao dịch mới bên trong Khu vực cá nhân đó.' },
        { question: 'Lịch chi trả hoàn phí Exness và mức rút tối thiểu là bao nhiêu?', answer: 'Exness chi trả tự động hàng ngày (Auto-Rebate) trực tiếp vào tài khoản giao dịch với mức tối thiểu $0 và phí $0.' },
        { question: 'Tại sao một lệnh Exness đã đóng không nhận được hoàn phí?', answer: 'Nguyên nhân thường gặp gồm: lệnh dùng EXD-Cashback, tài khoản thuộc khu vực hạn chế (EEA/UK), giao dịch trên ID tài khoản cũ tạo trước khi đổi IB, hoặc lệnh vi phạm quy định churning.' },
        { question: 'Pháp nhân Exness nào đủ điều kiện nhận hoàn phí?', answer: 'Các tài khoản thuộc pháp nhân quốc tế như FSA (Seychelles), FSCA (Nam Phi) hoặc FSC (BVI)  thường đủ điều kiện, trong khi pháp nhân EEA/CySEC và UK/FCA bị loại trừ.' },
        { question: 'Lệnh thắng và lệnh thua trên Exness có đều được hoàn phí không?', answer: 'Có. Hoàn phí Exness tính theo khối lượng đóng hợp lệ (từ spread hoặc commission phát sinh), không phân biệt lệnh đóng lãi hay lỗ.' },
      ],
    },
    'xm-rebates': {
      seoTitle: 'Hoàn Phí XM (Backcom) | Lên Tới $18.00/Lot Standard',
      metaDescription: 'Nhận hoàn phí ròng XM lên tới $18.00/lot trên tài khoản Standard FX với mã đối tác CHY2C. Kèm máy tính rebate, quy định bonus và hướng dẫn mở tài khoản bổ sung.',
      h1: 'Hoàn Phí XM (Backcom)',
      directAnswer: 'Hoàn phí ròng XM chi trả lên tới $18.00/lot cho khối lượng Forex hợp lệ trên tài khoản Standard với 0% tăng spread, còn Micro và Ultra Low thay đổi theo sản phẩm. Đăng ký với mã đối tác CHY2C hoặc mở Tài khoản bổ sung trong Khu vực Thành viên; lịch chi trả và mức rút tối thiểu hiện là xác nhận theo hợp đồng sàn.',
      overview: 'XM (XM Global) là sàn giao dịch ngoại hối và CFD thành lập năm 2009 hỗ trợ MT4 và MT5. Liên kết qua mã đối tác CHY2C giúp theo dõi khối lượng minh bạch trên các tài khoản Standard, Micro và Ultra Low hợp lệ.',
      rebateUnitNote: 'Mức nổi bật là Hoàn phí ròng thực nhận (lên tới $18.00/lot trên Standard FX) với 0% tăng spread. Các bậc phụ trên Micro và Ultra Low thay đổi theo sản phẩm.',
      exclusions: [
        'Các lệnh đóng nhanh dưới thời gian giữ lệnh tối thiểu của sàn (thường là 5 phút ở chương trình đối tác XM) có thể không được tính hoàn phí.',
        'Các lệnh giao dịch bằng tiền thưởng bonus (không phải tiền nạp thực) thường bị giảm hoặc loại trừ hoàn phí — tỷ lệ cụ thể: xác nhận theo hợp đồng sàn.',
        'Tài khoản đăng ký dưới pháp nhân EEA/CySEC hoặc khu vực hạn chế không đủ điều kiện nhận backcom.',
        'Hành vi hedging/churning tạo khối lượng ảo bị loại trừ theo quy định đối tác của XM.',
      ],
      newAccountSteps: [
        'Mở cửa sổ ẩn danh và đăng ký hồ sơ XM mới qua link đối tác của chúng tôi .',
        'Hoàn tất xác minh danh tính (KYC) và chọn loại tài khoản đủ điều kiện (Standard, Micro hoặc Ultra Low).',
        'Nạp tiền và gửi số tài khoản MT4/MT5 vào form đăng ký tài khoản ngay bên dưới để theo dõi.',
      ],
      existingAccountFlow: {
        supported: 'Hỗ trợ bằng cách mở Tài khoản Bổ sung (Additional Account) dưới mã đối tác',
        channel: 'Khu vực Thành viên XM (Additional Account) hoặc Email hỗ trợ',
        steps: [
          'XM thông thường không chuyển trực tiếp ID tài khoản MT4/MT5 cũ sang IB mới.',
          'Thay vào đó, bấm link đối tác XM  và chọn "Mở tài khoản bổ sung" bằng thông tin đăng nhập Khu vực Thành viên hiện có (hoặc nhập Mã đối tác CHY2C).',
          'Sau khi tài khoản MT4/MT5 mới tạo thành công, thực hiện chuyển tiền nội bộ từ tài khoản cũ sang tài khoản mới đã gắn IB.',
          'Đăng ký số tài khoản MT4/MT5 mới vào form đăng ký tài khoản ngay bên dưới.',
        ],
        fallbackNote: 'Lưu ý: Nếu giao diện mở tài khoản bổ sung không hiện ô nhập Mã đối tác, hãy gửi email tới support@xm.com trước khi nạp tiền hoặc giao dịch để xác nhận gắn IB.',
      },
      faqs: [
        { question: 'Có thể chuyển trực tiếp tài khoản XM cũ sang mã IB mới không?', answer: 'XM thường không chuyển ID tài khoản MT4/MT5 đã mở sang IB mới. Thay vào đó, khách hàng đã xác minh chỉ cần mở Tài khoản Bổ sung trong Khu vực Thành viên qua link/mã IB rồi chuyển tiền nội bộ.' },
        { question: 'Tài khoản XM Ultra Low có mức hoàn phí giống Standard không?', answer: 'Không. Tài khoản Ultra Low có spread thấp hơn Standard/Micro nên hoa hồng đối tác và mức hoàn trên mỗi lot thấp hơn. Standard FX lên tới $18.00/lot; các bậc Micro và Ultra Low thay đổi theo sản phẩm.' },
        { question: 'XM có quy định thời gian giữ lệnh tối thiểu để nhận hoàn phí không?', answer: 'Các chương trình đối tác XM thường áp dụng thời gian giữ lệnh tối thiểu (như trên 5 phút) và loại trừ khối lượng giao dịch hoàn toàn bằng bonus.' },
        { question: 'Nhận hoàn phí XM có làm tăng spread hay mất bonus không?', answer: 'Spread và tốc độ khớp lệnh giữ nguyên 100%. Tuy nhiên, phần khối lượng dùng tiền bonus không rút được có thể nhận hoàn phí thấp hơn hoặc bằng 0 tùy quy định hiện hành .' },
        { question: 'Lịch chi trả hoàn phí XM và mức rút tối thiểu là bao nhiêu?', answer: 'Chi trả hàng tuần hoặc hàng tháng qua USDT (TRC20/ERC20) hoặc chuyển khoản nội bộ sàn, tối thiểu $10 và phí $0.' },
        { question: 'Pháp nhân XM nào đủ điều kiện nhận hoàn phí?', answer: 'Các pháp nhân quốc tế ngoài EU như XM Global Limited (Belize FSC) thường hỗ trợ hoàn phí IB, trong khi pháp nhân EEA/CySEC bị hạn chế.' },
      ],
    },
    'tickmill-rebates': {
      seoTitle: 'Hoàn Phí Tickmill | 40.5% Classic & $2.25/Lot Raw',
      metaDescription: 'Nhận hoàn phí ròng Tickmill: 40.5% spread trên tài khoản Classic và $2.25/lot trên tài khoản Raw (FX & Kim loại) với mã IB IB86897646_MT.',
      h1: 'Hoàn Phí Tickmill (Backcom)',
      directAnswer: 'Hoàn phí ròng Tickmill chi trả 40.5% spread trên tài khoản Classic và $2.25/lot trên tài khoản Raw cho Forex và Kim loại với 0% tăng phí gốc. Đăng ký qua mã IB IB86897646_MT hoặc gửi email chuyển IB cho tài khoản cũ; lịch chi trả và mức rút tối thiểu hiện là xác nhận theo hợp đồng sàn.',
      overview: 'Tickmill là sàn CFD chi phí thấp thành lập năm 2014 nổi bật với tài khoản Raw spread sát 0 và phí commission minh bạch trên MT4, MT5 và Tickmill Trader. Gắn mã IB IB86897646_MT giúp giảm trực tiếp chi phí giao dịch ròng.',
      rebateUnitNote: 'Các con số là Hoàn phí ròng thực nhận cho Forex và Kim loại (40.5% spread trên Classic; $2.25/lot trên Raw) với 0% tăng spread.',
      exclusions: [
        'Tài khoản bán lẻ thuộc UK (FCA) và EEA (CySEC) nhìn chung bị loại trừ khỏi chương trình hoàn phí IB.',
        'Ngưỡng biến động pip tối thiểu hoặc thời gian giữ lệnh tối thiểu nếu sàn áp dụng: xác nhận theo hợp đồng sàn.',
        'Tài khoản khuyến mãi chào mừng hoặc giao dịch từ bonus không nạp tiền không được tính hoàn phí.',
        'Hành vi churning hoặc lạm dụng độ trễ giá có thể bị sàn hủy hoa hồng.',
      ],
      newAccountSteps: [
        'Bấm link đối tác Tickmill  và đăng ký Khu vực Khách hàng mới dưới pháp nhân đủ điều kiện.',
        'Nhập mã IB vào ô Introducing Broker nếu xuất hiện khi đăng ký.',
        'Hoàn tất KYC, mở tài khoản live Classic hoặc Raw và cập nhật số tài khoản vào form đăng ký tài khoản ngay bên dưới.',
      ],
      existingAccountFlow: {
        supported: 'Hỗ trợ qua Email gửi bộ phận Hỗ trợ Tickmill (tùy xét duyệt của sàn)',
        channel: 'Email Hỗ trợ Khách hàng Tickmill',
        steps: [
          'Dùng đúng địa chỉ email đã đăng ký tài khoản Tickmill gửi tới support@tickmill.com.',
          'Sử dụng mẫu email tiếng Anh bên dưới ghi rõ số tài khoản và mã IB .',
          'Chờ đội ngũ IB của Tickmill xác nhận gắn mã (tài khoản đã thuộc IB khác có thể cần mở tài khoản giao dịch mới hoặc chờ sàn phê duyệt).',
          'Sau khi được xác nhận, gửi ID tài khoản Tickmill vào form đăng ký tài khoản ngay bên dưới.',
        ],
        fallbackNote: 'Lưu ý: Tickmill xét duyệt từng yêu cầu chuyển IB riêng lẻ và có thể từ chối nếu tài khoản đang gắn dưới một IB hoạt động khác hoặc thuộc pháp nhân FCA/CySEC.',
      },
      faqs: [
        { question: 'Cả hai tài khoản Tickmill Classic và Raw đều được nhận hoàn phí chứ?', answer: 'Có, cả tài khoản Classic và Raw thuộc pháp nhân quốc tế ngoài EU/UK đều đủ điều kiện về mặt cấu trúc. Classic hoàn 40.5% spread và Raw hoàn $2.25/lot cho Forex & Kim loại.' },
        { question: 'Làm sao gắn tài khoản Tickmill cũ vào mã IB?', answer: 'Gửi email từ địa chỉ đăng ký Tickmill của bạn tới support@tickmill.com yêu cầu gắn mã IB theo mẫu sao chép 1 chạm ở mục Tài khoản cũ phía trên.' },
        { question: 'Dùng mã IB Tickmill có làm tăng commission tài khoản Raw không?', answer: 'Không. Phí commission mỗi lot, spread và máy chủ khớp lệnh của tài khoản Raw giữ nguyên 100% như tài khoản trực tiếp.' },
        { question: 'Pháp nhân Tickmill nào đủ điều kiện nhận hoàn phí?', answer: 'Các pháp nhân quốc tế như FSA (Seychelles) và FSCA (Nam Phi)  thường hỗ trợ hoàn phí, trong khi tài khoản bán lẻ UK FCA và EU CySEC bị loại trừ.' },
        { question: 'Lịch chi trả hoàn phí Tickmill và mức rút tối thiểu là bao nhiêu?', answer: 'Chi trả hàng tuần hoặc hàng tháng qua USDT (TRC20/ERC20) hoặc chuyển khoản nội bộ sàn, tối thiểu $10 và phí $0.' },
        { question: 'Lệnh thắng và lệnh thua trên Tickmill đều được tính hoàn phí chứ?', answer: 'Có. Hoàn phí được tính trên toàn bộ khối lượng đóng hợp lệ của tài khoản Classic và Raw bất kể kết quả lời hay lỗ.' },
      ],
    },
    'hfm-rebates': {
      seoTitle: 'Hoàn Phí HFM (HotForex) | Tới $4.50/Lot Premium & Pro',
      metaDescription: 'Nhận hoàn phí ròng HFM (HotForex): $3.60/lot EURUSD & $4.50/lot XAUUSD trên Premium, $0.45/lot EURUSD & $0.90/lot XAUUSD trên Pro qua Affiliate ID 30611541.',
      h1: 'Hoàn Phí HFM (HotForex)',
      directAnswer: 'Hoàn phí ròng HFM (trước đây là HotForex) chi trả $3.60/lot EURUSD và $4.50/lot XAUUSD trên tài khoản Premium, $0.45/lot EURUSD và $0.90/lot XAUUSD trên Pro với 0% tăng spread. Đăng ký qua Affiliate ID 30611541 hoặc chuyển IB myHF; lịch chi trả và bậc Cent/Zero hiện là xác nhận theo hợp đồng sàn.',
      overview: 'HFM — trước đây được biết đến rộng rãi với tên HotForex — là sàn giao dịch đa tài sản toàn cầu hoạt động từ năm 2010 trên MT4, MT5 và HFM App. Cả tài khoản mới và cũ trên cổng myHF đều gắn dưới Affiliate ID 30611541.',
      rebateUnitNote: 'Mọi con số là Hoàn phí ròng thực nhận (USD/lot tiêu chuẩn) với 0% tăng spread. Bậc Cent và Zero thay đổi theo sản phẩm giao dịch.',
      exclusions: [
        'Các lệnh đóng trong khoảng thời gian giữ lệnh hoặc biến động pip quá ngắn theo quy định đối tác HFM/HotForex  có thể không được tính rebate.',
        'Khối lượng giao dịch bằng tiền bonus (như tài khoản Top-Up Bonus) có thể bị giảm hoặc loại trừ hoàn phí: xác nhận theo hợp đồng sàn.',
        'Tài khoản đăng ký dưới pháp nhân EU CySEC hoặc UK FCA không đủ điều kiện nhận hoàn phí IB.',
        'Hành vi churning hoặc arbitrage lạm dụng sẽ bị hủy hoa hồng theo chính sách đối tác của HFM.',
      ],
      newAccountSteps: [
        'Đăng ký hồ sơ myHF mới qua link đối tác HFM (HotForex)  hoặc nhập Affiliate ID 30611541 khi đăng ký.',
        'Hoàn tất xác minh danh tính (KYC) dưới pháp nhân HFM đủ điều kiện.',
        'Mở tài khoản live Cent, Zero, Pro hoặc Premium trong myHF và nhập ID tài khoản vào form đăng ký tài khoản ngay bên dưới.',
      ],
      existingAccountFlow: {
        supported: 'Hỗ trợ qua Email Hỗ trợ myHF / Yêu cầu Chuyển Affiliate (tùy phê duyệt của HFM)',
        channel: 'Email Hỗ trợ Khách hàng HFM (myHF)',
        steps: [
          'Gửi email từ địa chỉ đăng ký myHF của bạn tới support@hfm.com theo mẫu tiếng Anh bên dưới.',
          'Ghi rõ myHF ID và yêu cầu gắn dưới Affiliate / IB ID xác nhận theo hợp đồng sàn.',
          'Sau khi HFM xác nhận chuyển IB, kiểm tra xem HFM có yêu cầu mở tài khoản giao dịch live mới trong myHF để ghi nhận khối lượng mới hay không.',
          'Nhập số tài khoản giao dịch đã liên kết vào form đăng ký tài khoản ngay bên dưới.',
        ],
        fallbackNote: 'Lưu ý: Việc chuyển Affiliate cho hồ sơ myHF cũ phụ thuộc vào chính sách đối tác của HFM, đặc biệt nếu tài khoản từng gắn dưới một IB khác.',
      },
      faqs: [
        { question: 'Hoàn phí HFM và hoàn phí HotForex có phải cùng một chương trình không?', answer: 'Đúng. HotForex đã đổi tên thương hiệu toàn cầu thành HFM (HF Markets). Cả hai tên đều chỉ cùng một sàn và cổng myHF nên điều kiện hoàn phí hoàn toàn giống nhau.' },
        { question: 'Những loại tài khoản HFM nào đủ điều kiện nhận hoàn phí?', answer: 'Các tài khoản live Cent, Zero, Pro và Premium thuộc pháp nhân ngoài EU/UK đều đủ điều kiện về mặt cấu trúc. Tỷ lệ chi tiết đang để xác nhận theo hợp đồng sàn.' },
        { question: 'Làm thế nào chuyển tài khoản myHF cũ sang mã IB mới?', answer: 'Gửi email từ địa chỉ đăng ký myHF tới support@hfm.com yêu cầu gắn Affiliate ID 30611541 bằng mẫu sao chép 1 chạm ở tab Tài khoản cũ phía trên.' },
        { question: 'Tài khoản bonus HFM hoặc lệnh lướt sóng cực ngắn có được hoàn phí không?', answer: 'Chương trình đối tác HFM thường áp dụng điều kiện thời gian giữ lệnh/số pip tối thiểu và giới hạn khối lượng từ tiền bonus. Ngưỡng chính xác đang để xác nhận theo hợp đồng sàn.' },
        { question: 'Lịch chi trả hoàn phí HFM và mức rút tối thiểu là bao nhiêu?', answer: 'Chi trả hàng tuần hoặc hàng tháng qua USDT (TRC20/ERC20) hoặc chuyển khoản nội bộ sàn, tối thiểu $10 và phí $0.' },
        { question: 'Pháp nhân HFM nào hỗ trợ hoàn phí IB?', answer: 'Các pháp nhân quốc tế như HF Markets (SV/Seychelles) và HF Markets SA (FSCA) thường đủ điều kiện, trong khi tài khoản EU CySEC và UK FCA bị loại trừ.' },
      ],
    },
  },
  th: {
    'exness-rebates': {
      seoTitle: 'รีเบต Exness & แคชแบ็ก | ตารางบัญชีและย้าย IB',
      metaDescription: 'เปรียบเทียบรีเบต Exness สำหรับบัญชี Standard, Cent, Pro, Raw Spread และ Zero พร้อมเครื่องคำนวณและขั้นตอนย้ายพาร์ทเนอร์ IB สำหรับบัญชีเดิม',
      h1: 'รีเบตและแคชแบ็ก Exness',
      directAnswer: 'รีเบต Exness คืนส่วนแบ่งสเปรดหรือค่าคอมมิชชั่นในทุกออเดอร์ที่ปิดอย่างถูกต้องสำหรับบัญชี Standard, Standard Cent, Pro, Raw Spread และ Zero โดยไม่เพิ่มสเปรด อัตราปัจจุบันคือ xác nhận theo hợp đồng sàn รอบจ่าย xác nhận theo hợp đồng sàn ถอนขั้นต่ำ xác nhận theo hợp đồng sàn รองรับทั้งบัญชีใหม่และคำขอย้ายพาร์ทเนอร์สำหรับบัญชีเดิม',
      overview: 'Exness เป็นโบรกเกอร์ CFD หลายสินทรัพย์ที่เปิดให้บริการตั้งแต่ปี 2008 บน MT4, MT5 และ Exness Trade App การเชื่อมต่อพื้นที่ส่วนบุคคลภายใต้พาร์ทเนอร์ IB ช่วยให้รับเงินคืนต่อเนื่องโดยสเปรดและเงื่อนไขการเทรดยังคงเหมือนเดิมทุกประการ',
      rebateUnitNote: 'ตัวเลขทั้งหมดคืออัตรารีเบตสุทธิที่ลูกค้าได้รับจริง (USD/lot หรือ % ของสเปรด) โดยไม่มีการบวกสเปรดเพิ่ม',
      existingAccountFlow: {
        supported: 'รองรับผ่านคำขอเปลี่ยนพาร์ทเนอร์ (Partner Change) ขึ้นอยู่กับการอนุมัติของ Exness',
        channel: 'Exness Live Chat หรืออีเมลฝ่ายสนับสนุน',
        fallbackNote: 'หมายเหตุ: การย้ายพาร์ทเนอร์ขึ้นอยู่กับดุลยพินิจของ Exness หากคำขอถูกปฏิเสธ คุณอาจต้องลงทะเบียนพื้นที่ส่วนบุคคลใหม่ด้วยอีเมลใหม่ผ่านลิงก์พาร์ทเนอร์ ',
      },
    },
    'xm-rebates': {
      seoTitle: 'รีเบต XM & แคชแบ็ก | Standard, Micro & Ultra Low',
      metaDescription: 'ตรวจสอบรีเบต XM สำหรับบัญชี Standard, Micro, Ultra Low และ Shares พร้อมเครื่องคำนวณ กฎโบนัส และขั้นตอนเปิดบัญชีเพิ่มเติมเพื่อเชื่อม IB',
      h1: 'รีเบตและแคชแบ็ก XM',
      directAnswer: 'รีเบต XM คืนส่วนแบ่งต้นทุนเทรดบนล็อตที่ปิดอย่างถูกต้องสำหรับบัญชี Standard, Micro และ Ultra Low โดยไม่เปลี่ยนสเปรดหรือการส่งคำสั่งของ XM อัตราปัจจุบันคือ xác nhận theo hợp đồng sàn รอบจ่าย xác nhận theo hợp đồng sàn ถอนขั้นต่ำ xác nhận theo hợp đồng sàn และลูกค้าเดิมสามารถเปิดบัญชีเพิ่มเติมภายใต้รหัสพาร์ทเนอร์ได้',
      overview: 'XM (XM Global) เป็นโบรกเกอร์ฟอเร็กซ์และ CFD ที่ก่อตั้งปี 2009 รองรับ MT4 และ MT5 เนื่องจาก XM แยกโครงสร้างราคาบัญชี Standard/Micro ออกจาก Ultra Low และมีกฎเรื่องโบนัสและระยะเวลาถือออเดอร์ จึงควรตรวจสอบเงื่อนไขก่อนเชื่อมต่อ IB',
      rebateUnitNote: 'ตัวเลขทั้งหมดคืออัตรารีเบตสุทธิที่ลูกค้าได้รับจริง (USD/lot หรือ % ของสเปรด) โดยไม่มีการบวกสเปรดเพิ่ม',
      existingAccountFlow: {
        supported: 'รองรับโดยการเปิดบัญชีเพิ่มเติม (Additional Account) ภายใต้ลิงก์/รหัสพาร์ทเนอร์',
        channel: 'พื้นที่สมาชิก XM (Additional Account) หรืออีเมลฝ่ายสนับสนุน',
        fallbackNote: 'หมายเหตุ: หากหน้าเปิดบัญชีเพิ่มเติมไม่แสดงช่องกรอกรหัสพาร์ทเนอร์ โปรดติดต่อ support@xm.com ก่อนฝากเงินหรือเริ่มเทรด',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'รีเบต Tickmill & แคชแบ็ก | บัญชี Classic & Raw',
      metaDescription: 'ตรวจสอบอัตรารีเบต Tickmill สำหรับบัญชี Classic และ Raw พร้อมเครื่องคำนวณ เกณฑ์นิติบุคคล และขั้นตอนส่งอีเมลย้ายรหัส IB อย่างละเอียด',
      h1: 'รีเบตและแคชแบ็ก Tickmill',
      directAnswer: 'รีเบต Tickmill คืนส่วนแบ่งสเปรดหรือคอมมิชชั่นในทุกออเดอร์ที่ปิดอย่างถูกต้องสำหรับบัญชี Classic และ Raw โดยไม่เปลี่ยนค่าคอมมิชชั่นหรือสเปรดเดิมของ Tickmill อัตราปัจจุบันคือ xác nhận theo hợp đồng sàn รอบจ่าย xác nhận theo hợp đồng sàn ถอนขั้นต่ำ xác nhận theo hợp đồng sàn และลูกค้าเดิมสามารถส่งอีเมลขอเชื่อมรหัส IB ได้',
      overview: 'Tickmill เป็นโบรกเกอร์ CFD ต้นทุนต่ำก่อตั้งปี 2014 ที่โดดเด่นด้านบัญชี Raw สเปรดแคบและค่าคอมมิชชั่นโปร่งใสบน MT4, MT5 และ Tickmill Trader การตรวจสอบนิติบุคคลที่เข้าเกณฑ์ก่อนเชื่อม IB เป็นสิ่งสำคัญ',
      rebateUnitNote: 'ตัวเลขทั้งหมดคืออัตรารีเบตสุทธิที่ลูกค้าได้รับจริง (USD/lot หรือ % ของสเปรด) โดยไม่มีการบวกสเปรดเพิ่ม',
      existingAccountFlow: {
        supported: 'รองรับผ่านการส่งอีเมลถึงฝ่ายสนับสนุน Tickmill (ขึ้นอยู่กับการพิจารณาของโบรกเกอร์)',
        channel: 'อีเมลฝ่ายสนับสนุนลูกค้า Tickmill',
        fallbackNote: 'หมายเหตุ: Tickmill พิจารณาคำขอย้าย IB เป็นรายกรณี และอาจปฏิเสธหากบัญชีอยู่ใต้ IB อื่นหรืออยู่ภายใต้ FCA/CySEC',
      },
    },
    'hfm-rebates': {
      seoTitle: 'รีเบต HFM (HotForex) | Cent, Zero, Pro & Premium',
      metaDescription: 'เปรียบเทียบรีเบต HFM (เดิมชื่อ HotForex) สำหรับบัญชี Cent, Zero, Pro และ Premium พร้อมเครื่องคำนวณ กฎนิติบุคคล และวิธีย้าย IB ใน myHF',
      h1: 'รีเบตและแคชแบ็ก HFM (HotForex)',
      directAnswer: 'รีเบต HFM (เดิมชื่อ HotForex) คืนส่วนแบ่งสเปรดหรือคอมมิชชั่นในทุกออเดอร์ที่ปิดอย่างถูกต้องสำหรับบัญชี Cent, Zero, Pro และ Premium โดยไม่เพิ่มต้นทุนเทรด อัตราปัจจุบันคือ xác nhận theo hợp đồng sàn รอบจ่าย xác nhận theo hợp đồng sàn ถอนขั้นต่ำ xác nhận theo hợp đồng sàn รองรับทั้งบัญชีใหม่และคำขอย้าย IB บน myHF',
      overview: 'HFM หรือที่รู้จักกันในชื่อเดิมว่า HotForex เป็นโบรกเกอร์หลายสินทรัพย์ระดับโลกที่เปิดบริการตั้งแต่ปี 2010 บน MT4, MT5 และ HFM App ทั้งลูกค้า HFM และ HotForex เดิมใช้พอร์ทัล myHF เดียวกัน',
      rebateUnitNote: 'ตัวเลขทั้งหมดคืออัตรารีเบตสุทธิที่ลูกค้าได้รับจริง (USD/lot หรือ % ของสเปรด) โดยไม่มีการบวกสเปรดเพิ่ม',
      existingAccountFlow: {
        supported: 'รองรับผ่านอีเมลฝ่ายสนับสนุน myHF / คำขอย้าย Affiliate (ขึ้นอยู่กับการอนุมัติของ HFM)',
        channel: 'อีเมลฝ่ายสนับสนุนลูกค้า HFM (myHF)',
        fallbackNote: 'หมายเหตุ: การย้าย Affiliate สำหรับบัญชี myHF เดิมขึ้นอยู่กับนโยบายพาร์ทเนอร์ของ HFM',
      },
    },
  },
  id: {
    'exness-rebates': {
      seoTitle: 'Rebate Exness & Cashback | Panduan Akun & IB',
      metaDescription: 'Bandingkan rebate Exness untuk akun Standard, Cent, Pro, Raw Spread, dan Zero. Dilengkapi kalkulator cashback dan langkah pindah kode IB akun lama.',
      h1: 'Rebate & Cashback Exness',
      directAnswer: 'Rebate Exness mengembalikan sebagian spread atau komisi trading pada setiap posisi tertutup yang memenuhi syarat di akun Standard, Standard Cent, Pro, Raw Spread, dan Zero tanpa melebarkan spread. Tarif cashback xác nhận theo hợp đồng sàn, jadwal bayar xác nhận theo hợp đồng sàn, minimum penarikan xác nhận theo hợp đồng sàn, mendukung akun baru maupun pindah IB akun lama.',
      overview: 'Exness adalah broker CFD multi-aset yang beroperasi sejak 2008 pada MT4, MT5, dan Exness Trade App. Menautkan Personal Area Exness di bawah mitra IB memberi cashback rutin dengan spread dan eksekusi identik.',
      rebateUnitNote: 'Semua angka yang ditampilkan adalah Rebate Bersih Klien (USD/lot atau % spread) tanpa markup spread.',
      existingAccountFlow: {
        supported: 'Didukung melalui permintaan Partner Change (sesuai persetujuan Exness)',
        channel: 'Exness Live Chat atau Email Dukungan',
        fallbackNote: 'Penting: Pemindahan mitra sepenuhnya merupakan keputusan Exness. Jika ditolak, Anda dapat mendaftar Personal Area baru dengan email berbeda melalui tautan mitra kami .',
      },
    },
    'xm-rebates': {
      seoTitle: 'Rebate XM & Cashback | Standard, Micro & Ultra Low',
      metaDescription: 'Tinjau rebate XM untuk akun Standard, Micro, Ultra Low, dan Shares. Termasuk kalkulator cashback, aturan bonus, dan panduan akun tambahan IB.',
      h1: 'Rebate & Cashback XM',
      directAnswer: 'Rebate XM mengembalikan sebagian biaya trading pada lot tertutup yang memenuhi syarat di akun Standard, Micro, dan Ultra Low tanpa mengubah spread XM. Tarif cashback xác nhận theo hợp đồng sàn, jadwal pembayaran xác nhận theo hợp đồng sàn, minimum penarikan xác nhận theo hợp đồng sàn, dan klien lama dapat membuka Akun Tambahan di Members Area.',
      overview: 'XM (XM Global) adalah broker forex dan CFD yang berdiri sejak 2009 dengan dukungan MT4 dan MT5. Karena XM membedakan harga Standard/Micro dari Ultra Low serta memiliki aturan bonus dan durasi posisi, pengecekan syarat akun sebelum menautkan IB sangat penting.',
      rebateUnitNote: 'Semua angka yang ditampilkan adalah Rebate Bersih Klien (USD/lot atau % spread) tanpa markup spread.',
      existingAccountFlow: {
        supported: 'Didukung dengan membuka Akun Tambahan (Additional Account) di bawah kode mitra',
        channel: 'XM Members Area (Additional Account) atau Email Dukungan',
        fallbackNote: 'Catatan: Jika kolom Kode Mitra tidak muncul saat membuat akun tambahan, hubungi support@xm.com sebelum deposit atau trading.',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Rebate Tickmill & Cashback | Akun Classic & Raw',
      metaDescription: 'Cek tarif rebate Tickmill untuk akun Classic dan Raw. Dilengkapi kalkulator cashback, kelayakan entitas, dan langkah kirim email pindah kode IB.',
      h1: 'Rebate & Cashback Tickmill',
      directAnswer: 'Rebate Tickmill mengembalikan sebagian spread atau komisi pada transaksi tertutup yang memenuhi syarat di akun Classic dan Raw tanpa mengubah komisi atau eksekusi Tickmill. Tarif cashback xác nhận theo hợp đồng sàn, jadwal bayar xác nhận theo hợp đồng sàn, minimum penarikan xác nhận theo hợp đồng sàn, dan klien lama dapat mengajukan penautan IB via email.',
      overview: 'Tickmill adalah broker CFD berbiaya rendah sejak 2014 yang dikenal dengan akun Raw ber-spread ketat di MT4, MT5, dan Tickmill Trader. Memastikan entitas regulasi yang memenuhi syarat (FSA/FSCA) sangat penting sebelum menautkan kode IB.',
      rebateUnitNote: 'Semua angka yang ditampilkan adalah Rebate Bersih Klien (USD/lot atau % spread) tanpa markup spread.',
      existingAccountFlow: {
        supported: 'Didukung melalui permintaan email ke Dukungan Tickmill (sesuai peninjauan broker)',
        channel: 'Email Dukungan Klien Tickmill',
        fallbackNote: 'Catatan: Tickmill meninjau setiap permintaan pindah IB dan dapat menolak jika akun sudah berada di bawah IB aktif lain atau entitas FCA/CySEC.',
      },
    },
    'hfm-rebates': {
      seoTitle: 'Rebate HFM (HotForex) | Cent, Zero, Pro & Premium',
      metaDescription: 'Bandingkan rebate HFM (sebelumnya HotForex) di akun Cent, Zero, Pro, dan Premium. Termasuk kalkulator cashback, aturan entitas, dan cara pindah IB myHF.',
      h1: 'Rebate & Cashback HFM (HotForex)',
      directAnswer: 'Rebate HFM (sebelumnya HotForex) mengembalikan sebagian spread atau komisi pada posisi tertutup yang memenuhi syarat di akun Cent, Zero, Pro, dan Premium tanpa menambah biaya trading. Tarif cashback xác nhận theo hợp đồng sàn, jadwal bayar xác nhận theo hợp đồng sàn, minimum penarikan xác nhận theo hợp đồng sàn, mendukung akun baru dan pindah IB myHF.',
      overview: 'HFM — sebelumnya dikenal luas sebagai HotForex — adalah broker multi-aset global sejak 2010 pada MT4, MT5, dan HFM App. Trader HFM maupun HotForex menggunakan portal klien myHF yang sama.',
      rebateUnitNote: 'Semua angka yang ditampilkan adalah Rebate Bersih Klien (USD/lot atau % spread) tanpa markup spread.',
      existingAccountFlow: {
        supported: 'Didukung via Email Dukungan myHF / Permintaan Pindah Affiliate (sesuai persetujuan HFM)',
        channel: 'Email Dukungan Klien HFM (myHF)',
        fallbackNote: 'Catatan: Pemindahan Affiliate pada profil myHF lama tunduk pada kebijakan mitra HFM.',
      },
    },
  },
  es: {
    'exness-rebates': {
      seoTitle: 'Rebates Exness y Cashback | Guía de Cuentas e IB',
      metaDescription: 'Compara cashback de Exness en cuentas Standard, Cent, Pro, Raw Spread y Zero. Incluye calculadora de rebates y guía para cambiar tu código IB.',
      h1: 'Rebates y Cashback de Exness',
      directAnswer: 'Los rebates de Exness devuelven parte del spread o comisión en cada operación cerrada elegible en cuentas Standard, Standard Cent, Pro, Raw Spread y Zero sin ampliar spreads. Las tarifas actuales son xác nhận theo hợp đồng sàn, frecuencia de pago xác nhận theo hợp đồng sàn, retiro mínimo xác nhận theo hợp đồng sàn, con soporte para cuentas nuevas y cambio de IB.',
      overview: 'Exness es un bróker CFD multiactivo que opera desde 2008 en MT4, MT5 y Exness Trade App. Vincular un Área Personal elegible bajo un socio IB permite recibir cashback continuo manteniendo idénticos spreads y ejecución.',
      rebateUnitNote: 'Todas las cifras publicadas son Rebates Netos al Cliente (USD/lote o % del spread) con cero sobrecargo en el spread.',
      existingAccountFlow: {
        supported: 'Compatible mediante solicitud de Cambio de Socio (sujeto a aprobación de Exness)',
        channel: 'Chat en Vivo o Correo de Soporte de Exness',
        fallbackNote: 'Importante: El cambio de socio queda a discreción exclusiva de Exness. Si es rechazado, puedes registrar una nueva Área Personal con otro correo mediante nuestro enlace de socio .',
      },
    },
    'xm-rebates': {
      seoTitle: 'Rebates XM y Cashback | Standard, Micro y Ultra Low',
      metaDescription: 'Revisa el cashback de XM en cuentas Standard, Micro, Ultra Low y Shares. Incluye calculadora de rebates, reglas de bonos y guía de cuenta adicional IB.',
      h1: 'Rebates y Cashback de XM',
      directAnswer: 'Los rebates de XM reembolsan parte del coste operativo en lotes cerrados elegibles en cuentas Standard, Micro y Ultra Low sin alterar spreads ni ejecución. Las tarifas son xác nhận theo hợp đồng sàn, frecuencia de pago xác nhận theo hợp đồng sàn, retiro mínimo xác nhận theo hợp đồng sàn, y los clientes actuales pueden abrir una Cuenta Adicional bajo código IB.',
      overview: 'XM (XM Global) es un bróker regulado fundado en 2009 con soporte MT4 y MT5. Dado que XM diferencia las tarifas Standard/Micro de Ultra Low y aplica reglas sobre bonos y tiempo mínimo de posición, conviene revisar la elegibilidad antes de vincular un código IB.',
      rebateUnitNote: 'Todas las cifras publicadas son Rebates Netos al Cliente (USD/lote o % del spread) con cero sobrecargo en el spread.',
      existingAccountFlow: {
        supported: 'Compatible abriendo una Cuenta Adicional bajo nuestro enlace o código de socio',
        channel: 'Área de Miembros de XM (Cuenta Adicional) o Correo',
        fallbackNote: 'Nota: Si no aparece el campo de Código de Socio al abrir una cuenta adicional, escribe a support@xm.com antes de depositar u operar.',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Rebates Tickmill y Cashback | Classic y Raw',
      metaDescription: 'Consulta rebates de Tickmill para cuentas Classic y Raw. Incluye calculadora de cashback, elegibilidad regulatoria y pasos para transferir tu código IB.',
      h1: 'Rebates y Cashback de Tickmill',
      directAnswer: 'Los rebates de Tickmill devuelven parte del spread o comisión en operaciones cerradas elegibles en cuentas Classic y Raw sin cambiar comisiones ni ejecución. Las tarifas son xác nhận theo hợp đồng sàn, frecuencia de pago xác nhận theo hợp đồng sàn, retiro mínimo xác nhận theo hợp đồng sàn, y los clientes existentes pueden solicitar asignación IB por correo.',
      overview: 'Tickmill es un bróker CFD de bajo coste fundado en 2014 reconocido por sus spreads ajustados en cuentas Raw sobre MT4, MT5 y Tickmill Trader. Verificar la entidad reguladora elegible (FSA/FSCA) es clave antes de vincular el código IB.',
      rebateUnitNote: 'Todas las cifras publicadas son Rebates Netos al Cliente (USD/lote o % del spread) con cero sobrecargo en el spread.',
      existingAccountFlow: {
        supported: 'Compatible mediante solicitud por correo al soporte de Tickmill (sujeto a revisión)',
        channel: 'Correo de Soporte al Cliente de Tickmill',
        fallbackNote: 'Nota: Tickmill revisa cada solicitud de cambio de IB de forma individual y puede rechazarla si la cuenta pertenece a otro IB activo o a FCA/CySEC.',
      },
    },
    'hfm-rebates': {
      seoTitle: 'Rebates HFM (HotForex) | Cent, Zero, Pro y Premium',
      metaDescription: 'Compara el cashback de HFM (antes HotForex) en cuentas Cent, Zero, Pro y Premium. Incluye calculadora, reglas de entidades y transferencia IB en myHF.',
      h1: 'Rebates y Cashback de HFM (HotForex)',
      directAnswer: 'Los rebates de HFM (antes HotForex) devuelven parte del spread o comisión en operaciones cerradas elegibles en cuentas Cent, Zero, Pro y Premium sin aumentar costes. Las tarifas son xác nhận theo hợp đồng sàn, frecuencia de pago xác nhận theo hợp đồng sàn, retiro mínimo xác nhận theo hợp đồng sàn, con soporte para cuentas nuevas y transferencias en myHF.',
      overview: 'HFM — anteriormente conocido como HotForex — es un bróker multiactivo global que opera desde 2010 en MT4, MT5 y la app HFM. Tanto los clientes de HFM como los antiguos clientes de HotForex gestionan su cuenta en el mismo portal myHF.',
      rebateUnitNote: 'Todas las cifras publicadas son Rebates Netos al Cliente (USD/lote o % del spread) con cero sobrecargo en el spread.',
      existingAccountFlow: {
        supported: 'Compatible vía correo a soporte myHF / solicitud de cambio de Afiliado (sujeto a aprobación)',
        channel: 'Correo de Soporte al Cliente de HFM (myHF)',
        fallbackNote: 'Nota: La reasignación de afiliado en perfiles myHF existentes está sujeta a la política de socios de HFM.',
      },
    },
  },
  ar: {
    'exness-rebates': {
      seoTitle: 'كاش باك Exness | جدول الحسابات ودليل نقل رمز IB',
      metaDescription: 'قارن نسب كاش باك Exness لحسابات Standard و Cent و Pro و Raw Spread و Zero مع حاسبة الكاش باك وخطوات نقل رمز الشريك IB للحسابات الحالية.',
      h1: 'كاش باك واسترداد عمولات Exness',
      directAnswer: 'يعيد كاش باك Exness جزءاً من السبريد أو العمولة على كل صفقة مغلقة مؤهلة في حسابات Standard و Standard Cent و Pro و Raw Spread و Zero دون زيادة السبريد. النسب الحالية xác nhận theo hợp đồng sàn وجدول الدفع xác nhận theo hợp đồng sàn والحد الأدنى للسحب xác nhận theo hợp đồng sàn، مع دعم الحسابات الجديدة وطلبات تغيير الشريك للحسابات الحالية.',
      overview: 'Exness وسيط عقود فروقات متعدد الأصول يعمل منذ عام 2008 عبر MT4 و MT5 وتطبيق Exness Trade. يتيح ربط المساحة الشخصية المؤهلة تحت شريك IB الحصول على كاش باك مستمر مع بقاء السبريد والتنفيذ كما هما.',
      rebateUnitNote: 'جميع الأرقام المنشورة تمثل صافي الكاش باك للعميل (USD/lot أو % من السبريد) دون أي زيادة على السبريد.',
      existingAccountFlow: {
        supported: 'مدعوم عبر طلب تغيير الشريك (Partner Change) وفق موافقة Exness',
        channel: 'الدردشة المباشرة أو بريد دعم Exness',
        fallbackNote: 'ملاحظة: تخضع الموافقة على تغيير الشريك لتقدير Exness وحدها. في حال الرفض قد تحتاج إلى تسجيل مساحة شخصية جديدة ببريد مختلف عبر رابط الشريك .',
      },
    },
    'xm-rebates': {
      seoTitle: 'كاش باك XM | حسابات Standard و Micro و Ultra Low',
      metaDescription: 'راجع أهلية كاش باك XM لحسابات Standard و Micro و Ultra Low و Shares مع حاسبة الكاش باك وقواعد البونص وخطوات فتح حساب إضافي تحت رمز IB.',
      h1: 'كاش باك واسترداد عمولات XM',
      directAnswer: 'يعيد كاش باك XM جزءاً من تكلفة التداول على اللوتات المغلقة المؤهلة في حسابات Standard و Micro و Ultra Low دون تغيير سبريد XM. النسب التجارية xác nhận theo hợp đồng sàn وجدول الدفع xác nhận theo hợp đồng sàn والحد الأدنى للسحب xác nhận theo hợp đồng sàn، ويمكن للعملاء الحاليين فتح حساب إضافي مرتبط برمز الشريك من منطقة الأعضاء.',
      overview: 'XM (XM Global) وسيط فوركس وعقود فروقات تأسس عام 2009 ويدعم MT4 و MT5. نظراً لاختلاف تسعير Standard/Micro عن Ultra Low ووجود قواعد للبونص ومدة الصفقة، يُنصح بمراجعة الشروط قبل ربط رمز IB.',
      rebateUnitNote: 'جميع الأرقام المنشورة تمثل صافي الكاش باك للعميل (USD/lot أو % من السبريد) دون أي زيادة على السبريد.',
      existingAccountFlow: {
        supported: 'مدعوم عبر فتح حساب إضافي (Additional Account) تحت رابط أو رمز الشريك',
        channel: 'منطقة أعضاء XM (حساب إضافي) أو البريد الإلكتروني',
        fallbackNote: 'ملاحظة: إذا لم يظهر حقل رمز الشريك عند فتح حساب إضافي، تواصل مع support@xm.com قبل الإيداع أو التداول.',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'كاش باك Tickmill | حسابات Classic و Raw ودليل IB',
      metaDescription: 'تحقق من كاش باك Tickmill لحسابات Classic و Raw مع حاسبة الاسترداد النقدي وأهلية التراخيص وخطوات إرسال بريد ربط رمز الشريك IB.',
      h1: 'كاش باك واسترداد عمولات Tickmill',
      directAnswer: 'يعيد كاش باك Tickmill جزءاً من السبريد أو العمولة على الصفقات المغلقة المؤهلة في حسابات Classic و Raw دون تغيير عمولات أو تنفيذ Tickmill. النسب الحالية xác nhận theo hợp đồng sàn وجدول الدفع xác nhận theo hợp đồng sàn والحد الأدنى للسحب xác nhận theo hợp đồng sàn، ويمكن للعملاء الحاليين طلب ربط رمز IB عبر البريد الإلكتروني.',
      overview: 'Tickmill وسيط عقود فروقات منخفض التكلفة تأسس عام 2014 ويشتهر بسبريد Raw المنخفض وشفافية العمولات على MT4 و MT5 و Tickmill Trader. التحقق من الهيئة الرقابية المؤهلة (FSA/FSCA) خطوة أساسية قبل ربط الحساب.',
      rebateUnitNote: 'جميع الأرقام المنشورة تمثل صافي الكاش باك للعميل (USD/lot أو % من السبريد) دون أي زيادة على السبريد.',
      existingAccountFlow: {
        supported: 'مدعوم عبر طلب بالبريد الإلكتروني إلى دعم Tickmill (يخضع لمراجعة الوسيط)',
        channel: 'بريد دعم عملاء Tickmill',
        fallbackNote: 'ملاحظة: تراجع Tickmill كل طلب نقل IB بشكل فردي وقد ترفض النقل إذا كان الحساب مرتبطاً بشريك نشط آخر أو خاضعاً لـ FCA/CySEC.',
      },
    },
    'hfm-rebates': {
      seoTitle: 'كاش باك HFM (HotForex) | Cent و Zero و Pro و Premium',
      metaDescription: 'قارن كاش باك HFM (المعروفة سابقاً بـ HotForex) لحسابات Cent و Zero و Pro و Premium مع حاسبة الكاش باك وخطوات نقل الشريك في myHF.',
      h1: 'كاش باك واسترداد عمولات HFM (HotForex)',
      directAnswer: 'يعيد كاش باك HFM (سابقاً HotForex) جزءاً من السبريد أو العمولة على الصفقات المغلقة المؤهلة في حسابات Cent و Zero و Pro و Premium دون زيادة تكاليف التداول. النسب الحالية xác nhận theo hợp đồng sàn وجدول الدفع xác nhận theo hợp đồng sàn والحد الأدنى للسحب xác nhận theo hợp đồng sàn، مع دعم الحسابات الجديدة وطلبات نقل myHF.',
      overview: 'HFM — المعروفة سابقاً باسم HotForex — وسيط عالمي متعدد الأصول يعمل منذ عام 2010 عبر MT4 و MT5 وتطبيق HFM. يستخدم عملاء HFM وعملاء HotForex السابقون نفس بوابة myHF.',
      rebateUnitNote: 'جميع الأرقام المنشورة تمثل صافي الكاش باك للعميل (USD/lot أو % من السبريد) دون أي زيادة على السبريد.',
      existingAccountFlow: {
        supported: 'مدعوم عبر بريد دعم myHF وطلب نقل الشريك (وفق موافقة HFM)',
        channel: 'بريد دعم عملاء HFM (myHF)',
        fallbackNote: 'ملاحظة: تخضع إعادة تعيين الشريك لحسابات myHF الحالية لسياسة الشركاء لدى HFM.',
      },
    },
  },
  pt: {
    'exness-rebates': {
      seoTitle: 'Rebates Exness e Cashback | Contas e Troca de IB',
      metaDescription: 'Compare cashback da Exness nas contas Standard, Cent, Pro, Raw Spread e Zero. Inclui calculadora de rebates e guia para transferir seu código IB.',
      h1: 'Rebates e Cashback Exness',
      directAnswer: 'Os rebates da Exness devolvem parte do spread ou comissão em cada ordem fechada elegível nas contas Standard, Standard Cent, Pro, Raw Spread e Zero sem ampliar spreads. Tarifas atuais xác nhận theo hợp đồng sàn, pagamento xác nhận theo hợp đồng sàn, saque mínimo xác nhận theo hợp đồng sàn, com suporte para novas contas e troca de IB.',
      overview: 'A Exness é uma corretora CFD multiativos desde 2008 em MT4, MT5 e Exness Trade App. Vincular sua Área Pessoal a um parceiro IB garante cashback contínuo com spreads idênticos.',
      rebateUnitNote: 'Todos os valores publicados refletem Rebates Líquidos ao Cliente (USD/lote ou % do spread) com zero markup de spread.',
      existingAccountFlow: {
        supported: 'Compatível via solicitação de Partner Change (sujeito à aprovação da Exness)',
        channel: 'Chat ao Vivo ou E-mail de Suporte da Exness',
        fallbackNote: 'Importante: A troca de parceiro depende da aprovação da Exness. Se recusada, registre nova Área Pessoal com outro e-mail via link de parceiro .',
      },
    },
    'xm-rebates': {
      seoTitle: 'Rebates XM e Cashback | Standard, Micro e Ultra Low',
      metaDescription: 'Confira cashback da XM nas contas Standard, Micro, Ultra Low e Shares. Inclui calculadora de rebate, regras de bônus e guia de conta adicional IB.',
      h1: 'Rebates e Cashback XM',
      directAnswer: 'Os rebates da XM devolvem parte do custo em lotes fechados elegíveis nas contas Standard, Micro e Ultra Low sem alterar spreads. Tarifas xác nhận theo hợp đồng sàn, ciclo de pagamento xác nhận theo hợp đồng sàn, saque mínimo xác nhận theo hợp đồng sàn, e clientes existentes podem abrir uma Conta Adicional vinculada ao código IB.',
      overview: 'A XM (XM Global) é uma corretora regulada fundada em 2009 para MT4 e MT5. Como a XM diferencia Standard/Micro de Ultra Low e aplica regras de bônus e duração mínima, confira as condições antes de vincular o IB.',
      rebateUnitNote: 'Todos os valores publicados refletem Rebates Líquidos ao Cliente (USD/lote ou % do spread) com zero markup de spread.',
      existingAccountFlow: {
        supported: 'Compatível abrindo uma Conta Adicional sob nosso código de parceiro',
        channel: 'Área de Membros XM (Conta Adicional) ou E-mail',
        fallbackNote: 'Nota: Caso o campo Código de Parceiro não apareça ao abrir conta adicional, contate support@xm.com antes de depositar.',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Rebates Tickmill e Cashback | Classic e Raw',
      metaDescription: 'Consulte rebates da Tickmill para contas Classic e Raw. Inclui calculadora de cashback, entidades elegíveis e passo a passo de e-mail para código IB.',
      h1: 'Rebates e Cashback Tickmill',
      directAnswer: 'Os rebates da Tickmill retornam parte do spread ou comissão em operações fechadas elegíveis nas contas Classic e Raw sem mudar comissões. Tarifas xác nhận theo hợp đồng sàn, pagamento xác nhận theo hợp đồng sàn, saque mínimo xác nhận theo hợp đồng sàn, e clientes antigos podem solicitar vínculo IB por e-mail.',
      overview: 'A Tickmill é uma corretora CFD de baixo custo desde 2014 reconhecida pela conta Raw em MT4, MT5 e Tickmill Trader. Verificar a entidade regulada elegível (FSA/FSCA) é essencial antes de vincular o IB.',
      rebateUnitNote: 'Todos os valores publicados refletem Rebates Líquidos ao Cliente (USD/lote ou % do spread) com zero markup de spread.',
      existingAccountFlow: {
        supported: 'Compatível via solicitação por e-mail ao suporte Tickmill (sujeito a análise)',
        channel: 'E-mail de Suporte Tickmill',
        fallbackNote: 'Nota: A Tickmill analisa cada pedido de troca de IB individualmente e pode recusar contas já vinculadas a outro IB ativo ou FCA/CySEC.',
      },
    },
    'hfm-rebates': {
      seoTitle: 'Rebates HFM (HotForex) | Cent, Zero, Pro e Premium',
      metaDescription: 'Compare cashback da HFM (antiga HotForex) nas contas Cent, Zero, Pro e Premium. Inclui calculadora, regras de entidades e transferência IB no myHF.',
      h1: 'Rebates e Cashback HFM (HotForex)',
      directAnswer: 'Os rebates da HFM (antiga HotForex) devolvem parte do spread ou comissão em ordens fechadas elegíveis nas contas Cent, Zero, Pro e Premium sem elevar custos. Tarifas xác nhận theo hợp đồng sàn, pagamento xác nhận theo hợp đồng sàn, saque mínimo xác nhận theo hợp đồng sàn, com suporte para novas contas e transferência myHF.',
      overview: 'A HFM — anteriormente conhecida como HotForex — é uma corretora global desde 2010 em MT4, MT5 e HFM App. Clientes HFM e HotForex utilizam o mesmo portal myHF.',
      rebateUnitNote: 'Todos os valores publicados refletem Rebates Líquidos ao Cliente (USD/lote ou % do spread) com zero markup de spread.',
      existingAccountFlow: {
        supported: 'Compatível via e-mail ao suporte myHF / pedido de troca de Afiliado',
        channel: 'E-mail de Suporte HFM (myHF)',
        fallbackNote: 'Nota: A transferência de afiliado em perfis myHF antigos segue a política de parceiros da HFM.',
      },
    },
  },
  ja: {
    'exness-rebates': {
      seoTitle: 'Exness キャッシュバック・リベート｜口座比較とIB紐付け手順',
      metaDescription: 'ExnessのStandard・Cent・Pro・Raw Spread・Zero口座のキャッシュバックを比較。スプレッド上乗せゼロ、計算機、既存口座のパートナー変更手順を解説。',
      h1: 'Exness キャッシュバック・リベート',
      directAnswer: 'ExnessキャッシュバックはStandard・Standard Cent・Pro・Raw Spread・Zero口座の決済取引ごとにスプレッドや手数料の一部を還元します。スプレッドの上乗せはなく、公式レートはxác nhận theo hợp đồng sàn、支払周期はxác nhận theo hợp đồng sàn、最低出金額はxác nhận theo hợp đồng sàn、新規開設・既存口座のIB変更の両方に対応します。',
      overview: 'Exnessは2008年設立のマルチアセットCFDブローカーでMT4・MT5・Exness Tradeアプリに対応しています。対象法人のパーソナルエリアをIBパートナーに紐付けることで同一条件のままリベートを受け取れます。',
      rebateUnitNote: '掲載数値はすべて顧客純還元レート（USD/ロットまたはスプレッド比率）で、スプレッド上乗せは一切ありません。',
      existingAccountFlow: {
        supported: 'Exnessパートナー変更申請（Partner Change）により対応（Exness審査制）',
        channel: 'Exnessライブチャットまたはサポートメール',
        fallbackNote: '注意：パートナー変更の可否はExnessの判断に委ねられます。却下された場合は別メールアドレスでパートナーリンク（xác nhận theo hợp đồng sàn）から新規登録が必要です。',
      },
    },
    'xm-rebates': {
      seoTitle: 'XM キャッシュバック・リベート｜Standard・Micro・Ultra Low',
      metaDescription: 'XM（XM Global）のStandard・Micro・Ultra Low口座のキャッシュバック条件を比較。リベート計算機、ボーナス規定、既存会員の追加口座IB紐付け手順を解説。',
      h1: 'XM キャッシュバック・リベート',
      directAnswer: 'XMキャッシュバックはStandard・Micro・Ultra Low口座の適格決済ロットごとに取引コストの一部を還元し、スプレッドや約定条件は変わりません。公式レートはxác nhận theo hợp đồng sàn、支払周期はxác nhận theo hợp đồng sàn、最低出金額はxác nhận theo hợp đồng sàn、既存会員は会員ページから追加口座開設でIB紐付けが可能です。',
      overview: 'XM（XM Global）は2009年設立のMT4・MT5対応ブローカーです。Standard/MicroとUltra Lowで還元構造が異なり、ボーナスや最短保有時間規定があるため事前確認が重要です。',
      rebateUnitNote: '掲載数値はすべて顧客純還元レート（USD/ロットまたはスプレッド比率）で、スプレッド上乗せは一切ありません。',
      existingAccountFlow: {
        supported: '会員ページ内の追加口座（Additional Account）開設でパートナーコード紐付けに対応',
        channel: 'XM会員ページ（追加口座）またはサポートメール',
        fallbackNote: '注意：追加口座作成画面にパートナーコード欄が表示されない場合は、入金・取引前にsupport@xm.comへご確認ください。',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Tickmill キャッシュバック・リベート｜Classic・Raw口座ガイド',
      metaDescription: 'TickmillのClassicおよびRaw口座のキャッシュバックを比較。スプレッド・手数料そのまま、リベート計算機、対象規制法人、既存口座のメールIB移管手順を網羅。',
      h1: 'Tickmill キャッシュバック・リベート',
      directAnswer: 'TickmillキャッシュバックはClassicおよびRaw口座の適格決済取引ごとにスプレッドや手数料の一部を還元し、元のRaw手数料や約定力は変わりません。公式レートはxác nhận theo hợp đồng sàn、支払周期はxác nhận theo hợp đồng sàn、最低出金額はxác nhận theo hợp đồng sàn、既存口座はメール申請でIB紐付けを依頼できます。',
      overview: 'Tickmillは2014年設立の低コストCFDブローカーで、MT4・MT5・Tickmill TraderのRaw口座で高い評価を得ています。対象法人（FSA・FSCA等）の事前確認が重要です。',
      rebateUnitNote: '掲載数値はすべて顧客純還元レート（USD/ロットまたはスプレッド比率）で、スプレッド上乗せは一切ありません。',
      existingAccountFlow: {
        supported: 'Tickmillサポートへのメール申請により対応（ブローカー審査制）',
        channel: 'Tickmillカスタマーサポートメール',
        fallbackNote: '注意：すでに他IBに紐付いている口座やFCA/CySEC管轄口座は移管が承認されない場合があります。',
      },
    },
    'hfm-rebates': {
      seoTitle: 'HFM（旧HotForex）キャッシュバック｜Cent・Zero・Pro・Premium',
      metaDescription: 'HFM（旧HotForex）のCent・Zero・Pro・Premium口座のキャッシュバックを比較。リベート計算機、規制法人ルール、既存myHF口座のIB移管手順を詳しく解説。',
      h1: 'HFM（旧HotForex）キャッシュバック',
      directAnswer: 'HFM（旧HotForex）キャッシュバックはCent・Zero・Pro・Premium口座の適格決済取引ごとに取引コストの一部を還元し、スプレッドは増加しません。公式レートはxác nhận theo hợp đồng sàn、支払周期はxác nhận theo hợp đồng sàn、最低出金額はxác nhận theo hợp đồng sàn、新規開設・既存myHFのIB申請に対応します。',
      overview: 'HFM（旧ブランド名HotForex）は2010年設立のグローバルマルチアセットブローカーです。HFM・HotForexどちらの検索ユーザーも同一のmyHFポータルを利用します。',
      rebateUnitNote: '掲載数値はすべて顧客純還元レート（USD/ロットまたはスプレッド比率）で、スプレッド上乗せは一切ありません。',
      existingAccountFlow: {
        supported: 'myHFサポートメールからのアフィリエイト移管申請に対応（HFM審査制）',
        channel: 'HFM（myHF）カスタマーサポートメール',
        fallbackNote: '注意：既存myHFプロフィールのアフィリエイト変更はHFMのパートナー規約に基づき審査されます。',
      },
    },
  },
  zh: {
    'exness-rebates': {
      seoTitle: 'Exness 外汇返佣与返现标准｜账户对比与老账户换挂 IB 指南',
      metaDescription: '详细对比 Exness 标准账户、美分账户、先锋、裸点与零点账户返佣政策，内置返佣计算器、合规监管主体说明及老账户一键换挂 IB 完整步骤。',
      h1: 'Exness 外汇返佣与返现',
      directAnswer: 'Exness 返佣可在标准、美分、先锋、裸点及零点账户每笔合规平仓时返还部分点差或佣金，且绝不增加原始点差。当前官方费率为 xác nhận theo hợp đồng sàn，结算周期 xác nhận theo hợp đồng sàn，最低提现 xác nhận theo hợp đồng sàn，同时支持新开户与老账户申请更换合作伙伴（Partner Change）。',
      overview: 'Exness 成立于 2008 年，支持 MT4、MT5 与 Exness Trade App。将符合条件的个人专区绑定至合作 IB 代码后，点差、杠杆与执行速度完全不变。',
      rebateUnitNote: '所有公开数值均为客户实际净返佣（USD/手或点差比例），全程零点差加点。',
      existingAccountFlow: {
        supported: '支持通过 Exness 更换合作伙伴（Partner Change）申请（以 Exness 审核为准）',
        channel: 'Exness 在线客服或官方支持邮箱',
        fallbackNote: '提示：合作伙伴变更由 Exness 独立审核。若旧专区被拒，可按规则使用新邮箱通过合作链接（xác nhận theo hợp đồng sàn）注册新专区。',
      },
    },
    'xm-rebates': {
      seoTitle: 'XM 外汇返佣与返现标准｜Standard、Micro 与 Ultra Low 账户',
      metaDescription: '查看 XM（XM Global）标准、微型、超低点差与股票账户返佣资格，包含返佣计算器、赠金与持仓时间排除规则，以及老客户开设同名附加账户绑定 IB 步骤。',
      h1: 'XM 外汇返佣与返现',
      directAnswer: 'XM 返佣为标准、微型及超低点差账户的合规平仓手数返还部分交易成本，不改变 XM 原始点差与执行速度。当前商业费率 xác nhận theo hợp đồng sàn，结算周期 xác nhận theo hợp đồng sàn，最低提现 xác nhận theo hợp đồng sàn，老客户可在会员区开设附加账户完成 IB 绑定。',
      overview: 'XM（XM Global）成立于 2009 年，支持 MT4 与 MT5。由于 XM 对标准/微型与超低点差账户定价不同，且对赠金交易和最短持仓有明确限制，绑定前请先核对规则。',
      rebateUnitNote: '所有公开数值均为客户实际净返佣（USD/手或点差比例），全程零点差加点。',
      existingAccountFlow: {
        supported: '支持在 XM 会员区开设附加账户（Additional Account）并填写合作代码',
        channel: 'XM 会员区（附加账户）或客服邮箱',
        fallbackNote: '提示：若开设附加账户时未显示合作代码输入框，请在入金或交易前发邮件至 support@xm.com 确认绑定状态。',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Tickmill 外汇返佣与返现标准｜Classic 与 Raw 账户指南',
      metaDescription: '查询 Tickmill 经典账户与裸点 Raw 账户外汇返佣标准，内置返佣计算器、塞舌尔 FSA 与南非 FSCA 监管主体资格说明及老账户发邮件转挂 IB 流程。',
      h1: 'Tickmill 外汇返佣与返现',
      directAnswer: 'Tickmill 返佣针对经典账户与裸点 Raw 账户的合规平仓返还部分点差或手续费，保持原始低佣金与执行质量不变。当前费率 xác nhận theo hợp đồng sàn，结算周期 xác nhận theo hợp đồng sàn，最低提现 xác nhận theo hợp đồng sàn，老客户可通过官方客服邮箱提交 IB 代码绑定申请。',
      overview: 'Tickmill 成立于 2014 年，以 MT4、MT5 与 Tickmill Trader 的极低 Raw 成本著称。绑定前核对国际监管主体（FSA/FSCA）与欧美受限主体的区别尤为关键。',
      rebateUnitNote: '所有公开数值均为客户实际净返佣（USD/手或点差比例），全程零点差加点。',
      existingAccountFlow: {
        supported: '支持通过注册邮箱发送申请至 Tickmill 客服（以经纪商审核为准）',
        channel: 'Tickmill 官方客户支持邮箱',
        fallbackNote: '提示：Tickmill 会逐笔审核 IB 变更申请，已挂靠其他活跃 IB 或归属 FCA/CySEC 的账户可能无法直接转移。',
      },
    },
    'hfm-rebates': {
      seoTitle: 'HFM（原 HotForex）外汇返佣｜Cent、Zero、Pro 与 Premium',
      metaDescription: '全面对比 HFM（原 HotForex）美分、零点、专业与尊享账户返佣规则，提供返佣计算器、监管实体资格清单以及老账户在 myHF 换挂 IB 代理的操作指南。',
      h1: 'HFM（原 HotForex）外汇返佣',
      directAnswer: 'HFM（原 HotForex）返佣面向美分、零点、专业及尊享账户的合规平仓返还部分交易成本，绝不加点。当前商业费率 xác nhận theo hợp đồng sàn，结算周期 xác nhận theo hợp đồng sàn，最低提现 xác nhận theo hợp đồng sàn，支持新开 myHF 账户及老账户提交代理变更申请。',
      overview: 'HFM（原知名品牌 HotForex）自 2010 年起运营，支持 MT4、MT5 与 HFM App。原 HotForex 客户与 HFM 客户共用同一 myHF 门户。',
      rebateUnitNote: '所有公开数值均为客户实际净返佣（USD/手或点差比例），全程零点差加点。',
      existingAccountFlow: {
        supported: '支持发送邮件至 myHF 客服申请更换 Affiliate / IB 代码（以 HFM 审核为准）',
        channel: 'HFM（myHF）官方支持邮箱',
        fallbackNote: '提示：老 myHF 账户的代理变更需遵循 HFM 合作伙伴政策。',
      },
    },
  },
  ko: {
    'exness-rebates': {
      seoTitle: 'Exness 리베이트 및 캐시백｜계좌별 비교와 IB 변경 가이드',
      metaDescription: 'Exness Standard, Cent, Pro, Raw Spread, Zero 계좌별 리베이트 조건을 비교하세요. 캐시백 계산기, 적격 규제 법인 및 기존 계좌 파트너 변경 절차를 제공합니다.',
      h1: 'Exness 리베이트 & 캐시백',
      directAnswer: 'Exness 리베이트는 Standard, Standard Cent, Pro, Raw Spread, Zero 계좌의 적격 청산 거래마다 스프레드나 수수료 일부를 환급하며 추가 마크업이 없습니다. 공식 요율은 xác nhận theo hợp đồng sàn, 지급 주기 xác nhận theo hợp đồng sàn, 최소 출금액 xác nhận theo hợp đồng sàn이며 신규 가입과 기존 계좌 파트너 변경을 모두 지원합니다.',
      overview: 'Exness는 2008년 설립된 글로벌 멀티에셋 CFD 브로커로 MT4, MT5, Exness Trade 앱을 지원합니다. 적격 개인 영역을 IB 파트너와 연결하면 동일한 스프레드와 체결 속도로 캐시백을 받을 수 있습니다.',
      rebateUnitNote: '모든 공개 요율은 고객 실수령 순 리베이트(USD/랏 또는 스프레드 비율) 기준이며 스프레드 마크업이 없습니다.',
      existingAccountFlow: {
        supported: 'Exness 파트너 변경(Partner Change) 요청 지원 (Exness 승인 정책 따름)',
        channel: 'Exness 라이브 채팅 또는 고객지원 이메일',
        fallbackNote: '중요: 파트너 재지정은 Exness의 재량으로 승인됩니다. 거절 시 파트너 링크를 통해 새 이메일로 신규 개인 영역 등록이 필요할 수 있습니다.',
      },
    },
    'xm-rebates': {
      seoTitle: 'XM 리베이트 및 캐시백｜Standard·Micro·Ultra Low 비교',
      metaDescription: 'XM(XM Global) Standard, Micro, Ultra Low, Shares 계좌의 리베이트 자격을 확인하세요. 캐시백 계산기, 보너스·보유시간 규정 및 기존 회원 추가 계좌 IB 연결 가이드 제공.',
      h1: 'XM 리베이트 & 캐시백',
      directAnswer: 'XM 리베이트는 Standard, Micro, Ultra Low 계좌의 적격 청산 랏에 대해 거래 비용 일부를 환급하며 XM 스프레드와 체결은 동일합니다. 공식 요율 xác nhận theo hợp đồng sàn, 지급 주기 xác nhận theo hợp đồng sàn, 최소 출금액 xác nhận theo hợp đồng sàn이며 기존 회원은 회원 영역에서 추가 계좌 개설로 IB 연동이 가능합니다.',
      overview: 'XM(XM Global)은 2009년 설립된 MT4·MT5 지원 브로커입니다. Standard/Micro와 Ultra Low 요금 체계가 다르며 보너스 및 최소 보유시간 규정이 있으므로 연동 전 확인이 필요합니다.',
      rebateUnitNote: '모든 공개 요율은 고객 실수령 순 리베이트(USD/랏 또는 스프레드 비율) 기준이며 스프레드 마크업이 없습니다.',
      existingAccountFlow: {
        supported: 'XM 회원 영역 내 추가 계좌(Additional Account) 개설 시 파트너 코드 연동 지원',
        channel: 'XM 회원 영역(추가 계좌) 또는 고객지원 이메일',
        fallbackNote: '참고: 추가 계좌 개설 화면에 파트너 코드 입력란이 보이지 않으면 입금·거래 전에 support@xm.com으로 문의하세요.',
      },
    },
    'tickmill-rebates': {
      seoTitle: 'Tickmill 리베이트 및 캐시백｜Classic·Raw 계좌 안내',
      metaDescription: 'Tickmill Classic 및 Raw 계좌의 외환 리베이트 조건을 확인하세요. 캐시백 계산기, 적격 규제 법인(FSA/FSCA) 및 기존 계좌 이메일 IB 이전 절차를 안내합니다.',
      h1: 'Tickmill 리베이트 & 캐시백',
      directAnswer: 'Tickmill 리베이트는 Classic 및 Raw 계좌의 적격 청산 거래에 대해 스프레드나 수수료 일부를 환급하며 기존 Raw 수수료와 체결 속도는 유지됩니다. 공식 요율 xác nhận theo hợp đồng sàn, 지급 주기 xác nhận theo hợp đồng sàn, 최소 출금액 xác nhận theo hợp đồng sàn이며 기존 고객은 이메일로 IB 지정을 요청할 수 있습니다.',
      overview: 'Tickmill은 2014년 설립된 저비용 CFD 브로커로 MT4, MT5, Tickmill Trader의 Raw 계좌로 잘 알려져 있습니다. 연동 전 국제 규제 법인(FSA/FSCA) 여부를 확인하는 것이 중요합니다.',
      rebateUnitNote: '모든 공개 요율은 고객 실수령 순 리베이트(USD/랏 또는 스프레드 비율) 기준이며 스프레드 마크업이 없습니다.',
      existingAccountFlow: {
        supported: 'Tickmill 고객지원 이메일 요청을 통한 IB 지정 지원 (브로커 심사제)',
        channel: 'Tickmill 고객지원 이메일',
        fallbackNote: '참고: Tickmill은 IB 이전 요청을 개별 심사하며 타 활성 IB 연결 계좌나 FCA/CySEC 법인 계좌는 거절될 수 있습니다.',
      },
    },
    'hfm-rebates': {
      seoTitle: 'HFM(구 HotForex) 리베이트｜Cent·Zero·Pro·Premium 안내',
      metaDescription: 'HFM(구 HotForex) Cent, Zero, Pro, Premium 계좌의 캐시백을 비교하세요. 리베이트 계산기, 규제 법인 규정 및 기존 myHF 계좌의 IB 이전 방법을 제공합니다.',
      h1: 'HFM (HotForex) 리베이트 & 캐시백',
      directAnswer: 'HFM(구 HotForex) 리베이트는 Cent, Zero, Pro, Premium 계좌의 적격 청산 거래마다 거래 비용 일부를 환급하며 추가 스프레드가 없습니다. 공식 요율 xác nhận theo hợp đồng sàn, 지급 주기 xác nhận theo hợp đồng sàn, 최소 출금액 xác nhận theo hợp đồng sàn이며 신규 가입과 기존 myHF 이전 요청을 지원합니다.',
      overview: 'HFM(구 브랜드명 HotForex)은 2010년부터 운영 중인 글로벌 멀티에셋 브로커입니다. HFM 및 기존 HotForex 고객 모두 동일한 myHF 포털을 사용합니다.',
      rebateUnitNote: '모든 공개 요율은 고객 실수령 순 리베이트(USD/랏 또는 스프레드 비율) 기준이며 스프레드 마크업이 없습니다.',
      existingAccountFlow: {
        supported: 'myHF 고객지원 이메일을 통한 Affiliate 이전 요청 지원 (HFM 승인 정책 따름)',
        channel: 'HFM(myHF) 고객지원 이메일',
        fallbackNote: '참고: 기존 myHF 프로필의 제휴사 변경은 HFM 파트너 정책에 따라 심사됩니다.',
      },
    },
  },
};

export function getLocalizedBrokers(locale: Locale): BrokerData[] {
  if (locale === 'en') {
    return enBrokers;
  }
  const localeMap = OVERRIDES[locale] ?? {};
  return enBrokers.map((base) => {
    const ov = base.slug === 'vantage-rebates' ? VANTAGE_OVERRIDES[locale] : localeMap[base.slug];
    const partnerLink =
      locale === 'vi' && base.slug === 'hfm-rebates'
        ? 'https://www.hfm.com/sv/vn/?refid=30611541'
        : base.partnerLink;

    if (locale === 'vi') {
      const merged = ov ? { ...base, ...ov } : { ...base };
      return {
        ...merged,
        partnerLink,
        existingAccountFlow: {
          ...base.existingAccountFlow,
          ...(ov?.existingAccountFlow ?? {}),
          emailTemplate: base.existingAccountFlow.emailTemplate,
        },
      };
    }

    const gen = buildLocalizedBrokerDetails(locale, base);
    return {
      ...base,
      ...(ov ?? {}),
      partnerLink,
      directAnswer: gen.directAnswer,
      newAccountSteps: gen.newAccountSteps,
      faqs: gen.faqs,
      payoutFrequency: gen.payoutFrequency,
      existingAccountFlow: {
        ...base.existingAccountFlow,
        ...(ov?.existingAccountFlow ?? {}),
        steps: gen.existingAccountSteps,
        emailTemplate: base.existingAccountFlow.emailTemplate,
      },
    };
  });
}

export function getLocalizedBrokerBySlug(locale: Locale, slug: string): BrokerData {
  const list = getLocalizedBrokers(locale);
  const found = list.find((b) => b.slug === slug);
  if (!found) {
    throw new Error(`Broker not found: ${slug}`);
  }
  return found;
}
