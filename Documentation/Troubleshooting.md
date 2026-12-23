# Khắc phục sự cố

- **Cài đặt**. Giải nén toàn bộ, kiểm tra quyền ghi, dùng Python 3.11 và Blender 5.3.x. Xem [chọn đường dẫn và cài ngoại tuyến](Installation.md). Cài lại trong thư mục mới nếu .venv không hoàn chỉnh.
- **Không nhận ảnh**. Kiểm tra [nhóm và JSON](Recipes.md), đợi tệp ổn định. Không dùng thư mục ẩn, liên kết, tên tạm hoặc Output. Ảnh quá lớn cần thu nhỏ trên bản sao. Khi thiếu công thức xem Output/Requests.
- **Worker đang bận**. Chỉ mở một Start hoặc Generate. Ctrl+C dừng nhận việc, có thể chờ Blender kết thúc. Hoặc tạo Output/STOP.watch, sau khi dừng đổi tên tệp này trước khi chạy lại. Nếu bị ngắt đột ngột hãy đợi tiến trình dựng cũ kết thúc và mở lại Start.bat.
- **Lỗi dựng**. Xem Output/Errors, GameAssetsV3/Work/inbox/state.json và log trong GameAssetsV3/Work/runs. Chạy Doctor.bat, sửa nguồn rồi Generate.bat --retry. Mã 1 báo lỗi, 3 báo bận. needs_analysis là yêu cầu hỗ trợ. Bản đạt gần nhất vẫn nằm trong current.json.
- **Thiếu gói**. Chỉ audit V3 khi đã nhập V2. Dùng [gói đúng checksum](Packs45.md). Với sprite kiểm tra FAST_CC. Với video kiểm tra FFmpeg. Không tự tắt bảo vệ máy.

- **Ảnh ngay trong Input**. Di chuyển vào Items/Badge nếu muốn in huy hiệu, hoặc Characters nếu cần dùng công thức nhân vật. Sau khi sửa, xem trạng thái hiện tại trong state.json. Báo lỗi đã xử lý được lưu ở Output/Errors/Resolved.
