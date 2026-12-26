# Tạo nhân vật trong Studio 4.6 RC3

## Dựng theo mẫu

1. Giải nén ZIP vào thư mục mới có quyền ghi. Cài Python 3.11 x64, Blender 5.3.x và chạy Setup-Studio.bat một lần. Chạy Studio.bat, để cửa sổ lệnh mở.
2. Vào **Dựng chi tiết** rồi chọn **Cung thủ elf**. Chọn mẫu trước khi chỉnh từng thông số vì đổi mẫu sẽ nạp lại giá trị mặc định. Mẫu quyết định diện mạo ban đầu. Nghề quyết định cách cầm và sử dụng vũ khí.
3. Trong **Diện mạo**, thử tai elf, tóc buộc, mái lệch, mắt hạnh nhân và áo da. Trong **Tỷ lệ**, chỉnh chiều dài tai. Đổi sang tai người để ẩn trường này. Các cặp nghề và vũ khí được lấy từ [danh mục](../GameAssetsV3/Scripts/detail_catalog.py). Pháp sư dùng trượng, kiếm sĩ dùng đại kiếm, cung thủ dùng cung. Có thể phối diện mạo khác với từng nghề.
4. Tab **Clip** chọn sẵn Idle và Walk. Đánh dấu thêm Run, Jump, Attack_01, Attack_02 và Attack_03. Chọn ít nhất một mục rồi bấm **Tạo 3D**. Đợi Blender hoàn tất. Theo dõi ở **Hàng đợi**.
5. Chọn clip cạnh nút Phát trong khung nhìn. Kéo thanh thời gian để xem từng đoạn. Cận mặt và Xem riêng vũ khí giúp kiểm tra mắt, tai, tay và cung. Đặt lại góc nhìn để xem toàn thân. Các nút bên trái là cấu hình cho lần dựng tiếp theo.
6. Chọn **Tải GLB** hoặc **Chi tiết** để chọn phiên bản và lấy nguồn Blender. Xem lại trong **Thư viện**. Đổi riêng clip để tạo bản chuyển động mới và dùng lại hình học còn hợp lệ. Chọn **Vũ khí fantasy** để dựng cung riêng. Dừng bằng Stop-Studio.bat.

| Clip cung thủ | Bắt đầu kéo | Kéo hết | Thả | Bắt đầu hồi | Số khung thời lượng |
|---|---:|---:|---:|---:|---:|
| Attack_01 · bắn nhanh | 4 | 9 | 10 | 16 | 24 |
| Attack_02 · giữ ngắm | 5 | 13 | 19 | 23 | 28 |
| Attack_03 · bắn cao | 8 | 20 | 25 | 32 | 40 |

Mốc tính từ 0 ở 30 fps. Xem animations.json và các xương Weapon_R, BowNock, Arrow, LimbTop, LimbBase. Bản đang cầm có dây và tên chuyển động. Cung rời là vật thể tĩnh. Thời điểm thả không xác định lúc trúng đích. Game cần tự xử lý đường bay và va chạm sau khi thả. Mắt mở, chưa có Blink. Bộ tóc và trang phục có thể giao nhau ở một số tổ hợp. Kiểm tra các khung cực trị trước khi dùng trong game.

## Cấu hình và CLI

So sánh [elf](../Examples/Detail/elf.json) với [tóc ngắn, tai người](../Examples/Detail/scout.json) cùng bảng màu, hoặc xem [cung](../Examples/Detail/bow.json). Để dựng bằng CLI sau khi cài, đặt một ảnh được phép dùng trong Input/Characters và cấu hình phù hợp cùng tên, ví dụ test.png và test.json. Với cung rời dùng Input/Weapons. Chạy Generate.bat --non-interactive nếu chưa bật theo dõi. Kiểm tra Output, current.json, metadata.json và qa.json. Tránh sửa kết quả quản lý tự động.

Giao diện đọc catalog từ GET /api/state. Với POST /api/jobs tại máy cục bộ, gửi các trường ví dụ trừ recipe và quality, thêm mode bằng detail hoặc fantasy. Dùng Origin của Studio và X-Studio-Token từ phiên hiện tại, không lưu thông tin phiên vào Git. Trường upload chỉ dành cho luồng nhận ảnh. Core vẫn mang phiên bản 4.5.0-rc.2. Các công thức cũ không có quality tiếp tục dùng quy tắc cũ.

## Dựng theo ảnh với Codex

1. Chọn **Dựng theo ảnh với Codex**, chọn nhân vật hoặc vũ khí, tải ảnh lên và xem trước. Bấm **Tạo yêu cầu phân tích**. Trong Hàng đợi chọn **Sao chép prompt cho Codex**. Mở đúng thư mục đang chạy trong Codex và gửi prompt.
2. Đối chiếu ID phiếu với ảnh. Xem từng góc, ghi tỷ lệ, đường bao, màu, tóc, mặt, áo, vũ khí, điểm gắn và phần khuất dưới dạng các chuỗi trong reference_analysis. Ghi rõ đâu là quan sát và đâu là giả định. Chọn quality bằng detail và thông số shape hoặc weapon_shape dựa trên số đo. Nếu thiếu module phù hợp, để phiếu chờ và ghi rõ cần phát triển phần nào.
3. Xác thực JSON theo danh mục. Tạo tệp tạm đuôi .part cạnh đích chỉ định, đổi tên nguyên tử khi đích chưa tồn tại. Studio nhận cấu hình và tiếp tục tác vụ. Không gửi yêu cầu thứ hai hoặc chạy Generate đồng thời. Kiểm tra nhãn **Theo cấu hình đã phân tích**, mở lại kết quả và so với từng góc nguồn.

Studio không gọi mô hình AI. Độ giống phụ thuộc phân tích thủ công và phạm vi hình học đã hỗ trợ. Chỉ chế độ huy hiệu dùng pixel ảnh trên bề mặt.
