# 03. Cấu Trúc Phân Rã Công Việc (WBS)

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách:** Nguyễn Duy Tân (`2451160825`), Trịnh Quang Huy (`2451160792`)
- **Tên dự án:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Cấu trúc phân rã:** 3 cấp (Cấp 1: Dự án -> Cấp 2: Giai đoạn / Phân hệ -> Cấp 3: Gói công việc - Work Packages)

---

## 1. Sơ Đồ Cây Phân Rã Công Việc (WBS 3 Cấp)

```text
1.0 Hệ Thống Quản Lý ĐATN Tích Hợp Mô Phỏng & Đánh Giá Bảo Vệ Bằng LLM & RAG
├── 1.1 Khởi tạo & Quản lý dự án
│   ├── 1.1.1 Xác định phạm vi, mục tiêu SMART & kế hoạch WBS/RACI
│   ├── 1.1.2 Thiết lập môi trường phát triển, Git workflow & Docker nền
│   └── 1.1.3 Giám sát tiến độ Sprint, quản lý rủi ro & kiểm soát thay đổi
├── 1.2 Phân tích & Thiết kế hệ thống
│   ├── 1.2.1 Đặc tả yêu cầu chi tiết (SRS) & chuẩn hóa Rubric/Quy chế mẫu
│   ├── 1.2.2 Thiết kế kiến trúc tổng thể, CSDL quan hệ & Schema Vector DB
│   └── 1.2.3 Thiết kế giao diện UI/UX (Wireframe & luồng người dùng 3 vai trò)
├── 1.3 Phân hệ A: Quản lý Đồ án tốt nghiệp cốt lõi
│   ├── 1.3.1 Xây dựng xác thực, phân quyền RBAC (Student, Lecturer, Admin) [F-01]
│   ├── 1.3.2 Xây dựng quản lý đợt ĐATN & Import danh sách SV/GV từ CSV [F-02]
│   ├── 1.3.3 Xây dựng luồng đăng ký, phân công GVHD & duyệt đề tài [F-03]
│   ├── 1.3.4 Xây dựng nộp tài liệu báo cáo (PDF/DOCX) & quản lý phiên bản [F-05]
│   └── 1.3.5 Xây dựng quản lý tiến độ, lịch hội đồng & thông báo (Should/Could) [F-04, F-06, F-07]
├── 1.4 Phân hệ B: Xử lý tài liệu & Nền tảng RAG
│   ├── 1.4.1 Xây dựng Pipeline bóc tách văn bản PDF/DOCX & hàng đợi bất đồng bộ [F-08, NF-01]
│   ├── 1.4.2 Xây dựng bộ Chunking, Embedding & lưu Vector DB cô lập project_id [F-09, NF-03]
│   ├── 1.4.3 Xây dựng quản lý & index kho tri thức chuẩn Khoa (Quy chế, Rubric) [F-10]
│   └── 1.4.4 Xây dựng bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn nguồn [F-11]
├── 1.5 Phân hệ C & D: Mô phỏng bảo vệ LLM, Đánh giá & Vận hành
│   ├── 1.5.1 Xây dựng phiên hỏi-đáp mô phỏng Streaming & câu hỏi follow-up [F-12, F-13, NF-02]
│   ├── 1.5.2 Xây dựng module chấm điểm Rubric, chỉ ra lỗ hổng & Prompt Guardrails [F-14, NF-04]
│   ├── 1.5.3 Xây dựng lưu lịch sử phiên thi, xuất báo cáo & chia sẻ/gợi ý GV [F-15, F-16, F-17]
│   └── 1.5.4 Xây dựng quản lý Quota/Token, Dashboard Admin, Retry & Feedback [F-18, F-19, F-20, NF-05]
└── 1.6 Kiểm thử, Đóng gói & Triển khai Pilot
    ├── 1.6.1 Thực hiện Unit Test & Integration Test luồng lõi và RAG [TD-01]
    ├── 1.6.2 Xây dựng Gold Dataset (15–20 báo cáo) & đánh giá chất lượng AI Eval [TD-02]
    ├── 1.6.3 Kiểm thử tải (30–50 user đồng thời) & đo chi phí token [TD-03]
    └── 1.6.4 Tổ chức UAT, đóng gói Docker/CI, triển khai Pilot & tài liệu bàn giao [TD-04, TD-05, TD-06]
```

---

## 2. Bảng Từ Điển WBS (WBS Dictionary)

