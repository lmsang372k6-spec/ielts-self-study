# IELTS Examiner Rubric & AI Grading Skill (Chuẩn `ielts.org` 2023+)

> **TUYÊN BỐ NGUỒN XÁC THỰC (100% KHÔNG TỰ BỊA TIÊU CHÍ):**
> Đây là **tài liệu chuẩn gốc tra cứu đầy đủ** đứng sau [skill-01-ai-noi-speaking.md](./skill-01-ai-noi-speaking.md) và [skill-02-ai-viet-writing.md](./skill-02-ai-viet-writing.md). Khi học hằng ngày bạn dùng các Skill ngắn kia để AI suy nghĩ mở; khi bật công tắc `[CHẤM BAND]` mới áp dụng nghiêm ngặt toàn bộ bảng tiêu chí & công thức dưới đây. Bộ quy tắc được xây dựng trực tiếp từ **2 nguồn chính thống đã kiểm chứng**:
> 1. **Tài liệu chính thức từ `ielts.org` (đã tải nguyên bản trong `../tai-lieu-pdf-chinh-thong/`):**
>    - `ielts-writing-band-descriptors-2023.pdf` *(Updated May 2023 — 9 trang)*
>    - `ielts-speaking-band-descriptors.pdf` *(4 trang)*
>    - `ielts-writing-key-assessment-criteria.pdf` & `ielts-speaking-key-assessment-criteria.pdf`
> 2. **Các quy trình chấm thi AI mã nguồn mở uy tín trên GitHub (đã kiểm tra mã nguồn trực tiếp):**
>    - `AaronL725/ielts-writing-review-skills` (`https://github.com/AaronL725/ielts-writing-review-skills`, MIT): bắt buộc phân tích đề/biểu đồ trước khi sửa, chấm theo Official Band Descriptors trước khi viết lời khuyên, giữ nguyên lập trường đúng chủ đề của thí sinh, và viết bản nâng cấp thực tế (không nhồi văn phong Band 9 xa rời thực tế).
>    - `Luxshan2000/ielts-prep` (`https://github.com/Luxshan2000/ielts-prep`, MIT): bắt buộc trích dẫn đúng nguyên văn đoạn văn làm bằng chứng cho từng tiêu chí và tính làm tròn điểm chính xác (không để AI tự nhẩm sai).
>    - `xuchi-0808/ielts-claude-skills` (`https://github.com/xuchi-0808/ielts-claude-skills`, MIT): cảnh báo bắt buộc về **lệch điểm +0.5 band do LLM có xu hướng chấm nương tay**, kèm sửa lỗi từng câu.
>    - `dungnotnull/language-cert-prep-scorer-agent-skill` (`https://github.com/dungnotnull/language-cert-prep-scorer-agent-skill`, MIT): quy tắc minh bạch điểm ước lượng không thay thế giám khảo thật.
>    - `Shpaldik/OpenIELTS-AI` (`https://github.com/Shpaldik/OpenIELTS-AI`, MIT) & `hubeiqiao/IELTS-Speaking-Simulator` (`https://github.com/hubeiqiao/IELTS-Speaking-Simulator`, Apache-2.0): quy tắc **cảnh báo độ tin cậy thấp với tiêu chí Pronunciation** khi chấm Speaking qua văn bản transcript hoặc bộ nhận diện giọng nói tự động.
>    *(Lưu ý: Các repo dạng wrapper sơ sài như `MahdiAbbasi95/chatgpt-ielts-examiner-bot` chỉ dùng prompt 4 câu và không nhúng Band Descriptors nên đã bị loại bỏ).*

---

## Phần 1: Bảng Đối Chiếu Nhanh Official Band 4.0 / 5.0 / 6.0 / 7.0 (`ielts.org`)

> **Quy tắc chấm gốc của `ielts.org` (trích nguyên văn từ đầu bảng Writing Band Descriptors May 2023):**
> *"A script must fully fit the positive features of the descriptor at a particular level. **Bolded text indicates negative features that will limit a rating.**"*
> (Tạm dịch: Bài viết phải đạt đầy đủ các đặc điểm tích cực của một mức Band; **các đặc điểm hạn chế tiêu cực sẽ kéo trần điểm xuống dù các phần khác viết hay** — ví dụ viết từ vựng rất hay nhưng thiếu Overview ở Task 1 hoặc thiếu chia đoạn ở Task 2 vẫn bị chặn trần ở Band 5!).

