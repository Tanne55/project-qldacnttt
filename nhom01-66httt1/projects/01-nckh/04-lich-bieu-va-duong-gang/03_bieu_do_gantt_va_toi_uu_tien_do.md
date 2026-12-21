# 03. Giả Lập Trễ 7 Ngày, Nén Tiến Độ, Biểu Đồ Gantt & Schedule Baseline

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Mốc khởi đầu (`Ngày 0`):** `07/12/2026`
- **Hạn chót mục tiêu (`T_mục tiêu`):** `28/02/2027` (**`84` ngày lịch**)
- **Nguồn số liệu:** [`01_quan_he_phu_thuoc_va_thoi_luong.md`](./01_quan_he_phu_thuoc_va_thoi_luong.md) và [`02_mang_cong_viec_va_duong_gang_cpm.md`](./02_mang_cong_viec_va_duong_gang_cpm.md)

---

## 1. Kịch Bản Giả Lập Bắt Buộc: Trễ 7 Ngày Trên Đường Găng (Bước 6)

### 1.1. Mô tả kịch bản giả lập

| Thông tin kịch bản giả lập | Nội dung nhóm thực hiện |
| :--- | :--- |
| **Gói găng bị trễ 7 ngày** | **`1.5.2` — Module chấm điểm Rubric, lỗ hổng & Guardrails** (Issue `#17`, `σ_E = 3.00h`, `σ_D = 1.54 ngày`, thuộc cả 2 nhánh Đường găng CP1 & CP2) |
| **Nguyên nhân trễ giả định** | LLM trả sai JSON Schema của Rubric trên báo cáo tiếng Việt dài và phát sinh lỗ hổng *Prompt Injection* khi thử nghiệm nội bộ, buộc phải thiết kế lại System Prompt + bộ validator chặt chẽ; đồng thời trùng tuần thi giữa kỳ (`S3–4`) của Dev chính (Phạm Anh Dũng). |
| **Tác động nếu không xử lý** | Duration `1.5.2` tăng `12 → 19 ngày`. **`D_CP` tăng từ `77` → `84 ngày`**; **`Z` giảm từ `+1.24` → `0.00`**; **`P(X ≤ 84)` tụt từ `89.23%` → `50.00%`** (chạm ngưỡng rủi ro trễ cao — không được phép cam kết hạn chót nếu không nén tiến độ). |

### 1.2. Thiết kế và so sánh phương án nén tiến độ (Fast Tracking vs. Crashing)

| Kỹ thuật nén | Gói găng tác động | Giải pháp kỹ thuật cụ thể | Rút ngắn | `D_CP` sau nén | `Z` / `P(X ≤ 84)` | Tác động Utilization / Chi phí | Rủi ro (Rework / CP mới) | Chọn? |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- | :--- | :---: |
| **Fast Tracking** *(Song song hóa)* | `1.5.1 → 1.5.2` và `1.5.2 → 1.5.3` | Chốt sớm hợp đồng JSON Schema Rubric (đổi `FS -3` → `FS -5`) và dùng *Mock JSON* để Huy dựng màn hình lịch sử sớm hơn (`SS +4` → `SS +2`). | **`-2 ngày`** | `82 ngày` | `Z = +0.37`<br>`P = 64.36%` | Không tăng giờ công trực tiếp; không tăng chi phí API | Rework nếu JSON Schema đổi sau khi FE đã ghép mock; **chưa đạt `P ≥ 85%`** | ☐ |
| **Crashing** *(Thêm nguồn lực)* | `1.5.2` & `1.6.4` | Điều động **Huy + Tân** hỗ trợ kiểm thử JSON Schema/đối chiếu Rubric trên `1.5.2` (`-3d`) và **Luân** hỗ trợ soạn HDSD/kịch bản UAT trên `1.6.4` (`-2d`). | **`-5 ngày`** | `79 ngày` | `Z = +0.92`<br>`P = 82.13%` | Tăng giờ công phối hợp trên `1.5.2`/`1.6.4` *(vẫn trong trần `≤ 100%`)* | **Sát ngưỡng `85%`** (`82.13%`), cần rút thêm ít nhất 2 ngày để an toàn | ☐ |
| **Kết hợp (FT + Crashing)** | `1.5.1 → 1.5.2`, `1.5.2`, `1.6.4` | **FT `-2d`** (`1.5.1 → 1.5.2`: `FS -5`) + **Crashing `-2d` trên `1.5.2`** (Huy/Tân hỗ trợ test Guardrails & đối chiếu Rubric) + **Crashing `-3d` trên `1.6.4`** (Luân & Huy chia sẻ soạn HDSD và chạy Pilot). | **`-7 ngày`** | **`77 ngày`** | **`Z = +1.29`**<br>**`P = 90.12%`** | Không phát sinh chi phí tiền mặt; giữ nguyên tổng phạm vi In-Scope `100%` | Đã kiểm tra lại CPM: `1.5.3` rời CP (`TF = 5 ngày`), `σ_CP` mới = `5.43 ngày`; vẫn cần giám sát `1.1.2` (`TF = 2`) | **☑** |

