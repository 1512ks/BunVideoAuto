# Deep Research Query — Ngôn ngữ điện ảnh (góc quay + chuyển cảnh)

> Dán toàn bộ phần dưới vào Gemini Deep Research (model 2.5 Pro / Deep Research mode).
> Mục tiêu: thu thập dữ liệu để xây `00_base/camera_reference.md` cho pipeline video AI donghua.

---

## PROMPT

Bạn là chuyên gia ngôn ngữ điện ảnh (cinematography) kiêm cố vấn sản xuất phim hoạt hình 3D / donghua. Hãy thực hiện một báo cáo nghiên cứu chuyên sâu, đầy đủ và có hệ thống về **toàn bộ ngôn ngữ máy quay và chuyển cảnh trong phim**, phục vụ mục đích: viết kịch bản phân cảnh (storyboard) và prompt cho công cụ tạo video bằng AI (Midjourney, Seedance, Google Flow/Veo) theo phong cách hoạt hình 3D donghua, tiên hiệp/cổ trang.

### Phạm vi bắt buộc bao phủ

**PHẦN 1 — CỠ CẢNH (Shot sizes)**
Liệt kê và giải thích đầy đủ: Extreme Long Shot, Long Shot/Wide, Full Shot, Medium Long Shot, Medium Shot, Medium Close-up, Close-up, Extreme Close-up, Insert/Detail shot. Với mỗi cỡ cảnh: định nghĩa, tỉ lệ chủ thể trong khung, và **ý nghĩa biểu đạt** (cảm xúc/thông tin nó truyền tải).

**PHẦN 2 — GÓC MÁY (Camera angles)**
Eye-level, High angle, Low angle, Bird's eye / Top-down, Worm's eye, Dutch/Canted angle, Over-the-shoulder (OTS), Point-of-view (POV), Two-shot. Với mỗi góc: mô tả, **hiệu ứng tâm lý/biểu đạt** (ví dụ low angle = uy quyền, high angle = yếu thế), và ví dụ tình huống nên dùng.

**PHẦN 3 — CHUYỂN ĐỘNG MÁY (Camera movement)**
Pan, Tilt, Dolly (in/out), Truck/Track, Pedestal, Zoom (vs dolly — phân biệt), Crane/Jib, Steadicam, Handheld, Tracking/Following shot, Arc/Orbit, Push-in / Pull-out, Whip pan, Drone/Aerial. Với mỗi loại: mô tả chuyển động, **tác dụng biểu đạt**, và độ phù hợp với cao trào/cảm xúc.

**PHẦN 4 — CHUYỂN CẢNH (Transitions & editing)**
Cut, Hard cut, Jump cut, Match cut, Match-on-action, Graphic match, J-cut & L-cut (audio), Cross dissolve, Fade in/out, Wipe, Whip-pan transition, Smash cut, Morph/Invisible cut, Iris. Với mỗi loại: cách hoạt động, **khi nào dùng** và hiệu ứng cảm xúc/nhịp điệu nó tạo ra.

**PHẦN 5 — NGỮ PHÁP BIỂU ĐẠT (Visual storytelling grammar)**
Cách KẾT HỢP các yếu tố trên để kể chuyện: shot–reverse–shot, 180-degree rule, dựng cảnh leo thang căng thẳng (escalation), nhịp shot theo cảm xúc, cách mở màn (establishing) và cách đóng cảnh cao trào. Nêu các "công thức" chuỗi shot phổ biến.

**PHẦN 6 — ỨNG DỤNG CHO HOẠT HÌNH 3D / DONGHUA & AI VIDEO**
- Những góc/chuyển động nào đặc biệt phổ biến và hiệu quả trong donghua tiên hiệp (ví dụ: orbit khoe pháp bảo, crane khi đột phá cảnh giới, low-angle khi xuất chiêu).
- Những kỹ thuật nào KHẢ THI và KHÔNG khả thi / dễ lỗi khi tạo bằng AI video hiện nay (image-to-video), và mẹo viết prompt để ra đúng.

### Yêu cầu định dạng đầu ra
1. Trình bày dạng **bảng tra cứu** cho mỗi phần, cột gồm: `Tên (Việt + English) | Mô tả | Ý nghĩa biểu đạt | Khi nào dùng`.
2. Với MỖI kỹ thuật, bổ sung thêm 2 cột prompt thực dụng:
   - `Cụm prompt Midjourney (English)` — từ khoá để gen ảnh tĩnh đúng góc đó.
   - `Cụm prompt Seedance/Veo (English)` — mô tả chuyển động cho video.
3. Dùng song ngữ: thuật ngữ giữ tiếng Anh, giải thích bằng tiếng Việt.
4. Cuối báo cáo: một **bảng tổng hợp "Mục đích → Góc/Chuyển động/Chuyển cảnh nên dùng"** (tra ngược theo ý đồ đạo diễn).
5. Trích nguồn uy tín (sách cinematography, StudioBinder, No Film School, tài liệu học thuật) cho các định nghĩa quan trọng.

### Ràng buộc
- Ưu tiên độ ĐẦY ĐỦ và tính ỨNG DỤNG hơn là văn chương.
- Mọi khẳng định về "hiệu ứng biểu đạt" cần có cơ sở (quy ước điện ảnh phổ biến hoặc dẫn nguồn).
- Tập trung phục vụ video dọc ngắn (9:16, 30–60s) phong cách donghua 3D.
