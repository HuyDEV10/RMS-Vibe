---
name: rms-pr-workflow
description: Quy trình review PR, tạo issue giao việc cho cộng tác viên và giải quyết issue bằng nhiều PR nhỏ trong dự án RMS-Vibe. Dùng khi người dùng nhắc tới review, duyệt, merge PR, xử lý PR đang mở, hoặc yêu cầu làm/giải quyết một issue.
---

# Quy trình PR của RMS-Vibe

Áp dụng cho mọi yêu cầu về PR và issue trong repo này. Báo cáo bằng tiếng Việt, giữ nguyên tên lệnh, đường dẫn và định danh.

## Nguyên tắc chung

- **Người tạo PR và người review phải khác nhau.** Chạy `gh api user --jq .login` để biết đang là ai. Không tự duyệt PR của chính tài khoản này.
- **Cộng tác viên** là thành viên còn lại của nhóm (hiện là `HuyDEV10` nếu tài khoản đang dùng là `khgngx`, và ngược lại). Xác nhận lại bằng `gh repo view --json owner` hoặc `CONTRIBUTORS.md` khi không chắc.
- Với sửa nhỏ, ưu tiên để lại suggested change trên GitHub để tác giả tự chấp nhận (xem mục 2). Không đẩy commit lên nhánh của người khác khi chưa được đồng ý.
- Hành động ngoài repo (merge, đóng PR, xoá nhánh) chỉ làm khi người dùng đã yêu cầu rõ trong phiên này.

## 0. Xác nhận cách hiểu trước khi làm

Trước khi hành động, gửi người dùng **2–4 dòng** nêu cách mình hiểu yêu cầu: đối tượng (PR/issue nào), việc sẽ làm, việc sẽ không làm, và hành động ra ngoài repo nào sẽ xảy ra (duyệt, merge, tạo issue, push). Nếu yêu cầu mơ hồ ở điểm làm đổi hướng làm việc (ví dụ "xử lý" nghĩa là review hay merge), hỏi một câu duy nhất rồi mới làm. Yêu cầu rõ ràng thì gửi tóm tắt rồi làm luôn, không chờ trả lời, trừ hành động khó hoàn tác mà người dùng chưa cho phép.

## 1. Đọc toàn bộ PR rồi review

1. `gh pr view <n> --json title,body,baseRefName,headRefName,author,files,commits,reviews,statusCheckRollup,mergeable`
2. Đọc **toàn bộ** diff (`gh pr diff <n>`), danh sách commit, issue được liên kết (`Closes`/`Refs`) và các bình luận đã có. Không duyệt dựa trên mô tả PR.
3. Đối chiếu với issue: PR có làm đúng và đủ tiêu chí "xong khi" của issue không.
4. Dùng danh sách rà của skill `review-pr` ([docs/playbooks/review-pr.md](../../../docs/playbooks/review-pr.md)) cho nội dung kỹ thuật: bất biến nghiệp vụ, nghiệm thu, ca thất bại, rò dữ liệu, hợp đồng, trung thực số liệu, và mức P0/P1/P2. Skill này lo phần quy trình (ai review, sửa ở đâu, tạo issue, merge); không lặp lại tiêu chí của `review-pr`.
5. Kiểm tra theo loại thay đổi:
   - Mã nguồn: build, lint, test liên quan; xem CI. Không đổi schema, API, mô hình AI khi đang feature freeze (xem `docs/completion-plan.md`).
   - Tài liệu: `git diff --check`, liên kết tương đối còn đúng, số liệu khớp bằng chứng, nhãn `Passed` / `Not run` / `Blocked` trung thực.
   - Khẳng định về mã: mở file thật để đối chiếu, không tin mô tả.
6. Kiểm tra PR chồng (stacked): xem `baseRefName`. PR có base khác `main` phải merge theo thứ tự từ dưới lên.

## 2. Khi review có yêu cầu hành động

