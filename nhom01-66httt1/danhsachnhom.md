# Danh Sách Nhóm Và Phân Công Nhiệm Vụ

## 1. Thông Tin Chung

- **Tên nhóm:** [Điền tên nhóm theo định dạng: `<ten-nhom>-<ten-lop>`, ví dụ: `nhom01-65cntt1`]
- **Tên lớp học phần:** [Điền mã hoặc tên lớp học phần Quản Lý Dự Án CNTT]
- **Tên đề tài / dự án:** [Điền tên đề tài đồ án / dự án CNTT]
- **Giảng viên hướng dẫn:** [Điền tên giảng viên]

---

## 2. Danh Sách Thành Viên

| STT | Họ và Tên | Mã Sinh Viên | Lớp Sinh Hoạt | Vai Trò Trong Dự Án | Nhiệm Vụ Phân Công | Tỷ Lệ Đóng Góp (%) | Email |
| :-: | :--- | :-: | :-: | :--- | :--- | :-: | :--- |
| 1 | [Nguyễn Văn A] | [20210001] | [65CNTT1] | Nhóm trưởng (PM) | Lập Project Charter, WBS, quản lý tiến độ và điều phối nhóm | 100% | a@student.edu.vn |
| 2 | [Trần Thị B] | [20210002] | [65CNTT1] | Thành viên (BA) | Phân tích yêu cầu, quản lý phạm vi, xây dựng tài liệu đặc tả | 100% | b@student.edu.vn |
| 3 | [Lê Văn C] | [20210003] | [65CNTT1] | Thành viên (Dev/QA) | Ước lượng chi phí, quản lý rủi ro, kiểm thử và xây dựng demo | 100% | c@student.edu.vn |

---

## 3. Cấu Trúc Thư Mục Và Danh Mục Bàn Giao (Deliverables)

Toàn bộ hồ sơ quản lý dự án và mã nguồn (nếu có) phải được đặt trong thư mục nhóm theo cấu trúc khuyến nghị:

```text
<ten-nhom>-<ten-lop>/
├── danhsachnhom.md              # Tệp tin thông tin nhóm này
├── README.md                    # (Tùy chọn) Tổng quan dự án và hướng dẫn xem tài liệu/chạy demo
├── docs/                        # Hồ sơ quản lý dự án và báo cáo đồ án
│   ├── 01_project_charter/      # Tôn chỉ dự án, tuyên bố phạm vi
│   ├── 02_ke_hoach/             # WBS, biểu đồ Gantt (.mpp/.xlsx), kế hoạch chi phí và nhân lực
│   ├── 03_giam_sat_rui_ro/      # Sổ đăng ký rủi ro, biên bản họp, báo cáo tiến độ
│   └── baocao_doan.pdf          # Báo cáo tổng kết đồ án
└── src/                         # (Nếu có) Mã nguồn sản phẩm / prototype minh họa
    ├── backend/
    ├── frontend/
    └── database/
```

---

## 4. Hướng Dẫn Mở Tài Liệu Và Thực Thi Mã Nguồn (Nếu Có)

### 4.1. Công cụ và môi trường yêu cầu
- Công cụ quản lý dự án: [Ví dụ: Microsoft Project, Excel, Jira, Trello, Draw.io]
- Hệ điều hành (nếu có mã nguồn): [Ví dụ: Windows 10/11, Ubuntu 22.04]
- Nền tảng thực thi (nếu có mã nguồn): [Ví dụ: Node.js >= 18.x, Python >= 3.10, JDK >= 17]
- Cơ sở dữ liệu (nếu có mã nguồn): [Ví dụ: PostgreSQL 15, MySQL 8.0, MongoDB 6.0]

### 4.2. Các bước cài đặt và khởi chạy
1. Bước 1: Thiết lập cấu hình môi trường (sao chép tệp cấu hình mẫu và điền tham số).
2. Bước 2: Cài đặt các gói phụ thuộc.
3. Bước 3: Khởi chạy ứng dụng hoặc mở tệp kế hoạch dự án tương ứng.
