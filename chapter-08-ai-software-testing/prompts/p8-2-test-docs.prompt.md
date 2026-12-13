# P8.2 — Tách chiến lược và báo cáo kiểm thử chương 8 (W5)

- Loại: EXECUTE
- Raw prompt: "tiếp tục cho tôi tạo ra PR" (Khang, 2026-12-13), sau khi #45 đã có PR. Agent chọn issue tiếp theo là #46 và dùng "Câu lệnh mở đầu cho agent" của issue #46.
- Vấn đề của raw prompt: không nêu issue nào, không nêu số liệu lấy từ đâu. Rủi ro: chép lại con số cũ (364, 368) như lần chạy mới; xóa lịch sử milestone khi "rút gọn" README; làm hỏng liên kết từ file khác.
- Input đính kèm: issue #46; `docs/evidence/w0-regression-2026-12-12.md`; README chương 8; `.github/workflows/ci.yml`; `backend/package.json`, `frontend/package.json`; `backend/test/`; log CI run `49059029067`.
- Công cụ / skill: Claude Code (Opus 5.5), skill `rms-pr-workflow` (chia nhiều PR nhỏ).
- Interaction mode: execute-and-verify, có approval gate trước khi chuyển nội dung.
- Refined prompt:
  > Làm issue #46 thành ba PR xếp chồng: (1) `docs/test-strategy.md` mô tả các tầng test **đang có trong repo**, đối chiếu số file và cấu hình thật; (2) `docs/test-report.md` với số liệu **chạy lại hôm nay**, kèm lệnh, ngày, commit, môi trường, tách lần chạy của nhóm hiện tại với bằng chứng kế thừa; mục nào không chạy ghi `Not run` kèm lý do; (3) rút gọn README chương 8, không xóa lịch sử. Trước khi chuyển nội dung, tìm mọi liên kết từ file khác trỏ vào anchor của README và hỏi Khang cách xử lý. Không sửa mã nguồn. Nếu test không đạt, ghi đúng như quan sát.
  >
  > _Ghi chú trung thực:_ bản tóm lược của agent từ raw prompt và câu lệnh mở đầu của issue #46, không phải bản ghi nguyên văn.
- Approval gate: Khang chọn cách xử lý 70 liên kết vào anchor ("chuyển, giữ tiêu đề làm cầu nối"); Huy review ba PR.
- Output mong đợi: hai file mới, README rút gọn, lịch sử milestone giữ nguyên văn ở file riêng.
- Kết quả thực tế (2026-12-13):
  - PR #73 (chiến lược), #74 (báo cáo), PR 3/3 (README, `verification-history.md`, prompt này).
  - Lần chạy: 368/368 đạt; HTTP E2E chập chờn 3/23 lần trên macOS; checksum artifact AI chỉ khớp sau chuẩn hóa CRLF.
  - Phát hiện lỗi AI B-08: các PR trước ghi HTTP E2E "cần MySQL" mà không chạy thử.
  - README chương 8 từ khoảng 67 nghìn còn khoảng 9,7 nghìn ký tự. Kiểm bằng script: 70/70 liên kết vào anchor và 33/33 cầu nối còn đúng.
  - Không làm mục tùy chọn "2–3 kịch bản Playwright": repo dùng Chrome qua DevTools Protocol, không có Playwright; thêm dependency cần quyết định riêng.
