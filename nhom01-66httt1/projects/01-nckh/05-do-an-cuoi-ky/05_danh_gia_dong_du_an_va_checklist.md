# 05. Đánh Giá Triển Khai, Đóng Dự Án & Checklist Nghiệm Thu Cuối Kỳ (`F01–F12`)

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** Quản lý Dự án CNTT (`CSE392` — Lớp `66HTTT1`)
- **Người phụ trách tổng hợp:** Nguyễn Duy Tân (`2451160825` — `Tanne55` — Nhóm trưởng / PM / BA / QA)
- **Ngày bảo vệ chính thức:** `15/01/2027` (`07:00 – 09:40`) | **Hạn khóa kho:** `14/01/2027` (`07:00`)
- **Trạng thái hồ sơ:** *Đang cập nhật theo tiến độ Giai đoạn 2–3 (chốt số liệu thực tế & ảnh chụp mới trước hạn khóa kho `14/01/2027`).*

---

## 1. Bảng Đối Chiếu Kế Hoạch vs Thực Tế (`Plan vs Actual` — 4 Trục)

> *Lưu ý: Dữ liệu thực tế (`Actual`) được trích xuất trực tiếp từ lịch sử GitHub Issues (`#24`–`#34`), Milestone `M_FINAL` và `git log` trên nhánh `nhom01-66httt1` tại thời điểm chốt nộp.*

| Trục đánh giá | Kế hoạch (`Plan`) | Thực tế (`Actual` — *cập nhật trước 14/01/2027*) | Chênh lệch & Đánh giá |
| :--- | :--- | :--- | :--- |
| **1. Phạm vi (Scope)** | Hoàn thành `08/08` Issues cuối kỳ (`#24`–`#31`) và theo dõi/xử lý `03/03` Issues `risk:high` (`#32`–`#34`); đủ `05` tệp Markdown + `slide_bao_ve_cuoi_ky.pdf` + `02` ảnh minh chứng. | *(Cập nhật số Issue đã đóng / tổng 11 Issues `M_FINAL`)* | *(Đánh giá tỷ lệ hoàn thành %)* |
| **2. Tiến độ (Schedule)** | Khởi động `30/12/2026`, hoàn thiện Tệp 01–04 trước `09/01/2027`, chốt Tệp 05 & Slide trước hạn khóa kho **`14/01/2027`**. | Giai đoạn 1 (`#24`, `#25`) hoàn thành ngày `30/12/2026` (sớm hơn `Target Date` 3–4 ngày). *(Cập nhật ngày chốt Giai đoạn 2–3)* | *(Sớm / Đúng hạn / Trễ bao nhiêu ngày)* |
| **3. Đóng góp (Contribution)** | `4/4` thành viên (`100%`) đều có commit `[final]` thực chất gắn `Refs/Closes #id` và tham gia biên soạn đúng phân công. | *(Cập nhật số lượng commit `[final]` của từng thành viên từ `git log`)* | *(Đánh giá mức độ đồng đều giữa 4 thành viên)* |
| **4. Chất lượng (Quality)** | Đạt `12/12` tiêu chí Checklist `F01–F12`, số liệu đồng bộ 100% giữa WBS – PERT – CPM – BAC – HSMT, nhánh `main` sạch. | *(Cập nhật tỷ lệ đạt `.../12` tiêu chí `F01–F12`)* | *(Đánh giá kết quả review chéo & DoD)* |

---

## 2. Bài Học Kinh Nghiệm (`Lessons Learned`)

### 2.1. Các điểm nhóm làm tốt (≥ 03 điểm)
1. **Khóa số liệu Baseline chặt chẽ & truy vết 1–1 xuyên suốt Task 01–04:** Việc gắn mã WBS (`1.1.1`–`1.6.4`) trực tiếp với `23` Issues (`#1`–`#23`), đồng bộ `PERT E = 431.0h`, `D_CP = 77 ngày` và kiểm chứng CPM bằng script tự động giúp loại bỏ hoàn toàn mâu thuẫn số học khi chuyển sang tính `BAC`, `EVM` và `HSMT`.
2. **Tự động hóa quản trị GitHub Projects & kỷ luật nhánh nhóm:** Sử dụng `gh` CLI đồng bộ hàng loạt `Milestone`, `Labels`, `Start Date`, `Target Date`, `Status` giúp bảng Kanban và Roadmap luôn phản ánh sát trạng thái thực tế, không phải nhập liệu thủ công rời rạc.
3. **Chủ động phân tích SPOF & áp dụng Pair Work sớm:** Nhận diện sớm điểm nghẽn đơn điểm ở mảng AI/RAG (`AnhDungz6` quá tải `114%` ở Sprint 3–4) và chuyển giao Backup sang `nguyentheluan608` giúp hạ chênh lệch Utilization toàn nhóm xuống còn `4.3%`.

