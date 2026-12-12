# Global Forex Rebate — Phân Tích Đối Thủ Nhịp 1: Exness (Encoder SEO & Decoder/GEO)

> **Phạm vi**: Nghiên cứu khung chuẩn trên 3 đối thủ độc lập (đã loại RebateKingFX do trùng nền tảng với CashbackForex) cho sàn **Exness** (một trong 4 sàn cốt lõi: Exness, XM, Tickmill, HFM).  
> **Cổng chống bịa đặt (Zero-Hallucination Gate)**: Mọi số liệu, nhận định và trích dẫn dưới đây đều xuất phát trực tiếp từ HTML thật và JSON đầu ra của `claude-seo v2.7.1`. Không suy đoán Search Volume, KD, traffic hay tỷ lệ rebate. Các trường không có dữ liệu ghi rõ `n/a`; dữ liệu rebate thực tế của dự án để trạng thái `[TO CONFIRM]`.

---

## 1. Phạm vi & Nhật ký thu thập (Audit Scope & Fetch Log)

- **Ngày thu thập**: `2026-12-02`
- **Công cụ thực thi**: `claude-seo v2.7.1` (`fetch_page.py --render auto`, `page_checks.py`, `parse_html.py`, `metadata_template.py`) chạy qua Python 3.12 (Cloudflare WARP toàn hệ thống).
- **Thư mục bằng chứng thô**: `reports/evidence/` (gồm file HTML gốc, `*_fetch.json`, `*_headers.json`, `*_page_checks.json`, `*_parse_html.json`, `*_metadata_template.json`, `*_robots.txt`, và `deep_audit_extract.json`).

| Đối thủ | URL phân tích | HTTP Status | Render Mode | Kích thước HTML | Word Count | Số bảng `<table>` | Block JSON-LD | `robots.txt` (AI Crawlers) |
|---|---|---:|---|---:|---:|---:|---:|---|
| **CashbackForex** | `https://www.cashbackforex.com/brokers/exness-rebates-498` | `200` | `raw` (`is_spa: false`) | 453,489 bytes | 2,408 | 6 | 2 | `200` — Mở toàn bộ (`User-Agent: *`, chỉ chặn `/admin/`) |
| **GlobeGain** | `https://globegain.com/brokers/exness/rebates` | `200` | `raw` (`is_spa: false`) | 26,595 bytes | 275 | 1 | 0 *(Microdata)* | `200` — Mở toàn bộ (chỉ chặn `*myglobe*`, `/blog/wp-*`) |
| **PaybackFX** | `https://www.paybackfx.com/brokers/exness/22` | `200` | `raw` (`is_spa: false`) | 79,490 bytes | 1,525 | 9 | 1 (`@graph` 4 node) | `200` — Mở toàn bộ (`User-agent: *`, `Allow: /`) |

---

## 2. Tóm tắt điều hành (Executive Summary)

Không có đối thủ nào làm tốt đồng đều cả 3 yếu tố **E-E-A-T**, **GEO/Schema** và **Conversion/SXO (đặc biệt là luồng đổi IB cho tài khoản cũ)**. Mỗi đối thủ đang thắng ở 1 mảnh ghép và hổng rõ rệt ở 2 mảnh còn lại:

