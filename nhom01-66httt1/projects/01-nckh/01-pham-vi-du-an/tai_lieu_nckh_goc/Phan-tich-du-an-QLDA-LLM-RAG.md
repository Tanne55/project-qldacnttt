# Phân Tích Dự Án: Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG

**Vai trò thực hiện:** Project Manager (PM)  
**Quy mô đội ngũ:** 04 thành viên (1 PM/BA kiêm QA, 1 Frontend Developer, 1 Backend Developer, 1 AI/RAG Engineer)  
**Thời gian thực hiện:** 03 tháng (12 tuần – chia làm 6 Sprint, mỗi Sprint 2 tuần)  
**Mục tiêu bàn giao:** Phiên bản **MVP (Minimum Viable Product)** hoàn chỉnh, vận hành thử nghiệm (Pilot) cho quy mô 1 Khoa/Bộ môn.

---

## 1. Mục tiêu & Đối tượng sử dụng của đề tài

### 1.1. Mục tiêu dự án

Dự án hướng tới việc giải quyết hai bài toán thực tế tại các trường đại học: **(1) Quy trình quản lý Đồ án tốt nghiệp (ĐATN) còn rời rạc** (dùng nhiều công cụ rời như Google Form, Drive, Excel, email) và **(2) Sinh viên thiếu môi trường luyện tập phản biện thực tế trước khi bảo vệ**, trong khi giảng viên tốn nhiều thời gian đọc lướt báo cáo dài để đặt câu hỏi kiểm tra.

Các mục tiêu cụ thể trong khung thời gian 3 tháng gồm:

1. **Số hóa và chuẩn hóa quy trình ĐATN cốt lõi:** Tập trung toàn bộ dữ liệu từ khâu đăng ký đề tài, duyệt đề cương, theo dõi tiến độ theo mốc (milestone), nộp báo cáo đến quản lý lịch và kết quả bảo vệ trên một nền tảng thống nhất.
2. **Xây dựng trợ lý mô phỏng bảo vệ bám sát tài liệu thực tế (RAG-grounded):** Ứng dụng kỹ thuật **RAG (Retrieval-Augmented Generation)** để lập chỉ mục báo cáo ĐATN, slide của từng sinh viên kết hợp với **Rubric/Quy chế chấm điểm** của Khoa. Từ đó, AI đóng vai Hội đồng phản biện đặt câu hỏi đúng trọng tâm nội dung sinh viên thực sự làm, hạn chế tối đa tình trạng LLM bịa đặt thông tin (*hallucination*).
3. **Cung cấp đánh giá tham khảo có cấu trúc:** Tự động phân tích câu trả lời của sinh viên theo các tiêu chí Rubric (độ chính xác kiến thức, lập luận, dẫn chứng, khả năng xử lý câu hỏi phản biện), chỉ ra lỗ hổng kiến thức và gợi ý điểm cần bổ sung trước buổi bảo vệ chính thức.
4. **Đảm bảo tính khả thi vận hành và kiểm soát chi phí:** Hoàn thành bản MVP ổn định trong 12 tuần với đội ngũ 4 người, kiểm soát được chi phí API LLM (thông qua giới hạn lượt/token) và đảm bảo ranh giới rõ ràng: *AI chỉ đóng vai trò hỗ trợ luyện tập và tham khảo, không thay thế quyết định chấm điểm của Hội đồng*.

### 1.2. Đối tượng sử dụng (Target Users)

| Nhóm đối tượng | Vai trò trong quy trình | Nhu cầu & Giá trị nhận được |
| :--- | :--- | :--- |
| **Sinh viên (Student)** | Người thực hiện ĐATN & tham gia bảo vệ | - Nộp đề cương, báo cáo, cập nhật nhật ký tiến độ tập trung.<br>- Luyện tập bảo vệ thử 24/7 với Hội đồng AI mô phỏng theo đúng báo cáo của mình.<br>- Nhận phản hồi chi tiết theo Rubric để tự cải thiện trước ngày bảo vệ thật. |
| **Giảng viên hướng dẫn / Phản biện (Lecturer)** | Người hướng dẫn chuyên môn & đánh giá sơ bộ | - Theo dõi tiến độ và duyệt tài liệu của sinh viên được phân công.<br>- Xem bản tóm tắt báo cáo, lịch sử luyện tập/điểm yếu của sinh viên (nếu sinh viên chia sẻ) để góp ý trúng đích và tiết kiệm thời gian đọc báo cáo. |
| **Giáo vụ Khoa / Thư ký Hội đồng (Department Admin)** | Người điều phối đợt ĐATN | - Tạo đợt đồ án, import danh sách SV/GV, phân công hướng dẫn & phản biện.<br>- Cấu hình tài liệu quy chế, biểu mẫu Rubric chuẩn làm nền tri thức cho hệ thống RAG.<br>- Sắp xếp lịch hội đồng và tổng hợp điểm bảo vệ chính thức. |
| **Quản trị viên hệ thống (System Admin)** *(có thể kiêm nhiệm bởi Admin Khoa trong MVP)* | Vận hành kỹ thuật | - Quản lý phân quyền (RBAC), theo dõi tình trạng hàng đợi xử lý tài liệu (indexing), giám sát hạn mức (quota) và chi phí gọi API LLM. |

