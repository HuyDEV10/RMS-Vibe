# Báo cáo kiểm thử RMS-AI

- Ngày lập: 2026-12-13. Người lập: Nguyễn Văn Khang (luồng B, W5), Claude Code chạy lệnh và ghi output.
- Người review: Nguyễn Đăng Đức Huy.
- Chiến lược và cách chạy từng tầng: [test-strategy.md](test-strategy.md).

Báo cáo tách ba nguồn bằng chứng:

1. **Lần chạy của Khang** (mục 1): chạy local ngày 2026-12-13.
2. **Các lần chạy khác của nhóm hiện tại** (mục 2): W0 do Huy chạy và CI trên `main`.
3. **Bằng chứng kế thừa** (mục 4): Gate 3 của milestone 001–012, trước 2026-12-10.
   Nhóm hiện tại chỉ trích lại, không chạy lại các bước runtime và Chrome.

Nhãn: `Passed` (đã chạy và đạt), `Failed` (đã chạy và không đạt), `Not run` (chưa
chạy, có lý do), `Blocked` (không chạy được vì thiếu điều kiện).

## 1. Lần chạy của Khang (2026-12-13)

| Trường | Giá trị |
| --- | --- |
| Thời điểm | 2026-12-13 06:01 UTC (13:01 giờ Việt Nam) |
| Commit | `1db5a9a`, nhánh `khang/w4-close-out`. Nhánh này chỉ khác `main` (`e3a807d`) ở tài liệu, nên mã được kiểm giống `e3a807d` |
| Máy | macOS (Darwin 27.0.0) |
| Node.js / npm | v24.15.0 / 12.0.2 |
| Python / scikit-learn | 3.12.16 / 1.8.0 (Python hệ thống, không dùng venv) |
| Database | Không dùng |

| Phạm vi | Thư mục | Lệnh | Kết quả |
| --- | --- | --- | --- |
| Unit AI Service | `ai-service/` | `python -B -m unittest discover -v` | **Passed**: 15/15 |
| Unit Frontend | `frontend/` | `npm test` | **Passed**: 75/75 |
| Lint Frontend | `frontend/` | `npm run lint` | **Passed**: exit 0 |
| Build Frontend | `frontend/` | `npm run build` | **Passed** |
| Unit Backend | `backend/` | `npx vitest run` | **Passed**: 223/223 (26 file) |
| HTTP E2E Backend | `backend/` | `npx vitest run --config ./vitest.config.e2e.ts` | **Passed có lưu ý**: 55/55 ở đa số lần chạy; có ca chập chờn, xem mục 3.1 |
| Lint Backend | `backend/` | `npm run lint` | **Passed**: exit 0 |
| Build Backend | `backend/` | `npm run build` | **Passed**: exit 0 |
| Checksum artifact AI | `ai-service/artifacts/` | `shasum -a 256 *.json` | **Passed có lưu ý**: khớp sau khi chuẩn hóa xuống dòng, xem mục 3.2 |
| Coverage | `backend/` | `npm run test:cov` | **Not run**: chưa có ngưỡng coverage nào được thống nhất, nên con số không dùng để quyết định gì |
| Smoke Docker Compose | thư mục gốc | `docker compose up ... && sh scripts/docker/smoke-test.sh` | **Not run** local: CI đã chạy cùng commit mã, xem mục 2 |
| Runtime MariaDB | `backend/` | `node test/runtime/*.mariadb.mjs` | **Not run**: cần instance MariaDB 10.4 riêng, clone dữ liệu dưới `.local/` và biến môi trường theo quickstart; máy này chưa dựng. Ngoài phạm vi W5 |
| Chrome E2E | `backend/` | `node test/runtime/*.chrome.mjs` | **Not run**: cần cả stack MariaDB, NestJS, FastAPI và Chrome; phụ thuộc runtime MariaDB ở trên |

Lint Frontend và Backend được chạy cùng ngày, trên cùng commit, trong lúc kiểm chứng
PR #72.

## 2. Các lần chạy khác của nhóm hiện tại

### 2.1. CI trên `main`

