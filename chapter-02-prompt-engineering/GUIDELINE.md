# Hướng dẫn Chapter 2

## Mục tiêu của chapter

Thể hiện Prompt Engineering và Context Engineering trên RMS-AI. Chapter này tạo một file
ngữ cảnh dự án mang theo được giữa các phiên AI, để phiên mới hiểu đúng sản phẩm, phạm vi và
quy ước mà không cần đọc lại toàn bộ repo.

## Tài liệu dự kiến

- `docs/project-context.md`: ngữ cảnh dự án dùng làm input cho phiên AI.
- `prompts/generate-project-context.prompt.md`: prompt đã dùng để sinh file trên (raw → refined).
- `README.md`: theo dõi chapter và kết quả phiên thử.

## Cách sử dụng AI

AI tổng hợp ngữ cảnh từ các nguồn sự thật đã có trong repo (`AGENTS.md`, constitution, PRD,
README, kế hoạch hoàn thiện, mã nguồn). AI không được tự thêm quy tắc hay phạm vi mới. Đầu ra là
bản nháp để nhóm rà soát.

## Context engineering trong dự án

Repo có ba lớp ngữ cảnh cho agent AI:

1. `AGENTS.md`: quy tắc thao tác trong repo, được agent nạp tự động.
2. `.specify/memory/constitution.md`: 14 nguyên tắc dùng khi viết spec, plan và review.
3. `docs/project-context.md` của chapter này: tóm tắt sản phẩm, thuật ngữ, stack, phân luồng và
   ranh giới hiện tại, dùng khi mở phiên mới hoặc dùng công cụ không tự đọc `AGENTS.md`.

Mỗi issue con của #55 có thêm "câu lệnh mở đầu cho agent", là lớp ngữ cảnh theo từng tác vụ.

## Rà soát thủ công

Nhóm đối chiếu từng khẳng định trong `project-context.md` với nguồn sự thật mà file dẫn tới,
và kiểm tra file không mâu thuẫn với `AGENTS.md` hay constitution. Thuật ngữ nghiệp vụ được
đối chiếu với mã nguồn.

## Định nghĩa hoàn thành

- `project-context.md` tồn tại và dẫn nguồn sự thật.
- Prompt sinh file được lưu theo mẫu raw → refined.
- Một phiên AI mới, chỉ được cung cấp `project-context.md`, trả lời đúng 3 câu kiểm tra về phạm vi và quy ước.
- Không mâu thuẫn với `AGENTS.md` và constitution.
- Có dòng trong `docs/ai-usage-log.md`.
