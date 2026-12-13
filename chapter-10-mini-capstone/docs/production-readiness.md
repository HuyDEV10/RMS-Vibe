# Bảng kiểm sẵn sàng vận hành

> **Trạng thái:** bản nháp W8-A (issue #49), đã sửa theo audit tĩnh #50 ([PR #94](https://github.com/HuyDEV10/RMS-Vibe/pull/94)).
> Ngày kiểm ghi theo từng dòng; cập nhật cuối 2026-12-14.
> Kết luận ngắn: **sẵn sàng cho demo trên một máy, chưa sẵn sàng cho production.**

Mỗi dòng ghi Passed / Not run / Blocked kèm bằng chứng. Passed chỉ dùng khi có lần chạy có ngày.

## 1. Dựng và chạy

| Kiểm tra | Trạng thái | Bằng chứng |
| --- | --- | --- |
| Clone sạch dựng được cả hệ thống bằng một lệnh | Passed | Job `compose` của CI chạy trên máy mới của GitHub, [run 48953018024](https://github.com/HuyDEV10/RMS-Vibe/actions/runs/48953018024), 2026-12-12 |
| Migration chạy trên MariaDB thật | Passed | 11/11 migration trên `10.4.34-MariaDB`, database mới, clone sạch, Huy, 2026-12-13 ([phiếu chạy thử](../../chapter-09-ai-technical-documentation/docs/clean-clone-checklist.md), bước C3 và C5). Cách A cùng ngày cũng chạy 11 migration ([bình luận trên #47](https://github.com/HuyDEV10/RMS-Vibe/issues/47#issuecomment-7675304448)) |
| Chạy lại trên database đã có không hỏng dữ liệu | Passed | "No migrations are pending", seed bỏ qua ([bằng chứng W7](../../docs/evidence/w7-docker-ci.md)) |
| Health của ba dịch vụ | Passed | Smoke test 6/6, 2026-12-12 |
| Kịch bản demo HR → PM → DEV → PM | Passed (qua API) | `scripts/docker/demo-flow.mjs` 11/11 từ database trống, 2026-12-12 |
| Kịch bản demo trên giao diện | Not run | Tập dượt có bấm giờ thuộc #53 |
| Runner MariaDB và Chrome của milestone 009–012 | Blocked | Cần XAMPP MariaDB trên Windows; máy hiện tại chưa cài |

## 2. Kiểm thử tự động

| Kiểm tra | Trạng thái | Bằng chứng |
| --- | --- | --- |
| 368 ca tự động (AI 15, Frontend 75, Backend unit 223, Backend HTTP E2E 55) | Passed | [Bằng chứng W0](../../docs/evidence/w0-regression-2026-12-12.md), commit `8194191` |
| Cùng bộ lệnh trong CI trên mỗi PR | Passed | 4/4 job xanh trên PR #57, #58, #60, #61 và trên `main` commit `46ec7a6` |
| Báo cáo kiểm thử tổng hợp của luồng B | Passed | [Báo cáo kiểm thử chương 8](../../chapter-08-ai-software-testing/docs/test-report.md), PR #74, 2026-12-13: 368/368 ở cả ba lần chạy; #46 đã đóng |

## 3. AI Service

| Kiểm tra | Trạng thái | Bằng chứng |
| --- | --- | --- |
| SHA-256 ba artifact khớp giá trị tham chiếu của 004 | Passed trên Windows; trên macOS, Linux cần dùng bảng LF | Giá trị trong [Quickstart 004](../../specs/004-ai-risk-prediction-enhancement/quickstart.md#1-artifact-và-điểm-tham-chiếu) là hash của bản checkout CRLF trên Windows. Ngày 2026-12-12, kiểm trên working tree Windows và trong container `ai-service` build từ working tree đó: `model.json` `2b5063fc…8139`, `input-schema.json` `2f2b01f2…7d`, `metrics.json` `7adfe4e5…151e`, khớp. File lưu trong Git dùng LF nên hash khác (`model.json` `4687b174…0642`); bảng hash LF đã được chấp nhận ở [báo cáo kiểm thử chương 8, mục 3.2](../../chapter-08-ai-software-testing/docs/test-report.md#32-checksum-artifact-ai-phụ-thuộc-ký-tự-xuống-dòng) (PR #74) |
| Backend gọi AI Service thật và nhận kết quả `scored` | Passed | Smoke test và demo-flow, 2026-12-12 |
| Mô hình huấn luyện trên dữ liệu thật | Không áp dụng | Mô hình là `synthetic-logreg-v1`, dữ liệu tổng hợp. Dữ liệu thật là NO-GO ([ADR-004](../../chapter-05-ai-for-software-design-architecture/docs/decisions/ADR-004-fastapi-risk-synthetic-no-go-real-data.md)) |

## 4. Bảo mật

| Kiểm tra | Trạng thái | Bằng chứng |
| --- | --- | --- |
| Không có secret trong git | Passed (có giới hạn) | Quét ngày 2026-12-14 tại `main` `43fabf7`. `HEAD`: `git ls-files` chỉ có hai file mẫu `.env.example` và `backend/.env.example`, giá trị là `replace_me…` hoặc rỗng; `git grep` mẫu khóa AWS, GitHub, Slack, OpenAI, Anthropic và private key: 0 kết quả. Lịch sử: 205 commit, `git log --all -G` cùng các mẫu: 0 commit; không file `.env`, `.pem`, `.key` hay credentials nào từng được thêm. **Giới hạn:** chỉ quét bằng biểu thức chính quy, chưa dùng công cụ chuyên dụng như gitleaks. Thiết kế: `.env` được gitignore, secret sinh ngẫu nhiên bởi `scripts/docker/generate-env.mjs` |
| Chỉ mở một cổng loopback | Passed | Chỉ `127.0.0.1:8080`; 3000, 8001, 3306 đóng với máy ngoài ([bằng chứng W7](../../docs/evidence/w7-docker-ci.md)) |
| Kiểm quyền phía server theo vai trò và quyền sở hữu | Passed | Test HTTP E2E `project-authorization`, `hr-authorization`; demo-flow kiểm DEV gửi revision cũ bị 409 |
| Giới hạn đăng nhập | Passed (có giới hạn) | 5 lần mỗi email, 30 lần mỗi nguồn, 15 phút; đếm cả lần đúng. Unit test `backend/src/auth/login-rate-limiter.spec.ts`, nằm trong 223 ca Backend unit đạt ở [W0](../../docs/evidence/w0-regression-2026-12-12.md) ngày 2026-12-12 và ở CI. Bộ đếm trong bộ nhớ một tiến trình (F-05 trong hồ sơ review chương 7, PR #59) |
| HTTPS và cookie `Secure` | Not run | Stack Docker dùng `AUTH_MODE=local` (HTTP). Mã có chế độ `https` với cookie `__Host-` và `Secure` ([auth.config.ts](../../backend/src/auth/auth.config.ts)) nhưng chưa dựng và kiểm |

## 5. Vận hành

| Kiểm tra | Trạng thái | Bằng chứng |
| --- | --- | --- |
| Log lỗi gốc ở đăng nhập và Apply | Chưa đạt | Lỗi không lường trước bị đổi thành 503 mà không ghi log (F-01, F-02, PR #59); hotfix theo dõi ở issue #62 |
| Sao lưu và khôi phục database | Not run | Chưa có quy trình; dữ liệu showcase seed lại được bằng `docker compose down -v` |
| Chạy nhiều instance backend | Chưa hỗ trợ | Bộ đếm giới hạn đăng nhập nằm trong bộ nhớ một tiến trình; chạy nhiều instance thì giới hạn nhân lên (F-05) |
| Phiên bản phụ thuộc được ghim | Một phần | Lock file cho Frontend và Backend; `fastapi`, `uvicorn` của AI Service chưa ghim |
| Kiểm trên MySQL 8 | Not run | Chỉ kiểm trên MariaDB 10.4; mã dùng `LOCK IN SHARE MODE` có chủ ý cho MariaDB |
| HTTP E2E ổn định trên mọi nền tảng | Rủi ro đã biết | CI Linux là chuẩn. Chập chờn trên macOS và bị timeout khi chạy song song trên Windows (chạy tuần tự đạt 55/55); Technical Lead quyết định không sửa mã hay cấu hình test trong feature freeze (review PR #74, #91). Xem [báo cáo kiểm thử, mục 3](../../chapter-08-ai-software-testing/docs/test-report.md#3-phát-hiện-trong-lần-chạy) |
| Kiểm thử bằng screen reader | Not run | Kịch bản đã merge (PR #81); kết quả VoiceOver chờ #63 |
| Quyền `600` của `.env` | Một phần | Có hiệu lực trên macOS và Linux; Windows bỏ qua, file có quyền `rw-r--r--` (Huy, 2026-12-13; [developer guide](../../chapter-09-ai-technical-documentation/docs/developer-guide.md#2-cách-a-docker-compose-nhanh-nhất), mục 2) |
| Chạy không cần Internet | Một phần | Frontend tải font Inter từ Google Fonts (`frontend/index.html:10-13`). Mất mạng thì ứng dụng vẫn chạy với font hệ thống (`frontend/src/styles/tokens.css:54`), nhưng giao diện trông khác. Không sửa mã trong feature freeze |

## 6. Kết luận

Đủ điều kiện để trình diễn và bàn giao học phần trên một máy. Trước khi dùng thật cần ít nhất: dựng
chế độ HTTPS, thêm log lỗi gốc (#62), quy trình sao lưu, ghim phụ thuộc AI Service, và quyết định
về dữ liệu thật cho mô hình Risk.
