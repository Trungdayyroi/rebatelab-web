# Kế Hoạch Đại Tu `rebatelab.org` v2 — "CafeF Trust UI × Backcom.io Conversion Engine"

> **Trạng thái bước này:** PLAN & CODEBASE MAPPING ONLY (0 tệp trong `src/`, `scripts/`, `public/` bị chỉnh sửa hay xóa).  
> **Ngày lập kế hoạch:** 12/12/2026 · **Thư mục dự án:** `C:\Users\Trung Doan\OneDrive\Máy tính\site`  
> **Tài liệu đối chiếu:**
> 1. [benchmark-backcom-cafef-blueprint.md](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/benchmark-backcom-cafef-blueprint.md) (Thiết kế lai v2 đã duyệt)
> 2. [opus-5-5-prelaunch-audit.md](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/opus-5-5-prelaunch-audit.md) (Checklist P0/P1/P2 bắt buộc không lặp lại)
> 3. [code_aff.xlsx](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/code_aff.xlsx) (Nguồn dữ liệu duy nhất — SSOT cho 3 sàn Exness, XM, HFM)

---

## 0. Tóm tắt hiện trạng mã nguồn v1 & Phát hiện quan trọng trước khi code

Qua rà soát trực tiếp toàn bộ cây dự án hiện tại (**65 tệp `src/`**, **3 tệp `scripts/`**, **11 tệp `public/`**, **6 tệp cấu hình/dữ liệu gốc**, bản build v1 `dist/` gồm **93 trang HTML**), ghi nhận **5 phát hiện kỹ thuật quan trọng** ảnh hưởng trực tiếp tới kế hoạch đại tu:

1. **Thư mục chưa khởi tạo Git (`.git` chưa tồn tại):** Lệnh `git status` trả về `not a git repository`. Do đó bước đầu tiên của Phase 1A sẽ là `git init` + tạo `.gitignore` + commit snapshot toàn bộ bản v1 vào nhánh `main`, rồi mới chạy `git checkout -b v2-cafef-overhaul` để tách biệt tuyệt đối bản v1 và v2.
2. **Dữ liệu sàn v1 đang lệch với `code_aff.xlsx` & chứa chuỗi vá lỗi hỏng:**
   - `src/data/brokers/*.json` hiện vẫn giữ 5 sàn (gồm cả `tickmill.json`, `vantage.json`) và dùng số liệu cũ (XM `"Up to $18.00/lot"` / `$8.00`, HFM `$4.50` / `$3.60`), **không khớp** `code_aff.xlsx` (Exness `$3.60` / Up to `$15.30`, XM `$5.85` / Up to `$15.30`, HFM `$5.85` / Up to `$11.70`).
   - Trong `src/i18n/brokers.ts` (80 KB), một đợt thay thế hàng loạt `[TO CONFIRM]` bằng `"xác nhận theo hợp đồng sàn"` trước đây đã để lọt chuỗi tiếng Việt này vào bản tiếng Thái/khác và làm hỏng câu tiếng Việt (ví dụ: *"yêu cầu gắn dưới Affiliate / IB ID xác nhận theo hợp đồng sàn"*, *"bấm link đăng ký đối tác Exness ."*). Đại tu v2 sẽ viết sạch 100% cho duy nhất 2 ngôn ngữ `vi` + `en`.
3. **Bộ nhận diện tĩnh trong `public/` vẫn mang giao diện Dark Neon v1:** `public/favicon.svg`, `public/images/logo-square.png` (512×512) và `public/og-default.png` (1200×630) đều có nền đen `#090a08` + nét neon `#8dff08`. Cần làm mới sang hệ màu CafeF Finance Navy `#004370` + `#0E8A38` cho đồng nhất toàn site và rich results.
4. **Một số nền móng tốt của v1 có thể tái sử dụng/nâng cấp ngay:** Astro 5 + Tailwind v4 + `@fontsource/be-vietnam-pro` + `@fontsource/jetbrains-mono` + `qrcode` đã cài sẵn trong `package.json`; `compressHTML: true` đã bật; `AccountRegisterForm.astro` đã có sẵn cơ chế submit endpoint + fallback `mailto:`; `scripts/verify-zero-placeholders.mjs` đã tồn tại và sẽ được nâng cấp thành **Zero-Placeholder + Zero-Leak + Scope Gate**.
5. **Đối chiếu quyết định khóa cứng của chủ dự án với Blueprint:**
   - **Kênh hỗ trợ:** Ghi đè phần Zalo/Telegram trong Blueprint cũ → Chỉ dùng **Email `mailto:support@rebatelab.org` + Form đăng ký/kiểm tra ID tài khoản** (hỗ trợ Cloudflare Pages Function `/api/register` + fallback `mailto:` điền sẵn mẫu). Không gắn Zalo, không để `[TO CONFIRM]` cho Telegram, không tiết lộ danh tính cá nhân hay địa chỉ tại Việt Nam.
   - **Zero-Leak tuyệt đối:** Không xuất hiện tỷ lệ chia nội bộ (`90/10`) hay cấp bậc IB (`đối tác thông thường`, `Bronze`, `Amber`) ở bất kỳ file HTML, JSON, JSON-LD hay code comment nào.

### Bảng chốt SSOT 3 sàn từ `code_aff.xlsx` (Khóa cứng)

| Sàn | Mã IB / Ref | Link VI | Link EN | Hoàn Vàng (XAU/USD) | Mức tối đa (`Up to`) | Cơ chế trả & Cam kết |
|---|---|---|---|---:|---:|---|
| **Exness** | `i5fxfd7atc` | `https://one.toexness.com/intl/vi/a/i5fxfd7atc` | `https://one.toexness.com/intl/en/a/i5fxfd7atc` *(verify HTTP ở 1A; fallback link gốc nếu lỗi)* | **`$3.60 / lot`** | **`$15.30 / lot`** | Tự động hằng ngày (trưa UTC+7) vào TK giao dịch · Min `$0` · **0% Markup** |
| **XM** | `CHY2C` | `https://affs.click/RYNi2` *(kèm hộp copy `CHY2C` 1 chạm)* | `https://affs.click/RYNi2` *(kèm hộp copy `CHY2C` 1 chạm)* | **`$5.85 / lot`** | **`$15.30 / lot`** | Tự động hằng ngày (8–9h UTC+7) vào Ví My Wallet · Min `$0` · **0% Markup** |
| **HFM** | `30611541` | `https://www.hfm.com/sv/vn/?refid=30611541` | `https://www.hfm.com/sv/en/?refid=30611541` | **`$5.85 / lot`** | **`$11.70 / lot`** | Tự động hằng ngày (buổi sáng UTC+7) vào TK giao dịch · Min `$0` · **Cam kết 0% Markup spread** |

---

