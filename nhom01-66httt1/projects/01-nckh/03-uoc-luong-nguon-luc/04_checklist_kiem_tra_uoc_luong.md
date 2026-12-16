# 04. Checklist Tự Kiểm Tra Ước Lượng Nguồn Lực (15 Tiêu Chí) Và Biên Bản Đồng Bộ GitHub

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách rà soát & đồng bộ:** Nguyễn Duy Tân (`2451160825` — Nhóm trưởng / PM / BA / QA)
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Khung thời gian dự án:** 12 tuần (`07/12/2026` → `28/02/2027` — 06 Sprint, mỗi Sprint 02 tuần)
- **Bộ hồ sơ đối chiếu trực tiếp:**
  - [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) *(Nguyễn Thế Luân — commit `d9dae37`)*
  - [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) *(Trịnh Quang Huy — commit `98bce63` & bổ sung giải trình `C06/C07`)*
  - [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md) *(Phạm Anh Dũng — commit `e4837c1`)*
  - Hồ sơ Nhiệm vụ 01 ([`../01-pham-vi-du-an/`](../01-pham-vi-du-an/)) & Hạ tầng mã nguồn ([`../../../src/docker-compose.yml`](../../../src/docker-compose.yml), [`../../../src/.env.example`](../../../src/.env.example))
  - Kho GitHub & Bảng quản trị: Issues `#1`–`#23`, 06 Milestones `Sprint 1`–`Sprint 6` tại `https://github.com/Tanne55/project-qldacnttt/issues` và GitHub Projects tại `https://github.com/users/Tanne55/projects/5`

---

## 1. Bảng Tự Kiểm Tra (Self-Audit) 15 Tiêu Chí Chuẩn (`C01`–`C15`)

### Nhóm A — Kiểm tra phạm vi và độ bao phủ ước lượng

- [x] **C01.** 100% gói công việc WBS Cấp 3 (In-Scope) và GitHub Issues tương ứng đều có dòng ước lượng nguồn lực (không bỏ sót gói nào).
  - **Minh chứng / Vị trí đối chiếu:** Đối chiếu 1–1 giữa cây WBS trong [`../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md`](../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md) (Mục 1 & Mục 2: **23/23 gói** từ `1.1.1` đến `1.6.4`), danh sách **23/23 GitHub Issues (`#1`–`#23`)** trên repo `Tanne55/project-qldacnttt` và bảng ước lượng PERT tại [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) (**Mục 2.1**, dòng `1.1.1` → `1.6.4`, tổng cơ sở `E = 431.0 giờ`). Không bỏ sót bất kỳ gói công việc nào.

- [x] **C02.** Đã tính đủ các **công việc ẩn thường bị bỏ quên**: họp nhóm định kỳ, thu thập/làm sạch dữ liệu, tích hợp hệ thống, kiểm thử, sửa lỗi (bug fixing), viết báo cáo NCKH và chuẩn bị slide bảo vệ.
  - **Minh chứng / Vị trí đối chiếu:** Quy ước và định lượng tường minh tại [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) (**Mục 1.2 & Mục 2.5**):
    1. *Họp định kỳ đầu/cuối 6 Sprint (12 buổi), quản lý rủi ro & Change Request:* Gói `1.1.3` (`#3` — `E = 24.0h`).
    2. *Thiết lập môi trường Git workflow & Docker Compose 6 dịch vụ:* Gói `1.1.2` (`#2` — `E = 12.0h`).
    3. *Thu thập, ẩn danh, làm sạch 15–20 báo cáo mẫu (Gold Dataset) & 5 vòng tinh chỉnh prompt:* Gói `1.6.2` (`#21` — `E = 25.0h`) và kho Rubric Khoa `1.4.3` (`#14` — `E = 15.0h`).
    4. *Tích hợp liên dịch vụ Core Web (`:4000`) ↔ AI Service (`:8000`) ↔ Qdrant/Redis, kiểm thử & sửa lỗi (bug fixing):* Tính trong `1.4.1`–`1.5.4`, kiểm thử tự động `1.6.1` (`#20` — `E = 19.0h`) và kiểm thử tải `1.6.3` (`#22` — `E = 15.0h`).
    5. *Tổ chức UAT Pilot, viết HDSD 3 vai trò, viết báo cáo tổng kết NCKH, chuẩn bị slide và kịch bản bảo vệ:* Gói `1.6.4` (`#23` — `E = 29.0h`).

