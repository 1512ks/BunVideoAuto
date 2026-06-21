# PROMPT LIBRARY — Khối prompt chuẩn

> Thư viện các đoạn prompt tái dùng cho Midjourney & Seedance.
> Skill `seedance2-video-prompt-vi` hỗ trợ viết prompt Seedance chi tiết hơn — gọi khi cần.

## A. Công thức Midjourney (ảnh tĩnh / keyframe)
```
[GÓC QUAY] + [NHÂN VẬT/CẢNH] + [HÀNH ĐỘNG] + [ÁNH SÁNG/KHÔNG KHÍ] + [STYLE]
--ar 9:16 --cref <URL nhân vật> --cw 100 --stylize 300
--no western cartoon, modern clothes, photorealism, watermark
```
**Ví dụ:**
```
dramatic low angle shot, young male cultivator raising glowing sword, energy aura erupting,
volumetric god rays, floating spirit particles, cinematic donghua 3D
--ar 9:16 --cref https://... --cw 100 --stylize 300
```

## B. Công thức Seedance (ảnh → video)
> Ưu tiên image-to-video (đưa keyframe MJ vào) để giữ nhân vật.
```
[CHUYỂN ĐỘNG CAMERA] + [HÀNH ĐỘNG NHÂN VẬT] + [HIỆU ỨNG] + [thời lượng]
```
**Ví dụ:**
```
camera orbits around the cultivator, sword spinning with blue energy trails,
spirit particles floating, cloth flowing in wind, 4s
```
**Lưu ý Seedance:**
- 1 prompt = 1 chuyển động chính. Đừng nhồi 3 hành động → cắt cảnh loạn.
- Nêu rõ camera move (orbit/dolly/push-in) + 1 action nhân vật + 1 hiệu ứng.
- Giữ nhân vật: dùng keyframe làm first frame; mô tả ngắn, đừng đổi ngoại hình.

## C. Khối tái dùng (copy-paste)
| Tên | Đoạn prompt |
|-----|-------------|
| Style đuôi MJ | `cinematic donghua 3D, jade and gold palette, volumetric light, spirit particles --ar 9:16 --stylize 250` |
| Negative MJ | `--no western cartoon, modern clothes, photorealism, watermark, text` |
| Linh khí | `glowing spirit particles, ethereal mist, floating light motes` |
| Đột phá cảnh giới | `energy shockwave expanding, golden light pillar to the sky, robes blasting in wind` |
| Ngự kiếm bay | `cultivator flying on a sword, speed lines, clouds rushing past, dynamic` |
| Cổng tiên giới (CTA) | `giant ancient gate of immortals opening, divine light pouring out, POV walking forward` |

## D. Nhạc & âm thanh (gợi ý mood)
- Nền: `epic orchestral + guzheng (đàn tranh) + dizi (sáo trúc), xianxia, cinematic`
- SFX hay dùng: tiếng kiếm ngân, gió, năng lượng bùng nổ, chuông tiên môn.

---

# === TRACK DRAMA — đa tool (MJ / Gemini / Seedream / Seedance / Veo) ===
> Dùng cho PROMPT-ER register drama + [prompt_sheet_template.md](prompt_sheet_template.md). Track epic ở trên giữ nguyên.

## E. KHÓA STYLE ANCHOR (copy nguyên văn)
| Dùng cho | Anchor (dán CUỐI prompt) |
|----------|--------------------------|
| **Video** (Seedance/Veo) | `Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading` |
| **Ảnh** (MJ/Gemini/Seedream) | `3D donghua / Chinese CGI animation aesthetic, cinematic stylized character rendering, Unreal Engine 5 render, intricate xianxia detail, film-grade color grading, vertical 9:16` |

## F. Cú pháp theo TOOL  *(đã xác minh 2026-06)*

**Midjourney (char/scene ref):** tham số ở cuối.
```
[framing] + [subject + material cues] + [action] + [light/atmosphere] + [IMAGE STYLE]
--ar 9:16 --cref <char_url> --cw 100 --stylize 300
```
> ⚠️ Ảnh NGƯỜI: Được gắn `--no` bình thường vì từ khóa gây kích flag (`deformed`) đã bị loại bỏ.

