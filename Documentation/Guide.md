# Hướng dẫn sử dụng

[Trang chính](../README.md) · [English](Guide_EN.md) · [Cài đặt](Installation.md) · [Hải đăng](QuickStart.md)

## Hai bài thử

Sau QuickStart, dừng Watch. Chạy từng lệnh một lần trong PowerShell ở gốc bản cài mới. Bỏ qua dòng đầu nếu đã tạo ảnh.

~~~powershell
.\.venv\Scripts\python.exe -B Examples\samples.py
Copy-Item Examples/Cards/Compass.png Input/Items/Badge/
Copy-Item Examples/Cards/Compass.png Input/Weapons/practice.png
Copy-Item Examples/practice.json Input/Weapons/
.\Generate.bat
~~~

Trong Output/Items, huy hiệu in trực tiếp ảnh la bàn. Trong Output/Weapons, kiếm tập dùng kích thước và bảng màu trong JSON. Cùng ảnh đó chỉ làm tham chiếu cho kiếm. Xem current.json rồi mở preview.png, source.blend, model.glb, qa.json và metadata.json trong phiên bản tương ứng.

## Xử lý ảnh riêng

Dùng PNG, JPEG hoặc WebP tối đa 20 MiB và 24 triệu pixel. Xem [công thức](Recipes.md). Mở Start.bat để theo dõi. Khi thiếu JSON, xem phiếu trong Output/Requests. Dừng bằng Ctrl+C trước khi chạy Generate.bat. Tra [lỗi thường gặp](Troubleshooting.md). Các gói và lệnh trang bị theo rig cũ được giữ riêng.

## Công cụ nâng cao


Cài [gói ngoại tuyến](Packs45.md) trong bản riêng. Dừng Watch, thử trên bản sao và xem trợ giúp của từng lệnh. CLI V3 dùng catalog riêng. ID Watch không tự động dùng được với CLI cũ.

~~~powershell
$py = '.\.venv\Scripts\python.exe'
$v = 'GameAssetsV3/Scripts/main.py'
& $py -B $v --help
& $py -B $v status
& $py -B $v scan --new
~~~

| Mục tiêu | Thao tác sau khi đã chọn đúng dữ liệu |
|---|---|
| Kiểm thư viện V2 | Chạy `audit` sau khi nhập gói V2 và xem cảnh báo thiếu tệp |
| Dựng với V3 | Xem `build --help` để chọn `--input`, dùng `batch --new --strict` cho cả lô, `resume --id ID` để tiếp tục rồi `validate --id ID` |
| V4 | Cài V2 và Graphics, dùng `enable`, `validate`, `status`. Chọn nhóm, profile và seed cho `build`. Giữ nguyên ba tham số khi `resume`. Dùng `review`, `preview` hoặc `render` theo [quy trình bản đồ và video](Emberfall-V4.md). Trở lại V2 bằng `disable` |

Nếu có lỗi, giữ nguyên phiên đạt gần nhất và tra [chẩn đoán](Troubleshooting.md).

Với nhân vật trong catalog V3, xem trợ giúp preview, sprites và export. Dùng --id và --clips Idle khi nhân vật có clip này.
