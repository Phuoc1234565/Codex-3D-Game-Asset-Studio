# Điều phối tác vụ

Xem [quy tắc dự án](../AGENTS.md) và [hợp đồng V3](../GameAssetsV3/Config/contracts/v3.json). Codex điều phối các tác nhân khi môi trường hỗ trợ. CLI chạy được độc lập.

1. Tác nhân chính đối chiếu nguồn, ID, rig, socket, Action và phiên bản. Ghi plan với đầu vào, hash, phụ thuộc, tiêu chí kiểm tra và một chủ sở hữu cho mỗi đầu ra.
2. Bắt đầu tối đa ba tác nhân phụ độc lập. Mỗi lần thử ghi riêng trong `GameAssetsV3/Work/runs/<run>/tasks/<task>/<attempt>/` với inputs, work, tmp, logs và out. Dùng bản sao kiểm hash. Mỗi lần chỉ chạy một Blender nặng qua hàng đợi chung.
3. Dùng khóa `control.locks` cho tài nguyên và đường dẫn ghi. Khi bận, chờ hoặc ghi blocked. Không xóa khóa dựa trên thời gian. Không ghép hai BLEND bằng Git.
4. Nộp result.json gồm thông tin task, hash đầu vào và đầu ra tương đối, phụ thuộc, tests, warnings, trạng thái và đề xuất. Tác nhân chính loại bản gửi trễ, sai nguồn, thiếu tệp hoặc trùng tên khác nội dung.
5. Chạy QA trên staging, đặt phiên bản mới rồi cập nhật catalog dưới khóa. Chỉ tác nhân chính tích hợp. Giữ phiên bản đã hoạt động nếu kiểm tra thất bại.

Sau gián đoạn, dùng `status`, xem nhật ký và đối chiếu hash trước khi chạy `resume --id <id>` cho build. Dùng lại đúng lệnh cho render khi nguồn và tùy chọn còn khớp.
