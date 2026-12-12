# P4.2 — Đối chiếu 12 TBD của Chapter 4 (review thiết kế)

- Loại: REVIEW GATE
- Raw prompt: "hãy giải quyết issues 43 45 đi, rồi tạo ra 1 pull request" (Khang, 2026-12-12; phần này là việc "chốt 12 TBD của Chapter 4" trong issue #45)
- Vấn đề của raw prompt: "chốt" dễ bị hiểu là AI tự quyết quy tắc nghiệp vụ. Sổ quyết định Chapter 4 đã ghi cả 12 mục là `Keep as TBD`, và AGENTS.md cấm tự chọn quy tắc chưa được duyệt.
- Input đính kèm:
  - `chapter-04-ai-for-product-design/docs/human-review-decision-register.md` — trạng thái hiện có của `C4-HDR-021` đến `C4-HDR-032`
  - `chapter-03-ai-for-requirements-product-analysis/docs/user-stories.md` — bảng TBD và các nhật ký quyết định milestone 001, 002, 004, 006, 010, 011
  - `AGENTS.md` — nhãn `CONFIRMED`, `PROPOSED UI`, `PROPOSED DEMO`, `TBD`
- Công cụ / skill: Claude Code (Sonnet 5.5); skill `start-task`
- Interaction mode: inspect-and-report
- Refined prompt:
  > Lập bảng 12 TBD của Chapter 4 với trạng thái cho từng mục. Chỉ trỏ tới quyết định mà người phụ trách đã duyệt trong nhật ký milestone; không tự chọn quy tắc mới.
  > Mỗi dòng nêu: mã TBD, mã Review ID, nội dung, quyết định liên quan (milestone, mã D), và trạng thái đề xuất: "Đã chốt trong phạm vi", "Chốt một phần" hoặc "Giữ lại" kèm lý do.
  > Không sửa trạng thái `Keep as TBD` trong sổ quyết định. Ghi rõ căn cứ là tài liệu, chưa đối chiếu với mã. Dòng nào chưa có quyết định được duyệt thì giữ lại, không suy diễn.
  >
  > _Ghi chú trung thực:_ bản tóm lược từ issue #45 và cách phiên được thực hiện, không phải bản ghi nguyên văn.
- Approval gate: Khang chấp nhận hoặc sửa từng dòng; nếu chấp nhận thì ghi quyết định vào sổ quyết định.
- Output mong đợi: mục "Bảng đối chiếu 12 TBD" trong `chapter-04-ai-for-product-design/README.md`
- Kết quả thực tế: bảng 12 dòng: 6 đã chốt trong phạm vi, 4 chốt một phần, 2 giữ lại (TBD-09, TBD-10). Trạng thái trong sổ quyết định không đổi. Link PR: cập nhật khi mở PR.
