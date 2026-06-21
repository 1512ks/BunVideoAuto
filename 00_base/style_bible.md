# STYLE BIBLE — Donghua 3D / Tiên hiệp

> File luật chơi #2. DIRECTOR + người gen ảnh/video đọc file này. Đây là 80% chất lượng đầu ra.
> Nguồn: Deep Research (art donghua: Fox Spirit Matchmaker, Jade Dynasty, Shrouding the Heavens, A Record of a Mortal's Journey...). Các đoạn `prompt fragment` copy thẳng vào Midjourney/Seedance.
> Thiết kế nhân vật chi tiết theo archetype → xem [character_sheet.md](character_sheet.md).

## 1. NỀN TẢNG THẨM MỸ (phân biệt với 3D Tây & anime Nhật)

| Tiêu chí | Donghua 3D (mục tiêu) | KHÔNG phải (tránh) |
|----------|----------------------|--------------------|
| Tỉ lệ cơ thể | Siêu thực, cao thanh thoát **bát thân→cửu thân (1:8–1:9)** | Pixar (đầu to, bo tròn); chibi Nhật |
| Khuôn mặt | Duy mỹ cổ điển: **mắt phượng/hạnh nhân dài**, mũi cao thẳng, cằm V nhẹ, môi mỏng; **vi biểu cảm tinh tế** (micro-expression, "tiny and real") | Mắt tròn to (Tây); mắt chiếm nửa mặt (anime) |
| Chất render | Mô phỏng tả thực: **da như ngọc cốt băng cơ** (subsurface scattering), lụa tơ tằm bóng nhẹ, thêu kim tuyến nổi cực tinh xảo | Bề mặt đất sét/nhựa; cel-shading phẳng |
| Tóc & vải | Tóc dạng sợi (groom) siêu mượt; **hán phục nhiều lớp** (zhongyi → zhaoshan → dahu) bay tự do theo "khí" | Tóc khối cứng; tóc mảng tĩnh |

**Render anchors (đuôi prompt):** `3D donghua style, Unreal Engine 5 render, octane render, subsurface scattering skin, cinematic`

## 2. TRIẾT LÝ THẨM MỸ TRUNG HOA (3 trụ)
- **Khí vận sinh động:** nhân vật KHÔNG bao giờ tĩnh tuyệt đối — tà áo, dải lụa (pibo), lọn tóc luôn dao động nhẹ như có linh khí vô hình bao bọc. Đây là biểu hiện trực quan của nội lực/cảnh giới.
- **Hư–thực tương sinh:** nhân vật = "Thực" (sắc nét tuyệt đối, rõ tơ lụa & da bán trong suốt); bối cảnh = "Hư" (xoá phông sâu, sương mù, ánh sáng tản — như khoảng trắng tranh thuỷ mặc). → tạo chiều sâu vô hạn cho khung dọc.
- **Thư pháp & thuỷ mặc:** đường cắt vạt áo (jiaoling youren) và vệt kiếm khí mang lực dứt khoát–uyển chuyển của nét bút lông; hiệu ứng kèm vệt **khói mực đen trắng (ink wash)** tự sinh tự diệt.

`prompt fragment khí vận:` `flowing silk robes and ribbons drifting in spirit wind, hair strands with subtle motion, ink-wash energy trails`

## 3. BẢNG MÀU & BIỂU TƯỢNG (Ngũ Hành)

| Hành | Màu | Tên Hoa | Ý nghĩa | Dùng cho |
|------|-----|---------|---------|----------|
| Mộc | Xanh ngọc | kongque lan (peacock blue) | Sinh sôi, nhân từ, gió, tự chữa lành | y sư, kiếm tu chính đạo |
| Hỏa | Đỏ | shanhu hong (coral red) | Nhiệt huyết, huỷ diệt, sát ý | Yang fire, giận dữ |
| Thổ | Vàng | xing huang / vàng kim | Ổn định, vương quyền, thần thánh | đế vương, tiên/thần |
| Kim | Trắng | xiangya bai (ivory) | Tinh khiết, lạnh lùng, cô độc đỉnh cao | cao thủ bất nhiễm trần |
| Thuỷ | Đen | ganlan hei (olive black) | Huyền bí, bóng đêm, uy quyền tuyệt đối | ma đạo, trầm tĩnh đáng sợ |

**Hai palette phân định phe (nhận diện tức thì):**
- **Chính đạo:** sáng, bão hoà thấp–trung — `ivory white, jade/peacock blue, sky-blue (hailan), silver trim` → thanh khiết, siêu thực, **Yang phát sáng**.
- **Ma đạo:** tối, tương phản mạnh — `olive black base, blood-red or dark-purple (putao zi) edges` → hỗn loạn, tà mị, **Yin hút sáng**.

`prompt fragment chính:` `ivory white and jade green palette, silver embroidery, luminous Yang aura`
`prompt fragment ma:` `olive black robes, blood-red and dark purple trim, light-absorbing Yin aura`

## 4. ⭐ THANG BẬC CẢNH GIỚI TU VI (Power-level visual cues)
> DIRECTOR dùng để thể hiện đẳng cấp NGAY trên hình — chênh lệch tu vi phải nhìn là thấy.

| Cảnh giới | Phục trang & chất liệu | Aura | Pháp bảo | Mắt / ấn ký / hào quang | Mật độ hạt linh khí |
|-----------|------------------------|------|----------|--------------------------|---------------------|
| **Phàm nhân** | Vải thô, màu đất/xám, không hoa văn | Không | Sắt thường, không sáng | Mắt thường, không ấn ký | Không |
| **Tu sĩ sơ cấp** | Lụa thường, viền may đơn giản | Sương mờ xanh nhạt quanh cổ tay/chân | Kiếm ngọc bóng nhẹ, lưỡi sáng mờ | Đồng tử sáng nhẹ khi thi triển, ấn ký mờ | Thưa, trôi chậm |
| **Cao thủ** | Gấm thượng hạng, thêu mây/rồng chỉ vàng-bạc phản quang | Năng lượng cuộn trào rực rỡ, bẻ cong không khí | Phi kiếm tự bay quanh thân, vũ khí tự phát quang | Đồng tử loé sáng, ấn ký sắc nét | Dày, quỹ đạo lốc xoáy |
| **Tiên / Thần** | "Tiên sa" bán trong suốt **tự phát sáng (emissive)**, bỏ qua trọng lực | Hào quang **đa sắc (iridescent)** toàn thân, ánh sáng thần thánh ấm | Pháp bảo = năng lượng ngưng tụ, tự tạo trận bảo hộ | Mắt phát sáng để lại vệt; **vòng hào quang sau đầu (divine halo)** quay chậm | Cực dày + biến dạng không gian (refraction) |

`fragment cao thủ:` `swirling vortex of radiant energy, floating sword, glowing forehead sigil, dense spirit particles`
`fragment tiên/thần:` `emissive translucent celestial silk, iridescent full-body halo, slow-rotating divine halo behind head, space refraction`

## 5. BẢN SẮC TÔNG MÔN (Faction identity)
4 thành phần nhận diện đồng bộ:
1. **Hệ màu chủ đạo** — theo công pháp (băng hệ → lam lạnh + trắng ngà...).
2. **Gia huy** — biểu tượng tối giản kiểu thư pháp (kiếm + vân mây), đặt cố định ở: trán mũ quan, trung tâm hộ tâm phiến, đai lưng.
3. **Phom dáng đạo bào** — kiếm tu: áo vạt chéo ôm sát gọn; pháp tu: áo thụng tay rộng (daxiushan) nhiều lớp.
4. **Phân cấp bậc qua độ tinh xảo** — ví dụ "Thanh Vân Kiếm Tông" (Thuỷ hệ, lam + trắng):
   - Đệ tử ngoại môn → vải thô, trắng 80%, không thêu
   - Đệ tử nội môn → lụa thường, trắng 50% / lam 50%, viền bạc mảnh
   - Đệ tử truyền thừa → gấm vân mây chìm, lam 70%, thêu sóng nước vạt áo
   - Trưởng lão/Chưởng môn → tơ tằm + tiên sa phát sáng, lam chàm thêu Thanh Long chỉ vàng

→ Trong cảnh đại chiến đông người, khán giả định vị nhân vật then chốt nhờ độ phức tạp hoa văn + chất liệu phản quang.

## 6. QUY CHUẨN KHUNG HÌNH & NEGATIVE
- **Tỉ lệ:** 9:16 dọc. `--ar 9:16`. Tư duy trục đứng + chiều sâu, ưu tiên close/medium.
- **An toàn chữ:** chừa 15% trên + 20% dưới cho text & phụ đề.
- **Tránh tả bàn tay chi tiết** (AI dễ lỗi ngón) — che tay bằng ánh sáng/pháp bảo.
- **Negative MJ:** `--no western cartoon, pixar, modern clothes, photorealism, watermark, text`

## 7. STYLE REFERENCE (tùy chọn — KHÔNG auto-thêm)
- ⚠️ **KHÔNG ghim SREF/profile cố định.** Style đồng nhất do **IMAGE/VIDEO STYLE anchor** (prompt_library §E) + `--stylize` quyết định. Prompt-er KHÔNG tự chèn `--sref`/`--profile` vào prompt.
- Nếu muốn khóa thêm bằng style-từ-ảnh: TỰ chọn 1 ảnh chuẩn, thêm `--sref <url>` thủ công khi gen (nhớ dùng CÙNG mã cho mọi prompt để khỏi trôi).
  - **Stylize:** `--stylize 300–500`.
