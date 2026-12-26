# Khắc phục sự cố

Nếu thiếu Run hoặc cung, kiểm tra đã mở đúng thư mục RC3 và danh sách clip trong Dựng chi tiết. Đổi mẫu nạp lại các lựa chọn mặc định. Chọn lại clip trước khi dựng. Xem [hướng dẫn nhân vật](Character.md).

## Studio 4.6

- Không mở được trang. Giữ cửa sổ Studio.bat, nhập đúng địa chỉ 127.0.0.1 in trong đó. Chạy lại Studio.bat để mở phiên hiện tại. Khi cổng bận, số cổng có thể đổi.
- Cài đặt lỗi. Xem [Installation](Installation.md), kiểm tra wheel đúng Python, quyền ghi và Doctor.bat. Sửa xong hãy dừng và khởi động lại Studio. Nếu mất kết nối, chờ kết nối lại hoặc dùng Thử lại. Kiểm tra hàng đợi trước khi gửi lại.
- Dựng lỗi. Mở Chi tiết xử lý và GameAssetsV3/Work/studio-host/studio.log. Khi Start.bat đang giữ hàng đợi sau một lỗi, dừng nó bằng Output/STOP.watch rồi thử lại. Không xóa khóa hoặc tắt Blender đang chỉnh.
- Thiếu tệp. Khôi phục bản sao đúng phiên bản cùng metadata. Với ảnh, có thể tạo tác vụ mới từ đầu vào khác. Với hải đăng, thử bản giải nén mới. Không sửa checksum để bỏ qua lỗi.
- WebGL 2 lỗi. Bật tăng tốc phần cứng, cập nhật trình duyệt và trình điều khiển. Xem PNG, tải GLB hoặc mở BLEND từ Chi tiết.
- Chờ phân tích. Xem [Studio](Studio.md). Cài đặt trang bị chỉ hiện bộ có sẵn nếu có kết quả tương thích.

- **Cài đặt**. Giải nén toàn bộ, kiểm tra quyền ghi, dùng Python 3.11 và Blender 5.3.x. Xem [chọn đường dẫn và cài ngoại tuyến](Installation.md). Cài lại trong thư mục mới nếu .venv không hoàn chỉnh.
- **Không nhận ảnh**. Kiểm tra [nhóm và JSON](Recipes.md), đợi tệp ổn định. Không dùng thư mục ẩn, liên kết, tên tạm hoặc Output. Ảnh quá lớn cần thu nhỏ trên bản sao. Khi thiếu công thức xem Output/Requests.
- **Worker đang bận**. Chỉ mở một Start hoặc Generate. Ctrl+C dừng nhận việc, có thể chờ Blender kết thúc. Hoặc tạo Output/STOP.watch, sau khi dừng đổi tên tệp này trước khi chạy lại. Nếu bị ngắt đột ngột hãy đợi tiến trình dựng cũ kết thúc và mở lại Start.bat.
- **Lỗi dựng**. Xem Output/Errors, GameAssetsV3/Work/inbox/state.json và log trong GameAssetsV3/Work/runs. Chạy Doctor.bat, sửa nguồn rồi Generate.bat --retry. Mã 1 báo lỗi, 3 báo bận. needs_analysis là yêu cầu hỗ trợ. Bản đạt gần nhất vẫn nằm trong current.json.
- **Thiếu gói**. Chỉ audit V3 khi đã nhập V2. Dùng [gói đúng checksum](Packs45.md). Với sprite kiểm tra FAST_CC. Với video kiểm tra FFmpeg. Không tự tắt bảo vệ máy.

- **Ảnh ngay trong Input**. Di chuyển vào Items/Badge nếu muốn in huy hiệu, hoặc Characters nếu cần dùng công thức nhân vật. Sau khi sửa, xem trạng thái hiện tại trong state.json. Báo lỗi đã xử lý được lưu ở Output/Errors/Resolved.