- **CashbackForex** mạnh nhất về **E-E-A-T** (3 tầng biên tập có tiểu sử rõ: Author / Editor / Fact-checker, ngày cập nhật, Advertising Disclosure, FXVerify 105 reviews, ghi rõ pháp nhân Exness hợp lệ: FSCA/FSA/FSC và vùng cấm EEA/UK/AU/NZ/MY/HK) và có **Calculator**. Tuy nhiên, trang nặng (453 KB), lỗi SEO cơ bản (Title chỉ 14 ký tự, thiếu Open Graph, skip heading H2→H4), 6 bảng đều **không có `<thead>`/`<th>`**, JSON-LD `BreadcrumbList` dính lỗi URL (`//` và mục cuối trỏ về trang chủ), và 60 từ đầu ngập badge UI nên rất kém cho AI trích dẫn trực diện.
- **GlobeGain** có nội dung quá mỏng (**275 từ**), **0 JSON-LD**, không có Calculator, không có Risk Warning toàn trang và bảng rebate thiếu cột `Raw Spread` / để trống nhiều ô. Tuy nhiên, đây là **đối thủ duy nhất** làm xuất sắc **luồng Đổi IB cho khách hàng đã có tài khoản Exness** ngay trên trang (hướng dẫn 2 bước + mẫu email có sẵn nút 1-click Copy gửi `support@exness.com` + hướng dẫn phương án dự phòng mở email mới nếu Exness từ chối).
- **PaybackFX** sạch nhất về **kiến trúc Schema JSON-LD `@graph`** (`WebPage` → `Service` + `Organization` + `FinancialService` trỏ đúng `https://www.exness.com/`), bảng tỷ lệ rebate chính chuẩn semantic (`<thead>` + `<tbody>` + 6 `<th>`), có **Calculator nhúng trực tiếp** và có mục `H2: FAQ` (6 câu `H3`). Điểm yếu: thiếu `FAQPage` & `BreadcrumbList` schema dù đã có nội dung FAQ, 60 từ đầu chỉ định nghĩa chung "forex rebate là gì" thay vì trả lời thẳng tỷ lệ Exness, giấu danh sách quốc gia loại trừ sau anchor text chung chung (`"here"`), thiếu tên tác giả/ngày cập nhật, và **không có hướng dẫn đổi IB tài khoản cũ** ngay trên trang.

**Cơ hội vượt đối thủ trực tiếp cho dự án của bạn**: Kết hợp **4 mảnh ghép tốt nhất mà chưa đối thủ nào gom đủ trên 1 trang**:
1. Khối **Direct Answer 60 từ đầu** trả lời thẳng tỷ lệ/điều kiện/tần suất chi trả của Exness (vượt cả 3).
2. **Bảng HTML sạch semantic** (`<thead>`/`<th>`, đầy đủ mọi loại tài khoản & đơn vị rõ ràng) + **JSON-LD `@graph` đầy đủ** (`WebPage` + `Service` + `FinancialService` + `BreadcrumbList` + `FAQPage`).
3. **E-E-A-T & Điều kiện minh bạch** (pháp nhân Exness hợp lệ, vùng hạn chế, ngoại lệ EXD-Cashback/churning, phí rút/mức rút tối thiểu, tác giả + ngày cập nhật + Risk Warning).
4. **Conversion & SXO hoàn chỉnh**: Nhúng **Rebate Calculator** + tách rõ **2 tab/luồng song song (Mở tài khoản mới vs Đổi IB tài khoản cũ kèm mẫu email Copy 1-click)**.

---

## 3. So sánh Trục 1 — Encoder SEO

