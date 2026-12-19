# 01. Cơ Cấu Phân Rã Nguồn Lực (RBS), Ma Trận Kỹ Năng & Quỹ Giờ Khả Dụng

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách tài liệu:** Nguyễn Thế Luân (`2451160809` — Dev / BA / Scope)
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Khung thời gian dự án:** 12 tuần (03 tháng — 06 Sprint, mỗi Sprint 02 tuần)
- **Tài liệu đầu vào tham chiếu:**
  - Bộ hồ sơ Nhiệm vụ 01 (`projects/01-nckh/01-pham-vi-du-an/`): Tổng quan & mục tiêu SMART, Tuyên bố phạm vi, Cây WBS 3 cấp (`1.1.1`–`1.6.4`) và Ma trận RACI.
  - Cấu hình hạ tầng & môi trường phát triển (`docs/02_ke_hoach/git_workflow_va_moi_truong_dev.md`, `src/docker-compose.yml`, `src/.env.example`).

---

## 1. Cấu Trúc Phân Rã Nguồn Lực (RBS — Resource Breakdown Structure)

Dự án áp dụng chuẩn **RBS 4 nhóm nguồn lực** để bao phủ đầy đủ cả nhân lực và phi nhân lực cho toàn bộ phạm vi MVP trong 12 tuần:

```text
RBS — Nguồn lực Dự án QLDA Tốt Nghiệp LLM & RAG (nhom01-66httt1)
├── 1. Nhân lực (Human Resources) — Đơn vị: giờ công (person-hours)
│   ├── 1.1 Điều phối, Phân tích & Đảm bảo chất lượng (PM / BA / QA / AI Eval)
│   ├── 1.2 Kiến trúc, AI/RAG Pipeline & Tích hợp LLM (Tech Lead / AI-RAG Dev)
│   ├── 1.3 Phát triển Core Web Backend, CSDL & Luồng dữ liệu (Core Web Dev)
│   └── 1.4 Thiết kế UI/UX, Frontend Web & Kiểm thử chức năng (UI/UX / FE / QA)
├── 2. Hạ tầng tính toán & Thiết bị (Hardware / Compute) — Đơn vị: máy / GB RAM / GB lưu trữ / tháng
│   ├── 2.1 Máy tính cá nhân của 04 thành viên (CPU, RAM, GPU/VRAM tích hợp — Dev, Docker, Test)
│   ├── 2.2 Hạ tầng Cloud / chạy thử nghiệm Pilot (Server Khoa / VPS / Local Tunnel; không cần Colab/Kaggle)
│   └── 2.3 Hệ quản trị cơ sở dữ liệu & lưu trữ (PostgreSQL 16, Redis 7, Qdrant Vector DB, lưu trữ tệp PDF/DOCX)
├── 3. Phần mềm, Công cụ & Dữ liệu (Software, APIs & Data) — Đơn vị: tài khoản / token / tài liệu
│   ├── 3.1 Nền tảng phát triển & quản trị (Git/GitHub, GitHub Projects, VS Code, Docker)
│   ├── 3.2 Ngăn xếp công nghệ mã nguồn mở (Node.js/Express, Python/FastAPI, Vite, PostgreSQL, Redis, Qdrant)
│   ├── 3.3 Dịch vụ AI API bên thứ ba (LLM Chat/Streaming API & Embedding API)
│   └── 3.4 Dữ liệu NCKH đầu vào (Quy chế/Rubric Khoa, 15–20 báo cáo mẫu Gold Dataset, CSV mẫu)
└── 4. Ngân sách & Dự phòng (Budget & Contingency) — Đơn vị: VNĐ (quy đổi USD)
    ├── 4.1 Chi phí trực tiếp (API Embedding + LLM cho Dev, Eval, Load Test, Pilot; Hosting/Domain)
    ├── 4.2 Chi phí nhân công quy đổi giả định theo vai trò (thực hành lập dự toán CNTT)
    └── 4.3 Quỹ dự phòng rủi ro (Contingency Reserve: 15% tổng ước lượng)
```