- **Sửa nhỏ, rõ ràng** (câu chữ, liên kết, số liệu, một dòng mã): để lại suggested change trong review (khối ` ```suggestion `), để tác giả tự chấp nhận. Không sửa thẳng lên nhánh của người khác: commit qua API bỏ qua `git diff --check` và kiểm liên kết, và trái `AGENTS.md` (chỉ commit hoặc push khi người dùng yêu cầu) cùng `docs/playbooks/review-pr.md` (không sửa file của luồng kia khi chưa có người sở hữu duyệt).
- **Sửa trực tiếp trên nhánh PR của người khác** chỉ khi chủ nhánh đồng ý rõ trong PR. Khi đó dùng `gh api repos/{owner}/{repo}/contents/<path>` (PUT, kèm `sha` hiện tại), rồi chạy lại `git diff --check` và kiểm liên kết trên bản đã sửa.
- **Sửa trong codebase cục bộ** khi cần chạy test để xác minh, sửa nhiều file liên quan, rebase hoặc gộp xung đột. Nói rõ lý do trước khi làm. Không commit hay push nếu người dùng chưa yêu cầu.

## 3. Quyết định sau review

**a. PR đúng** (khớp issue, CI xanh hoặc `Not run` có lý do, không lỗi chặn):
- `gh pr review <n> --approve --body "<những gì đã kiểm tra>"`. Ghi cụ thể đã rà gì, không viết "LGTM" trống.
- Chỉ merge khi người dùng yêu cầu merge.

**b. PR sai hoặc chưa đúng với issue:**
1. `gh pr review <n> --request-changes --body "<lỗi, kèm file:dòng và commit liên quan>"`. Tham chiếu đúng commit gây ra vấn đề (`git log`, `git blame`, `gh pr view --json commits`).
2. Nếu việc sửa nằm **ngoài phạm vi PR** hoặc cần làm sau (không sửa gọn được trong chính PR bằng suggested change), tạo issue mới giao cho cộng tác viên. Sửa nhỏ trong cùng PR thì review đã đủ để theo dõi, không cần issue riêng:
   `gh issue create --title "<tiêu đề>" --assignee <cộng tác viên> --body "<nội dung>"`
   Nội dung issue gồm: PR gốc (`#n`), commit liên quan (SHA), điều sai và bằng chứng, kết quả mong đợi, tiêu chí xong. Một issue cho mỗi vấn đề độc lập.
3. Liên kết ngược: bình luận trong PR trỏ tới issue vừa tạo.
4. Không merge PR đó.

## 4. Merge an toàn, đặc biệt với PR chồng

- Chọn cách merge theo thói quen của repo (hiện dùng merge commit). Không đổi cách merge giữa chừng.
- **Không dùng `--delete-branch` khi còn PR khác lấy nhánh đó làm base.** GitHub sẽ đóng các PR đó (đã xảy ra với #57 và #59 ngày 2026-12-12). Thay vào đó: merge PR, rồi `gh pr edit <next> --base main` cho PR kế tiếp, kiểm `mergeable`, rồi mới sang PR sau. Chỉ xoá nhánh khi không còn PR nào phụ thuộc và người dùng đồng ý.
- Sau mỗi lần đổi base, chờ CI chạy lại (`gh pr checks <n> --watch`) trước khi merge nếu PR có mã hoặc hạ tầng.

## 5. Giải quyết issue: nhiều PR nhỏ, không gộp một PR

Khi người dùng yêu cầu làm hoặc giải quyết một issue:

1. `gh issue view <n> --comments`; đọc tiêu chí xong, issue liên quan, và phạm vi feature freeze.
2. **Phân tích rồi chia thành các lát nhỏ độc lập**, mỗi lát một PR (một ý định, review được trong vài phút, build xanh khi đứng riêng). Trình bày danh sách PR dự kiến và thứ tự cho người dùng, gồm phụ thuộc giữa các PR, trước khi bắt đầu.
3. Làm lần lượt từng PR: nhánh riêng theo quy ước (`huy/w<số>-<tên>` hoặc `khang/w<số>-<tên>`), commit Conventional Commits, chạy kiểm tra phù hợp, mở PR, rồi mới sang PR kế tiếp. Không dồn mọi thay đổi vào một PR.
4. Mô tả PR dùng `Refs #<issue>` cho các PR thành phần. Chỉ PR cuối cùng làm xong tiêu chí của issue mới dùng `Closes #<issue>`. Tránh để issue tự đóng khi mới xong một phần.
5. Gắn cộng tác viên làm reviewer (`gh pr create --reviewer`). Mô tả PR kết thúc bằng dòng attribution theo quy định của phiên.
6. Ghi lại bằng chứng kiểm tra thực tế (lệnh và kết quả) trong mô tả PR. Việc chưa chạy ghi `Not run`.

## 6. Báo cáo cuối và đề xuất hành động tiếp theo

Ngắn gọn, tiếng Việt, gồm:
- **Đã làm:** PR/issue đã xử lý và kết quả.
- **Kiểm chứng:** kiểm tra đã chạy và mục chưa xác minh.
- **Hành động tiếp theo:** danh sách đánh số, xếp theo thứ tự nên làm, mỗi mục nêu việc, lý do và ai làm. Gồm cả việc còn treo (PR chờ merge, issue chờ giao, xung đột cần rebase, quyết định chỉ người dùng chốt được). Đánh dấu mục nào cần người dùng đồng ý trước khi tôi làm. Đề xuất mục nên làm đầu tiên.