| Tiêu chí | CashbackForex | GlobeGain | PaybackFX | Dẫn chứng HTML / Script (`page_checks.py` & `parse_html.py`) |
|---|---|---|---|---|
| **Cấu trúc URL & Canonical** | `/brokers/exness-rebates-498` (self-canonical, 24 `hreflang`) | `/brokers/exness/rebates` (self-canonical, sạch nhất, không dính ID số) | `/brokers/exness/22` (self-canonical, 18 `hreflang`, có ID số `/22`) | `canonical_status: "self"` ở cả 3 trang (`*_page_checks.json`) |
| **Title & Meta Description** | Title: `"Exness Rebates"` (**14 ký tự** — bị gắn cờ `title-too-short`); Meta: 122 ký tự (`templated: false`) | Title: `"Exness Rebates – Get the Best Cashback in Forex \| GlobeGain"` (**59 ký tự**); Meta: 133 ký tự (có emoji `📈`, bị cờ `brand-suffix-in-description`) | Title: `"EXNESS Rebates & Cashback \| Highest Rebate Rates"` (**48 ký tự**); Meta: **75 ký tự** (ngắn, `templated: false`) | `page_checks.py` & `metadata_template.py` |
| **Heading Hierarchy (H1–H4)** | 1 H1 (`Exness Rebates`), 8 H2, nhảy cấp **H2 → H4** (`heading_level_skips: 2`, lỗi `heading-level-skip`) | 1 H1 (`Exness Cashback Rebates`), 2 H2 (`Exness Rebates Specification`, `Instruction for Existing Clients`), không skip cấp | 1 H1 (`EXNESS Rebates`), 10 H2, 6 H3 dưới `H2: FAQ`, cấu trúc logic, không skip cấp | `heading_level_skips`: CBF `2`, GG `0`, PFX `0` |
| **Internal & External Links** | **152 internal** / **50 external** (hub-spoke đầy đủ: Review, User Reviews, Forum Posts 145, Calculator, Setup Cashback) | **73 internal** / **10 external** (điều hướng Review, Rebates, Customer Reviews, TOC nội trang) | **34 internal** / **11 external** (gọn nhất, có link tới `/tools/rebate-calculator/exness/22`; dính lỗi `generic-anchor-text` vì dùng chữ `"here"`) | `parse_html.py` (`links.internal` / `links.external`) & `page_checks.py` |
| **Bảng HTML (`<table>`)** | 6 thẻ `<table>`, **0 thẻ `<th>`**, không có `<thead>`, lặp lại cùng bảng tỷ lệ 5 lần (1 tổng + 4 theo từng loại TK) | 1 thẻ `<table>`, có `<thead>`, `<tbody>`, **5 `<th>`**, nhưng nhiều ô trống và thiếu cột `Raw Spread` | 9 thẻ `<table>`; Table #0 chuẩn nhất (`<thead>`, `<tbody>`, **6 `<th>`**); các bảng #1–#7 không `<th>`, Table #2 rỗng (0 dòng), Table #8 Spreads toàn dấu `'-'` | `deep_audit_extract.json` (`tables`) |
| **Tín hiệu E-E-A-T** | **Mạnh nhất**: Author + Editor + Fact-checker có tiểu sử (Clear Markets Ltd, CySEC exp), `Last updated: 02 Dec, 2026`, Advertising Disclosure, FXVerify 105 reviews, có Risk Warning, nêu rõ 3 pháp nhân hợp lệ (FSCA, FSA, FSC) | **Yếu**: Có `Written by Christine Richards` và `Updated: December 2, 2026`, nhưng **không có tiểu sử tác giả, không có Risk Warning toàn trang**, không nêu regulator hay disclosure | **Trung bình**: Có Risk Warning cuối trang, liệt kê 7 regulator (`CMA, CySEC, FSCA, CBCS, FSC, FCA, FSA`), nhưng **thiếu tác giả, người kiểm duyệt và ngày cập nhật** | Trích trực tiếp từ HTML (`deep_audit_extract.json`) |
| **Lỗi kỹ thuật On-Page (47 checks)** | **7 lỗi** (5 Medium: `title-too-short`, `images-missing-alt`, `images-missing-dimensions`, `links-without-text`, `missing-open-graph`; 2 Low: `heading-level-skip`, `wide-dom-node`) | **3 lỗi** (3 Medium: `images-missing-dimensions`, `first-image-lazy-loaded`, `links-without-text`) | **3 lỗi** (1 Medium: `first-image-lazy-loaded`; 2 Low: `generic-anchor-text`, `wide-dom-node`) | `*_page_checks.json` (`checks_run: 47`, `not_checked: []`) |
| **Conversion & SXO** | **Calculator**: Có nhúng ngay trên trang (`Calculate`). **Tách luồng Mới vs Cũ**: Không tách inline (đẩy sang trang phụ `/brokers/498/exness/setup-rebates`). **CTA chính**: `Visit Exness`, `Open Account`, `Setup Cashback`. | **Calculator**: Không có. **Tách luồng Mới vs Cũ**: **Tốt nhất** — tách trực tiếp inline mục `Instruction for Existing Clients` + mẫu email + nút Copy 1-click gửi `support@exness.com`. **CTA chính**: `Open account`, `Demo account`, `Start trading`. | **Calculator**: Có nhúng ngay trên trang (`#calculator-block`: Units PIPS/USD, Lots, Trades/Day) + trang tool riêng. **Tách luồng Mới vs Cũ**: Không tách luồng chi tiết (chỉ nhắc 1 câu). **CTA chính**: `Sign Up For Free` (`/login/register`), `Rebate Calculator`. | `deep_audit_extract.json` (`calc_signals`, `ctas_top25`, `main_text_sample_2500`) |
| **Search Volume / KD / Traffic** | `n/a` | `n/a` | `n/a` | Không có API dữ liệu tìm kiếm ngoài (tuân thủ Zero-Hallucination Gate) |

---

