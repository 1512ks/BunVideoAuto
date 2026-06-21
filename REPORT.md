# BÁO CÁO DỰ ÁN — MỊCH
### Quy trình sản xuất video AI (Donghua 3D) quảng bá bot Discord "Hệ Thống Siêu Cấp"

> Phạm vi: Workflow · Database · Hướng phát triển. Trạng thái: DB read-only hoàn chỉnh, đã chạy demo 1 video (`projects/video_001/`).

---

## A. TỔNG QUAN

- **Mục tiêu:** sản xuất video ngắn dọc 9:16 (30–60s), phong cách **hoạt hình 3D donghua tiên hiệp**, narration **giọng Trung + phụ đề Việt**, để **marketing bot Discord "Hệ Thống Siêu Cấp"** tới cộng đồng tu tiên/donghua Việt Nam.
- **Sản phẩm quảng bá:** bot nhập vai **đa hệ thống**; lõi marketing = **Chiến Tranh Phe** (chọn phe ☀️ Truyền Thống / 🌑 Đối Địch, mọi hành động kéo co thắng bại toàn server).
- **Triết lý:** tách pipeline thành các bước rõ input/output → mỗi bước giao 1 "agent/icon"; **DB tri thức cố định** + **template lặp lại** → mỗi video chỉ thay nội dung, không thay công thức.
- **Công cụ:** Claude API (text), Midjourney (ảnh), Seedance/Google Veo (video), CosyVoice/ElevenLabs (TTS), Suno/Udio/Epidemic (nhạc).

---

## B. WORKFLOW

### B1. Pipeline 8 stage
```
[0] DB tri thức (00_base)  — luật chơi cố định
[1] IDEATOR   → concept.json     (ý tưởng)
[2] WRITER    → script.md        (kịch bản, narration zh + sub Việt)
[3] PROMPT-ER → shotlist.json    (storyboard + prompt MJ/Seedance + sfx + audio)
[4] Keyframe  → Midjourney        (ảnh tĩnh, giữ nhân vật bằng cref)
[5] Video     → Seedance/Veo (I2V) (clip từng shot)
[6] Audio     → nhạc + SFX + voiceover TTS
[7] Assembly  → ghép + sub kinetic + end-card logo + loop
[8] Push      → caption + first-comment + hashtag → đăng → metrics
```

### B2. Hai chế độ vào
- **Tự sinh (A):** product_brief → Ideator → Writer → Prompt-er.
- **Có sẵn (B):** đã có ý tưởng → vào thẳng Writer; có sẵn kịch bản → vào thẳng Prompt-er.

### B3. Chốt duyệt người (giai đoạn đầu, theo chi phí)
> **Nguyên tắc vàng:** text gần như miễn phí; tiền nằm ở ảnh/video. Giết ý tưởng tồi ở khâu text (rẻ) trước khi chạm khâu video (đắt).

| Chốt | Vị trí | Vì sao |
|------|--------|--------|
| Concept | sau [1] | rẻ, định hướng |
| Script | sau [2] | rẻ, sửa 1 câu < gen lại video |
| **Keyframe** | sau [4] | ⭐ quan trọng nhất — lọc ảnh trước khi tốn credit video |
| Bản ghép | sau [7] | trước khi publish |

### B4. Kiến trúc App (manual, nhiều phase — đã chốt hướng)
```
🧠 Ideator   📝 Director   🎬 Prompt-er   │   🧬 Character Studio (global)   [🚀 Publisher — đề xuất]
(per-project chain)                       │   (registry nhân vật tái dùng)
```
- Mỗi icon = 1 lần gọi Claude API, nạp file `00_base/*` liên quan + output bước trước, có nút **Sửa tay** trước khi sang bước kế.
- **Tối ưu chi phí/thời gian:** prompt caching các file 00_base (đòn lớn nhất) · phân tầng model (Ideator/Writer = Sonnet, Prompt-er = Haiku) · batch (sinh prompt tất cả shot 1 lần) · structured output JSON.
- **Tối ưu khâu ảnh/video:** chốt keyframe trước video · draft→final 2 vòng · tái dùng keyframe · định tuyến engine theo shot (Seedance thường, Veo cho hero) · field `status` per shot (chỉ gen lại shot pending).

---

## C. DATABASE

### C1. DB read-only (`00_base/`) — tri thức cố định (8 trụ ✅)
| File | Nội dung | Agent dùng |
|------|----------|-----------|
| `product_brief.md` | Thông tin bot, 8 hệ thống, Chiến Tranh Phe, USP, brand/logo/HEX, 11 cảnh giới | Ideator, Writer |
| `storytelling_guide.md` | Luật giữ chân, taxonomy hook, But/Therefore, drama/hài, Hook Bank, khung mẫu | Writer |
| `camera_reference.md` | 9 cỡ cảnh · 9 góc · 14 chuyển động · 14 chuyển cảnh · công thức chuỗi shot · độ-khả-thi-AI | Prompt-er |
| `style_bible.md` | Thẩm mỹ donghua, palette Ngũ Hành, thang cảnh giới, tông môn | Prompt-er |
| `character_sheet.md` | Quy trình khoá nhân vật (cref/cw/I2V), 13 archetype, Token Library | Prompt-er, Character Studio |
| `world_bible.md` | 12 bối cảnh · 11 pháp bảo · 8 VFX · Chiến Tranh Phe visual · Asset Token | Prompt-er |
| `audio_guide.md` | Nhạc theo nhịp/BPM, SFX, voiceover TTS, mixing, Audio Map | Prompt-er |
| `push_guide.md` | 8 công thức caption, Caption Bank, hashtag, CTA/phễu, an toàn | Publisher |

