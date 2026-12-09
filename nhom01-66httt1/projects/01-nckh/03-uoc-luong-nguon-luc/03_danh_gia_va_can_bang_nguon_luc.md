# 03. Đánh Giá Nguồn Lực, Phân Tích Skill Gap / SPOF Và Cân Bằng Tải

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách tài liệu:** Phạm Anh Dũng (`2451160762` — Dev chính / Tech Lead / AI-RAG)
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Khung thời gian dự án:** 12 tuần (03 tháng — 06 Sprint, mỗi Sprint 02 tuần)
- **Tài liệu đầu vào tham chiếu:**
  - [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) (RBS 4 nhóm nguồn lực, Skill Matrix 8 kỹ năng `S01–S08`, Quỹ giờ khả dụng thực tế `601.6 giờ`).
  - [`02_bang_uoc_luong_pert_wbs.md`](./02_bang_uoc_luong_pert_wbs.md) (Ước lượng PERT 3 điểm cho 23 gói WBS `1.1.1`–`1.6.4`, tổng cơ sở `431.0 giờ` / kèm dự phòng `15%` là `495.65 giờ`, dự toán chi phí API/Hạ tầng).
  - Ma trận RACI & Quy trình kiểm soát thay đổi ([`../01-pham-vi-du-an/04_raci_va_kiem_soat_pham_vi.md`](../01-pham-vi-du-an/04_raci_va_kiem_soat_pham_vi.md)).

---

## 1. Đánh Giá Cân Bằng Tải Nhân Lực Trước Điều Chỉnh (Capacity vs. Demand)

### 1.1. Công thức và ngưỡng đánh giá áp dụng
```text
Available Hours (Quỹ giờ khả dụng) = Giờ rảnh thực tế (đã trừ lịch học & thi) × Focus Factor
Utilization (%)                    = (Tổng giờ ước lượng E được giao / Available Hours) × 100%
```

| Ngưỡng `Utilization (%)` | Trạng thái | Hành động kỹ thuật |
| :---: | :--- | :--- |
| `< 60%` | Dư tải (`Under-utilized`) | Xem xét phân bổ thêm việc hỗ trợ thành viên đang quá tải |
| `60% – 85%` | Tối ưu / An toàn (`Optimal`) | Giữ nguyên kế hoạch phân công |
| `86% – 100%` | Cận biên (`High Risk`) | Theo dõi sát tiến độ; không giao thêm việc phát sinh |
| `> 100%` | **Quá tải (`Over-allocated`)** | **Bắt buộc điều chỉnh** bằng *Resource Leveling* / *Resource Smoothing* |

### 1.2. Bảng phân tích Utilization (%) trước điều chỉnh (từ dữ liệu PERT Tệp `02`)

| Thành viên | Sprint 1–2 (`S1–2`)<br>*(Demand / Avail → Util)* | Sprint 3–4 (`S3–4`, thi GK)<br>*(Demand / Avail → Util)* | Sprint 5–6 (`S5–6`, thi CK)<br>*(Demand / Avail → Util)* | Toàn dự án 12 tuần<br>*(Cơ sở `E`)* | Kèm `15%` dự phòng | Nhận định trạng thái |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Nguyễn Duy Tân** | `35.5 / 54.0h` → `65.7%` *(Optimal)* | `31.0 / 45.0h` → `68.9%` *(Optimal)* | `26.0 / 42.0h` → `61.9%` *(Optimal)* | `92.5 / 141.0h` → **`65.6%`** | `106.38h` (`75.4%`) | Ổn định cả 3 giai đoạn; còn dư nhẹ ở `S1–2` |
| **Phạm Anh Dũng** | `54.0 / 64.0h` → `84.4%` *(Optimal)* | **`62.0 / 54.4h` → `114.0%` *(Over-allocated)*** | `21.5 / 51.2h` → `42.0%` *(Under-utilized)* | `137.5 / 169.6h` → **`81.1%`** | `158.13h` (`93.2%`) | **Quá tải nghiêm trọng ở `S3–4` (`+7.6h` vượt trần `100%`)**, dư tải ở `S5–6` |
| **Nguyễn Thế Luân** | **`55.0 / 57.0h` → `96.5%` *(High Risk)*** | `28.0 / 48.0h` → `58.3%` *(Under-utilized)* | `24.0 / 45.0h` → `53.3%` *(Under-utilized)* | `107.0 / 150.0h` → **`71.3%`** | `123.05h` (`82.0%`) | Cận biên ở `S1–2` khi dồn Core Web (`F-01..F-05`), dư công suất ở `S3–4` |
| **Trịnh Quang Huy** | `45.5 / 54.0h` → `84.3%` *(Optimal)* | `17.0 / 45.0h` → `37.8%` *(Under-utilized)* | `31.5 / 42.0h` → `75.0%` *(Optimal)* | `94.0 / 141.0h` → **`66.7%`** | `108.10h` (`76.7%`) | Dư tải rất lớn ở `S3–4` (`37.8%`), đủ dư địa hỗ trợ UI Streaming & Test |
| **TOÀN NHÓM (4 TV)** | **`190.0 / 229.0h` (`83.0%`)** | **`138.0 / 192.4h` (`71.7%`)** | **`103.0 / 180.2h` (`57.2%`)** | **`431.0 / 601.6h` (`71.6%`)** | **`495.65h` (`82.4%`)** | Chênh lệch tải ở `S3–4` lên tới **`76.2%`** (`114.0%` vs `37.8%`) |

