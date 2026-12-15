# Hệ Thống Tự Học Tiếng Anh Bản Chất → IELTS Academic 6.0–6.5 (12 Tháng)

> **Web Live (Mở trên Laptop & Điện thoại):** **https://lmsang372k6-spec.github.io/ielts-self-study/**
> **Kho GitHub (Public):** `https://github.com/lmsang372k6-spec/ielts-self-study`

Kho này được thiết kế **riêng cho sinh viên Công nghệ có tư duy logic/hệ thống** (xuất phát điểm ~3.5–4.5, thời lượng học linh động **1h–1h30/ngày**), đi theo lộ trình **4 Khóa học cân bằng 50/50**:
- **6 tháng đầu (Khóa 1–2):** 100% **Tiếng Anh thuần bản chất** theo tư duy logic (IPA, cú pháp, nghe giải mã 75% vui + 25% chủ động, đọc hiểu, viết câu logic, nói có khung từ Input).
- **6 tháng sau (Khóa 3–4):** Chuyển hóa toàn bộ sang **4 kỹ năng IELTS Academic & Thực chiến thi máy** mục tiêu **6.0–6.5 đều cả 4 kỹ năng** (sàn tối thiểu ≥ 5.5–6.0).

> **Nguyên tắc mở cho AI & NotebookLM:** Toàn bộ các file `.md` chỉ đóng vai trò **bản đồ chỉ mục rõ ràng** giúp bạn và **Gemini Web / NotebookLM** tra đúng nguồn chuẩn — **không trói buộc tư duy mở rộng của AI**.

---

## Kiến Trúc 3 Lớp Đồng Bộ & Cách Cập Nhật Web Dễ Dàng

1. **Lớp Web Dashboard Apple-Style (Chạy Trực Tuyến & Offline `file:///`):** [index.html](./index.html) (hoặc mở trực tuyến tại `https://lmsang372k6-spec.github.io/ielts-self-study/`) — hỗ trợ **Giao diện Sáng / Tối**, thanh chọn nhanh 4 Khóa, 3 mức năng lượng, *Weekly Quota 4 kỹ năng*, lọc tài nguyên & đọc nhanh 9 file Markdown, copy 1-click **6 Skill Gemini Web**, và Sổ Cloze xuất/nhập JSON sao lưu giữa thiết bị.
2. **Lớp Xuất Bản Đọc Một Mạch:** [Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf](./Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf) — ấn phẩm khổ A4 tổng hợp trọn bộ 4 Khóa học, xếp hạng Sách/PDF/Video/Web, nguồn từ vựng, thực đơn 1h–1h30/ngày và Cheat Sheet 1 trang cuối (biên dịch từ [latex/master-roadmap.tex](./latex/master-roadmap.tex) qua [scripts/build-pdf.ps1](./scripts/build-pdf.ps1)).
3. **Lớp Dữ Liệu Gốc & Chỉ Mục Mở (`.md` + `skills/` + 17 PDF tinh túy):** Toàn bộ nguồn đã kiểm chứng trực tiếp và lọc bỏ file trùng lặp.

### Hai Cách Cập Nhật Nội Dung Web Trong 30 Giây
- **Cách 1 — Sửa trực tiếp trên GitHub Web (từ điện thoại hoặc trình duyệt):** Mở `https://github.com/lmsang372k6-spec/ielts-self-study/edit/main/web/roadmap-data.js`, sửa hoặc thêm tài liệu/Skill mới → bấm **Commit changes** → GitHub Pages tự cập nhật sau ~30–60 giây.
- **Cách 2 — Đẩy từ máy tính bằng 1 lệnh:** Sau khi thêm PDF hoặc chỉnh sửa file ở máy, mở PowerShell tại thư mục dự án và chạy `.\scripts\publish.ps1 "Ghi chu cap nhat"`.

---

## Chức Năng Từng File Markdown & Skill (Bản Đồ Chỉ Mục Cho Người Học & AI)

