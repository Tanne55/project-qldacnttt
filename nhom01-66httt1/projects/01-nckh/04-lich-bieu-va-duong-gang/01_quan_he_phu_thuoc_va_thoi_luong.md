# 01. Quy Ước Lịch, Quy Đổi Effort → Duration & Quan Hệ Phụ Thuộc PDM

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Kho Fork:** [`https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1`](https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1)
- **GitHub Project (Public):** [`https://github.com/users/Tanne55/projects/5`](https://github.com/users/Tanne55/projects/5)
- **Nhánh làm bài:** `nhom01-66httt1`
- **Ngày bắt đầu dự án (`Ngày 0`):** `07/12/2026`
- **Hạn chót mục tiêu (`T_mục tiêu`):** `28/02/2027` (**`84` ngày lịch** — 12 tuần / 06 Sprint)
- **Tài liệu đầu vào đối chiếu:**
  - [`../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md`](../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md) (Cây WBS 3 cấp: 23/23 gói In-Scope `1.1.1`–`1.6.4`)
  - [`../02-github-projects/02_bang_anh_xa_wbs_issues.md`](../02-github-projects/02_bang_anh_xa_wbs_issues.md) (23 GitHub Issues `#1`–`#23` & 6 Milestones)
  - [`../03-uoc-luong-nguon-luc/01_co_cau_va_nang_luc_nguon_luc.md`](../03-uoc-luong-nguon-luc/01_co_cau_va_nang_luc_nguon_luc.md) (Quỹ giờ khả dụng `601.6h`, Focus Factor & lịch thi)
  - [`../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md) (Ước lượng `E`, `σ_E`, `V` cho 23 gói WBS)
  - [`../03-uoc-luong-nguon-luc/03_danh_gia_va_can_bang_nguon_luc.md`](../03-uoc-luong-nguon-luc/03_danh_gia_va_can_bang_nguon_luc.md) (Phân công sau cân bằng tải)

---

## 1. Khai Báo Khung Lịch Dự Án & Quỹ Giờ Khả Dụng Thực Tế

### 1.1. Khung lịch 12 tuần (06 Sprint) và ảnh hưởng tuần thi

| Giai đoạn / Sprint | Khoảng thời gian | Trạng thái | Quỹ giờ khả dụng/tuần theo từng TV *(đã nhân Focus Factor)* | TB/tuần/TV | Ghi chú tác động |
| :--- | :---: | :---: | :--- | :---: | :--- |
| **Giai đoạn 1** (`Sprint 1–2`, Tuần 1–4) | `07/12/2026 – 03/01/2027` | Bình thường | Tân `13.50h` · Dũng `16.00h` · Luân `14.25h` · Huy `13.50h` | `14.31 h/w` | Tổng nhóm `57.25 h/w` (`229.0h` / 4 tuần) |
| **Giai đoạn 2** (`Sprint 3–4`, Tuần 5–8) | `04/01/2027 – 31/01/2027` | **Tuần thi giữa kỳ** | Tân `11.25h` · Dũng `13.60h` · Luân `12.00h` · Huy `11.25h` | `12.03 h/w` | Trừ `3h/tuần` giờ rảnh mỗi TV → giãn Duration |
| **Giai đoạn 3** (`Sprint 5–6`, Tuần 9–12) | `01/02/2027 – 28/02/2027` | **Tuần thi cuối kỳ / Bảo vệ** | Tân `10.50h` · Dũng `12.80h` · Luân `11.25h` · Huy `10.50h` | `11.26 h/w` | Trừ `4h/tuần` giờ rảnh mỗi TV → giãn Duration |

> **Quy ước tính toán thống nhất:**
> - Đơn vị thời lượng toàn bài là **NGÀY LỊCH** (`calendar days`), mốc khởi đầu tại `Ngày 0 = 2026-12-07`.
> - Áp dụng **Phương án A**: Quỹ giờ khả dụng/tuần (`h/w`) khi quy đổi `E → D` được lấy theo **năng lực khả dụng thực tế/tuần của thành viên phụ trách chính (`R`)** trong đúng giai đoạn của gói (đã trừ lịch học, lịch thi và nhân Focus Factor `0.75` hoặc `0.80`).
> - Công thức:
>   $$D_{\text{tuần}} = \frac{E_{\text{gói}}}{\text{Quỹ giờ khả dụng/tuần của } R}, \qquad D = \lceil D_{\text{tuần}} \times 7 \rceil$$
> - Tuyệt đối **không** chia Effort `E` cho `8 giờ/ngày` như nhân sự toàn thời gian.

### 1.2. Ví dụ mẫu quy đổi chuẩn (Gói kỹ thuật lõi `1.4.1`)

| Thông số gói WBS `1.4.1` (Issue `#12`) | Giá trị | Cách tính đúng theo năng lực sinh viên |
| :--- | :---: | :--- |
| Effort kỳ vọng (`E`) từ TH3 | `21.0 giờ công` | Kế thừa trực tiếp từ `02_bang_uoc_luong_pert_wbs.md` |
| Phụ trách chính (`R`) | Phạm Anh Dũng | Giai đoạn `S1–2`: `20 giờ rảnh/tuần × Focus Factor 0.80` |
| Quỹ giờ khả dụng/tuần (`h/w`) | `16.00 h/w` | Không dùng `8h/ngày` (toàn thời gian) |
| Thời lượng theo tuần (`D_tuần`) | `1.31 tuần` | `21.0 / 16.00 = 1.3125 tuần` |
| Thời lượng ngày lịch (`D`) | **`10 ngày lịch`** | `⌈1.3125 × 7⌉ = ⌈9.1875⌉ = 10 ngày` *(không phải `21 / 8 = 3 ngày`)* |

---

## 2. Bảng Quy Đổi Effort (E) → Duration (D) Cho 100% Gói WBS Cấp 3 (`23/23` gói)

| Mã WBS | Issue # | Tên gói công việc | Phụ trách (`R`) | Giai đoạn | Effort `E` (h) | Quỹ giờ/tuần (`h/w`) | Trùng thi? | `D_tuần` | `D` (ngày lịch) |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1.1** | `#1` | Xác định phạm vi, mục tiêu SMART, WBS & RACI | Tân | `S1–2` | `16.0` | `13.50` | Không | `1.19` | **9** |
| **1.1.2** | `#2` | Thiết lập môi trường dev, Git workflow & Docker nền | Dũng | `S1–2` | `12.0` | `16.00` | Không | `0.75` | **6** |
| **1.1.3** | `#3` | Giám sát tiến độ Sprint, quản lý rủi ro & CR | Tân | `S1–2`* | `24.0` | `13.50` | *Xuyên suốt* | `1.78` | **13** |
| **1.2.1** | `#4` | Đặc tả SRS & chuẩn hóa Rubric/Quy chế mẫu | Tân | `S1–2` | `19.0` | `13.50` | Không | `1.41` | **10** |
| **1.2.2** | `#5` | Thiết kế kiến trúc tổng thể, ERD & Schema Vector DB | Dũng | `S1–2` | `17.0` | `16.00` | Không | `1.06` | **8** |
| **1.2.3** | `#6` | Thiết kế giao diện UI/UX (Wireframe 3 vai trò) | Huy | `S1–2` | `19.0` | `13.50` | Không | `1.41` | **10** |
| **1.3.1** | `#7` | Xác thực & phân quyền RBAC (`F-01`) | Luân | `S1–2` | `16.0` | `14.25` | Không | `1.12` | **8** |
| **1.3.2** | `#8` | Quản lý đợt ĐATN & Import CSV/Excel (`F-02`) | Luân | `S1–2` | `15.0` | `14.25` | Không | `1.05` | **8** |
| **1.3.3** | `#9` | Đăng ký, phân công GVHD & duyệt đề tài (`F-03`) | Luân | `S1–2` | `17.0` | `14.25` | Không | `1.19` | **9** |
| **1.3.4** | `#10` | Nộp tài liệu báo cáo PDF/DOCX & quản lý phiên bản (`F-05`) | Luân | `S1–2` | `15.0` | `14.25` | Không | `1.05` | **8** |
| **1.3.5** | `#11` | Quản lý tiến độ, lịch hội đồng & thông báo (`F-04,06,07`) | Luân | `S5–6` | `19.0` | `11.25` | **Thi CK** | `1.69` | **12** |
| **1.4.1** | `#12` | Pipeline bóc tách PDF/DOCX & hàng đợi Redis Queue (`F-08`) | Dũng | `S1–2` | `21.0` | `16.00` | Không | `1.31` | **10** |
| **1.4.2** | `#13` | Chunking, Embedding & Vector DB cô lập `project_id` (`F-09`) | Dũng | `S3–4` | `19.0` | `13.60` | **Thi GK** | `1.40` | **10** |
| **1.4.3** | `#14` | Quản lý & index kho tri thức chuẩn Khoa / Rubric (`F-10`) | Luân | `S1–2` | `15.0` | `14.25` | Không | `1.05` | **8** |
| **1.4.4** | `#15` | Bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn (`F-11`) | Dũng | `S3–4` | `19.0` | `13.60` | **Thi GK** | `1.40` | **10** |
| **1.5.1** | `#16` | Phiên hỏi–đáp mô phỏng Streaming & follow-up (`F-12,13`) | Dũng | `S3–4` | `25.0` | `13.60` | **Thi GK** | `1.84` | **13** |
| **1.5.2** | `#17` | Module chấm điểm Rubric, lỗ hổng & Guardrails (`F-14`) | Dũng | `S3–4` | `23.0` | `13.60` | **Thi GK** | `1.69` | **12** |
| **1.5.3** | `#18` | Lưu lịch sử phiên thi, xuất PDF/MD & chia sẻ GV (`F-15..17`) | Huy | `S5–6` | `15.0` | `10.50` | **Thi CK** | `1.43` | **10** |
| **1.5.4** | `#19` | Quản lý Quota/Token, Dashboard Admin, Retry (`F-18..20`) | Dũng | `S5–6` | `17.0` | `12.80` | **Thi CK** | `1.33` | **10** |
| **1.6.1** | `#20` | Unit Test & Integration Test luồng lõi và RAG (`TD-01`) | Huy | `S3–4` | `19.0` | `11.25` | **Thi GK** | `1.69` | **12** |
| **1.6.2** | `#21` | Gold Dataset (15–20 báo cáo) & đánh giá AI Eval (`TD-02`) | Tân | `S3–4` | `25.0` | `11.25` | **Thi GK** | `2.22` | **16** |
| **1.6.3** | `#22` | Kiểm thử tải (30–50 user) & đo chi phí token (`TD-03`) | Dũng | `S5–6` | `15.0` | `12.80` | **Thi CK** | `1.17` | **9** |
| **1.6.4** | `#23` | UAT Pilot, đóng gói Docker/CI, triển khai & HDSD (`TD-04..06`) | Tân | `S5–6` | `29.0` | `10.50` | **Thi CK** | `2.76` | **20** |
| **Tổng** | **23** | **100% gói công việc WBS Cấp 3 In-Scope** | **4 TV** | — | **`431.0`** | — | — | — | — |

*\*Ghi chú:* Gói `1.1.3` (Giám sát tiến độ, rủi ro & CR) có tổng nỗ lực `24.0h` phân bổ `4.0h/Sprint` xuyên suốt 6 Sprint; quy đổi tập trung tương đương `13 ngày công` và gắn quan hệ `SS` từ `1.1.1` cùng `FF` về `1.6.4`.

---

## 3. Bảng Quan Hệ Phụ Thuộc Kỹ Thuật PDM (`32` quan hệ)

| # | Tiền nhiệm (`Pred`) | Kế tiếp (`Succ`) | Loại | Lead / Lag (ngày) | Lý do phụ thuộc kỹ thuật |
| :-: | :---: | :---: | :---: | :---: | :--- |
| 1 | `1.1.1` | `1.1.2` | `SS` | `+2` | Dựng khung Docker & Git workflow ngay sau khi chốt cấu trúc thư mục repo |
| 2 | `1.1.1` | `1.1.3` | `SS` | `0` | Giám sát tiến độ, rủi ro & CR khởi chạy song song từ Ngày 0 |
| 3 | `1.1.1` | `1.2.1` | `SS` | `+4` | Bắt đầu đặc tả SRS & Rubric mẫu sau khi chốt phạm vi In-Scope/WBS |
| 4 | `1.1.2` | `1.2.2` | `SS` | `+2` | Thiết kế ERD & Schema Vector DB song song với thiết lập Postgres/Qdrant nền |
| 5 | `1.2.1` | `1.2.2` | `SS` | `+2` | Kiến trúc hệ thống bắt đầu song song khi SRS xác lập danh sách API/entity |
| 6 | `1.2.1` | `1.2.3` | `SS` | `+2` | Vẽ Wireframe 3 vai trò song song dựa trên luồng nghiệp vụ SRS |
| 7 | `1.2.2` | `1.3.1` | `SS` | `+3` | Code Auth/RBAC song song khi chốt bảng `users/roles` trong ERD |
| 8 | `1.2.3` | `1.3.1` | `SS` | `+3` | Ghép màn hình Login/Guard route sau khi có wireframe cơ bản |
| 9 | `1.3.1` | `1.3.2` | `SS` | `+3` | Làm đợt ĐATN & Import CSV trên middleware RBAC đã xong khung |
| 10 | `1.3.2` | `1.3.3` | `SS` | `+3` | Luồng đăng ký/duyệt đề tài phát triển song song với import SV/GV mẫu |
| 11 | `1.3.3` | `1.3.4` | `SS` | `+3` | Nộp báo cáo PDF/DOCX & versioning phát triển song song khi chốt bảng `projects` |
| 12 | `1.3.3` | `1.3.5` | `FS` | `0` | Quản lý tiến độ tuần & lịch hội đồng cần danh sách đề tài/GVHD đã duyệt |
| 13 | `1.2.2` | `1.4.1` | `FS` | `0` | Bắt đầu Parser PDF/DOCX & Redis Queue ngay sau khi chốt Schema & Queue |
| 14 | `1.4.1` | `1.4.2` | `SS` | `+5` | Chunking & Embedding chạy song song trên văn bản mẫu khi Parser xong khung |
| 15 | `1.2.2` | `1.4.3` | `FS` | `0` | Kho tri thức chuẩn Khoa (Rubric) dùng cùng Vector DB Schema |
| 16 | `1.3.4` | `1.4.1` | `FF` | `0` | Kết nối event upload → Redis Queue trước khi chốt hoàn tất pipeline bóc tách |
| 17 | `1.4.2` | `1.4.4` | `SS` | `+4` | RAG Retriever xây dựng song song khi Vector DB cô lập `project_id` đã có mẫu |
| 18 | `1.4.3` | `1.4.4` | `FF` | `0` | Retriever hoàn tất sau khi tích hợp truy xuất đồng thời kho Rubric Khoa |
| 19 | `1.4.4` | `1.5.1` | `FS` | `-2` | **Lead -2d:** Dựng khung SSE Streaming bằng mock context trước khi Retriever xong hẳn |
| 20 | `1.5.1` | `1.5.2` | `FS` | `-3` | **Lead -3d:** Thiết kế Prompt Rubric & JSON Schema validator song song cuối phiên Q&A |
| 21 | `1.5.2` | `1.5.3` | `SS` | `+4` | Lưu lịch sử & xuất PDF/MD dựa trên cấu trúc JSON đánh giá đã chốt |
| 22 | `1.5.2` | `1.5.4` | `SS` | `+4` | Quota/Token, Admin Dashboard & Audit Log gắn vào phiên đánh giá LLM |
| 23 | `1.5.2` | `1.6.1` | `SS` | `+2` | Viết Unit/Integration Test (Mock LLM) song song khi chấm điểm Rubric ổn định |
| 24 | `1.4.4` | `1.6.2` | `SS` | `+4` | Thu thập & ẩn danh Gold Dataset 15–20 báo cáo song song với tích hợp Retriever |
| 25 | `1.5.2` | `1.6.2` | `FF` | `+2` | **Lag +2d:** Chốt báo cáo AI Eval sau khi kiểm chứng Prompt Rubric & Guardrails 2 ngày |
| 26 | `1.5.4` | `1.6.3` | `SS` | `+3` | Load Test 30–50 user bắt đầu khi bộ đếm Quota & Retry đã sẵn sàng |
| 27 | `1.6.1` | `1.6.3` | `FF` | `+2` | **Lag +2d:** Chốt kiểm thử tải sau khi Unit/Integration Test luồng lõi hoàn tất 2 ngày |
| 28 | `1.3.5` | `1.6.4` | `FS` | `0` | Đưa module tiến độ & lịch hội đồng vào kiểm thử UAT Pilot |
| 29 | `1.5.3` | `1.6.4` | `FS` | `0` | UAT Pilot cần tính năng lưu lịch sử & xuất báo cáo PDF/MD hoàn chỉnh |
| 30 | `1.6.2` | `1.6.4` | `FS` | `0` | Bắt đầu UAT Pilot sau khi AI Eval đạt ngưỡng Faithfulness/Citation |
| 31 | `1.6.3` | `1.6.4` | `FF` | `+3` | **Lag +3d:** Chốt bàn giao Pilot sau khi báo cáo Load Test xác nhận tải ổn định |
| 32 | `1.1.3` | `1.6.4` | `FF` | `0` | Hoạt động giám sát Sprint & CR khép lại đồng thời khi bàn giao Pilot |

---

## 4. Kiểm Tra Tính Hợp Lệ Của Mạng Công Việc (DAG)

- [x] **Không tồn tại vòng lặp (Cycle):** Đã kiểm chứng bằng thuật toán *Topological Sort* (Kahn) trong Python — duyệt đủ **23/23 đỉnh** không có chu trình khép kín.
- [x] **Không tồn tại nút mồ côi:**
  - Nút khởi đầu duy nhất (`in-degree = 0`): **`1.1.1`**.
  - Nút kết thúc duy nhất (`out-degree = 0`): **`1.6.4`**.
  - Toàn bộ 21 nút còn lại đều có ít nhất `1` Predecessor và `1` Successor.
- [x] **Giải trình kỹ thuật rõ ràng:** 100% quan hệ `SS`, `FF`, `Lead (-)` và `Lag (+)` đều gắn với kiến trúc thực tế (hợp đồng API, mock data, Redis Queue, cô lập `project_id`, chốt Prompt trước AI Eval).

---

## 5. Nhật Ký Rà Soát Tệp 01 (Nguyễn Thế Luân — `[task04]`)

- **Người thực hiện rà soát:** Nguyễn Thế Luân (`2451160809` — `@nguyentheluan608`)
- **Kết quả kiểm tra số học & phụ thuộc:**
  1. **Khớp 100% quy đổi `E → D` cho 23/23 gói WBS (`ΣE = 431.0h`):** Kiểm chứng toàn bộ 23 dòng thỏa $D = \lceil (E / h\_w) \times 7 \rceil$, sử dụng đúng quỹ giờ khả dụng thực tế từng giai đoạn (`S1–2`, `S3–4` trừ thi GK, `S5–6` trừ thi CK) kế thừa từ [`01_co_cau_va_nang_luc_nguon_luc.md`](../03-uoc-luong-nguon-luc/01_co_cau_va_nang_luc_nguon_luc.md).
  2. **Khớp 100% chuỗi Core Web & Backup RAG (`1.3.1`–`1.3.5`, `1.4.2`–`1.4.4`):** Gói `1.3.4` (`#10`) chạy từ `2026-12-25` → `2027-01-02` (ngày `18` → `26`) vẫn nằm trọn trong Giai đoạn 1 (`07/12/2026 – 03/01/2027`) nên dùng năng lực `14.25 h/w` (`D = 8 ngày`) là chính xác; gói `1.5.1` (`#16`) neo theo năng lực `13.60 h/w` của đầu mối lõi LLM Streaming (`Dũng`, `D = 13 ngày`) nhằm bảo toàn tính đồng bộ với mạng CPM (`D_CP = 77 ngày`).
  3. **Khớp 1–1 toàn bộ 32 quan hệ PDM:** Đối chiếu đầy đủ 32 cạnh phụ thuộc (`FS`, `SS`, `FF`, `Lead -2d/-3d`, `Lag +2d/+3d`) sang bảng tính CPM tại [`02_mang_cong_viec_va_duong_gang_cpm.md`](./02_mang_cong_viec_va_duong_gang_cpm.md), bảo đảm mạng DAG sạch không chu trình.
