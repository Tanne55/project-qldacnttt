# 02. Bảng Ước Lượng PERT 3 Điểm Theo WBS & Dự Toán Chi Phí Hạ Tầng

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách tài liệu:** Trịnh Quang Huy (`2451160792` — UI/UX / Frontend Dev / QA)
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Khung thời gian dự án:** 12 tuần (03 tháng — 06 Sprint, mỗi Sprint 02 tuần)
- **Tài liệu đầu vào tham chiếu:**
  - [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) (RBS 4 nhóm nguồn lực, Skill Matrix 8 kỹ năng, Quỹ giờ khả dụng thực tế `601.6 giờ`, ngưỡng an toàn `≤ 511.4 giờ`, tỷ giá quy đổi `1 USD = 25.400 VNĐ`).
  - Bộ hồ sơ Nhiệm vụ 01 ([`../01-pham-vi-du-an/`](../01-pham-vi-du-an/)): Cây WBS 3 cấp gồm 23 gói công việc (`1.1.1`–`1.6.4`), Tuyên bố phạm vi (`F-01..F-20`, `NF-01..NF-07`, `TD-01..TD-06`) và Ma trận RACI.
  - Cấu hình hạ tầng & dịch vụ AI ([`../../../src/.env.example`](../../../src/.env.example), [`../../../src/docker-compose.yml`](../../../src/docker-compose.yml)).

---

## 1. Phương Pháp Luận Ước Lượng PERT 3 Điểm & Quy Ước Công Việc Ẩn

### 1.1. Công thức chuẩn PMBOK áp dụng cho từng gói công việc và cấp dự án

Với mỗi gói công việc $i$ trong cây WBS (`1.1.1`–`1.6.4`), nhóm ước lượng theo **3 kịch bản thời lượng** (đơn vị: giờ công — `person-hours`):
- **O (Optimistic):** Thời gian lạc quan nhất nếu mọi điều kiện thuận lợi, không phát sinh lỗi tích hợp hoặc sửa đổi yêu cầu.
- **M (Most Likely):** Thời gian khả dĩ nhất trong điều kiện bình thường của nhóm 04 sinh viên (có tra cứu tài liệu, review chéo và sửa bug thông thường).
- **P (Pessimistic):** Thời gian bi quan nhất nếu gặp trở ngại kỹ thuật (lỗi font parser PDF/DOCX, Prompt Guardrails, lệch JSON schema, trùng lịch thi học kỳ hoặc nghẽn tích hợp).

Các chỉ số được tính theo phân phối Beta (PERT 3 điểm):

- **Nỗ lực kỳ vọng ($E_i$):**
  $$E_i = \frac{O_i + 4M_i + P_i}{6}$$
- **Độ lệch chuẩn từng gói công việc ($SD_i$):**
  $$SD_i = \frac{P_i - O_i}{6}$$
- **Phương sai từng gói công việc ($V_i$):**
  $$V_i = SD_i^2 = \left(\frac{P_i - O_i}{6}\right)^2$$

Khi tổng hợp ở **cấp WBS bậc 2** và **cấp toàn dự án** *(theo giả định độc lập thống kê giữa các gói công việc)*:
- **Tổng nỗ lực kỳ vọng dự án:** $E_{\text{dự án}} = \sum E_i$
- **Tổng phương sai dự án:** $V_{\text{dự án}} = \sum V_i$
- **Độ lệch chuẩn toàn dự án:** $SD_{\text{dự án}} = \sqrt{\sum V_i}$ *(lưu ý thống kê: **không cộng tuyến tính** các giá trị $SD_i$ mà phải cộng phương sai $V_i$ rồi khai căn bậc hai)*
- **Khoảng tin cậy hoàn thành dự án:**
  - Mức **68.26%**: $E_{\text{dự án}} \pm 1 \cdot SD_{\text{dự án}}$
  - Mức **95.45%**: $E_{\text{dự án}} \pm 2 \cdot SD_{\text{dự án}}$
  - Mức **99.73%**: $E_{\text{dự án}} \pm 3 \cdot SD_{\text{dự án}}$

### 1.2. Quy ước gộp công việc ẩn (Hidden Tasks) vào WBS

Để ước lượng không bỏ sót khối lượng vận hành thực tế, toàn bộ **công việc ẩn** đã được tính trực tiếp vào các gói công việc tương ứng:
1. **Họp đầu/cuối 6 Sprint, quản lý rủi ro & xử lý Change Request (CR):** Gộp vào gói `1.1.3` (`24.0h`).
2. **Thiết lập môi trường phát triển, Git workflow, Docker Compose 6 dịch vụ (`postgres`, `redis`, `qdrant`, `backend`, `ai-service`, `frontend`):** Gộp vào gói `1.1.2` (`12.0h`).
3. **Tích hợp liên dịch vụ Core Web (`:4000`) ↔ AI/RAG Service (`:8000`) ↔ Qdrant/Redis & gỡ lỗi chéo:** Tính gộp trong các gói `1.4.1`–`1.5.4` và kiểm chứng tích hợp ở gói `1.6.1` (`19.0h`).
4. **Thu thập, làm sạch 15–20 báo cáo mẫu (Gold Dataset) & tinh chỉnh Prompt chống ảo giác:** Gộp vào gói `1.6.2` (`25.0h`).
5. **Kiểm thử tải 30–50 người dùng đồng thời & tối ưu chi phí token:** Gộp vào gói `1.6.3` (`15.0h`).
6. **Điều phối UAT Pilot (10–15 SV, 3–5 GV), sửa lỗi UX/Prompt, hoàn thiện Docker/CI, viết tài liệu HDSD, viết báo cáo tổng kết NCKH, chuẩn bị slide và kịch bản bảo vệ:** Gộp vào gói `1.6.4` (`29.0h`).

### 1.3. Quy ước quỹ dự phòng rủi ro (Contingency Reserve)

Nhất quán với [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md):
- **Dự phòng nỗ lực giờ công:** **15%** trên tổng $E_{\text{dự án}}$ dùng cho rủi ro kỹ thuật RAG/Parser, tinh chỉnh prompt và ảnh hưởng lịch thi giữa kỳ/cuối kỳ.
- **Dự phòng ngân sách AI API thực chi:** **20%** trên tổng chi phí API cơ sở dùng cho biến động token khi tinh chỉnh prompt hoặc re-index dữ liệu.

---

## 2. Bảng Ước Lượng PERT 3 Điểm Theo 23 Gói Công Việc WBS (`1.1.1`–`1.6.4`)

