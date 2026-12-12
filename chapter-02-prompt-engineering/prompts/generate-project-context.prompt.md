# P2.1 — Sinh project context cho phiên AI

- Loại: PRIMARY
- Raw prompt: "làm tiếp #41 Chapter 2 project context đi"
- Vấn đề của raw prompt:
  - Chưa nói file phục vụ ai và dùng thế nào: phiên AI mới, không có repo, hay agent đã có `AGENTS.md`.
  - Chưa giới hạn độ dài. File quá dài thì tốn context; quá ngắn thì phiên mới đoán sai.
  - Chưa yêu cầu đối chiếu với mã nguồn. Tài liệu cũ có thể lệch hành vi thật.
  - Chưa có tiêu chí kiểm tra file dùng được.
- Input đính kèm:
  - `AGENTS.md`: quy tắc thao tác, quy trình 6 bước.
  - `.specify/memory/constitution.md`: 14 nguyên tắc, nhãn trạng thái.
  - `README.md`: tổng quan, chức năng, kiến trúc, cấu trúc repo.
  - `chapter-03-ai-for-requirements-product-analysis/docs/PRD.md`: vai trò, phạm vi MVP, ngoài phạm vi.
  - `docs/completion-plan.md`: phân luồng A/B, file sở hữu, quy ước nhánh, feature freeze.
  - Issue #41, #55: checklist và quy tắc chung.
  - `backend/src` (`availability-week.ts`, `pm-decision.entity.ts`, `user-account.entity.ts`, `task.entity.ts`, `auth.config.ts`, `risk-client.ts`, `seed-showcase.ts`), `frontend/package.json`, `backend/package.json`: đối chiếu thuật ngữ, phiên bản và ràng buộc.
- Công cụ / skill: Claude Code (Claude Opus 5.5).
- Interaction mode: execute-and-verify
- Refined prompt:

  ```text
  Bạn là agent của Huy (luồng A), làm issue #41 trên nhánh huy/w1-project-context.
  Viết chapter-02-prompt-engineering/docs/project-context.md bằng tiếng Việt, dài khoảng 150 dòng,
  để một phiên AI mới KHÔNG có quyền đọc repo vẫn trả lời đúng về sản phẩm, phạm vi và quy ước.
  Gồm: sản phẩm và các quy tắc nền của luồng quyết định; vai trò PM/HR/DEV (được làm / không được làm);
  thuật ngữ; stack kèm lệnh kiểm tra; cấu trúc repo; nhóm và phân luồng; quy ước code, commit, PR;
  ranh giới hiện tại (feature freeze, trung thực về dữ liệu AI, secret); bảng nguồn sự thật.
  Chỉ tóm tắt từ các input đã đính kèm, không tự thêm quy tắc. Đối chiếu thuật ngữ và phiên bản với
  mã nguồn; chỗ nào tài liệu lệch code thì theo code và ghi lại.
  Không chép AGENTS.md hay constitution nguyên văn, chỉ dẫn tới chúng.
  Sau đó kiểm tra: mở một phiên AI mới chỉ với file này, hỏi 3 câu về phạm vi và quy ước (đáp án
  chuẩn viết trước, không đưa vào file), chấm Đúng / Sai / Thiếu, ghi kết quả vào README chương 2.
  Dừng chờ duyệt trước khi commit.
  ```

- Approval gate: Huy đọc file và kết quả phiên thử; Khang review PR. Đạt khi phiên mới trả lời đúng cả 3 câu và file không mâu thuẫn với `AGENTS.md` hay constitution.
- Output mong đợi: `chapter-02-prompt-engineering/docs/project-context.md`, kết quả phiên thử trong `chapter-02-prompt-engineering/README.md`.
- Kết quả thực tế: xem [README chương 2](../README.md#kết-quả-phiên-thử).
