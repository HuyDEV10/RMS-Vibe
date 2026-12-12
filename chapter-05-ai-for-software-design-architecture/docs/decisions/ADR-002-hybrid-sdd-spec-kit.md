# ADR-002 — Phát triển theo Hybrid Spec-Driven Development với GitHub Spec Kit

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | 25/11/2026 (Constitution 1.0.0 phê chuẩn; PR gốc #22 "chore: finalize Spec Kit adoption for RMS-AI") |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

Đến tháng 11/2026, yêu cầu và thiết kế nằm rải ở Chapter 3–5, còn code bắt đầu lệch tài liệu
(audit Phase A ghi 7 conflict `C5-CONFLICT-001…007`). Phần lớn code được viết với hỗ trợ của agent AI
(Codex), nên cần một quy trình buộc AI làm theo đặc tả đã duyệt.

## Quyết định

- Dùng **Hybrid SDD**: Chapter 3–5 giữ nguồn yêu cầu (PRD, User Stories, AC). Mỗi milestone có `specs/<mã>/` gồm `spec.md`, `plan.md`, `tasks.md`, `contracts/`, và khi cần thêm `decisions.md`.
- Dùng GitHub Spec Kit 1.4.4 cho agent: `speckit-specify` → `speckit-clarify` → `speckit-plan` → `speckit-tasks` → `speckit-analyze` → triển khai.
- `.specify/memory/constitution.md` (14 nguyên tắc) và `AGENTS.md` là quy tắc chung. Mỗi milestone qua các gate có người duyệt (Gate 1 phạm vi, Gate 2 thiết kế, Gate 3 nghiệm thu).
- Chapter 6–9 ghi triển khai, kiểm thử, bằng chứng và dẫn về spec, không giữ bản yêu cầu thứ hai.

## Phương án đã cân nhắc

Nguồn gốc không ghi phương án thay thế. Hai phương án dưới đây do nhóm hiện tại bổ sung để đối chiếu.

| Phương án | Vì sao không chọn |
| --- | --- |
| Chỉ dùng tài liệu chapter, không có spec theo milestone | Không có chỗ ghi phạm vi, AC và quyết định của từng lát cắt; đúng tình trạng gây ra 7 conflict ở Phase A |
| SDD thuần (spec thay toàn bộ tài liệu chapter) | Học phần yêu cầu hồ sơ theo chapter; phải duy trì hai nơi hoặc mất hồ sơ chương |

## Hệ quả

- 12 milestone (001–012) đều có spec, plan, tasks; quyết định của người phụ trách được ghi dạng D1–Dn.
- Chi phí tài liệu cao hơn. Đổi lại, mọi hành vi truy được về US/AC và gate duyệt.
- Constitution nguyên tắc XIV giữ quyền commit/push cho con người, áp dụng cả với agent.

## Nguồn

- [spec-kit-adoption-audit.md](../../../chapter-09-ai-technical-documentation/docs/spec-kit-adoption-audit.md) mục 3–4
- [constitution.md](../../../.specify/memory/constitution.md) (Version 1.0.0, Ratified 2026-11-25)
- [architecture-gap-analysis.md](../architecture-gap-analysis.md) mục 7 (conflict register)
- `specs/001-what-if-simulation/` … `specs/012-multi-week-resource-planning/`
