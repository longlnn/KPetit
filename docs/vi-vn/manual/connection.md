# Kết nối cửa sổ game, Màn hình & HDR

Độ chính xác của nhận diện hình ảnh và thao tác điều khiển phụ thuộc vào chất lượng ảnh chụp màn hình, tỷ lệ khung hình khớp và cùng mức quyền hạn Windows.

## 1. Quy tắc gắn cửa sổ game

KPetit tự tìm cửa sổ *Petit Planet* (`UnityWndClass` hoặc `UnrealWindow` có tiêu đề `Petit Planet`, `PetitPlanet` hoặc `星布谷地`) và chuẩn hóa khung hình về cạnh ngắn `720px`.

Hãy ghi nhớ 2 quy tắc quan trọng trên Windows:

- **Không thu nhỏ (Minimize) cửa sổ game**: Khi thu nhỏ game xuống thanh tác vụ, Windows ngừng kết xuất khung hình khiến KPetit chỉ nhận ảnh đen hoặc ảnh đứng yên. Ở **Chế độ chạy nền**, bạn có thể để các cửa sổ ứng dụng khác che lên trên game miễn là cửa sổ game vẫn mở bình thường trên cùng desktop.
- **Đồng bộ quyền Administrator**: Nếu game chạy bằng quyền quản trị mà KPetit chạy quyền thường, tính năng bảo mật UIPI của Windows vẫn cho phép chụp ảnh nhưng sẽ âm thầm chặn mọi cú click/phím. Hãy chạy lại `KPetit.exe` bằng **Run as administrator**.

## 2. Cấu hình tỷ lệ màn hình (16:9 / 16:10 / 21:9)

Mở **Cài đặt → Hiển thị & Động cơ → Cấu hình hiển thị game**:

| Cấu hình | Độ phân giải tiêu biểu | Ghi chú |
| --- | --- | --- |
| `16:9 Cửa sổ (mặc định)` | `1920x1080`, `1600x900`, `1280x720` | Cấu hình chuẩn cho toàn bộ mẫu UI và góc máy câu cá |
| `16:10 Toàn màn hình` | `2560x1600`, `1920x1200` | Tự động căn chỉnh HUD và cắt dải đen trên/dưới |
| `21:9 Siêu rộng (Ultrawide)` | `3440x1440`, `2560x1080`, `3840x1600` | Tự ánh xạ bảng trung tâm và HUD mép màn hình, giữ chính xác OCR và bản đồ |

*Lưu ý*: Khi kết nối game hoặc bắt đầu chạy tác vụ, KPetit sẽ tự đo độ phân giải khung hình để đồng bộ cấu hình phù hợp.

## 3. Tương thích Windows HDR

Khi màn hình bật Windows HDR, cách chụp SDR thông thường dễ bị cháy sáng và sai lệch màu sắc (làm mờ bóng cá viền vàng hoặc dây câu đỏ).

KPetit tích hợp sẵn pipeline chụp **Windows Graphics Capture FP16** kết hợp **D3D11 GPU Compute Shader** để chuyển đổi tone-mapping HDR về SDR chuẩn màu theo thời gian thực mà **không hề làm thay đổi hiển thị HDR trên màn hình của bạn**.

Cấu hình tại **Cài đặt → Hiển thị & Động cơ → Tương thích chụp HDR**:

- **Tự động phát hiện (Khuyên dùng)**: Tự bật HDR FP16 trên màn hình HDR và giữ chế độ chuẩn trên màn hình SDR.
- **Bắt buộc HDR FP16**: Luôn bật chụp FP16 (hữu ích với dàn nhiều màn hình có trạng thái HDR hỗn hợp).
- **Tắt (Giữ SDR)**: Dùng chế độ chụp Win32 tiêu chuẩn (`FramePool` / `DXGI` / `PrintWindow`). Cần ngắt và kết nối lại cửa sổ game sau khi đổi tùy chọn này.
- **Bù sáng HDR (`50%` – `150%`, mặc định `100%`)**: Kéo thanh trượt để tinh chỉnh độ sáng nhận diện ngay lập tức mà không cần kết nối lại.

## 4. Hành vi khi cửa sổ game mất tiêu điểm (Chạy nền)

Thiết lập tại **Cài đặt → Thời gian chạy & Phím tắt → Khi game mất tiêu điểm**:

| Chế độ | Hoạt động | Tác vụ hỗ trợ |
| --- | --- | --- |
| **Tự động tạm dừng** (mặc định) | Tự dừng tác vụ khi bạn chuyển sang ứng dụng khác và tiếp tục khi quay lại game | Mọi tác vụ |
| **Tự chuyển lại cửa sổ game** | Định kỳ đưa cửa sổ game lên trước sau vài giây | Mọi tác vụ (phù hợp khi treo máy) |
| **Chế độ chạy nền** | Không giật cửa sổ game lên trước; chỉ mượn nhanh con trỏ trong tích tắc khi bấm nút UI rồi trả về đúng vị trí cũ | Các tác vụ nhận thưởng UI thuần túy (Hòm thư, Sự kiện, Dấu chân, Bách khoa, Mở sao băng) |

> Các tác vụ cần xoay camera 3D hoặc di chuyển liên tục (Tìm đường 3D, Câu cá tuần tra, Chặt cây, Nhặt đồ bãi biển) bắt buộc cửa sổ game ở foreground và sẽ tự động bỏ qua nếu bạn chọn **Chế độ chạy nền**.

## 5. Phong cách di chuyển chuột / camera

Trong **Cài đặt → Thời gian chạy & Phím tắt → Phong cách di chuyển chuột**, bạn có thể chọn:
- `Tức thì (Instant)` — Mặc định, tốc độ nhanh và ổn định nhất cho mọi vòng lặp câu cá/nhắm mục tiêu.
- `Nhanh nhẹn (Brisk)` / `Tự nhiên (Natural)` / `Thư thái (Relaxed)` — Chia nhỏ chuyển động camera theo đường cong mượt hơn.
