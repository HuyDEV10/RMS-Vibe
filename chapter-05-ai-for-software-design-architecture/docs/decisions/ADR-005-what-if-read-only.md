# ADR-005 — What-if chỉ đọc; ACCEPT và Apply là hai bước riêng

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | 25/11/2026 (Milestone 001); bước quyết định ở 003 và Apply ở 006 (26/11/2026) |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

PRD và constitution (nguyên tắc X) yêu cầu PM giữ quyền quyết định. Mô phỏng chỉ tính tác động của
đúng phương án giả định và phải bảo toàn phân bổ thật. Chấp nhận không có nghĩa là đã áp dụng.

## Quyết định

- `POST /projects/:projectId/simulations` **chỉ đọc** dữ liệu nguồn lực (FR-009 của 001). Không có bảng lưu simulation; kết quả trả về kèm bằng chứng được Backend ký HMAC.
- Ngữ cảnh đề xuất (Recommendation/Optimization) được chứng minh bằng proof ký, không bằng bảng lưu đề xuất.
- `POST /projects/:projectId/decisions` ghi `pm_decisions` với `decision` là `ACCEPT` hoặc `REJECT`. `simulationId` là unique, nên mỗi lượt mô phỏng có tối đa một quyết định.
- Apply là thao tác riêng `POST /projects/:projectId/decisions/:decisionId/apply`, chỉ cho quyết định `ACCEPT`. Nó ghi `project_allocations` (unique theo `decisionId`) và `application_results` trong cùng transaction.
- REJECT hoặc không quyết định thì phân bổ thật giữ nguyên.

## Phương án đã cân nhắc

Theo `specs/001-what-if-simulation/research.md`:

| Phương án | Vì sao không chọn |
| --- | --- |
| Chạy lại danh sách đề xuất khi mô phỏng | Không chứng minh được ứng viên từng xuất hiện; xử lý sai ca thiếu dữ liệu |
| Cache đề xuất trong tiến trình | Mất khi Backend khởi động lại |
| Lưu bảng đề xuất để tra cứu | Vượt phạm vi milestone |

## Hệ quả

- Thử nhiều phương án không làm bẩn dữ liệu thật.
- Đổi khóa ký thì proof cũ mất hiệu lực, PM phải lấy lại đề xuất.
- Assignment (010) là bước thứ ba, riêng với Apply: chỉ giao Task cho người có Allocation đã Apply đúng Project trong tuần Việt Nam hiện tại.

## Nguồn

- [specs/001-what-if-simulation/spec.md](../../../specs/001-what-if-simulation/spec.md) (FR-009), [research.md](../../../specs/001-what-if-simulation/research.md), [contracts/what-if-api.md](../../../specs/001-what-if-simulation/contracts/what-if-api.md)
- [specs/003-pm-decision-workflow/](../../../specs/003-pm-decision-workflow/), [specs/006-apply-allocation/spec.md](../../../specs/006-apply-allocation/spec.md) (D1–D4)
- Code: `backend/src/projects/decisions/pm-decision.entity.ts` (`UQ_pm_decisions_simulation`), `backend/src/projects/allocations/project-allocation.entity.ts` (`UQ_alloc_decision`), `backend/src/projects/allocations/project-allocations.service.ts`
