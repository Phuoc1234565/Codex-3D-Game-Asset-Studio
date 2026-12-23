## Bản vá Core 4.0.0-rc.2

Dùng gói đồ họa 4.0.0-rc.1 với nền 3.5.0-rc.1. Khi nâng cấp từ Core rc.1, dùng thư mục Core mới để giữ nguyên lần thử trước. Các bước dựng lại dưới đây cần cài gói nền, Pillow, Blender và trình biên dịch C. Mở PowerShell ở gốc sau khi cài.

```powershell
$py = '.\.venv\Scripts\python.exe'
$cli = 'GameAssetsV4/Scripts/main.py'
& $py -B $cli build --group garden --seed 417
& $py -B $cli build --group world --profile Balanced --seed 417
& $py -B $cli resume --group world --profile Balanced --seed 417
```

Mỗi nhóm ghi vào một thư mục riêng trong GameAssetsV4/Work/builds. Nhóm garden dựng cả cảnh nguồn trước khi xuất địa hình. Tệp QA/performance.json của mỗi lần dựng world dùng đúng khóa Balanced hoặc Showcase. Khi checkpoint có tệp bị sửa hoặc thiếu, hãy giữ bản đó để đối chiếu và dùng thư mục dựng sạch.

# Emberfall V4 · 4.0.0-rc.2

Core dùng Python 3.11, Pillow và Blender 5.3 trên Windows. Đọc [cài đặt](Installation.md). QuickStart chỉ dùng mẫu coastal_beacon. Gói bổ sung được quản lý riêng và cần duyệt quyền chia sẻ. So [checksum riêng của gói](Packs45.md) với Get-FileHash của từng ZIP trước khi cài. Không lấy file thử trong verify làm nguồn.

## Cài hoặc nâng cấp
Giải nén Core vào thư mục mới. Giữ lại V3.5 để quay về. Khi nâng cấp tại chỗ, làm trên bản sao và chỉ thay tệp Core khớp manifest cũ. Bảo toàn Input, Output, Packs và thay đổi cục bộ. Tạo lại .venv bằng Setup/install.ps1. Với bản 3.5.0-rc.1, cài lớp nhập của Core V4 trước khi thêm gói hình ảnh. Dữ liệu gốc giữ schema V3.5.

Đặt các ZIP được phép dùng trong thư mục PacksToInstall cạnh Setup. Chạy từ gốc Core.

```powershell
$py = ".\.venv\Scripts\python.exe"
& $py Setup/quickstart.py
& $py GameAssetsV4/Scripts/main.py status
& $py Setup/import_assets.py PacksToInstall/Emberfall-V2-Assets.zip
& $py Setup/import_assets.py PacksToInstall/Emberfall-V4-Graphics.zip
& $py GameAssetsV4/Scripts/main.py enable
& $py GameAssetsV4/Scripts/main.py validate
```

Emberfall-V2-Assets 3.5.0-rc.1 là nền bắt buộc cho Emberfall-V4-Graphics 4.0.0-rc.1. Có thể dùng `Setup/import_assets.py --use-v2` với thư mục GameAssetsV2 đúng phiên bản trên máy. Chỉ cần Studio-V3-Examples 3.5.0-rc.1 cho mẫu thử như Knight và Mage2. Dùng `GameAssetsV3/Scripts/main.py --help` cho công cụ V3. Danh sách asset_id của V4 ở catalog.json trong gói đồ họa. Dấu kiểm manifest nằm trong GameAssetsV3/Config/packs.json.

## Xem, so sánh và gỡ lớp đồ họa
Mở `Packs/Emberfall-V4-Graphics/Demo/Emberfall_V4.mp4` hoặc BLEND cùng tên. Bản đồ nằm ở `Packs/Emberfall-V4-Graphics/Maps/Emberfall_V4.blend`. Phim dựng sẵn dùng camera cũ. Đề nghị Art Director so slime trước và sau ở khung 412, 464, 483 và 513. Xem mắt, nhịp kiếm và nền dưới chân ở cùng độ phân giải.

Chạy `.\.venv\Scripts\python.exe GameAssetsV4/Scripts/main.py disable`. Xem lại `Packs/Emberfall-V2-Assets/GameAssetsV2/Demo/Emberfall_Showcase.blend`. Đóng Blender và chuyển riêng thư mục Emberfall-V4-Graphics ra khỏi Packs nếu cần gỡ. V3.5 gốc vẫn dùng được. Không thay catalog V3 hoặc chỉnh trực tiếp gói đã cài.

## Giới hạn
Đặt V3_BLENDER khi Blender nằm ngoài đường dẫn tìm kiếm. Trình xem nhanh bằng mã C cần clang hoặc gcc có thể gọi qua FAST_CC. FFmpeg cần cho bước mã hóa video. Không yêu cầu trình biên dịch để xem MP4. Kiểm tra trong Blender và đọc JSON không thay thế thử nghiệm trong game engine hoặc Tiled. Chưa xác nhận Linux và macOS.
