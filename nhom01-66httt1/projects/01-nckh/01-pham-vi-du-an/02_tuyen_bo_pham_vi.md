# 02. Tuyên Bố Phạm Vi Dự Án (Project Scope Statement)

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách:** Phạm Anh Dũng (`2451160762`)
- **Tên đề tài:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Khung thời gian:** 12 tuần (03 tháng — 06 Sprint, mỗi Sprint 02 tuần)
- **Tài liệu nền tham chiếu:** [`Phan-tich-du-an-QLDA-LLM-RAG.md`](./tai_lieu_nckh_goc/Phan-tich-du-an-QLDA-LLM-RAG.md)

---

## 1. Danh Mục Sản Phẩm Bàn Giao (Deliverables) Và Tiêu Chí Nghiệm Thu

| Mã BG | Sản phẩm bàn giao (Deliverable) | Mô tả tóm tắt | Tiêu chí nghiệm thu (Acceptance Criteria) |
| :---: | :--- | :--- | :--- |
| **DL-01** | **Bộ hồ sơ quản lý & đặc tả dự án** | Tài liệu Tổng quan & Mục tiêu, Tuyên bố phạm vi, WBS 3 cấp, Ma trận RACI, Quy trình kiểm soát phạm vi và thiết kế kiến trúc hệ thống/DB. | Đầy đủ 100% biểu mẫu theo quy chuẩn học phần; danh sách yêu cầu chức năng (`F-01..F-20`), phi chức năng (`NF-01..NF-07`) được rà soát và thống nhất giữa các thành viên. |
| **DL-02** | **Phân hệ Quản lý ĐATN cốt lõi (Core Web)** | Ứng dụng web cho 3 vai trò (`Student`, `Lecturer`, `Admin`) hỗ trợ quản lý đợt ĐA, import CSV, đăng ký/duyệt đề tài, nộp phiên bản báo cáo và quản lý tiến độ/hội đồng (`F-01..F-06`). | Phân quyền RBAC hoạt động chính xác (user không truy cập được tài nguyên ngoài quyền); import file CSV mẫu thành công 100%; lưu trữ và truy xuất đúng phiên bản file PDF/DOCX đã nộp. |
| **DL-03** | **Pipeline xử lý tài liệu & Nền tảng RAG** | Bộ bóc tách PDF/DOCX bất đồng bộ, chunking, vector embedding, Vector DB cô lập theo `project_id` và kho tri thức Quy chế/Rubric Khoa (`F-08..F-11`, `NF-01`, `NF-03`). | Báo cáo 50–100 trang được xử lý bất đồng bộ **< 60 giây** với trạng thái `Pending/Processing/Ready/Failed`; truy vấn Vector DB lọc chặt theo `project_id` (0 ca rò rỉ dữ liệu); kết quả truy xuất kèm trích dẫn trang/mục. |
| **DL-04** | **Module Mô phỏng bảo vệ & Đánh giá LLM** | Giao diện hỏi–đáp văn bản Streaming có câu hỏi *follow-up*, module chấm điểm tham khảo theo Rubric, lưu lịch sử phiên và quản lý Quota (`F-12..F-15`, `F-18`, `NF-02`, `NF-04`). | Thời gian phản hồi ký tự đầu tiên (**TTFT**) **≤ 2.5 giây**; 100% đầu ra chấm điểm hợp lệ định dạng JSON và hiển thị nhãn cảnh báo *"Kết quả chỉ mang tính tham khảo luyện tập"*; áp dụng chặn vượt quota/token và chống *Prompt Injection* cơ bản. |
| **DL-05** | **Bộ kiểm thử hệ thống & Đánh giá AI (AI Eval)** | Automated Unit/Integration Test (`TD-01`), bộ Gold Dataset 15–20 báo cáo mẫu đánh giá độ bám sát RAG (`TD-02`), báo cáo kiểm thử tải 30–50 user (`TD-03`) và biên bản UAT (`TD-04`). | 100% test case luồng lõi (RBAC, cô lập `project_id`, API mô phỏng) pass; tỷ lệ bám sát tài liệu (*Faithfulness/Groundedness*) đạt ngưỡng kiểm duyệt nội bộ trên Gold Dataset; hoàn tất UAT với 10–15 SV và 3–5 GV. |
| **DL-06** | **Gói triển khai Pilot & Tài liệu hướng dẫn** | Cấu hình Docker / Docker Compose, CI pipeline cơ bản (`TD-05`), bản triển khai Pilot, cơ chế backup DB và tài liệu HDSD cho SV, GV, Admin (`TD-06`). | Khởi chạy toàn bộ stack (Frontend, Backend, AI Service, DB, Vector DB, Redis Queue) thành công bằng `docker compose up`; có hướng dẫn cài đặt và sử dụng chi tiết cho 3 nhóm vai trò. |

