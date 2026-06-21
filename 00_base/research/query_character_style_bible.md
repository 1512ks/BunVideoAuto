# Deep Research Query — Style Bible nhân vật Donghua (Tu tiên / Cổ trang)

> Dán toàn bộ phần dưới vào Gemini Deep Research (2.5 Pro / Deep Research mode).
> Mục tiêu: xây `00_base/style_bible.md` (design language theo archetype) + `00_base/character_sheet.md` (template thiết kế nhân vật) cho pipeline video AI.

---

## PROMPT

Bạn là Art Director / Character Designer chuyên về phim hoạt hình 3D Trung Quốc (Donghua) thể loại tiên hiệp (Xianxia), kiếm hiệp (Wuxia) và cổ trang kỳ ảo. Hãy thực hiện một báo cáo nghiên cứu chuyên sâu, đầy đủ và có hệ thống về **STYLE BIBLE CÁC LOẠI NHÂN VẬT (character archetypes) trong Donghua 3D**, phục vụ trực tiếp việc thiết kế nhân vật và viết prompt cho công cụ tạo ảnh/video AI (Midjourney, Seedance, Google Flow/Veo) theo phong cách hoạt hình 3D donghua điện ảnh, định dạng dọc 9:16.

### Phạm vi bắt buộc bao phủ

**PHẦN 1 — NGÔN NGỮ THẨM MỸ CHUNG (Visual style foundation)**
- Đặc trưng phân biệt donghua 3D tiên hiệp với 3D phương Tây (Pixar/Disney) và anime 2D Nhật: tỉ lệ cơ thể, tạo hình khuôn mặt, chất render (skin, vải, tóc), độ "khí vận".
- Triết lý thẩm mỹ Trung Hoa áp dụng: khí vận sinh động, hư–thực, thư pháp, ảnh hưởng tranh thủy mặc.
- Quy chuẩn render hiện đại: Unreal Engine 5, subsurface scattering da, vật lý tóc/vải, hiệu ứng hạt linh khí.

**PHẦN 2 — BẢNG MÀU & BIỂU TƯỢNG MÀU SẮC (Color symbolism)**
- Ý nghĩa màu trong văn hoá Trung Hoa và quy ước donghua: trắng/xanh ngọc (chính đạo, thanh cao), đen/đỏ huyết/tím tối (ma đạo, tà), vàng kim (đế vương, thần thánh), v.v.
- Cách dùng màu để PHÂN ĐỊNH phe phái (chính/tà) và cảnh giới tu vi qua palette.

**PHẦN 3 — HỆ THỐNG ARCHETYPE NHÂN VẬT (phần trọng tâm)**
Liệt kê và mô tả thiết kế đầy đủ các loại nhân vật điển hình. Với MỖI archetype, nêu rõ: vai trò, tính cách điển hình, kiểu tóc, phục trang (hán phục/đạo bào/giáp), bảng màu đặc trưng, đạo cụ/pháp bảo đi kèm, đặc điểm khuôn mặt & khí chất, và hiệu ứng linh khí/aura. Bao gồm tối thiểu:
- Nam chính tu sĩ (young male cultivator / sword hero)
- Nữ chính / tiên tử (female lead / celestial fairy)
- Sư tôn – lão tổ (elder master / sect ancestor)
- Phản diện ma đạo (demonic cultivator / dark lord)
- Yêu / ma thú nhân hình (demon, fox spirit, monster in human form)
- Linh thú / thần thú (spirit beast: rồng, phượng, kỳ lân, hồ ly)
- Hoàng tộc / công chúa cổ trang (royalty / princess)
- Kiếm tu vs Đan tu vs Thể tu vs Pháp tu (phân loại theo hệ tu luyện và cách tạo hình khác nhau)
- Ẩn sĩ / cao nhân thần bí
- Nữ sát thủ / nữ hiệp (female assassin / warrior)

**PHẦN 4 — BIỂU THỊ CẢNH GIỚI TU VI QUA HÌNH ẢNH (Power-level visual cues)**
Cách thể hiện sự khác biệt tu vi/đẳng cấp NGAY trên thiết kế nhân vật: độ tinh xảo phục trang, cường độ aura, pháp bảo, mắt phát sáng, ấn ký, hào quang sau lưng, particle density. Lập thang bậc thị giác từ phàm nhân → tu sĩ sơ cấp → cao thủ → tiên/thần.

**PHẦN 5 — BẢN SẮC TÔNG MÔN / PHE PHÁI (Faction identity)**
Cách thiết kế nhận diện đồng bộ cho một tông môn/thế lực: màu chủ đạo, hoạ tiết thêu, emblem, kiểu đồng phục đạo bào, để các nhân vật cùng phái trông liền mạch nhưng vẫn phân biệt được cấp bậc.

**PHẦN 6 — GIỮ NHẤT QUÁN NHÂN VẬT TRÊN AI (Consistency engineering)**
- Những yếu tố thiết kế nào DỄ và KHÓ giữ nhất quán qua nhiều ảnh/shot khi dùng AI (mặt, trang phục, pháp bảo, hoa văn).
- Chiến lược khoá nhân vật: dùng character reference (Midjourney --cref/--cw), style reference (--sref), turnaround sheet, image-to-video.
- Mẹo viết "token mô tả nhân vật" cô đọng, ổn định để tái dùng ở mọi shot mà không bị AI đổi ngoại hình.

### Yêu cầu định dạng đầu ra
1. PHẦN 3 trình bày dạng **bảng thiết kế** cho mỗi archetype, cột gồm: `Archetype (Việt + English) | Tính cách & vai trò | Tóc / Phục trang / Màu | Pháp bảo & đạo cụ | Khí chất & aura`.
2. Với MỖI archetype, bổ sung 2 cột prompt thực dụng:
   - `Cụm prompt Midjourney (English)` — tả ngoại hình để gen "ảnh thẻ" nhân vật chuẩn (full character design).
   - `Cụm prompt Seedance/Veo (English)` — tả nhân vật đó trong một cảnh động đặc trưng.
3. Song ngữ: thuật ngữ giữ tiếng Anh, giải thích tiếng Việt.
4. Cuối báo cáo: một **"Character Token Library"** — với mỗi archetype, cho 1 đoạn token ngoại hình cô đọng (~15–25 từ tiếng Anh) dùng làm khối tái sử dụng cố định trong mọi prompt.
5. Trích nguồn uy tín (tài liệu character design, art của các donghua nổi tiếng như Fox Spirit Matchmaker / 狐妖小红娘, Jade Dynasty / 诛仙, Sword and Fairy / 仙剑, Heaven Official's Blessing, White Snake, Ne Zha; bài viết về Chinese color symbolism, hán phục).

### Ràng buộc
- Ưu tiên độ ĐẦY ĐỦ và tính ỨNG DỤNG (prompt sẵn dùng) hơn văn chương.
- Mọi khẳng định về màu sắc/biểu tượng cần có cơ sở văn hoá hoặc dẫn nguồn.
- Giữ thẩm mỹ donghua gốc Hoa (KHÔNG lai phương Tây / anime Nhật), phục vụ video dọc 9:16, phong cách 3D điện ảnh.
- Tránh chi tiết bàn tay phức tạp (AI dễ lỗi); ưu tiên các đặc điểm thiết kế AI tái tạo ổn định.
