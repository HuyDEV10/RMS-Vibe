# Quyết định TBD-09: vòng đời quyết định PM và hoàn tác phân bổ

| | |
| --- | --- |
| Issue | #64 (X3) |
| Mục sổ quyết định | C4-HDR-029 |
| Người quyết định | Nguyễn Đăng Đức Huy (Technical Lead) |
| Ngày quyết định | 2026-12-13 |
| Người review | Nguyễn Văn Khang |
| Quyết định | **Giữ nguyên hành vi hiện có.** Không thêm lưu nháp, hủy, hết hạn hay hoàn tác |
| Mã nguồn | Không thay đổi. Không có dòng mã nào được viết trong issue này |

## 1. Câu hỏi cần chốt

TBD-09 trong [User Stories](../../chapter-03-ai-for-requirements-product-analysis/docs/user-stories.md)
hỏi hệ thống xử lý thế nào khi PM không tiếp tục một phương án, ngoài quy tắc đã chốt là
không được tự áp dụng. [AC-US-04-03](../../chapter-03-ai-for-requirements-product-analysis/docs/acceptance-criteria.md)
để phần lưu, hủy và hết hạn cho TBD-09.

Issue #64 tách thành hai câu hỏi:

1. PM có được lưu nháp, hủy, hoặc để quyết định hết hạn không?
2. Có cho hoàn tác một phân bổ đã áp dụng không? Câu này đụng tới D3 của
   [006](../../specs/006-apply-allocation/spec.md), vốn ghi "phân bổ đã commit là bất biến".

## 2. Hiện trạng (bằng chứng từ mã nguồn, commit `1963f43`)

| Thời điểm trong luồng | Hành vi hiện có | Bằng chứng |
| --- | --- | --- |
| Sau What-if, PM rời màn hình | Không có gì được lưu. Lượt What-if không có bảng riêng trong database; kết quả chỉ đi kèm một token đã ký, dùng khi gửi quyết định | Danh sách `@Entity` trong `backend/src` không có bảng mô phỏng; `project-decisions.service.ts:133-134` kiểm token |
| PM gửi quyết định | Chỉ có `ACCEPT` hoặc `REJECT`. Mỗi lượt What-if có tối đa một quyết định, và quyết định là bất biến | `pm-decision.entity.ts:7`, `:18`; FR-005 của [003](../../specs/003-pm-decision-workflow/spec.md) |
| Sửa hoặc xóa quyết định | Không có API sửa hay xóa; controller chỉ có tạo và đọc | `project-decisions.controller.ts:13`, `:26` |
| `ACCEPT` chưa áp dụng mà dữ liệu đã đổi | Apply từ chối. Trong đó `STALE_ALLOCATION` khi tuần đã qua, khi nhân sự hoặc kỹ năng không còn, hoặc khi giờ trống khác lúc mô phỏng; ngoài ra còn `LEGACY_DECISION`, `AVAILABILITY_MISSING`, `AVAILABILITY_OVER_ALLOCATED`, `INSUFFICIENT_AVAILABILITY` | `project-allocations.service.ts:197-214` |
| Phân bổ đã áp dụng | Bất biến; mỗi `ACCEPT` tối đa một phân bổ | D3 và FR-005 của [006](../../specs/006-apply-allocation/spec.md); `project-allocation.entity.ts:9` |

Như vậy, hệ thống hiện đã có một vòng đời ngầm định: `ACCEPT` chưa áp dụng sẽ tự mất khả
năng áp dụng khi dữ liệu không còn khớp. Vòng đời này đến từ kiểm tra độ mới của Apply,
không phải từ một trạng thái riêng.

## 3. Các phương án đã xét