---

## 2. Phạm vi dự án (Project Scope)

Với ràng buộc **4 nhân sự trong 3 tháng (~48 person-weeks)**, phạm vi dự án cần được khoanh vùng chặt chẽ để đảm bảo cả phần lõi quản lý ĐATN lẫn phần AI/RAG đều đạt độ hoàn thiện sử dụng được (production-ready cho pilot), tránh ôm đồm dẫn đến trễ hạn.

### 2.1. In-Scope (Trong phạm vi dự án)

1. **Quản lý quy trình ĐATN cốt lõi:**
   - Xác thực & phân quyền theo vai trò (Sinh viên, Giảng viên, Admin/Giáo vụ).
   - Quản lý đợt đồ án, import danh sách sinh viên/giảng viên từ file CSV/Excel.
   - Quy trình đăng ký đề tài, phân công GVHD, duyệt/từ chối đề tài kèm ghi chú.
   - Quản lý các mốc tiến độ (milestones), nộp báo cáo phiên bản (PDF/DOCX) và phản hồi của GVHD.
   - Quản lý lịch bảo vệ hội đồng (danh sách hội đồng, phòng/giờ) và nhập điểm tổng kết chính thức.
2. **Pipeline xử lý tài liệu & Hệ thống RAG:**
   - Upload báo cáo/slide (PDF, DOCX), trích xuất văn bản sạch, chia đoạn (*chunking*), tạo vector embedding và lưu vào Vector Database.
   - Cô lập dữ liệu tri thức theo từng đồ án (`project_id`) kết hợp kho tri thức chung (Quy chế & Rubric chấm điểm của Khoa).
   - Truy xuất ngữ cảnh đa nguồn kèm trích dẫn số trang/mục tài liệu để làm căn cứ cho LLM sinh câu hỏi và chấm điểm.
3. **Mô phỏng bảo vệ & Đánh giá bằng LLM (Text-based):**
   - Khởi tạo phiên bảo vệ thử: chọn chế độ/phong cách hội đồng (VD: Cơ bản – Chuyên sâu – Phản biện khắt khe) và số lượng câu hỏi.
   - Giao diện phỏng vấn tương tác thời gian thực dạng văn bản (streaming response): AI hỏi tuần tự, có câu hỏi đào sâu (*follow-up*) dựa trên câu trả lời trước đó của sinh viên và nội dung báo cáo.
   - Sinh báo cáo đánh giá cuối phiên: điểm tham khảo theo từng tiêu chí Rubric, nhận xét điểm mạnh/yếu, câu trả lời gợi ý và trích dẫn phần báo cáo cần ôn lại.
   - Lưu lịch sử các phiên luyện tập và hỗ trợ xuất báo cáo đánh giá (PDF/Markdown).
4. **Kiểm soát vận hành AI & Triển khai:**
   - Giới hạn số lượt mô phỏng/token cho mỗi sinh viên để kiểm soát chi phí API.
   - Guardrails cơ bản (chặn câu hỏi lạc đề, chống *prompt injection* đơn giản).
   - Dashboard thống kê cơ bản cho Admin (số lượng phiên mô phỏng, token tiêu thụ, trạng thái xử lý tài liệu).
   - Kiểm thử (hệ thống + chất lượng RAG/LLM) và triển khai đóng gói bằng Docker lên môi trường Pilot.

### 2.2. Out-of-Scope (Ngoài phạm vi dự án)