### 2.1. Bảng ước lượng chi tiết từng gói công việc và phân bổ sơ bộ theo thành viên

> **Quy ước bảng:** Mọi gói công việc đều thỏa mãn chính xác $E = (O + 4M + P)/6$ và $\text{Tân} + \text{Dũng} + \text{Luân} + \text{Huy} = E$ (đơn vị: giờ công — `person-hours`).

| Mã WBS | Issue | Tên gói công việc | Sprint | Ưu tiên | O | M | P | E | SD | V | Tân | Dũng | Luân | Huy |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1.1** | `#1` | Xác định phạm vi, mục tiêu SMART & kế hoạch WBS/RACI | Sprint 1 | Must | 12 | 16 | 20 | 16.0 | 1.33 | 1.78 | 6.0 | 3.0 | 3.5 | 3.5 |
| **1.1.2** | `#2` | Thiết lập môi trường phát triển, Git workflow & Docker nền | Sprint 1 | Must | 8 | 12 | 16 | 12.0 | 1.33 | 1.78 | 1.0 | 8.0 | 1.5 | 1.5 |
| **1.1.3** | `#3` | Giám sát tiến độ Sprint, quản lý rủi ro & kiểm soát thay đổi (CR) | Sprint 1–6 | Must | 18 | 24 | 30 | 24.0 | 2.00 | 4.00 | 15.0 | 3.0 | 6.0 | 0.0 |
| **1.2.1** | `#4` | Đặc tả yêu cầu chi tiết (SRS) & chuẩn hóa Rubric/Quy chế mẫu | Sprint 1 | Must | 14 | 18 | 28 | 19.0 | 2.33 | 5.44 | 9.5 | 2.0 | 5.5 | 2.0 |
| **1.2.2** | `#5` | Thiết kế kiến trúc tổng thể, CSDL quan hệ & Schema Vector DB | Sprint 1 | Must | 12 | 16 | 26 | 17.0 | 2.33 | 5.44 | 1.5 | 10.5 | 3.0 | 2.0 |
| **1.2.3** | `#6` | Thiết kế giao diện UI/UX (Wireframe & luồng 3 vai trò) | Sprint 1 | Must | 14 | 18 | 28 | 19.0 | 2.33 | 5.44 | 2.0 | 1.5 | 2.0 | 13.5 |
| **1.3.1** | `#7` | Xác thực, phân quyền RBAC (`Student`, `Lecturer`, `Admin`) [`F-01`] | Sprint 1 | Must | 12 | 16 | 20 | 16.0 | 1.33 | 1.78 | 1.0 | 2.5 | 6.5 | 6.0 |
| **1.3.2** | `#8` | Quản lý đợt ĐATN & Import danh sách SV/GV từ CSV [`F-02`] | Sprint 1–2 | Must | 10 | 14 | 24 | 15.0 | 2.33 | 5.44 | 2.0 | 2.0 | 7.0 | 4.0 |
| **1.3.3** | `#9` | Đăng ký, phân công GVHD & quy trình duyệt đề tài [`F-03`] | Sprint 2 | Must | 12 | 16 | 26 | 17.0 | 2.33 | 5.44 | 1.5 | 2.0 | 6.5 | 7.0 |
| **1.3.4** | `#10` | Nộp tài liệu báo cáo (`PDF/DOCX`) & quản lý phiên bản [`F-05`] | Sprint 2 | Must | 10 | 14 | 24 | 15.0 | 2.33 | 5.44 | 1.5 | 2.5 | 7.0 | 4.0 |
| **1.3.5** | `#11` | Quản lý tiến độ, lịch hội đồng & thông báo [`F-04`, `F-06`, `F-07`] | Sprint 5 | Should/Could | 14 | 18 | 28 | 19.0 | 2.33 | 5.44 | 2.0 | 2.5 | 7.5 | 7.0 |
| **1.4.1** | `#12` | Pipeline bóc tách PDF/DOCX & hàng đợi Redis Queue [`F-08`, `NF-01`] | Sprint 2 | Must | 14 | 20 | 32 | 21.0 | 3.00 | 9.00 | 1.0 | 15.0 | 5.0 | 0.0 |
| **1.4.2** | `#13` | Bộ Chunking, Embedding & Vector DB cô lập `project_id` [`F-09`, `NF-03`] | Sprint 2–3 | Must | 12 | 18 | 30 | 19.0 | 3.00 | 9.00 | 1.0 | 14.0 | 4.0 | 0.0 |
| **1.4.3** | `#14` | Quản lý & index kho tri thức chuẩn Khoa (Quy chế, Rubric) [`F-10`] | Sprint 2 | Must | 10 | 14 | 24 | 15.0 | 2.33 | 5.44 | 3.5 | 4.0 | 5.5 | 2.0 |
| **1.4.4** | `#15` | Bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn nguồn [`F-11`] | Sprint 3 | Must | 12 | 18 | 30 | 19.0 | 3.00 | 9.00 | 1.0 | 14.0 | 4.0 | 0.0 |
| **1.5.1** | `#16` | Phiên hỏi–đáp mô phỏng Streaming & follow-up [`F-12`, `F-13`, `NF-02`] | Sprint 3 | Must/Should | 18 | 24 | 36 | 25.0 | 3.00 | 9.00 | 1.5 | 11.5 | 3.0 | 9.0 |
| **1.5.2** | `#17` | Module chấm điểm Rubric, lỗ hổng & Prompt Guardrails [`F-14`, `NF-04`] | Sprint 4 | Must | 16 | 22 | 34 | 23.0 | 3.00 | 9.00 | 4.0 | 12.5 | 3.5 | 3.0 |
| **1.5.3** | `#18` | Lưu lịch sử phiên thi, xuất PDF/MD & chia sẻ/gợi ý GV [`F-15`–`F-17`] | Sprint 5 | Should/Could | 10 | 14 | 24 | 15.0 | 2.33 | 5.44 | 1.0 | 3.5 | 3.5 | 7.0 |
| **1.5.4** | `#19` | Quản lý Quota/Token, Dashboard Admin, Retry & Feedback [`F-18`–`F-20`, `NF-05`] | Sprint 5 | Must/Should | 12 | 16 | 26 | 17.0 | 2.33 | 5.44 | 2.0 | 4.5 | 3.5 | 7.0 |
| **1.6.1** | `#20` | Unit Test & Integration Test luồng lõi và RAG [`TD-01`] | Sprint 4 | Must | 14 | 18 | 28 | 19.0 | 2.33 | 5.44 | 5.5 | 4.0 | 4.5 | 5.0 |
| **1.6.2** | `#21` | Xây dựng Gold Dataset (15–20 báo cáo) & đánh giá AI Eval [`TD-02`] | Sprint 4 | Must | 18 | 24 | 36 | 25.0 | 3.00 | 9.00 | 13.0 | 5.0 | 7.0 | 0.0 |
| **1.6.3** | `#22` | Kiểm thử tải (30–50 user đồng thời) & đo chi phí token [`TD-03`] | Sprint 5 | Should | 10 | 14 | 24 | 15.0 | 2.33 | 5.44 | 4.0 | 4.0 | 2.5 | 4.5 |
| **1.6.4** | `#23` | UAT Pilot, đóng gói Docker/CI, triển khai & tài liệu HDSD [`TD-04`–`TD-06`] | Sprint 6 | Must | 20 | 28 | 42 | 29.0 | 3.67 | 13.44 | 12.0 | 6.0 | 5.0 | 6.0 |
| **TỔNG CƠ SỞ (23 gói)** | — | **Toàn bộ phạm vi MVP 12 tuần (chưa gồm dự phòng)** | **Sprint 1–6** | — | **302** | **412** | **636** | **431.0** | **11.92** *(√ΣV)* | **142.11** | **92.5** | **137.5** | **107.0** | **94.0** |
| **Dự phòng rủi ro (15%)** | — | **Contingency Reserve (`15% × E`)** | — | — | — | — | — | **64.65** | — | — | **13.88** | **20.63** | **16.05** | **14.10** |
| **TỔNG KẾ HOẠCH + DỰ PHÒNG** | — | **Tổng giờ công kế hoạch đã kèm quỹ dự phòng** | — | — | — | — | — | **495.65** | — | — | **106.38** | **158.13** | **123.05** | **108.10** |

