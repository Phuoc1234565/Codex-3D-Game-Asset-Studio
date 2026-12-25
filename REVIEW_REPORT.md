# Review Studio Windows 4.6.0-rc.3

Nhánh đề nghị đánh giá `feature/v4.6-rc3-generator` dựa trên `9ad176535fb84938c30a1fff7565754c02b2e238` (Core 4.5.0-rc.2). Trạng thái chờ review. Không phát hành hoặc hợp nhất trong đợt này.

## Phạm vi kiểm tra

| Phần | Thay đổi | Cách đối chiếu |
|---|---|---|
| RC1 | Máy chủ loopback, launcher Windows, tải tệp, thư viện, hàng đợi và viewer | Mở Studio, tạo hải đăng, huy hiệu và kiếm tập |
| RC2 | Mẫu chi tiết, trượng, đại kiếm, chuyển phiếu cho Codex, xem cận cảnh và phát clip | Dựng cả bốn cặp mẫu cũ và vũ khí |
| RC3 | Danh mục chung, đặc điểm nhân vật, cung, chọn clip, đồng bộ nhả tên và xử lý phụ thuộc cache | Chạy ví dụ elf, so hình học và phát lại sau khi đổi phiên bản |
| Core | Giữ API đầu vào cũ, cấu trúc Output và phiên bản Core riêng | Thử Setup, Doctor, QuickStart, Start và Generate trên bản sao |

## Kết quả trước review

Trong Blender 5.3.0, đối chiếu bốn cặp mẫu RC2 theo nhóm đỉnh ở tư thế nghỉ cho cùng hình học ở độ chính xác 1 µm. Kiểm tra 16 trường hợp thay đổi hình dáng hoặc trang bị với cùng bảng màu. Với cung thủ mặc định, kiểm tra bản nguồn và nhập lại GLB ở 30 fps. Sau chỉnh góc cung, không thấy giao cắt giữa mesh cung và mặt trên 275 mẫu khung mỗi định dạng. Ba lần thả trùng khung 10, 19, 25. Sai khác chiều kéo, độ tách tên và sai số vị trí gắn tay giữa hai định dạng không quá 0,002 mm theo phép đo làm tròn 6 chữ số thập phân theo mét.

## Kiểm thử trên Windows

- Python 3.11, Blender 5.3.0 và Chrome headless với WebGL phần mềm. Tám test unittest đạt, bao gồm 381 tập clip khác rỗng qua ba cặp nghề và vũ khí. Đã chạy npm ci từ cache và biên dịch TypeScript, Vite. Có cảnh báo bundle JavaScript lớn hơn 500 kB.
- Bản thử giải nén riêng chạy Setup-Studio, khởi động, dừng và mở lại. Thử thiếu Blender, cổng bận và chạy lần hai. Trên cửa sổ 1366 × 768 đã chọn và phát đủ bảy clip của v001, chuyển sang pháp sư, du hiệp rồi về phiên bản trước. v002 với hai clip dùng lại hình học. Đối chiếu GLB tải xuống và mã băm bản trước.
- Hai ảnh tự dựng được xem và phân tích thủ công. Worker đọc JSON đúng phiếu và tiếp tục hai tác vụ theo ID ban đầu. Ảnh hải đăng trong luồng nhân vật được người phân tích giữ chờ vì thiếu module. Studio không tự phân loại nội dung ảnh.
- Trên bản sao riêng, Setup, Doctor, QuickStart, Start với huy hiệu và Generate với kiếm tập đều trả mã 0. Kiểm tra đầu ra Blender, GLB, dữ liệu kết cấu huy hiệu và mở lại các tệp. Sử dụng wheel ngoại tuyến cho Pillow. Chưa thử cài mạng trên máy trắng.
- Kiểm tra danh sách tệp, phân biệt dữ liệu riêng, mẫu có sẵn và tài nguyên bên thứ ba. Giữ thông báo giấy phép. Không đưa thư mục thử, dữ liệu người dùng, kết quả 3D hay thông tin xác thực vào commit.

## Tái kiểm tra

Chạy các lệnh sau trên bản sao riêng từ gốc dự án. Nếu cần dựng lại giao diện, chạy `npm ci` và `npm run build` trong Studio trước khi kiểm tra. ZIP có giao diện biên dịch sẵn và [thông báo giấy phép](Studio/THIRD_PARTY.md).

~~~powershell
.\Setup-Studio.bat --non-interactive
.\Doctor.bat --non-interactive
.\.venv\Scripts\python.exe -B -m unittest discover -s Tests -v
.\Studio.bat
~~~

Dựng [cung thủ với bảy clip](Documentation/Character.md) trên lần chạy đầu. Với Blender trong PATH, chạy lệnh sau ở cửa sổ khác. Dùng thư mục báo cáo mới và chỉ mở nguồn tự dựng đáng tin cậy.

~~~powershell
blender -b --factory-startup --disable-autoexec --python-exit-code 1 -P Tests/check_archery.py -- Output/Characters/studio_archer_bow/v001 GameAssetsV3/Work/archery-review
~~~

## Cần xem xét

- Đánh giá silhouette, tai, tóc, độ đọc tư thế bắn, clip và chuyển đổi phiên bản trên máy đích. Kiểm tra lại giao cắt khi phối tỷ lệ và trang phục khác. Chưa kiểm tra mọi tổ hợp, mọi thời điểm nội suy hoặc engine game.
- Ảnh tham chiếu cần phân tích thủ công. Chưa xác nhận độ giống với ảnh cung thủ người dùng. Không có Blink hoặc mô phỏng đạn trong game. Tài nguyên riêng, log, bản dựng thử và báo cáo chứa dữ liệu máy được lưu ngoài Git.
- Kiểm tra chính sách giấy phép dự án trước khi phát hành. Nhánh dùng lại hai PNG từ Core chính thức và thư viện giao diện kèm thông báo bản quyền. Không kèm Blender, Python, wheel hay gói nhân vật bên ngoài.
- Kết quả sau push và checksum của ZIP nằm trong báo cáo bàn giao riêng để giữ nguyên commit đã kiểm tra. Muốn quay lại bản trước, dùng thư mục cài đặt cũ riêng biệt.
