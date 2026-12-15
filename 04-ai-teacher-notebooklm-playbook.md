# Kiến Trúc Gemini Web (Gems + NotebookLM) & ChatGPT Plus

> **Nguyên tắc vàng:** NotebookLM là **"Kho chuẩn hóa tài liệu"** (khóa nguồn tin cậy), còn **Gemini Web Gems + ChatGPT Plus** là **"Bộ não giảng dạy mở rộng"** giúp bạn hiểu bản chất logic, sửa câu `EN + [VI]` hằng ngày và luyện nói chuẩn ngữ điệu.

---

## Phần A: 4 Rào Chắn Chống Sai Lệch Khi Tự Học Với AI

1. **Chặn bẫy "AI nịnh & chấm vống +0.5–1.0 band":** Khi học hằng ngày để AI mở rộng tư duy tự nhiên; nhưng lúc muốn đo trình độ thật hãy gõ **`[CHẤM BAND]`** (trong `Skill 01` / `Skill 02`) để kích hoạt bộ tiêu chí gốc `ielts.org` (Band 4.0–9.0, bắt buộc trích nguyên văn lỗi trước khi cho điểm).
2. **Chặn bẫy "Mù phát âm của Voice AI":** Web voice pipeline thường tự đoán nghĩa và bỏ qua lỗi nuốt âm cuối (`/s, z, t, d, ed/`) hoặc lệch trọng âm. Vì vậy trong `Skill 01` luôn ép AI **giữ nguyên giọng/ngữ điệu chuẩn hiện đại, tuyệt đối không nhại lỗi sai**, và bạn luôn đối chiếu thêm bằng **YouGlish** + **Bảng IPA ForumFlash** + **tự nghe ghi âm**.
3. **Chặn bẫy "Ảo giác hiểu bài" (Quy tắc 70/30):** Tự viết/nói thô trước (kể cả kẹp `[từ Việt]`) chiếm 70% thời gian; 30% còn lại mới để AI phân tích logic và nâng cấp câu.
4. **Chặn bẫy "Ô nhiễm nguồn NotebookLM":** Mỗi Notebook tối đa 50 nguồn — **chỉ nạp những PDF chữ sạch, chuẩn xác**; tuyệt đối không nạp file lỗi bảng mã text (`05-huy-forum-vocabulary-60-cum-ngu-canh.pdf`) hay các file trùng đã loại.

---

## Phần B: Kiến Trúc 4 NotebookLM Sạch (Đồng Bộ Duy Nhất Toàn Kho)

| Tên NotebookLM | Nguồn nạp sạch (100% file chữ trích xuất tốt) | Công việc giao cho Notebook |
| :--- | :--- | :--- |
| **`NB-01: Official-Rubrics-Writing`** | - `tai-lieu-pdf-chinh-thong/ielts-writing-band-descriptors-2023.pdf`<br>- `tai-lieu-pdf-chinh-thong/ielts-writing-key-assessment-criteria.pdf`<br>- `skills/ielts-examiner-rubric-va-cham-bai.md`<br>- `tai-lieu-huy-forum-pdf/10-writing-task1-task2-100-trang.pdf`<br>- `tai-lieu-huy-forum-pdf/12-ielts-writing-mastery-guide-36-trang-tieng-anh.pdf`<br>- Ebook free *The Key to IELTS Success* (Pauline Cullen) | Đối chiếu chuẩn Writing T1/T2, giải thích bố cục từng dạng biểu đồ/bài luận, hỏi điểm khác biệt giữa Band 5.0 → 6.0 → 6.5. |
| **`NB-02: Core-Foundation-Vocab-Logic`** | - `tai-lieu-huy-forum-pdf/01-matGoc-lo-trinh-14-ngay.pdf`<br>- `tai-lieu-huy-forum-pdf/02-SKILL-W-From0-mat-goc-200-trang.pdf`<br>- `tai-lieu-huy-forum-pdf/03-tong-hop-ngu-phap-70-trang.pdf` *(63 trang, có đáp án)*<br>- `tai-lieu-huy-forum-pdf/06-vocab-essential-to-advanced-83-trang.pdf`<br>- Sổ Lỗi Sai & Cụm Cloze của bạn *(xuất từ Tab 5 [web/index.html](./web/index.html) hoặc Mục 4.C [file 05](./05-lich-hoc-tuan-va-tracker.md))* | Debug ngữ pháp kiểu logic, nhờ tạo câu hỏi trắc nghiệm từ chính lỗi sai 2 tuần qua và tạo ví dụ bổ trợ cho Web Flashcard. *(Không nạp file `05` vì lệch font dấu tiếng Việt — đọc file `05` trực tiếp bằng mắt).* |
| **`NB-03: Speaking-Communication-Bridge`** | - `tai-lieu-pdf-chinh-thong/ielts-speaking-band-descriptors.pdf`<br>- `tai-lieu-pdf-chinh-thong/ielts-speaking-key-assessment-criteria.pdf`<br>- `tai-lieu-huy-forum-pdf/07-twoDoorIELTS-speaking-giao-tiep-va-ielts.pdf` *(128p)*<br>- `skills/skill-01-ai-noi-speaking.md`<br>- Dàn ý Speaking cá nhân | Tạo **Audio Overview** nghe ôn cụm giao tiếp & Part 2, luyện chuyển từ văn nói đời thường sang IELTS Speaking. |
| **`NB-04: Reading-Listening-Tech-Life`** | - `tai-lieu-huy-forum-pdf/08-luyenDocReading-tu-bat-dau.pdf`<br>- `tai-lieu-huy-forum-pdf/09-reverse-reading-phan-1.pdf`<br>- `tai-lieu-huy-forum-pdf/13-luyen-ielts-cuoi-tuan-4-ky-nang-36-trang.pdf`<br>- `tai-lieu-pdf-chinh-thong/huy-forum-megalive-5-11-writing-reading-listening.pdf`<br>- `03-nguon-tai-lieu-4-ky-nang-va-giai-tri-ai-doi-song.md` + transcript video AI/Tech bạn thích | Rút cặp Paraphrase Reading, giải mã cấu trúc câu học thuật dài và tạo bài tập Cloze từ video công nghệ/đời sống. |

