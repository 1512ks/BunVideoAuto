# PROMPT SHEET — video_005 (DRAMA) · "Sính Lễ Là Đan Điền Của Ta"

> PROMPT-ER · Mô-típ Phu thê bội bạc. Đã lọc từ khóa nhạy cảm (prompt_library §H + §H.2). 11 shot · ≈60s.

## 0. META & KHÓA STYLE
- **Video ID:** video_005 · **Mô-típ:** Phu thê bội bạc · **Thời lượng:** ~60s · **Tỉ lệ:** 9:16
- 🎨 **VIDEO STYLE** *(dán cuối MỌI prompt Seedance/Veo):*
  `Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 🎨 **IMAGE STYLE** *(dán cuối prompt MJ/Gemini/Seedream):*
  `3D donghua / Chinese CGI animation aesthetic, cinematic stylized character rendering, Unreal Engine 5 render, intricate xianxia detail, film-grade color grading, vertical 9:16`
- **Stylize:** 300–500 *(KHÔNG auto-thêm `--sref`/`--profile`. Muốn khóa style-từ-ảnh thì tự thêm `--sref <url>` đồng nhất cho mọi prompt MJ.)*
- **Palette:** Chính/khởi đầu `red lantern warm + ivory/jade` · Hắc hóa `violet-black, dark-purple aura, cold light`

---

## PHẦN 1 — ẢNH

### 1A. Ảnh nhân vật (Midjourney)
| Nhân vật | File | Prompt (copy-paste) | Mô tả KHÓA (tái dùng) |
|----------|------|---------------------|------------------------|
| Tô Vân (cưới) | `refs/char/su_yun.png` | `a digital donghua painting of a 21-year-old Chinese female cultivator, elegant oval face, calm phoenix eyes, fair clear skin, long black hair with a jade hairpin, wearing an elaborate multi-layered red and white ceremonial hanfu with gold embroidery and wide flowing sleeves, standing in a graceful dignified pose against a soft blurred ancient sect hall with warm red lantern light, intricate xianxia detail, Chinese CGI animation aesthetic, Unreal Engine 5 cinematic render, vertical 9:16 --ar 9:16 --stylize 300` | `21-year-old woman, long black hair, phoenix eyes, festive red-and-white hanfu with gold embroidery, elegant features` |
| Tô Vân (hắc hóa) | `refs/char/su_yun_dark.png` | `a digital donghua painting of the same 21-year-old Chinese woman, now with a cold dignified expression and glowing purple eyes, long black hair flowing in spirit wind, wearing flowing violet-black multi-layered robes wrapped in a dark-purple aura, standing powerfully against a dim snowy hall, intricate xianxia detail, Chinese CGI animation aesthetic, Unreal Engine 5 cinematic render, vertical 9:16 --ar 9:16 --cref refs/char/su_yun.png --cw 80 --stylize 300` | `21-year-old woman, long black hair, violet-black layered robes, glowing purple eyes, cold expression` |
| Hàn Lập | `refs/char/han_li.png` | `a digital donghua painting of a 25-year-old Chinese male cultivator, handsome cold face, sharp eyes, black hair in a topknot with a jade crown, wearing an azure and gold multi-layered brocade robe with wide sleeves, standing in an arrogant dignified pose against a soft blurred sect hall, intricate xianxia detail, Chinese CGI animation aesthetic, Unreal Engine 5 cinematic render, vertical 9:16 --ar 9:16 --stylize 300` | `25-year-old man, topknot with jade crown, azure-and-gold brocade robe, arrogant cold face` |
| Lăng Nhi | `refs/char/ling_er.png` | `a digital donghua painting of a 20-year-old Chinese female cultivator with a refined smug expression, dark hair adorned with ornate jade hairpins, wearing an opulent multi-layered rose-pink hanfu with intricate embroidery and wide sleeves, standing in a graceful poised pose against a soft blurred ornate hall, intricate xianxia detail, Chinese CGI animation aesthetic, Unreal Engine 5 cinematic render, vertical 9:16 --ar 9:16 --stylize 300` | `20-year-old woman, ornate rose-pink layered hanfu, jade hairpins, smug refined features` |

> Ghi chú giữ nhân vật: nếu dùng **Gemini nano banana 2** thay MJ — đính các ảnh ref trên, đặt TÊN ("Su Yun", "Han Li", "Ling Er") trong prompt, nêu "keep face/outfit identical".

### 1B. Ảnh bối cảnh (Midjourney)
| Bối cảnh | File | Prompt |
|----------|------|--------|
| Đại điện hôn lễ tuyết | `refs/scene/frost_hall.png` | `empty establishing environment, grand ancient Chinese sect wedding hall, red lanterns glowing, ornate pillars, snow drifting outside tall doors, no characters, cold-warm contrast light, 3D donghua / Chinese CGI animation aesthetic, Unreal Engine 5 render, vertical 9:16 --ar 9:16 --stylize 500` |
| Sân tuyết trước điện | `refs/scene/snow_court.png` | `empty establishing environment, vast white snowy courtyard before grand hall steps, falling snow, cold blue moonlight, no characters, desolate, 3D donghua aesthetic, Unreal Engine 5 render, vertical 9:16 --ar 9:16 --stylize 500` |

### 1C. Keyframe (Seedream 4.5/5.0 — Dreamina · first-frame mỗi shot)
| Keyframe | Cho shot | Prompt Seedream (kèm NHẮC nhân vật) | Ref |
|----------|----------|--------------------------------------|-----|
| `keyframes/shot_01.png` | 1.1 | `medium shot slight low angle, young man (topknot, jade crown, azure-and-gold brocade robe) grips a young woman's wrist; she wears red-and-white bridal hanfu; a rose-pink-robed lady smirks beside them; red wedding lanterns, snow outside, [IMAGE STYLE]` | su_yun, han_li, ling_er, frost_hall |
| `keyframes/shot_02.png` | 2.1 | `medium long shot high angle, young woman in bridal hanfu kneeling, a thread of glowing spirit light drawn from within her toward the man's palm, her aura dimming; rose-pink lady smirking with arms crossed; glowing circle on floor, [IMAGE STYLE]` | su_yun, han_li, ling_er |
| `keyframes/shot_03.png` | 2.2 | `close-up shallow depth of field, bridal woman's sorrowful trembling face with a single tear, the man's cold smirk softly out of focus behind her shoulder, red lantern glow, [IMAGE STYLE]` | su_yun, han_li |
| `keyframes/shot_04.png` | 3.1 | `medium shot high angle, bridal woman's faint protective aura flickering and dissipating, shoulders sinking, dim hall, fading cyan glow, [IMAGE STYLE]` | su_yun |
| `keyframes/shot_05.png` | 3.2 | `extreme long shot high angle from above, bridal woman kneeling alone tiny in a vast snowy courtyard, grand hall steps behind, falling snow, cold blue moonlight, [IMAGE STYLE]` | su_yun, snow_court |
| `keyframes/shot_06.png` | 4.1 | `extreme close-up macro, a single tear falling onto a jade token engraved with a glowing 'S', token blooming cyan-purple radiance, bokeh snow, [IMAGE STYLE]` | — |
| `keyframes/shot_07.png` | 4.2 | `medium close-up, the young woman lifting her head, a translucent arcane holographic interface unfolding in mid-air before her, cyan-purple light on her face, snow, [IMAGE STYLE]` | su_yun |
| `keyframes/shot_08.png` | 4.3 | `full shot worm's eye low angle, young woman rising with swirling violet-black energy, hair and robes blasting upward, glowing purple eyes, robes turned violet-black, [IMAGE STYLE]` | su_yun_dark |
| `keyframes/shot_09.png` | 5.1 | `low angle medium shot, dark violet-robed woman with glowing purple eyes striding into the hall, the man and rose-pink lady buckling to their knees under invisible pressure, pale shocked faces, [IMAGE STYLE]` | su_yun_dark, han_li, ling_er |
| `keyframes/shot_10.png` | 5.2 | `close-up, a glowing golden elixir pill floating from the kneeling man's hand toward the standing dark-robed woman's open palm, her cold composed face, [IMAGE STYLE]` | su_yun_dark, han_li |
| `keyframes/shot_11.png` | 6.1 | `medium shot, the dark-robed woman extending her hand with a glowing system interface on her palm, looking at camera with faint confident smile, cyan-purple and gold glow, [IMAGE STYLE]` | su_yun_dark |