### 1.3. Chẩn đoán các nút thắt tải trọng
1. **Nút thắt quá tải `S3–4` — Phạm Anh Dũng (`114.0%`):** Bốn gói WBS có độ bất định cao nhất (`SD = 3.00h`) là `1.4.2` (`14.0h`), `1.4.4` (`14.0h`), `1.5.1` (`11.5h`), `1.5.2` (`12.5h`) cùng rơi vào giai đoạn thi giữa kỳ (`Available = 54.4h`). Nếu không cân bằng, rủi ro trượt mốc Sprint 4 gần như chắc chắn xảy ra.
2. **Nút thắt cận biên `S1–2` — Nguyễn Thế Luân (`96.5%`):** Luân vừa đồng phân tích `1.2.1` (`5.5h`) vừa gánh chính 4 gói Core Web `1.3.1`–`1.3.4` (`27.0h`) và tham gia `1.4.1`, `1.4.3` (`10.5h`), chỉ còn `2.0h` đệm ở 4 tuần đầu.
3. **Mất cân đối giai đoạn `S3–4` và `S5–6`:** Trịnh Quang Huy chỉ dùng `37.8%` công suất ở `S3–4`, trong khi Phạm Anh Dũng giảm đột ngột xuống `42.0%` ở `S5–6`.

---

## 2. Phân Tích Khoảng Trống Kỹ Năng (Skill Gap) & Điểm Nghẽn Đơn Điểm (SPOF)

Đối chiếu **Skill Matrix (`S01–S08`)** từ [`01_co_cau_va_nang_luc_nguon_luc.md`](./01_co_cau_va_nang_luc_nguon_luc.md) với **23 gói WBS**:

### 2.1. Bảng phân tích Skill Gap (Khoảng trống kỹ năng)

