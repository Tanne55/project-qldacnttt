# Danh Sách Nhóm Và Phân Công Nhiệm Vụ

## 1. Thông Tin Chung

- **Tên nhóm:** `nhom01-66httt1`
- **Tên lớp học phần:** 66HTTT1 - Quản lý dự án CNTT
- **Tên đề tài / dự án:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG
- **Giảng viên hướng dẫn:** TS. Đỗ Oanh Cường

---

## 2. Danh Sách Thành Viên

| STT | Họ và Tên       | Mã Sinh Viên | Lớp Sinh Hoạt | Vai Trò Trong Dự Án           | Nhiệm Vụ Phân Công                                                                                                                   | Tỷ Lệ Đóng Góp (%) | Email                         |
| :-: | :-------------- | :----------: | :-----------: | :---------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- | :----------------: | :---------------------------- |
|  1  | Nguyễn Duy Tân  |  2451160825  |    66HTTT1    | Nhóm trưởng (PM / BA / QA)    | Điều phối nhóm, phân tích yêu cầu (BA), lập tổng quan & mục tiêu, cấu trúc phân rã công việc (WBS), ma trận RACI, kiểm soát phạm vi và QA |        100%        | ngtanpqkg2020@gmail.com       |
|  2  | Phạm Anh Dũng   |  2451160762  |    66HTTT1    | Thành viên (Dev chính)        | Xây dựng tuyên bố phạm vi kỹ thuật, phân tích kiến trúc hệ thống (Core Web, AI/RAG Pipeline), phát triển lõi AI/RAG và đóng gói sản phẩm |        100%        | phamanhdungz1210@gmail.com    |
|  3  | Trịnh Quang Huy |  2451160792  |    66HTTT1    | Thành viên (UI/UX / Dev / QA) | Tham gia xây dựng tài liệu WBS, thiết kế giao diện (UI/UX), hỗ trợ phát triển giao diện & chức năng Core Web và kiểm thử chức năng     |        100%        | tocgiohuy@gmail.com           |
|  4  | Nguyễn Thế Luân |  2451160809  |    66HTTT1    | Thành viên (Dev / BA / Scope) | Phát triển phần mềm (Core Web Backend/Frontend) cùng Phạm Anh Dũng, phối hợp phân tích yêu cầu (SRS), kiểm soát phạm vi và chuẩn bị dữ liệu kiểm thử |        100%        | nguyentheluan200306@gmail.com |

---

## 3. Cấu Trúc Thư Mục Và Danh Mục Bàn Giao (Deliverables)

Toàn bộ hồ sơ quản lý dự án và khung mã nguồn nền tảng của nhóm được tổ chức thống nhất trong thư mục `nhom01-66httt1/`:

```text
nhom01-66httt1/
├── danhsachnhom.md                                      # Tệp tin thông tin nhóm, phân công và hướng dẫn chạy
├── README.md                                            # Tổng quan dự án và danh mục liên kết nhanh
├── docs/                                                # Hồ sơ quản lý dự án và tài liệu kỹ thuật chung
│   ├── 01_project_charter/
│   ├── 02_ke_hoach/
│   │   └── git_workflow_va_moi_truong_dev.md            # Quy chuẩn Git workflow & hướng dẫn Docker 6 dịch vụ
│   └── 03_giam_sat_rui_ro/
├── projects/                                            # Hồ sơ nộp bài theo từng nhiệm vụ học phần
│   └── 01-nckh/                                         # Dự án 01: Đề tài NCKH của nhóm
│       ├── 01-pham-vi-du-an/                            # Nhiệm vụ 01: Tổng quan, Phạm vi, WBS 3 cấp & RACI
│       │   ├── 01_tong_quan_va_muc_tieu.md
│       │   ├── 02_tuyen_bo_pham_vi.md
│       │   ├── 03_wbs_phan_ra_cong_viec.md
│       │   ├── 04_raci_va_kiem_soat_pham_vi.md
│       │   └── tai_lieu_nckh_goc/
│       │       └── Phan-tich-du-an-QLDA-LLM-RAG.md
│       ├── 02-github-projects/                          # Nhiệm vụ 02: Quản trị dự án trên GitHub Projects
│       │   ├── 01_cau_hinh_github_project.md
│       │   ├── 02_bang_anh_xa_wbs_issues.md
│       │   ├── 03_phan_cong_va_can_bang_tai.md
│       │   └── images/                                  # Ảnh chụp trực quan các Views & Issue mẫu
│       │       ├── board_view.png
│       │       ├── table_view.png
│       │       ├── milestones_view.png
│       │       └── issue_sample.png
│       ├── 03-uoc-luong-nguon-luc/                      # Nhiệm vụ 03: Ước lượng PERT & Đánh giá nguồn lực
│       │   ├── 01_co_cau_va_nang_luc_nguon_luc.md
│       │   ├── 02_bang_uoc_luong_pert_wbs.md
│       │   ├── 03_danh_gia_va_can_bang_nguon_luc.md
│       │   └── 04_checklist_kiem_tra_uoc_luong.md
│       ├── 04-lich-bieu-va-duong-gang/                  # Nhiệm vụ 04: Mạng PDM, Đường găng CPM & Gantt
│       │   ├── 01_quan_he_phu_thuoc_va_thoi_luong.md
│       │   ├── 02_mang_cong_viec_va_duong_gang_cpm.md
│       │   ├── 03_bieu_do_gantt_va_toi_uu_tien_do.md
│       │   ├── 04_checklist_kiem_tra_lich_bieu.md
│       │   └── images/
│       │       └── roadmap_baseline.png
│       └── 05-do-an-cuoi-ky/                            # Đồ án Cuối kỳ CSE392 (Baseline, EVM, QA/QC, HSMT, Đóng dự án)
│           ├── 01_tong_hop_du_an_va_baseline.md
│           ├── 02_chi_phi_evm_va_rui_ro.md
│           ├── 03_chat_luong_va_truyen_thong.md
│           ├── 04_ho_so_goi_thau_rut_gon.md
│           ├── 05_danh_gia_dong_du_an_va_checklist.md
│           ├── slide_bao_ve_cuoi_ky.pdf
│           └── images/
│               ├── board_final.png
│               └── roadmap_final.png
└── src/                                                 # Khung mã nguồn sản phẩm & Docker Compose 6 dịch vụ
    ├── .env.example                                     # Tệp mẫu cấu hình biến môi trường
    ├── docker-compose.yml                               # Cấu hình khởi chạy 6 container nền của hệ thống
    ├── backend/                                         # Core Web API (Node.js 20 / Express — cổng 4000)
    │   ├── Dockerfile
    │   ├── package.json
    │   └── src/
    │       └── index.js
    ├── ai-service/                                      # AI & RAG Service (Python 3.11 / FastAPI — cổng 8000)
    │   ├── Dockerfile
    │   ├── requirements.txt
    │   └── app/
    │       └── main.py
    ├── frontend/                                        # Ứng dụng Web Responsive UI (Vite — cổng 5173)
    │   ├── Dockerfile
    │   ├── package.json
    │   ├── index.html
    │   └── src/
    │       └── main.js
    └── database/                                        # Kịch bản khởi tạo lược đồ CSDL PostgreSQL 16
        └── init.sql
```

