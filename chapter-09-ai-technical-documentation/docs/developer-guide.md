# Hướng dẫn developer RMS-AI

- Dành cho: người mới nhận repo, cần cài, chạy và kiểm thử RMS-AI trên máy mình.
- Ngày viết: 2026-12-13, đối chiếu với mã tại `main` (`e3a807d`).
- Lệnh viết cho **macOS trước**; lệnh Windows PowerShell đặt ngay bên dưới. Linux dùng
  giống macOS, trừ bước cài MariaDB.
- Cách dùng sản phẩm theo vai trò: [hướng dẫn người dùng](user-guide.md).

**Nhãn kiểm chứng** ở mỗi bước:

- `Đã chạy (macOS)`: chạy thật trên macOS ngày 2026-12-13, ghi kết quả.
- `Đã chạy (Windows)`: Huy chạy thật trên clone sạch, Windows 11, ngày 2026-12-13
  ([phiếu chạy thử](clean-clone-checklist.md)).
- `Đọc từ mã`: lệnh và cấu hình đối chiếu với mã nguồn, chưa chạy lại.

Bước "người mới làm theo hướng dẫn này trên clone sạch" **chờ Huy thực hiện** (issue #47).

## 1. Yêu cầu

| Thành phần | Phiên bản | Ghi chú |
| --- | --- | --- |
| Node.js | 24 LTS (từ 24.15.0), kèm npm 11 trở lên | npm 10 báo `package-lock.json` lệch khi `npm ci` (W0). `package.json` **không khai báo `engines`**, nên `--engine-strict` không chặn Node sai phiên bản; tự kiểm bằng `node -v`. Máy đã có Node khác (ví dụ 26) thì dùng trình quản lý phiên bản (`nvm`, `fnm`; Windows: `nvm-windows`, `fnm`) hoặc bản zip portable Node 24 từ nodejs.org, kiểm SHA-256 rồi thêm vào `PATH` của phiên. Huy dùng cách zip portable trên Windows (Node v24.24.0) |
| Python | 3.12 | `scikit-learn==1.8.0` theo `ai-service/requirements.txt` |
| MariaDB | 10.4 | Docker dùng `mariadb:10.4` (`docker-compose.yml:30`). Homebrew **không có** `mariadb@10.4`; `mariadb@10.5` đã bị disabled. Trên macOS dùng container, xem mục 3.2 |
| Docker | Docker Desktop (Compose v2), hoặc engine Docker khác như Lima | Cách A cần Compose; cách B chỉ cần engine để chạy container MariaDB |
| Git | bất kỳ | |

## 2. Cách A: Docker Compose (nhanh nhất)

`Đã chạy (Windows)` trên clone sạch ngày 2026-12-13 (Huy, mã tại `b9ca9ff`, Docker 29.6.2,
Compose 5.3.1): `up` xong trong khoảng 50 giây, 5 dịch vụ healthy, smoke test 6/6. CI chạy đúng
các lệnh này trên Linux và đạt (run `49059029067`, xem
[báo cáo kiểm thử](../../chapter-08-ai-software-testing/docs/test-report.md)). macOS: Not run.

```sh
git clone https://github.com/HuyDEV10/RMS-Vibe.git
cd RMS-Vibe
node scripts/docker/generate-env.mjs        # tạo .env với secret ngẫu nhiên
docker compose up -d --build --wait
```

- `generate-env.mjs` ghi `.env` với quyền `600` trên macOS và Linux
  (`scripts/docker/generate-env.mjs:19`). Trên Windows, Node bỏ qua quyền này: Huy ghi nhận
  file có quyền `rw-r--r--`, không phải `600`. Giữ `.env` trong thư mục của riêng mình.
- Tên project Compose cố định là `rms-ai` (`docker-compose.yml:11`). Máy đã có stack
  `rms-ai` từ clone khác thì clone mới **dùng chung volume database** với stack cũ, nên
  không còn sạch. Trước khi `up`, chọn một trong hai cách: xóa stack cũ bằng
  `docker compose down -v` (mất dữ liệu cũ), hoặc đặt tên khác cho lần chạy này, ví dụ
  `COMPOSE_PROJECT_NAME=rms-ai-clean` (biến môi trường này được ưu tiên hơn `name:` trong
  file). Huy dùng cách thứ hai.

Mở `http://localhost:8080` (đổi cổng bằng `RMS_HTTP_PORT` trong `.env`,
`docker-compose.yml:9`). Phải dùng đúng hostname `localhost`, vì backend kiểm Origin
khớp tuyệt đối. Mật khẩu tài khoản showcase nằm trong các biến `SHOWCASE_*` của `.env`.
Kiểm nhanh bằng `sh scripts/docker/smoke-test.sh`. Chạy thử cả kịch bản demo (HR → PM → DEV
→ PM) qua API bằng `node scripts/docker/demo-flow.mjs .env`; script **ghi dữ liệu thật** vào
database showcase (Huy chạy đạt 11/11 bước). Dừng bằng `docker compose down` (thêm `-v` để
xóa cả dữ liệu MariaDB).

## 3. Cách B: chạy từng dịch vụ

Dùng khi cần sửa mã, debug hoặc chạy test runtime.

### 3.1. Clone và cài đặt

macOS (`Đã chạy (macOS)` trên clone sạch ngày 2026-12-13, mã tại `main` `7752b65`: clone,
`npm ci` và build hai phía, tạo venv bằng Python 3.12 của Homebrew, `scikit-learn` 1.8.0.
npm 12 in cảnh báo `install-scripts` cho `fsevents`; không ảnh hưởng, xem mục 6):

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

Windows PowerShell (`Đã chạy (Windows)`: các lệnh `npm ci`, build, venv và `pip install`
đều exit 0 trong khoảng 150 giây; Python 3.12.10, npm 11.21.3):

```powershell
git clone https://github.com/HuyDEV10/RMS-Vibe.git
cd RMS-Vibe
cd backend; npm ci --engine-strict; npm run build; cd ..
cd frontend; npm ci --engine-strict; cd ..
cd ai-service
py -3.12 -m venv .venv
& .venv/Scripts/python.exe -m pip install -r requirements.txt
cd ..
```

### 3.2. Chuẩn bị MariaDB

Cần một instance MariaDB nghe trên loopback và một schema **mới** có tên khớp mẫu
`rms_ai_showcase_008_<chữ thường, số, _>` (`backend/src/database/seed-showcase.ts:23`).
Seed từ chối mọi schema khác và mọi host không phải loopback.

**macOS: container `mariadb:10.4`** (`Đã chạy (macOS)` ngày 2026-12-13). Đây là đúng phiên
bản của dự án (`docker-compose.yml:30`). Cần một engine Docker:

- Docker Desktop, nếu chạy được.
- Nếu Docker Desktop không khởi động (ngày 2026-12-13, Docker Desktop 4.73 crash ngay khi
  mở trên macOS 27), dùng máy ảo Lima. Lệnh dưới tạo máy ảo riêng, không đổi docker context
  mặc định; xoá hẳn bằng `limactl delete rms-docker` (mất cả dữ liệu MariaDB):

```sh
limactl start --name=rms-docker --cpus=2 --memory=2 --tty=false template:docker
export DOCKER_HOST="unix://$HOME/.lima/rms-docker/sock/docker.sock"
```

Tạo container. Các biến `MARIADB_*` tạo sẵn schema và tài khoản giống Docker Compose
(`docker-compose.yml:35-40`). `read -rs` để mật khẩu không nằm trong lịch sử shell:

```sh
read -rs MARIADB_ROOT_PASSWORD; export MARIADB_ROOT_PASSWORD   # mật khẩu root, tự đặt
read -rs MARIADB_PASSWORD; export MARIADB_PASSWORD             # mật khẩu DB, ghi vào DB_PASSWORD ở 3.3
docker run -d --name rms-mariadb --restart unless-stopped -p 127.0.0.1:3307:3306 \
  -e MARIADB_ROOT_PASSWORD -e MARIADB_PASSWORD \
  -e MARIADB_DATABASE=rms_ai_showcase_008_local -e MARIADB_USER=rms_ai \
  -v rms-mariadb-data:/var/lib/mysql \
  mariadb:10.4 --character-set-server=utf8mb4 --collation-server=utf8mb4_general_ci
```

Windows PowerShell (`Đã chạy (Windows)`: lệnh `docker run` chạy nguyên văn. Hai dòng
`Read-Host` chưa chạy nguyên văn vì lần chạy không có terminal tương tác; Huy đặt hai biến
môi trường trực tiếp. `Read-Host` hiện mật khẩu khi gõ):

```powershell
$env:MARIADB_ROOT_PASSWORD = Read-Host "Mật khẩu root MariaDB"
$env:MARIADB_PASSWORD = Read-Host "Mật khẩu DB (ghi vào DB_PASSWORD)"
docker run -d --name rms-mariadb --restart unless-stopped -p 127.0.0.1:3307:3306 `
  -e MARIADB_ROOT_PASSWORD -e MARIADB_PASSWORD `
  -e MARIADB_DATABASE=rms_ai_showcase_008_local -e MARIADB_USER=rms_ai `
  -v rms-mariadb-data:/var/lib/mysql `
  mariadb:10.4 --character-set-server=utf8mb4 --collation-server=utf8mb4_general_ci
```

- Cổng `3307` tránh trùng MySQL hoặc MariaDB khác đã dùng `3306`; ghi `DB_PORT=3307` ở 3.3.
  Cổng chỉ mở trên `127.0.0.1` của máy.
- Không dùng `CREATE USER 'rms_ai'@'127.0.0.1'` với container: kết nối từ máy đi vào
  container qua mạng Docker. Ngày 2026-12-13, tài khoản thử `probe@127.0.0.1` bị từ chối
  với `Access denied for user 'probe'@'172.17.0.1'`. `MARIADB_USER` tạo tài khoản với
  host `%` (`rms_ai@%`).

Kiểm đúng instance trước khi migration, bằng client **trong container**. Client `mysql` 9.x
của Homebrew không đăng nhập được MariaDB 10.4 (lỗi `2059`, thiếu plugin
`mysql_native_password`):

```sh
docker exec -it rms-mariadb mysql -urms_ai -p rms_ai_showcase_008_local \
  -e "SELECT DATABASE(), VERSION(), @@collation_database;"
```

Trên Windows PowerShell, dùng dấu `` ` `` thay cho `\` ở cuối dòng. Huy kiểm bằng
`docker exec -e MYSQL_PWD=… rms-mariadb mysql …` (không tương tác) và được cùng kết quả
`10.4.34-MariaDB`, `utf8mb4_general_ci`; lệnh `-it … -p` chưa chạy nguyên văn trên Windows.

Kết quả ngày 2026-12-13: `10.4.34-MariaDB`, `utf8mb4_general_ci`. Trong container,
`@@port` luôn là `3306`, không phải cổng ánh xạ ra máy.

**Không khuyến nghị: MariaDB từ Homebrew** (`Đọc từ mã`, đọc công thức Homebrew ngày
2026-12-13). `mariadb@10.5` đã bị disabled; `mariadb@10.6` đã deprecated và khác bản 10.4.
Nếu máy đã có MySQL từ Homebrew, công thức MariaDB thao tác trên cùng thư mục dữ liệu
`/opt/homebrew/var/mysql` và có thể tạo `/opt/homebrew/etc/my.cnf` mà MySQL cũng đọc khi
khởi động lại.

**MariaDB cài thẳng trên máy (Windows, Linux)** (`Đọc từ mã`). Tạo schema và tài khoản
bằng tài khoản quản trị MariaDB; tự đặt mật khẩu:

```sql
CREATE DATABASE rms_ai_showcase_008_local CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
CREATE USER 'rms_ai'@'127.0.0.1' IDENTIFIED BY '<mật khẩu DB>';
GRANT ALL PRIVILEGES ON rms_ai_showcase_008_local.* TO 'rms_ai'@'127.0.0.1';
```

Charset và collation lấy theo cấu hình MariaDB của Docker (`docker-compose.yml:35-36`).
Kiểm đúng instance: `SELECT DATABASE(), @@port, @@datadir, VERSION();`

### 3.3. File cấu hình backend

`Đã chạy (macOS)` ngày 2026-12-13 với đúng các biến dưới đây. Tạo `backend/.env.showcase.local`
(đã nằm trong `.gitignore`; không commit; trên macOS và Linux nên đặt quyền `600`).

Trên Windows (`Đã chạy (Windows)`), file phải là UTF-8 **không có BOM**. Windows PowerShell
5.1 thêm BOM khi dùng `Out-File -Encoding utf8` hoặc `Set-Content -Encoding utf8`; khi đó
`node --env-file` đọc sai biến đầu tiên (Huy thử với file chỉ có `DB_HOST=x`:
`process.env.DB_HOST` là `undefined`). Tạo file bằng Notepad (lưu dạng "UTF-8") hoặc:

```powershell
[IO.File]::WriteAllText("$PWD\backend\.env.showcase.local", $content)   # $content: các dòng BIẾN=giá trị
```

Sinh mỗi khóa 43 ký tự bằng lệnh sau (`Đã chạy (macOS)`: ra chuỗi 43 ký tự):

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

| Biến | Bắt buộc | Giá trị | Nơi đọc trong mã |
| --- | --- | --- | --- |
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_DATABASE` | Có | `127.0.0.1`, cổng MariaDB (`3307` nếu dùng container ở 3.2), tài khoản và schema ở 3.2 | `backend/src/database/database.config.ts` (`readRequiredEnvironment`) |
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
| `SHOWCASE_ENTERPRISE_PASSWORD` | Không | Mật khẩu cho tài khoản PM và DEV của dữ liệu Enterprise. Trống thì PM dùng `SHOWCASE_PM_PASSWORD`, DEV dùng `SHOWCASE_DEV_PASSWORD`; độ dài 15–128 ký tự | `scripts/showcase/seed-enterprise.mjs:49-55`, `:380`, `:400`; `scripts/showcase/enterprise-fixture.json:35-36` |

Từ PR #82 (merge ngày 2026-12-13), `backend/.env.example` đã có `PORT` và các biến
`SHOWCASE_*`; có thể chép mẫu này rồi điền giá trị theo bảng trên. Bản trước #82 thiếu các
biến đó.

### 3.4. Migration và seed

`Đã chạy (macOS)` ngày 2026-12-13 với MariaDB 10.4 trong container. Từ `backend/`, sau khi
build:

macOS:

```sh
ENV_FILE=.env.showcase.local
SCHEMA=rms_ai_showcase_008_local
node --env-file="$ENV_FILE" node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js --transaction each
node --env-file="$ENV_FILE" dist/database/seed-showcase.js --schema "$SCHEMA"
```

Windows PowerShell (`Đã chạy (Windows)`: chạy nguyên văn; 11 migration, seed 4 tài khoản,
7 dự án, 18 Task):

```powershell
$rmsShowcaseEnv = ".env.showcase.local"
$rmsShowcaseSchema = "rms_ai_showcase_008_local"
node --env-file="$rmsShowcaseEnv" node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js --transaction each
node --env-file="$rmsShowcaseEnv" dist/database/seed-showcase.js --schema "$rmsShowcaseSchema"
```

`migration:run` in ra từng câu SQL; dòng cuối là `Migration AddWeeklyEmployeeAvailability1791290000000
has been executed successfully.` Seed in một dòng JSON có `counts`; ngày 2026-12-13 là 4
`user_accounts`, 7 `projects`, 5 `sprints`, 18 `tasks`, 12 `employees`.

Kiểm sau khi chạy: bảng `migrations` có đủ **11** dòng (khớp 11 file trong
`backend/src/database/migrations/`; ngày 2026-12-13 đếm được 11). Seed từ chối schema đã có dữ liệu; muốn làm lại thì
tạo schema mới, không xóa schema đang dùng.

### 3.5. Chạy ba dịch vụ

Mở ba terminal từ thư mục gốc repo.

**AI Service** (`Đã chạy (macOS)`: `GET /health` trả `{"status":"ok"}`):

```sh
cd ai-service
export RISK_SERVICE_TOKEN="$(grep '^RISK_SERVICE_TOKEN=' ../backend/.env.showcase.local | cut -d= -f2-)"
.venv/bin/python -m uvicorn main:app --host 127.0.0.1 --port 8001
```

Lệnh trên lấy đúng khóa từ file cấu hình backend, không cần chép tay và không in khóa ra
màn hình.

Windows PowerShell (`Đã chạy (Windows)`: `/health` trả `{"status":"ok"}`):

```powershell
cd ai-service
$env:RISK_SERVICE_TOKEN = ((Select-String -Path ..\backend\.env.showcase.local -Pattern '^RISK_SERVICE_TOKEN=').Line -split '=', 2)[1]
& .venv/Scripts/python.exe -m uvicorn main:app --host 127.0.0.1 --port 8001
```

**Backend** (`Đã chạy (macOS)` ngày 2026-12-13: `GET /health` 200; đăng nhập qua proxy
`http://127.0.0.1:5173/api/auth/login` đạt với cả 4 tài khoản showcase, `GET /auth/me` trả
đúng vai trò PM, PM, HR, DEV):

```sh
cd backend
node --env-file=.env.showcase.local dist/main.js
```

Lệnh giống nhau trên Windows (`Đã chạy (Windows)`: `/health` trả `{"status":"ok"}`). Với `AUTH_MODE=local`, backend chỉ nghe trên `127.0.0.1`
(`backend/src/main.ts:10`).

**Frontend** (`Đã chạy (macOS)`: Vite trả `GET /` 200; proxy `/api` trả 502 khi backend chưa chạy, đúng dự kiến):

```sh
cd frontend
BACKEND_URL=http://127.0.0.1:3000 npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Windows PowerShell (`Đã chạy (Windows)`: `GET /` trả 200; chưa mở bằng trình duyệt):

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

**Khi cổng mặc định đã có dịch vụ khác dùng** (`Đã chạy (macOS)` ngày 2026-12-13 với cổng
3100, 5273, 8101): đổi cả bốn chỗ cho khớp nhau.

| Đổi cổng của | Sửa ở |
| --- | --- |
| Backend | `PORT` trong file cấu hình; `BACKEND_URL` khi chạy frontend |
| Frontend | `--port` khi chạy Vite; `AUTH_FRONTEND_ORIGIN` trong file cấu hình, và mở trình duyệt đúng địa chỉ đó |
| AI Service | `--port` khi chạy Uvicorn; `AI_SERVICE_URL` trong file cấu hình |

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
macOS (`Đã chạy (macOS)` trên clone sạch ngày 2026-12-13: 368/368, lint hai phía sạch):

```sh
(cd frontend && npm test && npm run lint)
(cd backend && npm test && npm run test:e2e && npm run lint)
(cd ai-service && .venv/bin/python -B -m unittest discover -v)
```

HTTP E2E (`npm run test:e2e`) **không cần database**. Trên macOS có thể gặp một ca chập
chờn; xem [báo cáo kiểm thử, mục 3.1](../../chapter-08-ai-software-testing/docs/test-report.md#31-http-e2e-chập-chờn-trên-macos).

Windows PowerShell (`Đã chạy (Windows)`: Frontend 75/75, Backend unit 223/223, AI Service
15/15, lint hai phía sạch). Trên Windows, chạy HTTP E2E **tuần tự**; chạy song song bằng
`npm run test:e2e` bị timeout 21–32/55 ca, chạy tuần tự đạt 55/55
([báo cáo kiểm thử, mục 3.3](../../chapter-08-ai-software-testing/docs/test-report.md#33-http-e2e-bị-timeout-khi-chạy-song-song-trên-windows)).
Khối dưới gộp các lệnh Huy đã chạy riêng lẻ; bản gộp chưa chạy nguyên văn:

```powershell
cd frontend; npm test; npm run lint; cd ..
cd backend; npm test; npx vitest run --config ./vitest.config.e2e.ts --no-file-parallelism; npm run lint; cd ..
cd ai-service; & .venv/Scripts/python.exe -B -m unittest discover -v; cd ..
```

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
| `npm ci` in `npm warn install-scripts fsevents@2.3.3 (install scripts present)` | npm 12 mặc định không chạy install script của gói phụ thuộc | Bỏ qua. `fsevents` vẫn được cài; build, test và Vite đều chạy (clone sạch ngày 2026-12-13) |
| Backend dừng với `AUTH_FRONTEND_ORIGIN must be a matching canonical origin.` | Origin có dấu `/` cuối, sai giao thức hoặc host không phải loopback khi `AUTH_MODE=local` | Ghi đúng dạng `http://127.0.0.1:5173` |
| Backend dừng với `Missing required environment variable: DB_...` | Thiếu biến DB | Bổ sung theo bảng ở 3.3 |
| Windows: `npm run test:e2e` lỗi hàng loạt do timeout (5 s, 10 s, 20 s) | HTTP E2E chạy 12 file song song chậm bất thường trên Windows; nguyên nhân gốc chưa xác định | Chạy tuần tự với `--no-file-parallelism` (mục 4); chi tiết ở [báo cáo kiểm thử, mục 3.3](../../chapter-08-ai-software-testing/docs/test-report.md#33-http-e2e-bị-timeout-khi-chạy-song-song-trên-windows) |
| Windows: báo thiếu `DB_HOST` (hoặc biến ở dòng đầu file) dù file cấu hình có ghi | File được lưu UTF-8 **có BOM** (Windows PowerShell 5.1 `Out-File`/`Set-Content -Encoding utf8`), nên `node --env-file` đọc sai tên biến đầu tiên | Lưu lại file dạng UTF-8 không BOM, xem mục 3.3 |
| Đăng nhập và mọi thao tác ghi báo "Nguồn gửi yêu cầu không hợp lệ." (`403 ORIGIN_FORBIDDEN`) | Mở trang bằng địa chỉ khác `AUTH_FRONTEND_ORIGIN`, ví dụ `localhost` thay vì `127.0.0.1` (`backend/src/auth/auth-origin.guard.ts:16-19`) | Mở đúng địa chỉ trong `AUTH_FRONTEND_ORIGIN` |
| `ERROR 2059 … mysql_native_password cannot be loaded` khi dùng `mysql` trên máy | Client MySQL 9.x của Homebrew đã bỏ plugin mà MariaDB 10.4 dùng | Chạy client trong container: `docker exec -it rms-mariadb mysql …` (mục 3.2) |
| `Access denied for user 'rms_ai'@'172.17.0.1'` | Tài khoản DB tạo với host `127.0.0.1` nhưng MariaDB chạy trong container | Dùng `MARIADB_USER` khi tạo container (tài khoản `@'%'`), xem mục 3.2 |
| Docker Desktop tự tắt khi mở; log có `opening tray: starting electron: unmarshaling start request: unexpected EOF` | Docker Desktop 4.73 trên macOS 27 (gặp ngày 2026-12-13) | Dùng Lima `template:docker` (mục 3.2) hoặc cập nhật Docker Desktop |
| Đánh giá rủi ro báo AI Service không khả dụng | AI Service chưa chạy hoặc token hai bên khác nhau | Kiểm `http://127.0.0.1:8001/health` và `RISK_SERVICE_TOKEN` |
| Seed báo "Chỉ seed schema rms_ai_showcase_008_* ..." | Tên schema sai mẫu, khác `DB_DATABASE`, hoặc host không phải loopback | Sửa `DB_DATABASE` và `--schema` cho khớp |
| Checksum artifact AI không khớp Quickstart 004 | Giá trị tham chiếu đo trên Windows (CRLF) | Xem [báo cáo kiểm thử, mục 3.2](../../chapter-08-ai-software-testing/docs/test-report.md#32-checksum-artifact-ai-phụ-thuộc-ký-tự-xuống-dòng) |

### 6.1. Giới hạn đã biết

Các mục dưới đây đến từ [hồ sơ review mã Chapter 7](../../chapter-07-ai-code-review-refactoring/docs/code-review-record.md).
Chúng được chấp nhận trong feature freeze, không sửa mã; danh sách theo dõi ở
[issue #62](https://github.com/HuyDEV10/RMS-Vibe/issues/62). `Đọc từ mã`, chưa tái hiện bằng test.

| Giới hạn | Ảnh hưởng khi vận hành | Vị trí | Mã |
| --- | --- | --- | --- |
| Bộ đếm đăng nhập nằm trong bộ nhớ của một tiến trình | Chỉ chạy **một instance** backend. Nhiều instance thì ngưỡng 5 lần mỗi email và 30 lần mỗi nguồn (trong 15 phút) bị nhân lên; khởi động lại thì bộ đếm về 0 | `backend/src/auth/login-rate-limiter.ts:16`, `:24` | F-05 |
| Chỉ xử lý 2 lượt đăng nhập cùng lúc trên toàn hệ thống | Lượt thứ ba chạy đồng thời, của bất kỳ ai, nhận 429 và thử lại được sau 1 giây. Đổi lại là giới hạn bộ nhớ của scrypt | `login-rate-limiter.ts:6`, `:27` | F-03 |
| Bảng đếm giữ tối đa 10.000 khóa | Khi đầy, khóa mới (kể cả người dùng thật chưa từng thử) bị từ chối tới khi khóa cũ nhất hết hạn | `login-rate-limiter.ts:5`, `:30-33` | F-04 |
| Đọc lịch sử phân bổ lỗi trả cùng mã với đối chiếu | `history` lỗi ngoài dự kiến trả `APPLICATION_UNCONFIRMED`, dù chỉ là thao tác đọc. Không suy ra rằng Apply đã chạy | `backend/src/projects/allocations/project-allocations.service.ts:147-161` | F-08 |
| Khóa hàng dùng `LOCK IN SHARE MODE` | Đã kiểm chứng trên **MariaDB**. Chưa chạy trên MySQL 8 | `project-allocations.service.ts:166` | F-09 |
| Tuần quá hạn được kiểm hai lần khi Apply | Lần kiểm thứ hai, theo `appliedAt`, là lần quyết định | `project-allocations.service.ts:200`, `:207` | F-10 |
| Trình duyệt không giữ lỗi gốc khi gọi Apply hoặc đối chiếu thất bại | Người dùng chỉ thấy trạng thái chưa xác nhận; chẩn đoán phải dựa vào phía backend | `frontend/src/projects/allocationRequest.ts:76-77` | F-14 |

## 7. Trạng thái kiểm chứng của tài liệu này

| Bước | Trạng thái |
| --- | --- |
| Lệnh sinh khóa 43 ký tự (macOS) | Đã chạy |
| AI Service khởi động, `GET /health` (macOS) | Đã chạy |
| Frontend Vite khởi động, `GET /` (macOS) | Đã chạy |
| Cách A Docker Compose | Đã chạy trên clone sạch, Windows 11, mã tại `b9ca9ff` (Huy, 2026-12-13): smoke 6/6, `demo-flow.mjs` 11/11, `down -v` sạch; chạy với `COMPOSE_PROJECT_NAME=rms-ai-clean`. CI Linux đạt. macOS: Not run |
| MariaDB 10.4 trong container (Lima, vì Docker Desktop lỗi), migration, seed, backend, đăng nhập 4 tài khoản (macOS) | Đã chạy ngày 2026-12-13, mã tại `main` `1963f43` |
| Khang chạy thử trên clone sạch (macOS), mã tại `main` `7752b65`: mục 3.1 đến 3.5 và mục 4, cổng 3100/5273/8101, container MariaDB riêng | Đã chạy ngày 2026-12-13. Đăng nhập 4 tài khoản đạt; test 368/368 (75 Frontend, 223 Backend unit, 55 HTTP E2E, 15 AI Service), lint hai phía sạch |
| Đánh giá rủi ro qua API trên clone sạch (backend gọi AI Service bằng `RISK_SERVICE_TOKEN`) | Đã chạy: 6 dự án của PM, 2 `scored`, 4 `no_tasks_due_in_window` (kết quả hợp lệ) |
| What-if, quyết định, Apply, đổi trạng thái Task | Qua API: Đã chạy, `demo-flow.mjs` 11/11 trên stack cách A (Huy, Windows). Qua giao diện trình duyệt: Not run |
| MariaDB từ Homebrew | Not run: không khuyến nghị, xem mục 3.2 |
| Lệnh Windows của cách B (mục 3.1–3.5) | Đã chạy trên clone sạch, Windows 11, mã tại `b9ca9ff` (Huy, 2026-12-13). Hai dòng `Read-Host` và lệnh `docker exec -it … -p` chưa chạy nguyên văn vì phiên không tương tác |
| Người mới (Huy) làm theo hướng dẫn trên clone sạch | Đã chạy ngày 2026-12-13, Windows 11, mã tại `b9ca9ff`: cách A và cách B đều chạy được ứng dụng, không bước nào `Blocked`; 10 chỗ vướng đã sửa ở PR #89–#91. Chi tiết ở [phiếu chạy thử](clean-clone-checklist.md) |
