# 01. Tổng Hợp Dự Án (Project Charter Rút Gọn), Khóa 3 Baseline & Nhật Ký Sửa Lỗi Task 01–04

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** Quản lý Dự án CNTT (`CSE392` — Lớp `66HTTT1`)
- **Giảng viên hướng dẫn:** TS. Đỗ Oanh Cường
- **Người phụ trách:** Nguyễn Duy Tân (`2451160825` — `Tanne55` — Nhóm trưởng / PM / BA / QA)
- **Ngày bảo vệ chính thức:** `15/01/2027` (Ca 1–3, `07:00 – 09:40`) | **Hạn khóa kho (`M_FINAL`):** `14/01/2027` (trước 24 giờ)
- **Liên kết công khai:**
  - Kho lưu trữ Fork (nhánh nhóm): [`Tanne55/project-qldacnttt (nhom01-66httt1)`](https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1)
  - Bảng GitHub Projects (Public): [`https://github.com/users/Tanne55/projects/5`](https://github.com/users/Tanne55/projects/5)
  - Milestone Cuối kỳ: [`M_FINAL - Đồ án Cuối kỳ CSE392`](https://github.com/Tanne55/project-qldacnttt/milestone/7)

---

## 1. Project Charter Rút Gọn (1 Trang)

### 1.1. Tên đề tài & Bài toán thực tiễn
- **Tên đề tài:** *Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG*.
- **Bài toán thực tiễn:** Quy trình quản lý Đồ án tốt nghiệp (ĐATN) hiện nay còn phân tán qua nhiều công cụ rời rạc (Form, Drive, Excel, Email) khiến việc theo dõi phiên bản báo cáo và duyệt đề tài thiếu tập trung; đồng thời sinh viên thiếu môi trường luyện tập phản biện sát với chính báo cáo của mình và thang điểm Rubric của Khoa, còn các công cụ AI phổ thông dễ bị ảo giác (*hallucination*).
- **Giải pháp cốt lõi:** Xây dựng nền tảng web thống nhất kết hợp **quản lý quy trình ĐATN cốt lõi (RBAC 3 vai trò)** với **trợ lý mô phỏng hội đồng bảo vệ & đánh giá tham khảo bằng LLM + RAG**, cô lập tri thức tuyệt đối theo từng đồ án (`project_id`) và đối chiếu trực tiếp Rubric chuẩn của Khoa.

### 1.2. Mục tiêu dự án theo tiêu chí SMART (kế thừa Task 01)

| Mã | Mục tiêu cụ thể (S) | Chỉ số đo lường (M) | Khả thi & Liên quan (A / R) | Thời hạn (T) |
| :-: | :--- | :--- | :--- | :--- |
| **MT-01** | Số hóa quy trình quản lý ĐATN cốt lõi | 100% luồng `Must have` (`F-01..F-03, F-05`) hoạt động ổn định; import CSV SV/GV không lỗi phân quyền chéo | Web tách BE/FE + import CSV thay vì tích hợp ERP trường | Hoàn thành lõi `Sprint 1–2`, hoàn thiện `Sprint 5` |
| **MT-02** | Xây dựng Pipeline RAG cô lập dữ liệu | Parse & index báo cáo `50–100` trang `< 60s` (`NF-01`); `0` ca rò rỉ chéo `project_id` (`NF-03`); có trích dẫn trang/mục | Redis Queue bất đồng bộ + Qdrant lọc payload `project_id` | Hoàn thành `Sprint 2–3`, kiểm định `Sprint 4` |
| **MT-03** | Mô phỏng bảo vệ & chấm điểm Rubric | Thời gian xuất ký tự đầu tiên `TTFT ≤ 2.5s` (`NF-02`); 100% đầu ra đúng JSON Schema; kiểm định trên `15–20` báo cáo (Gold Dataset) | LLM API (`gpt-4o-mini`) + Prompt Guardrails + Quota | Hoàn thành `Sprint 3–4`, tinh chỉnh `Sprint 5` |
| **MT-04** | Kiểm soát chi phí & triển khai Pilot | Chịu tải đồng thời `30–50` user không sập queue; UAT `10–15` SV & `3–5` GV; 100% đóng gói Docker Compose (`6` container) | Giới hạn `3` phiên/ngày, `8.000` token/phiên; ngân sách API `≤ $15` | Đóng gói & UAT ở `Sprint 6` (Tuần 11–12) |

### 1.3. Tổ chức nhân sự & Vai trò thành viên

| STT | Họ và Tên | Mã SV | GitHub Username | Vai trò trong dự án | Phạm vi phụ trách chính |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 1 | **Nguyễn Duy Tân** | `2451160825` | `Tanne55` | **PM / BA / QA** *(Nhóm trưởng)* | Điều phối, Charter/Baseline, WBS/RACI, Gold Dataset AI Eval, UAT & Đóng dự án |
| 2 | **Phạm Anh Dũng** | `2451160762` | `AnhDungz6` | **Tech Lead / Dev chính** *(AI-RAG)* | Kiến trúc hệ thống, lõi AI/RAG (`FastAPI`, Qdrant, LLM Guardrails), Dự toán BAC/EVM & Rủi ro |
| 3 | **Trịnh Quang Huy** | `2451160792` | `huyhayhoi123` | **UI/UX / Frontend Dev / QA** | Wireframe UI 3 vai trò, Frontend Vite/SSE Streaming, QA/QC (`ISO 25010`, DoD) & Truyền thông |
| 4 | **Nguyễn Thế Luân** | `2451160809` | `nguyentheluan608` | **Backend Dev / BA / Scope** | Core Web Backend (`Node.js/Express`, PostgreSQL, CSV), đồng sở hữu RAG Backup & Hồ sơ gói thầu (HSMT) |

### 1.4. Các ràng buộc chính (Constraints)
- **Thời gian:** Khung dự án kỹ thuật `12 tuần` (`07/12/2026 → 28/02/2027`, `84 ngày lịch` — 06 Sprint); hạn khóa hồ sơ Đồ án Cuối kỳ `14/01/2027`.
- **Ngân sách & Hạ tầng:** Chi phí thực chi tiền mặt thấp (`312.420 – 512.420 VNĐ` cho AI API & VPS tùy chọn); không thuê GPU rời để tự fine-tune LLM; chạy gọn trong `2.0–3.0 GB RAM` trên Docker Compose 6 dịch vụ.
- **Phạm vi & Pháp lý:** Tuyệt đối loại trừ `06` hạng mục Out-of-Scope (`W-01..W-06`); dữ liệu báo cáo mẫu phải ẩn danh; mọi kết quả chấm điểm của AI chỉ mang tính **tham khảo luyện tập**, không thay thế quyết định của Hội đồng bảo vệ.

---

## 2. Tóm Tắt 3 Đường Cơ Sở (Baselines) Kế Thừa Từ Task 01–04

Toàn bộ số liệu giữa **Scope (Task 01–02) ↔ Resource (Task 03) ↔ Schedule (Task 04)** đã được kiểm tra chéo và khóa thống nhất trước khi chuyển sang tính toán **BAC / EVM (Tệp 02)** và **HSMT (Tệp 04)**:

### 2.1. Scope Baseline (Phạm vi — Task 01 & Task 02)
- **Gói công việc In-Scope:** **`23` gói WBS Cấp 3** (`1.1.1` → `1.6.4`), chia thành `06` nhóm WBS Cấp 2 (`1.1` Quản trị & Môi trường, `1.2` Phân tích & Thiết kế, `1.3` Core Web ĐATN, `1.4` Xử lý tài liệu & RAG, `1.5` Mô phỏng LLM & Kiểm soát AI, `1.6` Kiểm thử, AI Eval & Pilot), ánh xạ 1–1 với **`23` GitHub Issues (`#1`–`#23`)** và **`06` Sprint Milestones**.
- **Hạng mục Out-of-Scope (`06` nhóm — `0h`, `0 VNĐ`):** `W-01` Voice/Video/Avatar 3D; `W-02` Code Execution Sandbox; `W-03` Chống đạo văn Internet; `W-04` Tích hợp ERP/SSO hai chiều; `W-05` Mobile Native / Multi-tenant SaaS; `W-06` Tự train/fine-tune LLM riêng trên GPU.
- **Nguồn đối chiếu:** [`02_tuyen_bo_pham_vi.md`](../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md), [`03_wbs_phan_ra_cong_viec.md`](../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md), [`02_bang_anh_xa_wbs_issues.md`](../02-github-projects/02_bang_anh_xa_wbs_issues.md).

### 2.2. Resource Baseline (Nguồn lực & PERT — Task 03)
- **Tổng nỗ lực cơ sở (PERT 3 điểm):** **`E = 431.0 person-hours`** (`O = 302h`, `M = 412h`, `P = 636h`, độ lệch chuẩn toàn dự án `SD = √142.11 = 11.92h`).
- **Quỹ dự phòng giờ công (`15% E`):** `64.65h` → Tổng giờ kế hoạch có dự phòng **`495.65h`** (`≤ 511.4h` ngưỡng trần `85%` của tổng quỹ khả dụng **`601.6h`** sau khi đã trừ lịch học, lịch thi giữa kỳ/cuối kỳ và nhân `Focus Factor 0.75–0.80`).
- **Tỷ lệ sử dụng nguồn lực (`Utilization %`) sau cân bằng tải (`ADJ-01`..`ADJ-06`):**

| Thành viên | Quỹ giờ khả dụng (`Available`) | Giờ phân bổ sau cân bằng (`E`) | `Utilization %` cơ sở | `Utilization %` (+15% DP) | Trạng thái |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Nguyễn Duy Tân** (`Tanne55`) | `141.0h` | `97.5h` | **`69.1%`** | `79.5%` | An toàn (`≤ 85%`) |
| **Phạm Anh Dũng** (`AnhDungz6`) | `169.6h` | `124.5h` | **`73.4%`** | `84.4%` | Đã hạ quá tải `S3–4` từ `114.0% → 80.0%` |
| **Nguyễn Thế Luân** (`nguyentheluan608`) | `150.0h` | `109.0h` | **`72.7%`** | `83.6%` | Backup `SPOF-01` (Pair Work AI/RAG) |
| **Trịnh Quang Huy** (`huyhayhoi123`) | `141.0h` | `100.0h` | **`70.9%`** | `81.5%` | An toàn (`≤ 85%`) |
| **TOÀN NHÓM (4 TV)** | **`601.6h`** | **`431.0h`** | **`71.6%`** | **`82.4%`** | **Chênh lệch Max–Min = `4.3%` (`≤ 20%`)** |

- **Nguồn đối chiếu:** [`01_co_cau_va_nang_luc_nguon_luc.md`](../03-uoc-luong-nguon-luc/01_co_cau_va_nang_luc_nguon_luc.md), [`02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md), [`03_danh_gia_va_can_bang_nguon_luc.md`](../03-uoc-luong-nguon-luc/03_danh_gia_va_can_bang_nguon_luc.md).

### 2.3. Schedule Baseline (Lịch biểu & Đường găng CPM — Task 04)
- **Ngày bắt đầu (`Ngày 0`):** `07/12/2026` | **Ngày kết thúc kế hoạch (`D_CP`):** **`22/02/2027`** (`77 ngày lịch`) | **Hạn chót mục tiêu (`T_mục tiêu`):** `28/02/2027` (`84 ngày lịch` — còn **`7 ngày đệm`**).
- **Đường găng CPM (`16/23` gói có `TF = 0`):** Gồm `02` cặp nhánh song song găng (`1.2.2 // 1.2.3` và `1.5.3 // 1.6.2`):
  - **CP1:** `1.1.1 → 1.2.1 → (1.2.2 // 1.2.3) → 1.3.1 → 1.3.2 → 1.3.3 → 1.3.4 → 1.4.1 → 1.4.2 → 1.4.4 → 1.5.1 → 1.5.2 → 1.5.3 → 1.6.4` (`77 ngày`).
  - **CP2:** `... → 1.5.2 (FF+2) → 1.6.2 → 1.6.4` (`77 ngày`).
- **Phân tích xác suất PERT–CPM (`Z-score`):** Tổng phương sai trên 16 gói CP $\sum \sigma_{D,i}^2 = 31.93 \Rightarrow \sigma_{CP} = 5.65\text{ ngày}$; $Z = \dfrac{84 - 77}{5.65} = \mathbf{+1.24} \Rightarrow P(X \le 84) = \mathbf{89.23\%}$.
- **Phương án nén tiến độ dự phòng (đã kiểm chứng):** Nếu gói `1.5.2` trễ `+7 ngày` (`Z = 0.00`, `P = 50%`), kết hợp *Fast Tracking* (`-2d`) + *Crashing* (`-5d`) đưa dự án về lại `77 ngày` (`Z = +1.29`, `P = 90.12%`) mà vẫn giữ `Utilization ≤ 100%`.
- **Nguồn đối chiếu:** [`02_mang_cong_viec_va_duong_gang_cpm.md`](../04-lich-bieu-va-duong-gang/02_mang_cong_viec_va_duong_gang_cpm.md), [`03_bieu_do_gantt_va_toi_uu_tien_do.md`](../04-lich-bieu-va-duong-gang/03_bieu_do_gantt_va_toi_uu_tien_do.md).

---

## 3. Nhật Ký Sửa Lỗi & Tiếp Thu Phản Biện Task 01–04

Bảng dưới đây ghi nhận đầy đủ các góp ý phản biện của giảng viên và các lỗi tồn đọng nhóm tự rà soát được trên Task 01–04 cùng bằng chứng Commit SHA đã khắc phục:

| STT | Giai đoạn / Tệp liên quan | Lỗi tồn đọng / Nhận xét phản biện của Giảng viên | Biện pháp khắc phục cụ thể | Commit SHA | Trạng thái |
| :-: | :--- | :--- | :--- | :---: | :---: |
| 1 | **Task 03** — [`01_co_cau_va_nang_luc_nguon_luc.md`](../03-uoc-luong-nguon-luc/01_co_cau_va_nang_luc_nguon_luc.md) | Chi tiết RBS cần bổ sung rõ cấu hình GPU/VRAM, thông số CSDL, hạn mức API, dung lượng–giấy phép dataset và quy định tài nguyên miễn phí. | Đã bổ sung đầy đủ thông số kỹ thuật RBS (`HW/SW/API/Data`) và phương án fallback miễn phí (Gemini/Groq Free Tier, `sentence-transformers`, Cloudflare Tunnel). | `2939eb1` | ☑ Đã sửa |
| 2 | **Task 03** — [`02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md) | **Nhận xét GV:** Cơ sở chia thời gian cho từng task cần cụ thể hơn, nêu rõ tham khảo ở nguồn nào và có ví dụ phân rã chi tiết 1–2 task. | Đã bổ sung **Mục `2.5.1`**: trích dẫn 03 nguồn định mức (*PMI PMBOK 7th Ed.*, *Historical Baseline* gói `1.1.2`, *COCOMO II / ISBSG*) và phân rã chi tiết từng tiểu tác vụ cho **02 ví dụ điển hình** (`1.3.1` = `16.0h`, `1.4.1` = `21.0h`). | `bd6edab` | ☑ Đã sửa |
| 3 | **Task 04** — [`02_mang_cong_viec_va_duong_gang_cpm.md`](../04-lich-bieu-va-duong-gang/02_mang_cong_viec_va_duong_gang_cpm.md) | Sót nhánh song song `1.2.2 // 1.2.3` trong diễn giải Đường găng và thiếu ghi chú nguyên tắc cộng phương sai PERT–CPM. | Đã cập nhật đủ 2 cặp nhánh song song (`1.2.2 // 1.2.3` và `1.5.3 // 1.6.2`) trên bảng CP và bổ sung ghi chú cộng phương sai cho đúng 16 gói CP. | `2c7d68d` | ☑ Đã sửa |
| 4 | **Task 04** — [`01_quan_he_phu_thuoc_va_thoi_luong.md`](../04-lich-bieu-va-duong-gang/01_quan_he_phu_thuoc_va_thoi_luong.md), [`03_bieu_do_gantt_va_toi_uu_tien_do.md`](../04-lich-bieu-va-duong-gang/03_bieu_do_gantt_va_toi_uu_tien_do.md) & [`04_checklist_kiem_tra_lich_bieu.md`](../04-lich-bieu-va-duong-gang/04_checklist_kiem_tra_lich_bieu.md) | Rà soát khớp ngày biểu đồ Gantt, cập nhật điểm tự chấm mục 4–5 và hoàn thiện đủ 4/4 commit `[task04]`. | Đã rà soát Gantt & cập nhật SHA Huy (`2e76cb2`, `03da77e`); `nguyentheluan608` đã rà soát quy đổi `E→D` & 32 quan hệ PDM, chốt điểm tự chấm `10.0/10.0` (`ea3aac0`). | `2e76cb2`, `03da77e`, `ea3aac0` | ☑ Đã sửa |
| 5 | **Hồ sơ nhóm** — [`README.md`](../../../README.md), [`danhsachnhom.md`](../../../danhsachnhom.md) & Vệ sinh Git (`F12`) | `README.md` bị lặp mục Nhiệm vụ 02–03 và thiếu link Task 04–05; `danhsachnhom.md` chưa cập nhật cây thư mục; repo cục bộ dính sửa `.gitignore` gốc & tệp `.pptx` ngoài phạm vi. | Đã xóa mục lặp & cập nhật đủ mục lục Task 01–05 ở `README.md` và `danhsachnhom.md`; revert `.gitignore` về bản gốc và xóa tệp rác `Pentest_ThuyetTrinh_5Phut.pptx`. | `bd6edab` | ☑ Đã sửa |

---

## 4. Danh Mục Issues Đồ Án Cuối Kỳ & Rủi Ro Mức Cao Trên GitHub (`M_FINAL`)

Toàn bộ công việc Đồ án Cuối kỳ được quản trị trực tiếp trên Milestone **[`M_FINAL - Đồ án Cuối kỳ CSE392`](https://github.com/Tanne55/project-qldacnttt/milestone/7)** (`Due Date: 14/01/2027`) và GitHub Project `#5` với 03 bộ nhãn mới (`final-project` `#1D76DB`, `risk:high` `#B60205`, `quality-gate` `#0E8A16`):

| Issue # | Mã & Nội dung | Người phụ trách (`Assignees`) | Nhãn (`Labels`) | `Start Date` → `Target Date` |
| :---: | :--- | :--- | :--- | :---: |
| [`#24`](https://github.com/Tanne55/project-qldacnttt/issues/24) | `[FINAL-01]` Khắc phục lỗi tồn đọng Task 01–04 & thiết lập GitHub cuối kỳ | `Tanne55` | `final-project`, `docs` | `2026-12-30` → `2027-01-02` |
| [`#25`](https://github.com/Tanne55/project-qldacnttt/issues/25) | `[FINAL-02]` Soạn Tệp 01: Project Charter, khóa 3 Baseline & Nhật ký sửa lỗi | `Tanne55` | `final-project`, `docs` | `2026-12-30` → `2027-01-03` |
| [`#26`](https://github.com/Tanne55/project-qldacnttt/issues/26) | `[FINAL-03]` Soạn Tệp 02: Dự toán BAC, phân bổ PV, EVM (50%) & Risk Register | `AnhDungz6` | `final-project`, `docs` | `2026-12-31` → `2027-01-06` |
| [`#27`](https://github.com/Tanne55/project-qldacnttt/issues/27) | `[FINAL-04]` Soạn Tệp 03 (P1): 05 chỉ tiêu ISO 25010, DoD & Nhật ký QC/Review | `huyhayhoi123` | `final-project`, `quality-gate`, `qa-test` | `2026-12-31` → `2027-01-06` |
| [`#28`](https://github.com/Tanne55/project-qldacnttt/issues/28) | `[FINAL-05]` Soạn Tệp 03 (P2): Kênh giao tiếp K, Stakeholder, Comm Matrix & 02 BBH | `huyhayhoi123` | `final-project`, `docs` | `2027-01-02` → `2027-01-08` |
| [`#29`](https://github.com/Tanne55/project-qldacnttt/issues/29) | `[FINAL-06]` Soạn Tệp 04: HSMT rút gọn & Chấm thầu 03 nhà thầu | `nguyentheluan608` | `final-project`, `docs` | `2027-01-03` → `2027-01-09` |
| [`#30`](https://github.com/Tanne55/project-qldacnttt/issues/30) | `[FINAL-07]` Soạn Tệp 05: Plan vs Actual, Lessons Learned, F01–F12 & chụp ảnh | `Tanne55` | `final-project`, `quality-gate`, `docs` | `2027-01-09` → `2027-01-13` |
| [`#31`](https://github.com/Tanne55/project-qldacnttt/issues/31) | `[FINAL-08]` Tổng hợp, rà soát chéo & xuất `slide_bao_ve_cuoi_ky.pdf` (12–15 trang) | Cả 04 thành viên | `final-project`, `quality-gate`, `docs` | `2027-01-10` → `2027-01-13` |
| [`#32`](https://github.com/Tanne55/project-qldacnttt/issues/32) | `[RISK-01]` Rủi ro ảo giác LLM (*Hallucination*) & sai cấu trúc JSON Rubric | `AnhDungz6` | `risk:high`, `ai-rag` | `2026-12-31` → `2027-01-12` |
| [`#33`](https://github.com/Tanne55/project-qldacnttt/issues/33) | `[RISK-02]` Rủi ro nút thắt SPOF AI-RAG & trễ nhánh Đường găng song song (`1.5.3 // 1.6.2`) | `AnhDungz6`, `Tanne55` | `risk:high`, `devops` | `2026-12-31` → `2027-01-12` |
| [`#34`](https://github.com/Tanne55/project-qldacnttt/issues/34) | `[RISK-03]` Rủi ro chậm thu thập/làm sạch Gold Dataset & lỗi font PDF tiếng Việt | `nguyentheluan608`, `Tanne55` | `risk:high`, `qa-test` | `2026-12-31` → `2027-01-12` |
