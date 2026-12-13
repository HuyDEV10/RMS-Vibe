# P8.3 — Soạn kịch bản kiểm thử screen reader cho 3 luồng chính

- Loại: TEST DESIGN
- Raw prompt: "hãy tiếp tục với Is tiếp theo" (Khang, 2026-12-13), sau khi AI liệt kê các issue còn lại và chọn #63 vì là issue duy nhất không bị chặn
- Vấn đề của raw prompt: không nói AI làm tới đâu. Rủi ro lớn nhất là AI tự ghi `Passed` dựa trên đọc mã hoặc cây trợ năng, trong khi #63 yêu cầu người thao tác thật với screen reader.
- Input đính kèm: issue #63; `chapter-04-ai-for-product-design/docs/human-design-review.md` (screen reader `NOT RUN`); mã của 3 luồng: `frontend/src/auth/LoginView.tsx`, `frontend/src/projects/ProjectWhatIfSimulation.tsx`, `frontend/src/projects/ProjectDecisionControls.tsx`, `frontend/src/dev-workspace/DevTasks.tsx`
- Công cụ / skill: Claude Code (Opus 5.5), skill `rms-pr-workflow`
- Interaction mode: draft-then-human-execute
- Refined prompt:
  > Viết `chapter-08-ai-software-testing/docs/accessibility-test-report.md` cho issue #63: môi trường VoiceOver trên macOS, kịch bản từng bước cho 3 luồng (đăng nhập; PM chạy What-if và ACCEPT; DEV đổi trạng thái Task). Mỗi bước có câu mong đợi lấy từ mã, kèm file:dòng đã mở để kiểm. Cả 3 luồng ghi `Not run` cho tới khi Khang chạy VoiceOver thật. Điểm nghi ngờ từ đọc mã ghi riêng là giả thuyết, không tính là lỗi. Không sửa mã; lỗi tìm được mở issue riêng.
  >
  > _Ghi chú trung thực:_ bản tóm lược từ issue #63 và quy trình `rms-pr-workflow`, không phải bản ghi nguyên văn.
- Approval gate: Khang chạy VoiceOver theo kịch bản và tự điền mục 4 của báo cáo; Huy review PR.
- Output mong đợi: báo cáo có kịch bản (PR 1, `Refs #63`); kết quả thật và issue cho từng lỗi (PR 2, `Closes #63`)
- Kết quả thực tế (PR 1, 2026-12-13):
  - Kịch bản 3 luồng, 22 bước, mỗi bước có file:dòng. AI mở lại từng dòng được dẫn trước khi commit và sửa 4 tham chiếu lệch (`LoginView.tsx` 56→59, 84→88, 127-129→128-130; thêm nguồn heading `Card.tsx:38`).
  - 5 giả thuyết từ đọc mã (H-1 đến H-5), chưa kiểm.
  - Kiểm thử screen reader: **Not run**, chờ Khang.
