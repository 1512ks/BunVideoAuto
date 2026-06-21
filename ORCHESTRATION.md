# ORCHESTRATION — Nối API cho mục tiêu "tự động tối đa"

Mục tiêu: giảm thao tác tay xuống mức thấp nhất. Phân tầng theo độ khả thi tự động hoá hiện nay.

## Tầng 1 — Tự động hoàn toàn (Claude API)
Chuỗi text IDEATOR → WRITER → DIRECTOR chạy 100% bằng Claude API.
```
INPUT: product_brief.md (+ trend)
  → call Claude (system = 02_agents/ideator.md)   → concept.json
  → [duyệt/chọn concept]
  → call Claude (system = 02_agents/writer.md)     → script.md
  → call Claude (system = 02_agents/director.md)   → shotlist.json
```
Mỗi call: nạp file `00_base/*` + template tương ứng vào context. Ép output JSON bằng tool/structured output để parse chắc.

## Tầng 2 — Bán tự động (ảnh/video)
- **Midjourney:** chưa có API chính thức → 2 lựa chọn:
  - (a) Thủ công: copy `midjourney_prompt` từ shotlist vào Discord, lưu ảnh về `keyframes/shot_XX.png`.
  - (b) Dùng dịch vụ API bên thứ 3 (rủi ro ToS) — cân nhắc.
- **Seedance / Google Flow:** kiểm tra API hiện có. Nếu có → script đọc `shotlist.json`, lặp từng shot, gửi `seedance_prompt` + `keyframe_file`, nhận về `clips/shot_XX.mp4`.
- Skill `seedance2-video-prompt-vi`: gọi để tinh chỉnh prompt video khi shot khó.

## Tầng 3 — Audio & Assembly
- **TTS:** đưa `TỔNG NARRATION (zh)` → engine TTS giọng Trung → `audio/voiceover.mp3`.
- **Nhạc:** chọn theo `audio.music_mood`.
- **Ghép:** ffmpeg script đọc `shotlist.json` → nối clips theo thứ tự + thời lượng, chèn voiceover, burn phụ đề `subtitle_vi`, thêm end card → `final.mp4`. (ffmpeg tự động hoá được hoàn toàn.)

## Lộ trình tự động hoá (đừng làm hết 1 lần)
| Giai đoạn | Tự động | Tay |
|-----------|---------|-----|
| MVP | Tầng 1 (text) | ảnh, video, ghép |
| V2 | + ghép ffmpeg + TTS | ảnh, video |
| V3 | + video gen (nếu có API) | chỉ duyệt keyframes |
| V4 | gần như end-to-end | chốt duyệt cuối |

## File điều khiển trung tâm
`shotlist.json` là "nguồn sự thật" — mọi bước sau (gen ảnh, gen video, TTS, ghép) đều đọc/ghi vào nó qua field `status` của từng shot (`pending → keyframe_done → clip_done`). Một script điều phối có thể quét field này để biết shot nào cần xử lý tiếp.
