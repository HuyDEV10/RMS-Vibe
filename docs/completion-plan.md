# Kế hoạch hoàn thiện RMS-Vibe

Học phần CS2028 — AI Product Development: End to End. Nhóm: Nguyễn Đăng Đức Huy (Technical Lead, GitHub HuyDEV10) và Nguyễn Văn Khang (thành viên, GitHub khgngx).

Tài liệu này là nguồn chung cho cả hai người và agent AI của họ. Mỗi phiên AI đọc file này trước khi làm việc.

## 1. Mục tiêu và nguyên tắc

Đồ án chiếm 70% điểm, chấm theo rubric gồm:
- CLO2 — dùng AI và prompt: 30%.
- CLO3 — phân tích, thiết kế, kiểm chứng kết quả AI: 35%.
- CLO4 — sản phẩm, báo cáo, thuyết trình, làm việc nhóm: 35%.

Sản phẩm đã đủ chức năng, nên phần việc còn lại tập trung vào hồ sơ, bằng chứng dùng AI, gói bàn giao, báo cáo và slide.

- **Feature freeze:** không thêm tính năng, không đổi schema, API hay mô hình AI. Chỉ hotfix lỗi ảnh hưởng tới demo, bảo mật hoặc dữ liệu.
- **Bằng chứng quyết định câu chữ:** mọi khẳng định phải trỏ tới bằng chứng chạy thật. Bước chưa chạy ghi `Not run`, bước bị chặn ghi `Blocked`.
- **Không ghi công việc trước 10/12/2026 cho nhóm hiện tại.** Khi nhắc tới milestone 001–012, ghi là "phần nền kế thừa". Không trình bày số liệu kiểm thử cũ như kết quả nhóm vừa chạy lại.
- **Mỗi người commit bằng tài khoản của chính mình** (HuyDEV10 hoặc khgngx).

## 2. Hai luồng làm việc

| | Luồng A — agent của Huy | Luồng B — agent của Khang |
| --- | --- | --- |
| Gói việc | W0, W1, W3, W7, W8 | W4, W5, W6, W10 (slide) |
| File sở hữu | README, CONTRIBUTORS, COURSE_PROGRESS, chapter-01, chapter-02, chapter-05, chapter-10, docker-compose.yml, các Dockerfile, .github/workflows | chapter-04, chapter-07, chapter-08, chapter-09, kịch bản Playwright |
| Tiền tố nhánh | `huy/w<số>-<tên>` | `khang/w<số>-<tên>` |
| Người review PR | Khang | Huy |
| Quyền riêng | Chốt gate và cập nhật COURSE_PROGRESS | Chạy audit P10.2 độc lập |

Hai gói W2 và W9 làm chung:
- **W2:** mỗi người ghi dòng của mình vào `docs/ai-usage-log.md` và `docs/ai-errors-caught.md`, chỉ nối thêm dòng.
- **W9:** mỗi người viết các chương báo cáo ứng với gói việc của mình.

Mỗi agent chỉ sửa file thuộc luồng của mình. Muốn sửa file của luồng kia thì mở PR để người sở hữu review.

## 3. Gói việc

| Gói | Nội dung | Phụ trách | Đầu ra | Xong khi |
| --- | --- | --- | --- | --- |
| W0 | Thông tin nhóm, lưu kế hoạch, chạy lại test | Huy | README, CONTRIBUTORS, docs/completion-plan.md, tag `v1.0.0-rc1` | Xem mục 4 |
| W1 | Chapter 2: project context | Huy | `chapter-02-prompt-engineering/` | `project-context.md` dùng được làm input cho một phiên AI mới |
| W2 | Thư viện prompt, nhật ký AI, lỗi AI đã bắt | Cả hai | `prompts/` cho chương 5–9, `docs/ai-usage-log.md`, `docs/ai-errors-caught.md` | Mỗi chương có ít nhất 1 prompt thật; từ 8 lỗi AI trở lên có ghi cách phát hiện |
| W3 | Chapter 5: ADR và UML | Huy | `docs/decisions/ADR-*.md`, 3 sơ đồ UML (use case, class, sequence cho luồng Apply) | B1 được duyệt; mỗi quyết định lớn có ADR |
| W4 | Chapter 7: hồ sơ review mã | Khang | `code-review-record.md` | 3 mục còn mở được tick; phát hiện xếp theo P0/P1/P2 |
| W5 | Chapter 8: chiến lược và báo cáo test | Khang | `test-strategy.md`, `test-report.md`, Playwright (tuỳ chọn) | Số liệu lấy từ lần chạy mới ở W0 hoặc từ CI |
| W6 | Chapter 9: hướng dẫn người dùng và developer | Khang | `user-guide.md` (theo vai trò), `developer-guide.md` | Một người chưa từng xem repo làm theo được |
| W7 | Docker và CI | Huy | `docker-compose.yml`, các Dockerfile, workflow GitHub Actions | Clone sạch chạy được; CI xanh, hoặc ghi `Not run` kèm lý do |
| W8 | Chapter 10 và audit bàn giao | Huy (P10.1), Khang (P10.2) | `chapter-10-mini-capstone/`: release-notes, demo-guide, production-readiness, final-delivery; GitHub Release `v1.0.0` | Mọi khẳng định trỏ tới bằng chứng |
| W9 | Báo cáo nhóm | Cả hai | Báo cáo theo cấu trúc ở mục 9 | Mỗi chương báo cáo dẫn link tới artifact |
| W10 | Slide, video demo, tập dượt | Khang (slide), Huy (demo) | Slide, video dự phòng | Tập dượt 2 lần, cả hai đều trình bày |

