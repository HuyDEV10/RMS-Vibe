# Chapter 8 — AI trong Kiểm thử Phần mềm

**Nhóm thực hiện:** Nguyễn Đăng Đức Huy — MSSV 24IT104 · Nguyễn Văn Khang — MSSV 23IT121. GitHub: [HuyDEV10](https://github.com/HuyDEV10), [khgngx](https://github.com/khgngx). Xem [thông tin nhóm](../CONTRIBUTORS.md).

## Mục lục

| Tài liệu | Nội dung |
| --- | --- |
| [Chiến lược kiểm thử](docs/test-strategy.md) | Các tầng test trong repo, môi trường, lệnh chạy, tiêu chí đạt, cách người kiểm lại kết quả AI |
| [Báo cáo kiểm thử](docs/test-report.md) | Số liệu chạy ngày 2026-12-13, CI trên `main`, W0; nhãn `Passed` / `Not run` cho từng lệnh; hai phát hiện cần Technical Lead quyết định |
| [Lịch sử kiểm chứng (phần nền kế thừa)](docs/verification-history.md) | Bằng chứng Gate 3 của milestone 001–012, chuyển nguyên văn từ README này |
| [Prompt chương 8](prompts/) | Prompt đã dùng của nhóm hiện tại |

## 1. Mục tiêu theo đề cương

Sử dụng AI để hỗ trợ thiết kế ca kiểm thử, kiểm thử đơn vị, kiểm thử tích hợp,
kiểm thử hệ thống và tự động hóa kiểm thử, đồng thời kiểm tra lại test do AI đề xuất.

## 2. RMS-AI áp dụng chương này như thế nào

Repo có bảy tầng kiểm thử: unit cho Backend, Frontend và AI Service; HTTP E2E dùng
test double; runtime trên MariaDB; Chrome E2E; smoke test Docker Compose. Bốn tầng
chạy tự động ở CI cho mỗi PR. Chi tiết ở [chiến lược kiểm thử](docs/test-strategy.md).

## 3. Tài liệu hiện có

- [Chiến lược kiểm thử](docs/test-strategy.md), [báo cáo kiểm thử](docs/test-report.md),
  [lịch sử kiểm chứng](docs/verification-history.md)
- [Bằng chứng W0](../docs/evidence/w0-regression-2026-12-12.md)
- [Workflow CI](../.github/workflows/ci.yml)
- [Tập lệnh kiểm thử Backend](../backend/package.json),
  [cấu hình unit](../backend/vitest.config.ts), [cấu hình HTTP E2E](../backend/vitest.config.e2e.ts)
- [Tập lệnh Frontend](../frontend/package.json)
- [Test của AI Service](../ai-service/test_risk.py)

## 4. Tiến độ

- [x] Có lệnh chạy unit test, coverage và e2e test cho Backend.
- [x] Có unit test cho database config và các service nền tảng hiện tại.
- [x] Có e2e smoke test cho Backend.
- [x] Bổ sung hạ tầng kiểm thử cho Frontend: 15 file `node --test` cho logic không phụ thuộc DOM. Chưa có test render component.
- [x] Bổ sung bộ kiểm thử cho baseline của dịch vụ AI.
- [ ] Mở rộng kiểm thử tích hợp, kiểm thử hệ thống và tự động hóa kiểm thử toàn luồng. Chưa tick: runtime MariaDB và Chrome E2E có trong repo (phần nền kế thừa) nhưng không chạy ở CI và chưa được nhóm hiện tại chạy lại.
- [x] Tách chiến lược và báo cáo kiểm thử khỏi README (W5, 2026-12-13).

## 5. Bằng chứng quy trình có AI hỗ trợ

- Phần nền kế thừa: test do agent AI viết theo Spec Kit, người phụ trách duyệt
  Gate 3 theo checklist acceptance. Xem [lịch sử kiểm chứng](docs/verification-history.md).
- Nhóm hiện tại: AI chạy lại lệnh và ghi báo cáo, người đối chiếu output và log CI.
  Prompt: [P8.1](prompts/p8-1-regression-run.prompt.md),
  [P8.2](prompts/p8-2-test-docs.prompt.md),
  [P8.3](prompts/p8-3-screen-reader-test.prompt.md) (kịch bản screen reader, #63). Lỗi AI
  đã bắt: B-08 và B-11 trong
  [docs/ai-errors-caught.md](../docs/ai-errors-caught.md).

## 6. Cầu nối tới lịch sử kiểm chứng

Các tiêu đề dưới đây giữ nguyên để liên kết cũ từ `specs/` và các chương khác vẫn
dùng được. Nội dung nằm ở [lịch sử kiểm chứng](docs/verification-history.md).

## Milestone 012 — Kiểm chứng Gate 3

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-012--kiểm-chứng-gate-3).

## Milestone 011 — Kiểm chứng Gate 3

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-011--kiểm-chứng-gate-3).

