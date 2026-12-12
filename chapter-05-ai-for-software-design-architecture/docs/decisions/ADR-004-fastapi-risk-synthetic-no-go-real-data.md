# ADR-004 — AI Service FastAPI với mô hình synthetic; NO-GO huấn luyện trên dữ liệu thật

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | 04/12/2026 (Decision Gate 004 và Final Review 004, commit `8595bb2`) |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

US-01 yêu cầu dự báo rủi ro trễ hạn kèm giải thích. Muốn huấn luyện trên dữ liệu thật cần biết tại
mỗi ngày D: roster Project, hạn Task có hiệu lực, trạng thái cuối ngày đến hạn, và tách tập đánh giá
theo Project. Schema `tasks` chỉ lưu trạng thái và hạn hiện hành, không có lịch sử thay đổi.

## Quyết định

- **NO-GO huấn luyện trên dữ liệu thật** trong MVP. Năm nguồn đã kiểm (Eclipse, Redmine, GH Archive, Gryzzly, DSLIB) đều không chứng minh được đủ các điều kiện trên.
- Dùng **`synthetic-logreg-v1`**: Logistic Regression trên 5 feature, huấn luyện từ dữ liệu tổng hợp (seed 42), ở mức `PROPOSED DEMO`. Target: có ít nhất một Task mở tại D, đến hạn D+1…D+7, chưa `DONE` vào cuối ngày hạn.
- FastAPI phục vụ `POST /risk/predict` với artifact cố định trong `ai-service/artifacts/` (`model.json`, `input-schema.json`, `metrics.json`). XAI là đóng góp có dấu vào logit.
- Input lúc chạy là trạng thái và hạn hiện hành tại lúc PM bấm, theo ngày Việt Nam. `GET /health` chỉ là liveness.
- `AC-US-01-01` (dự báo trễ bàn giao toàn Project) giữ `OPEN`.

## Phương án đã cân nhắc

Theo `milestone-004-final-dataset-decision-gate.md` và `specs/004-…/research.md`:

| Phương án | Vì sao không chọn |
| --- | --- |
| Huấn luyện trên một trong 5 dataset thật | 0 snapshot chấm được khi đòi đủ roster; phương án chỉ Task có hạn cho độ phủ 2,05%; tập validation và test quá lệch |
| Dùng Jira làm nguồn | Đã loại từ review trước (baseline `9d78646`) |
| Target trễ bàn giao toàn Project | Cần mốc bàn giao có phiên bản và thời điểm chấp nhận, dữ liệu không có |

## Hệ quả

- Số liệu (F1 ≈ 0,80 trên 424 mẫu synthetic holdout) chỉ đúng với dữ liệu tổng hợp. Không được trình bày như độ chính xác trên dữ liệu thật (constitution nguyên tắc IX).
- Muốn mở lại dữ liệu thật cần nguồn được phép dùng, audit đầy đủ và lịch sử trạng thái Task, tức là phải đổi schema (ngoài feature freeze hiện tại).
- Healthcheck Docker W7 dùng `/health` cho liveness; smoke test kiểm riêng một ca `scored`.

## Nguồn

- [milestone-004-final-dataset-decision-gate.md](../milestone-004-final-dataset-decision-gate.md) (NO-GO, ma trận dataset, D1–D3)
- [specs/004-ai-risk-prediction-enhancement/](../../../specs/004-ai-risk-prediction-enhancement/) (`spec.md`, `research.md`, `contracts/`)
- [ai-service/README.md](../../../ai-service/README.md), `ai-service/artifacts/metrics.json`, `ai-service/main.py`, `ai-service/risk.py`
