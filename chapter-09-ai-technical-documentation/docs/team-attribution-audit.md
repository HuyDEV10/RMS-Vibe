# Rà soát và cập nhật thông tin nhóm RMS-Vibe

Ngày thực hiện: **12/12/2026** (Asia/Saigon). Baseline: `763f878450f4d9e57e5e859763ddafe8dc28b9e3`, nhánh `main` của `HuyDEV10/RMS-Vibe`.

## Nhóm thực hiện

| Họ và tên | MSSV | GitHub |
| --- | --- | --- |
| Nguyễn Đăng Đức Huy | 24IT104 | [HuyDEV10](https://github.com/HuyDEV10) |
| Nguyễn Văn Khang | 23IT121 | [khgngx](https://github.com/khgngx) |

Học phần: **AI Product Development: End to End**. Thông tin chuẩn tại [CONTRIBUTORS.md](../../CONTRIBUTORS.md).

## Hiện trạng và phạm vi rà soát

Đã quét toàn bộ **540 tệp được Git quản lý** ở baseline, gồm tệp ẩn và một ảnh PNG. Tìm theo tài khoản, tên hiển thị, tên gọi trong phân công, email cũ, metadata tác giả, liên kết repository và các kế hoạch cục bộ mang tên cá nhân. Tên nhân sự giả lập trong showcase được đối chiếu theo ngữ cảnh để tránh nhầm với tác giả.

Từ mã nguồn và tài liệu hiện có, RMS-AI gồm Frontend React/TypeScript/Vite, Backend NestJS/TypeORM, AI Service FastAPI và cấu hình MariaDB/MySQL. Tài liệu học phần nằm ở Chapter 3–9, đặc tả phát triển ở milestone 001–012. Đợt rà soát này tập trung thông tin nhóm và nguồn ghi công; không phải cuộc nghiệm thu lại toàn bộ nghiệp vụ.

Các điểm cần cập nhật ở baseline:

- README và CONTRIBUTORS còn giới thiệu nhóm trước bàn giao; lệnh clone trỏ repo nguồn.
- Một số tài liệu Chapter 3 còn phân công theo tên cũ và dẫn tới kế hoạch `.local/` không có trong Git.
- Package frontend chưa có tác giả; package backend có trường tác giả rỗng. Trang HTML chưa có metadata tác giả, màn hình đăng nhập chưa ghi tên nhóm.
- README backend giữ mẫu giới thiệu NestJS, mục tác giả framework và giấy phép có thể bị hiểu nhầm thành thông tin dự án.
- Hồ sơ Issue/PR là bản chụp trước bàn giao; tác giả và URL ở đó là dữ liệu nguồn lịch sử.

Metadata GitHub đã đọc: repository riêng tư, nhánh mặc định `main`, `fork=false`, description và homepage rỗng, không có Issue/PR đang mở. GitHub của Khang đã xác minh tồn tại. Chưa sửa cài đặt repository trên GitHub.

## Thay đổi đã chuẩn bị

- Đặt đầy đủ hai thành viên, MSSV và liên kết GitHub trong README, CONTRIBUTORS, COURSE_PROGRESS, README các thành phần và Chapter 3–9.
- Cập nhật địa chỉ clone và thư mục thành `HuyDEV10/RMS-Vibe` / `RMS-Vibe`.
- Chuyển phân công trong tài liệu đang sử dụng về nhóm hiện hành; thay tham chiếu kế hoạch cục bộ không có trong repo bằng thông tin nhóm có thể tra cứu.
- Bổ sung `author`, `contributors`, `repository`, `homepage`, `bugs` cho hai package. Giữ nguyên dependency, script, version và lockfile.
- Thêm metadata tác giả/mô tả và tên nhóm ở màn hình đăng nhập, có quy tắc xuống dòng cho màn hình nhỏ.
- Ghi rõ liên hệ nhóm RMS-Vibe và tác giả framework NestJS. Không chuyển giấy phép MIT của framework thành giấy phép cho dự án; không tự tạo tuyên bố bản quyền.
- Đổi ba liên kết commit sang cùng SHA trên repo hiện hành; xác minh ba commit đều là tổ tiên của HEAD.
- Thêm thông tin nhóm tiếp nhận vào hướng dẫn và trang HTML tra cứu hồ sơ GitHub.

Theo xác nhận của Huy trong yêu cầu tác vụ, việc cập nhật thông tin giới thiệu đã được hai thành viên trước bàn giao đồng ý. Chưa có căn cứ phân công chi tiết giữa Huy và Khang nên cả hai được ghi cùng phụ trách dự án; không tự nhận lại các lần phê duyệt, kiểm thử hoặc từng commit cũ.

## Kết quả kiểm tra thực tế

| Kiểm tra | Kết quả |
| --- | --- |
| `git diff --check` | PASS |
| Định danh tác giả trước bàn giao ngoài hồ sơ lịch sử | 0 tệp còn khớp |
| Liên kết nội bộ được thêm/sửa, bao gồm báo cáo này | 29/29 tồn tại |
| JSON metadata hai package; script/dependency/lockfile | PASS, không đổi script/dependency/lockfile |
| Frontend `node --test --test-isolation=none test/*.test.mjs` | 75/75 PASS |
| Frontend `npm run lint` | PASS |
| Frontend `node node_modules/typescript/bin/tsc -b` | PASS |
| Frontend `node node_modules/vite/bin/vite.js build --configLoader native` | PASS, 100 module |
| `npm test` với cơ chế tách tiến trình mặc định | Không chạy được do `spawn EPERM`; cùng 75 ca đã đạt với isolation=none |
| `npm run build` với bộ nạp config mặc định | TypeScript đạt; Vite gặp `spawn EPERM` khi xử lý config; build native đạt |
| Kiểm tra hình ảnh bằng Chrome headless | Chưa xác minh: Chrome bị chặn IPC/CreateFile bởi môi trường chạy; không có ảnh nghiệm thu |

Đã cài frontend bằng lockfile với `npm ci --engine-strict`. Lỗi chứng chỉ ban đầu được xử lý bằng chứng chỉ CA lấy từ Windows và cache nằm trong workspace; không tắt kiểm tra TLS. Môi trường có Node 26.13.0, npm 11.20.0; hướng dẫn dự án khuyến nghị Node 24 LTS. Backend, database, AI service và browser E2E toàn hệ thống không chạy lại vì thay đổi không chạm logic các phần này. Các số đo regression cũ trong tài liệu tiếp tục là bằng chứng lịch sử.

## Thông tin được giữ theo nguồn

Định danh trước bàn giao chỉ còn trong bốn tệp của [hồ sơ GitHub lịch sử](../../docs/handover/github-history/README.txt). `history.json` và `issue-5-assessment.txt` giữ nguyên nội dung; trang HTML chỉ thêm phần giới thiệu nhóm tiếp nhận. Không đổi tác giả, thời điểm, SHA hoặc nội dung của Issue/PR đã lưu.

Lịch sử Git còn tác giả commit trước bàn giao, nên giao diện Contributors của GitHub vẫn có thể hiển thị các tài khoản đó. Thay thông tin giới thiệu không đổi tác giả commit. Không rewrite history, sửa repo nguồn hoặc thay ghi công NestJS, React, Vite, Spec Kit và nguồn dữ liệu nghiên cứu.

## Cập nhật 2026-12-14: ghi công tác giả phần nền

Technical Lead (Huy) chốt quyết định còn mở ở `docs/completion-plan.md` (giai đoạn 0): ghi tên tác giả
phần nền milestone 001–012 theo định danh Git, **chỉ trong mục "Phần nền kế thừa" của
[CONTRIBUTORS.md](../../CONTRIBUTORS.md)**, kèm số commit và khoảng ngày, không ghi email. Mục đích là
ghi công, không phải thông tin giới thiệu dự án. Vì vậy kết quả "0 tệp còn khớp" ở trên đúng tại ngày
12/12/2026; từ 14/12/2026 có thêm đúng một tệp chủ ý chứa các định danh này.

## Bàn giao

Yêu cầu của người làm dự án: rà soát thông tin nhóm trên toàn repo, dùng tên/MSSV/GitHub của Huy và Khang, căn cứ sự đồng ý đã được người giao việc xác nhận. Codex hỗ trợ kiểm kê, phân tích ngữ cảnh, chỉnh sửa và chạy các kiểm tra nêu trên. Quyết định phạm vi: thông tin nhóm hiện hành được thống nhất; minh chứng lịch sử giữ nguồn và có chú thích.

Trạng thái: **đã hoàn tất bản sửa và được Nguyễn Đăng Đức Huy cho phép commit/push lên nhánh riêng ngày 12/12/2026**. Kết quả xuất bản được đối chiếu qua commit và nhánh GitHub. Không thay trạng thái milestone chức năng.
