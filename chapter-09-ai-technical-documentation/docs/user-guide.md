# Hướng dẫn người dùng RMS-AI

- Dành cho: người dùng PM, HR, DEV và giám khảo xem demo.
- Ngày viết: 2026-12-13, đối chiếu với mã tại `main` (`e3a807d`).
- Cách kiểm: tên màn hình, nút và quyền được **đọc từ mã nguồn**, kèm vị trí `file:dòng`.
  Tài liệu này chưa được kiểm bằng cách thao tác lại trên giao diện trong lần viết này.
- Cách cài và chạy hệ thống: [hướng dẫn developer](developer-guide.md).

## 1. RMS-AI dùng để làm gì

RMS-AI giúp PM nhận biết sớm Task có nguy cơ trễ hạn và thử phương án bổ sung nguồn
lực trước khi quyết định. Luồng chính:

```text
Đánh giá rủi ro → Đề xuất nhân sự → Mô phỏng What-if → Quyết định ACCEPT/REJECT → Áp dụng phân bổ
```

- **Mô phỏng chỉ tính kết quả giả định**, không thay đổi dữ liệu.
- **Chấp nhận (ACCEPT) và Áp dụng phân bổ là hai bước riêng.** Chỉ khi PM bấm Áp dụng
  phân bổ thì giờ mới được ghi vào quỹ giờ của tuần.
- Điểm rủi ro do mô hình `synthetic-logreg-v1` tính, huấn luyện trên **dữ liệu tổng
  hợp** (mức PROPOSED DEMO). Không dùng điểm này như dự báo thật.

## 2. Đăng nhập

Mở địa chỉ của ứng dụng (khi chạy bằng Docker là `http://localhost:8080`), nhập email và
mật khẩu ở màn **Đăng nhập** (`frontend/src/auth/LoginView.tsx:96`). Sau khi đăng nhập,
hệ thống mở không gian làm việc theo vai trò của tài khoản. Vai trò do hệ thống gán, người
dùng không tự chọn.

Tài khoản của dữ liệu showcase:

| Email | Vai trò | Ghi chú |
| --- | --- | --- |
| `pm@showcase.rms-ai.invalid` | PM | PM chính của các dự án demo |
| `pm-other@showcase.rms-ai.invalid` | PM | PM thứ hai, dùng để kiểm PM chỉ thấy dự án của mình |
| `hr@showcase.rms-ai.invalid` | HR | |
| `dev@showcase.rms-ai.invalid` | DEV | Gắn với một nhân sự (Employee) |

