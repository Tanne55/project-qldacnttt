# 01. Tổng Quan Và Mục Tiêu Dự Án

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách:** Nguyễn Duy Tân (`2451160825`)
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Tài liệu nền tham chiếu:** [`Phan-tich-du-an-QLDA-LLM-RAG.md`](./tai_lieu_nckh_goc/Phan-tich-du-an-QLDA-LLM-RAG.md)

---

## 1. Bối Cảnh Và Bài Toán Thực Tiễn Cần Giải Quyết

Trong quá trình tổ chức và thực hiện Đồ án tốt nghiệp (ĐATN) tại các trường đại học khối ngành Công nghệ thông tin, hai vấn đề cốt lõi thường xuyên phát sinh:

1. **Quy trình quản lý ĐATN còn rời rạc, thiếu tập trung:**
   - Thông tin đăng ký đề tài, phân công giảng viên hướng dẫn (GVHD), theo dõi tiến độ tuần, nộp đề cương/báo cáo (PDF/DOCX), lịch hội đồng và tổng hợp điểm hiện vẫn phân tán qua nhiều công cụ rời rạc như Google Form, Google Drive, Excel và Email.
   - Giáo vụ Khoa và giảng viên tốn nhiều công sức tổng hợp dữ liệu thủ công, dễ thất lạc phiên bản báo cáo hoặc nhầm lẫn trạng thái duyệt.

2. **Sinh viên thiếu môi trường luyện tập phản biện thực tế trước khi bảo vệ:**
   - Sinh viên thường lúng túng trước câu hỏi xoáy sâu (*follow-up*) của Hội đồng bảo vệ, chưa biết cách rà soát lỗ hổng kiến thức bám sát chính báo cáo của mình và thang điểm Rubric của Khoa.
   - Giảng viên hướng dẫn và phản biện mất nhiều thời gian đọc lướt báo cáo dài (50–100 trang) để tìm điểm yếu và soạn câu hỏi kiểm tra trọng tâm.
   - Các công cụ AI hỏi đáp thông thường dễ bị ảo giác (*hallucination*) vì không được neo vào đúng tài liệu báo cáo của từng sinh viên và quy chế chấm điểm chuẩn của Khoa.

**Giải pháp đề xuất:** Xây dựng một nền tảng web thống nhất kết hợp **quản lý quy trình ĐATN cốt lõi** với **trợ lý mô phỏng hội đồng bảo vệ và đánh giá tham khảo dựa trên kiến trúc LLM + RAG** (*Retrieval-Augmented Generation*), cô lập tri thức theo từng đồ án (`project_id`) và đối chiếu trực tiếp với Rubric chấm điểm của Khoa.

---

## 2. Mục Tiêu Dự Án Theo Tiêu Chí SMART

Dự án hướng tới hoàn thành phiên bản **MVP (Minimum Viable Product)** sẵn sàng vận hành thử nghiệm (*Pilot*) trong thời gian **12 tuần (3 tháng — chia làm 6 Sprint, mỗi Sprint 2 tuần)**.

