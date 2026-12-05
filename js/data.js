/* ============================================================
   CalculusLab – Dữ liệu giả lập (mock data)
   ------------------------------------------------------------
   • Toàn bộ dữ liệu nằm trong 1 object SEED.
   • Lần chạy đầu, dữ liệu được ghi vào localStorage.
   • Api.* hoạt động giống gọi API thật: trả Promise + có độ trễ,
     nên trang hiển thị được trạng thái "đang tải".
   • Muốn dựng lại dữ liệu: mở settings.html hoặc gõ
     localStorage.removeItem('calculuslab.db.v1') trong Console.
   ============================================================ */

const STORE_KEY = 'calculuslab.db.v1';

const SEED = {
  users: [
    { id: 1, name: 'Phạm Quốc Hưng', email: 'admin@calculuslab.edu.vn', password: '123456', role: 'admin', status: 'active', code: 'ADMIN01', joinedAt: '2025-08-12', lastLogin: '2026-11-30 08:12' },
    { id: 2, name: 'TS. Nguyễn Minh Anh', email: 'teacher@calculuslab.edu.vn', password: '123456', role: 'teacher', status: 'active', code: 'GV0042', joinedAt: '2025-08-15', lastLogin: '2026-11-30 07:45' },
    { id: 3, name: 'Trần Bảo Long', email: 'student@calculuslab.edu.vn', password: '123456', role: 'student', status: 'active', code: '2551100001', joinedAt: '2026-09-05', lastLogin: '2026-11-30 21:03' },
    { id: 4, name: 'Lê Thu Hà', email: 'thuha@student.edu.vn', password: '123456', role: 'student', status: 'active', code: '2551100012', joinedAt: '2026-09-05', lastLogin: '2026-11-29 19:40' },
    { id: 5, name: 'Võ Gia Hân', email: 'giahan@student.edu.vn', password: '123456', role: 'student', status: 'pending', code: '2551100026', joinedAt: '2026-11-28', lastLogin: '—' },
    { id: 6, name: 'Đặng Nhật Nam', email: 'nhatnam@student.edu.vn', password: '123456', role: 'student', status: 'active', code: '2551100033', joinedAt: '2026-09-06', lastLogin: '2026-11-30 16:22' },
    { id: 7, name: 'Bùi Khánh Vy', email: 'khanhvy@student.edu.vn', password: '123456', role: 'student', status: 'pending', code: '2551100047', joinedAt: '2026-11-29', lastLogin: '—' },
    { id: 8, name: 'Hoàng Anh Tuấn', email: 'anhtuan@student.edu.vn', password: '123456', role: 'student', status: 'locked', code: '2551100055', joinedAt: '2026-09-07', lastLogin: '2026-11-10 09:02' },
    { id: 9, name: 'Ngô Thị Mai', email: 'thimai@student.edu.vn', password: '123456', role: 'student', status: 'active', code: '2551100061', joinedAt: '2026-09-08', lastLogin: '2026-11-27 20:10' },
    { id: 10, name: 'ThS. Trần Văn Hòa', email: 'vanhoa@calculuslab.edu.vn', password: '123456', role: 'teacher', status: 'rejected', code: 'GV0051', joinedAt: '2026-11-25', lastLogin: '—' }
  ],

  courses: [
    { id: 1, code: 'MAT101', title: 'Giải tích 1', semester: 'Học kỳ I · 2026–2027', status: 'active', lessonCount: 8, studentCount: 1, description: 'Giới hạn, đạo hàm, tích phân và ứng dụng. Học liệu có đồ thị tương tác.', chapters: 4, icon: '∫' },
    { id: 2, code: 'MAT102', title: 'Giải tích 2', semester: 'Học kỳ II · 2026–2027', status: 'active', lessonCount: 2, studentCount: 1, description: 'Tích phân bội, phương trình vi phân và chuỗi hàm.', chapters: 2, icon: '∂' },
    { id: 3, code: 'MAT101', title: 'Giải tích 1 (lưu trữ)', semester: 'Học kỳ I · 2025–2026', status: 'archived', lessonCount: 8, studentCount: 0, description: 'Bản lưu trữ của học kỳ trước, chỉ đọc.', chapters: 4, icon: 'Σ' }
  ],

  chapters: [
    { id: 1, courseId: 1, title: 'Giới hạn & liên tục', order: 1 },
    { id: 2, courseId: 1, title: 'Đạo hàm & ứng dụng', order: 2 },
    { id: 3, courseId: 1, title: 'Tích phân', order: 3 },
    { id: 4, courseId: 1, title: 'Chuỗi số', order: 4 },
    { id: 5, courseId: 2, title: 'Tích phân bội', order: 1 },
    { id: 6, courseId: 2, title: 'Phương trình vi phân', order: 2 }
  ],

  lessons: [
    {
      id: 1, courseId: 1, chapterId: 1, order: 1, title: 'Giới hạn hàm số', status: 'published',
      hasGraph: true, graphFn: 'sin', duration: 18,
      summary: 'Hiểu giới hạn qua đồ thị: khi x tiến gần a thì f(x) tiến về đâu.',
      content: [
        { type: 'text', text: 'Giới hạn mô tả hành vi của hàm số khi biến tiến gần một điểm. Thay vì tính giá trị tại điểm đó, ta quan sát xu hướng.' },
        { type: 'formula', text: 'lim(x→a) f(x) = L' },
        { type: 'text', text: 'Trên đồ thị, nếu hai phía trái và phải của a cùng "hội tụ" về một độ cao L thì giới hạn tồn tại và bằng L.' },
        { type: 'graph' }
      ]
    },
    {
      id: 2, courseId: 1, chapterId: 1, order: 2, title: 'Hàm số liên tục', status: 'published',
      hasGraph: false, duration: 15,
      summary: 'Ba điều kiện để hàm liên tục tại một điểm và các dạng gián đoạn.',
      content: [
        { type: 'text', text: 'Hàm số liên tục tại a khi f(a) xác định, giới hạn tồn tại và giới hạn bằng f(a).' },
        { type: 'formula', text: 'lim(x→a) f(x) = f(a)' }
      ]
    },
    {
      id: 3, courseId: 1, chapterId: 2, order: 1, title: 'Định nghĩa đạo hàm', status: 'published',
      hasGraph: true, graphFn: 'quadratic', duration: 22,
      summary: 'Đạo hàm là giới hạn của tỉ số gia, hình học là hệ số góc tiếp tuyến.',
      content: [
        { type: 'text', text: 'Đạo hàm tại x₀ là tốc độ thay đổi tức thời. Hãy tưởng tượng cát tuyến qua hai điểm trên đồ thị; khi điểm thứ hai tiến sát điểm thứ nhất, cát tuyến trở thành tiếp tuyến.' },
        { type: 'formula', text: "f'(x₀) = lim(Δx→0) [f(x₀+Δx) − f(x₀)] / Δx" },
        { type: 'callout', text: 'Kéo thanh trượt x₀ ở đồ thị bên dưới: tiếp tuyến xoay theo, và hệ số góc k chính là f′(x₀).' },
        { type: 'graph' }
      ]
    },
    {
      id: 4, courseId: 1, chapterId: 2, order: 2, title: 'Quy tắc tính đạo hàm', status: 'published',
      hasGraph: false, duration: 20,
      summary: 'Đạo hàm tổng, hiệu, tích, thương và hàm hợp.',
      content: [
        { type: 'formula', text: '(u·v)′ = u′v + uv′' },
        { type: 'formula', text: '(u/v)′ = (u′v − uv′) / v²' },
        { type: 'text', text: 'Quy tắc hàm hợp là công cụ dùng nhiều nhất khi tính đạo hàm của sin(2x), e^(3x)…' }
      ]
    },
    {
      id: 5, courseId: 1, chapterId: 2, order: 3, title: 'Tiếp tuyến & vi phân', status: 'draft',
      hasGraph: true, graphFn: 'cubic', duration: 16,
      summary: 'Phương trình tiếp tuyến và xấp xỉ tuyến tính.',
      content: [
        { type: 'text', text: 'Tiếp tuyến tại x₀ có phương trình y = f(x₀) + f′(x₀)(x − x₀).' }
      ]
    },
    {
      id: 6, courseId: 1, chapterId: 3, order: 1, title: 'Tích phân xác định', status: 'published',
      hasGraph: true, graphFn: 'cubic', duration: 24,
      summary: 'Diện tích dưới đường cong và tổng Riemann.',
      content: [
        { type: 'text', text: 'Tích phân xác định là giới hạn của tổng diện tích các hình chữ nhật khi số hình tăng lên vô hạn.' },
        { type: 'formula', text: '∫ₐᵇ f(x) dx = lim(n→∞) Σ f(xᵢ)·Δx' },
        { type: 'graph' }
      ]
    },
    {
      id: 7, courseId: 1, chapterId: 3, order: 2, title: 'Tích phân từng phần', status: 'published',
      hasGraph: false, duration: 19,
      summary: 'Công thức ∫udv = uv − ∫vdu và cách chọn u, dv.',
      content: [
        { type: 'formula', text: '∫ u dv = u·v − ∫ v du' }
      ]
    },
    {
      id: 8, courseId: 1, chapterId: 4, order: 1, title: 'Chuỗi số & tiêu chuẩn hội tụ', status: 'draft',
      hasGraph: false, duration: 21,
      summary: 'Chuỗi p, chuỗi hình học và các tiêu chuẩn so sánh.',
      content: [
        { type: 'formula', text: 'Σ 1/nᵖ hội tụ khi p > 1' }
      ]
    },
    {
      id: 9, courseId: 2, chapterId: 5, order: 1, title: 'Tích phân hai lớp', status: 'published',
      hasGraph: false, duration: 26, summary: 'Đổi thứ tự lấy tích phân, toạ độ cực.', content: []
    },
    {
      id: 10, courseId: 2, chapterId: 6, order: 1, title: 'Phương trình vi phân cấp 1', status: 'published',
      hasGraph: false, duration: 23, summary: 'Tách biến, tuyến tính cấp 1.', content: []
    }
  ],

  assignments: [
    { id: 1, lessonId: 1, courseId: 1, title: 'Bài tập giới hạn', type: 'trac_nghiem', difficulty: 'trung_binh', dueDate: '2026-12-10', status: 'open', questionIds: [1, 5], submissions: 26 },
    { id: 2, lessonId: 3, courseId: 1, title: 'Đạo hàm cơ bản', type: 'tu_luan', difficulty: 'de', dueDate: '2026-12-05', status: 'open', questionIds: [2, 3], submissions: 22 },
    { id: 3, lessonId: 6, courseId: 1, title: 'Tích phân xác định', type: 'trac_nghiem', difficulty: 'kho', dueDate: '2026-12-18', status: 'open', questionIds: [4, 7], submissions: 9 },
    { id: 4, lessonId: 7, courseId: 1, title: 'Tích phân từng phần', type: 'tu_luan', difficulty: 'kho', dueDate: '2026-12-20', status: 'draft', questionIds: [7], submissions: 0 },
    { id: 5, lessonId: 4, courseId: 1, title: 'Quy tắc đạo hàm', type: 'trac_nghiem', difficulty: 'de', dueDate: '2026-11-15', status: 'closed', questionIds: [3, 6], submissions: 30 }
  ],

  exams: [
    { id: 1, courseId: 1, title: 'Kiểm tra giữa kỳ – Giải tích 1', duration: 15, questionIds: [1, 2, 3, 4, 5], status: 'open', openAt: '10/12/2026 08:00' },
    { id: 2, courseId: 1, title: 'Ôn tập chương 2', duration: 10, questionIds: [2, 6], status: 'closed', openAt: '20/11/2026 08:00' }
  ],

  questions: [
    {
      id: 1, topic: 'Giới hạn', type: 'trac_nghiem', difficulty: 'trung_binh',
      content: 'Tính lim(x→2) (x² − 4)/(x − 2).',
      options: ['0', '2', '4', 'Không tồn tại'], answer: 2,
      explanation: '(x²−4)/(x−2) = x+2 với x≠2, nên giới hạn bằng 2+2 = 4.'
    },
    {
      id: 2, topic: 'Đạo hàm', type: 'trac_nghiem', difficulty: 'de',
      content: 'Cho f(x) = x³ − 3x. Giá trị f′(1) bằng:',
      options: ['−3', '0', '3', '6'], answer: 1,
      explanation: 'f′(x) = 3x² − 3 ⇒ f′(1) = 3 − 3 = 0.'
    },
    {
      id: 3, topic: 'Đạo hàm', type: 'trac_nghiem', difficulty: 'de',
      content: 'Đạo hàm của sin x là:',
      options: ['−sin x', 'cos x', '−cos x', 'tan x'], answer: 1,
      explanation: '(sin x)′ = cos x.'
    },
    {
      id: 4, topic: 'Tích phân', type: 'trac_nghiem', difficulty: 'trung_binh',
      content: 'Tính ∫₀¹ 2x dx.',
      options: ['0', '0.5', '1', '2'], answer: 2,
      explanation: 'Nguyên hàm của 2x là x², nên tích phân bằng 1² − 0² = 1.'
    },
    {
      id: 5, topic: 'Giới hạn', type: 'trac_nghiem', difficulty: 'kho',
      content: 'Tính lim(x→0) (sin x)/x.',
      options: ['0', '1', 'π', 'Không tồn tại'], answer: 1,
      explanation: 'Đây là giới hạn cơ bản lim(sin x)/x = 1 khi x→0.'
    },
    {
      id: 6, topic: 'Đạo hàm', type: 'trac_nghiem', difficulty: 'trung_binh',
      content: 'Đạo hàm của f(x) = e^(2x) là:',
      options: ['e^(2x)', '2e^(2x)', 'e^x', '2x·e^(2x)'], answer: 1,
      explanation: 'Theo quy tắc hàm hợp: (e^(2x))′ = 2e^(2x).'
    },
    {
      id: 7, topic: 'Tích phân', type: 'tu_luan', difficulty: 'kho',
      content: 'Tính ∫ x·eˣ dx bằng phương pháp tích phân từng phần.',
      options: [], answer: 'e^x(x-1)+C',
      explanation: 'Đặt u = x, dv = eˣdx ⇒ du = dx, v = eˣ. Kết quả eˣ(x − 1) + C.'
    },
    {
      id: 8, topic: 'Chuỗi số', type: 'trac_nghiem', difficulty: 'trung_binh',
      content: 'Chuỗi Σ 1/n² (n từ 1 đến ∞):',
      options: ['Phân kỳ', 'Hội tụ', 'Bằng 1', 'Bằng 0'], answer: 1,
      explanation: 'Chuỗi p hội tụ khi p > 1; ở đây p = 2 nên chuỗi hội tụ.'
    }
  ],

  solutions: {
    7: {
      problem: 'Tính I = ∫ x·eˣ dx',
      steps: [
        { title: 'Chọn u và dv', text: 'Theo quy tắc LIATE, chọn phần đa thức làm u để khi đạo hàm trở nên đơn giản hơn.', formula: 'u = x ,  dv = eˣ dx' },
        { title: 'Tính du và v', text: 'Đạo hàm u và nguyên hàm dv.', formula: 'du = dx ,  v = eˣ' },
        { title: 'Áp dụng công thức từng phần', text: 'Thay vào ∫u dv = uv − ∫v du.', formula: 'I = x·eˣ − ∫ eˣ dx' },
        { title: 'Tính tích phân còn lại', text: 'Nguyên hàm của eˣ là eˣ.', formula: 'I = x·eˣ − eˣ + C' },
        { title: 'Rút gọn & kết luận', text: 'Đặt eˣ làm nhân tử chung và kiểm tra bằng cách đạo hàm lại.', formula: 'I = eˣ(x − 1) + C' }
      ]
    },
    1: {
      problem: 'Tính L = lim(x→2) (x² − 4)/(x − 2)',
      steps: [
        { title: 'Thay trực tiếp', text: 'Thay x = 2 ta được 0/0 — dạng vô định, cần biến đổi.', formula: '(4 − 4)/(2 − 2) = 0/0' },
        { title: 'Phân tích tử thức', text: 'Dùng hằng đẳng thức hiệu hai bình phương.', formula: 'x² − 4 = (x − 2)(x + 2)' },
        { title: 'Rút gọn', text: 'Với x ≠ 2, chia cả tử và mẫu cho (x − 2).', formula: '(x − 2)(x + 2)/(x − 2) = x + 2' },
        { title: 'Lấy giới hạn', text: 'Hàm rút gọn liên tục tại x = 2 nên thay trực tiếp.', formula: 'L = 2 + 2 = 4' }
      ]
    },
    4: {
      problem: 'Tính J = ∫₀¹ 2x dx',
      steps: [
        { title: 'Tìm nguyên hàm', text: 'Nguyên hàm của 2x là x².', formula: 'F(x) = x²' },
        { title: 'Áp dụng Newton–Leibniz', text: 'Tích phân bằng F(b) − F(a).', formula: 'J = F(1) − F(0)' },
        { title: 'Tính giá trị', text: 'Thay số và kết luận.', formula: 'J = 1 − 0 = 1' }
      ]
    }
  },

  submissions: [
    { id: 1, studentId: 3, studentName: 'Trần Bảo Long', assignmentId: 2, assignmentTitle: 'Đạo hàm cơ bản', submittedAt: '2026-11-20 21:14', score: 8, status: 'graded', answer: 'f(x) = x³ − 3x ⇒ f′(x) = 3x² − 3. Tại x = 1: f′(1) = 0.', comment: 'Trình bày tốt, thiếu bước kết luận ý nghĩa hình học.' },
    { id: 2, studentId: 3, studentName: 'Trần Bảo Long', assignmentId: 1, assignmentTitle: 'Bài tập giới hạn', submittedAt: '2026-11-12 19:02', score: 6.5, status: 'graded', answer: 'Câu 1: 4. Câu 5: 1.', comment: 'Sai một câu do nhầm dạng vô định.' },
    { id: 3, studentId: 3, studentName: 'Trần Bảo Long', assignmentId: 3, assignmentTitle: 'Tích phân xác định', submittedAt: '2026-11-28 20:40', score: null, status: 'pending', answer: 'Đã nộp bài làm tay dạng ảnh (bai-lam.jpg).', comment: '' },
    { id: 4, studentId: 4, studentName: 'Lê Thu Hà', assignmentId: 2, assignmentTitle: 'Đạo hàm cơ bản', submittedAt: '2026-11-21 08:30', score: null, status: 'pending', answer: 'f′(x) = 3x² − 3, f′(1) = 0.', comment: '' },
    { id: 5, studentId: 5, studentName: 'Võ Gia Hân', assignmentId: 2, assignmentTitle: 'Đạo hàm cơ bản', submittedAt: '2026-11-22 14:05', score: null, status: 'pending', answer: 'Em chưa chắc phần quy tắc hàm hợp, nhờ thầy xem giúp ạ.', comment: '' },
    { id: 6, studentId: 6, studentName: 'Đặng Nhật Nam', assignmentId: 1, assignmentTitle: 'Bài tập giới hạn', submittedAt: '2026-11-11 22:18', score: 9, status: 'graded', answer: 'Câu 1: 4. Câu 5: 1. Giải thích rõ dạng 0/0.', comment: 'Rất tốt.' },
    { id: 7, studentId: 3, studentName: 'Trần Bảo Long', assignmentId: 5, assignmentTitle: 'Quy tắc đạo hàm', submittedAt: '2026-11-09 18:44', score: 9.5, status: 'graded', answer: 'cos x, 2e^(2x).', comment: 'Chính xác.' },
    { id: 8, studentId: 3, studentName: 'Trần Bảo Long', assignmentTitle: 'Kiểm tra giữa kỳ', assignmentId: 1, submittedAt: '2026-11-05 09:15', score: 7, status: 'graded', answer: 'Bài kiểm tra 15 phút.', comment: 'Cần cải thiện tốc độ.' },
    { id: 9, studentId: 6, studentName: 'Đặng Nhật Nam', assignmentId: 2, assignmentTitle: 'Đạo hàm cơ bản', submittedAt: '2026-11-30 10:12', score: null, status: 'pending', answer: 'f′(x) = 3x² − 3; f′(1) = 0; tiếp tuyến y = 0.', comment: '' },
    { id: 10, studentId: 4, studentName: 'Lê Thu Hà', assignmentId: 3, assignmentTitle: 'Tích phân xác định', submittedAt: '2026-11-27 21:30', score: 4, status: 'graded', answer: 'Đáp án chọn B, C.', comment: 'Sai câu 7 — chưa nắm tích phân từng phần.' }
  ],

  students: [
    { id: 3, name: 'Trần Bảo Long', code: '2551100001', className: 'CSE122.01', progress: 68, avg: 7.6, lastActive: '30/11/2026 21:03', weak: false },
    { id: 4, name: 'Lê Thu Hà', code: '2551100012', className: 'CSE122.01', progress: 54, avg: 6.4, lastActive: '29/11/2026 19:40', weak: false },
    { id: 6, name: 'Đặng Nhật Nam', code: '2551100033', className: 'CSE122.02', progress: 81, avg: 8.3, lastActive: '30/11/2026 16:22', weak: false },
    { id: 9, name: 'Ngô Thị Mai', code: '2551100061', className: 'CSE122.02', progress: 22, avg: 4.1, lastActive: '27/11/2026 20:10', weak: true },
    { id: 5, name: 'Võ Gia Hân', code: '2551100026', className: 'CSE122.01', progress: 12, avg: 3.5, lastActive: '28/11/2026 14:05', weak: true },
    { id: 8, name: 'Hoàng Anh Tuấn', code: '2551100055', className: 'CSE122.02', progress: 35, avg: 5.2, lastActive: '10/11/2026 09:02', weak: true }
  ],

  flashcards: [
    { id: 1, tag: 'Đạo hàm', front: '(xⁿ)′ = ?', back: 'n·x^(n−1)', example: 'Ví dụ: (x⁵)′ = 5x⁴' },
    { id: 2, tag: 'Đạo hàm', front: '(sin x)′ = ?', back: 'cos x', example: 'Hàm hợp: (sin 3x)′ = 3cos 3x' },
    { id: 3, tag: 'Đạo hàm', front: '(eˣ)′ = ?', back: 'eˣ', example: 'Tổng quát: (e^u)′ = u′·e^u' },
    { id: 4, tag: 'Đạo hàm', front: 'Quy tắc tích: (u·v)′ = ?', back: 'u′v + uv′', example: '(x·sin x)′ = sin x + x cos x' },
    { id: 5, tag: 'Tích phân', front: '∫ xⁿ dx = ? (n ≠ −1)', back: 'x^(n+1)/(n+1) + C', example: '∫ x² dx = x³/3 + C' },
    { id: 6, tag: 'Tích phân', front: '∫ (1/x) dx = ?', back: 'ln|x| + C', example: 'Nhớ dấu giá trị tuyệt đối.' },
    { id: 7, tag: 'Tích phân', front: 'Công thức từng phần', back: '∫u dv = uv − ∫v du', example: '∫x·eˣdx = eˣ(x−1) + C' },
    { id: 8, tag: 'Giới hạn', front: 'lim(sin x)/x khi x→0', back: '1', example: 'Dùng để tính lim(tan x)/x.' },
    { id: 9, tag: 'Giới hạn', front: 'lim(1 + 1/n)ⁿ khi n→∞', back: 'e ≈ 2,718', example: 'Cơ sở định nghĩa số e.' },
    { id: 10, tag: 'Chuỗi', front: 'Σ 1/nᵖ hội tụ khi nào?', back: 'p > 1', example: 'Σ1/n phân kỳ (p = 1), Σ1/n² hội tụ.' }
  ],

  notifications: [
    { id: 1, type: 'assignment', title: 'Bài tập mới: Tích phân xác định', text: 'TS. Nguyễn Minh Anh vừa giao bài tập, hạn nộp 18/12/2026.', time: '2 giờ trước', read: false, role: 'student' },
    { id: 2, type: 'grading', title: 'Bài nộp đã được chấm', text: 'Bài "Đạo hàm cơ bản" của bạn được 8.0 điểm kèm nhận xét.', time: '1 ngày trước', read: false, role: 'student' },
    { id: 3, type: 'system', title: 'Bảo trì hệ thống', text: 'Hệ thống bảo trì 23:00–23:30 ngày 05/12/2026.', time: '2 ngày trước', read: true, role: 'all' },
    { id: 4, type: 'submission', title: '3 bài nộp mới cần chấm', text: 'Lớp CSE122.01 vừa nộp bài "Đạo hàm cơ bản".', time: '30 phút trước', read: false, role: 'teacher' },
    { id: 5, type: 'user', title: '2 tài khoản chờ duyệt', text: 'Võ Gia Hân và Bùi Khánh Vy đăng ký tài khoản sinh viên.', time: '4 giờ trước', read: false, role: 'admin' },
    { id: 6, type: 'system', title: 'Sao lưu dữ liệu thành công', text: 'Bản sao lưu tự động lúc 02:00 hôm nay.', time: '9 giờ trước', read: true, role: 'admin' }
  ],

  activities: [
    { icon: 'user', text: 'Võ Gia Hân đăng ký tài khoản sinh viên', time: '10 phút trước' },
    { icon: 'check', text: 'TS. Nguyễn Minh Anh chấm 3 bài tập', time: '35 phút trước' },
    { icon: 'book', text: 'Bài giảng "Tích phân xác định" được xuất bản', time: '2 giờ trước' },
    { icon: 'clip', text: 'Đặng Nhật Nam nộp bài "Đạo hàm cơ bản"', time: '3 giờ trước' },
    { icon: 'alert', text: 'Ngô Thị Mai bị gắn nhãn cần hỗ trợ', time: '5 giờ trước' }
  ],

  weeklyActivity: { labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], lessons: [18, 24, 21, 30, 27, 12, 9], submissions: [12, 18, 15, 22, 19, 8, 6] },

  gallery: [
    { id: 1, title: 'f(x) = sin x', desc: 'Quan sát tiếp tuyến chạy dọc đường cong.', fn: 'sin', topic: 'Lượng giác' },
    { id: 2, title: 'f(x) = x²', desc: 'Parabol — đạo hàm tuyến tính theo x.', fn: 'quadratic', topic: 'Đa thức' },
    { id: 3, title: 'f(x) = x³ − 3x', desc: 'Hai điểm cực trị, tiếp tuyến nằm ngang.', fn: 'cubic', topic: 'Đa thức' },
    { id: 4, title: 'f(x) = eˣ', desc: 'Hàm mũ — đạo hàm bằng chính nó.', fn: 'exp', topic: 'Hàm mũ' }
  ]
};

