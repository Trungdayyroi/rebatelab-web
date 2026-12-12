# Báo Cáo Nghiên Cứu Độc Lập & Blueprint Thiết Kế: `Backcom.io` × `CafeF.vn` × Dữ Liệu Thật `code_aff.xlsx`

> **Chế độ thực thi:** READ-ONLY tuyệt đối (0 tệp trong `src/` bị chỉnh sửa).  
> **Ngày trích xuất:** 12/12/2026 (UTC+7).  
> **Phạm vi cốt lõi đối chiếu & lên kiến trúc mới:** 3 sàn **Exness, XM, HFM** (dữ liệu `backcom.io` vẫn được lưu trọn vẹn toàn bộ 494 trang để lọc lại bất cứ lúc nào).

---

## 0. Kho dữ liệu & Bằng chứng đã trích xuất trực tiếp

Toàn bộ dữ liệu trong báo cáo này được trích xuất trực tiếp từ DOM thực tế, HTTP/SSR HTML, `getComputedStyle()` qua Playwright Chromium `159.0.8154.6` và Python `openpyxl` — không suy đoán, không bỏ sót trang:

| Hạng mục | Đường dẫn lưu trữ | Quy mô / Xác thực |
|---|---|---|
| Kiểm kê 100% Sitemap & Robots | [sitemap-inventory.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/sitemap-inventory.json), [robots.txt](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/robots.txt) | **3.226 URL** trên 15 ngôn ngữ (`vi`: 369, `en`: 452, 13 ngôn ngữ khác: 2.405) |
| Full Dump từng trang `backcom.io` | `reports/backcom-full-dump/pages/*.json` (**494 tệp JSON**) | **370/370 trang `/vi/`** + **124 trang `/en/` chưa có bản dịch `/vi/`**; **0 lỗi** (lọc bỏ 328 trang `/en/` trùng bản dịch `/vi/`) |
| Bản tóm tắt đọc nhanh toàn site | [all-pages-summary.md](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/all-pages-summary.md) | 233 KB — liệt kê đầy đủ toàn bộ 494 trang theo nhóm |
| Nhật ký cào chi tiết (Log) | [crawl-log.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/crawl-log.json) | 494 thành công, 328 bản trùng EN bỏ qua, **0 thất bại** (nghỉ 1,05–1,45s/request) |
| Bóc tách sâu 4 trang trọng tâm `backcom.io` | [backcom-top4-deep.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/backcom-top4-deep.json) | Trang chủ `/vi`, `Exness`, `XM`, `HFM` (toàn bộ bảng, calculator, mã copy, tab, computed CSS) |
| Audit UI/UX `cafef.vn` | [cafef-ui-audit.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/cafef-ui-audit.json), [cafef-deep-widgets.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/cafef-deep-widgets.json), [cafef-gold-table-styles.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/cafef-gold-table-styles.json) | Computed styles Desktop `1440×900` & Mobile `390×844`, network/ad metrics, bảng giá vàng |
| Dữ liệu gốc `code_aff.xlsx` | [code-aff-raw.json](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/backcom-full-dump/code-aff-raw.json) | Toàn bộ `Sheet1` (3 sàn Exness, XM, HFM) |
| Ảnh chụp bằng chứng (21 ảnh PNG) | `reports/evidence/benchmark-v2/` | Desktop `1440×900` & Mobile `390×844` (fold + full) cho `cafef.vn`, `backcom.io/vi`, `exness`, `xm`, `hfm` + modal miễn trừ trách nhiệm |

---

## PHẦN 1: Bản Đồ Tài Sản `backcom.io` & Bóc Tách Sâu 3 Sàn Mục Tiêu

### 1.1. Kiểm kê 100% `robots.txt` và `sitemap_index.xml`

`https://backcom.io/robots.txt` công khai chỉ trỏ duy nhất `Sitemap: https://backcom.io/sitemap_index.xml` (chặn `/wp-admin/`). Hệ thống `sitemap_index.xml` gồm **15 sitemap ngôn ngữ** với tổng cộng **3.226 URL**:

| Sitemap | Số URL | Thư mục con (multi-segment) | Chính sách xử lý khi cào |
|---|---:|---|---|
| `vi-sitemap.xml` | **369** (+1 `/vi/exchange`) | `broker`, `tools`, `blog`, `bonus`, `lamboea`, `partner`, `author` | **Cào 100% (370 trang)** |
| `en-sitemap.xml` | **452** | `broker`, **`exchange`**, `tools`, `blog`, `bonus`, `lamboea`, `author` | **Cào toàn bộ 124 trang chưa có bản dịch `/vi/`** (bỏ 328 bản trùng `hreflang="vi"`) |
| 13 ngôn ngữ khác (`ko`, `id`, `pt`, `uz`, `fr`, `ar`, `ms`, `hi`, `ur`, `bn`, `ja`, `th`, `am`) | **2.405** | Tập con của `en` | **Loại trừ bản lặp ngôn ngữ** (đã lưu thống kê trong `sitemap-inventory.json`) |

> **Phát hiện pháp lý quan trọng:** Trang `https://backcom.io/vi/exchange` vẫn tồn tại nhưng hiển thị H1: *"Nội Dung Sàn Crypto Không Có Ở Bản Tiếng Việt"*. Toàn bộ **10 trang sàn Crypto** (`/en/exchange`, Binance, BingX, Bitget, Bitunix, Bybit, Gate.io, KuCoin, MEXC, OKX) và **115 bài viết Crypto** chỉ mở ở bản `/en/` và ngôn ngữ khác để né rủi ro pháp lý Crypto tại Việt Nam.

### 1.2. Bản đồ toàn bộ 494 trang đã cào & Bảng phân loại lọc cho `rebatelab.org`

Tổng khối lượng dữ liệu đã cào sạch từ 494 trang: **1.481.933 từ**, **1.029 bảng biểu HTML**, **1.981 câu hỏi FAQ**, **45 video YouTube hướng dẫn**. Phân bố Schema.org chủ đạo: `BreadcrumbList` (490), `Organization` & `WebSite` (468), `FAQPage` (**424 trang — 85,8% toàn site!**), `BlogPosting` (404), `Article` (38), `Review` (18), `Offer` (7), `ItemList` (3).

Phân loại toàn bộ **494 trang** thành **Nhóm Nên Học/Lọc Lại (217 trang — 43,9%)** và **Nhóm Bỏ Qua (277 trang — 56,1%)** theo trọng tâm 3 sàn **Exness, XM, HFM**:

