# Chuẩn bị vấn đáp

> **Trạng thái:** bản nháp W10-A (issue #53), soạn ngày 2026-12-14, mã tại `main` `43fabf7`.
> Mỗi câu trả lời dẫn tới file hoặc PR làm bằng chứng. Huy đọc lại, sửa theo cách nói của mình
> và tập trả lời; Khang review. Câu nào phụ thuộc PR chưa merge thì ghi rõ.

Nguyên tắc khi trả lời: nói đúng phần nào là **phần nền kế thừa** (milestone 001–012, trước
10/12/2026) và phần nào **nhóm hiện tại** làm; nói `Not run` khi chưa chạy, không suy ra kết quả.

## 1. Nguồn gốc dự án và phân công

**Q1. Nhóm làm phần nào? Phần nào có sẵn?**
Phần nền milestone 001–012 (95 commit, 2026-09-08 đến 2026-12-08) do nhóm trước bàn giao làm. Nhóm
hiện tại nhận repo ngày 10/12/2026, vào feature freeze từ 12/12/2026, và làm: Docker Compose và CI
(W7), hồ sơ chương 1–10, review mã chương 7, kiểm thử và tài liệu chương 8–9, gói bàn giao chương 10.
Bằng chứng: [CONTRIBUTORS.md](../../CONTRIBUTORS.md), [COURSE_PROGRESS.md](../../COURSE_PROGRESS.md),
[kế hoạch hoàn thiện](../../docs/completion-plan.md). Mục tác giả phần nền trong CONTRIBUTORS đang ở
PR chờ review.

**Q2. Huy và Khang chia việc thế nào?**
Hai luồng: A (Huy: chương 1, 2, 5, 10, Docker/CI, Technical Lead) và B (Khang: chương 4, 7, 8, 9).
Mỗi PR do người còn lại review. Bằng chứng: [kế hoạch hoàn thiện](../../docs/completion-plan.md),
danh sách PR trên GitHub.

## 2. AI trong quy trình

**Q3. Nhóm dùng AI thế nào, và làm sao biết AI không bịa?**
AI (Claude Code, Codex) viết bản nháp, mã hạ tầng và chạy kiểm chứng; người duyệt diff, chạy lại và
review PR trước khi merge. Mỗi prompt lưu theo mẫu raw → refined; mỗi lần dùng có một dòng nhật ký.
Bằng chứng: [nhật ký dùng AI](../../docs/ai-usage-log.md), thư mục `prompts/` của từng chương.

**Q4. Cho một ví dụ AI sai và nhóm bắt được.**
Script `demo-flow.mjs` bản đầu đoán dạng phản hồi API (coi mọi phản hồi bọc trong `data`, chờ đánh giá
Risk trả 201). Chạy thật thì lỗi ở bước 2, 4, 11; sửa bằng cách đọc controller. Ví dụ khác: smoke test
W7 coi Risk đạt chỉ khi dự án đầu tiên trả `scored`. Bằng chứng: [lỗi AI đã bắt](../../docs/ai-errors-caught.md),
prompt P6.1 ở [PR #98](https://github.com/HuyDEV10/RMS-Vibe/pull/98) (chờ review).

## 3. Nghiệp vụ và thiết kế

**Q5. What-if, ACCEPT và Apply khác nhau thế nào?**
What-if chỉ tính kết quả giả định, không ghi phân bổ. ACCEPT ghi quyết định của PM nhưng chưa tạo
phân bổ. Apply mới ghi phân bổ, và gửi lại Apply trả cùng bản ghi, không tạo bản thứ hai. Apply từ chối
khi dữ liệu đã cũ (tuần đã qua, giờ trống đã đổi). Bằng chứng:
[ADR-005](../../chapter-05-ai-for-software-design-architecture/docs/decisions/ADR-005-what-if-read-only.md),
[quyết định TBD-09](../../chapter-04-ai-for-product-design/docs/tbd-09-decision-lifecycle.md), bước 3–4
của [demo-guide](demo-guide.md).

**Q6. Vì sao không cho sửa hay huỷ quyết định?**
TBD-09 đã chốt giữ nguyên: quyết định chỉ ghi thêm, phân bổ đã commit không sửa được (FR-005 của 006).
Muốn đổi thì PM mô phỏng lại và ra quyết định mới. Hiển thị "hết hiệu lực" và hoàn tác là hướng phát
triển. Bằng chứng: [file quyết định TBD-09](../../chapter-04-ai-for-product-design/docs/tbd-09-decision-lifecycle.md).

**Q7. Hai người cùng sửa một Task thì sao?**
Task có `revision`; bản ghi gửi kèm revision cũ bị từ chối 409. Bằng chứng:
`backend/src/tasks/tasks.service.spec.ts:297`, bước 6 của demo-flow (DEV gửi revision cũ bị 409).

## 4. Mô hình Risk và XAI

**Q8. Mô hình Risk dự đoán gì, từ dữ liệu nào?**
Hồi quy logistic `synthetic-logreg-v1` cho xác suất dự án trễ, từ 5 đặc trưng của Task đến hạn trong
7 ngày: số Task đủ điều kiện, số BLOCKED, số TODO, số đến hạn trong 2 ngày, số ngày trung bình tới hạn.
Mô hình **huấn luyện trên dữ liệu tổng hợp**; dùng dữ liệu thật là NO-GO. Bằng chứng: `ai-service/risk.py:10-19`,
[ADR-004](../../chapter-05-ai-for-software-design-architecture/docs/decisions/ADR-004-fastapi-risk-synthetic-no-go-real-data.md).

**Q9. XAI giải thích thế nào?**
Mỗi lần chấm trả `intercept` và đóng góp của từng đặc trưng vào logit, nên PM thấy đặc trưng nào đẩy
xác suất lên. Đây là mô tả kết quả trên snapshot, không phải quan hệ nhân quả. Bằng chứng:
`ai-service/risk.py:40-49`, bước 2 của [demo-guide](demo-guide.md).

**Q10. Dự án không có Task đến hạn thì sao?**
Trả `no_tasks_due_in_window`, không chấm điểm; Task chưa có hạn trả `missing_deadlines`. Bằng chứng:
`ai-service/risk.py:54`. Seed showcase có 2 dự án `scored`, 4 dự án `no_tasks_due_in_window`.

**Q11. Đề xuất phân bổ tính bằng thuật toán gì?**
Optimization (milestone 005) dùng luồng cực đại (Maximum Flow) để tính đề xuất theo giờ, với thứ tự
chọn khi bằng nhau đã duyệt. Bằng chứng: `backend/src/projects/optimization/exact-max-flow.ts`,
[benchmark 005](../../specs/005-resource-allocation-optimization/benchmark-results.md). Phần nền kế thừa.

## 5. Bảo mật

**Q12. Xác thực và phân quyền thế nào?**
Phiên opaque lưu trong MariaDB, cookie HttpOnly; quyền kiểm phía server theo vai trò (PM, HR, DEV) và
quyền sở hữu Project. Request ghi phải có Origin khớp. Đăng nhập giới hạn 5 lần mỗi email, 30 lần mỗi
nguồn trong 15 phút. Bằng chứng: [ADR-003](../../chapter-05-ai-for-software-design-architecture/docs/decisions/ADR-003-session-auth-rbac.md),
mục 4 của [production-readiness](production-readiness.md).

**Q13. Có secret nào trong repo không?**
Không: `.env` được gitignore, secret sinh ngẫu nhiên. Quét ngày 2026-12-14 trên `HEAD` và 205 commit
lịch sử không thấy khóa; giới hạn là quét bằng regex, chưa dùng gitleaks. Bằng chứng: dòng "Không có
secret trong git" của [production-readiness](production-readiness.md) (PR #96, chờ review).

## 6. Kiểm thử và chất lượng

**Q14. Kiểm thử những gì, kết quả ra sao?**
368 ca tự động đạt (AI 15, Frontend 75, Backend unit 223, Backend HTTP E2E 55), chạy lại ở CI trên mọi
PR. Kịch bản demo kiểm qua API 11/11 trên database trống và clone sạch Windows; lần chạy trên clone sạch macOS nằm ở PR #95 (chờ merge). Bằng chứng:
[báo cáo kiểm thử chương 8](../../chapter-08-ai-software-testing/docs/test-report.md).

**Q15. Phần nào chưa kiểm?**
Giao diện trình duyệt theo kịch bản (tập ở #53), screen reader (#63), HTTPS và cookie `Secure`, MySQL 8,
runner MariaDB và Chrome của milestone 009–012. HTTP E2E chập chờn trên macOS và cần chạy tuần tự trên
Windows; CI Linux là chuẩn. Bằng chứng: [production-readiness](production-readiness.md),
[báo cáo kiểm thử, mục 3](../../chapter-08-ai-software-testing/docs/test-report.md#3-phát-hiện-trong-lần-chạy).

**Q16. Review mã phát hiện gì?**
15 phát hiện, mỗi cái có quyết định của người. Hai lỗi đáng chú ý: lỗi không lường trước ở đăng nhập và
Apply bị đổi thành 503 mà không ghi log (F-01, F-02), đang sửa ở hotfix #62. Bằng chứng:
[hồ sơ review mã](../../chapter-07-ai-code-review-refactoring/docs/code-review-record.md).

## 7. Triển khai và hạn chế

**Q17. Chạy dự án thế nào?**
`node scripts/docker/generate-env.mjs`, rồi `docker compose up -d --build --wait`, mở
`http://localhost:8080`. Huy và Khang đã chạy trên clone sạch Windows và macOS. Bằng chứng:
[demo-guide](demo-guide.md), [developer guide](../../chapter-09-ai-technical-documentation/docs/developer-guide.md).

**Q18. Còn thiếu gì để dùng thật?**
HTTPS, log lỗi gốc (#62), quy trình sao lưu, ghim phiên bản `fastapi` và `uvicorn`, chạy nhiều instance
(bộ đếm giới hạn đăng nhập nằm trong bộ nhớ), và dữ liệu thật cho mô hình Risk. Bằng chứng: mục 6 của
[production-readiness](production-readiness.md).

**Q19. Nếu máy demo lỗi giữa chừng?**
Chuyển sang video dự phòng (chưa quay, #53). Kiểm nhanh hệ thống bằng `scripts/docker/smoke-test.sh`
và `node scripts/docker/demo-flow.mjs .env`.