## Milestone 010 — Kiểm chứng Gate 3

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-010--kiểm-chứng-gate-3).

### Regression và caller PM PATCH

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#regression-và-caller-pm-patch).

### Migration, MariaDB và RBAC

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#migration-mariadb-và-rbac).

### Chrome và hai snapshot Risk

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#chrome-và-hai-snapshot-risk).

### Artifact kiểm tra tại Windows

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#artifact-kiểm-tra-tại-windows).

## Milestone 009 — Kiểm chứng Gate 3

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-009--kiểm-chứng-gate-3).

## Milestone 008 — Kiểm chứng UI/UX

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-008--kiểm-chứng-uiux).

## Milestone 007 — Kiểm chứng Gate 3

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#milestone-007--kiểm-chứng-gate-3).

### Phase A — Bốn P0

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#phase-a--bốn-p0).

### Phase B — Hai P1

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#phase-b--hai-p1).

### Phase C — Ứng viên cuối

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#phase-c--ứng-viên-cuối).

## 6. Việc tiếp theo

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#6-việc-tiếp-theo).

### Kiểm chứng thực tế luồng PM tạo dự án (2026-11-17)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-thực-tế-luồng-pm-tạo-dự-án-2026-11-17).

### Kiểm chứng thực tế luồng PM mở dự án → Sprint → Task (2026-11-17)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-thực-tế-luồng-pm-mở-dự-án--sprint--task-2026-11-17).

### Kiểm chứng thực tế cập nhật trạng thái Task (2026-11-17)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-thực-tế-cập-nhật-trạng-thái-task-2026-11-17).

### Regression race GET/PATCH và ràng buộc Sprint–Task (2026-11-17)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#regression-race-getpatch-và-ràng-buộc-sprinttask-2026-11-17).

### Regression tổng hợp tiến độ Sprint (2026-11-17)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#regression-tổng-hợp-tiến-độ-sprint-2026-11-17).

### Kiểm chứng milestone kế hoạch Task (2026-11-18)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-milestone-kế-hoạch-task-2026-11-18).

### Kiểm chứng HR đọc nguồn lực theo tuần (2026-11-18)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-hr-đọc-nguồn-lực-theo-tuần-2026-11-18).

### Kiểm chứng baseline AI dự báo trễ hạn Task (2026-11-18)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-baseline-ai-dự-báo-trễ-hạn-task-2026-11-18).

### Kiểm chứng luồng đánh giá rủi ro PM (2026-11-18)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-luồng-đánh-giá-rủi-ro-pm-2026-11-18).

### Kiểm chứng đề xuất nhân sự PM (2026-11-19)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-đề-xuất-nhân-sự-pm-2026-11-19).

### Kiểm chứng What-if 001 (2026-11-25)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-what-if-001-2026-11-25).

### Smoke browser sau Gate 3 (2026-11-25)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#smoke-browser-sau-gate-3-2026-11-25).

### Kiểm chứng Authentication & RBAC 002 (2026-11-26)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-authentication--rbac-002-2026-11-26).

### Kiểm chứng PM Decision Workflow 003 (2026-11-26)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-pm-decision-workflow-003-2026-11-26).

### Kiểm chứng Apply Allocation 006 (2026-11-27)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-apply-allocation-006-2026-11-27).

### Kiểm chứng Resource Allocation Optimization 005 (2026-12-03)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-resource-allocation-optimization-005-2026-12-03).

### Kiểm chứng Gate 3 AI Risk Prediction Enhancement 004 (2026-12-04)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#kiểm-chứng-gate-3-ai-risk-prediction-enhancement-004-2026-12-04).

### Final Review AI Risk Prediction Enhancement 004 (2026-12-04)

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#final-review-ai-risk-prediction-enhancement-004-2026-12-04).

#### Danh sách tệp của Milestone 004

Đã chuyển sang [lịch sử kiểm chứng](docs/verification-history.md#danh-sách-tệp-của-milestone-004).
