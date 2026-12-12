# Playbook: review-pr

Dùng khi rà một PR, kể cả tự rà trước khi gửi và khi agent này rà code của agent kia. Agent rà **không thay** người rà: PR luồng A do Khang duyệt, PR luồng B do Huy duyệt.

## Thứ tự rà
1. **Đúng việc:** PR khớp gói việc hoặc Issue, không có phần ngoài phạm vi, không vi phạm feature freeze, không sửa file của luồng kia khi chưa có người sở hữu duyệt.
2. **Bất biến nghiệp vụ** ([Constitution](../../.specify/memory/constitution.md) X, XI): What-if không ghi phân bổ thật; ACCEPT và Apply là hai bước riêng; REJECT giữ nguyên phân bổ; kiểm quyền phía server theo vai trò, quyền sở hữu Project và Employee đã liên kết.
3. **Nghiệm thu:** mỗi AC có test, test có khẳng định thật, có ca âm về quyền.
4. **Thất bại:** gửi lại, đồng thời, `expectedRevision` cũ, vượt quỹ giờ, AI Service không phản hồi.
5. **Rò dữ liệu:** DTO, thông báo lỗi, log; không có secrets, mật khẩu showcase hay token trong diff.
6. **Hợp đồng:** đổi API hoặc schema phải đồng bộ Frontend, Backend, Database, AI Service (Constitution IV); migration đã merge không bị sửa.
7. **Trung thực:** dữ liệu mock, tổng hợp và nhãn `CONFIRMED`, `PROPOSED UI`, `PROPOSED DEMO`, `TBD` được giữ đúng nghĩa. Số liệu phải trỏ tới lần chạy có ngày; bước chưa chạy ghi `Not run` (Constitution IX, XIII).

## Mức rà theo rủi ro
| Vùng | Cách rà |
|---|---|
| Quyền, PM Decision, Apply, Assignment, quỹ giờ, migration | Đọc từng dòng, chạy thử nếu nghi ngờ |
| Nghiệp vụ thường | Đọc logic và test |
| Tài liệu, giao diện đơn giản | Đọc nhanh, kiểm `git diff --check` và liên kết |

## Dấu hiệu test giả
- Test đạt cả khi xóa code cần kiểm
- Ca đồng thời chạy lần lượt
- Mock đúng phần cần kiểm
- Bảng rỗng nên ca đạt mà không chứng minh gì
- Assertion bị nới hoặc test bị bỏ để đạt PASS (Constitution VIII)

Khi nghi ngờ, tạm làm hỏng code để xem test có đỏ không.

## Cách báo kết quả
Mỗi phát hiện ghi: mức (P0 chặn merge, P1 nên sửa, P2 góp ý), file và dòng, tình huống cụ thể gây sai, đề xuất. Chỉ báo lỗi có tình huống thật. Không có phát hiện thì nói rõ đã kiểm những gì và lệnh đã chạy.

## Người rà phải tự trả lời
- Tôi có giải thích được đoạn code này làm gì và tại sao không?
- Tình huống xấu nhất là gì, và có test không?

Chưa trả lời được thì chưa duyệt. Không hiểu thì không merge.
