# Deep Research Query — Storytelling video ngắn (Hook / Pacing / Drama / Hài)

> Dán toàn bộ phần dưới vào Gemini Deep Research (2.5 Pro / Deep Research mode).
> Mục tiêu: hoàn thiện `01_templates/script_template.md` + agent `02_agents/writer.md` cho pipeline video AI donghua quảng bá bot Discord.

---

## PROMPT

Bạn là chuyên gia biên kịch và chiến lược nội dung video ngắn (short-form) viral trên TikTok, YouTube Shorts, Instagram/Facebook Reels, kiêm cố vấn về kể chuyện điện ảnh. Hãy thực hiện một báo cáo nghiên cứu chuyên sâu, đầy đủ và có hệ thống về **PHONG CÁCH BIỂU ĐẠT VÀ NGHỆ THUẬT KỂ CHUYỆN TRONG VIDEO NGẮN**: cách tạo hook, dựng diễn biến nhanh, và điều khiển tiết tấu drama / hài hước.

Bối cảnh ứng dụng: video hoạt hình 3D donghua tiên hiệp/cổ trang, dọc 9:16, dài 30–60 giây, dùng để **marketing một sản phẩm (bot Discord nhập vai tu tiên)**. Narration phong cách donghua giọng Trung + phụ đề tiếng Việt, hướng tới khán giả Việt mê truyện/phim tu tiên.

### Phạm vi bắt buộc bao phủ

**PHẦN 1 — TÂM LÝ GIỮ CHÂN KHÁN GIẢ SHORT-FORM**
- Cơ chế "scroll-stopping" và kinh tế sự chú ý (attention economy): vì sao 3 giây đầu quyết định, vai trò của retention curve, average view duration, rewatch.
- Các thuật toán đề xuất ưu tiên chỉ số nào (completion rate, replays, shares) và hệ quả lên cách dựng video.

**PHẦN 2 — NGHỆ THUẬT TẠO HOOK (3 GIÂY ĐẦU)**
Phân loại đầy đủ các DẠNG hook và công thức của từng dạng. Tối thiểu: hook gây sốc/visual choáng ngợp, hook câu hỏi/tò mò (curiosity gap), hook xung đột/nguy hiểm tức thì (in medias res), hook tuyên bố táo bạo, hook "negativity/cảnh báo", hook POV/nhập vai, hook open loop (gài bí mật chưa giải), hook tương phản (before/after). Với mỗi dạng: cơ chế tâm lý, khi nào dùng, và **mẫu câu hook điền sẵn** (template) bằng tiếng Việt + biến thể giọng donghua.

**PHẦN 3 — CẤU TRÚC KỂ CHUYỆN NHANH (Story structures 30–60s)**
Các khung kể chuyện nén phù hợp short-form: Setup–Conflict–Resolution rút gọn, Hook–Build–Payoff, micro hero's journey, open loop & payoff, list/escalation, "but/therefore" causality. Phân bổ thời lượng mẫu (theo giây) cho từng nhịp. Cách "show don't tell" và lồng sản phẩm vào câu chuyện mà không bị cảm giác quảng cáo lộ liễu.

**PHẦN 4 — TIẾT TẤU DRAMA (Dramatic pacing)**
Kỹ thuật đẩy căng thẳng: leo thang stakes, tạo điểm xoay (turning point), reveal/twist, cliffhanger, dùng im lặng & nhịp nghỉ để nhấn, escalation cảm xúc, payoff thoả mãn. Cách phối với nhạc/âm thanh và tốc độ cắt cảnh để tạo cao trào. Lý thuyết tension & release.

**PHẦN 5 — TIẾT TẤU HÀI HƯỚC (Comedic pacing & timing)**
Các cơ chế gây cười áp dụng được cho video ngắn: setup–punchline, comedic timing & pause/beat, quy tắc số 3 (rule of three), subversion of expectation (bẻ kỳ vọng), misdirection, exaggeration/cường điệu, anticlimax, callback. Giải thích vai trò của "beat" (khoảng nghỉ) và cách dựng hình/âm thanh để punchline "ăn". Phân tích riêng kiểu hài hợp với bối cảnh tu tiên/cổ trang (hài tương phản cổ–kim, phá vỡ sự nghiêm túc tiên hiệp).

**PHẦN 6 — YẾU TỐ TRENDY & ĐỊNH DẠNG VIRAL**
Các format đang hiệu quả: POV, text-on-screen kể chuyện, audio/trend-driven, meme format, "ai cũng từng...", series nhiều phần (part 1/2), satisfying loop. Cách bám trend âm thanh/định dạng mà vẫn giữ chất donghua. Lưu ý khác biệt khi nội dung là hoạt hình AI (không có người thật, không lip-sync trend dance).

**PHẦN 7 — CTA & VÒNG LẶP (Conversion & retention loops)**
Cách đặt call-to-action không phá mạch cảm xúc (cho sản phẩm là bot Discord), kỹ thuật rewatch loop (kết nối cảnh cuối với cảnh đầu), comment-bait, và cách dẫn người xem từ video → cài/dùng bot.

### Yêu cầu định dạng đầu ra
1. PHẦN 2, 4, 5 trình bày dạng **bảng kỹ thuật**, cột gồm: `Kỹ thuật (Việt + English) | Cơ chế tâm lý | Khi nào dùng | Ví dụ/mẫu câu`.
2. Tạo một **"HOOK BANK"** ở cuối: tối thiểu 15 mẫu hook điền-sẵn (template có chỗ trống) bằng tiếng Việt, gắn nhãn dạng hook và phù hợp bối cảnh tu tiên.
3. Cung cấp **1 khung kịch bản mẫu HOÀN CHỈNH 30s** cho bối cảnh quảng bá bot tu tiên: chia theo giây, mỗi nhịp ghi rõ (mục tiêu | hình ảnh | narration | kỹ thuật áp dụng).
4. Song ngữ: thuật ngữ giữ tiếng Anh, giải thích tiếng Việt.
5. Cuối báo cáo: **bảng tra ngược "Mục tiêu cảm xúc → kỹ thuật hook + cấu trúc + tiết tấu nên dùng"**.
6. Trích nguồn uy tín (StudioBinder, sách biên kịch như Save the Cat, lý thuyết comedy/timing, nghiên cứu/insight nền tảng TikTok–YouTube về retention).

### Ràng buộc
- Ưu tiên độ ĐẦY ĐỦ và tính ỨNG DỤNG (template, ví dụ sẵn dùng) hơn lý thuyết suông.
- Mọi mẫu câu phải phù hợp khán giả Việt mê tu tiên, lồng được vào thế giới donghua.
- Tối ưu cho video AI hoạt hình dọc 9:16, 30–60s, không có người thật xuất hiện.
- Mục tiêu cuối là MARKETING: mỗi kỹ thuật cần phục vụ việc khoe giá trị bot và kéo người xem hành động, không chỉ giải trí.
