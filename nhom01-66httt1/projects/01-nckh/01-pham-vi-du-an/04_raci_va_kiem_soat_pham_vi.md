# 04. Phân Công Trách Nhiệm (RACI) Và Kiểm Soát Phạm Vi

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách:** Nguyễn Duy Tân (`2451160825`), Nguyễn Thế Luân (`2451160809`)
- **Tên dự án:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Thành viên tham gia (05 thành viên):**
  - **Nguyễn Duy Tân (`2451160825`):** Nhóm trưởng (PM / BA / QA)
  - **Phạm Anh Dũng (`2451160762`):** Thành viên (Dev chính — Kiến trúc & AI/RAG)
  - **Vũ Lê Hoàng (`2451160784`):** Thành viên (Phạm vi, Phân tích yêu cầu & Hỗ trợ phát triển)
  - **Trịnh Quang Huy (`2451160792`):** Thành viên (WBS, Thiết kế giao diện & Kiểm thử chức năng)
  - **Nguyễn Thế Luân (`2451160809`):** Thành viên (Kiểm soát phạm vi, Dữ liệu kiểm thử & Hoàn thiện tài liệu)

---

## 1. Ma Trận Trách Nhiệm RACI

### Quy ước ký hiệu RACI
- **R (Responsible):** Người trực tiếp thực hiện gói công việc.
- **A (Accountable):** Người chịu trách nhiệm phê duyệt cuối cùng và đảm bảo hoàn thành gói công việc *(mỗi dòng chỉ có duy nhất một `A`)*.
- **C (Consulted):** Người/bên được tham vấn chuyên môn, góp ý trước khi hoàn tất.
- **I (Informed):** Người/bên được thông báo về kết quả hoặc tiến độ gói công việc.

### Bảng phân công RACI ánh xạ theo WBS

| Mã WBS | Tên gói công việc (Work Package) | Nguyễn Duy Tân<br>*(Nhóm trưởng - PM/BA/QA)* | Phạm Anh Dũng<br>*(Dev chính)* | Vũ Lê Hoàng<br>*(BA / Hỗ trợ Dev)* | Trịnh Quang Huy<br>*(UI/UX / QA)* | Nguyễn Thế Luân<br>*(Phạm vi / Test Data)* | Bên liên quan<br>*(GVHD / Khoa / Pilot)* |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1.1** | Xác định phạm vi, mục tiêu SMART & kế hoạch WBS/RACI | **A / R** | **R** | **R** | **R** | **R** | **I** |
| **1.1.2** | Thiết lập môi trường phát triển, Git workflow & Docker nền | **A** | **R** | **C** | **I** | **I** | **I** |
| **1.1.3** | Giám sát tiến độ Sprint, quản lý rủi ro & kiểm soát thay đổi | **A / R** | **C** | **I** | **I** | **R** | **I** |
| **1.2.1** | Đặc tả yêu cầu chi tiết (SRS) & chuẩn hóa Rubric/Quy chế mẫu | **A / R** | **C** | **R** | **C** | **R** | **C** |
| **1.2.2** | Thiết kế kiến trúc tổng thể, CSDL quan hệ & Schema Vector DB | **A** | **R** | **C / R** | **I** | **I** | **I** |
| **1.2.3** | Thiết kế giao diện UI/UX (Wireframe & luồng 3 vai trò) | **A** | **C** | **C** | **R** | **C** | **C** |
| **1.3.1** | Xác thực, phân quyền RBAC (`F-01`) | **A** | **R** | **R** | **C** | **I** | **I** |
| **1.3.2** | Quản lý đợt ĐATN & Import CSV (`F-02`) | **A** | **R** | **R** | **C** | **C** | **C** |
| **1.3.3** | Đăng ký, phân công GVHD & duyệt đề tài (`F-03`) | **A** | **R** | **R** | **C** | **I** | **C** |
| **1.3.4** | Nộp tài liệu báo cáo & quản lý phiên bản (`F-05`) | **A** | **R** | **R** | **C** | **I** | **I** |
| **1.3.5** | Quản lý tiến độ, lịch hội đồng & thông báo (`F-04`, `F-06`, `F-07`) | **A** | **R** | **R** | **C** | **I** | **C** |
| **1.4.1** | Pipeline bóc tách PDF/DOCX & hàng đợi bất đồng bộ (`F-08`, `NF-01`) | **A** | **R** | **C** | **I** | **C** | **I** |
| **1.4.2** | Bộ Chunking, Embedding & Vector DB cô lập `project_id` (`F-09`, `NF-03`) | **A** | **R** | **C** | **I** | **I** | **I** |
| **1.4.3** | Quản lý & index kho tri thức chuẩn Khoa (`F-10`) | **A / C** | **R** | **C** | **I** | **R** | **C** |
| **1.4.4** | Bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn (`F-11`) | **A** | **R** | **C** | **I** | **I** | **I** |
| **1.5.1** | Phiên hỏi–đáp mô phỏng Streaming & follow-up (`F-12`, `F-13`, `NF-02`) | **A** | **R** | **C** | **R** | **I** | **I** |
| **1.5.2** | Module chấm điểm Rubric, lỗ hổng & Guardrails (`F-14`, `NF-04`) | **A / C** | **R** | **C** | **C** | **C** | **C** |
| **1.5.3** | Lưu lịch sử phiên thi, xuất báo cáo & tiện ích GV (`F-15`, `F-16`, `F-17`) | **A** | **R** | **R** | **R** | **I** | **I** |
| **1.5.4** | Quản lý Quota, Dashboard Admin, Retry & Feedback (`F-18`, `F-19`, `F-20`, `NF-05`) | **A** | **R** | **R** | **R** | **I** | **I** |
| **1.6.1** | Unit Test & Integration Test luồng lõi và RAG (`TD-01`) | **A / R** | **R** | **C** | **R** | **R** | **I** |
| **1.6.2** | Gold Dataset (15–20 báo cáo) & đánh giá chất lượng AI Eval (`TD-02`) | **A / R** | **C / R** | **C** | **I** | **R** | **C** |
| **1.6.3** | Kiểm thử tải (30–50 user đồng thời) & đo chi phí token (`TD-03`) | **A / R** | **R** | **C** | **R** | **C** | **I** |
| **1.6.4** | Tổ chức UAT, đóng gói Docker/CI, triển khai Pilot & HDSD (`TD-04..TD-06`) | **A / R** | **R** | **C** | **R** | **R** | **C / I** |

