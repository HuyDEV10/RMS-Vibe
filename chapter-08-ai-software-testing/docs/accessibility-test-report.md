# Báo cáo kiểm thử trợ năng bằng screen reader

Phạm vi: 3 luồng chính của RMS-AI, kiểm bằng screen reader thật. Issue: #63.

> **Trạng thái hiện tại: cả 3 luồng `Not run`.** File này mới có kịch bản và điều cần nghe.
> Người kiểm thử (Khang) chạy VoiceOver theo kịch bản rồi điền mục 4. Không ghi `Passed`
> cho luồng chưa thực sự chạy bằng screen reader. Kiểm bằng cây trợ năng (AX tree) hoặc đọc
> mã không thay thế được kiểm thử bằng screen reader
> ([hồ sơ Chapter 4](../../chapter-04-ai-for-product-design/docs/human-design-review.md)
> ghi screen reader `NOT RUN`).

## 1. Môi trường

| Mục | Giá trị |
| --- | --- |
| Screen reader | VoiceOver trên macOS (bật/tắt: `Cmd` + `F5`) |
| Hệ điều hành | macOS _(điền phiên bản khi chạy, ví dụ `sw_vers -productVersion`)_ |
| Trình duyệt | Safari _(điền phiên bản)_. VoiceOver hỗ trợ Safari tốt nhất; nếu dùng Chrome thì ghi rõ |
| Ngôn ngữ giọng đọc | _(điền: tiếng Việt hoặc tiếng Anh)_ |
| Commit ứng dụng | _(điền `git rev-parse --short HEAD`)_ |
| Cách chạy ứng dụng | Theo [README gốc, mục chạy dự án](../../README.md), dữ liệu showcase |
| Người kiểm thử | Nguyễn Văn Khang |
| Ngày chạy | _(điền)_ |

Tài khoản: dùng tài khoản showcase PM và DEV. Mật khẩu do người cài đặt đặt trong file cấu
hình, **không ghi vào báo cáo này**.

Phím VoiceOver dùng trong kịch bản (`VO` = `Ctrl` + `Option`):

| Phím | Tác dụng |
| --- | --- |
| `VO` + `→` / `←` | Đọc phần tử kế tiếp / trước |
| `Tab` / `Shift` + `Tab` | Chuyển focus giữa các điều khiển |
| `VO` + `Space` | Bấm phần tử đang được VoiceOver chọn |
| `VO` + `U` | Mở Rotor: danh sách heading, landmark, liên kết, điều khiển |
| `VO` + `Cmd` + `H` | Nhảy tới heading kế tiếp |

## 2. Cách ghi kết quả

- Mỗi bước có cột **Mong đợi**. Phần trong ngoặc kép lấy từ mã nguồn (file:dòng ghi kèm).
  VoiceOver có thể đọc thêm vai trò ("nút", "trường văn bản") hoặc đổi thứ tự từ ngữ; vẫn tính
  là đạt nếu người nghe hiểu đúng.
- Trạng thái mỗi luồng: `Passed` (mọi bước đạt), `Failed` (có bước sai, ghi lỗi), `Blocked`
  (không chạy tới được bước đó, ghi lý do), `Not run`.
- Mỗi lỗi ghi: bước, điều nghe được, điều mong đợi, mức (P0 chặn hoàn toàn người dùng screen
  reader; P1 làm được nhưng dễ sai hoặc mất thông tin quan trọng; P2 gây khó chịu).
- Lỗi tìm được mở issue riêng, **không sửa mã trong #63**.

## 3. Kịch bản

### Luồng 1: Đăng nhập