---

## PHẦN 2 — SCENE → SHOT

### Scene 1 — [HOOK] — ~5s → 1 shot
#### Shot 1.1 — MS · slight low-angle · slow push-in · **5s** · ref: `keyframes/shot_01.png`
- 🎥 **Seedance prompt:** `Medium shot, slight low angle, slow push-in. A young male cultivator with topknot and jade crown in azure-and-gold brocade robe coldly grips a young woman's wrist and tilts his chin toward a rose-pink-robed lady; the woman wears red-and-white bridal hanfu; red wedding lanterns glow, snow drifts outside the tall hall doors. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Hàn Lập + Tô Vân (cưới) + Lăng Nhi — xem Mô tả KHÓA §1A.
- 💬 **Thoại:** **Hàn Lập** (on): "Tô Vân, đan điền của nàng — chính là sính lễ ta cưới Lăng nhi."
- 🔊 **Text/SFX:** "SÍNH LỄ LÀ ĐAN ĐIỀN CỦA TA?!" (thư pháp viền đỏ) · chiêng cưới + tiếng tơ đứt.

### Scene 2 — [ĐÈ NÉN] — ~13s → 2 shot
#### Shot 2.1 — MLS · high-angle · static nhẹ · **6s** · ref: `keyframes/shot_02.png`
- 🎥 **Seedance prompt:** `Medium long shot, high angle looking down. A young woman in red-and-white bridal hanfu kneels; a thread of glowing spirit light is slowly drawn out from within her toward the male cultivator's open palm, her aura dimming; a rose-pink-robed lady stands smirking with arms crossed. Glowing trance circle on the floor, cold blue and red light. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (cưới) quỳ · Hàn Lập · Lăng Nhi.
- 💬 **Thoại:** **Lăng Nhi** (off): "Một phế vật Trúc Cơ cũng mơ làm chính thất? Buồn cười." → hình giữ Lăng Nhi cười khẩy (reaction).
- 🔊 **Text/SFX:** linh lực bị hút (riser tối) + cười khẩy.

