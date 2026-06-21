# Deep Research Query — World Bible (Bối cảnh / Đạo cụ / VFX Donghua)

> Dán vào Gemini Deep Research (2.5 Pro / Deep Research mode).
> Mục tiêu: tạo `00_base/world_bible.md` — thư viện bối cảnh, pháp bảo, hiệu ứng cho Prompt-er (giống cách character_sheet làm cho nhân vật).

---

## PROMPT

Bạn là Environment Concept Artist / VFX Art Director cho phim hoạt hình 3D donghua tiên hiệp, kiếm hiệp, cổ trang kỳ ảo. Hãy thực hiện báo cáo nghiên cứu chuyên sâu, đầy đủ và ứng dụng cao về **THƯ VIỆN BỐI CẢNH, ĐẠO CỤ/PHÁP BẢO VÀ HIỆU ỨNG (VFX) TRONG DONGHUA 3D**, phục vụ viết prompt cho công cụ AI (Midjourney, Seedance, Google Flow/Veo), phong cách 3D donghua điện ảnh, dọc 9:16, để marketing một bot Discord nhập vai tu tiên.

### Phạm vi bắt buộc

**PHẦN 1 — BỐI CẢNH / LOCATIONS**
Liệt kê và mô tả thiết kế các bối cảnh điển hình. Tối thiểu: tiên môn/cung điện trên mây, đỉnh núi tu luyện, rừng trúc, đại điện tông môn, bí cảnh/hang động linh khí, thành cổ trang, ma vực/u minh, thiên giới/tiên cảnh, đài luyện đan, lôi đài tỉ thí, biển mây hoàng hôn, thác nước linh tuyền. Với MỖI bối cảnh: mô tả, mood, bảng màu chủ đạo, thời gian/ánh sáng đặc trưng.

**PHẦN 2 — ĐẠO CỤ / PHÁP BẢO**
Thư viện vật phẩm tiên hiệp. Tối thiểu: phi kiếm/thần kiếm, đan lô (lò luyện đan), **ngọc giản (jade slip)** — quan trọng vì giao diện bot sẽ hiện ra từ đây, trận pháp/bát quái, ngọc bội hộ mệnh, phất trần, bầu rượu, **lệnh bài (token bài)** — dùng cho CTA gắn logo Discord, đan dược, trứng/ấu thú linh thú, pháp khí phòng ngự. Với mỗi vật: mô tả, vai trò trong cảnh, và **lưu ý nhất quán AI** (đồ vật phức tạp khó giữ ổn định — mẹo đơn giản hoá).

**PHẦN 3 — VFX / HIỆU ỨNG LINH KHÍ**
Hệ hiệu ứng đặc trưng. Tối thiểu: kiếm khí (sword qi), thiên kiếp/lôi kiếp (tribulation lightning), sóng xung kích đột phá (breakthrough shockwave), hạt linh khí (spirit particles), vệt khói mực (ink-wash energy), aura phe chính (Yang phát sáng) vs ma (Yin hút sáng), hào quang đột phá lên cảnh giới, và **hiệu ứng "giao diện hệ thống/bot"** (ánh sáng công nghệ cổ-kỳ ảo lồng trong thế giới tu tiên). Với mỗi hiệu ứng: mô tả, ý nghĩa, **độ khả thi trên AI video** và mẹo prompt tránh lỗi.

**PHẦN 4 — THỜI GIAN / THỜI TIẾT / KHÔNG KHÍ**
Cách các điều kiện môi trường (bình minh, hoàng hôn, đêm trăng, trăng máu, sương mù, mưa, tuyết, bão linh khí) thay đổi mood và palette của cùng một bối cảnh — dùng để khớp cảm xúc từng nhịp video.

**PHẦN 5 — TÍCH HỢP GIAO DIỆN BOT VÀO THẾ GIỚI (quan trọng cho marketing)**
Cách trực quan hóa "Thần Cơ Hệ Thống / Pháp Bảo" (chính là bot Discord) thành vật thể hợp thế giới donghua mà vẫn gợi tính công nghệ: ngọc giản → giao diện ánh sáng holographic, bảng thông báo phát sáng, chữ lệnh `/...` phát sáng vàng kim, glow xanh công nghệ. Nguyên tắc "show don't tell" — biến tính năng thành hiện tượng trong cảnh thay vì thuyết minh.

**PHẦN 6 — GIỮ NHẤT QUÁN BỐI CẢNH/VFX TRÊN AI**
Yếu tố nào dễ/khó giữ nhất quán; cách dùng style reference (--sref) cho location, và mẹo prompt cho hiệu ứng/pháp bảo phức tạp.

### Yêu cầu định dạng đầu ra
1. PHẦN 1, 2, 3 trình bày dạng **bảng**, cột gồm: `Hạng mục (Việt + English) | Mô tả & mood | Khi nào dùng | Cụm prompt Midjourney (English) | Cụm prompt Seedance/Veo (English)`.
2. Tạo **"Asset Token Library"** ở cuối: với mỗi bối cảnh/pháp bảo/VFX chính, cho 1 đoạn token cô đọng (~12–20 từ English) tái sử dụng cố định trong prompt (giống character token).
3. Cuối báo cáo: **bảng tra ngược "Cảnh cần kể → bối cảnh + đạo cụ + VFX nên dùng"** (theo ý đồ đạo diễn).
4. Song ngữ: thuật ngữ giữ tiếng Anh, giải thích tiếng Việt.
5. Trích nguồn uy tín (art của donghua nổi tiếng, concept art tiên hiệp, tài liệu environment/VFX design).

### Ràng buộc
- Giữ thẩm mỹ donghua gốc Hoa (KHÔNG lai phương Tây/anime Nhật).
- Tối ưu khung dọc 9:16 (tư duy trục đứng, chiều sâu), 30–60s.
- Ưu tiên hiệu ứng/đạo cụ mà AI tái tạo ổn định; cảnh báo cái dễ lỗi và cách né.
- Phục vụ marketing: nhiều cảnh phải lồng được giao diện bot tự nhiên.