| Mã Gap | Kỹ năng (`Skill Matrix`) | Gói WBS bị ảnh hưởng | Độ khó yêu cầu | Thực tế năng lực phụ trách / nhóm | Mức rủi ro | Biện pháp khắc phục cụ thể |
| :---: | :--- | :--- | :---: | :--- | :---: | :--- |
| **SG-01** | `S05` — **AI / LLM & Pipeline RAG** *(PDF/DOCX Parse, Qdrant, Streaming, Guardrails)* | `1.4.1`, `1.4.2`, `1.4.4`, `1.5.1`, `1.5.2` | `4/5` | TB nhóm `2.25/5`; Dũng `4/5`, Tân `2/5`, Luân `2/5`, Huy `1/5` | **Rất cao** | Thiết lập **Pair Work** giữa Dũng & Luân từ Sprint 2 (Luân nắm phần FastAPI wrapper, Qdrant filter `project_id`, logging citation); trích `4h` trong `1.4.1` làm tài liệu POC nội bộ và chuẩn hóa Prompt template. |
| **SG-02** | `S06` — **DevOps, Container & Redis Queue** *(Docker Compose, Async Worker, CI/CD)* | `1.1.2`, `1.4.1`, `1.6.3`, `1.6.4` | `3/5` | TB nhóm `2.75/5`; Dũng `4/5`, Luân `3/5`, Tân `2/5`, Huy `2/5` | **Trung bình** | Đã hoàn thiện khung `src/docker-compose.yml` và tài liệu [`git_workflow_va_moi_truong_dev.md`](../../../docs/02_ke_hoach/git_workflow_va_moi_truong_dev.md) ở Sprint 1; tổ chức buổi walkthrough `1.5h` để cả 4 thành viên chạy thành thạo `docker compose up`. |
| **SG-03** | `S03` — **Frontend SSE Streaming & Responsive UI** *(Giao diện phòng thi mô phỏng thời gian thực)* | `1.2.3`, `1.5.1`, `1.5.3` | `4/5` | Huy `4/5`, Dũng `3/5`, Luân `3/5`, Tân `2/5` | **Trung bình** | Chốt sẵn hợp đồng API SSE (`EventSource` / `fetch` stream chunk) giữa Dũng và Huy ngay cuối Sprint 2 để Huy chủ động dựng UI Streaming mà không chờ xong hoàn toàn backend LLM. |
| **SG-04** | `S07` — **AI Eval & Load Testing** *(Đo Faithfulness/Groundedness, giả lập 30–50 user)* | `1.6.2`, `1.6.3` | `4/5` | Tân `4/5` (QA/Eval), Huy `4/5` (QA), Dũng `3/5`, Luân `3/5` | **Thấp – TB** | Dùng kịch bản kiểm thử tải chuẩn (`k6` / `Locust`) và bảng chấm đối chiếu Gold Dataset 15–20 báo cáo đã thiết kế sẵn từ Sprint 1. |

### 2.2. Bảng nhận diện Điểm nghẽn đơn điểm (Single Point of Failure — SPOF)

| Mã SPOF | Hạng mục trọng yếu | Cá nhân phụ thuộc duy nhất | Tác động nếu thành viên bận / trùng lịch thi | Người dự phòng (`Backup`) & Cơ chế chuyển giao |
| :---: | :--- | :--- | :--- | :--- |
| **SPOF-01** | **Lõi AI/RAG Service** (`1.4.1`, `1.4.2`, `1.4.4`, `1.5.1`, `1.5.2`) | **Phạm Anh Dũng** (`S05 = 4/5`) | Tắc toàn bộ phân hệ B & C (`154.0h`, chiếm `35.7%` dự án), trễ mốc Demo/UAT Sprint 6 | **Backup chính: Nguyễn Thế Luân** (tiếp nhận API FastAPI, Redis Queue & Qdrant metadata filter qua Pair Work ở `1.4.2`, `1.4.4`). **Backup phụ (UI/Guardrails test): Trịnh Quang Huy** (nắm SSE client & JSON schema validation ở `1.5.1`, `1.5.2`). |
| **SPOF-02** | **Thiết kế UI/UX & Frontend chính** (`1.2.3`, `1.3.x` UI, `1.5.1` UI) | **Trịnh Quang Huy** (`S03 = 4/5`) | Giao diện thiếu nhất quán giữa 3 vai trò (`Student`/`Lecturer`/`Admin`), chậm nghiệm thu UAT | **Backup: Nguyễn Thế Luân (`S03 = 3/5`)** và **Phạm Anh Dũng (`S03 = 3/5`)** dùng chung bộ component UI chuẩn hóa từ Sprint 1 (`1.2.3`). |
| **SPOF-03** | **Điều phối Sprint, Gold Dataset & UAT Khoa** (`1.1.3`, `1.6.2`, `1.6.4`) | **Nguyễn Duy Tân** (`S01 = 4/5`, `S07 = 4/5`) | Gián đoạn liên hệ GVHD/Khoa lấy báo cáo mẫu và mất kiểm soát Change Request | **Backup: Nguyễn Thế Luân** (đồng phụ trách `1.1.3` CR, `1.2.1` SRS & `1.6.2` chuẩn hóa dữ liệu Gold Dataset). |

---

## 3. Đánh Giá Tính Khả Thi Hạ Tầng, Dữ Liệu Và Ngân Sách