| # | Thao tác | Mong đợi |
| --- | --- | --- |
| 1.1 | Mở trang đăng nhập, `VO` + `U` → Landmark | Có vùng "Giới thiệu RMS-AI" và vùng nội dung chính (`frontend/src/auth/LoginView.tsx:26`, `:59`) |
| 1.2 | `VO` + `U` → Heading | Có heading cấp 1 "Đăng nhập" (`LoginView.tsx:96`) |
| 1.3 | `Tab` tới ô email | Đọc nhãn "Email" và loại trường email (`LoginView.tsx:101`) |
| 1.4 | `Tab` tới ô mật khẩu | Đọc nhãn "Mật khẩu", trường bảo mật (`LoginView.tsx:114`) |
| 1.5 | `Tab` tới nút con mắt, bấm 2 lần | Đọc "Hiện mật khẩu", sau khi bấm đọc trạng thái nhấn và đổi thành "Ẩn mật khẩu" (`LoginView.tsx:128-130`) |
| 1.6 | Nhập sai mật khẩu, bấm "Đăng nhập" | Đọc "Đang xác thực…" hoặc trạng thái bận, rồi **tự đọc** "Email hoặc mật khẩu không đúng." mà không cần di chuyển tới (`frontend/src/auth/session.ts:95`, vùng `role="alert"` ở `LoginView.tsx:139`) |
| 1.7 | Sau bước 1.6, `Tab` | Ô mật khẩu đã được xoá (`LoginView.tsx:88`); focus không bị kẹt |
| 1.8 | Nhập đúng, đăng nhập | Biết đã vào không gian làm việc: nghe tiêu đề trang hoặc heading của màn chính |
| 1.9 | Ngay sau khi vào, `Tab` một lần | Gặp nút "Đến nội dung chính" (`frontend/src/layout/AppShell.tsx:83-85`); bấm nó thì VoiceOver chuyển tới vùng nội dung chính |

### Luồng 2: PM chạy What-if và chọn ACCEPT

Đăng nhập bằng tài khoản PM, mở một dự án có phương án hỗ trợ, vào tab "What-if và quyết
định" (các bước nghiệp vụ theo hướng dẫn người dùng, mục 3.2).

| # | Thao tác | Mong đợi |
| --- | --- | --- |
| 2.1 | `VO` + `U` → Heading | Có heading "Phương án" và "Kết quả mô phỏng" (`frontend/src/resource-recommendation/WhatIfSimulationPanels.tsx:10`, `:14`) |
| 2.2 | `Tab` tới ô số giờ | Đọc nhãn "Số giờ hỗ trợ giả định"; nếu số giờ cố định thì đọc gợi ý "Giá trị cố định theo phương án tối ưu đã chọn." (`frontend/src/projects/ProjectWhatIfSimulation.tsx:206-208`) |
| 2.3 | Bấm "Xác nhận và mô phỏng" | **Tự đọc** "Đang tính tác động giả định…" rồi kết quả, không cần di chuyển (`ProjectWhatIfSimulation.tsx:240-242`, vùng `aria-live="polite"` ở `WhatIfSimulationPanels.tsx:16`) |
| 2.4 | Đọc vùng kết quả bằng `VO` + `→` | Nghe được số giờ trước/sau mô phỏng và mức tác động; con số đọc đúng |
| 2.5 | Đổi số giờ trong ô (không bấm nút) | **Tự đọc** "Phương án đã thay đổi. Xác nhận lại để xem kết quả mới." (`ProjectWhatIfSimulation.tsx:246-247`) |
| 2.6 | Mô phỏng lại, rồi tìm khối quyết định | Có heading "Quyết định của PM" và câu "Bước riêng biệt với Apply" (`frontend/src/projects/ProjectDecisionControls.tsx:26-27`) |
| 2.7 | Bấm "Chấp nhận (ACCEPT)" | **Tự đọc** "Đã lưu quyết định chấp nhận (ACCEPT)." (`ProjectDecisionControls.tsx:51-60`) |
| 2.8 | Ngay sau bước 2.7, `Tab` | Focus đi tiếp hợp lý (ví dụ tới "Mở lịch sử quyết định để áp dụng", `ProjectWhatIfSimulation.tsx:275-277`), không nhảy về đầu trang |

### Luồng 3: DEV đổi trạng thái Task

Đăng nhập bằng tài khoản DEV, mở màn công việc được giao.

