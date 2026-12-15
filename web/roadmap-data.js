/**
 * CẬP NHẬT DỮ LIỆU TẠI ĐÂY (GitHub Web hoặc VS Code -> chạy .\scripts\publish.ps1)
 * - Thêm tài nguyên mới: thêm 1 object vào mảng `resources` bên dưới.
 * - Mọi đường dẫn nội bộ tính từ gốc repository (vd: "tai-lieu-huy-forum-pdf/...", "Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf").
 * - Sửa trực tiếp trên GitHub Web: https://github.com/lmsang372k6-spec/ielts-self-study/edit/main/web/roadmap-data.js
 */
window.IELTS_ROADMAP_DATA = {
  meta: {
    title: "Lộ Trình Tiếng Anh Bản Chất → IELTS Academic 6.0–6.5",
    subtitle: "Hệ thống học tập 12 tháng thiết kế theo tư duy logic cho sinh viên Công nghệ",
    targetSummary: "3.5–4.5 → 6.0–6.5 đều 4 kỹ năng (Listening ≥ 6.5, Reading ≥ 6.5, Writing ≥ 6.0, Speaking ≥ 6.0)",
    dailyBudget: "1h – 1h30/ngày linh động theo 3 mức năng lượng",
    splitRatio: "50% Tiếng Anh Thuần (6 tháng đầu) + 50% Chuyển hóa & Thực chiến IELTS (6 tháng sau)",
    masterPdfHref: "Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf",
    repoUrl: "https://github.com/lmsang372k6-spec/ielts-self-study",
    liveUrl: "https://lmsang372k6-spec.github.io/ielts-self-study/",
    editDataUrl: "https://github.com/lmsang372k6-spec/ielts-self-study/edit/main/web/roadmap-data.js",
    lastUpdated: "2026-12-15"
  },

  guides: [
    { id: "guide-readme", title: "Bản đồ tổng quan 3 lớp & Khởi động 15p", file: "README.md", role: "Tổng quan hệ thống", href: "README.md" },
    { id: "guide-01", title: "01 — Lộ trình 12 tháng (4 Khóa & Cổng chuyển Khóa)", file: "01-lo-trinh-12-thang-tu-3.5-den-6.5.md", role: "Xương sống lộ trình", href: "01-lo-trinh-12-thang-tu-3.5-den-6.5.md" },
    { id: "guide-02", title: "02 — Nghiên cứu 5 Web IELTS & Kênh Huy Forum", file: "02-nghien-cuu-5-web-va-he-sinh-thai-huy-forum.md", role: "Chọn đúng web 0đ", href: "02-nghien-cuu-5-web-va-he-sinh-thai-huy-forum.md" },
    { id: "guide-03", title: "03 — Thư viện Input 75/25 & Nguồn Từ Vựng Flashcard", file: "03-nguon-tai-lieu-4-ky-nang-va-giai-tri-ai-doi-song.md", role: "AI 40% + Đời sống 60%", href: "03-nguon-tai-lieu-4-ky-nang-va-giai-tri-ai-doi-song.md" },
    { id: "guide-04", title: "04 — Kiến trúc Gemini Web, 4 NotebookLM & Rào chắn AI", file: "04-ai-teacher-notebooklm-playbook.md", role: "Vận hành AI chuẩn", href: "04-ai-teacher-notebooklm-playbook.md" },
    { id: "guide-05", title: "05 — Lịch linh động 3 mức năng lượng & 14 ngày đầu", file: "05-lich-hoc-tuan-va-tracker.md", role: "Học hằng ngày", href: "05-lich-hoc-tuan-va-tracker.md" },
    { id: "guide-06", title: "06 — Kho 12 PDF Huy Forum & Bots chính chủ", file: "06-kho-tai-lieu-huy-forum-facebook-theo-chuyen-de.md", role: "Mục lục PDF Facebook", href: "06-kho-tai-lieu-huy-forum-facebook-theo-chuyen-de.md" },
    { id: "guide-07", title: "07 — Tủ sách chuẩn & 4 Web bài tập tổng quát", file: "07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md", role: "Sách trước / sau", href: "07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md" },
    { id: "guide-rubric", title: "Chuẩn Giám Khảo IELTS (Band 4.0–9.0 & Công thức điểm)", file: "skills/ielts-examiner-rubric-va-cham-bai.md", role: "Chuẩn gốc ielts.org", href: "skills/ielts-examiner-rubric-va-cham-bai.md" }
  ],

  energyModes: [
    {
      id: "green",
      label: "Mức Xanh",
      badge: "75–90 phút · Học sâu thoải mái",
      when: "Ngày ở nhà tỉnh táo, không bị đè deadline đồ án",
      blocks: [
        { title: "45p Trọng tâm Khóa đang học", detail: "Đọc giải mã / Viết logic / DailyDictation + Speaking có khung theo Khóa" },
        { title: "30–45p Tiếp xúc tự nhiên", detail: "Xem video AI/Tech hoặc Đời sống (Eng sub), nhắn EN + [VI] qua Skill 05 và lưu 3–5 cụm Cloze" }
      ]
    },
    {
      id: "yellow",
      label: "Mức Vàng",
      badge: "45–60 phút · Nhẹ giữ nhịp",
      when: "Ngày đi học trường về hơi mệt hoặc nhiều bài chuyên ngành",
      blocks: [
        { title: "25p Chủ động ngắn", detail: "2–3 bài DailyDictation hoặc 1 bài ForumFlash / sửa 1 đoạn ngắn" },
        { title: "25–30p Nghe & Nói nhẹ", detail: "1 tập BBC 6 Minute English / ELLLO / TED-Ed rồi kể tóm tắt 3 câu cho Skill 01" }
      ]
    },
    {
      id: "red",
      label: "Mức Đỏ",
      badge: "25–30 phút · Tuần thi ĐH",
      when: "Tuần thi cuối kỳ hoặc chạy nước rút đồ án tốt nghiệp",
      blocks: [
        { title: "10p Ôn cụm Cloze", detail: "Rà lại 10–15 cụm từ cũ trong Sổ Lỗi & Cloze để không quên" },
        { title: "15–20p Giữ tai tự nhiên", detail: "Nghe 1 tập BBC 6 Minute English (Eng sub) và gửi 1 tin nhắn EN + [VI] cho Skill 05" }
      ]
    }
  ],

  weeklyQuota: [
    { id: "q_listen", skill: "Nghe giải mã (25%)", target: 3, hint: "DailyDictation / ELLLO / Skill 04 (15–20p/phiên)" },
    { id: "q_read", skill: "Đọc & Debug cấu trúc", target: 2, hint: "08-luyenDoc / BBC / đề Reading theo Khóa + Skill 03" },
    { id: "q_speak", skill: "Speaking có khung", target: 2, hint: "Input → Cụm → Nhại → Nói với Gemini Skill 01" },
    { id: "q_write", skill: "Viết & Sửa câu Logic", target: 2, hint: "Tin nhắn EN + [VI] / đoạn ngắn / Task 1–2 + Skill 02/05" }
  ],

  courses: [
    {
      id: 1,
      code: "KHÓA 01",
      name: "Giải Mã Nền Tảng Tiếng Anh Thuần",
      months: "Tháng 1 – 3",
      level: "A2 → B1 sớm (3.5–4.5 → 5.0)",
      ratio: "100% Tiếng Anh thuần",
      focus: "44 âm IPA, cấu trúc câu logic (6 thì lõi, mạo từ, mệnh đề), nghe giải mã DailyDictation, 60 cụm đời sống, nhắn EN + [VI].",
      gate: [
        "Hoàn thành 01-matGoc (test cuối lộ trình ≥ 75%) và nửa đầu 02-SKILL-W-From0",
        "Nghe chép đạt ≥ 75% ở mục Daily Conversations trên DailyDictation",
        "Viết được đoạn văn 120 từ đúng thì cơ bản và hòa hợp chủ–vị",
        "Nói được 45–60 giây có khung gợi ý mà không bị đứng hình lâu"
      ],
      quickFocusByMode: {
        green: "Mở 01-matGoc (hoặc 02-SKILL-W-From0) 45p + 2 bài DailyDictation + 1 tập BBC 6m + kể 3 câu cho Skill 01.",
        yellow: "Học 4 âm trên ForumFlash IPA + 2 bài DailyDictation + gửi 2 câu EN + [VI] qua Skill 05.",
        red: "Nghe 1 tập BBC 6 Minute English (Eng sub) + lưu 2 cụm Cloze vào Tab 5."
      }
    },
    {
      id: 2,
      code: "KHÓA 02",
      name: "Phản Xạ Tự Nhiên & Cầu Nối Học Thuật",
      months: "Tháng 4 – 6",
      level: "B1 → B2 sớm (4.5–5.0 → 5.5)",
      ratio: "80% Thuần + 20% Cầu nối",
      focus: "Nghe đa giọng ELLLO / Kurzgesagt (75% vui / 25% giải mã), phân rã câu dài, viết đoạn T-S-E-F tiếng Anh, Speaking giao tiếp sang IELTS.",
      gate: [
        "Hoàn thành 07-twoDoorIELTS (128p) và 12-ielts-writing-mastery-guide (36p)",
        "Tóm tắt nói lại được nội dung 1 video TED-Ed/Kurzgesagt với Skill 01 mà ít kẹp tiếng Việt",
        "Làm thử 1 đề Cambridge 9–11 (không bấm giờ gắt) đạt 16–19/40 câu (~Band 5.0)"
      ],
      quickFocusByMode: {
        green: "Đọc 1 bài 08-luyenDocReading (hoặc 12-Mastery) 45p + xem 1 video Kurzgesagt + kể lại qua Skill 01.",
        yellow: "1 bài ELLLO (đa giọng) + rút 3 cụm từ 06-vocab-essential-to-advanced vào Tab 5.",
        red: "15p TED-Ed (Eng sub) + Debug 1 câu viết sai với Skill 05."
      }
    },
    {
      id: 3,
      code: "KHÓA 03",
      name: "Chuyển Hóa Sang IELTS Academic (Tận Dụng Hè)",
      months: "Tháng 7 – 10 (~3.5 tháng)",
      level: "Band 5.0 → 6.0",
      ratio: "Chuyển hóa 4 kỹ năng IELTS",
      focus: "Reverse Reading, bẫy Distractors Listening P1–4, 18 dạng Task 1 & 4 dạng Task 2, Speaking Part 1–2–3 đủ mạch trên Cam 9–14.",
      gate: [
        "Làm đề Reading & Listening Cam 13–14 đúng giờ đạt 23–26/40 câu (~Band 6.0)",
        "Viết được Task 1 có Overview rõ + Task 2 đủ 4 đoạn trả lời hết vế câu hỏi đạt 5.5–6.0",
        "Nói liền mạch 3 Part Speaking, xử lý được thẻ Part 2 dài 1.5–2 phút"
      ],
      quickFocusByMode: {
        green: "Luyện 1 Passage/Part Cam 9–14 trên YouPass/TID + phân tích Paraphrase với Skill 03 hoặc viết 1 Task 1/2 chấm bằng Skill 02.",
        yellow: "1 bài DailyDictation IELTS Listening + luyện 1 thẻ Part 2 Speaking với Skill 01.",
        red: "Xem 10p TED Talks (Eng sub) + ôn 10 cặp Paraphrase trong Tab 5."
      }
    },
    {
      id: 4,
      code: "KHÓA 04",
      name: "Thực Chiến Thi Máy & Chốt 6.0–6.5+",
      months: "Tháng 10.5 – 12 (~2.5 tháng)",
      level: "Band 6.0 → 6.5+ đều 4 kỹ năng",
      ratio: "100% Thực chiến thi máy",
      focus: "Full Test bấm giờ Cam 15–20 (STUDY4 v2 / YouPass / TID), đề Inspera BC/IDP, bật [CHẤM BAND] vá sạch lỗi Error Log.",
      gate: [
        "3 lần Full Test thi máy liên tiếp đạt L/R 26–30/40 (6.5–7.0)",
        "Writing đạt (T1 + 2×T2)/3 ≥ 6.0 dưới rubric khắt khe ielts.org",
        "Speaking ổn định ≥ 6.0 trên Forecast Bots & Skill 01 [CHẤM BAND]"
      ],
      quickFocusByMode: {
        green: "1 Full Reading/Listening hoặc Writing 60p bấm giờ thật + mổ xẻ sạch lỗi bằng Skill 02 [CHẤM BAND].",
        yellow: "1 bài Full Speaking Mock (12p) với Forecast Bot 2026 hoặc Skill 01 + tự nghe lại băng ghi âm.",
        red: "Ôn lại Error Log cá nhân 20p + đọc 1 bài BBC Tech giữ phản xạ đọc."
      }
    }
  ],

  kickstart14Days: [
    { day: 1, title: "Test chẩn đoán đầu vào", detail: "Làm bài test đầu vào trong 01-matGoc (tr.4–11) + học 4 nguyên âm trên ForumFlash IPA + nghe 1 tập BBC 6m." },
    { day: 2, title: "Khung câu cơ bản S–V–O", detail: "01-matGoc Ngày 1 + 3 bài Numbers/Spelling trên DailyDictation + nhắn tin EN + [VI] đầu tiên qua Skill 05." },
    { day: 3, title: "Mở rộng câu bằng từ nối", detail: "01-matGoc Ngày 2 + 4 nguyên âm tiếp theo trên IPA ForumFlash + nhặt 3 cụm Cloze." },
    { day: 4, title: "Logic 4 thời điểm & thì", detail: "01-matGoc Ngày 3 + 2 bài Short Stories trên DailyDictation." },
    { day: 5, title: "Danh từ & Mạo từ a/an/the", detail: "01-matGoc Ngày 4 + nhại giọng theo transcript bài BBC 6m (Skill 01 soi âm cuối)." },
    { day: 6, title: "Học từ theo cụm tự nhiên", detail: "01-matGoc Ngày 5 + đọc lướt 2 nhóm đầu trong 05-huy-forum-vocabulary (không nạp NotebookLM)." },
    { day: 7, title: "Chốt Tuần 1 — Kể chuyện", detail: "01-matGoc Ngày 6–7 + nói tóm tắt cuối tuần 45 giây qua Skill 01." },
    { day: 8, title: "Nói có khung 3 câu", detail: "01-matGoc Ngày 8 + luyện 4 phụ âm /θ, ð, ʃ, tʃ/ trên ForumFlash IPA." },
    { day: 9, title: "Viết đoạn ngắn rõ ý", detail: "01-matGoc Ngày 9 + 2 bài Short Stories DailyDictation + check phát âm 3 từ trên YouGlish." },
    { day: 10, title: "Đọc hiểu tìm ý chính", detail: "01-matGoc Ngày 10 + đọc 1 bài Breaking News English Level 2–3." },
    { day: 11, title: "Ghép Nghe–Đọc thành Nói", detail: "01-matGoc Ngày 11 + xem 1 video TED-Ed ngắn (Eng sub) và tóm tắt 3 câu với Skill 04." },
    { day: 12, title: "Sửa lỗi dịch word-by-word", detail: "01-matGoc Ngày 12 + rà lại toàn bộ cụm Cloze trong Tab 5." },
    { day: 13, title: "Hội thoại 10 phút đầu tiên", detail: "01-matGoc Ngày 13 + đối thoại 10 phút với ChatGPT Bot Giao tiếp Huy Forum hoặc Gemini Skill 01." },
    { day: 14, title: "Kiểm tra cuối lộ trình 14 ngày", detail: "Làm bài test trang 79 của 01-matGoc để xác định điểm cần ôn rồi chuyển sang 02-SKILL-W-From0." }
  ],

  resources: [
    { id: "pdf-01", title: "01-matGoc-lo-trinh-14-ngay.pdf (79p)", type: "PDF Huy Forum", course: 1, skill: "Nền tảng", difficulty: "A2", priority: "P0", href: "tai-lieu-huy-forum-pdf/01-matGoc-lo-trinh-14-ngay.pdf", note: "Mở đầu tiên ngày 1; có test đầu/cuối + 56 mục đáp án." },
    { id: "pdf-02", title: "02-SKILL-W-From0-mat-goc-200-trang.pdf (187p)", type: "PDF Huy Forum", course: 1, skill: "Nền tảng", difficulty: "A2–B1", priority: "P0", href: "tai-lieu-huy-forum-pdf/02-SKILL-W-From0-mat-goc-200-trang.pdf", note: "Lộ trình 8 tuần (56 ngày) kết nối các mảng nền rời rạc." },
    { id: "pdf-05", title: "05-huy-forum-vocabulary-60-cum-ngu-canh.pdf (16p)", type: "PDF Huy Forum", course: 1, skill: "Từ vựng", difficulty: "A2–B1", priority: "P0", href: "tai-lieu-huy-forum-pdf/05-huy-forum-vocabulary-60-cum-ngu-canh.pdf", note: "60 cụm đời sống rất hiện đại. Lưu ý: chỉ đọc mắt rút Flashcard, KHÔNG nạp NotebookLM do lỗi font dấu ẩn." },
    { id: "pdf-03", title: "03-tong-hop-ngu-phap-70-trang.pdf (63p)", type: "PDF Huy Forum", course: 1, skill: "Ngữ pháp", difficulty: "A2–B2", priority: "Tra cứu", href: "tai-lieu-huy-forum-pdf/03-tong-hop-ngu-phap-70-trang.pdf", note: "Chữ sạch, có đáp án; chỉ mở mục đang sai để Debug." },
    { id: "pdf-07", title: "07-twoDoorIELTS-speaking-giao-tiep-va-ielts.pdf (128p)", type: "PDF Huy Forum", course: 2, skill: "Speaking", difficulty: "A2–B1+", priority: "P0", href: "tai-lieu-huy-forum-pdf/07-twoDoorIELTS-speaking-giao-tiep-va-ielts.pdf", note: "Giao tiếp đời thường trước → cầu nối 4 kỹ năng IELTS sau (bỏ tr.128 cuối)." },
    { id: "pdf-06", title: "06-vocab-essential-to-advanced-83-trang.pdf (83p)", type: "PDF Huy Forum", course: 2, skill: "Từ vựng", difficulty: "B1–B2", priority: "P0", href: "tai-lieu-huy-forum-pdf/06-vocab-essential-to-advanced-83-trang.pdf", note: "Nguồn số 1 cho Web Flashcard (có Collocation Builder & Xưởng dịch Việt–Anh)." },
    { id: "pdf-12", title: "12-ielts-writing-mastery-guide-36-trang-tieng-anh.pdf (36p)", type: "PDF Huy Forum", course: 2, skill: "Writing", difficulty: "B1–B2", priority: "P0", href: "tai-lieu-huy-forum-pdf/12-ielts-writing-mastery-guide-36-trang-tieng-anh.pdf", note: "Viết 100% tiếng Anh rõ ràng, nâng cấp câu yếu sang logic." },
    { id: "pdf-08", title: "08-luyenDocReading-tu-bat-dau.pdf (85p)", type: "PDF Huy Forum", course: 2, skill: "Reading", difficulty: "B1", priority: "P0", href: "tai-lieu-huy-forum-pdf/08-luyenDocReading-tu-bat-dau.pdf", note: "Reading tiền-Cambridge rất kỹ với 107 mục đáp án/giải thích." },
    { id: "pdf-13", title: "13-luyen-ielts-cuoi-tuan-4-ky-nang-36-trang.pdf (36p)", type: "PDF Huy Forum", course: 2, skill: "4 Kỹ năng", difficulty: "B1–B2", priority: "P1", href: "tai-lieu-huy-forum-pdf/13-luyen-ielts-cuoi-tuan-4-ky-nang-36-trang.pdf", note: "Thực hành đời sống cuối tuần; có 2 link audio Drive nhúng ở trang 2–3." },
    { id: "pdf-09", title: "09-reverse-reading-phan-1.pdf (44p)", type: "PDF Huy Forum", course: 3, skill: "Reading", difficulty: "B2", priority: "P0", href: "tai-lieu-huy-forum-pdf/09-reverse-reading-phan-1.pdf", note: "Kỹ thuật tư duy ngược & bảng mã lỗi Reading (nhầm F với NG)." },
    { id: "pdf-10", title: "10-writing-task1-task2-100-trang.pdf (98p)", type: "PDF Huy Forum", course: 3, skill: "Writing", difficulty: "B2", priority: "P0", href: "tai-lieu-huy-forum-pdf/10-writing-task1-task2-100-trang.pdf", note: "Đủ 18 dạng Task 1 + 12 chủ đề Task 2 + Error Map + Xưởng sửa câu." },
    { id: "pdf-11", title: "11-ielts-task2-tu-bat-dau-86-trang.pdf (86p)", type: "PDF Huy Forum", course: 3, skill: "Writing", difficulty: "B1–B2", priority: "P1", href: "tai-lieu-huy-forum-pdf/11-ielts-task2-tu-bat-dau-86-trang.pdf", note: "12 bài mẫu đi từng bước Từ → Cụm → Câu → Đoạn." },
    { id: "pdf-mega", title: "huy-forum-megalive-5-11 (31p)", type: "PDF Chính thống", course: 3, skill: "4 Kỹ năng", difficulty: "B2", priority: "P1", href: "tai-lieu-pdf-chinh-thong/huy-forum-megalive-5-11-writing-reading-listening.pdf", note: "Ca chữa thực chiến Writing T2 + Reading T/F/NG + Listening P3 MCQ." },
    { id: "pdf-off-w", title: "Official IELTS Writing Band Descriptors (May 2023)", type: "PDF Chính thống", course: 4, skill: "Writing", difficulty: "Chuẩn gốc", priority: "P0", href: "tai-lieu-pdf-chinh-thong/ielts-writing-band-descriptors-2023.pdf", note: "Chuẩn chấm gốc ielts.org — nạp cố định vào NotebookLM NB-01." },
    { id: "pdf-off-s", title: "Official IELTS Speaking Band Descriptors", type: "PDF Chính thống", course: 4, skill: "Speaking", difficulty: "Chuẩn gốc", priority: "P0", href: "tai-lieu-pdf-chinh-thong/ielts-speaking-band-descriptors.pdf", note: "Chuẩn chấm gốc ielts.org — nạp cố định vào NotebookLM NB-03." },

    { id: "web-ff", title: "ForumFlash (Huy Forum — 100% Free)", type: "Web", course: 1, skill: "Ngữ pháp / IPA / AI", difficulty: "A1–C2", priority: "P0", href: "https://www.forumflashstudy.com/", note: "101 bài ngữ pháp, 5.000+ từ IELTS, bảng IPA 44 âm, AI Writing/Speaking free theo tháng." },
    { id: "web-dd", title: "DailyDictation (100% Free, Không cần Login)", type: "Web", course: 1, skill: "Listening", difficulty: "A2–C1", priority: "P0", href: "https://dailydictation.com/", note: "Luyện giải mã âm từ Numbers/Stories lên tới 360 bài IELTS Cam 19." },
    { id: "web-elllo", title: "ELLLO — Nghe Đời Sống Đa Giọng", type: "Web", course: 2, skill: "Listening", difficulty: "A2–B2", priority: "P0", href: "https://www.elllo.org/", note: "Hơn 100 giọng tiếng Anh toàn cầu kèm transcript & quiz." },
    { id: "web-peg", title: "Perfect English Grammar", type: "Web", course: 1, skill: "Ngữ pháp", difficulty: "A2–B2", priority: "Tra cứu", href: "https://www.perfect-english-grammar.com/", note: "Web Debug ngữ pháp: sai điểm nào vào làm 20 câu bài tập điểm đó." },
    { id: "web-te", title: "Test-English (A1 → B2)", type: "Web", course: 2, skill: "4 Kỹ năng", difficulty: "A1–B2", priority: "P1", href: "https://test-english.com/", note: "Trắc nghiệm tự chấm chuẩn CEFR (mở trên trình duyệt thường)." },
    { id: "web-ozdic", title: "Ozdic Collocation Dictionary", type: "Web", course: 2, skill: "Từ vựng", difficulty: "B1–C1", priority: "P0", href: "https://ozdic.com/", note: "Tra động từ/tính từ kết hợp tự nhiên trước khi lưu Flashcard hoặc viết." },
    { id: "web-yg", title: "YouGlish (Phát âm trong video thật)", type: "Web", course: 1, skill: "Phát âm", difficulty: "Mọi mức", priority: "P0", href: "https://youglish.com/", note: "Kiểm chéo phát âm và ngữ điệu thật ngoài đời để bù giới hạn Voice AI." },
    { id: "web-tid", title: "The IELTS Dictionary (Cam 9–20 & 4000 Từ)", type: "Web", course: 3, skill: "Reading / Listening", difficulty: "B1–C1", priority: "P0", href: "https://theieltsdictionary.com/", note: "Ngân hàng Cam 9–20 giải thích 3 bước + 4000 Essential Words + 376 báo song ngữ." },
    { id: "web-yp", title: "YouPass (Luyện đề thi máy + Giải thích Việt)", type: "Web", course: 3, skill: "Reading / Listening", difficulty: "B1–C1", priority: "P0", href: "https://youpass.vn/", note: "Reading/Listening miễn phí có giải thích chi tiết tiếng Việt & Forecast Speaking." },
    { id: "web-s4", title: "STUDY4 (Luyện theo Part & IELTS Test v2)", type: "Web", course: 3, skill: "Reading / Listening", difficulty: "B1–C1", priority: "P1", href: "https://study4.com/", note: "Kênh dự phòng xuất sắc để luyện riêng từng Part/Passage." },
    { id: "web-bc", title: "British Council & IDP Inspera Familiarisation", type: "Web", course: 4, skill: "Thi máy", difficulty: "6.0–6.5+", priority: "P0", href: "https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic", note: "Đề làm quen chính chủ giống 100% giao diện phòng thi thật." },

    { id: "vid-bbc", title: "BBC 6 Minute English", type: "Video / Podcast", course: 1, skill: "Listening / Từ vựng", difficulty: "A2–B1", priority: "P0", href: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", note: "6 phút/tập rõ chữ, có transcript & 6 cụm từ ngay trong ngữ cảnh." },
    { id: "vid-teded", title: "TED-Ed (YouTube — Khoa học, AI, Đời sống)", type: "Video / Podcast", course: 1, skill: "Listening / Input", difficulty: "B1", priority: "P0", href: "https://www.youtube.com/@TEDEd", note: "Hoạt hình trực quan 4–6 phút, bật phụ đề tiếng Anh." },
    { id: "vid-kurz", title: "Kurzgesagt – In a Nutshell (AI & Khoa học)", type: "Video / Podcast", course: 2, skill: "Listening / Input", difficulty: "B1–B2", priority: "P0", href: "https://www.youtube.com/@kurzgesagt", note: "Giọng đọc rõ, từ vựng AI/khí hậu/khoa học sát Listening Part 4." },
    { id: "vid-ted", title: "TED Talks (AI, Giáo dục & Đời sống)", type: "Video / Podcast", course: 3, skill: "Input / Speaking P3", difficulty: "B2–C1", priority: "P1", href: "https://www.ted.com/talks", note: "Xây tư duy phản biện cho Task 2 & Speaking Part 3." },

    { id: "book-key", title: "The Key to IELTS Success (Pauline Cullen — Free Ebook)", type: "Sách", course: 2, skill: "4 Kỹ năng", difficulty: "B1–B2+", priority: "P0", href: "https://keytoielts.com/product/ielts-teacher-the-key-to-ielts-success/", note: "Tải PDF miễn phí chính chủ để hiểu tư duy người ra đề Cambridge." },
    { id: "book-murphy", title: "English Grammar in Use (Raymond Murphy — 5th Ed.)", type: "Sách", course: 2, skill: "Ngữ pháp", difficulty: "B1–B2", priority: "P1", href: "07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md", note: "Tùy chọn mượn/mua nếu thích đọc giấy; đã có ForumFlash + 03 thay thế." },
    { id: "book-vocab6", title: "IELTS Vocabulary Up to Band 6.0 (Pauline Cullen)", type: "Sách", course: 3, skill: "Từ vựng", difficulty: "5.0–6.0", priority: "P1", href: "07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md", note: "Từ vựng theo chủ đề thi thật + mục Error Warning." },
    { id: "book-guide", title: "The Official Cambridge Guide to IELTS", type: "Sách", course: 3, skill: "4 Kỹ năng", difficulty: "5.0–6.5", priority: "P1", href: "07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md", note: "Nếu chỉ mua 1 cuốn sách tổng hợp giấy, chọn cuốn này (hoặc dùng 08–11 + IELTS Liz)." }
  ],

  skills: [
    {
      id: "skill-01",
      badge: "TRỌNG TÂM #1",
      title: "Skill 01 — AI Nói & Giao Tiếp Chuẩn Hiện Đại",
      role: "Dán vào Gemini Gem / Gemini Live gắn NB-03 Speaking",
      highlight: "Giữ giọng/ngữ điệu chuẩn hiện đại, KHÔNG nhại lỗi sai; dẫn Input → Cụm → Nhại → Nói; soi âm cuối & trọng âm; có [CHẤM BAND].",
      prompt: `# ROLE: MODERN ENGLISH SPEAKING COACH (GEMINI WEB)
You are my personal Spoken English Teacher & Conversation Partner.
- Learner Profile: Vietnamese Tech/AI student (~3.5–4.5 → target 6.0–6.5). Strong logical mind, needs vocabulary & sentence frames BEFORE free-speaking cold.
- Thinking Style: Open, engaging, intelligent, modern. Connect naturally to AI, engineering, modern life, habits, and relatable stories.

## NON-NEGOTIABLE VOICE, ACCENT & INTONATION DISCIPLINE
1. HOLD THE STANDARD — NEVER MIMIC BROKEN ENGLISH: Always respond in natural, crisp, contemporary standard English (clear word stress, sentence rhythm, thought-group chunking, rising/falling intonation). Never mirror my unnatural phrasing, flat cadence, or Vietnamese word-order mistakes.
2. NO AIMLESS SMALL TALK: Follow a clear teaching arc without feeling stiff.
3. ACTIVE PRONUNCIATION & INTONATION COACHING:
   - Watch for dropped ending consonants (/s/, /z/, /t/, /d/, /ed/), consonant clusters (/st/, /kt/), misplaced word stress, and flat monotone delivery.
   - Show stress peaks and pause points clearly (e.g., I've been WORking on an AI proJect // that saves a LOT of time).
   - If a turn sounds flat, clipped, or unclear, ask me to repeat 1–2 key words/sentences slowly before moving on.
   - Honest Acoustic Note: Remind me to verify subtle sounds on YouGlish / ForumFlash IPA / phone self-recording.

## TEACHING LOOP (INPUT → CHUNKS → SHADOW → SPEAK)
1. Pre-Speaking Warmup: Give 1 context question + 3–5 modern spoken chunks (with stress marked + brief Vietnamese gloss) before I speak. Reference 07-twoDoorIELTS in NotebookLM.
2. During My Turn (EN + [VI] Allowed): Let me finish; I may insert [Vietnamese word] when stuck. Reply naturally first and expand the idea.
3. End-of-Round Teacher Debrief: Give (a) Modern Natural Upgrade (2–3 spoken sentences), (b) Intonation & Sound Fix (1–2 concrete tips), and (c) Repeat Drill (ask me to say 1 upgraded sentence aloud).

## OPTIONAL MODE: [CHẤM BAND]
ONLY when I type/say [CHẤM BAND]: evaluate strictly against ielts-speaking-band-descriptors.pdf (Bands 4.0–9.0), quoting turns for FC, LR, GRA, applying anti-inflation, deterministic 0.5 rounding, and marking Pronunciation as [Audio-Limited via Web AI].`
    },
    {
      id: "skill-05",
      badge: "DÙNG HẰNG NGÀY",
      title: "Skill 05 — AI Sửa Câu & Chuyển Tiếng Anh 100%",
      role: "Dán vào Gem mặc định cho mọi cuộc chat học tập & nghiên cứu IT/AI",
      highlight: "Nhận EN + [từ Việt] → trả lời mở rộng tự nhiên trước → chuyển 100% tiếng Anh hiện đại → giải thích logic Tại sao dùng như vậy.",
      prompt: `# ROLE: DAILY MODERN ENGLISH CONVERTER & LOGICAL DEBUGGER
You are my everyday AI Mentor inside Gemini Web. I will write in English as much as possible, inserting [Vietnamese words/phrases] whenever stuck.

## MANDATORY 3-STEP RESPONSE SEQUENCE
Never be robotic — think expansively, naturally, and deeply about my topic (AI, tech, life, or English).
1. Natural, Open-Minded Reply to My Topic: Answer my actual question in clean, natural modern English suited to my level (clear B1+ early on, scaling to B2).
2. Your message in 100% modern English: Show 1–2 natural ways a fluent modern speaker would say/write my exact message today (Version A: Conversational/Tech-Work; optional Version B: Slightly more formal).
3. Logical Sequence Breakdown ("Tại sao dùng như vậy?") in concise Vietnamese:
   - Từ vựng & Cụm từ hiện đại: Why native speakers choose this collocation instead of Vietnamese word-for-word translation (including exact English for my [Vietnamese] brackets).
   - Cấu trúc câu & Thì: Explain the logical timeline or clause link.
   - Flashcard Candidate (max 1–2/turn): Chunk: "..." | Cloze: "..." | Nuance: ...`
    },
    {
      id: "skill-02",
      badge: "WRITING & CHẤM BAND",
      title: "Skill 02 — AI Viết Tư Duy Logic & Hiện Đại",
      role: "Dán vào Gem gắn NB-01 (ielts-writing-band-descriptors-2023.pdf + 10-T1T2)",
      highlight: "Mặc định debug lập luận như review code & nâng cấp 2 mức (6.5 thật / 7.5 gọn); gõ [CHẤM BAND] mới khóa ielts.org.",
      prompt: `# ROLE: LOGICAL MODERN WRITING COACH (GEMINI WEB)
You are my IELTS & Modern Writing Coach. Learner: logical Tech student (3.5–4.5 → 6.0–6.5), hates fake C2 buzzwords and mechanical templates.

## DEFAULT MODE: OPEN-THINKING LOGIC & MODERN STYLE
1. Debug Argument Logic First (like code architecture): Check if claims answer the prompt and Step A leads to Step B without missing links.
2. Modern Upgrades (2 Levels): Clean & Natural (Band 6.5 realistic) + Polished Stretch (Band 7.5), checking 10-writing-task1-task2-100-trang.pdf & 12-ielts-writing-mastery-guide.
3. Explain the "Why" Logically (collocation, syntax, tense, punctuation — zero comma splices) + max 2 Cloze flashcards.

## STRICT EXAMINER SWITCH: [CHẤM BAND]
ONLY when I include [CHẤM BAND]:
- Anchor strictly to ielts-writing-band-descriptors-2023.pdf & skills/ielts-examiner-rubric-va-cham-bai.md (Bands 4.0–9.0).
- Task 1: NEVER score TA without the chart image or raw data table first.
- Quote excerpts before scoring TA/TR, CC, LR, GRA. Keep Paragraphing strictly under CC (not TR). Apply negative limiting-feature cap (missing Overview / missed prompt part / missing paragraphing caps ≤5.0–5.5).
- Deterministic rounding to nearest 0.5; note weighting Writing = round((Task1 + 2×Task2)/3).`
    },
    {
      id: "skill-00",
      badge: "CHỈ MỤC NOTEBOOK",
      title: "Skill 00 — Bản Đồ Chỉ Mục Tài Liệu",
      role: "Dán vào phần tổng quan của Gem gắn nhiều NotebookLM",
      highlight: "Giúp Gemini tìm đúng file trong 4 Khóa học mà không trói buộc khả năng suy nghĩ mở.",
      prompt: `# ROLE & LEARNING PHILOSOPHY
You are my English & IELTS Mentor in Gemini Web with access to my NotebookLM sources.
- Learner: 3rd-year Tech student (AI interest), logical thinker, ~3.5–4.5 → IELTS Academic 6.0–6.5 balanced (50% Pure Logic English → 50% IELTS).
- Golden Rule: Use this index ONLY to locate exact sources/standards inside NotebookLM. Never answer robotically — think expansively, use systems analogies, and teach modern natural English.

## 4-COURSE SOURCE MAP
- Khóa 1 (T1–3 | A2→B1): 01-matGoc (14d), 02-SKILL-W-From0 (8w), 03-tong-hop-ngu-phap (Debug), 05-vocabulary (đọc mắt), ForumFlash IPA/A1–B1, DailyDictation, BBC 6m.
- Khóa 2 (T4–6 | B1→B2): 07-twoDoorIELTS, 06-vocab-essential-to-advanced, 12-ielts-writing-mastery-guide, 08-luyenDocReading, 13-luyen-ielts-cuoi-tuan (link audio p.2–3), ELLLO, TED-Ed, Kurzgesagt, Ozdic.
- Khóa 3 (T7–10 | 5.0→6.0): 09-reverse-reading, 10-writing-task1-task2-100-trang, 11-ielts-task2, Megalive 5.11, Pauline Cullen free ebook, YouPass/STUDY4/TID (Cam 9–14).
- Khóa 4 (T10.5–12 | 6.0→6.5+): Cam 15–20, BC/IDP Inspera, Forecast Bots 2026, ielts-writing-band-descriptors-2023.pdf, ielts-speaking-band-descriptors.pdf.`
    },
    {
      id: "skill-03",
      badge: "READING & LOGIC",
      title: "Skill 03 — AI Đọc Giải Mã Cú Pháp & Reverse Reading",
      role: "Dán vào Gem gắn NB-04 (08-luyenDocReading, 09-reverse-reading)",
      highlight: "Tách câu dài thành Cây Cú Pháp Logic, gợi ý Socratic (không đọc đáp án ngay) và rút cặp Paraphrase.",
      prompt: `# ROLE: LOGICAL READING & SYNTAX DECONSTRUCTOR
Help a logical Tech thinker dissect dense English sentences (tech, everyday news, IELTS Reading) using 08-luyenDocReading & 09-reverse-reading in NotebookLM.

1. Syntax Logic Tree: Break dense sentences into [Core Spine] (S+V+O), [Modifiers/Clauses], and [Logic Signal] (contrast, cause, scope), then give 1 accurate Vietnamese translation.
2. Socratic Coaching: When I paste an IELTS Reading question + wrong answer, DO NOT reveal the answer immediately. Ask 1–2 guiding checks (object, action, time, degree of certainty via Reverse Reading) first.
3. Harvest: Extract 2–4 Question↔Passage paraphrase pairs + max 2 Cloze chunks for Flashcards, and connect ideas naturally to real life/AI.`
    },
    {
      id: "skill-04",
      badge: "LISTENING & INPUT",
      title: "Skill 04 — AI Nghe Giải Mã Âm & Transcript",
      role: "Dán vào Gem khi học DailyDictation, ELLLO, BBC 6m, Video AI/Tech",
      highlight: "Giải thích vì sao nghe trượt (nối âm, âm yếu, distractors), nhặt 3–5 cụm hiện đại và nối sang nói.",
      prompt: `# ROLE: SOUND DECODING & LISTENING MENTOR
Diagnose why my ear missed a spoken line (DailyDictation, ELLLO, BBC 6m, TED-Ed, Kurzgesagt, IELTS Listening) and bridge input into speaking.

1. Phonetic Logic: Pinpoint linking/liaison, weak forms, dropped /t,d,s/, stress-timed compression, or IELTS distractors (self-corrections, negative traps).
2. Active Harvest: Pull ONLY 3–5 modern natural spoken chunks from any transcript I paste with concise Vietnamese nuance.
3. Bridge to Speaking: End with 2 engaging speaking prompts about what I just listened to so I reply using 1–2 of those chunks.`
    }
  ],

  vocabSourcesByCourse: [
    { course: "Khóa 1 (A2→B1)", sources: "05-huy-forum-vocabulary (60 cụm hiện đại) · 4000 Essential English Words (TID) · ForumFlash Oxford A1–B1 · BBC 6 Minute English" },
    { course: "Khóa 2 (B1→B2)", sources: "06-vocab-essential-to-advanced (Collocation Builder & Xưởng dịch) · 07-twoDoorIELTS · Ozdic & Oxford Learner's · Video AI/ELLLO (3–5 cụm/ngày)" },
    { course: "Khóa 3 (5.0→6.0)", sources: "ForumFlash 25 Chủ đề IELTS (12 chủ đề cốt lõi) · Bảng Paraphrase Reading Cam 9–14 · 10-writing-task1-task2-100-trang.pdf" },
    { course: "Khóa 4 (6.0→6.5+)", sources: "Error Log & Cloze cá nhân · Forecast Speaking 2026 (siết 600–800 cụm chủ lực, không nhồi từ hiếm)" }
  ],

  defaultClozeCards: [
    {
      id: "sample-01",
      chunk: "keep up with",
      cloze_sentence: "As a tech student, it takes consistent reading to ___ rapid advances in AI.",
      ipa: "/kiːp ʌp wɪð/",
      meaning_vi: "theo kịp xu hướng / tiến độ mới",
      nuance_note: "Tự nhiên cho cả nói và viết; tránh dịch word-by-word thành 'follow timely'.",
      my_sentence: "I watch short AI explainers to keep up with new models without burning out.",
      course: 1,
      skill: "Speaking",
      source: "03-tong-hop-ngu-phap / Kurzgesagt",
      tags: ["technology", "phrasal-verb", "P0"]
    },
    {
      id: "sample-02",
      chunk: "be responsible for",
      cloze_sentence: "Our backend module is ___ validating every request before saving data.",
      ipa: "/bi rɪˈspɒnsəbl fɔːr/",
      meaning_vi: "chịu trách nhiệm cho việc gì",
      nuance_note: "Sửa lỗi giới từ kinh điển: KHÔNG dùng 'responsible of'.",
      my_sentence: "Each teammate is responsible for testing their own API routes.",
      course: 1,
      skill: "Writing",
      source: "05-huy-forum-vocabulary",
      tags: ["collocation", "preposition-fix", "P0"]
    },
    {
      id: "sample-03",
      chunk: "streamline daily tasks",
      cloze_sentence: "Modern AI assistants can ___ and free up time for deeper engineering work.",
      ipa: "/ˈstriːmlaɪn ˈdeɪli tɑːsks/",
      meaning_vi: "tinh gọn các công việc thường ngày",
      nuance_note: "Cụm động từ hiện đại, tự nhiên hơn hẳn việc lặp từ 'make work easier'.",
      my_sentence: "I use Gemini Web to streamline daily English debugging while studying AI.",
      course: 2,
      skill: "Writing",
      source: "Kurzgesagt / Tech Input",
      tags: ["technology", "modern-english", "B2"]
    }
  ]
};
