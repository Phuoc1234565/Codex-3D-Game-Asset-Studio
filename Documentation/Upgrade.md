# Nâng cấp từ V3, V3.5 hoặc V4

Dừng Studio và Watch, sau đó sao lưu thư mục cũ. Giải nén RC3 vào thư mục mới. Không chép đè RC2. Dùng Setup-Studio.bat, thử hải đăng và [tạo cung thủ](Character.md) trước khi chuyển dữ liệu.

## Từ 4.5 lên 4.6

Dừng Watch và sao lưu toàn bộ bản cũ. Giải nén Studio sang thư mục mới, chạy Setup-Studio.bat và thử hải đăng. Muốn đọc thư viện cũ, dùng bản giải nén mới khác và sao chép Input, Output có metadata cùng cấu trúc tương đối trước khi tạo mẫu. Chỉ sao chép khi chưa có dữ liệu trùng tên. Kiểm tra mã băm và giữ bản cũ. Không chuyển .venv, Work, khóa hoặc cấu hình máy. Nhập lại gói hợp lệ theo [Packs45](Packs45.md). Để quay lại, chạy Stop-Studio.bat rồi dùng năm BAT trong bản cũ.

Giữ nguyên bản cũ và các phiên làm việc. Cài V4.5 trong thư mục mới. Thử QuickStart, nhập lại [gói tùy chọn](Packs45.md) rồi sao chép từng nhóm tham chiếu được phép. Kiểm tra [schema](Recipes.md) trước khi bật Start. Hàng đợi có ID và catalog nội bộ riêng. Dùng CLI cũ trong bản sao khi cần ID gốc. Đối chiếu rig, socket, Action, GID, loadout và bản đồ trước khi chuyển. Để quay lại, dừng Watch, tắt Graphics bằng disable rồi mở bản cũ. Tránh chép đè catalog, Work, Input hoặc Output.