## 4. So sánh Trục 2 — Decoder / GEO (AI Search & Answer Engines)

| Tiêu chí | CashbackForex | GlobeGain | PaybackFX | Dẫn chứng HTML / JSON-LD |
|---|---|---|---|---|
| **60 từ đầu sau H1 (Direct Answer?)** | **Không đạt**: 60 từ đầu chỉ là badge UI (`Tested with a Live Account`, `4.7`, `105 reviews`, nút `Visit Exness`, `Setup Cashback`) và tên tác giả — không có thông tin tỷ lệ/điều kiện rebate. | **Không đạt**: 60 từ đầu chỉ gồm ngày cập nhật, tên tác giả, điểm `4.6`, nút `Open account`, tab điều hướng và mục lục lặp lại 2 lần (`Contents`). | **Đạt một phần (chưa tối ưu)**: Mở đầu bằng câu định nghĩa sạch, dễ trích dẫn (`"Forex rebates (or cashback) is cash you get back..."`), nhưng nói chung chung về khái niệm rebate thay vì trả lời thẳng tỷ lệ & điều kiện của **Exness**. | `deep_audit_extract.json` (`first_80_words_from_h1`) |
| **Độ sạch bảng dữ liệu (AI Parseability)** | **Thấp**: Không có `<thead>`/`<th>`, lặp bảng 5 lần dễ gây nhiễu chunking; nhưng có đơn vị rõ (`20.00% Of The Spread`, `Up to $112.50 Per Lot`). | **Trung bình - Thấp**: Semantic `<table>/<thead>/<th>` đúng chuẩn, nhưng chỉ ghi `26.4 %` **không ghi rõ % của spread hay commission**, nhiều ô để trống, thiếu cột `Raw Spread`. | **Cao nhất ở bảng chính**: Table #0 có `<thead>/<tbody>/<th>`, 5 cột tài khoản (`Standard`, `Pro`, `Raw Spread`, `Zero`, `Standard Plus`), đơn vị rõ (`30% Of The Spread`, `Up to $168.75 per lot`). Nhược điểm: có 1 bảng rỗng (Table #2) và bảng Spreads toàn dấu `'-'`. | `deep_audit_extract.json` (`tables`) |
| **Mật độ & độ rõ Thực thể (Entities)** | **Cao**: Exness, 4 loại TK (`Standard`, `Standard Cent`, `Raw Spread`, `Zero`), 3 pháp nhân hợp lệ (`FSCA`, `FSA`, `FSC`), nhóm sản phẩm, Clear Markets Ltd, FXVerify. | **Thấp**: Exness, 4 cột TK (`Standard`, `Standard Cent`, `Pro`, `Zero`), `Accrual Period: daily`, mã IB `ll18ehwbyi`, email `support@exness.com`. Thiếu hoàn toàn regulator và pháp nhân. | **Cao**: EXNESS (founded 2008, Cyprus, Market Maker), 7 regulator, 5 loại TK (`Standard`, `Pro`, `Raw Spread`, `Zero`, `Standard Plus`), MT4/MT5/Exness Trade App, danh sách tiền tệ & cổng nạp rút. | `deep_audit_extract.json` (`kw_checks`, `tables`, `jsonld`) |
| **JSON-LD Schema (`@type`, tính hợp lệ, độ khớp)** | 2 block hợp lệ cú pháp: `BreadcrumbList` + `AggregateRating` (`4.52`, `105 reviews`). **Lỗi logic**: URL bị dấu `//`, `ListItem` vị trí 4 (`Exness`) trỏ nhầm về trang chủ `/`, `sameAs` trỏ link nội bộ thay vì `exness.com`. Thiếu `Service`, `FAQPage`. | **0 block JSON-LD**. Chỉ có Microdata `BreadcrumbList` + `ListItem`. Thiếu hoàn toàn thực thể dịch vụ, broker, tổ chức và FAQ. | **Tốt nhất**: 1 `@graph` liên kết chặt `WebPage` → `Service` (`#cashback-service`) + `Organization` (`#organization`) + `FinancialService` (`#broker`, `url: https://www.exness.com/`). **Thiếu**: `FAQPage` (dù có 6 câu H3 FAQ) và `BreadcrumbList`. | `deep_audit_extract.json` (`jsonld`, `microdata_types`) |
| **AI Crawler Access (`robots.txt`)** | Mở (`User-Agent: *`, chỉ `Disallow: /admin/`). Không chặn `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`. | Mở (`User-agent: *`, chỉ chặn `*myglobe*`, `/blog/wp-*`). Không chặn AI crawlers. | Mở (`User-agent: *`, `Allow: /`). Không chặn AI crawlers. | `*_robots.txt` |
| **Lỗ hổng thông tin chưa trả lời rõ (Information Gaps)** | Không có hướng dẫn đổi IB cho tài khoản cũ ngay trên trang; không nêu phí rút rebate; không ghi rõ chính sách holding time / scalping; không giải thích cụ thể `* Some exclusions may apply`. | Không giải thích `26.4 %` tính trên spread hay commission; không có cột `Raw Spread`; ghi `Restrictions: no` (mâu thuẫn với thực tế vùng cấm EEA/UK và pháp nhân Exness); thiếu mức rút tối thiểu, phí rút, cổng rút, risk warning. | Không có hướng dẫn từng bước đổi IB tài khoản Exness cũ; giấu danh sách quốc gia loại trừ và bảng chi tiết sau link `"here"`; không nêu mức rút tối thiểu, phí rút và pháp nhân Exness nào được/không được nhận rebate. | Đối chiếu trực tiếp HTML & mục `Notes` |