## 1. Bảng Đối Chiếu Toàn Bộ Mã Nguồn Hiện Tại (`src/`, `scripts/`, `public/`, gốc)

> Toàn bộ **85 tệp** hiện có trong dự án (trừ `reports/`, `node_modules/`, `dist/`, `.astro/`) được phân loại đầy đủ 100% vào 3 nhóm bên dưới.

### 1.1. Cấu hình gốc, `scripts/` và `public/` (20 tệp)

| GIỮ NGUYÊN (Tái sử dụng) | VIẾT LẠI / REFACTOR | XÓA BỎ (Dọn rác v1) |
|---|---|---|
| `code_aff.xlsx` — Nguồn SSOT duy nhất cho 3 sàn (chỉ đọc). | `astro.config.mjs` — Rút từ 10 locale xuống `['en', 'vi']`; giữ `output: 'static'`, `trailingSlash: 'always'`, `compressHTML: true`; bỏ `@astrojs/sitemap` mặc định để dùng sitemap XML đối xứng theo `ROUTE_MAP` có `<lastmod>`. | `data/google-sheets-template.csv` — Template CSV cũ chứa 5 sàn (gồm Tickmill, Vantage), `[TO CONFIRM]` và rate cũ không khớp `code_aff.xlsx`. |
| `tsconfig.json` — Cấu hình strict TypeScript cho Astro, đã exclude `dist` & `reports`. | `package.json` — Giữ Astro 5, Tailwind v4, `@fontsource/be-vietnam-pro`, `@fontsource/jetbrains-mono`, `qrcode`; gỡ hook `prebuild: sync-sheets.mjs`, giữ gate `build: "astro build && node scripts/verify-zero-placeholders.mjs"`. | `.github/workflows/daily-news-update.yml` — Workflow cron cào tin RSS v1 không dùng trong MVP v2. |
| `public/robots.txt` — Đã mở chuẩn cho `*`, `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` và trỏ `sitemap-index.xml`. | `scripts/verify-zero-placeholders.mjs` — Nâng cấp thành **Zero-Placeholder + Zero-Leak + Scope Gate**: chặn `[TO CONFIRM]`, `xác nhận theo hợp đồng sàn`, `TBD`, `90/10`, `đối tác thông thường`, `Bronze`, `Amber`, `tickmill`, `vantage`, `zalo`, thư mục 8 locale đã bỏ. | `scripts/sync-sheets.mjs` — Script đồng bộ Google Sheets CSV gắn với cấu trúc bảng cũ của v1. |
| `public/images/brokers/exness.png` — Logo 128×128 sắc nét, hợp nền sáng. | `public/llms.txt` — Viết lại hoàn toàn cho 3 sàn Exness/XM/HFM theo số liệu `code_aff.xlsx`, chỉ 2 ngôn ngữ `EN`/`VI`, cập nhật bộ URL v2, 0 placeholder. | `scripts/fetch-broker-news.mjs` — Script cào RSS v1 tham chiếu Tickmill và `news.json` trống. |
| `public/images/brokers/xm.png` — Logo 128×128 sắc nét. | `public/favicon.svg` — Đổi từ Dark Neon `#090a08`/`#8dff08` sang Navy CafeF `#004370` + xanh tài chính `#0E8A38`. | `public/images/brokers/tickmill.png` — Tickmill bị gỡ hoàn toàn. |
| `public/images/brokers/hfm.png` — Logo 128×128 sắc nét. | `public/images/logo-square.png` — Render lại PNG 512×512 tông `#004370` cho Organization Schema logo. | `public/images/brokers/vantage.png` — Vantage bị gỡ hoàn toàn. |
| — | `public/og-default.png` — Thiết kế lại ảnh OG 1200×630 nền sáng tài chính (RebateLab · Exness / XM / HFM · 0% Markup) thay ảnh biểu đồ neon tối không chữ. | `public/images/brokers/vantage.svg` — Vantage bị gỡ hoàn toàn. |

### 1.2. `src/styles/`, `src/layouts/` và `src/data/` (12 tệp)

| GIỮ NGUYÊN (Tái sử dụng) | VIẾT LẠI / REFACTOR | XÓA BỎ (Dọn rác v1) |
|---|---|---|
| *(Không có tệp giữ nguyên 100% ở nhóm này — tất cả đều cần chuyển sang Light CafeF & SSOT 3 sàn)* | `src/styles/global.css` — Viết lại thành **Light Mode duy nhất** theo token CafeF (`#F5F6F8`, `#FFFFFF`, `#F1F3F6`, `#004370`, `#0B75B1`, `#0E8A38`, `#33A42E`/`#16803C`, `#C32022`, viền `1px #EEEEEE`, bo góc `0–4px`); bỏ toàn bộ Dark Neon, glassmorphism, spotlight, marquee, shimmer. | `src/data/brokers/tickmill.json` — Gỡ bỏ hoàn toàn Tickmill. |
| — | `src/layouts/BaseLayout.astro` — Gỡ Dark theme, anti-FOUC script, `ThemeToggle`, Google Fonts ngoài (`extraFontMap` — sửa lỗi T1/GDPR); dựng **Top Ticker Strip** + **Flat Navy Navbar `#004370` (44px)** + Footer 3 cột `#F1F3F6` có link pháp lý bản địa hóa & Risk Warning; dùng `routeKey` xuất `hreflang` đối xứng `en`/`vi`/`x-default`. | `src/data/brokers/vantage.json` — Gỡ bỏ hoàn toàn Vantage. |
| — | `src/data/site.json` — Cập nhật cấu hình song ngữ v2, `support@rebatelab.org`, công bố IB/Risk Warning sạch, không gắn tên cá nhân/địa chỉ VN. | `src/data/news.json` — Tệp tin RSS trống của v1; thay bằng `src/data/ticker.json` (SSR ticker fallback) và `src/data/guides/*.ts` (3 bài BOFU). |
| — | `src/data/schema.ts` — Chuẩn hóa TypeScript SSOT v2: `xauRebatePerLot`, `maxRebatePerLot`, `partnerLinks: { vi, en }`, `noMarkupCommitment`, `payoutSchedule`, `payoutWallet`, `netCostRows`, `eligibleRules`, `exclusionRules`, `accountCalc` (tuyệt đối không có field cấp bậc IB nội bộ hay tỷ lệ chia). | — |
| — | `src/data/orgSchema.ts` — Giữ singleton `@id: https://rebatelab.org/#organization`, thu gọn `availableLanguage` còn `['en', 'vi']`, trỏ `logo-square.png` mới & `support@rebatelab.org`. | — |
| — | `src/data/brokers/index.ts` — Chỉ export đúng 3 sàn `[exness, xm, hfm]`. | — |
| — | `src/data/brokers/exness.json` — Khớp 100% `code_aff.xlsx` (`i5fxfd7atc`, `$3.60/lot` XAU, Up to `$15.30/lot`, link VI/EN, trả trưa hằng ngày về TK GD, 0% Markup, nêu rõ loại trừ Copy Trading & EXD-Cashback). | — |
| — | `src/data/brokers/xm.json` — Khớp 100% `code_aff.xlsx` (`CHY2C`, `https://affs.click/RYNi2`, `$5.85/lot` XAU, Up to `$15.30/lot`, trả sáng 8–9h hằng ngày về My Wallet, quy trình Mở thêm TK, loại trừ lệnh ≤3 phút & bonus & Shares; xóa sạch số cũ `$18`/`$8`). | — |
| — | `src/data/brokers/hfm.json` — Khớp 100% `code_aff.xlsx` (`30611541`, link `/sv/vn/` & `/sv/en/`, `$5.85/lot` XAU **No-Markup**, Up to `$11.70/lot`, trả sáng hằng ngày về TK GD, quy trình Đổi Partner Ví + mở TK mới; xóa sạch số cũ `$4.50`/`$3.60`). | — |

