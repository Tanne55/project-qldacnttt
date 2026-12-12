# 02. Bảng Ánh Xạ Cây WBS Cấp 3 Sang GitHub Issues & Tiêu Chí Nghiệm Thu

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách tổng hợp ánh xạ:** Trịnh Quang Huy (`2451160792`), Nguyễn Thế Luân (`2451160809`)
- **Tài liệu gốc đối chiếu:**
  - [`../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md`](../01-pham-vi-du-an/02_tuyen_bo_pham_vi.md) (Danh mục sản phẩm bàn giao `DL-01..DL-06`, yêu cầu `F-01..F-20`, `NF-01..NF-07`, `TD-01..TD-06`)
  - [`../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md`](../01-pham-vi-du-an/03_wbs_phan_ra_cong_viec.md) (Cây WBS 3 cấp & Từ điển WBS 23 gói công việc)
  - [`../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md`](../03-uoc-luong-nguon-luc/02_bang_uoc_luong_pert_wbs.md) (Ước lượng `Estimate` PERT 3 điểm đồng bộ)

---

## 1. Quy Tắc Ánh Xạ WBS ↔ GitHub Issues & Milestones

1. **Ánh xạ 1–1 ở cấp độ Gói công việc (Work Package — WBS Cấp 3):**
   - Toàn bộ **23/23 gói công việc WBS Cấp 3** (`1.1.1` → `1.6.4`) thuộc phạm vi *In-Scope* của đề tài được chuyển đổi tương ứng 1–1 thành **23 GitHub Issues (`#1` → `#23`)** trên kho `Tanne55/project-qldacnttt`.
   - Tuyệt đối không tạo Issue cho các hạng mục thuộc danh sách *Out-of-Scope* (`W-01`..`W-06`) nhằm ngăn chặn trượt phạm vi (*Scope Creep*).
2. **Ánh xạ Giai đoạn phát triển sang Milestones:**
   - Lộ trình 12 tuần được chia thành **06 Sprint Milestones** (`Sprint 1` đến `Sprint 6`, mỗi Sprint kéo dài 2 tuần từ `07/12/2026` đến `28/02/2027`).
   - Gói giám sát xuyên suốt `1.1.3` (`#3`) kéo dài từ Tuần 1 đến Tuần 12 và được chốt nghiệm thu tổng kết tại `Sprint 6`.
3. **Chuẩn hóa cấu trúc mô tả & Checklist nghiệm thu trên mọi Issue:**
   - Mỗi Issue bắt buộc có danh sách hộp kiểm `- [ ] ...` (*GitHub Tasklist*) ghi rõ **3–4 tiêu chí nghiệm thu định lượng (*Acceptance Criteria*)** để người thực hiện tự rà soát và Nhóm trưởng (`A`) tích duyệt trước khi chuyển sang cột `Done`.

---

## 2. Bảng Ánh Xạ Tổng Thể 23 Gói WBS Cấp 3 Sang GitHub Issues (`#1`–`#23`)

