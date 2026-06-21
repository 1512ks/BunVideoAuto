# Deep Research Query — Drama "mì ăn liền" / quảng cáo game (Hội thoại · Ức chế→Thỏa mãn · Lật kèo)

> Dán toàn bộ phần dưới (mục PROMPT) vào Gemini Deep Research (2.5 Pro / Deep Research mode).
> Mục tiêu: bổ sung file luật chơi mới `00_base/storytelling_meanlien.md` + viết lại agent `02_agents/writer.md` và `01_templates/script_template.md` sang **register "drama mì ăn liền"** (kịch bản HỘI THOẠI nhân vật) cho pipeline video AI.
> Bối cảnh giữ nguyên: thế giới **donghua tiên hiệp/cổ trang 3D** (style_bible/world_bible không đổi). Cái thay đổi: lớp KỂ CHUYỆN chuyển từ "epic marketing" sang **melodrama lùa gà**, lời thoại **tiếng Việt** giữa nhiều nhân vật.
> Phân biệt với research cũ: `query_storytelling_shortform.md` đã phủ nền tảng giữ chân/hook/drama/hài tổng quát (TÁI SỬ DỤNG ~75%). Query NÀY chỉ đào sâu phần CÒN THIẾU: công thức genre mì ăn liền + nghệ thuật viết hội thoại + xử lý lip-sync trong video AI.

---

## PROMPT

Bạn là chuyên gia biên kịch quảng cáo hiệu suất (performance creative) và chiến lược nội dung viral cho game mobile/ứng dụng tại thị trường Việt Nam & Đông Nam Á, am hiểu sâu định dạng quảng cáo **"drama mì ăn liền" / "lùa gà"** đang phủ kín Facebook và TikTok. Hãy thực hiện một báo cáo nghiên cứu chuyên sâu, đầy đủ và có hệ thống về **CÔNG THỨC KỂ CHUYỆN, VIẾT HỘI THOẠI VÀ TIẾT TẤU CỦA THỂ LOẠI QUẢNG CÁO DRAMA NGẮN NÀY** — loại video melodrama cường điệu, lật kèo thỏa mãn, dùng để quảng bá game/ứng dụng.

Bối cảnh ứng dụng cụ thể (RẤT QUAN TRỌNG, mọi ví dụ phải bám sát):
- Video hoạt hình **3D donghua tiên hiệp / cổ trang Trung Hoa**, dọc 9:16, dài **~60 giây**, không có người thật.
- Sản phẩm quảng bá: một **bot Discord nhập vai đa hệ thống** (tu tiên đột phá/độ kiếp, quan trường cung đấu chính–tà, chiến tranh 2 phe "hắc hóa", săn boss, pet, chat mỹ nhân AI). Sản phẩm được "đóng vai" như một **hệ thống/pháp bảo thần kỳ** giúp nhân vật lật ngược số phận.
- **Lời thoại là tiếng Việt**, dạng ĐỐI ĐÁP giữa nhiều nhân vật (vd mẹ chồng–nàng dâu, sư huynh phản bội–nữ chính, hôn phu bội bạc–tiểu tam). Đây là điểm khác biệt cốt lõi: KHÔNG phải voiceover đơn thoại.
- Khán giả: game thủ Việt 16–28, mê truyện/phim tu tiên–cổ trang, quen "nuốt" drama lùa gà trên feed.
- Mục tiêu cuối là MARKETING: mỗi kỹ thuật phải phục vụ việc kéo người xem cài/dùng bot.

### Phạm vi bắt buộc bao phủ

**PHẦN 1 — GIẢI PHẪU THỂ LOẠI "DRAMA MÌ ĂN LIỀN / LÙA GÀ"**
- Định nghĩa và đặc trưng nhận diện của định dạng quảng cáo drama ngắn này (vì sao gọi "mì ăn liền", vì sao hiệu quả với thuật toán FB/TikTok dù chất lượng sản xuất thấp).
- Phân tích **tâm lý học đằng sau sức hút**: melodrama cường điệu, công lý đền bù (just-world / wish-fulfillment), khoái cảm trả thù (revenge fantasy / catharsis), đồng cảm nạn nhân.
- ⭐ **Cơ chế lõi "ỨC CHẾ → THỎA MÃN" (frustration → satisfaction / rage-bait → payoff):** giải thích cơ chế tâm lý, liều lượng "ức chế" tối ưu (đủ tức nhưng không bỏ đi), thời điểm "xả" (release). Phân biệt rõ với **bait-and-switch / gameplay-mismatch** (cố tình chơi ngu để người xem ngứa tay) — cơ chế, rủi ro, khi nào dùng được khi nào phản tác dụng.
- Vì sao genre này khác cấu trúc "epic/khao khát bứt phá": ở đây động cơ giữ chân là **bất công cần được giải quyết**, không phải vinh quang.

