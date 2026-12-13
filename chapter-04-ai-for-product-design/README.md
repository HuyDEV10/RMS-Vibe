# Chapter 4 — AI trong Thiết kế Sản phẩm

**Nhóm thực hiện:** Nguyễn Đăng Đức Huy — MSSV 24IT104 · Nguyễn Văn Khang — MSSV 23IT121. GitHub: [HuyDEV10](https://github.com/HuyDEV10), [khgngx](https://github.com/khgngx). Xem [thông tin nhóm](../CONTRIBUTORS.md).

## Cải tổ UI/UX Frontend trên nền 012 (2026-12-06 — Chờ review)

- **Mục tiêu**: Nâng cấp giao diện `frontend/` lên chuẩn Enterprise SaaS, khắc phục các lỗi bố cục desktop (`1366×768`) và mobile (`390×844`), biểu đồ XAI/Risk history, drawer chỉnh sửa và sự nhất quán giữa các vai trò trên baseline Milestone `012` (`e7a623051e105c58b0ce1ebcca58428c332d11b2`).
- **Vai trò AI & Quyết định giữ nguyên**: AI hỗ trợ audit thực trạng UI qua trình duyệt thật, thiết kế hệ thống token CSS (`frontend/src/styles/`) và primitives (`frontend/src/components/ui/`), refactor toàn bộ màn hình Auth, PM, HR, DEV. Giữ nguyên phân tách **CONFIRMED** (API/dữ liệu thực), **PROPOSED UI** (thiết kế trình bày giao diện), **PROPOSED DEMO** (phạm vi `synthetic-logreg-v1` ở Risk AI) và **TBD** (quy tắc chưa chốt); không thay đổi `backend/`, `ai-service/`, DB schema hay Auth/RBAC.
- **Bằng chứng kiểm tra thực tế**: `frontend` `npm run build` PASS, `oxlint` `0` cảnh báo/lỗi, `npm test` đạt `73/73` (thêm 2 ca cho `portfolioOverviewData.ts`); `backend` `223/223` unit + `55/55` E2E + lint sạch; `ai-service` `15/15` unittest đạt; đã kiểm Browser E2E luồng thật qua NestJS/MariaDB/FastAPI cho cả Login, PM, HR, DEV và đối chiếu ảnh Before/After tại `.local/ui-overhaul/`.
- **Phần còn chờ review**: Cần người phụ trách / Technical Lead review nghiệm thu bản giao diện sau cải tổ và đối chiếu [Báo cáo chi tiết UI/UX Overhaul](../chapter-09-ai-technical-documentation/docs/ui-ux-overhaul-report.md).

## Milestone 008 — Giao diện quản trị nguồn lực

Người phụ trách đã review và yêu cầu Revision V3. SVG tham chiếu dẫn bố cục Sprint & Task gồm sidebar hai cấp, bốn chỉ số của Sprint, thanh tiến độ và bảng công việc. Codex dùng các trường API có thật khi áp dụng bố cục cho các màn hình còn lại. [Revision V3](../specs/008-professional-ui-ux/visual-revision-v3.md).

Technical Lead yêu cầu V4 tập trung vào vùng nhìn 1366×768. Codex tinh chỉnh hai màn Tổng quan, mẫu số của thanh đáp ứng và thứ tự hiển thị sau ACCEPT. Chờ duyệt ảnh V4. [Đối chiếu V4](../specs/008-professional-ui-ux/visual-refinement-v4.md).

Người phụ trách chốt hướng Enterprise Professional và Minimal SaaS. Codex dùng concept thị giác để triển khai shell chung, màn đăng nhập, danh sách dự án, Project Workspace sáu tab và màn HR/DEV. Bố cục **PROPOSED UI** dùng dữ liệu từ hợp đồng đã **CONFIRMED**. Risk giữ **PROPOSED DEMO** và phạm vi Task. Ngưỡng phân loại và dự báo bàn giao Project tiếp tục là **TBD**. [Đặc tả và truy vết](../specs/008-professional-ui-ux/spec.md) · [Kiểm chứng giao diện](../specs/008-professional-ui-ux/verification.md).

## Điều hướng MVP 007

PM mặc định mở Dự án thật. Bản minh họa có lối vào riêng và ghi rõ lựa chọn chỉ hiển thị trong phiên. Chrome kiểm đường Project, back/forward, reload và đối chiếu prototype bằng network/SQL. Giữ lịch sử wireframe và quyết định Human Design Review ở các mục phía dưới. [Kiểm chứng 007](../chapter-08-ai-software-testing/README.md#milestone-007--kiểm-chứng-gate-3).

## 1. Mục tiêu theo đề cương

Sử dụng AI để hỗ trợ xây dựng luồng người dùng, UI độ trung thực thấp, các trạng
thái giao diện và vòng lặp rà soát thiết kế có truy vết yêu cầu.

## 2. RMS-AI áp dụng chương này như thế nào

RMS-AI mô hình hóa trải nghiệm PM theo chuỗi Đánh giá rủi ro → Đề xuất nhân sự →
Mô phỏng giả định → Quyết định của PM. UI hiện tại là bản mẫu phục vụ rà soát,
không phải bằng chứng của công cụ dự báo AI, ghép nối nhân sự hay mô phỏng thật.

## 3. Tài liệu hiện có

- [Thiết kế không gian làm việc cho 3 vai trò RMS-AI](docs/three-role-workspace-ui-design.md)
- [Thiết kế UI mô phỏng giả định và quyết định của PM](docs/what-if-simulation-ui-design.md)
- [Thiết kế UI tổng quan vận hành](docs/operations-overview-ui-design.md)
- [Hồ sơ Human Design Review](docs/human-design-review.md)
- [Sổ quyết định Human Review](docs/human-review-decision-register.md)
- [Ma trận truy vết Human Review](docs/human-review-traceability.md)
- [Thiết kế UI đánh giá rủi ro dự án](../chapter-03-ai-for-requirements-product-analysis/docs/pm-risk-ui-design.md)
- [Thiết kế UI đề xuất nhân sự](../chapter-03-ai-for-requirements-product-analysis/docs/resource-recommendation-ui-design.md)
- [Prompt thiết kế mô phỏng giả định](prompts/generate-simulation-ui.prompt.md)
- [Prompt P4.2: rà lại sổ 12 TBD (W4, 2026-12-12)](prompts/p4-2-review-tbd-register.prompt.md)
- [Hướng dẫn Chapter 4](GUIDELINE.md)
- [Bản mẫu Frontend](../frontend/README.md)

Hai tài liệu UI đầu tiên đã được tạo trước khi cấu trúc theo dõi theo chapter
được bổ sung và được giữ nguyên tại vị trí hiện có.

## 4. Tiến độ

- [x] Mô tả luồng và wireframe cho các bước chính của PM.
- [x] Ghi nhận các trạng thái rỗng, không hợp lệ, đang tải và thiếu dữ liệu quan trọng.
- [x] Truy vết các quyết định UI về PRD, User Stories và Acceptance Criteria.
- [x] Xây dựng bản mẫu Frontend theo phạm vi thiết kế hiện tại.
- [x] Bổ sung thiết kế và bản mẫu không gian làm việc PM, HR, DEV ở mức trình bày; xác
  thực và phân quyền kỹ thuật vẫn là TBD.
- [x] Hoàn tất rà soát của con người: 20 `GIAO DIỆN ĐỀ XUẤT` được Approved và
  12 câu hỏi `TBD` được chủ động giữ lại với lý do/phạm vi đã ghi.

Trạng thái Chapter 4: **Ready with retained TBDs**. Close-out này xác nhận sản
phẩm thiết kế và bằng chứng review, không xác nhận AI/ML, API, database,
Auth/RBAC, matching, simulation hoặc allocation production đã hoàn thành.

Cập nhật 2026-12-13: sau milestone 001–012, Khang chốt lại 12 TBD (6 đã chốt trong
phạm vi, 4 chốt một phần, 2 giữ lại) ở
[mục 11 của sổ quyết định](docs/human-review-decision-register.md#11-re-review-12-tbd-sau-milestone-001012-2026-12-13).
Trạng thái chung của Chapter 4 trong `COURSE_PROGRESS.md` do Technical Lead chốt.

### Bảng đối chiếu 12 TBD sau các milestone 001–012 (2026-12-12)

> **KHANG ĐÃ CHẤP NHẬN CẢ 12 TRẠNG THÁI (2026-12-13).** Quyết định được ghi ở
> [mục 11 của sổ quyết định](docs/human-review-decision-register.md#11-re-review-12-tbd-sau-milestone-001012-2026-12-13).
> Mục 3 của sổ vẫn ghi `Keep as TBD` cho `C4-HDR-021` đến `C4-HDR-032`; đó là trạng
> thái lúc close-out Chapter 4 và được giữ để giữ lịch sử.
> Cột "Đối chiếu" chỉ trỏ tới quyết định mà người phụ trách đã duyệt ở các milestone sau
> trong [User Stories](../chapter-03-ai-for-requirements-product-analysis/docs/user-stories.md).
> AI không tự chốt quy tắc nào. Căn cứ là tài liệu, đã đối chiếu với mã nguồn ở
> [bảng bằng chứng mã](#bằng-chứng-mã-cho-12-tbd-2026-12-13) bên dưới; chưa kiểm bằng lần chạy.

| TBD | Review ID | Nội dung | Đối chiếu sau Chapter 4 | Trạng thái đề xuất |
| --- | --- | --- | --- | --- |
| TBD-01 | C4-HDR-021 | Dữ liệu tối thiểu/hợp lệ | Phạm vi What-if 001 dùng Project, Employee, Skill, tuần, giờ cần và giờ trống theo tuần; Backend đọc lại giờ trống. Dữ liệu ngoài phạm vi đó chưa chốt. | **Chốt một phần** (001) |
| TBD-02 | C4-HDR-022 | Điểm, mức và độ mới của risk | Độ mới và các trạng thái phù hợp theo D011-03 (011); điểm là PROPOSED DEMO (004, dữ liệu tổng hợp); D011-05 ghi không có risk tier, nên ngưỡng phân loại vẫn chưa chốt. | **Chốt một phần** (004, 011) |
| TBD-03 | C4-HDR-023 | Tiêu chí và trọng số matching | Phạm vi 001 giữ bộ lọc và thứ hạng của demo; phân biệt rỗng, thiếu dữ liệu và lỗi. Tiêu chí, ngưỡng và trọng số thật chưa chốt. | **Chốt một phần** (001) |
| TBD-04 | C4-HDR-024 | Cấu trúc/ràng buộc phương án | Một phương án gồm một nhân sự, một dự án, một tuần, một lượng giờ giả định; chặn giờ không hợp lệ hoặc vượt giờ trống; cho phép bù một phần. | **Đã chốt trong phạm vi** (001) |
| TBD-05 | C4-HDR-025 | Impact metrics và baseline | Ba chỉ báo theo tuần: giờ hỗ trợ giả định, giờ cần còn thiếu, giờ trống giả định còn lại. Mốc so sánh là giờ cần đã xác nhận và giờ trống đọc lại. | **Đã chốt trong phạm vi** (001) |
| TBD-06 | C4-HDR-026 | Điều kiện/thời điểm áp dụng sau Accept | D1–D4 của 006 chốt điều kiện áp dụng, quỹ giờ, quyền và lịch sử. | **Đã chốt trong phạm vi** (006) |
| TBD-07 | C4-HDR-027 | Retry, recovery, xử lý lỗi | 001 chốt phân biệt thiếu dữ liệu, không hợp lệ, lỗi hệ thống và giữ đầu vào khi lỗi; D2–D3 của 006 chốt retry và đối chiếu cho Apply. | **Đã chốt trong phạm vi** (001, 006) |
| TBD-08 | C4-HDR-028 | Stale data và duplicate decision | 001: kết quả gắn snapshot, kết quả cũ chỉ thuộc phương án cũ. 006 D3: tối đa một phân bổ thành công cho mỗi ACCEPT (UNIQUE theo `decisionId`), retry trả đúng bản ghi cũ. | **Đã chốt trong phạm vi** (001, 006) |
| TBD-09 | C4-HDR-029 | Vòng đời lưu/hủy/hết hạn | Bảng TBD của User Stories ghi "Không tự thêm hủy, lưu nháp hoặc hết hạn". 006 D3 chỉ cấm sửa, hủy, hoàn tác phân bổ đã commit. Vòng đời của quyết định chưa chốt. | **Giữ lại** — chưa có quyết định được duyệt |
| TBD-10 | C4-HDR-030 | Mô hình AI/ML và dữ liệu | Review 004: huấn luyện trên dữ liệu thật NO-GO; hướng dữ liệu tổng hợp cho MVP là GO WITH CONDITIONS, ở mức PROPOSED DEMO. Dữ liệu thật hoặc kết hợp chưa quyết định. | **Giữ lại** — dữ liệu thật NO-GO |
| TBD-11 | C4-HDR-031 | Identity, Auth, RBAC, liên kết Employee | D1–D3 của 002 chốt nguồn tài khoản, role, quyền Project và liên kết DEV ↔ Employee. Chi tiết ngoài các quyết định đó chưa chốt. | **Chốt một phần** (002) |
| TBD-12 | C4-HDR-032 | Write actions của DEV | User Stories ghi RESOLVED trong 010: DEV chỉ cập nhật `status` của Task đang được giao. Các quyền ghi khác ngoài phạm vi. | **Đã chốt trong phạm vi** (010) |

Tổng hợp đề xuất: 6 mục đã chốt trong phạm vi, 4 mục chốt một phần, 2 mục giữ lại
(TBD-09, TBD-10) kèm lý do. Cả 12 mục đều có trạng thái. Ngày 2026-12-13, Khang chấp
nhận cả 12 dòng; quyết định ghi ở sổ quyết định, không ghi ở bảng này.

Cập nhật 2026-12-13 (issue #64): Huy chốt TBD-09 là giữ nguyên hành vi hiện có, không
thêm nháp, hủy, hết hạn hay hoàn tác phân bổ. Lý do và các phương án đã xét nằm ở
[file quyết định TBD-09](docs/tbd-09-decision-lifecycle.md). Sau cập nhật này chỉ còn
TBD-10 được giữ lại.

#### Bằng chứng mã cho 12 TBD (2026-12-13)

AI đọc mã tại commit `e3a807d` để xem trạng thái đề xuất ở bảng trên có khớp với
hành vi đã cài đặt không. Đây là bằng chứng **từ mã nguồn**: chưa chạy lại test hay
ứng dụng cho bảng này. Với hai mục giữ lại, mã không có chức năng tương ứng. Việc
thiếu chức năng chỉ cho thấy chưa cài đặt, không phải là một quyết định đã duyệt.

| TBD | Vị trí trong mã | Mã cho thấy | Khớp trạng thái đề xuất |
| --- | --- | --- | --- |
| TBD-01 | `backend/src/projects/project-simulation.service.ts:46-58` | Mô phỏng từ chối khi ứng viên không còn kỹ năng (`INVALID_SCENARIO`) hoặc chưa có giờ trống của tuần (`MISSING_AVAILABILITY`, 422). Không có kiểm tra dữ liệu nào ngoài phạm vi 001. | Có |
| TBD-02 | `backend/src/projects/risk-freshness.ts:18-35`, `ai-service/risk.py:11` | Độ mới có các trạng thái `never_assessed`, `current`, `needs_reassessment`, `unknown`. Mô hình là `synthetic-logreg-v1`. Không tìm thấy `tier`, `level` hay `threshold` trong `ai-service/risk.py` và `risk-snapshot.ts`. | Có |
| TBD-03 | `backend/src/projects/project-resource-recommendation.service.ts:84-98` | Ứng viên xếp theo giờ hỗ trợ giảm dần, rồi theo tên và `employeeId`; không có trọng số. Kết quả phân biệt `candidates_available`, `unavailable`, `no_suitable_candidate`. | Có |
| TBD-04 | `backend/src/projects/project-simulation.service.ts:64-71`, `backend/src/projects/project-hours.ts:6-10` | Chặn giờ hỗ trợ vượt giờ trống. Cho phép bù một phần: giờ còn thiếu = giờ cần − giờ hỗ trợ, nhỏ nhất là 0. | Có |
| TBD-05 | `backend/src/projects/project-hours.ts:11-20` | Trả đúng ba chỉ báo `hypotheticalSupportHours`, `remainingRequiredHours`, `remainingAvailableHours`. | Có |
| TBD-06 | `backend/src/projects/allocations/project-allocations.service.ts:164-176`, `:192-216` | Chỉ PM sở hữu dự án được Apply. Chỉ áp dụng `ACCEPT`; từ chối quyết định cũ không có bằng chứng giờ trống, tuần đã qua, nhân sự hoặc kỹ năng không còn, thiếu hoặc không đủ giờ trống, giờ trống đã đổi. | Có |
| TBD-07 | `backend/src/projects/allocations/project-allocations.service.ts:34-40`, `:114-128`; `project-allocations.controller.ts:27` | Lỗi hạ tầng trả 503 `APPLICATION_RETRYABLE` hoặc `APPLICATION_UNCONFIRMED`. Có `GET decisions/:decisionId/apply` để đối chiếu kết quả. | Có |
| TBD-08 | `backend/src/projects/allocations/project-allocation.entity.ts:9`; `project-allocations.service.ts:68-72`, `:102-107` | Chỉ mục duy nhất `UQ_alloc_decision` theo `decisionId`. Gọi lại trả bản ghi cũ với `created: false`; trùng khóa (errno 1062) được đối chiếu lại. | Có |
| TBD-09 | `backend/src/projects/decisions/project-decisions.controller.ts:13`, `:26`; `pm-decision.entity.ts:7` | Chỉ có tạo và đọc quyết định; lựa chọn chỉ gồm `ACCEPT`/`REJECT`. Không có cột trạng thái, hủy hay hết hạn. | Có — giữ lại vì chưa có quyết định |
| TBD-10 | `ai-service/risk.py:11`, `ai-service/synthetic.py` | Mô hình huấn luyện trên dữ liệu tổng hợp; không có đường nạp dữ liệu thật. | Có |
| TBD-11 | `backend/src/auth/user-account.entity.ts:3`, `:21` | Ba role `PM`, `HR`, `DEV`; tài khoản có `employeeId` có thể rỗng để liên kết DEV ↔ Employee. | Có |
| TBD-12 | `backend/src/tasks/dev-tasks.controller.ts:43-58`, `backend/src/tasks/task-writer.service.ts:70` | Endpoint ghi duy nhất của `DEV` là `PATCH tasks/:taskId/status`, và chỉ cho Task được giao cho chính mình. Hai endpoint `DEV` khác ở `auth.controller.ts:57-68` chỉ đọc. | Có |

Kết luận: không có dòng nào trong bảng đề xuất mâu thuẫn với mã. Bảng này không thay
cho quyết định của Khang ở sổ quyết định.

## 5. Bằng chứng quy trình có AI hỗ trợ

Prompt thiết kế có thể tái sử dụng, tài liệu thiết kế, vòng thiết kế lại để hiệu
chỉnh Frontend, lịch sử Git và ba hồ sơ Human Review là bằng chứng hiện có.
Final human approval cho năm lựa chọn cuối được ghi ngày 2026-11-03 dựa trên
báo cáo kỹ thuật. Screen-reader test chưa chạy và không được ghi PASS.

## 6. Việc tiếp theo

Chapter 5. Các TBD được giữ lại chỉ mở lại khi có căn cứ ở giai đoạn phù hợp;
không dùng close-out Chapter 4 để suy ra quy tắc nghiệp vụ hoặc chức năng
production.