> *Ghi chú làm tròn:* Giá trị dự phòng 15% chính xác của **Nguyễn Duy Tân** là `13.875h` (làm tròn 2 chữ số thập phân thành `13.88h`) và của **Phạm Anh Dũng** là `20.625h` (làm tròn thành `20.63h`); tổng quỹ dự phòng và tổng kế hoạch chính xác toàn nhóm lần lượt là `64.65h` và `495.65h`.

### 2.2. Bảng tổng hợp ước lượng theo WBS Cấp 2 (`1.1`–`1.6`)

| Nhóm WBS Cấp 2 | Số gói | O | M | P | E (`giờ`) | Tỷ trọng (`% E`) | Phương sai ($\Sigma V$) | SD nhóm ($\sqrt{\Sigma V}$) | Tân | Dũng | Luân | Huy |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1 Khởi tạo & Quản lý dự án** | 3 | 38 | 52 | 66 | **52.0** | `12.06%` | `7.56` | `2.75` | 22.0 | 14.0 | 11.0 | 5.0 |
| **1.2 Phân tích & Thiết kế hệ thống** | 3 | 40 | 52 | 82 | **55.0** | `12.76%` | `16.33` | `4.04` | 13.0 | 14.0 | 10.5 | 17.5 |
| **1.3 Phân hệ A — Core Web** | 5 | 58 | 78 | 122 | **82.0** | `19.03%` | `23.56` | `4.85` | 8.0 | 11.5 | 34.5 | 28.0 |
| **1.4 Phân hệ B — Tài liệu & RAG** | 4 | 48 | 70 | 116 | **74.0** | `17.17%` | `32.44` | `5.70` | 6.5 | 47.0 | 18.5 | 2.0 |
| **1.5 Phân hệ C & D — LLM & Vận hành** | 4 | 56 | 76 | 120 | **80.0** | `18.56%` | `28.89` | `5.37` | 8.5 | 32.0 | 13.5 | 26.0 |
| **1.6 Kiểm thử, Đóng gói & Triển khai Pilot** | 4 | 62 | 84 | 130 | **88.0** | `20.42%` | `33.33` | `5.77` | 34.5 | 19.0 | 19.0 | 15.5 |
| **TỔNG TOÀN DỰ ÁN** | **23** | **302** | **412** | **636** | **431.0** | **100.00%** | **142.11** | **11.92** | **92.5** | **137.5** | **107.0** | **94.0** |

### 2.3. Khoảng tin cậy thống kê (Confidence Intervals) và đối chiếu ngưỡng an toàn

Từ $E_{\text{dự án}} = 431.0\text{ giờ}$ và $SD_{\text{dự án}} = \sqrt{142.11} = 11.92\text{ giờ}$:

| Mức độ tin cậy | Công thức | Khoảng nỗ lực ước lượng (`person-hours`) | So sánh với ngưỡng an toàn `511.4h` (`85%` của `601.6h`) |
| :---: | :---: | :---: | :--- |
| **68.26%** | $E \pm 1 \cdot SD$ | **`419.1h – 442.9h`** | Thấp hơn ngưỡng trần `511.4h` là `68.5h` (An toàn) |
| **95.45%** | $E \pm 2 \cdot SD$ | **`407.2h – 454.8h`** | Thấp hơn ngưỡng trần `511.4h` là `56.6h` (An toàn) |
| **99.73%** | $E \pm 3 \cdot SD$ | **`395.2h – 466.8h`** | Cận trên `466.8h` vẫn thấp hơn `511.4h` (An toàn) |
| **Kế hoạch + 15% Dự phòng** | $1.15 \times E$ | **`495.65h`** | Chiếm **`82.39%`** tổng `Available Hours` (`601.6h`), đạt ngưỡng `≤ 511.4h` |

### 2.4. Đối chiếu tải sơ bộ theo 03 giai đoạn (`Sprint 1–2`, `Sprint 3–4`, `Sprint 5–6`)

> *Quy ước phân bổ giai đoạn:* Gói giám sát xuyên suốt `1.1.3` (`24.0h`) được chia đều $1/3$ cho mỗi giai đoạn (Tân `5.0h`, Dũng `1.0h`, Luân `2.0h` mỗi giai đoạn); gói `1.4.2` (kéo dài `Sprint 2–3`, hoàn thiện cô lập `project_id` và tích hợp Vector DB ở `Sprint 3`) được tính tải vào giai đoạn `Sprint 3–4`.