| Mã WBS | Issue # | Tiêu đề GitHub Issue | Mã YC (`F/NF/TD`) | Nhãn (`Labels`) | Milestone (`Sprint`) | `Start Date` → `Target Date` | `Estimate` (`E`) | Trạng thái |
| :---: | :---: | :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **1.1.1** | [`#1`](https://github.com/Tanne55/project-qldacnttt/issues/1) | `WBS 1.1.1: Xác định phạm vi, mục tiêu SMART, WBS & RACI` | `DL-01` | `priority: must-have`, `docs` | `Sprint 1` | `2026-12-07` → `2026-12-20` | `16.0h` | `Done` |
| **1.1.2** | [`#2`](https://github.com/Tanne55/project-qldacnttt/issues/2) | `WBS 1.1.2: Thiết lập môi trường dev, Git workflow & Docker nền` | `NF-07` | `priority: must-have`, `devops`, `docs` | `Sprint 1` | `2026-12-07` → `2026-12-20` | `12.0h` | `Done` |
| **1.1.3** | [`#3`](https://github.com/Tanne55/project-qldacnttt/issues/3) | `WBS 1.1.3: Giám sát tiến độ Sprint, quản lý rủi ro & CR` | `DL-01` | `priority: must-have`, `docs` | `Sprint 6` *(S1–6)* | `2026-12-07` → `2027-02-28` | `24.0h` | `In Progress` |
| **1.2.1** | [`#4`](https://github.com/Tanne55/project-qldacnttt/issues/4) | `WBS 1.2.1: Đặc tả SRS & chuẩn hóa Rubric/Quy chế mẫu` | `DL-01` | `priority: must-have`, `docs` | `Sprint 1` | `2026-12-07` → `2026-12-20` | `19.0h` | `Todo` |
| **1.2.2** | [`#5`](https://github.com/Tanne55/project-qldacnttt/issues/5) | `WBS 1.2.2: Thiết kế kiến trúc tổng thể, ERD & Schema Vector DB` | `NF-03`, `NF-07` | `priority: must-have`, `backend`, `ai-rag`, `docs` | `Sprint 1` | `2026-12-07` → `2026-12-20` | `17.0h` | `Todo` |
| **1.2.3** | [`#6`](https://github.com/Tanne55/project-qldacnttt/issues/6) | `WBS 1.2.3: Thiết kế giao diện UI/UX (Wireframe 3 vai trò)` | `NF-06` | `priority: must-have`, `design-ui`, `frontend` | `Sprint 1` | `2026-12-07` → `2026-12-20` | `19.0h` | `Todo` |
| **1.3.1** | [`#7`](https://github.com/Tanne55/project-qldacnttt/issues/7) | `WBS 1.3.1: Xây dựng xác thực & phân quyền RBAC` | `F-01`, `NF-03` | `priority: must-have`, `backend`, `frontend` | `Sprint 2` | `2026-12-14` → `2026-12-27` | `16.0h` | `Todo` |
| **1.3.2** | [`#8`](https://github.com/Tanne55/project-qldacnttt/issues/8) | `WBS 1.3.2: Quản lý đợt ĐATN & Import danh sách CSV/Excel` | `F-02` | `priority: must-have`, `backend`, `frontend` | `Sprint 2` | `2026-12-14` → `2027-01-03` | `15.0h` | `Todo` |
| **1.3.3** | [`#9`](https://github.com/Tanne55/project-qldacnttt/issues/9) | `WBS 1.3.3: Đăng ký đề tài, phân công GVHD & duyệt đề tài` | `F-03` | `priority: must-have`, `backend`, `frontend` | `Sprint 2` | `2026-12-21` → `2027-01-03` | `17.0h` | `Backlog` |
| **1.3.4** | [`#10`](https://github.com/Tanne55/project-qldacnttt/issues/10) | `WBS 1.3.4: Nộp tài liệu báo cáo & quản lý phiên bản` | `F-05` | `priority: must-have`, `backend`, `frontend` | `Sprint 3` *(S2–3)* | `2026-12-21` → `2027-01-10` | `15.0h` | `Backlog` |
| **1.3.5** | [`#11`](https://github.com/Tanne55/project-qldacnttt/issues/11) | `WBS 1.3.5: Quản lý tiến độ, lịch hội đồng & thông báo` | `F-04`, `F-06`, `F-07` | `priority: should-have`, `backend`, `frontend` | `Sprint 5` | `2027-02-01` → `2027-02-14` | `19.0h` | `Backlog` |
| **1.4.1** | [`#12`](https://github.com/Tanne55/project-qldacnttt/issues/12) | `WBS 1.4.1: Pipeline bóc tách PDF/DOCX & hàng đợi Redis Queue` | `F-08`, `NF-01` | `priority: must-have`, `ai-rag`, `backend` | `Sprint 2` | `2026-12-21` → `2027-01-03` | `21.0h` | `Backlog` |
| **1.4.2** | [`#13`](https://github.com/Tanne55/project-qldacnttt/issues/13) | `WBS 1.4.2: Bộ Chunking, Embedding & Vector DB cô lập project_id` | `F-09`, `NF-03` | `priority: must-have`, `ai-rag` | `Sprint 3` *(S2–3)* | `2026-12-28` → `2027-01-17` | `19.0h` | `Backlog` |
| **1.4.3** | [`#14`](https://github.com/Tanne55/project-qldacnttt/issues/14) | `WBS 1.4.3: Quản lý & index kho tri thức chuẩn Khoa (Rubric)` | `F-10` | `priority: must-have`, `ai-rag`, `backend` | `Sprint 2` | `2026-12-21` → `2027-01-03` | `15.0h` | `Backlog` |
| **1.4.4** | [`#15`](https://github.com/Tanne55/project-qldacnttt/issues/15) | `WBS 1.4.4: Bộ truy xuất ngữ cảnh RAG Retriever kèm trích dẫn` | `F-11` | `priority: must-have`, `ai-rag` | `Sprint 3` | `2027-01-04` → `2027-01-17` | `19.0h` | `Backlog` |
| **1.5.1** | [`#16`](https://github.com/Tanne55/project-qldacnttt/issues/16) | `WBS 1.5.1: Phiên hỏi–đáp mô phỏng Streaming & follow-up` | `F-12`, `F-13`, `NF-02` | `priority: must-have`, `priority: should-have`, `ai-rag`, `frontend` | `Sprint 3` | `2027-01-04` → `2027-01-17` | `25.0h` | `Backlog` |
| **1.5.2** | [`#17`](https://github.com/Tanne55/project-qldacnttt/issues/17) | `WBS 1.5.2: Module chấm điểm Rubric, lỗ hổng & Guardrails` | `F-14`, `NF-04` | `priority: must-have`, `ai-rag` | `Sprint 4` | `2027-01-18` → `2027-01-31` | `23.0h` | `Backlog` |
| **1.5.3** | [`#18`](https://github.com/Tanne55/project-qldacnttt/issues/18) | `WBS 1.5.3: Lưu lịch sử phiên thi, xuất PDF/MD & chia sẻ GV` | `F-15`, `F-16`, `F-17` | `priority: should-have`, `priority: could-have`, `backend`, `frontend` | `Sprint 5` | `2027-02-01` → `2027-02-14` | `15.0h` | `Backlog` |
| **1.5.4** | [`#19`](https://github.com/Tanne55/project-qldacnttt/issues/19) | `WBS 1.5.4: Quản lý Quota/Token, Dashboard Admin & Retry/Log` | `F-18`–`F-20`, `NF-05` | `priority: must-have`, `priority: should-have`, `backend`, `frontend`, `ai-rag` | `Sprint 5` | `2027-02-01` → `2027-02-14` | `17.0h` | `Backlog` |
| **1.6.1** | [`#20`](https://github.com/Tanne55/project-qldacnttt/issues/20) | `WBS 1.6.1: Unit Test & Integration Test luồng lõi và RAG` | `TD-01` | `priority: must-have`, `qa-test`, `backend`, `ai-rag` | `Sprint 4` | `2027-01-18` → `2027-01-31` | `19.0h` | `Backlog` |
| **1.6.2** | [`#21`](https://github.com/Tanne55/project-qldacnttt/issues/21) | `WBS 1.6.2: Xây dựng Gold Dataset (15–20 báo cáo) & AI Eval` | `TD-02` | `priority: must-have`, `qa-test`, `ai-rag`, `docs` | `Sprint 5` *(S4–5)* | `2027-01-18` → `2027-02-07` | `25.0h` | `Backlog` |
| **1.6.3** | [`#22`](https://github.com/Tanne55/project-qldacnttt/issues/22) | `WBS 1.6.3: Kiểm thử tải (30–50 user) & đo chi phí token` | `TD-03` | `priority: should-have`, `qa-test`, `devops` | `Sprint 5` | `2027-02-01` → `2027-02-14` | `15.0h` | `Backlog` |
| **1.6.4** | [`#23`](https://github.com/Tanne55/project-qldacnttt/issues/23) | `WBS 1.6.4: UAT (Pilot), đóng gói Docker/CI & tài liệu HDSD` | `TD-04`–`TD-06` | `priority: must-have`, `devops`, `qa-test`, `docs` | `Sprint 6` | `2027-02-15` → `2027-02-28` | `29.0h` | `Backlog` |
| **TỔNG** | **23 Issues** | **Bao phủ 100% cây WBS Cấp 3 (In-Scope)** | **Đủ `DL-01..06`** | **10 Labels chuẩn** | **06 Milestones** | **`12 tuần`** | **`431.0h`** | — |

---

## 3. Tổng Hợp Khung Tiêu Chí Nghiệm Thu (Acceptance Criteria Checklist) Đã Gắn Trên 23 Issues

Toàn bộ 23 Issues trên GitHub đều đã được cập nhật danh sách hộp kiểm `- [ ] ...` (*Acceptance Criteria*). Dưới đây là trích lược tiêu chí nghiệm thu cốt lõi theo từng nhóm phân hệ WBS Cấp 2:

| Nhóm WBS Cấp 2 | Issues | Trọng tâm Checklist `- [ ]` Acceptance Criteria trên GitHub Issues |
| :--- | :---: | :--- |
| **1.1 Khởi tạo & Quản lý dự án** | `#1`–`#3` | `- [x]` Đủ 4 tệp phạm vi Task 01; `- [x]` `docker-compose.yml` chạy đủ 6 container kèm `/health` (`f25e9a6`); `- [x]` Bảng GitHub Projects Public 23 Issues; `- [ ]` Biên bản giám sát đủ 6 Sprint & kiểm soát phiếu `CR-XXX`. |
| **1.2 Phân tích & Thiết kế hệ thống** | `#4`–`#6` | `- [ ]` Đặc tả SRS đủ `F-01..F-20`, `NF-01..NF-07` & chuẩn hóa Rubric JSON; `- [ ]` ERD PostgreSQL + Qdrant Schema bắt buộc `project_id`; `- [ ]` Wireframe Web Responsive (~12–14 màn hình) cho 3 vai trò kèm nhãn tham khảo AI. |
| **1.3 Phân hệ A — Quản lý ĐATN cốt lõi** | `#7`–`#11` | `- [ ]` Middleware RBAC chặn 100% truy cập trái quyền (`401/403`); `- [ ]` Import CSV 100–300 bản ghi có báo lỗi từng dòng; `- [ ]` Luồng đăng ký/duyệt đề tài có lịch sử nhận xét; `- [ ]` Upload `PDF/DOCX <= 20MB` đa phiên bản + `SHA-256` checksum + đẩy job Redis Queue; `- [ ]` Tách biệt điểm Hội đồng chính thức và điểm AI tham khảo. |
| **1.4 Phân hệ B — Xử lý tài liệu & RAG** | `#12`–`#15` | `- [ ]` Bóc tách PDF/DOCX tiếng Việt 50–100 trang qua Redis Queue hoàn thành **`< 60 giây`** (`NF-01`); `- [ ]` Chunking giữ `page_number` & lọc cứng `project_id` trên Qdrant (**0 ca rò rỉ dữ liệu chéo** — `NF-03`); `- [ ]` Index kho Quy chế/Rubric Khoa; `- [ ]` Retriever trả `Top-K` đoạn ngữ cảnh kèm trích dẫn `[Trang X, Mục Y]`. |
| **1.5 Phân hệ C & D — Mô phỏng LLM & Vận hành** | `#16`–`#19` | `- [ ]` Phỏng vấn hội đồng AI qua SSE Streaming đạt **`TTFT <= 2.5 giây`** (`NF-02`) có chọn độ khó & câu hỏi *follow-up*; `- [ ]` Chấm điểm Rubric hợp lệ 100% JSON Schema + chặn *Prompt Injection* cơ bản (`NF-04`); `- [ ]` Xuất báo cáo PDF/Markdown; `- [ ]` Chặn vượt Quota (`3 lượt/ngày`, `8.000 token/phiên`) + Retry/Audit Log + Admin Dashboard. |
| **1.6 Kiểm thử, Đóng gói & Triển khai Pilot** | `#20`–`#23` | `- [ ]` ~35–45 Unit/Integration tests tự động dùng Mock LLM; `- [ ]` Đo *Faithfulness/Citation Accuracy* (`>= 85%`) trên Gold Dataset **15–20 báo cáo mẫu**; `- [ ]` Load Test **30–50 user đồng thời** không sập queue; `- [ ]` Tổ chức UAT Pilot (**10–15 SV, 3–5 GV**), CI cơ bản, tài liệu HDSD 3 vai trò & báo cáo tổng kết NCKH. |