### 1.3. `src/i18n/` (12 tệp)

| GIỮ NGUYÊN (Tái sử dụng) | VIẾT LẠI / REFACTOR | XÓA BỎ (Dọn rác v1) |
|---|---|---|
| *(Tất cả tệp i18n cũ đều chứa 10 ngôn ngữ và 5 sàn nên cần rút gọn hoặc xóa)* | `src/i18n/config.ts` — Rút còn `LOCALES = ['en', 'vi']`, bổ sung `getLocalizedPath(locale, routeKey)` và `getHreflangLinks(origin, routeKey)` (3 thẻ đối xứng `en`, `vi`, `x-default`). | `src/i18n/brokers_localized_gen.ts` — Trình sinh nội dung cho 8 locale đã xóa (`th, id, es, ar, pt, ja, zh, ko`). |
| — | `src/i18n/nav.ts` — Chỉ giữ `vi` + `en`, đổi nhãn theo menu phẳng CafeF (`Trang chủ \| Exness \| XM \| HFM \| So sánh \| Chuyển IB \| Công cụ \| Kiến thức`), bỏ dấu `?` thừa (lỗi S7 Opus 5.5). | `src/i18n/ui_extra.ts` — Từ điển dành riêng cho 4 locale bị xóa (`pt, ja, zh, ko`). |
| — | `src/i18n/form.ts` — Chỉ giữ `vi` + `en`, bỏ trường/nhãn Telegram & Zalo, chuẩn hóa form đăng ký/kiểm tra ID tài khoản 3 sàn. | `src/i18n/vantage_i18n.ts` — Bản dịch riêng của Vantage đã gỡ. |
| — | `src/i18n/brokers.ts` — Cắt giảm từ 80 KB (10 locale + chuỗi hỏng `"xác nhận theo hợp đồng sàn"`) xuống bản sạch 100% cho `vi` + `en` × 3 sàn theo `code_aff.xlsx`. | `src/i18n/showcase.ts` — Thuộc widget dark glass `BrokerShowcase.astro` đã bỏ. |
| — | `src/i18n/home_faq.ts` — Chỉ giữ `vi` + `en`, viết lại 6–8 FAQ chuẩn 3 sàn, cơ chế No-Markup, trả tự động hằng ngày, đồng bộ 100% với `FAQPage` JSON-LD. | `src/i18n/vip.ts` — Khối VIP Desk v1 tạo vòng lặp chết sang `/support/` (lỗi X2 Opus 5.5). |
| — | `src/i18n/pages.ts` — Chỉ giữ `vi` + `en`, viết nội dung sạch cho So sánh, Chuyển IB, 4 trang Công cụ và 5 trang Pháp lý YMYL (xóa chuỗi `"4 Core Brokers"`, `"$3/lot sample"`, Tickmill/Vantage). | — |
| — | `src/i18n/ui.ts` — Cắt gọn từ 71 KB xuống duy nhất `vi` + `en` khớp bộ nhãn giao diện CafeF v2. | — |

### 1.4. `src/components/` (28 tệp)