### 2.2. Các hạn chế & Giải pháp cải tiến (≥ 03 điểm)
1. **Giải trình cơ sở ước lượng ban đầu còn thiếu nguồn tham chiếu định lượng:** Ở Task 03 ban đầu nhóm chưa ghi rõ nguồn chuẩn ngành cho từng gói công việc (được GV phản biện). → *Giải pháp:* Đã bổ sung Mục `2.5.1` trích dẫn *PMBOK 7th Ed.*, *Historical Baseline* và *COCOMO II/ISBSG* kèm phân rã tiểu tác vụ mẫu cho gói `1.3.1` và `1.4.1`; áp dụng chuẩn này cho mọi dự án sau.
2. **Độ trễ đồng bộ commit cá nhân ở cuối giai đoạn:** Cuối Task 04 còn tình trạng 1 thành viên push commit muộn khiến bảng tổng hợp checklist phải chờ chốt. → *Giải pháp:* Thiết lập mốc *soft deadline* nội bộ trước hạn khóa kho `48–72 giờ` (`09/01/2027` cho Tệp 02–04) và ràng buộc tiêu chí *Definition of Done* trước khi kéo Issue sang `Done`.
3. **Kiểm soát vệ sinh kho Git cục bộ (`git status`) trước khi push:** Có thời điểm tệp slide nháp ngoài phạm vi hoặc thay đổi `.gitignore` gốc xuất hiện ở working tree. → *Giải pháp:* Quy ước luôn chạy `git status --short` và chỉ `git add nhom01-66httt1/` trước khi commit để đảm bảo tuyệt đối tiêu chí `F12`.

---

## 3. Minh Chứng Vận Hành GitHub Cuối Kỳ (`F09`)

*(Chụp mới từ GitHub Project `#5` sau khi toàn bộ Issues `#24`–`#34` đã hoàn tất luồng trạng thái và lưu vào thư mục `images/` trước `14/01/2027`)*:

- **Bảng Kanban cuối kỳ (`Board View`):** `![Board View cuối kỳ](./images/board_final.png)` *(đang chờ chốt Giai đoạn 3)*
- **Lộ trình cuối kỳ (`Roadmap View`):** `![Roadmap View cuối kỳ](./images/roadmap_final.png)` *(đang chờ chốt Giai đoạn 3)*

---

## 4. Checklist Tự Kiểm Tra Trước Khi Nộp Bài (`F01–F12`)