| Phân nhóm | Quyết định | Số trang | Chi tiết cấu trúc & Lý do lọc |
|---|---|---:|---|
| **Trang chủ & Hub chuyển đổi Forex** | **HỌC / LỌC LẠI** | **5** | `/vi`, `/vi/broker`, `/vi/forex`, `/vi/so-sanh-hoan-phi-cac-san`, `/vi/dang-ky-hoan-phi`. Học phễu so sánh nhanh, calculator, cách giải thích dòng tiền IB. |
| **Cụm Exness (Hub + 24 bài vệ tinh)** | **HỌC / LỌC LẠI** | **25** | `/vi/broker/exness` + 24 bài BOFU/MOFU: chuyển IB, đăng ký, spread vàng XAUUSD, Raw vs Zero, phí dầu/EURUSD/GBPUSD/BTC, bị chặn DNS 1.1.1.1, lỗi server MT5, nạp rút, so sánh Exness vs XM / HFM. |
| **Cụm XM (Hub + 20 bài vệ tinh)** | **HỌC / LỌC LẠI** | **21** | `/vi/broker/xm` + 20 bài: chuyển IB (mở thêm TK trong hồ sơ), Ultra Low vs Standard, chi phí thực EURUSD/XAU, phí không hoạt động 90 ngày, giờ giao dịch vàng nghỉ 70 phút, bonus 100%, so sánh XM vs HFM. |
| **Cụm HFM (Hub + 17 bài vệ tinh)** | **HỌC / LỌC LẠI** | **18** | `/vi/broker/hfm` + 17 bài: đổi đối tác cho ví rồi mở TK mới, 5 loại tài khoản, chi phí thực sau hoàn, nạp tối thiểu ($0/$25/$100), Loyalty TRP, nạp rút, bị chặn DNS, đánh giá uy tín. |
| **Công cụ Forex miễn phí (Tools)** | **HỌC / LỌC LẠI** | **6** | `/vi/tools`, `kiem-tra-tai-khoan` (tra cứu UID/email), `position-size-calculator` (tính lot 1%), `economic-calendar` (lịch kinh tế giờ VN), `gio-giao-dich-forex` (4 phiên), `candlestick-patterns`. |
| **Pháp lý, Giới thiệu & Liên hệ** | **HỌC / LỌC LẠI** | **6** | `about-us`, `contact-us`, `risk-disclaimer`, `privacy-policy`, `term-of-service`, `chinh-sach-cookie` — bắt buộc cho E-E-A-T YMYL tài chính. |
| **Kiến thức Hoàn phí & Forex nền tảng** | **LỌC CHỌN LỌC** | **136** | Chỉ giữ ~20–25 bài đắt giá sát phễu chuyển đổi: *Backcom là gì, có tăng spread không, tính 10 lot có đáng không, hoàn phí vàng XAUUSD, kiểm tra giấy phép FCA/CySEC, vào sàn bị chặn 1.1.1.1, tránh giả mạo Zalo/Telegram*. Bỏ các bài chỉ báo kỹ thuật đại trà ở Phase 1. |
| **Tổng nhóm học hỏi & lọc lại** | — | **217** | **43,9% kho dữ liệu** |
| **Sàn Forex ngoài phạm vi (7 sàn khác)** | **BỎ QUA** | **47** | Vantage, IC Markets, ECMarkets, VTMarkets, Ultima, Tickmill, TMGM, XTB (không có trong trọng tâm 3 sàn). |
| **Sàn Crypto & Blog Crypto** | **BỎ QUA** | **165** | 11 trang `/exchange` + 154 bài/tool Crypto (50 VI + 115 EN: Binance, Bybit, OKX, Fear & Greed, Funding Rate...). Ngoài phạm vi & nhạy cảm pháp lý tại VN. |
| **Prop Firm / Trade Quỹ** | **BỎ QUA** | **15** | FTMO, The5ers, FundedNext, Topstep, vượt challenge quỹ. |
| **Sản phẩm riêng & Promo ngắn hạn** | **BỎ QUA** | **26** | LamboEA (6), Bonus ngắn hạn (7), OKX Bot, Copy Trading, Exness Turbo, XM Lucky Draw, VIP, Partner, Brand Assets, Media Kit. |
| **Trang lưu trữ Category & Author** | **BỎ QUA** | **24** | 20 trang `/vi/blog/*` & `/en/blog/*` archive + 4 trang `/vi/author/*`. |
| **Tổng nhóm bỏ qua** | — | **277** | **56,1% kho dữ liệu** |

### 1.3. Bóc tách sâu 3 sàn mục tiêu (`Exness`, `XM`, `HFM`) trên `backcom.io/vi`

Trích xuất trực tiếp từ DOM live của [backcom-broker-exness-desktop-1440x900-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/backcom-broker-exness-desktop-1440x900-fold.png), [backcom-broker-xm-desktop-1440x900-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/backcom-broker-xm-desktop-1440x900-fold.png) và [backcom-broker-hfm-desktop-1440x900-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/backcom-broker-hfm-desktop-1440x900-fold.png):

| Tiêu chí | Exness (`/vi/broker/exness`) | XM (`/vi/broker/xm`) | HFM (`/vi/broker/hfm`) |
|---|---|---|---|
| **Mã giới thiệu / Partner ID** | `backcomio` | `BCGLOBAL` | `30513100` (No Markup) + **`p9o7f2ai25`** (Campaign ID **Markup 1** — đặt làm mặc định) |
| **Bậc IB công bố** | Kim cương (Brilliant) — 40% spread Standard / 25% Pro | VIP (tới $90/lot doanh thu chia sẻ) | Đối tác bậc cao, Auto Rebate |
| **Tỷ lệ chia công bố** | 100% hoa hồng IB | 90% hoa hồng IB (mức trần XM Auto Rebate) | 100% hoa hồng IB |
| **Hoàn XAUUSD (Vàng)** | **Standard: $8.00/lot** · Pro: $3.50 · Raw/Zero: $3.00 · Cent: $0.08 *(Live theo spread)* | **Standard: $18.00/lot** · Ultra Low: $9.00/lot *(Cố định)* | **Link Markup 1 (SP43): $18.00/lot** · **Premium (No Markup): $12.00** · **Zero: $5.60** · **Pro: $5.60** · Cent: $0.12 *(Cố định)* |
| **Mức hoàn cao nhất (`Up to`)** | **$34.00/lot** (Bạc XAGUSD Standard; Pro $14.99; Raw/Zero $18.50) | **$81.00/lot** (Bạc XAGUSD Standard; Ultra Low $27.00) | **$18.00/lot** (XAUUSD Markup 1) / **$16.00/lot** (BTCUSD Premium No Markup) |
| **Hoàn EURUSD / Majors** | EURUSD: $2.43 (Std), $1.26 (Pro), $0.87 (Raw/Zero) | EURUSD: $8.10 (Std), $3.15 (Ultra Low); GBPUSD: $9.10 / $3.20 | EURUSD/Majors: $7.20 (Premium), $3.20 (Zero/Pro), $0.072 (Cent) |
| **Các loại tài khoản** | 5 loại: Standard, Standard Cent, Pro, Raw Spread, Zero | 3 loại: Standard, Ultra Low, Shares *(Shares không hoàn)* | 5 loại: Cent, Zero, Pro, Pro Plus, Premium *(Pro Plus chưa có bảng hoàn)* |
| **Chu kỳ & Giờ trả** | Hằng ngày · Buổi trưa (UTC+7) | Hằng ngày · 8–9h sáng (UTC+7) | Hằng ngày · Buổi sáng (UTC+7) |
| **Kênh nhận tiền** | Trực tiếp vào **Tài khoản giao dịch** (Exness Autorebates, USD/USC, min $0) | Tự động vào **Ví My Wallet** (XM Auto Rebate, USD, min $0, dòng `Auto Rebates Deposit`) | Trực tiếp vào **Tài khoản giao dịch** (HFM Auto Rebate, USD, min $0) |
| **Quy trình tài khoản cũ** | 2 cách: Mở mới bằng email khác (dùng chung CCCD/SĐT) HOẶC yêu cầu đổi đối tác (duyệt 24–48h, mở TK MT4/MT5 mới) | Không đổi được trên TK cũ → **Mở thêm tài khoản MT4/MT5 mới** ngay trong hồ sơ XM và điền mã `BCGLOBAL` | Đổi đối tác cho **Ví (Wallet)** (`Set Partner & Campaign ID`) → **Mở TK giao dịch mới** trong ví và chuyển tiền nội bộ |
| **Điều kiện loại trừ chính** | Demo, **Copy Trading**, lệnh Close By (vol 0), giao dịch lạm dụng, Exness Jordan | **Lệnh giữ ≤ 3 phút không hoàn**, Close By, phần ký quỹ bằng Bonus bị trừ tỷ lệ, tài khoản Shares | Demo, lệnh dùng Bonus (tùy điều khoản), lệnh trên TK mở trước khi đổi đối tác ví |
| **Video & Social Proof** | 6 video YouTube · 4.8/5 · 1.250+ trader · 1 đánh giá cộng đồng | 5 video YouTube · 4.6/5 · 900+ trader · **0 đánh giá cộng đồng** | 6 video YouTube · 4.5/5 · 580+ trader · **0 đánh giá cộng đồng** |