### 3.1. Tính khả thi dữ liệu NCKH (`DT-01`, `DT-02`, `DT-03`)
- **Nguồn hợp pháp & Quyền sử dụng:** Bộ Quy chế/Rubric (`DT-01`) và 15–20 báo cáo mẫu (`DT-02`) được thu thập từ kho lưu trữ ĐATN nội bộ Khoa hoặc đồ án đã bảo vệ có sự đồng ý sử dụng cho mục đích nghiên cứu học phần (ẩn danh thông tin sinh viên trước khi lập chỉ mục).
- **Khối lượng chuẩn hóa & Khả thi nhân lực:** Không yêu cầu gán nhãn thủ công quy mô lớn (*supervised fine-tuning* thuộc Out-of-Scope `W-06`); chỉ cần rà soát định dạng `PDF/DOCX` có lớp văn bản (*text selectable*, `≤ 20 MB` theo `C-04`) và lập bảng điểm Rubric chuẩn đối chiếu trên 15–20 báo cáo trong gói `1.6.2` (`25.0h` — hoàn toàn khả thi với Tân + Luân + Dũng).
- **Phương án dự phòng dữ liệu:** Nếu tiến độ xin báo cáo mẫu từ Khoa chậm quá tuần 2, nhóm sử dụng ngay 10–15 báo cáo đồ án công khai (đã ẩn danh) của sinh viên các khóa trước/nguồn học thuật mở CNTT kết hợp Rubric chuẩn của Khoa để không làm chặn Sprint 2.

### 3.2. Tính khả thi hạ tầng tính toán & phần cứng (`HW-01`, `HW-02`)
- **Máy cá nhân (`HW-01`):** Do không tự train/fine-tune LLM (`W-06`), 6 container nền (`postgres`, `redis`, `qdrant`, `backend`, `ai-service`, `frontend`) tiêu thụ tổng cộng khoảng `2.0 – 3.0 GB RAM` khi chạy local — hoàn toàn khả thi trên laptop `8–16 GB RAM` của cả 4 thành viên. Với máy `8 GB RAM`, có thể chỉ bật 3 container hạ tầng (`postgres`, `redis`, `qdrant`) qua Docker và chạy trực tiếp `backend`/`frontend` bằng Node local.
- **Môi trường Pilot (`HW-02`):** Đủ chạy ổn định cho `30–50` người dùng đồng thời trên VPS `2 vCPU / 4 GB RAM` (hoặc máy chủ Lab Khoa) vì toàn bộ suy luận LLM nặng được xử lý phía API nhà cung cấp, máy chủ chỉ đảm nhiệm I/O HTTP, SSE Streaming, PostgreSQL và truy vấn vector Qdrant quy mô nhỏ (`< 50.000` vectors).

### 3.3. Tính khả thi ngân sách & Phương án thay thế miễn phí/mã nguồn mở
- **Khả năng chi trả của sinh viên:** Tổng tiền mặt thực chi dự kiến là **`312.420 VNĐ`** (Phương án A — Server Khoa/Free Tier) đến **`512.420 VNĐ`** (Phương án B — thuê VPS 1 tháng Pilot), tương đương **`78.105 – 128.105 VNĐ/thành viên`** — hoàn toàn nằm trong khả năng chi trả của nhóm sinh viên.
- **Phương án dự phòng miễn phí / mã nguồn mở (Fallback Plan nếu hết hạn mức API):**
  1. **Tầng LLM (`API-01`):** Nhờ tách lớp *Model Adapter* (`NF-07`, cấu hình qua biến `LLM_PROVIDER` trong `src/.env.example`), nhóm có thể chuyển ngay sang gói miễn phí **Google Gemini API (Free Tier)**, **Groq API (Llama 3 Free Tier)** hoặc chạy cục bộ bằng **Ollama** (`qwen2.5:7b` / `llama3.1:8b`) cho giai đoạn Dev & Test.
  2. **Tầng Embedding (`API-02`):** Thay `text-embedding-3-small` bằng mô hình mã nguồn mở miễn phí `sentence-transformers` (`paraphrase-multilingual-MiniLM-L12-v2` hoặc `bge-m3`) chạy CPU trong container `ai-service` mà không tốn phí token.
  3. **Tầng Hosting Pilot (`HW-02`):** Nếu không thuê VPS và chưa có server Khoa, sử dụng máy trạm cục bộ của nhóm chạy Docker Compose kết hợp **Cloudflare Tunnel** (miễn phí, có sẵn HTTPS) để phục vụ 1 tuần UAT Pilot.

