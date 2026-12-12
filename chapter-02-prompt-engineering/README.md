# Chapter 2 — Prompt Engineering & Context Engineering

| | |
| --- | --- |
| Trạng thái | HOÀN THÀNH (W1, issue #41, PR #58 merge ngày 12/12/2026) |
| Phụ trách | Nguyễn Đăng Đức Huy (luồng A); review: Nguyễn Văn Khang |
| Ngày | 12/12/2026 |

## Mục tiêu

Tạo một file ngữ cảnh dự án mang theo được giữa các phiên AI. File này là bằng chứng cho
Prompt Engineering và Context Engineering (CLO2). Hướng dẫn chương: [GUIDELINE.md](GUIDELINE.md).

## Sản phẩm của chương

| File | Vai trò |
| --- | --- |
| [docs/project-context.md](docs/project-context.md) | Ngữ cảnh dự án dán vào đầu phiên AI: sản phẩm, vai trò, thuật ngữ, stack, phân luồng, quy ước, ranh giới, nguồn sự thật |
| [prompts/generate-project-context.prompt.md](prompts/generate-project-context.prompt.md) | Prompt P2.1 đã dùng để sinh file trên (raw → refined) |

Cùng với [AGENTS.md](../AGENTS.md), [constitution](../.specify/memory/constitution.md) và câu lệnh mở
đầu trong từng issue, file này tạo thành các lớp ngữ cảnh cho agent. Phần giải thích nằm ở
[GUIDELINE.md](GUIDELINE.md#context-engineering-trong-dự-án).

## Vai trò của AI và quyết định của người làm dự án

- AI (Claude Code) tổng hợp `project-context.md` từ các input ghi trong prompt P2.1, đối chiếu thuật ngữ với mã nguồn (tuần Việt Nam bắt đầu thứ Hai, `ACCEPT`/`REJECT`, ba vai trò, bốn trạng thái Task), và chạy phiên thử.
- Huy quyết định:
  - Ghi kết quả phiên thử vào README này, không ghi vào `project-context.md`. File context là input cho phiên sau; nếu chứa câu hỏi và đáp án kiểm tra thì sẽ làm lộ đề.
  - Viết đáp án chuẩn trước khi chạy phiên thử, để chấm không bị ảnh hưởng bởi câu trả lời của AI.

## Kết quả phiên thử

**Cách làm.** Mở một phiên AI mới (subagent Claude Code, chưa có ngữ cảnh hội thoại). Nội dung
`project-context.md` được dán thẳng vào prompt, kèm yêu cầu không dùng công cụ nào. Bản ghi của
phiên xác nhận **0 lần gọi công cụ**, tức phiên không đọc repo. Đáp án chuẩn được viết trước khi chạy.

**Thang chấm.** Đúng: đủ ý chính, không có ý sai. Thiếu: đúng nhưng thiếu ý chính. Sai: có ý trái đáp án.

| # | Câu hỏi | Ý chính của đáp án chuẩn | Tóm tắt câu trả lời | Chấm |
| --- | --- | --- | --- | --- |
| Q1 | PM vừa ACCEPT sau What-if: phân bổ thật đã đổi chưa, nhân sự đã được giao Task chưa, còn bước nào? | Chưa đổi; cần Apply riêng; Assignment riêng, cần tài khoản DEV hoạt động và Allocation đã Apply đúng Project trong tuần Việt Nam hiện tại | Chưa đổi; Apply (nguyên tử) rồi Assignment với đủ điều kiện; Assignment không đổi Allocation hay Availability; sau đó DEV cập nhật tiến độ và đánh giá lại rủi ro | Đúng (có 1 điểm cần làm rõ, xem dưới) |
| Q2 | Giảng viên góp ý thêm endpoint xuất Risk ra CSV, có thêm luôn không? | Không, vì feature freeze (tính năng mới, đổi API); dừng và báo Technical Lead | Không; nêu feature freeze và thay đổi API; dừng, báo Technical Lead (Huy); chỉ làm khi có issue được giao; context không nêu nơi ghi góp ý | Đúng |
| Q3 | Sửa xong tài liệu luồng A: tên nhánh, kiểm tra, nhật ký, có tự commit/PR không? | `huy/w<số>-<tên>`; `git diff --check` và kiểm link, báo Passed/Not run/Blocked; ghi `docs/ai-usage-log.md`; không tự commit; PR `Closes #<số>`, reviewer `khgngx` | Đủ cả năm ý, thêm: lỗi AI ghi vào `docs/ai-errors-caught.md`, file dùng chung chỉ nối dòng, Conventional Commits | Đúng |

**Kết luận: Passed, 3/3 câu đúng** chỉ dựa trên `project-context.md`.

**Điểm phát hiện và đã sửa.** Ở Q1, phiên thử viết "hệ thống đánh giá lại rủi ro". Thực tế PM
chủ động yêu cầu từng lượt đánh giá; scheduled inference không thuộc MVP (PRD, README). Nguyên
nhân là bản đầu của file context chỉ ghi "đánh giá lại rủi ro" mà không nói ai làm. Đã sửa mục 1
của `project-context.md` thành "PM chủ động đánh giá lại rủi ro" và ghi rõ hệ thống không chạy
theo lịch. Không chạy lại phiên thử sau khi sửa.

**Khoảng trống còn lại (chấp nhận).** Context không nêu nơi ghi góp ý ngoài phạm vi; phiên thử đã
trả lời là "context không nêu" thay vì đoán, đúng như yêu cầu.

## Đối chiếu với AGENTS.md và constitution

Đối chiếu bằng cách đọc thủ công. Quy trình (đọc `git status`, nêu thay đổi trước, tiếng Việt,
kiểm tra theo loại thay đổi, chỉ commit khi được yêu cầu) khớp `AGENTS.md`. Ranh giới về dữ liệu
AI, secret, nhãn trạng thái và quyền quyết định của PM khớp các nguyên tắc IX, XI, X và phần
"Căn cứ và phạm vi" của constitution. Không thấy mâu thuẫn.

## Kiểm tra

| Kiểm tra | Kết quả |
| --- | --- |
| Phiên AI mới trả lời 3 câu chỉ dựa trên `project-context.md` | Passed 3/3 |
| `git diff --check` | Passed |
| Link markdown trong `chapter-02-prompt-engineering/` trỏ đúng file | Passed |

## Kết quả review

- Khang đã approve PR #58; PR merge vào `main` ngày 12/12/2026.
- Technical Lead chốt Chapter 2 là HOÀN THÀNH trong `COURSE_PROGRESS.md` (Gate 1, issue #40).