| Mã MT | Mục tiêu cụ thể | Specific (Cụ thể) | Measurable (Đo lường được) | Achievable (Khả thi) | Relevant (Liên quan) | Time-bound (Thời hạn) |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **MT-01** | **Số hóa quy trình quản lý ĐATN cốt lõi** | Tập trung hóa các nghiệp vụ đăng ký đề tài, duyệt đề tài, nộp báo cáo theo phiên bản, quản lý đợt ĐA và lịch hội đồng trên một hệ thống web phân quyền RBAC. | 100% luồng nghiệp vụ `Must have` (F-01, F-02, F-03, F-05) vận hành thông suốt; import danh sách SV/GV qua CSV thành công với 0 lỗi phân quyền chéo. | Sử dụng kiến trúc web chuẩn tách biệt Frontend/Backend và import CSV thay vì tích hợp ERP trường. | Giải quyết trực tiếp bài toán quản lý phân tán tại Khoa/Bộ môn. | Hoàn thành lõi nghiệp vụ ở Sprint 1–2 (Tuần 4), hoàn thiện đầy đủ ở Sprint 5 (Tuần 10). |
| **MT-02** | **Xây dựng Pipeline RAG bám sát tài liệu & cô lập dữ liệu** | Tự động bóc tách báo cáo (PDF/DOCX), phân đoạn (*chunking*), tạo vector embedding gắn metadata (`project_id`, `page_number`) kết hợp kho tri thức Rubric của Khoa. | Parse & index báo cáo 50–100 trang bất đồng bộ hoàn thành **< 60 giây**; 100% truy vấn lọc đúng `project_id` (0 ca rò rỉ dữ liệu chéo); có trích dẫn trang/mục tài liệu. | Sử dụng hàng đợi bất đồng bộ (Redis/Queue) và Vector DB hỗ trợ lọc metadata. | Hạn chế tối đa LLM bịa đặt thông tin (*hallucination*) và đảm bảo bảo mật đồ án. | Hoàn thành POC & Pipeline RAG trong Sprint 1–2 (Tuần 4), chuẩn hóa kiểm thử ở Sprint 4 (Tuần 8). |
| **MT-03** | **Mô phỏng bảo vệ tương tác & Đánh giá theo Rubric** | Cung cấp phiên hỏi–đáp văn bản thời gian thực (Streaming + câu hỏi *follow-up*) và sinh báo cáo đánh giá tham khảo chỉ ra điểm mạnh/yếu, lỗ hổng kiến thức theo Rubric. | Thời gian xuất hiện ký tự đầu tiên (**TTFT**) **≤ 2.5 giây**; 100% kết quả chấm điểm trả về đúng cấu trúc JSON và gắn nhãn tham khảo; kiểm nghiệm độ bám sát trên **15–20 báo cáo mẫu (Gold Dataset)**. | Dùng LLM qua API kết hợp Prompt Engineering, Guardrails và giới hạn quota/token. | Đáp ứng giá trị cốt lõi (USP) giúp sinh viên luyện tập bảo vệ 24/7. | Hoàn thành lõi mô phỏng & chấm điểm ở Sprint 3–4 (Tuần 8). |
| **MT-04** | **Kiểm soát chi phí vận hành & Triển khai Pilot ổn định** | Áp dụng cơ chế giới hạn lượt thi thử/token (`Quota`), đóng gói Docker Compose và tổ chức chạy thử nghiệm (UAT/Pilot) ở quy mô 1 Khoa/Bộ môn. | Kiểm thử tải giả lập **30–50 người dùng đồng thời** không sập queue; thực hiện UAT với **10–15 sinh viên và 3–5 giảng viên**; 100% dịch vụ đóng gói qua Docker Compose. | Nhóm 4 thành viên phân công rõ vai trò, tập trung vào các hạng mục `Must have` trước và triển khai trên hạ tầng Docker tiêu chuẩn. | Đảm bảo sản phẩm chạy thực tế được và kiểm soát chi phí API LLM. | Hoàn thành đóng gói, UAT và bàn giao Pilot ở Sprint 6 (Tuần 11–12). |

---

## 3. Sản Phẩm Cốt Lõi Dự Kiến (Core MVP Deliverables)

1. **Phân hệ A — Quản lý Đồ án tốt nghiệp cốt lõi:** Xác thực & phân quyền (`Student`, `Lecturer`, `Admin`), quản lý đợt đồ án, import CSV, đăng ký & duyệt đề tài, nộp phiên bản báo cáo (PDF/DOCX), quản lý tiến độ và lịch hội đồng.
2. **Phân hệ B — Xử lý tài liệu & Nền tảng RAG:** Pipeline bóc tách văn bản bất đồng bộ, chunking, embedding, Vector Database cô lập theo `project_id` và kho tri thức Quy chế/Rubric chuẩn của Khoa.
3. **Phân hệ C — Mô phỏng bảo vệ & Đánh giá bằng LLM:** Phiên hỏi–đáp mô phỏng thời gian thực dạng văn bản (có câu hỏi nối tiếp *follow-up*), chấm điểm tham khảo theo từng tiêu chí Rubric, chỉ ra lỗ hổng kiến thức kèm dẫn chiếu trang báo cáo và lưu lịch sử phiên thi.
4. **Phân hệ D — Vận hành & Kiểm soát AI:** Cơ chế quản lý hạn mức (Quota lượt thi thử/token), Guardrails chống *Prompt Injection* cơ bản, dashboard thống kê mức tiêu thụ token/trạng thái indexing và bộ tài liệu hướng dẫn vận hành Pilot.