| Thành viên | Sprint 1–2 (`S1–2`)<br>*(Phân bổ / Available)* | Sprint 3–4 (`S3–4`, thi GK)<br>*(Phân bổ / Available)* | Sprint 5–6 (`S5–6`, thi CK)<br>*(Phân bổ / Available)* | Tổng 12 tuần<br>*(Phân bổ / Available)* | Tổng kèm `15%` dự phòng | Cảnh báo tải sơ bộ |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Nguyễn Duy Tân** | `35.5 / 54.0h` (**`65.7%`**) | `31.0 / 45.0h` (**`68.9%`**) | `26.0 / 42.0h` (**`61.9%`**) | `92.5 / 141.0h` (**`65.6%`**) | `106.38h` (`75.4%`) | Ổn định trong ngưỡng tối ưu `60%–85%` |
| **Phạm Anh Dũng** | `54.0 / 64.0h` (**`84.4%`**) | **`62.0 / 54.4h` (`114.0%`)** | `21.5 / 51.2h` (**`42.0%`**) | `137.5 / 169.6h` (**`81.1%`**) | `158.13h` (`93.2%`) | **Quá tải cục bộ tại Sprint 3–4 (`114.0%`)** do tập trung `1.4.2`, `1.4.4`, `1.5.1`, `1.5.2` (SPOF `S05`) |
| **Nguyễn Thế Luân** | `55.0 / 57.0h` (**`96.5%`**) | `28.0 / 48.0h` (**`58.3%`**) | `24.0 / 45.0h` (**`53.3%`**) | `107.0 / 150.0h` (**`71.3%`**) | `123.05h` (`82.0%`) | Sát trần ở `Sprint 1–2` (`96.5%`) khi gánh Core Web; còn dư tải ở `Sprint 3–4` |
| **Trịnh Quang Huy** | `45.5 / 54.0h` (**`84.3%`**) | `17.0 / 45.0h` (**`37.8%`**) | `31.5 / 42.0h` (**`75.0%`**) | `94.0 / 141.0h` (**`66.7%`**) | `108.10h` (`76.7%`) | Dư công suất ở `Sprint 3–4` (`37.8%`), có thể san sẻ UI/Test cho Dũng |
| **TOÀN NHÓM (4 TV)** | **`190.0 / 229.0h` (`83.0%`)** | **`138.0 / 192.4h` (`71.7%`)** | **`103.0 / 180.2h` (`57.2%`)** | **`431.0 / 601.6h` (`71.6%`)** | **`495.65h` (`82.4%`)** | **Tổng thể đạt ngưỡng `≤ 85%` (`495.65h ≤ 511.4h`)**, cần cân bằng lại `Sprint 3–4` |

> **Ghi nhận bàn giao sang Tệp `03_danh_gia_va_can_bang_nguon_luc.md`:** Ở cấp độ toàn dự án 12 tuần và giai đoạn thi cuối kỳ (`Sprint 5–6`), tổng tải của cả 4 thành viên đều an toàn. Tuy nhiên, nếu giữ nguyên phân bổ thô theo RACI gốc, **Phạm Anh Dũng** bị vượt ngưỡng ở **Sprint 3–4 (`114.0%`)** vì là điểm nghẽn đơn điểm (SPOF) kỹ năng `S05` (AI/RAG/LLM), trong khi **Nguyễn Thế Luân (`58.3%`)** và **Trịnh Quang Huy (`37.8%`)** đều còn dư công suất cùng thời điểm. Tệp `03` cần thực hiện *Resource Leveling* và thiết lập cơ chế *Pair-Work / Backup* để kéo tải của Dũng ở Sprint 3–4 xuống dưới `85%`.

### 2.5. Giải trình Cơ sở ước lượng (Basis of Estimates) & Cảnh báo rủi ro độ bất định cao (`C06`, `C07`)

Để đảm bảo mọi con số `O, M, P` đều có căn cứ định lượng rõ ràng (không điền số tròn cảm tính) và nhận diện sớm các gói có độ bất định cao (`SD >= 3.00h` hoặc biên độ `P - O >= 18h`), bảng dưới đây giải trình cơ sở ước lượng và mức cảnh báo rủi ro cho toàn bộ **23 gói công việc WBS Cấp 3**:

| Mã WBS | Issue | `P - O` (`giờ`) | `SD` (`sigma`) | Mức rủi ro tiến độ | Cơ sở ước lượng định lượng (Basis of Estimates) & Ghi chú kiểm soát |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **1.1.1** | `#1` | `8h` | `1.33` | Thấp | Thực tế hoàn thành bộ 04 tài liệu phạm vi Task 01 (~25 trang Markdown, 23 gói WBS, bảng RACI 4 thành viên) + 1 vòng review đồng bộ nhân sự. |
| **1.1.2** | `#2` | `8h` | `1.33` | Thấp | Thực tế cấu hình `src/docker-compose.yml` (6 container: Postgres 16, Redis 7, Qdrant, Backend, AI Service, Frontend), `init.sql` (5 bảng nền) và tài liệu Git workflow (`f25e9a6`). |
| **1.1.3** | `#3` | `12h` | `2.00` | Trung bình | Định mức điều phối Agile xuyên suốt 6 Sprint: `2 buổi họp/Sprint × 6 Sprint` (Sprint Planning & Review/Retro) + theo dõi sổ rủi ro, cập nhật GitHub Projects và xử lý phiếu CR (`~4.0h/Sprint`). |
| **1.2.1** | `#4` | `14h` | `2.33` | Trung bình | Đặc tả SRS cho 20 yêu cầu chức năng (`F-01..F-20`), 7 yêu cầu phi chức năng (`NF-01..NF-07`), luồng 3 vai trò và chuẩn hóa 1–2 bộ Rubric/Quy chế mẫu của Khoa thành cấu trúc tiêu chí JSON. |
| **1.2.2** | `#5` | `14h` | `2.33` | Trung bình | Thiết kế kiến trúc tách biệt Core Web (`:4000`) ↔ AI Service (`:8000`), ERD CSDL quan hệ (8–10 bảng nghiệp vụ mở rộng từ 5 bảng nền), hợp đồng REST/SSE API và Qdrant Payload Schema (`project_id`, `doc_type`, `page_number`). |
| **1.2.3** | `#6` | `14h` | `2.33` | Trung bình | Thiết kế Wireframe/UI Responsive cho ~12–14 màn hình thuộc 3 vai trò (`Student`, `Lecturer`, `Admin`), trọng tâm là màn hình phòng thi mô phỏng Streaming và báo cáo chấm điểm Rubric. |
| **1.3.1** | `#7` | `8h` | `1.33` | Thấp | Xây dựng 4 API Auth (Login, Register/Seed, Refresh JWT, Profile), middleware phân quyền RBAC 3 vai trò trên Express và màn hình đăng nhập/bảo vệ route trên Vite. |
| **1.3.2** | `#8` | `14h` | `2.33` | Trung bình | CRUD đợt đồ án + parser CSV/Excel nhập danh sách 100–300 SV/GV kèm kiểm tra trùng mã SV/email, báo lỗi từng dòng và giao diện quản trị đợt ĐATN. |
| **1.3.3** | `#9` | `14h` | `2.33` | Trung bình | Máy trạng thái đề tài (`Draft → Pending → Approved / Revision Requested`), 5 REST endpoints đăng ký/phân công GVHD/duyệt đề tài kèm lịch sử nhận xét và 3 màn hình nghiệp vụ. |
| **1.3.4** | `#10` | `14h` | `2.33` | Trung bình | Upload multipart tệp `PDF/DOCX <= 20 MB`, kiểm tra MIME/checksum `SHA-256`, quản lý phiên bản (`v1, v2...`), lưu trữ file và bắn sự kiện sang Redis Queue kích hoạt index RAG. |
| **1.3.5** | `#11` | `14h` | `2.33` | Trung bình | 3 module mức `Should/Could`: nhật ký mốc tiến độ tuần (`F-04`), xếp lịch tiểu ban/nhập điểm hội đồng (`F-06`) và thông báo in-app/email cơ bản (`F-07`, cắt giảm nếu thiếu giờ). |
| **1.4.1** | `#12` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Worker bất đồng bộ trên Redis Queue + parser PDF/DOCX tiếng Việt dài `50–100 trang` hoàn thành `< 60s` (`NF-01`). *Rủi ro:* Lỗi font Unicode tổ hợp, bảng biểu phức tạp làm tăng thời gian xử lý `P = 32h`. |
| **1.4.2** | `#13` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Thuật toán semantic/recursive chunking giữ số trang/đề mục, gọi `text-embedding-3-small` theo batch và lưu Qdrant kèm bộ lọc bắt buộc `project_id` (`NF-03`, 0 ca rò rỉ chéo). *Rủi ro:* Tinh chỉnh kích thước chunk & overlap. |
| **1.4.3** | `#14` | `14h` | `2.33` | Trung bình | CRUD & pipeline lập chỉ mục riêng cho kho tri thức chuẩn của Khoa (Quy chế ĐATN, khung Rubric chấm điểm theo chuyên ngành) dùng chung cho các phiên đánh giá. |
| **1.4.4** | `#15` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Kết hợp truy vấn ngữ nghĩa (`Top-K = 5–6`) trên cả collection báo cáo SV (`project_id`) lẫn collection Rubric Khoa, chuẩn hóa trích dẫn nguồn `[Trang x, Mục y]`. *Rủi ro:* Độ chính xác truy xuất trên câu hỏi tổng hợp. |
| **1.5.1** | `#16` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Luồng phỏng vấn hội đồng AI qua SSE Streaming đạt `TTFT <= 2.5s` (`NF-02`), quản lý ngữ cảnh hội thoại nhiều lượt để sinh câu hỏi xoáy sâu (*follow-up*) và cấu hình 3 mức độ khó (`F-12`). *Rủi ro:* Xử lý đứt kết nối stream & độ trễ mạng. |
| **1.5.2** | `#17` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Thiết kế System Prompt chấm điểm từng tiêu chí Rubric, ép đầu ra JSON Schema chặt chẽ, chỉ ra lỗ hổng kèm trích dẫn trang và bộ lọc *Prompt Injection* cơ bản (`NF-04`). *Rủi ro:* LLM trả sai schema hoặc chấm lệch thang điểm. |
| **1.5.3** | `#18` | `14h` | `2.33` | Trung bình | Lưu transcript phiên hỏi–đáp & bảng điểm JSON vào PostgreSQL, xuất báo cáo luyện tập ra PDF/Markdown (`F-15`), chia sẻ link cho GVHD (`F-16`) và gợi ý câu hỏi phản biện (`F-17`). |
| **1.5.4** | `#19` | `14h` | `2.33` | Trung bình | Bộ đếm giới hạn `3 phiên/ngày` & `8.000 token/phiên` (`F-18`), cơ chế Exponential Backoff Retry/Timeout & Audit Log (`NF-05`), màn hình Admin Dashboard thống kê token (`F-19`) và nút Thumbs Up/Down (`F-20`). |
| **1.6.1** | `#20` | `14h` | `2.33` | Trung bình | Viết ~35–45 test cases tự động (Jest/Supertest cho RBAC, đề tài, versioning; Pytest + Mock LLM cho parser, bộ lọc cô lập `project_id` trên Qdrant và schema JSON). |
| **1.6.2** | `#21` | **`18h`** | **`3.00`** | **⚠️ Cao (`C06`)** | Thu thập, ẩn danh & làm sạch `15–20 báo cáo ĐATN mẫu`, lập bộ câu hỏi/điểm tham chiếu và chạy `5 vòng` đánh giá độ bám sát (*Faithfulness*) / tinh chỉnh prompt. *Rủi ro:* Thời gian làm sạch dữ liệu PDF thực tế và tinh chỉnh giảm ảo giác. |
| **1.6.3** | `#22` | `14h` | `2.33` | Trung bình | Viết kịch bản `k6` / `Locust` giả lập `30–50 người dùng đồng thời` nộp file và mở phiên Streaming, đo độ trễ hàng đợi Redis, RAM container và thống kê chi phí token thực tế/phiên. |
| **1.6.4** | `#23` | **`22h`** | **`3.67`** | **⚠️ Rất cao (`C06`)** | Đóng gói hoàn chỉnh Docker Compose + GitHub Actions CI, triển khai máy chủ Pilot, điều phối UAT với `10–15 SV` & `3–5 GV`, vá lỗi UX/Prompt phát sinh, viết HDSD 3 vai trò, báo cáo tổng kết NCKH, slide và kịch bản bảo vệ. *Rủi ro:* Phụ thuộc lịch rảnh người dùng UAT và trùng kỳ thi cuối kỳ (`S5–6`). |

