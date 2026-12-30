# 02. Dự Toán Chi Phí (BAC), Quản Trị Giá Trị Đạt Được (EVM) & Sổ Đăng Ký Rủi Ro (Risk Register)

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** Quản lý Dự án CNTT (`CSE392` — Lớp `66HTTT1`)
- **Người phụ trách:** Phạm Anh Dũng (`2451160762` — `AnhDungz6` — Tech Lead / Dev chính / AI-RAG)
- **Issues phụ trách:** [`#26`](https://github.com/Tanne55/project-qldacnttt/issues/26) (`[FINAL-03]`), [`#32`](https://github.com/Tanne55/project-qldacnttt/issues/32) (`[RISK-01]`), [`#33`](https://github.com/Tanne55/project-qldacnttt/issues/33) (`[RISK-02]`)
- **Nguồn số liệu đầu vào (đã khóa tại Tệp 01):**
  - [`01_tong_hop_du_an_va_baseline.md`](./01_tong_hop_du_an_va_baseline.md) (Scope: `23` gói WBS `1.1.1`–`1.6.4`; Resource: `431.0h` PERT sau cân bằng; Schedule: `77 ngày` lịch / `06` Sprint Milestones).
  - [`../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md) & [`04_checklist_kiem_tra_uoc_luong.md`](../03-uoc-luong-nguon-luc/04_checklist_kiem_tra_uoc_luong.md) (phân bổ giờ sau cân bằng từng thành viên cho 23 gói).
  - [`../04-lich-bieu-va-duong-gang/03_bieu_do_gantt_va_toi_uu_tien_do.md`](../04-lich-bieu-va-duong-gang/03_bieu_do_gantt_va_toi_uu_tien_do.md) (phân bổ 23 gói theo 6 Sprint Milestones `M1`–`M6` & phương án nén tiến độ).

---

## 1. Dự Toán Chi Phí Dự Án, Tổng Ngân Sách (BAC) & Phân Bổ Giá Trị Kế Hoạch (`PV`)

### 1.1. Nguyên tắc lập dự toán thương mại cho Đồ án Cuối kỳ & Gói thầu (HSMT)
- **Kế thừa chặt chẽ khối lượng `431.0 giờ công` PERT** sau cân bằng tải từ Task 03 (không thay đổi giờ công từng thành viên: Tân `97.5h`, Dũng `124.5h`, Luân `109.0h`, Huy `100.0h`).
- **Đơn giá nhân công thị trường CNTT (khung `150.000 – 250.000 VNĐ/giờ`):** Áp dụng đơn giá thị trường dự án CNTT (thay cho đơn giá sinh viên thực hành ở Task 03) nhằm làm cơ sở thống nhất cho bài toán **EVM** và **Giá gói thầu (`BAC`)** ở [`04_ho_so_goi_thau_rut_gon.md`](./04_ho_so_goi_thau_rut_gon.md).
- **Chi phí phi nhân sự (Hạ tầng / Cloud / AI API / UAT):** Bao gồm toàn bộ chi phí thuê VPS Staging & Pilot 3 tháng, dịch vụ AI API (`gpt-4o-mini`, `text-embedding-3-small`, `gpt-4o` AI Eval ở quy mô vận hành & đánh giá đa vòng), tên miền/SSL và tổ chức nghiệm thu UAT Pilot. *(Ghi chú: mức thực chi tối thiểu của nhóm sinh viên tự triển khai ở Task 03 là `312.420 – 512.420 VNĐ`.)*
- **Quỹ dự phòng rủi ro (`Contingency Reserve`):** Trích lập **`10%`** trên tổng chi phí trực tiếp (nhân công + phi nhân sự) thành dòng tách biệt để hình thành **Tổng ngân sách dự án (`BAC`)**.

### 1.2. Bảng dự toán chi phí nhân công trực tiếp (`431.0 giờ` PERT)

| STT | Thành viên | Vai trò trong dự án | Giờ công PERT sau cân bằng (`h`) | Đơn giá thị trường (`VNĐ/giờ`) | Thành tiền (`VNĐ`) | Tỷ trọng nhân công |
| :-: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | **Nguyễn Duy Tân** (`Tanne55`) | PM / BA / QA / AI Eval | `97.5` | `200.000` | `19.500.000` | `21.56%` |
| 2 | **Phạm Anh Dũng** (`AnhDungz6`) | Tech Lead / AI-RAG / Backend | `124.5` | `250.000` | `31.125.000` | `34.42%` |
| 3 | **Nguyễn Thế Luân** (`nguyentheluan608`) | Core Web Backend / BA / RAG Backup | `109.0` | `200.000` | `21.800.000` | `24.11%` |
| 4 | **Trịnh Quang Huy** (`huyhayhoi123`) | UI/UX / Frontend Dev / QA | `100.0` | `180.000` | `18.000.000` | `19.91%` |
| — | **TỔNG NHÂN CÔNG TRỰC TIẾP** | **04 thành viên (23/23 gói WBS)** | **`431.0`** | **TB `209.803`** | **`90.425.000`** | **`100.00%`** |

### 1.3. Bảng tổng hợp dự toán chi phí phi nhân sự & Tổng ngân sách (`BAC`)

| Hạng mục chi phí | Chi tiết cấu thành & Diễn giải định mức | Thành tiền (`VNĐ`) | Tỷ trọng (`% BAC`) |
| :--- | :--- | :---: | :---: |
| **A. Chi phí nhân công trực tiếp** | `431.0 giờ` PERT sau cân bằng (`Tân 97.5h`, `Dũng 124.5h`, `Luân 109.0h`, `Huy 100.0h`) | **`90.425.000`** | `87.45%` |
| **B. Chi phí Hạ tầng, Cloud, AI API & Triển khai** | Tổng hợp 04 khoản mục phi nhân sự phục vụ 12 tuần (06 Sprint): | **`3.575.000`** | `3.46%` |
| &nbsp;&nbsp;• `B1.` Hạ tầng Cloud VPS Staging & Pilot | Thuê `01` VPS `4 vCPU / 8 GB RAM / 60 GB SSD` + Snapshot Backup (`500.000 VNĐ/tháng × 3 tháng`, phân bổ `250.000 VNĐ/Sprint`) | `1.500.000` | `1.45%` |
| &nbsp;&nbsp;• `B2.` Dịch vụ AI API (LLM & Embedding) | `gpt-4o-mini`, `text-embedding-3-small`, `gpt-4o` (AI Eval đa vòng, Load Test `30–50` user, UAT Pilot & tái index — `~$47.2` thương mại; mức SV tối thiểu ở Task 03 là `312.420 VNĐ`) | `1.200.000` | `1.16%` |
| &nbsp;&nbsp;• `B3.` Tên miền, SSL & Tổ chức UAT Pilot | Tên miền `.vn`/`.io` + cấu hình SSL/Email (`325.000 VNĐ` ở Sprint 1) + in ấn tài liệu HDSD, phiếu khảo sát UAT cho `10–15` SV & `3–5` GV (`550.000 VNĐ` ở Sprint 6) | `875.000` | `0.85%` |
| &nbsp;&nbsp;• `B4.` Phần mềm & CSDL mã nguồn mở | `Git/GitHub`, `Docker`, `Node.js/Express`, `Python/FastAPI`, `Vite`, `PostgreSQL 16`, `Redis 7`, `Qdrant` (OSS / Free Tier) | `0` | `0.00%` |
| **C. TỔNG CHI PHÍ TRỰC TIẾP (`A + B`)** | **Chi phí cơ sở cho toàn bộ 23 gói WBS In-Scope** | **`94.000.000`** | **`90.91%`** |
| **D. Quỹ dự phòng rủi ro (`Contingency Reserve 10%`)** | `10% × 94.000.000 VNĐ` — dự phòng biến động token AI, xử lý rủi ro kỹ thuật RAG/Guardrails & nén tiến độ | **`9.400.000`** | **`9.09%`** |
| **E. TỔNG NGÂN SÁCH DỰ ÁN — `BAC` (`C + D`)** | **Budget at Completion (khóa làm Giá gói thầu tại Tệp `04_ho_so_goi_thau_rut_gon.md`)** | **`103.400.000`** | **`100.00%`** |

### 1.4. Phân bổ Giá trị Kế hoạch (`PV`) theo 06 Sprint Milestones (`M1`–`M6`)

> **Quy tắc phân bổ Bottom-Up 100% khớp WBS:**
> - Toàn bộ `22` gói công việc theo giai đoạn được tính đúng chi phí nhân công từ giờ sau cân bằng từng thành viên và gán đúng vào Milestone (`M1`–`M6`) theo [`03_bieu_do_gantt_va_toi_uu_tien_do.md`](../04-lich-bieu-va-duong-gang/03_bieu_do_gantt_va_toi_uu_tien_do.md) (Mục 3).
> - Riêng gói giám sát xuyên suốt **`1.1.3`** (`24.0h`: Tân `15.0h`, Dũng `3.0h`, Luân `6.0h` = `4.950.000 VNĐ`) được chia đều cho 6 Sprint: **`4.0h/Sprint`** (`825.000 VNĐ/Sprint`).
> - Dự phòng `10%` phân bổ tỷ lệ thuận theo chi phí trực tiếp từng Sprint để đường cơ sở chi phí (`Cost Baseline / S-Curve`) hội tụ chính xác về **`BAC = 103.400.000 VNĐ`**.

| Sprint Milestone | Khung thời gian (Task 04) | Các gói WBS thuộc Milestone | Tổng giờ (`h`) | Nhân công trực tiếp (`VNĐ`) | Phi nhân sự (`VNĐ`) | Dự phòng `10%` (`VNĐ`) | `PV` từng Sprint (`VNĐ`) | `PV` lũy kế (`VNĐ`) | Tỷ lệ `% BAC` |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Sprint 1 (`M1`)** | `07/12 → 23/12/2026` | `1.1.1`, `1.1.2`, `1.2.1`, `1.2.2`, `1.2.3` + `1/6 (1.1.3)` | `87.0` | `18.225.000` | `575.000` | `1.880.000` | **`20.680.000`** | **`20.680.000`** | `20.00%` |
| **Sprint 2 (`M2`)** | `16/12/26 → 02/01/27` | `1.3.1`, `1.3.2`, `1.3.3`, `1.4.1`, `1.4.3` + `1/6 (1.1.3)` | `88.0` | `18.520.000` | `350.000` | `1.887.000` | **`20.757.000`** | **`41.437.000`** | `40.07%` |
| **Sprint 3 (`M3`)** | `25/12/26 → 22/01/27` | `1.3.4`, `1.4.2`, `1.4.4`, `1.5.1` + `1/6 (1.1.3)` | `82.0` | `17.565.000` | `500.000` | `1.806.500` | **`19.871.500`** | **`61.308.500`** | **`59.29%`** |
| **Sprint 4 (`M4`)** | `19/01 → 02/02/2027` | `1.5.2`, `1.6.1` + `1/6 (1.1.3)` | `46.0` | `9.475.000` | `500.000` | `997.500` | **`10.972.500`** | **`72.281.000`** | `69.90%` |
| **Sprint 5 (`M5`)** | `31/12/26 → 04/02/27` | `1.3.5`, `1.5.3`, `1.5.4`, `1.6.2`, `1.6.3` + `1/6 (1.1.3)` | `95.0` | `19.835.000` | `650.000` | `2.048.500` | **`22.533.500`** | **`94.814.500`** | `91.70%` |
| **Sprint 6 (`M6`)** | `02/02 → 22/02/2027` | `1.6.4` + `1/6 (1.1.3)` | `33.0` | `6.805.000` | `1.000.000` | `780.500` | **`8.585.500`** | **`103.400.000`** | **`100.00%`** |
| **TỔNG (`BAC`)** | **`07/12/26 → 22/02/27`** | **Đủ `23/23` gói WBS (`1.1.1`–`1.6.4`)** | **`431.0`** | **`90.425.000`** | **`3.575.000`** | **`9.400.000`** | **`103.400.000`** | **`103.400.000`** | **`100.00%`** |

---

## 2. Bài Toán Quản Trị Giá Trị Đạt Được (EVM) Tại Mốc 50% Thời Gian

### 2.1. Bối cảnh và xác định 3 tham số đầu vào (`PV`, `EV`, `AC`) tại mốc 50% thời gian
- **Thời điểm đánh giá:** Mốc **50% thời gian dự án** — kết thúc **Sprint 3 (Tuần 6/12)**, sau khi hoàn tất Giai đoạn Core Web và bước sang lõi RAG & Mô phỏng LLM (giai đoạn trùng tuần thi giữa kỳ).
- **Giá trị kế hoạch (`PV` lũy kế hết Sprint 3):** Theo bảng phân bổ Mục 1.4:
  $$PV = 20.680.000 + 20.757.000 + 19.871.500 = \mathbf{61.308.500\text{ VNĐ}} \quad (59.29\%\text{ } BAC)$$
- **Giá trị đạt được (`EV` — tính Bottom-Up theo `%` nghiệm thu thực tế từng gói tại cuối Sprint 3):**
  - **Sprint 1 & Sprint 2 (`10` gói + `2/6` gói `1.1.3`):** Hoàn thành `100%` và đạt DoD → `EV_{S1-S2} = 41.437.000 VNĐ`.
  - **Sprint 3 (`1.1.3`, `1.3.4`, `1.4.2`, `1.4.4`, `1.5.1` + phi nhân sự S3):**
    - `1.1.3` (phần S3): `100% × 907.500 = 907.500 VNĐ`
    - `1.3.4` (Upload PDF/DOCX & versioning): `100% × 3.349.500 = 3.349.500 VNĐ`
    - `1.4.2` (Chunking, Embedding & Qdrant `project_id`): `100% × 4.730.000 = 4.730.000 VNĐ`
    - `1.4.4` (RAG Retriever kèm trích dẫn nguồn): mới hoàn thành **`80%`** (còn tinh chỉnh điểm truy xuất trên câu hỏi tổng hợp nhiều chương) → `80% × 4.785.000 = 3.828.000 VNĐ`
    - `1.5.1` (Phiên hỏi–đáp mô phỏng Streaming & follow-up): mới hoàn thành **`60%`** (xong khung SSE Streaming, đang gỡ lỗi ngắt kết nối stream & ngữ cảnh hội thoại) → `60% × 5.549.500 = 3.329.700 VNĐ`
    - Chi phí hạ tầng & API Sprint 3: `100% × 550.000 = 550.000 VNĐ`
  - **Tổng giá trị đạt được (`EV`):**
    $$EV = 41.437.000 + (907.500 + 3.349.500 + 4.730.000 + 3.828.000 + 3.329.700 + 550.000) = \mathbf{58.131.700\text{ VNĐ}} \quad (56.22\%\text{ } BAC)$$
- **Chi phí thực tế đã chi (`AC`):** Phát sinh thêm ~`15 giờ` gỡ lỗi font Unicode tổ hợp khi parse PDF tiếng Việt ở `1.4.1`/`1.4.2` và chạy thêm vòng thử nghiệm chunking/prompt trên LLM API ở `1.4.4`/`1.5.1`, tổng chi phí thực tế ghi nhận đến hết Sprint 3 là:
  $$AC = \mathbf{62.500.000\text{ VNĐ}} \quad (60.44\%\text{ } BAC)$$

### 2.2. Bảng tính đầy đủ 06 chỉ số EVM cốt lõi (và 02 chỉ số dự báo bổ sung)

> *Quy ước tính toán:* Mọi phép chia sử dụng giá trị chính xác không làm tròn trung gian (`SPI = 58.131.700 / 61.308.500 = 0.948183`, `CPI = 58.131.700 / 62.500.000 = 0.9301072`).

| STT | Chỉ số EVM | Công thức chuẩn PMBOK | Thay số tính toán | Kết quả | Ý nghĩa & Chẩn đoán trạng thái |
| :-: | :--- | :--- | :--- | :---: | :--- |
| **1** | **Chênh lệch tiến độ (`SV`)** | $SV = EV - PV$ | `58.131.700 - 61.308.500` | **`-3.176.800 VNĐ`** | `SV < 0` → **Chậm tiến độ nhẹ** (`-5.18%` so với kế hoạch tại mốc 50%) |
| **2** | **Chênh lệch chi phí (`CV`)** | $CV = EV - AC$ | `58.131.700 - 62.500.000` | **`-4.368.300 VNĐ`** | `CV < 0` → **Vượt chi phí** (`-7.51%` so với giá trị thực sự tạo ra) |
| **3** | **Chỉ số hiệu suất tiến độ (`SPI`)** | $SPI = \dfrac{EV}{PV}$ | `58.131.700 / 61.308.500` | **`0.95`** *(`0.9482`)* | `SPI < 1.0` → Mới đạt **`94.82%`** tốc độ kế hoạch (cần đẩy nhanh ở S4) |
| **4** | **Chỉ số hiệu suất chi phí (`CPI`)** | $CPI = \dfrac{EV}{AC}$ | `58.131.700 / 62.500.000` | **`0.93`** *(`0.9301`)* | `CPI < 1.0` → Mỗi `1.000 VNĐ` chi ra chỉ tạo ra **`930 VNĐ`** giá trị |
| **5** | **Ước lượng khi hoàn thành (`EAC`)** | $EAC = \dfrac{BAC}{CPI}$ | `103.400.000 / 0.9301072` | **`111.169.981 VNĐ`** | Nếu giữ nguyên hiệu suất hiện tại, tổng chi phí cuối kỳ sẽ lên tới **`~111,17 triệu`** *(nếu dùng `CPI` làm tròn `0.93`: `111.182.796 VNĐ`)* |
| **6** | **Chênh lệch dự báo cuối kỳ (`VAC`)** | $VAC = BAC - EAC$ | `103.400.000 - 111.169.981` | **`-7.769.981 VNĐ`** | `VAC < 0` → Dự báo **vượt trần `BAC` khoảng `7,77 triệu VNĐ`** (`+7.51%`), bắt buộc can thiệp ngay |
| *7* | *Chi phí cần thêm (`ETC — bổ sung`)* | $ETC = EAC - AC$ | `111.169.981 - 62.500.000` | *`48.669.981 VNĐ`* | *Số ngân sách dự báo cần chi thêm cho nửa sau dự án (`S4–S6`)* |
| *8* | *Hiệu suất cần đạt (`TCPI — bổ sung`)* | $TCPI = \dfrac{BAC - EV}{BAC - AC}$ | `45.268.300 / 40.900.000` | *`1.11`* *(`1.1068`)* | *Nửa sau phải đạt hiệu suất chi phí `1.11` để hoàn thành đúng `BAC`* |

### 2.3. Biểu đồ đường cong S (`Cost Baseline PV` vs `EV` & `AC` tại mốc 50%)

```mermaid
xychart-beta
    title "Duong cong S (PV luy ke) & Diem danh gia EVM moc 50% (Don vi: trieu VND)"
    x-axis ["S1 (M1)", "S2 (M2)", "S3 (M3 - 50%)", "S4 (M4)", "S5 (M5)", "S6 (M6)"]
    y-axis "Ngan sach luy ke (trieu VND)" 0 --> 115
    line [20.68, 41.44, 61.31, 72.28, 94.81, 103.40]
    bar [20.68, 41.44, 58.13, 0, 0, 0]
```

> *Chú thích biểu đồ:* Đường liền là `PV` lũy kế chuẩn (`20.68 → 103.40` triệu VNĐ); cột tại `S3 (50%)` thể hiện `EV = 58.13` triệu VNĐ (thấp hơn `PV = 61.31` triệu và `AC = 62.50` triệu VNĐ).

### 2.4. Hai hành động điều chỉnh bắt buộc để đưa `SPI` & `CPI` về vùng an toàn (`≥ 1.00`)

1. **Hành động 1 — Khắc phục trễ tiến độ (`SPI: 0.95 → ≥ 1.00`) bằng *Fast Tracking* kết hợp *Pair Work* đúng trên Đường găng (`1.4.4`, `1.5.1 → 1.5.2`):**
   - **Biện pháp cụ thể:** Chốt ngay hợp đồng **JSON Schema Rubric** giữa `1.5.1` và `1.5.2` để đẩy *Lead* từ `FS -3` thành `FS -5` (áp dụng đúng phương án *Fast Tracking* đã kiểm chứng ở Task 04 giúp rút `2 ngày` mà không tăng chi phí tiền mặt); đồng thời kích hoạt **Pair Work** giữa `AnhDungz6` và `nguyentheluan608` để dứt điểm `20%` còn lại của `1.4.4` (citation metadata) và giao `huyhayhoi123` hoàn thiện độc lập phần `40%` SSE Client của `1.5.1` bằng *Mock Stream*.
   - **Tác động kỳ vọng:** Đóng toàn bộ phần tồn đọng Sprint 3 ngay đầu tuần 7 mà vẫn giữ `Utilization %` của cả 4 thành viên `≤ 85%`, đưa `SPI` về `≥ 1.00` cuối Sprint 4.
2. **Hành động 2 — Kiểm soát chi phí & kéo lại hiệu suất (`CPI: 0.93 → ≥ 1.00`, thu hẹp `VAC` về `≥ 0`):**
   - **Biện pháp cụ thể:**
     - Khóa cứng quy định dùng **Mock LLM Adapter (`NF-07`)** cho `100%` Unit/Integration Test (`1.6.1`) và bật **cache vector theo mã băm `SHA-256`** (`1.3.4`) để triệt tiêu chi phí gọi lặp Embedding/LLM API.
     - Áp dụng **time-box** cho công đoạn tinh chỉnh Prompt ở `1.5.2`/`1.6.2` (tối đa `5 vòng` đánh giá trên Gold Dataset, có bộ kiểm định JSON Schema tự động chạy trước khi review) nhằm cắt giảm giờ công rework.
     - Kích hoạt **cơ chế ưu tiên MoSCoW**: nếu cuối Sprint 4 `CPI` vẫn `< 0.96`, nhóm gửi phiếu Change Request cắt giảm có kiểm soát các hạng mục mức `Could have` (`F-07` gửi email tự động ở `1.3.5`, `F-17` gợi ý câu hỏi phản biện cho GV ở `1.5.3`) để bảo vệ tuyệt đối `100%` tính năng `Must have` và trần ngân sách `BAC = 103.400.000 VNĐ`.

---

## 3. Sổ Đăng Ký Rủi Ro (Risk Register — 10 Rủi Ro Thực Tế)

### 3.1. Quy ước thang chấm điểm ma trận rủi ro (`P × I`)
- **Xác suất xảy ra (`P` — Probability):** `1` (Rất thấp `<10%`), `2` (Thấp `10–25%`), `3` (Trung bình `26–50%`), `4` (Cao `51–75%`), `5` (Rất cao `>75%`).
- **Mức độ tác động (`I` — Impact):** `1` (Không đáng kể), `2` (Nhỏ — lệch `<3` ngày / `<3% BAC`), `3` (Trung bình — lệch `3–5` ngày / `3–7% BAC`), `4` (Lớn — lệch `6–10` ngày hoặc lỗi tính năng lõi), `5` (Nghiêm trọng — vỡ hạn chót `84 ngày`, rò rỉ dữ liệu hoặc hỏng lõi AI/RAG).
- **Phân loại mức rủi ro (`P × I`):** **`15–25`: Cao (`risk:high` — tạo Issue theo dõi riêng trên GitHub)** | **`8–14`: Trung bình** | **`1–7`: Thấp**.

### 3.2. Bảng Risk Register chi tiết (`R-01`–`R-10`)

| Mã RR | Nhóm rủi ro | Mô tả rủi ro cụ thể gắn với đề tài ĐATN LLM & RAG | `P` | `I` | `P × I` | Mức độ | Chiến lược ứng phó | Biện pháp phòng ngừa & Kế hoạch dự phòng (Contingency) | Risk Owner | Liên kết GitHub Issue |
| :-: | :--- | :--- | :-: | :-: | :-: | :---: | :---: | :--- | :---: | :---: |
| **R-01** | Kỹ thuật AI/LLM | **Ảo giác LLM (*Hallucination*) & sai cấu trúc JSON Rubric** trên báo cáo tiếng Việt dài (`1.5.2`, `1.6.2`), khiến bảng chấm điểm lỗi parse hoặc trích dẫn sai số trang. | `4` | `5` | **`20`** | **🔴 Cao** | **Giảm thiểu** *(Mitigate)* | Dùng Structured Output / JSON Schema Validator + cơ chế *auto-retry* (tối đa 2 lần); bắt buộc RAG trả `metadata [Trang, Mục]` & kiểm định `5` vòng trên Gold Dataset (`15–20` báo cáo). *Dự phòng:* Bật chế độ trả về Markdown chuẩn hóa nếu JSON lỗi sau retry. | `AnhDungz6` | [`#32`](https://github.com/Tanne55/project-qldacnttt/issues/32) (`risk:high`) |
| **R-02** | Nhân sự & Tiến độ CP | **Nút thắt đơn điểm SPOF mảng AI/RAG (`S05`) & trễ nhánh Đường găng song song (`1.5.3 // 1.6.2`)** khi Dev chính trùng lịch thi giữa kỳ (`S3–4`), kéo `D_CP` từ `77 → 84 ngày` (`P` tụt `50%`). | `4` | `5` | **`20`** | **🔴 Cao** | **Giảm thiểu** *(Mitigate)* | Kích hoạt Pair Work `AnhDungz6`–`nguyentheluan608` (chuyển giao FastAPI/Qdrant ở `1.4.2`, `1.4.4`); san sẻ FE SSE & Test sang `huyhayhoi123`. *Dự phòng:* Áp dụng phương án nén FT (`-2d`) + Crashing (`-5d`) đã kiểm chứng ở Task 04. | `AnhDungz6`, `Tanne55` | [`#33`](https://github.com/Tanne55/project-qldacnttt/issues/33) (`risk:high`) |
| **R-03** | Dữ liệu & Parser | **Chậm thu thập/làm sạch Gold Dataset (`15–20` báo cáo) & lỗi font Unicode tổ hợp / bảng biểu khi parse PDF/DOCX tiếng Việt (`1.4.1`, `1.6.2`)**, làm chậm toàn bộ khâu AI Eval. | `4` | `4` | **`16`** | **🔴 Cao** | **Giảm thiểu** *(Mitigate)* | Xin dữ liệu từ Khoa sớm ở Sprint 1; dùng chuẩn hóa `NFC Unicode` + kết hợp `PyMuPDF`/`python-docx` với kiểm thử tệp phức tạp `50–100` trang. *Dự phòng:* Dùng ngay `10–15` đồ án công khai đã ẩn danh nếu Khoa gửi trễ quá Tuần 2. | `nguyentheluan608`, `Tanne55` | [`#34`](https://github.com/Tanne55/project-qldacnttt/issues/34) (`risk:high`) |
| **R-04** | Bảo mật & Qdrant | **Rò rỉ ngữ cảnh chéo giữa các đồ án trên Qdrant Vector DB** (sinh viên A nhận câu hỏi/trích dẫn từ báo cáo sinh viên B, vi phạm `NF-03`). | `2` | `5` | **`10`** | **🟡 TB** | **Né tránh** *(Avoid)* | Áp đặt lớp middleware bắt buộc gắn bộ lọc `filter(project_id == current_project_id)` ngay tầng truy vấn Qdrant; viết bộ Pytest chuyên biệt kiểm chứng `0` ca rò rỉ chéo ở `1.6.1`. | `AnhDungz6` | Refs `#13`, `#20` |
| **R-05** | Chi phí & API Quota | **Vượt trần ngân sách AI API hoặc chạm giới hạn tốc độ (`RPM/TPM`)** trong đợt chạy AI Eval đa vòng (`1.6.2`) và kiểm thử tải `30–50` user (`1.6.3`). | `3` | `4` | **`12`** | **🟡 TB** | **Giảm thiểu** *(Mitigate)* | Áp cứng Quota ứng dụng (`3 phiên/ngày`, `8.000 token/phiên`, `F-18`), cache `SHA-256` chống re-embed trùng, Hard Cap `$15` trên tài khoản API. *Dự phòng:* Chuyển qua Model Adapter (`NF-07`) sang Gemini/Groq Free Tier hoặc Ollama + `sentence-transformers`. | `AnhDungz6` | Refs `#19`, `#22` |
| **R-06** | Bảo mật AI | **Tấn công *Prompt Injection* qua văn bản báo cáo hoặc khung chat mô phỏng** (ví dụ sinh viên chèn lệnh ẩn yêu cầu AI chấm `10/10` mọi tiêu chí Rubric, vi phạm `NF-04`). | `3` | `4` | **`12`** | **🟡 TB** | **Giảm thiểu** *(Mitigate)* | Tách biệt chặt `System Prompt` và dữ liệu người dùng bằng delimiter rõ ràng; bổ sung bộ lọc từ khóa độc hại cơ bản, kiểm chứng bộ test case injection ở `1.5.2` & gắn nhãn kết quả chỉ mang tính tham khảo. | `AnhDungz6` | Refs `#17` |
| **R-07** | Hiệu năng & Hạ tầng | **Độ trễ SSE Streaming vượt `TTFT > 2.5s` (`NF-02`) hoặc nghẽn Redis Queue** khi `30–50` sinh viên cùng upload PDF và mở phiên mô phỏng (`1.6.3`). | `3` | `4` | **`12`** | **🟡 TB** | **Giảm thiểu** *(Mitigate)* | Tách worker parse/embedding bất đồng bộ qua Redis Queue (`NF-01`), giới hạn ngữ cảnh truy xuất `Top-K = 5–6`, cài Exponential Backoff Retry (`NF-05`) & kiểm thử tải sớm bằng `k6`/`Locust`. | `AnhDungz6` | Refs `#12`, `#16`, `#22` |
| **R-08** | Lịch biểu học vụ | **Ảnh hưởng tuần thi giữa kỳ (`S3–4`) & cuối kỳ (`S5–6`)** làm sụt giảm năng lực khả dụng thực tế, hoặc trễ gói cận găng `1.1.2` (`TF = 2 ngày`). | `4` | `3` | **`12`** | **🟡 TB** | **Giảm thiểu** *(Mitigate)* | Đã trừ sẵn `3h/w` (GK) và `4h/w` (CK) khi lập lịch Task 04; giữ đệm `7 ngày` cuối kỳ (`77/84 ngày`) và đệm tải `S5–6` dưới `60%` cho Dũng & Luân. | `Tanne55` | Refs `#2`, `#3` |
| **R-09** | Phạm vi (Scope) | **Phình phạm vi (*Scope Creep*)** khi giảng viên/sinh viên tham gia UAT (`1.6.4`) đề xuất thêm tính năng ngoài MVP (Voice AI, chấm code tự động, chống đạo văn). | `3` | `3` | **`9`** | **🟡 TB** | **Né tránh** *(Avoid)* | Khóa cứng danh sách `06` hạng mục Out-of-Scope (`W-01..W-06`) từ Task 01; mọi yêu cầu mới phải qua phiếu Change Request (`1.1.3`) và ghi nhận vào backlog giai đoạn 2 sau bảo vệ. | `Tanne55` | Refs `#1`, `#3` |
| **R-10** | Hạ tầng Pilot | **Chậm cấp phát máy chủ Lab Khoa hoặc sự cố cấu hình VPS/SSL** vào tuần triển khai UAT Pilot (`Sprint 6`). | `2` | `3` | **`6`** | **🟢 Thấp** | **Chuyển giao / Giảm thiểu** | Đóng gói `100%` ứng dụng bằng `docker-compose.yml` chuẩn hóa không phụ thuộc môi trường OS. *Dự phòng:* Thuê nhanh VPS nội địa (`200.000–500.000 VNĐ/tháng`) hoặc mở **Cloudflare Tunnel** miễn phí có sẵn HTTPS từ máy trạm nhóm. | `huyhayhoi123`, `AnhDungz6` | Refs `#23` |

---

## 4. Kế Hoạch Theo Dõi & Xử Lý 02 Issues `risk:high` Do Phạm Anh Dũng Sở Hữu (`#32`, `#33`)

Để đảm bảo tiêu chí `F04` và `F10` (mọi Issue `risk:high` đều được liên kết với Risk Register, có hành động giảm thiểu thực chất và tiêu chí đóng rõ ràng), hai Issue rủi ro mức cao thuộc trách nhiệm của `AnhDungz6` được triển khai kiểm soát như sau:

### 4.1. Issue [`#32`](https://github.com/Tanne55/project-qldacnttt/issues/32) — `[RISK-01]` Ảo giác LLM (*Hallucination*) & sai cấu trúc JSON Rubric (`R-01`, `P × I = 20`)
- **Dấu hiệu kích hoạt (*Trigger*):** Tỷ lệ lỗi parse JSON `> 2%` khi chạy thử `1.5.2` hoặc độ bám sát nguồn (*Faithfulness*) trên Gold Dataset `< 85%`.
- **Hành động kỹ thuật đang áp dụng:**
  1. Thiết kế lược đồ JSON Schema cố định (Pydantic model trong `ai-service`) ép LLM xuất đúng cấu trúc `{criteria_id, score, evidence_quote, page_number, gap_analysis}`.
  2. Bắt buộc bộ Retriever (`1.4.4`) đính kèm `metadata {page_number, section_title}` vào mọi chunk và gắn chỉ thị *grounded-only* ("nếu tài liệu không đề cập, bắt buộc ghi nhận thiếu minh chứng thay vì tự suy diễn").
  3. Tích hợp cơ chế `retry` tối đa 2 lần có thông báo lỗi schema kèm fallback Markdown để không làm treo giao diện người dùng.
- **Tiêu chí đóng Issue (`Exit Criteria`):** `100%` mẫu chạy kiểm thử tự động trong `1.6.1` hợp lệ JSON Schema và `≥ 90%` câu trả lời trên `15–20` báo cáo Gold Dataset (`1.6.2`) có trích dẫn đúng số trang/mục.

### 4.2. Issue [`#33`](https://github.com/Tanne55/project-qldacnttt/issues/33) — `[RISK-02]` Nút thắt SPOF AI-RAG & trễ nhánh Đường găng song song `1.5.3 // 1.6.2` (`R-02`, `P × I = 20`)
- **Dấu hiệu kích hoạt (*Trigger*):** `Utilization %` của `AnhDungz6` vượt `85%`, `SPI < 0.95` hoặc bất kỳ gói găng nào (`1.4.2`, `1.4.4`, `1.5.1`, `1.5.2`) trễ `≥ 2 ngày`.
- **Hành động kỹ thuật & điều phối đang áp dụng:**
  1. Thực hiện **Pair Work & Chuyển giao Backup** (`ADJ-03`): `AnhDungz6` bàn giao cấu trúc API FastAPI, Redis Queue worker và bộ lọc `project_id` trên Qdrant cho `nguyentheluan608` (đảm nhận `+7.0h` trên `1.4.2` & `1.4.4`).
  2. Tách sớm hợp đồng API **SSE Streaming & JSON Schema Rubric** để `huyhayhoi123` phát triển song song giao diện (`1.5.1`, `1.5.3`) và `Tanne55` chuẩn hóa kịch bản AI Eval (`1.6.2`) mà không phải chờ xong toàn bộ backend LLM.
  3. Chuẩn bị sẵn kịch bản nén tiến độ **Fast Tracking (`-2d`) + Crashing (`-5d`)** (đã kiểm chứng không làm thành viên nào vượt `100%` Utilization ở Task 04) sẵn sàng kích hoạt ngay khi gói găng trễ.
- **Tiêu chí đóng Issue (`Exit Criteria`):** `nguyentheluan608` chạy & bảo trì độc lập được luồng RAG Retriever/Qdrant, `SPI` quay lại `≥ 1.00` sau Sprint 4 và dự án giữ đúng hạn chót `≤ 84 ngày` (`22/02/2027`).

---

## 5. Điểm Khóa Số Liệu Bàn Giao Cho Tệp `04` (HSMT) & Tệp `05` (Đóng Dự Án)

| Chỉ số bàn giao | Giá trị khóa chuẩn | Nơi kế thừa trực tiếp |
| :--- | :---: | :--- |
| **Tổng ngân sách dự án (`BAC`) / Giá gói thầu** | **`103.400.000 VNĐ`** *(Direct `94.000.000` + DP `10%` `9.400.000`)* | [`04_ho_so_goi_thau_rut_gon.md`](./04_ho_so_goi_thau_rut_gon.md) (HSMT & Chấm thầu) |
| **Tổng giờ công PERT & Tiến độ Đường găng** | **`431.0 giờ`** · **`77 ngày lịch`** *(Hạn chót `84 ngày`)* | Khớp `100%` với Tệp `01`, Task 03 & Task 04 |
| **Kết quả EVM mốc 50% thời gian (`Sprint 3`)** | `PV = 61.308.500` · `EV = 58.131.700` · `AC = 62.500.000`<br>`SPI = 0.95` · `CPI = 0.93` · `EAC = 111.169.981` · `VAC = -7.769.981` | Slide 5–6 & [`05_danh_gia_dong_du_an_va_checklist.md`](./05_danh_gia_dong_du_an_va_checklist.md) (`F03`) |
| **Sổ đăng ký rủi ro & Issues mức cao** | **`10` rủi ro** (`03` Cao, `06` TB, `01` Thấp) · Liên kết [`#32`](https://github.com/Tanne55/project-qldacnttt/issues/32), [`#33`](https://github.com/Tanne55/project-qldacnttt/issues/33), [`#34`](https://github.com/Tanne55/project-qldacnttt/issues/34) | Slide 6 & [`05_danh_gia_dong_du_an_va_checklist.md`](./05_danh_gia_dong_du_an_va_checklist.md) (`F04`) |