**PHẦN 2 — TAXONOMY MÔ-TÍP MELODRAMA (nén trong ~60s)**
Phân loại đầy đủ các MÔ-TÍP cốt truyện kinh điển của genre, mỗi mô-típ là một bảng/khối gồm: cơ chế cảm xúc · cấu trúc rút gọn · "điểm ức chế" đặt ở đâu · "điểm lật kèo/thỏa mãn" đặt ở đâu · cách bám bối cảnh tu tiên/cổ trang · cách lồng sản phẩm thành nguồn sức mạnh lật kèo. Tối thiểu bao phủ:
- Bị khinh thường/coi là phế vật → lật mặt thành cao thủ (underdog reveal)
- Phản bội/cắm sừng (hôn phu + tiểu tam) → trả thù
- Mẹ chồng–nàng dâu / khắc nghiệt gia tộc → vùng lên
- Nghèo hèn bị chà đạp → đổi đời (rags to riches)
- Trùng sinh/tái sinh báo thù (regression revenge — rất ăn ở thị trường truyện convert VN)
- Bị đuổi khỏi tông môn/gia tộc → trở về nghiền nát
- Hiểu lầm/nhục nhã nơi đông người → minh oan + lật ngược
(Thêm các mô-típ phổ biến khác nếu nghiên cứu phát hiện.)

**PHẦN 3 — CẤU TRÚC KỊCH BẢN 60s CHO DRAMA LẬT KÈO**
- Khung cấu trúc đặc thù theo giây (gợi ý: **Bất công/Setup nạn nhân → Đè nén/Ức chế leo thang → Giọt nước tràn ly / Bước ngoặt → Lật kèo nhờ "hệ thống" → Trả đũa thỏa mãn (comeuppance) → CTA**). Cho phân bổ thời lượng mẫu (theo giây) cho video 60s và biến thể 30s.
- Quy tắc **nhân–quả BUT/THEREFORE** áp vào drama trả thù.
- Kỹ thuật **mở màn (cold open)**: phải dựng nạn nhân + kẻ phản diện + bất công trong 0–5s mà khán giả lập tức "đứng về phe" nạn nhân.
- ⭐ **Khoảnh khắc "lật kèo" (the turn):** cách dàn dựng cú twist quyền lực sao cho thỏa mãn tối đa (timing, beat im lặng trước cú lật, phản ứng "đứng hình" của kẻ ác).
- Cách **lồng sản phẩm (bot) thành đòn bẩy lật kèo** một cách show-don't-tell, không lộ liễu — sản phẩm xuất hiện đúng lúc nạn nhân chạm đáy.

**PHẦN 4 — ⭐ NGHỆ THUẬT VIẾT HỘI THOẠI (Dialogue craft) — TRỌNG TÂM**
- Nguyên tắc viết thoại cho video ngắn: ngắn, đắt, mỗi câu đẩy xung đột; tránh thoại giải thích (on-the-nose).
- **Line "đắt"**: cách viết câu thoại punchline gây phẫn nộ (của kẻ ác) và câu thoại "đập mặt" thỏa mãn (của nạn nhân lật kèo). Cho nhiều **mẫu câu thoại điền sẵn** (template song ngữ: thoại tiếng Việt, có thể kèm biến thể giọng cổ trang/tiên hiệp).
- Nhịp đối đáp: số lượt thoại tối ưu trong 60s, độ dài mỗi câu (số từ), cách dùng **khoảng lặng/beat** giữa các câu để punchline "ăn".
- Phân vai giọng: kẻ ác (kiêu ngạo/cay nghiệt) vs nạn nhân (nhẫn nhịn → bùng nổ) — đặc điểm ngôn ngữ từng tuyến.
- Cân bằng **thoại vs text-on-screen vs SFX**: phần lớn người xem để tắt tiếng → khi nào ưu tiên chữ, khi nào cần nghe thoại.

**PHẦN 5 — ⚠️ XỬ LÝ LIP-SYNC & THOẠI TRONG VIDEO HOẠT HÌNH AI (ràng buộc kỹ thuật)**
Đây là phần kỹ thuật bắt buộc, vì sản phẩm là video AI (Seedance/Veo/tương tự), không quay người thật:
- Hiện trạng năng lực **lip-sync của các công cụ video AI 2025–2026** (Google Veo, ByteDance Seedance, Kling, Runway, HeyGen…): công cụ nào khớp khẩu hình tốt, giới hạn (độ dài câu, ngôn ngữ tiếng Việt, nhân vật cổ trang), pipeline thường dùng (gen video câm → ghép lip-sync, hay TTS+lip-sync một bước).
- **Các convention NÉ lip-sync mà vẫn truyền tải hội thoại** (quan trọng cho chất lượng & chi phí): thoại off-screen / lồng tiếng trên cảnh phản ứng, góc qua vai (OTS) giấu miệng, cận cảnh mắt/biểu cảm + sub, bong bóng thoại/text drama, cắt sang vật/cảnh khi nhân vật nói, dùng narration xen kẽ. Khi nào nên lip-sync thật, khi nào nên né.
- Khuyến nghị **quy ước viết kịch bản** để thoại "gen được" trên công cụ AI: nên ghi chú gì trong script để khâu gen video/audio không vỡ (vd đánh dấu câu nào on-screen lip-sync, câu nào off-screen VO).
- Lưu ý đặc thù nhân vật donghua (mặt duy mỹ, ít cử động phức tạp) khi cần biểu cảm tranh cãi gay gắt.