---

## 5. Hồ sơ phân tích chi tiết từng đối thủ

### 5.1. CashbackForex — `https://www.cashbackforex.com/brokers/exness-rebates-498`
- **`seo-page` (47 checks)**: 0 Critical, 0 High, 5 Medium (`title-too-short` 14 ký tự, `images-missing-alt`, `images-missing-dimensions`, `links-without-text`, `missing-open-graph`), 2 Low (`heading-level-skip` H2→H4, `wide-dom-node`). Word count: `2,408`; Internal links: `152`; External links: `50`; `hreflang`: `24`.
- **`seo-schema`**: Có `BreadcrumbList` và `AggregateRating`. Phát hiện 3 lỗi chất lượng dữ liệu: (1) `https://www.cashbackforex.com//` có hai dấu gạch chéo; (2) mục cuối `BreadcrumbList` (`Exness`) đặt `"item": "https://www.cashbackforex.com/"` thay vì URL trang hiện tại; (3) `AggregateRating.itemReviewed.sameAs` trỏ tới trang review nội bộ thay vì website chính thức của Exness.
- **`seo-geo` & SXO**:
  - *Trích 60 từ đầu sau H1*: `"Exness Rebates Tested with a Live Account Instant Withdrawals Reported by Users Cryptocurrencies Available for Trading 4.7 (Score details) Overall rating 4.5 ( 105 reviews ) User Rating Visit Exness Setup Cashback Submit Review Rebates Review User Reviews ( ) Forum Posts 145 Written by Alexandreas Kourris..."` → Hoàn toàn không có câu trả lời trực diện cho AI trích dẫn.
  - *Điểm sáng đáng học*: Mục `Notes` nêu đích danh vùng không chấp nhận (`EEA/UK/AU/NZ/MY/HK`), 3 pháp nhân được trả rebate (`South Africa FSCA`, `Seychelles FSA`, `British Virgin Islands FSC`), và ngoại lệ `EXD-Cashback`. Có 2 tùy chọn thanh toán ghi rõ: `Direct to broker account (Daily)` và `Monthly Cash Back (by the 15th/12th)`.

### 5.2. GlobeGain — `https://globegain.com/brokers/exness/rebates`
- **`seo-page` (47 checks)**: 0 Critical, 0 High, 3 Medium (`images-missing-dimensions`, `first-image-lazy-loaded`, `links-without-text`), 0 Low. Word count: `275` (**mỏng**, dưới ngưỡng trang dịch vụ/review chi tiết). `metadata_template.py` cảnh báo nhẹ `brand-suffix-in-description` (lặp chữ `GlobeGain` trong meta description). Internal links: `73`; External links: `10`.
- **`seo-schema`**: Không có JSON-LD (`0` block). Chỉ dùng Microdata `BreadcrumbList` + `ListItem`.
- **`seo-geo` & SXO**:
  - *Trích 60 từ đầu sau H1*: `"Exness Cashback Rebates Exness Cashback Rebates Updated: December 2, 2026 7692 Written by Christine Richards GlobeGain rating: 4.6 Open account Demo account Visit Review Rebates Customer Reviews Start trading Rebates Review Rebates Customer Reviews Contents Exness Rebates Specification Instruction for Existing Clients..."` → Lặp H1 và lặp `Contents` 2 lần (bản desktop + mobile).
  - *Điểm sáng đáng học*: Mục `Instruction for Existing Clients` trình bày trực diện nhất thị trường — tách rõ kịch bản **Đã có tài khoản** (mẫu email + nút Copy gửi `support@exness.com` kèm mã IB) và kịch bản **Exness từ chối chuyển IB** (mở đăng ký mới bằng email mới qua link đối tác).