#### Shot 2.2 — CU → OTS · rack focus · **6s** · ref: `keyframes/shot_03.png`
- 🎥 **Seedance prompt:** `Close-up, shallow depth of field, slow push-in on the bridal woman's sorrowful trembling face as a single tear falls, then rack focus over her shoulder to the male cultivator's cold smirk. Soft red lantern glow, faint floating spirit particles. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (cưới) · Hàn Lập.
- 💬 **Thoại:** **Tô Vân** (off): "Hàn Lập... ba năm tình nghĩa, huynh nỡ sao?" — **Hàn Lập** (off): "Tình nghĩa? Ta chỉ cần Cửu Chuyển Đan trong người nàng để đột phá."
- 🔊 **Text/SFX:** "BA NĂM TÌNH NGHĨA = MỘT VIÊN ĐAN".

### Scene 3 — [GIỌT NƯỚC TRÀN LY] — ~12s → 2 shot
#### Shot 3.1 — MS · high-angle · **6s** · ref: `keyframes/shot_04.png`
- 🎥 **Seedance prompt:** `Medium shot, high angle. The young woman's faint protective aura flickers and dissipates into thin air, her shoulders sink as she is gently pushed back and stumbles. Dim hall, fading cyan glow, drifting ember light. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (cưới) — hào quang tắt lịm (aura dissipates, KHÔNG gore).
- 💬 **Thoại:** — (chỉ hình + nhạc)
- 🔊 **Text/SFX:** "NỢ NÀY... TA SẼ ĐÒI." · gió tuyết bắt đầu.