### 1.1. Chi tiết Nhóm 1 — Nhân lực (Human Resources)

Nhóm gồm **04 thành viên** lớp `66HTTT1`, thực hiện dự án song song với lịch học chính khóa và lịch thi học kỳ:

| STT | Họ và Tên | Mã SV | Vai trò chính & Vai trò kiêm nhiệm | Phạm vi trách nhiệm trọng tâm (theo WBS & RACI) | Quỹ giờ rảnh TB/tuần *(đã trừ học/thi)* | Focus Factor |
| :-: | :--- | :---: | :--- | :--- | :---: | :---: |
| 1 | **Nguyễn Duy Tân** | `2451160825` | Nhóm trưởng (`PM` / `BA` / `QA` / `AI Eval`) | Điều phối Sprint, kiểm soát thay đổi, đặc tả SRS, chuẩn hóa Rubric, xây dựng Gold Dataset & điều phối UAT | `15.67 giờ/tuần` | `0.75` |
| 2 | **Phạm Anh Dũng** | `2451160762` | Dev chính (`Tech Lead` / `AI-RAG` / `Backend`) | Kiến trúc tổng thể, CSDL & Vector Schema, AI/RAG Pipeline (PDF/DOCX, Qdrant, Streaming, Guardrails), đóng gói Docker/CI | `17.67 giờ/tuần` | `0.80` |
| 3 | **Nguyễn Thế Luân** | `2451160809` | Thành viên (`Core Web Dev` / `BA` / `Scope` / `Test Data`) | Đồng phát triển Core Web Backend/Frontend cùng Phạm Anh Dũng (`F-01..F-06`), luồng import CSV & versioning, SRS, kiểm soát phạm vi, dữ liệu test | `16.67 giờ/tuần` | `0.75` |
| 4 | **Trịnh Quang Huy** | `2451160792` | Thành viên (`UI/UX` / `Frontend Dev` / `QA`) | WBS, Wireframe/UI 3 vai trò, phát triển Frontend Web Responsive (`Vite`), hỗ trợ màn hình Core Web/LLM UI & kiểm thử chức năng | `15.67 giờ/tuần` | `0.75` |

### 1.2. Chi tiết Nhóm 2 — Hạ tầng tính toán & Thiết bị (Hardware / Compute)

Do phạm vi MVP đã loại trừ việc tự huấn luyện hoặc *fine-tune* mô hình LLM riêng (`W-06`), hệ thống sử dụng LLM và Embedding qua API nên **không yêu cầu GPU VRAM cao trên máy cá nhân**, nhưng cần đủ CPU/RAM để chạy 6 container Docker nền (`postgres`, `redis`, `qdrant`, `backend`, `ai-service`, `frontend`).

| Mã TB | Thành phần hạ tầng | Số lượng | Cấu hình yêu cầu / Hiện có | Đơn vị đo | Ghi chú sử dụng & Giới hạn |
| :---: | :--- | :---: | :--- | :---: | :--- |
| `HW-01` | Laptop cá nhân thành viên (`4 máy`) | `4` | CPU ≥ 4 nhân, RAM `16 GB` *(tối thiểu `8 GB` nếu chạy tách service)*, GPU tích hợp *(không yêu cầu GPU rời/VRAM cao do gọi LLM qua API)*, SSD trống ≥ `30 GB`, Windows 10/11 + WSL2 | Máy / GB RAM | Lập trình, chạy `docker compose` (`~2–3 GB RAM` cho 6 container), kiểm thử cục bộ |
| `HW-02` | Hạ tầng Cloud / Pilot / Staging (`Sprint 6`) | `1` | VPS hoặc máy chủ Khoa: `2–4 vCPU`, `4–8 GB RAM`, `40–60 GB SSD`, Ubuntu 22.04 + Docker *(không cần GPU Colab/Kaggle do không train/fine-tune theo `W-06`)* | Tháng thuê / vCPU / GB RAM | Triển khai UAT cho `10–15` SV & `3–5` GV, Load Test `30–50` user; dự phòng Local + Cloudflare Tunnel (`0 VNĐ`) |
| `HW-03` | Hệ quản trị CSDL & Lưu trữ dữ liệu | `3 dịch vụ` | PostgreSQL `16` (dữ liệu quan hệ), Redis `7` (hàng đợi Async Queue), Qdrant Vector DB (`< 50.000` vectors) + phân vùng lưu trữ `5–10 GB` cho tệp `PDF/DOCX` & bản sao lưu | Container / GB lưu trữ | Tự host bằng Docker Volume (`0 VNĐ`); giới hạn theo dung lượng ổ đĩa & RAM máy chủ Pilot |