Run [`49059029067`](https://github.com/HuyDEV10/RMS-Vibe/actions/runs/49059029067),
commit `e3a807d` (merge PR #59), 2026-12-13 02:57 UTC. Số liệu lấy từ log của run.

| Job | Kết quả |
| --- | --- |
| Frontend (test, lint, build) | **Passed**: 75/75 |
| Backend (unit, e2e, lint, build) | **Passed**: unit 223/223 (26 file), HTTP E2E 55/55 (12 file) |
| AI Service (unittest) | **Passed**: 15/15 |
| Docker Compose smoke test | **Passed**: 6/6 bước (frontend `/`, backend `/api/health`, AI `/ai-service/health`, đăng nhập PM showcase, danh sách dự án, đánh giá rủi ro qua AI Service) |

### 2.2. W0 (Huy, 2026-12-12)

Commit `8194191`, clone sạch trên máy ảo Linux, Node 22.23.5: **368/368 Passed**
(AI 15, Frontend 75, Backend unit 223, HTTP E2E 55), build và lint hai app đạt.
Runtime MariaDB, Chrome E2E và checksum: **Not run**.
[Bằng chứng W0](../../docs/evidence/w0-regression-2026-12-12.md).

### 2.3. Tổng hợp

| Tầng | Khang (2026-12-13) | CI `e3a807d` | W0 `8194191` |
| --- | --- | --- | --- |
| Unit AI | 15/15 | 15/15 | 15/15 |
| Unit Frontend | 75/75 | 75/75 | 75/75 |
| Unit Backend | 223/223 | 223/223 | 223/223 |
| HTTP E2E | 55/55, có ca chập chờn | 55/55 | 55/55 |
| Tổng | 368/368 | 368/368 | 368/368 |
| Smoke Docker | Not run | Passed | Not run |
| Checksum AI | Passed sau chuẩn hóa | Not run | Not run |
| Runtime MariaDB, Chrome | Not run | Not run (không có trong CI) | Not run |

## 3. Phát hiện trong lần chạy

### 3.1. HTTP E2E chập chờn trên macOS

Đã chạy lặp để đo, tổng cộng 23 lần trên máy macOS ở mục 1:

| Cách chạy | Số lần | Không đạt | Test không đạt |
| --- | ---: | ---: | --- |
| Toàn bộ HTTP E2E | 7 | 2 | `app.e2e-spec.ts` "rejects invalid input and unknown parents" (nhận 300 thay vì 400); `hr-dev-workspace.e2e-spec.ts:30` "rejects non-DEV access…" (nhận 404 thay vì 400) |
| Chỉ `test/app.e2e-spec.ts` | 8 | 1 | Cùng test trong `app.e2e-spec.ts` |
| Chỉ test "rejects invalid input…" | 8 | 0 | — |

Mỗi lần lỗi là một request khác nhau, và mã trạng thái nhận được không phải mã
mà route đó có thể trả (300 Multiple Choices không có trong backend). CI trên Linux
đạt.

**Giả thuyết, chưa chứng minh:** supertest gọi `app.listen(0)`, server nghe trên
`::`, rồi supertest gửi request tới `127.0.0.1:<cổng>`
(`backend/node_modules/supertest/lib/test.js:63`, `:69`). Lúc chạy, máy có nhiều
tiến trình đang nghe trên cổng tạm của `127.0.0.1` (trình soạn thảo, ứng dụng ghi
chú, máy ảo). Nếu cổng hệ điều hành cấp trùng với một cổng đó, request đi tới tiến
trình khác. Hướng xác minh: cho fixture nghe cố định trên `127.0.0.1` rồi chạy
lặp. Đây là thay đổi ở mã test, ngoài phạm vi W5 và cần Technical Lead đồng ý
trong feature freeze.

**Quyết định của Technical Lead** (Huy, review PR #74, 2026-12-13): ghi nhận là rủi ro
đã biết; CI Linux là chuẩn đạt/không đạt; không sửa mã test trong feature freeze; giả
thuyết cổng tạm của supertest để lại kiểm sau freeze.

### 3.2. Checksum artifact AI phụ thuộc ký tự xuống dòng

Giá trị tham chiếu ở
[Quickstart 004](../../specs/004-ai-risk-prediction-enhancement/quickstart.md#1-artifact-và-điểm-tham-chiếu)
được đo trên working tree Windows. Trên macOS, file trong Git dùng LF, nên hash
khác. Sau khi đổi LF thành CRLF trong bộ nhớ (không sửa file), cả ba hash khớp:

| File | SHA-256 bytes LF (macOS, Linux, Docker) | Khớp tham chiếu sau khi đổi sang CRLF |
| --- | --- | --- |
| `model.json` | `4687b1749d607b576e6ad7b1d3c9789a2dec29c76d681905dd18cc983c3a0642` | Có (`2b5063fc…`) |
| `input-schema.json` | `4213d1ecbb33c97a4b18c8ce374aee08e8e06e2e238f83db882730c7bba916ff` | Có (`2f2b01f2…`) |
| `metrics.json` | `d9b59416a2009e7c27b670c7b55830ac2a0997bda993978f72694512d449f8a1` | Có (`7adfe4e5…`) |

Kết luận: nội dung artifact không đổi kể từ milestone 004. AI Service không kiểm
hash lúc chạy (`ai-service/risk.py` chỉ kiểm `modelVersion`), nên đây là vấn đề của
tài liệu kiểm chứng, không ảnh hưởng hành vi. Người kiểm trên macOS hoặc Linux cần
dùng bảng LF ở trên, hoặc chuẩn hóa xuống dòng trước khi so.

**Quyết định của Technical Lead** (Huy, review PR #74, 2026-12-13): chấp nhận bảng hash
bản LF. Kết quả khớp lần kiểm của Huy trên working tree Windows (CRLF) ngày 2026-12-12;
nội dung artifact không đổi.

### 3.3. HTTP E2E bị timeout khi chạy song song trên Windows

Nguồn: Huy chạy hướng dẫn developer trên clone sạch, Windows 11, mã tại `b9ca9ff`, ngày
2026-12-13 (phiếu chạy thử trên PR #86, chỗ vướng V7). Đây là lần đầu HTTP E2E chạy trên
Windows; W0 chạy trên máy ảo Linux.

| Cách chạy | Kết quả |
| --- | --- |
| `npm run test:e2e` (12 file chạy song song), 3 lần | Lỗi 21, 27 và 32 trên 55 ca, đều do timeout (5 s, 10 s, 20 s); riêng bước import mất 43–62 s |
| Chỉ file `project-authorization` | Đạt, 376 ms |
| Cả bộ với `--testTimeout=120000` | 53/55 |
| Cả bộ chạy tuần tự `--no-file-parallelism` | **55/55**, 72 s |

Kết luận của người chạy: lỗi do thời gian, không phải logic, vì từng file chạy riêng đều
đạt và chạy tuần tự đạt đủ. Máy có 20 luồng CPU và không có tải lạ. **Nguyên nhân gốc chưa
xác định**; một giả thuyết chưa kiểm là phần mềm diệt virus quét thư mục tạm.

Trên Windows, chạy HTTP E2E bằng:

```powershell
cd backend
npx vitest run --config ./vitest.config.e2e.ts --no-file-parallelism
```

Không sửa mã hay cấu hình test trong feature freeze. Đổi mặc định sang chạy tuần tự là
thay đổi cấu hình test, cần Technical Lead quyết định.

## 4. Bằng chứng kế thừa (milestone 001–012)

Kết quả do các vòng trước ghi ở Gate 3. Nhóm hiện tại không chạy lại các bước runtime
MariaDB và Chrome.

| Milestone | Ngày | Hồi quy tự động | Runtime và Chrome đã ghi |
| --- | --- | --- | --- |
| 012 Multi-week Resource Planning | 2026-12-06 | 364/364 (Frontend 71, Backend unit 223, HTTP E2E 55, AI 15) | 20/20 AT; MariaDB clone 011→012, Chrome 1366×768 và 390 px |
| 011 AI Risk Intelligence | 2026-12-06 | 357/357 | 20/20 AT; MariaDB 10.4.32, Chrome 158 cùng FastAPI thật |
| 010 Task Assignment Closed Loop | 2026-12-05 | 347/347 | 16 AT; MariaDB 10.4.32, Chrome 158 |

Chi tiết từng milestone, checklist acceptance và các milestone cũ hơn nằm ở
[README chương 8](../README.md) và `specs/*/checklists/acceptance.md`.

Số ca Frontend tăng từ 71 (012) lên 75 (W0). Theo `git log`, sau 2026-12-06 chỉ có
commit kế thừa `cb4c711` (2026-12-07, cải tổ UI/UX) sửa test Frontend, ở
`dev-workspace.test.mjs` và `portfolio-overview.test.mjs`. Báo cáo này chưa đếm lại
từng ca.

## 5. Kết luận

- Toàn bộ 368 ca kiểm thử tự động đạt ở cả ba lần chạy của nhóm hiện tại. Lint và
  build hai app đạt.
- Hai lưu ý đã được Technical Lead quyết định ở review PR #74: test HTTP E2E chập chờn
  trên macOS là rủi ro đã biết, CI Linux là chuẩn (mục 3.1); chấp nhận bảng checksum bản
  LF (mục 3.2).
- Lưu ý thứ ba, từ lần chạy của Huy trên Windows, **còn chờ Technical Lead quyết định**:
  HTTP E2E bị timeout khi chạy song song, đạt 55/55 khi chạy tuần tự (mục 3.3).
- Runtime MariaDB và Chrome E2E chưa được nhóm hiện tại chạy lại. Bằng chứng cho hai
  tầng này vẫn là của phần nền kế thừa.
