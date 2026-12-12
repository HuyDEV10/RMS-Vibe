# W7 — Docker Compose và CI (12/12/2026)

- Người thực hiện: Nguyễn Đăng Đức Huy, có agent AI (Claude Code) hỗ trợ. Prompt: [W7-docker-ci.prompt.md](../../chapter-10-mini-capstone/prompts/W7-docker-ci.prompt.md).
- Gói việc: W7 trong [completion-plan.md](../completion-plan.md), issue #48.
- Nhánh `huy/w7-docker-ci`, tách từ `huy/w0-completion-plan` (PR #39), mở PR #57. Lần chạy trên máy dùng working tree trước khi commit. Lần chạy CI kiểm lại trên runner sạch.
- Máy chạy: Windows 11, Docker Desktop 29.6.2 (engine Linux), Docker Compose v5.3.1.

## Thiết kế

| Thành phần | Image | Ghi chú |
| --- | --- | --- |
| `pod` | `busybox:1.37` | Giữ network namespace chung, chỉ publish `127.0.0.1:8080 → 80` |
| `db` | `mariadb:10.4` | Cùng dòng 10.4 với MariaDB 10.4.32 trong runbook; `utf8mb4_general_ci`; volume `db-data` |
| `ai-service` | build `ai-service/Dockerfile` (Python 3.12) | Nghe `127.0.0.1:8001` |
| `db-init` | build `backend/Dockerfile` | Chạy một lần: [db-init.sh](../../scripts/docker/db-init.sh) gồm migration rồi seed showcase |
| `backend` | build `backend/Dockerfile` (Node 24) | `AUTH_MODE=local`, nghe `127.0.0.1:3000` |
| `frontend` | build `frontend/Dockerfile` (Node 24 → nginx 1.27) | [nginx.conf](../../frontend/nginx.conf) proxy `/api/` tới backend và `/ai-service/health` tới AI Service |

Vì sao các dịch vụ dùng chung một network namespace: mã nguồn có sẵn ba ràng buộc chỉ cho phép loopback.

1. `backend/src/main.ts` chỉ nghe `127.0.0.1` khi `AUTH_MODE=local`.
2. `backend/src/projects/risk-client.ts` chỉ nhận `AI_SERVICE_URL` dạng `http` khi host là loopback.
3. `backend/src/database/seed-showcase.ts` chỉ seed khi `DB_HOST` là loopback.

Compose giữ nguyên cả ba ràng buộc, đúng feature freeze: **không sửa dòng mã ứng dụng nào**. Trình duyệt vào `http://localhost:8080`, đúng `AUTH_FRONTEND_ORIGIN`. nginx ghi đè `X-Forwarded-For`, và backend chỉ tin proxy `127.0.0.1`.

Secret: [.env.example](../../.env.example) chỉ chứa giá trị mẫu. [generate-env.mjs](../../scripts/docker/generate-env.mjs) sinh `.env` với các khóa base64url 43 ký tự và mật khẩu ngẫu nhiên. `.env` đã nằm trong `.gitignore`.

## Cách chạy

```sh
node scripts/docker/generate-env.mjs        # tạo .env một lần
docker compose up -d --build --wait         # build, migration, seed, chờ healthcheck
sh scripts/docker/smoke-test.sh             # kiểm health, đăng nhập, đánh giá rủi ro
docker compose down                         # dừng, giữ dữ liệu
docker compose down -v                      # dừng và xóa volume database
```

Đăng nhập tại `http://localhost:8080` bằng `pm@showcase.rms-ai.invalid`, `pm-other@…`, `hr@…`, `dev@…` (đuôi `showcase.rms-ai.invalid`). Mật khẩu nằm trong các biến `SHOWCASE_*` của `.env`.

## Kết quả

| Kiểm tra | Lệnh | Kết quả |
| --- | --- | --- |
| Cấu hình compose | `docker compose config --quiet` | Passed |
| Build và khởi động | `docker compose up -d --build --wait --wait-timeout 300` | Passed. Mất 1 phút 9 giây (đã có cache image nền); 5 dịch vụ healthy, `db-init` thoát với mã 0 |
| Migration | log `db-init`, `SELECT COUNT(*) FROM migrations` | Passed: 11/11 migration |
| Seed showcase | `SELECT role, COUNT(*) FROM user_accounts GROUP BY role` | Passed: PM 2, HR 1, DEV 1 |
| Charset database | `SELECT @@version, @@character_set_database, @@collation_database` | `10.4.34-MariaDB`, `utf8mb4`, `utf8mb4_general_ci` |
| Smoke test qua nginx | `sh scripts/docker/smoke-test.sh` | Passed 6/6: frontend `/`, backend `/api/health`, AI `/ai-service/health`, đăng nhập PM, danh sách dự án, đánh giá rủi ro `scored` (`synthetic-logreg-v1`, probability 0.1025) |
| Chạy lại trên volume cũ | `docker compose down` rồi `docker compose up -d --wait` | Passed: "No migrations are pending"; seed được bỏ qua vì schema đã có dữ liệu; smoke test vẫn Passed 6/6 |
| Cổng mở ra host | `docker compose ps`, `curl` cổng 3000, 8001, 3306 | Passed: chỉ `127.0.0.1:8080` được publish; 3000, 8001, 3306 đóng |
| Lệnh CI frontend (container `node:24-alpine`) | `npm ci --engine-strict`, `npm test`, `npm run lint`, `npm run build` | Passed: 75/75 test, 0 cảnh báo, build OK |
| Lệnh CI backend (container `node:24-alpine`) | `npm ci --engine-strict`, `npm test`, `npm run test:e2e`, `npm run lint`, `npm run build` | Passed: 223/223 unit (26 file), 55/55 e2e (12 file), 0 cảnh báo, build OK |
| Lệnh CI AI Service (container `python:3.12-slim`) | `pip install -r requirements.txt`, `python -B -m unittest discover -v` | Passed: 15/15 |
| CI GitHub Actions trên PR #57 | [.github/workflows/ci.yml](../../.github/workflows/ci.yml), [lần chạy 48953018024](https://github.com/HuyDEV10/RMS-Vibe/actions/runs/48953018024) trên commit `e115363` | Passed 4/4 job: Frontend, Backend, AI Service, Docker Compose smoke test |
| Clone sạch | job `Docker Compose smoke test` trên runner `ubuntu-latest` mới, checkout từ GitHub | Passed: 5 dịch vụ healthy, `db-init` thoát với mã 0, smoke test 6/6 (`scored`, `synthetic-logreg-v1`, probability 0.1025) |

## Sự cố môi trường

Lần build đầu bị Blocked: `pip` báo `CERTIFICATE_VERIFY_FAILED`, `npm` báo `UNABLE_TO_VERIFY_LEAF_SIGNATURE`. Nguyên nhân là AVG Antivirus bật HTTPS scanning, chèn chứng chỉ "AVG Web/Mail Shield Root". Windows tin chứng chỉ này, nhưng container thì không. Nhóm tạm tắt HTTPS scanning của AVG khi build, sau đó build thành công. Nhóm không tắt kiểm tra chứng chỉ trong Dockerfile. Máy có phần mềm chặn TLS tương tự cần xử lý giống vậy hoặc cài CA tương ứng.

## Giới hạn

- Chỉ dùng cho demo trên một máy: `AUTH_MODE=local`, HTTP, cookie không `Secure`. Đây không phải cấu hình production.
- `fastapi` và `uvicorn` trong `ai-service/requirements.txt` chưa ghim phiên bản (giữ nguyên theo feature freeze).
- Chưa kiểm checksum SHA-256 của artifact AI và chưa chạy luồng Chrome E2E PM → HR → DEV trên stack Docker. Hai mục này để lại cho W8 (#49).
- Seed Enterprise tùy chọn (`scripts/showcase/seed-enterprise.mjs`) chưa được nối vào compose.