| GIỮ NGUYÊN (Tái sử dụng) | VIẾT LẠI / REFACTOR | XÓA BỎ (Dọn rác v1) |
|---|---|---|
| `src/components/Icon.astro` — Giữ bộ icon SVG nội tuyến không phụ thuộc bên ngoài (chỉ bổ sung thêm vài icon gọn như `clock`, `mail`, `alert`, `book`, `external-link`). | `src/components/BrokerBadge.astro` — Giữ Exness/XM/HFM, gỡ Tickmill/Vantage, đổi bo góc sang `4px` hợp nền sáng `#FFFFFF`. | `src/components/ThemeToggle.astro` — v2 chỉ dùng Light Mode duy nhất. |
| `src/components/AffiliateQr.astro` — Giữ logic sinh QR SVG build-time qua thư viện `qrcode` (chỉ chỉnh khung viền hairline `1px #EEEEEE`, bo góc `4px`). | `src/components/CountryFlag.astro` — Chỉ giữ cờ `vi` và `en`, xóa 8 cờ còn lại. | `src/components/HeroVisualHub.astro` — Widget mạch điện SVG 5 sàn dark neon v1; thay bằng Hero CafeF gọn + Sidebar Calculator sticky. |
| — | `src/components/LanguageSwitcher.astro` — Chuyển từ dropdown 10 ngôn ngữ sang nút gạt gọn `VI \| EN` 1 chạm ngay thanh `#004370`, dùng `ROUTE_MAP` đổi đúng slug đối ứng. | `src/components/BrokerMarquee.astro` — Thanh chạy chữ neon v1; thay bằng `TopTicker.astro` tĩnh SSR + fetch nhẹ ≤ 2s. |
| — | `src/components/AccountRegisterForm.astro` — Giữ cơ chế submit API (`/api/register` hoặc `PUBLIC_FORM_ENDPOINT`) + fallback `mailto:support@rebatelab.org` điền sẵn mẫu; rút danh sách sàn còn `Exness, XM, HFM`, bỏ ô Telegram, style CafeF `4px` + nút `#0E8A38`. | `src/components/BrokerShowcase.astro` — Widget master-detail dark glass 434 dòng chứa `METRICS_BY_SLUG` hardcode; thay bằng bảng đối chiếu mật độ cao `BrokerCompareTable.astro`. |
| — | `src/components/AccountSetupTabs.astro` — Giữ thế mạnh 2 tab (Mở mới / Đã có TK chuyển IB) + nút copy mẫu email tiếng Anh 1 chạm + QR + Form đăng ký; bổ sung hộp copy mã IB 1 chạm, lưu ý tab ẩn danh, style CafeF sáng. | `src/components/BentoFeatures.astro` — Thẻ Bento glassmorphism v1 (còn nhắc Tickmill); thay bằng khối biên tập *"Tại sao không dùng Link Markup?"* (`NoMarkupBlock.astro`). |
| — | `src/components/ConditionsBlock.astro` — Chuyển sang bố cục 2 cột kẻ mảnh `[Điều kiện nhận hoàn]` vs `[Lệnh không được hoàn]` + dải thông số trả tiền tự động (Exness/XM/HFM), không còn ô trống/placeholder. | `src/components/CostComparison.astro` — Slider minh họa tổng quát không gắn số liệu sàn thật; thay bằng thanh Net Cost lấy trực tiếp từ SSOT trong Calculator. |
| — | `src/components/FaqSection.astro` — Chuyển sang accordion `<details>` viền `1px #EEEEEE` gọn mắt (đồng bộ 100% `FAQPage` JSON-LD). | `src/components/CashflowSteps.astro` — 3 thẻ bước kiểu SaaS neon; thay bằng khối quy trình 3 bước 2 tab (Mới/Cũ) gọn theo wireframe CafeF. |
| — | `src/components/HomeFaqBlock.astro` — Đổi sang accordion CafeF viền `#EEEEEE`, gỡ thẻ commitment 5 sàn v1. | `src/components/HowItWorksView.astro` — Tách thành `IbTransferPageView.astro` (trung tâm chuyển IB) + bài BOFU #1 (cơ chế backcom & bẫy Markup). |
| — | `src/components/RebateTable.astro` — Bảng dữ liệu tài chính kiểu bảng giá vàng CafeF (`#F1F3F6` thead, `1px #EEEEEE`, `tabular-mono`, số tiền xanh `#16803C`/`#33A42E`, nhãn `0% Markup`), gỡ thanh VIP v1. | `src/components/SupportPageView.astro` — Tách rõ thành `IbTransferPageView.astro` (`/huong-dan-chuyen-ib/`) và `ContactPageView.astro` (`/lien-he/`). |
| — | `src/components/RebateCalculator.astro` — Đọc 100% SSOT từ JSON (`xauRebatePerLot`, `accountCalc`), render SSR giá trị thật ngay trong HTML tĩnh (không JS vẫn đúng), nút chọn nhanh `10 \| 50 \| 200 lot`, chặn tuyệt đối lỗi parse `"Up to"`, fallback `$3` hay `net < 0`. | — |
| — | `src/components/MultiBrokerCalculator.astro` — Rút còn 3 sàn Exness/XM/HFM từ SSOT, so sánh tiền hoàn tháng/năm & chi phí ròng (Net Cost) trực diện, gắn nút copy mã + CTA mở TK. | — |
| — | `src/components/BrokerSchema.astro` — Sửa triệt để lỗi S4/S5/S7/S9 của Opus 5.5: 1 `@id` toàn cục cho mỗi sàn (`#exness`, `#xm`, `#hfm`), Breadcrumb cấp 2 trỏ trang thật (`/vi/so-sanh-hoan-phi/` hoặc `/compare/`), đủ `datePublished`/`dateModified`, `Service` có `Offer`/`UnitPriceSpecification` USD/lot, `FAQPage` khớp `inLanguage`. | — |
| — | `src/components/PageSchema.astro` — Hỗ trợ `WebPage`, `CollectionPage`, `ContactPage`, `AboutPage`, `WebApplication` (3 tool), `Article`/`BlogPosting` (3 bài BOFU), `FAQPage`; **gỡ bỏ `HowTo` schema** (Google đã ngừng hỗ trợ — lỗi S6 Opus 5.5). | — |
| — | `src/components/EeatFooterBlock.astro` — Hộp kiểm chứng dữ liệu & công bố IB gọn kiểu CafeF (ngày cập nhật, quy trình đối soát, miễn trừ — không lộ tên cá nhân/địa chỉ VN). | — |
| — | `src/components/HomePageView.astro` — Dựng lại theo Wireframe 4.3A: lưới `1140px` (`70%` nội dung trái / `30%` sidebar phải sticky gồm máy tính nhanh + hộp kiểm tra ID + bảng giờ trả tiền). | — |
| — | `src/components/BrokerPageView.astro` — Dựng lại theo Wireframe 4.3B: lưới `1140px` (`70%` phân tích sâu / `30%` sticky conversion card + mục lục nhanh + so sánh 2 sàn còn lại), tối ưu chiều dài `~4.500–5.500px` Desktop + **Sticky Bottom Bar `56px` trên Mobile**. | — |
| — | `src/components/ToolsPageView.astro` — Chuyển thành trang Hub Công cụ (`/vi/cong-cu/` & `/tools/`) điều hướng tới 3 công cụ độc lập. | — |

### 1.5. `src/pages/` (13 tệp hiện tại)

| GIỮ NGUYÊN (Tái sử dụng) | VIẾT LẠI / REFACTOR | XÓA BỎ (Dọn rác v1) |
|---|---|---|
| *(Chuyển sang routing tường minh cho 2 ngôn ngữ `en` gốc + `vi` với slug bản địa chuẩn Blueprint)* | `src/pages/index.astro` — Trang chủ EN `/` gọi `HomePageView v2`. | `src/pages/tools.astro` — Đổi thành thư mục `src/pages/tools/index.astro` + 3 trang con. |
| — | `src/pages/brokers/[slug].astro` — Đổi slug gọn thành `exness`, `xm`, `hfm` (`/brokers/exness/`, `/brokers/xm/`, `/brokers/hfm/`). | `src/pages/how-it-works.astro` — Thay bằng `/ib-transfer/` + `/compare/` + bài BOFU #1. |
| — | `src/pages/about.astro` — Refactor dùng chung `LegalPageView.astro` song ngữ, **bỏ `noHreflang={true}`**, đối xứng `hreflang` với `/vi/gioi-thieu/`, xóa Tickmill/Vantage. | `src/pages/support.astro` — Tách thành `/contact/` và `/ib-transfer/`. |
| — | `src/pages/privacy.astro` — Dùng `LegalPageView.astro`, đối xứng `/vi/chinh-sach-bao-mat/`, xóa nội dung localStorage dark-mode & Telegram. | `src/pages/[lang]/index.astro` — Bỏ route động 9 ngôn ngữ; thay bằng thư mục tường minh `src/pages/vi/`. |
| — | `src/pages/terms.astro` — Dùng `LegalPageView.astro`, đối xứng `/vi/dieu-khoan-su-dung/`, cập nhật lịch trả tự động hằng ngày cho 3 sàn Exness/XM/HFM. | `src/pages/[lang]/brokers/[slug].astro` — Thay bằng `src/pages/vi/san/[slug].astro`. |
| — | — | `src/pages/[lang]/how-it-works.astro` — Thay bằng `src/pages/vi/huong-dan-chuyen-ib.astro`. |
| — | — | `src/pages/[lang]/tools.astro` — Thay bằng `src/pages/vi/cong-cu/*.astro`. |
| — | — | `src/pages/[lang]/support.astro` — Thay bằng `src/pages/vi/lien-he.astro`. |

