# Phiếu chạy thử hướng dẫn developer trên clone sạch

> **Đã chạy ngày 2026-12-13.** Huy ghi kết quả thẳng vào
> [issue #47](https://github.com/HuyDEV10/RMS-Vibe/issues/47) thay vì điền bảng dưới đây: cách A đạt, cách B `Blocked` (Node 26,
> Python 3.14). Ba đề xuất sửa đã đưa vào [hướng dẫn developer](developer-guide.md). Các bảng
> được giữ trống để dùng cho lần chạy cách B nếu có.

Phiếu cho bước cuối của issue #47: **người chưa viết hướng dẫn** (Huy) làm theo
[hướng dẫn developer](developer-guide.md) trên một clone mới, rồi ghi lại chỗ vướng. Khang
sửa hướng dẫn theo phiếu này rồi mới đóng #47.

- Người chạy: Nguyễn Đăng Đức Huy. Người viết hướng dẫn: Nguyễn Văn Khang.
- Máy dự kiến: Windows 11 với Docker Desktop, như lần chạy W7
  ([bằng chứng W7](../../docs/evidence/w7-docker-ci.md)). Lệnh Windows trong hướng dẫn đến
  nay **chưa ai chạy** (nhãn `Từ runbook cũ`), nên đây là phần phiếu cần nhất.
- Khang đã chạy thử trên macOS ngày 2026-12-13 và đạt (mục 7 của hướng dẫn). Lần chạy đó
  không thay thế phiếu này.

## Cách điền

- Làm **đúng theo hướng dẫn**, không dùng kiến thức sẵn có về repo. Chỗ nào phải đoán, tra
  thêm hoặc sửa lệnh mới chạy được thì ghi vào mục 3, kể cả khi cuối cùng vẫn chạy được.
- Cột **Kết quả** ghi `Passed`, `Blocked` (không đi tiếp được) hoặc `Not run` (bỏ qua có
  chủ đích, ghi lý do).
- Không dán mật khẩu, khóa hay nội dung file cấu hình vào phiếu.
- Nếu một bước `Blocked`, ghi output lỗi rồi dừng. Phiếu có bước `Blocked` ghi rõ vẫn
  đủ điều kiện đóng #47 theo tiêu chí của issue.

## 1. Môi trường

| Mục | Lệnh | Giá trị |
| --- | --- | --- |
| Hệ điều hành | `winver` | |
| Node.js | `node -v` (cần 24.x) | |
| npm | `npm -v` (cần từ 11) | |
| Python | `py -3.12 --version` | |
| Docker | `docker version --format '{{.Server.Version}}'` | |
| Commit đã clone | `git rev-parse --short HEAD` | |
| Phần mềm diệt virus có quét HTTPS | | (W7 từng bị AVG chặn chứng chỉ khi `pip` và `npm` tải gói) |
| Ngày chạy | | |

## 2. Các bước

Lệnh PowerShell có nhãn **(chưa chạy)** do Khang chuyển từ lệnh macOS trong hướng dẫn,
chưa ai chạy trên Windows. Hướng dẫn chưa có lệnh PowerShell cho các bước này; nếu lệnh
dưới đây sai, ghi lệnh đúng vào mục 3 để đưa vào hướng dẫn.