- [x] **C03.** Tuyệt đối không đưa hạng mục thuộc danh sách **Out-of-Scope** (Task 01) vào bảng ước lượng.
  - **Minh chứng / Vị trí đối chiếu:** Đã rà soát toàn bộ 23 dòng ước lượng nhân sự & dự toán hạ tầng/API trong [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) đối chiếu với **Mục 2.2 (`W-01`..`W-06`)** của [`../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md`](../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md): **0 giờ công và 0 VNĐ** dành cho Voice/Video/Avatar 3D (`W-01`), Code Execution Sandbox (`W-02`), chống đạo văn Internet (`W-03`), tích hợp ERP/SSO hai chiều (`W-04`), Mobile Native / Multi-tenant SaaS (`W-05`) hay thuê GPU để tự train/fine-tune LLM riêng (`W-06`).

- [x] **C04.** Đã tách bạch và ước lượng đủ cả nguồn lực nhân sự (Human) lẫn phi nhân sự (Hạ tầng/GPU, Phần mềm/API, Dữ liệu, Ngân sách); sử dụng đơn vị đo thống nhất toàn bảng.
  - **Minh chứng / Vị trí đối chiếu:**
    - Phân loại đủ **4 nhánh RBS** tại [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) (**Mục 1, Mục 1.1–1.4**): Nhân lực (`person-hours`), Hạ tầng `HW-01..HW-02` (`máy / vCPU / GB RAM / tháng`), Phần mềm–API–Dữ liệu `SW-01..SW-03`, `API-01..API-02`, `DT-01..DT-03` (`tài khoản / container / 1M tokens / tệp báo cáo`), Ngân sách (`USD` & `VNĐ` theo tỷ giá thống nhất `1 USD = 25.400 VNĐ`).
    - Định lượng chi tiết tại [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md): Nhân lực ở **Mục 2** (`431.0 person-hours` cơ sở); Phi nhân sự & tiền mặt thực chi ở **Mục 3** (`$12.30 = 312.420 VNĐ` Phương án A / `512.420 VNĐ` Phương án B); Nhân công quy đổi học thuật tách riêng ở **Mục 4** (`35.736.250 VNĐ`).

---

### Nhóm B — Kiểm tra phương pháp và độ tin cậy số liệu

- [x] **C05.** Mọi gói công việc WBS Cấp 3 đều áp dụng ước lượng 3 điểm PERT thỏa mãn `O <= M <= P` và tính chính xác `E = (O + 4M + P) / 6`, `sigma = (P - O) / 6`.
  - **Minh chứng / Vị trí đối chiếu:** Kiểm tra số học 23/23 dòng tại **Mục 2.1 & Mục 2.2** của [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md):
    - 100% gói thỏa mãn `O < M < P` (tổng `O = 302h`, `M = 412h`, `P = 636h`).
    - Tổng `E = (302 + 4×412 + 636) / 6 = 2586 / 6 = 431.0h` khớp tuyệt đối với tổng cộng dồn Bottom-Up 6 nhóm WBS Cấp 2 (`52.0 + 55.0 + 82.0 + 74.0 + 80.0 + 88.0 = 431.0h`) và tổng phân bổ 4 thành viên (`92.5 + 137.5 + 107.0 + 94.0 = 431.0h`).
    - Độ lệch chuẩn từng gói `SD = (P - O)/6` tính đúng tới 2 chữ số thập phân; độ lệch chuẩn toàn dự án tính chuẩn xác theo căn bậc hai tổng phương sai: `SD_dự_án = sqrt(142.11) = 11.92h` (không mắc lỗi cộng tuyến tính `SD`).