**Tổng kiểm soát dọn dẹp:** Giữ nguyên **6 tệp** · Viết lại/Refactor **44 tệp** · Xóa bỏ **35 tệp rác v1** (tổng = 85/85 tệp hiện hữu, 0 sót tệp).

---

## 2. Kiến Trúc Dữ Liệu, Thành Phần & Routing Mới (v2)

### 2.1. Sơ đồ cây thư mục dữ liệu & ứng dụng (`src/data/`, `src/i18n/`, `functions/`)

```text
site/
├── functions/
│   └── api/
│       └── register.ts                  # Cloudflare Pages Function nhận POST form đăng ký/kiểm tra ID (validate 3 sàn + optional webhook/email forwarding, fallback mailto ở client)
├── public/
│   ├── _redirects                       # 301 safety redirects từ URL v1 cũ (nếu có traffic/bookmark cũ) sang URL v2
│   ├── favicon.svg                      # Navy #004370 + #0E8A38 vector
│   ├── llms.txt                         # Chuẩn AI crawlers: 3 sàn, số liệu code_aff.xlsx, 2 ngôn ngữ EN/VI
│   ├── og-default.png                   # 1200×630 Light Finance card
│   ├── robots.txt                       # Allow AI crawlers + Sitemap
│   └── images/
│       ├── logo-square.png              # 512×512 Navy brand icon cho Organization JSON-LD
│       └── brokers/
│           ├── exness.png
│           ├── xm.png
│           └── hfm.png
├── scripts/
│   └── verify-zero-placeholders.mjs     # Build-gate 4 lớp: Zero-Placeholder + Zero-Leak + Scope 3 sàn + Scope 2 ngôn ngữ
└── src/
    ├── styles/
    │   └── global.css                   # Light Mode CafeF tokens (#F5F6F8, #FFFFFF, #004370, #0B75B1, #0E8A38, #33A42E, #C32022, 1px #EEEEEE, radius 0–4px)
    ├── layouts/
    │   └── BaseLayout.astro             # TopTicker + Flat Navy Nav (44px) + 1140px Shell + Footer 3 cột + Symmetric hreflang
    ├── data/
    │   ├── schema.ts                    # Kiểu dữ liệu SSOT v2 (Broker, Guide, Ticker, Route)
    │   ├── site.json                    # Metadata site + support@rebatelab.org + disclosure/risk warning
    │   ├── orgSchema.ts                 # Singleton Organization JSON-LD (availableLanguage: ['en', 'vi'])
    │   ├── ticker.json                  # Số liệu tĩnh SSR lúc build: XAU/USD, EUR/USD, USD/VND + "12/2026 · 0% Markup"
    │   ├── brokers/
    │   │   ├── index.ts                 # Export đúng [exness, xm, hfm]
    │   │   ├── exness.json              # SSOT Exness ($3.60 XAU / $15.30 Up to / i5fxfd7atc)
    │   │   ├── xm.json                  # SSOT XM ($5.85 XAU / $15.30 Up to / CHY2C / affs.click/RYNi2)
    │   │   └── hfm.json                 # SSOT HFM ($5.85 XAU No-Markup / $11.70 Up to / 30611541)
    │   └── guides/
    │       ├── index.ts                 # Danh sách 3 bài BOFU song ngữ VI/EN
    │       ├── markup-trap.ts           # Bài 1: Backcom là gì & Bẫy Markup Spread (SP43)
    │       ├── xau-cost-compare.ts      # Bài 2: So sánh chi phí giao dịch Vàng XAU/USD Exness vs XM vs HFM
    │       └── dns-access-guide.ts      # Bài 3: Cách vào sàn Exness, XM, HFM khi bị chặn (DNS 1.1.1.1 & chống giả mạo)
    ├── i18n/
    │   ├── routes.ts                    # ROUTE_MAP nguồn duy nhất cho URL VI/EN + lastmod + symmetric hreflang + sitemap
    │   ├── config.ts                    # LOCALES = ['en', 'vi'] + helper getLocalizedPath / getHreflangLinks
    │   ├── nav.ts                       # Menu phẳng 1 hàng VI/EN
    │   ├── ui.ts                        # Nhãn giao diện CafeF VI/EN
    │   ├── form.ts                      # Nhãn form đăng ký/kiểm tra ID VI/EN
    │   ├── brokers.ts                   # Nội dung mô tả, bảng, hướng dẫn, FAQ bản địa VI/EN đồng bộ SSOT
    │   ├── home_faq.ts                  # FAQ trang chủ VI/EN (6–8 câu, khớp FAQPage JSON-LD)
    │   └── pages.ts                     # Nội dung trang So sánh, Chuyển IB, 4 trang Công cụ, 5 trang Pháp lý YMYL (VI/EN)
    └── components/
        ├── layout/                      # TopTicker.astro, LanguageSwitcher.astro, CountryFlag.astro, MobileStickyCta.astro
        ├── broker/                      # BrokerBadge.astro, BrokerCompareTable.astro, BrokerSidebarCard.astro, RebateTable.astro, AccountSetupTabs.astro, ConditionsBlock.astro, AffiliateQr.astro
        ├── tools/                       # RebateCalculator.astro, MultiBrokerCalculator.astro, PositionSizeCalculator.astro, MarketHoursClock.astro
        ├── shared/                      # Icon.astro, AccountRegisterForm.astro, NoMarkupBlock.astro, FaqSection.astro, HomeFaqBlock.astro, EeatFooterBlock.astro, BrokerSchema.astro, PageSchema.astro
        └── views/                       # HomePageView.astro, ComparePageView.astro, IbTransferPageView.astro, BrokerPageView.astro, ToolsHubView.astro, ToolPageView.astro, LegalPageView.astro, GuidesHubView.astro, GuideArticleView.astro
```

### 2.2. Bản đồ Routing, Tổng số trang Build & Đối xứng `hreflang` (100% đối ứng)

Mỗi trang đều đăng ký qua `RouteKey` trong `src/i18n/routes.ts` để đảm bảo:
- **Đúng 3 thẻ `hreflang` trên mọi trang:** `hreflang="en"`, `hreflang="vi"`, và `hreflang="x-default"` (trỏ về bản EN).
- **100% đối ứng hai chiều (reciprocal):** Trang VI trỏ đúng trang EN và ngược lại; không có trang `noHreflang` mồ côi như `about/privacy/terms` ở v1.
- **Breadcrumb cấp 2 luôn là trang thật** (không dùng `#fragment` như lỗi T3/S7 của Opus 5.5): trang sàn dùng `/vi/so-sanh-hoan-phi/` ↔ `/compare/`; trang bài viết dùng Hub `/vi/kien-thuc/` ↔ `/guides/`.

