<div align="center">

<img src="resource/icon.png" alt="KPetit" width="180" height="180" />

# KPetit

Trợ lý tự động hóa & sổ tay đồng hành cho ***Petit Planet*** (*星布谷地*) với giao diện mang phong cách menu trong game.

[![Release](https://img.shields.io/github/v/release/longlnn/KPetit?include_prereleases&label=phi%C3%AAn%20b%E1%BA%A3n&color=267d6c)](https://github.com/longlnn/KPetit/releases)
[![Platform](https://img.shields.io/badge/n%E1%BB%81n%20t%E1%BA%A3ng-Windows%2010%2F11%20x64-efc048?labelColor=3f3428)](https://github.com/longlnn/KPetit/releases)
[![License](https://img.shields.io/badge/gi%E1%BA%A5y%20ph%C3%A9p-AGPL--3.0--only-267d6c)](LICENSE)

[Tải bản mới nhất](https://github.com/longlnn/KPetit/releases) · [Hướng dẫn sử dụng (Tiếng Việt)](docs/vi-vn/README.md) · [Bắt đầu nhanh](docs/vi-vn/manual/quick-start.md) · [Khắc phục sự cố](docs/vi-vn/manual/faq.md)

</div>

---

## Điểm nổi bật của KPetit

- **Giao diện phong cách menu *Petit Planet***:
  - **Chế độ Sáng (Giấy Kem Ấm)**: Tông nền kem giấy ấm áp, card trắng sữa bo tròn mềm mại, thanh tab dạng viên thuốc và nút chính màu vàng mật ong ánh sao kết hợp xanh bạc hà đồng cỏ lấy cảm hứng trực tiếp từ menu trong game.
  - **Chế độ Tối (*Starsea Night*)**: Nền đêm sao dịu mắt với chữ kem sáng và điểm nhấn xanh ngọc – vàng ánh sao.
- **Nhận thưởng & Nhiệm vụ hàng ngày**: Tự động nhận Hòm thư, điểm danh Sự kiện, Dấu chân Loomi, Bách khoa, Giao lưu Chợ Sao và nhập Giftcode. Hỗ trợ tự mở/đóng game và chạy nền cho các tác vụ chỉ dùng giao diện UI.
- **Tự động tìm đường 3D**: Theo dõi mốc định vị trên bản đồ để tự chạy, tăng tốc, nhảy qua chướng ngại thấp, leo cầu gỗ và tự dịch chuyển đến Chợ Sao hoặc tìm bạn bè/hàng xóm.
- **Tự động câu cá đa địa hình**:
  - **Câu cá tuần tra bờ biển**: Nhận diện bóng cá thường/viền vàng bằng mô hình ONNX ngoại tuyến (hỗ trợ ngày, hoàng hôn, ban đêm và Windows HDR), tự xoay 180° ở đường cụt và dùng bản đồ `M` quay lại biển khi bị đẩy vào đất liền.
  - **Câu cá Cầu Chợ Sao**: Tuần tra 4 góc cầu vòm, hỗ trợ nhường góc khi có người chơi khác.
  - **Câu cá Ao / Hồ nội địa**: Đi dọc tuyến vạch trắng và tự quăng cần chính xác.
- **Tự động nấu ăn an toàn**: Nấu hàng loạt món ăn theo công thức đã chọn, kiểm tra độ hiếm nguyên liệu 2 khung hình liên tiếp và lập tức hủy nếu xuất hiện cảnh báo dùng nguyên liệu tím/vàng hiếm.
- **Trợ lý thường trú (12 tiện ích — phím tắt `F9`)**: Tự lướt hội thoại (có bảo vệ menu chức năng), tự nhặt đồ (lọc riêng đồ thường / cây chín / bóng tuyết), tự kéo cần câu, tự ăn thức ăn hồi thể lực, tự nhảy, tự chạy nhanh, tự cào ngao, tự bắt bọ, tự chơi nhịp điệu sân khấu, hỗ trợ nấu ăn và nhận thưởng nhanh.
- **Bộ bàn công cụ & Sổ tay ngoại tuyến**:
  - **Trồng trọt & Phân bón**: Tra cứu 17 loại cây, 68 biến thể Vua Ánh Sáng, công thức phân bón N-P-K và theo dõi bộ sưu tập.
  - **Lai tạo hoa**: 14 họ hoa (93 màu), bộ giải bố cục chống lai chéo.
  - **Công thức nấu ăn**: Toàn bộ 165 món ăn, gợi ý món theo nguyên liệu đang có.
  - **Sổ tay Hàng xóm, Sinh vật & Tinh Hải**: Tra cứu ngoại tuyến kèm bản đồ sao tương tác.
- **Hỗ trợ Windows HDR, WebUI cục bộ & Thông báo**: Tích hợp pipeline chụp màn hình Windows Graphics Capture FP16 + tone-mapping HDR bằng GPU, điều khiển qua trình duyệt tại cổng `12701` và gửi báo cáo qua Webhook / Bot.

---

## Cài đặt & Sử dụng nhanh (Windows 10/11 x64)

1. Mở trang [GitHub Releases](https://github.com/longlnn/KPetit/releases) và tải file **`KPetit-v*-win-x86_64.zip`** (bản di động) hoặc **`KPetit-v*-win-x86_64-setup.exe`** (bản cài đặt).
2. Nếu dùng bản `.zip`, giải nén toàn bộ vào một thư mục riêng (ví dụ `D:\Apps\KPetit\`, tránh đặt trong `Program Files` hoặc thư mục gốc ổ đĩa).
3. Chạy **`KPetit.exe`**. Nếu game *Petit Planet* đang chạy với quyền Administrator, hãy nhấp chuột phải vào `KPetit.exe` và chọn **Run as administrator**.
4. Mở **Cài đặt → Giao diện → Ngôn ngữ** chọn **Tiếng Việt** (nếu ứng dụng chưa tự nhận theo hệ thống).
5. Mở game *Petit Planet* ở chế độ cửa sổ hoặc không viền (`16:9`, `16:10` hoặc `21:9`), **không thu nhỏ cửa sổ game xuống thanh tác vụ**, rồi chọn chuỗi tác vụ và bấm **Bắt đầu**.

> **Mẹo chạy không chiếm chuột cho tác vụ 3D**: KPetit hoạt động theo cơ chế nhận diện hình ảnh thuần túy + giả lập bàn phím/chuột (không đọc/sửa bộ nhớ game). Các tác vụ nhận thưởng UI đã hỗ trợ **Chế độ chạy nền**, còn các tác vụ 3D (câu cá, tìm đường, chặt cây) cần cửa sổ game ở foreground. Nếu bạn muốn vừa treo câu cá 3D vừa dùng chuột làm việc khác, hãy chạy game + KPetit trong một desktop ảo tách con trỏ như DesktopTwin hoặc máy ảo hỗ trợ GPU.

---

## Tài liệu hướng dẫn Tiếng Việt

| Mục | Nội dung |
| --- | --- |
| [Bắt đầu nhanh](docs/vi-vn/manual/quick-start.md) | Cài đặt, quyền chạy, thiết lập lần đầu |
| [Kết nối, Màn hình & HDR](docs/vi-vn/manual/connection.md) | Tỷ lệ 16:9 / 16:10 / 21:9, HDR FP16, chế độ mất tiêu điểm |
| [Nhiệm vụ hàng ngày & Tìm đường 3D](docs/vi-vn/manual/features/daily.md) | Nhận thưởng tự động, giftcode, tự chạy theo mốc bản đồ |
| [Tự động câu cá](docs/vi-vn/manual/features/fishing.md) | Câu cá bờ biển, Cầu Chợ Sao, ao hồ & thống kê |
| [Tự động nấu ăn an toàn](docs/vi-vn/manual/features/cooking.md) | Nấu hàng loạt, bảo vệ nguyên liệu hiếm |
| [Trợ lý thường trú (F9)](docs/vi-vn/manual/features/resident-assist.md) | 12 trợ lý hỗ trợ khám phá và sinh hoạt |
| [Bàn công cụ & Sổ tay](docs/vi-vn/manual/features/workbenches.md) | Trồng trọt, lai hoa, nấu ăn, hàng xóm, sinh vật, Tinh Hải |
| [Cài đặt, WebUI & Thông báo](docs/vi-vn/manual/settings.md) | Giao diện Petit Planet, chạy lịch hẹn, WebUI `12701` |
| [Câu hỏi thường gặp (FAQ)](docs/vi-vn/manual/faq.md) | Xử lý lỗi không click được, màn hình đen, HDR, antivirus |

---

## Phát hành tự động (GitHub Actions)

Dự án đã tích hợp sẵn workflow [`.github/workflows/auto-release.yml`](.github/workflows/auto-release.yml):
- Tự động đánh số phiên bản bắt đầu từ **`0.0.1`** (`0.0.1` → `0.0.2` → `0.0.3`...) mỗi khi có commit mới đẩy lên nhánh `main` (hoặc chạy thủ công từ tab **Actions → Auto Release (Windows x64)** với số phiên bản tùy chọn).
- Tự động biên dịch client Tauri/Rust + đóng gói runtime Python/MaaFramework cho Windows x64 và tạo GitHub Release đính kèm đủ file `.zip`, `.exe` (NSIS), mã nguồn và `SHA256SUMS.txt`.

---

## Bản quyền & Ghi nhận

- **KPetit** được phát hành miễn phí và mã nguồn mở theo giấy phép **[AGPL-3.0-only](LICENSE)**.
- Dự án là phiên bản tùy biến phát triển dựa trên mã nguồn mở [MaaPetit](https://github.com/architect9331/MaaPetit), sử dụng [MaaFramework](https://github.com/MaaXYZ/MaaFramework) và [MXU](https://github.com/MistEO/MXU). Chi tiết bản quyền thành phần bên thứ ba xem tại [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
