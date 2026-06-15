# Hướng Dẫn Phát Triển & Đồng Nhất Thiết Kế - Mật Ong Chú Ưng

Tài liệu này đóng vai trò là nguồn chân lý duy nhất (Single Source of Truth) để hướng dẫn thiết kế và lập trình cho toàn bộ dự án **Mật Ong Chú Ưng Hưng Yên**. Mọi thay đổi về giao diện, mã nguồn hoặc nội dung đều phải tuân thủ nghiêm ngặt các quy tắc dưới đây nhằm đảm bảo tính đồng nhất tuyệt đối.

---

## 1. Cấu Trúc Thư Mục Dự Án (Project Folder Structure)

Dự án được quy hoạch khoa học để dễ bảo trì và mở rộng:
- **Thư mục Gốc:** Chứa các tài liệu hướng dẫn (`skill.md`, `STORY.md`, `TRACEABILITY.md`, `COMPLIANCE.md`) và trang chính `index.html`.
- **Thư mục `css/`:** Chứa file `styles.css` (lưu trữ các tùy biến CSS, hiệu ứng bóng honey-shadow, pattern nền, và keyframe animation).
- **Thư mục `js/`:** Chứa file `app.js` (lưu trữ logic tương tác của ứng dụng đơn trang SPA, cơ sở dữ liệu các lô hàng và mô phỏng giỏ hàng).
- **Thư mục `assets/images/`:** Chứa tất cả các file hình ảnh tĩnh dạng `.jpg` và `.png`.
- **Thư mục `assets/videos/`:** Chứa tất cả các file video tư liệu dạng `.mp4`.

---

## 2. Hệ Thống Thiết Kế Sáng / Tối (Light / Dark Theme System)

Hệ màu lấy cảm hứng từ thiên nhiên vùng nhãn lồng Hưng Yên và vòng đời của giọt mật ong:

### Giao Diện Sáng (Light Theme)
- **Nền & Bề mặt (Neutral Warm):**
  - Nền chính (Background/Surface): `#fcf9f3` (Porcelain - Trắng sứ ấm, tránh cảm giác lạnh của màu trắng tinh).
  - Nền phụ (Surface Container Low): `#f6f3ed`
  - Nền khối (Surface Container): `#f0eee8`
  - Chữ chính (On-Surface): `#1c1c18` (Charcoal-Brown - Nâu than đậm, mang lại cảm giác dễ chịu hơn màu đen thuần).
  - Chữ phụ (On-Surface Variant): `#514533`

### Giao Diện Tối (Dark Theme)
- Để giữ tính ấm áp hữu cơ, giao diện tối không sử dụng màu đen tuyệt đối (#000). Luôn sử dụng tone màu nâu than sẫm hoặc vàng đất sậm:
  - Nền chính (Background/Surface): `#1c1c18` (Charcoal-Brown sẫm).
  - Nền phụ/Nền khối: `#2c2a24` hoặc `#31312d`.
  - Chữ chính: `#fcf9f3` (Trắng sứ ấm).
  - Chữ phụ: `#ebe8e2`.
- **Màu Nhấn (Accent Colors - Áp dụng chung):**
  - Màu chủ đạo (Primary): `#7f5700` (Honey Gold - Vàng mật ong đậm). Được dùng cho tiêu đề chính, các hành động quan trọng (CTA) và trạng thái active.
  - Màu thứ cấp (Secondary): `#9a4600` (Amber - Hổ phách). Được dùng cho nút phụ, viền hover và các điểm nhấn tương phản.
  - Màu bổ trợ (Tertiary): `#496639` (Leaf Green - Xanh lá nhạt). Sử dụng cho các chứng nhận hữu cơ, chỉ số chất lượng đạt tiêu chuẩn và nhãn "Sẵn hàng".

---

## 3. Kiểu Chữ (Typography)
- **Tiêu đề (Headlines & Displays):** Sử dụng phông chữ **Plus Jakarta Sans** (Sans-serif tròn trịa như giọt mật ngọt ngào).
  - *Display Large (Banner):* 48px, Bold (700), Line height: 56px, Letter spacing: -0.02em.
  - *Headline Large (Tiêu đề mục):* 32px (Desktop) / 28px (Mobile), Bold (700).
  - *Title Medium (Tiêu đề thẻ):* 20px, Semibold (600), Line height: 28px.
- **Văn bản & Nhãn (Body & Labels):**
  - *Body Large/Medium:* **Plus Jakarta Sans**, 18px / 16px, Regular (400), Line height: 28px / 24px.
  - *Label Small (Thông số kỹ thuật/Nhãn phụ):* **Work Sans**, 12px, Medium (500), Line height: 16px, Letter spacing: 0.05em. Phông chữ Work Sans có chân số rõ ràng, phù hợp cho bảng số liệu chất lượng và nhãn phụ.

---

## 4. Hoạt Ảnh & Tương Tác Nâng Cao (Advanced Animations & Interactions)

1. **Quét Laser QR (QR Scan laser):**
   - Sử dụng animation `@keyframes laser-scan` định nghĩa trong `css/styles.css` để chạy thanh quét màu đỏ lên xuống liên tục trong khung ngắm camera, mô phỏng quá trình quét cảm biến thực tế.
2. **Giỏ Hàng Drawer trượt (Cart Drawer):**
   - Sử dụng class `cart-drawer-transition` kết hợp với thuộc tính `translate-x-full` của Tailwind để ẩn giỏ hàng sang bên phải và trượt ra êm ái khi được kích hoạt.
3. **Bản đồ tương tác SVG (Interactive SVG Map):**
   - Các điểm ghim (pin) trên bản đồ phải có hiệu ứng vòng tròn đồng tâm lan tỏa (`animate-ping`) ở mức opacity thấp (15% - 25%).
   - Khi hover lên điểm ghim, phóng to nhẹ (`scale-125`) và thay đổi màu từ Honey Gold sang Amber.

---

## 5. Tiêu Chuẩn Lập Trình & In Ấn (Coding & Printing Standards)

- **In ấn Phiếu kiểm định (Print Report Styles):**
  - Tích hợp các thuộc tính `@media print` trong `css/styles.css` để ẩn toàn bộ thanh điều hướng, các nút bấm thao tác và footer khi khách hàng ra lệnh in.
  - Chỉ giữ lại khung chứng chỉ `#lightbox-certificate-visual` dạng khổ giấy chuẩn để xuất ra máy in vật lý hoặc lưu tệp PDF đẹp mắt.
- **Thanh toán VietQR động:**
  - Tích hợp dịch vụ VietQR để tạo mã thanh toán chuyển khoản ngân hàng chứa sẵn số tiền và nội dung tự động dựa trên giỏ hàng cụ thể của người dùng.
- **Tích hợp Tài nguyên có sẵn:**
  - Khai báo các đường dẫn hình ảnh hướng về thư mục `./assets/images/` (ví dụ: `./assets/images/z7934925853295_599d12fd680daf5db0946e17c28079e3.jpg`).
  - Khai báo các đường dẫn video hướng về thư mục `./assets/videos/` (ví dụ: `./assets/videos/7934933813574.mp4`).
