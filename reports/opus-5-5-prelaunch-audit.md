# RebateLab.org — Pre-Launch Audit độc lập (Technical SEO · GEO · YMYL · SXO · i18n)

> **Auditor**: Senior Technical SEO & GEO Auditor (độc lập, chế độ READ-ONLY — không sửa mã nguồn)
> **Ngày audit**: 2026-12-03 → 2026-12-04 · **Bộ công cụ**: `claude-seo v2.7.1` (`page_checks.py`, `metadata_template.py`) + script quét tĩnh tự viết (lưu ở thư mục scratch của phiên audit: `scan.py`, `tech.py`, `da.py`, `untrans.py`, `ld.py`)
> **Đối tượng**: `dist/` (90 file HTML, 10 ngôn ngữ × 9 template) + `src/data/brokers/*.json` + `src/i18n/*.ts` + `src/components/*.astro`
> **Nguyên tắc**: Mọi phát hiện đều kèm đường dẫn file / chuỗi HTML / output script. Không dùng số liệu bên ngoài (traffic, KD, DR = `n/a`).

---

## 0. Kết luận

| Trục | Điểm /10 | Lý do chính |
|---|:---:|---|
| **Technical SEO** | **7.5** | Phần khung sạch: canonical, hreflang (11 mã × 90 trang, đối ứng 100%), sitemap 90/90, `page_checks.py` cho 0 phát hiện trên 17 trang. Bị trừ điểm vì Organization schema không nhất quán, `inLanguage` lệch nội dung, sitemap thiếu `lastmod`, ghi chú nội bộ dev bị hiển thị, và số liệu calculator chỉ có khi chạy JS. |
| **Decoder / GEO** | **4.0** | Direct Answer tiếng Anh đạt chuẩn (49–57 từ, có số liệu thật). Nhưng **32/40 trang broker bản địa hoá vẫn nói "tỷ lệ = [TO CONFIRM]"**, 382 chuỗi `[TO CONFIRM]` nằm trong JSON-LD, FAQ schema tiếng Anh gắn `inLanguage` sai ngôn ngữ. |
| **YMYL / E-E-A-T** | **3.0** | Không có trang About / Privacy / Terms / Contact. Tác giả là bút danh tập thể ("RebateLab Research Desk"). Vẫn còn 1.184 chuỗi `[TO CONFIRM]` hiển thị trên 80/90 trang. Mức XM $18/lot mâu thuẫn với chính mức chi phí cơ sở mà calculator của site dùng. |
| **SXO / Conversion** | **3.0** | **Không có cơ chế nào để trader "đăng ký số tài khoản với RebateLab"**, dù mọi luồng đều yêu cầu bước này. Không form, không `mailto:`, Telegram = `[TO CONFIRM]`. Nút "Request VIP Tier" dẫn về `/support/`, nơi cũng không có kênh liên hệ nào hoạt động. |
| **Multi-language Quality** | **3.0** | Chỉ `en` và `vi` cập nhật đầy đủ. 8 ngôn ngữ còn lại dùng FAQ tiếng Anh (trang chủ, broker, support), bước mở tài khoản tiếng Anh, Direct Answer cũ. Bản tiếng Việt cũng tự mâu thuẫn trong FAQ. |

## ❌ KẾT LUẬN: **CHƯA NÊN LAUNCH**

Lý do không nằm ở kỹ thuật (phần khung đã tốt). Lý do nằm ở 4 lỗi chặn:

1. **Đường chuyển đổi đứt.** Không có kênh nào để gửi số tài khoản hay liên hệ RebateLab.
2. **Số liệu tự mâu thuẫn** trên cùng một trang, ở 8 ngôn ngữ.
3. **Thiếu khối pháp lý YMYL** (Privacy, Terms, About, Contact).
4. **Còn rất nhiều placeholder công khai**, kể cả trong JSON-LD.

---

## 1. Lớp 1 — Pre-Launch Data & Zero-Leak Gate

### 1.1 Placeholder `[TO CONFIRM]` (quét toàn bộ 90 file HTML)

| Chỉ số | Giá trị | Nguồn |
|---|---:|---|
| Tổng số lần xuất hiện trong mã HTML (gồm cả data-attribute/JSON payload) | **2.066** | `scan.py` → `to_confirm_total_raw` |
| Xuất hiện trong **văn bản hiển thị** | **1.184** | `to_confirm_visible_total` |
| Xuất hiện bên trong `<script type="application/ld+json">` | **382** | `to_confirm_in_jsonld_total` |
| Số trang có ít nhất 1 placeholder hiển thị | **80 / 90** | `to_confirm_pages_with` |
| Trang nặng nhất | `*/brokers/vantage-rebates/` — **31 hiển thị + 6 trong JSON-LD** (× 10 ngôn ngữ) | `to_confirm_by_page_top` |
| Trang mới | `/support/`: 4 hiển thị + 2 JSON-LD; `/tools/`: 2; `/how-it-works/`: 1 (× 10 ngôn ngữ) | `to_confirm_home_and_new` |
| Trang chủ (10 ngôn ngữ) | 0 | `Select-String` |

Không phát hiện các placeholder khác (`TODO`, `TBD`, `lorem`, `example.com`, `undefined`, `NaN`, `[object Object]`, `{{`) trong văn bản hiển thị hay JSON-LD.

**Placeholder nguy hiểm nhất về mặt chuyển đổi:**
- `dist/support/index.html` → khối "Direct Support Channels": `Telegram Desk [TO CONFIRM]`, `Response Hours [TO CONFIRM]`.
- Mọi trang broker: `Payout schedule / Minimum withdrawal / Withdrawal fee / Payment methods = [TO CONFIRM]`. Đây là 4 câu hỏi đầu tiên trader đặt ra trước khi tin một site rebate.