---

## 4. Phương Án Cân Bằng Tải Nguồn Lực (Resource Leveling & Smoothing)

### 4.1. Danh sách 06 hành động điều chỉnh cụ thể (bảo toàn tổng `431.0 giờ`)

| Mã ĐC | Kỹ thuật áp dụng | Gói WBS / Issue | Nội dung điều chỉnh cụ thể | Tác động giờ công theo thành viên & giai đoạn |
| :---: | :--- | :---: | :--- | :--- |
| **ADJ-01** | *Resource Smoothing* (Điều chuyển RACI) | `1.2.1` (`#4`) | Chuyển `3.0h` phần đặc tả & chuẩn hóa bảng Rubric mẫu ở `S1–2` từ **Luân** sang **Tân** (`S02 = 4/5`). | `S1–2`: Luân `-3.0h`, Tân `+3.0h` |
| **ADJ-02** | *Resource Leveling* (Giãn tiến độ) | `1.3.4` (`#10`) | Giãn `6.0h` phần lịch sử phiên bản nâng cao & UI đối chiếu version của `1.3.4` từ cuối Sprint 2 sang **đầu Sprint 3 (Tuần 5)** *(luồng upload bản đầu `v1` vẫn hoàn thành đúng Sprint 2 để phục vụ RAG `1.4.1`)*. | `S1–2`: Luân `-4.0h`, Huy `-2.0h`<br>`S3–4`: Luân `+4.0h`, Huy `+2.0h` |
| **ADJ-03** | *Resource Smoothing* + *Pair Work* (Chống `SPOF-01`) | `1.4.2` (`#13`), `1.4.4` (`#15`) | Ghép cặp **Dũng – Luân**: chuyển `4.0h` ở `1.4.2` (API ingestion worker & bộ lọc metadata `project_id` trên Qdrant) và `3.0h` ở `1.4.4` (API endpoint Retriever + logging citation) từ **Dũng** sang **Luân**. | `S3–4`: Dũng `-7.0h`, Luân `+7.0h` |
| **ADJ-04** | *Resource Smoothing* | `1.5.1` (`#16`) | Chuyển `5.0h` phần tích hợp SSE Streaming Client phía Frontend và giao diện cấu hình độ khó phiên mô phỏng ở `S3–4` từ **Dũng** sang **Huy** (`S03 = 4/5`). | `S3–4`: Dũng `-5.0h`, Huy `+5.0h` |
| **ADJ-05** | *Resource Smoothing* | `1.5.2` (`#17`), `1.6.1` (`#20`) | Chuyển `6.5h` ở `S3–4` từ **Dũng** sang: **Huy `+4.5h`** (`2.0h` kiểm thử JSON Schema/Guardrails ở `1.5.2` + `2.5h` Unit/Integration Test RBAC ở `1.6.1`) và **Tân `+2.0h`** (đối chiếu độ sát Rubric ở `1.5.2`). | `S3–4`: Dũng `-6.5h`, Huy `+4.5h`, Tân `+2.0h` |
| **ADJ-06** | *Resource Leveling* + *Smoothing* | `1.5.4` (`#19`), `1.6.2` (`#21`), `1.6.3` (`#22`) | (1) Giãn `4.0h` đợt tinh chỉnh dữ liệu Gold Dataset vòng 2 của **Luân** ở `1.6.2` sang đầu Sprint 5 (Tuần 9). (2) Chuyển `5.5h` ở `S5–6` sang **Dũng** (`2.0h` Retry/Audit Log ở `1.5.4` từ Luân; `1.5h` ở `1.5.4` và `2.0h` profiling token/Redis queue ở `1.6.3` từ Huy). | `S3–4`: Luân `-4.0h`<br>`S5–6`: Luân `+2.0h`, Huy `-3.5h`, Dũng `+5.5h` |