### C2. Template (`01_templates/`)
`script_template.md` · `shotlist_template.json` (file điều khiển trung tâm, có `status` per shot) · `prompt_library.md` · `character_options.json` (data biểu mẫu Character Studio).

### C3. Agents (`02_agents/`)
`ideator.md` · `writer.md` · `director.md` (mỗi file = system prompt 1 icon).

### C4. Cấu trúc thư mục
```
MỊCH/
├── README.md · ORCHESTRATION.md · REPORT.md
├── 00_base/        (8 file tri thức + refs/ + research/ chứa query Deep Research)
├── 01_templates/   (4 file mẫu)
├── 02_agents/      (3 system prompt)
└── projects/
    ├── _TEMPLATE/
    └── video_001/  (concept.json · script.md · shotlist.json · push.md · keyframes/ · clips/)
```

### C5. DB dữ liệu app (đề xuất khi code)
Bảng: `projects` · `concepts` · `scripts` · `shotlists` (có `status`) · `assets` (keyframe/clip + engine) · **`characters`** (registry tái dùng across video: name, archetype, token, cref_url, cw, lora_path) · `project_config.json` (style_sref, stylize, default_engine, danh sách nhân vật).

### C6. Tóm tắt sản phẩm (bot)
- **8 hệ thống:** Tu Tiên · Quan Phủ · Legends · Đạo Giới · Pet · Tửu Lầu (chat AI mỹ nhân) · Xuyên Phim · Đấu Giá.
- **Lõi:** Chiến Tranh Phe (Mặt Trời Hệ Thống kéo co 0↔1000).
- **USP marketing:** #1 Chiến Tranh Phe · #2 Tu Tiên đột phá/độ kiếp · #3 Quan Phủ cung đấu (2 đường làm quan: thi cử bị quỷ quấy vs bán mình Yêu Hậu) · #5 Tửu Lầu AI mỹ nhân.
- **Lưu ý aesthetic:** Tu Tiên/Quan Phủ/Chiến Tranh Phe = thuần cổ trang donghua (ưu tiên); Đạo Giới = thiên văn/chòm sao; Legends = meme/hiện đại.

### C7. Trạng thái DB
✅ Hoàn chỉnh 8 trụ + product_brief điền thật + đã nghiệm thu qua `video_001`.
⏳ Tùy chọn: research **typography/phụ đề**; tác vụ thủ công: lưu **logo.png**, set **SREF**, gen **cref** 2 nhân vật.

---

## D. HƯỚNG PHÁT TRIỂN (Roadmap)

### V1 — Sản xuất video đơn lẻ (HIỆN TẠI)
- DB xong, pipeline chạy tay từng bước (đã có demo `video_001`).
- **Việc cần:** set SREF + gen nhân vật chuẩn (cref) → sản xuất loạt video đầu (ưu tiên USP #1/#2/#3 thuần donghua).
- Bổ sung tùy chọn: `typography_guide.md` (chữ thư pháp/kinetic sub).

### V2 — App 4–5 icon (bán tự động)
- Build web app: 🧠 Ideator · 📝 Director · 🎬 Prompt-er · 🧬 Character Studio · 🚀 **Publisher** (mới — sinh caption/hashtag/CTA từ push_guide).
- Backend nối Claude API: **prompt caching** + **phân tầng model** + structured output. Tầng text tự động 100%, có nút Sửa tay mỗi phase.
- DB app (C5) + registry nhân vật dùng chung.

### V3 — Tự động hoá sâu khâu ảnh/video
- Nối API Seedance/Veo (nếu có) → script đọc `shotlist.json`, lặp shot theo `status`, gen clip; TTS CosyVoice tự động; ghép ffmpeg tự động.
- Midjourney vẫn bán thủ công (qua Discord) → chốt keyframe là cổng duyệt.
- Mục tiêu: gần end-to-end, người chỉ duyệt keyframe + bản cuối.

### V4 — Series dài tập (đã phác, mở rộng sau)
- Thêm lớp `series/<tên>/`: **`series_bible.md`** (canon) + **`state.json`** (continuity ledger đọc-trước/ghi-sau mỗi tập) + agent **Showrunner** (cập nhật state, kiểm mâu thuẫn).
- **Nhất quán visual dài hạn:** cref → reference set đa góc → **train LoRA per nhân vật** (giải pháp thật cho series).

### Xuyên suốt — Đo lường & tối ưu
- Bám chỉ số push_guide: Completion ≥70% · Retention ≥90% · Saves/Shares · Profile CTR.
- A/B test caption (bản A tò mò vs B lợi ích). Vòng lặp: metrics → Ideator điều chỉnh concept.
- Mở rộng đa nền tảng (TikTok/Shorts/Reels) với chữ điều chỉnh riêng; ManyChat phễu Reels→Discord.

### Lưu ý rủi ro/chi phí
- Tiền nằm ở ảnh/video → giữ chốt keyframe nghiêm.
- Bản quyền brand: nhạc Hybrid Workflow (AI stem + nhạc thật), "adapt the trend not the audio".
- Lỗi AI cố hữu: né orbit 360/kết ấn tay phức tạp/đồ vật chi tiết → đã có mẹo trong DB.

---

## E. KẾT LUẬN
Bộ khung MỊCH đã sẵn sàng cấp **production**: DB tri thức phủ trọn 8 stage, agent + template chuẩn hoá, đã nghiệm thu bằng 1 video hoàn chỉnh. Bước kế ngay: hoàn tất tài sản thủ công (logo/SREF/nhân vật) để chạy loạt video đầu, song song chuẩn bị build app 5 icon (V2).