### 1.3. Chi tiết Nhóm 3 — Phần mềm, Công cụ & Dữ liệu (Software, APIs & Data)

| Mã tài nguyên | Nhóm con | Tên phần mềm / Dịch vụ / Dữ liệu | Bản quyền / Chi phí | Đơn vị đo / Dung lượng | Hạn mức, tốc độ gọi / Giấy phép & Mục đích sử dụng |
| :---: | :--- | :--- | :---: | :---: | :--- |
| `SW-01` | Công cụ Dev & QLDA | Git, GitHub (Fork repo), GitHub Projects, VS Code, Docker Desktop | Miễn phí (`0 VNĐ` — Free / Student) | Tài khoản (`4`) | Quản lý mã nguồn nhánh `nhom01-66httt1`, Issues/Milestones, container hóa *(GitHub Actions Free: `2.000 phút/tháng`)* |
| `SW-02` | Stack Backend & FE | Node.js `20.x`, Express `^4.21`, Vite `^6.0`, Python `3.11`, FastAPI `>=0.115` | Mã nguồn mở (`MIT / Apache 2.0` — `0 VNĐ`) | Service (`3`) | Core Web API (`:4000`), AI/RAG Service (`:8000`), Web UI (`:5173`); không giới hạn bản quyền |
| `SW-03` | Lưu trữ & Hàng đợi | PostgreSQL `16`, Redis `7`, Qdrant Vector DB | Mã nguồn mở (`OSS` — `0 VNĐ`) | Container (`3`) | Dữ liệu quan hệ 5+ bảng, Async Queue (`NF-01`), Vector Store cô lập `project_id` (`NF-03`) |
| `API-01` | Dịch vụ AI bên thứ ba | LLM API (`gpt-4o-mini` chính & `gpt-4o` AI Eval qua Adapter `NF-07`) | Trả theo token (`Pay-as-you-go`) | Token (`1M input/output`) | **Hạn mức & tốc độ:** OpenAI Tier 1 (`~500 RPM`, `200.000 TPM`); app chặn cứng `3 phiên/ngày`, `8.000 token/phiên` (`F-18`), mục tiêu `TTFT ≤ 2.5s` (`NF-02`), sinh câu hỏi Streaming & chấm Rubric JSON (`NF-04`) |
| `API-02` | Dịch vụ AI bên thứ ba | Embedding API (`text-embedding-3-small` hoặc OSS backup) | Trả theo token (`Pay-as-you-go`) | Token (`1M input`) | **Hạn mức & tốc độ:** OpenAI Tier 1 (`~3.000 RPM`, `1.000.000 TPM`); xử lý batch index báo cáo `< 60s` (`NF-01`), chống re-embed trùng bằng `SHA-256` |
| `DT-01` | Dữ liệu quy chuẩn Khoa | Bộ Quy chế bảo vệ & Rubric chấm điểm ĐATN mẫu | Nội bộ Khoa cung cấp (`0 VNĐ`) | `1–2` file (`~5–10 MB`) | **Giấy phép hợp pháp:** Tài liệu nội bộ phục vụ học phần NCKH (`A-01`); index vào Knowledge Base chung của RAG (`F-10`) |
| `DT-02` | Dữ liệu kiểm thử AI Eval | Bộ Gold Dataset báo cáo ĐATN mẫu (`PDF/DOCX` text selectable, `≤ 20 MB/file`) | Nội bộ Khoa / SV mẫu (`0 VNĐ`) | `15–20` báo cáo (`~200–400 MB`) | **Giấy phép hợp pháp:** Đồ án đã bảo vệ có sự đồng ý sử dụng nghiên cứu, bắt buộc ẩn danh thông tin SV trước khi index; đo *Faithfulness* & độ lệch điểm (`TD-02`) |
| `DT-03` | Dữ liệu nghiệp vụ giả lập | File CSV/Excel mẫu danh sách SV/GV, đề tài mẫu, kịch bản test UAT | Nhóm tự sinh (`0 VNĐ`) | `3–5` file CSV (`< 5 MB`) | **Giấy phép hợp pháp:** Dữ liệu giả lập tự tạo (không chứa dữ liệu cá nhân thật); kiểm thử import (`F-02`), RBAC & Load Test `30–50` user |

