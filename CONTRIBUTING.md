# Đóng góp cho Codex-3D-Game-Asset-Studio

Dùng một clone riêng trên Windows. Tạo nhánh ngắn theo mục tiêu, ví dụ `git switch -c fix/inbox-retry`. Đọc [kiến trúc](Documentation/Architecture.md) và [quy tắc cho Codex](AGENTS.md). Giữ nguyên ID, phiên bản hợp lệ và dữ liệu đã có của người dùng.

## Tái hiện và kiểm tra

Chạy từng dòng trong PowerShell ở gốc clone. Dừng ở bước báo lỗi.

~~~powershell
.\Setup.bat --non-interactive
.\Doctor.bat --non-interactive
.\.venv\Scripts\python.exe -B -m pip check
.\.venv\Scripts\python.exe -B Tests/test_inbox.py
.\QuickStart.bat --non-interactive
git status --short
git diff --check
~~~

- Với thay đổi hàng đợi, làm [bài thực hành](Documentation/Guide.md), thử lại ảnh trùng, JPEG bị cắt, tệp có dấu, thay JSON và khởi động lại. Đảm bảo tệp đã sửa tay vẫn còn.
- Với thay đổi mô hình, kiểm tra preview, mở lại BLEND và nhập GLB trong cảnh sạch. Ghi thông số được kiểm và giới hạn của phép thử. Với gói, thử nhập lại và kiểm catalog trên bản sao.
- Dùng đường dẫn tương đối, UTF-8, Python 3.11 và tên lệnh ổn định. Khi đổi công thức, cập nhật capabilities.json, tài liệu cả hai ngôn ngữ và kiểm thử liên quan.

## Gửi thay đổi

Chọn từng tệp bằng `git add -- <tệp>`. Xem `git diff --cached --stat` và `git diff --cached --check`. Trong đề xuất, mô tả lỗi, bước tái hiện, kết quả trước và sau, môi trường và phạm vi chưa kiểm. Chỉ dùng ảnh có quyền chia sẻ, xóa metadata và đường dẫn cá nhân. Không gửi Input, Output, Packs, ZIP, token, hồ sơ Blender hay log nguyên bản. Trao đổi riêng với chủ dự án khi phát hiện dữ liệu nhạy cảm. Thống nhất quyền sử dụng trước khi gửi tài nguyên bên thứ ba.