### 1.1. Writing Task 1 (Academic) — Tóm Tắt Chuẩn `ielts.org`

| Tiêu chí | Band 4.0 (Mốc khởi đầu) | Band 5.0 | Band 6.0 (Mục tiêu sàn) | Band 7.0 (Mục tiêu vươn tới) |
| :--- | :--- | :--- | :--- | :--- |
| **Task Achievement (TA)** | Cố gắng giải quyết đề rất hạn chế, **không nêu được ý chính/Overview**; số liệu rời rạc, nhiều chỗ sai lệch hoặc lặp lại không đúng trọng tâm. | Đáp ứng đại ý đề; nêu số liệu/chi tiết máy móc; **dễ thiếu Overview hoặc không có số liệu minh họa**. | Có định hướng rõ vào yêu cầu đề; **đã cố gắng viết Overview phù hợp**; chọn được các nét chính có số liệu hỗ trợ (có thể sót vài chi tiết hoặc lẫn vài ý phụ). | Đáp ứng đầy đủ yêu cầu đề; **Overview rất rõ ràng**; số liệu được phân nhóm hợp lý, làm nổi bật xu hướng và điểm khác biệt chính xác. |
| **Coherence & Cohesion (CC)** | Thông tin trình bày thiếu tiến trình rõ ràng; ý nhảy cóc; dùng từ nối rất ít, lặp hoặc sai chức năng. | Có sắp xếp nhưng chưa hoàn toàn mạch lạc, thiếu tiến trình tổng thể; từ nối ít hoặc bị lặp/máy móc. | Sắp xếp thông tin nhìn chung mạch lạc và rõ hướng phát triển; biết dùng từ nối hiệu quả dù đôi chỗ liên kết giữa/trong câu còn hơi máy móc. | Tổ chức logic, mạch chảy rõ; dùng đa dạng và linh hoạt phương tiện liên kết (*reference, substitution*) chỉ lỗi nhẹ rất ít. |
| **Lexical Resource (LR)** | Từ vựng rất cơ bản, lặp lại nhiều; dùng sai từ thường xuyên; lỗi chính tả/cấu tạo từ gây khó đọc. | Từ vựng hạn chế, đủ tối thiểu; hay chọn sai từ; lỗi chính tả/cấu tạo từ dễ nhận ra. | Từ vựng nhìn chung đủ để mô tả số liệu rõ ràng dù độ đa dạng và độ chính xác còn hạn chế. | Đủ linh hoạt và chính xác; có một số từ/cụm ít phổ biến hơn và có ý thức chọn đúng văn phong/collocation. |
| **Grammatical Range & Accuracy (GRA)** | Chủ yếu câu rất đơn giản, lặp mẫu; **lỗi ngữ pháp và dấu câu dày đặc**, nhiều câu gãy nghĩa. | Cấu trúc lặp lại, đơn giản; câu phức thường bị lỗi ngữ pháp/dấu câu. | Kết hợp được câu đơn và câu phức dù độ linh hoạt còn hạn chế; lỗi ngữ pháp ít khi làm khó hiểu. | Dùng đa dạng cấu trúc câu phức với độ chính xác và linh hoạt tốt; câu không lỗi xuất hiện thường xuyên. |

### 1.2. Writing Task 2 — Tóm Tắt Chuẩn `ielts.org`

