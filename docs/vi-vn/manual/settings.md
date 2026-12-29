# Cài đặt, Giao diện Petit Planet, WebUI & Thông báo

## 1. Giao diện phong cách *Petit Planet*

Mở **Cài đặt → Giao diện** để tùy chỉnh:
- **Ngôn ngữ**: Chọn **Tiếng Việt** (hoặc Tự động theo hệ thống, English, Tiếng Trung, Tiếng Nhật, Tiếng Hàn).
- **Chế độ màu**:
  - **Sáng**: Nền giấy kem ấm (`#f3ecdc`), card trắng sữa (`#fffcf4`), nút chính vàng mật ong ánh sao và tab dạng viên thuốc mô phỏng trực tiếp menu trong game *Petit Planet*.
  - **Tối (*Starsea Night*)**: Nền đêm sao dịu mắt (`#1a1923`) kết hợp chữ kem sáng.
- **Màu nhấn**: Mặc định chọn **Petit Planet** (xanh bạc hà đồng cỏ + nút CTA vàng mật ong), ngoài ra vẫn hỗ trợ 7 bảng màu có sẵn khác và tùy biến màu riêng.
- **Ảnh nền tùy chỉnh**: Có thể gắn ảnh nền cá nhân kèm thanh chỉnh độ mờ và độ trong suốt.

## 2. WebUI điều khiển qua trình duyệt (Cổng `12701`)

- Bật máy chủ Web nội bộ tại **Cài đặt → Web Server** (mặc định lắng nghe trên `http://127.0.0.1:12701/`).
- Hoặc chạy chế độ nền không cửa sổ bằng file **`kpetitd.exe`** trong thư mục cài đặt.
- Hỗ trợ ghép đôi bằng mã dùng một lần để xem nhật ký, ảnh chụp trực tiếp và bật/tắt chuỗi tác vụ từ trình duyệt hoặc điện thoại trong mạng LAN (chỉ bật truy cập LAN trên mạng gia đình tin cậy).

## 3. Lịch chạy tự động & Giữ máy không ngủ

- **Lịch chạy**: Hẹn giờ chạy chuỗi tác vụ theo khung giờ cố định mỗi ngày hoặc các ngày trong tuần.
- **Chống ngủ (Prevent Sleep)**: Chọn giữ hệ thống thức (cho phép tắt màn hình) hoặc giữ cả hệ thống và màn hình thức trong khi chuỗi tác vụ đang chạy.

## 4. Thông báo kết quả

Hỗ trợ gửi báo cáo sau khi hoàn thành chuỗi tác vụ hoặc gặp lỗi qua **Webhook tùy chỉnh**, thông báo hệ thống Windows, Telegram, Bark và các kênh bot cấu hình trong **Cài đặt → Thông báo**.
