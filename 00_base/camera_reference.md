# CAMERA REFERENCE — Thư viện ngôn ngữ điện ảnh (Donghua 3D / 9:16)

> File luật chơi #4. DIRECTOR dùng để chọn góc cho từng shot và DỊCH sang prompt từng tool.
> Nguồn: tổng hợp Deep Research (StudioBinder, No Film School) + chuẩn hoá cho donghua tiên hiệp, video dọc 9:16, 30–60s.
> Mỗi kỹ thuật có: ý nghĩa biểu đạt + khi nào dùng + fragment prompt Midjourney (ảnh tĩnh) + fragment prompt Seedance/Veo (chuyển động).

## Nguyên tắc nhịp donghua (9:16)
- Hook (0–3s): góc ĐẮT, hoành tráng hoặc cận cảm xúc → giữ chân.
- Body: xen kẽ wide (bối cảnh) ↔ medium (hành động) ↔ close (cảm xúc).
- Mỗi shot 2–4s. Video 30s ≈ 8–12 shot. Tránh giữ 1 góc quá lâu.
- Khung dọc: tư duy theo **trục đứng** (vertical spine) + **chiều sâu (z-axis)**, KHÔNG dàn ngang. Ưu tiên close/medium vì biên trái–phải bị bóp hẹp.

---

## 1. CỠ CẢNH (Shot sizes)

| Cỡ cảnh | Ý nghĩa biểu đạt | Khi nào dùng | MJ fragment | Seedance fragment |
|---------|------------------|--------------|-------------|-------------------|
| **Extreme Long Shot (ELS)** — chủ thể <10% khung | Nhỏ bé trước thiên địa, cô tịch / hùng vĩ tiên giới | Mở phân cảnh, vượt thiên kiếp, đỉnh núi cô độc | `extreme wide shot, solitary cultivator on a sharp peak, vast sea of floating clouds, ethereal` | `extreme wide drone view, tiny cultivator atop immense cliff, swirling gold mist, majestic and lonely` |
| **Long/Wide Shot (LS)** — chủ thể 1/3–1/2 khung | Cân bằng nhân vật ↔ môi trường | Đứng trước tiên môn, bắt đầu ngự kiếm qua rừng trúc | `wide shot, celestial before a giant glowing taoist temple gate, magical runes` | `wide shot 24mm, character walks toward colossal glowing palace, smooth tracking behind` |
| **Full Shot (FS)** — trọn người | Ngôn ngữ cơ thể, võ công, phục trang | Tư thế xuất chiêu khởi đầu, bộ pháp di chuyển | `full shot, warrior in heavy armor, glowing divine spear, dynamic martial stance` | `full shot steady, warrior performs swift spear strike, earth cracks with golden sparks` |
| **Medium Long Shot (MLS)** — từ gối/đùi lên | Tư thế sẵn sàng chiến đấu, vũ khí bên hông | Trước khi rút kiếm quyết đấu | `medium long shot, hands hovering near jade sword hilt at waist, intense gaze` | `medium long shot, grips sheathed sword hilt, wind through hair and robes, pre-battle tension` |
| **Medium Shot (MS)** — từ hông lên | Hội thoại tự nhiên, giữ bối cảnh gần | Đàm đạo sư tôn–đệ tử, giải thích bí cảnh | `medium shot, elder taoist monk in misty pavilion, serene smile` | `medium shot eye level, monk speaks calmly while pouring tea, steam rising, warm light` |
| **Medium Close-up (MCU)** — từ ngực lên | Nét mặt + cử chỉ vai, đổi cảm xúc nhẹ | Nhận ra chân lý, lo lắng, nghi ngờ | `medium close-up, fairy with sorrowful eyes, soft volume lighting` | `medium close-up, shallow DOF, looks away melancholic, hand touches jade pendant` |
| **Close-up (CU)** — đầy mặt | Đồng cảm tối đa, nội tâm phức tạp | Uất hận hoá ma, mất tri kỷ, vận linh lực cực độ | `close-up, demon marks on forehead, fierce glowing red eyes, hyper-detailed skin` | `close-up 35mm, demon markings pulse red, grits teeth, veins bulge, intense tension` |
| **Extreme Close-up (ECU)** — 1 bộ phận | Khuếch đại kịch tính, chi tiết quyết định | Nhãn thần mở khi ngộ đạo, ngón tay kết ấn | `extreme close-up, glowing golden dragon eye, intricate iris, divine fire` | `ECU, fingers rapidly form taoist mudra seals, glowing gold energy lines, slow motion` |
| **Insert Shot** — đồ vật/chi tiết | Trao thông tin cốt truyện không lời | Kiếm nứt trước khi gãy, ngọc bội phát sáng báo nguy | `insert shot, ancient cracked jade pendant on mossy stone, faint green pulse` | `insert macro, crack forms on glowing ruby in sword hilt, gold dust escapes, bokeh` |

