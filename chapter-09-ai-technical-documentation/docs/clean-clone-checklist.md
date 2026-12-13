# Phiếu chạy thử hướng dẫn developer trên clone sạch

Phiếu cho bước cuối của issue #47: **người chưa viết hướng dẫn** (Huy) làm theo
[hướng dẫn developer](developer-guide.md) trên một clone mới, rồi ghi lại chỗ vướng. Khang
sửa hướng dẫn theo phiếu này rồi mới đóng #47.

- Người chạy: Nguyễn Đăng Đức Huy. Người viết hướng dẫn: Nguyễn Văn Khang.
- Lệnh do Claude Code chạy trên máy Windows của Huy, theo yêu cầu của Huy. Kết quả gốc:
  bình luận của Huy trên PR #86 (cách B) và issue #47 (cách A), ngày 2026-12-13. Khang chép
  vào phiếu này, không chạy lại trên Windows.
- Khang đã chạy thử trên macOS ngày 2026-12-13 và đạt (mục 7 của hướng dẫn). Lần chạy đó
  không thay thế phiếu này.

## Cách điền

- Làm **đúng theo hướng dẫn**, không dùng kiến thức sẵn có về repo. Chỗ nào phải đoán, tra
  thêm hoặc sửa lệnh mới chạy được thì ghi vào mục 3, kể cả khi cuối cùng vẫn chạy được.
- Cột **Kết quả** ghi `Passed`, `Blocked` (không đi tiếp được) hoặc `Not run` (bỏ qua có
  chủ đích, ghi lý do).
- Không dán mật khẩu, khóa hay nội dung file cấu hình vào phiếu.

## 1. Môi trường

| Mục | Giá trị |
| --- | --- |
| Hệ điều hành | Windows 11 Home Single Language 10.0.26300 |
| Node.js | v24.24.0, bản zip portable từ nodejs.org, đã kiểm SHA-256 (máy cài sẵn Node 26 nên không dùng) |
| npm | 11.21.3 |
| Python | 3.12.10 (`py -3.12`) |
| Docker | 29.6.2; Compose 5.3.1 |
| Commit đã clone | `b9ca9ff` |
| Phần mềm diệt virus quét HTTPS | `npm ci` và `pip install` tải gói bình thường, không bị chặn |
| Ngày chạy | 2026-12-13 |

## 2. Các bước

| # | Mục hướng dẫn | Việc | Kết quả | Ghi chú |
| --- | --- | --- | --- | --- |
| C1 | 3.1 | Clone, `npm ci` và build, venv, `pip install` | Passed | Khối PowerShell mục 3.1, 149 giây, mọi lệnh exit 0 |
| C2 | 3.2 | Tạo container `mariadb:10.4` | Passed | `docker run` chạy nguyên văn; mật khẩu đặt bằng biến môi trường thay cho `Read-Host` (V3) |
| C3 | 3.2 | Kiểm instance | Passed | `10.4.34-MariaDB`, `utf8mb4_general_ci`; dùng `docker exec -e MYSQL_PWD=…` thay cho `-it … -p` (V3) |
| C4 | 3.3 | Tạo file cấu hình theo bảng biến | Passed | 14 biến; khóa 43 ký tự; `git status` không hiện file. Có bẫy BOM (V4) |
| C5 | 3.4 | Migration và seed | Passed | Chạy nguyên văn: 11 migration, seed 4 tài khoản, 7 dự án, 18 Task |
| C6 | 3.5 | AI Service `/health` | Passed | Lệnh `Select-String` lấy `RISK_SERVICE_TOKEN` chạy đúng; `{"status":"ok"}` |
| C7 | 3.5 | Backend `/health` | Passed | `{"status":"ok"}` |
| C8 | 3.5 | Frontend | Passed một phần | `GET /` trả 200; **chưa mở trình duyệt** |
| C9 | 3.5 | Đăng nhập 3 vai trò | Passed qua API | `pm@`, `hr@`, `dev@` qua proxy với `Origin` đúng: 200; `/auth/me` trả PM, HR, DEV. Giao diện: Not run |
| C10 | 3.5 | PM đánh giá rủi ro | Passed qua API | 6 dự án; 2 `scored`, 4 `no_tasks_due_in_window`, khớp lần chạy macOS. Giao diện: Not run |
| C11 | 4 | Test và lint | Passed có điều kiện | Frontend 75/75, Backend unit 223/223, AI Service 15/15, lint sạch. HTTP E2E chạy song song lỗi do timeout; chạy tuần tự 55/55 (V7) |
| C12 | 2 | Cách A Docker Compose | Passed | Smoke 6/6; `demo-flow.mjs` 11/11; `down -v` sạch. Chạy với `COMPOSE_PROJECT_NAME=rms-ai-clean` (A2) |

## 3. Chỗ vướng

| # | Bước | Hiện tượng | Đề xuất của Huy | Đã sửa ở |
| --- | --- | --- | --- | --- |
| V1 | C1 | Khối PowerShell 3.1 thiếu `git clone` và `cd RMS-Vibe` | Thêm hai dòng | PR #89 |
| V2 | C1 | Không nói cách có Node 24 khi máy có Node khác | Gợi ý `nvm-windows`, `fnm` hoặc zip portable | PR #89 |
| V3 | C2, C3 | `Read-Host` và `docker exec -it … -p` cần terminal tương tác, chưa chạy nguyên văn | Ghi nhãn "chưa chạy nguyên văn" | PR #89 |
| V4 | C4 | Windows PowerShell 5.1 ghi UTF-8 có BOM; `node --env-file` đọc sai biến đầu tiên | Cảnh báo ở 3.3 và mục 6 | PR #89 |
| V5 | C4 | "Quyền 600" không có lệnh tương ứng trên Windows | Ghi "chỉ macOS, Linux" | PR #89 |
| V6 | C4 | Câu "PR #80 bổ sung…" đã lỗi thời | Sửa thành #82 | PR #89 |
| V7 | C11 | HTTP E2E chạy song song bị timeout (21, 27, 32/55 ca lỗi); tuần tự đạt 55/55; nguyên nhân gốc chưa xác định | Ghi vào mục 4, 6 và báo cáo kiểm thử chương 8 | PR #91 |
| A1 | C12 | `.env` trên Windows có quyền `rw-r--r--`, không phải 600 | Ghi chú ở mục 2 | PR #90 |
| A2 | C12 | Tên project Compose cố định `rms-ai`; clone mới dùng chung volume với stack cũ | Báo trước, `down -v` hoặc `COMPOSE_PROJECT_NAME` | PR #90 |
| A3 | C12 | Mục 7 chưa có kết quả cách A và bước của Huy | Cập nhật mục 7 | PR #90 và PR đóng #47 |

## 4. Kết luận

| Mục | Giá trị |
| --- | --- |
| Chạy được ứng dụng (C1–C10) | Có. C8–C10 kiểm qua API; giao diện trình duyệt Not run |
| Bước `Blocked` | Không |
| Tổng thời gian, ước lượng | Khoảng 30 phút cho cách B, gồm cả thời gian điều tra V7 |
| Người chạy xác nhận | Huy ghi "Chờ Huy xác nhận" trong bình luận gốc. Huy xác nhận khi approve PR đóng #47 |