### 4.2. Bảng so sánh Utilization (%) Trước điều chỉnh vs. Sau điều chỉnh

| Thành viên | Giai đoạn / Chỉ số | Trước điều chỉnh (`E`) | Sau điều chỉnh (`E`) | Chênh lệch (`Δ`) | Trạng thái sau cân bằng |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Nguyễn Duy Tân**<br>*(Avail: `54.0` / `45.0` / `42.0` → `141.0h`)* | `Sprint 1–2`<br>`Sprint 3–4`<br>`Sprint 5–6`<br>**Toàn dự án 12 tuần** | `35.5h` (`65.7%`)<br>`31.0h` (`68.9%`)<br>`26.0h` (`61.9%`)<br>**`92.5h` (`65.6%`)** | `38.5h` (`71.3%`)<br>`33.0h` (`73.3%`)<br>`26.0h` (`61.9%`)<br>**`97.5h` (`69.1%`)** | `+3.0h` (`+5.6%`)<br>`+2.0h` (`+4.4%`)<br>`0.0h` (`0.0%`)<br>**`+5.0h` (`+3.5%`)** | **Optimal** (`60%–85%` cả 3 giai đoạn; kèm `15%` DP = `79.5%`) |
| **Phạm Anh Dũng**<br>*(Avail: `64.0` / `54.4` / `51.2` → `169.6h`)* | `Sprint 1–2`<br>`Sprint 3–4`<br>`Sprint 5–6`<br>**Toàn dự án 12 tuần** | `54.0h` (`84.4%`)<br>**`62.0h` (`114.0%`)**<br>`21.5h` (`42.0%`)<br>**`137.5h` (`81.1%`)** | `54.0h` (`84.4%`)<br>**`43.5h` (`80.0%`)**<br>`27.0h` (`52.7%`)<br>**`124.5h` (`73.4%`)** | `0.0h` (`0.0%`)<br>**`-18.5h` (`-34.0%`)**<br>`+5.5h` (`+10.7%`)<br>**`-13.0h` (`-7.7%`)** | **Đã xóa hoàn toàn quá tải `S3–4`**; tổng 12 tuần kèm `15%` DP = `84.4%` (`≤ 85%`) |
| **Nguyễn Thế Luân**<br>*(Avail: `57.0` / `48.0` / `45.0` → `150.0h`)* | `Sprint 1–2`<br>`Sprint 3–4`<br>`Sprint 5–6`<br>**Toàn dự án 12 tuần** | **`55.0h` (`96.5%`)**<br>`28.0h` (`58.3%`)<br>`24.0h` (`53.3%`)<br>**`107.0h` (`71.3%`)** | **`48.0h` (`84.2%`)**<br>`35.0h` (`72.9%`)<br>`26.0h` (`57.8%`)<br>**`109.0h` (`72.7%`)** | **`-7.0h` (`-12.3%`)**<br>`+7.0h` (`+14.6%`)<br>`+2.0h` (`+4.5%`)<br>**`+2.0h` (`+1.4%`)** | **Thoát vùng `High Risk` ở `S1–2`**; tổng 12 tuần kèm `15%` DP = `83.6%` (`≤ 85%`) |
| **Trịnh Quang Huy**<br>*(Avail: `54.0` / `45.0` / `42.0` → `141.0h`)* | `Sprint 1–2`<br>`Sprint 3–4`<br>`Sprint 5–6`<br>**Toàn dự án 12 tuần** | `45.5h` (`84.3%`)<br>`17.0h` (`37.8%`)<br>`31.5h` (`75.0%`)<br>**`94.0h` (`66.7%`)** | `43.5h` (`80.6%`)<br>`28.5h` (`63.3%`)<br>`28.0h` (`66.7%`)<br>**`100.0h` (`70.9%`)** | `-2.0h` (`-3.7%`)<br>`+11.5h` (`+25.5%`)<br>`-3.5h` (`-8.3%`)<br>**`+6.0h` (`+4.2%`)** | **Optimal** (`60%–85%` cả 3 giai đoạn; kèm `15%` DP = `81.6%`) |
| **CHỈ SỐ CÂN BẰNG TOÀN NHÓM** | **Tổng giờ (`E` / `601.6h`)**<br>**Chênh lệch `Max–Min` (12 tuần)**<br>**Chênh lệch `Max–Min` (`S3–4`)**<br>**Số thành viên `> 100%`** | `431.0h` (`71.6%`)<br>`15.5%` (`81.1%` vs `65.6%`)<br>**`76.2%`** (`114.0%` vs `37.8%`)<br>**`1 người` (Dũng — `S3–4`)** | `431.0h` (`71.6%`)<br>**`4.3%`** (`73.4%` vs `69.1%`)<br>**`16.7%`** (`80.0%` vs `63.3%`)<br>**`0 người`** | Bảo toàn `0.0h`<br>**Giảm `11.2%`**<br>**Giảm `59.5%`**<br>**Đạt tiêu chí `C10`** | **100% thành viên `≤ 85%` kể cả khi cộng `15%` dự phòng** *(S5–6 giữ đệm chủ động cho thi CK & UAT)* |