#### Shot 3.2 — ELS · high-angle from above · **6s** · ref: `keyframes/shot_05.png`
- 🎥 **Seedance prompt:** `Extreme long shot, high angle from above, slow descent. The woman in bridal hanfu kneels alone in a vast white snowy courtyard, tiny against the grand hall steps, snow falling slowly, breath visible. Desolate, cold blue moonlight, cinematic, Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (cưới) quỳ tuyết.
- 💬 **Thoại:** **Tô Vân** (off, thì thầm): "Thì ra... ta chỉ là một món hàng." → **SILENT BEAT** (tắt nhạc cuối shot).
- 🔊 **Text/SFX:** gió tuyết rít → IM BẶT (~0.8s).

### Scene 4 — [LẬT KÈO · The Turn] — ~15s → 3 shot
#### Shot 4.1 — ECU · static (insert) · **5s** · ref: `keyframes/shot_06.png`
- 🎥 **Seedance prompt:** `Extreme close-up, static macro. A single tear falls onto an ancient jade token engraved with a glowing letter 'S' resting at her collar; the token blooms with cyan-purple radiance and a soft tech glow spreads. Bokeh snow, magical, Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** — (chỉ ngọc bài).
- 💬 **Thoại:** **HỆ THỐNG** (off, vang cơ khí): "Ký chủ chạm đáy sinh tử. Kích hoạt Hệ Thống Nghịch Thiên?"
- 🔊 **Text/SFX:** tiếng "tinh" công nghệ khởi động.

#### Shot 4.2 — MCU · slow push-in · **5s** · ref: `keyframes/shot_07.png`
- 🎥 **Seedance prompt:** `Medium close-up, slow push-in. The young woman lifts her head, eyes opening; a translucent arcane holographic interface unfolds in mid-air before her and she taps a glowing button; cyan-purple light reflects on her face. Snow, mystical particles, Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (cưới → đang chuyển).
- 💬 **Thoại:** **Tô Vân** (on): "Kích hoạt." (câu ngắn — lip-sync thấy mặt)
- 🔊 **Text/SFX:** `[HỆ THỐNG: NGHỊCH THIÊN — KÍCH HOẠT]`.

#### Shot 4.3 — FS · worm's-eye · slow-motion · **5s** · ref: `keyframes/shot_08.png`
- 🎥 **Seedance prompt:** `Full shot, worm's eye low angle, slow motion. The woman rises as swirling violet-black spirit energy erupts around her, her hair and robes blast upward, her eyes glow bright purple and her robes shift to violet-black; a purple energy shockwave scatters the surrounding snow. Dramatic, volumetric purple light, Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (hắc hóa) — xem su_yun_dark.
- 💬 **Thoại:** — (impact)
- 🔊 **Text/SFX:** BEAT DROP: sấm năng lượng + 808 + tỳ bà giật.