1. **Giao tiếp âm thanh/video thời gian thực & Avatar 3D:** Không xây dựng tính năng nói chuyện trực tiếp qua micro với độ trễ thấp (Real-time Voice-to-Voice), nhân vật 3D mô phỏng hội đồng hay phân tích biểu cảm khuôn mặt/cử chỉ qua webcam.
2. **Tự động chạy và chấm điểm mã nguồn (Code Execution Sandbox):** Không clone repository GitHub/GitLab để tự động build, chạy test case hoặc review sâu toàn bộ source code của sinh viên.
3. **Kiểm tra đạo văn toàn văn quy mô Internet:** Không xây dựng engine đối chiếu đạo văn với các nguồn tài liệu học thuật bên ngoài (như Turnitin/Copyscape).
4. **Tích hợp hai chiều với hệ thống ERP/LMS nội bộ của nhà trường:** Không tích hợp SSO/API trực tiếp với cổng thông tin đào tạo hiện hữu của trường trong MVP (chỉ dùng import/export file CSV/Excel).
5. **Huấn luyện hoặc Fine-tune mô hình LLM riêng:** Không tự train/fine-tune LLM trên hạ tầng GPU riêng; hệ thống sử dụng LLM qua API (hoặc model đã pre-trained) kết hợp Prompt Engineering và RAG.
6. **Ứng dụng di động Native (iOS/Android) & Multi-tenant SaaS:** Chỉ phát triển ứng dụng Web Responsive; không thiết kế kiến trúc đa trường đại học (multi-tenancy phức tạp) trong giai đoạn này.

---

## 3. Danh sách các hạng mục công việc / tính năng (Work Items)

Danh sách công việc được chia thành 3 nhóm lớn để làm cơ sở lập backlog và phân bổ cho 4 thành viên.

### 3.1. Hạng mục Chức năng (Functional Requirements)

#### Phân hệ A: Quản lý Đồ án tốt nghiệp cốt lõi
- **F-01:** Đăng ký, đăng nhập và phân quyền người dùng theo vai trò (`Student`, `Lecturer`, `Admin`).
- **F-02:** Quản lý đợt đồ án & Import danh sách sinh viên, giảng viên từ file CSV/Excel.
- **F-03:** Đăng ký đề tài, phân công GVHD và quy trình duyệt/yêu cầu chỉnh sửa đề tài.
- **F-04:** Quản lý mốc tiến độ (Milestones): sinh viên cập nhật báo cáo tiến độ tuần, GVHD xem và gửi nhận xét.
- **F-05:** Nộp tài liệu đồ án (đề cương, báo cáo PDF/DOCX, slide) có quản lý phiên bản (versioning).
- **F-06:** Quản lý lịch bảo vệ hội đồng (phân chia tiểu ban, gán giảng viên phản biện, ngày giờ/địa điểm) và nhập điểm chính thức của Hội đồng.
- **F-07:** Hệ thống thông báo (In-app notification và/hoặc Email) khi có duyệt đề tài, hạn nộp bài, phản hồi mới.

#### Phân hệ B: Xử lý Tài liệu & Nền tảng RAG
- **F-08:** Pipeline tiếp nhận và bóc tách tài liệu (Document Ingestion & Parsing cho PDF/DOCX, xử lý bảng biểu/tiêu đề cơ bản).
- **F-09:** Phân đoạn văn bản (*Chunking*), tạo Vector Embedding và lưu trữ vào Vector Database gắn metadata theo `project_id`, `doc_type`, `page_number`.
- **F-10:** Quản lý kho tri thức chuẩn của Khoa (Upload & Index tài liệu Quy chế bảo vệ, Rubric chấm điểm theo chuyên ngành).
- **F-11:** Bộ truy xuất ngữ cảnh (RAG Retriever) kết hợp tìm kiếm ngữ nghĩa + lọc metadata và trả về trích dẫn nguồn (citations).

