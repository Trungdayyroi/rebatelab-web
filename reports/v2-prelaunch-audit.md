# RebateLab.org (v2 CafeF Overhaul) — Báo Cáo Kiểm Toán Độc Lập Trước Launch

> **Vai trò**: Senior Technical SEO, GEO & Conversion Auditor (độc lập)  
> **Chế độ thực thi**: **READ-ONLY TUYỆT ĐỐI** — 0 file bị chỉnh sửa trong `src/`, `public/`, `functions/`, `scripts/` (`git status` sạch, nhánh `v2-cafef-overhaul`, commit mới nhất `c04d009`)  
> **Ngày kiểm toán**: 2026-12-13  
> **Đối tượng kiểm toán**: 38/38 trang HTML trong `dist/` (19 cặp song ngữ `en` / `vi`), `sitemap-index.xml`, `sitemap-0.xml`, `robots.txt`, `llms.txt`, `_redirects`, `functions/api/register.ts`, `scripts/verify-zero-placeholders.mjs`, và mã nguồn đối chiếu trong `src/`  
> **Bộ công cụ đã chạy**: `claude-seo v2.7.1` (`page_checks.py` 38/38 trang, `metadata_template.py` 38/38 cặp), script kiểm toán tĩnh (`scan.py`, `q1.py`, `ld.py`, `deep_audit.py`), `node scripts/verify-zero-placeholders.mjs`, và Playwright Chromium thực tế trên Desktop (`1440×900`) & Mobile (`390×844`) cả warm-cache lẫn cold-cache  
> **Bản đối chiếu v1**: [`reports/opus-5-5-prelaunch-audit.md`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/reports/opus-5-5-prelaunch-audit.md) (90 trang / 10 ngôn ngữ, 11 lỗi P0 chặn launch)

---

## 0. Phán Quyết Tổng Quan & Bảng Điểm So Sánh v1 → v2

### ✅ PHÁN QUYẾT: **SẴN SÀNG LAUNCH CLOUDFLARE PAGES (GO — 0 Lỗi P0 Chặn Launch)**

Bản overhaul `v2-cafef-overhaul` đã giải quyết dứt điểm **11/11 lỗi P0** của bản audit v1. Toàn bộ 38/38 trang vượt qua `claude-seo page_checks.py` với **0 phát hiện (0/1.710 check)**, **0 placeholder**, **0 rò rỉ nội bộ**, **100% khớp SSOT affiliate 3 sàn**, **0px tràn khung ngang trên Mobile**, và cơ chế **Anti-Lead-Loss** hoạt động đúng chuẩn ở mọi kịch bản lỗi API.

Quá trình kiểm toán khắt khe phát hiện **0 lỗi 🔴 P0**, **6 lỗi 🟠 P1** (nhẹ, không chặn launch nhưng ảnh hưởng độ hoàn thiện dữ liệu/song ngữ — tổng thời gian vá ước tính ~15 phút, khuyến nghị hotfix ngay trước khi đẩy hoặc trong Tuần 1 sau launch) và **8 điểm 🟢 P2** tối ưu dài hạn.

### Bảng Điểm 5 Trục So Sánh Trực Tiếp v1 → v2

