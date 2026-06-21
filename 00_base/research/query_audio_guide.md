# Deep Research Query — Audio Guide (Nhạc / SFX / Voiceover Donghua)

> Dán vào Gemini Deep Research (2.5 Pro / Deep Research mode).
> Mục tiêu: tạo `00_base/audio_guide.md` cho stage Âm thanh của pipeline video AI donghua quảng bá bot Discord.

---

## PROMPT

Bạn là sound designer / nhà sản xuất âm nhạc kiêm đạo diễn âm thanh cho phim hoạt hình 3D donghua tiên hiệp/cổ trang. Hãy thực hiện báo cáo nghiên cứu chuyên sâu, đầy đủ và ứng dụng cao về **THIẾT KẾ ÂM THANH CHO VIDEO NGẮN DONGHUA** (nhạc nền, hiệu ứng âm thanh, và lồng tiếng narration), phục vụ video AI dọc 9:16, 30–60 giây, marketing bot Discord tu tiên. Narration phong cách donghua **giọng Trung + phụ đề tiếng Việt**.

### Phạm vi bắt buộc

**PHẦN 1 — NHẠC NỀN (BGM) CỔ PHONG / XIANXIA**
- Đặc trưng âm nhạc tiên hiệp: nhạc cụ chủ đạo (đàn tranh guzheng, sáo trúc dizi, nhị hồ erhu, đàn tì bà pipa, trống) và xu hướng phối hybrid với orchestral/epic/electronic hiện đại.
- **Mood mapping** theo từng nhịp video: nhạc cho HOOK (gây sốc), BUILD (leo thang), CLIMAX (cao trào), PAYOFF/CTA. Gợi ý tempo/BPM và cường độ cho mỗi nhịp.
- Cấu trúc một bản nhạc nền hiệu quả cho 30s và 60s (intro–build–drop–outro), cách tạo điểm rơi (beat drop) đồng bộ cắt cảnh.

**PHẦN 2 — NGUỒN NHẠC & CÔNG CỤ (cho tài khoản thương mại/brand)**
- Thư viện nhạc bản quyền an toàn cho mục đích marketing (royalty-free/licensed): các nền tảng uy tín và mô hình license.
- Công cụ tạo nhạc bằng AI (vd Suno, Udio...) — khả năng tạo nhạc cổ phong, lưu ý quyền sử dụng thương mại.
- **Cảnh báo bản quyền:** rủi ro khi dùng trending audio/nhạc nền có bản quyền trên tài khoản brand/marketing (khác tài khoản cá nhân), cách dùng trend an toàn.

**PHẦN 3 — SOUND DESIGN / SFX TIÊN HIỆP**
Thư viện hiệu ứng âm thanh đặc thù, phân nhóm: chiến đấu (kiếm ngân, kiếm khí xé gió, va chạm pháp bảo), thiên nhiên/khí (gió, sương, lá rơi), năng lượng (linh khí trào dâng, đột phá bùng nổ, thiên kiếp/sét), môi trường tiên môn (chuông, mõ, không gian linh thiêng), và **SFX giao diện "hệ thống/bot"** (tiếng UI cổ-công nghệ khi giao diện hiện ra, thông báo thăng cấp). Với mỗi nhóm: vai trò, cách layer nhiều lớp SFX, và nguồn lấy SFX uy tín.

**PHẦN 4 — VOICEOVER / NARRATION GIỌNG TRUNG DONGHUA**
- Đặc trưng giọng narration donghua: tông trầm hùng/trang nghiêm, văn phong cổ ngữ, cách ngắt nhịp tạo uy lực.
- **Cách tạo narration giọng Trung chất lượng cao bằng AI TTS:** các công cụ hỗ trợ tiếng Trung tốt (vd ElevenLabs và voice phù hợp, các TTS chuyên tiếng Trung), so sánh chất lượng/giá; mẹo viết script để TTS đọc tự nhiên; tốc độ đọc chuẩn.
- Cách phối **narration tiếng Trung + phụ đề tiếng Việt** (đồng bộ timing), và khi nào nên dùng giọng người thật vs AI.

**PHẦN 5 — MIXING & ĐỒNG BỘ (mobile-first)**
- Ducking (tự hạ nhạc khi có narration), cân bằng 3 lớp: nhạc / SFX / voice.
- Beat-syncing: khớp điểm cắt cảnh với nhịp nhạc; kỹ thuật "silence beat" (tắt âm trước khoảnh khắc quyết định) và quy trình tension–release 3 giai đoạn (tích tụ → im lặng → bùng nổ).
- Chuẩn âm lượng (loudness/LUFS) tối ưu cho xem trên điện thoại, và lưu ý nhiều người xem TẮT TIẾNG (vai trò SFX/sub bù lại).

### Yêu cầu định dạng đầu ra
1. PHẦN 1 và 3 trình bày dạng **bảng**: `Hạng mục (Việt + English) | Vai trò/Mood | Khi nào dùng | Gợi ý cụ thể (nhạc cụ/tên SFX/từ khoá tìm)`.
2. PHẦN 2 và 4: bảng so sánh **công cụ/nền tảng** (tên | loại | thương mại OK? | ưu/nhược | gợi ý dùng).
3. Tạo **"AUDIO MAP cho khung 30s"**: bảng theo giây ghép nhạc + SFX + voice cho 1 video đột phá cảnh giới mẫu.
4. Một **"SFX Library"** gắn nhãn theo tình huống tu tiên, kèm từ khoá tìm trên thư viện SFX.
5. Song ngữ: thuật ngữ giữ tiếng Anh, giải thích tiếng Việt.

### Ràng buộc
- Tất cả phải **an toàn bản quyền cho tài khoản marketing/brand**.
- Tối ưu video dọc 9:16, 30–60s, mobile-first, nhiều người xem tắt tiếng.
- Bám thẩm mỹ donghua tiên hiệp; narration giọng Trung + sub Việt.
- Ưu tiên công cụ/nguồn có thật, đang hoạt động, kèm đánh giá thực dụng.