#### Quy định quản trị tài nguyên miễn phí (`0 VNĐ`) — Giới hạn hạn mức & Phương án thay thế

Tuân thủ nguyên tắc mọi tài nguyên `0 VNĐ` đều phải ghi rõ giới hạn quota và phương án dự phòng khi hết hạn mức:

| Tài nguyên miễn phí (`0 VNĐ`) | Giới hạn hạn mức (Quota / Rate Limit) | Rủi ro khi chạm hạn mức | Phương án thay thế (Fallback Plan) |
| :--- | :--- | :--- | :--- |
| **GitHub Free & GitHub Actions** (`SW-01`) | `2.000 phút/tháng` cho private repo *(public repo không giới hạn phút chuẩn)*, lưu trữ artifacts `500 MB` | Hết phút CI khi chạy test lặp lại nhiều lần ở Sprint 4–6 | Giữ repo Fork ở chế độ Public theo quy định môn học; chạy test cục bộ (`npm test`, `pytest`) trước khi push |
| **Docker Desktop Personal** (`SW-01`) | Miễn phí cho cá nhân/sinh viên; tiêu thụ `2–3 GB RAM` khi chạy đủ 6 container | Máy thành viên `8 GB RAM` bị chậm hoặc thiếu RAM khi bật kèm IDE + trình duyệt | Chỉ chạy 3 container hạ tầng (`postgres`, `redis`, `qdrant`) qua Docker và chạy trực tiếp `backend`/`frontend` bằng Node local |
| **Server Lab Khoa / Cloudflare Tunnel** (`HW-02`) | Phụ thuộc lịch duyệt phòng máy Khoa; Cloudflare Quick Tunnel không cố định tên miền và phụ thuộc uptime máy trạm nhóm | Không có server công khai kịp Sprint 6 cho tuần UAT Pilot | Kích hoạt **Phương án B**: thuê VPS nội địa (`2 vCPU / 4 GB RAM`, `200.000 VNĐ/tháng`) trong 01 tháng Sprint 6 |
| **AI API Free Tier dự phòng** *(Google Gemini Free Tier / Groq Llama 3 Free Tier)* | Giới hạn chặt số request/phút (`15–30 RPM`), số request/ngày (`RPD`) và token/phút (`TPM`) | Lỗi `429 Too Many Requests` khi chạy Load Test `30–50` user hoặc AI Eval hàng loạt | Chuyển đổi linh hoạt qua lớp *Model Adapter* (`NF-07`, `LLM_PROVIDER`) về API trả phí `gpt-4o-mini` (`$10.25`) hoặc chạy cục bộ bằng **Ollama** (`qwen2.5:7b`) + embedding miễn phí **`sentence-transformers`** |
| **Dữ liệu báo cáo nội bộ Khoa** (`DT-02`) | Phụ thuộc thời gian duyệt & cung cấp của Khoa (`A-01`) | Chậm quá Tuần 2 làm nghẽn Sprint 2–3 | Dùng ngay `10–15` báo cáo đồ án công khai từ nguồn học thuật mở CNTT (giấy phép mở/đã ẩn danh) kết hợp Rubric chuẩn Khoa |

