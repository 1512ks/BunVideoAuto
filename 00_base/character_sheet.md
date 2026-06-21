# CHARACTER SHEET — Hồ sơ & thư viện nhân vật Donghua

> File luật chơi #3. Giải bài toán KHÓ NHẤT: giữ nhân vật nhất quán qua mọi shot.
> Gồm: (A) quy trình khoá nhân vật, (B) 13 archetype mẫu + prompt, (C) Character Token Library, (D) hồ sơ nhân vật THẬT của dự án.
> Thẩm mỹ chung + palette + cảnh giới → xem [style_bible.md](style_bible.md).

---

## A. QUY TRÌNH KHOÁ NHÂN VẬT (Character Locking — 3 bước bắt buộc)

### Bước 1 — Turnaround Sheet (làm 1 lần / nhân vật)
Gen "bảng vẽ kỹ thuật" đa hướng, nền trơn, biểu cảm trung tính:
```
Character sheet, turnaround views, front view, 3/4 view, side view,
[token nhân vật], neutral expression, white studio background,
3D donghua style, Unreal Engine 5 render --ar 16:9 --v 6.1 --stylize 500
```
Chọn ảnh đẹp nhất → upload → lấy **URL_Nhan_Vat**. Lưu vào `00_base/refs/characters/`.

### Bước 2 — Khoá diện mạo bằng --cref / --cw / --sref
```
[mô tả bối cảnh + hành động mới] --cref URL_Nhan_Vat --cw <100|0> --sref URL_Phong_Cach --ar 9:16 --v 6.1
```
- `--cw 100`: giữ NGUYÊN mặt + tóc + **toàn bộ trang phục** (cảnh nối tiếp cùng tập).
- `--cw 0`: giữ mặt + tóc, **đổi trang phục** theo mô tả mới (vd: đệ tử → áo vải thô khi ẩn dật).
- `--sref`: 1 ảnh donghua màu/ánh sáng ưng ý làm chuẩn phong cách, giữ chất render đồng nhất mọi shot.

### Bước 3 — Image-to-Video (I2V), TUYỆT ĐỐI không text-to-video cho nhân vật phức tạp
1. Dùng ảnh tĩnh đã khoá từ Midjourney (sửa lỗi nhỏ bằng **Vary Region** nếu cần) làm **source image**.
2. Nạp vào Seedance 1.5 Pro / Google Veo 3.1.
3. **Image Strength ≥ 0.85** để ép bám sát chi tiết ảnh tĩnh.
4. Prompt động chỉ tả **chuyển động camera + môi trường**, KHÔNG tả lại ngoại hình. Ví dụ:
   `Slow pan up, wind blowing trees in background, character gently opens his eyes with subtle cyan glow, cinematic volumetric lighting`

### Độ khả thi giữ nhất quán (biết để không kỳ vọng sai)
- ✅ Dễ giữ: tông da, kiểu tóc cơ bản, màu chủ đạo trang phục, phom dáng (silhouette).
- ⚠️ Trung bình: kiểu trâm cài, hình ngọc bội, cấu trúc hộ tâm phiến.
- ❌ Rất khó: **hoa văn thêu chi tiết** (rồng/phượng đổi hình mỗi lần gen), pháp bảo phức tạp (lò luyện đan), cổ tự trên lá bùa → nên đơn giản hoá hoặc khoá bằng cref + Vary Region.

---

## B. 13 ARCHETYPE MẪU (tham chiếu thiết kế)
> Mỗi archetype: MJ prompt (gen "ảnh thẻ") + Seedance prompt (cảnh động). Đuôi MJ chuẩn: `--ar 9:16 --v 6.1 --stylize 750`.