**PHẦN 6 — HOOK & TIẾT TẤU ĐẶC THÙ GENRE**
- Phân loại **hook 0–3s riêng cho drama lật kèo** (khác hook epic): hook "câu nói cay nghiệt" (kẻ ác sỉ nhục ngay câu đầu), hook "khoảnh khắc nhục nhã", hook "lời tuyên bố hỗn", hook in-medias-res giữa cuộc cãi, hook "POV nạn nhân". Mỗi dạng: cơ chế + mẫu câu mở màn điền sẵn.
- Tiết tấu **đè nén & xả** (suppression & release): cách kéo căng sự ức chế bằng âm thanh/cắt cảnh, beat im lặng trước cú lật, "impact" lúc trả đũa.
- **Satisfying loop & comment-bait** đặc thù: câu hỏi đặt cuối ("Nếu là bạn, bạn có tha thứ?"), bait tranh luận đạo đức.

**PHẦN 7 — LỒNG SẢN PHẨM & CTA KHÔNG PHÁ MẠCH**
- Cách reveal sản phẩm (bot = "hệ thống/pháp bảo" cứu nạn nhân) đúng nhịp lật kèo, không bị cảm giác quảng cáo gãy mạch.
- Mẫu **CTA nhập vai** chuyển từ drama sang hành động cài bot (giữ tông cổ trang/tiên hiệp).
- Lưu ý **rủi ro chính sách quảng cáo** Meta/TikTok với rage-bait & gameplay-mismatch (nội dung gây hiểu lầm dễ bị từ chối/bóp reach) — cách giữ "ức chế" mà không vi phạm.

### Yêu cầu định dạng đầu ra
1. PHẦN 2 (mô-típ), PHẦN 4 (mẫu thoại), PHẦN 6 (hook) trình bày dạng **bảng**, cột gồm: `Tên (Việt + English) | Cơ chế tâm lý | Khi nào dùng | Ví dụ/mẫu câu (bám bối cảnh tu tiên)`.
2. Tạo một **"DIALOGUE BANK"**: tối thiểu **20 mẫu câu thoại điền-sẵn** (có chỗ trống `[...]`) bằng tiếng Việt — chia 2 nhóm: câu "gây ức chế" (kẻ ác) và câu "lật mặt thỏa mãn" (nạn nhân), gắn nhãn mô-típ phù hợp.
3. Tạo một **"HOOK BANK drama"**: tối thiểu **12 mẫu hook 0–3s** điền-sẵn cho genre lật kèo, gắn nhãn dạng hook.
4. Cung cấp **1 kịch bản mẫu HOÀN CHỈNH 60s** (mô-típ tự chọn, vd "con dâu phế vật bị mẹ chồng tông môn khinh → lật mặt thành Tiên Tôn nhờ hệ thống"): chia theo giây, mỗi nhịp ghi rõ `(mục tiêu | hình ảnh 9:16 | THOẠI nhân vật tiếng Việt (ghi rõ ai nói, on/off-screen) | text overlay/SFX | kỹ thuật áp dụng)`.
5. Song ngữ: thuật ngữ chuyên môn giữ tiếng Anh, giải thích tiếng Việt.
6. Cuối báo cáo: **bảng tra ngược "Mục tiêu cảm xúc (phẫn nộ / hả hê / đồng cảm / tò mò) → mô-típ + hook + cấu trúc + nhịp nên dùng"**.
7. Trích nguồn uy tín: nghiên cứu performance marketing/UA, phân tích định dạng quảng cáo mobile game (vd các blog UA, AppLovin/Meta creative best practices), lý thuyết biên kịch melodrama & catharsis, tài liệu về dialogue writing, và tư liệu cập nhật về năng lực lip-sync của công cụ video AI (Veo/Seedance/Kling…) 2025–2026.

### Ràng buộc
- Ưu tiên độ ĐẦY ĐỦ và tính ỨNG DỤNG (template thoại, ví dụ sẵn dùng) hơn lý thuyết suông.
- Mọi ví dụ/mẫu câu phải đặt được vào **thế giới donghua tiên hiệp/cổ trang** và **lồng được sản phẩm bot** — KHÔNG dùng bối cảnh hiện đại đời thường.
- Lời thoại là **tiếng Việt**, đối đáp nhiều nhân vật (không phải voiceover một giọng).
- Tối ưu cho video AI hoạt hình dọc 9:16, ~60s, không có người thật; phải tính tới ràng buộc lip-sync của công cụ AI (PHẦN 5).
- Giữ nhịp "ức chế → thỏa mãn" làm xương sống; mỗi kỹ thuật phục vụ giữ chân + kéo cài bot, đồng thời tránh vi phạm chính sách quảng cáo.