#### Phân hệ C: Mô phỏng Bảo vệ & Đánh giá bằng LLM
- **F-12:** Cấu hình phiên mô phỏng bảo vệ (chọn phiên bản báo cáo đã index, mức độ khó/vai trò hội đồng: Tổng quan, Kỹ thuật chuyên sâu, Phản biện).
- **F-13:** Phiên hỏi – đáp mô phỏng thời gian thực dạng văn bản (Streaming Q&A): LLM sinh câu hỏi bám sát báo cáo + sinh câu hỏi nối tiếp (*follow-up*) dựa trên câu trả lời chưa rõ của sinh viên.
- **F-14:** Module Đánh giá & Chấm điểm tham khảo sau phiên thi: chấm điểm từng tiêu chí theo Rubric, liệt kê lỗ hổng kiến thức, gợi ý câu trả lời chuẩn và dẫn chiếu trang báo cáo cần xem lại.
- **F-15:** Lưu trữ lịch sử các phiên mô phỏng, cho phép sinh viên xem lại transcript hỏi – đáp và xuất báo cáo đánh giá ra file PDF/Markdown.
- **F-16:** Chia sẻ kết quả mô phỏng cho GVHD (sinh viên chủ động bật chia sẻ để GVHD xem trước điểm yếu cần hỗ trợ).
- **F-17:** Gợi ý bộ câu hỏi phản biện nhanh cho Giảng viên (AI hỗ trợ GVPB tạo danh sách câu hỏi dự kiến từ báo cáo của sinh viên).

#### Phân hệ D: Vận hành & Kiểm soát AI
- **F-18:** Cơ chế quản lý hạn mức (Quota/Rate Limit): giới hạn số lượt mô phỏng/ngày hoặc token/sinh viên để tránh đội chi phí API.
- **F-19:** Dashboard quản trị: theo dõi số phiên bảo vệ thử, trạng thái xử lý indexing tài liệu, thống kê chi phí/lượng token tiêu thụ.
- **F-20:** Thu thập phản hồi (Thumbs Up/Down + ghi chú) của SV và GV đối với câu hỏi/nhận xét do AI tạo ra.

---

### 3.2. Hạng mục Phi chức năng (Non-Functional Requirements)

- **NF-01 (Hiệu năng xử lý tài liệu):** Quá trình parse & index một báo cáo 50–100 trang phải chạy bất đồng bộ (background job/queue) để không treo UI, hoàn thành dưới 60 giây và có hiển thị trạng thái (`Pending` / `Processing` / `Ready` / `Failed`).
- **NF-02 (Độ trễ tương tác LLM):** Phản hồi câu hỏi/nhận xét của LLM sử dụng kỹ thuật Streaming (SSE/WebSocket), thời gian xuất hiện ký tự đầu tiên (TTFT) ≤ 2.5 giây.
- **NF-03 (Bảo mật & Cô lập dữ liệu):** Triển khai phân quyền RBAC chặt chẽ; truy vấn Vector DB bắt buộc lọc theo `project_id` hợp lệ để tuyệt đối không rò rỉ nội dung đồ án của sinh viên này sang phiên mô phỏng của sinh viên khác.
- **NF-04 (An toàn AI & Guardrails):** Có tầng kiểm tra đầu vào/đầu ra prompt để ngăn chặn *Prompt Injection* cơ bản, ép buộc cấu trúc JSON output khi chấm điểm Rubric, và gắn nhãn cảnh báo rõ *"Kết quả chỉ mang tính tham khảo luyện tập"*.
- **NF-05 (Độ tin cậy & Khả năng phục hồi):** Có cơ chế Retry/Timeout và thông báo lỗi thân thiện khi API LLM bên thứ ba bị gián đoạn hoặc vượt rate-limit; ghi log đầy đủ prompt, context truy xuất và response để audit.
- **NF-06 (Khả năng sử dụng - UX/UI):** Giao diện Web Responsive hoạt động mượt trên màn hình Desktop/Laptop và Tablet (trình duyệt Chrome/Edge/Firefox hiện đại).
- **NF-07 (Khả năng bảo trì & Tách biệt dịch vụ):** Tách biệt logic Core Web Backend và AI/RAG Service qua API rõ ràng; cấu hình provider/model LLM qua biến môi trường/adapter để dễ thay đổi nhà cung cấp model.

---

### 3.3. Hạng mục Kiểm thử & Triển khai (Testing & Deployment)

