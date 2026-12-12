# RebateLab v2 — Báo Cáo Nghiệm Thu Tiền Triển Khai (Phase 1D Pre-Launch QA)

- **Ngày nghiệm thu:** 2026-12-12
- **Nhánh Git:** `v2-cafef-overhaul` (tách biệt hoàn toàn với bản v1 trên `main`)
- **Kiến trúc:** Astro 5 Static (`compressHTML: true`) + Tailwind CSS v4 (CafeF Light UI × Backcom.io Conversion Engine) + Cloudflare Pages Function (`functions/api/register.ts`)
- **Tổng số trang HTML build:** **38 trang** (`19 VI` + `19 EN`, đối xứng 100%) + `sitemap-index.xml` + `sitemap-0.xml` + `llms.txt` + `robots.txt` + `_redirects`
- **Trạng thái nghiệm thu:** **PASS 100% (Sẵn sàng Deploy Production)**

---

## 1. Đối Chiếu Trước / Sau Với Danh Sách Lỗi P0 (`opus-5-5-prelaunch-audit.md`)

| Hạng mục kiểm tra | Hiện trạng v1 (`opus-5-5-prelaunch-audit.md`) | Kết quả v2 (`v2-cafef-overhaul`) | Trạng thái |
| :--- | :--- | :--- | :--- |
| Chuỗi `[TO CONFIRM]` trong HTML / JSON-LD / `llms.txt` | Rò rỉ trên nhiều trang + Telegram placeholder | **0 chuỗi** (chặn cứng bởi `verify-zero-placeholders.mjs`) | **PASS** |
| Rò rỉ tỷ lệ chia & bậc IB nội bộ (`90/10`, `Bronze`, `Amber`, `đối tác thông thường`) | Rủi ro lộ thông số nội bộ | **0 ký tự** trên toàn bộ 43 file `dist/` (HTML, CSS, JS, XML, TXT) | **PASS** |
| Phạm vi sàn (chỉ 3 sàn SSOT `code_aff.xlsx`) | Còn Tickmill, Vantage | **Chỉ 3 sàn:** Exness (`i5fxfd7atc`), XM (`CHY2C`), HFM (`30611541`); **0** Tickmill/Vantage | **PASS** |
| Phạm vi ngôn ngữ & dịch thuật | 10 ngôn ngữ, nhiều chuỗi dịch dở / lệch `hreflang` | **Chỉ 2 ngôn ngữ sạch 100% (`/` EN + `/vi/` VI)**, gỡ sạch 8 ngôn ngữ còn lại | **PASS** |
| Đối xứng `hreflang` 3 chiều (`en`, `vi`, `x-default`) | Sai lệch / thiếu đối xứng | **38/38 trang đối xứng 100%** (0 lỗi reciprocity) | **PASS** |
| XML Sitemap & `<lastmod>` | Thiếu `<lastmod>`, dư namespace `news/image/video` | **`sitemap-0.xml` có đủ 38/38 `<loc>` + `<lastmod>` + 3 `xhtml:link`**, 0 namespace thừa | **PASS** |
| Breadcrumb cấp 2 trang sàn | Dùng `#fragment` | Trỏ tới trang thật **`/vi/so-sanh-hoan-phi/` ↔ `/compare/`** | **PASS** |
| Kênh hỗ trợ & Chống mất lead (`functions/api/register.ts`) | Placeholder Telegram / giả báo thành công | Email `support@rebatelab.org` + Form chuyển tiếp `LEAD_WEBHOOK_URL`; khi chưa cấu hình/offline tự bật fallback `mailto:` điền sẵn + nút Copy tay (**không báo thành công ảo**) | **PASS** |
| Pháp lý YMYL & Bảo vệ danh tính | Rủi ro lộ thông tin cá nhân / thiếu miễn trừ | Định vị cổng thông tin độc lập toàn cầu, **0 Zalo / SĐT / địa chỉ VN**, đủ 5 trang pháp lý song ngữ + miễn trừ EEA/UK/USA | **PASS** |
| Máy tính hoàn phí & Dải Ticker SSR | Hardcode / fallback `$3/lot` | Đọc 100% từ JSON SSOT (`$3.60` Exness, `$5.85` XM, `$5.85` HFM), render số thật trong HTML tĩnh SSR | **PASS** |
| Bảo vệ file nguồn nhạy cảm (`.gitignore`) | Có nguy cơ đẩy file Excel/dump lên Git | `.gitignore` chặn cứng `code_aff.xlsx`, `reports/backcom-full-dump/`, `reports/evidence/` + Gate kiểm tra `code_aff.xlsx` không tồn tại trong `public/` hay `dist/` | **PASS** |

