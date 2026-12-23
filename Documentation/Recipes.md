# Đầu vào và phiên bản

[Trang chính](../README.md) · [Danh sách nhóm](../capabilities.json)

Chỉ Items/Badge dùng pixel trực tiếp. Những nhóm khác cần ảnh tham chiếu và công thức tham số. Chất liệu, tỷ lệ và trang phục do người viết JSON lựa chọn. Chưa có suy luận hình học từ ảnh. Không dùng ảnh riêng để làm mẫu công khai.

## Đường dẫn ảnh và cấu hình

Ví dụ với Input/Weapons/practice.png, chép [practice.json](../Examples/practice.json) vào cùng thư mục. Nhiều góc dùng Input/Characters/An/front.png, side.webp, back.jpg và item.json. Mỗi thư mục kiểu này chỉ chứa một nhân vật. Giữ tên ảnh để giữ ID. ID có hậu tố theo đường dẫn, trường id trong JSON chỉ là nhãn tham khảo.

| Thư mục | recipe | Tham số |
|---|---|---|
| Characters, NPCs | humanoid | profession gồm mage, healer, warrior, tank, fighter, lancer, assassin. Chọn hat và cape kiểu boolean, hair long hoặc short |
| Items, Environment | prop | shape gồm crate, potion, tree, beacon. Ví dụ [hải đăng](../Examples/QuickStart/coastal_beacon.json) |
| Tiles | tile | Mẫu lát nền |
| Weapons | faceted_sword | blade_length từ 0.3 đến 1.6 m |
| Equipment, Monsters | Chờ phân tích | Thử CLI với gói tương thích. Chưa có công thức Watch cho hai nhóm |

Mỗi JSON UTF-8 tối đa 64 KiB có recipe và palette gồm 5–6 mã #RRGGBB. Pháp sư dùng 6 màu cho vải chính, vải phụ, kim loại, phép, tóc và da. Có thể chọn clips theo danh sách actions trong [hợp đồng](../GameAssetsV3/Config/contracts/v3.json). Mặc định chỉ Idle. sprites mặc định là mảng rỗng. Đặt sprites thành ["Idle"] với directions 8 hoặc 16 khi có GCC/Clang. Chỉ đổi sprite thì giữ hình học và clip. Ghi chú reference_analysis là đối tượng chứa các giá trị chuỗi.

Mỗi bản đạt có metadata, SHA-256, preview, nguồn và GLB. Thay ảnh hoặc JSON hợp lệ tạo phiên bản mới. Giữ bản chỉnh tay ngoài Output. Phiếu đã xử lý có chữ resolved, báo lỗi đã xử lý nằm trong Output/Errors/Resolved. Kiểm tra trạng thái mới nhất ở GameAssetsV3/Work/inbox/state.json. Để tránh đọc tệp đang chép dở, dùng đuôi .part rồi đổi tên khi chép xong.