## 4. Giai đoạn và gate

### Giai đoạn 0 — Dọn repo (W0, luồng A)

- [x] Cập nhật thông tin nhóm trong README, CONTRIBUTORS, COURSE_PROGRESS; sửa lệnh clone sang `HuyDEV10/RMS-Vibe` (commit `6774684`, `8194191`, ngày 12/12/2026).
- [x] Ghi vào COURSE_PROGRESS.md: feature freeze bắt đầu từ 12/12/2026.
- [ ] Thêm khgngx làm collaborator của repo.
- [x] Lưu file này thành `docs/completion-plan.md`.
- [ ] Tạo tag `v1.0.0-rc1`. Giữ nguyên 109 nhánh cũ: 72 nhánh `archive/*` lưu head/base của 36 PR gốc, các nhánh `codex/001`–`012`, `feat/*`, `docs/*` là lịch sử trước bàn giao. Nhánh mới chỉ dùng tiền tố `huy/` và `khang/`.
- [x] Chạy lại toàn bộ test trên một bản clone sạch; ghi số liệu mới kèm ngày chạy: 368/368 tự động đạt, xem [docs/evidence/w0-regression-2026-12-12.md](evidence/w0-regression-2026-12-12.md).

**Đã chốt ngày 14/12/2026:** ghi tên theo định danh Git ở mục "Phần nền kế thừa" của [CONTRIBUTORS.md](../CONTRIBUTORS.md). Câu hỏi ban đầu: git log có 95 commit trước bàn giao thuộc tài khoản CongHien05 và CrissNguyenKhanh. Có nên ghi tên tác giả phần nền milestone 001–012 trong CONTRIBUTORS và trong báo cáo hay không? Nếu ghi, giám khảo không phải tự suy ra từ git log, và câu hỏi vấn đáp "ai làm phần nào" có câu trả lời khớp với lịch sử.

**Gate 1:** repo sạch, thông tin nhóm đầy đủ, khgngx đã có quyền commit, số liệu test mới đã được ghi.

### Giai đoạn 1 — Đóng hồ sơ chương 1–9 (W1–W6, hai luồng song song)

- [ ] W1: tạo `chapter-02-prompt-engineering/` gồm GUIDELINE, `docs/project-context.md` (stack, quy ước, ranh giới, thuật ngữ) và prompt đã dùng để sinh ra nó. Dẫn chiếu AGENTS.md và constitution làm bằng chứng context engineering.
- [ ] W2: thêm `prompts/` cho chapter 5–9, mỗi chương 1–2 prompt thật đã dùng, viết theo mẫu ở mục 6.
- [ ] W2: tạo `docs/ai-usage-log.md` và `docs/ai-errors-caught.md`. Đây là ví dụ có sẵn từ phần nền kế thừa, ghi rõ là kế thừa: race GET/PATCH, ba alias route bị bỏ, quyết định NO-GO dữ liệu thật. Lỗi AI mà nhóm hiện tại tự phát hiện thì ghi riêng.
- [ ] W3: chốt B1 của Chapter 5; gom các quyết định thành ADR; thêm 3 sơ đồ UML.
- [ ] W4: viết `code-review-record.md`, tick 3 mục còn mở của Chapter 7.
- [ ] W5: tách `test-strategy.md` và `test-report.md` ra khỏi README Chapter 8.
- [ ] W6: viết `user-guide.md` và `developer-guide.md`.
- [ ] Cập nhật bảng trạng thái chương trong COURSE_PROGRESS (Huy chốt).