- [x] **C06.** Các gói công việc có độ bất định cao (`sigma` lớn hoặc chênh lệch `P - O` lớn) đã được đánh dấu cảnh báo rủi ro tiến độ.
  - **Minh chứng / Vị trí đối chiếu:** Đánh dấu cờ **`⚠️ Cao / Rất cao`** tại **Mục 2.5** của [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) và phân tích xử lý nút thắt tại **Mục 1.3** của [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md) cho **07 gói có `SD >= 3.00h` (`P - O` từ `18h` đến `22h`)**: `1.4.1` (`#12`), `1.4.2` (`#13`), `1.4.4` (`#15`), `1.5.1` (`#16`), `1.5.2` (`#17`), `1.6.2` (`#21`) cùng mức `SD = 3.00h`, và `1.6.4` (`#23`) cao nhất với `SD = 3.67h` (`P - O = 22h`).

- [x] **C07.** Có cột hoặc mục giải trình **Cơ sở ước lượng (Basis of Estimates)** rõ ràng (không điền số tròn cảm tính thiếu căn cứ).
  - **Minh chứng / Vị trí đối chiếu:**
    - Giải trình định lượng cho toàn bộ **23/23 gói WBS** tại **Mục 2.5** của [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) dựa trên quy mô kỹ thuật cụ thể: baseline thực tế gói `#2` (6 Docker containers, 5 bảng SQL nền), số lượng yêu cầu (`20 F + 7 NF`), số màn hình UI (`12–14 màn hình`), kích thước báo cáo (`50–100 trang <= 20MB`, `< 60s`), số lượng test cases (`35–45 tests`), quy mô Gold Dataset (`15–20 báo cáo × 5 vòng`), Load Test (`30–50 user`) và UAT (`10–15 SV, 3–5 GV`).
    - Giải trình định lượng token AI API tại **Mục 3.1 & Mục 3.2** của [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) (`~20.000 input + ~3.000 output tokens/phiên`, `$0.0048/phiên`, tổng cơ sở `$10.25`).

- [x] **C08.** Quỹ giờ làm việc áp dụng hệ số hiệu suất thực tế (`Focus Factor` 0.70–0.80), không giả định năng suất 100%; khoản **dự phòng rủi ro (10%–20%)** được tách thành dòng riêng, không giấu đệm tùy tiện.
  - **Minh chứng / Vị trí đối chiếu:**
    - `Focus Factor` áp dụng trong khung chuẩn `0.70–0.80` tại **Mục 1.1 & Mục 3.2** của [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md): `0.75` cho Tân, Luân, Huy và `0.80` cho Dũng (trung bình nhóm `0.76`).
    - Quỹ dự phòng rủi ro (**Contingency Reserve**) được tách thành dòng độc lập ở cả bảng giờ công (**Mục 2.1** Tệp `02`: **`15% × 431.0h = 64.65h`**, nâng tổng kế hoạch lên `495.65h`), bảng ngân sách AI API (**Mục 3.2** Tệp `02`: **`20% × $10.25 = $2.05` / `52.070 VNĐ`**) và bảng nhân công quy đổi (**Mục 4.1** Tệp `02`: **`15% = 4.661.250 VNĐ`**).

---

### Nhóm C — Kiểm tra đánh giá năng lực thực tế và cân bằng nguồn lực

- [x] **C09.** Quỹ giờ khả dụng (`Available Hours`) của từng thành viên đã trừ lịch học chính khóa, lịch thi giữa kỳ/cuối kỳ và lịch bận cá nhân.
  - **Minh chứng / Vị trí đối chiếu:** Tính toán chi tiết theo 3 giai đoạn tại **Mục 3.1 & Mục 3.2** của [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md): Đã trừ lịch học chính khóa (`18–22h/tuần`), trừ thêm lịch **thi giữa kỳ** ở `Sprint 3–4` (`-3h/tuần = -12h/người`) và lịch **thi cuối kỳ** ở `Sprint 5–6` (`-4h/tuần = -16h/người`) trước khi nhân `Focus Factor`, cho ra tổng `Available Hours` thực tế toàn nhóm là **`601.6 giờ`** (`S1–2: 229.0h` → `S3–4: 192.4h` → `S5–6: 180.2h`).