---

## 2. GÓC MÁY (Camera angles)
> Khung dọc nhân đôi hiệu ứng trục đứng: low = uy quyền, high = áp chế.

| Góc | Hiệu ứng tâm lý | Khi nào dùng | MJ fragment | Seedance fragment |
|-----|-----------------|--------------|-------------|-------------------|
| **Eye-level** | Trung tính, đồng cảm, cân bằng | Hội thoại, bộc bạch, bình yên | `eye-level shot, young cultivator gentle smile, soft morning light, bamboo forest` | `eye-level 50mm, catches a falling leaf, soft wind, natural hair/fabric movement` |
| **High angle** (chúc xuống) | Yếu thế, tổn thương, bị áp chế | Quỳ chịu phạt dưới mưa, bị thương nặng | `high-angle looking down, defeated warrior kneeling in rain-soaked courtyard, shattered sword` | `high angle from above, kneeling in pouring rain, ground stained with black ash, melancholic` |
| **Low angle** (ngửa lên) | Uy quyền, lẫm liệt, áp đảo | Ma Vương xuất hiện, đột phá đứng trên không | `low-angle, imposing immortal on floating cloud, glowing staff, epic scale` | `low angle looking up, master against storm clouds, golden lightning, robes billow, powerful` |
| **Bird's eye / Top-down (90°)** | Toàn tri thần thánh, sơ đồ trận pháp, cô lập | Trận ngũ hành kích hoạt, đứng giữa quảng trường bát quái | `top-down overhead, massive Ba-Gua stone altar, lone meditator in center, misty` | `overhead 90° top-down, hovers above circular altar with glowing runes, energy radiates outward` |
| **Worm's eye / Ground level** | Khuếch đại chiều cao + sức mạnh vật lý | Bước chân nứt đất, quái thú khổng lồ giẫm đạp | `ground-level worm's eye, giant qilin hoof on burning cracked earth, lava in cracks` | `ground worm's eye, giant boot crashes near camera, shatters earth, debris flies up, vibration` |
| **Dutch / Canted** (nghiêng) | Bất ổn, hỗn loạn, tẩu hoả nhập ma | Rơi vào ảo cảnh ma đạo, tâm ma xâm chiếm | `dutch angle, cultivator clutching head in agony, dark purple demonic energy swirling` | `dutch angle tracking, stumbles through burning hall, purple shadow energy, high contrast` |
| **Over-the-shoulder (OTS)** | Định vị 2 người, đối thoại/đối kháng | Đàm phán giữa 2 môn phái, tuyên chiến | `over-the-shoulder, white-robed man facing masked female assassin, close tense` | `OTS past male master's shoulder, masked warrior raises glowing dagger, soft foreground defocus` |
| **POV** (góc chủ quan) | Nhập vai 100%, nghẹt thở | Ngự kiếm xuyên hẻm núi, mũi kiếm đâm tới | `first-person POV, flying fast through narrow misty canyon on glowing blue sword, speed lines` | `single continuous POV, camera IS the flyer's eyes, rushing through bamboo, wind distortion` |
| **Two-shot** | Quan hệ tương hỗ: song hành / kỳ phùng địch thủ | Lưng dựa lưng chống ma vật, cùng ngắm trăng | `cinematic two-shot, immortal and cultivator side-by-side on branch of glowing sacred tree` | `two-shot medium, side-by-side watching a golden phoenix rise, wind sways garments` |