/* ---------- Kho lưu trữ localStorage ---------- */
const Store = {
  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Dữ liệu local bị lỗi, dựng lại từ SEED.', e);
    }
    const fresh = JSON.parse(JSON.stringify(SEED));
    localStorage.setItem(STORE_KEY, JSON.stringify(fresh));
    return fresh;
  },
  save(db) {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
  },
  reset() {
    localStorage.removeItem(STORE_KEY);
    return this.load();
  }
};

/* ---------- Giả lập trạng thái rỗng / lỗi qua URL ---------- */
const Demo = {
  state() {
    const v = new URLSearchParams(location.search).get('state');
    return v === 'empty' || v === 'error' ? v : '';
  }
};

/* ---------- Lớp API giả lập ---------- */
const Api = {
  _delay(ms = 320) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  },

  async list(name) {
    await this._delay();
    const demo = Demo.state();
    if (demo === 'error') throw new Error('Không kết nối được máy chủ dữ liệu. Vui lòng thử lại.');
    if (demo === 'empty') return [];
    return Store.load()[name] || [];
  },

  async get(name, id) {
    await this._delay(200);
    const row = (Store.load()[name] || []).find((x) => x.id === Number(id));
    return row || null;
  },

  async add(name, item) {
    await this._delay(260);
    const db = Store.load();
    const list = db[name] || [];
    const nextId = list.reduce((m, x) => Math.max(m, x.id), 0) + 1;
    const row = { id: nextId, ...item };
    list.unshift(row);
    db[name] = list;
    Store.save(db);
    return row;
  },

  async update(name, id, patch) {
    await this._delay(240);
    const db = Store.load();
    const list = db[name] || [];
    const i = list.findIndex((x) => x.id === Number(id));
    if (i === -1) throw new Error('Không tìm thấy bản ghi cần cập nhật.');
    list[i] = { ...list[i], ...patch };
    db[name] = list;
    Store.save(db);
    return list[i];
  },

  async remove(name, id) {
    await this._delay(200);
    const db = Store.load();
    db[name] = (db[name] || []).filter((x) => x.id !== Number(id));
    Store.save(db);
    return true;
  }
};
