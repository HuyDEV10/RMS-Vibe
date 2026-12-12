# ADR-006 — Khóa dòng Employee dùng chung cho Apply và HR cập nhật quỹ giờ

| | |
| --- | --- |
| Trạng thái | Accepted, **ghi nhận từ phần nền kế thừa** |
| Ngày quyết định | 26/11/2026 (006, khóa Employee cho Apply); mở rộng cho HR ở 012 (D012-05, 06/12/2026) |
| Ngày lập ADR | 12/12/2026 (W3, issue #44) |

## Bối cảnh

Quỹ giờ của một Employee trong một tuần được nhiều PM dùng chung qua Apply, và HR có thể sửa khai
báo cùng lúc. Nếu hai giao dịch cùng đọc quỹ còn lại rồi cùng ghi, tổng phân bổ có thể vượt khai báo.
Trường hợp khó nhất là khi Employee chưa có dòng khai báo hay Allocation nào trong tuần đó.

## Quyết định

- Mọi giao dịch đọc rồi ghi quỹ giờ đều khóa **dòng `employees`** bằng `pessimistic_write` (`SELECT … FOR UPDATE`), kể cả khi tuần đó chưa có dòng `employee_availability`.
- Thứ tự khóa cố định: Apply theo Account → Project → Employee → EmployeeSkill; HR theo Account → Employee. Isolation `READ COMMITTED`.
- HR ghi kèm `revision` (chống cập nhật lỗi thời, kể cả ABA). Apply idempotent theo quyết định (một `ACCEPT` có tối đa một Allocation).
- Giờ dùng phép tính chính xác (chuỗi thập phân canonical, cộng trừ bằng BigInt).

## Phương án đã cân nhắc

Theo `specs/006-apply-allocation/research.md` và `specs/012-multi-week-resource-planning/research.md`:

| Phương án | Vì sao không chọn |
| --- | --- |
| Khóa riêng theo Employee–tuần | Thêm bảng hoặc cột khóa, tăng lược đồ |
| Chỉ khóa Project hoặc khóa khoảng | Không bảo vệ quỹ liên Project khi tập Allocation còn rỗng |
| Khóa theo dòng con (`employee_availability`) | Không tuần tự hóa được insert và Apply khi chưa có dòng khai báo |

## Hệ quả

- Hai thao tác trên cùng Employee ở hai tuần khác nhau cũng phải chờ nhau. Chấp nhận ở quy mô MVP; đo contention trước khi xét khóa chi tiết hơn.
- Không có Allocation vượt quỹ do ghi đồng thời. Lượt kiểm chứng Enterprise Showcase ghi nhận 0 dòng vượt quỹ.

## Nguồn

- [specs/006-apply-allocation/research.md](../../../specs/006-apply-allocation/research.md) ("Khóa hàng Employee, READ COMMITTED")
- [specs/012-multi-week-resource-planning/decisions.md](../../../specs/012-multi-week-resource-planning/decisions.md) (D012-05), [research.md](../../../specs/012-multi-week-resource-planning/research.md)
- [resource-planning-architecture-012.md](../resource-planning-architecture-012.md)
- Code: `backend/src/projects/allocations/project-allocations.service.ts` (khóa Employee và EmployeeSkill), `backend/src/employees/availability-update.service.ts` (khóa Employee trước khi so revision)
