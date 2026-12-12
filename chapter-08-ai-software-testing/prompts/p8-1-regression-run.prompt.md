# P8.1 — Chạy test và lint để làm bằng chứng cho phiên review

- Loại: REVIEW GATE
- Raw prompt: "hãy giải quyết issues 43 45 đi, rồi tạo ra 1 pull request" (Khang, 2026-12-12)
- Vấn đề của raw prompt: không nói chạy lệnh nào, không nói ghi kết quả ra sao. Dễ dẫn tới câu "test đều pass" mà chưa chạy, hoặc dùng số liệu cũ.
- Input đính kèm: issue #45 mục "Lệnh kiểm chứng" (`npm test`, `npm run lint` cho frontend và backend); `backend/package.json` — để biết `test:e2e` là lệnh riêng
- Công cụ / skill: Claude Code (Sonnet 5.5)
- Interaction mode: execute-and-verify
- Refined prompt:
  > Chạy `npm test` và `npm run lint` ở `frontend/` và `backend/`. Lấy số liệu từ lần chạy này, ghi ngày, môi trường (Node, npm) và exit code. Không dùng số liệu cũ. Lệnh nào không chạy (ví dụ e2e cần MySQL) thì ghi `Not run` kèm lý do. Hành vi không được đổi, nên không sửa mã nguồn trong phiên này.
  >
  > _Ghi chú trung thực:_ bản tóm lược từ mục "Lệnh kiểm chứng" của issue #45, không phải bản ghi nguyên văn.
- Approval gate: Khang xem bảng kết quả trong `chapter-07-ai-code-review-refactoring/docs/code-review-record.md` mục 6.
- Output mong đợi: bảng "Bằng chứng chạy" ở hồ sơ review Chapter 7
- Kết quả thực tế (2026-12-12, Node v24.15.0, npm 12.0.2):
  - Frontend `npm test`: 75 pass, 0 fail. `npm run lint`: exit 0.
  - Backend `npm test`: 26 file, 223 test đạt. `npm run lint`: exit 0.
  - `npm run test:e2e`: **Not run**.
  - Giới hạn: kết quả này không thay thế số liệu hồi quy của W0 (`docs/evidence/w0-regression-2026-12-12.md`, chạy trên clone sạch và gồm cả ai-service).