| Archetype | Tóc / Phục trang / Màu | Pháp bảo | Khí chất & aura |
|-----------|------------------------|----------|-----------------|
| **Nam chính tu sĩ** | Tóc đen buộc cao quan ngọc; hán phục nhiều lớp gọn; trắng ngà + xanh ngọc | Cổ kiếm sau lưng, ngọc bội | Tuấn tú, mắt kiên định; linh khí xoáy xanh lam nhạt |
| **Nữ chính / Tiên tử** | Búi bán nguyệt trâm phượng; Qixiong Ruqun lụa mỏng + pibo; hồng phấn + trắng tuyết | Ngọc tiêu (sáo) sáng lục, quạt tròn chỉ vàng | Thoát tục, mắt u buồn; cánh hoa đào / hạt sương phát sáng |
| **Sư tôn / Lão tổ** | Tóc trắng chạm đất; đạo bào thêu Thái Cực; xám tro/trắng viền bạc | Phất trần gỗ mun, tràng hạt ngọc | Uy nghiêm từ bi; thái cực đồ khổng lồ quay chậm sau lưng |
| **Phản diện ma đạo** | Tóc xõa đen/đỏ rực; giáp da đen huyết sắc; đen+đỏ thẫm+tím tối | Ma kiếm rỉ máu, vương miện gai hắc khí | Tà mị, mắt đỏ huyết; hoả diễm đen / khói ma |
| **Yêu/ma hồ ly** | Tóc uốn mềm, tai hồ ẩn hiện; hán phục xẻ tà cao; đỏ rực/tím tà | Quạt lông vũ, lục lạc vàng | Mị hoặc, mắt hồ tím/vàng; đuôi cáo sương khói sau lưng |
| **Linh thú / Thần thú (rồng)** | Sừng rồng kim sa, vảy lấp lánh; lam sấm sét / vàng kim | Long châu phát sáng trước ngực | Thần thánh uy mãnh; sét vàng / lửa thiêng bao thân |
| **Hoàng tộc / Công chúa** | Búi phượng hoàng, miện vàng khảm trân châu; long bào rồng phượng chỉ vàng; vàng kim/đại hồng | Ngọc tỷ, quạt xếp khảm ngọc | Tôn quý kiêu sa; hào quang vàng kim như bụi vàng |
| **Kiếm tu** | Tóc buộc gọn dây thô; hán phục ôm sát; xám bạc/xanh thẫm | Bản mệnh phi kiếm trôi nổi | Sắc bén, mắt lạnh; ngàn tia kiếm khí bạc bay lượn |
| **Đan tu** | Búi gọn 2 bên trâm gỗ dâu; đạo bào nhiều túi đan dược; xanh thảo mộc/trắng/nâu | Thần Nông đỉnh (lò đan) sáng lục | Ôn hoà điềm tĩnh; khói xanh hương linh dược |
| **Thể tu** | Tóc ngắn/đuôi ngựa hoang; áo sát nách lộ cơ bắp + sẹo, hộ cổ tay đồng; nâu/xám sắt/đồng | Không vũ khí, găng kim loại/quyền | Cuồng dã; khí nóng bốc lên như nham thạch |
| **Pháp tu** | Tóc xõa, mạng che mặt ký tự bùa; đạo bào tay rộng thêu bát quái; lam sẫm/tím tinh vân | Pháp trận bát quái, phù chú bay | Thần bí vũ trụ; chuỗi cổ tự phát sáng xoay quanh |
| **Ẩn sĩ / Cao nhân** | Tóc bới cành cây khô, râu lốm đốm bạc; vải thô sờn, không thêu; nâu đất/rêu/xám | Điếu tẩu tre, bầu rượu linh | Khoáng đạt tiêu sái; không hào quang, có gió tự nhiên |
| **Nữ sát thủ / Nữ hiệp** | Tết đuôi sam / búi giấu nón lá; dạ hành y da+lụa bó sát; đen/chàm tối/tím than | Song đao sau lưng, ám khí kim châm | Lạnh lùng, mắt ưng đêm; vệt bóng tối lướt theo |

### Prompt mẫu (3 archetype hay dùng nhất — copy & đổi token)
- **Nam chính:** `A handsome 3D cinematic male cultivator, long black hair in a jade crown, flowing ivory white and cyan silk hanfu, resolute gaze, holding a glowing ancient sword, volumetric light, Unreal Engine 5 --ar 9:16 --v 6.1 --stylize 750`
  - *Seedance:* `Male cultivator drawing his glowing cyan sword, wind blowing his white robes and hair, spiritual particles swirling, high speed action, 9:16`