- **TD-01 (Unit Test & Integration Test):** Viết automated tests cho các luồng nghiệp vụ trọng yếu (RBAC, duyệt đề tài, nộp bài, cô lập `project_id` trong RAG retriever, API mô phỏng).
- **TD-02 (Đánh giá chất lượng AI/RAG - AI Eval):** Xây dựng tập dữ liệu kiểm thử mẫu (~15–20 báo cáo đồ án thật đã hoàn thành kèm bộ Rubric chuẩn); đo lường mức độ bám sát tài liệu (*Faithfulness/Groundedness*), tỷ lệ ảo giác và độ tương đồng của điểm AI so với điểm giảng viên chấm mẫu.
- **TD-03 (Kiểm thử tải & Chi phí - Load Testing):** Giả lập 30–50 sinh viên truy cập và chạy mô phỏng đồng thời (kịch bản cao điểm trước ngày bảo vệ 1 tuần) để kiểm tra hàng đợi indexing, DB connection và mức tiêu hao token.
- **TD-04 (Kiểm thử chấp nhận người dùng - UAT):** Tổ chức thử nghiệm khép kín (Pilot) với 10–15 sinh viên và 3–5 giảng viên trong 1 tuần cuối để thu thập lỗi UX và tinh chỉnh lại system prompt.
- **TD-05 (Đóng gói & CI/CD):** Đóng gói toàn bộ hệ thống (Frontend, Backend, AI Service, DB, Vector DB, Redis Queue) bằng Docker / Docker Compose; thiết lập pipeline CI tự động lint và chạy test khi push code.
- **TD-06 (Triển khai, Monitoring & Tài liệu bàn giao):** Triển khai lên server Staging/Production cho Khoa; cấu hình backup tự động DB, theo dõi log lỗi tập trung và hoàn thiện tài liệu hướng dẫn sử dụng cho SV, GV, Admin.

---

## 4. Bảng phân loại ưu tiên MoSCoW cho MVP

**Nguyên tắc phân loại cho MVP (3 tháng / 4 thành viên):**
- **Must have (M):** Thiếu tính năng này hệ thống không thể chạy được luồng giá trị cốt lõi (*Quản lý ĐATN cơ bản + Nạp báo cáo vào RAG + Mô phỏng hỏi đáp & Đánh giá theo Rubric*). Nhắm tới hoàn thiện trong ~70% thời gian xây dựng (Sprint 1–4).
- **Should have (S):** Rất quan trọng để nâng cao trải nghiệm thực tế và tính tin cậy khi đưa vào dùng thử, nhưng nếu thiếu tạm thời vẫn vận hành được (thực hiện ở Sprint 5–6).
- **Could have (C):** Điểm cộng giúp sản phẩm nổi bật hơn, chỉ làm nếu tiến độ nhóm dư thời gian và không ảnh hưởng tới ổn định của các mục Must/Should.
- **Won't have (W):** Loại khỏi bản phát hành MVP 3 tháng này (tương ứng các phần Out-of-Scope hoặc để cho Phase 2) nhằm bảo vệ tiến độ và ngân sách.

