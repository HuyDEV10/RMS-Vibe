# Chiến lược kiểm thử RMS-AI

- Phạm vi: `frontend/`, `backend/`, `ai-service/` và Docker Compose.
- Ngày viết: 2026-12-13, đối chiếu với mã tại `main` (`e3a807d`).
- Người phụ trách: Nguyễn Văn Khang (luồng B, W5). Người review: Nguyễn Đăng Đức Huy.
- Số liệu chạy thực tế nằm ở báo cáo kiểm thử, không ghi trong tài liệu này.

Tài liệu này mô tả các tầng kiểm thử **đang có trong repo**, cách chạy và tiêu chí
đạt. Phần lớn bộ test là **phần nền kế thừa** từ milestone 001–012 (trước
2026-12-10). Nhóm hiện tại chạy lại, đối chiếu và ghi kết quả; chưa thêm test mới.

## 1. Kim tự tháp kiểm thử

| Tầng | Công cụ | Vị trí | Số file | Chạy ở CI |
| --- | --- | --- | ---: | --- |
| Unit Backend | Vitest | `backend/src/**/*.spec.ts` | 26 | Có |
| Unit Frontend | `node --test` | `frontend/test/*.test.mjs` | 15 | Có |
| Unit AI Service | `unittest` | `ai-service/test_risk.py` | 1 | Có |
| HTTP E2E dùng test double | Vitest + supertest | `backend/test/*.e2e-spec.ts` | 12 | Có |
| Runtime MariaDB | Node script trên `backend/dist` | `backend/test/runtime/*.mariadb.mjs` | 7 | Không |
| Chrome E2E | Chrome headless qua DevTools Protocol | `backend/test/runtime/*.chrome.mjs` | 7 | Không |
| Smoke Docker Compose | `curl` qua nginx | `scripts/docker/smoke-test.sh` | 1 | Có |

Đáy kim tự tháp là unit test: nhanh, không cần dịch vụ ngoài, chạy ở mọi PR.
Lên trên, mỗi tầng chậm hơn và cần nhiều hạ tầng hơn, nên chạy ít hơn.

### 1.1. Unit

- **Backend:** kiểm service, parser và quy tắc nghiệp vụ (giờ thập phân chính xác,
  độ mới của risk, điều kiện Apply…). Repository được thay bằng đối tượng giả.
- **Frontend:** kiểm logic không phụ thuộc DOM: parser response, guard chống
  response đến muộn, điều hướng. Danh sách file được liệt kê cứng trong
  `frontend/package.json` (`npm test`), nên file test mới phải được thêm vào đó.
- **AI Service:** kiểm mô hình `synthetic-logreg-v1`: đặc trưng đầu vào, xác suất,
  kiểm tra artifact và các trường hợp thiếu dữ liệu.

### 1.2. HTTP E2E dùng test double

Dựng ứng dụng NestJS thật và gọi qua HTTP bằng supertest, nhưng repository và
`DataSource` được thay bằng bản giả trong bộ nhớ (`backend/test/auth-http-fixture.ts`).
Tầng này kiểm route, guard Auth/RBAC, validation, mã lỗi và shape response.
**Không cần MySQL/MariaDB.** Tầng này không kiểm SQL, khóa hay migration.

### 1.3. Runtime MariaDB

Script chạy trên bản build (`backend/dist`) với một instance MariaDB 10.4 riêng.
Kiểm migration lên và xuống, FK, index, khóa (`LOCK IN SHARE MODE`, `FOR UPDATE`),
deadlock, rollback và mất xác nhận sau commit. Trước khi chạy, script kiểm host
`127.0.0.1`, cổng riêng, tên database dạng clone và thư mục dữ liệu nằm dưới
`.local/` (ví dụ `apply-allocation.mariadb.mjs` kiểm `PM006_CLONE_DATA_DIRECTORY`),
để tránh ghi nhầm vào database thật. Bằng chứng JSON lưu ngoài Git.

### 1.4. Chrome E2E

Script khởi động Chrome headless (`PM006_CHROME_PATH`) với cổng remote debugging
và điều khiển qua DevTools Protocol. Luồng chạy qua Vite, NestJS, MariaDB và
FastAPI thật: HR → PM (Risk, Recommendation, What-if, Accept, Apply) → DEV. Ảnh
chụp và kết quả lưu dưới `.local/`, ngoài Git. Repo không dùng Playwright.

### 1.5. Smoke Docker Compose

Job CI cuối dựng cả stack bằng `docker compose up --wait`, rồi `smoke-test.sh` kiểm:
health của frontend, backend và AI Service; đăng nhập PM showcase; đọc danh sách
dự án; chạy một lần đánh giá rủi ro qua chuỗi backend → AI Service → MariaDB.

## 2. Môi trường

| Thành phần | Yêu cầu | Ghi chú |
| --- | --- | --- |
| Node.js | 24 LTS | npm 11 trở lên cài đúng `package-lock.json`; npm 10 báo lock lệch (W0) |
| Python | 3.12 | `scikit-learn` 1.8.0 theo `ai-service/requirements.txt` |
| MariaDB | 10.4 | Chỉ cho tầng runtime và Docker Compose |
| Chrome | Bản cài trên máy, đường dẫn qua `PM006_CHROME_PATH` | Chỉ cho tầng Chrome E2E |
| Docker | Docker Compose v2 | Chỉ cho smoke test |