---

## 2. Kết Quả 4-Layer Build Gate (`npm run build`)

```text
[build] 38 page(s) built in 4.44s
[PASS] RebateLab v2 4-Layer Build Gate passed: 0 placeholders, 0 internal leaks, 0 removed brokers/locales across 43 built files.
```

- **Layer 1 (Zero Placeholders):** 0 `[TO CONFIRM]`, 0 `TBD`, 0 `lorem ipsum`.
- **Layer 2 (Zero Internal Leaks):** 0 `90/10`, 0 `đối tác thông thường`, 0 `Bronze`, 0 `Amber`, 0 `ibShare`/`clientShare`/`grossCommission`, 0 `zalo`.
- **Layer 3 (Removed Brokers & Locales):** 0 `tickmill`, 0 `vantage`, 0 thư mục `th/id/es/ar/pt/ja/zh/ko`.
- **Layer 4 (Source Hygiene):** 0 `code_aff.xlsx` trong `public/` hoặc `dist/`; 0 raw HTML comments `<!--` trong `dist/`.

---

## 3. Kết Quả Kiểm Toán `claude-seo` Trên Toàn Bộ 38 Trang

Chạy trực tiếp bộ kiểm định deterministic của `claude-seo`:

1. **`page_checks.py` (47 kiểm tra on-page × 38 trang = 1,786 lượt kiểm tra):**
   - **Critical:** `0`
   - **High:** `0`
   - **Medium:** `0` (toàn bộ 38 `<title>` ≤ 60 ký tự, toàn bộ 38 `<meta name="description">` 130–160 ký tự, 0 `thin-content`, 1 `<h1>` duy nhất mỗi trang)
   - **Low:** `0` (0 `heading-level-skip`, 0 ảnh thiếu `alt`, 0 canonical sai)
2. **`metadata_template.py` (38 cặp Title / Description):**
   - `templated_count`: **`0 / 38`** (`templated_ratio: 0.0`)
   - `site_risk`: **`low`**
3. **Kiểm tra cấu trúc liên kết & Schema JSON-LD:**
   - **Broken internal links:** `0` trên toàn bộ 38 trang
   - **JSON-LD `@graph`:** 38/38 trang hợp lệ (`Organization` có `logo-square.png` `512×512`, `FAQPage.inLanguage` khớp 100% `en`/`vi`, `Article` cho 6 trang BOFU, `WebApplication` cho 6 trang Công cụ, `FinancialProduct` cho 6 trang sàn)
   - **Sitemaps:** `sitemap-index.xml` → `sitemap-0.xml` khớp 1:1 với 38/38 URL HTML đã build.

---

## 4. Kết Quả Nghiệm Thu Giao Diện & Tương Tác Bằng Playwright

Kiểm định trên `astro preview --host 127.0.0.1 --port 4321` ở 2 khung hình chuẩn Desktop (`1440×900`) và Mobile (`390×844`):

| Trang kiểm tra | Viewport | Overflow ngang | Ảnh lỗi | Lỗi HTTP / Console | Điểm kiểm định nổi bật |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `/vi/` (Trang chủ) | Desktop `1440×900` | `false` | `0` | `0` | Logo bình thí nghiệm nền trắng rõ nét; bảng 3 sàn 2 dòng gọn (`TRẢ TIỀN & SPREAD`); máy tính sidebar đổi HFM 50 lot ra `+$292.50` + mã `30611541`; tổng dung lượng tải nội bộ `385.6 KB` (`0` Google Fonts) |
| `/vi/` (Trang chủ) | Mobile `390×844` | `false` (`390/390`) | `0` | `0` | H1 gọn rõ; thẻ Exness & XM hiển thị đủ 2 dòng `Spread gốc 100%` không còn cắt chữ `...` |
| `/vi/san/hfm/` (Trang sàn) | Desktop `1440×900` | `false` | `0` | `0`* | 1 khối tóm tắt súc tích dưới H1; `GIẤY PHÉP` hiển thị trọn vẹn `FSA · FSCA · DFSA`; tab Đổi IB mở mượt; form test anti-lead-loss giữ `deliveredHidden: true` & bật `fallbackVisible: true` kèm số TK `88991122` |
| `/vi/san/hfm/` (Trang sàn) | Mobile `390×844` | `false` (`390/390`) | `0` | `0` | Thẻ hành động nhanh (`$5.85/lot`, mã `30611541`, nút `Đăng Ký →` + `Đổi Mã IB`) nằm ngay dưới H1 trong màn hình đầu (`bottom = 508px ≤ 844px`) + thanh sticky dưới `56px` |
| 3 trang Công cụ + Hub (`/vi/cong-cu/*`) | Desktop + Mobile | `false` (`390/390`) | `0` | `0` | HTTP 200, 1 H1/trang, tương tác tính phí/lot/giờ chạy ổn định |
| 3 bài BOFU + Hub (`/vi/kien-thuc/*`) | Desktop + Mobile | `false` (`390/390`) | `0` | `0` | Bảng so sánh Link Gốc vs Link Markup (SP43), bảng chi phí XAU/USD và checklist DNS 1.1.1.1 hiển thị sạch không vỡ khung |
| `/vi/lien-he/`, `/`, `/brokers/hfm/` | Desktop + Mobile | `false` (`390/390`) | `0` | `0` | HTTP 200, 0 ảnh lỗi, đồng bộ giao diện EN/VI |

