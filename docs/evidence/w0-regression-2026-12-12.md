# W0 — Chạy lại kiểm thử tự động (12/12/2026)

- Người thực hiện: Nguyễn Đăng Đức Huy, có agent AI (Claude) hỗ trợ chạy lệnh.
- Gói việc: W0 trong [completion-plan.md](../completion-plan.md).
- Commit được kiểm: `8194191` (nhánh `main`), clone sạch từ repo local.
- Thời điểm chạy: 2026-12-11 19:38 UTC, tức 2026-12-12 02:38 giờ Việt Nam.

## Kết quả

| Phạm vi | Lệnh | Kết quả |
| --- | --- | --- |
| AI Service | `python -B -m unittest discover -v` | Passed — 15/15 |
| Frontend unit | `npm test` | Passed — 75/75 |
| Frontend lint | `npm run lint` | Passed — 0 cảnh báo, 0 lỗi |
| Frontend build | `npm run build` | Passed |
| Backend unit | `npx vitest run` | Passed — 223/223 (26 file) |
| Backend HTTP E2E (test double) | `npx vitest run --config ./vitest.config.e2e.ts` | Passed — 55/55 (12 file) |
| Backend lint | `npm run lint` | Passed — 0 cảnh báo, 0 lỗi |
| Backend build | `npm run build` | Passed |

Tổng cộng 368/368 ca kiểm thử tự động đạt. Con số này khớp với mức đã ghi trước bàn giao.

## Môi trường

Lần chạy dùng máy ảo Linux, không phải Windows như runbook:

| Thành phần | Bản dùng | Runbook yêu cầu |
| --- | --- | --- |
| Node.js | 22.23.5 | 24 LTS |
| npm cài frontend | 10.9.9 | — |
| npm cài backend | 11 | — |
| Python | 3.12.16 (venv tạo bằng `uv`) | 3.12 |
| scikit-learn | 1.8.0 | 1.8.0 |

Lưu ý khi cài backend: `npm ci` với npm 10.9.9 báo lock file lệch (`Missing: typescript@5.9.3`), còn npm 11 cài đúng lock file. Khi chạy theo runbook thì dùng Node 24, vốn đi kèm npm 11.

## Chưa chạy (Not run)

- Migration và kiểm thử runtime trên MariaDB.
- Luồng Chrome end-to-end PM → HR → DEV với FastAPI thật.
- Kiểm tra checksum SHA-256 của artifact AI.

Ba mục này sẽ được chạy lại ở W7 (Docker/CI) và W8 (audit bàn giao).
