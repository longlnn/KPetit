# Cài đặt & Bắt đầu nhanh

Hướng dẫn từng bước để cài đặt **KPetit** và chạy tác vụ tự động đầu tiên trên Windows 10/11 (64-bit).

## 1. Yêu cầu hệ thống

- **Hệ điều hành**: Windows 10 hoặc Windows 11 (x64).
- **Visual C++ Runtime**: Microsoft Visual C++ Redistributable (x64) bản mới nhất (nếu thiếu, KPetit sẽ tự báo và mở hướng dẫn cài).
- **WebView2 Runtime**: Có sẵn trên Windows 11 và hầu hết máy Windows 10 (nếu thiếu, ứng dụng sẽ tự nhắc cài).
- **Game *Petit Planet***: Đang chạy ở chế độ cửa sổ (`Windowed`) hoặc không viền (`Borderless`) và **không thu nhỏ xuống thanh tác vụ**.

## 2. Tải xuống và cài đặt

1. Tải bản phát hành mới nhất tại trang Releases của kho lưu trữ `longlnn/KPetit`:
   - **Bản di động (khuyên dùng)**: `KPetit-v*-win-x86_64.zip` — giải nén toàn bộ vào một thư mục riêng như `D:\Apps\KPetit\` (không giải nén trực tiếp vào ổ `C:\`, `Program Files` hoặc thư mục tạm).
   - **Bản cài đặt**: `KPetit-v*-win-x86_64-setup.exe` — chạy trình cài đặt tự động.
2. Thêm thư mục `KPetit` vào danh sách loại trừ (Exclusion) của phần mềm diệt virus / Windows Defender nếu phần mềm báo nhầm thư viện mô phỏng phím chuột hoặc Python nhúng.

## 3. Khởi chạy và thiết lập lần đầu

1. Chạy `KPetit.exe`. Nếu game *Petit Planet* đang mở với quyền **Administrator**, bạn cũng phải nhấp chuột phải vào `KPetit.exe` → **Run as administrator**, nếu không Windows sẽ chặn toàn bộ thao tác click và phím giả lập.
2. Chuyển ngôn ngữ giao diện sang Tiếng Việt tại **Cài đặt → Giao diện → Ngôn ngữ → Tiếng Việt**.
3. Giao diện mặc định của KPetit đã bật sẵn bảng màu **Petit Planet** (nền kem ấm, nút vàng mật ong ánh sao và điểm nhấn xanh bạc hà). Bạn có thể chuyển đổi giữa chế độ **Sáng** và **Tối (Starsea Night)** ngay trong mục **Cài đặt → Giao diện**.

## 4. Kết nối với game và chạy chuỗi tác vụ

1. Mở game *Petit Planet* và vào sẵn màn hình nhân vật.
2. Ở góc dưới thanh bên trái của KPetit, mở mục **Kết nối** để kiểm tra cửa sổ game (`Petit Planet` / `星布谷地`) đã được nhận diện.
3. Chọn một luồng tác vụ mẫu trên thanh trên cùng (ví dụ **Nhận thưởng hàng ngày** hoặc **Câu cá bờ biển**), tích chọn các bước bạn muốn chạy.
4. Nhấn nút **Bắt đầu** (hoặc phím tắt mặc định `F10`) để chạy, nhấn `F11` để dừng ngay lập tức.

## Tiếp theo

- Xem [Kết nối, Màn hình & HDR](connection.md) nếu ảnh chụp bị đen, sai màu HDR hoặc cần thiết lập chế độ chạy nền.
- Xem [Nhiệm vụ hàng ngày](features/daily.md) hoặc [Tự động câu cá](features/fishing.md) để tinh chỉnh từng tác vụ.
