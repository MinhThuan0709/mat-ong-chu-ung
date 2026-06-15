# Kiểm Kê Và Phân Bổ Hình Ảnh

Tài liệu này là hợp đồng coverage cho Gemini Code. Không được chỉ chọn một số ảnh dễ dùng rồi bỏ phần còn lại.

## Kết Quả Kiểm Kê

- `assets/images/` hiện có `58` file.
- Sau khi so sánh SHA-256, có `43` nội dung hình ảnh độc nhất.
- Trong `43` nội dung độc nhất có:
  - `37` ảnh nội dung mang tên `z*.jpg`
  - `3` ảnh minh họa AI
  - `2` icon PWA
  - `1` ảnh chụp giao diện `screen.png`
- Infographic `z7939128479073_e81af4d55ffaf9059d18827736ecc5c5.jpg` đã được đưa vào `assets/images/`.
- Website hiện chỉ tham chiếu `18` hình độc nhất:
  - `16` ảnh `z*.jpg`
  - `2` ảnh AI
- Có `22` media nội dung độc nhất chưa được sử dụng:
  - `20` ảnh thực tế/nội dung trong `assets/images/`
  - `ai_beekeeper.png`
  - infographic hướng dẫn sử dụng ở thư mục gốc

## Mục Tiêu Coverage

- `40/40` media nội dung độc nhất phải có đường hiển thị trên website:
  - `37` ảnh `z*.jpg`
  - `3` ảnh AI
- `2` icon PWA được dùng trong `manifest.json`, không đưa vào gallery.
- `screen.png` là tài liệu tham khảo giao diện, không đưa lên website khách hàng.
- `15` bản sao trùng byte không cần render lặp lại.

## Phân Bổ 22 Media Chưa Dùng

| File | Nội dung nhìn thấy | Vị trí phải dùng |
| --- | --- | --- |
| `assets/images/ai_beekeeper.png` | Minh họa vườn ong | Story hero; ghi rõ là hình minh họa |
| `assets/images/z7939128479073_e81af4d55ffaf9059d18827736ecc5c5.jpg` | Infographic gợi ý sử dụng mật ong | Section "Gợi ý sử dụng" |
| `assets/images/z7934925855866_25a21e39c84f2031a37b9b676f598385.jpg` | Thao tác cắt cầu ong | Timeline bước "Thu hoạch mật" |
| `assets/images/z7934925863613_3aed77ccbd753bf06a1a26852bf9d0ac.jpg` | Cận cảnh cầu mật | Section "Dấu hiệu mật chín" |
| `assets/images/z7934925863648_0e498de68546dde0b9497545d501eb25.jpg` | Cầu mật thực tế | Filmstrip "Nhật ký mùa mật" |
| `assets/images/z7934925894500_6e076aad627847913ef7d341cd6143e3.jpg` | Các tầng cầu mật | Gallery nhóm "Cầu mật" |
| `assets/images/z7934925894535_da087fe772e8008f83707d54a7a73b6b.jpg` | Nhiều cầu mật sau thu hoạch | Gallery nhóm "Thu hoạch" |
| `assets/images/z7934925894598_203b034dbd98ab2e96f8dc7cfee1186c.jpg` | Cầu mật dựng dọc | Filmstrip "Nhật ký mùa mật" |
| `assets/images/z7934925896987_982d33394f9c903e4f9e28fa7a130fd5.jpg` | Cầu mật xếp lớp | Gallery nhóm "Cầu mật" |
| `assets/images/z7934925905945_2166953c6d5753b0338064893c55adde.jpg` | Cận cảnh bề mặt cầu mật | Section giải thích đặc điểm tự nhiên |
| `assets/images/z7934925905971_47b9c49ceebb23a8d199795d7de908ce.jpg` | Cận cảnh mật vít nắp | Section "Dấu hiệu mật chín" |
| `assets/images/z7934929440485_76e91373594de70c3f753f08b91b9a31.jpg` | Hũ mật trên cân | Product proof strip |
| `assets/images/z7934929452309_661d016f7326323944e4e7c6092414b4.jpg` | Thao tác cắt cầu ong | Timeline bước "Thu hoạch mật" |
| `assets/images/z7934929481914_21f6125cd8d066d4df2db4cfb58cf8b8.jpg` | Cận cảnh cầu ong | Section "Đặc điểm tự nhiên" |
| `assets/images/z7934929481933_b6fa7ce95b1aab1fd6687831a4b4b7f6.jpg` | Các cầu mật xếp chồng | Gallery nhóm "Cầu mật" |
| `assets/images/z7934929492840_05a12838a996d620c218795ef481156a.jpg` | Người làm ong xử lý cầu mật | Story/process documentary |
| `assets/images/z7934929513784_8c45d4e557a46fd27114be1c1c56850a.jpg` | Người làm ong chuẩn bị cầu mật | Timeline bước "Lọc tự nhiên" |
| `assets/images/z7934929513797_b7c8e5a84cc7215d747ef8c54db7d37d.jpg` | Thao tác xử lý cầu mật | Timeline bước "Thu hoạch mật" |
| `assets/images/z7934929517914_cfe9cad34344d2e809ed8064d763fbee.jpg` | Cầu ong trong khay/thùng | Gallery nhóm "Tại nguồn" |
| `assets/images/z7934929517957_ed39e35611563a868d4a6b2cfa159e5d.jpg` | Toàn cảnh một cầu ong | Section "Dấu hiệu mật chín" |
| `assets/images/z7934929532559_9fda3452c3c401fc93d4ca1087900aff.jpg` | Cận cảnh cấu trúc tổ ong | Section kiến thức về mật ong |
| `assets/images/z7934929532582_d098f54c565e6c6c0731246bf3a5023c.jpg` | Miếng sáp ong có mật trên tay | CTA/story ending và gallery |