---

## Phần C: Gắn Bộ 6 Skill Vào Gemini Web Gems & Phối Hợp 4 ChatGPT Bot

### 1. Bộ 6 Skill Ngắn Gọn Trong Thư Mục `skills/` (Copy 1-Click Trên `web/index.html`)
Mỗi Skill chỉ dài 60–95 dòng để **không làm loãng trí nhớ ngữ cảnh** khi bạn gắn kèm NotebookLM trong Gemini Web:
- [skill-00-chi-muc-tai-lieu.md](./skills/skill-00-chi-muc-tai-lieu.md) — Chỉ mục bản đồ giúp Gem biết file nào thuộc Khóa 1–4.
- [skill-01-ai-noi-speaking.md](./skills/skill-01-ai-noi-speaking.md) ***(Ưu tiên số 1)*** — Giữ giọng/ngữ điệu chuẩn hiện đại, KHÔNG nhại lỗi sai, dẫn *Input → Cụm → Nhại → Nói*, soi âm cuối & trọng âm, có `[CHẤM BAND]`.
- [skill-02-ai-viet-writing.md](./skills/skill-02-ai-viet-writing.md) — Coach lập luận logic & văn phong hiện đại (có `[CHẤM BAND]` chuẩn `ielts.org`).
- [skill-03-ai-doc-reading.md](./skills/skill-03-ai-doc-reading.md) — Phân rã câu dài thành cây cú pháp logic + Reverse Reading kiểu Socratic.
- [skill-04-ai-nghe-listening.md](./skills/skill-04-ai-nghe-listening.md) — Giải mã nối âm/giảm âm/distractors từ transcript và nối sang bài tập nói.
- [skill-05-ai-sua-cau-chuyen-tieng-anh.md](./skills/skill-05-ai-sua-cau-chuyen-tieng-anh.md) — Gem dùng hằng ngày: gõ `EN + [từ Việt]` → trả lời mở rộng ý → chuyển 100% tiếng Anh hiện đại → giải thích *tại sao dùng như vậy* theo trình tự logic.

### 2. Tận Dụng Thêm 4 Bot ChatGPT Chính Chủ Huy Forum (Cho Gói ChatGPT Plus)
- **Khóa 1 (Giao tiếp nền):** Bot *Tập giao tiếp tiếng Anh hiệu quả mỗi ngày* (`https://chatgpt.com/g/g-69ac365dbd38819192ce875f7d80eb8d-tap-giao-tiep-tieng-anh-hieu-qua-moi-ngay`) — đi kèm với `02-SKILL-W-From0-mat-goc-200-trang.pdf`.
- **Khóa 3–4 (Forecast Speaking):** Bot Kỳ 3/2026 (`https://chatgpt.com/g/g-69ef5710f9f081918ec7a8e947ce142d-ielts-speaking-third-semester-2026`), Bot Kỳ 2/2026 (`https://chatgpt.com/g/g-69ef5710f9f081918ec7a8e947ce142d-ielts-speaking-second-semester-2026`), và Bot Q2 (`https://chatgpt.com/g/g-681b2ab4a7c08191958489c3eff482dc-ielts-speaking-q2-by-the-forum`).

> **Mẹo dùng ChatGPT Plus hiệu quả:** Dùng Gemini Live / Gem (`Skill 01` & `Skill 05`) làm kênh chính gắn NotebookLM; giữ các Bot ChatGPT của Huy Forum để **thi thử Speaking Forecast** và **chấm chéo độc lập** các bài Writing quan trọng!