Mật khẩu **không ghi trong tài liệu**. Người cài đặt đặt mật khẩu trong các biến
`SHOWCASE_PM_PASSWORD`, `SHOWCASE_OTHER_PM_PASSWORD`, `SHOWCASE_HR_PASSWORD`,
`SHOWCASE_DEV_PASSWORD` của file cấu hình (xem [hướng dẫn developer, mục 3.3](developer-guide.md#33-file-cấu-hình-backend)).

Lỗi thường gặp khi đăng nhập:

| Thông báo | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| "Bạn đã thử đăng nhập nhiều lần. Hãy đợi rồi thử lại." | Quá 5 lần đăng nhập với cùng email, hoặc quá 30 lần từ cùng một nguồn, trong 15 phút. **Tính cả lần đăng nhập đúng** (`backend/src/auth/login-rate-limiter.ts:24`, thông báo ở `backend/src/auth/auth.controller.ts:46`) | Đợi hết thời gian khóa (tối đa 15 phút) rồi thử lại |
| "Phiên đăng nhập không hợp lệ." | Phiên đã hết hạn hoặc tài khoản bị vô hiệu hóa (`backend/src/auth/auth-policy.ts:31`) | Đăng nhập lại |
| "Bạn không có quyền thực hiện thao tác này." | Thao tác không thuộc vai trò của tài khoản (`auth-policy.ts:37`) | Dùng đúng tài khoản |
| "Dịch vụ xác thực chưa khả dụng." | Backend chưa kết nối được database (`auth-policy.ts:43`) | Báo người vận hành |

## 3. PM: quản lý dự án và quyết định nguồn lực

### 3.1. Màn chính

Thanh bên có hai mục (`frontend/src/App.tsx:50-51`):

- **Tổng quan:** danh mục dự án của PM, tiến độ Task và nhãn độ mới của rủi ro
  (ví dụ **Cần đánh giá lại** khi dữ liệu Task đã đổi sau lần đánh giá trước).
- **Dự án:** danh sách dự án và nút **Tạo dự án** (`frontend/src/projects/ProjectsView.tsx:265`).

Mở một dự án để vào không gian dự án với sáu tab (`frontend/src/projects/projectNavigation.ts:2-7`):

| Tab | Dùng để |
| --- | --- |
| Tổng quan dự án | Xem tóm tắt dự án |
| Sprint & Task | Tạo Sprint, Task; đặt hạn, số giờ; giao Task cho nhân sự |
| Rủi ro AI | Chạy **Đánh giá rủi ro**, xem kết quả, yếu tố giải thích (XAI), lịch sử và so sánh hai lượt |
| Nguồn lực | Xem đề xuất nhân sự và phương án tối ưu theo tuần |
| What-if và quyết định | Chọn phương án → Chạy mô phỏng → Quyết định (ACCEPT/REJECT) → Áp dụng phân bổ (`ProjectWhatIfSimulation.tsx:29`) |
| Lịch sử | Lịch sử quyết định và kết quả áp dụng |

PM chỉ thấy và thao tác trên dự án do mình sở hữu. Dự án của PM khác không hiện ra.

### 3.2. Thao tác chính: từ rủi ro tới áp dụng phân bổ

1. **Chuẩn bị dữ liệu:** trong tab Sprint & Task, tạo Sprint và Task, đặt hạn và trạng thái.
2. **Đánh giá rủi ro:** tab Rủi ro AI → **Đánh giá rủi ro**. Kết quả có thể là có điểm,
   hoặc không chấm được (ví dụ Task mở thiếu hạn, hay không có Task mở đến hạn trong 7
   ngày tới). Trường hợp không chấm được thì không có xác suất.
3. **Xem đề xuất:** tab Nguồn lực, chọn tuần. Ứng viên được xếp theo số giờ có thể hỗ trợ.
4. **Mô phỏng:** tab What-if và quyết định, chọn phương án và chạy mô phỏng. Kết quả gồm
   giờ hỗ trợ giả định, giờ cần còn thiếu và giờ trống còn lại. Không có dữ liệu nào thay đổi.
5. **Quyết định:** chọn **Chấp nhận (ACCEPT)** hoặc **Từ chối (REJECT)**
   (`ProjectDecisionHistory.tsx:136-137`). ACCEPT chưa làm thay đổi quỹ giờ.
6. **Áp dụng phân bổ:** với quyết định ACCEPT, bấm **Áp dụng phân bổ** để ghi giờ vào quỹ
   giờ của tuần (`ProjectAllocationControls.tsx:81`). Bấm lại không tạo bản ghi thứ hai.
7. **Giao Task:** sau khi áp dụng, giao Task cho nhân sự trong tab Sprint & Task.

### 3.3. Lỗi thường gặp

| Thông báo | Ý nghĩa | Cách xử lý |
| --- | --- | --- |
| "Chưa có dữ liệu giờ trống cho tuần đã chọn." | HR chưa khai báo giờ trống tuần đó (`project-simulation.service.ts:57`) | Nhờ HR khai báo, hoặc chọn tuần khác |
| "Số giờ hỗ trợ vượt giờ trống hiện có." | Phương án vượt quỹ giờ (`project-simulation.service.ts:69`) | Giảm số giờ hỗ trợ |
| "Dữ liệu đã thay đổi. Hãy mô phỏng và chấp nhận lượt mới." | Giờ trống, nhân sự hoặc kỹ năng đã đổi sau khi mô phỏng, hoặc tuần đã qua (`project-allocations.service.ts:24`) | Mô phỏng lại và quyết định lượt mới |
| "Giờ còn lại không đủ." | Quỹ giờ đã bị dùng bớt (`project-allocations.service.ts:26`) | Mô phỏng lại |
| "Hãy mô phỏng và chấp nhận một lượt mới." | Quyết định cũ, tạo trước khi có bằng chứng giờ trống (`project-allocations.service.ts:23`) | Tạo lượt mới |
| "Chưa xác nhận được kết quả. Hãy đối chiếu lại." | Mất kết nối đúng lúc ghi; chưa biết đã ghi hay chưa (`project-allocations.service.ts:38`) | Mở lại Lịch sử để đối chiếu, **không** bấm lại ngay |
| "Chưa ghi phân bổ. Có thể thử lại." | Lỗi tạm thời, chắc chắn chưa ghi (`project-allocations.service.ts:38`) | Bấm lại |

## 4. HR: quản lý nhân sự và quỹ giờ

### 4.1. Màn chính

Thanh bên có ba mục (`frontend/src/App.tsx:55-57`):

- **Tổng quan:** tổng hợp nguồn lực bốn tuần (`frontend/src/employees/ResourcePlanningSummary.tsx:48`).
- **Nhân sự:** danh sách nhân sự, gắn kỹ năng và **Ma trận 4 tuần** giờ trống
  (`frontend/src/employees/EmployeesView.tsx:205`, `:360`).
- **Kỹ năng:** danh mục kỹ năng.

### 4.2. Thao tác chính

1. **Thêm nhân sự**, **Thêm kỹ năng** và **Gắn kỹ năng** cho nhân sự (`frontend/src/hr-workspace/HrMaintenanceForms.tsx:54`, `:211`).
2. Khai báo giờ trống theo tuần cho bốn tuần kế hoạch: tuần hiện tại (W0) đến W+3. Tuần
   tính từ thứ Hai theo giờ Việt Nam.
3. Chuyển qua lại giữa các tuần và tải lại trang để đối chiếu số đã lưu.

Phân biệt ba trạng thái quỹ giờ: **thiếu khai báo**, **khai báo 0 giờ** và **vượt mức**
(giờ đã áp dụng lớn hơn giờ trống). Thiếu khai báo không có nghĩa là 0 giờ.

### 4.3. Lỗi thường gặp

| Tình huống | Cách xử lý |
| --- | --- |
| Hai người cùng sửa một tuần, lưu sau bị từ chối vì xung đột | Tải lại dữ liệu, xem số mới nhất, nhập lại rồi lưu |
| Tuần hiện nhãn **Chỉ đọc** (`EmployeesView.tsx:379`) | Tuần ngoài phạm vi W0…W+3 chỉ được xem, không sửa (`backend/src/employees/employees.service.ts:81`) |
| "Không tải được tổng hợp bốn tuần." (`ResourcePlanningSummary.tsx:39`) | Bấm thử lại; nếu vẫn lỗi, báo người vận hành |

## 5. DEV: công việc của tôi

### 5.1. Màn chính

Thanh bên có bốn mục (`frontend/src/App.tsx:61-64`): **Tổng quan**, **Công việc**,
**Phân bổ của tôi**, **Kỹ năng**. DEV chỉ thấy dữ liệu của chính mình.

### 5.2. Thao tác chính

- **Công việc:** xem Task được giao và đổi trạng thái. Đây là thao tác ghi **duy nhất** của
  DEV (`backend/src/tasks/dev-tasks.controller.ts:43-58`).
- **Phân bổ của tôi:** xem giờ đã được áp dụng cho mình theo tuần.
- **Kỹ năng:** xem kỹ năng đã được HR gắn (chỉ đọc).

Các bước chuyển trạng thái hợp lệ (`backend/src/tasks/task-workflow.ts:6-11`):

| Từ | Có thể chuyển sang |
| --- | --- |
| TODO | IN_PROGRESS, BLOCKED |
| IN_PROGRESS | TODO, BLOCKED, DONE |
| BLOCKED | TODO, IN_PROGRESS |
| DONE | Không chuyển được nữa |

### 5.3. Lỗi thường gặp

| Thông báo hoặc tình huống | Cách xử lý |
| --- | --- |
| "Không thể chuyển sang trạng thái đã chọn." (`dev-tasks.controller.ts:52`) | Chọn bước chuyển hợp lệ theo bảng trên |
| Task vừa được PM sửa hoặc giao lại, thao tác bị từ chối | Tải lại danh sách rồi thao tác lại |
| Danh sách Công việc rỗng | Chưa có Task nào được giao cho bạn |

## 6. Giới hạn của sản phẩm

- Điểm rủi ro là PROPOSED DEMO trên dữ liệu tổng hợp; dự báo bàn giao toàn dự án chưa có.
- Chưa có lưu nháp, hủy hay hết hạn cho quyết định (TBD-09 vẫn giữ lại).
- DEV không tự nhận Task, không sửa kỹ năng, không chạy mô phỏng.
- Chưa kiểm thử bằng screen reader (issue #63).

Quyết định về các mục còn TBD: [sổ quyết định Chapter 4](../../chapter-04-ai-for-product-design/docs/human-review-decision-register.md).
