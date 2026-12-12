# P1.1 — Làm rõ ý tưởng dự án RMS-AI

> Chuẩn hoá ngày 12/12/2026 (W2-A, issue #42) theo mẫu ở mục 6 của `docs/completion-plan.md`.
> Prompt gốc thuộc **phần nền kế thừa**, có trong repo từ commit `5c0253d` (09/09/2026). Phần
> "Refined prompt" giữ nguyên văn bản gốc. Các trường không có bản ghi được ghi rõ, không dựng lại.

- Loại: PRIMARY
- Raw prompt: không có bản ghi. Repo chỉ lưu bản prompt đã tinh chỉnh dưới đây.
- Vấn đề của raw prompt: không đánh giá được vì không có raw prompt. Bản tinh chỉnh cho thấy các rủi ro đã được chặn: phạm vi quá rộng ("scope risks"), lẫn hướng đã chốt với ý tưởng tương lai ("Clearly separate confirmed direction…"), và quyết định kỹ thuật quá sớm (bốn dòng "Do not…").
- Input đính kèm: không có bản ghi về file đính kèm. Prompt chỉ dựa trên ý tưởng dự án mô tả trong câu lệnh.
- Công cụ / skill: không có bản ghi.
- Interaction mode: inspect-and-report
- Refined prompt (nguyên văn):

  ```text
  Objective: Clarify the RMS-AI project idea by analyzing the problem, users, product value,
  AI opportunities, scope risks, and unresolved questions before implementation begins.

  Analyze the RMS-AI project idea as an AI-assisted decision-support system for software project
  resource management.

  Focus on:
  - the core problem the product should solve
  - target users and their responsibilities
  - user pain points related to project risk, skills, bench time, overload, and allocation decisions
  - proposed product value
  - candidate AI capabilities that may support decision-making
  - scope risks that could make the project too broad
  - unresolved questions that should be clarified before detailed design

  Keep the output concise and suitable for an early university project. Clearly separate confirmed
  direction from future ideas or undecided details.

  Do not design database schemas.
  Do not design APIs.
  Do not choose final ML algorithms.
  Do not create implementation architecture.
  ```

- Approval gate: theo mục "Rà soát thủ công" của [GUIDELINE chương 1](../GUIDELINE.md): nhóm xác minh phát biểu bài toán, người dùng mục tiêu, định hướng MVP và giá trị AI là chính xác và khả thi với dự án hai thành viên.
- Output mong đợi: [docs/project-brief.md](../docs/project-brief.md).
- Kết quả thực tế: `project-brief.md` có trong repo từ `5c0253d` và được Việt hoá ở `7559831` (11/10/2026). Bản mô tả liệt kê người dùng gồm PM, HR, Employee, Administrator. Vai trò được chốt lại thành PM, HR, DEV ở PR gốc #18 "docs: define three-role product requirements" (xem [PRD](../../chapter-03-ai-for-requirements-product-analysis/docs/PRD.md#người-dùng-mục-tiêu)). Đây là thay đổi yêu cầu về sau, không phải lỗi AI. `project-brief.md` được giữ nguyên làm bằng chứng của giai đoạn đầu.