| Mã | Hạng mục công việc / Tính năng | Nhóm | MoSCoW | Giải thích ngắn gọn lý do chọn mức ưu tiên cho MVP |
| :--- | :--- | :--- | :---: | :--- |
| **F-01** | Đăng ký, đăng nhập & phân quyền (SV, GV, Admin) | Chức năng | **Must have** | Nền tảng bắt buộc để định danh người dùng và bảo vệ dữ liệu đồ án của từng vai trò. |
| **F-02** | Quản lý đợt ĐA & Import danh sách SV/GV từ CSV | Chức năng | **Must have** | Cách nhanh nhất để Admin khởi tạo dữ liệu thật cho pilot mà không cần tích hợp API trường. |
| **F-03** | Đăng ký đề tài, phân công GVHD & duyệt đề tài | Chức năng | **Must have** | Bước khởi đầu bắt buộc để gắn kết `Sinh viên - GVHD - Đề tài` làm gốc dữ liệu cho toàn hệ thống. |
| **F-04** | Quản lý mốc tiến độ & phản hồi của GVHD | Chức năng | **Should have** | Cần thiết cho quy trình quản lý ĐA đầy đủ, nhưng trong MVP có thể thu gọn hoặc bổ sung sau lõi nộp báo cáo & bảo vệ. |
| **F-05** | Nộp tài liệu báo cáo (PDF/DOCX) & quản lý phiên bản | Chức năng | **Must have** | Đầu vào trực tiếp không thể thiếu để pipeline RAG có dữ liệu sinh câu hỏi bảo vệ. |
| **F-06** | Quản lý lịch bảo vệ hội đồng & nhập điểm chính thức | Chức năng | **Should have** | Hoàn thiện vòng đời ĐATN cho Giáo vụ, nhưng giai đoạn pilot đầu tiên vẫn có thể dùng song song lịch Excel nếu thiếu thời gian. |
| **F-07** | Hệ thống thông báo (In-app / Email cơ bản) | Chức năng | **Could have** | Hữu ích để nhắc việc nhưng không làm tắc nghẽn luồng chính; người dùng có thể kiểm tra trạng thái trực tiếp trên dashboard trong MVP. |
| **F-08** | Pipeline bóc tách tài liệu (PDF/DOCX Parsing) | Chức năng | **Must have** | Điều kiện tiên quyết để chuyển đổi file báo cáo của sinh viên thành văn bản sạch cho hệ thống AI. |
| **F-09** | Chunking, Embedding & lưu Vector DB theo `project_id` | Chức năng | **Must have** | Lõi kỹ thuật của kiến trúc RAG giúp tìm đúng đoạn kiến thức trong báo cáo thay vì đưa cả file 100 trang vào prompt. |
| **F-10** | Quản lý kho tri thức chuẩn Khoa (Quy chế & Rubric) | Chức năng | **Must have** | Cần có Rubric chuẩn được index để LLM chấm điểm và hỏi bám sát tiêu chí đánh giá của Khoa. |
| **F-11** | Bộ truy xuất ngữ cảnh RAG có lọc metadata & trích dẫn | Chức năng | **Must have** | Đảm bảo câu hỏi và nhận xét của LLM có căn cứ từ báo cáo, giảm thiểu ảo giác AI — yếu tố sống còn của đề tài. |
| **F-12** | Cấu hình phiên mô phỏng bảo vệ (tài liệu, mức độ khó) | Chức năng | **Should have** | Trong MVP có thể mặc định 1 cấu hình chuẩn; cho phép chọn mức độ khó sẽ giúp nâng cao giá trị luyện tập ở Sprint cuối. |
| **F-13** | Phiên hỏi – đáp mô phỏng thời gian thực (Text + Follow-up) | Chức năng | **Must have** | Tính năng giá trị cốt lõi (USP) thể hiện rõ nhất mục tiêu "mô phỏng bảo vệ bằng LLM" của đề tài. |
| **F-14** | Đánh giá & chấm điểm tham khảo theo Rubric + chỉ ra lỗ hổng | Chức năng | **Must have** | Hoàn thành vế "đánh giá bảo vệ" trong tên đề tài; sinh viên cần biết mình sai/thiếu ở đâu để cải thiện. |
| **F-15** | Lưu lịch sử phiên mô phỏng & xuất báo cáo PDF/MD | Chức năng | **Should have** | Lưu lịch sử chat trên web là cần thiết ngay, còn tính năng export file PDF đẹp có thể làm ở mức cơ bản (Markdown/Print) hoặc Sprint 5. |
| **F-16** | Chia sẻ kết quả mô phỏng cho GVHD xem tham khảo | Chức năng | **Could have** | Giá trị cộng thêm tốt cho GVHD, nhưng không bắt buộc để sinh viên tự luyện tập trong MVP; dễ phát sinh lo ngại tâm lý từ SV nếu chưa thiết kế kỹ. |
| **F-17** | AI gợi ý bộ câu hỏi phản biện nhanh cho Giảng viên | Chức năng | **Could have** | Tính năng mở rộng hay dùng lại cùng RAG engine, nhưng ưu tiên thấp hơn luồng mô phỏng cho sinh viên trong 3 tháng đầu. |
| **F-18** | Quản lý hạn mức (Quota lượt thi thử/Token per SV) | Chức năng | **Must have** | Bắt buộc phải có ngay khi mở pilot để tránh việc sinh viên spam gọi API làm cạn ngân sách LLM của dự án. |
| **F-19** | Dashboard quản trị (status indexing, thống kê token/chi phí) | Chức năng | **Should have** | Giúp nhóm vận hành kiểm soát chi phí và debug khi file báo cáo lỗi index trong quá trình chạy thử. |
| **F-20** | Thu thập feedback (Like/Dislike) về câu hỏi & đánh giá AI | Chức năng | **Could have** | Rất hữu ích để cải tiến prompt cho Phase 2, nhưng trong MVP có thể thu thập trực tiếp qua biểu mẫu UAT cuối đợt. |
| **NF-01** | Xử lý bóc tách & index báo cáo bất đồng bộ (< 60s) | Phi chức năng | **Must have** | Việc parse/embed file PDF lớn mất nhiều giây; nếu chạy đồng bộ sẽ gây timeout HTTP và treo trải nghiệm người dùng. |
| **NF-02** | Streaming phản hồi LLM (TTFT ≤ 2.5s) | Phi chức năng | **Should have** | Giúp cảm giác phỏng vấn mượt mà như hội đồng thật; nếu khẩn cấp vẫn có thể dùng loading spinner tạm nhưng streaming rất nên có. |
| **NF-03** | Bảo mật RBAC & cô lập Vector DB theo `project_id` | Phi chức năng | **Must have** | Lỗi rò rỉ nội dung đồ án giữa các sinh viên hoặc truy cập trái phép là lỗi bảo mật nghiêm trọng không thể chấp nhận ở MVP. |
| **NF-04** | Prompt Guardrails, ép JSON output & nhãn miễn trừ trách nhiệm | Phi chức năng | **Must have** | Ngăn LLM trả lời sai format làm sập chức năng chấm điểm và tránh rủi ro sinh viên nhầm điểm AI là điểm thật. |
| **NF-05** | Retry/Timeout API LLM & Logging phục vụ audit | Phi chức năng | **Should have** | API LLM bên ngoài có thể bị rate-limit; cần retry và log để không làm đứt gãy buổi mô phỏng và dễ điều tra lỗi khi pilot. |
| **NF-06** | Giao diện Web Responsive (Desktop/Tablet) | Phi chức năng | **Should have** | Đa số sinh viên dùng laptop để làm và bảo vệ thử, nên ưu tiên Desktop trước và đảm bảo không vỡ layout trên Tablet. |
| **NF-07** | Tách biệt Core Web & AI Service, cấu hình model linh hoạt | Phi chức năng | **Should have** | Giúp Backend Dev và AI Engineer làm việc song song hiệu quả trong 3 tháng và dễ đổi model LLM nếu giá/chất lượng thay đổi. |
| **TD-01** | Unit Test & Integration Test cho luồng lõi & RAG | Kiểm thử/Triển khai | **Must have** | Đảm bảo không lỗi logic phân quyền, tính điểm và truy xuất đúng tài liệu khi nhóm 4 người code song song. |
| **TD-02** | Đánh giá chất lượng AI/RAG (Gold Dataset ~15–20 báo cáo) | Kiểm thử/Triển khai | **Must have** | Không kiểm chứng độ chính xác RAG và Rubric thì tính năng AI dễ bị "ảo giác", làm mất hoàn toàn uy tín của hệ thống với giảng viên. |
| **TD-03** | Kiểm thử tải (30–50 user đồng thời) & đo chi phí token | Kiểm thử/Triển khai | **Should have** | Quan trọng trước khi mở pilot cho cả lớp/khoa vào tuần cao điểm cận ngày bảo vệ để tránh sập queue hoặc vỡ hạn mức API. |
| **TD-04** | Kiểm thử chấp nhận UAT với SV & GV thật | Kiểm thử/Triển khai | **Must have** | Xác nhận thực tế rằng câu hỏi AI đặt ra có ý nghĩa chuyên môn và giao diện dễ dùng trước khi nghiệm thu đề tài 3 tháng. |
| **TD-05** | Đóng gói Docker Compose & CI pipeline cơ bản | Kiểm thử/Triển khai | **Must have** | Giúp đồng bộ môi trường giữa 4 thành viên (FE, BE, AI, QA) và triển khai nhanh lên server mà không gặp lỗi "chạy trên máy em". |
| **TD-06** | Triển khai server Pilot, Backup DB & Tài liệu hướng dẫn | Kiểm thử/Triển khai | **Must have** | Sản phẩm MVP chỉ có giá trị khi được deploy chạy thực tế, có backup an toàn dữ liệu đồ án và hướng dẫn sử dụng rõ ràng. |
| **W-01** | Mô phỏng bảo vệ bằng Giọng nói thời gian thực & Avatar 3D | Ngoài phạm vi | **Won't have** | Độ phức tạp kỹ thuật cao (WebRTC, STT/TTS độ trễ thấp), chi phí API đắt và dễ trượt tiến độ 3 tháng; ưu tiên chất lượng hỏi-đáp văn bản trước. |
| **W-02** | Tự động clone & chạy kiểm thử source code (Code Sandbox) | Ngoài phạm vi | **Won't have** | Đòi hỏi hạ tầng sandbox bảo mật phức tạp cho đa ngôn ngữ lập trình, vượt quá năng lực 4 người trong 3 tháng. |
| **W-03** | Kiểm tra đạo văn đối chiếu học liệu Internet bên ngoài | Ngoài phạm vi | **Won't have** | Cần kho dữ liệu học thuật khổng lồ và bản quyền ngoài trường; các trường thường đã dùng công cụ chuyên dụng như Turnitin. |
| **W-04** | Tích hợp SSO/API hai chiều với ERP/LMS của trường | Ngoài phạm vi | **Won't have** | Phụ thuộc thủ tục hành chính và đội ngũ IT nhà trường, rủi ro chậm tiến độ rất cao; thay bằng import CSV trong MVP. |
| **W-05** | Ứng dụng di động Native (iOS / Android) | Ngoài phạm vi | **Won't have** | Tốn thêm nhân lực Mobile Dev (team chỉ có 1 FE); nhu cầu bảo vệ thử & đọc báo cáo chủ yếu thực hiện trên máy tính. |
| **W-06** | Tự huấn luyện / Fine-tune mô hình LLM riêng | Ngoài phạm vi | **Won't have** | Tốn chi phí GPU lớn và thời gian thu thập/làm sạch dữ liệu huấn luyện; RAG + Prompt Engineering đã đủ giải quyết tốt bài toán trong MVP. |