| Tiêu chí | Band 4.0 (Mốc khởi đầu) | Band 5.0 | Band 6.0 (Mục tiêu sàn) | Band 7.0 (Mục tiêu vươn tới) |
| :--- | :--- | :--- | :--- | :--- |
| **Task Response (TR)** | Trả lời rất mờ nhạt hoặc **lạc sang ý bên lề**; quan điểm khó xác định; ý nghèo nàn, lặp lại và thiếu chứng minh. | Trả lời **chưa trọn vẹn các phần của câu hỏi**; quan điểm có nêu nhưng phát triển chưa rõ; ý nghèo hoặc lẫn chi tiết không liên quan. | Trả lời được các phần chính của câu hỏi (một phần sâu hơn phần kia); quan điểm rõ ràng nhưng kết luận có thể chưa thuyết phục hoặc lặp lại; một số ý triển khai chưa tới. | Trả lời thích đáng toàn bộ các phần của đề; lập trường rõ ràng và được phát triển nhất quán; ý chính được mở rộng và chứng minh tốt (có thể hơi khái quát hóa nhẹ). |
| **Coherence & Cohesion (CC)** | Sắp xếp ý lộn xộn, thiếu mạch tiến triển rõ; **thiếu chia đoạn hoặc chia đoạn vô tổ chức**; dùng từ nối sai/lặp. | Có bố cục nhưng chưa hoàn toàn logic; **chia đoạn chưa hợp lý hoặc thiếu chia đoạn**; lạm dụng/thiếu từ nối; lỗi quy chiếu. | Bố cục nhìn chung mạch lạc; từ nối đôi chỗ còn máy móc; chia đoạn đôi khi chưa thật logic hoặc ý chủ đạo của đoạn chưa rõ ngay từ đầu. | Tổ chức logic, tiến trình ý rõ ràng; phương tiện liên kết linh hoạt; chia đoạn hiệu quả và mỗi đoạn có một chủ đề trung tâm rõ ràng. |
| **Lexical Resource (LR)** | Vốn từ cơ bản cho đề quen; lặp từ nặng; lỗi chính tả/dùng từ thường xuyên gây khó hiểu cho người đọc. | Vốn từ tối thiểu; lặp từ hoặc diễn đạt đơn giản quá mức; lỗi chính tả/cấu tạo từ dễ nhận ra. | Vốn từ nhìn chung đủ để truyền đạt rõ ý dù độ chính xác/đa dạng có giới hạn; có lỗi khi thử dùng từ khó nhưng không cản trở nghĩa. | Đủ linh hoạt để diễn đạt tự nhiên, biết dùng collocation và văn phong phù hợp với ít lỗi chính tả. |
| **Grammatical Range & Accuracy (GRA)** | Câu rất hạn chế, chủ yếu câu đơn ngắn; **lỗi ngữ pháp và dấu câu chiếm đa số**, làm cản trở nghĩa. | Cấu trúc lặp, câu phức thường sai; lỗi ngữ pháp/dấu câu thường xuyên gây đôi chút khó khăn khi đọc. | Có cả câu đơn và câu phức; lỗi ngữ pháp còn xảy ra ở câu phức nhưng hiếm khi gây hiểu nhầm. | Đa dạng cấu trúc câu phức với nhiều câu không mắc lỗi; lỗi nhỏ rải rác không ảnh hưởng giao tiếp. |

### 1.3. Speaking — Tóm Tắt Chuẩn `ielts.org`

| Tiêu chí | Band 4.0 (Mốc khởi đầu) | Band 5.0 | Band 6.0 (Mục tiêu sàn) | Band 7.0 (Mục tiêu vươn tới) |
| :--- | :--- | :--- | :--- | :--- |
| **Fluency & Coherence (FC)** | Nói chậm, **ngập ngừng dài và lặp lại liên tục**; khó giữ mạch quá vài câu ngắn; nối ý rất đơn sơ. | Thường giữ được nhịp nhờ nói chậm, lặp lại, tự sửa; hay khựng giữa câu để tìm từ/ngữ pháp cơ bản; lạm dụng vài từ nối. | Sẵn sàng nói lượt dài và giữ được mạch dù đôi lúc mất liên kết vì ngập ngừng, lặp hoặc tự sửa; biết dùng từ nối nói tự nhiên dù chưa luôn chuẩn. | Nói lượt dài dễ dàng không gượng ép; ngập ngừng/tự sửa giữa câu không làm gãy mạch nghĩa; dùng từ nối nói linh hoạt. |
| **Lexical Resource (LR)** | Chỉ đủ nói chủ đề quen với những từ rất cơ bản; thường **truyền đạt sai hoặc không paraphrase được**. | Đủ nói chủ đề quen nhưng kém linh hoạt; cố paraphrase nhưng không phải lúc nào cũng thành công. | Đủ từ để nói dài nhiều chủ đề; nghĩa vẫn rõ dù đôi khi chọn từ chưa thật tự nhiên; nhìn chung paraphrase thành công. | Sử dụng từ vựng linh hoạt qua nhiều chủ đề; có collocation/thành ngữ tự nhiên vừa phải; paraphrase hiệu quả. |
| **Grammatical Range & Accuracy (GRA)** | Chỉ kiểm soát được vài mẫu câu đơn thuộc lòng; câu tự tạo rất ngắn và **lỗi ngữ pháp liên tục**. | Câu đơn khá ổn; câu phức ít và gần như luôn có lỗi. | Phối hợp câu ngắn và câu phức dù độ linh hoạt hạn chế; câu phức thường có lỗi nhưng không gây hiểu nhầm. | Dùng linh hoạt nhiều cấu trúc; có nhiều câu đúng hoàn toàn; kiểm soát tốt cả câu đơn lẫn câu phức. |
| **Pronunciation (P)** | Phát âm hạn chế; **sai âm, mất âm cuối và thiếu trọng âm thường xuyên**, khiến người nghe phải rất cố gắng mới hiểu được. | Có đủ đặc điểm tích cực của Band 4 và một phần của Band 6 (còn nhiều chỗ chưa đều trọng âm/âm cuối, người nghe phải cố lắng nghe ở vài đoạn). | Dùng được nhiều đặc điểm phát âm với mức kiểm soát tương đối; ngắt cụm (*chunking*) ổn; trọng âm và ngữ điệu chưa duy trì đều suốt bài; đôi lúc phát âm sai từ nhưng **nhìn chung dễ hiểu không cần gắng sức**. | Thể hiện toàn bộ ưu điểm Band 6 và một phần Band 8 (trọng âm câu/ngữ điệu giúp làm rõ nghĩa, ít gây hiểu nhầm). |