| # | Mục hướng dẫn | Việc | Kỳ vọng | Kết quả | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| C1 | 3.1 | Clone, `npm ci` và build backend, `npm ci` frontend, tạo venv, `pip install` (khối PowerShell của mục 3.1) | Không có lỗi. npm có thể in cảnh báo `install-scripts`; bỏ qua (mục 6) | | |
| C2 | 3.2 | Tạo container `mariadb:10.4` ở `127.0.0.1:3307` (lệnh ở dưới) | `docker ps` thấy container chạy | | |
| C3 | 3.2 | Kiểm instance bằng `docker exec` | `10.4.x-MariaDB`, `utf8mb4_general_ci` | | |
| C4 | 3.3 | Tạo `backend/.env.showcase.local` chỉ dựa vào bảng biến | Có đủ biến bắt buộc; file không hiện trong `git status` | | |
| C5 | 3.4 | Migration và seed (khối PowerShell của mục 3.4) | Migration cuối báo `executed successfully`; seed in JSON có `"user_accounts":4` | | |
| C6 | 3.5 | Chạy AI Service, mở `http://127.0.0.1:8001/health` | `{"status":"ok"}` | | |
| C7 | 3.5 | Chạy backend, mở `http://127.0.0.1:3000/health` | `{"status":"ok"}` | | |
| C8 | 3.5 | Chạy frontend, mở `http://127.0.0.1:5173` | Màn **Đăng nhập** | | |
| C9 | 3.5 | Đăng nhập lần lượt `pm@`, `hr@`, `dev@showcase.rms-ai.invalid` | Mỗi tài khoản vào đúng không gian PM, HR, DEV | | |
| C10 | 3.5 | PM: mở một dự án, tab Rủi ro AI, bấm **Đánh giá rủi ro** | Có kết quả: có điểm rủi ro, hoặc "Không có Task đến hạn" (`frontend/src/projects/ProjectRiskAssessment.tsx:309`), cũng là kết quả hợp lệ; thử dự án khác nếu muốn thấy điểm. Không báo AI Service không khả dụng | | |
| C11 | 4 | Chạy test và lint (lệnh mục 4, đổi `.venv/bin/python` thành `.venv/Scripts/python.exe`) | Frontend 75, Backend 223 + 55 E2E, AI Service 15 đều đạt; lint sạch | | |
| C12 | 2 | (Tùy chọn) Cách A Docker Compose | `docker compose up -d --build --wait` xong; `http://localhost:8080` mở được | | |

Lệnh cho C2 và C3 **(chưa chạy)**. `Read-Host` hiện mật khẩu khi gõ; chỉ dùng trên máy cá
nhân:

```powershell
$env:MARIADB_ROOT_PASSWORD = Read-Host "Mật khẩu root MariaDB"
$env:MARIADB_PASSWORD = Read-Host "Mật khẩu DB (ghi vào DB_PASSWORD)"
docker run -d --name rms-mariadb --restart unless-stopped -p 127.0.0.1:3307:3306 `
  -e MARIADB_ROOT_PASSWORD -e MARIADB_PASSWORD `
  -e MARIADB_DATABASE=rms_ai_showcase_008_local -e MARIADB_USER=rms_ai `
  -v rms-mariadb-data:/var/lib/mysql `
  mariadb:10.4 --character-set-server=utf8mb4 --collation-server=utf8mb4_general_ci
docker exec -it rms-mariadb mysql -urms_ai -p rms_ai_showcase_008_local `
  -e "SELECT DATABASE(), VERSION(), @@collation_database;"
```

Lệnh lấy `RISK_SERVICE_TOKEN` từ file cấu hình cho C6 **(chưa chạy)**, thay cho việc chép
tay khóa:

```powershell
cd ai-service
$env:RISK_SERVICE_TOKEN = ((Select-String -Path ..\backend\.env.showcase.local -Pattern '^RISK_SERVICE_TOKEN=').Line -split '=', 2)[1]
& .venv/Scripts/python.exe -m uvicorn main:app --host 127.0.0.1 --port 8001
```

## 3. Chỗ vướng

Mỗi chỗ phải đoán, tra thêm, sửa lệnh hoặc thấy hướng dẫn mơ hồ là một dòng.

| # | Bước | Hiện tượng hoặc output | Đã làm gì để đi tiếp | Đề xuất sửa hướng dẫn |
| --- | --- | --- | --- | --- |
| V1 | | | | |

## 4. Kết luận

| Mục | Giá trị |
| --- | --- |
| Chạy được ứng dụng (C1–C10 đều `Passed`) | |
| Bước `Blocked`, nếu có | |
| Tổng thời gian, ước lượng | |
| Người chạy xác nhận | Nguyễn Đăng Đức Huy, ngày: |