### 1.4. Chi tiết Nhóm 4 — Ngân sách & Dự phòng (Budget & Contingency — Sơ bộ)

> **Lưu ý phân biệt chi phí thực chi và chi phí quy đổi:** Nhóm sinh viên tự thực hiện dự án học phần nên **chi phí nhân công không phát sinh tiền mặt**, nhưng được **quy đổi giả định** theo đơn giá giờ công sinh viên/junior để thực hành lập dự toán CNTT đúng chuẩn. Tỷ giá quy đổi tham chiếu: `1 USD = 25.400 VNĐ`.

| Hạng mục ngân sách | Bản chất | Đơn giá giả định / Ước tính sơ bộ | Dự kiến chi phí | Ghi chú kiểm soát |
| :--- | :--- | :--- | :---: | :--- |
| **1. Chi phí API LLM & Embedding** *(Dev, Gold Dataset 20 báo cáo, Load Test, UAT 15 SV)* | **Thực chi (Out-of-pocket)** | `~10 – 15 USD` toàn giai đoạn MVP *(với `gpt-4o-mini` + quota `3 lượt/ngày`, `8.000 token/phiên`)* | `254.000 – 381.000 VNĐ` | Kiểm soát chặt bằng Quota (`F-18`) & cache/OSS fallback khi dev |
| **2. VPS triển khai Pilot** *(nếu không dùng máy chủ Khoa)* | **Thực chi (tùy chọn)** | `0 VNĐ` *(server Khoa / Local tunnel)* hoặc `~150.000 – 250.000 VNĐ/tháng` × 1 tháng Pilot | `0 – 250.000 VNĐ` | Ưu tiên tận dụng hạ tầng trường hoặc gói Free Tier / Student Pack |
| **3. Chi phí nhân công quy đổi giả định** *(04 thành viên)* | **Quy đổi học thuật** | `60.000 – 80.000 VNĐ/giờ công` *(chi tiết theo WBS sẽ tính ở tệp `02_bang_uoc_luong_pert_wbs.md`)* | Tính theo tổng `E` ở tệp `02` | Không trộn với tiền mặt thực chi |
| **4. Quỹ dự phòng rủi ro (Contingency Reserve)** | **Dự phòng** | `15%` tổng nỗ lực giờ công và `20%` ngân sách API thực chi | Tách dòng riêng ở tệp `02` | Dùng cho rủi ro kỹ thuật RAG/Parser, trễ lịch thi, tăng token khi tinh chỉnh prompt |

---

## 2. Ma Trận Kỹ Năng (Skill Matrix) — Thang Điểm 1–5

### 2.1. Quy ước thang đo năng lực (1–5)
- **1 (Chưa biết / Mới làm quen):** Chỉ nắm khái niệm cơ bản, cần hướng dẫn chi tiết khi thực hiện.
- **2 (Cơ bản):** Đã từng học hoặc làm bài tập nhỏ, cần thời gian tra cứu tài liệu và review sát.
- **3 (Làm việc độc lập — Competent):** Tự triển khai được các tác vụ chuẩn của dự án mà không cần kèm cặp thường xuyên.
- **4 (Thành thạo — Proficient):** Xử lý tốt các bài toán phức tạp, tối ưu hiệu năng/kiến trúc và hỗ trợ/review được cho thành viên khác.
- **5 (Chuyên sâu — Expert):** Làm chủ hoàn toàn công nghệ ở mức sản xuất (production), đủ năng lực dẫn dắt kỹ thuật.

