# 01. Thiết Lập Và Cấu Hình Không Gian Quản Trị Dự Án Trên GitHub Projects

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài NCKH:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Giảng viên hướng dẫn:** TS. Đỗ Oanh Cường
- **Người phụ trách thiết lập & điều phối:** Nguyễn Duy Tân (`2451160825` — Nhóm trưởng / PM / BA / QA)
- **Thành viên cộng tác (Collaborators):**
  - `Tanne55` — Nguyễn Duy Tân (`2451160825`)
  - `AnhDungz6` — Phạm Anh Dũng (`2451160762`)
  - `huyhayhoi123` — Trịnh Quang Huy (`2451160792`)
  - `nguyentheluan608` — Nguyễn Thế Luân (`2451160809`)

---

## 1. Thông Tin Truy Cập Công Khai (Public Links)

| Hạng mục quản trị | Đường dẫn truy cập trực tiếp (Public) | Trạng thái cấu hình |
| :--- | :--- | :---: |
| **GitHub Project Board (Projects v2)** | [`https://github.com/users/Tanne55/projects/5`](https://github.com/users/Tanne55/projects/5) | **Public** (Công khai kiểm duyệt) |
| **Kho lưu trữ Fork của nhóm** | [`https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1`](https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1) | Nhánh riêng `nhom01-66httt1` |
| **Danh sách 23 GitHub Issues** | [`https://github.com/Tanne55/project-qldacnttt/issues?q=is%3Aissue`](https://github.com/Tanne55/project-qldacnttt/issues?q=is%3Aissue) | Đã bật tab **Issues** & gắn Labels |
| **Danh sách 06 Sprint Milestones** | [`https://github.com/Tanne55/project-qldacnttt/milestones`](https://github.com/Tanne55/project-qldacnttt/milestones) | `Sprint 1` → `Sprint 6` (`12 tuần`) |
| **Pull Request nộp bài về kho gốc** | [`https://github.com/oanhcuongdo/project-qldacnttt/pull/2`](https://github.com/oanhcuongdo/project-qldacnttt/pull/2) | Đúng chuẩn `[Nộp bài] nhom01-66httt1 - ...` |

---

## 2. Thiết Lập Luồng Trạng Thái Công Việc (Workflow Status Columns)

Bảng Kanban trên GitHub Projects được chuẩn hóa theo quy trình Agile/Scrum gồm **05 cột trạng thái** phản ánh trọn vẹn vòng đời một gói công việc từ lúc lập kế hoạch đến khi nghiệm thu:

| Thứ tự | Cột trạng thái (`Status`) | Quy tắc chuyển trạng thái (Entry / Exit Criteria) |
| :-: | :--- | :--- |
| `1` | **`Backlog`** | Các gói công việc thuộc các Sprint tiếp theo (`Sprint 2`–`Sprint 6`) hoặc các hạng mục `Should/Could have` chưa đưa vào Sprint hiện tại. |
| `2` | **`Todo`** | Các gói công việc đã chốt phạm vi, `Assignees`, `Estimate` và `Acceptance Criteria` để triển khai ngay trong Sprint hiện tại. |
| `3` | **`In Progress`** | Thành viên phụ trách chính (`R`) đang trực tiếp soạn thảo tài liệu, viết mã nguồn hoặc cấu hình hạ tầng trên nhánh nhóm. |
| `4` | **`In Review / Testing`** | Đã hoàn tất sản phẩm bàn giao sơ bộ; đang được thành viên khác review chéo hoặc QA chạy kiểm thử theo danh sách `- [ ]` *Acceptance Criteria*. |
| `5` | **`Done`** | Đã vượt qua 100% tiêu chí nghiệm thu, được Nhóm trưởng (`A`) xác nhận, đã commit/push hợp lệ lên nhánh `nhom01-66httt1` và đóng Issue. |

---

## 3. Cấu Hình Nhãn Phân Loại (Labels), Cột Mốc (Milestones) & Trường Tuỳ Chỉnh (Custom Fields)

### 3.1. Hệ thống 10 nhãn phân loại (`Labels`) trên kho Fork
Nhóm thiết lập hai lớp nhãn tách biệt giữa **mức độ ưu tiên MoSCoW** (khớp `02_tuyen_bo_pham_vi.md`) và **mảng chuyên môn kỹ thuật**:

| Nhóm nhãn | Tên Label trên GitHub | Mã màu | Ý nghĩa & Phạm vi gắn nhãn |
| :--- | :--- | :---: | :--- |
| **Ưu tiên (MoSCoW)** | `priority: must-have` | `#B60205` | Hạng mục cốt lõi bắt buộc hoàn thành cho bản MVP Pilot (`F-01..F-03`, `F-05`, `F-08..F-11`, `F-13..F-14`, `F-18`). |
| **Ưu tiên (MoSCoW)** | `priority: should-have` | `#D93F0B` | Hạng mục quan trọng nâng cao giá trị sử dụng (`F-04`, `F-06`, `F-12`, `F-15`, `F-19`, `TD-03`). |
| **Ưu tiên (MoSCoW)** | `priority: could-have` | `#0E8A16` | Hạng mục tiện ích mở rộng chỉ thực hiện khi luồng `Must have` đã ổn định (`F-07`, `F-16`, `F-17`, `F-20`). |
| **Mảng chuyên môn** | `docs` | `#793CD0` | Hồ sơ quản lý dự án, SRS, chuẩn hóa Rubric, tài liệu HDSD và báo cáo tổng kết NCKH. |
| **Mảng chuyên môn** | `design-ui` | `#1D76DB` | Thiết kế Wireframe, Mockup và luồng người dùng cho 3 vai trò (`Student`, `Lecturer`, `Admin`). |
| **Mảng chuyên môn** | `backend` | `#FBCA04` | Core Web API (`Node.js / Express`), xác thực RBAC, PostgreSQL và quản lý quy trình ĐATN. |
| **Mảng chuyên môn** | `frontend` | `#20C2D3` | Giao diện Web Responsive (`Vite`), tích hợp REST API và phòng thi SSE Streaming Client. |
| **Mảng chuyên môn** | `ai-rag` | `#B60205` | Dịch vụ `Python / FastAPI`, bóc tách PDF/DOCX, Qdrant Vector DB, RAG Retriever, LLM Rubric & Guardrails. |
| **Mảng chuyên môn** | `qa-test` | `#D93F0B` | Unit/Integration Test, bộ dữ liệu chuẩn Gold Dataset (`AI Eval`), Load Test `30–50` user và UAT. |
| **Mảng chuyên môn** | `devops` | `#006B75` | Git workflow, cấu hình Docker Compose 6 dịch vụ, Redis Queue, GitHub Actions CI và triển khai Pilot. |

### 3.2. Hệ thống 06 Cột mốc tiến độ (`Milestones` — 12 tuần / 6 Sprint)

| Milestone | Khung thời gian (`Start` → `Due Date`) | Trọng tâm bàn giao của giai đoạn | Số Issues |
| :--- | :---: | :--- | :-: |
| **`Sprint 1 (Tuần 1–2)`** | `07/12/2026` → `20/12/2026` | Hồ sơ phạm vi/WBS/RACI, Docker 6 services, SRS/Rubric, Kiến trúc ERD/Qdrant, Wireframe UI/UX. | `5` |
| **`Sprint 2 (Tuần 3–4)`** | `21/12/2026` → `03/01/2027` | Auth RBAC, Đợt ĐATN & Import CSV, Đăng ký/Duyệt đề tài, Parser PDF/DOCX + Redis Queue, Index Rubric Khoa. | `5` |
| **`Sprint 3 (Tuần 5–6)`** | `04/01/2027` → `17/01/2027` | Hoàn tất Versioning tài liệu, Chunking & Qdrant cô lập `project_id`, RAG Retriever + Citations, Phiên hỏi–đáp Streaming. | `4` |
| **`Sprint 4 (Tuần 7–8)`** | `18/01/2027` → `31/01/2027` | Chấm điểm Rubric JSON & Prompt Guardrails, Unit/Integration Test luồng lõi & RAG. | `2` |
| **`Sprint 5 (Tuần 9–10)`** | `01/02/2027` → `14/02/2027` | Hoàn tất Gold Dataset AI Eval, Tiến độ tuần & Hội đồng, Lịch sử/Export báo cáo, Quota/Admin Dashboard & Load Test. | `5` |
| **`Sprint 6 (Tuần 11–12)`** | `15/02/2027` → `28/02/2027` | UAT Pilot (`10–15` SV, `3–5` GV), đóng gói Docker/CI, tài liệu HDSD, báo cáo NCKH & đóng gói giám sát 6 Sprint. | `2` |

### 3.3. Các trường dữ liệu quản trị (`Project Fields`)
Trên bảng GitHub Projects `#5` và chi tiết từng Issue, nhóm quản lý đầy đủ các trường:
- **`Title` & `WBS`:** Mã gói công việc Cấp 3 (`WBS 1.1.1` → `WBS 1.6.4`) gắn trực tiếp trong tiêu đề và bảng thông số từng Issue để truy vết 1–1 về Từ điển WBS.
- **`Assignees` *(Users)*:** Danh sách thành viên chịu trách nhiệm thực hiện (`R`) và phê duyệt/hỗ trợ sau cân bằng tải.
- **`Milestone` & `Sprint` *(Single select)*:** Gắn cố định từng Issue vào 1 trong 6 Sprint của lộ trình 12 tuần (`Sprint 1`–`Sprint 6`, `Xuyên suốt`).
- **`Module` *(Single select)* & `Labels`:** Phân loại theo mảng (`PM & Docs`, `UI/UX`, `Core Web`, `AI/RAG`, `QA & Pilot`) và mức ưu tiên MoSCoW (`priority: must-have`, `should-have`, `could-have`).
- **`Start Date`, `Target Date` & `Estimate` *(giờ công `person-hours`)*:** Khung ngày thực hiện và giá trị nỗ lực kỳ vọng `E` tính bằng PERT 3 điểm (tổng cộng `431.0 giờ`) được đồng bộ trong phần thông số chuẩn hóa của 23 Issues sau Nhiệm vụ 03.

---

## 4. Minh Họa Trực Quan Các Chế Độ Hiển Thị (Project Views & Issue Mẫu)

### 4.1. Chế độ Bảng Kanban theo trạng thái (`Board View`)
Hiển thị trực quan luồng công việc qua các cột trạng thái (`Backlog`, `Todo`, `In Progress`, `In Review / Testing`, `Done`), kèm nhãn ưu tiên và avatar thành viên phụ trách:

![Chế độ hiển thị Board View trên GitHub Projects](./images/board_view.png)

### 4.2. Chế độ Bảng tổng hợp (`Issues creator` — `Table View`)
Hiển thị dạng lưới dữ liệu tập trung giúp Nhóm trưởng kiểm soát toàn bộ 23 Issues theo tiêu đề WBS, `Assignees`, `Status` và `Sprint`:

![Chế độ hiển thị Table View trên GitHub Projects](./images/table_view.png)

### 4.3. Chế độ Lộ trình cột mốc (`Milestones Roadmap`)
Theo dõi tiến độ 12 tuần (`07/12/2026` → `28/02/2027`) qua 06 Milestones tương ứng 06 Sprint với hạn chót (`Due Date`) rõ ràng:

![Chế độ hiển thị Milestones Roadmap trên GitHub](./images/milestones_view.png)

### 4.4. Mẫu chi tiết một GitHub Issue chuẩn hóa (kèm Checklist Acceptance Criteria & PERT)
Mỗi Issue trên GitHub đều được đặc tả đầy đủ 3 phần: **(1) Mô tả gói công việc & Deliverable**, **(2) Checklist `- [ ]` Tiêu chí nghiệm thu (*Acceptance Criteria*) có thể tích chọn trực tiếp**, và **(3) Bảng thông số kế hoạch & ước lượng PERT đồng bộ**:

![Mẫu chi tiết GitHub Issue kèm Checklist Acceptance Criteria](./images/issue_sample.png)
