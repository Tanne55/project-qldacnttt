# 03. Phân Công Nhiệm Vụ, Thống Kê Khối Lượng Và Cân Bằng Tải Trên GitHub Projects

- **Nhóm thực hiện:** `nhom01-66httt1` (04 thành viên chính thức)
- **Người phụ trách lập kế hoạch phân công:** Nguyễn Duy Tân (`2451160825`), Phạm Anh Dũng (`2451160762`)
- **Tài liệu đối chiếu:**
  - [`../01-pham-vi-du-an/04_raci_va_kiem_soat_pham_vi.md`](../01-pham-vi-du-an/04_raci_va_kiem_soat_pham_vi.md) (Ma trận RACI 04 thành viên)
  - [`../03-uoc-luong-nguon-luc/03_danh_gia_va_can_bang_nguon_luc.md`](../03-uoc-luong-nguon-luc/03_danh_gia_va_can_bang_nguon_luc.md) (Kết quả cân bằng tải `Utilization %` & đồng bộ `Estimate`)

---

## 1. Danh Sách Định Danh Tài Khoản GitHub & Phân Vai Của 04 Thành Viên

| STT | Họ và Tên | Mã SV | GitHub Username | Vai trò dự án | Trách nhiệm chính trên GitHub Projects |
| :-: | :--- | :---: | :---: | :--- | :--- |
| 1 | **Nguyễn Duy Tân** | `2451160825` | [`@Tanne55`](https://github.com/Tanne55) | Nhóm trưởng (`PM / BA / QA`) | Chủ sở hữu Project `#5`, phê duyệt nghiệm thu (`A`) toàn bộ 23 Issues; chủ trì điều phối Sprint/CR (`#1`, `#3`), SRS/Rubric (`#4`), Gold Dataset AI Eval (`#21`) và UAT Pilot (`#23`). |
| 2 | **Phạm Anh Dũng** | `2451160762` | [`@AnhDungz6`](https://github.com/AnhDungz6) | Thành viên (`Dev chính / AI-RAG`) | Chủ trì hạ tầng Docker/Git (`#2`), kiến trúc ERD/Qdrant (`#5`), lõi AI/RAG Pipeline (`#12`, `#13`, `#15`, `#17`), Retry/Audit & Profiling (`#19`, `#22`) và đóng gói Docker/CI (`#23`). |
| 3 | **Nguyễn Thế Luân** | `2451160809` | [`@nguyentheluan608`](https://github.com/nguyentheluan608) | Thành viên (`Core Web Dev / BA / Scope`) | Chủ trì phát triển phân hệ Core Web ĐATN (`#7`, `#8`, `#9`, `#10`, `#11`) và kho Rubric Khoa (`#14`); ghép cặp *Pair Work / Backup SPOF* cho Qdrant & Retriever (`#12`, `#13`, `#15`) và chuẩn bị dữ liệu Gold Dataset (`#21`). |
| 4 | **Trịnh Quang Huy** | `2451160792` | [`@huyhayhoi123`](https://github.com/huyhayhoi123) | Thành viên (`UI/UX / Frontend / QA`) | Chủ trì thiết kế UI/UX 3 vai trò (`#6`), giao diện phòng thi SSE Streaming (`#16`), lịch sử & xuất báo cáo (`#18`), Unit/Integration Test (`#20`) và đồng phát triển Frontend Core Web (`#7`–`#11`, `#19`). |

---

## 2. Bảng Phân Công `Assignees` & Giờ Công Chi Tiết Trên 23 GitHub Issues

> **Quy ước gán `Assignees` trên GitHub:** Do GitHub Issues không tách riêng trường `R` và `A`, nhóm thống nhất đưa **người chủ trì thực hiện chính lên đầu danh sách `Assignees`**, tiếp theo là các thành viên đồng thực hiện (*Pair Work / Co-Dev*) và Nhóm trưởng kiểm duyệt (`@Tanne55`). Giờ công từng thành viên dưới đây đã được đồng bộ chính xác với phương án cân bằng tải (`ADJ-01`..`ADJ-06`).

| Issue | Mã WBS | Sprint / Milestone | Chủ trì chính (`Lead R`) | Các `Assignees` phối hợp trên GitHub | Giờ phân bổ (`Tân / Dũng / Luân / Huy`) | Tổng `Estimate` |
| :---: | :---: | :---: | :--- | :--- | :---: | :---: |
| [`#1`](https://github.com/Tanne55/project-qldacnttt/issues/1) | `1.1.1` | `Sprint 1` | `@Tanne55` | `@AnhDungz6`, `@nguyentheluan608`, `@huyhayhoi123` | `6.0 / 3.0 / 3.5 / 3.5` | `16.0h` |
| [`#2`](https://github.com/Tanne55/project-qldacnttt/issues/2) | `1.1.2` | `Sprint 1` | `@AnhDungz6` | `@nguyentheluan608`, `@huyhayhoi123`, `@Tanne55` | `1.0 / 8.0 / 1.5 / 1.5` | `12.0h` |
| [`#3`](https://github.com/Tanne55/project-qldacnttt/issues/3) | `1.1.3` | `Sprint 1–6` | `@Tanne55` | `@nguyentheluan608`, `@AnhDungz6` | `15.0 / 3.0 / 6.0 / 0.0` | `24.0h` |
| [`#4`](https://github.com/Tanne55/project-qldacnttt/issues/4) | `1.2.1` | `Sprint 1` | `@Tanne55` | `@nguyentheluan608`, `@AnhDungz6`, `@huyhayhoi123` | `12.5 / 2.0 / 2.5 / 2.0` | `19.0h` |
| [`#5`](https://github.com/Tanne55/project-qldacnttt/issues/5) | `1.2.2` | `Sprint 1` | `@AnhDungz6` | `@nguyentheluan608`, `@huyhayhoi123`, `@Tanne55` | `1.5 / 10.5 / 3.0 / 2.0` | `17.0h` |
| [`#6`](https://github.com/Tanne55/project-qldacnttt/issues/6) | `1.2.3` | `Sprint 1` | `@huyhayhoi123` | `@Tanne55`, `@nguyentheluan608`, `@AnhDungz6` | `2.0 / 1.5 / 2.0 / 13.5` | `19.0h` |
| [`#7`](https://github.com/Tanne55/project-qldacnttt/issues/7) | `1.3.1` | `Sprint 2` | `@nguyentheluan608` | `@huyhayhoi123`, `@AnhDungz6`, `@Tanne55` | `1.0 / 2.5 / 6.5 / 6.0` | `16.0h` |
| [`#8`](https://github.com/Tanne55/project-qldacnttt/issues/8) | `1.3.2` | `Sprint 2` | `@nguyentheluan608` | `@huyhayhoi123`, `@AnhDungz6`, `@Tanne55` | `2.0 / 2.0 / 7.0 / 4.0` | `15.0h` |
| [`#9`](https://github.com/Tanne55/project-qldacnttt/issues/9) | `1.3.3` | `Sprint 2` | `@huyhayhoi123`, `@nguyentheluan608` | `@AnhDungz6`, `@Tanne55` | `1.5 / 2.0 / 6.5 / 7.0` | `17.0h` |
| [`#10`](https://github.com/Tanne55/project-qldacnttt/issues/10) | `1.3.4` | `Sprint 2–3` | `@nguyentheluan608` | `@huyhayhoi123`, `@AnhDungz6`, `@Tanne55` | `1.5 / 2.5 / 7.0 / 4.0` | `15.0h` |
| [`#11`](https://github.com/Tanne55/project-qldacnttt/issues/11) | `1.3.5` | `Sprint 5` | `@nguyentheluan608`, `@huyhayhoi123` | `@AnhDungz6`, `@Tanne55` | `2.0 / 2.5 / 7.5 / 7.0` | `19.0h` |
| [`#12`](https://github.com/Tanne55/project-qldacnttt/issues/12) | `1.4.1` | `Sprint 2` | `@AnhDungz6` | `@nguyentheluan608` *(Pair)*, `@Tanne55` | `1.0 / 15.0 / 5.0 / 0.0` | `21.0h` |
| [`#13`](https://github.com/Tanne55/project-qldacnttt/issues/13) | `1.4.2` | `Sprint 2–3` | `@AnhDungz6` | `@nguyentheluan608` *(Backup)*, `@Tanne55` | `1.0 / 10.0 / 8.0 / 0.0` | `19.0h` |
| [`#14`](https://github.com/Tanne55/project-qldacnttt/issues/14) | `1.4.3` | `Sprint 2` | `@nguyentheluan608` | `@AnhDungz6`, `@Tanne55`, `@huyhayhoi123` | `3.5 / 4.0 / 5.5 / 2.0` | `15.0h` |
| [`#15`](https://github.com/Tanne55/project-qldacnttt/issues/15) | `1.4.4` | `Sprint 3` | `@AnhDungz6` | `@nguyentheluan608` *(Backup)*, `@Tanne55` | `1.0 / 11.0 / 7.0 / 0.0` | `19.0h` |
| [`#16`](https://github.com/Tanne55/project-qldacnttt/issues/16) | `1.5.1` | `Sprint 3` | `@huyhayhoi123` *(FE)*, `@AnhDungz6` *(AI)* | `@nguyentheluan608`, `@Tanne55` | `1.5 / 6.5 / 3.0 / 14.0` | `25.0h` |
| [`#17`](https://github.com/Tanne55/project-qldacnttt/issues/17) | `1.5.2` | `Sprint 4` | `@AnhDungz6` | `@Tanne55`, `@huyhayhoi123`, `@nguyentheluan608` | `6.0 / 8.5 / 3.5 / 5.0` | `23.0h` |
| [`#18`](https://github.com/Tanne55/project-qldacnttt/issues/18) | `1.5.3` | `Sprint 5` | `@huyhayhoi123` | `@AnhDungz6`, `@nguyentheluan608`, `@Tanne55` | `1.0 / 3.5 / 3.5 / 7.0` | `15.0h` |
| [`#19`](https://github.com/Tanne55/project-qldacnttt/issues/19) | `1.5.4` | `Sprint 5` | `@AnhDungz6`, `@huyhayhoi123` | `@nguyentheluan608`, `@Tanne55` | `2.0 / 8.0 / 1.5 / 5.5` | `17.0h` |
| [`#20`](https://github.com/Tanne55/project-qldacnttt/issues/20) | `1.6.1` | `Sprint 4` | `@huyhayhoi123`, `@Tanne55` | `@nguyentheluan608`, `@AnhDungz6` | `5.5 / 1.5 / 4.5 / 7.5` | `19.0h` |
| [`#21`](https://github.com/Tanne55/project-qldacnttt/issues/21) | `1.6.2` | `Sprint 4–5` | `@Tanne55` | `@nguyentheluan608`, `@AnhDungz6` | `13.0 / 5.0 / 7.0 / 0.0` | `25.0h` |
| [`#22`](https://github.com/Tanne55/project-qldacnttt/issues/22) | `1.6.3` | `Sprint 5` | `@AnhDungz6` | `@Tanne55`, `@huyhayhoi123`, `@nguyentheluan608` | `4.0 / 6.0 / 2.5 / 2.5` | `15.0h` |
| [`#23`](https://github.com/Tanne55/project-qldacnttt/issues/23) | `1.6.4` | `Sprint 6` | `@Tanne55` *(UAT)*, `@AnhDungz6` *(CI)* | `@huyhayhoi123`, `@nguyentheluan608` | `12.0 / 6.0 / 5.0 / 6.0` | `29.0h` |

---

## 3. Thống Kê Khối Lượng Công Việc & Đánh Giá Cân Bằng Tải Giữa 04 Thành Viên

### 3.1. Bảng tổng hợp tải công việc theo thành viên

| Thành viên (`GitHub`) | Số Issues chủ trì / đồng chủ trì | Tổng giờ công `Estimate` (`E`) | Tỷ trọng nỗ lực nhóm (`%`) | Quỹ giờ khả dụng 12 tuần (`Available`) | Hệ số sử dụng (`Utilization %`) | Đánh giá cân bằng tải |
| :--- | :-: | :-: | :-: | :-: | :-: | :--- |
| **Nguyễn Duy Tân** (`@Tanne55`) | `6` Issues (`#1, #3, #4, #20, #21, #23`) | **`97.5h`** | `22.62%` | `141.0h` | **`69.1%`** | **Tối ưu (`Optimal`)** — Cân đối tốt công tác PM/BA, review `A` và AI Eval/UAT |
| **Phạm Anh Dũng** (`@AnhDungz6`) | `10` Issues (`#2, #5, #12, #13, #15..#17, #19, #22, #23`) | **`124.5h`** | `28.89%` | `169.6h` | **`73.4%`** | **Tối ưu (`Optimal`)** — Tập trung sâu vào kiến trúc & lõi AI/RAG, không bị quá tải |
| **Nguyễn Thế Luân** (`@nguyentheluan608`) | `6` Issues (`#7..#11, #14`) + *Backup RAG* | **`109.0h`** | `25.29%` | `150.0h` | **`72.7%`** | **Tối ưu (`Optimal`)** — Gánh trụ cột Core Web Backend & san sẻ rủi ro SPOF mảng RAG |
| **Trịnh Quang Huy** (`@huyhayhoi123`) | `6` Issues (`#6, #9, #11, #16, #18..#20`) | **`100.0h`** | `23.20%` | `141.0h` | **`70.9%`** | **Tối ưu (`Optimal`)** — Phụ trách xuyên suốt UI/UX, Frontend Streaming và Automation Test |
| **TOÀN NHÓM (04 TV)** | **23 Issues** | **`431.0h`** | **`100.00%`** | **`601.6h`** | **`71.6%`** | **Chênh lệch `Max – Min` chỉ `4.3%` (`<= 20%`), 0 thành viên quá tải** |

### 3.2. Snapshot tiến độ thực tế trên Board và nguyên tắc vận hành hằng tuần
- **Trạng thái Snapshot hiện tại (Sprint 1):**
  - **`Done`:** `#1` (`WBS 1.1.1` — Hoàn thành hồ sơ phạm vi dự án Task 01), `#2` (`WBS 1.1.2` — Hoàn thành khung mã nguồn `src/` & Docker Compose 6 dịch vụ tại commit `f25e9a6`).
  - **`In Progress`:** `#3` (`WBS 1.1.3` — Điều phối Sprint, vận hành bảng GitHub Projects & ước lượng nguồn lực Task 02–03).
  - **`Todo` (`Sprint 1–2`):** `#4` (`1.2.1`), `#5` (`1.2.2`), `#6` (`1.2.3`), `#7` (`1.3.1`), `#8` (`1.3.2`).
  - **`Backlog` (`Sprint 2–6`):** 15 Issues còn lại được sắp xếp theo đúng thứ tự phụ thuộc kỹ thuật trên Roadmap.
- **Kỷ luật đồng bộ Git ↔ GitHub Projects:**
  - Mọi commit tính năng/tài liệu đều gắn mã tham chiếu WBS hoặc `#Issue` (ví dụ: `feat(nhom01-66httt1): [wbs-1.1.2] ... (#2)`) để GitHub tự động liên kết lịch sử code vào dòng thời gian của Issue.
  - Cuối mỗi Sprint (2 tuần/lần), nhóm họp rà soát các mục `- [ ]` *Acceptance Criteria* trực tiếp trên View **Board** và **Issues creator** (`Table View`) để điều tiết sớm nếu có thành viên vướng lịch thi học kỳ.

### 3.3. Kết quả rà soát phân công `Assignees` & xác nhận cân bằng tải 23 Issues
- **Người thực hiện rà soát:** Phạm Anh Dũng (`2451160762` — `@AnhDungz6`)
- **Kết quả đối chiếu thực tế:**
  - `23/23` GitHub Issues (`#1`–`#23`) đều đã có `Lead R` và `Assignees` phối hợp khớp 1-1 với Ma trận RACI (`04_raci_va_kiem_soat_pham_vi.md`).
  - Tổng giờ phân bổ của 4 thành viên (`97.5h + 124.5h + 109.0h + 100.0h = 431.0h`) khớp chính xác 100% với tổng `Estimate` PERT ở Task 03.
  - Đã xác nhận `0/4` thành viên vượt trần `100%` ở tất cả 3 giai đoạn; chênh lệch `Utilization %` toàn dự án giữa thành viên cao nhất (`73.4%`) và thấp nhất (`69.1%`) đạt `4.3%` (`<= 20%`).
  - Đã bố trí cặp *Pair Work / Backup* cho các Issue rủi ro `SPOF` (`#12`, `#13`, `#15`, `#16`, `#17`).
