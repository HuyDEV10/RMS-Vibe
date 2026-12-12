# ADR-001 — Kiến trúc ba dịch vụ: React, NestJS modular monolith, FastAPI

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | Đề xuất ở Chapter 3 (commit `e3ab47b`, 27/09/2026); tên mẫu chốt ngày 12/12/2026 (B1-DEC-02) |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

RMS-AI cần giao diện cho ba vai trò, nghiệp vụ có transaction và phân quyền, và một mô hình ML.
Hệ sinh thái ML (scikit-learn) là Python, còn nhóm dùng TypeScript cho frontend và backend.
PRD yêu cầu AI chỉ gợi ý, không tự thay đổi phân bổ.

## Quyết định

- Hệ thống gồm ba dịch vụ: **Frontend** React/Vite, **Backend** NestJS với TypeORM và MariaDB/MySQL, **AI Service** FastAPI.
- Frontend chỉ gọi Backend qua REST `/api` (proxy bỏ tiền tố). Backend là bên duy nhất gọi AI Service, qua HTTP nội bộ có token `X-Risk-Service-Token` (`RiskClient`).
- AI Service chỉ phục vụ Risk (`POST /risk/predict`). Recommendation, Optimization và What-if chạy trong NestJS.
- Backend là **modular monolith**: một tiến trình NestJS gồm các module (`auth`, `projects`, `sprints`, `tasks`, `employees`, `skills`, `employee-skills`), chia lớp Controller → Service → TypeORM Repository. Không gọi là Clean Architecture, DDD hay microservices (B1-DEC-02).

## Phương án đã cân nhắc

Nguồn gốc không ghi phương án thay thế. Hai phương án dưới đây do nhóm hiện tại bổ sung để đối chiếu, không phải phương án đã được cân nhắc lúc ra quyết định.

| Phương án | Vì sao không chọn |
| --- | --- |
| Một backend Node chứa luôn mô hình ML | Phải viết lại hoặc chuyển đổi mô hình scikit-learn sang JS; mất công cụ huấn luyện và đánh giá Python |
| Backend Python duy nhất (FastAPI cho cả nghiệp vụ) | Phải bỏ phần TypeScript dùng chung với frontend, và mất khung module/guard của NestJS |

## Hệ quả

- Ranh giới rõ: AI Service không có quyền ghi dữ liệu nghiệp vụ, đúng nguyên tắc X của constitution.
- Thêm một điểm lỗi mạng: `RiskClient` đặt timeout 4 giây và kiểm hợp đồng phản hồi.
- Ba runtime (Node 24, Python 3.12, MariaDB). Docker Compose W7 gói cả ba thành một lệnh chạy.

## Nguồn

- [system-architecture.md](../../../chapter-03-ai-for-requirements-product-analysis/docs/system-architecture.md) mục 10–11 (ranh giới Frontend–Backend, Backend–AI)
- [mvp-architecture-007.md](../mvp-architecture-007.md) (thành phần, patterns có bằng chứng)
- Code: `backend/src/app.module.ts`, `backend/src/projects/risk-client.ts`, `ai-service/main.py`, `frontend/vite.config.ts`
- Quyết định B1-DEC-02: [README chương 5](../../README.md#quyết-định-review-b1-12122026)