| Phương án | Nội dung | Tác động | Kết luận |
| --- | --- | --- | --- |
| **A. Giữ nguyên** | Không có nháp, hủy hay hết hạn. Muốn đổi ý, PM chạy What-if mới và ra quyết định mới | Không đổi hợp đồng, dữ liệu hay quyền. Khớp D3 của 006 và feature freeze | **Chọn** |
| B. Hiển thị "hết hiệu lực" | Một `ACCEPT` chưa áp dụng mà đã qua tuần thì hiện là hết hiệu lực. Trạng thái được suy ra khi đọc, không thêm cột | Đổi phản hồi API lịch sử quyết định và giao diện. Phải qua `speckit-specify` | Hướng phát triển |
| C. Hủy hoặc hoàn tác phân bổ | Thêm trạng thái hủy, hoặc bản ghi bù trừ cho phân bổ đã áp dụng | Đổi schema, quyền và dữ liệu cũ. Mâu thuẫn trực tiếp với D3 và FR-005 của 006 | Không chọn cho phiên bản này |

## 4. Quyết định

**Câu 1 (nháp, hủy, hết hạn): giữ nguyên.**

- PM rời luồng mà không chọn `ACCEPT` hoặc `REJECT` thì không có gì được lưu và không có gì được áp dụng. Đúng AC-US-04-03: không suy diễn sự im lặng thành chấp nhận.
- `REJECT` là trạng thái cuối của lượt What-if đó.
- `ACCEPT` chưa áp dụng không có trạng thái hết hạn riêng. Apply tự từ chối khi dữ liệu đã cũ hoặc không còn đủ giờ trống (trong đó có `STALE_ALLOCATION`).
- Muốn đổi ý, PM chạy What-if mới và ra quyết định mới cho lượt mới. Quyết định cũ vẫn nằm trong lịch sử để truy vết.

**Câu 2 (hoàn tác phân bổ): giữ nguyên D3 của 006.** Phân bổ đã áp dụng là bất biến, không có hủy hay hoàn tác trong phiên bản này.

**Lý do:**

1. Đang feature freeze. Phương án B và C đều cần đổi API, giao diện hoặc schema.
2. Hành vi hiện có đã chặn được rủi ro chính mà TBD-09 lo ngại: một phương án cũ không thể được áp dụng sau khi dữ liệu thay đổi.
3. Lịch sử quyết định chỉ ghi thêm, nên dễ truy vết và dễ kiểm. Thêm hủy hay hoàn tác sẽ phá tính chất này và cần quy tắc quyền mới (ai được hủy, hủy trong bao lâu).
4. Theo Constitution điều X, thay đổi hành vi áp dụng cần một quyết định nghiệp vụ được duyệt riêng. Hiện chưa có yêu cầu nào từ người dùng cho việc đó.

## 5. Nếu mở rộng sau này

Đây là đầu vào cho mục "hướng phát triển" của báo cáo, chưa phải việc được giao. Mọi mở
rộng phải bắt đầu bằng `speckit-specify` trước khi viết mã.

| Hạng mục | Phương án B | Phương án C |
| --- | --- | --- |
| Hợp đồng API | Thêm trường trạng thái suy ra vào phản hồi lịch sử quyết định | Thêm endpoint hủy hoặc bù trừ; thêm mã lỗi mới |
| Dữ liệu cũ | Không cần migration, vì trạng thái suy ra từ tuần và kết quả Apply | Cần migration; phải quyết định cách hiển thị các phân bổ đã có |
| Quyền | Giữ nguyên quyền xem của PM phụ trách | Cần chốt ai được hủy, trong thời hạn nào, và có cần HR xác nhận không |
| Quỹ giờ | Không đổi | Hoàn tác phải trả lại giờ trống; cần quy tắc khi tuần đã qua |
| Spec liên quan | 003 (lịch sử quyết định) | 006 (D3, FR-005), 003, 012 |

## 6. Trạng thái

- TBD-09 chuyển từ **Giữ lại** sang **Đã chốt: giữ nguyên hành vi hiện có**, ghi ở
  [sổ quyết định, mục 12](human-review-decision-register.md#12-chốt-tbd-09-issue-64-2026-12-13).
- Phương án B và C chỉ ghi vào mục hướng phát triển của báo cáo (#51).
- Chờ Khang review theo điều kiện "Xong khi" của issue #64.