| # | Thao tác | Mong đợi |
| --- | --- | --- |
| 3.1 | `VO` + `U` → Heading | Có heading "Công việc được giao cho tôi" (`h2` của `CardHeader`, `frontend/src/components/ui/Card.tsx:38`) và mỗi Task là một heading ở chế độ danh sách (`frontend/src/dev-workspace/DevTasks.tsx:359`) |
| 3.2 | `Tab` qua các nút chuyển trạng thái của một Task | Biết nút thuộc Task nào. Nhóm nút có nhãn "Cập nhật <tên Task>" (`DevTasks.tsx:371`); nút chỉ có chữ trạng thái đích như "Đang làm", "Hoàn thành" (`frontend/src/dev-workspace/dev-tasks.ts:3-5`) |
| 3.3 | Bấm một nút, ví dụ "Đang làm" | Đọc "Đang lưu…" rồi **tự đọc** "Đã cập nhật trạng thái công việc." (`DevTasks.tsx:75-76`, `:385-387`) |
| 3.4 | Ngay sau bước 3.3, `Tab` | Focus đi tiếp hợp lý, không nhảy về đầu trang |
| 3.5 | Đọc lại Task vừa đổi | Huy hiệu trạng thái đọc trạng thái mới (`DevTasks.tsx:357`) |

## 4. Kết quả

| Luồng | Trạng thái | Bước lỗi | Ghi chú |
| --- | --- | --- | --- |
| 1. Đăng nhập | `Not run` | | |
| 2. PM What-if và ACCEPT | `Not run` | | |
| 3. DEV đổi trạng thái Task | `Not run` | | |

Lỗi tìm được:

| # | Luồng, bước | Nghe được | Mong đợi | Mức | Issue |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 5. Điểm AI nghi ngờ từ đọc mã (chưa kiểm, không phải kết quả)

AI đọc mã trước khi viết kịch bản và đánh dấu các điểm dưới đây. Chúng **chỉ là giả thuyết**
để người kiểm thử nghe kỹ, không được tính là lỗi khi chưa tái hiện bằng VoiceOver.

| # | Điểm nghi ngờ | Lý do từ mã | Bước kiểm |
| --- | --- | --- | --- |
| H-1 | Một số thông báo trạng thái có thể không được đọc tự động | Nhiều vùng `role="status"` chỉ được thêm vào DOM cùng lúc với nội dung (ví dụ `ProjectDecisionControls.tsx:51`, `DevTasks.tsx:149`). Một số screen reader chỉ đọc thay đổi trong vùng live đã có sẵn từ trước | 2.7, 3.3 |
| H-2 | Focus có thể bị mất sau khi bấm | Nút ACCEPT/REJECT bị gỡ khỏi DOM khi đã lưu (`ProjectDecisionControls.tsx:30`); nút chuyển trạng thái Task đổi theo trạng thái mới sau khi tải lại (`DevTasks.tsx:372`). Mã không chuyển focus đi đâu | 2.8, 3.4 |
| H-3 | Thông báo của DEV có thể bị đọc hai lần | Khi cập nhật thành công, mã vừa đẩy toast (`DevTasks.tsx:75`, vùng `aria-live` ở `frontend/src/components/ui/Toast.tsx:22`) vừa hiện thông báo `role="status"` cùng nội dung (`DevTasks.tsx:76`, `:149`) | 3.3 |
| H-4 | Nút chuyển trạng thái có thể thiếu ngữ cảnh Task | Nhãn "Cập nhật <tên Task>" đặt trên thẻ `div` không có `role` (`DevTasks.tsx:371`); VoiceOver có thể bỏ qua nhãn này, khi đó chỉ nghe "Đang làm, nút" | 3.2 |
| H-5 | Không biết đã đăng nhập xong | Sau đăng nhập, mã không chuyển focus tới màn mới (không thấy `.focus()` trong luồng đăng nhập) | 1.8 |

## 6. Giới hạn

- Chỉ kiểm 3 luồng nêu trong issue #63; các màn HR và những tab PM khác chưa kiểm.
- Chỉ kiểm một screen reader (VoiceOver). NVDA trên Windows `Not run`.
- Kết quả gắn với commit và phiên bản trình duyệt ghi ở mục 1.