| Mã WBS | Tên gói công việc (Work Package) | Mô tả công việc chi tiết | Đầu ra dự kiến (Deliverable) |
| :---: | :--- | :--- | :--- |
| **1.1.1** | Xác định phạm vi, mục tiêu SMART & kế hoạch WBS/RACI | Nghiên cứu đề cương NCKH gốc, lập mục tiêu SMART, tuyên bố phạm vi In/Out-of-Scope, phân rã WBS 3 cấp và ma trận trách nhiệm RACI. | Bộ 04 tài liệu phạm vi (`01` đến `04`) trong hồ sơ Task 01 |
| **1.1.2** | Thiết lập môi trường phát triển, Git workflow & Docker nền | Cấu hình kho lưu trữ Git theo nhánh nhóm, thiết lập quy tắc commit, cấu trúc thư mục mã nguồn (`backend`, `frontend`, `database`) và `docker-compose` khung. | Cấu trúc repo chuẩn, quy tắc Git & file `docker-compose.yml` nền |
| **1.1.3** | Giám sát tiến độ Sprint, quản lý rủi ro & kiểm soát thay đổi | Điều phối họp đầu/cuối 6 Sprint, cập nhật nhật ký tiến độ, theo dõi rủi ro chi phí/ảo giác AI và xử lý các phiếu yêu cầu thay đổi phạm vi (CR). | Biên bản họp Sprint, sổ theo dõi rủi ro & nhật ký Change Request |
| **1.2.1** | Đặc tả yêu cầu chi tiết (SRS) & chuẩn hóa Rubric/Quy chế mẫu | Làm rõ luồng nghiệp vụ 3 vai trò, định nghĩa chi tiết các bảng tiêu chí chấm điểm Rubric và bộ dữ liệu kiểm thử chuẩn đầu vào. | Tài liệu đặc tả SRS & Bộ tài liệu Quy chế/Rubric chuẩn hóa |
| **1.2.2** | Thiết kế kiến trúc tổng thể, CSDL quan hệ & Schema Vector DB | Thiết kế tách biệt Core Web Backend và AI/RAG Service (`NF-07`), ERD cơ sở dữ liệu quan hệ và cấu trúc metadata Vector DB (`project_id`, `doc_type`, `page_number`). | Sơ đồ kiến trúc hệ thống, ERD & đặc tả API/Vector Schema |
| **1.2.3** | Thiết kế giao diện UI/UX | Thiết kế wireframe và luồng màn hình web responsive (`NF-06`) cho Sinh viên, Giảng viên và Admin (đặc biệt giao diện phòng thi mô phỏng và báo cáo đánh giá). | Bộ Wireframe / Mockup UI cho 3 vai trò |
| **1.3.1** | Xác thực, phân quyền RBAC (`F-01`) | Xây dựng đăng ký, đăng nhập, quản lý phiên/JWT và phân quyền chặt chẽ cho `Student`, `Lecturer`, `Admin`. | Module Auth & Middleware RBAC hoàn chỉnh |
| **1.3.2** | Quản lý đợt ĐATN & Import CSV (`F-02`) | Tạo/cấu hình đợt đồ án, chức năng import hàng loạt danh sách sinh viên và giảng viên từ file CSV/Excel kèm kiểm tra dữ liệu lỗi. | API & màn hình Quản lý đợt ĐA + Import CSV |
| **1.3.3** | Đăng ký, phân công GVHD & duyệt đề tài (`F-03`) | Luồng sinh viên đăng ký/đề xuất đề tài, Admin/Bộ môn phân công GVHD, GVHD duyệt hoặc yêu cầu chỉnh sửa kèm ghi chú. | Module Quản lý đề tài & phân công GVHD |
| **1.3.4** | Nộp tài liệu báo cáo & quản lý phiên bản (`F-05`) | Cho phép sinh viên nộp đề cương, báo cáo PDF/DOCX, slide; lưu lịch sử phiên bản (`v1`, `v2`...) và kích hoạt trạng thái xử lý RAG. | Module Upload & Versioning tài liệu đồ án |
| **1.3.5** | Quản lý tiến độ, lịch hội đồng & thông báo (`F-04`, `F-06`, `F-07`) | Xây dựng nhật ký mốc tiến độ tuần + phản hồi GVHD (`F-04`), lập tiểu ban/lịch hội đồng & nhập điểm chính thức (`F-06`), thông báo in-app/email (`F-07` - nếu dư thời gian). | Các module mở rộng quản lý tiến độ & hội đồng |
| **1.4.1** | Pipeline bóc tách PDF/DOCX & hàng đợi bất đồng bộ (`F-08`, `NF-01`) | Triển khai parser trích xuất văn bản sạch (giữ cấu trúc mục/trang) chạy nền qua Redis Queue, hoàn thành `< 60s` với trạng thái `Pending/Processing/Ready/Failed`. | Worker xử lý tài liệu bất đồng bộ & API theo dõi trạng thái |
| **1.4.2** | Bộ Chunking, Embedding & Vector DB cô lập `project_id` (`F-09`, `NF-03`) | Chia đoạn văn bản giữ ngữ cảnh, gọi Embedding API và lưu vào Vector DB gắn metadata `project_id`, đảm bảo lọc bắt buộc theo `project_id` khi truy vấn. | Pipeline Chunking/Embedding & Vector Store cô lập dữ liệu |
| **1.4.3** | Quản lý & index kho tri thức chuẩn Khoa (`F-10`) | Cho phép Admin upload và lập chỉ mục tài liệu Quy chế bảo vệ và Rubric chấm điểm chuẩn theo chuyên ngành làm nền tham chiếu chung. | Module Kho tri thức chuẩn (Rubric/Quy chế Knowledge Base) |
| **1.4.4** | Bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn (`F-11`) | Kết hợp tìm kiếm ngữ nghĩa + lọc metadata từ cả báo cáo sinh viên và Rubric Khoa, trả về đoạn ngữ cảnh kèm số trang/tên mục để chống ảo giác LLM. | Service RAG Retriever trả về Context + Citations |
| **1.5.1** | Phiên hỏi–đáp mô phỏng Streaming & follow-up (`F-12`, `F-13`, `NF-02`) | Xây dựng luồng phỏng vấn hội đồng AI thời gian thực qua SSE/WebSocket (`TTFT ≤ 2.5s`), hỗ trợ chọn độ khó (`F-12`) và tự sinh câu hỏi đào sâu dựa trên câu trả lời trước. | Giao diện & API Phiên mô phỏng bảo vệ thời gian thực |
| **1.5.2** | Module chấm điểm Rubric, lỗ hổng & Guardrails (`F-14`, `NF-04`) | Ép LLM xuất JSON chấm điểm từng tiêu chí Rubric, liệt kê lỗ hổng kiến thức, gợi ý câu trả lời chuẩn kèm trích dẫn trang; chặn *Prompt Injection* cơ bản và gắn nhãn tham khảo. | Engine đánh giá Rubric có Guardrails & JSON Schema validator |
| **1.5.3** | Lưu lịch sử phiên thi, xuất báo cáo & tiện ích GV (`F-15`, `F-16`, `F-17`) | Lưu toàn bộ transcript hỏi–đáp và kết quả đánh giá, hỗ trợ xuất PDF/Markdown (`F-15`); chia sẻ kết quả cho GVHD (`F-16`) và gợi ý câu hỏi phản biện (`F-17` nếu kịp). | Màn hình Lịch sử luyện tập & tính năng Export báo cáo |
| **1.5.4** | Quản lý Quota, Dashboard Admin, Retry & Feedback (`F-18`, `F-19`, `F-20`, `NF-05`) | Giới hạn lượt thi thử/token theo sinh viên (`F-18`), Dashboard theo dõi indexing & chi phí token (`F-19`), Retry/Timeout & Audit Log (`NF-05`), nút Thumbs Up/Down (`F-20`). | Module Quota, Admin Analytics Dashboard & Audit Logging |
| **1.6.1** | Unit Test & Integration Test luồng lõi và RAG (`TD-01`) | Viết bộ kiểm thử tự động cho RBAC, duyệt đề tài, versioning, lọc cô lập `project_id` trong Vector DB và API phiên mô phỏng. | Bộ test tự động & báo cáo kết quả Test Coverage |
| **1.6.2** | Gold Dataset & Đánh giá chất lượng AI Eval (`TD-02`) | Chuẩn bị 15–20 báo cáo mẫu kèm Rubric; đo lường độ bám sát tài liệu (*Faithfulness/Groundedness*), tỷ lệ ảo giác và độ lệch điểm AI so với giảng viên chấm mẫu để tinh chỉnh prompt. | Bộ Gold Dataset & Báo cáo đánh giá chất lượng AI/RAG |
| **1.6.3** | Kiểm thử tải & đo chi phí token (`TD-03`) | Giả lập 30–50 sinh viên truy cập và chạy mô phỏng đồng thời để kiểm tra hàng đợi indexing, kết nối DB và chi phí token thực tế. | Báo cáo Load Test & Bảng ước lượng chi phí vận hành |
| **1.6.4** | UAT, đóng gói Docker/CI, triển khai Pilot & HDSD (`TD-04`, `TD-05`, `TD-06`) | Chạy thử nghiệm Pilot với 10–15 SV và 3–5 GV, sửa lỗi UX/Prompt, hoàn thiện Docker Compose + CI, cấu hình backup DB, viết tài liệu HDSD, viết báo cáo tổng kết NCKH, chuẩn bị slide và kịch bản bảo vệ. | Bản chạy Pilot ổn định, Biên bản UAT, Bộ tài liệu HDSD, Báo cáo NCKH & Slide/Kịch bản bảo vệ |
