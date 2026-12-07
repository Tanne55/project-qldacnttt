# WBS 1.1.2 — Thiết Lập Môi Trường Phát Triển, Git Workflow & Docker Nền

- **Nhóm thực hiện:** `nhom01-66httt1`
- **Người phụ trách:** Phạm Anh Dũng (`2451160762` — Dev chính)
- **Mã WBS / Issue:** `WBS 1.1.2` · GitHub Issue `#2` (`Sprint 1` · `priority: must-have`)
- **Đề tài:** Hệ Thống Quản Lý Đồ Án Tốt Nghiệp Tích Hợp Mô Phỏng Và Đánh Giá Bảo Vệ Bằng LLM & RAG

---

## 1. Cấu Trúc Thư Mục Mã Nguồn Chuẩn (`nhom01-66httt1/src/`)

Kiến trúc mã nguồn được tổ chức tách biệt giữa **Core Web Backend** và **AI/RAG Service** theo yêu cầu phi chức năng `NF-07`:

```text
nhom01-66httt1/src/
├── .env.example                 # Mẫu biến môi trường (sao chép thành .env khi chạy local)
├── docker-compose.yml           # Cấu hình Docker Compose cho toàn bộ 6 dịch vụ nền
├── backend/                     # Core Web API (Node.js / Express — RBAC, quản lý ĐATN)
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       └── index.js
├── ai-service/                  # AI & RAG Service (Python / FastAPI — Parser, Vector, LLM)
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       └── main.py
├── frontend/                    # Web Responsive UI (Vite — giao diện 3 vai trò)
│   ├── Dockerfile
│   ├── package.json
│   ├── index.html
│   └── src/
│       └── main.js
└── database/                    # Lược đồ khởi tạo PostgreSQL
    └── init.sql
```

---

## 2. Quy Chuẩn Git Workflow Cho Nhóm (`nhom01-66httt1`)

### 2.1. Chiến lược nhánh (Branching Strategy)
- **Nhánh `main`:** Nhánh tích hợp của kho gốc. **Tuyệt đối không commit hoặc push trực tiếp vào `main`.**
- **Nhánh nhóm (`nhom01-66httt1`):** Nhánh làm việc chính của nhóm trên kho Fork `Tanne55/project-qldacnttt`.
- **Nhánh tính năng (tùy chọn khi phát triển code song song):** Khi triển khai tính năng lớn ở Sprint 2–6, có thể tách nhánh con từ `nhom01-66httt1` theo cú pháp:
  - `feat/<ten-tinh-nang>` (ví dụ: `feat/auth-rbac`, `feat/rag-pipeline`)
  - `fix/<mo-ta-loi>` (ví dụ: `fix/pdf-parser-timeout`)
  - Sau khi hoàn thành, tạo Pull Request vào `nhom01-66httt1` để thành viên khác review trước khi merge.

### 2.2. Định danh Git cá nhân bắt buộc
Mỗi thành viên thiết lập đúng họ tên thật và email trùng với tài khoản GitHub:

```bash
git config --global user.name "Ho va Ten Sinh Vien"
git config --global user.email "email_github@example.com"
```

### 2.3. Quy chuẩn thông điệp Commit (Commit Convention)
- **Cú pháp chung:** `<loai>(nhom01-66httt1): <mo-ta-ngan-gon>`
- **Các loại (`<loai>`):**
  - `docs`: Cập nhật hồ sơ quản lý dự án, tài liệu thiết kế, `danhsachnhom.md`, `README.md`.
  - `feat`: Thêm chức năng mới, API, màn hình, hoặc cấu hình hạ tầng mới.
  - `fix`: Sửa lỗi mã nguồn hoặc chỉnh sửa sai sót tài liệu.
  - `chore`: Cập nhật cấu hình dự án, Docker, CI, hoặc dọn dẹp mã nguồn.
  - `test`: Bổ sung Unit Test, Integration Test, AI Eval.
- **Liên kết Issue / Task:** Gắn mã nhiệm vụ hoặc Issue khi cần (ví dụ: `chore(nhom01-66httt1): [wbs-1.1.2] khoi tao docker-compose nen va cau truc src (#2)`).

