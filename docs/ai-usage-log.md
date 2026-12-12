# Nhật ký dùng AI

Mỗi dòng ứng với một lần dùng AI cho một gói việc trong [completion-plan.md](completion-plan.md). Ghi nối thêm vào cuối bảng, không sửa dòng của người khác.

| Ngày | Gói | Người làm | Công cụ | Prompt / yêu cầu | Kết quả AI | Người duyệt | Quyết định | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-12 | W0 | Huy | Claude | Rà soát tài liệu môn học và repo, đối chiếu rubric, lập lộ trình hoàn thiện | Phân tích khoảng trống, lộ trình 4 gate, kế hoạch W0–W10, phân luồng hai agent | Huy | Chấp nhận; bỏ đề xuất xoá nhánh cũ | docs/completion-plan.md |
| 2026-12-12 | W0 | Huy | Claude | Chạy lại toàn bộ test tự động trên clone sạch | 368/368 đạt; phát hiện lock file backend lệch khi dùng npm 10 | Huy | Chờ duyệt PR W0 | docs/evidence/w0-regression-2026-12-12.md |
| 2026-12-12 | W7 | Huy | Claude Code | Issue #48: Dockerfile, docker-compose.yml, CI GitHub Actions; giữ nguyên mã ứng dụng ([prompt](../chapter-10-mini-capstone/prompts/W7-docker-ci.prompt.md)) | Compose dạng pod dùng chung loopback, db-init chạy migration và seed, CI 4 job, smoke test; bắt 1 lỗi ở smoke test | Huy | Chờ duyệt PR W7 | docs/evidence/w7-docker-ci.md |
| 2026-12-12 | W1 | Huy | Claude Code | Issue #41: viết project-context.md cho phiên AI và kiểm bằng phiên AI mới ([prompt](../chapter-02-prompt-engineering/prompts/generate-project-context.prompt.md)) | project-context.md, GUIDELINE, README chương 2; phiên mới (0 công cụ) trả lời đúng 3/3; phát hiện context chưa nói PM chủ động đánh giá lại rủi ro, đã sửa | Huy | Chờ duyệt PR W1 | chapter-02-prompt-engineering/README.md |
| 2026-12-12 | W2-A | Huy | Claude Code | Issue #42: prompt và lỗi AI cho chương 1, 2, 5 chỉ từ bằng chứng trong repo ([prompt P5.1](../chapter-05-ai-for-software-design-architecture/prompts/P5.1-audit-ai-evidence.prompt.md)) | Prompt P5.1 cho chương 5; chuẩn hoá P1.1 chương 1; 5 lỗi AI mới (tổng 6 lỗi luồng A); loại sổ C5-CONFLICT vì là drift tài liệu, không phải lỗi AI | Huy | Chờ duyệt PR W2-A | docs/ai-errors-caught.md |
