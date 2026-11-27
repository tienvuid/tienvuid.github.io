# Design System — Vũ Quang Tiến Portfolio

> Nguồn gốc: sinh bằng skill ui-ux-pro-max (pattern "Portfolio Grid", style "Minimalism & Swiss", palette "Architecture / Interior", dials variance 3 · motion 3 · density 2), sau đó điều chỉnh theo yêu cầu: giữ nền be #EEEAE3, hỗ trợ tiếng Việt, HTML/CSS/JS thuần.

## 1. Định hướng — "Quiet luxury / Editorial"
- Tối giản kiểu tạp chí kiến trúc: nhiều khoảng trắng, lưới rõ ràng, đường kẻ mảnh 1px, góc vuông (gợi bản vẽ kỹ thuật).
- Ảnh là nhân vật chính; chữ và màu lùi lại phía sau.
- Tiêu đề serif thanh lịch + thân chữ sans gọn gàng.
- Không dùng emoji làm icon, không bóng đổ nặng, không gradient sặc sỡ.

## 2. Màu sắc (đã kiểm tra tương phản WCAG trên nền #EEEAE3)
| Token | Hex | Dùng cho | Tương phản |
|---|---|---|---|
| `--bg` | `#EEEAE3` | Nền chính (giữ nguyên) | — |
| `--surface` | `#E4DED4` | Khối phụ, ô ảnh chờ, hover | — |
| `--ink` | `#24160F` | Chữ chính | 14.6 : 1 |
| `--brown` | `#3A2217` | Khối tối (Liên hệ, mục "Hiện tại"), nút | 12.3 : 1 |
| `--muted` | `#6B5B50` | Chữ phụ, nhãn | 5.4 : 1 |
| `--accent` | `#7A5C42` | Điểm nhấn đồng (số thứ tự, đường timeline, link) | 5.1 : 1 |
| `--accent-on-dark` | `#C9B79C` | Điểm nhấn trên nền nâu | 7.6 : 1 |
| `--line` | `rgba(36,22,15,.16)` | Đường kẻ mảnh | — |

## 3. Chữ (đều hỗ trợ đầy đủ dấu tiếng Việt)
- **Tiêu đề:** Cormorant Garamond — 500, 500 italic (thay cho Cinzel mà skill gợi ý vì Cinzel không có dấu tiếng Việt).
- **Nội dung:** Be Vietnam Pro — 300, 400, 500.
- **Con số** (năm, thống kê, "945", "3ds"): dùng Be Vietnam Pro 300, số thẳng hàng. Số của Cormorant bị cách điệu lên xuống, trông không trang trọng (class `.num` cho số nằm trong tiêu đề).
- Chỉ tải đúng các weight cần dùng, `display=swap`, `preconnect`.

| Cấp | Font | Cỡ (fluid) | Line-height | Letter-spacing |
|---|---|---|---|---|
| Display (tên) | Cormorant 500 | clamp(3rem, 9vw, 8.5rem) | 0.95 | -0.02em |
| H2 (tiêu đề mục) | Cormorant 500 | clamp(2.25rem, 5vw, 4.5rem) | 1.02 | -0.015em |
| H3 (công ty, dự án) | Cormorant 500 | clamp(1.4rem, 2.2vw, 2rem) | 1.15 | -0.01em |
| Lead (đoạn mở) | Be Vietnam Pro 300 | clamp(1.05rem, 1.4vw, 1.25rem) | 1.6 | 0 |
| Body | Be Vietnam Pro 400 | 16px | 1.65 | 0 |
| Eyebrow (nhãn) | Be Vietnam Pro 500 | 12px, IN HOA | 1.4 | 0.18em |

## 4. Khoảng cách & lưới
- Thang 8pt: 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Khoảng cách giữa các mục: `clamp(96px, 12vw, 176px)` — rộng rãi.
- Container tối đa 1320px, lề `clamp(20px, 5vw, 64px)`.
- Lưới 12 cột trên desktop, 1 cột trên điện thoại.
- Góc bo: 0 (ảnh, khối) — chỉ nút chuyển ngôn ngữ bo tròn.

## 5. Thành phần chính
- **Thanh điều hướng:** dính trên cùng, nền be mờ + blur, đường kẻ 1px. Điện thoại: nút "Menu" mở lớp phủ toàn màn hình (hiện tại các link bị ẩn trên mobile — sẽ sửa).
- **Nhãn mục:** `01 — Giới thiệu` (số đồng + chữ in hoa giãn rộng).
- **Nút:** hình chữ nhật, viền 1px; chính = nền nâu chữ be; phụ = viền nâu. Cao tối thiểu 44px. Mũi tên bằng SVG.
- **Timeline Kinh nghiệm:** đường dọc mảnh màu đồng bên trái, chấm tròn ở mỗi công ty; vị trí hiện tại có chấm đặc + nhãn "Hiện tại". Mỗi mục: năm · tên công ty (serif) · chức danh · danh sách việc.
- **Lưới Dự án:** lưới bất đối xứng (1 ảnh lớn 7 cột + 1 ảnh dọc 5 cột, lặp đảo chiều), tỉ lệ 4:5 và 3:2. Dưới ảnh: tên dự án + loại hình · năm. Ô chờ ảnh màu `--surface` có ghi chú "Thay ảnh tại images/projects/...". Lưới ảnh đơn giản — không có bộ lọc, không lightbox (đã chốt với chủ trang).
- **Kỹ năng:** danh sách dòng kẻ, tên phần mềm cỡ serif lớn.
- **Liên hệ:** khối nâu toàn chiều rộng, tiêu đề serif lớn, các link dạng dòng có mũi tên.

## 6. Chuyển động (nhẹ nhàng, không dùng thư viện)
- Hiện dần khi cuộn: opacity 0→1, dịch lên 12px, 700ms, `cubic-bezier(.2,.7,.2,1)`, so le 80ms. Dùng IntersectionObserver.
- Ảnh dự án: lộ ra bằng clip-path từ dưới lên; hover phóng nhẹ 1.03 trong 800ms.
- Hover link/nút: 200–250ms.
- Tôn trọng `prefers-reduced-motion`: tắt toàn bộ chuyển động. Không có JS → nội dung vẫn hiện đầy đủ.

## 7. Hiệu năng
- 1 file HTML + 1 CSS + 1 JS, không framework (mục tiêu < 60KB chưa tính ảnh).
- Ảnh: WebP, `loading="lazy"`, `decoding="async"`, khai báo `width`/`height` để không giật layout; khuyến nghị cạnh dài 1600px, < 300KB/ảnh.
- Chỉ 2 font, 5 weight.

## 8. Tránh
- Emoji làm icon · chữ xám nhạt trên nền be (< 4.5:1) · hiệu ứng parallax nặng · ảnh chất lượng thấp · bố cục chật chội.

## 9. Checklist trước khi giao
- [ ] Tương phản chữ ≥ 4.5:1
- [ ] Vùng bấm ≥ 44×44px
- [ ] Focus bàn phím hiển thị rõ
- [ ] prefers-reduced-motion
- [ ] Kiểm tra ở 375 / 768 / 1024 / 1440px, không cuộn ngang
- [ ] Alt text cho mọi ảnh dự án