### 5.3. PaybackFX — `https://www.paybackfx.com/brokers/exness/22`
- **`seo-page` (47 checks)**: 0 Critical, 0 High, 1 Medium (`first-image-lazy-loaded`), 2 Low (`generic-anchor-text`, `wide-dom-node`). Word count: `1,525`; Internal links: `34`; External links: `11`; `hreflang`: `18`.
- **`seo-schema`**: 1 JSON-LD `@graph` sạch, chuẩn thực thể (`WebPage`, `Service`, `Organization`, `FinancialService` với `"url": "https://www.exness.com/"`). Thiếu `FAQPage` (dù có 6 câu hỏi H3 dưới `H2: FAQ`) và `BreadcrumbList`.
- **`seo-geo` & SXO**:
  - *Trích 60 từ đầu sau H1*: `"EXNESS Rebates and Cashback Forex rebates (or cashback) is cash you get back (ie cash-back) for each trade you make. Just like with any cashback, you get paid back for performing your regular transactions with the service (a forex broker in our case) and get paid back part of the cost you’re being charged by EXNESS."` → Sạch, không dính UI rác, nhưng là đoạn giải thích đại cương chứ chưa chốt tỷ lệ & điều kiện Exness ngay lập tức.
  - *Điểm sáng đáng học*: Bảng tỷ lệ Table #0 chuẩn semantic (`<thead>/<tbody>/<th>`) với đủ 5 loại tài khoản, có **Calculator nhúng trực tiếp** (`#calculator-block`) và cụm `H2: FAQ` trả lời 6 câu hỏi phổ biến nhất.

---

## 6. Blueprint đề xuất cho trang Broker Rebate của dự án (Khung chuẩn rút ra từ Nhịp 1)

1. **Cấu trúc URL & Meta chuẩn**:
   - URL sạch không dính ID số: `/brokers/exness-rebates/` (hoặc `/brokers/exness/rebates/`).
   - Title (50–60 ký tự): `Exness Rebates & Cashback Rates ([TO CONFIRM]) | [Brand]`
   - Meta description (135–155 ký tự): Nêu thẳng mức cashback `[TO CONFIRM]`, tần suất chi trả `[TO CONFIRM]`, hỗ trợ tài khoản mới & đổi IB tài khoản cũ, không lặp tên brand thừa và không dùng emoji dư thừa.
   - Đầy đủ Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) và không lazy-load ảnh đầu tiên (LCP).

2. **Khối Direct Answer (60 từ đầu ngay dưới H1 — thắng tuyệt đối về GEO)**:
   - Đặt 1 đoạn tóm tắt tự chứa (*self-contained answer block*) 45–60 từ ngay dưới `<h1>Exness Rebates & Cashback</h1>`:
     - Trả lời thẳng: Mức hoàn phí cho từng nhóm tài khoản (`Standard / Cent: [TO CONFIRM]`, `Raw Spread / Zero / Pro: [TO CONFIRM]`), không tăng spread/commission, lịch chi trả `[TO CONFIRM]`, mức rút tối thiểu `[TO CONFIRM]`, và hỗ trợ cả tài khoản mới lẫn chuyển IB tài khoản cũ.

3. **Bảng tỷ lệ Rebate chuẩn Semantic HTML (chỉ 1 bảng chính sạch cho AI + responsive CSS, không lặp 5 bảng như CashbackForex)**:
   - Dùng đầy đủ `<table>`, `<thead>`, `<tbody>`, `<th scope="col">`, `<th scope="row">`.
   - Cột bắt buộc: `Asset Class` | `Standard` | `Standard Cent` | `Pro` | `Raw Spread` | `Zero` — mọi ô ghi rõ **đơn vị** (`% of spread` hoặc `USD/lot`, không ghi `%` mơ hồ như GlobeGain). Giá trị dự án hiện để `[TO CONFIRM]`.