| Trục kiểm toán | Điểm v1 (`/10`) | Điểm v2 (`/10`) | Biến động | Cơ sở chấm điểm v2 (khắt khe, có trừ điểm thực tế) |
|---|:---:|:---:|:---:|---|
| **1. Technical SEO** | **7.5** | **9.3** | **+1.8** | 38/38 trang đạt **0 findings** trên `page_checks.py` (45 check/trang), 19/19 cặp `hreflang` đối xứng 100%, `sitemap-0.xml` đủ 38 `<loc>` + `<lastmod>` + 114 `xhtml:link`, 0 link nội bộ 404, 0 ảnh thiếu `alt`/`width`/`height`, 0 HTML dev comment, `Organization` thống nhất 38/38. Trừ `-0.7` vì: tải lạnh trang `vi` gọi 15–16 file `.woff2` (24 request, 425 KB chưa nén / ~325 KB Gzip), `WebPage.isPartOf` trỏ `#organization` thay vì `#website`, 6 bài Guide thiếu `ogType="article"`. |
| **2. GEO (AI Search & Schema)** | **4.0** | **9.0** | **+5.0** | 0 `[TO CONFIRM]` trong HTML/JSON-LD/`llms.txt`; Direct Answer 41–63 từ giàu số liệu thật ở cả 6 trang sàn + 6 bài BOFU + Compare/IB Transfer; HTML tĩnh (No-JS) của máy tính hiển thị đúng số liệu thật cho AI crawler; `FAQPage` 22/22 khớp 100% `inLanguage`; `FinancialService` gom về 1 `@id` toàn cầu mỗi sàn; `Service.offers` chuẩn `UnitPriceSpecification`. Trừ `-1.0` vì: 1 ý mâu thuẫn "Social Copy" trong bài Vàng VI ([`guides.ts#L388`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/guides.ts#L388)), thuật ngữ nội bộ `SSOT` lộ trên `/compare/`, chưa có tín hiệu thực thể ngoài site (`sameAs` / review bên thứ ba do site pre-launch). |
| **3. YMYL / E-E-A-T** | **3.0** | **8.4** | **+5.4** | Đầy đủ 5 trang pháp lý song ngữ (10 trang) chuẩn cổng thông tin độc lập toàn cầu không lộ danh tính cá nhân VN; minh bạch lịch trả tự động, `$0` min/phí, danh mục lệnh loại trừ, hạn chế EEA/UK/US/ASIC, cửa sổ tra soát 30 ngày, Footer disclaimer rút gọn sắc nét. Trừ `-1.6` vì: lỗi truyền sai prop `lastVerified` làm trống thẻ `<time>` trong khối E-E-A-T ở cả 6 bài Guide ([`GuideArticleView.astro#L248`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/GuideArticleView.astro#L248)), `TopTicker` gắn tỷ lệ `%` cứng (`+0.38%`) cạnh giá live thực tế, mâu thuẫn "Social Copy" ở `guides.ts:388`, và chưa có bằng chứng review bên thứ ba sau launch. |
| **4. SXO / Conversion** | **3.0** | **9.1** | **+6.1** | Đóng kín hoàn toàn phễu chuyển đổi: 1-tap copy mã IB, QR SVG sắc nét, tab Mở mới / Chuyển IB kèm mẫu email tiếng Anh chuẩn copy 1 chạm, 1 máy tính 3 sàn duy nhất trên Trang chủ, Form kiểm tra ID + `/api/register` Anti-Lead-Loss không bao giờ báo thành công ảo; Mobile `390×844` đạt `0px` overflow trên 38/38 trang, Sticky Bar `56px` + `pb-16` không che footer. Trừ `-0.9` vì: nhãn máy tính VI ghi *"Nhập hoặc kéo"* nhưng chỉ có slider (không có ô `<input type="number">`), nhãn tab *"Mở tài khoản mới (3 bước)"* nhưng nội dung có 4 bước, và khung cashback trong `PositionSizeCalculator` luôn tính theo rate XAU/USD kể cả khi chọn EUR/USD. |
| **5. Bilingual Quality** *(v1: Multi-language)* | **3.0** | **8.8** | **+5.8** | Cắt gọn dứt khoát 8 locale chưa hoàn thiện về 19 cặp VI/EN đối xứng 100%; văn phong tiếng Việt chuẩn từ khóa thực tế (`backcom exness/xm/hfm`, `chuyển IB`, `hoàn phí forex`), sửa triệt để lỗi ghép chuỗi ngược ngữ pháp của v1. Trừ `-1.2` vì: lọt chữ tiếng Việt (`Thứ 2`, `60 phút`, `70 phút`) trên trang EN `/tools/forex-market-hours/` ([`MarketHoursClock.astro#L148-L165`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/MarketHoursClock.astro#L148-L165)), trộn `/mo` với `/năm` trên `/vi/so-sanh-hoan-phi/` ([`ComparePageView.astro#L191`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/ComparePageView.astro#L191)), lộ chữ `SSOT` trên Compare VI/EN, và còn cụm `standard lot` trong dropdown tiếng Việt của `PositionSizeCalculator`. |
| **Điểm trung bình** | **4.10** | **8.92** | **+4.82** | Chuyển trạng thái từ **NO-GO (bản nháp đứt phễu)** sang **GO (sản phẩm sẵn sàng production)**. |

---

## 1. Bảng Kiểm Đối Chiếu 11 Lỗi P0 Bản Audit v1

| Mã v1 | Hạng mục P0 cũ | Trạng thái v2 | Bằng chứng xác minh thực tế trên `dist/` & `src/` |
|---|---|:---:|---|
| **P0-1** | Tạo kênh nhận số tài khoản + liên hệ | **✅ PASS** | `AccountRegisterForm.astro` xuất hiện trên 12 trang (6 trang sàn, Compare VI/EN, IB Transfer VI/EN, Contact VI/EN) + `functions/api/register.ts` + `mailto:support@rebatelab.org` click được toàn site. Đã test 5 kịch bản API trên Playwright: `503`, `network_abort`, `501`, `200` không có `delivered:true` đều kích hoạt fallback `mailto:` + nút sao chép thủ công. Không còn nút chết "Request VIP Tier". |
| **P0-2** | Công bố điều khoản chi trả hoặc gỡ khỏi UI | **✅ PASS** | Cả 4 trường (`payoutSchedule`, `payoutWallet`, `minWithdrawal: "$0"`, `withdrawalFee: "$0"`) đã điền đầy đủ dữ liệu thật cho cả Exness, XM, HFM ở cả VI và EN. |
| **P0-3** | Đưa `[TO CONFIRM]` về 0 trong HTML & JSON-LD | **✅ PASS** | Quét toàn bộ `dist/**/*.{html,js,css,xml,txt}`: **0** `[TO CONFIRM]` (giảm từ 2.066 ở v1). `node scripts/verify-zero-placeholders.mjs` gắn vào `npm run build` báo `[PASS] ... across 43 built files`. |
| **P0-4** | Đồng bộ Direct Answer 8 locale | **✅ PASS** | Đã loại bỏ sạch 8 locale cũ (`th, id, es, ar, pt, ja, zh, ko`), đồng bộ 100% Direct Answer có số liệu thật cho toàn bộ 6 trang sàn + 6 bài Guide + Compare + IB Transfer trên 2 ngôn ngữ VI/EN. |
| **P0-5** | Dịch FAQ + bước mở TK/đổi IB; sửa mâu thuẫn VI | **✅ PASS** | 90/90 Q&A (22 trang có FAQ) và toàn bộ bước mở tài khoản/đổi IB được bản địa hóa đầy đủ VI/EN; không còn FAQ tiếng Anh rơi trên trang VI hay câu tự mâu thuẫn `[TO CONFIRM]`. *(Lỗi sót `Thứ 2`/`phút` mới phát sinh ở tool EN được tách riêng thành P1-2).* |
| **P0-6** | `FAQPage.inLanguage` phải khớp nội dung | **✅ PASS** | `ld.py` kiểm tra 22/22 node `FAQPage` (90 câu hỏi): 100% `en` chỉ chứa tiếng Anh, 100% `vi` chỉ chứa tiếng Việt, 100% câu hỏi trong schema có hiển thị trên trang. |
| **P0-7** | Sửa calculator đọc nhầm XM `"Up to $18"` / `net < 0` | **✅ PASS** | Bỏ hẳn regex parse chuỗi `"Up to"`; dùng trường số rõ ràng (`xauRebatePerLot`, `calcXauRatePerLot`, `typicalCostUsdPerLot`). Kiểm tra vét cạn `1..500 lot` × 3 sàn × toàn bộ 12 hạng tài khoản: `0` lỗi làm tròn, `0` trường hợp `netCost < 0`. XM Shares (`eligible: false`) hiện đúng trạng thái không áp dụng + `—`. |
| **P0-8** | Bỏ số XM `$8.00` hardcode trong Hero | **✅ PASS** | `HeroVisualHub.astro` đã bị gỡ hoàn toàn; Trang chủ dùng `MultiBrokerCalculator.astro` đọc trực tiếp từ `src/data/brokers/*.json` (`$3.60 / $5.85 / $5.85`). |
| **P0-9** | HTML tĩnh (No-JS) của calculator phải đúng dữ liệu | **✅ PASS** | `dist/index.html`, `dist/vi/index.html`, `/tools/rebate-calculator/`, `/vi/cong-cu/tinh-hoan-phi/` và 6 trang sàn đều render SSR sẵn con số thật tại 50 lot (`+$180 / $2,160 / $820` cho Exness; `+$292.50 / $3,510 / $1,057.50` cho XM; `+$292.50 / $3,510 / $907.50` cho HFM). `0` chuỗi `$150` cứng. |
| **P0-10** | Gỡ ghi chú nội bộ & comment dev | **✅ PASS** | Đã gỡ note `/sv/vn/ verify /en/` trong `hfm.json` và câu `"Zero-Hallucination Rate Policy… until live partner sync"`. `compressHTML: true` ([`astro.config.mjs#L7`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/astro.config.mjs#L7)) loại bỏ toàn bộ comment HTML (`0` comment, giảm từ 470 ở v1). *(Chữ `SSOT` mới xuất hiện ở `/compare/` được tách thành P1-5).* |
| **P0-11** | Tạo bộ trang pháp lý YMYL tối thiểu | **✅ PASS** | Đủ 5 trang × 2 ngôn ngữ (10 trang): `/about/`, `/contact/`, `/risk-disclaimer/`, `/privacy/`, `/terms/` và bản VI `/vi/gioi-thieu/`, `/vi/lien-he/`, `/vi/canh-bao-rui-ro/`, `/vi/chinh-sach-bao-mat/`, `/vi/dieu-khoan-su-dung/`, gắn đầy đủ ở Footer 38/38 trang, `sitemap-0.xml` và `llms.txt`. |

---

## 2. Lớp 1 — Pre-Launch Data, Zero-Leak & Chính Xác Toán Học (SSOT)

### 2.1 Zero-Placeholder & Zero-Leak Gate (`scan.py` + `verify-zero-placeholders.mjs`)

Kết quả quét toàn bộ file build trong `dist/**/*.{html,js,css,xml,txt}` và thư mục `public/`:

| Hạng mục quét | Kết quả thực tế | Đánh giá |
|---|---|:---:|
| `[TO CONFIRM]`, `TODO`, `TBD`, `FIXME`, `lorem ipsum`, `example.com` | **0** | ✅ PASS |
| `undefined`, `NaN`, `[object Object]` (trong HTML/JSON-LD/XML/TXT) | **0** | ✅ PASS |
| HTML dev comment (`<!-- ... -->`) | **0** (v1 là 470) | ✅ PASS |
| Rò rỉ nội bộ: `90/10`, `hoa hồng IB gốc`, `đối tác thông thường`, `Bronze`, `Amber`, `ibShare`, `clientShare`, `grossCommission` | **0** | ✅ PASS |
| Chuỗi `90%` | **1** kết quả duy nhất trong CSS Tailwind: `.text-white\/90{color:color-mix(..., 90%, transparent)}` (`dist/_astro/_slug_.2jEQHrJI.css`) — **0 trong copy** | ✅ PASS |
| File `code_aff.xlsx` trong `public/`, `dist/`, hoặc `git ls-files` | **Không tồn tại** (`code_aff.xlsx` chỉ ở root máy cục bộ và đã chặn trong [`.gitignore#L13`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/.gitignore#L13)) | ✅ PASS |
| Tàn dư v1: `Tickmill`, `Vantage`, `Zalo`, `Telegram`, 8 locale cũ (`th, id, es, ar, pt, ja, zh, ko`), `fonts.googleapis.com` | **0** | ✅ PASS |
| Thông tin cá nhân / SĐT Việt Nam (`+84`/`03/05/07/08/09...`) / địa chỉ tại VN | **0** | ✅ PASS |
| Thuật ngữ kỹ thuật nội bộ `SSOT` *(phát hiện mới)* | **2 trang** (`/compare/` và `/vi/so-sanh-hoan-phi/`, từ [`src/i18n/pages.ts#L72`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L72) & [`#L152`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L152)) | 🟠 P1-5 |

### 2.2 Đối Chiếu 100% SSOT Số Liệu & Link Affiliate 3 Sàn

Tất cả các đường link affiliate trên toàn bộ 12 trang có link thoát (`/` , `/vi/`, 6 trang sàn, `/compare/`, `/vi/so-sanh-hoan-phi/`, `/tools/rebate-calculator/`, `/vi/cong-cu/tinh-hoan-phi/`) đều khớp tuyệt đối từng ký tự theo đúng ngôn ngữ và gắn đủ `rel="nofollow sponsored noopener noreferrer"` (**0 link sai locale, 0 link thiếu `sponsored`**):

| Sàn | Mã IB | Link VI (`dist/vi/...`) | Link EN (`dist/...`) | XAU/USD | Up to | Khớp SSOT |
|---|---|---|---|---|---|:---:|
| **Exness** | `i5fxfd7atc` | `https://one.toexness.com/intl/vi/a/i5fxfd7atc` | `https://one.toexness.com/a/i5fxfd7atc` | `$3.60/lot` | `$15.30/lot` | **✅ 100%** |
| **XM** | `CHY2C` | `https://affs.click/RYNi2` | `https://affs.click/RYNi2` | `$5.85/lot` | `$15.30/lot` | **✅ 100%** |
| **HFM** | `30611541` | `https://www.hfm.com/sv/vn/?refid=30611541` | `https://www.hfm.com/sv/en/?refid=30611541` | `$5.85/lot` | `$11.70/lot` | **✅ 100%** |

> *Kiểm tra các giá trị `$/lot` khác xuất hiện trong văn bản (`q1.py`):* `$12–$18/lot` và `$2–$4/lot` trong bài `what-is-forex-rebate-and-markup-trap` là ví dụ cảnh báo bẫy Markup; `$2–$5/lot` trong bài XAU là mô tả mức chênh lệch; `$10/lot` trong `position-size-calculator` là giá trị 1 pip Vàng (`0.10 = $10/lot`). Không có con số sai lệch bảng phí nào.

### 2.3 HTML Tĩnh (No-JS) & Toán Học Máy Tính

- **Trùng máy tính trên Trang chủ**: **Đã loại bỏ hoàn toàn** (`[data-multi-rebate-calc]` = **1 instance**, `input[type=range]` = **1** trên cả `/` và `/vi/`).
- **HTML tĩnh (No-JS) của `MultiBrokerCalculator`** (trên `/`, `/vi/`, `/tools/rebate-calculator/`, `/vi/cong-cu/tinh-hoan-phi/` tại mặc định 50 lot):
  - Exness: `+$180` / tháng · `$2,160` / năm · Chi phí ròng `$820` (`50 × 20 - 180`)
  - XM: `+$292.50` / tháng · `$3,510` / năm · Chi phí ròng `$1,057.50` (`50 × 27 - 292.50`)
  - HFM: `+$292.50` / tháng · `$3,510` / năm · Chi phí ròng `$907.50` (`50 × 24 - 292.50`)
- **HTML tĩnh (No-JS) của `RebateCalculator`** (trên 6 trang sàn, tier mặc định tại 50 lot):
  - Exness Standard: `$3.60/lot (XAU)` · `+$180` / `+$2,160` · Base `$1,000` · Net `$820`
  - XM Standard: `$5.85/lot (XAU)` · `+$292.50` / `+$3,510` · Base `$1,350` · Net `$1,057.50`
  - HFM Premium: `$5.85/lot (XAU)` · `+$292.50` / `+$3,510` · Base `$1,200` · Net `$907.50`
- **Kiểm chứng toán học vét cạn (`deep_audit.py`, 1 → 500 lot × 3 sàn × 12 hạng tài khoản)**:
  - `math_issues: 0`. Vì mọi mức rate trong JSON đều có tối đa 2 chữ số thập phân (`3.60`, `5.85`, `2.25`, `1.35`, `2.90`, `3.20`, `0.04`, `0.06`) và `lots` là số nguyên, `mo = Math.round(lots * rate * 100) / 100` trùng khớp tuyệt đối với `lots * rate` và `yr = Math.round(mo * 12 * 100) / 100 === lots * rate * 12` trên toàn bộ dải 1–500 lot (ví dụ kiểm thực tế Playwright tại `137 lot`: Exness `+$493.20 / $5,918.40 / $2,246.80`; XM `+$801.45 / $9,617.40 / $2,897.55`; HFM `+$801.45 / $9,617.40 / $2,486.55`).
  - `netCost < 0`: **0 trường hợp** (vì mọi tier có `calcXauRatePerLot < typicalCostUsdPerLot` và có chặn `Math.max(0, ...)`).
- **TopTicker (`TopTicker.astro` + `ticker.json`)**:
  - HTML tĩnh hiển thị `XAU/USD: 2,684.50 +0.38%`, `EUR/USD: 1.0542 +0.12%`, `USD/VND: 25,420 +0.04%` (không lỗi/không placeholder).
  - **🟠 Lưu ý P1-4**: Khi JS chạy trên trình duyệt, `TopTicker.astro#L61-L87` cập nhật giá thực tế từ `api.gold-api.com` & `open.er-api.com` (ảnh chụp Playwright thực tế: `XAU/USD: 3,731.42`, `EUR/USD: 1.0794`, `USD/VND: 26,075`), nhưng **giữ nguyên phần trăm biến động cứng `+0.38%`, `+0.12%`, `+0.04%`** — tạo ra số `%` không có thật đi kèm giá live, đồng thời giá nền SSR trong [`src/data/ticker.json`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/ticker.json) đang lệch hơn `$1,000/oz` so với giá Vàng hiện tại.

---

## 3. Lớp 2 — Technical SEO, Sitemap, Hreflang & Hiệu Năng (38/38 Trang)

### 3.1 Kết Quả Bộ Công Cụ `claude-seo` Trên Toàn Bộ 38/38 Trang

- **`page_checks.py --file ... --base-url ...` (38/38 trang, 45 check/trang = 1.710 check)**:
  - **Critical: `0` · High: `0` · Medium: `0` · Low: `0` · Total findings: `0 / 38 trang`.**
  - Title length: `38–60` ký tự (100% trong vùng chuẩn, 0 trùng lặp).
  - Meta description length: `142–160` ký tự (100% trong vùng chuẩn, 0 trùng lặp).
  - H1: Đúng **1 H1/trang** trên 38/38 trang, không nhảy cấp heading.
  - Ảnh: **154 thẻ `<img>`**, `0` thiếu `alt`, `0` thiếu `width`/`height`.
  - Link nội bộ chết (`404`): **0**.
  - Kích thước HTML: `19.9 KB` (các trang legal EN) đến `79.6 KB` (`/vi/san/exness/`).
- **`metadata_template.py` (38/38 cặp title/description)**:
  - `pages_checked: 38`, `templated_count: 0`, `templated_ratio: 0.0`, `site_risk: low`, `site_flags: []`.
  - Có 2 cờ Low `brand-suffix-in-description` trên `/contact/` và `/vi/lien-he/` — **dương tính giả (false positive)** do description có địa chỉ email `support@rebatelab.org` chứa chuỗi con `rebatelab`, hoàn toàn tự nhiên và hữu ích cho CTR.

### 3.2 Đối Xứng Hreflang, Sitemap, Robots, `llms.txt` & `_redirects`

| Thành phần | Kiểm tra thực tế | Kết quả |
|---|---|:---:|
| **Hreflang 3 chiều** | Đủ **19 cặp URL (38 trang)**, mỗi trang khai báo đủ `en`, `vi`, `x-default` (`x-default = en`), self-reference 100%, đối xứng 2 chiều 100%, khớp `<html lang>` và `canonical` (`hreflang_problems: []`). | **✅ PASS** |
| **`sitemap-index.xml`** | Khai báo chuẩn `https://rebatelab.org/sitemap-0.xml` kèm `<lastmod>2026-12-12</lastmod>`. | **✅ PASS** |
| **`sitemap-0.xml`** | Đủ **38/38 `<loc>`** (0 thừa, 0 thiếu), **38/38 `<lastmod>2026-12-12</lastmod>`**, **114 `<xhtml:link>`** khớp 100% thẻ `<link rel="alternate">` trên HTML, chỉ khai báo đúng namespace `xhtml` (đã gỡ namespace `news`/`image`/`video` thừa của v1). | **✅ PASS** |
| **`robots.txt`** | `Allow: /` cho `*`, `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`; khai báo `Sitemap: https://rebatelab.org/sitemap-index.xml`. | **✅ PASS** |
| **`llms.txt`** | Khớp 100% 3 sàn, mã IB, mức hoàn (`$3.60/$15.30`, `$5.85/$15.30`, `$5.85/$11.70`), đủ 38 URL sống, không còn câu thừa nhận dữ liệu chưa xác nhận như v1. | **✅ PASS** |
| **`public/_redirects`** | **26 luật 301** từ URL v1 (`/brokers/*-rebates`, `/how-it-works`, `/support`, `/vi/tools`, `/vi/about|privacy|terms|risk-disclaimer`) về URL v2 mới. **0 đích 404, 0 vòng lặp redirect, 0 luật đè lên trang hiện hữu.** *(Ghi chú P2: 4 dòng cuối `30–33` chưa có cặp `/*` như các dòng trên).* | **✅ PASS** |

### 3.3 Hiệu Năng Thực Tế (Playwright) & Kiểm Tra Bộ Ảnh Thương Hiệu

**Kiểm tra 4 file ảnh thương hiệu & 3 logo sàn trong `dist/`:**

| File | Kích thước pixel | Dung lượng | Đánh giá |
|---|---:|---:|:---:|
| `dist/images/logo-mark.png` | `128 × 128` | `10.2 KB` | ✅ Sắc nét (render `24×24` ở Header/Footer) |
| `dist/images/logo-square.png` | `512 × 512` | `83.4 KB` | ✅ Vuông ≥ 112px, chuẩn Google Organization Logo |
| `dist/favicon.png` | `64 × 64` | `3.8 KB` | ✅ Hợp lệ |
| `dist/og-default.png` | `1200 × 630` | `43.3 KB` | ✅ Chuẩn tỷ lệ 1.91:1 |
| `dist/images/brokers/{exness,xm,hfm}.png` | `128 × 128` | `2.0–3.4 KB` | ✅ Nhẹ, đồng bộ |

**Đo tải thực tế bằng Playwright Chromium (Cold-Cache từng trang riêng biệt vs Warm-Cache):**

| Trang đại diện | Requests (Cold) | First-Party / Ext | Fonts `.woff2` | Raw (Local HTTP) | Ước tính Gzip/Brotli trên Cloudflare Pages | Đánh giá ngưỡng `<25 req`, `<350 KB` |
|---|:---:|:---:|:---:|---:|---:|:---:|
| `/` (EN Home) | **13–15** | 13 / 0–2 | 7 | `296.8–299.1 KB` | **~208 KB** | ✅ PASS cả raw & CDN |
| `/brokers/exness/` | **15** | 13 / 2 | 7 | `314.4 KB` | **~215 KB** | ✅ PASS cả raw & CDN |
| `/compare/` | **15** | 13 / 2 | 7 | `291.5 KB` | **~200 KB** | ✅ PASS cả raw & CDN |
| `/vi/` (VI Home) | **23** | 21 / 2 | 15 | `397.5 KB` | **~306 KB** | ✅ PASS CDN (⚠️ Raw >350 KB do 15 font) |
| `/vi/san/xm/` | **23** | 21 / 2 | 15 | `416.3 KB` | **~318 KB** | ✅ PASS CDN (⚠️ Raw >350 KB do 15 font) |
| `/vi/san/hfm/` *(nặng nhất)* | **24** | 22 / 2 | 16 | `425.1 KB` | **~325 KB** | ✅ PASS CDN (⚠️ Raw >350 KB, sát trần 25 req) |
| `/vi/cong-cu/tinh-hoan-phi/` | **23** | 21 / 2 | 15 | `368.1 KB` | **~300 KB** | ✅ PASS CDN |
| Warm-cache (toàn bộ 38/38 trang) | **10–24** | 9–22 / 2 | — | `20.1–299.1 KB` | **~15–208 KB** | ✅ PASS |

> **Phân tích nguyên nhân trang VI nặng hơn EN ~100 KB khi cold-cache (P2-1):** [`src/layouts/BaseLayout.astro#L2-L8`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/layouts/BaseLayout.astro#L2-L8) import 7 weight tĩnh (`Be Vietnam Pro` 400/500/600/700 + `JetBrains Mono` 400/500/700), phát sinh 24 file `.woff2` (`298.6 KB`). Khi trang VI có dấu tiếng Việt + ký tự `·`/`→`, trình duyệt tải đồng thời subset `latin` + `latin-ext` + `vietnamese` (15–16 file `.woff2`). Trên Cloudflare Pages có Brotli/Gzip nén HTML (`77.2 → 16.9 KB`) và CSS (`66.6 → 27.2 KB`), tổng băng thông tải lạnh giảm còn **~306–325 KB (`< 350 KB`)** và **23–24 request (`< 25`)** — đạt chuẩn launch, nhưng vẫn là hạng mục P2 tốt nhất để tối ưu thêm.

---

## 4. Lớp 3 — GEO (AI Search), Schema `@graph` & SEO Thị Trường Việt Nam

### 4.1 Đánh Giá Khối Direct Answer & Mật Độ Từ Kỹ Thuật (`Markup` / `SP43`)

**1. Direct Answer trên 3 trang sàn & 3 bài BOFU (cả VI và EN):**

| Nhóm trang | Độ dài thực tế | Số liệu thật | Nhận xét chất lượng trích dẫn AI (GEO) |
|---|:---:|:---:|---|
| `/brokers/exness/` · `/vi/san/exness/` | `46` từ (EN) · `53` từ (VI) | ✅ `$3.60/lot`, `$15.30/lot`, `i5fxfd7atc`, `$0` | Súc tích, chuẩn khung 40–60 từ, nêu đủ mức hoàn, lịch trả trưa UTC+7, rút `$0`, tính cả lệnh thua. |
| `/brokers/xm/` · `/vi/san/xm/` | `45` từ (EN) · `56` từ (VI) | ✅ `$5.85/lot`, `$15.30/lot`, `CHY2C`, `>3 phút` | Rất mạnh: nêu thẳng điều kiện giữ lệnh `> 3 phút` ngay trong đoạn tóm tắt (tăng độ tin cậy khi LLM đối chiếu). |
| `/brokers/hfm/` · `/vi/san/hfm/` | `47` từ (EN) · `54` từ (VI) | ✅ `$5.85/lot`, `$11.70/lot`, `30611541`, `$0` | Rõ ràng, có thương hiệu cũ `(HotForex)` để bắt truy vấn legacy. |
| 3 bài BOFU Guides (VI & EN = 6 trang) | `41–47` từ (EN) · `51–63` từ (VI) | ✅ Đủ số liệu/công thức/DNS `1.1.1.1` | Trả lời thẳng ý định tìm kiếm ngay hộp tóm tắt đầu bài + 3 bullet Key Takeaways. **⚠️ Cần vá mâu thuẫn "Social Copy" ở phần thân bài Vàng VI ([`guides.ts#L388`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/guides.ts#L388))**. |

**2. Kiểm soát mật độ từ kỹ thuật `Markup` / `SP43` trên mặt tiền (`deep_audit.py`):**
- **3 trang sàn (VI & EN)**: **`0` lần `SP43`**; trong phần nội dung `<main>` chỉ xuất hiện **`2` lần `Markup`** (1 lần trong bio Bộ phận Kiểm chứng, 1 lần trong dòng Công bố đối tác — hoàn toàn không lặp trên mặt tiền).
- **Trang chủ (`/` & `/vi/`)**: **`1` lần `SP43`** (nằm đúng tiêu đề thẻ bài viết phân tích bẫy SP43 ở cuối trang), **`5` lần `Markup`** trong `<main>` (chủ yếu ở thẻ bài viết & bước 1).
- **Trang So sánh (`/compare/` & `/vi/so-sanh-hoan-phi/`)**: `2` lần `SP43` (1 trong Direct Answer, 1 trong thẻ Verdict HFM) và `5–6` lần `Markup`. Có thể tinh giản nhẹ `SP43` khỏi Direct Answer của trang Compare (P2) để thuật ngữ này tập trung hoàn toàn trong bài chuyên sâu `backcom-la-gi-va-bay-markup-spread`.
- **TopTicker (toàn bộ 38 trang)**: ghi `Cập nhật: 12/2026 · 0% Markup` (1 lần cố định góc trên phải desktop — chấp nhận được).

### 4.2 Kiểm Toán Toàn Bộ JSON-LD `@graph` (38/38 Trang — `ld.py`)

| Tiêu chí Schema | Kết quả thực tế trên 38/38 trang | Đánh giá |
|---|---|:---:|
| Lỗi parse JSON-LD | **0** | ✅ PASS |
| `Organization` thống nhất 1 `@id` | **38/38 trang** khớp tuyệt đối 1 định nghĩa duy nhất: `@id: "https://rebatelab.org/#organization"`, `name: "RebateLab"`, `url: "https://rebatelab.org/"`, `logo: ImageObject (512×512 PNG logo-square.png)`, `contactPoint` (`en`, `vi`). Không dùng SVG hay `og-default.png`. | ✅ PASS |
| `FAQPage` & `inLanguage` | **22 trang** (90 Q&A): `inLanguage` khớp **100%** ngôn ngữ thực tế (`vi` chỉ tiếng Việt, `en` chỉ tiếng Anh), 0 câu hỏi ẩn không có trên giao diện. | ✅ PASS |
| `BreadcrumbList` | **36/36 trang con**: mọi cấp đều trỏ tới URL thật `200 OK` đúng ngôn ngữ, **0 `#fragment`**, **0 404**. | ✅ PASS |
| Loại bỏ `HowTo` & sàn cũ | **`0` `HowTo`**, **`0` Tickmill/Vantage**. `FinancialService` gom chuẩn 1 `@id` toàn cầu mỗi sàn (`/#broker-exness`, `/#broker-xm`, `/#broker-hfm`). `Service` có đủ `Offer` + `UnitPriceSpecification`. | ✅ PASS |
| Lỗi quan hệ nhẹ (`P2-2`) | `WebPage.isPartOf` trong [`BrokerSchema.astro#L56`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/BrokerSchema.astro#L56) và [`PageSchema.astro#L80`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/PageSchema.astro#L80) trỏ tới `#organization` (`Organization`) thay vì `#website` (`WebSite` — chuẩn Schema.org `isPartOf` nhận `CreativeWork`). | 🟢 P2-2 |

### 4.3 SEO Thị Trường Việt Nam & Xác Minh 4 Tinh Chỉnh Mới Nhất

- **Từ khóa thực tế (VI & EN)**: Tích hợp tự nhiên từ khóa chuyển đổi cao trên Title/H1/Direct Answer/FAQ (`Backcom Exness 2026`, `Backcom XM 2026`, `Backcom HFM (HotForex)`, `Hoàn phí Forex`, `Chuyển IB`, `Tính lot Vàng XAU/USD`, `Exness/XM/HFM Rebates`).
- **Lỗi ghép chuỗi ngược ngữ pháp v1**: Đã sửa (`Máy Tính Hoàn Phí & Chi Phí Ròng Exness` thay vì `Exness Máy Tính Hoàn Phí`).
- **Xác minh 4 tinh chỉnh mới nhất (commit `63c94c4` & `c04d009`)**:
  1. **Tên thương hiệu `RebateLab` (không `.ORG`)**: ✅ **PASS** — Header (`BaseLayout.astro:117`), Footer (`BaseLayout.astro:235`), `site.json`, Title và `Organization.name` đều hiển thị chuẩn `RebateLab` (`0` lần `RebateLab.ORG` trong toàn bộ `dist/`).
  2. **Footer không kèm số tiền cạnh tên sàn**: ✅ **PASS** — Cột *3 Sàn Hoàn Phí* chỉ hiển thị `Backcom Exness`, `Backcom XM`, `Backcom HFM`, `So sánh` (EN: `Exness Rebates`, `XM Rebates`, `HFM Rebates`, `Compare`) — sạch sẽ, đúng thực tế ảnh chụp `mobile_bottom_vi_san_xm.png`.
  3. **Bảng mức hoàn phí gọn súc tích (`RebateTable.astro`)**: ✅ **PASS** — Rút gọn còn 4 cột thoáng mắt (`Loại tài khoản`, `Spread & Phí`, `Mức hoàn`, `Phù hợp`), nhãn gọn 2–4 từ (`Phổ biến nhất`, `Khối lượng lớn`, `Scalping · Spread 0`), Mobile tự chuyển thành thẻ dọc gọn gàng.
  4. **Cảnh báo rủi ro Footer rút gọn đủ ý (`footerCompactDisclaimer`)**: ✅ **PASS** — 1 đoạn ngắn gọn đủ 4 trụ cột (IB độc lập không giữ tiền / rủi ro đòn bẩy CFD / bản chất hoàn phí / khu vực hạn chế EEA, UK, US) kèm link `Xem chi tiết →` / `Read full disclaimer →` trỏ thẳng trang Cảnh báo rủi ro.
- **Lỗi dịch sót / ngôn ngữ còn phát hiện trong v2**:
  - **🟠 P1-2**: [`src/components/MarketHoursClock.astro#L148-L165`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/MarketHoursClock.astro#L148-L165) để cứng tiếng Việt `05:05 (Thứ 2)`, `05:00 (Thứ 2)`, `04:00 – 05:00 (60 phút)`, `04:00 – 05:10 (70 phút)` ngay trên trang tiếng Anh `/tools/forex-market-hours/`.
  - **🟠 P1-6a**: [`src/components/ComparePageView.astro#L191`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/ComparePageView.astro#L191) để cứng `+{fmt(mo)}/mo` phía trên `({fmt(yr)}/năm)` trên trang tiếng Việt `/vi/so-sanh-hoan-phi/`.
  - **🟢 P2-5**: [`src/components/PositionSizeCalculator.astro#L22-L25`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/PositionSizeCalculator.astro#L22-L25) để cứng `standard lot` tiếng Anh trong dropdown của bản tiếng Việt.

---

## 5. Lớp 4 — SXO, Luồng Chuyển Đổi, Anti-Lead-Loss & YMYL

### 5.1 Kết Quả Kiểm Thử Thực Tế Bằng Playwright (Desktop `1440×900` & Mobile `390×844`)

| Luồng kiểm thử | Desktop `1440×900` | Mobile `390×844` | Bằng chứng thực tế |
|---|:---:|:---:|---|
| **Tràn khung ngang (`overflow-x`) 38/38 trang** | ✅ **0 / 38 trang** | ✅ **0 / 38 trang** | `scrollWidth === clientWidth`, `offenders: []` toàn site |
| **Popup / modal che màn hình** | ✅ **0** | ✅ **0** | Không có modal chặn; chỉ có sidebar sticky desktop (`13–19.6%`) và Sticky Bar mobile `56px` |
| **Lỗi tiêu đề bị ép cột dọc hẹp trên Mobile** | — | ✅ **0 / 38 trang** | `.cf-section-head` xếp dọc (`flex-direction: column`) trên `<640px`, kiểm chứng bằng DOM + ảnh chụp `mobile_vi.png` |
| **Sticky Bottom Bar `56px` trên 6 trang sàn** | Ẩn (`lg:hidden`) | ✅ **Hoạt động đúng** | Chiều cao chính xác **`56px`**, bám đáy `bottom=844/844`, `body` có `padding-bottom: 64px` nên không che Footer (`mobile_bottom_vi_san_xm.png`), copy mã 1 chạm hoạt động (`i5fxfd7atc` / `CHY2C` / `30611541`) |
| **Copy mã IB 1 chạm (Bảng Home, Card Mobile, Máy tính, Setup, Email mẫu)** | ✅ PASS | ✅ PASS | Đọc thực tế `navigator.clipboard.readText()` trả về đúng mã `i5fxfd7atc`, `CHY2C`, `30611541` và toàn văn mẫu email tiếng Anh; đổi nhãn nút sang `Đã chép`/`Copied` |
| **Mã QR SVG trên 6 trang sàn** | ✅ PASS | ✅ PASS | Render SVG inline sắc nét `86×86px` (`paths: 2`, có `role="img"` + `aria-label`) từ `qrcode` lúc build — không gọi API ngoài |
| **Chuyển tab Mới / Chuyển IB (Home & Trang sàn)** | ✅ PASS | ✅ PASS | Chuyển `aria-selected="true"`, ẩn panel cũ, hiện panel mới; nút `data-jump-existing` mở đúng tab Chuyển IB |
| **Máy tính 3 sàn Trang chủ & Trang sàn** | ✅ PASS | ✅ PASS | Kéo slider (`137 lot`) & bấm preset (`200`, `500 lot`), đổi hạng tài khoản (Exness 5 tier, XM 3 tier gồm Shares không đủ điều kiện, HFM 4 tier) cập nhật đúng từng cent. *(Lưu ý P1-6c: VI ghi "Nhập hoặc kéo" nhưng chỉ có slider, chưa có `<input type="number">`)* |
| **Menu Mobile Drawer (`#cf-mobile-menu-btn`)** | — | ✅ PASS | Đóng (`false`) → Mở (`true`) → Đóng (`false`) mượt |
| **Công cụ Tính Lot & Giờ giao dịch** | ✅ PASS | ✅ PASS | `PositionSizeCalculator`: `$1,000 / 1% / 30 pip → 0.03 lot ($10.00)`, `$5,000 / 2% / 30 pip → 0.33 lot ($100.00)`. `MarketHoursClock`: hiển thị đúng giờ thực UTC+7 & UTC, trạng thái `WEEKEND` cuối tuần |
| **Lỗi JavaScript (`pageerror` / `console.error`)** | ✅ **0** | ✅ **0** | Chỉ ghi nhận 2 lần `REQFAIL net::ERR_ABORTED` khi đóng trang sớm lúc `TopTicker` đang gọi API ngoài (fallback im lặng an toàn) |

### 5.2 Kiểm Toán Cơ Chế Anti-Lead-Loss (`AccountRegisterForm.astro` + `functions/api/register.ts`)

Kiểm tra mã nguồn [`functions/api/register.ts#L65-L76`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/functions/api/register.ts#L65-L76) kết hợp chặn route Playwright ở **5 kịch bản thực tế**:

| Kịch bản phản hồi từ `/api/register` | Hộp "Thành công" (`delivered-box`) | Hộp Fallback (`fallback-box`) | Link `mailto:` & nút Sao chép tay | Kết luận |
|---|:---:|:---:|---|:---:|
| **1. `503` (`LEAD_WEBHOOK_URL` chưa cấu hình)** | Ẩn (`false`) | **Hiện (`true`)** | `mailto:support@rebatelab.org?subject=...&body=...` điền đủ Sàn/ID/Email + Copy trả về khớp 100% | ✅ **Không báo thành công ảo** |
| **2. Mất mạng / timeout (`network_abort`)** | Ẩn (`false`) | **Hiện (`true`)** | Điền đủ & Copy OK | ✅ PASS |
| **3. Server tĩnh trả `501` (`static_server`)** | Ẩn (`false`) | **Hiện (`true`)** | Điền đủ & Copy OK | ✅ PASS |
| **4. Server trả `200 { ok: true }` nhưng thiếu `delivered: true`** | Ẩn (`false`) | **Hiện (`true`)** | Vẫn ép fallback — chống lỗi proxy trả 200 giả! | ✅ PASS |
| **5. Server trả `200 { ok: true, delivered: true }`** | **Hiện (`true`)** | Ẩn (`false`) | Reset form chuẩn | ✅ PASS |

### 5.3 Kiểm Toán Khối Pháp Lý YMYL (5 Trang × 2 Ngôn Ngữ = 10 Trang)

Đối chiếu toàn văn 5 trang VI (`/vi/gioi-thieu/`, `/vi/lien-he/`, `/vi/canh-bao-rui-ro/`, `/vi/chinh-sach-bao-mat/`, `/vi/dieu-khoan-su-dung/`) và 5 trang EN (`/about/`, `/contact/`, `/risk-disclaimer/`, `/privacy/`, `/terms/`) trong [`src/data/legal.ts`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/legal.ts):
- **Minh bạch mô hình IB độc lập**: Khẳng định rõ không phải sàn, không khớp lệnh, không giữ tiền nạp/tiền hoàn, không tư vấn đầu tư; công bố rõ 3 sàn, 3 mã đối tác, lịch trả tự động hằng ngày (`$0` min, `$0` phí).
- **Điều khoản ngoại lệ & bảo vệ pháp lý**: Liệt kê đầy đủ các trường hợp sàn hủy hoa hồng (XM `≤ 3 phút`, Exness Copy Trading, Bonus, tài khoản HFM cũ trước đổi ví, churning) và khung thời gian tra soát 30 ngày (sau 48h chưa nhận hoàn).
- **Loại trừ khu vực hạn chế**: Nêu rõ loại trừ khách hàng bán lẻ **EEA/EU (CySEC), UK (FCA), USA và Australia (ASIC bán lẻ)** đồng bộ trên About, Risk Disclaimer, Terms, Footer và `llms.txt`.
- **An toàn quyền riêng tư & ẩn danh chuẩn quốc tế**: Chỉ thu thập Broker + MT4/MT5 Account ID + Email, cảnh báo nghiêm cấm gửi mật khẩu sàn/MT4/KYC, không dùng tracker quảng cáo bên thứ ba, và **0 thông tin cá nhân/SĐT/địa chỉ tại Việt Nam**.

---

## 6. Danh Sách Lỗi Mới Phát Hiện Ở v2 (Phân Loại P0 / P1 / P2)

### 🔴 P0 — Chặn Launch: **0 MỤC**

Không có lỗi nào làm hỏng chỉ mục (indexing), gãy luồng chuyển đổi, rò rỉ dữ liệu nội bộ, sai số liệu affiliate SSOT hay vi phạm chuẩn YMYL cốt lõi.

### 🟠 P1 — Nên Vá Ngay (Trong 15 Phút Trước Launch Hoặc Tuần 1 Sau Launch)

| Mã | Mức độ & Phạm vi | Đường dẫn file & dòng code | Bằng chứng thực tế & Cách sửa đề xuất |
|---|---|---|---|
| **P1-1** | **Mâu thuẫn sự thật YMYL (Social Copy Exness)** — 1 trang bài viết VI | [`src/data/guides.ts#L388`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/guides.ts#L388) | Câu VI ghi *"Scalping nhanh dưới 3 phút / Đánh tin mạnh / **Social Copy**: Chọn Exness ($3.60/lot Vàng)"*, mâu thuẫn trực tiếp với [`exness.json#L144`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/brokers/exness.json#L144) & [`legal.ts#L313`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/legal.ts#L313) (Copy Trading ở Exness **không** được hoàn phí). Bản EN (`guides.ts:509`) đã bỏ cụm này. **Sửa:** Xóa `/ Social Copy` ở dòng 388. |
| **P1-2** | **Lọt tiếng Việt trên trang công cụ EN** — `/tools/forex-market-hours/` | [`src/components/MarketHoursClock.astro#L148-L165`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/MarketHoursClock.astro#L148-L165) | Bảng giờ mở/nghỉ Vàng trên trang tiếng Anh in nguyên `05:05 (Thứ 2)`, `05:00 (Thứ 2)`, `04:00 – 05:00 (60 phút)`, `04:00 – 05:10 (70 phút)`. **Sửa:** Dùng toán tử `locale === 'vi' ? ... : ...` cho `Mon` / `min`. |
| **P1-3** | **Trống ngày cập nhật khối E-E-A-T trên cả 6 bài BOFU Guide** | [`src/components/GuideArticleView.astro#L248`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/GuideArticleView.astro#L248) vs [`EeatFooterBlock.astro#L8`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/EeatFooterBlock.astro#L8) | `GuideArticleView` truyền sai tên prop `lastVerified={guide.updatedAt}` trong khi `EeatFooterBlock` nhận `lastUpdated`, khiến cả 6 file HTML sinh ra thẻ rỗng `<time class="font-semibold text-[#004370]"></time>` sau chữ `Cập nhật:` / `Updated:`. **Sửa:** Đổi `lastVerified` thành `lastUpdated`. |
| **P1-4** | **TopTicker gắn `% biến động` cứng bên cạnh giá live thực tế** | [`src/components/TopTicker.astro#L33-L35`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/TopTicker.astro#L33-L35), [`#L61-L87`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/TopTicker.astro#L61-L87) & [`src/data/ticker.json`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/ticker.json) | Ảnh chụp Playwright cho thấy JS cập nhật giá live (`XAU/USD: 3,731.42`, `EUR/USD: 1.0794`, `USD/VND: 26,075`) nhưng vẫn hiển thị cứng `+0.38%`, `+0.12%`, `+0.04%` (và nền SSR `2,684.50` cũ hơn giá hiện tại >`$1,000`). **Sửa:** Bỏ hoặc ẩn `[data-ticker-chg]` khi API không trả về `% change` thật, và cập nhật nền SSR `ticker.json`. |
| **P1-5** | **Lộ thuật ngữ kỹ thuật nội bộ `SSOT` ra giao diện người dùng** | [`src/i18n/pages.ts#L72`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L72), [`#L152`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L152) | `/vi/so-sanh-hoan-phi/` in *"Tính trực tiếp từ số liệu SSOT..."*; `/compare/` in *"(Verified SSOT Figures)"*. **Sửa:** Thay bằng *"số liệu kiểm chứng"* / *"Verified Net Rates"*. |
| **P1-6** | **3 lỗi nhỏ khớp giao diện/song ngữ** | [`ComparePageView.astro#L191`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/ComparePageView.astro#L191); [`ui.ts#L222`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/ui.ts#L222), [`#L365`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/ui.ts#L365); [`MultiBrokerCalculator.astro#L51`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/MultiBrokerCalculator.astro#L51) | **(a)** Trang `/vi/so-sanh-hoan-phi/` trộn `+$36/mo` cùng `($432/năm)` → đổi `/mo` theo `locale`. **(b)** Nhãn tab *"Mở tài khoản mới (3 bước)"* / *"New Account (3 Steps)"* nhưng nội dung bên trong liệt kê **4 bước** → đổi thành `(4 bước)` / `(4 Steps)`. **(c)** Nhãn máy tính VI ghi *"Nhập hoặc kéo khối lượng..."* nhưng chỉ có slider + nút preset → thêm `<input type="number">` hoặc sửa chữ thành *"Chọn hoặc kéo khối lượng..."*. |

### 🟢 P2 — Tối Ưu Dài Hạn (Sau Launch)

| Mã | Hạng mục tối ưu | File liên quan | Ghi chú kỹ thuật |
|---|---|---|---|
| **P2-1** | Giảm tải lạnh font trên bản `vi` (15–16 file `.woff2`) | [`src/layouts/BaseLayout.astro#L2-L8`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/layouts/BaseLayout.astro#L2-L8) | Gỡ weight `500` hoặc chuyển sang variable font `@fontsource-variable` để giảm tải lạnh trang VI từ `23–24 req / ~325 KB Gzip` xuống `< 14 req / < 220 KB`. |
| **P2-2** | Chuẩn hóa `WebPage.isPartOf` trong JSON-LD | [`BrokerSchema.astro#L56`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/BrokerSchema.astro#L56), [`PageSchema.astro#L80`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/PageSchema.astro#L80) | Trỏ `isPartOf` về `https://rebatelab.org/#website` (và phát node `WebSite` thống nhất toàn site) thay vì `#organization`. |
| **P2-3** | Gắn `ogType="article"` cho 6 bài BOFU Guides | [`GuideArticleView.astro#L53`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/GuideArticleView.astro#L53) | Hiện 6 trang bài viết đang phát `og:type="website"`; thêm `ogType="article"` cho đồng bộ với schema `Article`. |
| **P2-4** | Bổ sung `/*` cho 4 dòng cuối `_redirects` & kiểm tra biến môi trường webhook | [`public/_redirects#L30-L33`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/public/_redirects#L30-L33), [`functions/api/register.ts`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/functions/api/register.ts) | Thêm cặp `/vi/about/*`, `/vi/privacy/*`, `/vi/terms/*`, `/vi/risk-disclaimer/*` cho nhất quán; cấu hình `LEAD_WEBHOOK_URL` trên Cloudflare Pages dashboard sau khi deploy để tự động hóa tiếp nhận lead (dù fallback `mailto:` đã đảm bảo 0 mất lead). |
| **P2-5** | Tinh chỉnh UX `PositionSizeCalculator` | [`PositionSizeCalculator.astro#L22-L25`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/PositionSizeCalculator.astro#L22-L25), [`#L145-L156`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/PositionSizeCalculator.astro#L145-L156) | Việt hóa `standard lot` trên bản VI; ghi rõ hoặc điều chỉnh khung ước tính hoàn phí khi người dùng chuyển dropdown từ `XAU/USD` sang các cặp tiền tệ `EUR/USD`, `USD/JPY`. |
| **P2-6** | Giảm nhắc `SP43` ở mặt tiền `/compare/` & chuẩn hóa heading Form | [`src/i18n/pages.ts#L69`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L69), [`ComparePageView.astro#L258`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/ComparePageView.astro#L258), [`IbTransferPageView.astro#L170`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/IbTransferPageView.astro#L170) | Giữ thuật ngữ `SP43` tập trung trong bài phân tích chuyên sâu; truyền `headingLevel="h2"` cho `AccountRegisterForm` khi đứng làm section độc lập trên Compare và IB Transfer. |
| **P2-7** | Bổ sung `astro check` vào CI & mở rộng build gate | [`package.json#L7`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/package.json#L7), [`scripts/verify-zero-placeholders.mjs`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/scripts/verify-zero-placeholders.mjs) | Chạy `astro check` trong pipeline build sẽ tự động bắt lỗi sai tên prop như P1-3 (`lastVerified`); có thể bổ sung regex `\bSSOT\b` và `hoa hồng IB gốc` vào `verify-zero-placeholders.mjs`. |
| **P2-8** | Xây dựng tín hiệu thực thể ngoài site & ảnh OG riêng sau launch | [`src/data/orgSchema.ts`](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/data/orgSchema.ts) | Khi đi vào vận hành, bổ sung `sameAs` (kênh chính thức), ảnh OG riêng cho 3 trang sàn và bằng chứng đánh giá độc lập (Trustpilot/FXVerify) để đẩy điểm YMYL/GEO lên `9.5+/10`. |

---

## 7. Phụ Lục — Tóm Tắt Dữ Liệu Kiểm Chứng Thực Thi

- `git branch --show-current` → `v2-cafef-overhaul` (HEAD `c04d009`).
- `node scripts/verify-zero-placeholders.mjs` → `[PASS] ... 0 placeholders, 0 internal leaks, 0 removed brokers/locales across 43 built files.`
- `scan.py` (38 HTML + toàn bộ text asset `dist/`) → `TO_CONFIRM: 0`, `TODO: 0`, `TBD: 0`, `undefined: 0`, `NaN: 0`, `html_comment: 0`, `90/10: 0`, `Bronze/Amber/ibShare/Tickmill/Vantage/Zalo/Telegram/fonts.googleapis: 0`, `broken_internal: {}`, `hreflang_problems: []`, `img_missing_alt: {}`, `img_missing_dim: {}`.
- `page_checks.py` (38/38 trang) → **0 Critical / 0 High / 0 Medium / 0 Low** (1.710 check đạt 100%).
- `metadata_template.py` (38/38 cặp) → `templated_count: 0`, `site_risk: low`.
- `ld.py` (38/38 JSON-LD `@graph`) → `Organization` đồng nhất 38/38, `FAQPage` 22/22 khớp `inLanguage`, `BreadcrumbList` 36/36 hợp lệ `0` `#fragment`, `HowTo: 0`.
- `deep_audit.py` → `math_issues: 0` (vét cạn `1..500 lot` × 12 tier), `_redirects`: `26` luật hợp lệ (`0` bad target, `0` loop).
- Playwright Chromium (`pw.py` + `pw_cold.py`, `1440×900` & `390×844`): `0` trang tràn khung ngang trên 38/38 trang; `0` lỗi JS `pageerror`; xác nhận trực tiếp clipboard, QR SVG, tabs, Sticky Bar `56px`, và 5 kịch bản Anti-Lead-Loss `/api/register`.
