# Kiến trúc và hợp đồng dữ liệu V4.5

[Trang chính](../README.md) · [English guide](Guide_EN.md) · [Hướng dẫn](Guide.md)

~~~mermaid
flowchart LR
  A["Setup / Doctor"] --> B[".venv và Blender"]
  I["Input"] --> Q["Start hoặc Generate"]
  Q -->|thiếu JSON| R["Output/Requests"]
  R -->|người dùng tạo JSON| I
  Q -->|huy hiệu| S["badge"]
  Q -->|công thức| T["pipeline V3"]
  S --> V["Kiểm tra và ghi phiên bản"]
  T --> V
  V --> O["Output và current.json"]
  Q --> E["Output/Errors"]
~~~

## Điểm vào

| Thành phần | Vai trò | Phụ thuộc |
|---|---|---|
| [launch45.py](../Setup/launch45.py) | Chọn trình thông dịch, tạo thư mục và chuyển lệnh BAT | Windows, Python 3.11 x64, venv và pip |
| [doctor.py](../Setup/doctor.py) | Thử ghi, mã hóa ảnh và chạy probe Blender | [Pillow 12.3.0](../requirements.txt), NumPy đi kèm Blender 5.3.x |
| [queue45.py](../Setup/queue45.py) | Gom ảnh, kiểm công thức, quản lý trạng thái, xuất phiên bản | [capabilities.json](../capabilities.json), [control.py](../GameAssetsV3/Scripts/control.py) |
| [CLI V3](../GameAssetsV3/Scripts/main.py) | Dựng, kiểm clip, xuất mô hình | [Hợp đồng V3](../GameAssetsV3/Config/contracts/v3.json), gói theo chức năng |
| [CLI V4](../GameAssetsV4/Scripts/main.py) | Bật, kiểm tra và dựng đồ họa Emberfall | V2 và Graphics, công cụ nâng cao theo tác vụ |

Setup chỉ cài wheel vào .venv. Doctor đọc biến V3_BLENDER và cấu hình riêng. Có thể dùng `--blender` với đường dẫn đầy đủ trong một lần chạy. Đặt FAST_CC cho gcc hoặc clang khi quy trình yêu cầu biên dịch C. Đặt ffmpeg và ffprobe trong PATH cho video. Không thêm bpy hay NumPy của Blender vào requirements.txt.

## Từ nguồn đến phiên bản

1. Watch quét các nhóm trong [danh sách hỗ trợ](../capabilities.json). Tệp tạm, ẩn và liên kết bị bỏ qua. Bộ ảnh nhiều góc dùng chung tên cơ sở hoặc thư mục và `item.json`. Không đặt hai nhân vật trong cùng một thư mục con dùng chung JSON.
2. ID gồm nhãn rút gọn và hậu tố tạo từ đường dẫn tương đối cùng chế độ góc nhìn. Thay tên hay chuyển thư mục có thể tạo ID mới. Dấu vân tay nội dung quyết định việc xử lý lại. Kiểm tra hash ngăn ghi đè bản dựng đã bị sửa thủ công.
3. Hàng đợi giữ `GameAssetsV3/Work/inbox/state.json`. Các trạng thái gồm `waiting`, `needs_analysis`, `running`, `done`, `failed`. Chỉ chạy một trình quản lý hàng đợi trên một bản cài. Không xóa khóa của tiến trình đang chạy.
4. Sau kiểm tra, mỗi thư mục `Output/<nhóm>/<id>/vNNN/` có `source.blend`, `model.glb`, `preview.png` và `metadata.json`. Đối chiếu từng tệp liệt kê trong `sha256` bằng đường dẫn tương đối tính từ vNNN. Đọc `current.json` ở cấp ID để chọn bản mới nhất. Chỉ dùng mã thoát chưa đủ để phát hiện phiếu đang chờ JSON.
5. Giữ nguyên Input, Output, Work và các gói của bản cũ khi nâng cấp. Ví dụ kiểm dữ liệu sau khi lấy mã sạch có trong [CONTRIBUTING](../CONTRIBUTING.md).

## Gói và tính toàn vẹn

Trình [nhập gói](../GameAssetsV3/Scripts/packs.py) kiểm tên, phiên bản, phụ thuộc, đường dẫn, kích thước và SHA-256 trước khi chuyển dữ liệu vào Packs. [packs.json](../GameAssetsV3/Config/packs.json) ghim hash của manifest bên trong ZIP. [Bảng tải](Packs45.md) ghim hash của cả ZIP. `v2_files.json` dùng riêng cho thư mục V2 cũ qua `--use-v2`. Khi đóng gói lại, kiểm các liên kết hash trong metadata và catalog rồi cập nhật hai lớp checksum tương ứng. Chỉ nhận gói từ nguồn tin cậy.

Core trong Git giữ mã, tài liệu và mẫu nhỏ. Các gói, cấu hình cục bộ, sản phẩm dựng và log đứng ngoài lịch sử. Không đưa đường dẫn từ ảnh, báo cáo Doctor hay metadata Blender vào issue công khai. Kiểm tra trong một clone riêng trước khi thay phiên bản.
