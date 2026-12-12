# Lỗi AI đã bắt được

Ghi các đề xuất sai của AI mà nhóm phát hiện qua kiểm chứng. Ghi nối thêm vào cuối bảng. Cột "Nguồn" phân biệt lỗi thuộc phần nền kế thừa (milestone 001–012) với lỗi nhóm hiện tại tự bắt từ 10/12/2026.

| Ngày | Gói | AI đề xuất | Sai ở đâu | Cách phát hiện | Cách sửa | Nguồn |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-12 | W7 | Smoke test Docker coi đánh giá rủi ro đạt chỉ khi dự án **đầu tiên** trả `status: scored` | Dự án đầu tiên trong seed showcase không có task đến hạn trong cửa sổ đánh giá. AI Service trả `no_tasks_due_in_window`, một kết quả hợp lệ, nên test báo Failed sai | Chạy `scripts/docker/smoke-test.sh` trên stack thật, đọc phản hồi API | Thử lần lượt từng dự án của PM tới khi có dự án được chấm điểm; chỉ báo Failed khi không dự án nào được chấm | Nhóm hiện tại |