4. **Khối Conversion & SXO 2-trong-1 (kết hợp điểm mạnh PaybackFX + GlobeGain)**:
   - **Widget Calculator nhúng trực tiếp** ngay dưới bảng tỷ lệ (chọn Loại tài khoản, Cặp tiền/Sản phẩm, Khối lượng lot/tháng → ra ước tính rebate tháng/năm).
   - **Khối 2 Tab tách luồng rõ ràng**:
     - *Tab 1 — Mở tài khoản Exness mới*: Link đăng ký đối tác `[TO CONFIRM]` + 3 bước gắn tài khoản vào Dashboard.
     - *Tab 2 — Đã có tài khoản Exness (Đổi mã IB)*: Hướng dẫn từng bước gửi yêu cầu chuyển partner + **khung mẫu email / Live Chat có nút 1-click Copy** kèm mã IB `[TO CONFIRM]` + phương án dự phòng nếu Exness từ chối chuyển.

5. **Khối Điều kiện, Ngoại lệ & E-E-A-T (lấp toàn bộ Information Gaps của cả 3 đối thủ)**:
   - Nêu rõ **inline** (không giấu sau anchor `"here"`): Pháp nhân Exness áp dụng (`FSA / FSCA / FSC` `[TO CONFIRM]`), vùng không hỗ trợ (`EEA/UK/...` `[TO CONFIRM]`), ngoại lệ (`EXD-Cashback`, bonus, churning/holding time `[TO CONFIRM]`), lịch chi trả, mức rút tối thiểu `[TO CONFIRM]`, phí rút `[TO CONFIRM]`.
   - Khối E-E-A-T gọn dưới bài hoặc cuối trang (không đẩy lên 60 từ đầu): Tác giả + Người kiểm duyệt dữ liệu có tiểu sử, ngày `Last Updated`, Advertising Disclosure minh bạch, và Risk Warning chuẩn CFD.

6. **Kiến trúc Schema JSON-LD `@graph` đề xuất**:
   - Gom 1 block `@graph` duy nhất gồm 5 node liên kết `@id`: `WebPage`, `BreadcrumbList` (URL sạch không lỗi `//`), `Service` (dịch vụ Exness Rebate), `Organization` (thương hiệu của bạn), `FinancialService` (Exness với `url: "https://www.exness.com/"` và `sameAs` chính thức), và `FAQPage` khớp 100% với mục FAQ hiển thị trên trang. Các giá trị thực tế của thương hiệu/tỷ lệ giữ trạng thái `TO CONFIRM` trong tài liệu thiết kế, chỉ đưa dữ liệu đã xác thực vào JSON-LD live.

---

## 7. Phụ lục — Danh mục `n/a` & Tệp bằng chứng thô

### Các trường ghi nhận `n/a` (không tự bịa)
- **Search Volume / Keyword Difficulty (KD) / Organic Traffic / Domain Rating (DR)**: `n/a` — Không kết nối API ngoài (`DataForSEO` / `Ahrefs` / `GSC`).
- **Tỷ lệ rebate, mã IB, mức rút tối thiểu, phí rút của dự án**: `[TO CONFIRM]` — Chờ bạn cung cấp số liệu thật của hệ thống.
- **Core Web Vitals thực tế (CrUX / PSI field data)**: `n/a` — Không chạy Google PSI API trong phạm vi Nhịp 1.

### Danh sách file bằng chứng đã lưu tại `reports/evidence/`
- HTML gốc: `cashbackforex_exness.html`, `globegain_exness.html`, `paybackfx_exness.html`
- Log fetch & headers: `*_fetch.json`, `*_headers.json`
- Kết quả `claude-seo`: `*_page_checks.json`, `*_parse_html.json`, `*_metadata_template.json`
- Quyền AI Crawler: `cashbackforex_robots.txt`, `globegain_robots.txt`, `paybackfx_robots.txt`
- Tổng hợp trích xuất DOM/GEO/SXO: `deep_audit_extract.json`