| # | Nhóm | `RouteKey` | URL Tiếng Việt (`/vi/`) — Theo Blueprint | URL Tiếng Anh (`/`) — Global Default | JSON-LD chính |
|---:|---|---|---|---|---|
| 1 | Lõi & Chuyển đổi | `home` | `/vi/` | `/` | `Organization`, `WebSite`, `FAQPage` |
| 2 | Lõi & Chuyển đổi | `compare` | `/vi/so-sanh-hoan-phi/` | `/compare/` | `CollectionPage`, `ItemList`, `BreadcrumbList` |
| 3 | Lõi & Chuyển đổi | `ib-transfer` | `/vi/huong-dan-chuyen-ib/` | `/ib-transfer/` | `WebPage`, `FAQPage`, `BreadcrumbList` |
| 4 | Money Page (Sàn) | `broker-exness` | `/vi/san/exness/` | `/brokers/exness/` | `WebPage`, `Service` + `Offer`, `FinancialService`, `FAQPage`, `BreadcrumbList` |
| 5 | Money Page (Sàn) | `broker-xm` | `/vi/san/xm/` | `/brokers/xm/` | `WebPage`, `Service` + `Offer`, `FinancialService`, `FAQPage`, `BreadcrumbList` |
| 6 | Money Page (Sàn) | `broker-hfm` | `/vi/san/hfm/` | `/brokers/hfm/` | `WebPage`, `Service` + `Offer`, `FinancialService`, `FAQPage`, `BreadcrumbList` |
| 7 | Công cụ (Tools) | `tools` | `/vi/cong-cu/` | `/tools/` | `CollectionPage`, `BreadcrumbList` |
| 8 | Công cụ (Tools) | `tool-rebate-calc` | `/vi/cong-cu/tinh-hoan-phi/` | `/tools/rebate-calculator/` | `WebApplication`, `BreadcrumbList` |
| 9 | Công cụ (Tools) | `tool-position-size` | `/vi/cong-cu/tinh-lot-vang-forex/` | `/tools/position-size-calculator/` | `WebApplication`, `BreadcrumbList` |
| 10 | Công cụ (Tools) | `tool-market-hours` | `/vi/cong-cu/gio-giao-dich-forex/` | `/tools/forex-market-hours/` | `WebApplication`, `BreadcrumbList` |
| 11 | Pháp lý YMYL | `about` | `/vi/gioi-thieu/` | `/about/` | `AboutPage`, `BreadcrumbList` |
| 12 | Pháp lý YMYL | `contact` | `/vi/lien-he/` | `/contact/` | `ContactPage`, `BreadcrumbList` |
| 13 | Pháp lý YMYL | `risk-disclaimer` | `/vi/canh-bao-rui-ro/` | `/risk-disclaimer/` | `WebPage`, `BreadcrumbList` |
| 14 | Pháp lý YMYL | `privacy` | `/vi/chinh-sach-bao-mat/` | `/privacy/` | `WebPage`, `BreadcrumbList` |
| 15 | Pháp lý YMYL | `terms` | `/vi/dieu-khoan-su-dung/` | `/terms/` | `WebPage`, `BreadcrumbList` |
| 16 | Bài BOFU mồi | `guide-markup-trap` | `/vi/kien-thuc/backcom-la-gi-va-bay-markup-spread/` | `/guides/what-is-forex-rebate-and-markup-trap/` | `Article`, `FAQPage`, `BreadcrumbList` |
| 17 | Bài BOFU mồi | `guide-xau-cost` | `/vi/kien-thuc/so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm/` | `/guides/xauusd-trading-cost-exness-xm-hfm/` | `Article`, `FAQPage`, `BreadcrumbList` |
| 18 | Bài BOFU mồi | `guide-dns-access` | `/vi/kien-thuc/cach-vao-san-exness-xm-hfm-khi-bi-chan/` | `/guides/access-exness-xm-hfm-dns-guide/` | `Article`, `FAQPage`, `BreadcrumbList` |
| 19* | Hub Kiến thức *(khuyến nghị)* | `guides` | `/vi/kien-thuc/` | `/guides/` | `CollectionPage`, `BreadcrumbList` |

- **Tổng số trang HTML build:**
  - **18 trang Blueprint × 2 ngôn ngữ = 36 trang HTML**
  - **+ 1 trang Hub Kiến thức (`/vi/kien-thuc/` ↔ `/guides/`) × 2 = +2 trang → Tổng 38 trang HTML** *(khuyến nghị bật để mục menu `KIẾN THỨC / GUIDES` và Breadcrumb cấp 2 của 3 bài BOFU trỏ vào trang thật 200 OK, đồng thời sẵn sàng cho 24–30 bài vệ tinh ở Giai đoạn 2).*
- **Sơ đồ tệp `src/pages/`:**
  - **EN gốc (`src/pages/`):** `index.astro`, `compare.astro`, `ib-transfer.astro`, `brokers/[slug].astro`, `tools/index.astro`, `tools/rebate-calculator.astro`, `tools/position-size-calculator.astro`, `tools/forex-market-hours.astro`, `about.astro`, `contact.astro`, `risk-disclaimer.astro`, `privacy.astro`, `terms.astro`, `guides/index.astro`, `guides/[slug].astro`.
  - **VI (`src/pages/vi/`):** `index.astro`, `so-sanh-hoan-phi.astro`, `huong-dan-chuyen-ib.astro`, `san/[slug].astro`, `cong-cu/index.astro`, `cong-cu/tinh-hoan-phi.astro`, `cong-cu/tinh-lot-vang-forex.astro`, `cong-cu/gio-giao-dich-forex.astro`, `gioi-thieu.astro`, `lien-he.astro`, `canh-bao-rui-ro.astro`, `chinh-sach-bao-mat.astro`, `dieu-khoan-su-dung.astro`, `kien-thuc/index.astro`, `kien-thuc/[slug].astro`.
  - **Sitemap XML đối xứng (`src/pages/`):** `sitemap-index.xml.ts` và `sitemap-0.xml.ts` đọc trực tiếp từ `ROUTE_MAP` → sinh đúng 38 `<url>` kèm `<lastmod>` và 3 thẻ `xhtml:link` (`en`, `vi`, `x-default`), loại bỏ hoàn toàn namespace `news/image/video` thừa.

### 2.3. Ma trận phòng ngừa P0/P1 (Không lặp lại bất kỳ lỗi nào từ `opus-5-5-prelaunch-audit.md`)

