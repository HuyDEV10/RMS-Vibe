# P9.1 — Hướng dẫn người dùng và developer (issue #47)

- Loại: PRIMARY
- Raw prompt: câu lệnh mở đầu có sẵn trong issue #47 (W6), tóm lược: "Bạn là agent của Nguyễn Văn Khang, luồng B. Nhiệm vụ phiên này: issue #47 — W6 — Chapter 9: hướng dẫn người dùng và developer. Làm đúng checklist 'Việc cần làm' trong issue. Chỉ làm đúng mục này. Không thêm tính năng, không đổi schema, API hay mô hình AI. Dừng lại chờ người duyệt trước khi commit."
- Vấn đề của raw prompt:
  - Không nêu tiêu chí đối chiếu mã, nên tài liệu có thể chép lệnh, biến env và quyền theo vai trò từ walkthrough cũ mà không kiểm.
  - Không có bước duyệt dàn ý, nên sai hướng chỉ lộ ra sau khi đã viết xong hai tài liệu dài.
  - Không nói ranh giới việc của Huy (làm theo developer-guide trên clone sạch), dễ bị tự đánh dấu "đạt".
  - Không phân biệt lệnh Windows và macOS dù walkthrough hiện có nghiêng về Windows.
- Input đính kèm:
  - `AGENTS.md`, `.specify/memory/constitution.md`, `docs/completion-plan.md` (cả mục 6), `COURSE_PROGRESS.md`, issue #47: quy tắc và phạm vi.
  - `chapter-09-ai-technical-documentation/docs/product-walkthrough.md`, `README.md` (mục Chạy dự án), `scripts/showcase/README.md`, `backend/.env.example`: nguồn tài liệu cũ, phải đối chiếu với mã.
- Công cụ / skill: Claude Code
- Interaction mode: execute-and-verify, có cổng duyệt dàn ý trước khi viết
- Refined prompt (nguyên văn do Khang cung cấp ngày 2026-12-13, đã bỏ ngắt dòng):

  ```text
  Bạn là agent của Nguyễn Văn Khang (GitHub khgngx), luồng B trong docs/completion-plan.md.
  Bạn đang làm việc trong repo RMS-Vibe (đồ án CS2028).
  ĐỌC TRƯỚC: AGENTS.md, .specify/memory/constitution.md, docs/completion-plan.md (cả mục 6), COURSE_PROGRESS.md và issue #47.
  NHIỆM VỤ: issue #47 (W6, Chapter 9). Viết trong chapter-09-ai-technical-documentation/:
  1. docs/user-guide.md: theo 3 vai trò PM, HR, DEV. Mỗi vai trò có đăng nhập, màn chính, thao tác chính, lỗi thường gặp.
  2. docs/developer-guide.md: Node 24, Python 3.12, MariaDB, cấu hình env, migration, seed, chạy 3 dịch vụ, chạy test, quy ước nhánh và commit theo completion-plan.
  3. Cập nhật trạng thái trong README.md của chương 9.
  ĐẦU VÀO: chapter-09-ai-technical-documentation/docs/product-walkthrough.md, README.md (mục Chạy dự án), scripts/showcase/README.md, backend/.env.example.
  NGUYÊN TẮC
  - Lệnh, biến env, tên màn hình và quyền theo vai trò phải đối chiếu với mã nguồn. Nếu tài liệu cũ lệch mã thì theo mã và báo cho tôi điểm lệch.
  - Ghi rõ bước nào đã chạy thật, bước nào mới đọc từ mã. Walkthrough hiện có nghiêng về Windows, nên phân biệt lệnh Windows và macOS, không đoán lệnh chưa kiểm được.
  - Không ghi mật khẩu hay secret. Không sửa mã nguồn, schema, API, mô hình AI.
  - Không ghi việc trước 10/12/2026 cho nhóm hiện tại; milestone 001–012 là phần nền kế thừa.
  - Chỉ sửa file thuộc luồng B; file dùng chung chỉ nối thêm dòng. Không sửa COURSE_PROGRESS.md.
  CÁCH LÀM
  - Tạo nhánh khang/w6-guides từ origin/main mới nhất.
  - Trình dàn ý hai tài liệu và chờ tôi duyệt trước khi viết.
  BẰNG CHỨNG
  - Lưu prompt này vào chapter-09-ai-technical-documentation/prompts/p9-1-user-dev-guide.prompt.md theo mẫu mục 6. Raw prompt là câu lệnh mở đầu trong issue #47, refined prompt là prompt này.
  - Nối một dòng vào docs/ai-usage-log.md. Nếu phát hiện AI sai, ghi vào docs/ai-errors-caught.md.
  KẾT THÚC
  - Kiểm git diff --check và các liên kết đã thêm. Báo Passed / Not run / Blocked kèm output.
  - Bước "Huy làm theo developer-guide trên clone sạch" ghi là chờ Huy, không tự đánh dấu đạt.
  - Dừng chờ tôi duyệt trước khi commit. PR ghi "Closes #47" và "Refs #43", gắn HuyDEV10 làm reviewer. Nếu bước của Huy chưa xong thì dùng "Refs #47".
  - Không tự chốt gate.
  ```

  _Ghi chú trung thực:_ phần "Insight" và lời nhắc đi kèm bản gửi (không thuộc prompt) bị bỏ ra. Lời nhắc đó nêu một điểm Khang còn phải tự quyết trước khi chạy: developer-guide viết cho hệ điều hành nào trước (Khang dùng macOS, walkthrough cũ nghiêng về Windows). Prompt chưa chứa dòng quyết định này.
- Approval gate: Khang duyệt dàn ý hai tài liệu trước khi viết; Huy review PR và chạy developer-guide trên clone sạch.
- Output mong đợi: `chapter-09-ai-technical-documentation/docs/user-guide.md`, `docs/developer-guide.md`, cập nhật `README.md` chương 9.
- Kết quả thực tế: **chưa có.** Prompt đã được soạn (2026-12-13) nhưng chưa chạy tại thời điểm lưu file này. Kết quả, điểm AI sai và bằng chứng kiểm sẽ được thêm sau khi chạy ở issue #47. Cho tới lúc đó prompt này chưa thoả tiêu chí "prompt thật đã dùng" của issue #43.