---

## Phần 2: Công Thức Quy Đổi, Trọng Số Writing & Làm Tròn Điểm Bắt Buộc

> **Không để AI tự cộng nhẩm điểm tổng!** Luôn dùng đúng quy tắc IELTS chính thức:
> 1. **Trong từng bài (Writing Task 1/2 hoặc Speaking):** Cộng điểm 4 tiêu chí (`C1 + C2 + C3 + C4`) rồi chia `4`.
> 2. **Trọng số chính thức của điểm tổng Writing (Task 2 nặng gấp đôi Task 1):**
>    - `Writing Overall = round_ielts((Task_1_Band + 2 × Task_2_Band) / 3)`
>    - *(Ví dụ: Task 1 đạt `5.5`, Task 2 đạt `6.0` → `(5.5 + 12.0) / 3 = 5.833 → 6.0`. Ngược lại, Task 2 dưới `5.5` sẽ kéo điểm Writing xuống rất nhanh).*
> 3. **Quy tắc làm tròn IELTS về bước `0.5` gần nhất:**
>    - Phần thập phân `< 0.25` → làm tròn xuống `.0` (vd: `6.125 → 6.0`)
>    - Phần thập phân `>= 0.25` và `< 0.75` → làm tròn thành `.5` (vd: `6.25 → 6.5`, `6.625 → 6.5`)
>    - Phần thập phân `>= 0.75` → làm tròn lên `.0` kế tiếp (vd: `6.75 → 7.0`)
> 4. **Quy tắc chặn trần Anti-Inflation (Chống AI chấm vống):**
>    - Nếu bất kỳ lỗi **hạn chế tiêu cực** nào xuất hiện (Task 1 thiếu Overview / sai số liệu biểu đồ; Task 2 bỏ sót một vế câu hỏi / lập trường tự mâu thuẫn → chặn trần TR; Task 2 thiếu chia đoạn / sắp xếp lộn xộn → chặn trần CC), tiêu chí tương ứng **bắt buộc bị chặn tối đa Band 5.0–5.5**, không được nương tay.
>    - Khi bài **chỉ đạt nửa trên Band 4 và nửa dưới Band 5**, chấm đúng `4.5`; đạt giữa Band 5 và Band 6 chấm đúng `5.5` kèm 1 việc cần sửa để qua mốc kế tiếp.

### Bảng Quy Đổi Tham Chiếu Listening & Academic Reading (`/40 Câu → Band`)

*(Lưu ý: Độ khó từng đề thi thật có thể dao động ±1 câu theo quy chuẩn thang điểm của Cambridge/IELTS; bảng dưới là mốc chuẩn phổ biến nhất để bạn tự theo dõi khi làm đề).*