> **Ranh giới minh bạch của sản phẩm:** Kết quả chấm điểm và nhận xét từ AI chỉ mang tính chất **tham khảo phục vụ luyện tập**, không thay thế quyết định đánh giá chính thức của Giảng viên và Hội đồng bảo vệ.

---

## 4. Danh Sách Các Bên Liên Quan Chính (Stakeholders)

| STT | Bên liên quan (Stakeholder) | Vai trò / Phân loại | Mối quan tâm & Nhu cầu chính | Mức độ ảnh hưởng |
| :-: | :--- | :--- | :--- | :---: |
| 1 | **Sinh viên thực hiện ĐATN** | Người dùng cuối chính (End User) | Nộp đề cương/báo cáo tập trung; luyện tập bảo vệ thử 24/7 sát nội dung báo cáo của mình; nhận phản hồi rõ ràng theo Rubric để tự cải thiện trước ngày bảo vệ thật. | Cao |
| 2 | **Giảng viên hướng dẫn / Phản biện** | Người dùng cuối & Chuyên gia miền | Duyệt đề tài, theo dõi tiến độ và góp ý tài liệu nhanh chóng; đánh giá độ tin cậy, tính chuyên môn của câu hỏi và nhận xét do AI gợi ý trong UAT. | Cao |
| 3 | **Giáo vụ Khoa / Thư ký Hội đồng** | Điều phối nghiệp vụ (Department Admin) | Khởi tạo đợt ĐATN, import danh sách SV/GV từ CSV, cập nhật quy chế & Rubric chuẩn vào hệ thống RAG, sắp xếp lịch bảo vệ và tổng hợp điểm chính thức. | Cao |
| 4 | **Quản trị viên hệ thống (System Admin)** | Vận hành kỹ thuật (có thể kiêm bởi Admin Khoa ở MVP) | Phân quyền RBAC, theo dõi hàng đợi xử lý tài liệu (`Pending`/`Processing`/`Ready`/`Failed`), giám sát hạn mức (quota) và chi phí gọi API LLM. | Trung bình |
| 5 | **Nguyễn Duy Tân** | Nhóm trưởng — PM / BA / QA (`nhom01-66httt1`) | Điều phối nhóm, phân tích yêu cầu (BA), lập tổng quan & mục tiêu, cấu trúc phân rã công việc (WBS), ma trận RACI, kiểm soát phạm vi, xây dựng Gold Dataset AI Eval, điều phối UAT và kiểm thử tài liệu. | Cao |
| 6 | **Phạm Anh Dũng** | Thành viên — Dev chính (`nhom01-66httt1`) | Xây dựng tuyên bố phạm vi kỹ thuật, phân tích kiến trúc hệ thống (Core Web, AI/RAG Pipeline), phát triển lõi AI/RAG, tích hợp LLM Streaming/Guardrails và đóng gói triển khai Pilot. | Cao |
| 7 | **Trịnh Quang Huy** | Thành viên — UI/UX / Dev / QA (`nhom01-66httt1`) | Tham gia xây dựng tài liệu WBS, thiết kế giao diện (UI/UX), hỗ trợ phát triển giao diện & chức năng Core Web và thực hiện kiểm thử chức năng hệ thống. | Cao |
| 8 | **Nguyễn Thế Luân** | Thành viên — Dev / BA / Scope (`nhom01-66httt1`) | Phát triển phần mềm (Core Web Backend/Frontend, luồng dữ liệu/import) cùng Phạm Anh Dũng; phối hợp phân tích yêu cầu (SRS), kiểm soát phạm vi, chuẩn bị dữ liệu kiểm thử (Gold Dataset / kịch bản test) và hoàn thiện tài liệu. | Cao |
| 9 | **TS. Đỗ Oanh Cường** | Giảng viên hướng dẫn & phụ trách học phần QLDA CNTT | Định hướng đề tài, đánh giá tính chuẩn xác của hồ sơ quản lý dự án (Phạm vi, WBS, RACI, Kiểm soát thay đổi), quy trình Git và kết quả thực hiện của nhóm. | Cao |
