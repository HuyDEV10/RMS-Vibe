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
- Kết quả thực tế (chạy ngày 2026-12-13, Claude Code, Opus 5.5):
  - Quyết định của Khang trước khi viết: duyệt dàn ý; viết lệnh **macOS trước**, Windows đặt bên cạnh; **không chạy Docker**.
  - Đầu ra: `docs/user-guide.md` (PR #76), `docs/developer-guide.md` (PR #77), cập nhật README chương 9 (PR #78).
  - Bảy điểm tài liệu cũ lệch mã, báo cho Khang và ghi trong PR #77: chỉ có lệnh Windows; `--engine-strict` không có tác dụng vì `package.json` không có `engines`; `backend/.env.example` thiếu `SHOWCASE_*` và `PORT`; `SHOWCASE_ENTERPRISE_PASSWORD` không được ghi trong tài liệu; walkthrough không nhắc Docker; Homebrew không có `mariadb@10.4`; mở sai Origin bị chặn `403` ngay từ bước đăng nhập.
  - Đã chạy thật trên macOS: lệnh sinh khóa 43 ký tự; AI Service `GET /health` trả `{"status":"ok"}`; Vite `GET /` trả 200. Not run: Docker, MariaDB, migration, seed, backend, lệnh Windows.
  - Lần chạy thứ hai, cùng ngày 2026-12-13, để dựng ứng dụng cho kiểm thử screen reader (#63). Khang quyết định dùng container MariaDB 10.4 riêng ở cổng 3307, không đụng MySQL 9.6 đang có trên máy.
    - Docker Desktop 4.73 crash khi khởi động trên macOS 27, nên MariaDB chạy trong máy ảo Lima `template:docker`.
    - Đã chạy: MariaDB 10.4.34, `utf8mb4_general_ci`; 11 migration; seed showcase; backend `/health` 200; đăng nhập 4 tài khoản showcase qua proxy đạt, vai trò đúng.
    - Sáu điểm guide sai hoặc thiếu, đã sửa trong PR #77 (commit `0b63ae9`):
      - `mariadb@10.5` đã bị disabled.
      - Cài MariaDB Homebrew cạnh MySQL có rủi ro dùng chung thư mục dữ liệu và `my.cnf`.
      - Tài khoản `@127.0.0.1` bị từ chối khi DB chạy trong container. Đã thử, lỗi `@'172.17.0.1'`.
      - Client `mysql` 9.x không đăng nhập được MariaDB 10.4 (lỗi 2059).
      - `@@port` trong container luôn là 3306.
      - `SHOWCASE_ENTERPRISE_PASSWORD` dùng cho cả PM.
    - Vẫn Not run: Docker Compose (cách A), lệnh Windows, luồng nghiệp vụ qua giao diện.
  - AI sai: bản nháp ghi sai collation, và ghi sai rằng mở sai Origin vẫn đăng nhập được. AI tự phát hiện khi đối chiếu mã, sửa trước khi commit (B-09 trong `docs/ai-errors-caught.md`, PR #78).
  - Còn chờ: Huy làm theo developer-guide trên clone sạch (#47). Không tự đánh dấu đạt.
  - Cập nhật 2026-12-14: Huy đã chạy trên clone sạch, Windows 11, mã tại `b9ca9ff` (ngày 2026-12-13). Cả cách A và cách B đều chạy được ứng dụng, không bước nào `Blocked`. Huy ghi 10 chỗ vướng (V1–V7, A1–A3); Khang sửa guide ở PR #89–#91. Kết quả chép vào `docs/clean-clone-checklist.md`.
