# Gemini Code Plan

## Mục tiêu
- Sửa các lỗi runtime/PWA đang cản trở trải nghiệm thật.
- Chuyển phần media sang kiến trúc data-driven để tận dụng toàn bộ ảnh/video hiện có.
- Nâng landing page từ bản demo tĩnh thành showcase hoàn chỉnh, dễ mở rộng, dễ QA.
- Dùng `CONTENT_BRIEF.md` làm nguồn nội dung ưu tiên cho câu chuyện thương hiệu, thông tin sản phẩm, cam kết, quy trình và liên hệ.
- Dùng `MEDIA_INVENTORY.md` làm hợp đồng coverage bắt buộc cho toàn bộ hình ảnh.

## Nguồn Nội Dung Mới
- Đọc toàn bộ `CONTENT_BRIEF.md` trước khi sửa nội dung website.
- Thay thông điệp thương hiệu chính bằng:
  - `Mật Ong Hoa Nhãn Hưng Yên`
  - `Từ Vườn Ong Chú Ưng - 32 Năm Gìn Giữ Nghề Nuôi Ong`
  - `32 năm gìn giữ vị ngọt từ thiên nhiên.`
- Bổ sung đầy đủ các khối:
  - thông tin sản phẩm
  - thông tin vườn ong
  - câu chuyện từ năm 1993
  - hành trình 7 bước
  - cam kết sản phẩm
  - giải thích hiện tượng kết tinh
  - hình ảnh thực tế
  - thông tin liên hệ
  - lời cảm ơn khách hàng
- Không giữ đồng thời các nội dung cũ đang mâu thuẫn như `ba thế hệ`, `hơn 100 đàn`, `120 đàn`, `180 đàn`, `220 đàn`, `35 năm` hoặc `42 năm` nếu chưa có giải thích và xác nhận.
- Trước khi xuất bản, xử lý danh sách cần xác minh ở cuối `CONTENT_BRIEF.md`, đặc biệt:
  - năm 1993 đến năm 2026 là 33 năm theo chênh lệch năm dương lịch
  - quy mô chuẩn mới là hơn 60 đàn ong
  - thông tin liên hệ hiện vẫn là dữ liệu chờ cung cấp

## Audit nhanh
- `assets/images/` có `58` file nhưng chỉ có `43` nội dung độc nhất do có `15` bản sao trùng byte.
- Infographic hướng dẫn sử dụng đã được đưa từ thư mục gốc vào `assets/images/`.
- Media nội dung hợp lệ cần phân bổ: `40`.
- Media nội dung đang dùng: `18/40`.
- Media nội dung chưa dùng: `22/40`.
- Video đang dùng: `7/10`
- Video chưa dùng: `3`
- Runtime browser đã xác nhận:
  - Trang render đúng tiếng Việt trong browser.
  - Có warning dùng `cdn.tailwindcss.com` ở production.
  - Gallery đang có lỗi lọc `Video Clips` nhưng slideshow vẫn đi qua ảnh ẩn.

## Ưu tiên sửa trước
### 1. Ổn định nền tảng
- Bỏ phụ thuộc production vào CDN:
  - Tailwind CDN
  - AOS CDN
  - Chart.js CDN
  - VanillaTilt CDN
  - Google Fonts remote nếu muốn PWA/offline thực sự
- Nâng `sw.js` để cache đủ:
  - `manifest.json`
  - icon
  - CSS/JS local
  - ảnh/video thumbnail hoặc poster quan trọng
  - fallback offline rõ ràng
- Sửa manifest icon:
  - tạo icon vuông thật `192x192` và `512x512`
  - không dùng ảnh sản phẩm chữ nhật làm maskable icon

### 2. Sửa bug gallery
- Tách `galleryMediaList` thành danh sách theo filter hiện hành hoặc suy ra từ item đang visible.
- `navigateSlideshow()` chỉ duyệt trong tập item đang hiển thị.
- Bỏ modal video cũ nếu không còn dùng, giữ một media lightbox duy nhất.

## Kiến trúc media đề xuất
### 1. Tạo manifest media
- Thêm file kiểu `assets/media/media-manifest.json`
- Mỗi item nên có:
  - `id`
  - `type`: `image` | `video`
  - `src`
  - `poster`
  - `title`
  - `description`
  - `tags`
  - `section`
  - `featured`
  - `order`

### 2. Render media bằng JS
- Không hardcode toàn bộ gallery trong HTML.
- `js/app.js` đọc manifest và render:
  - hero picks
  - story strip
  - compliance/process timeline
  - full gallery
  - product/supporting visuals

### 3. Chia asset theo nhóm hiển thị
- `hero`: 1 video hoặc 1 ảnh mạnh nhất + 2 ảnh phụ
- `story`: chân dung người nuôi ong, vườn ong, đàn ong
- `process`: quay ly tâm, cắt nắp sáp, đóng gói, cân, kiểm tra đàn ong
- `gallery`: toàn bộ asset còn lại
- `product`: ảnh packshot, combo quà, cận cảnh mật, texture tổ ong
- `traceability/compliance`: ảnh quy trình, ảnh lab-like, ảnh đóng chai sạch

