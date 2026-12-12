# W7 — Docker Compose và CI GitHub Actions

- Loại: PRIMARY
- Raw prompt: "làm #48 Docker và CI trước đi"
- Vấn đề của raw prompt: chỉ nêu số issue. Câu lệnh chưa nói phiên bản runtime, cách xử lý các ràng buộc bảo mật có sẵn trong mã (backend và AI Service chỉ nhận loopback), cách quản lý secret, và mức kiểm chứng cần đạt.
- Input đính kèm:
  - Issue #48: checklist, đầu ra, tiêu chí "xong khi", lệnh kiểm chứng.
  - `AGENTS.md`, `docs/completion-plan.md`: quy trình, feature freeze, luồng A.
  - `README.md` (mục Chạy dự án), `backend/.env.example`: runbook và biến cấu hình.
  - `backend/src/main.ts`, `backend/src/auth/auth.config.ts`, `backend/src/projects/risk-client.ts`, `backend/src/database/seed-showcase.ts`, `ai-service/main.py`: ràng buộc loopback, Origin, token và đích seed.
- Công cụ / skill: Claude Code (Claude Opus 5.5), Docker Desktop 29.6.2, Docker Compose v5.3.1, GitHub CLI.
- Interaction mode: execute-and-verify
- Refined prompt:

  ```text
  Bạn là agent của Huy (luồng A). Nhiệm vụ: issue #48, nhánh huy/w7-docker-ci.
  Viết Dockerfile cho backend (Node 24), ai-service (Python 3.12), frontend (build Vite rồi serve nginx);
  docker-compose.yml có MariaDB, healthcheck, migration và seed; .github/workflows/ci.yml chạy
  test/lint/build của cả ba phần.
  Ràng buộc: feature freeze, không sửa mã ứng dụng, schema, API. Đọc mã để tìm điều kiện chạy
  (host bind, Origin, AI_SERVICE_URL, đích seed) và thiết kế compose thỏa các điều kiện đó thay vì nới lỏng.
  Không commit secret; secret sinh ngẫu nhiên vào .env đã gitignore. Không tắt kiểm tra chứng chỉ TLS.
  Kiểm chứng thật: docker compose config, docker compose up --wait, health 3 dịch vụ, đăng nhập,
  đánh giá rủi ro qua AI Service, chạy lại trên volume cũ, chạy lệnh CI trong container Node 24/Python 3.12.
  Ghi kết quả Passed / Not run / Blocked vào docs/evidence/w7-docker-ci.md. Dừng chờ duyệt trước khi commit.
  ```

- Approval gate: Huy duyệt diff và kết quả chạy trước khi commit; Khang review PR trên GitHub; CI phải xanh.
- Output mong đợi: `docker-compose.yml`, `*/Dockerfile`, `frontend/nginx.conf`, `scripts/docker/*`, `.env.example`, `.github/workflows/ci.yml`, `docs/evidence/w7-docker-ci.md`.
- Kết quả thực tế: xem [bằng chứng W7](../../docs/evidence/w7-docker-ci.md). Lỗi AI đã bắt được ghi trong [ai-errors-caught.md](../../docs/ai-errors-caught.md).
