# UML 2 — Class diagram miền dữ liệu (14 entity TypeORM, hiện trạng 012)

Lập ngày 12/12/2026 (W3, issue #44). Tên class, tên bảng và trường lấy từ `backend/src/**/*.entity.ts`.
Chỉ ghi trường chính và khóa ngoại; kiểu được rút gọn. Bội số quan hệ theo `@ManyToOne`, `@OneToMany`
và unique index trong entity.

```mermaid
classDiagram
    direction LR

    class UserAccount {
        <<user_accounts>>
        id
        email
        role : PM | HR | DEV
        employeeId : nullable
        disabledAt : nullable
    }
    class AuthSession {
        <<auth_sessions>>
        tokenDigest : PK
        accountId
        expiresAt
    }
    class Employee {
        <<employees>>
        id
        displayName
    }
    class Skill {
        <<skills>>
        id
        name
    }
    class EmployeeSkill {
        <<employee_skills>>
        employeeId : PK
        skillId : PK
    }
    class EmployeeAvailability {
        <<employee_availability>>
        employeeId : PK
        weekStart : PK
        declaredHoursExact
        revision
    }
    class Project {
        <<projects>>
        id
        name
        pmAccountId : nullable
    }
    class Sprint {
        <<sprints>>
        id
        projectId
        name
    }
    class Task {
        <<tasks>>
        id
        sprintId
        title
        status : TODO | IN_PROGRESS | BLOCKED | DONE
        dueDate : nullable
        estimatedHours : nullable
        assigneeEmployeeId : nullable
        workflowRevision
    }
    class RiskAssessment {
        <<risk_assessments>>
        id
        projectId
        actorAccountId
        requestKey
        status
        probability : nullable
        modelVersion : nullable
        capturedAt
    }
    class PMDecision {
        <<pm_decisions>>
        id
        simulationId : unique
        projectId
        pmAccountId
        decision : ACCEPT | REJECT
        snapshot
        decidedAt
    }
    class DecisionAvailabilityEvidence {
        <<decision_availability_evidence>>
        decisionId : PK
        availableHoursExact
        supportHoursExact
    }
    class ProjectAllocation {
        <<project_allocations>>
        id
        decisionId : unique
        projectId
        employeeId
        skillId
        weekStart
        hoursExact
        appliedByAccountId
    }
    class ApplicationResult {
        <<application_results>>
        id
        decisionId
        actorAccountId
        outcome : APPLIED | FAILED
        code : nullable
        allocationId : unique, nullable
    }

    UserAccount "1" <-- "0..*" AuthSession : accountId
    UserAccount "0..1" --> "0..1" Employee : employeeId (DEV)
    Project "0..*" --> "0..1" UserAccount : pmAccountId
    Project "1" <-- "0..*" Sprint : projectId
    Sprint "1" <-- "0..*" Task : sprintId
    Task "0..*" --> "0..1" Employee : assigneeEmployeeId
    Employee "1" <-- "0..*" EmployeeSkill : employeeId
    Skill "1" <-- "0..*" EmployeeSkill : skillId
    Employee "1" <-- "0..*" EmployeeAvailability : employeeId
    Project "1" <-- "0..*" RiskAssessment : projectId
    UserAccount "1" <-- "0..*" RiskAssessment : actorAccountId
    Project "1" <-- "0..*" PMDecision : projectId
    UserAccount "1" <-- "0..*" PMDecision : pmAccountId
    PMDecision "1" <-- "0..1" DecisionAvailabilityEvidence : decisionId
    PMDecision "1" <-- "0..1" ProjectAllocation : decisionId
    Project "1" <-- "0..*" ProjectAllocation
    Employee "1" <-- "0..*" ProjectAllocation
    Skill "1" <-- "0..*" ProjectAllocation
    UserAccount "1" <-- "0..*" ProjectAllocation : appliedByAccountId
    PMDecision "1" <-- "0..*" ApplicationResult : decisionId
    UserAccount "1" <-- "0..*" ApplicationResult : actorAccountId
    ProjectAllocation "0..1" <-- "0..1" ApplicationResult : allocationId
```

## Ghi chú đối chiếu

- Không có entity lưu Simulation hay Recommendation. What-if chỉ đọc; `pm_decisions.simulationId` là định danh của lượt mô phỏng đã ký (ADR-005).
- `UQ_alloc_decision`: mỗi quyết định có tối đa một Allocation. `UQ_app_result_allocation`: mỗi Allocation có tối đa một kết quả `APPLIED`. Kết quả `FAILED` có `allocationId` null.
- `employee_availability` dùng khóa chính ghép `(employeeId, weekStart)`, có index `(weekStart, employeeId)`.
- Bảng `employees` vẫn còn các cột legacy về giờ trống, giữ làm ảnh đối chiếu sau migration 012. Entity `Employee` không map các cột này nên sơ đồ không vẽ.
- Bảng `migrations` của TypeORM không phải entity nên không có trong sơ đồ.