## Cách tận dụng toàn bộ ảnh/video
### 1. Không nhồi tất cả vào một masonry grid
- Dùng toàn bộ asset nhưng phân vai rõ:
  - phần nổi bật ở hero/story/process
  - phần còn lại vào thư viện đầy đủ
  - phần lặp chủ đề thành carousel hoặc filmstrip

### 2. Tạo các lớp ảnh phụ
- `featured`: ảnh/video xuất hiện ở section chính
- `supporting`: ảnh nền, card phụ, strip, hover preview
- `archive`: vẫn xuất hiện trong gallery/lightbox nhưng không chiếm vị trí đầu

### 3. Với video
- Dùng 1 video hero/process nổi bật.
- Các video còn lại render dạng:
  - process clips
  - behind-the-scenes
  - đàn ong / vận hành / đóng gói
- Tạo poster image cho mỗi video để giảm tải ban đầu.

## Phân kỳ thực thi cho Gemini Code
### Phase 1: Reliability
- Refactor asset loading.
- Loại CDN production.
- Fix service worker.
- Fix manifest icons.
- Fix gallery filter/slideshow bug.

### Phase 2: Media System
- Đọc `MEDIA_INVENTORY.md` trước khi tạo manifest.
- Tạo `media-manifest.json`.
- Đưa infographic `z7939128479073_e81af4d55ffaf9059d18827736ecc5c5.jpg` vào section hướng dẫn sử dụng.
- Render gallery từ manifest.
- Render các media strip/hero/process từ manifest.
- Thêm title/alt/description nhất quán.
- Bảo đảm coverage `40/40` media nội dung độc nhất.
- Không render các file duplicate như nội dung riêng.

### Phase 3: Visual Upgrade
- Hero dùng video hoặc split-layout media.
- Hero phải truyền tải tên sản phẩm, nguồn gốc Hưng Yên, kinh nghiệm nuôi ong và CTA xem truy xuất.
- Story section thêm strip ảnh hậu trường.
- Story section dùng câu chuyện bắt đầu từ năm 1993 trong `CONTENT_BRIEF.md`.
- Process section thành timeline 7 bước có clip + ảnh.
- Product cards dùng ảnh packshot + cận cảnh liên quan.
- Bổ sung khối cam kết và giải thích kết tinh để tăng độ tin cậy sản phẩm.
- Footer/contact không được chứa số điện thoại, email hoặc địa chỉ giả.

### Phase 4: Optimization
- Sinh thumbnail/poster.
- Lazy-load ảnh ngoài viewport.
- Chỉ preload media ưu tiên cao.
- Kiểm tra mobile bandwidth và CLS.

### Phase 5: QA
- Desktop + mobile
- Light + dark
- Gallery filter + lightbox next/prev
- PWA install + offline revisit
- Kiểm tra tất cả asset trong manifest đều có đường render

## Checklist giao cho Gemini Code
- [ ] Tạo media manifest và bỏ hardcode gallery item
- [ ] Dùng đủ `40/40` media nội dung canonical theo `MEDIA_INVENTORY.md`
- [ ] Dùng hết video canonical trong `assets/videos/*`
- [ ] Không còn media “mồ côi” không được map vào UI
- [ ] Không render 15 ảnh duplicate như nội dung độc lập
- [ ] Chỉ còn một modal media
- [ ] Filter gallery không làm slideshow nhảy sang item ẩn
- [ ] PWA không phụ thuộc CDN để hoạt động cơ bản
- [ ] Icon manifest hợp lệ
- [ ] Có lazy loading + poster/thumb cho media nặng
- [ ] Nội dung website khớp `CONTENT_BRIEF.md`
- [ ] Không còn số năm hoặc số đàn ong mâu thuẫn
- [ ] Không còn thông tin liên hệ mẫu được trình bày như dữ liệu thật
- [ ] Ảnh AI không được ghi chú là hình ảnh thực tế

## Prompt ngắn có thể đưa thẳng cho Gemini Code
Hãy refactor landing page này thành một media-driven storefront hoàn chỉnh. Đọc toàn bộ `CONTENT_BRIEF.md` và `MEDIA_INVENTORY.md` trước khi sửa code. Dùng content brief làm nguồn nội dung ưu tiên; loại bỏ hoặc làm rõ các thông tin cũ mâu thuẫn về số năm kinh nghiệm, số đàn ong, ba thế hệ và thông tin liên hệ. Tạo `media-manifest.json` và đạt coverage `40/40` media nội dung canonical; không render 15 file duplicate như nội dung độc lập và không đưa `screen.png` lên trang khách hàng. Ưu tiên sửa bug gallery filter/slideshow, bỏ phụ thuộc production CDN và nâng service worker. Phân bổ media vào hero, câu chuyện từ năm 1993, hành trình 7 bước, bằng chứng sản phẩm, kiến thức mật ong, hướng dẫn sử dụng và gallery; tối ưu lazy loading, thumbnail/poster và mobile. Không mô tả ảnh AI là hình ảnh thực tế và không xuất bản dữ liệu liên hệ hoặc chứng nhận chưa được xác minh.
