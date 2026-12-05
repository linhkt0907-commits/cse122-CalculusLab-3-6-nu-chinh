# CalculusLab – Demo Website

**Hệ thống hỗ trợ giảng dạy và học tập môn Toán cao cấp** (BTL-01 · CSE122)

Website demo dùng **HTML + CSS + JavaScript thuần**, không cần cài đặt thư viện hay chạy build.
Toàn bộ dữ liệu là **dữ liệu mẫu lưu trong trình duyệt** (localStorage) và được truy cập qua một lớp
"API giả lập" (`Api`) có độ trễ và Promise giống gọi server thật — nhóm có thể thay bằng `fetch()` sau này.

---

## 1. Cách chạy

Không mở trực tiếp file `.html` bằng double-click (một số trình duyệt chặn). Hãy chạy một local server:

**Cách A – VS Code:** cài extension *Live Server* → chuột phải `index.html` → **Open with Live Server**.

**Cách B – Python (có sẵn trên máy):**

```bash
cd dbefc4ae
python -m http.server 5500
```

Sau đó mở: <http://localhost:5500>

---

## 2. Tài khoản demo

Mật khẩu của **tất cả** tài khoản là `123456`.

| Vai trò | Email | Màn hình mặc định sau khi đăng nhập |
|---|---|---|
| Sinh viên | `student@calculuslab.edu.vn` | Bài giảng |
| Giảng viên | `teacher@calculuslab.edu.vn` | Bài tập & đề |
| Quản trị viên | `admin@calculuslab.edu.vn` | Bảng điều khiển |

Ở trang đăng nhập có 3 nút điền sẵn tài khoản, không cần gõ tay.

---

## 3. Các màn hình (24 trang)

### Khách (chưa đăng nhập)
| File | Nội dung |
|---|---|
| `index.html` | Trang chủ: hero có đồ thị tiếp tuyến chuyển động, giới thiệu 3 điểm nhấn, bài giảng nổi bật |
| `courses.html` | Danh sách khóa học + tìm kiếm/lọc + xem đề cương (chương & bài) |
| `gallery.html` | Thư viện đồ thị tương tác: click để mở, kéo thanh trượt x₀, bật tiếp tuyến / Riemann / diện tích |
| `login.html`, `register.html`, `forgot-password.html` | Đăng nhập, đăng ký (chờ duyệt), quên mật khẩu |
| `403.html`, `404.html` | Không đủ quyền / không tìm thấy trang |

### Sinh viên
| File | Nội dung |
|---|---|
| `lesson-view.html` | Học bài giảng, đồ thị tương tác trong bài, đánh dấu hoàn thành, ghi chú tự lưu |
| `practice.html` | Luyện tập + **xem lời giải từng bước** (Next/Prev, phím ← →) |
| `exam-taking.html` | Làm bài kiểm tra có đồng hồ đếm ngược, nộp bài, chấm điểm tự động |
| `flashcards.html` | **Flashcard công thức** lật 3D + quiz nhanh ngẫu nhiên |
| `my-progress.html` | Bảng điểm, biểu đồ điểm theo thời gian, tiến độ theo chương |

### Giảng viên
| File | Nội dung |
|---|---|
| `lesson-editor.html` | Soạn bài giảng, xem trước đồ thị trực tiếp, xuất bản / bản nháp |
| `assignment-manager.html` | CRUD bài tập & đề, lọc, đóng/mở bài |
| `grading.html` | Hàng đợi chấm bài, nhập điểm + nhận xét, xem đáp án tham khảo |
| `question-bank.html` | CRUD câu hỏi trắc nghiệm / tự luận, phân loại chủ đề & độ khó |
| `class-stats.html` | Biểu đồ phân bố điểm, hoạt động theo tuần, danh sách sinh viên cần hỗ trợ |

### Quản trị viên
| File | Nội dung |
|---|---|
| `admin-dashboard.html` | Tổng quan hệ thống, duyệt tài khoản nhanh, hoạt động gần đây |
| `admin-users.html` | Duyệt / từ chối / khóa tài khoản, đổi vai trò, CRUD người dùng |
| `admin-courses.html` | CRUD khóa học, quản lý chương ngay trong modal, lưu trữ khóa học |