**Gate 2:** mọi chương 1–9 có trạng thái cuối. Việc chưa làm được ghi là giới hạn đã chấp nhận.

### Giai đoạn 2 — Gói bàn giao Chapter 10 (W7, W8)

- [ ] W7: thêm `docker-compose.yml` (MariaDB, backend, ai-service, frontend) và Dockerfile cho từng service; kiểm bằng một bản clone sạch.
- [ ] W7: thêm GitHub Actions chạy test, lint và build cho cả ba phần.
- [ ] W8: tạo `chapter-10-mini-capstone/` theo mẫu TaskFlow trong tài liệu môn học. Mỗi dòng ghi `Passed` / `Not run` / `Blocked` kèm bằng chứng.
- [ ] W8: Huy chạy P10.1 (prepare-release), agent của Khang chạy P10.2 (review-final-delivery); sửa các điểm audit phát hiện.
- [ ] W8: tạo GitHub Release `v1.0.0`.
- [ ] Tuỳ chọn: viết 2–3 kịch bản Playwright cho luồng PM → HR → DEV.

**Gate 3:** clone sạch chạy được; audit P10.2 không còn lỗi P0.

### Giai đoạn 3 — Báo cáo, slide, tập dượt (W9, W10)

- [ ] Viết báo cáo theo cấu trúc ở mục 9.
- [ ] Làm slide và quay video demo dự phòng.
- [ ] Tập dượt hai lần có bấm giờ; mỗi người trình bày phần mình đã làm.

**Gate 4:** tập dượt đúng giờ.

**Thứ tự phụ thuộc:**
1. W0 xong trước, rồi mới tới Gate 1.
2. Sau Gate 1, hai luồng chạy song song: luồng A làm W1 → W3 → W7, luồng B làm W4 → W5 → W6.
3. Qua Gate 2 thì làm W8, rồi tới Gate 3.
4. Cuối cùng là W9 và W10, rồi Gate 4.

## 5. Chu trình cho mỗi đầu việc

1. **Chọn việc:** lấy một mục trong checklist ở mục 4 và tạo nhánh theo luồng.
2. **Nạp context:** đính kèm đúng artifact cần dùng, AGENTS.md, constitution, project-context.md, và ghi rõ vai trò của từng file. Không viết kiểu "dùng chương trước".
3. **Prompt AI:** viết theo mẫu ở mục 6 và lưu vào `chapter-xx/prompts/`.
4. **Người duyệt:** đọc diff hoặc kết quả, ghi quyết định chấp nhận, sửa hay loại. Chưa đạt thì quay lại bước 3.
5. **Kiểm chứng:** chạy lệnh thật (test, build, lint, mở ứng dụng) và ghi `Passed` / `Not run` / `Blocked`. Không đạt thì quay lại bước 3.
6. **Ghi bằng chứng:** thêm một dòng vào `docs/ai-usage-log.md`. Nếu AI sai, ghi thêm vào `docs/ai-errors-caught.md`. Cập nhật tài liệu của chương.
7. **PR và review chéo:** người còn lại review. Commit theo Conventional Commits; khi cả hai cùng làm thì thêm trailer `Co-authored-by`.
8. **Cập nhật tiến độ:** tick checklist, cập nhật COURSE_PROGRESS.md. Xong một giai đoạn thì kiểm gate.

Một việc được tính là xong khi đủ các điều kiện sau:
- Artifact nằm trong repo, đúng đường dẫn.
- Có bằng chứng chạy gồm lệnh, kết quả và ngày, hoặc trạng thái `Not run` / `Blocked` kèm lý do.
- Prompt đã được lưu và có dòng nhật ký AI tương ứng.
- Người còn lại đã review và merge PR.
- COURSE_PROGRESS.md phản ánh đúng trạng thái mới.

## 6. Mẫu dùng lại

### File prompt