---

## 3. CHUYỂN ĐỘNG MÁY (Camera movement)
> Cột "Cao trào" = mức độ phù hợp cảnh cao trào.

| Chuyển động | Tác dụng biểu đạt | Cao trào | MJ fragment | Seedance fragment |
|-------------|-------------------|:--------:|-------------|-------------------|
| **Pan** (lia ngang, trục cố định) | Khám phá không gian, chuyển chú ý không cắt | TB | `wide scenic pan, floating mountain temple complex, cinematic mist` | `cinematic slow pan left to right, revealing row of golden celestial statues, candle flames` |
| **Tilt** (quét dọc lên/xuống) | Lộ chiều cao choáng ngợp, uy thế tăng dần | Cao | `dramatic tilt-up, colossal divine sword in earth, blue electric sparks` | `gradual tilt up, from ground stream up to a massive waterfall from clouds` |
| **Dolly In/Out** (tiến/lùi vật lý) | In: dấn sâu tâm lý; Out: cô độc, lộ bối cảnh | Rất cao | `dramatic dolly-in, angry cultivator, lightning crackling around eyes` | `slow dolly-in to face, eyes open with gold light, background rocks levitate` |
| **Truck / Track** (tịnh tiến ngang) | Đồng hành chạy/đuổi, giữ khoảng cách | Cao | `dynamic truck shot, female warrior running through red maple forest, side view` | `truck left, parallel tracking of warrior running fast, glowing bow, dodging arrows` |
| **Pedestal** (nâng/hạ trục dọc) | Đổi góc không méo phối cảnh; bay lên/đáp đất | TB | `pedestal up, scholar levitating above lotus pond, misty reflections` | `pedestal up, camera rises vertically following monk levitating from platform, water ripples` |
| **Zoom** (đổi tiêu cự, nén nền) | Áp bách đột ngột (in) / giải phóng (out) | Cao | `intense zoom-in, dark sect master's evil smile, glowing red eyes, half-shadowed face` | `fast zoom in on grinning face, optical compression flattens background, sinister` |
| **Crane / Jib** (cần cẩu vòng cung) | Choáng ngợp, uy nghi, chuyển bối cảnh vĩ mô | Rất cao | `epic crane shot, thousands of flying swords forming a circle above a mountain sect` | `gradual 10s crane up, revealing full mountain sect, thousands of blue swords in concentric circles` |
| **Steadicam** (bám mượt tuyệt đối) | Lơ lửng, bay bổng như linh hồn vô hình | TB | `smooth steadicam follow behind celestial princess on glowing golden bridge` | `steadicam follow behind princess gliding across crystalline bridge, cosmic particles` |
| **Handheld** (rung lắc tự nhiên) | Hỗn loạn, căng thẳng, góc nhìn nhân chứng | Rất cao | `chaotic handheld action, warrior clashing swords vs demons, sparks, motion blur` | `aggressive handheld, shaky urgent, follow warrior swinging flaming broadsword into dark monsters` |
| **Tracking** (bám sát nhân vật) | Gắn kết hành động liên tục, đồng hành gian nguy | Cao | `fast tracking shot, dragon chasing young cultivator flying on jade sword` | `fast tracking wide-angle, chase behind cultivator darting on sword, dodging dragon breath` |
| **Arc / Orbit** (xoay vòng quanh) | Trình diễn không gian 3D, thần thánh hoá | **Cực cao** | `cinematic 360 orbit around goddess levitating with 8 glowing spirit mirrors rotating` | `cinematic 360 orbit around levitating goddess, 8 emerald mirrors spin, dynamic reflections` |
| **Push-in / Pull-out** | In: giác ngộ/hoảng hốt; Out: cô độc/mất mát | Cao | `dramatic pull-out, lone warrior amid thousands of fallen banners, desolate battlefield` | `slow pull-out from close-up to extreme wide, reveals isolation in smoking battlefield, red sun` |
| **Whip pan** (lia cực nhanh, nhoè) | Kết nối siêu tốc 2 hành động, đỉnh nhịp | Rất cao | `action shot with fast whip pan blur, catching a spear thrust from offscreen` | `fast whip pan from shock face, heavy motion blur, to assassin lunging with twin blade` |
| **Aerial** (drone tầm cao) | Đại cục giang sơn, quy mô vạn quân | Rất cao | `epic aerial bird's eye of ancient Chinese city, glowing golden rivers at night` | `aerial rising, extremely wide, flies above mountain range, thousands of cultivator lights to sky castle` |