> *Ghi chú về giai đoạn `Sprint 5–6`:* Tải cơ sở của Dũng (`52.7%`) và Luân (`57.8%`) ở `Sprint 5–6` chủ đích giữ dưới `60%` vì đây là giai đoạn trùng **thi cuối kỳ** và là vùng đệm hấp thụ trực tiếp **quỹ dự phòng rủi ro `15%`** (`64.65h` toàn đội) cùng các lỗi phát sinh từ kiểm thử UAT Pilot (`1.6.4`).

---

## 5. Kế Hoạch Đồng Bộ `Estimate`, `Start Date` & `Target Date` Lên GitHub Projects

Để đảm bảo dữ liệu trên **GitHub Projects** (`https://github.com/users/Tanne55/projects/5`) khớp 1-1 với bảng PERT và kết quả cân bằng tải ở Mục 4 (đáp ứng tiêu chí `C13`), bảng dưới đây chốt giá trị cập nhật cho toàn bộ 23 Issues (`#1`–`#23`) trong khung 12 tuần (Tuần 1 → Tuần 12):

| Issue | Mã WBS | Sprint sau cân bằng | `Estimate` (`E` — giờ) | Khung lịch (`Start` → `Target`) | Assignee chính / Phối hợp sau điều chỉnh | Ghi chú đồng bộ cân bằng tải |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| `#1` | `1.1.1` | Sprint 1 | `16.0h` | Tuần 1 → Tuần 2 | Tân *(chính)*, Dũng, Luân, Huy | Giữ nguyên |
| `#2` | `1.1.2` | Sprint 1 | `12.0h` | Tuần 1 → Tuần 2 | Dũng *(chính)*, Luân, Huy, Tân | Đã hoàn thành khung Docker nền (`f25e9a6`) |
| `#3` | `1.1.3` | Xuyên suốt (`S1–6`) | `24.0h` | Tuần 1 → Tuần 12 | Tân *(chính)*, Luân, Dũng | Chia đều `8.0h` mỗi giai đoạn 4 tuần |
| `#4` | `1.2.1` | Sprint 1 | `19.0h` | Tuần 1 → Tuần 2 | Tân *(chính +3h)*, Luân, Dũng, Huy | `ADJ-01`: Tân nhận thêm `3.0h` chuẩn hóa Rubric |
| `#5` | `1.2.2` | Sprint 1 | `17.0h` | Tuần 1 → Tuần 2 | Dũng *(chính)*, Luân, Huy, Tân | Giữ nguyên |
| `#6` | `1.2.3` | Sprint 1 | `19.0h` | Tuần 1 → Tuần 2 | Huy *(chính)*, Tân, Luân, Dũng | Giữ nguyên |
| `#7` | `1.3.1` | Sprint 1 | `16.0h` | Tuần 2 → Tuần 3 | Luân *(chính)*, Huy, Dũng, Tân | Giữ nguyên |
| `#8` | `1.3.2` | Sprint 1–2 | `15.0h` | Tuần 2 → Tuần 4 | Luân *(chính)*, Huy, Dũng, Tân | Giữ nguyên |
| `#9` | `1.3.3` | Sprint 2 | `17.0h` | Tuần 3 → Tuần 4 | Huy & Luân *(đồng chính)*, Dũng, Tân | Giữ nguyên |
| `#10` | `1.3.4` | **Sprint 2–3** *(đã giãn)* | `15.0h` | **Tuần 3 → Tuần 5** | Luân *(chính)*, Huy, Dũng, Tân | `ADJ-02`: Giãn `6.0h` versioning nâng cao sang Tuần 5 |
| `#11` | `1.3.5` | Sprint 5 | `19.0h` | Tuần 9 → Tuần 10 | Luân & Huy *(đồng chính)*, Dũng, Tân | Giữ nguyên |
| `#12` | `1.4.1` | Sprint 2 | `21.0h` | Tuần 3 → Tuần 4 | Dũng *(chính)*, Luân *(Pair)*, Tân | Giữ nguyên; kèm tài liệu POC nội bộ |
| `#13` | `1.4.2` | Sprint 2–3 | `19.0h` | Tuần 4 → Tuần 6 | Dũng *(chính)*, **Luân *(+4h Backup SPOF)***, Tân | `ADJ-03`: Luân phụ trách Qdrant filter & worker |
| `#14` | `1.4.3` | Sprint 2 | `15.0h` | Tuần 3 → Tuần 4 | Luân *(chính)*, Dũng, Tân, Huy | Giữ nguyên |
| `#15` | `1.4.4` | Sprint 3 | `19.0h` | Tuần 5 → Tuần 6 | Dũng *(chính)*, **Luân *(+3h Backup SPOF)***, Tân | `ADJ-03`: Luân phụ trách API Retriever & citation log |
| `#16` | `1.5.1` | Sprint 3 | `25.0h` | Tuần 5 → Tuần 6 | **Huy *(+5h FE SSE)***, Dũng *(LLM)*, Luân, Tân | `ADJ-04`: Huy chủ trì giao diện SSE Streaming & độ khó |
| `#17` | `1.5.2` | Sprint 4 | `23.0h` | Tuần 7 → Tuần 8 | Dũng *(chính)*, **Tân *(+2h Rubric)***, **Huy *(+2h JSON Test)***, Luân | `ADJ-05`: San sẻ kiểm thử Guardrails & Rubric |
| `#18` | `1.5.3` | Sprint 5 | `15.0h` | Tuần 9 → Tuần 10 | Huy *(chính)*, Dũng, Luân, Tân | Giữ nguyên |
| `#19` | `1.5.4` | Sprint 5 | `17.0h` | Tuần 9 → Tuần 10 | **Dũng *(+3.5h Retry/Audit)***, Huy, Luân, Tân | `ADJ-06`: Dũng nhận phần Retry/Timeout & Token Audit |
| `#20` | `1.6.1` | Sprint 4 | `19.0h` | Tuần 7 → Tuần 8 | **Huy *(+2.5h Test)***, Tân, Luân, Dũng | `ADJ-05`: Huy gánh thêm Unit/Integration Test Core |
| `#21` | `1.6.2` | **Sprint 4–5** *(đã giãn)* | `25.0h` | **Tuần 7 → Tuần 9** | Tân *(chính)*, **Luân *(4h giãn sang Tuần 9)***, Dũng | `ADJ-06`: Vòng tinh chỉnh Gold Dataset 2 ở đầu Sprint 5 |
| `#22` | `1.6.3` | Sprint 5 | `15.0h` | Tuần 9 → Tuần 10 | **Dũng *(+2h Profiling)***, Tân, Huy, Luân | `ADJ-06`: Dũng phụ trách tối ưu Redis Queue & Token |
| `#23` | `1.6.4` | Sprint 6 | `29.0h` | Tuần 11 → Tuần 12 | Tân *(UAT)*, Dũng *(Docker/CI)*, Huy, Luân | Giữ nguyên |

**Chuyển tiếp công việc:** Toàn bộ kết quả đánh giá cân bằng tải (0 thành viên quá tải, chênh lệch 12 tuần `4.3%`), phân tích Skill Gap/SPOF, tính khả thi hạ tầng/dữ liệu/ngân sách và bảng đồng bộ GitHub Projects trên là cơ sở trực tiếp để hoàn thiện tệp **`04_checklist_kiem_tra_uoc_luong.md`** (Checklist 15 tiêu chí `C01–C15`).