### 2.2. Bảng đánh giá năng lực 04 thành viên

| Mã KN | Nhóm kỹ năng cốt lõi của đề tài NCKH | Yêu cầu mức độ tối thiểu của dự án | Nguyễn Duy Tân<br>*(PM/BA/QA)* | Phạm Anh Dũng<br>*(Dev chính)* | Nguyễn Thế Luân<br>*(Dev/BA/Scope)* | Trịnh Quang Huy<br>*(UI/UX/FE/QA)* | Điểm TB nhóm | Số người đạt ≥ 3 |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S01** | **Quản lý dự án & Agile/Scrum** *(WBS, RACI, PERT, GitHub Projects, quản lý rủi ro)* | `4` | **4** | 3 | 3 | 3 | `3.25` | `4` |
| **S02** | **Phân tích nghiệp vụ & Kiểm soát phạm vi** *(SRS, quy trình ĐATN, chuẩn hóa Rubric)* | `4` | **4** | 3 | **4** | 3 | `3.50` | `4` |
| **S03** | **Thiết kế UI/UX & Frontend Web** *(Wireframe, HTML/CSS/JS, Vite, Responsive, SSE UI)* | `4` | 2 | 3 | 3 | **4** | `3.00` | `3` |
| **S04** | **Core Web Backend & CSDL quan hệ** *(Node.js/Express, REST API, JWT/RBAC, PostgreSQL, CSV)* | `4` | 2 | **4** | **4** | 3 | `3.25` | `3` |
| **S05** | **AI / LLM & Pipeline RAG** *(Python/FastAPI, PDF/DOCX Parse, Chunking, Qdrant, Streaming, Guardrails)* | `4` | 2 | **4** | 2 | 1 | `2.25` | `1` |
| **S06** | **DevOps, Container & Queue** *(Git workflow, Docker Compose, Redis Queue, CI/CD, Deploy Pilot)* | `3` | 2 | **4** | 3 | 2 | `2.75` | `2` |
| **S07** | **Kiểm thử phần mềm & AI Eval** *(Unit/Integration Test, Gold Dataset, Load Test, UAT)* | `4` | **4** | 3 | 3 | **4** | `3.50` | `4` |
| **S08** | **Viết tài liệu NCKH & Thuyết trình** *(Báo cáo kỹ thuật, HDSD, bảo vệ đề tài)* | `4` | **4** | 3 | **4** | 3 | `3.50` | `4` |

### 2.3. Nhận diện sớm Khoảng trống kỹ năng (Skill Gap) & Điểm nghẽn đơn điểm (SPOF)

*(Nội dung phân tích chi tiết và phương án điều chỉnh RACI sẽ được trình bày đầy đủ trong tệp `03_danh_gia_va_can_bang_nguon_luc.md`, dưới đây là ghi nhận nền từ Skill Matrix):*

1. **Skill Gap lớn nhất (`S05` — AI / LLM & Pipeline RAG):** Điểm trung bình nhóm chỉ đạt `2.25/5`, chỉ có **Phạm Anh Dũng (`4/5`)** đạt mức làm việc độc lập/thành thạo. Các kỹ thuật đặc thù như bóc tách bảng biểu PDF/DOCX không lỗi font tiếng Việt, cô lập Vector DB theo `project_id`, Prompt Guardrails và ép JSON output có độ khó cao.
2. **Điểm nghẽn đơn điểm (`SPOF — Single Point of Failure`):**
   - `S05` (**AI / RAG Service**): Hiện phụ thuộc gần như hoàn toàn vào **Phạm Anh Dũng**. Nếu Dũng quá tải ở Sprint 2–4 (khi vừa gánh kiến trúc Core Web vừa làm RAG + LLM Streaming) hoặc trùng lịch thi, tiến độ phân hệ B và C sẽ bị nghẽn.
   - `S03` (**UI/UX chuyên sâu**): **Trịnh Quang Huy (`4/5`)** là người chủ trì chính về giao diện; **Nguyễn Thế Luân (`3/5`)** và **Phạm Anh Dũng (`3/5`)** có thể backup phần ghép API và giao diện form/bảng chuẩn.
