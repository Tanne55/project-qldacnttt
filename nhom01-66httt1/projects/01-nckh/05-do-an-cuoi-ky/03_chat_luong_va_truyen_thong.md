# 03. Quản lý chất lượng và truyền thông

**Nhóm:** `nhom01-66httt1` · **Học phần:** CSE392 · **Phụ trách:** Trịnh Quang Huy (`2451160792` · `huyhayhoi123` · UI/UX, Dev, QA)

**Phạm vi:** Hệ thống quản lý ĐATN tích hợp mô phỏng và đánh giá bảo vệ bằng LLM/RAG. [#27 – Chất lượng](https://github.com/Tanne55/project-qldacnttt/issues/27) và [#28 – Truyền thông](https://github.com/Tanne55/project-qldacnttt/issues/28) lần lượt cung cấp minh chứng cho `F05` và `F06` trong [checklist cuối kỳ](./05_danh_gia_dong_du_an_va_checklist.md). Hạn khóa hồ sơ học phần là **14/01/2027**, khác với mốc hoàn thành sản phẩm trong [kế hoạch dự án](./01_tong_hop_du_an_va_baseline.md).

## 1. Kế hoạch chất lượng (Chương 6)

### 1.1. Năm chỉ tiêu nghiệm thu sản phẩm

Nhóm dùng [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) để phân loại chất lượng. Các ngưỡng dưới đây do dự án quy định, không phải ngưỡng do ISO ấn định. Các mã `Q01–Q05` dùng để đối chiếu điều khoản nghiệm thu trong hồ sơ mời thầu. Căn cứ: [phạm vi DL-02 đến DL-05](../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md) và [WBS](../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md).

| Mã / đặc tính ISO | Chỉ tiêu và ngưỡng đạt | Phép đo, mẫu thử và bằng chứng cần lưu | Người kiểm tra / thời điểm |
| :--- | :--- | :--- | :--- |
| **Q01 · Hiệu năng** (`NF-01`, `1.4.1–1.4.2`) | Mỗi báo cáo được lập chỉ mục trong **< 60 giây**. | Dùng 15–20 báo cáo đã ẩn danh, gồm PDF và DOCX có lớp văn bản, 50–100 trang, ≤ 20 MB/tệp. Đo từ lúc hệ thống nhận việc vào hàng đợi đến `READY` và truy vấn được. Lưu thời điểm, mã việc và thời lượng lớn nhất; `FAILED` hoặc quá hạn là trượt. | Dũng đo, Huy đối chiếu ở Sprint 4 và khi đổi pipeline. |
| **Q02 · Hiệu năng** (`NF-02`, `1.5.1`) | Thời gian tới ký tự đầu tiên **≤ 2,5 giây** ở từng lượt. | Chạy 30 lượt hỏi, gồm câu mở đầu và câu tiếp nối. Đo từ khi bấm gửi đến khi giao diện hiện ký tự nội dung đầu tiên, không tính biểu tượng chờ. Lưu dấu thời gian phía trình duyệt, model, mạng và số lượt quá hạn; mất phản hồi là trượt. | Huy, Sprint 4 và sau mỗi lần đổi xử lý luồng. |
| **Q03 · Bảo mật** (`NF-03`, `1.3.1`, `1.4.4`) | **0 ca lộ dữ liệu chéo** giữa các đồ án. | Dùng hai đồ án thử A/B có nội dung phân biệt. Thử 10 lượt mỗi chiều bằng tài khoản chỉ có quyền trên một đồ án; kiểm tra cả đoạn truy xuất, câu trả lời và trích dẫn. Đối chứng bằng một truy vấn đúng quyền mỗi bên để loại trường hợp hệ thống luôn trả rỗng. Lưu ma trận quyền và kết quả đã ẩn danh. | Huy và Dũng, mỗi lần đổi RBAC/bộ lọc và trước UAT. |
| **Q04 · Tính đúng đắn chức năng** (`F-14`, `NF-04`, `1.5.2`) | **100%** lượt chấm đúng JSON Schema và hiển thị nhãn tham khảo. | Chấm một lượt cho từng báo cáo trong bộ 15–20 mẫu. Đếm lượt qua cả bộ kiểm tra schema và kiểm tra nhãn “Kết quả chỉ mang tính tham khảo luyện tập”, chia cho tổng lượt yêu cầu, kể cả lượt lỗi. Lưu phiên bản schema, mã mẫu và kết quả từng lượt. | Tân và Huy, Sprint 4–5 và mỗi lần đổi prompt/schema. |
| **Q05 · Độ tin cậy** (`TD-03`, `1.6.3`) | **0 lần hàng đợi ngừng hoạt động, 0 tác vụ bị mất** khi có 30–50 người dùng đồng thời. | Chạy hai đợt tải 30 và 50 người, mỗi đợt 10 phút. Lưu nhật ký worker và đối chiếu từng mã tác vụ đã nhận với trạng thái cuối sau khi xả hàng đợi. Tác vụ thiếu kết quả, bị treo hoặc báo lỗi không được tính là thành công. | Dũng chạy tải, Huy đối chiếu ở Sprint 5 và trước Pilot. |

**Quy tắc đo:** Ghi SHA, cấu hình máy, phiên bản mô hình, bộ dữ liệu và cỡ mẫu cho từng đợt. Không kết luận đạt khi thiếu mẫu hoặc thiếu log. `Q04` xác nhận cấu trúc và cách hiển thị, không chứng minh nội dung đúng. Với `1.6.2`, Tân đối chiếu nhận xét với trang/mục trong tài liệu gốc và Rubric của giảng viên; chuyển nhận xét thiếu căn cứ sang [#32](https://github.com/Tanne55/project-qldacnttt/issues/32).

### 1.2. Phòng ngừa lỗi (QA) và kiểm tra kết quả (QC)

- **QA – trước khi làm:** Người phụ trách ghi tiêu chí chấp nhận và mã WBS trong Issue. Huy thống nhất ca đạt, ca biên, ca lỗi và bộ dữ liệu ẩn danh với người phát triển. Ví dụ, đúng 60 giây trượt `Q01`, nhưng đúng 2,5 giây đạt `Q02`.
- **QC – khi bàn giao:** Người kiểm tra độc lập đối chiếu đầu ra với tiêu chí, ghi kết quả từng ca và gắn minh chứng vào Issue. Nếu trượt, ghi bước tái hiện, kết quả mong đợi/thực tế và người sửa; chuyển lại `In Progress`. Sau khi sửa, chạy lại ca lỗi và các ca liên quan trên SHA mới, giữ nguyên lịch sử lần trượt.

### 1.3. Definition of Done (DoD)

Theo [quy trình Board](../02-github-projects/01_cau_hinh_github_project.md), chỉ chuyển từ `In Review / Testing` sang `Done` khi **đủ cả năm điều kiện**. Với Issue tài liệu, kiểm tra nội dung, phép tính và liên kết thay cho kiểm thử chức năng không áp dụng.

1. **Đúng phạm vi:** Issue có người phụ trách, mốc giao, sản phẩm bàn giao và đủ tiêu chí chấp nhận; mọi thay đổi phạm vi đã được duyệt.
2. **Có phiên bản đối chiếu:** Đã push đúng nhánh `nhom01-66httt1`, liên kết SHA với Issue bằng `Refs #…` hoặc `Closes #…`; hồ sơ cuối kỳ dùng `[final]` và không chứa bí mật hay dữ liệu cá nhân của người thử.
3. **Đủ minh chứng:** 100% ca bắt buộc trong phạm vi Issue đạt, có nhật ký cho từng chỉ tiêu áp dụng. Mục không áp dụng phải ghi lý do; không thay kết quả đo bằng cấu hình dự kiến.
4. **Đã duyệt chéo:** Ít nhất một thành viên khác tác giả xác nhận kết quả; không còn lỗi chặn nghiệm thu, lỗi nghiêm trọng hoặc lỗi làm trượt tiêu chí. Có kết quả kiểm tra lại cho lỗi đã sửa.
5. **Đã xác nhận bàn giao:** Tân kiểm tra minh chứng, xác nhận trên Issue, cập nhật liên kết tài liệu và ngày hoàn tất, đóng Issue rồi chuyển thẻ sang `Done`.

### 1.4. Nhật ký QC – rà soát ngày 30/12/2026

**Phạm vi kiểm tra:** Đọc mã, cấu hình và lược đồ SQL tại [commit `7de5867`](https://github.com/Tanne55/project-qldacnttt/tree/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src). Các liên kết dưới đây trỏ đến phiên bản được rà soát. Đây là **review tĩnh**, không phải kết quả chạy Docker, đo SLA hay nghiệm thu hệ thống LLM/RAG.

| Mã | Đối tượng / tiêu chí kiểm tra | Kết quả quan sát | Đánh giá | Xử lý tiếp theo |
| :--- | :--- | :--- | :---: | :--- |
| QC-01 | [Docker Compose](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/docker-compose.yml#L3-L118) · đủ 6 dịch vụ | Có `postgres`, `redis`, `qdrant`, `backend`, `ai-service`, `frontend`. | **Pass** | Kiểm tra khởi động và kết nối khi triển khai Pilot. |
| QC-02 | [Cấu hình giới hạn](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/docker-compose.yml#L66-L92) · khớp Charter và phạm vi | Giá trị mặc định lần lượt là 20 MB/tệp, 3 phiên/ngày và 8.000 token/phiên. | **Pass** | Thử tệp vượt mức và phiên thứ tư khi tích hợp. |
| QC-03 | [Vai trò người dùng](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/database/init.sql#L9-L18) · chỉ nhận 3 vai trò | `users.role` bắt buộc có giá trị và giới hạn ở `STUDENT`, `LECTURER`, `ADMIN`. | **Pass** | Kiểm tra riêng quyền truy cập từng đồ án theo Q03. |
| QC-04 | [Phiên bản báo cáo](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/database/init.sql#L46-L58) · không trùng phiên bản cùng loại trong một đồ án | Có `UNIQUE (project_id, doc_type, version_number)`. | **Pass** | Thử nộp trùng và nộp cùng số phiên bản ở đồ án khác. |
| QC-05 | [Trạng thái lập chỉ mục](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/database/init.sql#L54-L55) · đủ 4 trạng thái NF-01 | Giá trị mặc định là `PENDING`; tập hợp cho phép gồm `PENDING`, `PROCESSING`, `READY`, `FAILED`. | **Pass** | Đo thời gian chuyển trạng thái theo Q01. |
| QC-06 | [Core Web](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/backend/src/index.js#L8-L14) và [AI Service](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/ai-service/app/main.py#L12-L20) · thống nhất trường phản hồi | Cả hai khai báo `GET /health` trả `service`, `status`, `timestamp`. | **Pass** | Khi chạy thật, kiểm tra mã HTTP và trạng thái phụ thuộc riêng. |
| QC-07 | [Đợt ĐATN](https://github.com/Tanne55/project-qldacnttt/blob/7de586738fd604aefe6d9c4c9ac111170f8cf4cd/nhom01-66httt1/src/database/init.sql#L21-L29) · quy tắc toàn vẹn đề xuất: ngày kết thúc không trước ngày bắt đầu | `start_date` và `end_date` đều `NOT NULL`, nhưng bảng `thesis_cycles` chưa có ràng buộc so sánh hai ngày. | **Fail** | Đề nghị Luân xem xét tại [#8](https://github.com/Tanne55/project-qldacnttt/issues/8); Huy kiểm tra lại sau khi sửa. |

**Kết quả: 6 Pass, 1 Fail.** QC-07 là phát hiện ở tầng CSDL, chưa kết luận về giao diện hay API. Đề xuất thêm `CHECK (end_date >= start_date)` sau khi xác nhận quy tắc nghiệp vụ. Khi kiểm tra lại, lấy ngày bắt đầu `10/01/2027`: phải từ chối ngày kết thúc `09/01`, chấp nhận `10/01` và `11/01` cùng năm. Ghi SHA sửa và kết quả mới trước khi đóng phát hiện.

---

## 2. Kế hoạch truyền thông (Chương 8)

### 2.1. Kênh giao tiếp nội bộ

Với bốn thành viên, mỗi cặp được tính một lần, không phân biệt chiều trao đổi:

$$K = \frac{n(n-1)}{2} = \frac{4(4-1)}{2} = 6.$$

| Cặp thành viên | Việc cần thống nhất | Nơi lưu kết quả |
| :--- | :--- | :--- |
| Tân – Dũng | Chi phí, EVM và nguy cơ trễ đường găng | #26, #33 |
| Tân – Huy | Kết quả QC, biên bản và điều kiện đóng việc | #27, #28, #30 |
| Tân – Luân | Giới hạn phạm vi, dữ liệu mẫu và hồ sơ thầu | #29, #34 |
| Dũng – Huy | Schema Rubric, độ trễ và ca kiểm thử RAG | #27, #32 |
| Dũng – Luân | Giá gói thầu phải khớp BAC | #26, #29 |
| Huy – Luân | Tiêu chí Q01–Q05 trong TOR và lỗi nghiệp vụ | #27, #29, #8 |

Sáu kênh là sáu **cặp người**, không phải sáu ứng dụng. Trao đổi nhanh có thể diễn ra trong nhóm chat; quyết định làm thay đổi phạm vi, người thực hiện hoặc thời hạn phải được ghi lại trên [GitHub Projects #5](https://github.com/users/Tanne55/projects/5).

### 2.2. Danh sách các bên liên quan (Stakeholder Register)

Quyền lực (**Power**) là khả năng quyết định trong phạm vi dự án; mức quan tâm (**Interest**) phản ánh nhu cầu theo dõi thường xuyên. Phân loại dưới đây kế thừa [danh sách bên liên quan của Task 01](../01-pham-vi-du-an/01_tong_quan_va_muc_tieu.md), không đo mức độ quan trọng của người dùng.

| Bên liên quan | Power | Interest | Nhu cầu và cách phối hợp |
| :--- | :---: | :---: | :--- |
| TS. Đỗ Oanh Cường – GV học phần | Cao | Cao | Báo cáo kết quả, xin ý kiến khi đổi mục tiêu; lưu phản hồi và SHA xử lý. |
| Nguyễn Duy Tân – PM | Cao | Cao | Duyệt phạm vi, phân công, quyết định ưu tiên và xác nhận bàn giao. |
| Phạm Anh Dũng – Dev chính | Cao | Cao | Chốt phương án kỹ thuật, chi phí API và xử lý rủi ro AI/RAG cùng PM. |
| Trịnh Quang Huy – UI/UX, QA | Thấp | Cao | Nhận tiêu chí trước khi thử; báo lỗi, lưu kết quả và đề nghị kiểm tra lại. |
| Nguyễn Thế Luân – Dev, BA | Thấp | Cao | Đối chiếu nghiệp vụ, TOR và nguồn dữ liệu; báo các điểm lệch phạm vi. |
| Giáo vụ Khoa / thư ký hội đồng | Cao | Thấp | Xin xác nhận theo mốc về quy chế, Rubric và dữ liệu được phép sử dụng. |
| GV hướng dẫn / phản biện ĐATN | Cao | Cao | Duyệt mẫu chuẩn và đối chiếu nhận xét AI trong UAT; AI không quyết định điểm chính thức. |
| Sinh viên dùng thử | Thấp | Cao | Nhận hướng dẫn, thông tin về xử lý dữ liệu và kênh phản hồi riêng. |
| Quản trị viên hệ thống | Cao | Thấp | Xác nhận quyền và điều kiện vận hành trước Pilot; nhận cảnh báo khi xảy ra sự cố. |

### 2.3. Ma trận truyền thông (Communication Matrix)

Đây là **kế hoạch** gửi và phản hồi thông tin. Mọi mốc giờ dùng giờ Việt Nam (UTC+7). Với nội dung nhạy cảm, chỉ lưu mã mẫu và kết luận đã ẩn danh trên kho công khai.

| Nội dung | Người gửi → người nhận | Kênh / bằng chứng | Thời điểm và yêu cầu phản hồi |
| :--- | :--- | :--- | :--- |
| Tiến độ, vướng mắc và mốc bàn giao | Người phụ trách → cả nhóm | Issue và Board: việc đã làm, việc tiếp theo, hạn dự kiến, SHA | Cuối ngày có thay đổi; nếu có nguy cơ trễ, báo Tân ngay trong ngày. |
| Họp tuần | Tân chủ trì, Huy ghi → cả nhóm | Họp trực tiếp hoặc trực tuyến; lưu biên bản ở mục 2.4 và dẫn từ #28 | Mỗi tuần một lần; gửi dự thảo trong 24 giờ, người nhận việc xác nhận trước buổi sau. |
| Bàn giao kiểm tra | Tác giả → người duyệt chéo → Tân | `In Review / Testing`, checklist và kết quả từng ca trên Issue | Khi có SHA mới; phản hồi trong 24 giờ, trượt thì trả lại tác giả. |
| Rủi ro cao | Dũng (#32, #33) hoặc Luân (#34) → Tân và người bị ảnh hưởng | Báo nhanh qua nhóm chat, cập nhật Issue `risk:high` và Roadmap | Ngay khi phát hiện; nếu sau 2 giờ làm việc chưa có người nhận, gọi trực tiếp PM để phân công dự phòng. |
| Thay đổi phạm vi / phản hồi học phần | Tân → GV học phần và nhóm | Phiếu `CR`, email hoặc buổi hướng dẫn; lưu quyết định và phiên bản cập nhật | Trước khi sửa baseline; thay đổi mục tiêu phải chờ GV chấp thuận. |
| Rubric, dữ liệu và vận hành | Luân, Dũng → giáo vụ, GV chuyên môn, quản trị viên | Email xác nhận quyền sử dụng; kho giới hạn truy cập cho dữ liệu gốc | Trước khi tạo bộ mẫu và trước Pilot; thiếu quyền thì không đưa mẫu vào thử nghiệm. |
| UAT và nghiệm thu | Huy, Tân → 10–15 SV và 3–5 GV | Hướng dẫn, phiếu phản hồi riêng và báo cáo tổng hợp ẩn danh | Sprint 6; tổng hợp trong 48 giờ sau UAT, phản hồi ca lỗi qua mã phiếu. |

Ví dụ: nếu kết quả Rubric sai cấu trúc, Huy ghi mã mẫu và phiên bản schema vào [#32](https://github.com/Tanne55/project-qldacnttt/issues/32). Dũng sửa và gửi SHA để kiểm tra lại `Q04`. Nếu ảnh hưởng nhánh `1.5.3` hoặc `1.6.2`, Tân cập nhật [#33](https://github.com/Tanne55/project-qldacnttt/issues/33) và Roadmap theo [quy trình kiểm soát thay đổi](../01-pham-vi-du-an/04_raci_va_kiem_soat_pham_vi.md).

### 2.4. Hồ sơ họp tuần – chờ xác nhận thực tế

Tính đến **30/12/2026**, chưa có ghi chép xác nhận hai cuộc họp kể từ 28/12 trong hồ sơ hiện có. Hai khung dưới đây dùng để ghi nhận buổi họp thực tế, **chưa tính là biên bản đã họp**. Giữ `F06` và [#28](https://github.com/Tanne55/project-qldacnttt/issues/28) mở đến khi có đủ hai biên bản.

#### BBH-01 · Tuần 28/12/2026–03/01/2027

- **Ngày, giờ bắt đầu/kết thúc, hình thức:** Chờ xác nhận.
- **Người dự, chủ trì, thư ký:** Chờ danh sách tham dự thực tế.
- **Tài liệu đối chiếu:** [Thiết lập cuối kỳ `bd6edab`](https://github.com/Tanne55/project-qldacnttt/commit/bd6edab) và [Charter `7de5867`](https://github.com/Tanne55/project-qldacnttt/commit/7de5867). Đây là minh chứng công việc ngày 30/12, không xác nhận ai dự họp.
- **Câu hỏi cần đối chiếu:** Có thay đổi nào so với phân công #26–#29? Luân nhận BAC và bộ chỉ tiêu nghiệm thu từ ai, vào thời điểm nào?
- **Ý kiến, quyết định, việc giao – người nhận – hạn – Issue:** Chờ ghi nhận từ buổi họp.
- **Nguồn ghi chép và xác nhận của người dự:** Chưa có.

#### BBH-02 · Tuần 04/01–10/01/2027

- **Ngày, giờ bắt đầu/kết thúc, hình thức:** Chờ xác nhận.
- **Người dự, chủ trì, thư ký:** Chờ danh sách tham dự thực tế.
- **Tài liệu đối chiếu:** Nhật ký QC mục 1.4, trạng thái các việc từ BBH-01, [#29 – hồ sơ thầu](https://github.com/Tanne55/project-qldacnttt/issues/29) và [#31 – slide](https://github.com/Tanne55/project-qldacnttt/issues/31).
- **Câu hỏi cần đối chiếu:** Việc nào từ tuần trước còn mở? Kết quả xử lý QC-07 ra sao? Các ngưỡng trong TOR đã khớp Q01–Q05 chưa?
- **Kết quả việc cũ, quyết định mới, người nhận – hạn – Issue:** Chờ ghi nhận từ buổi họp.
- **Nguồn ghi chép và xác nhận của người dự:** Chưa có.