- **Nữ chính:** `A breathtakingly beautiful 3D Chinese fairy, translucent porcelain skin, flowing pink and white silk Qixiong Ruqun, long flying ribbons, jade flute, glowing cherry blossom aura, cinematic lighting --ar 9:16 --v 6.1 --stylize 750`
  - *Seedance:* `Fairy floating gracefully down from a cloud, silk dress billows, glowing pink petals spiraling around her, soft light, 9:16`
- **Phản diện ma đạo:** `A terrifying 3D demonic warlord, wild crimson hair, black leather-and-iron armor, sharp pauldrons, glowing red eyes, corrupted dark sword with black flame aura, dark cinematic mood --ar 9:16 --v 6.1 --stylize 750`
  - *Seedance:* `Demonic warlord on a cliff under dark storm, raising hand as black lightning strikes his sword, red shockwaves expanding, 9:16`

---

## C. ⭐ CHARACTER TOKEN LIBRARY
> Khối mô tả cô đọng (15–25 từ), chỉ danh từ tả thực ổn định. Dán cố định vào MỌI prompt (chỗ `[token nhân vật]`) để khoá nhất quán.

| Archetype | Token (English) |
|-----------|-----------------|
| Nam chính tu sĩ | `handsome young male cultivator, long black hair in jade crown, flowing white and cyan silk hanfu, resolute sharp eyes` |
| Nữ chính / Tiên tử | `breathtaking Chinese fairy, translucent porcelain skin, pink and white silk Qixiong Ruqun, long flying ribbons, gentle eyes` |
| Sư tôn / Lão tổ | `ancient Daoist grandmaster, long snow-white hair and beard, grey-silver robes with cloud embroidery, profound wise gaze` |
| Phản diện ma đạo | `wild crimson-haired demonic warlord, black iron armor, sharp pauldrons, glowing red eyes, intense malicious expression` |
| Yêu/ma hồ ly | `alluring female nine-tailed fox spirit, white fox ears, revealing red silk dress, glowing purple eyes, seductively smiling` |
| Linh thú / Rồng | `massive Chinese azure dragon, metallic blue-green scales, glowing golden eyes, surrounding lightning sparks, majestic celestial background` |
| Hoàng tộc / Công chúa | `noble Chinese princess, heavy gold crown with pearls, crimson-gold embroidered phoenix robe, elegant high-class posture` |
| Kiếm tu | `stern male sword cultivator, high ponytail, tight-fitting silver-grey martial robes, sharp cold eyes, floating ancient sword` |
| Đan tu | `serene female alchemist, green-white linen robes, wooden hairpins, holding a small glowing emerald-green jade alchemy crucible` |
| Thể tu | `muscular male body cultivator, sleeveless bronze leather armor, glowing ancient runes etched on skin, fierce warrior expression` |
| Pháp tu | `mystical spell cultivator, dark starry blue robes, glowing runic spell patterns, floating glowing purple magic arrays` |
| Ẩn sĩ / Cao nhân | `rustic old Chinese sage, messy grey hair, worn linen clothes, holding bamboo staff, peaceful enlightened expression` |
| Nữ sát thủ / Nữ hiệp | `fierce female assassin, black bamboo hat, face half-masked, tight black leather night-suit, drawing twin poisoned daggers` |

---

## D. HỒ SƠ NHÂN VẬT THẬT CỦA DỰ ÁN
> Điền khi đã chốt dàn nhân vật cho bot. Mỗi nhân vật = chọn 1 archetype gần nhất + tuỳ biến token + gen turnaround → ghim URL.

### NHÂN VẬT 1 — [TÊN]
- **Archetype gốc:** [ĐIỀN — vd: Nam chính tu sĩ]
- **Token tuỳ biến:** [ĐIỀN — copy token archetype rồi sửa chi tiết riêng]
- **Cảnh giới (palette/aura theo style_bible §4):** [ĐIỀN]
- **Tông môn (nếu có):** [ĐIỀN — màu + gia huy]
- **URL_Nhan_Vat (cref):** [ĐIỀN sau khi gen turnaround]
- **Cú pháp dùng:** `[cảnh] --cref [URL] --cw 100 --sref [SREF] --ar 9:16 --v 6.1`

### NHÂN VẬT 2 — [TÊN]
- (lặp cấu trúc trên)
