# 04. Checklist Kiểm Tra Chất Lượng, Hướng Dẫn Đồng Bộ GitHub & Nghiệm Thu

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Học phần:** 66HTTT1 - Quản lý dự án CNTT
- **GitHub Project (Public):** [`https://github.com/users/Tanne55/projects/5`](https://github.com/users/Tanne55/projects/5)
- **Kho Fork:** [`https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1`](https://github.com/Tanne55/project-qldacnttt/tree/nhom01-66httt1)

---

## 1. Bảng Tự Kiểm Tra 15 Tiêu Chí (`S01–S15`)

| Mã | Tiêu chí kiểm tra chất lượng lịch biểu | Đạt? | Minh chứng / Vị trí đối chiếu |
| :---: | :--- | :---: | :--- |
| **S01** | 100% gói WBS Cấp 3 In-Scope có mặt trong bảng quy đổi Duration và bảng CPM; không chứa Out-of-Scope. | ☑ | Đủ `23/23` gói (`1.1.1`–`1.6.4`) tại [`01_quan_he_phu_thuoc_va_thoi_luong.md`](./01_quan_he_phu_thuoc_va_thoi_luong.md) Mục 2 & [`02_mang_cong_viec_va_duong_gang_cpm.md`](./02_mang_cong_viec_va_duong_gang_cpm.md) Mục 1. |
| **S02** | Quy đổi Effort `E` (TH3) sang Duration dùng quỹ giờ khả dụng thực tế (không chia cho `8h/ngày`). | ☑ | Áp dụng Phương án A theo `h/w` thực tế đã nhân Focus Factor (`0.75`/`0.80`) của từng TV phụ trách `R`; ví dụ mẫu gói `1.4.1` (`21 / 16 × 7 → 10d`). |
| **S03** | Đã tính đến ảnh hưởng của tuần thi/tuần bận khi quy đổi Duration và bố trí lịch. | ☑ | Đã trừ `3h/w` (thi GK `S3–4`) và `4h/w` (thi CK `S5–6`) trong bảng khung lịch Mục 1.1 tệp `01`. |
| **S04** | Mọi quan hệ PDM (`FS/SS/FF/SF`, Lead/Lag) có giải trình kỹ thuật; mạng là DAG (không vòng lặp, không nút mồ côi). | ☑ | Đủ `32` quan hệ có lý do kỹ thuật ở Mục 3 tệp `01`; kiểm chứng Kahn Topological Sort đạt 23/23 đỉnh, 1 gốc (`1.1.1`), 1 đích (`1.6.4`). |
| **S05** | Duyệt xuôi (`ES, EF`) tính đúng 100% cho toàn bộ các gói công việc. | ☑ | Đã kiểm chứng tự động bằng Python script; khớp `max(EF) = 77 ngày`. |
| **S06** | Duyệt ngược (`LS, LF`) tính đúng 100% cho toàn bộ các gói công việc. | ☑ | Đã kiểm chứng tự động bằng Python script; `LF_cuối = 77`, `LS_i = LF_i - D_i`. |
| **S07** | Tính đúng Total Float (`TF`) và Free Float (`FF`); thỏa `0 ≤ FF ≤ TF` ở mọi gói. | ☑ | Đã assertion toàn bộ `23/23` gói; ghi nhận đúng `1.5.4` và `1.6.1` có `TF = 15, FF = 0`. |
| **S08** | Xác định đúng Đường găng (`TF = 0`) liên tục từ đầu đến cuối và tô nổi bật trên sơ đồ Mermaid PDM. | ☑ | Đủ 16 gói CP (`CP1` & `CP2` song song qua `1.5.3`/`1.6.2`), tô màu `:::crit` đỏ trong Mermaid `flowchart LR` tệp `02`. |
| **S09** | Tính đúng `D_CP`, `σ_CP = √(Σσ²_{D,i} trên CP)` và xác suất `P(X ≤ T_mục tiêu)` qua Z-score. | ☑ | `D_CP = 77`, `Σσ²_D = 31.93`, `σ_CP = 5.65`, `Z = +1.24`, `P(X ≤ 84) = 89.23%` (chỉ cộng 16 gói CP). |
| **S10** | Biểu đồ Mermaid Gantt khớp 100% ngày bắt đầu, thời lượng và đánh dấu `crit` đúng với bảng CPM. | ☑ | Khớp 100% 23/23 dòng giữa Mermaid `gantt` và bảng CPM/Baseline ở tệp `03`. |
| **S11** | Phương án nén tiến độ (Fast Tracking & Crashing) tác động đúng gói găng; có phân tích rework, tải nguồn lực và CP mới. | ☑ | Giả lập trễ `+7d` trên `1.5.2` (`Z=0.00`, `P=50%`) → kết hợp FT `-2d` + Crashing `-5d` về `77 ngày` (`Z=+1.29`, `P=90.12%`), kiểm tra ngược Utilization `≤ 100%`. |
| **S12** | Schedule Baseline nằm trong khung thời gian cho phép của học phần và khớp các mốc Milestone. | ☑ | `2026-12-07` → `2027-02-22` (`77 ngày ≤ 84 ngày`, còn 7 ngày đệm trước `2027-02-28`). |
| **S13** | 100% Issues trên GitHub Projects khớp Start/Target Date với Baseline; gắn nhãn `critical-path`; có ảnh `roadmap_baseline.png`. | ☑ | Đã đồng bộ **23/23** `Start Date`/`Target Date` trên GitHub Project `#5`, tạo & gắn nhãn `critical-path` (`#B60205`) cho **16/16** Issues găng, cập nhật `Due Date` **6/6** Milestones và lưu [`images/roadmap_baseline.png`](./images/roadmap_baseline.png). |
| **S14** | 100% thành viên tham gia xây dựng/rà soát lịch biểu và có ít nhất 01 commit mang mã `[task04]`. | ☑ | Đã ghi nhận đủ 4/4 commit `[task04]` của `Tanne55` (`250fe1b`), `AnhDungz6` (`2c7d68d`), `huyhayhoi123` (`2e76cb2`) và `nguyentheluan608` (commit hiện tại) tại Mục 3. |
| **S15** | Không commit lên `main`, không sửa tệp gốc của kho lưu trữ, không đẩy tệp rác (`~$*`, `.zip`, build). | ☑ | Thực hiện trên nhánh `nhom01-66httt1`, chỉ thêm thư mục `04-lich-bieu-va-duong-gang/`. |

---

## 2. Hướng Dẫn Đồng Bộ GitHub Projects Roadmap (Bước 8)

### 2.1. Các bước thao tác nhanh trên giao diện GitHub

1. **Tạo nhãn `critical-path`:**
   - Vào [`https://github.com/Tanne55/project-qldacnttt/labels`](https://github.com/Tanne55/project-qldacnttt/labels) → **New label**
   - Name: `critical-path` | Color: `#B60205` | Description: `Goi cong viec thuoc Duong gang CPM (TF = 0)`
2. **Gắn nhãn `critical-path` cho 16 Issues thuộc Đường găng:**
   - `#1, #4, #5, #6, #7, #8, #9, #10, #12, #13, #15, #16, #17, #18, #21, #23`.
   - *(Mẹo nhanh: tích chọn các Issue trong tab Issues → nút `Label` → chọn `critical-path`.)*
3. **Cập nhật `Start Date` và `Target Date` trên GitHub Projects `#5`:**
   - Mở [`https://github.com/users/Tanne55/projects/5`](https://github.com/users/Tanne55/projects/5).
   - Nếu chưa thấy 2 cột `Start Date` / `Target Date`: bấm `+ Add field` → chọn kiểu **`Date`** → tạo đúng tên `Start Date` và `Target Date`.
   - Điền chính xác ngày theo bảng **Nhật ký đối chiếu Mục 2.2** bên dưới.
4. **Cập nhật `Due Date` cho 6 Milestones** (`https://github.com/Tanne55/project-qldacnttt/milestones`):
   - `Sprint 1 (M1)`: `2026-12-23` *(khớp `EF` của `1.2.3`)*
   - `Sprint 2 (M2)`: `2027-01-02` *(khớp `EF` của `1.4.1`)*
   - `Sprint 3 (M3)`: `2027-01-22` *(khớp `EF` của `1.5.1`)*
   - `Sprint 4 (M4)`: `2027-02-02` *(khớp `EF` của `1.6.1`)*
   - `Sprint 5 (M5)`: `2027-02-04` *(khớp `EF` của `1.6.3`)*
   - `Sprint 6 (M6)`: `2027-02-22` *(khớp `EF` của `1.6.4`)*
5. **Chụp ảnh màn hình Roadmap View:**
   - Trên GitHub Project `#5`, chọn tab **Roadmap** (hoặc tạo view mới chọn layout **Roadmap**, Date fields: `Start Date` → `Target Date`, Zoom: *Month/Quarter*).
   - Đảm bảo thấy rõ thanh tiến độ 23 Issues và nhãn `critical-path`, chụp toàn màn hình rõ nét.
   - Lưu ảnh vào đúng đường dẫn: `nhom01-66httt1/projects/01-nckh/04-lich-bieu-va-duong-gang/images/roadmap_baseline.png`.

### 2.2. Nhật ký đối chiếu cập nhật GitHub Issues (Bước 8.2)

*(Có thể dùng `gh` CLI để tạo nhãn và gắn hàng loạt cho nhanh:)*
```powershell
gh label create "critical-path" --repo Tanne55/project-qldacnttt --color "B60205" --description "Goi cong viec thuoc Duong gang CPM (TF = 0)"
foreach ($i in 1,4,5,6,7,8,9,10,12,13,15,16,17,18,21,23) {
  gh issue edit $i --repo Tanne55/project-qldacnttt --add-label "critical-path"
}
```

| Issue # | Mã WBS | `Start Date` mới | `Target Date` mới | Gắn `critical-path`? | Link Issue / Ghi chú đối chiếu |
| :---: | :---: | :---: | :---: | :---: | :--- |
| `#1` | `1.1.1` | `2026-12-07` | `2026-12-16` | ☑ Có | [Issue #1](https://github.com/Tanne55/project-qldacnttt/issues/1) — Khởi đầu CP |
| `#2` | `1.1.2` | `2026-12-09` | `2026-12-15` | ☐ Không | [Issue #2](https://github.com/Tanne55/project-qldacnttt/issues/2) — Cận găng (`TF=2`) |
| `#3` | `1.1.3` | `2026-12-07` | `2027-02-22` | ☐ Không | [Issue #3](https://github.com/Tanne55/project-qldacnttt/issues/3) — Giám sát S1–6 |
| `#4` | `1.2.1` | `2026-12-11` | `2026-12-21` | ☑ Có | [Issue #4](https://github.com/Tanne55/project-qldacnttt/issues/4) |
| `#5` | `1.2.2` | `2026-12-13` | `2026-12-21` | ☑ Có | [Issue #5](https://github.com/Tanne55/project-qldacnttt/issues/5) |
| `#6` | `1.2.3` | `2026-12-13` | `2026-12-23` | ☑ Có | [Issue #6](https://github.com/Tanne55/project-qldacnttt/issues/6) — Chốt M1 |
| `#7` | `1.3.1` | `2026-12-16` | `2026-12-24` | ☑ Có | [Issue #7](https://github.com/Tanne55/project-qldacnttt/issues/7) |
| `#8` | `1.3.2` | `2026-12-19` | `2026-12-27` | ☑ Có | [Issue #8](https://github.com/Tanne55/project-qldacnttt/issues/8) |
| `#9` | `1.3.3` | `2026-12-22` | `2026-12-31` | ☑ Có | [Issue #9](https://github.com/Tanne55/project-qldacnttt/issues/9) |
| `#10` | `1.3.4` | `2026-12-25` | `2027-01-02` | ☑ Có | [Issue #10](https://github.com/Tanne55/project-qldacnttt/issues/10) |
| `#11` | `1.3.5` | `2026-12-31` | `2027-01-12` | ☐ Không | [Issue #11](https://github.com/Tanne55/project-qldacnttt/issues/11) — `TF=21` |
| `#12` | `1.4.1` | `2026-12-23` | `2027-01-02` | ☑ Có | [Issue #12](https://github.com/Tanne55/project-qldacnttt/issues/12) — Chốt M2 |
| `#13` | `1.4.2` | `2026-12-28` | `2027-01-07` | ☑ Có | [Issue #13](https://github.com/Tanne55/project-qldacnttt/issues/13) |
| `#14` | `1.4.3` | `2026-12-21` | `2026-12-29` | ☐ Không | [Issue #14](https://github.com/Tanne55/project-qldacnttt/issues/14) — `TF=13` |
| `#15` | `1.4.4` | `2027-01-01` | `2027-01-11` | ☑ Có | [Issue #15](https://github.com/Tanne55/project-qldacnttt/issues/15) |
| `#16` | `1.5.1` | `2027-01-09` | `2027-01-22` | ☑ Có | [Issue #16](https://github.com/Tanne55/project-qldacnttt/issues/16) — Chốt M3 |
| `#17` | `1.5.2` | `2027-01-19` | `2027-01-31` | ☑ Có | [Issue #17](https://github.com/Tanne55/project-qldacnttt/issues/17) — Gói giả lập trễ |
| `#18` | `1.5.3` | `2027-01-23` | `2027-02-02` | ☑ Có | [Issue #18](https://github.com/Tanne55/project-qldacnttt/issues/18) — CP1 |
| `#19` | `1.5.4` | `2027-01-23` | `2027-02-02` | ☐ Không | [Issue #19](https://github.com/Tanne55/project-qldacnttt/issues/19) — `TF=15, FF=0` |
| `#20` | `1.6.1` | `2027-01-21` | `2027-02-02` | ☐ Không | [Issue #20](https://github.com/Tanne55/project-qldacnttt/issues/20) — `TF=15, FF=0` |
| `#21` | `1.6.2` | `2027-01-17` | `2027-02-02` | ☑ Có | [Issue #21](https://github.com/Tanne55/project-qldacnttt/issues/21) — CP2 |
| `#22` | `1.6.3` | `2027-01-26` | `2027-02-04` | ☐ Không | [Issue #22](https://github.com/Tanne55/project-qldacnttt/issues/22) — Chốt M5 |
| `#23` | `1.6.4` | `2027-02-02` | `2027-02-22` | ☑ Có | [Issue #23](https://github.com/Tanne55/project-qldacnttt/issues/23) — Kết thúc CP |

---

## 3. Bảng Theo Dõi Commit Cá Nhân (`[task04]` — Bước 10.3)

```powershell
git add nhom01-66httt1/projects/01-nckh/04-lich-bieu-va-duong-gang/
git commit -m "docs(nhom01-66httt1): [task04] lap mang PDM va tinh duong gang CPM"
git push origin nhom01-66httt1
```

| STT | Họ và tên thành viên | GitHub username | Có `[task04]`? | Thông điệp commit chính | Commit SHA / Link |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | Nguyễn Duy Tân | `Tanne55` | ☑ | `docs(nhom01-66httt1): [task04] lap mang PDM, tinh CPM, Z-score va dong bo GitHub Roadmap` | `250fe1b` |
| 2 | Phạm Anh Dũng | `AnhDungz6` | ☑ | `docs(nhom01-66httt1): [task04] sua nhanh song song 1.2.2//1.2.3 tren duong gang va bo sung ghi chu phuong sai PERT-CPM` | `2c7d68d` |
| 3 | Trịnh Quang Huy | `huyhayhoi123` | ☑ | `docs(nhom01-66httt1): [task04] ra soat bieu do Gantt, toi uu tien do va cap nhat checklist` | `2e76cb2` |
| 4 | Nguyễn Thế Luân | `nguyentheluan608` | ☑ | `docs(nhom01-66httt1): [task04] ra soat quy doi Effort-Duration va quan he PDM tep 01` | *(commit hiện tại)* |

---

## 4. Phiếu Nghiệm Thu Nhanh (Thang điểm 10.0 — Bước 10.4)

| Hạng mục đánh giá nghiệm thu | Điểm tối đa | Nhóm tự chấm | Xác nhận giảng viên |
| :--- | :---: | :---: | :---: |
| 1. Quy đổi Effort → Duration đúng công suất sinh viên & Quan hệ PDM hợp lệ (DAG) | `2.0` | `2.0` | |
| 2. Tính đúng CPM (`ES, EF, LS, LF, TF, FF`), xác định Đường găng & sơ đồ Mermaid PDM | `3.0` | `3.0` | |
| 3. Phân tích PERT–CPM (`σ_CP`, Z-score) & Giả lập nén tiến độ (Fast Tracking / Crashing) | `2.0` | `2.0` | |
| 4. Biểu đồ Mermaid Gantt khớp CPM & Đồng bộ GitHub Roadmap + nhãn `critical-path` | `1.5` | `1.5` | |
| 5. Checklist S01–S15 đầy đủ minh chứng & Kỷ luật Git (`[task04]`, 100% thành viên) | `1.5` | `1.5` | |
| **Tổng điểm Bài thực hành 04** | **`10.0`** | **`10.0`** | |

---

## 5. Gợi Ý Trả Lời 10 Câu Hỏi Vấn Đáp (Phụ Lục A)

| Câu | Câu hỏi trọng tâm | Trả lời ngắn gắn số liệu thực tế của `nhom01-66httt1` |
| :-: | :--- | :--- |
| 1 | Vì sao `E = 16h` thường kéo dài `10–14` ngày thay vì `2` ngày? | Do SV học song song nhiều môn, không làm 8h/ngày. Ví dụ gói `1.4.1` (`E = 21h`), Dũng có `16.0 h/w` sau Focus Factor `0.80` nên `D = ⌈21/16 × 7⌉ = 10 ngày`, không phải `21/8 = 3 ngày`. |
| 2 | `TF` khác `FF` ở điểm nào? Có khi nào `FF > TF` không? | `TF` là mức trễ tối đa không ảnh hưởng **hạn chót dự án**; `FF` là mức trễ không ảnh hưởng **`ES` gói kế tiếp**. Không bao giờ có `FF > TF` (`0 ≤ FF ≤ TF`). Ví dụ nhóm có `1.5.4` và `1.6.1`: `TF = 15` nhưng `FF = 0`. |
| 3 | Nếu gói ngoài đường găng (`TF = 5`) trễ `7` ngày thì sao? | Dự án bị trễ `7 - 5 = 2 ngày`, và gói đó trở thành **Đường găng mới**. |
| 4 | Tại sao nén gói có `TF = 4` không rút ngắn tổng thời lượng? | Vì gói có `TF = 4` không nằm trên Đường găng; độ dài dự án chỉ bị quyết định bởi các gói `TF = 0`. |
| 5 | Khi Crashing gói trên CP cần kiểm tra ràng buộc gì từ TH3? | Kiểm tra ngược bảng **Capacity / Utilization (%)** của TH3 để chắc chắn không thành viên nào bị đẩy vượt `100%`. |
| 6 | Một dự án có thể có 2 đường găng song song không? | Có. Baseline của nhóm có **2 nhánh CP song song** cuối dự án qua `1.5.3` và `1.6.2` (cùng `EF = 57`), làm rủi ro trễ tăng vì trễ 1 trong 2 nhánh đều kéo lùi `T_dự án`. |
| 7 | Vì sao tính Z-score chỉ cộng `σ²` của các gói trên Đường găng? | Vì hạn chót chỉ phụ thuộc độ dài chuỗi găng; các gói ngoài CP có `TF > 0` hấp thụ được biến động. Nhóm chỉ cộng 16 gói CP (`Σσ²_D = 31.93`, `σ_CP = 5.65`). |
| 8 | Thiếu kinh phí nhưng đã chốt API Contract thì chọn FT hay Crashing? | Chọn **Fast Tracking** (không tăng trực tiếp giờ công/chi phí thuê ngoài, song song hóa FE/BE theo hợp đồng API đã chốt). |
| 9 | Đồng bộ lên GitHub Projects bắt buộc trường & nhãn nào? | Bắt buộc khớp `Start Date`, `Target Date` cho 23 Issues, `Due Date` cho 6 Milestones, và gắn nhãn **`critical-path`** (`#B60205`) cho các gói `TF = 0`. |
| 10 | Nếu sau khi nén, đường găng cũ ngắn hơn nhánh song song khác thì làm gì? | Phải **tính lại toàn bộ CPM** trên mạng mới để xác định đường găng mới (hoặc đồng găng), như nhóm đã kiểm chứng sau nén `1.5.2`: `1.5.3` rời CP (`TF = 5`), CP mới giữ `77 ngày`. |