| Mã | Tiêu chí kiểm tra bắt buộc | Trạng thái | Minh chứng / Vị trí đối chiếu |
| :-: | :--- | :---: | :--- |
| **F01** | Sửa đủ lỗi tồn đọng Task 01–04; số liệu WBS–PERT–CPM–BAC đồng bộ. | ☑ *(đang chốt BAC Tệp 02)* | [`01_tong_hop_du_an_va_baseline.md`](./01_tong_hop_du_an_va_baseline.md) Mục 2 & Mục 3 (4/4 TV đủ `[task04]` qua `ea3aac0`); [`02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md) Mục `2.5.1`. |
| **F02** | Đủ Milestone `M_FINAL`, `≥ 06` Issues cuối kỳ & `≥ 03` Issues `risk:high`. | ☑ | Milestone `#7` (`Due: 14/01/2027`), `08` Issues `[FINAL-01..08]` (`#24`–`#31`), `03` Issues `risk:high` (`#32`–`#34`). |
| **F03** | Đủ dự toán BAC (gồm dự phòng 10%), phân bổ PV & tính đúng 6 chỉ số EVM. | ☐ *(chờ Dũng `#26`)* | [`02_chi_phi_evm_va_rui_ro.md`](./02_chi_phi_evm_va_rui_ro.md) |
| **F04** | Risk Register `≥ 08` rủi ro đủ `P, I, P × I`, chiến lược & Risk Owner. | ☐ *(chờ Dũng `#26`)* | [`02_chi_phi_evm_va_rui_ro.md`](./02_chi_phi_evm_va_rui_ro.md) + Issues `#32`, `#33`, `#34`. |
| **F05** | Đủ 05 chỉ tiêu ISO/IEC 25010, DoD & `≥ 05` dòng log review/test mẫu. | ☐ *(chờ Huy `#27`)* | [`03_chat_luong_va_truyen_thong.md`](./03_chat_luong_va_truyen_thong.md) |
| **F06** | Có công thức kênh `K`, Stakeholder/Comm Plan & 02 Biên bản họp tuần. | ☐ *(chờ Huy `#28`)* | [`03_chat_luong_va_truyen_thong.md`](./03_chat_luong_va_truyen_thong.md) |
| **F07** | Khung HSMT gắn đề tài & chấm thầu đúng 3 nhà thầu (có 1 loại kỹ thuật). | ☐ *(chờ Luân `#29`)* | [`04_ho_so_goi_thau_rut_gon.md`](./04_ho_so_goi_thau_rut_gon.md) |
| **F08** | Có bảng `Plan vs Actual` từ dữ liệu GitHub thật & `Lessons Learned` cụ thể. | ☐ *(chốt GĐ3 `#30`)* | Mục 1 & Mục 2 tệp này. |
| **F09** | Có đủ 2 ảnh mới chụp (`board_final.png`, `roadmap_final.png`) & slide PDF. | ☐ *(chốt GĐ3 `#30`, `#31`)* | `images/board_final.png`, `images/roadmap_final.png`, `slide_bao_ve_cuoi_ky.pdf`. |
| **F10** | Mọi Issue cuối kỳ đi đúng luồng trạng thái, có liên kết `Refs/Closes #id`. | ☐ *(đang vận hành)* | Kiểm tra trực tiếp tại GitHub Project `#5` và `git log`. |
| **F11** | 100% thành viên có commit `[final]` thực chất (không chỉ sửa 1–2 dòng chữ ký). | ☐ *(đang cập nhật)* | Xem Bảng đóng góp 100% thành viên ở Mục 5 bên dưới. |
| **F12** | Không commit vào `main`, không sửa tệp gốc, không đẩy tệp rác. | ☑ | Làm việc 100% trên nhánh `nhom01-66httt1`; `.gitignore` gốc nguyên vẹn; đã xóa tệp rác. |

---

## 5. Bảng Đóng Góp 100% Thành Viên (`F11`)

| STT | Họ và Tên | Mã SV | GitHub Username | Issues phụ trách | Phần việc thực chất đã thực hiện | Commit SHA `[final]` |
| :-: | :--- | :---: | :---: | :---: | :--- | :---: |
| 1 | **Nguyễn Duy Tân** | `2451160825` | `Tanne55` | `#24, #25, #30, #31` | Sửa lỗi tồn đọng Task 01–04, thiết lập GitHub `M_FINAL`, Tệp `01`, Tệp `05`, ảnh chụp & ghép Slide | `bd6edab` *(+ commit Tệp 01 & GĐ3)* |
| 2 | **Phạm Anh Dũng** | `2451160762` | `AnhDungz6` | `#26, #31, #32, #33` | Tệp `02` (Dự toán BAC, PV, 6 chỉ số EVM, Risk Register), quản trị `risk:high`, Slide 5–6 | *(chờ push)* |
| 3 | **Trịnh Quang Huy** | `2451160792` | `huyhayhoi123` | `#27, #28, #31` | Tệp `03` (05 chỉ tiêu ISO 25010, DoD, QC Log, Kênh `K`, Stakeholder/Comm, 02 BBH), Slide 7–8 | *(chờ push)* |
| 4 | **Nguyễn Thế Luân** | `2451160809` | `nguyentheluan608` | `#29, #31, #34` | Tệp `04` (HSMT rút gọn 4 phần & Chấm thầu 3 nhà thầu), Slide 9–10 | *(chờ push)* |
