# Tự động câu cá đa địa hình

KPetit tích hợp mô hình nhận diện thị giác ONNX chạy hoàn toàn ngoại tuyến giúp phát hiện mặt nước, cầu gỗ, bóng cá thường, bóng cá viền vàng và trạng thái căng dây câu theo thời gian thực.

## 1. Ba chế độ câu cá chính

### Câu cá tuần tra bờ biển (Coastal Patrol)
- Dùng cho **bờ biển và vùng nước nông** trên hành tinh nhà hoặc đảo Tinh Hải.
- Tự động chạy dọc đường bờ biển, né cầu gỗ, phát hiện bóng cá xuyên suốt ban ngày, hoàng hôn, ban đêm và màn hình HDR.
- Hỗ trợ lọc mục tiêu: **Tất cả cá**, **Ưu tiên viền vàng**, hoặc **Chỉ câu viền vàng**.
- Tự xoay mượt 180° khi gặp đường cụt và dùng bản đồ `M` quay ra biển nếu nhân vật bị đẩy vào đất liền.

### Câu cá Cầu Chợ Sao (Bazaar Bridge)
- Tuần tra 4 góc cầu vòm Chợ Sao theo tuyến chữ H.
- Hỗ trợ tính năng **Tránh tranh cá (Avoid Stealing Fish)**: lập tức nhường góc nếu phát hiện có người chơi khác đang câu tại vị trí đó.
- Tự thu cần khi phao trôi lệch khỏi tầm ăn mồi.

### Câu cá Ao / Hồ nội địa (Pond Auto-Fishing)
- Dành cho ao hồ trong đất liền có đặt sẵn tuyến vạch trắng dẫn đường.
- Hỗ trợ tuyến khép kín (vòng lặp) và tuyến đi–về hai chiều.

## 2. Tự động ăn hồi thể lực

- Trước khi bắt đầu câu, hãy gắn sẵn thức ăn hồi thể lực vào ô ăn nhanh (phím mặc định **`Z`**).
- Trước khi nhấn `Z`, KPetit tự kiểm tra không có bảng thông báo, hội thoại hay bản đồ che HUD để tránh nuốt phím.
- Khi hết thức ăn ở mức `0` thể lực, KPetit sẽ tự dừng an toàn thay vì tiếp tục quăng cần vô ích.

## 3. Thống kê câu cá & Cá rực rỡ (Radiant)

Mọi lượt câu được ghi nhận tự động trong mục **Thống kê**:
- Số lượng cá câu được, thời gian hoạt động (tự trừ thời gian tạm dừng khi mất tiêu điểm), tỷ lệ trúng và danh sách cá mới / cá rực rỡ.
- Hỗ trợ tách sổ thống kê theo từng tài khoản game và xuất báo cáo định kỳ qua thông báo.