- [x] **C10.** Sau khi cân bằng tải, **không có thành viên nào bị quá tải (`Utilization > 100%`)** và chênh lệch `Utilization %` giữa thành viên cao nhất và thấp nhất ở mức hợp lý (khuyến nghị `<= 20%`).
  - **Minh chứng / Vị trí đối chiếu:** Xem bảng đối chiếu **Trước vs. Sau điều chỉnh** tại **Mục 4.1 (`ADJ-01`..`ADJ-06`) & Mục 4.2** của [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md):
    - Đã xử lý triệt để điểm quá tải `114.0%` của Phạm Anh Dũng ở `Sprint 3–4` xuống còn **`80.0%`** và giảm tải cận biên `96.5%` của Nguyễn Thế Luân ở `Sprint 1–2` xuống còn **`84.2%`** (**`0` thành viên `> 100%`** ở mọi giai đoạn).
    - Trên toàn dự án 12 tuần, `Utilization %` cơ sở của 4 thành viên lần lượt là: Dũng `73.4%`, Luân `72.7%`, Huy `70.9%`, Tân `69.1%` → **Chênh lệch `Max – Min = 4.3%` (`<= 20%`)**; ngay cả ở giai đoạn căng nhất `Sprint 3–4`, chênh lệch `Max – Min` giảm từ `76.2%` xuống chỉ còn **`16.7%` (`<= 20%`)**. Khi cộng thêm `15%` dự phòng, cả 4 thành viên đều đạt `79.5% – 84.4%` (`<= 85%`).

- [x] **C11.** Đã hoàn thành **Skill Matrix**, chỉ rõ các **Skill Gap** và **Single Point of Failure**, kèm phương án đào tạo/dự phòng cụ thể.
  - **Minh chứng / Vị trí đối chiếu:**
    - **Skill Matrix** thang 1–5 cho 08 nhóm kỹ năng cốt lõi (`S01–S08`) của 04 thành viên tại **Mục 2.1 & Mục 2.2** của [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md).
    - Phân tích **04 Skill Gap (`SG-01`..`SG-04`)** và **03 điểm nghẽn đơn điểm (`SPOF-01`..`SPOF-03`)** tại **Mục 2.1 & Mục 2.2** của [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md), kèm biện pháp cụ thể: ghép cặp *Pair Work* Dũng – Luân ở `1.4.1`, `1.4.2`, `1.4.4` (`+7.0h` chuyển giao Qdrant/Retriever cho Luân làm Backup `SPOF-01`), walkthrough Docker `1.5h` cho cả nhóm, chốt sớm hợp đồng SSE cho Huy (`SPOF-02`) và cơ chế đồng phụ trách Tân – Luân cho Gold Dataset/CR (`SPOF-03`).

- [x] **C12.** Đã đánh giá tính khả thi của dữ liệu, cấu hình phần cứng/Cloud và chi phí; có phương án dự phòng miễn phí/khả thi nếu vượt hạn mức.
  - **Minh chứng / Vị trí đối chiếu:** Trình bày đầy đủ tại **Mục 3 (`3.1`, `3.2`, `3.3`)** của [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md) và **Mục 5** của [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md):
    - *Dữ liệu:* 15–20 báo cáo PDF/DOCX text-selectable `<= 20MB` ẩn danh hợp pháp + fallback kho báo cáo công khai CNTT nếu Khoa gửi chậm.
    - *Phần cứng:* 6 container Docker chỉ chiếm `2.0–3.0 GB RAM` (chạy tốt trên laptop `8–16 GB RAM` của 4 thành viên, không cần GPU rời).
    - *Chi phí & Phương án miễn phí thay thế:* Ngân sách thực chi thấp (`78.105 – 128.105 VNĐ/người`), kiểm soát bởi Quota `3 lượt/ngày` & `8.000 token/phiên`, sẵn sàng chuyển qua Model Adapter (`NF-07`) sang **Gemini Free Tier / Groq Free Tier / Ollama local**, embedding miễn phí **`sentence-transformers`** và hosting qua **Cloudflare Tunnel** miễn phí.

---

### Nhóm D — Kiểm tra tính đồng bộ với GitHub Projects và kỷ luật Git