### 2.4. Quy trình thao tác an toàn hằng ngày
```bash
# 1. Luôn chuyển sang nhánh nhóm và kéo bản mới nhất trước khi làm việc
git checkout nhom01-66httt1
git pull origin nhom01-66httt1

# 2. Chỉ chỉnh sửa tệp bên trong thư mục nhom01-66httt1/
# 3. Kiểm tra trạng thái tệp (không chạm vào tệp gốc ngoài thư mục nhóm)
git status

# 4. Stage đích danh thư mục nhóm (tuyệt đối không dùng git add . ở thư mục gốc)
git add nhom01-66httt1/

# 5. Commit theo đúng quy chuẩn
git commit -m "feat(nhom01-66httt1): mo ta ngan gon thay doi"

# 6. Đẩy lên kho Fork của nhóm
git push origin nhom01-66httt1
```

*(Nếu bị từ chối push do thành viên khác vừa đẩy trước, chạy `git pull --rebase origin nhom01-66httt1` rồi `git push origin nhom01-66httt1`.)*

### 2.5. Quy tắc kiểm soát tệp tin cấm commit
- Tuyệt đối không commit: `.env`, `.env.local`, khóa API thật, `node_modules/`, `venv/`, `.venv/`, `__pycache__/`, `dist/`, `build/`, tệp tạm Office (`~$*`), tệp nén lớn (`*.zip`, `*.rar`).

---

## 3. Hướng Dẫn Thiết Lập Môi Trường Dev & Chạy Docker Nền

### 3.1. Yêu cầu môi trường trên máy cá nhân
- **Git** `>= 2.40`
- **Docker Desktop** (hỗ trợ `docker compose` v2)
- *(Tùy chọn khi chạy trực tiếp không qua Docker)*: **Node.js `>= 20.x`** (Backend/Frontend) và **Python `>= 3.11`** (AI/RAG Service).

### 3.2. Danh sách 6 dịch vụ trong `src/docker-compose.yml`

| Dịch vụ (`service`) | Image / Công nghệ | Cổng mặc định | Vai trò trong kiến trúc |
| :--- | :--- | :---: | :--- |
| `postgres` | `postgres:16-alpine` | `5432` | CSDL quan hệ lưu người dùng, đợt ĐA, đề tài, phiên bản báo cáo, lịch sử thi |
| `redis` | `redis:7-alpine` | `6379` | Hàng đợi xử lý bóc tách/index tài liệu bất đồng bộ (`NF-01`) & giới hạn tốc độ |
| `qdrant` | `qdrant/qdrant:latest` | `6333`, `6334` | Vector Database lưu embedding báo cáo & Rubric, lọc cô lập theo `project_id` (`NF-03`) |
| `backend` | Node.js 20 + Express | `4000` | Core Web API (`F-01..F-06`) — healthcheck tại `/health` |
| `ai-service` | Python 3.11 + FastAPI | `8000` | AI/RAG Service (`F-08..F-15`, `F-18`) — healthcheck tại `/health`, Swagger tại `/docs` |
| `frontend` | Node.js 20 + Vite | `5173` | Ứng dụng Web Responsive cho 3 vai trò (`Student`, `Lecturer`, `Admin`) |

### 3.3. Các bước khởi chạy nhanh bằng Docker Compose
```bash
# 1. Di chuyển vào thư mục mã nguồn của nhóm
cd nhom01-66httt1/src

# 2. Tạo tệp biến môi trường cục bộ từ mẫu (không commit tệp .env)
cp .env.example .env
# (Trên Windows PowerShell: Copy-Item .env.example .env)

# 3. Khởi chạy toàn bộ 6 dịch vụ nền
docker compose up --build -d

# 4. Kiểm tra trạng thái container
docker compose ps

# 5. Kiểm tra healthcheck các dịch vụ ứng dụng
curl http://localhost:4000/health
curl http://localhost:8000/health
```

- Giao diện Frontend mở tại: `http://localhost:5173`
- Qdrant Dashboard mở tại: `http://localhost:6333/dashboard`
- Tài liệu API tự động của AI Service (Swagger): `http://localhost:8000/docs`

```bash
# Dừng toàn bộ dịch vụ khi kết thúc phiên làm việc
docker compose down
```