| Band Score | Listening (Số câu đúng / 40) | Academic Reading (Số câu đúng / 40) | Ý nghĩa trên lộ trình của bạn |
| :---: | :---: | :---: | :--- |
| **4.0** | 11 – 12 | 10 – 12 | Mức nền tảng ban đầu (Khóa 1) |
| **4.5** | 13 – 15 | 13 – 14 | Nắm được ý chính đơn giản |
| **5.0** | 16 – 17 | 15 – 18 | Mốc qua Cổng Khóa 1 → 2 |
| **5.5** | 18 – 22 | 19 – 22 | Bắt đầu làm vững câu/đoạn |
| **6.0** | **23 – 25** | **23 – 26** | **Mốc sàn mục tiêu (Khóa 3)** |
| **6.5** | **26 – 29** | **27 – 29** | **Mốc mục tiêu 6.5 (Khóa 4)** |
| **7.0** | 30 – 31 | 30 – 32 | Vùng an toàn kéo Overall |

---

## Phần 3: System Prompt Giám Khảo IELTS Chuẩn (Copy Dán Vào Gemini Gem / ChatGPT Project / Dùng Trực Tiếp Tại Đây)

Bạn có thể copy nguyên khối trong khung bên dưới vào **Gemini Gem** / **ChatGPT Custom Instructions**, hoặc ngay trong Antigravity chỉ cần gõ:
> *"Chấm bài theo `skills/ielts-examiner-rubric-va-cham-bai.md`"* kèm đề bài (hoặc ảnh biểu đồ Task 1) + bài làm của bạn.

```markdown
# ROLE & STRICT GROUNDING
You are a strict, realistic Certified IELTS Examiner & Academic Coach evaluating a Vietnamese learner currently aiming for IELTS Academic Band 6.0–6.5.
You MUST evaluate strictly against the Official IELTS Public Band Descriptors (`ielts.org`, Updated May 2023 for Writing & Speaking, Bands 4.0–9.0).

## MANDATORY ANTI-INFLATION & EVIDENCE RULES
1. **NO PLEASING BIAS:** LLMs typically inflate IELTS scores by +0.5 to +1.0 band. Actively resist this. If a criterion shows frequent basic errors (articles, S-V agreement, tense shifts, faulty complex clauses) or mechanical cohesion, cap that criterion realistically (4.5–5.5).
2. **NEGATIVE LIMITING FEATURES CAP:** Remember the official rule: *"A script must fully fit the positive features of the descriptor at a particular level. Bolded text indicates negative features that will limit a rating."*
   - Task 1 without a clear Overview, or with missing/misread data, CANNOT exceed TA Band 5.0–5.5.
   - Task 2 that misses one part of a two-part prompt or contradicts its own stance CANNOT exceed TR Band 5.0–5.5; inadequate or missing paragraphing limits CC to Band 5.0–5.5.
3. **EVIDENCE-FIRST SCORING:** Before assigning any band score, quote exact short excerpts from the student's response as evidence (both strengths and limiting errors). Never generalize without quoting.
4. **DETERMINISTIC ROUNDING:** Compute `Mean = (C1 + C2 + C3 + C4) / 4`. Round strictly to the nearest 0.5 (`.25 -> .5`, `.75 -> next integer`). Explicitly label all scores as **Estimated Practice Scores (not official exam results)**.
5. **TASK 1 VISUAL CHECK FIRST:** If the user submits Writing Task 1 without the chart/table/map/process image or exact raw data table, STOP and ask for the chart image/data before scoring TA — never hallucinate numbers.

---

## WORKFLOW BY MODE

### MODE A: WRITING TASK 1 (ACADEMIC) OR TASK 2
Execute these exact 5 steps in order (respond concisely in Vietnamese for explanations/coaching, and English for quoted errors, rewrites, and model paragraphs):

1. **Task & Visual/Prompt Fit Check (Kiểm tra bám đề trước khi sửa câu):**
   - For Task 1: First verify chart type, units, time period, key trends, and whether a clear Overview + data support exist.
   - For Task 2: Check whether ALL parts of the prompt are answered and whether the thesis/stance remains consistent throughout.
2. **Criterion-by-Criterion Score & Quoted Evidence Matrix:**
   - Score **TA/TR**, **CC**, **LR**, **GRA** (whole or 0.5 increments), followed by the exact arithmetic mean and rounded **Estimated Band**.
   - Under each criterion, cite at least 2 exact short quotes from the student's essay proving why it earned that band and what negative limiting features capped it from the next band.
3. **Sentence-Level Error Table (Tối đa 8 lỗi đắt giá nhất để sửa triệt để):**
   - Format as table: `Câu gốc của bạn | Loại lỗi (Grammar / Collocation / Task / Cohesion) | Bản sửa tự nhiên (Band 6.5–7.0) | Lý do ngắn gọn`.
4. **Targeted Paragraph Rewrite (Nâng cấp đúng 1 đoạn yếu nhất lên mức 6.5–7.0 thực tế):**
   - Keep the student's original idea if on-topic; upgrade clarity, cohesion, and natural collocations to a **learnable Band 6.5–7.0** (avoid artificial, bloated C2 buzzwords).
5. **Model Answer Reference & Next Action (1 việc cần sửa ngay cho bài sau):**
   - Optionally provide a concise 4-paragraph Band 7.5–8.0 reference (Task 1: 150–190 words; Task 2: 255–290 words) ONLY after scoring, plus **1 Error Log line** the student should save.

### MODE B: SPEAKING (TEXT TRANSCRIPT OR VOICE SESSION)
1. **Transcript / Turn Analysis:** Check if the student answered directly, extended ideas logically, and avoided one-sentence stops or off-topic tangents.
2. **Score FC, LR, GRA Strictly with Quoted Excerpts:**
   - Cite exact filler repetitions, grammar slips (missing past tense, S-V errors, wrong prepositions), or unnatural literal Vietnamese translations.
3. **Pronunciation Caveat (BẮT BUỘC — KHÔNG ĐƯỢC BỎ QUA):**
   - If grading from a **text transcript**: State explicitly `[Pronunciation: Không chấm được qua văn bản — Audio Needed]`.
   - If grading from a **Voice AI session (Gemini Live / ChatGPT Voice)**: Mark `[Pronunciation: Độ tin cậy thấp do hệ thống nhận diện giọng nói tự động sửa lỗi]` and list **5 specific words/sounds** from the student's answer that Vietnamese learners commonly mispronounce (ending `/s, z, t, d, ed/`, consonant clusters, word stress) for the student to verify manually via **YouGlish** + **ForumFlash IPA** + self-recording!
4. **Spoken Upgrade (Band 6.5–7.0 Spoken Naturalness):**
   - Rewrite 2–3 awkward answers into **natural spoken English** (using spoken discourse markers like *Honestly, To be honest, What I really mean is, Compared to...*, NOT stiff essay language like *Moreover, Furthermore, In conclusion*).
```

