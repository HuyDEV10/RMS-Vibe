# Hướng dẫn Chapter 10

## Mục tiêu của chapter

Đóng gói RMS-AI thành một bản phát hành có thể bàn giao: người nhận dựng lại được hệ thống từ clone
sạch, chạy được kịch bản demo, và mọi khẳng định trong tài liệu đều trỏ tới bằng chứng có ngày.

## Tài liệu dự kiến

| File | Nội dung |
| --- | --- |
| `docs/release-notes.md` | Phạm vi bản phát hành, phần nền kế thừa và phần nhóm hiện tại làm, giới hạn |
| `docs/demo-guide.md` | Dựng hệ thống bằng Docker Compose và kịch bản demo 7 phút |
| `docs/production-readiness.md` | Bảng kiểm sẵn sàng vận hành, mỗi dòng Passed / Not run / Blocked kèm bằng chứng |
| `docs/final-delivery.md` | Danh mục bàn giao, số liệu kiểm thử, việc còn lại |
| `prompts/P10.1-prepare-release.prompt.md` | Prompt chuẩn bị bản phát hành (Huy chạy) |
| `prompts/P10.2-review-final-delivery.prompt.md` | Prompt audit độc lập (agent của Khang chạy, issue #50) |

## Cách sử dụng AI

- P10.1: AI gom bằng chứng đã có trong repo, chạy lại các lệnh kiểm chứng, rồi soạn bốn tài liệu.
  AI không được nâng một mục lên Passed nếu không có lần chạy kèm ngày và lệnh.
- P10.2: một phiên AI khác, do người khác điều khiển, audit gói bàn giao. Phiên audit không sửa tài
  liệu mà chỉ báo phát hiện P0/P1/P2.
- Người làm dự án quyết định từng phát hiện và chịu trách nhiệm về bản phát hành.

## Rà soát thủ công

- Mở từng link trong bốn tài liệu và kiểm tra file đích có nói đúng điều được dẫn.
- Đối chiếu từng số liệu với file nguồn (bằng chứng W0, W7, báo cáo kiểm thử của luồng B).
- Chạy lại `docs/demo-guide.md` từ trạng thái sạch trước khi tạo GitHub Release.

## Định nghĩa hoàn thành

- Bốn tài liệu tồn tại, không có khẳng định nào thiếu trạng thái hoặc bằng chứng.
- Audit P10.2 (#50) không còn P0.
- GitHub Release `v1.0.0` tồn tại.
- Prompt đã lưu và có dòng trong `docs/ai-usage-log.md`.

## Ghi chú

Issue #49 gợi ý làm theo mẫu `Samples/chapter-10-mini-capstone` của môn học. Mẫu này không có trong
repo, nên chapter này theo khuôn GUIDELINE của chapter 1 đến 3. Nếu có mẫu của môn, cần đối chiếu lại.