**Gemini "Nano Banana 2" (= Gemini 3.x Flash Image — char/scene ref + ghép nhân vật vào cảnh):** ngôn ngữ tự nhiên, KHÔNG `--`.
- Hỗ trợ tỉ lệ **9:16** (nêu rõ "vertical 9:16, social video format"). Tới **14 ảnh tham chiếu**, giữ nhất quán **tối đa 5 nhân vật**.
- ⭐ **Đặt TÊN riêng cho từng nhân vật/vật** trong prompt để model bám đúng. Công thức: `[ảnh ref] + [chỉ dẫn quan hệ] + [bối cảnh mới]`.
- Cấu trúc: Subject · Environment · Composition/camera · Lighting/mood · Style · Exclusions.
```
Vertical 9:16 social video frame. Using the attached reference, keep [TÊN]'s face, hairstyle and outfit identical: [Mô tả KHÓA]. Scene: [bối cảnh + ánh sáng]. [cỡ/góc]. [IMAGE STYLE]. Avoid: modern clothes, text.
```

**Seedream — Dreamina (keyframe, text-to-image):**
> ⚠️ KHÔNG có bản "1.4". Bản hiện hành Dreamina/CapCut là **Seedream 4.5 / 5.0** (5.0 ra 10-02-2026) — chọn bản mới nhất trong app. Mạnh **typography 4K** (rất hợp chữ thư pháp on-screen) + giữ nhân vật.
- Trong UI chọn **Aspect ratio 9:16 + Resolution**. Prompt **30–100 từ** (tối ưu), tối đa 600 từ.
- Ref ảnh: tới **14 ref**; bản 4.5 có **Multi-Image Reference** (đính tới 10 ảnh 1 người nhiều góc → nhất quán cao). Đính char ref (1A) khi gen keyframe.
```
[cỡ/góc], [Mô tả KHÓA nhân vật], [trạng thái tĩnh ở frame đầu], [bối cảnh + ánh sáng], [IMAGE STYLE]
```

**Seedance — Dreamina (video, TIẾNG ANH, image-to-video):** keyframe = first-frame, 1 chuyển động chính. *(Dùng skill `seedance2-video-prompt-vi` để tinh prompt khi shot khó.)* Clip giữ **<10s, tốt nhất 5–6s**.
```
[camera move] + [Mô tả KHÓA nhân vật] + [1 action + force verb] + [1 effect] + [light] + [VIDEO STYLE]
```

**Veo 3.1 — Google Flow (video, ngôn ngữ tự nhiên điện ảnh):**
- Clip gốc **4 / 6 / 8 giây** (chọn 6s hoặc 8s); hỗ trợ **dọc 9:16** + 4K; nối chuỗi (extend) được nếu cần dài hơn.
- ⭐ **"Ingredients to Video":** đính ảnh ref (nhân vật/cảnh/vật/style) để giữ nhất quán qua nhiều shot + mô tả cách chúng tương tác.
- Cấu trúc: Subject · Scene/context (where+when) · Action · Camera · Atmosphere/light · (audio cue).
```
[Shot type + camera movement]. [Subject = Mô tả KHÓA + action]. [Scene + atmosphere/light]. [VIDEO STYLE]. (audio: [SFX/nhạc/thoại])
```

## G. Khối tái dùng — DRAMA
| Tên | Đoạn |
|-----|------|
| Hắc hóa thức tỉnh | `dark red-black demonic chi erupts around the character, eyes glow purple, hair floats upward against the wind, snow blasts away` |
| Reveal Hệ Thống (bot) | `a glowing cyan-purple jade token floats up, an arcane holographic Discord-like interface unfolds in mid-air, soft tech chime glow` |
| Kẻ ác quỳ sợ (freeze reaction) | `close-up of the antagonist's face, pupils shrink, cold sweat, knees buckle, slowly collapses kneeling under sudden pressure` |
| Quỳ tuyết chịu nhục | `high-angle looking down, character kneeling in falling snow, trembling, defeated, cold blue light` |
| Insert né lip-sync | `extreme close-up of a hand clenching tightly, knuckles white, veins bulging` / `ECU teary eyes, single tear falls` |
| Slow-mo điểm rơi | `dramatic slow motion 50%, ambient sound fades, only wind and breath` |