> **Tổng hợp cảnh báo rủi ro tiến độ (`C06`):** Có **07/23 gói công việc** mang độ bất định cao (`SD >= 3.00h`, biên độ `P - O` từ `18h` đến `22h`), gồm: `1.4.1`, `1.4.2`, `1.4.4`, `1.5.1`, `1.5.2`, `1.6.2` (`SD = 3.00h`) và cao nhất là `1.6.4` (`SD = 3.67h`). Nhóm kiểm soát nhóm gói này bằng **Quỹ dự phòng rủi ro 15% (`64.65h`)**, bố trí **Pair Work chống SPOF** ở Tệp `03` và giữ tải cơ sở ở `Sprint 5–6` dưới `67%` để tạo đệm hấp thụ trễ hạn.

#### 2.5.1. Nguồn tham khảo định mức & Minh họa phân rã thời gian chi tiết *(Bổ sung theo góp ý phản biện GV)*

Để làm rõ cơ sở chia thời gian cho từng gói công việc (thay vì ước lượng cảm tính), nhóm kết hợp **03 nguồn tham chiếu định mức**:
1. **Chuẩn phương pháp luận (*PMI PMBOK Guide, 7th Ed.*):** Áp dụng đồng thời *Analogous Estimating* (đối chiếu tương đồng), *Parametric Estimating* (định mức theo số màn hình/endpoint/test case) và *Three-Point PERT* ($E = (O + 4M + P)/6$) kèm *Focus Factor* `0.75–0.80` cho nhóm sinh viên.
2. **Dữ liệu thực nghiệm nội bộ (*Historical Baseline* của nhóm):** Đo thực tế gói `1.1.2` (`#2` — dựng `docker-compose.yml` 6 container + `init.sql` 5 bảng + Git workflow) hết **`11.5 giờ`**, sát với $E = 12.0h$ (sai lệch `< 5%`), làm mốc hiệu chuẩn tốc độ code của nhóm.
3. **Định mức năng suất kỹ thuật (*COCOMO II / ISBSG Productivity Benchmark* & tài liệu thực hành *FastAPI / Qdrant / Express*):** Với trình độ Sinh viên năm 3–4 / Fresher IT, định mức trung bình là `1.5–2.5 giờ / REST endpoint CRUD + validation`, `1.5–2.0 giờ / màn hình UI Responsive`, và hệ số bất định kỹ thuật `1.4×–1.6×` cho các tác vụ AI/RAG mới (xử lý PDF tiếng Việt, chunking, tinh chỉnh prompt).

**Minh họa phân rã thời gian cụ thể cho 02 gói điển hình:**

- **Ví dụ 1 — Gói `1.3.1` (`#7` — Xác thực JWT & Phân quyền RBAC 3 vai trò: `O = 12h`, `M = 16h`, `P = 20h`, `E = 16.0h`):**
  1. Thiết kế bảng `users`, `roles`, seed tài khoản mẫu (`Student/Lecturer/Admin`) trên PostgreSQL: **`2.0h`** *(tham chiếu thực nghiệm gói `1.1.2`)*.
  2. Xây dựng 04 REST API (`POST /auth/login`, `/auth/register`, `/auth/refresh`, `GET /auth/me`) trên Express (`~1.1h/endpoint` theo benchmark CRUD): **`4.5h`**.
  3. Viết Middleware xác thực JWT & phân quyền RBAC 3 vai trò + chặn truy cập chéo: **`2.5h`**.
  4. Dựng giao diện đăng nhập, lưu token an toàn & Protected Routes trên Vite Frontend: **`4.5h`**.
  5. Viết test case kiểm thử phân quyền (Jest/Supertest) & sửa lỗi phát sinh: **`2.5h`**.
  → **Tổng kịch bản khả dĩ nhất `M = 16.0h`** (biên độ `O = 12h` nếu tái sử dụng template auth sẵn; `P = 20h` nếu phát sinh lỗi CORS/refresh token).

- **Ví dụ 2 — Gói `1.4.1` (`#12` — Pipeline Parser PDF/DOCX tiếng Việt & Hàng đợi Redis Queue: `O = 14h`, `M = 20h`, `P = 32h`, `E = 21.0h`):**
  1. Thiết lập Redis Queue & Background Worker trên FastAPI (`ai-service`): **`3.5h`** *(tham chiếu tài liệu FastAPI BackgroundTasks / Celery-RQ)*.
  2. Tích hợp `PyMuPDF` (`fitz`) và `python-docx` trích xuất văn bản giữ nguyên metadata `page_number` & đề mục cho báo cáo `50–100 trang`: **`6.0h`**.
  3. Chuẩn hóa Unicode tiếng Việt (NFC), lọc header/footer lặp & xử lý bảng biểu/lỗi MIME: **`4.5h`**.
  4. Đồng bộ trạng thái job (`Pending → Processing → Ready / Failed`) qua webhook/API về Core Web (`:4000`): **`3.5h`**.
  5. Đo hiệu năng thực tế đảm bảo `< 60s / báo cáo` (`NF-01`) & ghi log lỗi: **`2.5h`**.
  → **Tổng kịch bản khả dĩ nhất `M = 20.0h`**; áp dụng hệ số rủi ro kỹ thuật `1.6×` cho PDF tiếng Việt phức tạp/lỗi font nên **`P = 32.0h`**, cho ra **`E = (14 + 4×20 + 32)/6 = 21.0h`**.

---

## 3. Dự Toán Chi Phí Hạ Tầng, Phần Mềm & Dịch Vụ AI API (Chi Phí Thực Chi — Out-of-Pocket)

Tỷ giá quy đổi tham chiếu nhất quán với Tệp `01`: **`1 USD = 25.400 VNĐ`**.

### 3.1. Giả định đơn giá và mức tiêu thụ AI API (theo cấu hình `src/.env.example`)

- **Mô hình LLM chính (`API-01`):** `gpt-4o-mini` (qua `LLM_PROVIDER=openai` trong [`src/.env.example`](../../../src/.env.example)) — Đơn giá tham chiếu: **`$0.15 / 1M input tokens`** và **`$0.60 / 1M output tokens`**.
- **Mô hình Embedding (`API-02`):** `text-embedding-3-small` — Đơn giá tham chiếu: **`$0.02 / 1M input tokens`**.
- **Mô hình đối chiếu AI Eval (`LLM-as-a-Judge`, dùng nội bộ ở `TD-02`):** `gpt-4o` — Đơn giá tham chiếu: **`$2.50 / 1M input tokens`** và **`$10.00 / 1M output tokens`**.
- **Quy chuẩn 01 phiên mô phỏng (`DEFAULT_DAILY_SIMULATION_QUOTA=3`, `MAX_TOKENS_PER_SESSION=8000`):** Mỗi phiên gồm 5–6 lượt hỏi–đáp kèm ngữ cảnh RAG cộng dồn (`history + retrieved chunks + rubric`) và 01 lượt chấm điểm Rubric JSON (`F-14`), tiêu thụ ước tính trung bình **`~20.000 input tokens` + `~3.000 output tokens`**, tương đương **`~$0.0048 / phiên`** (`~122 VNĐ / phiên`).

