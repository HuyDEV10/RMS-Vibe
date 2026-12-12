# Hồ sơ review mã nguồn có AI hỗ trợ — Chapter 7

**Gói việc:** W4 (issue #45) · **Ngày review:** 2026-12-12 · **Người phụ trách:** Nguyễn Văn Khang (`khgngx`) · **Người review PR:** Nguyễn Đăng Đức Huy (`HuyDEV10`)

> **Trạng thái:** KHANG ĐÃ DUYỆT 15 QUYẾT ĐỊNH (12/12/2026), CHỜ HUY REVIEW. Cột "Đề xuất của AI" là nội dung AI đưa ra. Cột "Quyết định của người" ghi quyết định Khang xác nhận sau khi xem bảng đề xuất; F-11 vẫn là "chưa kết luận" vì chưa có test.

## 1. Phạm vi và cách làm

- **Công cụ:** Claude Code (Sonnet 5.5), đọc mã tĩnh. Không chạy ứng dụng, không chạy e2e, không sửa mã nguồn.
- **Feature freeze:** theo [kế hoạch hoàn thiện](../../docs/completion-plan.md) mục 1, hồ sơ này chỉ ghi phát hiện. Không refactor, không đổi schema, API hay mô hình AI.
- **Ba module đã đọc** (đọc đủ từng file nêu tên, không đọc toàn bộ module):

| Module | File đã đọc đủ |
| --- | --- |
| `backend/src/auth` | `authentication.guard.ts`, `authorization.guard.ts`, `auth-origin.guard.ts`, `login-rate-limiter.ts`, `auth-session.service.ts`, `password.ts`, `auth.controller.ts` |
| `backend/src/projects/allocations` (theo gợi ý của issue là `backend/src/allocation`; thư mục đó không tồn tại, mã Apply nằm ở đây) | `project-allocations.service.ts`, `project-allocations.controller.ts`, `project-allocation.entity.ts` |
| `frontend/src/projects` | `allocationRequest.ts`, `ProjectAllocationControls.tsx`, một phần `ProjectDecisionHistory.tsx` và `ProjectResourceOptimization.tsx` quanh chỗ gắn component, `layout/exactHours.ts` |

- **Phần nền kế thừa:** mã thuộc milestone 001–012 do tài khoản khác viết trước 10/12/2026. Review này là của nhóm hiện tại, không đồng nghĩa nhóm hiện tại viết ra mã đó.

## 2. Mức độ

| Mức | Nghĩa |
| --- | --- |
| P0 | Sai bảo mật, mất hoặc hỏng dữ liệu, hoặc làm hỏng luồng demo. Phải mở issue hotfix. |
| P1 | Khó vận hành hoặc dễ gây sự cố, nhưng chưa thấy hỏng trong điều kiện bình thường. |
| P2 | Bảo trì, dễ đọc, nhất quán, giới hạn thiết kế đã biết. |

**Kết quả: 0 P0, 2 P1, 13 P2 (tổng 15).** Không có P0 nên không mở issue hotfix.

## 3. Phát hiện

Vị trí là `file:dòng` trên `main` tại commit `8274d80` (đã đối chiếu bằng `cat -n`). Chữ **Đã xác minh** nghĩa là đọc thẳng từ mã. Chữ **Giả thuyết** nghĩa là suy luận hợp lý nhưng chưa tái hiện bằng test.

### P1

| # | Vị trí | Phát hiện | Đề xuất của AI | Quyết định của người |
| --- | --- | --- | --- | --- |
| F-01 | [auth-session.service.ts:60-62](../../backend/src/auth/auth-session.service.ts#L60-L62), [:69-73](../../backend/src/auth/auth-session.service.ts#L69-L73) | Mọi lỗi không lường trước khi đăng nhập và đăng xuất bị đổi thành `authUnavailable()` mà không ghi log. File không import `Logger`. Khi MySQL sập hay khi có bug, người trực không phân biệt được. **Đã xác minh.** | Ghi log lỗi gốc (không kèm email, mật khẩu hay token) ở mức `error` trước khi đổi sang `authUnavailable()`. Sửa sau freeze nếu Huy đồng ý, vì không đổi hành vi API. | Sửa sau freeze (hotfix): chỉ thêm log lỗi gốc, không đổi mã trả về. Theo dõi ở issue #62 |
| F-02 | [project-allocations.service.ts:98-108](../../backend/src/projects/allocations/project-allocations.service.ts#L98-L108), [:99](../../backend/src/projects/allocations/project-allocations.service.ts#L99), [:110](../../backend/src/projects/allocations/project-allocations.service.ts#L110) | Đường ghi phân bổ thật (Apply) đổi mọi lỗi không phải `HttpException` thành 503 (`APPLICATION_UNCONFIRMED` hoặc `APPLICATION_RETRYABLE`) mà không ghi lại lỗi gốc. Lỗi rollback và release bị nuốt bằng `.catch(() => undefined)`. Không có `Logger` trong file. **Đã xác minh.** Hành vi trả về cho client đúng thiết kế (D3 của 006); điểm yếu chỉ là mất dấu vết. | Thêm log có `projectId`, `decisionId`, `commitStarted` và lỗi gốc. Không đổi mã trả về. | Sửa sau freeze (hotfix): chỉ thêm log, không đổi mã trả về. Theo dõi ở issue #62 |

### P2

| # | Vị trí | Phát hiện | Đề xuất của AI | Quyết định của người |
| --- | --- | --- | --- | --- |
| F-03 | [login-rate-limiter.ts:27](../../backend/src/auth/login-rate-limiter.ts#L27) | `maxConcurrent = 2` áp dụng toàn hệ thống. Lượt đăng nhập thứ ba chạy đồng thời của bất kỳ ai nhận 429. Đây là đánh đổi có chủ ý vì scrypt dùng tới 128 MiB mỗi lượt (`password.ts:4`), nhưng chưa có ghi chú lý do. **Đã xác minh.** | Thêm một dòng comment giải thích đánh đổi bộ nhớ và khả dụng. Không đổi giá trị. | Giữ nguyên giá trị; thêm một dòng comment giải thích đánh đổi sau freeze |
| F-04 | [login-rate-limiter.ts:30-33](../../backend/src/auth/login-rate-limiter.ts#L30-L33) | Bảng đếm giới hạn 10.000 khoá. Khi đầy, mọi khoá mới (kể cả người dùng thật chưa từng thử) bị từ chối tới khi khoá cũ nhất hết hạn. Mỗi IP chỉ tạo được tối đa 30 khoá email vì ngưỡng nguồn 30, nên cần từ 334 IP trở lên mới làm đầy. **Giả thuyết**, chưa tái hiện. | Ghi vào danh sách giới hạn đã biết của Chapter 9. Không sửa. | Chấp nhận: ghi vào giới hạn đã biết của Chapter 9, không sửa mã |
| F-05 | [login-rate-limiter.ts:16-17](../../backend/src/auth/login-rate-limiter.ts#L16-L17), [:24](../../backend/src/auth/login-rate-limiter.ts#L24) | Bộ đếm nằm trong bộ nhớ một tiến trình. Chạy nhiều instance thì giới hạn nhân lên. Ngưỡng 5 và 30 là số cứng, chọn theo `index === 0`, trong khi `windowMs` và `keyLimit` đã đặt tên. **Đã xác minh.** | Ghi giới hạn "một instance" vào hướng dẫn triển khai (W6, W7). Đặt tên hằng số khi có dịp chạm file. | Chấp nhận: ghi giới hạn một instance vào hướng dẫn triển khai (W6, W7), không sửa mã |
| F-06 | [auth.controller.ts:29-33](../../backend/src/auth/auth.controller.ts#L29-L33), [:77-78](../../backend/src/auth/auth.controller.ts#L77-L78) | Điều kiện kiểm `content-length` / `transfer-encoding` viết lặp ở hai handler. **Đã xác minh.** | Tách một hàm nhỏ khi có thay đổi tiếp theo ở controller. | Hoãn: nợ kỹ thuật, tách hàm khi có thay đổi tiếp theo ở controller |
| F-07 | [project-allocations.service.ts:81-82](../../backend/src/projects/allocations/project-allocations.service.ts#L81-L82), [:100](../../backend/src/projects/allocations/project-allocations.service.ts#L100) | Lỗi nghiệp vụ được `throw` ngay sau khi commit (dòng 82), rồi bắt lại trong `catch` và `throw` lần hai (dòng 100). Chạy đúng nhưng khó đọc. **Đã xác minh.** | Giữ nguyên trong freeze. Cân nhắc đơn giản hoá khi mở lại module. | Hoãn: giữ nguyên trong freeze, nợ kỹ thuật |
| F-08 | [project-allocations.service.ts:147-161](../../backend/src/projects/allocations/project-allocations.service.ts#L147-L161), [:158](../../backend/src/projects/allocations/project-allocations.service.ts#L158) | `read()` dùng chung cho `reconcile` và `history`, nhưng mọi lỗi đều thành `temporarilyUnavailable(true)` với mã `APPLICATION_UNCONFIRMED`. Với `history`, mã này gợi ý "chưa xác nhận kết quả áp dụng" dù chỉ là đọc lịch sử lỗi. **Đã xác minh.** | Ghi nhận là giới hạn. Nếu sửa, truyền cờ `unconfirmed` theo từng nơi gọi. | Chấp nhận: ghi nhận là giới hạn, không sửa trong freeze |
| F-09 | [project-allocations.service.ts:166](../../backend/src/projects/allocations/project-allocations.service.ts#L166) | SQL thô `LOCK IN SHARE MODE` và tên bảng `user_accounts` viết cứng. [database.config.ts:56](../../backend/src/database/database.config.ts#L56) khai báo `type: 'mysql'`, README Chapter 7 ghi cú pháp đã sửa theo MariaDB. Đây là lựa chọn có chủ ý: comment trong mã ([projects.service.ts:61](../../backend/src/projects/projects.service.ts#L61), [task-writer.service.ts:50](../../backend/src/tasks/task-writer.service.ts#L50), do commit `86318b5` thêm vào) ghi lý do là driver `mysql` nhận nhầm MariaDB 10.x thành MySQL 8 và sinh `FOR SHARE`, mà MariaDB từ chối. Cú pháp này MySQL 8 còn chấp nhận nhưng đã bị đánh dấu lỗi thời. **Giả thuyết**: chưa chạy trên MySQL 8 thật. | Ghi rõ "kiểm chứng trên MariaDB" ở tài liệu triển khai và hướng dẫn developer (W6). Không đổi mã. | Chấp nhận: lựa chọn có chủ ý cho MariaDB; ghi "kiểm chứng trên MariaDB" ở hướng dẫn (W6), không đổi mã |
| F-10 | [project-allocations.service.ts:200](../../backend/src/projects/allocations/project-allocations.service.ts#L200), [:207](../../backend/src/projects/allocations/project-allocations.service.ts#L207) | Kiểm tuần quá hạn hai lần: lần một dùng `getAvailabilityWeek()` (giờ hiện tại ngầm định), lần hai dùng `appliedAt`. Hai lần chỉ khác nhau trong cửa sổ rất ngắn nên phần lớn dư. **Đã xác minh.** | Giữ nguyên. Ghi chú rằng lần hai là lần có giá trị (đã đóng băng `appliedAt`). | Chấp nhận: giữ nguyên, ghi chú lần kiểm thứ hai là lần có giá trị |
| F-11 | [project-allocations.service.ts:213-214](../../backend/src/projects/allocations/project-allocations.service.ts#L213-L214) | Dòng 213 so sánh số thập phân bằng `compareHours`, còn dòng 214 so sánh chuỗi bằng `!==`. Nếu hai chuỗi cùng giá trị nhưng khác dạng biểu diễn thì bị tính nhầm là `STALE_ALLOCATION`. **Giả thuyết**: chưa có test ép được hai dạng khác nhau, và hai giá trị cùng sinh từ một bộ chuẩn hoá nên có thể không xảy ra. | Viết một test thuộc tính trước khi kết luận. Không sửa khi chưa có ca lỗi. | Chưa kết luận: là giả thuyết chưa chạy. Cần viết test thuộc tính trước; chưa có ca lỗi thì không sửa |
| F-12 | [project-allocations.controller.ts:21](../../backend/src/projects/allocations/project-allocations.controller.ts#L21), [:33](../../backend/src/projects/allocations/project-allocations.controller.ts#L33), [:43](../../backend/src/projects/allocations/project-allocations.controller.ts#L43), [project-allocation.entity.ts:18-25](../../backend/src/projects/allocations/project-allocation.entity.ts#L18-L25) | `.toLowerCase()` lặp ở ba handler sau `ParseUUIDPipe`. Entity thì `decisionId`, `appliedByAccountId` dùng `ascii_bin` còn `projectId`, `employeeId`, `skillId` thì không. Collation không đồng nhất giữa các cột định danh. **Đã xác minh** phần mã; hậu quả với dữ liệu chưa kiểm. | Không đổi schema trong freeze. Ghi vào danh sách nợ kỹ thuật. | Hoãn: không đổi schema trong freeze, ghi vào nợ kỹ thuật |
| F-13 | [ProjectAllocationControls.tsx:21](../../frontend/src/projects/ProjectAllocationControls.tsx#L21), [ProjectDecisionHistory.tsx:256](../../frontend/src/projects/ProjectDecisionHistory.tsx#L256), [ProjectResourceOptimization.tsx:545](../../frontend/src/projects/ProjectResourceOptimization.tsx#L545) | `AllocationRequest` được tạo một lần bằng `useState(() => new AllocationRequest(projectId, decisionId))`. Nếu prop đổi mà component không bị mount lại, nút Áp dụng sẽ gửi tới `decisionId` cũ. Hiện an toàn vì `ProjectDecisionHistory.tsx:172` đặt `key={item.id}` ở thẻ `<li>` cha, còn `ProjectResourceOptimization.tsx:545` tự đặt `key={decision.id}`. Chỉ an toàn nhờ người gọi. **Đã xác minh** hai chỗ gọi. | Đặt `key` bên trong component hoặc tạo lại request khi prop đổi. Làm sau freeze. | Hoãn: sửa sau freeze. Chưa tái hiện, mức độ phụ thuộc việc component có bị tái dùng với prop khác hay không |
| F-14 | [allocationRequest.ts:76-77](../../frontend/src/projects/allocationRequest.ts#L76-L77) | `catch` không tên không ghi lại lỗi, chỉ phát trạng thái `unconfirmed`. Hợp lý với người dùng (không biết kết quả thì phải đối chiếu) nhưng mất thông tin chẩn đoán phía trình duyệt. **Đã xác minh.** | Chấp nhận. Ghi là giới hạn quan sát. | Chấp nhận: ghi là giới hạn quan sát, không sửa |
| F-15 | `frontend/src/projects/SprintTasksWorkspace.tsx` (904 dòng), `ProjectDetailView.tsx` (751), `ProjectsView.tsx` (681), `ProjectResourceOptimization.tsx` (650) | Bốn component rất lớn, khó review. Số dòng lấy từ `wc -l`. Chưa đọc từng file nên chưa kết luận về chất lượng bên trong. | Không refactor trong freeze. Ghi vào danh sách nợ kỹ thuật. | Hoãn: không refactor trong freeze, ghi vào nợ kỹ thuật |

## 4. Giả thuyết của AI đã bị loại sau khi đối chiếu mã

Ghi lại để thấy AI đoán sai ở đâu. Các dòng này cũng được ghi vào [docs/ai-errors-caught.md](../../docs/ai-errors-caught.md).

| Giả thuyết ban đầu | Cách kiểm | Kết quả |
| --- | --- | --- |
| Bộ giới hạn đăng nhập dùng `request.ip` nên bị giả mạo IP qua `X-Forwarded-For`. | Tìm `trust proxy` trong `backend/src`. | [app-config.ts:9](../../backend/src/app-config.ts#L9) chỉ tin proxy trong danh sách cấu hình, mặc định `false`. **Loại.** |
| `isAllocation` chỉ chặn chuỗi `'0'`, nên `'0.0'` lọt qua như một phân bổ hợp lệ. | Đọc `exactHoursInput`. | [exactHours.ts:1](../../frontend/src/layout/exactHours.ts#L1) chỉ nhận dạng chuẩn `<chữ số>e<mũ>`, `'0.0'` bị trả về chuỗi rỗng và bị chặn. **Loại.** |
| `ProjectAllocationControls` trong `ProjectDecisionHistory` thiếu `key` nên gửi sai quyết định. | Đọc đoạn quanh dòng 168-174. | Thẻ `<li>` cha có `key={item.id}`. Chỉ còn là rủi ro tiềm ẩn, ghi ở F-13 với mức P2. **Hạ từ P1 xuống P2.** |

## 5. Quan sát tốt (không tính là phát hiện)

- [authorization.guard.ts:13-14](../../backend/src/auth/authorization.guard.ts#L13-L14): handler không khai báo policy thì bị từ chối (fail closed).
- [password.ts:31-37](../../backend/src/auth/password.ts#L31-L37): luôn chạy scrypt với hash giả khi tài khoản không tồn tại, và dùng `timingSafeEqual`.
- [auth-origin.guard.ts:12-16](../../backend/src/auth/auth-origin.guard.ts#L12-L16): từ chối yêu cầu ghi có nhiều header `Origin`.

## 6. Bằng chứng chạy

Chạy ngày 2026-12-12 trên máy của Khang (macOS, Node v24.15.0, npm 12.0.2), nhánh `khang/w2b-w4-review-evidence`, working tree không có thay đổi mã nguồn.

| Lệnh | Kết quả |
| --- | --- |
| `cd frontend && npm test` | **Passed** — 75 pass, 0 fail, 0 skipped |
| `cd frontend && npm run lint` | **Passed** — exit code 0 |
| `cd backend && npm test` | **Passed** — 26 file, 223 test đạt |
| `cd backend && npm run lint` | **Passed** — exit code 0 |
| `cd backend && npm run test:e2e` | **Not run** — cần MySQL; ngoài phạm vi review tĩnh |
| Tái hiện F-04, F-09, F-11 | **Not run** — đang là giả thuyết |

Các lệnh này chứng minh phiên review không làm đổi hành vi. Chúng không chứng minh mã sạch lỗi.

## 7. Việc còn lại

- Khang đọc 15 dòng, điền cột "Quyết định của người" (chấp nhận, sửa sau freeze, hoặc loại) kèm lý do.
- F-01 và F-02 là hai ứng viên chính cho một PR hotfix nhỏ sau khi Huy đồng ý, vì chúng không đổi hợp đồng API.
- Chưa tick mục "Thực hiện rà soát tổng kết cho Chapter 7" ở README chương 7 cho tới khi Khang duyệt xong.
