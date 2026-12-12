# UML 1 — Use case PM, HR, DEV (hiện trạng 012)

Lập ngày 12/12/2026 (W3, issue #44). Mermaid không có kiểu sơ đồ use case riêng, nên sơ đồ dùng
`flowchart`: hình tròn là tác nhân, hình bo góc là use case. Bảng bên dưới ánh xạ từng use case tới
route và decorator phân quyền trong `backend/src`. Đây là căn cứ đối chiếu với code.

```mermaid
flowchart LR
    PM((PM))
    HR((HR))
    DEV((DEV))
    AI((AI Service))

    subgraph RMS[RMS-AI]
        UC0([Đăng nhập / đăng xuất])
        UC1([Quản lý Project, Sprint, Task])
        UC2([Xem Portfolio])
        UC3([Đánh giá Risk và xem XAI, lịch sử, so sánh])
        UC4([Xem đề xuất nhân sự])
        UC5([Tối ưu phân bổ một tuần])
        UC6([Mô phỏng What-if])
        UC7([Quyết định ACCEPT / REJECT])
        UC8([Apply phân bổ])
        UC9([Giao Task cho DEV])
        UC10([Quản lý Employee, Skill, liên kết kỹ năng])
        UC11([Khai báo quỹ giờ theo tuần])
        UC12([Xem hồ sơ, quỹ giờ, Allocation của mình])
        UC13([Cập nhật trạng thái Task được giao])
    end

    PM --- UC0 & UC1 & UC2 & UC3 & UC4 & UC5 & UC6 & UC7 & UC8 & UC9
    HR --- UC0 & UC10 & UC11
    DEV --- UC0 & UC12 & UC13
    UC3 -. gọi POST /risk/predict .-> AI
    UC6 -. include: proof đề xuất .-> UC4
    UC7 -. include: bằng chứng What-if .-> UC6
    UC8 -. chỉ khi ACCEPT .-> UC7
    UC9 -. cần Allocation đã Apply tuần hiện tại .-> UC8
```

## Ánh xạ use case → route → quyền

Route ghi theo Backend. Frontend gọi qua tiền tố `/api` (proxy bỏ tiền tố).

| Use case | Route | Decorator |
| --- | --- | --- |
| UC0 Đăng nhập / đăng xuất | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me` | `@Public()`, `@Authenticated()` |
| UC1 Quản lý Project, Sprint, Task | `GET/POST /projects`, `GET /projects/:projectId`, `GET/POST /projects/:projectId/sprints`, `GET/POST /sprints/:sprintId/tasks`, `PATCH /sprints/:sprintId/tasks/:taskId` | `@Roles('PM')` |
| UC2 Xem Portfolio | `GET /portfolio/overview` | `@Roles('PM')` |
| UC3 Đánh giá Risk | `POST/GET /projects/:projectId/risk-assessments`, `GET …/risk-assessments/:assessmentId`, `GET …/risk-assessments/comparison` | `@Roles('PM')` |
| UC4 Đề xuất nhân sự | `POST /projects/:projectId/resource-recommendations`; danh mục `GET /skills` | `@Roles('PM')`; `GET /skills` là `@Roles('HR', 'PM')` |
| UC5 Tối ưu phân bổ | `POST /projects/:projectId/resource-optimizations` | `@Roles('PM')` |
| UC6 What-if | `POST /projects/:projectId/simulations` | `@Roles('PM')` |
| UC7 Quyết định | `POST/GET /projects/:projectId/decisions` | `@Roles('PM')` |
| UC8 Apply | `POST/GET /projects/:projectId/decisions/:decisionId/apply`, `GET /projects/:projectId/allocation-results` | `@Roles('PM')` |
| UC9 Giao Task | `GET /sprints/:sprintId/tasks/:taskId/assignment-candidates`, `PUT /sprints/:sprintId/tasks/:taskId/assignment` | `@Roles('PM')` |
| UC10 Employee, Skill | `GET/POST /employees`, `GET /employees/:employeeId`, `GET/POST /employees/:employeeId/skills`, `GET/POST /skills`, `GET /skills/:skillId` | `@Roles('HR')` |
| UC11 Quỹ giờ theo tuần | `GET /employees/availability`, `GET /employees/availability/summary`, `PATCH /employees/:employeeId/availability` | `@Roles('HR')` |
| UC12 Dữ liệu của DEV | `GET /auth/me/employee`, `GET /auth/me/allocations` | `@Roles('DEV')` |
| UC13 Cập nhật Task | `GET /auth/me/tasks`, `PATCH /auth/me/tasks/:taskId/status` | `@Roles('DEV')` |
| (hệ thống) Health | `GET /health` | `@Public()` |

Tổng cộng 42 route trong 12 controller, đếm bằng lệnh quét decorator ngày 12/12/2026: `@Roles('PM')` 23,
`@Roles('HR')` 10, `@Roles('DEV')` 4, `@Roles('HR', 'PM')` 1 (`GET /skills`), `@Public()` 2
(`POST /auth/login`, `GET /health`), `@Authenticated()` 2 (`POST /auth/logout`, `GET /auth/me`).