| Lỗi v1 (Opus 5.5) | Giải pháp khóa cứng trong kiến trúc v2 |
|---|---|
| **P0-1 / X1–X3:** Đứt luồng gửi số TK, Telegram `[TO CONFIRM]`, vòng lặp VIP chết | `AccountRegisterForm.astro` + `functions/api/register.ts` + fallback `mailto:support@rebatelab.org` điền sẵn đặt ngay ở cuối Tab setup mỗi trang sàn, trang Chuyển IB và trang Liên hệ. Không Zalo, không Telegram `[TO CONFIRM]`. |
| **P0-2 / P0-3 / S1:** 2.066 chuỗi `[TO CONFIRM]` & chuỗi vá hỏng `"xác nhận theo hợp đồng sàn"` | 100% lịch trả tự động hằng ngày rõ ràng (Exness TK GD trưa · XM My Wallet sáng · HFM TK GD sáng · min `$0`). Build-gate `scripts/verify-zero-placeholders.mjs` tự động fail build nếu còn 1 ký tự placeholder hay từ khóa rò rỉ. |
| **P0-4 / P0-5 / P0-6 / S2:** 8 ngôn ngữ dịch dở & FAQ sai `inLanguage` | Gỡ hoàn toàn 8 locale thừa; chỉ build `en` + `vi` sạch 100%, mọi câu hỏi FAQ & schema `inLanguage` khớp ngôn ngữ bản địa. |
| **P0-7 / P0-8 / P0-9 / D1–D7:** Calculator parse `"Up to"`, fallback `$3`, Hero bịa `$8`, HTML tĩnh sai số | Đọc 100% số từ `src/data/brokers/*.json` (`xauRebatePerLot`: `3.6`, `5.85`, `5.85`). Render SSR kết quả thật ngay trong HTML tĩnh để AI crawler đọc chuẩn. Chặn `netCost < 0`. |
| **P0-10:** Lộ ghi chú dev & 470 HTML comment | Bật `compressHTML: true`, làm sạch 100% dữ liệu JSON/comment; gate kiểm tra Zero-Leak (`90/10`, `đối tác thông thường`, `Bronze`, `Amber`). |
| **P0-11:** Thiếu cụm Pháp lý YMYL hoặc `noHreflang` | Xây đủ 5 trang pháp lý × 2 ngôn ngữ (10 trang) với `hreflang` đối xứng, gắn link đầy đủ ở Footer & Sitemap. |
| **T1 (Google Fonts) & T3 (Breadcrumb `#fragment`)** | Gỡ sạch `fonts.googleapis.com` (chỉ dùng `@fontsource` tự host); mọi Breadcrumb cấp 2 trỏ trang thật (`/vi/so-sanh-hoan-phi/`, `/vi/cong-cu/`, `/vi/kien-thuc/`). |

---

## 3. Lộ Trình Thực Thi Từng Bước (Phase 1A → 1B → 1C → Nghiệm thu)

### Phase 1A — Khởi tạo Git, Dọn rác v1, Design System CafeF & SSOT Dữ liệu
1. **Khởi tạo Git & tách nhánh an toàn:**
   - Tạo `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`), chạy `git init`, commit snapshot v1 lên nhánh `main`, rồi `git checkout -b v2-cafef-overhaul`.
2. **Xác thực URL đối tác đầu vào:**
   - Kiểm tra nhanh HTTP status của `https://one.toexness.com/intl/en/a/i5fxfd7atc` để chốt link EN Exness (nếu không hợp lệ thì dùng `https://one.toexness.com/a/i5fxfd7atc` hoặc link gốc).
3. **Dọn sạch 35 tệp rác v1:**
   - Xóa Tickmill/Vantage (`json`, `png`, `svg`, `vantage_i18n.ts`), 8 locale thừa (`brokers_localized_gen.ts`, `ui_extra.ts`, `pages/[lang]/`), component Dark Neon cũ (`ThemeToggle`, `HeroVisualHub`, `BrokerMarquee`, `BrokerShowcase`, `BentoFeatures`, `CostComparison`, `CashflowSteps`), script/workflow không dùng (`sync-sheets.mjs`, `fetch-broker-news.mjs`, `daily-news-update.yml`, `google-sheets-template.csv`, `news.json`).
4. **Nền móng Cấu hình, CSS & Brand Assets:**
   - Cập nhật `astro.config.mjs` (chỉ `en`/`vi`, `compressHTML: true`) và `package.json`.
   - Viết mới `src/styles/global.css` chuẩn bảng màu CafeF Light Mode duy nhất (đảm bảo WCAG AA ≥ 4.5:1 cho toàn bộ chữ, đường viền `1px #EEEEEE`, bo góc `0–4px`, container `1140px`).
   - Làm mới `public/favicon.svg`, `public/images/logo-square.png` (512×512), `public/og-default.png` (1200×630) theo tông Navy `#004370` + `#0E8A38`.
5. **Xây tầng SSOT `src/data/` & `src/i18n/` + Build-Gate:**
   - Viết `schema.ts`, `site.json`, `orgSchema.ts`, `ticker.json`, `brokers/{exness,xm,hfm}.json` khớp 100% `code_aff.xlsx`.
   - Viết `src/i18n/routes.ts`, `config.ts`, `nav.ts`, `ui.ts`, `form.ts`, `brokers.ts`, `home_faq.ts`, `pages.ts`.
   - Nâng cấp `scripts/verify-zero-placeholders.mjs` (4 lớp gate) & tạo `functions/api/register.ts`.

### Phase 1B — Khung Layout CafeF & 6 Nhóm Trang Chuyển Đổi Lõi (12 trang VI + EN)
1. **Khung Layout & Điều hướng:**
   - Dựng `TopTicker.astro` (SSR tĩnh `XAU/USD`, `EUR/USD`, `USD/VND` + `Cập nhật: 12/2026 · 0% Markup`; client fetch nhẹ sau load với `AbortController` ≤ 1.8s, lỗi giữ nguyên số tĩnh, CLS = 0).
   - Dựng `BaseLayout.astro` (Flat Navy Navbar `#004370` cao `44px`, nút chuyển `VI | EN`, Mobile drawer gọn không ads/popup, Footer 3 cột `#F1F3F6` + Risk Warning).
2. **Xây dựng bộ Conversion & Data Components:**
   - `BrokerCompareTable.astro` (bảng đối chiếu 3 sàn kiểu CafeF có nút copy mã 1 chạm từng dòng).
   - `BrokerSidebarCard.astro` (hộp Sticky Conversion bên phải kiểu Backcom trên nền sáng CafeF: XAU $/lot, Up to, Lịch trả, Copy mã 1 chạm, 2 nút CTA Mới/Cũ) + `MobileStickyCta.astro` (`56px` ở đáy màn hình trang sàn).
   - `RebateCalculator.astro` (SSOT + SSR, preset `10 | 50 | 200`, Net Cost bar), `RebateTable.astro`, `NoMarkupBlock.astro`, `AccountSetupTabs.astro`, `AccountRegisterForm.astro`, `ConditionsBlock.astro`, `FaqSection.astro`, `HomeFaqBlock.astro`, `EeatFooterBlock.astro`, `BrokerSchema.astro`, `PageSchema.astro`.