*\*Lưu ý: Trong kịch bản test form trên static preview local, gọi `/api/register` trả về 404 theo đúng thiết kế để kiểm chứng cơ chế anti-lead-loss chuyển sang fallback `mailto:` + Copy tay thành công.*

---

## 5. Danh Mục Đầy Đủ 38 Trang v2 Đã Build

| # | Nhóm trang | URL Tiếng Việt (`/vi/`) | URL Tiếng Anh (`/`) |
| :-: | :--- | :--- | :--- |
| 1 | Trang chủ | `/vi/` | `/` |
| 2 | So sánh 3 sàn | `/vi/so-sanh-hoan-phi/` | `/compare/` |
| 3 | Chuyển IB | `/vi/huong-dan-chuyen-ib/` | `/ib-transfer/` |
| 4 | Sàn Exness | `/vi/san/exness/` | `/brokers/exness/` |
| 5 | Sàn XM | `/vi/san/xm/` | `/brokers/xm/` |
| 6 | Sàn HFM | `/vi/san/hfm/` | `/brokers/hfm/` |
| 7 | Hub Công cụ | `/vi/cong-cu/` | `/tools/` |
| 8 | Tính hoàn phí 3 sàn | `/vi/cong-cu/tinh-hoan-phi/` | `/tools/rebate-calculator/` |
| 9 | Tính lot Vàng & Forex | `/vi/cong-cu/tinh-lot-vang-forex/` | `/tools/position-size-calculator/` |
| 10 | Giờ giao dịch Forex | `/vi/cong-cu/gio-giao-dich-forex/` | `/tools/forex-market-hours/` |
| 11 | Hub Kiến thức | `/vi/kien-thuc/` | `/guides/` |
| 12 | BOFU 1: Backcom & Bẫy Markup | `/vi/kien-thuc/backcom-la-gi-va-bay-markup-spread/` | `/guides/what-is-forex-rebate-and-markup-trap/` |
| 13 | BOFU 2: Chi phí Vàng 3 sàn | `/vi/kien-thuc/so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm/` | `/guides/xauusd-trading-cost-exness-xm-hfm/` |
| 14 | BOFU 3: Vào sàn DNS 1.1.1.1 | `/vi/kien-thuc/cach-vao-san-exness-xm-hfm-khi-bi-chan/` | `/guides/access-exness-xm-hfm-dns-guide/` |
| 15 | Giới thiệu | `/vi/gioi-thieu/` | `/about/` |
| 16 | Liên hệ & Kiểm tra ID | `/vi/lien-he/` | `/contact/` |
| 17 | Cảnh báo rủi ro | `/vi/canh-bao-rui-ro/` | `/risk-disclaimer/` |
| 18 | Chính sách bảo mật | `/vi/chinh-sach-bao-mat/` | `/privacy/` |
| 19 | Điều khoản sử dụng | `/vi/dieu-khoan-su-dung/` | `/terms/` |

---

## 6. Checklist Triển Khai Cloudflare Pages

1. **Build command:** `npm run build` | **Output directory:** `dist` | **Functions directory:** `functions/` (tự động nhận `functions/api/register.ts`).
2. **Biến môi trường (Production Environment Variable):** Cấu hình `LEAD_WEBHOOK_URL` (Webhook Web3Forms / Google Apps Script / Telegram Bot nội bộ) trong Cloudflare Pages Settings để form kiểm tra ID gửi trực tiếp về kho lead. Nếu chưa cài, frontend vẫn đảm bảo không mất lead nhờ fallback `mailto:support@rebatelab.org` + nút Copy tay.
3. **Redirects & SEO:** File `public/_redirects` tự động chuyển hướng 301 các URL cũ từ v1 sang v2; gửi `https://rebatelab.org/sitemap-index.xml` lên Google Search Console và Bing Webmaster Tools sau khi merge `v2-cafef-overhaul` vào `main`.