### 3.2. Bảng dự toán chi phí AI API chi tiết (Bottom-Up)

| Hạng mục chi phí API | Mã RBS / WBS liên quan | Khối lượng token ước tính & Diễn giải | Chi phí (`USD`) | Thành tiền (`VNĐ`) |
| :--- | :---: | :--- | :---: | :---: |
| **1. Embedding báo cáo, Rubric & thử nghiệm chunking** | `API-02` / `1.4.2`, `1.4.3`, `1.6.2` | ~`12.5M input tokens` (`20` báo cáo Gold Dataset 50–100 trang × `3` vòng thử kích thước chunk + kho Rubric + query Pilot) = `$0.25`, cộng `$0.25` thử nghiệm chiến lược tách bảng/re-index | **`$0.50`** | `12.700 VNĐ` |
| **2. LLM phát triển & tinh chỉnh Prompt (Sprint 3–4)** | `API-01` / `1.5.1`, `1.5.2`, `1.6.1` | ~`300` lượt chạy thử mô phỏng + Guardrails + JSON Rubric (`6.00M input` × `$0.15` + `0.90M output` × `$0.60`) = `$0.90 + $0.54` | **`$1.44`** | `36.576 VNĐ` |
| **3. LLM đánh giá chất lượng AI Eval trên Gold Dataset** | `API-01` / `1.6.2` (`TD-02`) | `20` báo cáo × `5` vòng tinh chỉnh prompt trên `gpt-4o-mini` (`5.00M in` + `1.00M out` = `$1.35`) + đối chiếu `LLM-as-a-Judge` với `gpt-4o` (`1.00M in` + `0.20M out` = `$2.50 + $2.00` = `$4.50`) | **`$5.85`** | `148.590 VNĐ` |
| **4. LLM kiểm thử tải đồng thời (30–50 user)** | `API-01` / `1.6.3` (`TD-03`) | ~`160` phiên mô phỏng giả lập tải (`3.20M input` × `$0.15` + `0.50M output` × `$0.60`) = `$0.48 + $0.30` | **`$0.78`** | `19.812 VNĐ` |
| **5. LLM vận hành thử nghiệm UAT Pilot (Sprint 6)** | `API-01` / `1.6.4` (`TD-04`) | `15` SV × `3` lượt/ngày × `7` ngày (`315` phiên) + `35` phiên demo của `3–5` GV = ~`350` phiên (`7.00M in` + `1.05M out`) = `$1.05 + $0.63` | **`$1.68`** | `42.672 VNĐ` |
| **Tổng chi phí AI API cơ sở** | — | Toàn bộ nhu cầu Dev, AI Eval, Load Test & Pilot | **`$10.25`** | **`260.350 VNĐ`** |
| **Quỹ dự phòng rủi ro API (`20%`)** | `4.3` | Dự phòng tăng vòng lặp tinh chỉnh prompt / vượt ngưỡng token khi test | **`$2.05`** | **`52.070 VNĐ`** |
| **TỔNG NGÂN SÁCH AI API (CÓ DỰ PHÒNG)** | — | **Nằm gọn trong khung `10–15 USD` (`254.000–381.000 VNĐ`) của Tệp `01`** | **`$12.30`** | **`312.420 VNĐ`** |

### 3.3. Bảng dự toán hạ tầng tính toán (`HW`) & phần mềm công cụ (`SW`)