3. **Lắp ráp 12 trang lõi (6 VI + 6 EN):**
   - Trang chủ (`/vi/`, `/`)
   - So sánh hoàn phí (`/vi/so-sanh-hoan-phi/`, `/compare/`)
   - Hướng dẫn chuyển IB (`/vi/huong-dan-chuyen-ib/`, `/ib-transfer/`)
   - 3 Money Pages sàn: Exness, XM, HFM (`/vi/san/{exness,xm,hfm}/`, `/brokers/{exness,xm,hfm}/`).
4. **Checkpoint Build 1B:** Chạy `npm run build` kiểm tra compile sạch TypeScript/Astro & pass Zero-Placeholder/Zero-Leak Gate cho 12 trang lõi.

### Phase 1C — Công Cụ, Pháp Lý YMYL, 3 Bài BOFU, Sitemap & `llms.txt` (26 trang còn lại)
1. **Bộ 4 trang Công cụ × 2 ngôn ngữ (8 trang):**
   - Tools Hub (`/vi/cong-cu/`, `/tools/`)
   - Máy tính hoàn phí 3 sàn (`MultiBrokerCalculator.astro` — `/vi/cong-cu/tinh-hoan-phi/`, `/tools/rebate-calculator/`)
   - Máy tính khối lượng lot Vàng/Forex theo 1–2% rủi ro (`PositionSizeCalculator.astro` — `/vi/cong-cu/tinh-lot-vang-forex/`, `/tools/position-size-calculator/`)
   - Đồng hồ 4 phiên Á–Âu–Mỹ giờ VN/UTC + lưu ý khung giờ Vàng (`MarketHoursClock.astro` — `/vi/cong-cu/gio-giao-dich-forex/`, `/tools/forex-market-hours/`).
2. **Bộ 5 trang Pháp lý YMYL × 2 ngôn ngữ (10 trang):**
   - Giới thiệu (`/vi/gioi-thieu/`, `/about/`), Liên hệ (`/vi/lien-he/`, `/contact/` — Email + Form kiểm tra ID), Cảnh báo rủi ro (`/vi/canh-bao-rui-ro/`, `/risk-disclaimer/`), Chính sách bảo mật (`/vi/chinh-sach-bao-mat/`, `/privacy/`), Điều khoản sử dụng (`/vi/dieu-khoan-su-dung/`, `/terms/`).
3. **Bộ 3 bài BOFU mồi + Hub Kiến thức × 2 ngôn ngữ (8 trang):**
   - Đối chiếu dữ liệu tham khảo từ `reports/backcom-full-dump/pages/` và viết mới hoàn toàn 100% văn phong phân tích khách quan của RebateLab, gắn link nội bộ về 3 trang sàn & máy tính:
     1. *Backcom là gì & Bẫy Markup Spread (SP43)* (`/vi/kien-thuc/backcom-la-gi-va-bay-markup-spread/` ↔ `/guides/what-is-forex-rebate-and-markup-trap/`)
     2. *So sánh chi phí giao dịch Vàng XAU/USD: Exness vs XM vs HFM* (`/vi/kien-thuc/so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm/` ↔ `/guides/xauusd-trading-cost-exness-xm-hfm/`)
     3. *Cách vào sàn Exness, XM, HFM khi bị chặn DNS & chống link giả mạo* (`/vi/kien-thuc/cach-vao-san-exness-xm-hfm-khi-bi-chan/` ↔ `/guides/access-exness-xm-hfm-dns-guide/`)
   - Kèm Hub `/vi/kien-thuc/` ↔ `/guides/`.
4. **Hoàn thiện hạ tầng Crawl & AI Discovery:**
   - Xuất `src/pages/sitemap-index.xml.ts` và `src/pages/sitemap-0.xml.ts` (đủ 38 URL, `<lastmod>`, `xhtml:link` đối xứng 3 thẻ, sạch namespace).
   - Viết lại `public/llms.txt` và tạo `public/_redirects` (301 từ URL v1 cũ sang v2).
5. **Checkpoint Build 1C:** Chạy `npm run build` hoàn chỉnh toàn bộ **38 trang HTML** + pass tuyệt đối `scripts/verify-zero-placeholders.mjs`.

### Phase 1D — Nghiệm Thu Toàn Diện (`claude-seo` + Playwright + QA Gate)
1. **Kiểm tra Build-Gate & Zero-Leak (tự động):**
   - Xác nhận **0** `[TO CONFIRM]`, **0** `xác nhận theo hợp đồng sàn`, **0** `90/10` / `đối tác thông thường` / `Bronze` / `Amber`, **0** `tickmill` / `vantage`, **0** Zalo / Telegram placeholder, **0** thư mục 8 locale thừa.
2. **Audit Technical SEO, Schema & GEO (`claude-seo`):**
   - Chạy `page_checks.py` & `metadata_template.py` + kiểm tra toàn lưới 38 trang: canonical, 100% đối xứng `hreflang` (`en`/`vi`/`x-default`), 1 `<h1>`/trang, 0 trùng title/description, JSON-LD `@graph` parse 0 lỗi + khớp `inLanguage`, HTML tĩnh không JS của Calculator & Ticker hiển thị đúng số `code_aff.xlsx`.
3. **Audit Giao diện & Trải nghiệm thực tế bằng Playwright (Desktop `1440×900` + Mobile `390×844`):**
   - Chụp ảnh nghiệm thu trên `astro preview` cho Trang chủ (`/vi/`, `/`), 3 trang sàn (`/vi/san/exness/`, `/vi/san/xm/`, `/vi/san/hfm/`), So sánh, Công cụ, Liên hệ.
   - Xác minh Computed Styles: `#F5F6F8` / `#FFFFFF` / `#004370` / `#0E8A38` / `#16803C` / `#C32022`, **0 Google Fonts calls**, **< 25 requests & < 350 KB/trang**, **0 lỗi Console/404**.
   - Xác minh tương tác: Copy mã 1 chạm (`i5fxfd7atc`, `CHY2C`, `30611541`), đổi tab Mới/Cũ, slider & preset máy tính `10/50/200`, gửi form & fallback `mailto:`, Mobile `0 overflow ngang`, `0 popup che fold`, Sticky Bottom Bar `56px` hoạt động đúng, chiều cao Desktop trang sàn gọn quanh `4.500–5.500px`.
4. **Bàn giao báo cáo nghiệm thu:** Lưu [reports/v2-prelaunch-qa.md](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/v2-prelaunch-qa.md) so sánh trực diện điểm số trước (Opus 5.5) và sau đại tu v2 trước khi bạn quyết định merge/deploy.