3. **Điểm thuận lợi sau khi điều chỉnh nhân sự (`commit bdeb591`):**
   - **Nguyễn Thế Luân** tham gia làm **Core Web Dev** cùng **Phạm Anh Dũng** (`S04 = 4/5`, `S06 = 3/5`, `S03 = 3/5`) giúp san sẻ trực tiếp khối lượng phân hệ A (`F-01..F-06`), để **Phạm Anh Dũng** dồn trọng tâm vào phân hệ B & C (`AI/RAG Pipeline` và `LLM Streaming/Guardrails`).

---

## 3. Quỹ Giờ Khả Dụng Thực Tế (Available Hours) — 12 Tuần (6 Sprint)

### 3.1. Công thức và giả định tính lịch học / lịch thi

Theo quy chuẩn Nhiệm vụ 03:
```text
Quỹ giờ khả dụng thực tế (Available Hours) = Tổng giờ rảnh thực tế (đã trừ học & thi) × Focus Factor
```

- **Giờ rảnh cơ sở theo tuần (tuần học bình thường):** Đã trừ thời gian lên lớp chính khóa (`~18–22 giờ/tuần`), bài tập các môn khác, di chuyển và sinh hoạt cá nhân.
- **Trừ lịch thi giữa kỳ & cuối kỳ trong 12 tuần (03 giai đoạn):**
  - **Giai đoạn 1 — Sprint 1–2 (Tuần 1–4):** Lịch học bình thường, chưa có kỳ thi tập trung (`0 giờ` trừ thêm).
  - **Giai đoạn 2 — Sprint 3–4 (Tuần 5–8):** Có tuần thi giữa kỳ các môn học phần, mỗi thành viên giảm **3 giờ/tuần** (tổng trừ **12 giờ** trong 4 tuần).
  - **Giai đoạn 3 — Sprint 5–6 (Tuần 9–12):** Có tuần ôn & thi cuối kỳ học phần, mỗi thành viên giảm **4 giờ/tuần** (tổng trừ **16 giờ** trong 4 tuần).
- **Hệ số hiệu suất thực tế (`Focus Factor`):**
  - Áp dụng **`0.75`** cho Nguyễn Duy Tân, Nguyễn Thế Luân, Trịnh Quang Huy (tính tới thời gian chuyển ngữ cảnh, tra cứu tài liệu mới và họp hành).
  - Áp dụng **`0.80`** cho Phạm Anh Dũng (Dev chính đã quen stack Docker/Node/Python và quy trình kỹ thuật).

### 3.2. Bảng tính Quỹ giờ khả dụng chi tiết theo từng giai đoạn (Milestone)

| Thành viên | Focus Factor | Sprint 1–2 (Tuần 1–4)<br>*(Giờ rảnh → Available)* | Sprint 3–4 (Tuần 5–8, trừ thi GK)<br>*(Giờ rảnh → Available)* | Sprint 5–6 (Tuần 9–12, trừ thi CK)<br>*(Giờ rảnh → Available)* | Tổng giờ rảnh 12 tuần *(giờ)* | **Tổng Available Hours** *(person-hours)* | Ngưỡng tối ưu `60%–85%` *(giờ E khuyến nghị)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Nguyễn Duy Tân** | `0.75` | `18h/t × 4 = 72h` → **`54.0h`** | `15h/t × 4 = 60h` → **`45.0h`** | `14h/t × 4 = 56h` → **`42.0h`** | `188.0h` | **`141.0h`** | `84.6h – 119.9h` |
| **Phạm Anh Dũng** | `0.80` | `20h/t × 4 = 80h` → **`64.0h`** | `17h/t × 4 = 68h` → **`54.4h`** | `16h/t × 4 = 64h` → **`51.2h`** | `212.0h` | **`169.6h`** | `101.8h – 144.2h` |
| **Nguyễn Thế Luân** | `0.75` | `19h/t × 4 = 76h` → **`57.0h`** | `16h/t × 4 = 64h` → **`48.0h`** | `15h/t × 4 = 60h` → **`45.0h`** | `200.0h` | **`150.0h`** | `90.0h – 127.5h` |
| **Trịnh Quang Huy** | `0.75` | `18h/t × 4 = 72h` → **`54.0h`** | `15h/t × 4 = 60h` → **`45.0h`** | `14h/t × 4 = 56h` → **`42.0h`** | `188.0h` | **`141.0h`** | `84.6h – 119.9h` |
| **TOÀN NHÓM (4 TV)** | **TB `0.76`** | **`300h` → `229.0h`** | **`252h` → `192.4h`** | **`236h` → `180.2h`** | **`788.0h`** | **`601.6h`** | **`361.0h – 511.4h`** |

