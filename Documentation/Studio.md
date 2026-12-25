# Studio Windows 4.6.0-rc.3

**Dựng chi tiết** có ba mẫu khởi đầu, Pháp sư, Du hiệp và Cung thủ elf. Chọn nghề, vũ khí, diện mạo và clip rồi bấm **Tạo 3D**. **Vũ khí fantasy** tạo trượng, đại kiếm hoặc cung riêng. **Dựng nhanh** dùng quy trình công thức qua ảnh của Core.

**Dựng theo ảnh với Codex** tạo phiếu chờ. Người dùng hoặc Codex xem ảnh và viết cấu hình hình học. Studio đọc cấu hình và chạy Blender cục bộ. [Tạo nhân vật từng bước](Character.md) có ví dụ cấu hình, quy tắc ghép và giới hạn.

[Trang chính](../README.md) · [Nâng cấp](Upgrade.md) · [Khắc phục lỗi](Troubleshooting.md)

## Bắt đầu

Cài [Python 3.11 x64](https://www.python.org/downloads/windows/) và [Blender 5.3.x](https://www.blender.org/download/). Giải nén ZIP vào thư mục riêng có quyền ghi. Chạy Setup-Studio.bat, sau đó Studio.bat. [Cài ngoại tuyến](Installation.md) cần wheel Pillow 12.3.0 đúng hệ. Chạy Studio không cần mạng. Cửa sổ lệnh hiển thị URL cục bộ, thường dùng cổng 8646. Chỉ máy này truy cập được. Giữ cửa sổ mở. Đóng tab không dừng hàng đợi. Dùng Stop-Studio.bat hoặc Ctrl+C và chờ tác vụ đang dựng kết thúc.

Chọn **Dựng hải đăng mẫu**. Lần đầu chạy Blender thật. Lần sau Studio kiểm tra lại phiên bản đã lưu. **Tải GLB** lưu mô hình đang xem. **Chi tiết** cho chọn phiên bản, so sánh ảnh và tải từng định dạng hiện có hoặc ZIP kết quả. **Thư viện** có bộ lọc, tìm kiếm và sắp xếp. Mở thư mục kết quả chỉ khi cần.

## Tạo mới

- **Huy hiệu từ ảnh** in ảnh lên mặt 3D. Thả một PNG, JPG, JPEG hoặc WebP tĩnh, tối đa 20 MiB và 24 triệu pixel. Bấm ảnh để thay rồi chọn Tạo 3D. Thử bằng Media/compass.png. Tệp tạm nằm trong GameAssetsV3/Work/studio, ngoài Input. Tác vụ tạo ảnh trong Input khi đến lượt. Cùng nội dung và thông số dùng chung đầu vào.
- **Kiếm tập** dùng [practice.json](../Examples/practice.json). Kéo chiều dài 0,3–1,6 m, mở bảng màu hoặc khôi phục mặc định trước khi dựng. Thông số mới tạo mục riêng. Các phiên bản cùng mã Core nằm trong Chi tiết.
- **Dựng nhanh** tạo yêu cầu cục bộ trong Output/Requests. Mở đúng thư mục Studio trong Codex, bấm Sao chép prompt cho Codex, kiểm tra rồi gửi nếu bạn đồng ý chia sẻ ảnh với dịch vụ đó. Studio không gửi ảnh đi. Có thể tự soạn [công thức](Recipes.md). Khi JSON đúng tên xuất hiện, Studio tiếp tục. Nếu tệp lỗi, sửa rồi bấm Thử lại. Giao diện không chạy script từ trình duyệt.
- **Hàng đợi** cho hủy khi còn chờ và thử lại khi lỗi. Tác vụ Blender đang chạy sẽ tự kết thúc. Thông tin chẩn đoán kỹ thuật và yêu cầu cho Codex có thể giữ tiếng Việt khi chọn EN.
- **Trang bị** chỉ xem được bộ dựng sẵn có metadata tương thích trong Output/Equipment. Xem [gói tùy chọn](Packs45.md). Không kèm bộ trang bị, bộ gắn tùy ý, mô hình AI hay dịch vụ dựng ảnh thành nhân vật.

## Điều khiển

| Thao tác | Chức năng |
|---|---|
| Tab, Shift+Tab | Đi tới hoặc lùi giữa các điều khiển |
| Enter hoặc Space | Kích hoạt nút đang chọn |
| Escape | Đóng ngăn, bảng công cụ hoặc thoát toàn màn hình |
| Kéo trái hoặc một ngón | Xoay camera |
| Kéo phải hoặc hai ngón | Dịch camera |
| Con lăn hoặc chụm ngón | Thu phóng |
| Phím mũi tên trên thanh trượt | Điều chỉnh giá trị hoặc tua |

Dùng thanh công cụ để đặt lại, căn vừa, xem từng phía, tự xoay, bật lưới, chọn vật liệu, ánh sáng, nền và lưu PNG. Thay đổi khung nhìn chỉ tác động đến phiên xem. Timeline xuất hiện khi GLB có clip thật. Chọn clip, phát, tạm dừng, lặp hoặc đổi tốc độ. Thời gian hiển thị bằng giây, số khung và khoảng trúng đòn cần metadata. Camera tự xoay độc lập với clip.

## Chạy Core và phát triển

Chạy Setup.bat, Doctor.bat và QuickStart.bat độc lập. Dùng Start.bat để theo dõi thư mục hoặc Generate.bat để xử lý một lượt theo [hướng dẫn Core](../README.md). Giữ cấu trúc thư mục và tránh sửa Output bằng tay.

Chỉ khi sửa giao diện mới cần Node.js và npm. Trong Studio chạy npm ci rồi npm run build. Giữ cả mã TypeScript, package-lock.json và dist khi phân phối. Máy chủ Python dùng thư viện chuẩn, Pillow và Core 4.5.0-rc.2. Xem [giấy phép thư viện](../Studio/THIRD_PARTY.md). Ảnh hải đăng và la bàn đến từ các mẫu Core. Không có tài sản do người dùng tải lên trong ZIP.