#### Điểm mạnh nổi bật & 6 lỗ hổng thực tế của `backcom.io` trên 3 sàn Exness, XM, HFM

**Điểm mạnh đáng học hỏi (Conversion Engine):**
1. **Hộp chuyển đổi phải (Sticky Hero Card):** Hội tụ đủ 5 yếu tố quyết định trong 1 màn hình đầu: *Số tiền hoàn Vàng XAUUSD lớn + Mức cao nhất (`Up to`) + Chu kỳ trả + Ô copy mã giới thiệu 1 chạm (`data-copy`) + 2 nút CTA tách rõ người mới (`Nhận Hoàn Phí Ngay`) và người cũ (`Đã Có Tài Khoản?`)*.
2. **Tư duy chứng minh chi phí ròng (Net Cost):** Trên XM và HFM họ chủ động phân tích `Spread + Commission − Hoàn phí`, không giấu điều kiện loại trừ (lệnh ≤ 3 phút ở XM, Copy Trading ở Exness), tạo độ tin cậy kỹ thuật cao.
3. **Bản đồ nội dung vệ tinh dày & công cụ hỗ trợ thực dụng:** Luôn kèm máy tính hoàn phí theo 10/50/200 lot, công cụ kiểm tra UID/tài khoản, và cụm bài xử lý đau điểm thật của trader Việt (vào sàn bị chặn DNS 1.1.1.1, chuyển IB, nạp rút).

**6 lỗ hổng & điểm yếu chí mạng ta có thể khai thác trực diện:**
1. **Bẫy `Link Markup 1 (spread SP43)` đặt làm mặc định trên HFM:** Toàn bộ nút CTA chính, nút hướng dẫn và hộp copy mã `p9o7f2ai25` trên trang HFM đều dẫn vào link **cộng thêm spread (Markup)** để phóng đại con số `$18/lot` Vàng, trong khi bỏ trống mức hoàn các cặp khác (`–`) và giấu chi tiết cảnh báo spread rộng xuống cuối trang (chỉ sau khi cuộn qua >12.000 ký tự).
2. **Sai lệch dữ liệu nội bộ giữa các trang:** Trang Exness công bố mức tối đa live `$34/lot` (Bạc XAGUSD), nhưng widget *"Sàn Forex Khác Có Hoàn Phí"* ở trang XM và HFM lại hiển thị Exness **`TỚI $58.14/lot`** — gây mất điểm nhất quán dữ liệu.
3. **Rào cản 3 lớp overlay chắn màn hình người truy cập lần đầu:** Khi vào `/vi`, người dùng bị chặn bởi (1) Popup mờ toàn màn hình *Miễn Trừ Trách Nhiệm* ([backcom-vi-disclaimer-modal-desktop.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/backcom-vi-disclaimer-modal-desktop.png)) → đóng xong vẫn bị (2) Hộp Cookie đen khổng lồ và (3) Thanh Cảnh báo Rủi ro che mất ~45% màn hình Mobile và đè thẳng lên nút CTA chính ([backcom-home-vi-mobile-390x844-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/backcom-home-vi-mobile-390x844-fold.png)).
4. **Thẩm mỹ Dark Neon (`#090A08` + `#8DFF08 → #08FFB5`) mang cảm giác "web kèo crypto/airdrop":** Với nhóm trader tài chính/vàng lâu năm tại Việt Nam vốn quen mặt báo tài chính sáng sủa (CafeF, Vietstock, SSI), giao diện đen chói neon tạo cảm giác bán hàng gắt và khó đọc bảng số liệu dài.
5. **Trang chi tiết sàn quá cồng kềnh & lặp nội dung:** Cao **13.036–13.134px trên Desktop** và **19.322–19.558px trên Mobile** (~23 màn hình điện thoại!), lặp cùng 1 bảng mức hoàn 2–3 lần và lặp hộp copy mã 4–6 lần.
6. **Khối đánh giá cộng đồng trống rỗng:** XM và HFM đều hiển thị *"Chưa có đánh giá nào. Hãy là người đầu tiên!"*, Exness chỉ có đúng 1 dòng đánh giá — phản tác dụng về social proof.

---

## PHẦN 2: Giải Phẫu UI/UX `https://cafef.vn/` (DNA Cổng Tài Chính Việt Nam)

