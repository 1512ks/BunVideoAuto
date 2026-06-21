# CẨM NANG SẢN XUẤT 1 VIDEO (thủ công — chưa cần app/API)

> Dùng khi chưa code app. "Engine text" = Claude (phiên chat này). Ảnh/video làm tay trong giao diện tool.
> Ví dụ chạy theo `projects/video_002/` (đã có sẵn script.md + shotlist.json + push.md).

---

## STAGE 0 — Tài sản nền (LÀM 1 LẦN, dùng cho mọi video) ⚠️ làm trước
Đây là phần đang khoá pipeline. Xong 1 lần là tái dùng mãi.

**0.1 — SREF (chất phong cách chung):**
1. Mở Midjourney (Discord). Gen 1 ảnh donghua đẹp đúng chất (lấy prompt từ `style_bible §1–3`).
2. Chọn ảnh ưng nhất → dùng làm style reference (kéo vào ô hoặc lấy URL/mã `--sref`).
3. Ghi mã đó thay cho mọi `<SREF>` trong shotlist + ghim vào `00_base/style_bible.md §7`.

**0.2 — Nhân vật chuẩn (cref):** với mỗi nhân vật trong `shotlist.characters_used`:
1. Gen **turnaround sheet** (prompt mẫu trong `character_sheet §A bước 1`, đổi token nhân vật).
2. Chọn 1 ảnh đẹp → upload làm reference → lấy **URL**.
3. Thay URL đó cho `<URL_YeuHau>` / `<URL_NamChinh>`... trong shotlist.
> video_002 cần 2 nhân vật: Yêu Hậu + Nam chính (tu sĩ/nho sinh).

**0.3 — Logo:** lưu `logo.png` vào `00_base/refs/brand/`.

---

## STAGE 1 — TEXT (Claude — đã xong cho video_002)
Không cần API. Cách dùng Claude làm 4 "agent":
- Cách A (đang dùng): ra lệnh thẳng trong chat — "chạy ideator" → chọn concept → "chạy writer" → "chạy prompter" → "chạy push".
- Cách B (claude.ai riêng): mở chat mới, dán nội dung `02_agents/<agent>.md` + các file `00_base/*` liên quan + input bước trước → nhận output → lưu vào `projects/<id>/`.

Kết quả cần có (✅ video_002 đã đủ): `script.md` · `shotlist.json` · `push.md`.

---

## STAGE 2 — KEYFRAMES (Midjourney · ảnh tĩnh từng shot)
Mở `shotlist.json`. Với MỖI shot:
1. Copy `midjourney_prompt` (đã thay `<SREF>` và `<URL_...>` từ Stage 0).
2. Dán vào Midjourney `/imagine` → gen → chọn ảnh đẹp nhất, khớp `description_vi`.
3. Nếu lỗi (mặt/tay/đồ vật méo) → **Vary Region** hoặc re-roll. Đồ vật phức tạp → đơn giản hoá theo mẹo `world_bible §2`.
4. Lưu `projects/<id>/keyframes/shot_0X.png`.

🛑 **CHỐT DUYỆT QUAN TRỌNG NHẤT Ở ĐÂY** — chỉ shot nào ảnh ĐẸP mới cho lên Stage 3. Ảnh xấu mà gen video = đốt credit oan.

---

## STAGE 3 — VIDEO CLIPS (Seedance / Google Flow · image-to-video)
Với MỖI shot:
1. Vào Seedance (hoặc Google Flow/Veo), chọn **Image-to-Video**.
2. Upload `keyframes/shot_0X.png` làm **first frame**.
3. Dán `seedance_prompt` của shot đó.
4. Set: tỉ lệ **9:16**, thời lượng theo `duration_sec`, **Image Strength ≥ 0.85** (ép bám ảnh, chống biến dạng).
5. Gen → chọn bản mượt nhất → lưu `clips/shot_0X.mp4`.
> Shot orbit/khó: dùng **start frame + end frame** nếu tool hỗ trợ (xem world_bible §6). Veo để dành cho shot "hero" (đắt hơn).

---

## STAGE 4 — AUDIO
1. **Voiceover:** copy `TỔNG NARRATION (zh)` trong script → CosyVoice 2 (hoặc ElevenLabs) giọng nam trầm → xuất `audio/voiceover.mp3`. Chèn `[pause]`/`...` để ngắt nhịp (audio_guide §5).
2. **Nhạc:** theo `audio.music_mood` → tạo bằng Suno/Udio (trả phí, xuất WAV) HOẶC lấy từ CML/Epidemic. → `audio/music.mp3`.
3. **SFX:** theo cột `sfx` từng shot → tải từ Epidemic/Freesound (dùng từ khóa song ngữ `audio_guide §4`). → `audio/sfx/`.

---

## STAGE 5 — GHÉP (CapCut / Premiere / ffmpeg)
1. Xếp 9 clips theo thứ tự + đúng thời lượng (tổng 30s).
2. Thêm **voiceover** làm mốc thời gian; **nhạc nền** (ducking −3→−6dB dưới voice); **SFX** khớp từng shot.
3. Burn **phụ đề Việt kinetic** (chữ thư pháp vàng phóng theo nhịp) + chữ tượng thanh (ẦM/👻/⛓️) khớp SFX.
4. **End-card:** `logo.png` xoay + tia sáng + "Hệ Thống Siêu Cấp" + `#hethongsieucap`.
5. Đảm bảo **loop** (cảnh cuối nối cảnh đầu) theo `assembly.loop_note`.
6. Xuất MP4 9:16, loudness ~ −9 LUFS.

---

## STAGE 6 — ĐĂNG (theo push.md)
1. Đăng giờ vàng (11:30–13:30 hoặc 20:00–22:30), bật **nhãn AIGC**.
2. Caption bản A (+ title cho Shorts), hashtag.
3. **First-comment ghim** chứa CTA (link qua emoji 🔗➡️👤, KHÔNG để link ở caption).
4. (Reels) cài ManyChat từ khóa → auto-DM link.

---

## ⏱️ Ước lượng cho 1 video 30s (lần đầu)
- Stage 0 (1 lần): ~1–2h. · Stage 1: vài phút (Claude). · Stage 2: ~30–60' (9 ảnh + duyệt). · Stage 3: ~30–60' (9 clip). · Stage 4: ~20–30'. · Stage 5: ~1h. → **~3–4h/video** lần đầu, nhanh dần khi quen.

## 💡 Mẹo cho SẢN PHẨM MẪU đầu tiên (giảm rủi ro)
- Làm **video ngắn 15–20s, 5–6 shot** trước cho nhẹ.
- Ưu tiên concept thuần cổ trang (Chiến Tranh Phe / Tu Tiên / Quan Phủ) — khớp DB sẵn.
- Tận dụng shot tĩnh + chuyển động camera chậm (push-in/crane) — AI ổn định nhất, ít lỗi.
- Chốt keyframe kỹ trước khi gen video (tiết kiệm credit nhất).
