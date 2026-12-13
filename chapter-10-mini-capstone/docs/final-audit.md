# Audit độc lập gói bàn giao (P10.2)

> **Trạng thái:** lần 1, ngày 2026-12-14. Audit tĩnh trên mã tại `main` `4b5a1d0`; chạy lại
> demo-guide trên clone sạch tại `main` `43fabf7` (chỉ khác `4b5a1d0` ở `COURSE_PROGRESS.md` và
> `docs/ai-usage-log.md`).
> Người audit: Khang, người không viết gói bàn giao (issue #50). Agent Claude Code chạy theo
> [prompt P10.2](../prompts/P10.2-review-final-delivery.prompt.md).

## 1. Phạm vi

Bốn tài liệu bản nháp W8-A (#49, merge qua PR #67):
[release-notes](release-notes.md), [demo-guide](demo-guide.md),
[production-readiness](production-readiness.md), [final-delivery](final-delivery.md).
Audit không sửa các file này. Huy sửa theo phát hiện ở dưới, rồi Khang xác nhận lại.

Mức phát hiện theo prompt P10.2:

- **P0:** khẳng định ghi Passed mà không có lần chạy có ngày.
- **P1:** số liệu hoặc trạng thái lệch giữa các tài liệu, hoặc lệch với GitHub hay báo cáo kiểm
  thử chương 8.
- **P2:** link hỏng, câu mơ hồ, thiếu giới hạn đã biết.

## 2. Phát hiện

| # | Mức | Vị trí | Tình huống | Đề xuất |
| --- | --- | --- | --- | --- |
| A-01 | P0 | `production-readiness.md:40` | "Không có secret trong git" ghi **Passed**, nhưng bằng chứng chỉ mô tả thiết kế (`.env` được gitignore, secret sinh ngẫu nhiên). Không có lần quét nào có ngày. Dòng 6 của chính file này quy định "Passed chỉ dùng khi có lần chạy có ngày". | Dẫn một lần quét có ngày. Lần quét của audit này có thể dùng được: ngày 2026-12-14 tại `4b5a1d0`, `git ls-files` không có `.env`, khóa hay file credentials ngoài hai file `.env.example`; hai file này chỉ chứa giá trị mẫu (`replace_me…` hoặc rỗng); `git grep` mẫu khóa AWS, GitHub, Slack, OpenAI và private key không có kết quả. Lần quét chỉ xét `HEAD`, **chưa quét lịch sử git**; cần ghi rõ giới hạn này |
| A-02 | P1 | `production-readiness.md:26` | Dòng "Báo cáo kiểm thử tổng hợp của luồng B" ghi **Not run, chờ issue #46**. Nhưng #46 đã đóng và báo cáo đã merge ở PR #74 ngày 2026-12-13. Dòng này lệch với `final-delivery.md:35` và `release-notes.md:47`, hai chỗ đều ghi đã merge | Ghi Passed, dẫn [báo cáo kiểm thử chương 8](../../chapter-08-ai-software-testing/docs/test-report.md): 368/368 ở cả ba lần chạy |
| A-03 | P1 | `production-readiness.md:13` | "11/11 migration trên MariaDB 10.4.34" dẫn tới [demo-guide mục 5](demo-guide.md#5-kết-quả-chạy-thử). Mục đó không nêu số migration hay phiên bản MariaDB. Bằng chứng được dẫn không chứa khẳng định | Dẫn lần chạy có ghi đủ hai số liệu: [phiếu chạy thử clone sạch](../../chapter-09-ai-technical-documentation/docs/clean-clone-checklist.md) C3 (`10.4.34-MariaDB`) và C5 (11 migration), Huy, 2026-12-13; hoặc ghi số liệu vào demo-guide mục 5 nếu lần chạy ngày 2026-12-12 có quan sát được |
| A-04 | P1 | `final-delivery.md:4`, `:36`, `:56` | Ba chỗ còn ghi chờ đóng #43 và #47. Thực tế #43 đóng qua PR #87 và #47 đóng qua PR #92, cả hai ngày 2026-12-13 | Ghi #43, #47 đã đóng. Trạng thái Gate 2 do Technical Lead chốt (PR #88 đang cập nhật `COURSE_PROGRESS.md`) |
| A-05 | P1 | `release-notes.md:45-47` | Bảng ghi "Trạng thái (2026-12-13)" nhưng có ba chỗ lệch với GitHub: dòng W8-A ghi PR #67 "Chờ review", trong khi PR này đã merge ngày 2026-12-13; dòng W2-B thiếu PR #87; dòng W5, W6 thiếu PR #85, #86 và #89–#92 | Cập nhật theo GitHub và ghi lại ngày cập nhật |
| A-06 | P2 | `production-readiness.md` mục 5; `release-notes.md:56-62` | Thiếu các giới hạn đã biết có trong tài liệu khác: HTTP E2E chập chờn trên macOS, Technical Lead đã ghi là rủi ro đã biết ở PR #74 ([báo cáo kiểm thử](../../chapter-08-ai-software-testing/docs/test-report.md#31-http-e2e-chập-chờn-trên-macos), mục 3.1); HTTP E2E bị timeout khi chạy song song trên Windows (mục 3.3); screen reader chưa chạy (#63); quyền `600` của `.env` không có hiệu lực trên Windows ([developer guide](../../chapter-09-ai-technical-documentation/docs/developer-guide.md#2-cách-a-docker-compose-nhanh-nhất), mục 2) | Thêm các dòng này vào mục 5, hoặc dẫn tới mục 6 của [chiến lược kiểm thử](../../chapter-08-ai-software-testing/docs/test-strategy.md#6-ngoài-phạm-vi-và-rủi-ro-đã-biết) |
| A-07 | P2 | `demo-guide.md:23-25`, `:30` | Có hai chỗ hướng dẫn chưa nói: (1) chạy lại `generate-env.mjs` khi đã có `.env` thì script dừng với lỗi "`.env` đã tồn tại" (`scripts/docker/generate-env.mjs:10-11`). Người làm theo "từ trạng thái sạch" lần hai sẽ thấy lỗi mà không biết là bình thường. (2) Tên project Compose cố định là `rms-ai` (`docker-compose.yml:11`), nên `docker compose down -v` xóa database của mọi stack `rms-ai` trên máy, kể cả stack của clone khác. Cổng 8080 cũng cố định trong tài liệu, dù đổi được bằng `RMS_HTTP_PORT` (`docker-compose.yml:26`) | Ghi rằng lỗi `.env` đã tồn tại là bình thường. Dẫn tới developer guide mục 2, nơi đã có cảnh báo về tên project và cách đổi cổng (PR #90) |
| A-08 | P2 | `production-readiness.md:43` | Giới hạn đăng nhập ghi Passed, nhưng bằng chứng chỉ là mô tả mã và hồ sơ review. Hành vi này có unit test `backend/src/auth/login-rate-limiter.spec.ts`, nằm trong 368 ca của W0 ngày 2026-12-12 | Dẫn test và lần chạy W0 |
| A-09 | P2 | `production-readiness.md:3` | Dòng đầu ghi "Ngày kiểm: 2026-12-12", nhưng dòng 32 dẫn kết luận của PR #74 ngày 2026-12-13 | Ghi ngày cập nhật cuối, hoặc ghi ngày theo từng dòng |
| A-10 | P2 | `demo-guide.md:63` | Bước 7 ghi "lịch sử và so sánh", còn [kế hoạch](../../docs/completion-plan.md#8-kịch-bản-demo-7-phút) mục 8 ghi "lịch sử và xu hướng" | Thống nhất một cách gọi. Nếu demo có chỉ xu hướng thì ghi rõ màn hình nào |
| A-11 | P2 | `frontend/index.html:10-13` (không ghi trong gói) | Frontend tải font Inter từ Google Fonts. Mất mạng thì ứng dụng vẫn chạy, chỉ đổi sang font hệ thống (`frontend/src/styles/tokens.css:54`). Nhưng máy demo vẫn gửi request ra ngoài, và giao diện có thể trông khác khi không có mạng | Ghi vào mục giới hạn của production-readiness. Không sửa mã trong feature freeze |

A-07, ý (1) đã được xác nhận khi chạy thật ở mục 4: chạy lại `generate-env.mjs` thì exit 1.

Tổng: **1 P0, 4 P1, 6 P2**. Cả 11 phát hiện đều là lỗi ghi chép tài liệu. Audit không thấy khẳng
định nào sai về hành vi của ứng dụng.

## 3. Đã kiểm và khớp

| Khẳng định | Đối chiếu | Kết quả |
| --- | --- | --- |
| Tag `v1.0.0-rc1` trên `ab29c1f`, commit merge PR #39 (`release-notes.md:5`) | `git rev-list -n1 v1.0.0-rc1`, `git log -1 ab29c1f` | Khớp |
| Trạng thái merge của 24 PR liên quan (#39 đến #87) | `gh pr view` | Khớp, trừ các chỗ ở A-04, A-05 |
| Run CI `48953018024`: 4/4 job success, ngày 2026-12-12, gồm job Compose trên runner mới (`production-readiness.md:12`) | `gh run view` | Khớp |
| CI 4/4 trên PR #57, #58, #60, #61; CI trên `main` tại `46ec7a6`, `7752b65` (`production-readiness.md:25`, `final-delivery.md:12`) | `gh pr checks`, `gh run list --commit` | Khớp |
| Mã ứng dụng tại `7ca0372` giống `46ec7a6` (`demo-guide.md:75`) | `git diff --stat` trên `frontend`, `backend`, `ai-service`, `scripts`, `docker-compose.yml` | Khớp, không khác dòng nào |
| Seed: 12 Employee, 10 Skill, 7 Project, 5 Sprint, 18 Task, 4 tài khoản; DEV gắn Nguyễn Minh Anh với 4 kỹ năng đã ghi; PM sở hữu 6/7 Project (`demo-guide.md:29-42`) | `backend/src/database/seed-showcase.ts:16`, `:32-70`, `:83-104` | Khớp |
| 11 migration | `backend/src/database/migrations/` | Khớp |
| Tên biến `SHOWCASE_*` của 4 tài khoản | `seed-showcase.ts:19`, `.env.example` | Khớp |
| Giới hạn 5 lần mỗi email, 30 lần mỗi nguồn, 15 phút | `backend/src/auth/login-rate-limiter.ts:4`, `:24` | Khớp |
| Chỉ mở `127.0.0.1:8080` | `docker-compose.yml:26`; [bằng chứng W7](../../docs/evidence/w7-docker-ci.md) | Khớp |
| 11 route trong kịch bản 7 phút (`demo-guide.md:57-63`) | `@Controller`, `@Get`, `@Post`, `@Put`, `@Patch` trong `backend/src` | Đủ 11 route |
| demo-flow kiểm DEV gửi revision cũ bị 409 | `scripts/docker/demo-flow.mjs:132` | Khớp |
| Cookie `__Host-` và `Secure` ở chế độ HTTPS | `backend/src/auth/auth.config.ts:38`, `:42` | Khớp |
| `fastapi`, `uvicorn` chưa ghim phiên bản | `ai-service/requirements.txt` | Khớp |
| `LOCK IN SHARE MODE` dùng có chủ ý cho MariaDB | `backend/src/tasks/task-writer.service.ts:50-56` | Khớp |
| Test `project-authorization`, `hr-authorization` có trong bộ E2E | `backend/test/*.e2e-spec.ts` | Khớp |
| Ba hash CRLF khớp Quickstart 004 (`production-readiness.md:32`) | `specs/004-…/quickstart.md:11-13` | Khớp tiền tố và hậu tố |
| Số liệu 368/368 và ba lần chạy (`final-delivery.md:43-48`) | Báo cáo kiểm thử chương 8, mục 2.3 | Khớp |
| Bảng TBD chương 4: 7 đã chốt, 4 chốt một phần, 1 giữ lại (`final-delivery.md:31`) | README chương 4: 6/4/2, sau đó TBD-09 được chốt (#64) | Khớp |
| `ai-errors-caught.md` có mục Luồng A và Luồng B | Tiêu đề mục | Khớp |
| Liên kết tương đối và anchor trong `chapter-10-mini-capstone/` | Script kiểm link | 0 lỗi |
| Repo không chứa file rác (`.env`, `.DS_Store`, log, `__pycache__`, `node_modules`) | `git ls-files` | Sạch |
| Ứng dụng không phụ thuộc dịch vụ ngoài lúc chạy | Tìm URL ngoài trong `frontend`, `backend/src/main.ts`, `ai-service` | Chỉ có Google Fonts (A-11) và hai link GitHub ở trang đăng nhập |

## 4. Chạy lại demo-guide từ trạng thái sạch

Khang chạy trên macOS ngày 2026-12-14. Docker 29.10.2, Compose 5.1.3, chạy trong máy ảo Lima
`rms-docker`, vì Docker Desktop không chạy được trên máy này; Node v24.15.0. Lần chạy dùng clone
mới từ GitHub. Lệnh theo đúng mục 2 và 4 của demo-guide, với hai chỗ lệch:

- Thêm `RMS_HTTP_PORT=8180` vào `.env`, vì cổng 8080 của máy đang dùng cho việc khác.
- Đặt `COMPOSE_PROJECT_NAME=rms-ai-audit`, để `down -v` không chạm vào stack `rms-ai` khác.

| Bước theo demo-guide | Kết quả | So với demo-guide và production-readiness |
| --- | --- | --- |
| `generate-env.mjs` | Passed: `.env` quyền `-rw-------`. Chạy lần hai: "`.env` đã tồn tại", exit 1 | Khớp mã; xác nhận A-07 |
| `docker compose down -v`, rồi `up -d --build --wait --wait-timeout 300` | Passed: exit 0; 5 dịch vụ healthy; `db-init` thoát mã 0 | Khớp |
| Migration, seed | Passed: 11 migration; MariaDB `10.4.34`; đếm trong database: Employee 12, Skill 10, Project 7, Sprint 5, Task 18, tài khoản 4 | Khớp `demo-guide.md:29` và `production-readiness.md:13` |
| `smoke-test.sh` | Passed 6/6: `scored`, `synthetic-logreg-v1`, probability 0.1025 | Khớp [bằng chứng W7](../../docs/evidence/w7-docker-ci.md) |
| `demo-flow.mjs .env` | **Passed 11/11**: Risk 0.980 → 0.945; Apply gửi lại trả cùng id; DEV gửi revision cũ bị 409; lịch sử 2 mục | Khớp `demo-guide.md:75` |
| Cổng mở ra máy chủ | Passed: chỉ `127.0.0.1:8180` được publish; 3000 và 8001 không trả lời. Cổng 3306 không kiểm, vì trên máy này đang có dịch vụ khác dùng | Khớp `production-readiness.md:41`, trừ 3306 |
| `docker compose down`, rồi `up -d --wait` trên volume cũ | Passed: "No migrations are pending"; seed được bỏ qua; smoke vẫn 6/6 | Khớp `production-readiness.md:14` |

Ghi chú về môi trường, không tính là phát hiện:

- **Lần dựng đầu lỗi do môi trường.** Clone đầu tiên nằm trong `/private/tmp`, thư mục máy ảo Lima
  không mount, nên Docker không bind-mount được `scripts/docker/db-init.sh`
  (`docker-compose.yml:79`). Chuyển clone vào thư mục home thì chạy được. Docker Desktop là môi
  trường demo-guide yêu cầu, và mặc định chia sẻ cả `/private`.
- **Thời gian `up` 21 giây** là thời gian khi đã có cache image của lần dựng đầu, nên không đo được
  thời gian build từ đầu.
- **Dọn dẹp:** sau khi chạy đã gỡ stack bằng `docker compose down -v --rmi local` và xóa clone tạm.

## 5. Chưa kiểm

| Việc | Trạng thái |
| --- | --- |
| Thao tác demo trên giao diện trình duyệt | Not run. Thuộc #53 |
| Quét secret trong lịch sử git | Not run. Lần quét ở A-01 chỉ xét `HEAD` |
| `docker compose restart backend` xóa bộ đếm giới hạn đăng nhập (`demo-guide.md:48`) | Not run |
| Xác nhận lại sau khi #49 sửa | Chờ Huy sửa |
