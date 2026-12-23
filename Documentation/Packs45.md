# Cài và tháo gói ngoại tuyến

Bản Core này không phân phối gói. Chỉ dùng dữ liệu riêng có quyền sử dụng. Bộ ZIP nội bộ của V4.5 RC2 đã loại đường dẫn cục bộ trong BLEND và thông tin PNG. Manifest của cả ba gói đã đổi. Gói cũ cùng tên không tương thích với bộ checksum này. Cài vào một thư mục mới. Giữ nguyên bộ cũ để quay lại khi cần.

Core và QuickStart chạy độc lập. Các gói sau cần bản ZIP cục bộ có quyền sử dụng. Hai gói đầu dùng phiên bản 3.5.0-rc.1, gói đồ họa dùng 4.0.0-rc.1. Cài V2 trước. Examples và Graphics độc lập với nhau.

Sau Setup, dừng Start và mở PowerShell ở thư mục chứa Setup.bat. Thay đường dẫn mẫu, kiểm tra SHA-256 từng ZIP trước khi nhập và dừng nếu khác giá trị dưới đây.

```text
Emberfall-V2-Assets 919add6f2113f1e6cf8e45dd065f0d8535c53d8768248b3c01d6e13cb65eecc8
Studio-V3-Examples b1a3d5122f0c2dded19ff10715a52fa877b361f36c2efa3583d33396fe358e8b
Emberfall-V4-Graphics 919119868c1fc8c53fff15d7f0bca028eb77989e63043d28fc2408cf97cb65fd
```

```powershell
$dir = ".\LocalPacks"
Get-FileHash "$dir\*.zip" -Algorithm SHA256
$py = ".\.venv\Scripts\python.exe"
& $py -B Setup/import_assets.py "$dir\Emberfall-V2-Assets.zip"
& $py -B Setup/import_assets.py "$dir\Studio-V3-Examples.zip"
& $py -B Setup/import_assets.py "$dir\Emberfall-V4-Graphics.zip"
& $py -B GameAssetsV3/Scripts/main.py audit
& $py -B GameAssetsV4/Scripts/main.py enable
& $py -B GameAssetsV4/Scripts/main.py validate
& $py -B GameAssetsV4/Scripts/main.py status
```

Bỏ qua dòng nhập gói không dùng và các lệnh V4 nếu thiếu Graphics. Khi báo lỗi, dừng và kiểm tra phiên bản, phụ thuộc và checksum. Trình nhập kiểm manifest và từng tệp, cho phép nhập lại gói nguyên vẹn. Giữ nguyên nội dung Packs.

Để quay về đồ họa cũ, chạy `& $py -B GameAssetsV4/Scripts/main.py disable`. Khi không còn tác vụ chạy, chuyển thư mục con tương ứng trong Packs ra thư mục sao lưu riêng chưa có bản trùng tên. Tháo Graphics và Examples trước khi tháo V2. Giữ nguyên Input, Output và phiên làm việc. Để phục hồi, nhập lại theo thứ tự trên.