### 1.3. Kiểm tra ràng buộc sau nén tiến độ (Bước 6.3)

- [x] **Tác động đúng Đường găng:** Toàn bộ hành động nén (`1.5.1 → 1.5.2`, `1.5.2`, `1.6.4`) đều tác động trực tiếp vào các gói có `TF = 0`; không nén các gói ngoài đường găng.
- [x] **Kiểm tra ngược Utilization % của TH3 (không ai vượt `100%`):**
  - *Phạm Anh Dũng (`S3–4`):* Giữ nguyên `≤ 80.0%` (nhờ Huy & Tân chia tải test Guardrails/Rubric).
  - *Trịnh Quang Huy (`S3–4`):* Từ `63.3%` lên khoảng `~71%` (`< 85%`, an toàn).
  - *Nguyễn Duy Tân (`S3–4`):* Từ `73.3%` lên khoảng `~78%` (`< 85%`, an toàn).
  - *Nguyễn Thế Luân (`S5–6`):* Từ `57.8%` lên khoảng `~66%` (`< 85%`, an toàn).
- [x] **Kiểm tra lại CPM sau nén:** Đã chạy lại mô hình Python — `D_CP = 77 ngày` (`≤ 84 ngày`), không phát sinh đường găng mới vượt hạn chót.
  - **Đường găng mới sau nén (15 gói):** `1.1.1 → 1.2.1 → 1.2.2 → 1.2.3 → 1.3.1 → 1.3.2 → 1.3.3 → 1.3.4 → 1.4.1 → 1.4.2 → 1.4.4 → 1.5.1 → 1.5.2 → 1.6.2 → 1.6.4`.
  - **Nhánh cận găng cần theo dõi:** `1.1.2` (`TF = 2 ngày`) và `1.5.3` (`TF = 5 ngày`).

---

## 2. Biểu Đồ Gantt Baseline (Mermaid `gantt`)

> Biểu đồ phản ánh **Schedule Baseline gốc** (`D_CP = 77 ngày`, `2026-12-07` → `2027-02-22`, còn 7 ngày đệm trước hạn chót `2027-02-28`). Các gói có từ khóa `crit` là **16 gói thuộc Đường găng (`TF = 0`)**.

```mermaid
gantt
    title Schedule Baseline - Du an NCKH (nhom01-66httt1)
    dateFormat YYYY-MM-DD
    axisFormat %d/%m

    section M1 - Khoi tao & Thiet ke
    1.1.1 Scope WBS & RACI               :crit, w111, 2026-12-07, 9d
    1.1.2 Git workflow & Docker nen      :w112, 2026-12-09, 6d
    1.1.3 Giam sat Sprint & CR (xuyen suot) :w113, 2026-12-07, 13d
    1.2.1 Dac ta SRS & Rubric mau        :crit, w121, 2026-12-11, 10d
    1.2.2 Kien truc ERD & Vector Schema  :crit, w122, 2026-12-13, 8d
    1.2.3 Wireframe UI/UX 3 vai tro      :crit, w123, 2026-12-13, 10d

    section M2 - Phan he A Core Web
    1.3.1 Xac thuc & phan quyen RBAC     :crit, w131, 2026-12-16, 8d
    1.3.2 Dot DATN & Import CSV          :crit, w132, 2026-12-19, 8d
    1.3.3 Dang ky & duyet de tai         :crit, w133, 2026-12-22, 9d
    1.3.4 Upload PDF/DOCX & versioning   :crit, w134, 2026-12-25, 8d
    1.4.1 Parser PDF/DOCX & Redis Queue  :crit, w141, 2026-12-23, 10d
    1.4.3 Index kho tri thuc Rubric Khoa :w143, 2026-12-21, 8d

    section M3 - Nen tang RAG & Streaming
    1.4.2 Chunking Embedding & Qdrant    :crit, w142, 2026-12-28, 10d
    1.4.4 RAG Retriever & trich dan      :crit, w144, 2027-01-01, 10d
    1.5.1 Hoi-dap Streaming & follow-up  :crit, w151, 2027-01-09, 13d
    1.3.5 Tien do tuan & lich hoi dong   :w135, 2026-12-31, 12d

    section M4 - Cham diem & Kiem thu
    1.5.2 Cham diem Rubric & Guardrails  :crit, w152, 2027-01-19, 12d
    1.6.1 Unit & Integration Test        :w161, 2027-01-21, 12d
    1.6.2 Gold Dataset & AI Eval         :crit, w162, 2027-01-17, 16d

    section M5 - Van hanh & Load Test
    1.5.3 Lich su & xuat bao cao PDF/MD  :crit, w153, 2027-01-23, 10d
    1.5.4 Quota Token & Admin Dashboard  :w154, 2027-01-23, 10d
    1.6.3 Load Test 30-50 user           :w163, 2027-01-26, 9d

    section M6 - UAT Pilot & Ban giao
    1.6.4 UAT Pilot Docker/CI & HDSD     :crit, w164, 2027-02-02, 20d
```