---

## 4. CHUYỂN CẢNH (Transitions)

| Chuyển cảnh | Khi nào dùng | Hiệu ứng nhịp | Seedance/edit fragment |
|-------------|--------------|---------------|------------------------|
| **Cut** (trực tiếp) | Hội thoại, hành động thường | Trung tính, tự nhiên | `seamless cut from medium shot of master drinking tea to close-up of student listening` |
| **Hard cut** (đột ngột tương phản) | Gián đoạn bất ngờ, bạo lực phá vỡ tĩnh lặng | Giật mình, sốc | `hard cut from serene forest to violent close-up of lightning shattering a stone pavilion` |
| **Jump cut** (bỏ vài frame cùng góc) | Mất kiểm soát thời gian, bối rối, thời gian trôi nhanh | Đứt gãy, bất an | `jump cut sequence, meditator jumps forward in time each cut, candles burn down in steps` |
| **Match cut** (yếu tố tương đồng) | Chuyển thời gian dài mượt, liên kết số phận | Mượt, kích thích liên tưởng | `match cut from spinning golden compass to spinning stone temple gates, same circular motion` |
| **Match-on-action** (cắt giữa chuyển động) | Pha võ thuật phức tạp | Liên tục, mượt tối đa | `match-on-action, punch forward in medium shot, cut mid-punch to fist shattering a barrier` |
| **Graphic match** (khớp hình/màu) | Đan điền → mặt trời, thiên nhân hợp nhất | Biểu tượng, thi vị | `graphic match from glowing silver moon to circular stone shield in same position` |
| **J-cut / L-cut** (bắc cầu âm thanh) | J: báo hiểm hoạ sắp đến; L: lưu dư âm cảm xúc | Bắc cầu vô hình | `J-cut, wind roar and lightning play over the peaceful reading scene before cutting to the storm` |
| **Cross dissolve** (chồng mờ) | Thời gian trôi chậm, hồi tưởng, xuất khiếu | Mộng mị, hoài niệm | `cross dissolve, meditating master's face fades out as a blooming white lotus fades in` |
| **Fade In/Out** (mờ về đơn sắc) | Black: kết chương/chết/bất tỉnh. White: thức tỉnh/thăng thiên | Nghỉ chậm, trang trọng | `fade out to white, golden aura explodes filling screen with pure white light` |
| **Wipe** (quét hình) | Kiếm hiệp cổ điển, đổi địa điểm 2 thế lực | Đồ hoạ mạnh, trình diễn | `diagonal wipe, golden brushstroke sweeps bottom-left to top-right, desert to forest` |
| **Whip-pan transition** | 2 địa điểm đuổi bắt/so tài từ xa | Hối hả, phấn khích | `whip-pan transition, camera pans violently right with heavy blur, ends on another flyer tracking` |
| **Smash cut** (ồn↔im đột ngột) | Ác mộng gào thét → bừng tỉnh phòng yên tĩnh | Cú sốc nhịp cực mạnh | `smash cut from loud lightning explosion to ultra-quiet close-up of a water droplet into jade cup` |
| **Morph / Invisible cut** | Cú máy dài giả lập, xuyên tường/cơ thể | Ảo diệu, không gian vô tận | `invisible cut, push into dark back of robe until black, pull back to a snowy temple courtyard` |
| **Iris** (khép/mở mống mắt) | Kiếm hiệp xưa, nhấn chi tiết cuối trước khi đóng | Hoài cổ, tập trung | `iris fade out, circle narrows around glowing emerald elixir, frame turns black` |