| Mã RBS | Hạng mục hạ tầng / phần mềm | Cấu hình / Bản quyền sử dụng | Đơn vị & Thời gian | Phương án A *(Server Khoa / Free Tier)* | Phương án B *(Thuê VPS riêng Pilot)* |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **`SW-01`** | Công cụ QLDA & Dev (`Git/GitHub`, `GitHub Projects`, `VS Code`, `Docker Desktop`) | Gói miễn phí / GitHub Student Pack | `4` tài khoản / `3` tháng | `0 VNĐ` | `0 VNĐ` |
| **`SW-02`** | Ngăn xếp Backend & Frontend (`Node.js 20`, `Express`, `Vite`, `Python 3.11`, `FastAPI`) | Mã nguồn mở (`MIT / Apache 2.0`) | `3` service / `3` tháng | `0 VNĐ` | `0 VNĐ` |
| **`SW-03`** | CSDL & Vector Store (`PostgreSQL 16`, `Redis 7`, `Qdrant`) | Mã nguồn mở tự host qua Docker Compose | `3` container / `3` tháng | `0 VNĐ` | `0 VNĐ` |
| **`HW-01`** | 04 Laptop cá nhân của thành viên (`CPU ≥ 4 nhân`, `8–16 GB RAM`) | Tài sản cá nhân sẵn có, không phát sinh mua sắm | `4` máy / `12` tuần | `0 VNĐ` | `0 VNĐ` |
| **`HW-02`** | Hạ tầng chạy Pilot / Staging (`2 vCPU`, `4 GB RAM`, `50 GB SSD`, Ubuntu 22.04 + Docker + SSL Let's Encrypt) | Tận dụng server Lab Khoa / Local tunnel *(PA A)* hoặc thuê VPS nội địa 1 tháng Sprint 6 *(PA B)* | `1` máy chủ / `1` tháng | `0 VNĐ` | `200.000 VNĐ` |
| **TỔNG HẠ TẦNG & PHẦN MỀM** | — | — | — | **`0 VNĐ`** | **`200.000 VNĐ`** |

### 3.4. Tổng hợp ngân sách thực chi tiền mặt (Out-of-Pocket Cash Budget)

| Khoản mục tiền mặt thực chi | Phương án A *(Server Khoa / Free Tier)* | Phương án B *(Thuê VPS Sprint 6)* | Ghi chú kiểm soát |
| :--- | :---: | :---: | :--- |
| **1. Chi phí AI API cơ sở (`API-01` + `API-02`)** | `260.350 VNĐ` (`$10.25`) | `260.350 VNĐ` (`$10.25`) | Thanh toán theo thực tế tiêu thụ (`Pay-as-you-go`) |
| **2. Chi phí hạ tầng máy chủ Pilot (`HW-02`)** | `0 VNĐ` | `200.000 VNĐ` | Chỉ phát sinh ở PA B nếu không dùng server Khoa |
| **3. Quỹ dự phòng rủi ro API (`20%` chi phí API)** | `52.070 VNĐ` (`$2.05`) | `52.070 VNĐ` (`$2.05`) | Chỉ giải ngân khi phát sinh biến động token |
| **TỔNG TIỀN MẶT THỰC CHI TỐI ĐA** | **`312.420 VNĐ`** | **`512.420 VNĐ`** | Bình quân **`78.105 – 128.105 VNĐ / thành viên`** |

---

## 4. Dự Toán Chi Phí Nhân Công Quy Đổi Giả Định (Tách Biệt Học Thuật)

> **Lưu ý kế toán dự án:** Toàn bộ dự án do 04 sinh viên tự thực hiện trong khuôn khổ học phần nên **không phát sinh chi phí tiền mặt trả lương**. Bảng dưới đây thực hiện quy đổi giá trị công sức lao động giả định theo mức đơn giá tham khảo của Tệp `01` (`60.000–80.000 VNĐ/giờ công`) để phục vụ thực hành lập tổng dự toán CNTT và **tách biệt hoàn toàn** với ngân sách thực chi ở Mục 3.

### 4.1. Bảng quy đổi chi phí nhân công giả định theo vai trò

| Thành viên | Vai trò đảm nhiệm chính | Giờ công cơ sở $E$ (`giờ`) | Đơn giá quy đổi (`VNĐ/giờ`) | Chi phí nhân công cơ sở (`VNĐ`) | Dự phòng `15%` (`VNĐ`) | Tổng quy đổi có dự phòng (`VNĐ`) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Nguyễn Duy Tân** | Nhóm trưởng (`PM / BA / QA / AI Eval`) | `92.5h` | `70.000` | `6.475.000` | `971.250` | `7.446.250` |
| **Phạm Anh Dũng** | Dev chính (`Tech Lead / AI-RAG / BE`) | `137.5h` | `80.000` | `11.000.000` | `1.650.000` | `12.650.000` |
| **Nguyễn Thế Luân** | Thành viên (`Core Web Dev / BA / Scope`) | `107.0h` | `70.000` | `7.490.000` | `1.123.500` | `8.613.500` |
| **Trịnh Quang Huy** | Thành viên (`UI/UX / Frontend Dev / QA`) | `94.0h` | `65.000` | `6.110.000` | `916.500` | `7.026.500` |
| **TỔNG CỘNG (4 TV)** | — | **`431.0h`** | **TB `72.100`** | **`31.075.000`** | **`4.661.250`** | **`35.736.250`** |

### 4.2. Tổng hợp dự toán ngân sách dự án phân tách 2 lớp

| Lớp ngân sách | Bản chất tài chính | Giá trị cơ sở | Quỹ dự phòng | Tổng dự toán |
| :--- | :--- | :---: | :---: | :---: |
| **Lớp 1 — Chi phí thực chi (Out-of-Pocket)** | Tiền mặt thực tế nhóm chi trả (AI API + VPS tùy chọn) | `260.350 – 460.350 VNĐ` | `52.070 VNĐ` (`20%` API) | **`312.420 – 512.420 VNĐ`** |
| **Lớp 2 — Chi phí nhân công quy đổi giả định** | Giá trị công sức 04 thành viên (chỉ phục vụ hạch toán học thuật) | `31.075.000 VNĐ` | `4.661.250 VNĐ` (`15%` công) | **`35.736.250 VNĐ`** |

---

## 5. Cơ Chế Kiểm Soát Chi Phí AI API & Đầu Vào Cho Bước Tiếp Theo

Để bảo đảm chi phí thực chi luôn nằm dưới trần ngân sách `$12.30` (`312.420 VNĐ`), nhóm áp dụng 5 cơ chế kiểm soát kỹ thuật ngay trong mã nguồn:

1. **Áp đặt hạn mức cứng ở tầng ứng dụng (`F-18`):** Mỗi sinh viên bị giới hạn `DEFAULT_DAILY_SIMULATION_QUOTA=3` phiên/ngày và trần `MAX_TOKENS_PER_SESSION=8000` token/phiên ngay trong [`src/.env.example`](../../../src/.env.example).
2. **Tách Adapter mô hình & dùng Mock/Stub khi chạy Unit Test (`NF-07`, `TD-01`):** Toàn bộ bộ Unit Test và Integration Test tự động (`1.6.1`) chạy qua lớp giả lập *Mock LLM Response* thay vì gọi API thật, chỉ gọi API thật khi kiểm thử tích hợp có chọn lọc và chạy `AI Eval` (`1.6.2`).
3. **Chống bóc tách & nhúng vector trùng lặp (`F-08`, `F-09`):** Tính mã băm (`SHA-256` checksum) cho tệp báo cáo khi upload (`1.3.4`); nếu tệp không thay đổi nội dung sẽ tái sử dụng vector đã lưu trong Qdrant thay vì gọi lại `Embedding API`.
4. **Giới hạn ngữ cảnh truy xuất (`Top-K`) & tóm tắt lịch sử hội thoại (`F-11`, `F-13`):** Truy xuất tối đa `Top-K = 5–6` đoạn văn bản liên quan nhất theo `project_id` và chỉ giữ cửa sổ hội thoại gần nhất để tránh phình to `input tokens` ở các lượt *follow-up*.
5. **Cảnh báo trên Admin Dashboard (`F-19`) & Hard Cap tài khoản API:** Ghi nhận token tiêu thụ theo từng phiên vào Audit Log để hiển thị trên Dashboard Admin, đồng thời thiết lập *Hard Spending Limit* ở mức `$15.00` trực tiếp trên trang quản trị của nhà cung cấp LLM API.

**Chuyển tiếp công việc:** Toàn bộ bảng ước lượng PERT (`431.0h` cơ sở / `495.65h` kèm dự phòng), cảnh báo quá tải cục bộ của Phạm Anh Dũng ở `Sprint 3–4` (`114.0%`) và dự toán ngân sách trên là dữ liệu đầu vào trực tiếp cho tài liệu **`03_danh_gia_va_can_bang_nguon_luc.md`** (phụ trách: Phạm Anh Dũng).
