# Dữ Liệu Truy Xuất Nguồn Gốc - Mật Ong Chú Ưng Hưng Yên

Hệ thống truy xuất nguồn gốc của **Mật Ong Chú Ưng** cho phép khách hàng theo dõi hành trình của từng hũ mật ong, từ vườn cây ăn quả đến quy trình thu hoạch, kiểm định chất lượng phòng thí nghiệm và đóng chai. 

---

## 1. Quy Trình Truy Xuất 5 Bước

Chúng tôi số hóa quy trình sản xuất qua 5 chặng để đảm bảo tính minh bạch tối đa:
1. **Chặng 1: Nguồn gốc Vườn Ong (Origin):** Đàn ong được đặt trực tiếp tại các vườn nhãn lồng liên kết đạt tiêu chuẩn tại Khoái Châu, Hưng Yên. Ghi nhận thông tin hộ dân liên kết và thời kỳ nở hoa.
2. **Chặng 2: Thu Hoạch & Quay Mật (Harvest):** Quay mật bằng máy quay ly tâm inox 304 thực phẩm chuyên dụng. Lọc thô qua 3 lớp lưới lọc siêu mịn để loại bỏ sáp ong thừa mà không làm mất phấn hoa tự nhiên.
3. **Chặng 3: Kiểm Nghiệm Chất Lượng (Lab Testing):** Lấy mẫu ngẫu nhiên từ mỗi lô để gửi đi phân tích các chỉ số hóa lý tại trung tâm kiểm nghiệm uy tín. Chỉ đóng chai khi tất cả thông số đạt chuẩn TCVN.
4. **Chặng 4: Đóng Chai Vô Trùng (Packaging):** Hũ thủy tinh được sấy khử trùng nhiệt độ cao, chiết rót tự động khép kín và dán nhãn niêm phong kèm mã QR Code truy xuất.
5. **Chặng 5: Lưu Thông & Tra Cứu (Distribution):** Khách hàng quét mã QR trên nhãn chai hoặc nhập mã lô hàng trên website để xem chi tiết chứng nhận phân tích.

---

## 2. Cơ Sở Dữ Liệu Lô Hàng (Batch Database)

Dưới đây là thông số thực tế của các lô hàng đang lưu hành trên thị trường:

### Lô hàng: `HY-2024-01`
- **Tên sản phẩm:** Mật Ong Hoa Nhãn Cao Cấp Chú Ưng (Hũ 500ml)
- **Thời gian thu hoạch:** Từ ngày 05/04/2024 đến ngày 15/04/2024.
- **Vị trí vườn nhãn:** Xã Hàm Tử, Huyện Khoái Châu, Tỉnh Hưng Yên (Vườn nhãn liên kết hộ ông Nguyễn Văn Hùng & bà Trần Thị Mai).
- **Thời tiết thu hoạch:** Nắng ráo, nhiệt độ trung bình 28°C - 32°C, độ ẩm thấp (tạo điều kiện cho mật có độ đặc cao tự nhiên).
- **Ngày đóng chai:** 20/04/2024.
- **Số chứng nhận kiểm nghiệm:** `QA-2024-HY01` (Cấp bởi Trung tâm Phân tích Đo lường Chất lượng Khu vực).
- **Thông số kiểm nghiệm phòng Lab:**
  - **Độ ẩm (Water content):** `18.5%` (Tiêu chuẩn Việt Nam TCVN 12605:2019 yêu cầu $\le 20\%$).
  - **Hàm lượng Đường khử (Fructose + Glucose):** `68.2%` (Tiêu chuẩn yêu cầu $\ge 60\%$).
  - **Hàm lượng Đường Sucrose:** `2.1%` (Tiêu chuẩn yêu cầu $\le 5\%$).
  - **Chỉ số HMF (Hydroxymethylfurfural):** `12 mg/kg` (Tiêu chuẩn yêu cầu $\le 40 \text{ mg/kg}$ - Chỉ số HMF thấp chứng tỏ mật cực kỳ tươi mới, không bị đun nóng hoặc lưu trữ quá lâu).
  - **Hoạt độ Men Diastase:** `9.5` đơn vị Schade (Tiêu chuẩn yêu cầu $\ge 8$).
- **Đánh giá chất lượng:** Hạng Thượng Hạng (Premium Quality).

### Lô hàng: `HY-2024-02`
- **Tên sản phẩm:** Mật Ong Hoa Nhãn Tiêu Chuẩn Chú Ưng (Hũ 350ml & Combo Quà tặng)
- **Thời gian thu hoạch:** Từ ngày 20/04/2024 đến ngày 30/04/2024.
- **Vị trí vườn nhãn:** Xã Đông Kết, Huyện Khoái Châu, Tỉnh Hưng Yên (Vườn nhãn hợp tác xã nông nghiệp Đông Kết).
- **Thời tiết thu hoạch:** Nhiều nắng, có gió nhẹ, nhiệt độ trung bình 26°C - 30°C.
- **Ngày đóng chai:** 05/05/2024.
- **Số chứng nhận kiểm nghiệm:** `QA-2024-HY02`.
- **Thông số kiểm nghiệm phòng Lab:**
  - **Độ ẩm (Water content):** `19.1%` (Đạt chuẩn TCVN $\le 20\%$).
  - **Hàm lượng Đường khử (Fructose + Glucose):** `66.5%` (Đạt chuẩn TCVN $\ge 60\%$).
  - **Hàm lượng Đường Sucrose:** `2.4%` (Đạt chuẩn TCVN $\le 5\%$).
  - **Chỉ số HMF:** `14 mg/kg` (Đạt chuẩn TCVN $\le 40 \text{ mg/kg}$).
  - **Hoạt độ Men Diastase:** `8.8` đơn vị Schade (Đạt chuẩn TCVN $\ge 8$).
- **Đánh giá chất lượng:** Hạng A (High Quality).