- [x] **C13.** Trường `Estimate` và `Start Date`/`Target Date` trên **GitHub Projects** (Task 02) đã được cập nhật khớp với kết quả PERT sau cân bằng tải.
  - **Minh chứng / Vị trí đối chiếu:** Đã lập bảng ánh xạ tại **Mục 5** của [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md) và **đồng bộ trực tiếp lên GitHub** (`https://github.com/Tanne55/project-qldacnttt/issues` & Project `#5` `https://github.com/users/Tanne55/projects/5`) cho toàn bộ **23/23 Issues (`#1`–`#23`)** và **06 Milestones (`Sprint 1`–`Sprint 6`)**: cập nhật `Estimate` (`PERT E`), lịch `Start Date` → `Target Date` (`07/12/2026` → `28/02/2027`, bao gồm các gói giãn tiến độ `#10` sang `Sprint 3` và `#21` sang `Sprint 5`) cùng danh sách `Assignees` mới sau cân bằng tải (xem bảng đối chiếu chi tiết tại **Mục 3** bên dưới).

- [x] **C14.** 100% thành viên có tên trong `danhsachnhom.md` tự tham gia ước lượng phần việc của mình và có ít nhất **01 commit** mang mã `[task03]` từ tài khoản GitHub cá nhân.
  - **Minh chứng / Vị trí đối chiếu:** Đối chiếu [`../../../danhsachnhom.md`](../../../danhsachnhom.md) (nhóm gồm **04 thành viên** chính thức) với lịch sử `git log` trên nhánh `nhom01-66httt1`: cả **04/04 thành viên (100%)** đều trực tiếp ước lượng cụm gói WBS phụ trách và thực hiện commit mang nhãn `[task03]` bằng đúng tài khoản & email GitHub cá nhân (xem bảng mã commit tại **Mục 4** bên dưới).

- [x] **C15.** Không commit vào nhánh `main`, không sửa tệp gốc (`README.md`, `.gitignore`, `_template_nhom/`), không đẩy tệp rác (`~$*`, `*.zip`, `node_modules/`...).
  - **Minh chứng / Vị trí đối chiếu:** Toàn bộ thao tác thực hiện trên nhánh riêng `nhom01-66httt1` của kho Fork `Tanne55/project-qldacnttt` bằng lệnh `git add nhom01-66httt1/`; nhánh `main` giữ nguyên trạng thái gốc (`c295a41`), không chạm vào `README.md` gốc, `.gitignore` gốc hay `_template_nhom/`, và không có bất kỳ tệp tạm/tệp rác nào trong lịch sử commit.

---

## 2. Ma Trận Đối Chiếu Khớp Số Học Chéo Giữa Các Tài Liệu (`01` ↔ `02` ↔ `03` ↔ GitHub)

| Chỉ số kiểm soát | Tệp `01` (RBS & Capacity) | Tệp `02` (PERT & Dự toán) | Tệp `03` (Đánh giá & Cân bằng) | GitHub Issues / Projects | Kết luận Audit |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Quy mô nhân sự chính thức** | `04 thành viên` | `04 thành viên` | `04 thành viên` | `4 tài khoản Assignees` | **Khớp 100%** |
| **Số gói WBS Cấp 3 / Issues** | Tham chiếu `23 gói` | `23 gói` (`1.1.1`–`1.6.4`) | `23 gói` (`1.1.1`–`1.6.4`) | `23 Issues` (`#1`–`#23`) | **Khớp 100%** |
| **Tổng quỹ giờ khả dụng (`Available`)** | **`601.6h`** (`229.0 + 192.4 + 180.2`) | **`601.6h`** | **`601.6h`** | — | **Khớp 100%** |
| **Ngưỡng trần an toàn (`85% Avail`)** | **`511.4h`** | **`511.4h`** | **`511.4h`** | — | **Khớp 100%** |
| **Tổng nỗ lực cơ sở (`PERT E`)** | — | **`431.0h`** (`SD = 11.92h`) | **`431.0h`** (Trước & Sau ĐC) | Tổng `Estimate = 431.0h` | **Khớp 100%** |
| **Quỹ dự phòng giờ công (`15% E`)** | Quy ước `15%` | **`64.65h`** → Tổng **`495.65h`** | **`64.65h`** → Tổng **`495.65h`** | — | **Khớp 100%** |
| **Giờ phân bổ sau cân bằng (4 TV)** | — | *(Trước ĐC: `92.5 / 137.5 / 107.0 / 94.0`)* | **Tân `97.5h` · Dũng `124.5h` · Luân `109.0h` · Huy `100.0h`** | Khớp tổng giờ trên 23 Issues | **Khớp 100%** |
| **Ngân sách AI API thực chi (có `20%` DP)** | Khung `$10–$15` (`254k–381k VNĐ`) | **`$12.30` (`312.420 VNĐ`)** | **`312.420 VNĐ`** (PA A) / **`512.420 VNĐ`** (PA B) | — | **Khớp 100%** |