**Lưu ý khi chạy HTTP E2E trên macOS:** supertest mở server bằng `listen(0)` rồi
gọi `127.0.0.1:<cổng>`. Nếu một tiến trình khác trên máy đang giữ đúng cổng đó ở
`127.0.0.1`, request có thể đi nhầm server và test nhận mã trạng thái lạ (300,
404). Đây là giả thuyết ghi ở báo cáo kiểm thử, chưa được chứng minh. Khi gặp, chạy
lại để phân biệt với lỗi thật.

## 3. Lệnh chạy

| Tầng | Thư mục | Lệnh |
| --- | --- | --- |
| Unit Backend | `backend/` | `npx vitest run` (tương đương `npm test`) |
| HTTP E2E | `backend/` | `npx vitest run --config ./vitest.config.e2e.ts` (tương đương `npm run test:e2e`) |
| Unit Frontend | `frontend/` | `npm test` |
| Unit AI Service | `ai-service/` | `python -B -m unittest discover -v` |
| Lint | `backend/`, `frontend/` | `npm run lint` |
| Build | `backend/`, `frontend/` | `npm run build` |
| Smoke Docker | thư mục gốc | `node scripts/docker/generate-env.mjs`, `docker compose up -d --build --wait`, `sh scripts/docker/smoke-test.sh` |
| Runtime và Chrome | `backend/` | Theo quickstart của milestone tương ứng, ví dụ [Quickstart 012](../../specs/012-multi-week-resource-planning/quickstart.md) |

CI (`.github/workflows/ci.yml`) chạy bốn job ở mỗi PR và mỗi lần push lên `main`:
Frontend (test, lint, build), Backend (unit, e2e, lint, build), AI Service
(unittest) và Docker Compose smoke test.

## 4. Tiêu chí đạt

| Mức | Điều kiện |
| --- | --- |
| Mỗi PR | Bốn job CI đạt. Với PR chỉ sửa tài liệu: `git diff --check` và liên kết tương đối đạt |
| Kết thúc milestone (Gate 3, phần nền kế thừa) | Toàn bộ unit và HTTP E2E đạt; runtime MariaDB và Chrome đạt theo checklist acceptance của milestone (`specs/*/checklists/acceptance.md`); ba checksum SHA-256 của artifact AI khớp |
| Bàn giao (nhóm hiện tại) | CI xanh trên `main`, cộng báo cáo kiểm thử ghi mọi lệnh với ngày chạy và nhãn `Passed` / `Not run` / `Blocked` |

Quy tắc ghi kết quả:

- Mỗi con số đi kèm lệnh, ngày chạy, commit và môi trường.
- `Not run` và `Blocked` phải có lý do. Không ghi `Passed` cho lệnh chưa chạy.
- Tách bằng chứng kế thừa (milestone 001–012) với lần chạy của nhóm hiện tại.
- Test chập chờn được ghi lại đúng như quan sát, không chạy lại cho tới khi đạt
  rồi chỉ báo lần đạt.

## 5. AI trong kiểm thử và cách người kiểm lại

**Phần nền kế thừa (milestone 001–012):** test do agent AI (Codex, theo Spec Kit)
viết cùng với mã. Mỗi milestone có checklist acceptance (AT) và Gate 3; người phụ
trách duyệt Gate dựa trên bảng AT và kết quả chạy. Chi tiết nằm ở
[README chương 8](../README.md).

**Nhóm hiện tại (từ 2026-12-10):** AI (Claude Code) được dùng để chạy lại lệnh,
đọc output và ghi báo cáo, chưa dùng để sinh test mới vì đang feature freeze.
Cách kiểm lại:

1. Người đọc output gốc của lệnh, không chỉ đọc tóm tắt của AI.
2. Con số trong báo cáo phải khớp output và khớp log CI của cùng commit.
3. Khi AI khẳng định một lệnh "không chạy được" hoặc "cần dịch vụ X", người kiểm
   cấu hình test để xác nhận. Ví dụ: HTTP E2E từng bị ghi "cần MySQL", nhưng thực
   tế dùng test double (ghi ở `docs/ai-errors-caught.md`).
4. Nếu sau này AI sinh test: người đọc từng assertion, kiểm test thất bại khi đảo
   ngược điều kiện, và không chấp nhận test chỉ khớp hành vi hiện tại mà không gắn
   với yêu cầu (AC) cụ thể.

## 6. Ngoài phạm vi và rủi ro đã biết

- **Không có kiểm thử hiệu năng hoặc tải.** Có một benchmark riêng cho Optimization
  (`backend/test/runtime/resource-optimization-benchmark.mjs`) của phần nền kế thừa.
- **Chưa chạy screen reader** (issue #63).
- **Runtime MariaDB và Chrome không có trong CI.** Hai tầng này chỉ có bằng chứng
  từ lần chạy local của các milestone kế thừa.
- **Coverage chưa được đo** ở lần chạy nào của nhóm hiện tại; `npm run test:cov`
  có sẵn nhưng chưa có ngưỡng.
- **Frontend chưa có test render component**; tầng UI dựa vào Chrome E2E.
- **HTTP E2E phụ thuộc nền tảng:** chập chờn trên macOS và bị timeout khi chạy song song
  trên Windows; chạy tuần tự trên Windows đạt 55/55. Xem
  [báo cáo kiểm thử, mục 3.1 và 3.3](test-report.md#3-phát-hiện-trong-lần-chạy).
