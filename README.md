# Codex 3D Game Asset Studio

**Dựng chi tiết** có ba mẫu khởi đầu, Pháp sư, Du hiệp và Cung thủ elf. Chọn nghề, vũ khí, diện mạo và clip rồi bấm **Tạo 3D**. **Vũ khí fantasy** tạo trượng, đại kiếm hoặc cung riêng. **Dựng nhanh** dùng quy trình công thức qua ảnh của Core.

**Dựng theo ảnh với Codex** tạo phiếu chờ. Người dùng hoặc Codex xem ảnh và viết cấu hình hình học. Studio đọc cấu hình và chạy Blender cục bộ. [Tạo nhân vật từng bước](Documentation/Character.md) có ví dụ cấu hình, quy tắc ghép và giới hạn.

## Studio Windows 4.6.0-rc.3

1. Cài Python 3.11 x64 và Blender 5.3.x. Giải nén toàn bộ ZIP vào thư mục mới có quyền ghi.
2. Chạy **Setup-Studio.bat** một lần. Cần mạng để tải Pillow 12.3.0 nếu chưa chuẩn bị wheel.
3. Mở **Studio.bat**, để cửa sổ đó mở. Nhấn **Dựng hải đăng mẫu**, kéo xoay rồi chọn **Tải GLB**. Mở **Thư viện** để tìm lại kết quả.
4. Dùng **Stop-Studio.bat** để dừng. Dữ liệu ở trên máy. Không cần Node.js, tài khoản hay khóa API.

[Xem hướng dẫn Studio](Documentation/Studio.md) · [Khắc phục lỗi](Documentation/Troubleshooting.md) · [Nâng cấp](Documentation/Upgrade.md)

## Core độc lập

[Tiếng Việt](README.md) · [English](README_EN.md) · Windows x64 · [Python 3.11](https://www.python.org/downloads/windows/) · [Blender 5.3.x](https://www.blender.org/download/) · 4.5.0-rc.2

Dựng cảnh Blender và mô hình GLB trên máy. QuickStart tạo hải đăng từ hình học. Badge in ảnh lên huy hiệu. Các nhóm khác dùng công thức JSON và ảnh tham chiếu, chưa tự suy ra hình khối từ ảnh.

<p align="center"><img src="Media/beacon.png" width="300" alt="QuickStart · Coastal beacon"> <img src="Media/compass.png" width="300" alt="Badge · Compass"></p>

## QuickStart

Giải nén vào thư mục mới có quyền ghi. Mở PowerShell ở đó và chạy từng dòng. Setup cần mạng để cài Pillow 12.3.0 hoặc wheel ngoại tuyến. Dừng nếu gặp lỗi. QuickStart chạy độc lập, không cần ảnh, gói bổ sung hay Codex.

~~~powershell
.\Setup.bat
.\Doctor.bat
.\QuickStart.bat
~~~

Mở preview.png, source.blend và model.glb ở thư mục dưới đây. Start.bat theo dõi Input. Generate.bat chạy một lượt. Chỉ dùng ảnh có quyền sử dụng và chia sẻ.

**Output/Items/coastal_beacon/v001/**

[Hướng dẫn từng bước](Documentation/Guide.md) · [JSON](capabilities.json) · [CLI](Documentation/Architecture.md) · [FAQ](Documentation/Troubleshooting.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Dependencies](Documentation/Dependencies.md)