## Phân Bổ 18 Media Đang Dùng

Các ảnh đang được tham chiếu vẫn phải được đưa vào media manifest và gán vai trò rõ ràng:

- `ai_hero.png`: hero minh họa; không ghi là ảnh thực tế.
- `ai_premium_gift.png`: combo quà tặng minh họa.
- `z7934911151732_4596fb2e7ccbda272ca95195555cbe18.jpg`: hình trình bày sản phẩm; xác minh nguồn trước khi ghi "thực tế".
- Ba ảnh hũ mật trên cân: product proof và đặc điểm kết tinh/màu sắc.
- Ảnh máy quay/ly tâm: timeline thu hoạch.
- Các ảnh cầu mật còn lại: "Dấu hiệu mật chín", process filmstrip và full gallery.

## Cấu Trúc Hiển Thị Đề Xuất

### Trang Chủ

- Hero: 1 media chính và 2 ảnh phụ.
- Product proof strip: 3 ảnh hũ mật thực tế.
- Story strip: ảnh người làm ong và hình minh họa vườn ong.
- Process timeline: cắt cầu, xử lý cầu, quay mật, thành phẩm.
- Natural proof: 4-6 ảnh cận cảnh cầu mật.
- Usage guide: infographic gợi ý sử dụng.

### Gallery

- Hiển thị toàn bộ `37` ảnh `z*.jpg` độc nhất.
- Filter theo:
  - `Thành phẩm`
  - `Cầu mật`
  - `Thu hoạch`
  - `Tại nguồn`
  - `Kiến thức`
- Mỗi ảnh có `alt`, tiêu đề và mô tả ngắn.
- Lightbox next/prev chỉ đi trong filter hiện hành.

### Quy Tắc Trải Nghiệm

- Không tải đồng thời 36 ảnh ở độ phân giải gốc phía trên fold.
- Dùng thumbnail/lazy loading cho gallery.
- Chỉ preload hero.
- Ảnh dọc và ngang phải giữ đúng tỉ lệ; không crop mất chủ thể.
- Ảnh gần giống nhau vẫn được dùng trong gallery hoặc filmstrip, nhưng không đặt cạnh nhau ở homepage.
- Không gắn nhãn "hình ảnh thực tế" cho ảnh AI hoặc ảnh dựng sản phẩm chưa xác minh.

## Tiêu Chí Nghiệm Thu

- Có script kiểm tra tất cả canonical media trong manifest đều được render ít nhất một lần.
- Coverage media nội dung đạt `40/40`.
- Không có file canonical nào ở trạng thái `orphan`.
- Không render 15 file duplicate như các nội dung độc lập.
- Infographic đã có trong `assets/images/` và phải xuất hiện trong section hướng dẫn sử dụng.
- `screen.png` được giữ làm tài liệu tham khảo, không xuất hiện ở trang khách hàng.