### 3.3. Kiểm tra tính nhất quán số liệu đầu vào cho bảng PERT (Tệp `02` & `03`)
- Tổng quỹ giờ khả dụng thực tế toàn đội trong 12 tuần là **`601.6 giờ công`** (giảm dần từ `229.0h` ở Sprint 1–2 xuống `192.4h` ở Sprint 3–4 và `180.2h` ở Sprint 5–6 do ảnh hưởng lịch thi).
- Khi lập bảng ước lượng PERT (`02_bang_uoc_luong_pert_wbs.md`), tổng giờ kỳ vọng `E` (đã gồm các công việc ẩn như họp Sprint, tích hợp, kiểm thử, sửa lỗi, báo cáo NCKH) cộng với **15% dự phòng rủi ro** cần giữ trong ngưỡng an toàn **≤ `511.4h`** (`85%` công suất thực tế) để đảm bảo không thành viên nào vượt ngưỡng `Utilization > 100%` ngay cả ở giai đoạn thi cuối kỳ.

---

## 4. Đánh Giá Sơ Bộ Mức Độ Sẵn Sàng Của Công Cụ & Hạ Tầng Hiện Tại

| Hạng mục kiểm tra | Trạng thái hiện tại trong kho `nhom01-66httt1` | Mức độ sẵn sàng | Việc cần hoàn tất tiếp theo |
| :--- | :--- | :---: | :--- |
| **Cấu trúc Git & Quy trình nhánh** | Đã có nhánh nhóm `nhom01-66httt1`, quy chuẩn commit và tài liệu hướng dẫn trong `docs/02_ke_hoach/`. | **Sẵn sàng** | Đồng bộ GitHub Projects Task 02 với ước lượng Task 03. |
| **Môi trường Docker Compose 6 dịch vụ** | Đã khởi tạo `src/docker-compose.yml`, `.env.example`, `init.sql` (5 bảng nền), skeleton `backend`, `ai-service`, `frontend` (WBS `1.1.2`). | **Sẵn sàng nền tảng** | Bổ sung `LLM_API_KEY` thật khi bước vào Sprint 1–2; test `docker compose up --build` trên máy 4 thành viên. |
| **Dữ liệu Rubric & Gold Dataset** | Chưa có file báo cáo mẫu và Rubric chuẩn hóa trong repo (`01-pham-vi-du-an` mới dừng ở đặc tả). | **Cần thu thập ở Sprint 1** | Nguyễn Duy Tân & Nguyễn Thế Luân thu thập 15–20 báo cáo mẫu + Rubric từ Khoa theo giả định `A-01`. |
| **Kỹ năng RAG / Qdrant / Streaming** | Chỉ có 1 thành viên đạt mức `4/5` (`Phạm Anh Dũng`). | **Cần giảm rủi ro SPOF** | Bố trí Pair Work / Backup giữa Dũng và Luân cho API tích hợp & pipeline index để tránh nghẽn ở Sprint 2–4. |
