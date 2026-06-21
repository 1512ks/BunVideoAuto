# PROMPT SHEET — [video_XXX] (DRAMA)

> PROMPT-ER điền. Đọc `script.md` (register drama, scene-based) → xuất bảng prompt CHỈ-VIỆC-COPY-PASTE.
> Cấu trúc 2 phần: **PHẦN 1 = ẢNH** (nhân vật / bối cảnh / keyframe) tạo trước → **PHẦN 2 = SCENE→SHOT** (prompt video).
> Tham khảo góc quay: [camera_reference.md](../00_base/camera_reference.md). Giữ nhân vật: [character_sheet.md](../00_base/character_sheet.md). Lip-sync & né camera: [storytelling_meanlien.md](../00_base/storytelling_meanlien.md) §5.

---

## 0. META & KHÓA STYLE  *(dùng xuyên suốt — không đổi giữa chừng)*
- **Video ID:** [video_XXX] · **Mô-típ:** [...] · **Thời lượng:** ~60s · **Tỉ lệ:** 9:16
- 🎨 **VIDEO STYLE** *(dán cuối MỌI prompt Seedance/Veo):*
  `Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 🎨 **IMAGE STYLE** *(dán cuối prompt Midjourney/Gemini/Seedream):*
  `3D donghua / Chinese CGI animation aesthetic, cinematic stylized character rendering, Unreal Engine 5 render, intricate xianxia detail, film-grade color grading, vertical 9:16`
- **Stylize:** 300–500 *(KHÔNG auto-thêm `--sref`/`--profile`. Muốn khóa style-từ-ảnh thì tự thêm `--sref <url>` đồng nhất mọi prompt MJ.)*
- **Palette:** Chính `ivory white, jade/peacock blue, luminous Yang` · Tà/hắc hóa `olive black, blood-red/dark-purple, Yin aura`

---

## PHẦN 1 — ẢNH  *(tạo trước, làm tham chiếu cho video)*

### 1A. Ảnh nhân vật (character refs) — Midjourney **hoặc** Gemini (nano banana 2)
> Mỗi nhân vật 1 chân dung chuẩn, khóa ngoại hình. Lưu `00_base/refs/char/<tên>.png`. Cột "Mô tả KHÓA" = chuỗi tái dùng, NHẮC LẠI ở mọi shot có nhân vật.
> ⚠️ **Viết dạng CHÂN DUNG MÔ TẢ TỰ NHIÊN** (giàu chi tiết + trang phục nhiều lớp kín + ngữ cảnh + dáng đứng) — xem [prompt_library.md](prompt_library.md) §H.3. **TRÁNH** `character sheet / full body plus face study / reference` → MJ flag "unsure".

| Nhân vật | File | Tool | Prompt | Mô tả KHÓA (tái dùng) |
|----------|------|------|--------|------------------------|
| [Tên · vai] | `refs/char/[ten].png` | MJ | `a digital donghua painting of a [tuổi]-year-old [giới] cultivator, [khuôn mặt/mắt], [tóc + trang sức], wearing [phục trang nhiều lớp chi tiết], standing in a [dáng] pose against a soft blurred [bối cảnh] with [ánh sáng], intricate xianxia detail, Chinese CGI animation aesthetic, Unreal Engine 5 cinematic render, soft cinematic lighting, full body, vertical 9:16 --ar 9:16 --stylize 300 --no western cartoon, pixar, modern clothes, photorealism, watermark, text` | `[1 câu: "21-year-old nữ tu, tóc đen dài, mắt phượng, hán phục lam-trắng thêu bạc"]` |
| [Phản diện] | `refs/char/[ten].png` | Gemini | *(nano banana 2)* `A digital donghua illustration, vertical 9:16, of a [tuổi]-year-old [mô tả + phục trang kín chi tiết]; keep [TÊN]'s face and outfit identical; Chinese CGI animation, Unreal Engine 5 cinematic style.` | `[...]` |

### 1B. Ảnh bối cảnh (scene/background refs) — nếu cần — MJ / Gemini
> Chỉ tạo khi bối cảnh lặp lại nhiều shot hoặc cần khóa không gian. Lưu `00_base/refs/scene/<tên>.png`.

| Bối cảnh | File | Tool | Prompt |
|----------|------|------|--------|
| [vd Đại điện tuyết Băng Vân Tông] | `refs/scene/[ten].png` | MJ | `empty establishing environment, [mô tả bối cảnh + ánh sáng + không khí], no characters, [IMAGE STYLE] --ar 9:16 --stylize 500` |

### 1C. Keyframe (first-frame mỗi shot) — **Seedream (Dreamina 4.5/5.0)**
> Keyframe = khung mở đầu của shot, đưa vào Seedance làm first-frame (image-to-video) để giữ nhân vật + bố cục. Dùng char ref (1A) + scene ref (1B) làm tham chiếu khi gen. Lưu `projects/[video_XXX]/keyframes/shot_<NN>.png`.
> Tạo keyframe cho MỌI shot có nhân vật/bố cục quan trọng. Shot tiếp nối cùng khung có thể bỏ qua (đánh dấu "nối tiếp").

