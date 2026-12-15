# Gói bàn giao cuối — RMS-AI

> **Trạng thái:** bản nháp W8-A (issue #49), cập nhật ngày 2026-12-14 theo audit tĩnh #50 (PR #94).
> Chưa phải bản bàn giao cuối: Gate 2 chưa đạt vì chương 6 chưa có trạng thái cuối; còn chờ
> phần chạy lại của audit #50 và GitHub Release `v1.0.0`. #43 và #47 đã đóng ngày 2026-12-13.

## 1. Danh mục bàn giao

| Hạng mục | Vị trí | Trạng thái |
| --- | --- | --- |
| Mã nguồn ba dịch vụ | `frontend/`, `backend/`, `ai-service/` | Có trong repo; feature freeze từ 2026-12-12 |
| Dựng hệ thống bằng một lệnh | `docker-compose.yml`, `scripts/docker/` | Passed trên clone sạch (CI) |
| CI | `.github/workflows/ci.yml` | Passed 4/4 job trên các PR luồng A và trên `main` commit `7752b65` (2026-12-13) |
| Hướng dẫn demo | [demo-guide.md](demo-guide.md) | Bản nháp; đã kiểm qua API |
| Release notes | [release-notes.md](release-notes.md) | Bản nháp |
| Bảng kiểm vận hành | [production-readiness.md](production-readiness.md) | Bản nháp |
| Đặc tả milestone 001–012 | `specs/` | Phần nền kế thừa |
| Hồ sơ học phần chương 1–10 | `chapter-*/` | Xem mục 2 |
| Nhật ký dùng AI | [docs/ai-usage-log.md](../../docs/ai-usage-log.md) | Đang cập nhật theo từng gói |
| Lỗi AI đã bắt | [docs/ai-errors-caught.md](../../docs/ai-errors-caught.md) | Có mục Luồng A và Luồng B |
| Video demo dự phòng | — | Chưa có (#53) |

## 2. Hồ sơ theo chương

Trạng thái lấy từ [COURSE_PROGRESS.md](../../COURSE_PROGRESS.md) và GitHub, ngày 2026-12-13.

| Chương | Luồng | Trạng thái | Việc còn lại |
| --- | --- | --- | --- |
| 1 | A | Hoàn thành (phần nền kế thừa); prompt P1.1 chuẩn hoá ở PR #60, dòng tiến độ ở PR #83 | — |
| 2 | A | Hoàn thành (PR #58 đã merge) | — |
| 3 | — | Hoàn thành (phần nền) | — |
| 4 | B | Hoàn thành (PR #70–#72, #84): 7 đã chốt, 4 chốt một phần, 1 giữ lại | TBD-09 chốt giữ nguyên ở PR #84 (đã merge, đóng #64); còn TBD-10 |
| 5 | A | Hoàn thành: B1 approved; ADR, UML đã merge (PR #61) | — |
| 6 | — | Đang thực hiện | Phần báo cáo chương 6 thuộc #51 |
| 7 | B | Hoàn thành review mã: 15/15 phát hiện có quyết định (PR #59, #72) | Tái cấu trúc để mở vì feature freeze (#62) |
| 8 | B | Chiến lược và báo cáo kiểm thử đã merge (PR #73–#75); #46 đã đóng | Kiểm thử screen reader (#63, PR #81) |
| 9 | B | Hoàn thành: hướng dẫn người dùng và developer (PR #76–#78); Huy chạy thử trên clone sạch, Khang sửa theo phiếu (PR #85, #86, #89–#92); #47 đã đóng | Giao diện trình duyệt chưa chạy thử |
| 10 | A | Bản nháp (W8-A) | Audit #50, Release `v1.0.0` |

## 3. Số liệu kiểm thử

| Nguồn | Số liệu | Ngày |
| --- | --- | --- |
| [Bằng chứng W0](../../docs/evidence/w0-regression-2026-12-12.md) | 368/368 ca tự động Passed | 2026-12-12 |
| [Bằng chứng W7](../../docs/evidence/w7-docker-ci.md) | CI 4/4 job; smoke test 6/6 trên clone sạch | 2026-12-12 |
| [demo-guide](demo-guide.md#5-kết-quả-chạy-thử) | Kịch bản demo 11/11 bước qua API, từ database trống | 2026-12-12 |
| [Báo cáo kiểm thử chương 8](../../chapter-08-ai-software-testing/docs/test-report.md) | 368/368 ca tự động Passed ở cả ba lần chạy (Khang, CI `e3a807d`, W0) | 2026-12-13 |

Số liệu ở bảng này khớp với mục 2.3 của báo cáo chương 8.

## 4. Việc còn lại trước khi phát hành

| Việc | Ai | Phụ thuộc |
| --- | --- | --- |
| ~~Merge chồng PR #39 → #61, tạo tag `v1.0.0-rc1`~~ | Xong 2026-12-12; ghi nhận Gate 1 ở PR #66 | — |
| ~~Merge W4, W5, W6 (PR #59, #69–#78)~~ | Xong 2026-12-13; #45, #46 đã đóng | — |
| ~~Đóng #43 và #47~~ | Xong 2026-12-13 (PR #87, #92) | — |
| Chốt trạng thái cuối chương 6 để qua Gate 2 | Huy | Chọn người phụ trách và tiêu chí xong |
| Audit gói bàn giao bằng P10.2 (#50) | Khang | Bản nháp này |
| Sửa theo kết quả audit, chạy lại demo-guide từ trạng thái sạch | Huy | #50 |
| Tạo GitHub Release `v1.0.0` | Huy | Audit không còn P0 |
| Tập dượt có bấm giờ, video dự phòng (#53) | Huy | #49 |