---

## 2. Phân Định Tường Minh Phạm Vi Dự Án (In-Scope & Out-of-Scope)

### 2.1. Trong phạm vi dự án (In-Scope)

Dựa trên bảng phân loại ưu tiên **MoSCoW** trong tài liệu phân tích nền, toàn bộ hạng mục **Must have (M)** và **Should have (S)** thuộc phạm vi cam kết của bản MVP (hạng mục **Could have (C)** chỉ bổ sung khi toàn bộ `Must have` đã ổn định):

1. **Quản lý quy trình ĐATN cốt lõi:**
   - **[M] F-01:** Đăng ký, đăng nhập và phân quyền người dùng theo vai trò (`Student`, `Lecturer`, `Admin`).
   - **[M] F-02:** Quản lý đợt đồ án & Import danh sách sinh viên, giảng viên từ file CSV/Excel.
   - **[M] F-03:** Đăng ký đề tài, phân công GVHD và quy trình duyệt/yêu cầu chỉnh sửa đề tài.
   - **[M] F-05:** Nộp tài liệu đồ án (đề cương, báo cáo PDF/DOCX, slide) có quản lý phiên bản (versioning).
   - **[S] F-04, F-06:** Quản lý mốc tiến độ tuần kèm phản hồi của GVHD; quản lý lịch bảo vệ hội đồng và nhập điểm chính thức.
   - **[C] F-07:** Hệ thống thông báo cơ bản (In-app/Email).
2. **Pipeline xử lý tài liệu & Hệ thống RAG:**
   - **[M] F-08, F-09:** Bóc tách văn bản sạch từ PDF/DOCX, chunking, tạo vector embedding và lưu Vector DB gắn metadata (`project_id`, `doc_type`, `page_number`).
   - **[M] F-10:** Quản lý kho tri thức chuẩn của Khoa (Upload & Index Quy chế bảo vệ và Rubric chấm điểm).
   - **[M] F-11:** Bộ truy xuất ngữ cảnh RAG kết hợp tìm kiếm ngữ nghĩa + lọc metadata và trả về trích dẫn nguồn (*citations*).
3. **Mô phỏng bảo vệ & Đánh giá bằng LLM (Text-based):**
   - **[M] F-13, F-14:** Phiên hỏi–đáp mô phỏng thời gian thực dạng văn bản (Streaming + câu hỏi đào sâu *follow-up*); chấm điểm tham khảo từng tiêu chí Rubric, chỉ ra lỗ hổng kiến thức và gợi ý câu trả lời kèm dẫn chiếu trang báo cáo.
   - **[S] F-12, F-15:** Cấu hình độ khó/vai trò hội đồng (Tổng quan, Kỹ thuật chuyên sâu, Phản biện); lưu lịch sử phiên thi và xuất báo cáo đánh giá (PDF/Markdown).
   - **[C] F-16, F-17:** Chia sẻ kết quả mô phỏng cho GVHD; AI gợi ý nhanh bộ câu hỏi phản biện cho giảng viên.
4. **Vận hành AI, Bảo mật & Triển khai:**
   - **[M] F-18:** Cơ chế quản lý hạn mức (Quota lượt thi thử/ngày hoặc token/sinh viên).
   - **[S] F-19:** Dashboard quản trị (trạng thái indexing, thống kê lượt mô phỏng, token/chi phí tiêu thụ).
   - **[C] F-20:** Thu thập phản hồi (Thumbs Up/Down) đối với câu hỏi và nhận xét của AI.
   - **[M/S] Phi chức năng & Kiểm thử (`NF-01..NF-07`, `TD-01..TD-06`):** Xử lý bất đồng bộ `< 60s`, Streaming `TTFT ≤ 2.5s`, cô lập `project_id`, Prompt Guardrails & JSON output, Retry/Audit Log, Docker Compose & triển khai Pilot.

### 2.2. Ngoài phạm vi dự án (Out-of-Scope / Won't have)

Nhằm bảo vệ tiến độ 12 tuần và ngân sách API, các hạng mục sau **không thực hiện** trong giai đoạn MVP này:

1. **[W-01] Giao tiếp âm thanh/video thời gian thực & Avatar 3D:** Không xây dựng đàm thoại Voice-to-Voice (WebRTC, STT/TTS độ trễ thấp), nhân vật 3D hay phân tích biểu cảm qua webcam.
2. **[W-02] Tự động chạy và chấm điểm mã nguồn (Code Execution Sandbox):** Không clone repository GitHub/GitLab của sinh viên để tự động build, chạy test case hay review sâu toàn bộ source code.
3. **[W-03] Kiểm tra đạo văn đối chiếu học liệu Internet:** Không xây dựng engine đối chiếu đạo văn quy mô Internet như Turnitin/Copyscape.
4. **[W-04] Tích hợp SSO/API hai chiều với ERP/LMS của nhà trường:** Không kết nối trực tiếp API cổng đào tạo trường trong MVP (thay bằng import/export CSV/Excel).
5. **[W-05] Ứng dụng di động Native (iOS/Android) & Multi-tenant SaaS:** Chỉ phát triển Web Responsive trên trình duyệt Desktop/Tablet; chưa thiết kế kiến trúc đa trường đại học phức tạp.
6. **[W-06] Tự huấn luyện hoặc Fine-tune mô hình LLM riêng:** Không tự train/fine-tune LLM trên hạ tầng GPU riêng; sử dụng LLM qua API (hoặc pre-trained model) kết hợp RAG và Prompt Engineering.

---

## 3. Các Giả Định (Assumptions) Và Ràng Buộc (Constraints)

### 3.1. Giả định (Assumptions)
- **A-01 (Tài liệu đầu vào):** Khoa/Bộ môn cung cấp được bộ Quy chế bảo vệ, Rubric chấm điểm chuẩn và tối thiểu 15–20 báo cáo đồ án mẫu (PDF/DOCX có text selectable, không phải bản scan ảnh thuần túy không có lớp văn bản) để xây dựng Gold Dataset kiểm thử AI Eval.
- **A-02 (Dịch vụ LLM bên thứ ba):** API của nhà cung cấp LLM bên thứ ba hoạt động ổn định, đáp ứng mức rate-limit cho kịch bản chạy thử 30–50 người dùng đồng thời trong giai đoạn Pilot.
- **A-03 (Sự tham gia UAT):** Có sự phối hợp của 10–15 sinh viên và 3–5 giảng viên tham gia thử nghiệm UAT vào 2 tuần cuối để nghiệm thu tính thực tiễn.
- **A-04 (Dữ liệu đầu vào quản lý):** Danh sách sinh viên/giảng viên ban đầu có thể xuất từ hệ thống đào tạo ra định dạng CSV/Excel chuẩn hóa để import vào hệ thống.

### 3.2. Ràng buộc (Constraints)
- **C-01 (Thời gian — Time):** Toàn bộ dự án phải hoàn tất thiết kế, phát triển, kiểm thử và triển khai Pilot trong đúng **12 tuần (6 Sprint x 2 tuần)**.
- **C-02 (Nhân lực — Resource):** Đội ngũ thực hiện của nhóm `nhom01-66httt1` gồm **04 thành viên** (**Nguyễn Duy Tân** — Nhóm trưởng: PM/BA/QA; **Phạm Anh Dũng** — Dev chính: Kiến trúc & AI/RAG; **Trịnh Quang Huy** — WBS, UI/UX, hỗ trợ phát triển Core Web & kiểm thử chức năng; **Nguyễn Thế Luân** — Phát triển Core Web Backend/Frontend cùng Phạm Anh Dũng, phối hợp phân tích yêu cầu SRS, kiểm soát phạm vi & dữ liệu kiểm thử). Do các thành viên thực hiện song song với lịch học trên trường, nhóm ưu tiên hoàn thiện toàn bộ hạng mục `Must have` trước, tái sử dụng các thư viện/Managed API chuẩn và chỉ bổ sung `Should have`/`Could have` khi luồng lõi đã ổn định.
- **C-03 (Chi phí & Hạn mức API — Cost):** Chi phí gọi API Embedding và LLM bị giới hạn trong ngân sách thử nghiệm của nhóm sinh viên; bắt buộc triển khai kiểm soát Quota (`F-18`) ngay từ giai đoạn Pilot.
- **C-04 (Công nghệ & Bảo mật — Technology & Compliance):** Phải tách biệt rõ Core Web Backend và AI/RAG Service; giới hạn tệp báo cáo tải lên ở định dạng `PDF/DOCX` có lớp văn bản (*text selectable*) dung lượng **≤ 20 MB** để đảm bảo thời gian bóc tách và đánh chỉ mục `< 60 giây`; tuân thủ nghiêm ngặt quy định cô lập dữ liệu Vector DB theo `project_id` và gắn nhãn miễn trừ trách nhiệm cho điểm tham khảo AI.
