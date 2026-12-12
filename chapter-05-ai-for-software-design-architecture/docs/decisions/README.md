# Architecture Decision Records — RMS-AI

Lập ngày 12/12/2026 (W3, issue #44). Mỗi ADR gồm bối cảnh, quyết định, phương án đã cân nhắc, hệ quả
và nguồn (spec, commit, code). Cả sáu quyết định thuộc **phần nền kế thừa** (milestone 001–012). Nhóm
hiện tại chỉ gom chúng thành ADR, trừ tên mẫu kiến trúc được chốt lại ở B1-DEC-02 ngày 12/12/2026.

| ADR | Quyết định | Milestone nguồn | Trạng thái |
| --- | --- | --- | --- |
| [ADR-001](ADR-001-three-service-architecture.md) | Ba dịch vụ React, NestJS modular monolith, FastAPI | Chapter 3, 007 | Accepted |
| [ADR-002](ADR-002-hybrid-sdd-spec-kit.md) | Hybrid SDD với GitHub Spec Kit và Constitution | PR gốc #22 | Accepted |
| [ADR-003](ADR-003-session-auth-rbac.md) | Phiên opaque lưu MariaDB, RBAC phía server | 002 | Accepted |
| [ADR-004](ADR-004-fastapi-risk-synthetic-no-go-real-data.md) | FastAPI Risk với mô hình synthetic; NO-GO dữ liệu thật | 004 | Accepted |
| [ADR-005](ADR-005-what-if-read-only.md) | What-if chỉ đọc; ACCEPT và Apply tách riêng | 001, 003, 006 | Accepted |
| [ADR-006](ADR-006-shared-employee-row-lock.md) | Khóa dòng Employee dùng chung cho Apply và HR | 006, 012 | Accepted |

Ở mục "Phương án đã cân nhắc", ADR-001 và ADR-002 không có phương án ghi trong nguồn gốc. Phần đối
chiếu ở hai ADR này do nhóm hiện tại bổ sung và được ghi rõ như vậy.

Sơ đồ UML đi kèm: [use case](../uml/use-case.md) · [class](../uml/class-domain.md) ·
[sequence Recommendation → Apply](../uml/sequence-recommendation-to-apply.md).
