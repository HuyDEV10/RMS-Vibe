# RMS-AI — Project context cho phiên AI

> Dán file này vào đầu mỗi phiên AI làm việc với repo RMS-Vibe. File chỉ tóm tắt; khi có
> mâu thuẫn, nguồn sự thật ở mục 9 thắng. Cập nhật lần cuối: 12/12/2026 (W1, issue #41).

## 1. Sản phẩm

RMS-AI là hệ thống hỗ trợ ra quyết định cho quản lý nguồn lực dự án phần mềm. Hệ thống giúp
PM phát hiện rủi ro trễ hạn, xem đề xuất nhân sự theo kỹ năng và quỹ giờ, mô phỏng phương án
và tự quyết định.

Luồng nghiệp vụ: **đánh giá rủi ro → đề xuất nguồn lực → tối ưu → mô phỏng What-if → PM quyết
định ACCEPT/REJECT → Apply → giao Task → DEV cập nhật tiến độ → PM chủ động đánh giá lại rủi ro.**
Hệ thống không tự chạy đánh giá theo lịch; mỗi lượt đánh giá do PM yêu cầu.

Bốn quy tắc nền không được vi phạm:

1. AI chỉ gợi ý. PM giữ quyền quyết định cuối cùng.
2. What-if chỉ tính kết quả giả định, không ghi phân bổ thật.
3. ACCEPT là quyết định; Apply là bước ghi phân bổ riêng. ACCEPT không tự Apply.
4. Apply và Assignment (giao Task) là hai thao tác riêng. Assignment không đổi Allocation hay Availability.

Đây là đồ án học phần CS2028 (xây dựng ứng dụng bằng AI end-to-end), phát triển theo Hybrid
Spec-Driven Development với Spec Kit. Phạm vi hiện hành kết thúc ở milestone 012.

## 2. Vai trò người dùng

| Vai trò | Được làm | Không được làm |
| --- | --- | --- |
| PM | Quản lý Project/Sprint/Task của mình; chạy Risk và xem XAI; Recommendation, Optimization, What-if; ACCEPT/REJECT; Apply; giao Task | Xem hoặc sửa Project của PM khác |
| HR | Quản lý Employee, Skill, liên kết Employee ↔ Skill; khai báo quỹ giờ theo tuần (tuần hiện tại đến hết 3 tuần sau; tuần cũ chỉ đọc) | Quyết định phân bổ; không phải HRIS đầy đủ |
| DEV | Xem hồ sơ, kỹ năng, quỹ giờ, Allocation đã Apply và Task được giao; cập nhật trạng thái Task đang được giao cho mình | Sửa kế hoạch, phân công, quyết định AI |

User Account khác Employee. Mỗi tài khoản DEV liên kết với đúng một Employee. PM và HR dùng
quyền theo User Account. Phân quyền kiểm tra ở server (session + RBAC).

## 3. Thuật ngữ

| Thuật ngữ | Nghĩa trong RMS-AI |
| --- | --- |
| Task status | `TODO`, `IN_PROGRESS`, `BLOCKED`, `DONE` |
| Risk Assessment | Một lượt đánh giá đã lưu (snapshot). Model `synthetic-logreg-v1` ước lượng xác suất có ít nhất một Task mở tại ngày D, đến hạn trong D+1…D+7, chưa `DONE` vào cuối ngày đến hạn. Trạng thái: `scored`, `missing_deadlines`, `no_tasks_due_in_window` |
| XAI | Đóng góp có dấu vào logit của chính lượt đánh giá; không chứng minh nhân quả |
| Recommendation | Danh sách ứng viên xếp hạng theo kỹ năng và quỹ giờ của tuần đã chọn |
| Optimization | Phương án phân bổ chính xác cho một tuần mỗi lượt |
| What-if | Mô phỏng phương án giả định, chỉ đọc |
| PM Decision | `ACCEPT` hoặc `REJECT` cho một phương án; REJECT hay không quyết định thì giữ nguyên phân bổ thật |
| Apply | Ghi Allocation cho quyết định đã ACCEPT, thực hiện nguyên tử |
| Assignment | Giao tối đa một Employee cho mỗi Task chưa `DONE`. Người nhận cần tài khoản DEV đang hoạt động và Allocation đã Apply cho đúng Project trong tuần Việt Nam hiện tại |
| Availability | Quỹ giờ của Employee theo tuần Việt Nam (thứ Hai → Chủ nhật, giờ Asia/Ho_Chi_Minh) |
| Showcase | Dữ liệu giả lập để demo; không phải dữ liệu nhân sự thật |

Nhãn trạng thái trong tài liệu: `CONFIRMED` (đã chốt), `PROPOSED UI` (giao diện đề xuất),
`PROPOSED DEMO` (giả định demo), `TBD` (chưa chốt), `OPEN` (chưa đạt). Giữ nguyên nhãn, không tự nâng.

## 4. Kiến trúc và stack

| Phần | Thư mục | Công nghệ | Lệnh kiểm tra |
| --- | --- | --- | --- |
| Frontend | `frontend/` | React 19, TypeScript, Vite 8, oxlint | `npm test`, `npm run lint`, `npm run build` |
| Backend | `backend/` | NestJS 12, TypeORM 1.1, MySQL/MariaDB, Vitest, oxlint | `npm test`, `npm run test:e2e`, `npm run lint`, `npm run build` |
| AI Service | `ai-service/` | Python 3.12, FastAPI, scikit-learn 1.8 | `python -B -m unittest discover -v` |
| Database | — | MariaDB 10.4 (runbook), 11 migration TypeORM | migration qua `typeorm` CLI |

Runtime: Node.js 24 LTS, Python 3.12. Frontend gọi backend qua `/api`. Backend gọi AI Service
qua HTTP nội bộ có token `X-Risk-Service-Token`. Mức kiểm thử ghi nhận ngày 12/12/2026: 368/368
test tự động đạt.

Các ràng buộc bảo mật có chủ đích trong code, **không được nới lỏng**: khi `AUTH_MODE=local`
backend chỉ nghe `127.0.0.1`; backend kiểm tra `Origin` khớp tuyệt đối; `AI_SERVICE_URL` dạng
http chỉ được trỏ về loopback; seed showcase chỉ chạy với schema `rms_ai_showcase_008_*` trên
loopback.

## 5. Cấu trúc repo

```text
frontend/ backend/ ai-service/   mã nguồn (chỉ ở đây, không chép vào chapter)
specs/001…012/                   spec, plan, decisions, contracts từng milestone
.specify/memory/constitution.md  14 nguyên tắc dự án
chapter-01…10/                   tài liệu và bằng chứng học phần
docs/                            completion-plan, ai-usage-log, ai-errors-caught, evidence/
scripts/                         seed showcase, script Docker
AGENTS.md  COURSE_PROGRESS.md    quy tắc làm việc và chỉ mục tiến độ
```

## 6. Nhóm và phân luồng (từ 10/12/2026)

| | Luồng A | Luồng B |
| --- | --- | --- |
| Người | Nguyễn Đăng Đức Huy (`HuyDEV10`), Technical Lead | Nguyễn Văn Khang (`khgngx`) |
| Phụ trách | chapter-01, 02, 05, 10; README, CONTRIBUTORS, COURSE_PROGRESS; Docker, CI | chapter-04, 07, 08, 09; Playwright |
| Nhánh | `huy/w<số>-<tên>` | `khang/w<số>-<tên>` |
| Review | Khang review PR của Huy | Huy review PR của Khang |

File dùng chung (`docs/ai-usage-log.md`, `docs/ai-errors-caught.md`) chỉ được nối thêm dòng.
Milestone 001–012 là **phần nền kế thừa**. Không ghi công việc trước 10/12/2026 cho nhóm hiện tại.

## 7. Quy ước làm việc

1. Đọc `git status --short` trước khi sửa; giữ thay đổi sẵn có của người dùng.
2. Nêu ngắn thay đổi dự kiến trước khi sửa; làm đúng phạm vi issue.
3. Viết tài liệu và báo cáo bằng tiếng Việt; giữ nguyên tên công nghệ, API, định danh code.
4. Kiểm tra: tài liệu dùng `git diff --check` và kiểm link; mã nguồn chạy test, lint, build liên quan.
5. Báo kết quả từng kiểm tra là `Passed` / `Not run` / `Blocked`, kèm lệnh và output.
6. Ghi một dòng vào `docs/ai-usage-log.md` cho mỗi phiên AI; ghi lỗi AI bắt được vào `docs/ai-errors-caught.md`.
7. Commit theo Conventional Commits (`feat(w7): …`, `docs(w1): …`). Chỉ commit, push, merge khi người dùng yêu cầu rõ; dừng chờ duyệt trước khi commit.
8. PR ghi `Closes #<số>`, gắn người luồng còn lại làm reviewer.

## 8. Ranh giới hiện tại

- **Feature freeze:** không thêm tính năng, không đổi schema, API hay mô hình AI. Việc ngoài phạm vi thì dừng lại và báo Technical Lead.
- **Trung thực về dữ liệu và AI:** số liệu model (F1 ≈ 80% trên synthetic holdout) chỉ đúng với dữ liệu tổng hợp. Không suy rộng thành độ chính xác trên dữ liệu thật. Dự báo bàn giao toàn Project (`AC-US-01-01`) vẫn `OPEN`.
- **Không có trong MVP:** HRIS/payroll/leave, huấn luyện trên dữ liệu thật, scheduled inference, triển khai production.
- **Bằng chứng:** mọi khẳng định nêu nguồn là tài liệu, mã nguồn hay lần chạy thực tế. PASS với mock hoặc test double chỉ đúng trong điều kiện đó.
- **Secret:** không đưa secret vào Git; dùng `.env` (đã gitignore).

## 9. Nguồn sự thật

| Câu hỏi | Đọc |
| --- | --- |
| Quy tắc làm việc | `AGENTS.md`, `.specify/memory/constitution.md` |
| Lộ trình, gói việc, gate | `docs/completion-plan.md`, issue #55 và các issue con |
| Yêu cầu nghiệp vụ | `chapter-03-…/docs/PRD.md`, `user-stories.md`, `acceptance-criteria.md` |
| Quyết định từng milestone | `specs/<milestone>/spec.md`, `decisions.md`, `contracts/` |
| Hành vi thật | mã nguồn và kết quả chạy test |
| Tiến độ chương | `COURSE_PROGRESS.md` và README từng chapter |