| Keyframe | Cho shot | Prompt Seedream (kèm NHẮC mô tả nhân vật) | Ref dùng |
|----------|----------|--------------------------------------------|----------|
| `shot_01.png` | Shot 1.1 | `[cỡ/góc], [Mô tả KHÓA nhân vật], [hành động tĩnh tại frame đầu], [bối cảnh + ánh sáng], [IMAGE STYLE]` | char/[ten], scene/[ten] |

---

## PHẦN 2 — SCENE → SHOT  *(prompt video — copy-paste thẳng lên Seedance)*

> **Luật chia shot:** mỗi clip **< 10s, tốt nhất 5–6s** (tránh AI nhiễu). 1 scene trong script (5–15s) → cắt thành nhiều shot 5–6s, MỖI shot 1 chuyển động camera + 1 hành động chính.
> **Chọn góc:** theo [camera_reference.md](../00_base/camera_reference.md) §1–3 + Director's Blueprint §9 để diễn cảm tốt nhất; né lỗi AI §7 (KHÔNG orbit 360 từ text, che tay kết ấn bằng sáng, VFX nhanh → slow-motion).
> **Lip-sync:** theo cờ `(on/off)` trong script — `(off)` ưu tiên dựng shot OTS / insert / reaction (storytelling_meanlien §5); chỉ `(on)` khi cần thấy mặt nói (câu ngắn ≤15 từ, **BẮT BUỘC thêm cụm hành động nói như `speaks calmly, mouth moving` vào prompt video để AI kích hoạt khẩu hình**).

### Scene [N] — [Beat] — tổng ~[X]s → chia [M] shot
> *(tóm tắt scene từ script: bối cảnh · nhân vật · hành động · thoại)*

#### Shot [N.1] — [Cỡ + Góc + Chuyển động, vd "MS · eye-level · slow push-in"] · **[5–6]s** · ref: `keyframes/shot_[NN].png`
- 🎥 **Seedance prompt** *(copy-paste)*:
  `[camera move], [Mô tả KHÓA nhân vật nếu có mặt], [1 hành động chính + force verb], [1 hiệu ứng môi trường/VFX], [ánh sáng], Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 🎬 **Veo (Google Flow) — bản thay thế** *(tùy)*: `[mô tả điện ảnh ngôn ngữ tự nhiên + camera + action + (audio cue nếu dùng)]`
- 👤 **Nhắc nhân vật:** [dán Mô tả KHÓA — chỉ khi shot có nhân vật, để tăng nhất quán]
- 💬 **Thoại / Audio:** **[Tên]** (on/off): "[câu thoại VN]" → [cách xử lý hình nếu (off): OTS/insert tay siết/reaction kẻ ác]
- 🔊 **Text overlay / SFX:** [...]

#### Shot [N.2] — [...] · **[5–6]s** · ref: `keyframes/shot_[NN].png`
- 🎥 **Seedance prompt:** `[...] , [VIDEO STYLE anchor]`
- 👤 **Nhắc nhân vật:** [...]
- 💬 **Thoại / Audio:** [...]
- 🔊 **Text overlay / SFX:** [...]

> (Lặp cho mọi scene. Đảm bảo tổng thời lượng các shot ≈ 60s.)

---

## TỔNG HỢP & BÀN GIAO
- **Tổng số shot:** [..] · **Tổng thời lượng:** ≈[..]s
- **Thứ tự dựng:** ① gen ảnh PHẦN 1 (char → scene → keyframe) → ② gen video PHẦN 2 (image-to-video từ keyframe) → ③ TTS thoại + nhạc + SFX → ④ ghép + sub + end-card.
- **Audio:** giọng thoại VN (nạn nhân: trầm→vang reverb sau thức tỉnh; kẻ ác: cao/khẩy) · nhạc: đàn tranh/tỳ bà u tối (đè nén) → Epic Orchestral + sáo (giải tỏa) · SFX cao trào.
- **End-card:** logo emblem S + `#hethongsieucap` + CTA + sticker `[Video tạo bởi AI]`.

## CHECKLIST trước khi gen
- [ ] PHẦN 1 đủ: char ref mọi nhân vật · scene ref (nếu cần) · keyframe mọi shot quan trọng?
- [ ] Mỗi shot ≤6s, 1 camera move + 1 action, góc chọn theo camera_reference?
- [ ] Mọi prompt video kết bằng **VIDEO STYLE anchor** đầy đủ?
- [ ] Shot có nhân vật đã NHẮC Mô tả KHÓA + trỏ keyframe ref?
- [ ] Thoại (off) dựng shot reaction/OTS/insert; (on) câu ngắn thấy mặt?
- [ ] Né lỗi AI (không orbit 360 text, che tay kết ấn, slow-mo VFX nhanh)?
- [ ] **Đã lọc từ khóa nhạy cảm (prompt_library §H + §H.2)** cho mọi prompt ảnh/video? (không blood/kill/destroy/wound/violent/sexy/seductive — diễn bằng ánh sáng/năng lượng; mỹ nhân = hán phục kín + thần thái)
