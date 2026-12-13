# Hướng dẫn developer RMS-AI

- Dành cho: người mới nhận repo, cần cài, chạy và kiểm thử RMS-AI trên máy mình.
- Ngày viết: 2026-12-13, đối chiếu với mã tại `main` (`e3a807d`).
- Lệnh viết cho **macOS trước**; lệnh Windows PowerShell đặt ngay bên dưới. Linux dùng
  giống macOS, trừ bước cài MariaDB.
- Cách dùng sản phẩm theo vai trò: [hướng dẫn người dùng](user-guide.md).

**Nhãn kiểm chứng** ở mỗi bước:

- `Đã chạy (macOS)`: chạy thật trên macOS ngày 2026-12-13, ghi kết quả.
- `Đọc từ mã`: lệnh và cấu hình đối chiếu với mã nguồn, chưa chạy lại.
- `Từ runbook cũ`: lệnh Windows lấy từ runbook của phần nền kế thừa, chưa chạy lại.

Bước "người mới làm theo hướng dẫn này trên clone sạch" **chờ Huy thực hiện** (issue #47).

## 1. Yêu cầu

| Thành phần | Phiên bản | Ghi chú |
| --- | --- | --- |
| Node.js | 24 LTS (từ 24.15.0), kèm npm 11 trở lên | npm 10 báo `package-lock.json` lệch khi `npm ci` (W0). `package.json` **không khai báo `engines`**, nên `--engine-strict` không chặn Node sai phiên bản; tự kiểm bằng `node -v` |
| Python | 3.12 | `scikit-learn==1.8.0` theo `ai-service/requirements.txt` |
| MariaDB | 10.4 | Docker dùng `mariadb:10.4` (`docker-compose.yml:30`). Homebrew **không có** `mariadb@10.4` (bản cũ nhất là `mariadb@10.5`); xem mục 3.2 |
| Docker | Docker Desktop, Compose v2 | Chỉ cho cách A |
| Git | bất kỳ | |

## 2. Cách A: Docker Compose (nhanh nhất)

`Đọc từ mã` cho macOS. CI chạy đúng các lệnh này trên Linux và đạt (run
`49059029067`, xem [báo cáo kiểm thử](../../chapter-08-ai-software-testing/docs/test-report.md)).

```sh
git clone https://github.com/HuyDEV10/RMS-Vibe.git
cd RMS-Vibe
node scripts/docker/generate-env.mjs        # tạo .env với secret ngẫu nhiên, quyền 600
docker compose up -d --build --wait
```

Mở `http://localhost:8080`. Phải dùng đúng hostname `localhost`, vì backend kiểm Origin
khớp tuyệt đối. Mật khẩu tài khoản showcase nằm trong các biến `SHOWCASE_*` của `.env`.
Kiểm nhanh bằng `sh scripts/docker/smoke-test.sh`. Dừng bằng `docker compose down`
(thêm `-v` để xóa cả dữ liệu MariaDB).

## 3. Cách B: chạy từng dịch vụ

Dùng khi cần sửa mã, debug hoặc chạy test runtime.

### 3.1. Clone và cài đặt

macOS (`Đọc từ mã`; ngày 2026-12-13 đã chạy `npm run build` ở `backend/` và
`frontend/` trên máy này, còn `npm ci`, `git clone` và tạo venv chưa chạy lại trên clone sạch):

```sh
git clone https://github.com/HuyDEV10/RMS-Vibe.git
cd RMS-Vibe
(cd backend && npm ci && npm run build)
(cd frontend && npm ci)
cd ai-service
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
cd ..
```

Windows PowerShell (`Từ runbook cũ`):

```powershell
cd backend; npm ci --engine-strict; npm run build; cd ..
cd frontend; npm ci --engine-strict; cd ..
cd ai-service
py -3.12 -m venv .venv
& .venv/Scripts/python.exe -m pip install -r requirements.txt
cd ..
```

### 3.2. Chuẩn bị MariaDB

`Đọc từ mã`. Cần một instance MariaDB chạy trên loopback và một schema **mới** có tên
khớp mẫu `rms_ai_showcase_008_<chữ thường, số, _>`
(`backend/src/database/seed-showcase.ts:23`). Seed từ chối mọi schema khác và mọi host
không phải loopback.

Trên macOS có hai lựa chọn, đều **chưa chạy thử**:

- Dùng riêng container MariaDB 10.4 từ Docker (đúng phiên bản của dự án).
- Cài `brew install mariadb@10.5`. Đây là phiên bản **khác** 10.4 mà dự án đã kiểm; dùng
  để phát triển, không dùng làm bằng chứng nghiệm thu.

Tạo schema và tài khoản riêng (chạy bằng tài khoản quản trị MariaDB; tự đặt mật khẩu):

```sql
CREATE DATABASE rms_ai_showcase_008_local CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE USER 'rms_ai'@'127.0.0.1' IDENTIFIED BY '<mật khẩu DB>';
GRANT ALL PRIVILEGES ON rms_ai_showcase_008_local.* TO 'rms_ai'@'127.0.0.1';
```

Charset và collation lấy theo cấu hình MariaDB của Docker (`docker-compose.yml:35-36`).
Trước khi migration, kiểm đúng instance:
`SELECT DATABASE(), @@port, @@datadir, VERSION();`

### 3.3. File cấu hình backend

`Đọc từ mã`. Tạo `backend/.env.showcase.local` (đã nằm trong `.gitignore`; không commit).
Sinh mỗi khóa 43 ký tự bằng lệnh sau (`Đã chạy (macOS)`: ra chuỗi 43 ký tự):

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

| Biến | Bắt buộc | Giá trị | Nơi đọc trong mã |
| --- | --- | --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_DATABASE` | Có | `127.0.0.1`, cổng MariaDB, tài khoản và schema ở 3.2 | `backend/src/database/database.config.ts` (`readRequiredEnvironment`) |
| `DB_PASSWORD` | Theo tài khoản DB | Mật khẩu DB | `database.config.ts` |
| `PORT` | Không | Mặc định `3000` | `backend/src/main.ts:10` |
| `AUTH_MODE` | Có | `local` khi chạy máy cá nhân | `backend/src/auth/auth.config.ts:11-13` |
| `AUTH_FRONTEND_ORIGIN` | Có | `http://127.0.0.1:5173`; phải trùng **tuyệt đối** với địa chỉ mở trình duyệt | `auth.config.ts:16-27` |
| `AUTH_TRUSTED_PROXY_IPS` | Không | Để trống khi không có proxy | `auth.config.ts:29` |
| `AI_SERVICE_URL` | Không | Mặc định `http://127.0.0.1:8001` | `backend/src/projects/risk-client.ts:193` |
| `RISK_SERVICE_TOKEN` | Có cho Risk | Khóa 43 ký tự, **giống** giá trị ở AI Service | `risk-client.ts:134`, `ai-service/main.py:20`, `:28` |
| `WHAT_IF_CONTEXT_SECRET` | Có cho What-if | Khóa 43 ký tự | `backend/src/projects/recommendation-context.ts:15-16` |
| `WHAT_IF_DECISION_SIGNING_KEY` | Có cho Quyết định | Khóa 43 ký tự, **khác** `WHAT_IF_CONTEXT_SECRET` | `backend/src/projects/decision-context.ts:22-23` |
| `RISK_SCORING_PROFILE` | Không | `004` (mặc định) | `backend/src/projects/risk-snapshot.ts:41` |
| `SHOWCASE_PM_PASSWORD`, `SHOWCASE_OTHER_PM_PASSWORD`, `SHOWCASE_HR_PASSWORD`, `SHOWCASE_DEV_PASSWORD` | Có cho seed | Mỗi mật khẩu từ 15 ký tự | `seed-showcase.ts:170` |
| `SHOWCASE_ENTERPRISE_PASSWORD` | Không | Mật khẩu cho tài khoản DEV của dữ liệu Enterprise; trống thì dùng `SHOWCASE_DEV_PASSWORD` | `scripts/showcase/seed-enterprise.mjs:400` |

`backend/.env.example` chỉ có nhóm biến chạy ứng dụng. Mẫu này **thiếu** các biến
`SHOWCASE_*` và `PORT`; thêm tay theo bảng trên.

### 3.4. Migration và seed

`Đọc từ mã`. Từ `backend/`, sau khi build:

macOS:

```sh
ENV_FILE=.env.showcase.local
SCHEMA=rms_ai_showcase_008_local
node --env-file="$ENV_FILE" node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js --transaction each
node --env-file="$ENV_FILE" dist/database/seed-showcase.js --schema "$SCHEMA"
```

Windows PowerShell (`Từ runbook cũ`):

```powershell
$rmsShowcaseEnv = ".env.showcase.local"
$rmsShowcaseSchema = "rms_ai_showcase_008_local"
node --env-file="$rmsShowcaseEnv" node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js --transaction each
node --env-file="$rmsShowcaseEnv" dist/database/seed-showcase.js --schema "$rmsShowcaseSchema"
```

Kiểm sau khi chạy: bảng `migrations` có đủ **11** dòng (khớp 11 file trong
`backend/src/database/migrations/`). Seed từ chối schema đã có dữ liệu; muốn làm lại thì
tạo schema mới, không xóa schema đang dùng.

### 3.5. Chạy ba dịch vụ

Mở ba terminal từ thư mục gốc repo.

**AI Service** (`Đã chạy (macOS)`: `GET /health` trả `{"status":"ok"}`):

```sh
cd ai-service
export RISK_SERVICE_TOKEN='<cùng khóa với backend>'
.venv/bin/python -m uvicorn main:app --host 127.0.0.1 --port 8001
```

```powershell
cd ai-service
$env:RISK_SERVICE_TOKEN = "<cùng khóa với backend>"
& .venv/Scripts/python.exe -m uvicorn main:app --host 127.0.0.1 --port 8001
```

**Backend** (`Đọc từ mã`, cần MariaDB):

```sh
cd backend
node --env-file=.env.showcase.local dist/main.js
```

Lệnh giống nhau trên Windows. Với `AUTH_MODE=local`, backend chỉ nghe trên `127.0.0.1`
(`backend/src/main.ts:10`).

**Frontend** (`Đã chạy (macOS)`: Vite trả `GET /` 200; proxy `/api` trả 502 khi backend chưa chạy, đúng dự kiến):

```sh
cd frontend
BACKEND_URL=http://127.0.0.1:3000 npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

```powershell
cd frontend
$env:BACKEND_URL = "http://127.0.0.1:3000"
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Vite chuyển `/api/*` sang `BACKEND_URL` và bỏ tiền tố `/api` (`frontend/vite.config.ts:8-12`).

| Dịch vụ | Địa chỉ |
| --- | --- |
| Frontend | `http://127.0.0.1:5173` |
| Backend health | `http://127.0.0.1:3000/health` (`backend/src/app.controller.ts:10`) |
| AI Service health | `http://127.0.0.1:8001/health` (`ai-service/main.py:14`) |

Mở đúng `http://127.0.0.1:5173` (không dùng `localhost`), để khớp `AUTH_FRONTEND_ORIGIN`.

### 3.6. Dữ liệu Enterprise (tùy chọn)

`Đọc từ mã`. Khi backend và AI Service đang chạy, từ thư mục gốc:

```sh
node scripts/showcase/seed-enterprise.mjs --env-file backend/.env.showcase.local
node scripts/showcase/seed-enterprise.mjs --env-file backend/.env.showcase.local --verify-only
```

Script chạy lại được nhiều lần, không xóa dữ liệu. Chi tiết: [scripts/showcase/README.md](../../scripts/showcase/README.md).

## 4. Chạy test

Lệnh, tầng test và tiêu chí đạt nằm ở
[chiến lược kiểm thử](../../chapter-08-ai-software-testing/docs/test-strategy.md). Tóm tắt
macOS:

```sh
(cd frontend && npm test && npm run lint)
(cd backend && npm test && npm run test:e2e && npm run lint)
(cd ai-service && .venv/bin/python -B -m unittest discover -v)
```

HTTP E2E (`npm run test:e2e`) **không cần database**. Trên macOS có thể gặp một ca chập
chờn; xem [báo cáo kiểm thử, mục 3.1](../../chapter-08-ai-software-testing/docs/test-report.md#31-http-e2e-chập-chờn-trên-macos).

## 5. Quy ước làm việc

Theo [kế hoạch hoàn thiện](../../docs/completion-plan.md):

- Nhánh: `huy/w<số>-<tên>` hoặc `khang/w<số>-<tên>`, tạo từ `main` mới nhất.
- Commit bằng tài khoản của chính mình, theo Conventional Commits (`feat:`, `fix:`, `docs:`…).
  Khi hai người cùng làm, thêm trailer `Co-authored-by`.
- Mỗi PR có người review là thành viên còn lại; CI phải đạt bốn job.
- Không commit `.env`, `.env.*.local`, mật khẩu hay token.
- Từ 2026-12-12 dự án feature freeze: chỉ sửa lỗi và tài liệu.

## 6. Sự cố thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| `npm ci` báo `Missing: typescript@...` | npm 10 đọc lock file khác npm 11 | Dùng Node 24 (đi kèm npm 11) |
| Backend dừng với `AUTH_FRONTEND_ORIGIN must be a matching canonical origin.` | Origin có dấu `/` cuối, sai giao thức hoặc host không phải loopback khi `AUTH_MODE=local` | Ghi đúng dạng `http://127.0.0.1:5173` |
| Backend dừng với `Missing required environment variable: DB_...` | Thiếu biến DB | Bổ sung theo bảng ở 3.3 |
| Đăng nhập và mọi thao tác ghi báo "Nguồn gửi yêu cầu không hợp lệ." (`403 ORIGIN_FORBIDDEN`) | Mở trang bằng địa chỉ khác `AUTH_FRONTEND_ORIGIN`, ví dụ `localhost` thay vì `127.0.0.1` (`backend/src/auth/auth-origin.guard.ts:16-19`) | Mở đúng địa chỉ trong `AUTH_FRONTEND_ORIGIN` |
| Đánh giá rủi ro báo AI Service không khả dụng | AI Service chưa chạy hoặc token hai bên khác nhau | Kiểm `http://127.0.0.1:8001/health` và `RISK_SERVICE_TOKEN` |
| Seed báo "Chỉ seed schema rms_ai_showcase_008_* ..." | Tên schema sai mẫu, khác `DB_DATABASE`, hoặc host không phải loopback | Sửa `DB_DATABASE` và `--schema` cho khớp |
| Checksum artifact AI không khớp Quickstart 004 | Giá trị tham chiếu đo trên Windows (CRLF) | Xem [báo cáo kiểm thử, mục 3.2](../../chapter-08-ai-software-testing/docs/test-report.md#32-checksum-artifact-ai-phụ-thuộc-ký-tự-xuống-dòng) |

## 7. Trạng thái kiểm chứng của tài liệu này

| Bước | Trạng thái |
| --- | --- |
| Lệnh sinh khóa 43 ký tự (macOS) | Đã chạy |
| AI Service khởi động, `GET /health` (macOS) | Đã chạy |
| Frontend Vite khởi động, `GET /` (macOS) | Đã chạy |
| Cách A Docker Compose | Not run trên macOS (Khang chọn không chạy Docker); CI Linux đạt |
| MariaDB, migration, seed, backend, đăng nhập | Not run: máy chưa có MariaDB server |
| Lệnh Windows | Not run: lấy từ runbook cũ |
| Người mới làm theo hướng dẫn trên clone sạch | **Chờ Huy** |