> **Nguyên tắc phối hợp nhóm 5 người:** Nhóm trưởng (**Nguyễn Duy Tân**) điều phối chung, chịu trách nhiệm quản lý phạm vi, tổng quan/mục tiêu, WBS/RACI, QA/AI Eval và điều phối UAT; Dev chính (**Phạm Anh Dũng**) chủ trì tuyên bố phạm vi kỹ thuật, thiết kế kiến trúc hệ thống (Core Web, AI/RAG Pipeline), phát triển và đóng gói sản phẩm; **Vũ Lê Hoàng** phối hợp xây dựng tài liệu phạm vi, phân tích yêu cầu và hỗ trợ phát triển phần mềm; **Trịnh Quang Huy** tham gia xây dựng WBS, thiết kế giao diện UI/UX và kiểm thử chức năng; **Nguyễn Thế Luân** tham gia kiểm soát phạm vi, chuẩn bị dữ liệu kiểm thử và hoàn thiện tài liệu dự án. Mọi thay đổi đều được review chéo trước khi merge vào nhánh nhóm.

---

## 2. Quy Trình Đề Xuất, Đánh Giá Tác Động Và Phê Duyệt Thay Đổi Phạm Vi

Để tránh tình trạng phình to phạm vi (*Scope Creep*) làm ảnh hưởng tới hạn chót **12 tuần** với nhân lực **05 thành viên**, mọi đề xuất chỉnh sửa/bổ sung tính năng so với *Project Scope Statement* (`02_tuyen_bo_pham_vi.md`) đều phải đi qua quy trình kiểm soát thay đổi (**Change Control Process**) gồm 5 bước:

### Bước 1: Đề xuất yêu cầu thay đổi (Submit Change Request - CR)
- Bất kỳ thành viên nào (hoặc góp ý từ Giảng viên/người dùng Pilot) khi muốn thêm tính năng mới, sửa luồng nghiệp vụ hoặc thay đổi ràng buộc kỹ thuật phải ghi nhận bằng **Phiếu yêu cầu thay đổi (CR)** (mẫu ở Mục 3), nêu rõ lý do, mô tả thay đổi và mức độ cấp thiết.