### Scene 5 — [TRẢ ĐŨA · Comeuppance] — ~10s → 2 shot
#### Shot 5.1 — MS · low-angle · slow push-in · **5s** · ref: `keyframes/shot_09.png`
- 🎥 **Seedance prompt:** `Low angle medium shot, slow push-in. The dark violet-robed woman with glowing purple eyes strides into the hall; an invisible pressure radiates outward; the male cultivator and the rose-pink-robed lady buckle and collapse to their knees under the force, faces pale with shock. Trembling air, purple aura, cold light. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (hắc hóa) · Hàn Lập + Lăng Nhi quỳ sụp (freeze reaction — do áp lực, không đụng chạm).
- 💬 **Thoại:** **Lăng Nhi** (off, run): "Nguyên... Nguyên Anh?! Không thể nào..."
- 🔊 **Text/SFX:** gối chạm sàn + áp lực trầm.

#### Shot 5.2 — CU · slight pull-back · **5s** · ref: `keyframes/shot_10.png`
- 🎥 **Seedance prompt:** `Close-up, static then slight pull-back. A glowing golden elixir pill floats out of the kneeling man's hand and drifts into the standing dark-robed woman's open palm; her expression cold and composed, purple eyes faintly glowing. Spirit particles, warm-cool contrast light. Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (hắc hóa) · Hàn Lập (quỳ).
- 💬 **Thoại:** **Tô Vân** (on): "Quỳ xuống. Thứ các ngươi cướp — ta tự lấy lại."
- 🔊 **Text/SFX:** "QUỲ XUỐNG." (thư pháp vàng cực lớn) + đan ngân.

### Scene 6 — [CTA + LOOP] — ~6s → 1 shot
#### Shot 6.1 — MS → push to interface · **6s** · ref: `keyframes/shot_11.png`
- 🎥 **Seedance prompt:** `Medium shot. The dark-robed woman extends her hand and a glowing Discord-like system interface unfolds on her palm; she looks directly at camera with a faint confident smile; camera gently pushes toward the interface light, transitioning to an end card. Cinematic, cyan-purple and gold glow, Chinese CGI animation, cinematic stylized character rendering, Unreal Engine 5 cinematic render, 3D donghua aesthetic, smooth fluid camera motion, high frame rate, film-grade color grading`
- 👤 **Nhắc nhân vật:** Tô Vân (hắc hóa).
- 💬 **Thoại:** **Tô Vân** (on): "Muốn nghịch thiên đổi vận như ta? Gõ `!toi`, chọn phe, bắt đầu."
- 🔊 **End card / SFX:** logo emblem S xoay + tia sáng · `#hethongsieucap` · sticker `[Video tạo bởi AI]`.

---

## TỔNG HỢP & BÀN GIAO
- **Tổng shot:** 11 · **Tổng thời lượng:** 5+6+6+6+6+5+5+5+5+5+6 = **60s**.
- **Thứ tự dựng:** ① gen 1A char (su_yun, su_yun_dark, han_li, ling_er) → 1B scene (frost_hall, snow_court) → 1C 11 keyframe (Seedream) → ② gen video PHẦN 2 (Seedance image-to-video từ keyframe) → ③ TTS thoại VN (Tô Vân: trầm→vang reverb sau hắc hóa; Hàn Lập lạnh; Lăng Nhi the thé) + nhạc (tỳ bà u tối đè nén → Epic Orchestral giải tỏa) + SFX → ④ ghép + sub + end-card.
- **Loop:** câu cuối "...bắt đầu" cắt thẳng về Shot 1.1 (mắt tím khớp ánh đèn lồng đỏ).
- **Comment-bait:** "Nếu là Tô Vân, bạn sẽ hắc hóa báo thù hay dứt áo bỏ đi?"

## CHECKLIST
- [x] PHẦN 1 đủ char/scene/keyframe?
- [x] Mỗi shot ≤6s, 1 camera move + 1 action, góc theo camera_reference?
- [x] Mọi prompt video kết bằng VIDEO STYLE anchor đầy đủ?
- [x] Shot có nhân vật đã nhắc Mô tả KHÓA + trỏ keyframe ref?
- [x] Thoại (off) dựng reaction/OTS/insert; (on) câu ngắn thấy mặt?
- [x] Né lỗi AI (không orbit 360 text; che tay; slow-mo VFX)?
- [x] **Lọc từ khóa §H/§H.2** — không blood/kill/destroy/wound/violent/sexy; "phế đan điền" = hào quang tắt lịm + linh lực bị rút; trừng phạt = quỳ do áp lực; mỹ nhân = hán phục kín.