## H. TỪ KHÓA AN TOÀN — né flag Midjourney (áp cho MỌI prompt ảnh/video)
> ⭐ **Nguyên tắc vàng:** diễn **bạo lực/sức mạnh bằng ÁNH SÁNG & NĂNG LƯỢNG**, KHÔNG mô tả thân thể tổn thương/máu me. Vừa né bộ lọc MJ, vừa trùng an toàn ads (storytelling_meanlien §7).
> ⚠️ Chỉ áp cho **prompt tiếng Anh gửi tool ảnh/video**. Thoại/sub tiếng Việt ("nợ máu trả máu"...) KHÔNG bị ảnh hưởng — đó là audio/text, không vào MJ.
> MJ chặt nhất; Seedream/Seedance/Veo/Gemini lỏng hơn nhưng vẫn nên dùng từ an toàn cho đồng nhất.

**An toàn (cứ tả thẳng — KHÔNG bị chặn):** kneeling, kneel in snow, tears, crying, cold sweat, trembling, defeated, sorrowful, torn/tattered robes, fierce eyes, glowing red/purple eyes, dark aura, shadow energy, lightning, storm, fire/flames, sword/blade with energy trail.

**Bảng thay thế (tránh → dùng):**
| Khái niệm (VN) | Tránh (banned/risky) | Thay bằng (MJ-safe) |
|----------------|----------------------|---------------------|
| Máu / rỉ máu | blood, bleeding, bloodbath, hemoglobin | crimson light, vermillion energy mist, red qi glow / (bỏ hẳn) |
| Giết / huyết tẩy | kill, murder, slaughter, massacre, assassinate | defeat, overpower, vanquish, strike down, foe collapses |
| Hủy diệt / nghiền nát | destroy, annihilate, ravage, wreck | shatter, crumble, blast apart, scatter (vật thể, không phải người) |
| Vết thương | wound, injury, bruise, gash | torn robes, dust-streaked, energy scorch marks, weary |
| Xác chết | corpse, dead body, gore, gruesome | fallen figure, motionless silhouette, lifeless husk |
| Đâm / xuyên thân | stab, pierce flesh | energy thrust, force strike, surge of light (không chạm thân) |
| Bóp cổ / siết | strangle, choke | telekinetic force grip, energy hold |
| Bạo lực / hung bạo | violent, violence, brutal | intense, fierce, dramatic, powerful, forceful |
| Tấn công người | assault, attack, harm, menace | confront, clash of energy, face off |
| Hành hạ / ngược đãi | torture, abuse | oppress, looming threat, emotional torment |
| Tát / đánh mặt | slap, hit face, strike face | sweeping hand gesture, raised palm, recoil reaction |
| Ma / hắc hóa (rủi ro nhẹ) | demon, demonic | dark/shadow aura, obsidian energy, ominous corrupted figure |
| Vũ khí chạm thân | weapon cutting/hitting body | glowing blade with light trail, energy edge (không cảnh chém trúng người) |

**Mẹo dựng cảnh "phế đan điền / trừng phạt" mà không gore:** đối thủ **quỳ sụp do áp lực năng lượng** (không đánh đập), pháp bảo **vỡ tan** (shatter), hào quang đối phương **tắt lịm/tan biến** (aura fades/dissipates), nhân vật **bị đẩy lùi bởi sóng xung kích** (energy shockwave pushes back).

### H.2 — Né GỢI DỤC / GỢI CẢM (mỹ nhân, tiên tử, đạo lữ, Tửu Lầu)
> Mô tả nữ nhân vật đẹp bằng **THẦN THÁI & TRANG PHỤC cổ trang**, KHÔNG nhấn cơ thể/da thịt. Donghua vốn mặc hán phục nhiều lớp kín đáo → tận dụng.

**An toàn (cứ tả thẳng):** elegant, graceful, ethereal beauty, fairy-like (tiên tử), refined/delicate features, dignified, regal, serene, demure, poised, flowing layered hanfu, embroidered silk robes, jade hairpin, modest elegant attire, soft gentle gaze.

