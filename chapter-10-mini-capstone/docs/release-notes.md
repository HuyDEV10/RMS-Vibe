# Release notes — RMS-AI v1.0.0 (bản nháp)

> **Trạng thái:** bản nháp W8-A (issue #49). Chưa phát hành. Tag `v1.0.0` chỉ được tạo sau khi
> Gate 2 xong, audit #50 không còn P0 và Technical Lead duyệt. Tag tiền phát hành
> `v1.0.0-rc1` (Gate 1) đã có, đặt trên `ab29c1f`, commit merge PR #39.

## 1. Bản phát hành này là gì

RMS-AI hỗ trợ PM dự báo rủi ro trễ hạn và xem xét phương án phân bổ nhân sự theo luồng: đánh giá
Risk → đề xuất → tối ưu → What-if → PM quyết định → áp dụng → giao Task → theo dõi tiến độ.
Ba workspace PM, HR và DEV; ba dịch vụ React + NestJS + FastAPI trên MariaDB.

Bản v1.0.0 không thêm tính năng so với milestone 012. Từ 12/12/2026 dự án ở feature freeze. Phần
việc của bản này là đóng gói, kiểm chứng và hồ sơ.

## 2. Phần nền kế thừa (milestone 001–012)

Do tài khoản khác thực hiện trước 10/12/2026. Nhóm hiện tại nhận bàn giao, không phải tác giả.

| Milestone | Phạm vi |
| --- | --- |
| [001](../../specs/001-what-if-simulation/) | What-if: mô phỏng giả định, không ghi phân bổ |
| [002](../../specs/002-auth-rbac/) | Đăng nhập, phiên, phân quyền PM/HR/DEV phía server |
| [003](../../specs/003-pm-decision-workflow/) | PM ACCEPT hoặc REJECT sau What-if |
| [004](../../specs/004-ai-risk-prediction-enhancement/) | Mô hình Risk `synthetic-logreg-v1` và giải thích (XAI) |
| [005](../../specs/005-resource-allocation-optimization/) | Tối ưu phân bổ nguồn lực |
| [006](../../specs/006-apply-allocation/) | Apply phân bổ từ quyết định ACCEPT |
| [007](../../specs/007-mvp-finalization/) – [009](../../specs/009-hr-dev-workspace-completion/) | Hoàn thiện MVP, UI/UX, workspace HR và DEV |
| [010](../../specs/010-task-assignment-closed-loop/) | Giao Task và vòng khép kín |
| [011](../../specs/011-ai-risk-intelligence/) | Portfolio, lịch sử, so sánh và xu hướng Risk |
| [012](../../specs/012-multi-week-resource-planning/) | Lập kế hoạch nguồn lực 4 tuần |

Chi tiết milestone 012: [release notes 012](../../chapter-09-ai-technical-documentation/docs/milestone-012-release-notes.md).

## 3. Phần nhóm hiện tại làm (từ 10/12/2026)

| Gói | Nội dung | PR | Trạng thái (2026-12-14) |
| --- | --- | --- | --- |
| W0 | Kế hoạch hoàn thiện, chạy lại 368 test, nhật ký AI | #39 | Đã merge |
| W7 | Docker Compose, Dockerfile, CI GitHub Actions, smoke test | #57 | Đã merge |
| W1 | Chapter 2: file ngữ cảnh dự án cho phiên AI | #58 | Đã merge |
| W2-A | Prompt và lỗi AI đã bắt, luồng A | #60 | Đã merge |
| W3 | Chapter 5: duyệt B1, 6 ADR, 3 sơ đồ UML | #61 | Đã merge |
| Gate 1 | Ghi nhận Gate 1, tag `v1.0.0-rc1` | #66 | Đã merge |
| W2-B, W4 | Hồ sơ review mã chương 7, bảng 12 TBD chương 4, prompt và lỗi AI luồng B | #59, #69–#72, #87 | Đã merge; #43, #45 đã đóng |
| W8-A | Gói bàn giao chương 10, script kiểm kịch bản demo | #67 | Đã merge; đang sửa theo audit #50 |
| W5, W6 | Chiến lược và báo cáo kiểm thử chương 8, hướng dẫn người dùng và developer chương 9, chạy thử trên clone sạch | #73–#78, #85, #86, #88–#92 | Đã merge; #46, #47 đã đóng |
| W8-B (1/3) | Audit tĩnh gói bàn giao theo P10.2 | #94 | Đã approve; 1 P0, 4 P1, 6 P2 |
| X2 (1/2) | Kịch bản kiểm thử screen reader | #81 | Đã merge; kết quả VoiceOver còn chờ (#63) |
| X3 | Chốt TBD-09: giữ nguyên vòng đời quyết định PM | #84 | Đã merge, đóng #64 |

## 4. Cách chạy

Xem [demo-guide](demo-guide.md). Tóm tắt: `node scripts/docker/generate-env.mjs`, rồi
`docker compose up -d --build --wait`, mở `http://localhost:8080`.

## 5. Giới hạn đã biết

- Risk dùng dữ liệu tổng hợp. Điểm Risk mô tả kết quả trên snapshot, không xác lập quan hệ nhân quả.
- Stack Docker chỉ cho demo trên một máy (HTTP, `AUTH_MODE=local`).
- Lỗi không lường trước ở đăng nhập và Apply chưa được ghi log (#62).
- Đăng nhập giới hạn 5 lần mỗi tài khoản trong 15 phút, đếm cả lần đúng.
- Chưa kiểm trên MySQL 8; chỉ kiểm trên MariaDB 10.4.
- HTTP E2E chập chờn trên macOS và cần chạy tuần tự trên Windows; CI Linux là chuẩn.
- Chưa kiểm bằng screen reader (#63).
- Frontend tải font từ Google Fonts; không có mạng thì dùng font hệ thống.

Danh sách đầy đủ: [production-readiness](production-readiness.md).
