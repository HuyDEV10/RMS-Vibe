# P7.1 — Review mã có AI hỗ trợ trên 3 module

- Loại: PRIMARY
- Raw prompt: "hãy giải quyết issues 43 45 đi, rồi tạo ra 1 pull request" (Khang, 2026-12-12, nói chung cho hai issue; phần W4 là issue #45)
- Vấn đề của raw prompt: không nêu module nào cần review, không nêu mức độ (P0/P1/P2), không cấm refactor trong feature freeze, không nói ai là người quyết định.
- Input đính kèm:
  - `AGENTS.md`, `.specify/memory/constitution.md` — quy tắc làm việc và giới hạn báo cáo (điều IX, XIII, XIV)
  - `docs/completion-plan.md` — feature freeze, luồng B, mẫu prompt
  - `docs/playbooks/start-task.md` — các bước bắt đầu việc
  - issue #45 — danh sách việc và điều kiện xong
  - `backend/src/auth`, `backend/src/projects/allocations`, `frontend/src/projects` — mã cần review
- Công cụ / skill: Claude Code (Sonnet 5.5); skill `start-task`
- Interaction mode: inspect-and-report
- Refined prompt:
  > Bạn là agent của Nguyễn Văn Khang (luồng B). Nhiệm vụ: issue #45 — review mã có AI hỗ trợ trên 2–3 module, chỉ ghi phát hiện, không refactor vì đang feature freeze.
  > Đọc đủ từng file trước khi nêu phát hiện. Mỗi phát hiện phải có `file:dòng` lấy từ mã thật, mức P0/P1/P2, AI đề xuất gì, và cột "Quyết định của người" để trống chờ Khang. Phân biệt rõ "đã xác minh từ mã" và "giả thuyết chưa tái hiện".
  > Khi một giả thuyết bị mã bác bỏ, ghi lại vào danh sách lỗi AI đã bắt, không xoá.
  > Nếu có P0 thì nêu để mở issue hotfix riêng. Chạy `npm test` và `npm run lint` ở cả hai phía và báo Passed / Not run / Blocked kèm kết quả. Không commit trước khi người duyệt.
  >
  > _Ghi chú trung thực:_ phần trích dẫn trên là bản tóm lược từ câu lệnh mở đầu trong issue #45 và cách phiên được thực hiện; không phải bản ghi nguyên văn của từng lượt trao đổi.
- Approval gate: Khang đọc từng dòng trong `docs/code-review-record.md` và điền cột quyết định; Huy review PR.
- Output mong đợi: `chapter-07-ai-code-review-refactoring/docs/code-review-record.md`
- Kết quả thực tế:
  - 15 phát hiện: 0 P0, 2 P1 (F-01, F-02), 13 P2.
  - AI đưa ra 3 giả thuyết sai ban đầu, đều bị mã bác bỏ hoặc hạ mức (xem mục 4 của hồ sơ và `docs/ai-errors-caught.md`).
  - Test: Frontend 75/75, Backend 223/223, cả hai lint exit 0 (2026-12-12). e2e **Not run**.
  - Link PR: cập nhật khi mở PR.
