# Gói bàn giao cuối — RMS-AI

> **Trạng thái:** bản nháp W8-A (issue #49), ngày 2026-12-12. Chưa phải bản bàn giao cuối: còn chờ
> Gate 2 (luồng B), audit #50 và GitHub Release `v1.0.0`.

## 1. Danh mục bàn giao

| Hạng mục | Vị trí | Trạng thái |
| --- | --- | --- |
| Mã nguồn ba dịch vụ | `frontend/`, `backend/`, `ai-service/` | Có trong repo; feature freeze từ 2026-12-12 |
| Dựng hệ thống bằng một lệnh | `docker-compose.yml`, `scripts/docker/` | Passed trên clone sạch (CI) |
| CI | `.github/workflows/ci.yml` | Passed 4/4 job trên các PR luồng A và trên `main` commit `46ec7a6` |
| Hướng dẫn demo | [demo-guide.md](demo-guide.md) | Bản nháp; đã kiểm qua API |
| Release notes | [release-notes.md](release-notes.md) | Bản nháp |
| Bảng kiểm vận hành | [production-readiness.md](production-readiness.md) | Bản nháp |
| Đặc tả milestone 001–012 | `specs/` | Phần nền kế thừa |
| Hồ sơ học phần chương 1–10 | `chapter-*/` | Xem mục 2 |
| Nhật ký dùng AI | [docs/ai-usage-log.md](../../docs/ai-usage-log.md) | Đang cập nhật theo từng gói |
| Lỗi AI đã bắt | [docs/ai-errors-caught.md](../../docs/ai-errors-caught.md) | Có mục Luồng A và Luồng B (luồng B ở PR #59) |
| Video demo dự phòng | — | Chưa có (#53) |

## 2. Hồ sơ theo chương

Trạng thái lấy từ [COURSE_PROGRESS.md](../../COURSE_PROGRESS.md) và GitHub, ngày 2026-12-12.

| Chương | Luồng | Trạng thái | Việc còn lại |
| --- | --- | --- | --- |
| 1 | A | Có prompt P1.1 đã chuẩn hoá (PR #60, đã merge) | Chưa có dòng trong `COURSE_PROGRESS.md` |
| 2 | A | Hoàn thành (PR #58 đã merge) | — |
| 3 | — | Hoàn thành (phần nền) | — |
| 4 | B | 12 TBD giữ lại; bảng đối chiếu ở PR #59 | PR #59 đang bị yêu cầu sửa |
| 5 | A | Hoàn thành: B1 approved; ADR, UML đã merge (PR #61) | — |
| 6 | — | Đang thực hiện | Phần báo cáo chương 6 thuộc #51 |
| 7 | B | Hồ sơ review ở PR #59 | Khang điền quyết định từng phát hiện |
| 8 | B | Đang thực hiện | #46 |
| 9 | B | Đang thực hiện | #47 |
| 10 | A | Bản nháp (W8-A) | Audit #50, Release `v1.0.0` |

## 3. Số liệu kiểm thử

| Nguồn | Số liệu | Ngày |
| --- | --- | --- |
| [Bằng chứng W0](../../docs/evidence/w0-regression-2026-12-12.md) | 368/368 ca tự động Passed | 2026-12-12 |
| [Bằng chứng W7](../../docs/evidence/w7-docker-ci.md) | CI 4/4 job; smoke test 6/6 trên clone sạch | 2026-12-12 |
| [demo-guide](demo-guide.md#5-kết-quả-chạy-thử) | Kịch bản demo 11/11 bước qua API, từ database trống | 2026-12-12 |
| Báo cáo kiểm thử chương 8 | Chưa có | Chờ #46 |

Khi báo cáo chương 8 có, số liệu ở bảng này phải khớp với báo cáo đó.

## 4. Việc còn lại trước khi phát hành

| Việc | Ai | Phụ thuộc |
| --- | --- | --- |
| ~~Merge chồng PR #39 → #61, tạo tag `v1.0.0-rc1`~~ | Xong 2026-12-12; ghi nhận Gate 1 ở PR #66 | — |
| Xong W2-B, W4, W5, W6 (#43, #45, #46, #47) để qua Gate 2 | Khang | — |
| Audit gói bàn giao bằng P10.2 (#50) | Khang | Bản nháp này |
| Sửa theo kết quả audit, chạy lại demo-guide từ trạng thái sạch | Huy | #50 |
| Tạo GitHub Release `v1.0.0` | Huy | Audit không còn P0 |
| Tập dượt có bấm giờ, video dự phòng (#53) | Huy | #49 |
