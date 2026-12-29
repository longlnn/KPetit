# Câu hỏi thường gặp (FAQ) & Khắc phục sự cố

## 1. Nhận diện được màn hình nhưng bấm/nhấn phím trong game không có tác dụng
- **Nguyên nhân**: Game *Petit Planet* đang chạy dưới quyền Administrator còn `KPetit.exe` chạy quyền thường nên Windows UIPI chặn toàn bộ tín hiệu phím/chuột.
- **Cách khắc phục**: Đóng KPetit, nhấp chuột phải vào `KPetit.exe` → **Run as administrator**.

## 2. Báo "Không tìm thấy cửa sổ game" hoặc chụp ra màn hình đen
- Đảm bảo cửa sổ game *Petit Planet* đang mở ở chế độ **Cửa sổ (Windowed)** hoặc **Không viền (Borderless)** và **không thu nhỏ xuống thanh tác vụ**.
- Nếu dùng laptop 2 card đồ họa hoặc nhiều màn hình, hãy đưa cửa sổ game về màn hình chính rồi bấm **Ngắt kết nối → Kết nối lại**.

## 3. Lỗi "Framework load failed" hoặc thiếu thư viện chạy
- Cài đặt hoặc cập nhật **Microsoft Visual C++ Redistributable (x64)** rồi khởi động lại Windows.
- Đảm bảo bạn giải nén trọn bộ file **`KPetit-v*-win-x86_64.zip`** vào một thư mục sạch (ví dụ `D:\Apps\KPetit\`) và thêm thư mục này vào danh sách loại trừ của Windows Defender / phần mềm diệt virus.

## 4. Câu cá HDR bị sai màu hoặc bỏ lỡ bóng cá viền vàng
- Vào **Cài đặt → Hiển thị & Động cơ → Tương thích chụp HDR**, đặt chế độ **Tự động phát hiện** (hoặc **Bắt buộc HDR FP16** nếu dùng nhiều màn hình).
- Điều chỉnh nhẹ thanh **Bù sáng HDR** trong khoảng `85%` – `115%` theo từng bước `5%`.
- Tắt bộ lọc màu bên thứ ba như NVIDIA Game Filter hoặc ReShade vì chúng làm đổi màu pixel sau khi game kết xuất.

## 5. Câu cá tự động dừng vì hết thể lực dù đã có đồ ăn
- Gắn sẵn món ăn hồi thể lực vào ô ăn nhanh phím **`Z`** trong game trước khi bắt đầu.
- Kiểm tra cấu hình phím trong **Cài đặt → Thời gian chạy & Phím tắt** có trùng khớp với phím trong game hay không.

## 6. Có thể chạy auto mà không chiếm chuột không?
- Với các tác vụ **nhận thưởng UI hàng ngày** (Hòm thư, Sự kiện, Dấu chân, Bách khoa), hãy chọn **Chế độ chạy nền** trong **Cài đặt → Thời gian chạy & Phím tắt → Khi game mất tiêu điểm**.
- Với các tác vụ **3D** (câu cá bờ biển, tìm đường 3D, chặt cây), game Unity yêu cầu cửa sổ foreground để nhận tín hiệu xoay camera. Để hoàn toàn không ảnh hưởng chuột chính của bạn, hãy chạy game + KPetit bên trong một desktop ảo tách biệt con trỏ (như DesktopTwin) hoặc máy ảo hỗ trợ GPU.

## 7. Antivirus hoặc Smart App Control cảnh báo `KPetit.exe` / `python.exe`
- KPetit là phần mềm mã nguồn mở `AGPL-3.0-only`, toàn bộ bản phát hành được build tự động trên GitHub Actions từ mã nguồn công khai tại `longlnn/KPetit`.
- Vì file nhị phân chưa mua chứng chỉ ký số thương mại và có thư viện mô phỏng phím/chuột, một số phần mềm diệt virus có thể báo nhầm. Hãy tải trực tiếp từ trang Releases của dự án và thêm thư mục cài đặt vào danh sách loại trừ.
