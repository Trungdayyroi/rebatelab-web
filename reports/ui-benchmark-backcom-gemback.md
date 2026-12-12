# UI/UX Benchmark: `backcom.io` & `gemback.io` (High-Tech Fintech Rebate)

> **Ngày khảo sát**: `2026-12-02`  
> **Công cụ**: Playwright Chromium (Desktop `1440×900` + Mobile `390×844`), trích xuất trực tiếp Computed Styles, CSS Custom Properties và ảnh chụp màn hình lưu tại `reports/evidence/ui-benchmark/`.

---

## 1. Trạng thái truy cập thực tế

| Website | URL | HTTP Status | Kết quả thu thập | Bằng chứng |
|---|---|---|---|---|
| **Backcom.io** | `https://backcom.io/en` | `200` | Thành công (Desktop, Mid-page, Mobile, Full-page + CSS/DOM extract) | `backcom_desktop.png`, `backcom_desktop_mid.png`, `backcom_mobile.png`, `ui_benchmark_extract.json` |
| **Gemback.io** | `https://gemback.io` | `n/a` | **Không truy cập được (`net::ERR_NAME_NOT_RESOLVED`)** — tên miền không phân giải DNS (tên miền đã dừng/đổi đuôi). Không tự suy đoán giao diện. | `ui_benchmark_extract.json` |

---

## 2. Phân tích UI/UX đắt giá từ `backcom.io`

### A. Bảng màu & Độ tương phản (trích từ `:root` CSS Variables thực tế)
- **Nền đen sâu có ánh xanh nhẹ (không đen thuần `#000` gây gắt)**:
  - Canvas: `#090a08` (`--color-page`) | Well sâu: `#050604`
  - Bề mặt phân tầng (Surface 1/2/3): `#111310` → `#181a16` → `#1d1f1b`
  - Viền mảnh (Hairline): `#23261f` / `#30342c`
- **Điểm nhấn Xanh lá Neon & Emerald**:
  - Primary Accent / CTA: `#8dff08` chuyển dải sang `#08ffb5` (`--color-nav`), trạng thái mở/live `#3ee08a`.
  - **Chữ tối trên nút sáng (`#0a0c06` trên nền xanh lá neon)**: Giúp nút CTA nổi bật tuyệt đối và đạt tương phản cao chuẩn WCAG AA.
- **Chữ phân cấp rõ**: Primary `#f4f6f0` → Secondary `#e3e6dd` → Muted `#a3a89c`.

### B. Typography & Số liệu
- Font chính: `Be Vietnam Pro` (Heading `48px` đậm, khoảng cách dòng chặt) kết hợp `JetBrains Mono` cho số liệu tiền tệ (`$250`, `$3,000`), tỷ lệ `%`, và badge.

### C. Cấu trúc Hero 2 cột phá vỡ cảm giác "nhiều chữ"
- **Header dạng Floating Pill**: Thanh điều hướng bo tròn nổi (`rounded-2xl`, `backdrop-blur`), tách nhẹ khỏi mép trên, tạo cảm giác app fintech hiện đại ngay giây đầu.
- **Cột trái**: Pill chứng thực xã hội phía trên + `H1` lớn tô sáng từ khóa chính (`Rebates`) bằng màu xanh lá + mô tả ngắn 2 dòng + cặp nút CTA (1 nút gradient xanh lá sáng + 1 nút kính tối) + dải 3 chỉ số nổi bật ngay above-the-fold.
- **Cột phải (Điểm đắt giá nhất)**: Khối **Visual Hub & Interactive Slider** — đặt các chip sàn ở phía trên nối bằng **đường mạch SVG phát sáng** đổ về nút trung tâm thương hiệu → ngay dưới là **thanh trượt Range Slider xanh lá** kéo khối lượng giao dịch và cập nhật tức thì con số tiền hoàn lại cỡ lớn (`$250/month` · `$3,000/year`).

### D. Cách trình bày Sàn, Icon & Hiệu ứng không làm nặng trang
- **0 `<canvas>`, 0 `<video>`, 0 Lottie, 0 GSAP**: Toàn bộ sự sinh động đến từ **159 icon/đồ họa SVG** + `backdrop-blur` (glassmorphism) + **1 Range Slider** + **Marquee** + hiệu ứng CSS/transform nhẹ.
- **Nhịp trang trực quan**: Xen kẽ liên tục giữa tương tác và minh họa — `Hero 2 cột` → `Choose Your Broker (Master-Detail Card + Tab New vs Existing)` → `With vs Without Rebates (So sánh chi phí trực quan)` → `3 Steps To Rebates` → `Bento Grid 4 ô ưu điểm`.
- **Điểm cần tránh khi áp dụng cho RebateLab**: `backcom.io` bật popup Disclaimer + thanh Cookie + thanh Risk Warning cố định cùng lúc che mất phần dưới màn hình trên lần đầu vào (ảnh hưởng UX & CLS). RebateLab sẽ giữ giao diện sạch, không dùng popup chặn màn hình, đặt Risk Warning gọn trong Footer và khối E-E-A-T.
