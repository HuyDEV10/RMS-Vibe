# UML 3 — Sequence Recommendation → What-if → ACCEPT → Apply (hiện trạng 012)

Lập ngày 12/12/2026 (W3, issue #44). Route lấy từ controller trong `backend/src`. Thứ tự khóa và các nhánh
Apply lấy từ `ProjectAllocationsService.apply` và `checkEligibility`. Frontend gọi qua `/api`, proxy bỏ tiền tố.

```mermaid
sequenceDiagram
    autonumber
    actor PM
    participant UI as React (workspace PM)
    participant API as NestJS
    participant DB as MariaDB

    PM->>UI: Chọn Skill, giờ cần, tuần
    alt Một Skill
        UI->>API: POST /projects/:projectId/resource-recommendations
    else Nhiều Skill, quỹ giờ chung
        UI->>API: POST /projects/:projectId/resource-optimizations
    end
    API->>DB: Kiểm phiên, role PM, quyền sở hữu Project
    API->>DB: Đọc Employee, EmployeeSkill, quỹ giờ còn lại của tuần
    API-->>UI: Ứng viên hoặc phương án + proof ký HMAC

    PM->>UI: Chọn một phương án để mô phỏng
    UI->>API: POST /projects/:projectId/simulations
    API->>API: Xác minh proof đề xuất
    API->>DB: Chỉ đọc dữ liệu hiện hành
    API-->>UI: Tác động dự kiến + bằng chứng What-if đã ký
    Note over API,DB: Không ghi dữ liệu (ADR-005)

    PM->>UI: ACCEPT hoặc REJECT
    UI->>API: POST /projects/:projectId/decisions
    API->>API: Xác minh bằng chứng What-if
    API->>DB: INSERT pm_decisions (simulationId unique)
    API->>DB: INSERT decision_availability_evidence (khi bằng chứng có giờ chính xác)
    API-->>UI: Quyết định đã lưu

    opt Quyết định là ACCEPT và PM bấm Áp dụng
        UI->>API: POST /projects/:projectId/decisions/:decisionId/apply
        API->>DB: BEGIN (READ COMMITTED)
        API->>DB: Khóa chia sẻ Account (LOCK IN SHARE MODE), khóa ghi Project
        API->>DB: Đọc pm_decisions, tìm project_allocations theo decisionId
        alt Đã có Allocation
            API->>DB: COMMIT
            API-->>UI: Trả Allocation cũ (idempotent)
        else Chưa có
            API->>DB: Khóa Employee → EmployeeSkill (FOR UPDATE)
            API->>DB: Tính quỹ còn lại của tuần trong quyết định
            alt Không đủ điều kiện (không phải ACCEPT, tuần cũ, thiếu khai báo, thiếu quỹ, quỹ đã đổi)
                API->>DB: INSERT application_results (FAILED, code)
                API->>DB: COMMIT
                API-->>UI: Lỗi nghiệp vụ kèm code
            else Đủ điều kiện
                API->>DB: INSERT project_allocations + application_results (APPLIED)
                API->>DB: COMMIT
                API-->>UI: Allocation đã tạo
            end
        end
    end

    opt Mất phản hồi sau khi gửi Apply
        UI->>API: GET /projects/:projectId/decisions/:decisionId/apply
        API-->>UI: Trạng thái đã lưu thật (đối chiếu)
    end
```

## Ghi chú đối chiếu

- Không có participant AI Service: Recommendation, Optimization, What-if, Decision và Apply đều chạy trong NestJS (ADR-001). AI Service chỉ tham gia luồng Risk.
- Các `code` lỗi Apply trong `checkEligibility`: `DECISION_NOT_ACCEPTED`, `LEGACY_DECISION`, `STALE_ALLOCATION`, `AVAILABILITY_MISSING`, `AVAILABILITY_OVER_ALLOCATED`, `INSUFFICIENT_AVAILABILITY`. Lỗi DB tạm thời không ghi `application_results`.
- Bước tiếp theo nằm ngoài sơ đồ: giao Task qua `PUT /sprints/:sprintId/tasks/:taskId/assignment`, chỉ cho Employee có Allocation đã Apply đúng Project trong tuần Việt Nam hiện tại (milestone 010).