---

## 5. Khuyến nghị điều phối thực thi cho Team 4 người trong 3 tháng (12 tuần)

Để đảm bảo tập **Must have** được giao đúng hạn và có vùng đệm xử lý rủi ro từ LLM/RAG, PM phân bổ lộ trình 6 Sprint (mỗi Sprint 2 tuần) như sau:

1. **Sprint 1 (Tuần 1–2) – Khởi tạo & Kiến trúc nền:** Chốt đặc tả yêu cầu & Rubric mẫu; thiết kế DB/Vector DB; dựng khung Docker, Auth/RBAC (`F-01`), Import CSV (`F-02`) và POC bóc tách PDF + RAG trên 3 báo cáo mẫu (`F-08`, `F-09`).
2. **Sprint 2 (Tuần 3–4) – Luồng Quản lý ĐATN & RAG Pipeline:** Hoàn thành đăng ký/duyệt đề tài (`F-03`), nộp phiên bản báo cáo (`F-05`), index kho Rubric (`F-10`), hàng đợi bất đồng bộ (`NF-01`) và cô lập dữ liệu `project_id` (`NF-03`).
3. **Sprint 3 (Tuần 5–6) – Lõi Mô phỏng Bảo vệ:** Tích hợp RAG Retriever (`F-11`), xây dựng phiên hỏi đáp mô phỏng + follow-up (`F-13`), Streaming (`NF-02`), Guardrails (`NF-04`) và Quota (`F-18`).
4. **Sprint 4 (Tuần 7–8) – Đánh giá Rubric & Hoàn thiện Must have:** Xây dựng module chấm điểm & chỉ ra lỗ hổng theo Rubric (`F-14`), hoàn thành Unit/Integration Test (`TD-01`) và chạy AI Eval trên bộ Gold Dataset (`TD-02`) để tinh chỉnh prompt.
5. **Sprint 5 (Tuần 9–10) – Các hạng mục Should have & Tối ưu:** Bổ sung quản lý tiến độ (`F-04`), lịch hội đồng (`F-06`), cấu hình độ khó phiên thi (`F-12`), lưu/xuất lịch sử (`F-15`), Dashboard Admin (`F-19`), Retry/Audit log (`NF-05`) và Load Test (`TD-03`).
6. **Sprint 6 (Tuần 11–12) – UAT, Sửa lỗi & Triển khai Pilot:** Chạy UAT với giảng viên và sinh viên (`TD-04`), sửa lỗi tồn đọng, đóng gói triển khai chính thức (`TD-05`, `TD-06`), bàn giao tài liệu và nghiệm thu. *(Các mục `Could have` như `F-07`, `F-16`, `F-17`, `F-20` chỉ được đưa vào Sprint 5–6 nếu toàn bộ `Must have` đã đạt chuẩn).*