---

## 3. Bảng Kết Quả Đồng Bộ 23 Issues & 06 Milestones Trên GitHub (`C13`)

Lịch dự án 12 tuần được neo từ ngày khởi tạo backlog `07/12/2026` (Thứ Hai Tuần 1) đến `28/02/2027` (Chủ Nhật Tuần 12), đồng bộ trực tiếp lên `https://github.com/Tanne55/project-qldacnttt/issues` và bảng GitHub Projects `#5`:

| Issue | Mã WBS | Milestone gắn trên GitHub | `Start Date` | `Target Date` | `Estimate` (`E`) | Giờ sau cân bằng (`Tân / Dũng / Luân / Huy`) | GitHub Assignees đã đồng bộ |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| `#1` | `1.1.1` | `Sprint 1 (Tuần 1–2)` | `2026-12-07` | `2026-12-20` | `16.0h` | `6.0 / 3.0 / 3.5 / 3.5` | `Tanne55`, `AnhDungz6`, `nguyentheluan608`, `huyhayhoi123` |
| `#2` | `1.1.2` | `Sprint 1 (Tuần 1–2)` | `2026-12-07` | `2026-12-20` | `12.0h` | `1.0 / 8.0 / 1.5 / 1.5` | `AnhDungz6`, `nguyentheluan608`, `huyhayhoi123`, `Tanne55` |
| `#3` | `1.1.3` | `Sprint 6 (Tuần 11–12)` *(Xuyên suốt S1–6)* | `2026-12-07` | `2027-02-28` | `24.0h` | `15.0 / 3.0 / 6.0 / 0.0` | `Tanne55`, `nguyentheluan608`, `AnhDungz6` |
| `#4` | `1.2.1` | `Sprint 1 (Tuần 1–2)` | `2026-12-07` | `2026-12-20` | `19.0h` | `12.5 / 2.0 / 2.5 / 2.0` *(`ADJ-01`)* | `Tanne55`, `nguyentheluan608`, `AnhDungz6`, `huyhayhoi123` |
| `#5` | `1.2.2` | `Sprint 1 (Tuần 1–2)` | `2026-12-07` | `2026-12-20` | `17.0h` | `1.5 / 10.5 / 3.0 / 2.0` | `AnhDungz6`, `nguyentheluan608`, `huyhayhoi123`, `Tanne55` |
| `#6` | `1.2.3` | `Sprint 1 (Tuần 1–2)` | `2026-12-07` | `2026-12-20` | `19.0h` | `2.0 / 1.5 / 2.0 / 13.5` | `huyhayhoi123`, `Tanne55`, `nguyentheluan608`, `AnhDungz6` |
| `#7` | `1.3.1` | `Sprint 2 (Tuần 3–4)` | `2026-12-14` | `2026-12-27` | `16.0h` | `1.0 / 2.5 / 6.5 / 6.0` | `nguyentheluan608`, `huyhayhoi123`, `AnhDungz6`, `Tanne55` |
| `#8` | `1.3.2` | `Sprint 2 (Tuần 3–4)` | `2026-12-14` | `2027-01-03` | `15.0h` | `2.0 / 2.0 / 7.0 / 4.0` | `nguyentheluan608`, `huyhayhoi123`, `AnhDungz6`, `Tanne55` |
| `#9` | `1.3.3` | `Sprint 2 (Tuần 3–4)` | `2026-12-21` | `2027-01-03` | `17.0h` | `1.5 / 2.0 / 6.5 / 7.0` | `huyhayhoi123`, `nguyentheluan608`, `AnhDungz6`, `Tanne55` |
| `#10` | `1.3.4` | `Sprint 3 (Tuần 5–6)` *(Giãn `ADJ-02`)* | `2026-12-21` | `2027-01-10` | `15.0h` | `1.5 / 2.5 / 7.0 / 4.0` *(`ADJ-02`)* | `nguyentheluan608`, `huyhayhoi123`, `AnhDungz6`, `Tanne55` |
| `#11` | `1.3.5` | `Sprint 5 (Tuần 9–10)` | `2027-02-01` | `2027-02-14` | `19.0h` | `2.0 / 2.5 / 7.5 / 7.0` | `nguyentheluan608`, `huyhayhoi123`, `AnhDungz6`, `Tanne55` |
| `#12` | `1.4.1` | `Sprint 2 (Tuần 3–4)` | `2026-12-21` | `2027-01-03` | `21.0h` | `1.0 / 15.0 / 5.0 / 0.0` | `AnhDungz6`, `nguyentheluan608`, `Tanne55` |
| `#13` | `1.4.2` | `Sprint 3 (Tuần 5–6)` | `2026-12-28` | `2027-01-17` | `19.0h` | `1.0 / 10.0 / 8.0 / 0.0` *(`ADJ-03`)* | `AnhDungz6`, `nguyentheluan608`, `Tanne55` |
| `#14` | `1.4.3` | `Sprint 2 (Tuần 3–4)` | `2026-12-21` | `2027-01-03` | `15.0h` | `3.5 / 4.0 / 5.5 / 2.0` | `nguyentheluan608`, `AnhDungz6`, `Tanne55`, `huyhayhoi123` |
| `#15` | `1.4.4` | `Sprint 3 (Tuần 5–6)` | `2027-01-04` | `2027-01-17` | `19.0h` | `1.0 / 11.0 / 7.0 / 0.0` *(`ADJ-03`)* | `AnhDungz6`, `nguyentheluan608`, `Tanne55` |
| `#16` | `1.5.1` | `Sprint 3 (Tuần 5–6)` | `2027-01-04` | `2027-01-17` | `25.0h` | `1.5 / 6.5 / 3.0 / 14.0` *(`ADJ-04`)* | `huyhayhoi123`, `AnhDungz6`, `nguyentheluan608`, `Tanne55` |
| `#17` | `1.5.2` | `Sprint 4 (Tuần 7–8)` | `2027-01-18` | `2027-01-31` | `23.0h` | `6.0 / 8.5 / 3.5 / 5.0` *(`ADJ-05`)* | `AnhDungz6`, `Tanne55`, `huyhayhoi123`, `nguyentheluan608` |
| `#18` | `1.5.3` | `Sprint 5 (Tuần 9–10)` | `2027-02-01` | `2027-02-14` | `15.0h` | `1.0 / 3.5 / 3.5 / 7.0` | `huyhayhoi123`, `AnhDungz6`, `nguyentheluan608`, `Tanne55` |
| `#19` | `1.5.4` | `Sprint 5 (Tuần 9–10)` | `2027-02-01` | `2027-02-14` | `17.0h` | `2.0 / 8.0 / 1.5 / 5.5` *(`ADJ-06`)* | `AnhDungz6`, `huyhayhoi123`, `nguyentheluan608`, `Tanne55` |
| `#20` | `1.6.1` | `Sprint 4 (Tuần 7–8)` | `2027-01-18` | `2027-01-31` | `19.0h` | `5.5 / 1.5 / 4.5 / 7.5` *(`ADJ-05`)* | `huyhayhoi123`, `Tanne55`, `nguyentheluan608`, `AnhDungz6` |
| `#21` | `1.6.2` | `Sprint 5 (Tuần 9–10)` *(Giãn `ADJ-06`)* | `2027-01-18` | `2027-02-07` | `25.0h` | `13.0 / 5.0 / 7.0 / 0.0` *(`ADJ-06`)* | `Tanne55`, `nguyentheluan608`, `AnhDungz6` |
| `#22` | `1.6.3` | `Sprint 5 (Tuần 9–10)` | `2027-02-01` | `2027-02-14` | `15.0h` | `4.0 / 6.0 / 2.5 / 2.5` *(`ADJ-06`)* | `AnhDungz6`, `Tanne55`, `huyhayhoi123`, `nguyentheluan608` |
| `#23` | `1.6.4` | `Sprint 6 (Tuần 11–12)` | `2027-02-15` | `2027-02-28` | `29.0h` | `12.0 / 6.0 / 5.0 / 6.0` | `Tanne55`, `AnhDungz6`, `huyhayhoi123`, `nguyentheluan608` |
| **TỔNG** | **23 gói** | **06 Milestones (`S1`–`S6`)** | **`2026-12-07`** | **`2027-02-28`** | **`431.0h`** | **`97.5 / 124.5 / 109.0 / 100.0`** | **Đồng bộ 100% với RACI sau cân bằng** |

