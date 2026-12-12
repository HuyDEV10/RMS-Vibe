# Chapter 10 — Mini capstone: gói bàn giao RMS-AI

**Trạng thái:** BẢN NHÁP W8-A (issue #49), chờ Gate 2 và audit #50.

## 1. Mục tiêu

Đóng gói RMS-AI để người nhận dựng lại từ clone sạch, chạy được kịch bản demo, và mọi khẳng định
đều có bằng chứng. Xem [GUIDELINE](GUIDELINE.md).

## 2. Tài liệu

| Tài liệu | Nội dung |
| --- | --- |
| [Release notes](docs/release-notes.md) | Phạm vi v1.0.0, phần nền kế thừa, phần nhóm hiện tại làm, giới hạn |
| [Hướng dẫn demo](docs/demo-guide.md) | Dựng bằng Docker Compose, tài khoản, kịch bản 7 phút, kết quả chạy thử |
| [Bảng kiểm vận hành](docs/production-readiness.md) | Passed / Not run / Blocked theo từng mục |
| [Gói bàn giao cuối](docs/final-delivery.md) | Danh mục bàn giao, số liệu, việc còn lại |
| [P10.1](prompts/P10.1-prepare-release.prompt.md) | Prompt chuẩn bị bản phát hành |
| [P10.2](prompts/P10.2-review-final-delivery.prompt.md) | Prompt audit độc lập cho #50 |
| [W7 Docker và CI](prompts/W7-docker-ci.prompt.md) | Prompt của gói W7 |

## 3. Tiến độ

- [x] Khung chương: GUIDELINE, prompt P10.1 và P10.2.
- [x] Chạy lại các mục W0 còn Not run: migration MariaDB, luồng demo với AI Service thật, SHA-256
      artifact AI (Passed, 2026-12-12). Runner MariaDB và Chrome có sẵn: Blocked, thiếu XAMPP MariaDB.
- [x] Bản nháp bốn tài liệu bàn giao.
- [ ] Bổ sung số liệu báo cáo kiểm thử chương 8 (chờ #46).
- [ ] Audit P10.2 (#50) và sửa theo kết quả.
- [ ] Tập dượt kịch bản trên giao diện (#53).
- [ ] GitHub Release `v1.0.0`.

## 4. Vai trò của AI và quyết định của người

- AI (Claude Code) chạy lại kiểm chứng, viết script kiểm kịch bản demo và soạn bản nháp. Mọi số liệu
  trong tài liệu lấy từ lần chạy ngày 2026-12-12 hoặc từ bằng chứng W0, W7.
- Huy quyết định phạm vi phần làm trước khi qua Gate 2 và duyệt bản nháp trước khi commit.
- Khang audit độc lập ở #50. Release chỉ được tạo khi audit không còn P0.