---

## 4. Hướng Dẫn Mở Tài Liệu Và Thực Thi Mã Nguồn

### 4.1. Công cụ và môi trường yêu cầu

- **Công cụ quản lý dự án & cộng tác:** Git (`>= 2.40`), GitHub Issues & Milestones (`https://github.com/Tanne55/project-qldacnttt/issues`), GitHub Projects Public (`https://github.com/users/Tanne55/projects/5`), VS Code.
- **Hệ điều hành hỗ trợ:** Windows 10/11 (kèm WSL2), Ubuntu 22.04 LTS hoặc macOS.
- **Nền tảng thực thi container (khuyến nghị):** Docker Desktop (hỗ trợ `docker compose` v2).
- **Nền tảng chạy trực tiếp (nếu không dùng Docker cho tầng ứng dụng):** Node.js `>= 20.x` (`backend`, `frontend`) và Python `>= 3.11` (`ai-service`).
- **Cơ sở dữ liệu & hạ tầng nền:** PostgreSQL `16-alpine` (`:5432`), Redis `7-alpine` (`:6379`), Qdrant Vector Database (`:6333`, `:6334`).

### 4.2. Các bước xem tài liệu và khởi chạy mã nguồn

#### A. Xem hồ sơ quản lý dự án
1. Chuyển sang nhánh `nhom01-66httt1` và mở thư mục `nhom01-66httt1/projects/01-nckh/`.
2. Xem lần lượt hồ sơ theo từng nhiệm vụ:
   - **Nhiệm vụ 01 (Phạm vi, WBS, RACI):** `01-pham-vi-du-an/`
   - **Nhiệm vụ 02 (GitHub Projects, Issues, Views):** `02-github-projects/` và bảng trực tuyến tại `https://github.com/users/Tanne55/projects/5`
   - **Nhiệm vụ 03 (Ước lượng PERT & Cân bằng nguồn lực):** `03-uoc-luong-nguon-luc/`
   - **Nhiệm vụ 04 (Lập lịch biểu, PDM/CPM & Gantt):** `04-lich-bieu-va-duong-gang/`
   - **Đồ án Cuối kỳ CSE392 (Baseline, EVM, Risk, QA/QC, HSMT & Đóng dự án):** `05-do-an-cuoi-ky/`

#### B. Cài đặt và khởi chạy khung mã nguồn (`src/`) bằng Docker Compose
```bash
# Bước 1: Di chuyển vào thư mục mã nguồn của nhóm
cd nhom01-66httt1/src

# Bước 2: Khởi tạo tệp cấu hình môi trường cục bộ từ tệp mẫu (tuyệt đối không commit tệp .env)
cp .env.example .env
# (Trên Windows PowerShell: Copy-Item .env.example .env)
# Điền LLM_API_KEY trong tệp .env khi cần gọi dịch vụ LLM/Embedding thật

# Bước 3: Dựng và khởi chạy toàn bộ 6 dịch vụ nền ở chế độ chạy ngầm
docker compose up --build -d

# Bước 4: Kiểm tra trạng thái container và các điểm cuối (endpoints)
docker compose ps
curl http://localhost:4000/health
curl http://localhost:8000/health
```

- **Giao diện Web Frontend (`Vite`):** `http://localhost:5173`
- **Core Web Backend Healthcheck (`Express`):** `http://localhost:4000/health`
- **AI/RAG Service Swagger UI (`FastAPI`):** `http://localhost:8000/docs`
- **Qdrant Vector DB Dashboard:** `http://localhost:6333/dashboard`
- **Dừng hệ thống sau khi kiểm thử:** chạy `docker compose down` tại thư mục `nhom01-66httt1/src`.