---

## 3. Bảng Schedule Baseline Chốt Cuối Cùng (`23/23` gói WBS)

| Mã WBS | Issue # | Milestone | Phụ trách (`R`) | `Start Date` | `Target Date` | `D` (ngày) | Đường găng? |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1.1** | `#1` | `Sprint 1` (`M1`) | Tân | `2026-12-07` | `2026-12-16` | `9` | **Có** |
| **1.1.2** | `#2` | `Sprint 1` (`M1`) | Dũng | `2026-12-09` | `2026-12-15` | `6` | Không |
| **1.1.3** | `#3` | `Sprint 6` (`M6`)* | Tân | `2026-12-07` | `2026-12-20`* | `13` | Không |
| **1.2.1** | `#4` | `Sprint 1` (`M1`) | Tân | `2026-12-11` | `2026-12-21` | `10` | **Có** |
| **1.2.2** | `#5` | `Sprint 1` (`M1`) | Dũng | `2026-12-13` | `2026-12-21` | `8` | **Có** |
| **1.2.3** | `#6` | `Sprint 1` (`M1`) | Huy | `2026-12-13` | `2026-12-23` | `10` | **Có** |
| **1.3.1** | `#7` | `Sprint 2` (`M2`) | Luân | `2026-12-16` | `2026-12-24` | `8` | **Có** |
| **1.3.2** | `#8` | `Sprint 2` (`M2`) | Luân | `2026-12-19` | `2026-12-27` | `8` | **Có** |
| **1.3.3** | `#9` | `Sprint 2` (`M2`) | Luân | `2026-12-22` | `2026-12-31` | `9` | **Có** |
| **1.3.4** | `#10` | `Sprint 3` (`M3`) | Luân | `2026-12-25` | `2027-01-02` | `8` | **Có** |
| **1.3.5** | `#11` | `Sprint 5` (`M5`) | Luân | `2026-12-31` | `2027-01-12` | `12` | Không |
| **1.4.1** | `#12` | `Sprint 2` (`M2`) | Dũng | `2026-12-23` | `2027-01-02` | `10` | **Có** |
| **1.4.2** | `#13` | `Sprint 3` (`M3`) | Dũng | `2026-12-28` | `2027-01-07` | `10` | **Có** |
| **1.4.3** | `#14` | `Sprint 2` (`M2`) | Luân | `2026-12-21` | `2026-12-29` | `8` | Không |
| **1.4.4** | `#15` | `Sprint 3` (`M3`) | Dũng | `2027-01-01` | `2027-01-11` | `10` | **Có** |
| **1.5.1** | `#16` | `Sprint 3` (`M3`) | Dũng | `2027-01-09` | `2027-01-22` | `13` | **Có** |
| **1.5.2** | `#17` | `Sprint 4` (`M4`) | Dũng | `2027-01-19` | `2027-01-31` | `12` | **Có** |
| **1.5.3** | `#18` | `Sprint 5` (`M5`) | Huy | `2027-01-23` | `2027-02-02` | `10` | **Có** |
| **1.5.4** | `#19` | `Sprint 5` (`M5`) | Dũng | `2027-01-23` | `2027-02-02` | `10` | Không |
| **1.6.1** | `#20` | `Sprint 4` (`M4`) | Huy | `2027-01-21` | `2027-02-02` | `12` | Không |
| **1.6.2** | `#21` | `Sprint 5` (`M5`) | Tân | `2027-01-17` | `2027-02-02` | `16` | **Có** |
| **1.6.3** | `#22` | `Sprint 5` (`M5`) | Dũng | `2027-01-26` | `2027-02-04` | `9` | Không |
| **1.6.4** | `#23` | `Sprint 6` (`M6`) | Tân | `2027-02-02` | `2027-02-22` | `20` | **Có** |

*\*Ghi chú:* Trên **GitHub Projects Roadmap**, gói giám sát xuyên suốt `1.1.3` (`#3`) có thể giữ `Target Date = 2027-02-22` (khớp `FF` với `1.6.4`) để phản ánh đúng việc theo dõi suốt 6 Sprint, trong khi bảng CPM biểu diễn thời lượng quy đổi nỗ lực `13 ngày công` (`ES:0 → EF:13`, `LF:77`, `TF:64`).

---

## 4. Ảnh Chụp Chế Độ Roadmap View Trên GitHub Projects

Ảnh chụp màn hình **Roadmap View** trên GitHub Project [`nhom01-66httt1 - QLDA ĐATN (LLM & RAG)`](https://github.com/users/Tanne55/projects/5):

![GitHub Projects Roadmap Baseline](./images/roadmap_baseline.png)