```markdown
# P<chương>.<số> — <tên việc>

- Loại: PRIMARY | REVIEW GATE
- Raw prompt: "<câu yêu cầu ban đầu>"
- Vấn đề của raw prompt: <thiếu context, thiếu tiêu chí, phạm vi mơ hồ…>
- Input đính kèm: <file> — <vai trò>
- Công cụ / skill: <Codex, Claude Code, Cursor; skill dùng>
- Interaction mode: execute-and-verify | inspect-and-report
- Refined prompt:
  <nội dung prompt đã tinh chỉnh>
- Approval gate: <ai duyệt, tiêu chí duyệt>
- Output mong đợi: <đường dẫn file>
- Kết quả thực tế: <tóm tắt, link PR, điểm AI sai nếu có>
```

### Nhật ký dùng AI

```markdown
| Ngày | Gói | Người làm | Công cụ | Prompt | Kết quả AI | Người duyệt | Quyết định | Bằng chứng |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
```

## 7. Câu lệnh mở đầu mỗi phiên AI

Đặt đoạn mở đầu của luồng mình lên trước, rồi dán tiếp câu lệnh chung.

Luồng A:

```text
Bạn là agent của Nguyễn Đăng Đức Huy (GitHub HuyDEV10, Technical Lead), luồng A trong docs/completion-plan.md.
Chỉ sửa file thuộc luồng A; file dùng chung chỉ nối thêm dòng.
Nhánh: huy/w<số>-<tên>. Khi xong, mở PR và gắn khgngx làm reviewer.
Bạn giữ việc chốt gate và cập nhật COURSE_PROGRESS.md.
```

Luồng B:

```text
Bạn là agent của Nguyễn Văn Khang (GitHub khgngx), luồng B trong docs/completion-plan.md.
Chỉ sửa file thuộc luồng B; file dùng chung chỉ nối thêm dòng.
Nhánh: khang/w<số>-<tên>. Khi xong, mở PR và gắn HuyDEV10 làm reviewer.
Không tự chốt gate; báo kết quả để Technical Lead chốt.
```

Câu lệnh chung:

```text
Bạn đang làm việc trong repo RMS-Vibe (đồ án CS2028).
Đọc trước: AGENTS.md, .specify/memory/constitution.md, docs/completion-plan.md, COURSE_PROGRESS.md.
Nhiệm vụ phiên này: <mã gói, ví dụ W3> — <mục checklist>.
Input: <file> — <vai trò>.
Chỉ làm đúng mục này. Không thêm tính năng, không đổi schema, API hay mô hình AI.
Không ghi công việc trước 10/12/2026 cho nhóm hiện tại.
Đầu ra: <đường dẫn file>.
Sau khi làm: chạy <lệnh kiểm chứng> và báo Passed / Not run / Blocked kèm output.
Ghi một dòng vào docs/ai-usage-log.md; nếu phát hiện AI sai, ghi vào docs/ai-errors-caught.md.
Dừng lại chờ người duyệt trước khi commit.
```

## 8. Kịch bản demo (7 phút)

1. **HR (1,5 phút):** mở ma trận quỹ giờ 4 tuần, chỉnh quỹ giờ của một nhân sự.
2. **PM (4 phút):** mở Portfolio, chọn dự án có Risk cao, mở XAI, chạy Recommendation và What-if, ACCEPT, Apply, giao Task.
3. **DEV (1 phút):** xem Task được giao, đổi trạng thái.
4. **PM (0,5 phút):** đánh giá lại Risk, chỉ ra lịch sử và xu hướng.

## 9. Cấu trúc báo cáo đề xuất

1. Giới thiệu: bài toán, người dùng, phạm vi MVP, nội dung loại trừ, nguồn gốc dự án (phần nền kế thừa và phần nhóm làm từ 10/12/2026).
2. Quy trình phát triển có AI hỗ trợ: Hybrid SDD, Spec Kit, gate, công cụ, context engineering.
3. Phân tích yêu cầu: PRD, user stories, acceptance criteria, ma trận truy vết.
4. Thiết kế sản phẩm: user flow, UI ba workspace, review thiết kế.
5. Kiến trúc, cơ sở dữ liệu, API, ADR.
6. Hiện thực: milestone 001–012, mô hình Risk và XAI.
7. Review và tái cấu trúc.
8. Kiểm thử: chiến lược, kết quả, các mục `Not run`.
9. Tài liệu, triển khai, bàn giao (Chapter 10).
10. AI có trách nhiệm, giới hạn, hướng phát triển.

Phụ lục:
- A: thư viện prompt và nhật ký dùng AI.
- B: phân công và đóng góp.
