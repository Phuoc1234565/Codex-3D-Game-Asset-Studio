# Emberfall V4

Mở từ thư mục chứa GameAssetsV4. Đọc README và PROGRESS nếu có. Tại Core đã giải nén dùng hướng dẫn của repo. Kiểm tra bằng `python -B GameAssetsV4/Scripts/main.py status`. Mọi ví dụ dưới đây truyền đối số cho cùng điểm vào, mặc định seed 417. Dùng Blender 5.3 và GCC hoặc Clang với FAST_CC khi render nhanh. Tất cả build ở Work/builds riêng, lưu state.json. Dùng resume với cùng nhóm, seed và profile. Không đổi file đang dùng, không sửa gói đã cài.

| Lệnh ngắn | Cách làm |
|---|---|
| Chỉ làm lại tán cây khu rừng, giữ nguyên đường đi và vị trí quái. | Sửa hình tán của pine và oak trong bản sao flora.py. Giữ tên, gốc, số mẫu và seed. Dùng build --group garden rồi build --group world. So decorations.json, các lớp kỹ thuật và 9 đường. |
| Cho Art Director so sánh slime trước và sau ở góc chơi. | Dùng preview và review. Đối chiếu cặp play tại 412 và close tại 464, kiểm mắt, kiếm, bóng và nhịp. Người duyệt chỉ ghi phiếu, tách người dựng. |
| Đổi bờ suối sang đá cuội và cỏ lau, kiểm tra cầu rồi render lại. | Sửa nhánh bank trong world.py, giữ mask đường, thử preview rồi render --profile Balanced. Xem 343–345 và chạy audit_map.py trên thư mục mới. |
| Tạo Goblin King dùng bộ trang bị V3 tương thích, giữ goblin cũ. | Kiểm bone Club và Arm.R, chỉ gắn item có mapping, giữ ID khác. Bản có sẵn dùng trang bị riêng theo xương goblin, chưa có adapter trang bị người. Dùng build --group monsters. Kiểm Boss ở cảnh riêng. |
| Xuất bản Balanced và so sánh hiệu năng với bản gốc. | Dùng build --group world --profile Balanced --seed 417. Đọc QA/performance.json và các cặp 960 × 540. Chỉ đổi chỉ mục cục bộ sau kiểm tra và duyệt. |

Agent chính cấp task, run, attempt, bản hợp đồng và checksum. Tách thư mục riêng, ghi result.json, xác minh đầu vào và đầu ra trước ghép. Tối đa ba agent phụ và một lượt Blender nặng cùng lúc, dùng control.locks. Kiểm tra ảnh trước và sau khi cài. Không push hoặc phát hành.