---

## 5. NGỮ PHÁP BIỂU ĐẠT cho khung dọc 9:16

- **Quy tắc 180° DỌC:** chuyển trục hành động từ ngang sang **trục sâu**. Đối thoại (shot–reverse–shot): nhân vật A sát ống kính ở **đáy khung** (defocus), nhân vật B ở **đỉnh khung** (nét). Cú reverse đảo vị trí trên trục dọc, không vi phạm hướng mắt.
- **Leo thang căng thẳng:** thu hẹp cỡ cảnh (Wide → Medium → CU → ECU) + bất ổn hoá máy (handheld jitter, dutch angle). Bóp không gian thở quanh mặt = áp lực tâm lý.
- **Nhịp shot theo cảm xúc:** thiền định = shot dài 6–10s + Steadicam/Pedestal mượt. Hỗn chiến/tẩu hoả nhập ma = shot 1–2s + hard cut / jump cut / whip-pan.

---

## 6. CÔNG THỨC CHUỖI SHOT (template tái dùng)

### Công thức A — "Đột phá cảnh giới" (Breakthrough)
1. **ELS · low angle · tilt up** — `establishing, low-angle tilt up, colossal golden beam pierces sky to ancient peak, floating misty mountains, 9:16`
2. **MCU · dutch nhẹ · dolly in** — `medium close-up, slight dutch, slow dolly-in, silver-haired cultivator in lotus pose, white robes flowing upward, gold particles rising, 9:16`
3. **ECU · J-cut · zoom in** — `extreme close-up, fast zoom-in, crimson sigil on forehead cracks releasing energy rays, shaking camera, glowing particles, 9:16`
4. **FS · worm's eye · orbit** — `full shot, worm's eye, fast 180 orbit, cultivator levitates, massive golden shockwave shatters rocks, detailed hair/fabric, 9:16`

### Công thức B — "Vạn kiếm quy tông" (Thousand Swords)
1. **Insert · ground level · push** — `insert, ground level looking up, legendary silver sword in mossy stone vibrates, green electricity along blade, 9:16`
2. **FS · eye-level · pan nghiêng** — `full shot, eye-level, master forms mudra seals, sword duplicates into thousands floating behind him, symmetry, 9:16`
3. **POV · fast tracking** — `first-person POV tracking, diving from sky amid thousands of swords raining toward dark demon army, high velocity blur, 9:16`
4. **Smash cut → CU · tĩnh** — `smash cut to close-up, static, a droplet of dark blood slides off the blade tip onto wet stone, ripples, quiet aftermath, 9:16`

---

## 7. ĐỘ KHẢ THI TRÊN AI VIDEO (cảnh báo lỗi — DIRECTOR đọc kỹ)

| Kỹ thuật | Khả thi | Lỗi thường gặp | Mẹo vượt lỗi |
|----------|:-------:|----------------|--------------|
| **Dolly In / Push-in** | Cực cao ✅ | hầu như không lỗi | nêu tiêu cự rõ: `medium close-up 85mm, slow push-in, shallow DOF` |
| **Tà áo bay (robes)** | Cao | vải tan vào cơ thể / thành nước | `flowing silk robes blowing gently, realistic fabric physics` (lực nhẹ + chất liệu rõ) |
| **Whip pan** | TB | vệt xám vô nghĩa, không tái tạo điểm dừng | chia nhỏ, chỉ rõ điểm hạ: `cinematic motion blur transition to a close-up of a sharp blade` |
| **Orbit / Arc** | Thấp–TB ⚠️ | mặt biến dạng (morph), mọc tay chân, đổi phục trang | KHÔNG xoay 360 từ text thô. Dùng **start image + end image** rồi ra lệnh **180° arc** để khoá nhất quán |
| **Kết ấn tay (mudra)** | Cực thấp ❌ | ngón tay dính/mọc thêm, nhoè | đừng tả từng ngón; che tay bằng sáng: `hand covered in glowing runes, volumetric gold particles masking the fingers` |

---

## 8. CÔNG THỨC PROMPT VÀNG (Donghua 9:16)
```
[Cinematography & Framing] + [Subject + Material cues] + [Action + Force verbs]
+ [Context + Volumetric Atmosphere] + [Style anchors] --ar 9:16
```
**Gold modifiers:**
- Render: `3D donghua style, Unreal Engine 5 render, octane render, intricate ancient Chinese fantasy aesthetic, xianxia`
- Chất liệu (chống méo khi động): `glowing jadeite armor, flowing silk satin robes, hair strands with independent physics`
- Động từ chỉ lực: `shatter, surge, spiral, pierce, thrust, ripple`
- Ánh sáng/không khí: `volumetric golden lighting, mystical mist with glowing dust particles, yin-yang backlighting, chi energy swirls`

**Ví dụ hoàn chỉnh (Seedance/Veo):**
`Low angle medium shot 35mm, slow push-in. A 3D donghua swordmaster in white silk robes with silver embroidery, swirling mystical leaves. He thrusts his glowing emerald sword forward, a sharp ripple of green jade energy rings expanding through misty air. Epic xianxia, volumetric god rays, hyper-detailed hair physics, native vertical 9:16.`

---

## 9. BẢNG TRA NGƯỢC THEO Ý ĐỒ ĐẠO DIỄN (Director's Blueprint)

| Ý đồ | Cỡ cảnh | Góc máy | Chuyển động | Chuyển cảnh |
|------|---------|---------|-------------|-------------|
| Thiết lập tiên giới hoành tráng | ELS | Bird's eye / High | Crane / Aerial | Fade to White / Cross dissolve |
| Uy phong áp đảo Ma Vương / Boss | FS / MLS | Worm's eye sát đất | Dolly In nhanh | Smash cut (tĩnh → nổ) |
| Đau khổ khi tri kỷ hy sinh | CU | Dutch angle | Handheld rung nhẹ | J-cut (khóc/mưa vang trước) |
| Đấu trí căng thẳng 2 cường giả | MCU / Two-shot | Deep OTS / Eye-level | Tĩnh / Dolly cực chậm | Clean cut theo câu thoại |
| Ngự kiếm vượt hẻm núi | Wide + POV | POV / Low | Fast tracking | Whip-pan / Morph cut |
| Khoe thần binh pháp bảo | Insert / ECU | Eye-level / ngửa nhẹ | Orbit / Arc | Graphic match (hình tròn) |
| Ngộ đạo bừng tỉnh thần thức | ECU vào mắt | Eye-level | Push-in cực nhanh | Smash cut → tiên giới |
| Ma giới tấn công tàn phá tông môn | FS → Wide | Dutch + High | Handheld dữ dội | Hard cut liên tục |
| Giao chiến trên ngọn tre | FS (trọn động tác) | Low (thấy trời) | Whip pan | Match-on-action |
| Ẩn cư vào nhân gian | ELS | High nhìn xuống | Pull-out / Dolly Out | Fade to Black |
