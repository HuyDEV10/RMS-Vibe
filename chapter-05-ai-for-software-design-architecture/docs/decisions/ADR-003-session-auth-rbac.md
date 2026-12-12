# ADR-003 — Xác thực bằng phiên opaque lưu MariaDB và RBAC kiểm phía server

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | 26/11/2026 (Milestone 002, D1–D3 APPROVED) |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

Trước 002, frontend chỉ có Role Preview, không phải xác thực. PRD yêu cầu PM chỉ thấy Project của
mình, DEV chỉ thấy dữ liệu của Employee đã liên kết, và quyền phải có hiệu lực ngay khi thu hồi tài khoản.

## Quyết định

- **Phiên opaque**: token 32 byte ngẫu nhiên trong cookie `httpOnly`, `sameSite=lax`. MariaDB chỉ lưu SHA-256 digest (`auth_sessions.tokenDigest`). Hạn 8 giờ, reload không gia hạn. Mỗi request kiểm phiên và tài khoản còn hoạt động.
- **Mật khẩu**: `crypto.scrypt` của Node 24, salt riêng, so sánh constant-time.
- **RBAC phía server**: mỗi handler gắn `@Roles('PM' | 'HR' | 'DEV')`, `@Authenticated()` hoặc `@Public()`. PM bị kiểm quyền sở hữu Project (`projects.pmAccountId`). DEV lấy phạm vi từ `user_accounts.employeeId`.
- **Origin**: thao tác ghi phải có đúng một header `Origin` khớp tuyệt đối `AUTH_FRONTEND_ORIGIN`.
- **D1–D3**: người vận hành cấp tài khoản, mỗi tài khoản đúng một role; mỗi Project có một PM phụ trách; mỗi tài khoản DEV liên kết duy nhất một Employee đã xác minh.

## Phương án đã cân nhắc

Theo `specs/002-auth-rbac/research.md`:

| Phương án | Vì sao không chọn |
| --- | --- |
| JWT tự xác minh | Vẫn dùng được tới khi hết hạn, không thu hồi ngay được |
| JWT kèm denylist hoặc kiểm phiên | Vẫn cần trạng thái ở Backend, thêm nhiều quy tắc |
| Cookie chứa toàn bộ session | Cùng bài toán thu hồi như JWT |
| Argon2id cho mật khẩu | Là chuẩn, nhưng cần dependency native; scrypt có sẵn trong Node 24 |

## Hệ quả

- Thêm một truy vấn DB mỗi request; đổi lại thu hồi có hiệu lực ngay.
- Bộ đếm giới hạn đăng nhập nằm trong bộ nhớ một tiến trình. Chạy nhiều tiến trình cần bộ đếm dùng chung.
- Khi `AUTH_MODE=local`, backend chỉ nghe `127.0.0.1` và cookie không `Secure`. Docker Compose W7 giữ nguyên ràng buộc này bằng network namespace chung.

## Nguồn

- [specs/002-auth-rbac/spec.md](../../../specs/002-auth-rbac/spec.md) (Clarifications D1–D3), [research.md](../../../specs/002-auth-rbac/research.md), [contracts](../../../specs/002-auth-rbac/contracts/)
- Code: `backend/src/auth/auth.config.ts`, `auth-origin.guard.ts`, `auth-session.service.ts`, `auth-session.entity.ts`, `user-account.entity.ts`