### Dùng chung (mọi vai trò)
| File | Nội dung |
|---|---|
| `profile.html` | Xem/sửa hồ sơ, đổi mật khẩu (có kiểm tra dữ liệu) |
| `settings.html` | Đổi giao diện sáng/tối, tùy chọn thông báo, khôi phục dữ liệu mẫu |
| `notifications.html` | Danh sách thông báo theo vai trò, đánh dấu đã đọc |

---

## 4. Ba điểm nhấn sáng tạo (Mục 11)

1. **Đồ thị hàm số động (Canvas)** – `js/graph.js`
   Vẽ đồ thị, tiếp tuyến, tổng Riemann và diện tích tích phân; kéo thanh trượt để thấy đạo hàm thay đổi theo thời gian thực.
   Dùng ở: trang chủ, `gallery.html`, `lesson-view.html`, `lesson-editor.html`.
2. **Lời giải từng bước** – `practice.html`
   Mỗi bước có tiêu đề, giải thích và công thức; điều hướng bằng nút hoặc phím ← →.
3. **Flashcard công thức + quiz nhanh** – `flashcards.html`
   Lật thẻ 3D, đánh dấu đã thuộc, quiz trắc nghiệm ngẫu nhiên có phản hồi ngay.

---

## 5. Cấu trúc thư mục

```
dbefc4ae/
├── index.html, courses.html, gallery.html, ...   ← 24 trang
├── css/
│   ├── style.css          (design system: màu, nút, card, bảng, modal...)
│   └── responsive.css     (breakpoint 1180 / 1000 / 820 / 520px)
├── js/
│   ├── data.js            (SEED + Store + Api giả lập)
│   ├── main.js            (theme, Auth, topbar/sidebar, toast, modal, tiện ích)
│   ├── graph.js           (đồ thị Canvas tương tác)
│   └── charts.js          (biểu đồ đường / cột / vòng)
├── db.json                (bản dữ liệu mẫu dạng JSON để tham khảo)
└── README.md
```

Mỗi trang khai báo `data-page` trên `<body>`; `main.js` dựa vào đó để phân quyền, dựng menu và tiêu đề.
Logic riêng của trang nằm trong một thẻ `<script>` ở cuối file, chạy trong `App.ready(async () => { ... })`.

---

## 6. Dữ liệu giả lập hoạt động thế nào?

- `js/data.js` chứa object `SEED` (người dùng, khóa học, chương, bài giảng, bài tập, câu hỏi, bài nộp, flashcard, thông báo...).
- Lần đầu mở web, `Store.load()` copy `SEED` vào `localStorage` với khoá `calculuslab.db.v1`.
- `Api.list / get / add / update / remove` trả về Promise kèm độ trễ ~320ms, tự sinh `id` mới và lưu lại.
- Thử trạng thái rỗng/lỗi bằng URL: `?state=empty` hoặc `?state=error` (ví dụ `courses.html?state=error`).
- Muốn dựng lại dữ liệu: vào **Cài đặt → Khôi phục dữ liệu mẫu**, hoặc xoá khoá `calculuslab.db.v1` trong DevTools → Application → Local Storage.

> `db.json` chỉ là bản xuất dữ liệu mẫu để nhóm tham khảo khi thiết kế backend thật.

---

## 7. Gợi ý khi nhóm tự code lại

- Giữ nguyên cách đặt tên và luồng `App.ready` — code rất ít nhưng đủ rõ ràng để thay thế dần.
- Khi có backend: chỉ cần viết lại 5 hàm trong object `Api` (`list/get/add/update/remove`) thành `fetch()`.
- Màu sắc, bo góc, font nằm ở đầu `css/style.css` trong `:root` — đổi vài biến là đổi toàn bộ giao diện.
- Không dùng thư viện ngoài nên có thể mở DevTools và đọc trực tiếp từng dòng khi thuyết trình.
