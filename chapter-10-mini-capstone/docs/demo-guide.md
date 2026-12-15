# Hướng dẫn demo RMS-AI

> **Trạng thái:** bản nháp W8-A (issue #49), chờ audit #50. Kịch bản đã chạy thử qua API ngày
> 2026-12-12. Phần thao tác trên giao diện chưa được chạy lại theo tài liệu này (xem mục 5).

## 1. Chuẩn bị

| Cần có | Ghi chú |
| --- | --- |
| Docker Desktop (đã kiểm với 29.6.2, Compose v5.3.1) | Không cần cài Node, Python hay MariaDB trên máy |
| Node.js bất kỳ bản hỗ trợ `fetch` | Chỉ cần để chạy script kiểm tra ở mục 4 |
| Trình duyệt | Mở `http://localhost:8080` |

Nếu phần mềm diệt virus quét HTTPS (ví dụ AVG), lần build image đầu tiên có thể lỗi chứng chỉ khi
tải gói npm và pip. Tạm tắt tính năng quét HTTPS trong lúc build rồi bật lại. Chi tiết ở
[bằng chứng W7](../../docs/evidence/w7-docker-ci.md).

## 2. Dựng hệ thống từ trạng thái sạch

Chạy từ thư mục gốc repo:

```bash
node scripts/docker/generate-env.mjs        # sinh .env với secret ngẫu nhiên, đã gitignore
docker compose down -v                      # xoá database cũ nếu có (dữ liệu showcase seed lại được)
docker compose up -d --build --wait --wait-timeout 300
bash scripts/docker/smoke-test.sh           # 6 kiểm tra nhanh
```

`db-init` chạy 11 migration rồi seed dữ liệu showcase: 12 Employee, 10 Skill, 7 Project, 5 Sprint,
18 Task và 4 tài khoản. Chỉ cổng `127.0.0.1:8080` được mở ra máy chủ.

Lưu ý khi làm lại lần hai:

- `generate-env.mjs` dừng với lỗi `.env` đã tồn tại nếu file đã có (`scripts/docker/generate-env.mjs:10-11`).
  Đây là bình thường: giữ `.env` cũ và bỏ qua lệnh này. Chỉ thêm `--force` khi muốn sinh secret mới,
  và khi đó phải `down -v` vì mật khẩu database cũ không còn khớp.
- Tên project Compose cố định là `rms-ai`, nên `docker compose down -v` xoá database của mọi
  stack `rms-ai` trên máy, kể cả stack của clone khác. Cổng 8080 đổi được bằng `RMS_HTTP_PORT`.
  Xem [developer guide, mục 2](../../chapter-09-ai-technical-documentation/docs/developer-guide.md#2-cách-a-docker-compose-nhanh-nhất).

## 3. Tài khoản demo

| Vai trò | Email | Mật khẩu |
| --- | --- | --- |
| PM | `pm@showcase.rms-ai.invalid` | biến `SHOWCASE_PM_PASSWORD` trong `.env` |
| PM khác | `pm-other@showcase.rms-ai.invalid` | `SHOWCASE_OTHER_PM_PASSWORD` |
| HR | `hr@showcase.rms-ai.invalid` | `SHOWCASE_HR_PASSWORD` |
| DEV | `dev@showcase.rms-ai.invalid` | `SHOWCASE_DEV_PASSWORD` |

Tài khoản DEV liên kết với Employee **Nguyễn Minh Anh** (kỹ năng Thanh toán, Kiểm thử CI, NestJS,
Thiết kế API). PM sở hữu 6 trong 7 Project; Project thứ 7 thuộc PM khác.

**Giới hạn đăng nhập:** backend đếm mọi lần đăng nhập, kể cả đăng nhập đúng: tối đa 5 lần cho mỗi
email và 30 lần cho mỗi địa chỉ nguồn trong 15 phút
([login-rate-limiter.ts](../../backend/src/auth/login-rate-limiter.ts)). Khi tập dượt nhiều lần
liên tục, nên mở mỗi vai trò trong một cửa sổ riêng và giữ phiên. Nếu bị khoá, bộ đếm nằm trong bộ
nhớ nên `docker compose restart backend` sẽ xoá bộ đếm.

## 4. Kịch bản 7 phút

Theo [kế hoạch hoàn thiện](../../docs/completion-plan.md) mục 8. Cột "Kiểm qua API" là bước tương
ứng trong `scripts/docker/demo-flow.mjs`.

| # | Vai trò, thời lượng | Thao tác | Điều cần chỉ ra | Kiểm qua API |
| --- | --- | --- | --- | --- |
| 1 | HR, 1,5 phút | Mở ma trận quỹ giờ 4 tuần, chỉnh quỹ giờ tuần hiện tại của Nguyễn Minh Anh | Summary 4 tuần; revision chống ghi đè | `PATCH /employees/:id/availability` |
| 2 | PM, 4 phút | Mở Portfolio, chọn "Hệ thống cổng thanh toán", chạy đánh giá Risk, mở phần giải thích (XAI) | Xác suất, `modelVersion`, đóng góp của từng đặc trưng | `POST /projects/:id/risk-assessments` |
| 3 | | Chạy Recommendation cho skill NestJS, rồi What-if với ứng viên Nguyễn Minh Anh | What-if không đổi phân bổ thật | `resource-recommendations`, `simulations` |
| 4 | | ACCEPT, rồi Apply | ACCEPT chưa tạo phân bổ; Apply mới ghi; bấm lại không tạo bản ghi thứ hai | `decisions`, `decisions/:id/apply` |
| 5 | | Giao một Task TODO cho Nguyễn Minh Anh | Chỉ người có phân bổ trong tuần mới đủ điều kiện | `assignment-candidates`, `PUT …/assignment` |
| 6 | DEV, 1 phút | Xem Task được giao, đổi sang IN_PROGRESS | DEV chỉ đổi được `status` Task của mình | `PATCH /auth/me/tasks/:id/status` |
| 7 | PM, 0,5 phút | Đánh giá lại Risk, mở lịch sử: biểu đồ "Xu hướng Risk theo các lượt đánh giá" và "So sánh hai lượt" | Lịch sử có 2 lần, xu hướng qua các lượt, so sánh hai assessment | `risk-assessments`, `…/comparison` |

Kiểm nhanh toàn bộ kịch bản (ghi dữ liệu thật vào database showcase):

```bash
node scripts/docker/demo-flow.mjs .env
```

## 5. Kết quả chạy thử

| Lần chạy | Kết quả |
| --- | --- |
| 2026-12-12, commit `7ca0372` (mã ứng dụng giống `main` `46ec7a6`; `main` chỉ thêm skill và playbook cho agent), database vừa tạo bằng `docker compose down -v` rồi `up --wait` | **Passed** 11/11 bước của `demo-flow.mjs`. Risk 0,980 → 0,945 sau khi DEV đổi trạng thái Task. Smoke test 6/6 Passed |
| Thao tác trên giao diện theo bảng mục 4 | **Not run**. Chưa bấm qua giao diện theo đúng tài liệu này. Việc tập dượt có bấm giờ thuộc issue #53 |
| Runner MariaDB và Chrome có sẵn (`backend/test/runtime/*.mariadb.mjs`, `*.chrome.mjs`) | **Blocked**: runner cần XAMPP MariaDB trên Windows và datadir trong `.local/mvp012/gate3/`; máy hiện tại chưa có |

## 6. Khi gặp sự cố

| Triệu chứng | Cách xử lý |
| --- | --- |
| Đăng nhập báo đã thử quá nhiều lần | Chờ 15 phút hoặc `docker compose restart backend` |
| Muốn trở lại dữ liệu ban đầu | `docker compose down -v` rồi `docker compose up -d --wait` |
| Không còn Task TODO chưa giao | Như trên, dữ liệu seed có sẵn Task TODO |
| Build image lỗi chứng chỉ | Xem mục 1 |
| Máy demo hỏng | Dùng video dự phòng (issue #53, chưa có) |