### 1.2 Link chết / ảnh lỗi
- **Link nội bộ chết: 0.** Mọi `href`/`src` nội bộ đều trỏ tới file có trong `dist/` (`scan.py` → `missing_links: {}`).
- **Ảnh**: 310 thẻ `<img>`, 0 thiếu `alt`, 0 thiếu `width/height` (`page_checks.py`: `missing_alt: 0`, `missing_dimensions: 0`, `first_image_lazy: false`).
- Điểm lạ: `dist/images/brokers/vantage.png` chỉ 1.202 byte và có kèm `vantage.svg` 222 byte. Logo Vantage có thể là bản tạm, cần kiểm tra bằng mắt.

### 1.3 Mâu thuẫn số liệu JSON ↔ giao diện (Calculator & HeroVisualHub)

| # | Lỗi | Dẫn chứng | Mức độ |
|---|---|---|---|
| D1 | **Hero dùng số XM $8.00/lot không có trong nguồn dữ liệu.** `xm.json` chỉ công bố "Up to $18.00/lot", các tier còn lại "Varies by instrument". | [HeroVisualHub.astro#L26-L29](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/HeroVisualHub.astro#L26-L29): `ratePerLot: 8.0, note: 'Illustrative mid-tier'` | P0 (YMYL: số bịa trên trang chủ) |
| D2 | **Hero làm tròn trước rồi mới nhân**, nên phóng đại kết quả. Mặc định 50 lot × $1.35 = $67.50/tháng = $810/năm, nhưng HTML tĩnh hiển thị **$68 / $816** (M6 $408). | [HeroVisualHub.astro#L49-L51](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/HeroVisualHub.astro#L49-L51), `#L404-L406`. Output `dist/index.html`: `Rebate / Month $68 · Per Year $816` | P1 |
| D3 | **Mức rate của Hero bị hardcode**, không đọc từ `src/data/brokers/*.json`. Đổi JSON thì Hero lệch số. | [HeroVisualHub.astro#L21-L38](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/HeroVisualHub.astro#L21-L38) | P1 |
| D4 | **Calculator lặng lẽ dùng mặc định $3.00/lot** khi rate là `[TO CONFIRM]` hoặc `Varies`. Trang Vantage (rate = `[TO CONFIRM]`) vẫn hiển thị "$150/tháng · $1,800/năm". | [RebateCalculator.astro#L166-L167](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L166-L167) `: 3.0`; [MultiBrokerCalculator.astro](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/MultiBrokerCalculator.astro) `parseEffectiveRate → return 3.0` | P1 |
| D5 | **Rate theo % spread được quy đổi qua mức spread cố định $7/lot cho mọi sàn/tài khoản** (Exness Standard, Tickmill Classic, Exness Pro…). Kết quả: Tickmill Classic 40.5% × $7 = $2.835/lot, cao hơn Tickmill Raw $2.25/lot chỉ vì giả định spread. | [RebateCalculator.astro#L141-L144](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L141-L144) `* 7.0; // Illustrative on $7/lot baseline spread` | P1 |
| D6 | **XM Standard "Up to $18.00/lot" bị calculator đọc thành $18/lot.** 50 lot thì rebate $900, lớn hơn chi phí cơ sở $350 (50 × $7). Kết quả hiển thị: "Net cost $0 (Saved $900)", tức rebate > 100% chi phí giao dịch. Mức "up to" bị dùng như mức chuẩn. | `parseNumericRate` regex `\$\s*(\d+…)` áp lên chuỗi `"Up to $18.00/lot"` (`xm.json` rebateMatrix[0]); `net = Math.max(0, baselineCost - monthly)` [#L174](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L174) | **P0** |
| D7 | **HTML tĩnh (thứ mà GPTBot/ClaudeBot/PerplexityBot đọc, vì chúng không chạy JS) hiển thị `Published Rate Status [TO CONFIRM]` + `$150 ($3/lot sample)` trên MỌI trang broker**, kể cả Exness, nơi bảng phía trên ghi 18%. AI crawler thấy hai thông tin trái ngược trên cùng một trang. | Output `txt.py` cho `dist/brokers/exness-rebates/index.html` và `hfm-rebates`: `Published Rate Status \| [TO CONFIRM] \| … \| $150 \| … \| $1,800` ; mã nguồn [RebateCalculator.astro#L66](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L66), `#L89`, `#L93` | **P0** |
| D8 | `MiniCalculator.astro` là **code chết** (không được import ở đâu), chữ hardcode tiếng Anh. | `Select-String` usage: chỉ có `RebateCalculator`, `MultiBrokerCalculator`, `CostComparison`, `HeroVisualHub` được import | P2 |
| D9 | Chữ trong Hero không được dịch: `12M Cumulative Cashback`, `Est. at $1.35/lot · Exness Raw/Zero (XAUUSD)` xuất hiện nguyên tiếng Anh trên cả 10 bản ngôn ngữ. | [HeroVisualHub.astro#L213](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/HeroVisualHub.astro#L213), `#L24-L36`; `untrans.py`: "Est. at $1.35/lot…" ×9 locale | P1 |

### 1.4 Zero-Leak (tỷ lệ chia hoa hồng nội bộ)
- **Rò rỉ trực tiếp: KHÔNG có.** Đã grep `90/10`, `90 %`, `IB share`, `ibShare`, `revenue share ratio`, `0.9 *`, `clientShare`, `grossCommission` trên toàn bộ `dist/**/*.{html,js,css,txt,xml}` và `src/`, `public/`, `scripts/`, `data/`. Chỉ có các kết quả trùng ngẫu nhiên: CSS `color-mix(... 90%)`, namespace sitemap `/0.9`, `rgba(..., 0.9)` ở [global.css#L76](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/styles/global.css#L76). Văn bản công khai chỉ dùng "a major share" / "una parte mayoritaria", chấp nhận được.
- ⚠️ **Rủi ro suy ngược (inference leak), P2:** 9/10 con số công bố là bội số chính xác 0.9 của số tròn: 18% = 0.9×20%, 15.3% = 0.9×17%, 40.5% = 0.9×45%, $2.25 = 0.9×$2.5, $3.60 = 0.9×$4, $4.50 = 0.9×$5, $0.45 = 0.9×$0.5, $0.90 = 0.9×$1, $1.35 = 0.9×$1.5. Đối thủ hoặc sales của sàn biết mức IB gross sẽ đoán ra ngay tỷ lệ 90/10. Nếu đây là bí mật kinh doanh thì nên làm tròn mức công bố (vd. 18% → giữ nguyên, nhưng 15.3% → 15%, 40.5% → 40%).
- ⚠️ **Ghi chú nội bộ bị lộ ra công khai (P0):** `dist/brokers/hfm-rebates/index.html` hiển thị dưới bảng: *"Note: Current partner link targets /sv/vn/?refid=30611541 — verify /en/ landing path for non-VN global traffic."* Nguồn: `hfm.json` → `rebateUnitNote`. Ngoài ra, 470 dòng HTML comment của dev (`<!-- … -->`) vẫn còn trong build.

---

## 2. Lớp 2 — Technical SEO, Sitemap & Hreflang

### 2.1 Kết quả `page_checks.py` (17 trang đại diện, 45 check/trang)

| Trang | Findings | Title | Desc | og:locale | Words |
|---|:---:|:---:|:---:|---|---:|
| `/` | 0 | 56 | 156 | en_US | 1.418 |
| `/vi/` | 0 | 53 | 154 | vi_VN | 1.763 |
| `/ar/` (RTL, `dir="rtl"`) | 0 | 54 | 132 | ar_AR | 1.432 |
| `/ja/` | 0 | 47 | 90 | ja_JP | n/a (CJK) |
| `/zh/` (`lang="zh-Hans"`) | 0 | 43 | 82 | zh_CN | n/a (CJK) |
| `/pt/` | 0 | 53 | 156 | pt_BR | 1.437 |
| `/how-it-works/` | 0 | 55 | 157 | en_US | **354** |
| `/tools/` | 0 | 48 | 140 | en_US | **310** |
| `/support/` | 0 | 48 | 147 | en_US | 566 |
| `/brokers/vantage-rebates/` | 0 | 51 | 150 | en_US | 1.073 |
| `/brokers/exness-rebates/` | 0 | 50 | 151 | en_US | 1.374 |
| `/vi/brokers/xm-rebates/` | 0 | 51 | 160 | vi_VN | 1.478 |
| `/ar/brokers/exness-rebates/` | 0 | 47 | 135 | ar_AR | 1.335 |
| `/ja/support/` · `/zh/brokers/hfm-rebates/` · `/pt/tools/` · `/es/brokers/tickmill-rebates/` | 0 | ✓ | ✓ | ✓ | — |

→ **Tất cả 17 trang: 0 Critical/High/Medium/Low.** DOM tối đa 1.065 node, HTML lớn nhất 136 KB (`/ar/`), không có mixed content, mỗi trang 1 H1, không nhảy cấp heading.

### 2.2 Toàn lưới 90 trang (`tech.py`)
- Title trùng: **0** · Description trùng: **0** · Title ngoài khoảng 30–65 ký tự: **0** · Canonical lệch URL: **0** · Trang không đúng 1 H1: **0** · JSON-LD parse lỗi: **0** · `meta robots`: không trang nào `noindex`.
- `lang`/`dir` đúng cho cả 10 ngôn ngữ (`ar` → `dir="rtl"`, `zh` → `lang="zh-Hans"`).
- **Hreflang**: 90/90 trang có đủ 11 mã (`en, vi, th, id, es, ar, pt, ja, ko, zh-Hans, x-default`), có self-reference, **0 lỗi đối ứng**, mã hreflang khớp `<html lang>`.
- **Sitemap** `dist/sitemap-0.xml`: 90 `<loc>` = 90 trang (không thừa, không thiếu), 900 `xhtml:link`. ⚠️ **0 `<lastmod>`**; khai báo thừa namespace `news`/`image`/`video`.
- **robots.txt**: `Allow: /` cho `*`, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended; có trỏ sitemap-index. Tốt.
- **llms.txt**: mọi URL trong file đều tồn tại. ⚠️ Nhưng file ghi "commercial rates `[TO CONFIRM]`", "Unverified rates … remain explicitly marked as `[TO CONFIRM]`". Đây là một tín hiệu nói thẳng với AI rằng dữ liệu chưa hoàn thiện.
- **og:image**: cả 90 trang dùng chung `og-default.png`. Organization logo cũng dùng file này (xem 3.2).

### 2.3 `metadata_template.py` (90 cặp title/description)
- `templated_count: 0`, `site_risk: low`. Có nhiều cờ Low `brand-suffix-in-description` (ví dụ `/vi/support/`, `/tools/`, `/ar/how-it-works/`: chữ "RebateLab" lặp ở cuối description).
- ⚠️ **Phát hiện thủ công quan trọng hơn:** title/description của trang broker ở 8 ngôn ngữ **không chứa con số rate** (ví dụ `/ar/brokers/exness-rebates/`: "قارن نسب كاش باك Exness لحسابات Standard و Cent…"), trong khi bản `en`/`vi` có số ("Up to 18% Spread", "Lên Tới $18.00/Lot"). Mất CTR ở SERP bản địa.

### 2.4 Lỗi kỹ thuật khác
- **T1**: Font tải hai lần. Có `@fontsource` Be Vietnam Pro/JetBrains Mono tự host trong `_astro/`, đồng thời cả 90 trang gọi `fonts.googleapis.com` (vd. `/ar/` tải `Noto Sans Arabic`). Render-blocking từ bên thứ ba + vấn đề GDPR (IP gửi sang Google). P2.
- **T2**: Số liệu calculator/hero chỉ đúng sau khi JS chạy (xem D7). AI crawler đọc HTML tĩnh. P0 (đã tính ở Lớp 1).
- **T3**: Breadcrumb "Forex Brokers" trỏ tới fragment `https://rebatelab.org/#choose-broker`, không phải một trang thật. Không có trang hub `/brokers/`. P1.

---

## 3. Lớp 3 — Decoder / GEO & Schema

### 3.1 Direct Answer: đánh giá thẳng thắn

| Trang | Số từ | Có số liệu? | Nhận xét |
|---|:---:|:---:|---|
| `/brokers/exness-rebates/` | 57 | ✅ 18% / 15.3% / $0.39 / $1.35 | Mạnh. Nhưng kết thúc bằng "payout schedule and minimum withdrawal are [TO CONFIRM]" |
| `/brokers/xm-rebates/` | 53 | ⚠️ "up to $18.00" | Chỉ có mức "up to", không có mức điển hình. AI sẽ trích kèm điều kiện hoặc bỏ qua |
| `/brokers/tickmill-rebates/` | 49 | ✅ 40.5% / $2.25 | Tốt nhất trong 5 trang |
| `/brokers/hfm-rebates/` | 51 | ✅ $3.60 / $4.50 / $0.45 / $0.90 | Tốt; "Cent/Zero sub-tiers are [TO CONFIRM]" |
| `/brokers/vantage-rebates/` | 50 | ❌ | Không có số nào. "exact Vantage per-lot rates … are [TO CONFIRM]". **Không có lý do gì để AI trích dẫn** |
| `/how-it-works/` | ~55 | — | Tốt về định nghĩa, nhưng ghi "Exness, XM, Tickmill, and HFM" (thiếu Vantage) và CTA "Compare 4 Core Brokers" trong khi site có 5 sàn |
| `/tools/` | ~55 | ❌ | Chứa câu "official tier rates remain [TO CONFIRM]", tự hạ uy tín công cụ |
| `/support/` | ~50 | — | Hứa "reach our support team through the channels listed on this page", nhưng các kênh đó không hoạt động (xem 5) |

**Ma trận Direct Answer theo ngôn ngữ (`da.py`):**

| Locale | Exness | XM | Tickmill | HFM | Vantage | FAQ broker |
|---|:---:|:---:|:---:|:---:|:---:|---|
| en | ✅ có rate | ✅ | ✅ | ✅ | ❌ không rate | EN |
| vi | ✅ | ✅ | ✅ | ✅ | ❌ | VI (Vantage = EN) |
| th, id, es, ar, pt, ja, zh, ko | ❌ **"rate = [TO CONFIRM]" ×3** | ❌ | ❌ | ❌ | ❌ | **EN** |

→ **32 trang broker** (8 locale × 4 sàn) có Direct Answer bản cũ nói rằng tỷ lệ chưa xác nhận, trong khi bảng ngay bên dưới ghi 18% / 40.5% / $3.60. Ví dụ `dist/es/brokers/exness-rebates/index.html`: *"Las tarifas actuales son [TO CONFIRM], frecuencia de pago [TO CONFIRM], retiro mínimo [TO CONFIRM]"*. Nguồn: [brokers.ts#L295](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/brokers.ts#L295) và các khối `th` (L182+), `id` (L236+), `es` (L290+), `ar` (L344+), `pt` (L398+), `ja` (L452+)…

**So với đối thủ** (theo `reports/global-forex-rebate-competitor-audit.md`):
- Với query **"Exness rebate rate"** (EN): RebateLab **có cửa thắng** CashbackForex/PaybackFX. Đối thủ mở đầu bằng badge UI hoặc định nghĩa chung chung, còn RebateLab trả lời số liệu ngay trong 60 từ đầu, bảng semantic, JSON-LD `@graph` đầy đủ hơn PaybackFX. **Nhưng** CashbackForex có 3 tầng tác giả có tiểu sử thật + FXVerify 105 reviews, còn RebateLab là site mới, không có tác giả thật, không có review, và mỗi Direct Answer kết thúc bằng "[TO CONFIRM]". Perplexity có khả năng trích RebateLab như *một nguồn phụ về số liệu*, nhưng ChatGPT/Gemini (vốn ưu tiên nguồn uy tín cho YMYL) **nhiều khả năng vẫn chọn CashbackForex**.
- Với query **"how to change XM IB"**: Đây là **lợi thế thật** của RebateLab. Trang XM nói đúng bản chất ("XM generally does not transfer an existing trading account ID… open an Additional Account"), có mẫu email, có fallback. Không đối thủ nào trong báo cáo có nội dung này cho XM. **Tuy nhiên** ở 8/10 ngôn ngữ, hướng dẫn này hiển thị bằng tiếng Anh dưới tiêu đề bản địa, và JSON-LD `FAQPage` cũng tiếng Anh nhưng gắn `inLanguage` bản địa. AI sẽ không tin đây là nguồn tiếng Tây Ban Nha / Ả Rập hợp lệ.
- Với **Vantage**: không có lý do trích dẫn ở bất kỳ ngôn ngữ nào.

### 3.2 JSON-LD `@graph`

| # | Lỗi | Dẫn chứng | Mức |
|---|---|---|---|
| S1 | **382 chuỗi `[TO CONFIRM]` trong JSON-LD** (Service.description, FAQPage answers). Tức là khai báo với máy rằng dịch vụ chưa hoàn thiện. | `scan.py`; ví dụ `Service` trên `/brokers/exness-rebates/`: "…payout schedule and minimum withdrawal are [TO CONFIRM]." | **P0** |
| S2 | **FAQPage `inLanguage` sai**: `/ar/`, `/es/support/`, `/ja/brokers/vantage-rebates/`, `/es/brokers/exness-rebates/`… gắn `inLanguage: "ar"/"es"/"ja"` nhưng câu hỏi/trả lời bằng tiếng Anh. | `ld.py` output: `FAQPage https://rebatelab.org/ar/#faq {"inLanguage": "ar"}` → `['Does linking my broker account to RebateLab widen spreads…']` | P0 |
| S3 | **Organization `#organization` mâu thuẫn**: trang chủ dùng `url: "https://rebatelab.org"` (không có `/`), `logo: favicon.svg` (Google không nhận SVG làm logo); các trang khác dùng `url: ".../"`, `logo: og-default.png` (ảnh OG 1200×630, không phải logo). Không có `sameAs`, `contactPoint`, `email`, `founder`, `address`. | `ld.py` trên `index.html` vs `brokers/exness-rebates/index.html` | P1 |
| S4 | **Không có thực thể `Person`/`author`/`reviewedBy`** trong JSON-LD, dù `site.json` có author/reviewer và trang hiển thị khối "Compiled by / Data verification". `WebPage` broker chỉ có `dateModified`, thiếu `datePublished`. | `ld.py` (WebPage keys) | P1 |
| S5 | **`FinancialService` (sàn) bị nhân thành 10 thực thể**: `@id` theo locale (`/ja/brokers/vantage-rebates/#broker`…) cho cùng một sàn. Thiếu `sameAs` (Wikipedia/Wikidata/trang chính thức). `description` trộn thông tin sàn với quảng cáo ("Linking … under partner code i5fxfd7atc…"). | `ld.py` | P2 |
| S6 | `HowTo` trên `/how-it-works/`: rich result HowTo đã bị Google ngừng hỗ trợ; các bước liệt kê 4 sàn (thiếu Vantage). | `ld.py` | P2 |
| S7 | Breadcrumb item 2 = `/#choose-broker` (fragment); tên "How it works?" có dấu "?" (từ [nav.ts#L13](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/nav.ts#L13)). | `ld.py` | P1 |
| S8 | `WebSite` / `WebApplication` / `ContactPage` description chỉ liệt kê "Exness, XM, Tickmill, and HFM", mâu thuẫn với llms.txt ("five core retail CFD brokers"). | `ld.py` | P2 |
| S9 | `Service` thiếu `offers`/`priceSpecification` dạng có cấu trúc cho rate, nên AI không trích được rate từ schema mà phải đọc văn bản. | `ld.py` | P2 |

---

## 4. Lớp 4 — YMYL / E-E-A-T & SXO

### 4.1 Tín hiệu tin cậy tài chính (YMYL)

| Hạng mục | Trạng thái | Dẫn chứng |
|---|---|---|
| Trang **About / Về chúng tôi** (pháp nhân, người sáng lập, địa chỉ) | ❌ Không có | `links.py`: footer chỉ có `/`, 5 trang broker, `/how-it-works/`, `/support/`, `/tools/`; từ khoá "about" = 0 trên trang chủ |
| **Privacy Policy** (bắt buộc khi thu thập email/số tài khoản) | ❌ Không có | `privacy` = 0 |
| **Terms of Service / Rebate Terms** (điều khoản chi trả, tranh chấp, thu hồi) | ❌ Không có | `terms` = 0 (3 lần trên trang Exness là "partner terms" của sàn) |
| **Contact** có thể click (email/form/messenger) | ❌ | `forms: 0`, `mailto: []`, `messengers: []`. `support@rebatelab.org` chỉ là chữ thường, không có `mailto:` |
| Tác giả có danh tính thật | ❌ Bút danh tập thể "RebateLab Research Desk" / "RebateLab Data Operations" | `site.json` → `author`, `reviewer` |
| Advertising Disclosure | ✅ Có ở cuối trang | `EeatFooterBlock` |
| Risk Warning CFD | ✅ Toàn site | footer |
| Ngày cập nhật | ✅ "Updated 2026-12-03" | broker pages |
| Bằng chứng thanh toán / review bên thứ ba (FXVerify, Trustpilot) | ❌ | Đối thủ CashbackForex có FXVerify 105 reviews |
| Payout terms (chu kỳ, tối thiểu, phí, phương thức) | ❌ toàn `[TO CONFIRM]` | 5 file `src/data/brokers/*.json` |
| Ngôn ngữ nội bộ lộ ra ngoài | ❌ "Zero-Hallucination Rate Policy… until live partner sync" | [pages.ts#L67](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L67) → `/how-it-works/` |

**Đánh giá:** Với Google Quality Rater Guidelines (YMYL – Finance), site hiện **rất dễ bị xếp vào nhóm "thin affiliate"**. Nội dung có giá trị (bảng rate, luồng đổi IB), nhưng site không trả lời được câu hỏi "Ai đứng sau? Trả tiền thế nào? Tôi khiếu nại ở đâu?". Hàng nghìn `[TO CONFIRM]` khiến site trông như bản nháp.

**Claim chưa kiểm chứng:**
- "Wait for Exness confirmation (typically 1–3 business days)": không có nguồn trong `exness.json` notes.
- XM "Up to $18.00/lot on Standard FX": cao hơn 2.5 lần mức chi phí cơ sở $7/lot mà chính calculator của site dùng (D6). Cần có tài liệu partner của XM làm bằng chứng nội bộ trước khi công bố.

### 4.2 Chất lượng dịch thuật ngữ Forex/IB

**Thống kê dòng văn bản tiếng Anh nguyên văn trên các trang bản địa** (`untrans.py`, 9 template × locale, đã loại tên riêng/mẫu email):

| vi | th | id | es | ar | pt | ja | zh | ko |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 77 | 163 | 163 | 158 | 158 | 158 | 158 | 158 | 158 |

**Nguồn gốc** (code tái sử dụng tiếng Anh một cách có hệ thống):
- [home_faq.ts#L95-L165](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/home_faq.ts#L95-L165): `faqs: EN_HOME_FAQ.faqs` cho **8 locale** (FAQ trang chủ tiếng Anh, kèm FAQPage schema).
- [pages.ts#L233-L611](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L233): `faqs: EN_PAGES.support.faqs` cho 8 locale.
- [brokers.ts](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/brokers.ts): chỉ `vi` có `faqs` + `newAccountSteps` cho 4 sàn. Các locale `th/id/es/ar/pt/ja/zh/ko` chỉ override `directAnswer` (bản cũ) + một phần `existingAccountFlow`. Vantage không có override ở locale nào ngoài phần trong `vantage_i18n.ts`.
- Ô bảng rate không dịch ở mọi locale: "18% of spread", "Not available on Cent", "Varies by instrument", "Forex Majors (EUR/USD)"; "Restricted regions" ("EEA / EU retail clients", "United Kingdom (FCA retail clients)").

**Soi chi tiết 3 ngôn ngữ:**

*🇻🇳 Tiếng Việt* (`dist/vi/brokers/exness-rebates/index.html`): thuật ngữ nhìn chung tự nhiên ("Hoàn phí ròng thực nhận", "Khu vực cá nhân", "pháp nhân", "0% tăng spread", "Backcom" đúng văn phong cộng đồng VN). **Lỗi:**
- **Tự mâu thuẫn**: Direct Answer ghi "18% spread trên Standard/Cent", nhưng FAQ ngay dưới ghi *"Tỷ lệ chi tiết từng loại tài khoản đang ở trạng thái [TO CONFIRM]"* ([brokers.ts#L59](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/brokers.ts#L59)).
- Bước mở tài khoản: *"bấm link đăng ký đối tác Exness ([TO CONFIRM])"*, *"kèm mã IB ([TO CONFIRM])"*, trong khi link/mã `i5fxfd7atc` đã có. Đây là chuỗi cũ.
- *"Nhập số tài khoản giao dịch live vào **bảng điều khiển hoàn phí**"*: không tồn tại dashboard nào.
- Trật tự từ sai do ghép chuỗi: **"Exness Máy Tính Hoàn Phí"** (đúng: "Máy tính hoàn phí Exness"). Nguồn: `{broker.name} {ui.calcHeadingSuffix}` ([RebateCalculator.astro#L37](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L37)). Lỗi tương tự ở `es` ("Exness Calculadora de Rebates") và `ar` ("Exness حاسبة الكاش باك").

*🇪🇸 Tiếng Tây Ban Nha* (`dist/es/how-it-works/`, `dist/es/brokers/exness-rebates/`): văn phong tốt ("bróker introductor", "Área Personal", "sin recargos", "Política Sin Datos Inventados"). **Lỗi:** Direct Answer cũ ("Las tarifas actuales son [TO CONFIRM]"); toàn bộ bước Option 1/Option 2 và FAQ bằng tiếng Anh; "Sede: Limassol, Cyprus / Global Entities" không dịch; "Comparar 4 Brókers Principales" (site có 5 sàn).

*🇸🇦 Tiếng Ả Rập* (`dist/ar/how-it-works/`, `dist/ar/brokers/exness-rebates/`): thuật ngữ chấp nhận được ("الوسيط المعرّف (IB)", "كاش باك", "سبريد", "الهيئات الرقابية"); RTL đúng, số liệu được khoá LTR. **Lỗi:** tab mở tài khoản trộn tiêu đề Ả Rập với các bước tiếng Anh ("Clear browser cookies or open a private window…", "Log in to your existing Exness Personal Area…"), nên người đọc RTL gặp đoạn LTR dài giữa trang. FAQ 7 câu tiếng Anh. Ghi chú fallback "عبر رابط الشريك ([TO CONFIRM])" là bản cũ.

### 4.3 SXO: luồng chuyển đổi

```mermaid
flowchart LR
  A["Trader vào trang broker"] --> B{"Đã có TK?"}
  B -- "Chưa" --> C["Link / QR / Code ✅"]
  C --> D["Mở TK, KYC ✅"]
  D --> E["'Register account number with RebateLab' ❌ KHÔNG CÓ KÊNH"]
  B -- "Có" --> F["Copy email template ✅"]
  F --> G["Sàn duyệt"]
  G --> E
  E --> H["Request VIP / Contact → /support/"]
  H --> I["Email chữ thường, Telegram [TO CONFIRM] ❌"]
```

| # | Điểm nghẽn | Dẫn chứng | Mức |
|---|---|---|---|
| X1 | **Không có cách gửi số tài khoản cho RebateLab.** Mọi luồng đều kết thúc bằng "Register … with RebateLab" / "submit your account ID to RebateLab", nhưng không có form, dashboard hay `mailto:`. Trader mở tài khoản xong không biết làm gì tiếp, và RebateLab không đối soát được để trả tiền. | `exness.json` newAccountSteps[3], `vantage.json` steps; `links.py`: `forms: 0, mailto: []` | **P0** |
| X2 | "Request VIP Tier" → `/support/`, nơi không có kênh liên hệ dùng được → **vòng lặp chết**. | `<a href="/support/">Request VIP Tier</a>` trên mọi trang broker | P0 |
| X3 | Telegram Desk / Response Hours = `[TO CONFIRM]` trên `/support/` ×10 locale. | `txt.py` support | P0 |
| X4 | CTA chính "Activate Exness Rebates" chỉ là anchor `#account-setup`; link partner thật nằm sâu bên dưới. Nên đặt thêm nút partner link + nút copy code ngay cạnh Direct Answer. | `<a href="#account-setup">` | P1 |
| X5 | Luồng HFM dùng landing `/sv/vn/?refid=…` cho traffic toàn cầu: trader EN/ES/AR bị đưa vào landing tiếng Việt. Ghi chú nội bộ cũng thừa nhận vấn đề này. | `hfm.json` partnerLink; HFM rebateUnitNote | P1 |
| X6 | 8 locale có các bước mở tài khoản/đổi IB bằng tiếng Anh. Đây là chỗ trader cần hiểu nhất, nên tỷ lệ thoát sẽ cao. | 4.2 | P0 |
| X7 | Calculator ra "$150/tháng" cho Vantage / tier "Varies", và "Net cost $0" cho XM. Trader cẩn thận sẽ thấy vô lý và mất tin. | D4, D6 | P1 / P0 |
| X8 | Không có thông tin chi trả (chu kỳ/tối thiểu/phí/phương thức). Đây là lý do số 1 khiến trader chọn đối thủ. | `[TO CONFIRM]` ×4 trường × 5 sàn | P0 |
| ✅ | Điểm mạnh: tab tách "Mở mới vs Đổi IB", mẫu email copy 1 click, cảnh báo xoá cookie / cửa sổ ẩn danh, fallback XM Additional Account. Phần này tốt hơn cả 3 đối thủ. | — | — |

---

## 5. Danh sách việc cần sửa

### 🔴 P0: Bắt buộc sửa trước khi lên live

| # | Việc | Phương án cụ thể |
|---|---|---|
| P0-1 | **Tạo kênh nhận số tài khoản + liên hệ** | Thêm form "Register your trading account" (broker, account ID, email, Telegram tuỳ chọn), dùng dịch vụ form tĩnh (Formspree/Netlify Forms/Cloudflare Worker) hoặc ít nhất `mailto:support@rebatelab.org?subject=…` có template. Đặt ở bước cuối mỗi tab trên trang broker + `/support/`. Sửa nút "Request VIP Tier" trỏ tới form có chọn sẵn mục VIP. |
| P0-2 | **Công bố điều khoản chi trả hoặc gỡ khỏi giao diện** | Điền `payoutFrequency`, `payoutMethods`, `minWithdrawal`, `withdrawalFee` cho 4 sàn đã có rate. Nếu chưa chốt được, **ẩn các ô đó** (không render `[TO CONFIRM]`) và thay bằng một câu trung tính "Payout terms provided on account registration". |
| P0-3 | **Đưa `[TO CONFIRM]` về 0 trong HTML hiển thị và JSON-LD** | Thêm build-gate: script CI fail nếu `dist/**/*.html` chứa `[TO CONFIRM]`. Trong component, thay giá trị chưa xác nhận bằng ẩn khối hoặc dùng nhãn bản địa "Contact us". Ưu tiên `Service.description`, FAQPage, entity list (`[TO CONFIRM]` sau tên pháp nhân), support channels, llms.txt. |
| P0-4 | **Đồng bộ Direct Answer 8 locale** | Viết lại `directAnswer` cho `th/id/es/ar/pt/ja/zh/ko` × 4 sàn trong [brokers.ts](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/brokers.ts) theo bản EN/VI có số liệu. Tốt hơn là sinh câu từ template + số lấy từ JSON để không bao giờ lệch. |
| P0-5 | **Dịch FAQ + bước mở TK/đổi IB cho 8 locale; sửa mâu thuẫn VI** | Bỏ `faqs: EN_HOME_FAQ.faqs` ([home_faq.ts#L95-L165](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/home_faq.ts#L95-L165)) và `EN_PAGES.support.faqs` ([pages.ts](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L233)). Thêm `faqs`, `newAccountSteps`, `existingAccountFlow.steps` cho từng locale. Sửa FAQ VI "Tỷ lệ chi tiết… [TO CONFIRM]" và các chuỗi "([TO CONFIRM])" thay cho link/mã. **Nếu chưa kịp dịch**: tạm thời KHÔNG xuất bản locale đó (bỏ khỏi build + hreflang), còn hơn để trang nửa Anh nửa bản địa. |
| P0-6 | **FAQPage `inLanguage` phải khớp nội dung** | Chỉ phát FAQPage khi câu hỏi đã được dịch. Nếu không, bỏ node FAQPage ở locale đó. |
| P0-7 | **Sửa calculator đọc mức XM "Up to $18"** | Thêm trường số `typicalRatePerLot` riêng trong JSON. Calculator không được parse chuỗi "Up to". Chặn `net < 0` bằng cảnh báo thay vì "$0". Kiểm chứng lại $18/lot bằng tài liệu partner của XM. |
| P0-8 | **Bỏ số XM $8.00 trong Hero** | Xoá `xm-rebates` khỏi `RATE_SPECS` hoặc dùng số có trong JSON. Hero phải đọc rate từ `src/data/brokers/*.json`. |
| P0-9 | **HTML tĩnh của calculator phải đúng với dữ liệu** | Render SSR giá trị thật của account đầu tiên (Exness Standard → "18% of spread") thay cho `[TO CONFIRM]` / `$150` hardcode ([RebateCalculator.astro#L66-L114](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/components/RebateCalculator.astro#L66-L114)). |
| P0-10 | **Gỡ ghi chú nội bộ** | Xoá câu "Note: Current partner link targets /sv/vn/… verify /en/…" khỏi `hfm.json.rebateUnitNote`; xoá "Zero-Hallucination Rate Policy… until live partner sync" ([pages.ts#L67](file:///c:/Users/Trung%20Doan/OneDrive/Máy%20tính/site/src/i18n/pages.ts#L67)) và bản dịch tương ứng; bật `compressHTML` / bỏ HTML comment trong build. |
| P0-11 | **Trang pháp lý tối thiểu** | Tạo `/about/` (pháp nhân vận hành, quốc gia, người đứng sau, năm thành lập), `/privacy/`, `/terms/` (Rebate Terms: điều kiện đủ, thời hạn khiếu nại, quyền thu hồi khi sàn huỷ hoa hồng), `/contact/`. Link tất cả từ footer × 10 locale và thêm vào sitemap. |

### 🟠 P1: Nên sửa ngay sau launch (tuần 1–2)

| # | Việc | Phương án |
|---|---|---|
| P1-1 | Calculator: bỏ fallback $3/lot và baseline $7 chung | Khi rate không phải số → hiện "Rate on request", không ra tiền. Với rate % spread → cho người dùng nhập spread trung bình hoặc dùng `typicalSpreadUsdPerLot` theo từng account trong JSON. |
| P1-2 | Hero làm tròn | Tính `yearly = Math.round(lots*rate*12)`, `m6 = Math.round(lots*rate*6)`, hiển thị 2 chữ số thập phân khi < $100. |
| P1-3 | Organization schema thống nhất | Một `@id` duy nhất, `url` có `/`, `logo` = PNG vuông ≥112px, thêm `sameAs` (Telegram/X/LinkedIn), `contactPoint`, `email`. |
| P1-4 | Tác giả thật + `Person` schema | Ít nhất 1 người thật (tên, ảnh, LinkedIn, kinh nghiệm IB). Thêm `author` / `reviewedBy` / `datePublished` vào `WebPage`. |
| P1-5 | Trang hub `/brokers/` | Thay breadcrumb `/#choose-broker`; trang so sánh 5 sàn có bảng rate tổng hợp, đây cũng là trang GEO mạnh cho query "best forex rebate". Sửa "How it works?" → "How It Works". |
| P1-6 | Nhất quán "4 vs 5 sàn" | Cập nhật `/how-it-works/`, `/tools/`, `/support/`, HowTo, WebSite description, FAQ "all four brokers"; hoặc ẩn Vantage cho tới khi có rate. |
| P1-7 | Dịch các chuỗi hardcode | `12M Cumulative Cashback`, note Hero, ô bảng ("18% of spread", "Varies by instrument", "Not available on Cent"), restricted regions, "Global Entities". Sửa ghép chuỗi `{broker.name} {calcHeadingSuffix}` bằng template có placeholder theo ngữ pháp từng ngôn ngữ. |
| P1-8 | Title/description bản địa chứa số rate | Áp mẫu EN ("Up to 18% Spread") cho 8 locale × 4 sàn. |
| P1-9 | HFM landing toàn cầu | Dùng link `/en/` (hoặc theo locale) giữ `refid=30611541` cho các locale ngoài `vi`. |
| P1-10 | CTA gần Direct Answer | Thêm nút partner link + nút copy IB code ngay dưới Direct Answer (không chỉ anchor `#account-setup`). |
| P1-11 | Vantage | Hoặc công bố rate, hoặc đặt `noindex` / bỏ khỏi sitemap + llms.txt cho tới khi có số. Trang 31 placeholder không nên index. |

### 🟢 P2: Tối ưu dài hạn

| # | Việc | Phương án |
|---|---|---|
| P2-1 | Rủi ro suy ngược tỷ lệ 90/10 | Làm tròn mức công bố (15.3% → 15%, 40.5% → 40%, $2.25 → $2.2…) hoặc thêm biên lệch không đều giữa các sàn. |
| P2-2 | Sitemap `lastmod` + bỏ namespace thừa | Cấu hình `@astrojs/sitemap` `serialize()` lấy `lastUpdated` từ JSON. |
| P2-3 | Font | Bỏ Google Fonts, tự host Noto Sans Arabic/Thai/JP/KR/SC qua `@fontsource` (subset), `font-display: swap`. |
| P2-4 | `FinancialService` toàn cục | Một `@id` cho mỗi sàn (vd. `https://rebatelab.org/#exness`), thêm `sameAs` Wikidata; bỏ câu quảng cáo khỏi `description`. |
| P2-5 | `Service.offers` có cấu trúc | `Offer` + `UnitPriceSpecification` (USD/lot) để AI trích rate từ schema. |
| P2-6 | Bằng chứng xã hội | Đăng ký FXVerify/Trustpilot, công bố payout proof (ảnh chụp đã che thông tin), case study. |
| P2-7 | Xoá `MiniCalculator.astro`, bỏ HowTo schema | Dọn code chết. |
| P2-8 | Nội dung `/how-it-works/` (354 từ), `/tools/` (310 từ) | Bổ sung ví dụ tính toán thực tế, giải thích "% of spread" vs "USD/lot", bảng so sánh, mỗi trang ≥800 từ. |
| P2-9 | Claim "1–3 business days" | Xác minh với Exness hoặc đổi thành "processing time varies". |
| P2-10 | Logo Vantage | Kiểm tra `images/brokers/vantage.png` (1.2 KB) có phải bản tạm không. |

---

## 6. Phụ lục — Lệnh & output tham chiếu
- `scan.py` → 90 HTML; `to_confirm_visible_total: 1184`; `to_confirm_in_jsonld_total: 382`; `to_confirm_pages_with: 80`; `missing_links: {}`; `leaks: {}`.
- `tech.py` → `dup_titles: []`, `canon_mismatch: []`, `hreflang_problems: [0]`, `sitemap_loc_count: 90`, `pages_not_in_sitemap: []`, `sitemap_has_lastmod: 0`.
- `page_checks.py --file … --base-url …` × 17 trang → `summary.total = 0` cho tất cả.
- `metadata_template.py --pairs-file pairs.json` → `pages_checked: 90, templated_count: 0, site_risk: low`.
- `da.py` → ma trận Direct Answer (mục 3.1). `untrans.py` → số dòng tiếng Anh theo locale (mục 4.2).
- Báo cáo đối chiếu: `reports/global-forex-rebate-competitor-audit.md`.