Đo trực tiếp bằng Playwright Chromium trên cả Desktop `1440×900` ([cafef-desktop-1440x900-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/cafef-desktop-1440x900-fold.png)) và Mobile `390×844` ([cafef-mobile-390x844-fold.png](file:///c:/Users/Trung%20Doan/OneDrive/M%C3%A1y%20t%C3%ADnh/site/reports/evidence/benchmark-v2/cafef-mobile-390x844-fold.png)).

### 2.1. Design System thực tế trích xuất từ `getComputedStyle()`

#### A. Bảng màu chuẩn xác (Exact Computed Hex)
| Vai trò giao diện | Mã Hex thực tế (CafeF) | Ngữ cảnh xuất hiện trong DOM |
|---|---|---|
| Nền trang ngoài (Outer Canvas) | `#F5F6F8` | `body` Desktop (`#FFFFFF` trên Mobile) |
| Nền khối nội dung chính (Surface) | `#FFFFFF` | Vùng bài viết, hộp bảng giá, khu tin chính |
| Nền khối phụ / Utility Box | `#F1F1F1`, `#F0F1F5`, `#F2F2F2` | Khối tìm kiếm sidebar, nút tiện ích nhanh |
| Màu thương hiệu chủ đạo (Header / Nav) | **`#004370`** (chính), `#0064A6` (phụ) | Thanh menu danh mục phẳng cao `38px` full-width |
| Màu liên kết / Nhấn tin mới | **`#0B75B1`** | Link tin mới nhất (`MỚI NHẤT!`), tiêu đề mục |
| Màu nền phụ tối (Dark Accent / Button) | `#2A3346` | Nút tìm kiếm / thanh công cụ bảng giá |
| Chữ tiêu đề chính (Headline) | `#1C1C1C`, `#000000` | Tiêu đề tin tiêu điểm (`Roboto-Bold 23px`) |
| Chữ nội dung chính (Body) | `#333333` | Văn bản mặc định, ô bảng giá vàng |
| Chữ phụ / Tóm tắt (`sapo`) | `#5F5F5F`, `#404957`, `#666666` | Mô tả ngắn, tiêu đề tin phụ |
| Chữ nhãn thời gian / Metadata | `#8E8E8E`, `#666666` | Giờ phát hành (`21:20`), chuyên mục phụ |
| **Chỉ số tài chính — TĂNG (Up)** | **`#33A42E`** | Class `.up`, `.price-change.up` (`+0.1`, `+1.2`) |
| **Chỉ số tài chính — GIẢM (Down)** | **`#C32022`** | Class `.down`, `.price-change.down` (`-0.45`, `-0.71%`), H1 trang Giá vàng |
| Đường viền mảnh (Hairline Dividers) | **`1px solid #EEEEEE`** (54 lần), `#E4E4E4` (20), `#F0F0F0` (20), `#D6D8DB` (8) | Ngăn cách dòng tin, cột sidebar, ranh giới khối |
| Điểm nhấn Mobile Active Tab | `#C2272D` trên thanh `#333333` | Thanh tab điều hướng Mobile (`Home / Tin mới / Market`) |

#### B. Hệ thống Typography thực tế
- **Font đã tải trên Desktop:** `Roboto` (`Regular`, `Medium`, `Bold`), `Inter` (`400`, `700`), `SF Pro Display` (`400`, `500`, `600`) và fallback `Arial` cho `sapo`/timestamp.
- **Thang đo thực tế giúp quét nhanh dữ liệu:**

| Thành phần | Font Family | Cỡ chữ | Độ đậm | Line-height | Màu Hex |
|---|---|---:|---:|---:|---|
| H1 trang dữ liệu (Giá vàng - bạc) | `SF Pro Display` | `28px` | `600` | `28px` (`1.0`) | `#C32022` |
| Tiêu đề bài tiêu điểm (Lead `h2 a`) | `Roboto-Bold` | `23px` | `700` | `30px` (`1.30`) | `#1C1C1C` |
| Tiêu đề bài phụ (`h3 a`) | `Roboto-Medium` | `16px` | `500`–`700` | `22px` (`1.38`) | `#404957` |
| Ô bảng dữ liệu giá vàng (`td`) | `Inter` / `Roboto` | `15px` | `400` | `21px` | `#333333` |
| Văn bản thân & Sapo (`body`, `.sapo`) | `Inter` / `Arial` | `14px` | `400` | `20px`–`21px` | `#333333` / `#5F5F5F` |
| Giờ tin nóng / Metadata (`.time`) | `Arial` | `12px` | `400` | `18px` | `#666666` |
| Chỉ số biến động Ticker (`.up`/`.down`) | `Inter` / `Roboto` | `11px` | `500` | `14px` | `#33A42E` / `#C32022` |
| Mobile Body / Lead `h2` (`390×844`) | `Arial` *(không tải webfont)* | `13px` / `19.5px` | `400` / `700` | `16.9px` / `25.35px` | `#333333` |

#### C. Cấu trúc lưới & Mật độ thông tin
- **Container chính Desktop (`.wp1040`):** Chiều rộng cố định **`1040px`** (một số vùng bao ngoài `max-width: 1160px`), căn giữa trên nền `#F5F6F8`.
- **Tỷ lệ 2 cột cốt lõi (`.noibat_home`):**
  - Cột nội dung chính trái (`.news_left`): **`710px` (68,3%)**
  - Khoảng hở cột (Gutter): **`30px` (2,9%)**
  - Cột phải tiện ích (`.sidebar_right`): **`300px` (28,8%)**
- **Ngôn ngữ hình khối:** `border-radius` cực nhỏ (`0px` cho khung chính & menu bar, `3px` phổ biến nhất ở nút/input nhỏ — 15 lần). Phân tách nội dung hoàn toàn bằng **đường kẻ ngang 1px (`#EEEEEE` / `#E4E4E4`)** và nền trắng sạch, KHÔNG dùng thẻ bo góc lớn `20–24px` hay đổ bóng dày kiểu SaaS phương Tây.

### 2.2. Các khối chức năng tạo cảm giác uy tín, quen thuộc với trader Việt
1. **Dải Ticker & Biểu đồ thị trường đầu trang:** Đặt ngay phía trên thanh menu: bên trái là phím tắt tiện ích (`Bảng giá điện tử`, `Watchlist`), giữa là dải tin cập nhật theo phút (`21:18`, `21:13`), bên phải là chỉ số thị trường trực tiếp (`VNI`, `HNX`) màu xanh `#33A42E` / đỏ `#C32022` kèm sparkline nhỏ gọn. Với `rebatelab.org`, biến thể đắt giá nhất là **Thanh Ticker Giá Vàng XAU/USD, Vàng SJC, Tỷ giá USD/VND & Ngày cập nhật bảng hoàn phí**.
2. **Thanh Menu danh mục phẳng màu xanh navy (`#004370`, cao `38px`):** Chữ trắng in hoa gọn, một hàng duy nhất, không dropdown rối mắt — lập tức neo nhận diện "cổng thông tin tài chính nghiêm túc".
3. **Hộp tra cứu nhanh (Quick Lookup Box) nằm ngay đầu cột phải (`300px`):** Thay ô tìm mã chứng khoán của CafeF bằng **Máy tính Hoàn phí nhanh (3 sàn)** + **Ô kiểm tra mã IB / Email tài khoản**.
4. **Bảng tỷ lệ & dữ liệu mật độ cao (như bảng Giá vàng SJC / Báo cáo phân tích `box-ttdn`):** Nhãn rõ ràng, số liệu căn thẳng hàng, màu xanh/đỏ chỉ dùng cho con số biến động/tiết kiệm, không tô màu lòe loẹt toàn khung.

### 2.3. Bộ lọc NÊN LẤY vs. BẮT BUỘC BỎ từ `cafef.vn`

| Yếu tố | Phân loại | Bằng chứng đo thực tế & Lý do áp dụng cho `rebatelab.org` |
|---|---|---|
| Nền trắng `#FFFFFF`, canvas xám rất nhạt `#F5F6F8`, viền `1px #EEEEEE` | **NÊN LẤY** | Đọc bảng số liệu hoàn phí & net cost cực dễ, không mỏi mắt, độ tin cậy cao gấp nhiều lần nền đen neon. |
| Thanh menu phẳng xanh navy `#004370` (38–44px) + màu link `#0B75B1` | **NÊN LẤY** | Tạo ngay tín hiệu tin cậy kiểu báo/cổng tài chính Việt Nam quen thuộc. |
| Bố cục 2 cột biên tập ~70% / sidebar công cụ ~30% phân tách bằng hairline | **NÊN LẤY** | Khớp tự nhiên với cấu trúc nội dung phân tích sâu (trái) + Hộp chuyển đổi/Calculator sticky (phải). |
| Thanh Ticker giá Vàng (XAU/SJC) & tỷ giá USD/VND + màu `#33A42E` / `#C32022` | **NÊN LẤY** | Trader Việt giao dịch vàng XAUUSD là chủ lực; đặt ticker trên cùng tăng mạnh độ "thật" và ngữ cảnh tài chính. |
| **Quảng cáo dày đặc & Banner masthead đầu trang** | **BẮT BUỘC BỎ** | Desktop có **71 ad DOM nodes**, **24 iframes**, **6/12 khối sidebar phải là quảng cáo** (riêng 2 skyscraper cao >1.200px) và banner masthead 250px đẩy tin chính tụt xuống. `rebatelab.org` phải **0% quảng cáo bên thứ 3**. |
| **Script nặng & tải trang cồng kềnh** | **BẮT BUỘC BỎ** | Desktop phát sinh **283 requests / 3.184 KB / 60 script tags (29 third-party)**; Mobile **137 requests / 1.945 KB**. Astro static trên `rebatelab.org` cần giữ dưới **25 requests & <350 KB**. |
| **Giao diện Mobile kiểu cũ (font Arial 13px, banner ads trên fold, tab đỏ gắt)** | **BẮT BUỘC BỎ** | Mobile CafeF không tải webfont, cỡ chữ body chỉ `13px` quá nhỏ, quảng cáo chiếm 35% màn hình đầu. Mobile `rebatelab.org` bắt buộc dùng `Be Vietnam Pro` 15–16px, sạch ads, đẩy bảng/CTA lên ngay màn hình đầu. |
| **Thiếu H1 ngữ nghĩa trên trang chủ (`h1 count = 0`)** | **BẮT BUỘC BỎ** | Trang chủ CafeF không có thẻ `<h1>` (chỉ dùng `h2`/`h3`). `rebatelab.org` phải có đúng 1 `<h1>` chuẩn SEO trên mọi trang. |

---

## PHẦN 3: Dữ Liệu Thật `code_aff.xlsx` & Đối Chiếu Trực Diện 3 Sàn (Exness, XM, HFM)

### 3.1. Toàn bộ dữ liệu gốc nguyên bản trong `code_aff.xlsx`

Trích xuất nguyên văn từ `C:\Users\Trung Doan\OneDrive\Máy tính\site\code_aff.xlsx` (duy nhất 1 sheet `Sheet1`, 4 hàng × 6 cột, không có ô ẩn, không có công thức hay ghi chú ẩn):

| Hàng | Broker | Level *(Nội bộ — không công khai tỷ lệ chia)* | Code | Link | Xau | Upto |
|---:|---|---|---|---|---|---|
| 2 | **Exness** | `đối tác thông thường` | `i5fxfd7atc` | `https://one.toexness.com/intl/vi/a/i5fxfd7atc` | **`$3.60 / lot`** | **`$15.30 / lot`** |
| 3 | **XM** | `Bronze` | `CHY2C` | `https://affs.click/RYNi2` | **`$5.85 / lot`** | **`$15.30 / lot`** |
| 4 | **HFM** | `Amber` | `30611541` | `https://www.hfm.com/sv/vn/?refid=30611541` | **`$5.85 / lot`** | **`$11.70 / lot`** |

### 3.2. Bảng đối chiếu trực diện 3 sàn: `code_aff.xlsx` vs. `backcom.io/vi`

| Sàn | Chỉ số | Dữ liệu thật của bạn (`code_aff.xlsx`) | `backcom.io/vi` (đo 12/12/2026) | Phân tích chênh lệch & Vị thế cạnh tranh |
|---|---|---|---|---|
| **Exness** | Bậc đối tác | Đối tác thông thường *(bậc khởi điểm 20% spread Std)* | Kim cương *(bậc trần 40% spread Std)* | **Thấp hơn do bậc IB (khoảng 45% mức của họ):** Exness bậc thông thường hưởng 20% spread so với 40% ở Kim cương. Không thể đua trần số USD trực diện ở giai đoạn đầu. |
| | Hoàn XAUUSD | **`$3.60 / lot`** | `$8.00 / lot` (Std) · `$3.50` (Pro) · `$3.00` (Raw/Zero) | **Điểm sáng:** Mức `$3.60/lot` vẫn **tương đương/cao hơn mức Pro ($3.50) & Raw/Zero ($3.00)** của sàn khi giải thích đúng bối cảnh spread thấp & chi phí ròng. |
| | Hoàn tối đa (`Upto`) | **`$15.30 / lot`** | `$34.00 / lot` (XAGUSD Std) | Chênh đúng tỷ lệ bậc IB (~45%). |
| | Link / Code | `i5fxfd7atc` · `one.toexness.com/...` | `backcomio` · `go.backcom.io/exness` | Link trực tiếp về tên miền chính Exness (`one.toexness.com`), ít vòng redirect trung gian. |
| **XM** | Bậc đối tác | `Bronze` | `VIP` (tới $90/lot doanh thu chia sẻ) | **Thấp hơn do bậc IB:** XM phân tầng mạnh theo khối lượng & số khách hoạt động (Bronze → Silver → Gold → Platinum → VIP). |
| | Hoàn XAUUSD | **`$5.85 / lot`** | `$18.00 / lot` (Std) · `$9.00 / lot` (Ultra Low) | Khó cạnh tranh nếu chỉ so mức `$18/lot` Standard. Cần đánh vào **minh bạch chi phí thực Ultra Low + quy tắc lệnh >3 phút + rút trực tiếp về My Wallet**. |
| | Hoàn tối đa (`Upto`) | **`$15.30 / lot`** | `$81.00 / lot` (XAGUSD Std) · `$27.00` (Ultra Low) | Chênh lớn do bậc VIP trên nhóm kim loại Bạc (XAGUSD). |
| | Link / Code | `CHY2C` · `https://affs.click/RYNi2` | `BCGLOBAL` · `go.backcom.io/xm` | Mã `CHY2C` ngắn gọn 5 ký tự, cực dễ gõ khi mở thêm TK MT4/MT5 trong khu thành viên XM. *(Lưu ý kiểm tra đích đến `affs.click/RYNi2` để chắc chắn không bị nhà mạng VN chặn).* |
| **HFM** | Bậc đối tác | `Amber` (**Link sạch No-Markup**) | Partner `30513100` + **mặc định ép Campaign `p9o7f2ai25` (Markup 1 — SP43)** | **LỢI THẾ CẠNH TRANH ĐẮT GIÁ NHẤT CỦA BẠN!** `backcom.io` mặc định đẩy trader vào link **Markup 1 giãn spread SP43** để treo biển `$18/lot`. Link của bạn (`refid=30611541`) là **100% No-Markup — giữ nguyên spread gốc của sàn HFM**. |
| | Hoàn XAUUSD | **`$5.85 / lot` (No-Markup)** | `$18.00` *(Markup giãn spread)* · `$12.00` *(Premium)* · **`$5.60` *(Zero/Pro)*** | **Cạnh tranh trực diện rất tốt:** Trên tài khoản spread thấp (Zero/Pro), mức `$5.85/lot` của bạn **vượt mức `$5.60/lot`** của `backcom.io` mà không bị giãn spread! |
| | Hoàn tối đa (`Upto`) | **`$11.70 / lot`** | `$18.00 / lot` (Markup 1) · `$16.00` (BTCUSD Premium) | Khoảng cách hẹp nhất trong 3 sàn, hoàn toàn thuyết phục được trader chọn link sạch không Markup. |
| | Link / Code | `30611541` · `hfm.com/sv/vn/?refid=30611541` | `30513100` / `p9o7f2ai25` | 1 mã duy nhất `30611541`, link trực tiếp tên miền `hfm.com/sv/vn/`, không bẫy 2 link gây nhầm lẫn. |

### 3.3. Chiến lược trình bày con số: Trung thực 100%, không lộ tỷ lệ chia nội bộ, tạo thiện cảm mạnh trên giao diện CafeF

**Nguyên tắc cốt lõi:** KHÔNG nói dối con số, KHÔNG gắn mác *"Hoàn 100% cao nhất thị trường"* (sẽ bị bóc mẽ ngay khi trader so với bậc Kim cương/VIP), và **TUYỆT ĐỐI KHÔNG công bố cấp bậc IB nội bộ (`thông thường / Bronze / Amber`) hay `% chia nội bộ`**.

Thay vào đó, định vị `rebatelab.org` như **"Cổng Dữ Liệu Chi Phí Ròng & Hoàn Phí Minh Bạch (Spread Gốc — Không Markup)"**:

1. **Cấu trúc hiển thị 2 tầng con số chuẩn cho cả 3 sàn (đặt cạnh nhau trong bảng kiểu CafeF):**
   - **Cột 1 — Hoàn Vàng (XAU/USD):** Ghi thẳng con số thực tế rõ ràng, màu xanh tài chính `#33A42E` in đậm (`tabular-nums`):
     - Exness: **`$3.60 / lot`** *(tham chiếu Vàng XAUUSD — spread gốc sàn)*
     - XM: **`$5.85 / lot`** *(tham chiếu Vàng XAUUSD — tự động về My Wallet)*
     - HFM: **`$5.85 / lot`** *(tham chiếu Vàng XAUUSD — **Cam kết 0% Markup spread**)*
   - **Cột 2 — Mức hoàn tối đa theo sản phẩm (`Up to`):**
     - Exness: **Lên tới `$15.30 / lot`**
     - XM: **Lên tới `$15.30 / lot`**
     - HFM: **Lên tới `$11.70 / lot`**
   - **Cột 3 — Cam kết Spread & Cơ chế chi trả (Điểm tạo niềm tin lớn nhất):**
     - Luôn gắn nhãn xanh gọn: **`Spread gốc 100% (No Markup)`** · **`Sàn trả tự động hằng ngày`** · **`Không giữ tiền trung gian`**.
2. **Đổi trục so sánh từ "Hoàn nhiều nhất" sang "Chi phí ròng thật sau hoàn (Net Cost) & An toàn cho trader":**
   - Bổ sung hộp giải thích ngắn kiểu chuyên trang phân tích tài chính CafeF: *"Vì sao mức hoàn cao bất thường ($18–$20/lot) có thể khiến bạn lỗ thêm spread?"* — giải thích thẳng cơ chế **Link Markup (SP43)** trên thị trường (nơi trader phải trả thêm phí ngay lúc mở lệnh để lấy lại một phần sau), qua đó khẳng định toàn bộ link trên `rebatelab.org` đều là **Link trực tiếp chính chủ — Không cộng Markup**.
   - Cung cấp công cụ **Tính tiền hoàn thực tế theo số lot/tháng** ngay bằng số liệu thật (`10 lot XAU/tháng` → hoàn `$36` Exness / `$58.50` XM / `$58.50` HFM; `50 lot/tháng` → `$180` / `$292.50` / `$292.50`) — con số gọn, trung thực, dễ kiểm chứng ngay sau 1 ngày giao dịch thật.
3. **Bộ quy tắc ngôn từ (Copywriting Guardrails):**
   - **NÊN DÙNG:** *"Mức hoàn thực nhận XAU/USD"*, *"Lên tới $X/lot tùy mã sản phẩm"*, *"Hoàn tự động qua hệ thống chính thức của sàn"*, *"Link gốc không cộng Markup spread"*, *"Cập nhật thực tế 12/2026"*.
   - **CẤM DÙNG:** *"Hoàn 100% cao nhất Việt Nam"*, *"Bậc đối tác thông thường / Bronze / Amber"*, *"Chia lại X% hoa hồng nội bộ"*, *"Cam kết lợi nhuận"*.

---

## PHẦN 4: Bản Thiết Kế Lai "CafeF Trust UI × Backcom.io Conversion Engine" & Kiến Trúc Website Mới

### 4.1. Bảng tổng hợp Design System lai cho `rebatelab.org`

Kết hợp **uy tín thị giác + mật độ dữ liệu sạch của CafeF** với **cỗ máy chuyển đổi copy-code + calculator + 2 nhánh Mới/Cũ của Backcom.io**, chạy trên nền tĩnh Astro/Tailwind sẵn có (`Be Vietnam Pro` + `JetBrains Mono` đã cài trong `package.json`):

| Nhóm Token | Thông số thiết kế chuẩn đề xuất | Nguồn DNA lai |
|---|---|---|
| **Nền trang (Outer Canvas)** | `#F5F6F8` (Desktop) / `#FFFFFF` (Mobile) | CafeF Trust UI |
| **Nền nội dung chính (Surface)** | `#FFFFFF` | CafeF Trust UI |
| **Nền hộp phụ / Bảng tiêu đề** | `#F1F3F6` (table header / ticker strip) & `#F8FAFC` (callout nhẹ) | CafeF Trust UI |
| **Màu thương hiệu chủ đạo (Nav/Primary)** | **`#004370`** (Thanh menu phẳng cao `42px`, tiêu đề khối) | CafeF Trust UI |
| **Màu liên kết & Nhấn tương tác** | **`#0B75B1`** (hover `#004370`) | CafeF Trust UI |
| **Màu CTA Chuyển đổi chính** | **`#0E8A38`** (hover `#0A6F2C`, chữ trắng `#FFFFFF`) — xanh tài chính tin cậy thay cho neon chói `#8DFF08` | Cân bằng CafeF `#33A42E` × Backcom CTA |
| **Màu Chỉ số Tài chính** | Tăng / Tiền hoàn nhận về: **`#16803C`** hoặc **`#33A42E`** · Giảm / Cảnh báo rủi ro / Phí: **`#C32022`** | CafeF Ticker DNA |
| **Màu chữ (Typography Colors)** | Tiêu đề `#1C1C1C` · Nội dung `#333333` · Phụ `#5F5F5F` · Metadata `#767676` (đạt chuẩn WCAG AA ≥ 4.5:1) | CafeF nâng cấp độ tương phản |
| **Đường viền mảnh (Hairlines)** | `1px solid #E5E7EB` (ngoài khối) · `1px solid #EEEEEE` (ngăn dòng bảng/tin) | CafeF Hairline Grid |
| **Bo góc (Border Radius)** | `0px` cho thanh Nav/Ticker · **`4px`** cho nút/input/copy-box · **`6px`** cho khối nội dung (TUYỆT ĐỐI không bo tròn 20–24px kiểu SaaS) | CafeF Compact Finance |
| **Font chữ (Typography)** | UI & Tiêu đề: **`Be Vietnam Pro`** (400, 500, 600, 700) · Số tiền, mã ref, bảng tỷ lệ: **`JetBrains Mono`** + `font-variant-numeric: tabular-nums` | Sẵn có trong `package.json` × Backcom |
| **Thang cỡ chữ (Desktop / Mobile)** | H1: `28px/36px` (`22px/28px` mobile) · H2: `20px/28px` (`18px/24px`) · H3: `16px/22px` · Body: `15px/23px` · Bảng dữ liệu: `14px/20px` · Ticker/Meta: `12px/16px` | Lai CafeF sắc nét + Mobile dễ đọc |
| **Lưới Layout Desktop (`≥1024px`)** | Container `max-width: 1140px`, căn giữa. Khối chính 2 cột: **Trái `~70%` (`~780px`) / Gutter `24px` / Sidebar Phải `~30%` (`~336px`, sticky conversion & tools)** | Nâng cấp `.wp1040` (`710/300`) của CafeF |
| **Quy chuẩn Mobile (`390×844`)** | 1 cột sạch, padding ngang `16px`, **0 popup chắn màn hình**, **0 banner ads**, bảng hoàn phí cuộn mượt hoặc dạng hàng đối chiếu gọn, **Sticky Bottom Bar thấp `56px`** trên trang sàn (mã copy + nút mở TK) không che văn bản | Khắc phục lỗi Mobile của cả CafeF & Backcom |

### 4.2. Sơ đồ trang (Sitemap đề xuất) tập trung 3 sàn: Exness, XM, HFM

Thay vì ôm đồm 494 trang loãng sang 10 sàn & Crypto như `backcom.io`, kiến trúc mới tập trung **độ sâu tuyệt đối vào 3 sàn cốt lõi (Exness, XM, HFM)** theo mô hình Hub & Spoke:

#### Giai đoạn 1 — Khung cốt lõi MVP (18 trang, triển khai ngay sau khi duyệt)
1. **Trang chủ & Chuyển đổi lõi (3 trang):**
   - `/vi/` — Cổng so sánh & máy tính hoàn phí 3 sàn Exness, XM, HFM (Giao diện CafeF × Backcom).
   - `/vi/so-sanh-hoan-phi/` — Bảng đối chiếu trực diện 3 sàn (XAUUSD, Up to, Spread gốc vs Net Cost, Kênh nhận tiền, Điều kiện loại trừ).
   - `/vi/huong-dan-chuyen-ib/` — Trung tâm hướng dẫn chuyển IB / giữ tài khoản cũ cho cả 3 sàn Exness, XM, HFM trên 1 trang tra cứu nhanh.
2. **3 Trang Chi Tiết Sàn Cốt Lõi — Money Pages (3 trang):**
   - `/vi/san/exness/` — Backcom Exness (`i5fxfd7atc` · `$3.60/lot` XAU · Up to `$15.30/lot`).
   - `/vi/san/xm/` — Backcom XM (`CHY2C` · `$5.85/lot` XAU · Up to `$15.30/lot`).
   - `/vi/san/hfm/` — Backcom HFM (`30611541` · `$5.85/lot` XAU No-Markup · Up to `$11.70/lot`).
3. **3 Công cụ tiện ích thực dụng cao (4 trang):**
   - `/vi/cong-cu/` — Danh mục công cụ miễn phí cho trader Forex/Vàng.
   - `/vi/cong-cu/tinh-hoan-phi/` — Máy tính hoàn phí & chi phí ròng (Net Cost) 3 sàn theo lot/tháng.
   - `/vi/cong-cu/tinh-lot-vang-forex/` — Công cụ tính khối lượng vào lệnh (Position Size) theo quy tắc 1–2% rủi ro.
   - `/vi/cong-cu/gio-giao-dich-forex/` — Đồng hồ 4 phiên Á–Âu–Mỹ theo giờ Việt Nam + khung giờ vàng chạy mạnh.
4. **Cụm Pháp lý & Tin cậy YMYL (5 trang):**
   - `/vi/gioi-thieu/` (Cách hoạt động, cam kết No-Markup, không giữ tiền trader)
   - `/vi/lien-he/` (Zalo/Telegram hỗ trợ kiểm tra mã IB 1-1)
   - `/vi/canh-bao-rui-ro/` (Cảnh báo rủi ro CFD & vị thế đối tác độc lập — đặt link gọn ở footer, không popup chắn màn hình)
   - `/vi/chinh-sach-bao-mat/`
   - `/vi/dieu-khoan-su-dung/`
5. **3 Bài trụ cột chuyển đổi BOFU đầu tiên (3 trang):**
   - `/vi/kien-thuc/backcom-la-gi-va-bay-markup-spread/` (Giải thích cơ chế IB & vạch rõ bẫy giãn spread Markup SP43).
   - `/vi/kien-thuc/so-sanh-chi-phi-giao-dich-vang-exness-xm-hfm/` (Đặt 3 sàn lên cùng 1 bàn cân XAU/USD).
   - `/vi/kien-thuc/cach-vao-san-exness-xm-hfm-khi-bi-chan/` (DNS 1.1.1.1 & đường dẫn chính chủ an toàn).

#### Giai đoạn 2 — Mở rộng cụm bài vệ tinh lọc từ kho `backcom.io` (~24–30 bài)
- **Cụm Exness (8 bài):** Các loại tài khoản Exness; Raw Spread vs Zero sau hoàn; Cách đổi đối tác Exness; Nạp rút & thời gian xử lý; Lỗi không thấy server MT5; Đòn bẩy tối đa; Đánh giá giấy phép Exness; Nạp tối thiểu $10 hay $200.
- **Cụm XM (8 bài):** Standard vs Ultra Low sau hoàn; Cách mở thêm TK gắn mã `CHY2C`; Quy tắc lệnh giữ >3 phút; Phí không hoạt động 90 ngày; Giờ giao dịch vàng XM (nghỉ 70 phút); Bonus 100% & tác động đến hoàn phí; Nạp rút tiền XM; Đánh giá uy tín XM.
- **Cụm HFM (8 bài):** 5 loại tài khoản HFM (Premium/Zero/Pro/Cent); Đổi Partner ID ví HFM (`30611541`) & mở TK mới; Vì sao chọn No-Markup thay vì Markup 1; Nạp tối thiểu ($0/$25/$100); HFM Loyalty & hoàn phí; Nạp rút HFM; Đánh giá uy tín HFM; Đăng nhập MT4/MT5 HFM.

---

### 4.3. Khung Wireframe chi tiết từng khối (Duyệt trước khi viết code)

#### A. Wireframe Trang Chủ (`/vi/`) — Desktop (`1140px`)

```text
+======================================================================================+
| [TOP TICKER STRIP - nền #F1F3F6, cao 34px, viền dưới 1px #E5E7EB]                     |
| XAU/USD: 2.xxx,xx (+0.42% xanh) | SJC: xx,x tr | USD/VND: 25.xxx | Cập nhật: 12/2026 |
+======================================================================================+
| [FLAT NAVY NAVBAR - nền #004370, cao 44px, chữ trắng in hoa gọn]                     |
| REBATELAB.ORG  | TRANG CHỦ | EXNESS | XM | HFM | SO SÁNH | CHUYỂN IB | CÔNG CỤ | BLOG|
+======================================================================================+
|                                                                                      |
| [CỘT CHÍNH TRÁI - 70% (~780px), nền #FFFFFF]  | [SIDEBAR PHẢI - 30% (~336px) STICKY] |
|                                               |                                      |
| 1. HERO COMPACT (Không kéo dài, nhìn thấy     | A. MÁY TÍNH HOÀN PHÍ NHANH (3 SÀN)   |
|    ngay bảng 3 sàn trên màn hình đầu):        |   - Chọn sàn: [Exness] [XM] [HFM]    |
|    H1: Hoàn Phí Giao Dịch Forex Tự Động       |   - Khối lượng XAU/tháng: [50 lot]   |
|        Cho Trader Việt — Spread Gốc 100%      |     (nút chọn nhanh: 10 | 50 | 200)  |
|    Sub: Đối chiếu minh bạch Exness, XM, HFM.  |   - Hoàn ước tính:                   |
|         Hoàn tự động mỗi ngày, 0% Markup.     |     +$292.50 / tháng (~$3,510/năm)   |
|                                               |   - Mã đối tác: [ CHY2C  | Sao chép ]|
| 2. BẢNG ĐỐI CHIẾU TRỰC DIỆN 3 SÀN CỐT LÕI     |   - Nút xanh: [Mở Tài Khoản XM →]    |
|    (Mật độ cao kiểu bảng giá CafeF, kẻ 1px):  |                                      |
|    -----------------------------------------  | B. HỘP KIỂM TRA & HỖ TRỢ NHANH       |
|    Sàn    | Vàng XAU | Tối đa  | Spread | CTA |   - Đã có tài khoản Exness/XM/HFM?   |
|    Exness | $3.60/lot| $15.30  | Gốc 0% | Xem |     [Hướng dẫn đổi IB không mất tiền]|
|    XM     | $5.85/lot| $15.30  | Gốc 0% | Xem |   - Kiểm tra gắn mã IB 1-1:          |
|    HFM    | $5.85/lot| $11.70  | NoMkp  | Xem |     [Zalo hỗ trợ] [Telegram hỗ trợ]  |
|    -----------------------------------------  |                                      |
|    (Kèm nút copy mã trực tiếp trên từng dòng) | C. BẢNG TRA NHANH KÊNH TRẢ TIỀN      |
|                                               |   - Exness: TK giao dịch (Trưa)      |
| 3. KHỐI "TẠI SAO KHÔNG DÙNG LINK MARKUP?"     |   - XM: Ví My Wallet (8-9h sáng)     |
|    So sánh trực quan Chi phí ròng (Net Cost)  |   - HFM: TK giao dịch (Buổi sáng)    |
|    Link Gốc vs Link Markup giãn spread SP43   |                                      |
|                                               |                                      |
| 4. QUY TRÌNH 3 BƯỚC (2 Tab: Mới vs Cũ)        |                                      |
|    [Tab 1: Chưa có TK] [Tab 2: Đã có TK/IB]   |                                      |
|    01 Đăng ký/Nhập mã → 02 KYC → 03 Nhận tiền |                                      |
|                                               |                                      |
| 5. CHUYÊN MỤC PHÂN TÍCH & HƯỚNG DẪN (Kiểu báo)|                                      |
|    Danh sách bài kèm ngày cập nhật & thẻ sàn  |                                      |
|    (Exness / XM / HFM / Chi phí ròng / DNS)   |                                      |
|                                               |                                      |
| 6. CÂU HỎI THƯỜNG GẶP (FAQ Schema 6-8 câu)    |                                      |
+======================================================================================+
| [FOOTER GỌN - nền #F1F3F6, viền trên 1px #D6D8DB]                                    |
| 3 cột liên kết (3 Sàn | Công cụ | Pháp lý) + Khối Cảnh báo Rủi ro CFD & Công bố IB   |
+======================================================================================+
```

- **Trang chủ Mobile (`390×844`):**
  1. Top Ticker gọn 1 dòng (`XAU/USD` · `USD/VND`).
  2. Header `#004370` (Logo + 3 phím tắt nhanh `Exness · XM · HFM` + Menu).
  3. H1 gọn 2 dòng + **3 Thẻ đối chiếu siêu gọn** (mỗi sàn hiển thị ngay `XAU $/lot`, `Up to`, `Mã ref + Copy`, nút `Chi tiết & Đăng ký` — nhìn thấy cả 3 sàn trong 1,5 lần cuộn).
  4. Máy tính hoàn phí 3 sàn → Quy trình 2 tab Mới/Cũ → Bài phân tích → FAQ → Footer Risk Warning. **(0 popup chắn fold)**.

#### B. Wireframe Trang Chi Tiết Sàn (`/vi/san/exness/`, `/vi/san/xm/`, `/vi/san/hfm/`) — Desktop (`1140px`)

Mục tiêu: Giữ nguyên **100% sức mạnh chuyển đổi** của `backcom.io`, nhưng cắt gọn chiều dài từ `13.100px` xuống còn **`~4.500–5.500px`** (cô đặc, không lặp bảng 3 lần, chuẩn thẩm mỹ tài chính CafeF):

```text
+======================================================================================+
| [TICKER STRIP] + [FLAT NAVY NAVBAR #004370]                                          |
| Breadcrumb: Trang chủ > Sàn Hoàn Phí > [Exness / XM / HFM]  | Cập nhật: 12/12/2026   |
+======================================================================================+
| [CỘT CHÍNH TRÁI - 70% (~780px)]               | [SIDEBAR PHẢI STICKY - 30% (~336px)] |
|                                               |                                      |
| 1. HỒ SƠ SÀN & TÓM TẮT ĐIỀU HÀNH              | +----------------------------------+ |
|    Logo + H1: Backcom [Tên Sàn] 2026          | | HOÀN PHÍ CHÍNH THỨC (NO MARKUP)  | |
|    Tóm tắt 3 dòng: mức hoàn XAU thực nhận,    | | Hoàn Vàng (XAU/USD):             | |
|    mức tối đa, lịch & ví nhận tiền + link     | |   $5.85 / lot   (chữ xanh đậm)   | |
|    nhảy nhanh "Đã có tài khoản? Xem cách đổi" | | Mức tối đa: Lên tới $15.30/lot   | |
|    Bảng thông số 1 dòng kẻ mảnh:              | | Trả tự động: Hằng ngày (sáng)    | |
|    Thành lập | Giấy phép | Nạp min | Đòn bẩy  | | Nhận vào: [TK GD / My Wallet]    | |
|                                               | | -------------------------------- | |
| 2. BẢNG HOÀN PHÍ & PHÂN TÍCH CHI PHÍ RÒNG     | | MÃ GIỚI THIỆU (Copy 1 chạm):     | |
|    - Mức hoàn XAUUSD thực tế + Up to          | | [ CHY2C              | Sao chép ]| |
|    - So sánh các loại tài khoản sàn hỗ trợ    | |                                  | |
|      (Standard vs Pro/Raw/Ultra Low/Zero)     | | [  Mở Tài Khoản Nhận Hoàn Phí → ]| |
|    - Nhấn mạnh cam kết Spread gốc 0% Markup   | | [  Đã Có Tài Khoản? Đổi Mã IB   ]| |
|                                               | |                                  | |
| 3. HƯỚNG DẪN KÍCH HOẠT (2 TAB TƯƠNG TÁC)      | | Disclosure ngắn: Đối tác IB độc  | |
|    [Tab A: Mở tài khoản mới (3 bước)]         | | lập; tiền sàn trả thẳng cho bạn. | |
|    [Tab B: Đã có tài khoản / Chuyển IB]       | +----------------------------------+ |
|    (Bước cụ thể theo cơ chế từng sàn + lưu ý  |                                      |
|    mở tab ẩn danh & kiểm tra mã trước khi nạp)| [MỤC LỤC NHANH - ON THIS PAGE]       |
|                                               |  - Bảng hoàn phí & Chi phí ròng      |
| 4. MÁY TÍNH HOÀN PHÍ RIÊNG CHO SÀN NÀY        |  - Hướng dẫn Mới / Chuyển IB         |
|    Slider 1–500 lot (nút 10 / 50 / 200 lot)   |  - Điều kiện & Lệnh không hoàn       |
|    → Tiền hoàn/tháng & năm theo số liệu thật  |  - Câu hỏi thường gặp (FAQ)          |
|                                               |                                      |
| 5. ĐIỀU KIỆN & CÁC LỆNH KHÔNG ĐƯỢC HOÀN       | [SO SÁNH NHANH 2 SÀN CÒN LẠI]        |
|    2 cột kẻ mảnh: [Cần có] vs [Không hoàn]    |  - Chuyển nhanh sang Exness / HFM... |
|    (Ghi rõ lệnh ≤3p ở XM, Copy Trade Exness,  |                                      |
|    lệnh bonus HFM — tạo uy tín chuyên sâu)    |                                      |
|                                               |                                      |
| 6. FAQ CHUYÊN SÂU (8–10 câu, FAQPage Schema)  |                                      |
|    Accordion sạch viền 1px #EEEEEE            |                                      |
+======================================================================================+
| [FOOTER + RISK WARNING & AFFILIATE DISCLOSURE]                                       |
+======================================================================================+
```

- **Trang chi tiết sàn Mobile (`390×844`):**
  - Đưa ngay **Hộp chuyển đổi gọn (XAU $/lot + Up to + Mã copy 1 chạm + 2 nút Mới/Cũ)** lên ngay dưới H1 để hành động tức thì, kèm **Sticky Bottom Bar mảnh `56px`** ở đáy màn hình hiển thị `[Mã: XXXXX Copy] [Đăng Ký →]` khi người dùng cuộn đọc bảng & hướng dẫn.

---

### 4.4. Điểm cần bạn duyệt & chốt trước khi bước vào viết lại code (`src/`)

1. **Xác nhận link XM (`https://affs.click/RYNi2`):** Link này đi qua domain rút gọn `affs.click`; bạn có muốn giữ nguyên link này hay muốn kiểm tra URL đích trực tiếp của XM để tránh bộ lọc chặn link tại VN?
2. **Kênh hỗ trợ 1-1 cho `rebatelab.org`:** Bạn sẽ gắn **Telegram / Zalo / Email** thật nào vào các hộp kiểm tra tài khoản & hỗ trợ chuyển IB?
3. **Ngôn ngữ ưu tiên khi xây lại:** Trong `astro.config.mjs` hiện đang khai báo 10 locale (`en`, `vi`, `th`, `id`, `es`, `ar`, `pt`, `ja`, `zh`, `ko`). Bạn muốn tập trung làm sắc nét tuyệt đối giao diện CafeF-style cho **tiếng Việt (`/vi/`) trước**, hay đồng bộ cả **tiếng Anh (`/`) + tiếng Việt (`/vi/`)** với đúng 3 sàn Exness, XM, HFM?
4. **Dữ liệu Ticker đầu trang (Giá Vàng XAU/SJC & USD/VND):** Bạn muốn dùng nguồn cập nhật tự động khi build/API công khai nhẹ (client fetch có fallback tĩnh), hay hiển thị dải chỉ số tham chiếu tĩnh + ngày cập nhật bảng hoàn phí để giữ tốc độ tải trang tối đa (<100ms)?