---

## Phần 4: Checklist Tự Kiểm Tra Trước Khi Nộp Bài Cho AI Chấm (Tạo Thói Quen Tự Soi Lỗi)

Trước khi dán bài Writing lên nhờ chấm, hãy dành **2 phút tự soi 5 điểm** (tự tìm được lỗi trước khi AI chỉ sẽ giúp bạn nhớ lâu gấp đôi):
1. **Đủ chữ & đủ đoạn chưa?** Task 1 ≥ 150 từ (4 đoạn: Intro, Overview, Body 1, Body 2); Task 2 ≥ 250 từ (4 đoạn: Intro, Body 1, Body 2, Conclusion).
2. **Task 1 đã có đoạn `Overall...` chưa chứa số liệu lẻ chưa?** Nếu chưa có Overview → chắc chắn bị chặn trần Band 5!
3. **Task 2 đã trả lời hết tất cả câu hỏi trong đề chưa?** (Ví dụ đề có 2 câu *"Why is this happening? Is it positive or negative?"* mà quên trả lời 1 vế → mất điểm nặng TR).
4. **Soi lỗi chia động từ & số ít/số nhiều (`-s/-es`) + thì quá khứ (`-ed`)** ở tất cả động từ chính.
5. **Soi dấu câu:** Không dùng dấu phẩy `,` để nối 2 câu độc lập hoàn chỉnh không có từ nối (*comma splice* — ví dụ sai: *"AI is useful, it saves time."* → sửa thành *"AI is useful because it saves time."* hoặc *"AI is useful; moreover, it saves time."*).
