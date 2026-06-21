# MỊCH — Quy trình tạo video AI quảng bá (Donghua / Tu tiên)

Pipeline agentic để sản xuất video ngắn (30–60s) phong cách **donghua 3D, thẩm mỹ Trung Hoa cổ trang/tu tiên**, quảng bá **bot Discord**.

## Triết lý
- **Asset gốc cố định** (`00_base/`) + **template lặp lại** (`01_templates/`) → mỗi video chỉ thay nội dung, không thay công thức.
- **Claude = nhạc trưởng**: 3 agent text (`02_agents/`) sinh ra `shotlist.json` đã chứa SẴN prompt cho từng tool.
- Mục tiêu: **tự động tối đa** — file thiết kế machine-readable để nối API.

## Pipeline
```
[0] 00_base/        Luật chơi cố định (làm 1 lần, dùng mãi)
[1] IDEATOR   →     product_brief + trend → concept.json
[2] WRITER    →     concept → script.md (narration giọng Trung + sub Việt)
[3] DIRECTOR  →     script + camera_reference → shotlist.json (kèm prompt MJ + Seedance)
[4] Midjourney →    shotlist → keyframes/ (giữ nhân vật bằng --cref/--sref)
[5] Seedance/Flow → keyframes → clips/
[6] Audio →         TTS + nhạc + SFX
[7] Assembly →      ghép + sub + logo/CTA → final.mp4
[8] QA + Publish →  duyệt → đăng web + social → metrics → quay lại [1]
```

## Cấu trúc
```
00_base/         file luật chơi (cố định)
01_templates/    khuôn mẫu mỗi video
02_agents/       system prompt cho từng Claude-agent
projects/        mỗi video 1 folder (concept → script → shotlist → keyframes → clips → final)
```

## Bắt đầu video mới
1. Copy `projects/_TEMPLATE/` → `projects/video_XXX/`
2. Chạy IDEATOR → WRITER → DIRECTOR (xem `02_agents/`)
3. Duyệt `shotlist.json` → gen keyframes → gen clips → ghép

> CHƯA TỰ ĐỘNG được 100%: Midjourney chạy qua Discord, các tool video có/không API khác nhau.
> Giai đoạn đầu giữ chốt duyệt người ở: concept, script, **keyframes (chốt quan trọng nhất — lọc trước khi tốn credit video)**, bản ghép cuối.