---

## 4. Xác Nhận Tỷ Lệ Tham Gia & Kỷ Luật Git Của 04 Thành Viên (`C14`, `C15`)

| STT | Họ và Tên | Mã SV | Tài khoản GitHub & Email Commit | Phần việc tham gia ước lượng & Tệp chủ trì trong Task 03 | Minh chứng Commit `[task03]` trên nhánh `nhom01-66httt1` |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | **Nguyễn Thế Luân** | `2451160809` | `nguyentheluan608`<br>`nguyentheluan200306@gmail.com` | Ước lượng cụm Core Web & Kho Rubric (`1.3.1`–`1.3.5`, `1.4.3`); chủ trì [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) | `d9dae37` — `docs(nhom01-66httt1): [task03] xay dung RBS, skill matrix va quy gio kha dung 4 thanh vien` |
| 2 | **Trịnh Quang Huy** | `2451160792` | `huyhayhoi123`<br>`tocgiohuy@gmail.com` | Ước lượng cụm UI/UX, Streaming UI, Quota/History & Load Test (`1.2.3`, `1.5.1`, `1.5.3`, `1.5.4`, `1.6.3`); chủ trì [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) | `98bce63` — `docs(nhom01-66httt1): [task03] lap bang uoc luong PERT 3 diem va du toan chi phi ha tang` |
| 3 | **Phạm Anh Dũng** | `2451160762` | `AnhDungz6`<br>`phamanhdungz1210@gmail.com` | Ước lượng cụm Hạ tầng, Kiến trúc, AI/RAG Pipeline & Guardrails (`1.1.2`, `1.2.2`, `1.4.1`, `1.4.2`, `1.4.4`, `1.5.2`, `1.6.1`); chủ trì [`03_danh_gia_va_can_bang_nguon_luc.md`](./03_danh_gia_va_can_bang_nguon_luc.md) | `e4837c1` — `docs(nhom01-66httt1): [task03] danh gia utilization, skill gap, SPOF va can bang tai nguon luc` |
| 4 | **Nguyễn Duy Tân** *(Nhóm trưởng)* | `2451160825` | `Tanne55`<br>`ngtanpqkg2020@gmail.com` | Ước lượng cụm QLDA, SRS, Gold Dataset & UAT (`1.1.1`, `1.1.3`, `1.2.1`, `1.6.2`, `1.6.4`); rà soát `C06/C07`, đồng bộ 23 Issues/Milestones GitHub & chủ trì [`04_checklist_kiem_tra_uoc_luong.md`](./04_checklist_kiem_tra_uoc_luong.md) | Commit hiện tại — `docs(nhom01-66httt1): [task03] hoan thien checklist 15 tieu chi va dong bo github projects` |

> **Kết luận nghiệm thu nội bộ:** Bộ hồ sơ Nhiệm vụ 03 của nhóm `nhom01-66httt1` đã hoàn thành **15/15 tiêu chí (`C01`–`C15`)**, số liệu khớp tuyệt đối giữa 4 tài liệu và GitHub Issues/Milestones, sẵn sàng phục vụ nghiệm thu học phần.