| Tránh (banned/risky NSFW) | Thay bằng (safe) |
|---------------------------|------------------|
| sexy, seductive, sensual, alluring, lustful | elegant, graceful, captivating presence, ethereal |
| voluptuous, curvy, busty, buxom, thicc | slender, willowy, graceful figure |
| cleavage, bust, chest, bare shoulders, bare skin | high-collar hanfu, layered robes, covered shoulders |
| see-through, sheer, transparent, revealing, tight | flowing opaque silk, modest layered robes |
| lingerie, scantily clad, bikini, nude, naked | full traditional hanfu, elegant court dress |
| thigh, legs exposed, midriff | long flowing skirt, full-length robes |
| provocative, suggestive pose, seductive pose | dignified pose, graceful stance, serene posture |
| intimate, kiss, embrace, bedroom | standing close, gentle gaze, hand near sleeve |
| "beautiful woman" + body emphasis | "elegant immortal lady in embroidered hanfu, refined features" |

**Cảnh tình cảm (cắm sừng/tiểu tam/đạo lữ):** thể hiện qua **biểu cảm + khoảng cách + ánh mắt**, KHÔNG đụng chạm thân mật. Vd phản bội: hôn phu & tiểu tam **đứng cạnh nhau, tay tiểu tam khoác nhẹ tay áo hắn, ánh mắt đắc ý** — không ôm hôn. Tửu Lầu mỹ nhân: **"elegant lady pouring wine in an ornate pavilion, graceful, refined"** — không gợi cảm.

### H.3 — Né cờ "AI Moderator unsure" (ảnh người)
> Khác banned word — **cờ MỀM**: MJ báo *"cautious with realistic images, especially of people"*.
> ⚠️ **BẰNG CHỨNG thực tế (video_005):** prompt bị chặn KHÔNG phải vì `young/delicate/tears/tuổi` (prompt khác có đủ thứ đó vẫn ra ảnh). Thủ phạm là **khung "character sheet / full body plus face study / reference"** kiểu liệt kê khô khan → moderator đọc ra "figure study / ảnh tham chiếu người". Prompt chạy được đều là **mô tả tự nhiên giàu chi tiết, mặc kín, có ngữ cảnh**.
- ⭐ **Khung TÁC PHẨM (chìa khóa qua flag):** mở bằng `a digital painting of` / `a digital illustration of` / `a digital artwork featuring` / `a digital donghua painting of` + `a [tuổi]-year-old ...`. Chữ **painting/artwork/illustration** báo moderator "đây là TRANH, không phải ảnh người thật" — đây là yếu tố quyết định (2 prompt chạy được của user đều mở kiểu này).
- ⭐ **Rồi tả tự nhiên giàu chi tiết:** **trang phục nhiều lớp kín** + **bối cảnh + ánh sáng + dáng đứng**. → TRÁNH `character sheet`, `full body plus face study`, `reference sheet`, `face close-up study`, `full body ... study`.
- ⚠️ **Sử dụng `--no ...` cho ảnh NGƯỜI:** Lưu ý không thêm từ **`deformed`** (hoặc `deformed hands`) vào negative prompt vì đây là từ body-horror bị quét kích cờ "unsure". Do đã loại bỏ từ này khỏi negative prompt chuẩn, ta có thể dùng `--no` cho ảnh người bình thường.
- Nếu VẪN flag: hạ bớt cue siêu thực — bỏ `Unreal Engine 5 cinematic render`, đổi sang `anime illustration / watercolor / cel-shaded painting`; hoặc tách full-body và chân dung gen riêng.
- ⭐ **Tuổi tường minh** vẫn giữ (vô hại, có ích): trẻ **20–24** (`a 21-year-old`), phản diện **30–45**, lão **60+ / elderly**. (Không cần né `young/delicate` — nhưng đừng `child/teen/loli`.)
- **Trang phục chi tiết = tín hiệu "mặc kín"** trấn an moderator. Giữ được `Unreal Engine 5 cinematic` (không phải nguyên nhân flag).
- Cần full-body/nhiều góc cho `--cref`? Gen **chân dung đứng nguyên người trong 1 cảnh** (vẫn lấy mặt làm cref), hoặc tách nhiều lần / dùng Seedream Multi-Image Reference — ĐỪNG gói thành "sheet/study".
