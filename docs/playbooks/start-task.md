# Playbook: start-task

Dùng khi bắt đầu một gói việc (W0–W10), một Issue, hoặc tiếp nhận việc người khác đang làm dở. Không dùng cho câu hỏi nhỏ không đổi file nào.

## Các bước
1. **Xác định việc.** Phải rõ: mã gói việc hoặc Issue, chủ việc, đầu ra và điều kiện "xong khi" trong [kế hoạch hoàn thiện](../completion-plan.md). Thiếu thì dừng và hỏi.
2. **Kiểm tra phạm vi và quyền sở hữu.**
   - Feature freeze: không thêm tính năng, không đổi schema, API hay mô hình AI. Chỉ hotfix lỗi ảnh hưởng tới demo, bảo mật hoặc dữ liệu.
   - File thuộc luồng nào: luồng A của Huy, luồng B của Khang. Muốn sửa file của luồng kia thì làm PR để người sở hữu review.
   - Ngoài phạm vi thì dừng và báo.
3. **Đọc đúng tài liệu:** [AGENTS.md](../../AGENTS.md), [Constitution](../../.specify/memory/constitution.md), README của chapter liên quan qua [COURSE_PROGRESS.md](../../COURSE_PROGRESS.md). Nếu đụng hành vi thì đọc thêm spec và contract của milestone tương ứng trong `specs/`. Không đọc cả bộ.
4. **Kiểm tra nhánh.** Nhánh mới tạo từ `main`, theo tiền tố `huy/w<số>-<tên>` hoặc `khang/w<số>-<tên>`. Một nhánh, một agent: nếu người hoặc agent khác đang làm cùng nhánh thì dừng. Chạy `git status --short` và giữ nguyên thay đổi sẵn có của người dùng.
5. **Tiếp nhận việc dở.** Nếu nhánh đã có commit, đọc `git log` và `git diff main...` rồi chạy lại kiểm tra liên quan để tự xác nhận trạng thái. Tin kết quả chạy, không tin lời kể.
6. **Nêu kế hoạch ngắn trước khi sửa:** việc sẽ làm, file dự kiến đụng, AC hoặc tiêu chí liên quan, cách kiểm chứng, câu hỏi còn mở.
7. **Chọn bước tiếp theo:** việc tài liệu thì làm thẳng; thay đổi hành vi đã được duyệt thì theo chuỗi `speckit-specify` → `speckit-plan` → `speckit-tasks` → `speckit-implement`. Xong thì tự rà theo `review-pr` trước khi gửi.

## Dừng và hỏi khi
- Tài liệu mâu thuẫn hoặc thiếu quyết định. Ghi `TBD` kèm câu hỏi, không tự chọn.
- Việc đụng quyền, phân bổ hoặc dữ liệu mà spec không nói rõ.
- Việc vi phạm feature freeze, hoặc cần sửa file của luồng kia.
- Ước tính PR vượt khoảng 400 dòng logic: đề xuất chia nhỏ.