### Bước 2: Phân tích và đánh giá tác động (Impact Analysis)
- Nhóm trưởng (**PM**) phối hợp với **Dev chính** và thành viên phụ trách kiểm soát phạm vi (**Nguyễn Thế Luân**) cùng các thành viên liên quan đánh giá tác động của CR trên 4 khía cạnh:
  1. **Phạm vi & Kiến trúc:** Có làm thay đổi CSDL, API hợp đồng giữa Core Web và AI Service, hoặc cấu trúc Vector DB không?
  2. **Tiến độ (Schedule):** Tốn thêm bao nhiêu giờ công? Có đẩy các hạng mục `Must have` trong Sprint hiện tại bị trễ không?
  3. **Chi phí (Cost):** Có làm tăng số lần gọi LLM API hoặc lượng token tiêu thụ mỗi phiên mô phỏng không?
  4. **Chất lượng & Rủi ro:** Có phát sinh rủi ro bảo mật (rò rỉ `project_id`) hoặc giảm độ ổn định bản Pilot không?

### Bước 3: Đối chiếu nguyên tắc MoSCoW (Triage)
- Các yêu cầu thuộc nhóm **Out-of-Scope (`Won't have`)** như Voice/Avatar 3D, Code Execution Sandbox, tích hợp ERP trường, Mobile Native hoặc Fine-tune LLM riêng mặc định bị **từ chối đưa vào MVP** và chuyển sang backlog Phase 2.
- Nếu bổ sung tính năng mới vào MVP làm vượt quỹ thời gian Sprint, bắt buộc áp dụng cơ chế **đánh đổi phạm vi (Scope Trade-off)**: loại bớt hoặc hoãn một hạng mục `Could have` / `Should have` tương đương để giữ nguyên mốc Sprint 6.

### Bước 4: Phê duyệt hoặc Từ chối (Approve / Reject / Defer)
- **Nhóm trưởng (Nguyễn Duy Tân)** cùng **Dev chính (Phạm Anh Dũng)** và nhóm dự án thống nhất quyết định trên cơ sở tác động kỹ thuật và tiến độ:
  - **Approved (Chấp thuận):** Cập nhật vào backlog Sprint phù hợp.
  - **Deferred (Hoãn sang Phase 2):** Ghi nhận để làm sau giai đoạn Pilot 12 tuần.
  - **Rejected (Từ chối):** Nêu rõ lý do kỹ thuật/tiến độ/ngân sách.
- *(Đối với thay đổi lớn làm dịch chuyển mục tiêu đề tài NCKH, cần tham vấn và xin ý kiến chấp thuận của Giảng viên hướng dẫn).*

### Bước 5: Cập nhật tài liệu gốc & Thông báo (Update Baseline & Communicate)
- Khi CR được phê duyệt, cập nhật lại `02_tuyen_bo_pham_vi.md`, `03_wbs_phan_ra_cong_viec.md` (nếu phát sinh gói công việc mới), bảng RACI và thông báo trong buổi họp Sprint tiếp theo.
- Mọi thay đổi trên kho lưu trữ phải commit theo chuẩn thông điệp Git của nhóm để lưu vết lịch sử.

---

## 3. Mẫu Phiếu Yêu Cầu Thay Đổi Phạm Vi (Change Request Template)

| Trường thông tin | Nội dung ghi nhận |
| :--- | :--- |
| **Mã CR** | `CR-XXX` |
| **Ngày đề xuất** | `DD/MM/YYYY` |
| **Người đề xuất** | *(Họ tên / Vai trò)* |
| **Hạng mục liên quan (WBS / Mã F-NF)** | *(Ví dụ: 1.5.1 / F-13)* |
| **Mô tả thay đổi đề xuất** | *(Nêu rõ trạng thái hiện tại và nội dung muốn thêm/sửa/bỏ)* |
| **Lý do & Giá trị mang lại** | *(Tại sao cần thay đổi ở thời điểm này?)* |
| **Đánh giá tác động (Thời gian / Chi phí Token / Rủi ro)** | *(Ước lượng số giờ phát sinh, ảnh hưởng tiến độ Sprint, hạng mục đánh đổi nếu có)* |
| **Quyết định phê duyệt** | `[ ] Approved` / `[ ] Deferred (Phase 2)` / `[ ] Rejected` |
| **Người phê duyệt & Ngày duyệt** | *(Nguyễn Duy Tân — Nhóm trưởng)* |