| Tệp / Thư mục | Chức năng cốt lõi (Đọc khi nào / Cho AI biết điều gì?) |
| :--- | :--- |
| [01-lo-trinh-12-thang-tu-3.5-den-6.5.md](./01-lo-trinh-12-thang-tu-3.5-den-6.5.md) | **Khung xương 4 Khóa học (12 tháng):** Định nghĩa Khóa 1 → 4, Cổng chuyển Khóa, xếp hạng P0/P1 cho 17 PDF/Sách/Web theo từng Khóa, bảng quy đổi `/40` & trọng số Writing. |
| [02-nghien-cuu-5-web-va-he-sinh-thai-huy-forum.md](./02-nghien-cuu-5-web-va-he-sinh-thai-huy-forum.md) | **Chỉ mục 5 Web IELTS & Kênh Huy Forum:** So sánh kiểm chứng `ForumFlash`, `DailyDictation`, `YouPass`, `STUDY4`, `The IELTS Dictionary` + link YouTube/Blog/TikTok của Huy Forum gắn đúng Khóa 1–4. |
| [03-nguon-tai-lieu-4-ky-nang-va-giai-tri-ai-doi-song.md](./03-nguon-tai-lieu-4-ky-nang-va-giai-tri-ai-doi-song.md) | **Thư viện Input 75/25 & Nguồn Từ Vựng Cho Flashcard:** Xếp hạng độ khó Video/Podcast/Web (AI–Tech 40% + Đời sống 60%) và danh sách nguồn từ vựng theo 4 Khóa kèm JSON Schema Cloze cho Web Flashcard tương lai. |
| [04-ai-teacher-notebooklm-playbook.md](./04-ai-teacher-notebooklm-playbook.md) | **Kiến trúc Gemini Web (Gems + NotebookLM) & ChatGPT Plus:** Cách tách 4 NotebookLM sạch (không nạp file lỗi font `05`), 4 rào chắn chống AI nịnh/mù phát âm, và cách phối hợp 6 Skill + 4 Bot Huy Forum. |
| [05-lich-hoc-tuan-va-tracker.md](./05-lich-hoc-tuan-va-tracker.md) | **Hệ thống Phiên Học Linh Động 1h–1h30/ngày:** Thực đơn 3 mức năng lượng (Xanh/Vàng/Đỏ), Weekly Quota 4 kỹ năng, **Kế hoạch 14 ngày khởi động không phải nghĩ**, và bảng theo dõi điểm thi thử. |
| [06-kho-tai-lieu-huy-forum-facebook-theo-chuyen-de.md](./06-kho-tai-lieu-huy-forum-facebook-theo-chuyen-de.md) | **Danh mục 12 PDF Huy Forum tinh túy + Kho Group/Bots:** Đã loại bỏ 3 file trùng/kém hiệu quả (`04, 14, 15`), ghi rõ số trang thật và lưu ý kỹ thuật của từng file (`05` đọc trực tiếp, `13` có link audio trang 2–3). |
| [07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md](./07-tu-sach-luyen-tieng-anh-va-ielts-theo-trinh-do.md) | **Tủ Sách Chuẩn & 4 Web Bài Tập Tổng Quát:** Xếp hạng sách học trước → học sau → bản thay thế 0 đồng hợp pháp cùng `perfect-english-grammar.com`, `elllo.org`, `test-english.com`, `LearnEnglish`, `KeenIELTS`. |
| **Bộ 6 Skill Gemini Web (Ngắn gọn — Tư duy mở):** | [skill-00-chi-muc-tai-lieu.md](./skills/skill-00-chi-muc-tai-lieu.md) · [skill-01-ai-noi-speaking.md](./skills/skill-01-ai-noi-speaking.md) *(trọng tâm số 1)* · [skill-02-ai-viet-writing.md](./skills/skill-02-ai-viet-writing.md) · [skill-03-ai-doc-reading.md](./skills/skill-03-ai-doc-reading.md) · [skill-04-ai-nghe-listening.md](./skills/skill-04-ai-nghe-listening.md) · [skill-05-ai-sua-cau-chuyen-tieng-anh.md](./skills/skill-05-ai-sua-cau-chuyen-tieng-anh.md) |
| **Chuẩn Giám Khảo Gốc `ielts.org`:** | [skills/ielts-examiner-rubric-va-cham-bai.md](./skills/ielts-examiner-rubric-va-cham-bai.md) (Band 4.0–9.0 + trọng số `(T1+2×T2)/3` + bảng quy đổi `/40`) |
| **17 Tài Liệu PDF Tinh Túy:** | [tai-lieu-pdf-chinh-thong/](./tai-lieu-pdf-chinh-thong/) (4 PDF `ielts.org` + Megalive 5.11) · [tai-lieu-huy-forum-pdf/](./tai-lieu-huy-forum-pdf/) (12 PDF chuyên đề đã chọn lọc sạch) |

---

## Bắt Đầu Ngay Trong 15 Phút

1. **Mở [Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf](./Lo-Trinh-Tu-Hoc-Tieng-Anh-IELTS-12-Thang-Master.pdf)** lướt trang bìa & sơ đồ 4 Khóa học để nắm bức tranh 12 tháng.
2. **Mở [index.html](./index.html)** (hoặc bản web trực tuyến) trên trình duyệt → chọn mức năng lượng hôm nay (**Xanh / Vàng / Đỏ**) và xem ngay bài Ngày 1 của lộ trình 14 ngày đầu.
3. **Mở [01-matGoc-lo-trinh-14-ngay.pdf](./tai-lieu-huy-forum-pdf/01-matGoc-lo-trinh-14-ngay.pdf)** làm bài test chẩn đoán đầu vào (15 phút) để biết mình hổng điểm ngữ pháp/từ vựng nào.
4. **Dựng 4 NotebookLM sạch** theo đúng bảng ở [04-ai-teacher-notebooklm-playbook.md](./04-ai-teacher-notebooklm-playbook.md) và copy **Skill 01 (AI Nói)** + **Skill 05 (Sửa câu hằng ngày)** từ [index.html](./index.html) hoặc thư mục `skills/` dán vào **Gemini Web Gems**.
5. **Từ hôm nay, bất cứ khi nào nhắn/hỏi AI trên Gemini Web:** cố gắng viết tiếng Anh, bí từ nào kẹp `[từ tiếng Việt]` để kích hoạt phản xạ tự nhiên ngay trong sinh hoạt và nghiên cứu chuyên ngành!
