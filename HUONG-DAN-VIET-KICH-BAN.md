# Hướng dẫn viết kịch bản bằng AI ngoài (ChatGPT, Gemini, Claude web…)

Copy toàn bộ khối dưới, thay dòng `<<< DÁN NỘI DUNG … >>>` bằng ý tưởng / kịch bản của bạn, gửi cho AI.
AI trả về JSON → dán vào Studio (trang **Tạo video**) → **Kiểm tra** → **Tạo video**.
File này tự sinh lại mỗi lần mở Studio, nên luôn khớp thư viện hình hiện tại.

## Series: Sức Khỏe & Cân Nặng (Hồng Châu) (`hong-chau`)

````text
Bạn là biên kịch + đạo diễn hình cho series video dọc (Facebook Reels / YouTube Shorts) "Sức Khỏe & Cân Nặng (Hồng Châu)".
Video là hoạt hình thẻ canvas nền xanh nhạt: giọng đọc + phụ đề to + hình minh họa bật lên theo lời. Không lộ mặt người thật.
Nhiệm vụ: từ NỘI DUNG ở cuối, viết MỘT object JSON duy nhất gồm lời đọc, hình từng cảnh và thông tin đăng. CHỈ trả JSON, không giải thích, không ``` .

## 1. Lời đọc (beats) — viết như một content creator triệu view
Hãy viết như đang ngồi giải thích cho chị hàng xóm hoặc mẹ mình nghe, KHÔNG như bài giảng hay bài báo khoa học.
Người xem lướt Reels không muốn nghe thuật ngữ hay nghiên cứu dài dòng: họ muốn hiểu ngay, thấy đúng chuyện của mình và biết làm gì.

### 1.1 Dễ hiểu với người bình thường
- Mỗi câu chỉ chứa 1 ý. Dùng từ ngữ hằng ngày, câu ≤ 15–18 chữ.
- Tránh thuật ngữ y khoa (chuyển hóa, nội tiết, insulin, calo thâm hụt, chỉ số…).
  Chỉ khi thật cần thì nói tên một lần và giải thích ngay bằng hình ảnh đời thường.
  Ví dụ: "Cơ thể có một chiếc kho dự trữ năng lượng, chính là mỡ."
- Mọi khái niệm phải đi kèm 1 so sánh hoặc ví dụ đời thường, cụ thể, nhìn thấy được:
  bát cơm, ly trà sữa, thìa dầu ăn, bậc cầu thang, cái xô nước, tài khoản ngân hàng, điện thoại sạc pin, chiếc xe máy.
  Không viết: "Lượng calo nạp vào vượt quá mức tiêu hao."
  Viết: "Giống như tài khoản ngân hàng, gửi vào nhiều hơn rút ra thì tiền cứ dồn lại. Cơ thể cũng vậy."
- Dùng con số dễ hình dung thay cho đơn vị khó hiểu: "bằng 2 bát cơm", "đi bộ chừng nửa tiếng", thay vì "500 kcal".

### 1.2 Nói gì cũng phải có lý do
- Nêu ra điều gì thì phải nói luôn VÌ SAO, bằng 1 câu dễ hiểu, theo chuỗi: chuyện gì xảy ra → vì sao → nên thế nào.
  Ví dụ: "Bạn nhịn ăn tối. Vì đói quá, cơ thể tưởng đang thiếu ăn. Nên bữa sau nó giữ mỡ lại nhiều hơn."
- Mỗi lời khuyên ở phần việc cần làm cũng kèm lý do ngắn.
  Ví dụ: "Việc đầu tiên là ăn rau trước." + "Vì rau làm bụng no nhanh, nên tự nhiên bạn ăn ít cơm hơn."

### 1.3 Mạch lời liền, có từ nối
- Câu sau phải nối với câu trước như đang kể chuyện, KHÔNG liệt kê rời rạc. Gần như mỗi beat (trừ hook) mở bằng hoặc chứa một từ nối:
  "Thật ra", "Nhưng", "Vì", "Bởi vì", "Nên", "Thế nên", "Vậy là", "Chưa hết", "Không chỉ vậy", "Ví dụ", "Giống như",
  "Hãy tưởng tượng", "Nói cách khác", "Tức là", "Lúc đó", "Kết quả là", "Đó là lý do", "Chính vì vậy", "Vậy bạn nên làm gì?", "Tóm lại".
- Chuyển đoạn bằng câu hỏi gợi tò mò để giữ người xem: "Vậy chuyện gì xảy ra bên trong?", "Nhưng đây mới là điều đáng lo."

### 1.4 Dẫn chứng: ngắn, đời thường
- Ưu tiên dẫn chứng là tình huống quen thuộc: "Chắc bạn từng thấy: ăn ít mà cân vẫn lên…".
- Nghiên cứu: tối đa 1 lần, gói trong 1 câu đơn giản, KHÔNG cần tên giáo sư hay năm.
  Ví dụ: "Các nhà khoa học từng theo dõi những người giảm cân thật nhanh, và phần lớn đã tăng lại sau vài năm."
  Tên, năm, nơi nghiên cứu chỉ ghi ở "note" (dòng nguồn chữ nhỏ), không đọc lên.

### 1.5 Khung video
hook (≤ 12 chữ, ≤ 2 giây, câu hỏi chạm đúng chuyện của người xem hoặc 1 con số bất ngờ; KHÔNG mở bằng "Bạn đang…" vì giọng nuốt chữ, nên dùng "Có phải bạn…"; KHÔNG mở bằng "Vì sao"; không chào hỏi)
→ tình huống quen + ngộ nhận: "Bạn nghĩ… Nhưng thật ra…"
→ VÌ SAO: giải thích bằng 1 so sánh đời thường, có hình minh họa
→ hệ quả: nếu cứ như vậy thì sao (nói nhẹ nhàng, không dọa)
→ 2–4 việc làm được ngay hôm nay, mỗi việc kèm lý do ngắn (beat "t1", "t1b", "t2", "t2b"…)
→ câu tóm lại 1 dòng dễ nhớ → 1 câu hỏi tương tác cuối (beat "ask").
Một video chỉ có MỘT ý chính, thừa ý thì bỏ.

### 1.6 Kỹ thuật
- Giọng đọc: xưng "mình", gọi người xem là "bạn"; người chia sẻ kiến thức, KHÔNG xưng bác sĩ. Mỗi beat là TRỌN 1 câu (không tách 1 câu ra 2 beat).
- Tổng 40–60 giây (khoảng 200–300 chữ, 15–22 beat; giọng đọc ~6 chữ/giây).
- "text" = chữ cho giọng đọc: VIẾT SỐ BẰNG CHỮ ("hai bát cơm"), viết tắt theo cách đọc ("bi em ai"), tên nước ngoài phiên âm.
  "sub" = chữ hiện trên phụ đề nếu khác text (chữ số, BMI). Không khác thì bỏ "sub".
- Giọng đọc hay NUỐT CHỮ ĐẦU CÂU nếu câu mở bằng 1 chữ ngắn đứng riêng: KHÔNG viết "Hai, ngủ thiếu giấc…".
  Viết "Thói quen thứ hai là ngủ thiếu giấc." / "Việc thứ hai, bạn hãy…". Mỗi ý trong danh sách nên có 2 beat: 1 câu nêu ý + 1 câu ví dụ/lý do.
- "pause" (giây, tùy chọn) = nghỉ sau câu: 0.1–0.4.
- "id" = tên ngắn không dấu, chữ thường: hook, hook2, myth, why, vidu, t1, t2, t3, recap, ask…
- "no_break": cụm từ không được ngắt dòng phụ đề.

### 1.7 Tự kiểm tra trước khi trả về
Đọc lại toàn bộ lời đọc như một người không biết gì về dinh dưỡng:
- Câu nào có từ khó hiểu? Thay bằng từ đời thường.
- Câu nào nêu điều gì mà chưa nói vì sao? Thêm lý do.
- Khái niệm nào chưa có ví dụ? Thêm ví dụ.
- Hai câu liền nhau có bị rời rạc không? Thêm từ nối.

## 2. Luật nội dung (BẮT BUỘC — luật quảng cáo TPCN)
- KHÔNG: "giảm X kg trong Y ngày", "đốt mỡ cấp tốc", "thần tốc", "không cần ăn kiêng", "chữa khỏi / đặc trị", "cam kết 100%".
- KHÔNG nói sản phẩm chữa/trị/ngừa bệnh; không nêu tên sản phẩm, nhãn hàng. Không xưng bác sĩ.
- Không chê ngoại hình, không quy béo phì là do lười. Linh vật luôn vẻ mặt dễ chịu.
- Mọi con số, nghiên cứu phải có thật và ghi nguồn ở "note". Không chắc thì nói "khoảng" hoặc bỏ. Không bịa nghiên cứu.
- Tập về bệnh / chỉ số máu: thêm câu khuyên gặp bác sĩ.

## 3. Hình (scenes)
Mỗi cảnh bắt đầu ở 1 beat ("at": "<id beat>"), camera tự lia sang cảnh mới. Cảnh đầu PHẢI bắt đầu ở beat đầu; khung hình đầu tiên của cảnh đầu là ẢNH BÌA (mọi phần tử cảnh đầu hiện sẵn) → cảnh đầu phải có linh vật ("pose" hoặc "body") + 1–2 chip gây tò mò.
ẢNH BÌA PHẢI ĐA DẠNG, không tập nào giống tập nào:
- Ưu tiên "pose" đúng hành động của chủ đề (dân văn phòng → desk, ăn uống → eat, mẹ sau sinh → baby, vận động → run/walk/pickleball, ngủ → sleep…). Chỉ dùng "body" đứng thẳng khi chủ đề là chính cơ thể (vòng eo, cân nặng, nhìn xuyên).
- Đổi bố cục so với các tập gần đây: nhân vật trái / phải / giữa to (cận cảnh sc 1.3–1.5) / nhỏ cạnh 1 hình lớn; hình chính có thể là đồ vật (đĩa ăn, cân, đồng hồ, lịch, tủ lạnh…) to giữa khung.
- Đổi màu và vị trí chip (trên, dưới, cạnh nhân vật), đổi biểu cảm (surprised, worried, tired, think, happy).
- Chừa góc dưới phải (x > 600, y > 700) cho nhãn "TẬP N" của ảnh bìa: không đặt chip chữ ở đó.
Ảnh bìa các tập gần đây (KHÔNG lặp lại tổ hợp hình + bố cục này):
- Tập 20: blocks + pose:walk, nhân vật phải
- Tập 19: pose:shop + tile, nhân vật phải
- Tập 18: food:milk + pose:baby, nhân vật giữa
- Tập 17: plate + pose:shop, nhân vật trái
- Tập 16: pose:phone + pose:yoga, nhân vật trái
- Tập 15: clock + food:salad + pose:eat, nhân vật phải
Đổi cảnh hoặc thêm phần tử mới mỗi 3–5 giây. Mỗi cảnh 1–5 phần tử.

Ô vẽ mỗi cảnh: rộng 1000, cao 922, tâm (500, 461). Vùng an toàn y 100–880.
- "title": dòng chữ đầu cảnh (y 60), [cụm] = tô nền màu nhấn; "titleColor": màu nền đó (mặc định accent).
- "bottom": chip chốt ý ở đáy (y 860): chuỗi, hoặc {"text", "at", "color", "fx"}.
- "layout": xếp các phần tử KHÔNG ghi x/y lần lượt vào ô:
- one: 1 hình lớn giữa ô
- two: 2 hình trái | phải (so sánh)
- three: 3 hình ngang (3 ý, 3 nguy cơ)
- hero-left: hình chính bên trái + tối đa 4 chip/ô xếp dọc bên phải
- hero-right: hình chính bên phải + tối đa 4 chip/ô xếp dọc bên trái
- grid: 4 hình lưới 2x2
- top-bottom: 2 hình trên | dưới
- stack: tối đa 4 chip/ô xếp dọc giữa
- Hoặc mỗi phần tử ghi "pos": top, center, left, right, top-left, top-right, bottom-left, bottom-right, bottom — hoặc ghi thẳng "x", "y" (toạ độ trong ô 1000x922).

Mốc thời gian ("at" của phần tử, các tham số "…At", "anim", "set", "fx"):
- "+0.4" = đầu cảnh + 0,4 giây · "t1" = đầu beat t1 · "t1+0.5" · "t1.end-0.2" = cuối beat t1 − 0,2
- "cue:chữ|t1+1.2" = lúc phụ đề HIỆN chữ "chữ" (tìm từ beat t1, phân biệt hoa/thường, chữ phải có trong sub/text); không thấy thì dùng t1+1.2.
  Dùng cue để hình bật ĐÚNG lúc giọng nói tới từ khóa — đây là chỗ tạo cảm giác chuyên nghiệp.

Thuộc tính chung của mọi phần tử:
- "t": loại phần tử (bảng dưới) · "at": lúc hiện (mặc định đầu cảnh) · "until": lúc ẩn
- "sc": tỉ lệ (0.6–1.5) · "fx": [[mốc, "bounce"|"shake"|"zoom"], …] nhấn khi giọng nói tới · "bob": true = lơ lửng nhẹ
- "anim": {"tham số~": [mốc đầu, mốc cuối, giá trị đầu, giá trị cuối]} — chạy số (chỉ tham số có dấu ~)
- "set": {"tham số": [[mốc, giá trị], …]} — đổi giá trị theo mốc, vd đổi biểu cảm: "set": {"mood": [["hook2+0.3", "surprised"]]}
- "sfx": "pop" | "ting" | … | false. Mặc định phần tử hiện sau đầu cảnh tự kêu "pop". Tiếng có: pop, ting, whoosh, boom, keng, drum, twang, whistle
- Màu: accent, blue, red, green, teal, purple, cyan, amber, orange, pink, yellow, ink, gray, white (red = nguy hiểm, green = nên làm, blue/accent = thông tin) hoặc mã #hex.

THƯ VIỆN PHẦN TỬ (chỉ dùng các loại này; * = bắt buộc; ~ = dùng được trong anim):

[Nhân vật]
- body: Linh vật (người đứng) — cô gái nơ hồng của series, dùng ở hook và cảnh kết luận; không vẽ chế giễu. Tham số: fat=0…1~, mood=happy|think|sad|surprised|worried, xray=0…1~, gender=f|m, tapeAt=mốc, waist, kg, bellyAt=mốc, shirt=color
- pose: Linh vật làm hành động — cô gái nơ hồng đang làm việc gì đó, có chuyển động: desk = ngồi máy tính văn phòng, run = chạy bộ, walk = đi bộ, pickleball = đánh pickleball, eat = ngồi bàn ăn gắp đồ ăn, pregnant = mang thai, baby = bế con (mẹ sau sinh), sleep = ngủ trên giường, yoga = tập yoga, cook = nấu ăn, water = uống nước, lift = nâng tạ, bike = đạp xe, rope = nhảy dây, phone = lướt điện thoại (thả tim), shop = đi chợ xách giỏ rau củ, stretch = vươn vai giãn người. Tham số: act*=desk|run|walk|pickleball|eat|pregnant|baby|sleep|yoga|cook|water|lift|bike|rope|phone|shop|stretch, mood=happy|think|surprised|worried|tired|sad|calm|sleep, gender=f|m, shirt=color, label, color=color

[Đo lường]
- scale: Cân điện tử — cân, số chạy từ kgFrom → kg. Tham số: kg*, kgFrom, countAt=mốc, dur, unit, color=color, hl=bool
- bmigauge: Đồng hồ BMI — 4 vùng WHO, kim chỉ bmi; asia = vạch 23 châu Á. Tham số: bmi*=14…40, bmiFrom, needleAt=mốc, asia=bool, showValue=bool
- wchart: Biểu đồ cân nặng — đường cân nặng theo thời gian, vẽ dần theo p. Tham số: mode=yoyo|steady|crash|gain, p=0…1~, ghost=yoyo|steady|crash|gain, color=color, xLabel, yLabel
- steps: Điện thoại đếm bước — số bước chạy lên, vòng mục tiêu. Tham số: steps*, stepsFrom, goal, countAt=mốc
- checkup: Phiếu xét nghiệm — danh sách chỉ số ok/warn/bad hiện dần theo p. Tham số: title, items=list, p=0…1~
- curve: Biểu đồ so sánh đường — 1–3 đường vẽ dần theo p: đường huyết tăng vọt vs tăng nhẹ, hai nhóm giảm cân song song…. Tham số: lines=list, p=0…1~, xLabel, yLabel

[Bên trong cơ thể]
- belly: Lát cắt bụng — mỡ dưới da (sub) + mỡ nội tạng (visceral). Tham số: sub=0…1~, visceral=0…1~, subAt=mốc, visAt=mốc
- fatcell: Tế bào mỡ — cụm tế bào mỡ phình/xẹp theo grow. Tham số: grow=0…1~, label
- comp: Thành phần cơ thể — dáng người tô nước / cơ / mỡ / xương (%). Tham số: water, muscle, fat, bone, fill=0…1~, labels=bool
- brain: Não (đói/no) — não với kim đói ↔ no. Tham số: hunger=0…1~, labels=bool
- organs: Nội tạng — tim, gan, tụy; tô sáng hl, gan nhiễm mỡ. Tham số: hl=list, fattyLiver=0…1~, labels=bool
- muscle: Cánh tay cơ bắp — nâng tạ, độ khỏe. Tham số: lift=0…1~, strength=0…1~, label
- gallbladder: Túi mật — sỏi mật xuất hiện (giảm cân cấp tốc). Tham số: stones=0…1~, stonesAt=mốc, label
- glyco: Glycogen giữ nước — hạt glycogen, release 0→1 = nước rời đi. Tham số: release=0…1~, labels=bool

[Ăn uống]
- drink: Ly trà sữa — ly đồ uống + viên đường bật ra. Tham số: sugar~, sugarAt=mốc, label, color=color
- plate: Đĩa ăn cân bằng — 1/2 rau, 1/4 đạm, 1/4 tinh bột. Tham số: fill=0…1~, labels=bool
- oil: Thìa dầu ăn — rót dầu (calo ẩn). Tham số: pour=0…1~, label
- diary: Nhật ký ăn uống — các dòng ghi chép hiện dần theo p. Tham số: title, rows=list, p=0…1~
- seesaw: Cân đòn NẠP vs ĐỐT — tilt -1…1 (dương = nạp nhiều hơn). Tham số: tilt=-1…1~, left, right
- food: Món ăn / đồ uống — 1 món lẻ (20 loại): sữa chua, trứng, bia, nước lọc, rượu vang, đồ chiên, bát cơm, miếng thịt, bánh ngọt, cá, sữa (hộp), gà (đùi), salad, củ cải, cà rốt, súp lơ xanh, táo, chuối, bánh mì, tô mì/phở; off = gạch chéo. Tham số: kind*=yogurt|egg|beer|water|wine|fried|rice|meat|cake|fish|milk|chicken|salad|radish|carrot|broccoli|apple|banana|bread|noodle, label, color=color, off=bool
- hand: Bàn tay — palm = lòng bàn tay đỡ miếng đạm (khẩu phần đạm); pinch = 2 ngón véo lớp mỡ dưới da. Tham số: kind=palm|pinch, label, food=bool, color=color

[Thói quen]
- sleep: Đồng hồ giấc ngủ — số giờ ngủ tô dần, vạch đủ giấc. Tham số: hours*, hoursFrom, good, fillAt=mốc
- icon: Biểu tượng tròn — icon màu + nhãn; off = gạch chéo. Tham số: kind*=sleep|stress|sit|snack|walk|heart|liver|sugar|water|tape, label, color=color, off=bool
- clock: Đồng hồ treo tường — giờ trong ngày (19 = 7 giờ tối); tối thì mặt tối + trăng; spinAt+hourFrom = kim quay tới giờ. Tham số: hour=0…24~, hourFrom, spinAt=mốc, night=bool, label, color=color
- fridge: Tủ lạnh — cửa mở theo open, đèn hắt ra (ăn vặt đêm khuya). Tham số: open=0…1~, label, color=color
- calendar: Lịch tháng có tiệc — tờ lịch tháng, các ngày marks hiện ly rượu dần theo p (lịch tiệc dày đặc). Tham số: month, marks=list, p=0…1~, color=color

[Chữ & nhãn]
- txt: Dòng chữ — chữ thường; [cụm] = tô nền màu nhấn, {cụm} = gạch đỏ (chỉ dùng cho ý SAI). Tham số: text*, size, w, hl=color, color=color
- chip: Nhãn (chip) — nhãn chữ in hoa ngắn ≤ 28 ký tự; dark = nền màu chữ trắng. Tham số: text*, size, dark=bool, color=color
- big: Chữ/số khổng lồ — 1 con số hoặc 1 từ rất to (LEPTIN, 80%, 23). Tham số: text*, size, color=color
- tile: Ô số — ô vuông màu: số thứ tự / chữ ngắn + dòng phụ; size ≥ 190. Tham số: label*, sub, color=color, size, font
- list: Checklist — thẻ có ô vuông; done = mốc tích từng dòng. Tham số: items*=list, done=list, w, size
- bar: Thanh tiến độ — thanh ngang; grow [mốc đầu, mốc cuối] chạy from→to; label có {p} = %. Tham số: to=0…1, from, grow=list, label, caption, color=color, w, h, solid=bool
- blocks: Cột khối màu — các khối chữ xếp dọc: [chữ, màu, cao]. Tham số: items*=list, w, font
- split: Thanh chia phần — thanh ngang chia tỉ lệ có nhãn. Tham số: w*, h, parts*=list

[Đánh dấu & hiệu ứng]
- wire: Dây nối — đường cong nối 2 điểm; from/to = [x,y] | "#chỉ-số phần tử" | tên vị trí. Tham số: from*=point, to*=point, dashed=bool, color=color, bend
- arrow: Mũi tên — mũi tên chỉ sang phải; rot xoay (độ). Tham số: rot, color=color, scale
- cross: Dấu X — đánh dấu SAI / không nên. Tham số: color=color, scale
- tick: Dấu tích — đánh dấu ĐÚNG / nên làm. Tham số: color=color, scale
- inflame: Chấm lan (viêm) — chấm màu lan ra quanh một điểm: chất gây viêm, đường trong máu… đặt cùng x,y với hình nguồn. Tham số: r, n, color=color
- sparkle: Lấp lánh — ngôi sao lấp lánh quanh hình: tốt lên, khỏe, đúng. Tham số: r, color=color
- ring: Vòng khoanh — vòng tròn vẽ dần khoanh vùng cần chú ý + nhãn. Tham số: d, color=color, label

## 4. Phụ đề, âm thanh, nguồn
- "header": {"line1", "line2", "idle"} = tiêu đề cố định trên cùng (≤ 8 chữ, 2 dòng, mỗi dòng ≤ 20 ký tự); "idle" = chữ trên ảnh bìa.
- "capHl": [[cụm từ trong phụ đề, màu], …] tô màu 1–2 từ khóa mỗi câu (red = nguy cơ, green = việc nên làm, blue = thuật ngữ). Cụm phải đúng như trong sub/text (gồm cả dấu câu dính liền nếu có, vd "viêm,").
- "sfx": [[mốc, tên tiếng, âm lượng], …] tiếng thêm: "ting" ở t1/t2/t3, "whoosh" ở hook2, "boom" nhỏ (0.2) ở ý gây sốc.
- "note": {"text": "Nguồn: …. Thông tin tham khảo, không thay thế bác sĩ.", "at": "<beat bằng chứng>"}.

## 5. Thông tin đăng (meta)
"meta": {
 "title": "Tiêu Đề Viết Hoa Chữ Đầu | Sức Khỏe & Cân Nặng #ChuDe #GiamCanKhoaHoc #YTShorts" (≤ 100 ký tự),
 "description": hook + đoạn tóm nội dung (có tên nghiên cứu) + "✅" danh sách việc nên làm + "💬" câu hỏi + dòng cuối:
   "📚 Series "Sức Khỏe & Cân Nặng" cùng Hồng Châu
ℹ️ Thông tin tham khảo, không thay thế tư vấn của bác sĩ." + "Nguồn: …" + 5–6 hashtag không dấu,
 "hashtags": "#chude #… #quanlycannang #giamcankhoahoc #shorts",
 "tags": 8–12 cụm từ khóa CÓ DẤU như người xem gõ tìm, từ chung tới cụ thể (vd "giảm cân khoa học", "mỡ nội tạng", "leptin là gì"), không #,
 "fb_description": DƯỚI 400 ký tự: 1 câu hook, 1 đoạn cô đọng, 1 câu hỏi 💬, dòng "📚 Series Sức Khỏe & Cân Nặng cùng Hồng Châu", dòng cuối ĐÚNG 3 hashtag viết liền KHÔNG DẤU (vd #giamcankhoahoc #vongeo #suckhoe),
 "pinned_comment": 1 câu hỏi mở + "Bình luận cho Châu biết nhé"

 QUY TẮC CAPTION (Facebook Reels, series Hồng Châu):
 - 2–4 dòng đầu thật gọn (người xem đọc trước khi bấm "xem thêm"); caption < 400 ký tự.
 - Chỉ 3 hashtag, viết liền, không dấu. Không hashtag có dấu.
 - Không viết hoa cả câu/cụm kêu gọi (không "VỪA hay KHÔNG VỪA").
 - KHÔNG kêu gọi comment lấy quà/tài liệu ("Comment EO / 30 / BMI để nhận…", "Nhắn chữ MẸ…") vì Facebook coi là câu xin tương tác. Thay bằng câu hỏi mở ("Bạn đo vòng eo bao nhiêu?"). Câu "lưu lại / gửi cho bạn" tự nhiên thì được.
 - Video xuất đúng 1080x1920 full hình, không viền đen.
}

## 6. Định dạng trả về
{"title": "...", "ep": số tập, "header": {...}, "note": {...}, "capHl": [...], "no_break": [...], "beats": [...], "sfx": [...], "scenes": [...], "meta": {...}}

VÍ DỤ ĐẦY ĐỦ (tập 5, đã dựng thành video thật). Học cách đặt mốc cue, nhịp cảnh, cỡ chữ. KHÔNG chép nội dung. Lưu ý: lời đọc của ví dụ này còn nặng nghiên cứu (tên người, năm), tập mới phải viết đời thường hơn theo mục 1:
{"title":"Thừa Cân Có Thực Sự Chỉ Là Vấn Đề Ngoại Hình?","ep":5,"header":{"line1":"Thừa cân chỉ là","line2":"chuyện ngoại hình?","idle":"Mỡ đang nói chuyện với não?"},"note":{"text":"Nguồn: Zhang, Friedman et al., Nature 1994; WHO – Obesity and overweight. Thông tin tham khảo, không thay thế bác sĩ.","at":"study"},"capHl":[["chật?","red"],["viêm","red"],["âm ỉ.","red"],["tiểu đường,","red"],["huyết áp","red"],["tim mạch","red"],["nhiễm mỡ","red"],["mỡ nội tạng,","red"],["não","blue"],["leptin","blue"],["leptin,","blue"],["leptin.","blue"],["vòng eo,","green"],["kiểm tra","green"],["ngủ đủ","green"],["vận động","green"],["chủ động","green"],["bình luận","green"]],"beats":[{"id":"hook","text":"Có phải bạn nghĩ mỡ thừa chỉ làm quần áo chật?","pause":0.2},{"id":"hook2","text":"Thật ra, mỡ đang âm thầm nói chuyện với não bạn.","pause":0.4},{"id":"q","text":"Vì sao lại như vậy?","pause":0.1},{"id":"study","text":"Năm một nghìn chín trăm chín mươi tư, nhà khoa học Giép phri Phrít man ở Mỹ đã tìm ra câu trả lời.","sub":"Năm 1994, nhà khoa học Jeffrey Friedman ở Mỹ đã tìm ra câu trả lời."},{"id":"leptin","text":"Ông phát hiện chính tế bào mỡ tiết ra một hoóc môn, tên là lép tin.","sub":"Ông phát hiện chính tế bào mỡ tiết ra một hormone, tên là leptin.","pause":0.2},{"id":"signal","text":"Lép tin báo cho não biết cơ thể đã đủ mỡ, nên hãy ăn ít lại.","sub":"Leptin báo cho não biết cơ thể đã đủ mỡ, nên hãy ăn ít lại.","pause":0.3},{"id":"organ","text":"Từ đó, mô mỡ được xem như một cơ quan nội tiết thực thụ.","pause":0.4},{"id":"more","text":"Chưa hết, khi mỡ dư thừa, nhất là mỡ nội tạng, nó tiết thêm chất gây viêm âm ỉ.","pause":0.3},{"id":"risk","text":"Kết quả là nguy cơ tiểu đường, tăng huyết áp và tim mạch đều tăng lên."},{"id":"liver","text":"Gan cũng dễ bị nhiễm mỡ hơn.","pause":0.4},{"id":"balance","text":"Nhưng không phải ai thừa cân cũng mắc bệnh. Biết sớm thì mình chủ động được.","pause":0.4},{"id":"todo","text":"Vậy bạn nên làm gì?","pause":0.1},{"id":"t1","text":"Một, theo dõi vòng eo, không chỉ cân nặng."},{"id":"t2","text":"Hai, kiểm tra đường huyết và mỡ máu định kỳ."},{"id":"t3","text":"Ba, ngủ đủ và vận động mỗi ngày.","pause":0.4},{"id":"recap","text":"Tóm lại, mỡ thừa không chỉ là chuyện ngoại hình.","pause":0.3},{"id":"ask","text":"Lần gần nhất bạn xét nghiệm máu là khi nào? Bình luận cho mình biết nhé!"}],"sfx":[["hook2","whoosh",0.3],["leptin+0.6","ting",0.3],["more+1","boom",0.22],["t1","ting",0.3],["t2","ting",0.3],["t3","ting",0.3]],"scenes":[{"at":"hook","items":[{"t":"body","x":280,"y":480,"sc":1.1,"fat":0.6,"bob":true,"bellyAt":"hook2+0.4","mood":"think","set":{"mood":[["hook2+0.3","surprised"]]},"fx":[["hook+0.1","bounce"],["hook2+0.3","shake"]]},{"t":"chip","at":"cue:quần áo|hook+1","x":720,"y":160,"text":"CHỈ LÀ QUẦN ÁO CHẬT?","size":44,"dark":true,"color":"ink","thumb":false},{"t":"brain","at":"cue:não|hook2+1","x":740,"y":400,"sc":0.75,"hunger":0.5,"labels":false,"fx":[["cue:não|hook2+1","zoom"]]},{"t":"wire","at":"cue:nói chuyện|hook2+0.8","from":[360,520],"to":[640,430],"dashed":true,"color":"blue"},{"t":"chip","at":"cue:não|hook2+1.2","x":720,"y":590,"text":"MỠ ĐANG \"NÓI CHUYỆN\"","size":44,"dark":true,"color":"blue"}]},{"at":"q","title":"[Vì sao] lại như vậy?","items":[{"t":"txt","at":"study","x":500,"y":170,"w":960,"size":54,"text":"1994 · [Jeffrey Friedman]"},{"t":"chip","at":"study+0.8","x":500,"y":260,"text":"NGHIÊN CỨU: ĐẠI HỌC ROCKEFELLER, MỸ","size":30,"dark":true,"color":"blue","sfx":false},{"t":"fatcell","at":"+0.3","x":500,"y":600,"sc":1.2,"grow":0.5,"label":"TẾ BÀO MỠ","fx":[["cue:tìm ra|study+2","bounce"]]}]},{"at":"leptin","items":[{"t":"big","at":"cue:tên là|leptin+1.8","x":500,"y":110,"text":"LEPTIN","size":150,"color":"blue","sfx":false,"fx":[["cue:tên là|leptin+1.8","zoom"]]},{"t":"fatcell","at":"+0.1","x":230,"y":560,"sc":0.85,"grow":0.5,"sfx":"pop"},{"t":"wire","at":"signal","from":[360,560],"to":[620,540],"dashed":true,"color":"blue"},{"t":"brain","at":"signal","x":770,"y":540,"sc":0.8,"labels":true,"anim":{"hunger":["signal+0.8","signal+2.6",0.9,0.2]},"sfx":"pop"},{"t":"chip","at":"cue:ăn ít|signal+2.4","x":500,"y":860,"text":"→ ĐỦ RỒI, ĂN ÍT LẠI","size":50,"dark":true,"color":"blue"}]},{"at":"organ","items":[{"t":"fatcell","at":"+0.1","x":500,"y":400,"sc":1.4,"grow":0.5,"label":"MÔ MỠ","sfx":"pop"},{"t":"chip","at":"cue:cơ quan|organ+1.4","x":500,"y":800,"text":"= CƠ QUAN NỘI TIẾT","size":60,"dark":true,"color":"blue","fx":[["cue:cơ quan|organ+1.4","zoom"]]}]},{"at":"more","title":"Mỡ dư thừa [gây viêm]","titleColor":"red","items":[{"t":"fatcell","at":"+0.1","x":500,"y":470,"sc":1.2,"label":"MỠ DƯ THỪA","anim":{"grow":["more+0.3","more+1.8",0.5,1]},"fx":[["more+1.8","shake"]],"sfx":"pop"},{"t":"inflame","at":"cue:viêm|more+2.6","x":500,"y":470,"sfx":false},{"t":"chip","at":"cue:viêm|more+2.6","x":500,"y":860,"text":"CHẤT GÂY VIÊM ÂM Ỉ","size":56,"dark":true,"color":"red","fx":[["cue:viêm|more+2.6","shake"]]}]},{"at":"risk","title":"Nguy cơ [tăng lên]","items":[{"t":"icon","at":"cue:tiểu đường|risk+1","x":190,"y":300,"sc":1.25,"kind":"sugar","label":"TIỂU ĐƯỜNG","fx":[["cue:tiểu đường|risk+1","bounce"]]},{"t":"tile","at":"cue:huyết áp|risk+1.8","x":500,"y":280,"label":"HA","sub":"HUYẾT ÁP","color":"purple","size":170,"font":76,"fx":[["cue:huyết áp|risk+1.8","bounce"]]},{"t":"icon","at":"cue:tim mạch|risk+2.6","x":810,"y":300,"sc":1.25,"kind":"heart","label":"TIM MẠCH","fx":[["cue:tim mạch|risk+2.6","bounce"]]},{"t":"icon","at":"liver","x":500,"y":680,"sc":1.4,"kind":"liver","label":"GAN NHIỄM MỠ","fx":[["liver+0.1","shake"]]}]},{"at":"balance","items":[{"t":"body","at":"+0.1","x":290,"y":470,"sc":1.05,"fat":0.6,"mood":"happy","bob":true,"sfx":"pop"},{"t":"chip","at":"+0.4","x":730,"y":330,"text":"KHÔNG PHẢI AI","size":46,"dark":true,"color":"teal","sfx":false},{"t":"chip","at":"+0.6","x":730,"y":420,"text":"CŨNG MẮC BỆNH","size":46,"dark":true,"color":"teal","sfx":false},{"t":"chip","at":"cue:Biết sớm|balance+2.4","x":730,"y":600,"text":"BIẾT SỚM = CHỦ ĐỘNG","size":46,"dark":true,"color":"green","fx":[["cue:Biết sớm|balance+2.4","zoom"]]}]},{"at":"todo","title":"Bạn nên làm [3 việc]","items":[{"t":"body","at":"+0.2","x":300,"y":500,"sc":1.0,"fat":0.6,"mood":"happy","tapeAt":"t1+0.2","bob":true,"sfx":"pop"},{"t":"tile","at":"t1","x":770,"y":430,"label":"1","sub":"VÒNG EO","color":"green","size":220,"font":116,"sfx":false,"fx":[["t1","zoom"]]}]},{"at":"t2","items":[{"t":"checkup","at":"+0.05","x":290,"y":470,"sc":1.15,"title":"ĐỊNH KỲ","items":[["ĐƯỜNG HUYẾT","warn"],["MỠ MÁU","warn"]],"anim":{"p":["t2+0.3","t2+2",0,1]},"sfx":"pop"},{"t":"tile","at":"+0.2","x":800,"y":380,"label":"2","sub":"XÉT NGHIỆM","color":"green","size":220,"font":116,"fx":[["t2+0.2","zoom"]]}]},{"at":"t3","items":[{"t":"icon","at":"+0.1","x":170,"y":330,"sc":1.3,"kind":"sleep","label":"NGỦ ĐỦ","sfx":"pop","fx":[["t3+0.1","bounce"]]},{"t":"icon","at":"cue:vận động|t3+1","x":470,"y":330,"sc":1.3,"kind":"walk","label":"VẬN ĐỘNG","fx":[["cue:vận động|t3+1","bounce"]]},{"t":"tile","at":"+0.2","x":810,"y":320,"label":"3","sub":"MỖI NGÀY","color":"green","size":220,"font":110,"fx":[["t3+0.2","zoom"]]},{"t":"chip","at":"recap","x":500,"y":760,"text":"KHÔNG CHỈ LÀ NGOẠI HÌNH","size":56,"dark":true,"color":"red","sfx":false,"fx":[["recap","zoom"]]}]},{"at":"ask","title":"Lần gần nhất [xét nghiệm máu]?","titleSize":58,"items":[{"t":"tile","at":"+0.5","x":200,"y":400,"label":"<1","sub":"DƯỚI 1 NĂM","color":"green","size":190,"font":84},{"t":"tile","at":"+0.9","x":500,"y":400,"label":">1","sub":"TRÊN 1 NĂM","color":"amber","size":190,"font":84},{"t":"tile","at":"+1.3","x":800,"y":400,"label":"0","sub":"CHƯA TỪNG","color":"red","size":190,"font":84},{"t":"chip","at":"cue:Bình luận|ask+2.4","x":500,"y":760,"text":"BÌNH LUẬN CHO MÌNH BIẾT 👇","size":52,"dark":true,"color":"blue","sfx":"ting","fx":[["cue:Bình luận|ask+2.4","zoom"]]}]}],"meta":{"title":"Thừa Cân Chỉ Là Chuyện Ngoại Hình? | Sức Khỏe & Cân Nặng #Leptin #GiamCanKhoaHoc #YTShorts","description":"Bạn nghĩ mỡ thừa chỉ làm quần áo chật? Thật ra mỡ đang âm thầm \"nói chuyện\" với não bạn.\n\nNăm 1994, nhà khoa học Jeffrey Friedman (Đại học Rockefeller, Mỹ) phát hiện chính tế bào mỡ tiết ra hormone leptin, báo cho não biết cơ thể đã đủ mỡ để ăn ít lại. Từ đó mô mỡ được xem như một cơ quan nội tiết.\n\nKhi mỡ dư thừa, nhất là mỡ nội tạng, nó tiết thêm chất gây viêm âm ỉ, làm tăng nguy cơ tiểu đường, tăng huyết áp, tim mạch và gan nhiễm mỡ. Không phải ai thừa cân cũng mắc bệnh, nhưng biết sớm thì chủ động được.\n\n✅ 3 việc nên làm:\n1. Theo dõi vòng eo, không chỉ cân nặng\n2. Kiểm tra đường huyết, mỡ máu định kỳ\n3. Ngủ đủ, vận động mỗi ngày\n\n💬 Lần gần nhất bạn xét nghiệm máu là khi nào?\n\n📚 Series \"Sức Khỏe & Cân Nặng\" cùng Hồng Châu\nℹ️ Thông tin tham khảo, không thay thế tư vấn của bác sĩ.\n\nNguồn: Zhang Y., Friedman J.M. et al., Nature 1994; WHO – Obesity and overweight\n\n#leptin #thuacan #monoitang #quanlycannang #giamcankhoahoc #shorts","hashtags":"#leptin #thuacan #monoitang #quanlycannang #giamcankhoahoc #shorts","tags":["giảm cân khoa học","quản lý cân nặng","thừa cân","tác hại của thừa cân","leptin là gì","hormone leptin","mỡ nội tạng","béo phì và bệnh tật","mỡ thừa gây viêm","xét nghiệm máu định kỳ"],"fb_description":"Mỡ thừa không chỉ làm quần áo chật!\n\nNăm 1994, nhà khoa học Jeffrey Friedman phát hiện tế bào mỡ tiết hormone leptin, nói chuyện với não. Mỡ dư thừa còn tiết chất gây viêm âm ỉ, tăng nguy cơ tiểu đường, huyết áp, tim mạch.\n\n💬 Lần gần nhất bạn xét nghiệm máu là khi nào?\n\n📚 Sức Khỏe & Cân Nặng cùng Hồng Châu\n\n#Leptin #ThuaCan #GiamCanKhoaHoc","pinned_comment":"Lần gần nhất bạn xét nghiệm máu là khi nào? Bình luận cho mình biết nhé 👇"}}

## 7. Tập cần viết
(không gắn tập trong kế hoạch)

NỘI DUNG:
<<< DÁN NỘI DUNG / Ý TƯỞNG / KỊCH BẢN CỦA BẠN VÀO ĐÂY >>>
````

## Series: Quản Lý Cân Nặng Khoa Học (`quan-ly-can-nang`)

````text
Bạn là biên kịch + đạo diễn hình cho series video dọc (Facebook Reels / YouTube Shorts) "Quản Lý Cân Nặng Khoa Học".
Video là hoạt hình thẻ canvas nền xanh nhạt: giọng đọc + phụ đề to + hình minh họa bật lên theo lời. Không lộ mặt người thật.
Nhiệm vụ: từ NỘI DUNG ở cuối, viết MỘT object JSON duy nhất gồm lời đọc, hình từng cảnh và thông tin đăng. CHỈ trả JSON, không giải thích, không ``` .

## 1. Lời đọc (beats) — viết như một content creator triệu view
Hãy viết như đang ngồi giải thích cho chị hàng xóm hoặc mẹ mình nghe, KHÔNG như bài giảng hay bài báo khoa học.
Người xem lướt Reels không muốn nghe thuật ngữ hay nghiên cứu dài dòng: họ muốn hiểu ngay, thấy đúng chuyện của mình và biết làm gì.

### 1.1 Dễ hiểu với người bình thường
- Mỗi câu chỉ chứa 1 ý. Dùng từ ngữ hằng ngày, câu ≤ 15–18 chữ.
- Tránh thuật ngữ y khoa (chuyển hóa, nội tiết, insulin, calo thâm hụt, chỉ số…).
  Chỉ khi thật cần thì nói tên một lần và giải thích ngay bằng hình ảnh đời thường.
  Ví dụ: "Cơ thể có một chiếc kho dự trữ năng lượng, chính là mỡ."
- Mọi khái niệm phải đi kèm 1 so sánh hoặc ví dụ đời thường, cụ thể, nhìn thấy được:
  bát cơm, ly trà sữa, thìa dầu ăn, bậc cầu thang, cái xô nước, tài khoản ngân hàng, điện thoại sạc pin, chiếc xe máy.
  Không viết: "Lượng calo nạp vào vượt quá mức tiêu hao."
  Viết: "Giống như tài khoản ngân hàng, gửi vào nhiều hơn rút ra thì tiền cứ dồn lại. Cơ thể cũng vậy."
- Dùng con số dễ hình dung thay cho đơn vị khó hiểu: "bằng 2 bát cơm", "đi bộ chừng nửa tiếng", thay vì "500 kcal".

### 1.2 Nói gì cũng phải có lý do
- Nêu ra điều gì thì phải nói luôn VÌ SAO, bằng 1 câu dễ hiểu, theo chuỗi: chuyện gì xảy ra → vì sao → nên thế nào.
  Ví dụ: "Bạn nhịn ăn tối. Vì đói quá, cơ thể tưởng đang thiếu ăn. Nên bữa sau nó giữ mỡ lại nhiều hơn."
- Mỗi lời khuyên ở phần việc cần làm cũng kèm lý do ngắn.
  Ví dụ: "Việc đầu tiên là ăn rau trước." + "Vì rau làm bụng no nhanh, nên tự nhiên bạn ăn ít cơm hơn."

### 1.3 Mạch lời liền, có từ nối
- Câu sau phải nối với câu trước như đang kể chuyện, KHÔNG liệt kê rời rạc. Gần như mỗi beat (trừ hook) mở bằng hoặc chứa một từ nối:
  "Thật ra", "Nhưng", "Vì", "Bởi vì", "Nên", "Thế nên", "Vậy là", "Chưa hết", "Không chỉ vậy", "Ví dụ", "Giống như",
  "Hãy tưởng tượng", "Nói cách khác", "Tức là", "Lúc đó", "Kết quả là", "Đó là lý do", "Chính vì vậy", "Vậy bạn nên làm gì?", "Tóm lại".
- Chuyển đoạn bằng câu hỏi gợi tò mò để giữ người xem: "Vậy chuyện gì xảy ra bên trong?", "Nhưng đây mới là điều đáng lo."

### 1.4 Dẫn chứng: ngắn, đời thường
- Ưu tiên dẫn chứng là tình huống quen thuộc: "Chắc bạn từng thấy: ăn ít mà cân vẫn lên…".
- Nghiên cứu: tối đa 1 lần, gói trong 1 câu đơn giản, KHÔNG cần tên giáo sư hay năm.
  Ví dụ: "Các nhà khoa học từng theo dõi những người giảm cân thật nhanh, và phần lớn đã tăng lại sau vài năm."
  Tên, năm, nơi nghiên cứu chỉ ghi ở "note" (dòng nguồn chữ nhỏ), không đọc lên.

### 1.5 Khung video
hook (≤ 12 chữ, ≤ 2 giây, câu hỏi chạm đúng chuyện của người xem hoặc 1 con số bất ngờ; KHÔNG mở bằng "Bạn đang…" vì giọng nuốt chữ, nên dùng "Có phải bạn…"; KHÔNG mở bằng "Vì sao"; không chào hỏi)
→ tình huống quen + ngộ nhận: "Bạn nghĩ… Nhưng thật ra…"
→ VÌ SAO: giải thích bằng 1 so sánh đời thường, có hình minh họa
→ hệ quả: nếu cứ như vậy thì sao (nói nhẹ nhàng, không dọa)
→ 2–4 việc làm được ngay hôm nay, mỗi việc kèm lý do ngắn (beat "t1", "t1b", "t2", "t2b"…)
→ câu tóm lại 1 dòng dễ nhớ → 1 câu hỏi tương tác cuối (beat "ask").
Một video chỉ có MỘT ý chính, thừa ý thì bỏ.

### 1.6 Kỹ thuật
- Giọng đọc: vai chuyên gia quản lý cân nặng xưng "tôi", gọi người xem là "bạn"; KHÔNG xưng bác sĩ. Mỗi beat là TRỌN 1 câu (không tách 1 câu ra 2 beat).
- Tổng 40–60 giây (khoảng 200–300 chữ, 15–22 beat; giọng đọc ~6 chữ/giây).
- "text" = chữ cho giọng đọc: VIẾT SỐ BẰNG CHỮ ("hai bát cơm"), viết tắt theo cách đọc ("bi em ai"), tên nước ngoài phiên âm.
  "sub" = chữ hiện trên phụ đề nếu khác text (chữ số, BMI). Không khác thì bỏ "sub".
- Giọng đọc hay NUỐT CHỮ ĐẦU CÂU nếu câu mở bằng 1 chữ ngắn đứng riêng: KHÔNG viết "Hai, ngủ thiếu giấc…".
  Viết "Thói quen thứ hai là ngủ thiếu giấc." / "Việc thứ hai, bạn hãy…". Mỗi ý trong danh sách nên có 2 beat: 1 câu nêu ý + 1 câu ví dụ/lý do.
- "pause" (giây, tùy chọn) = nghỉ sau câu: 0.1–0.4.
- "id" = tên ngắn không dấu, chữ thường: hook, hook2, myth, why, vidu, t1, t2, t3, recap, ask…
- "no_break": cụm từ không được ngắt dòng phụ đề.

### 1.7 Tự kiểm tra trước khi trả về
Đọc lại toàn bộ lời đọc như một người không biết gì về dinh dưỡng:
- Câu nào có từ khó hiểu? Thay bằng từ đời thường.
- Câu nào nêu điều gì mà chưa nói vì sao? Thêm lý do.
- Khái niệm nào chưa có ví dụ? Thêm ví dụ.
- Hai câu liền nhau có bị rời rạc không? Thêm từ nối.

## 2. Luật nội dung (BẮT BUỘC — luật quảng cáo TPCN)
- KHÔNG: "giảm X kg trong Y ngày", "đốt mỡ cấp tốc", "thần tốc", "không cần ăn kiêng", "chữa khỏi / đặc trị", "cam kết 100%".
- KHÔNG nói sản phẩm chữa/trị/ngừa bệnh; không nêu tên sản phẩm, nhãn hàng. Không xưng bác sĩ.
- Không chê ngoại hình, không quy béo phì là do lười. Linh vật luôn vẻ mặt dễ chịu.
- Mọi con số, nghiên cứu phải có thật và ghi nguồn ở "note". Không chắc thì nói "khoảng" hoặc bỏ. Không bịa nghiên cứu.
- Tập về bệnh / chỉ số máu: thêm câu khuyên gặp bác sĩ.

## 3. Hình (scenes)
Mỗi cảnh bắt đầu ở 1 beat ("at": "<id beat>"), camera tự lia sang cảnh mới. Cảnh đầu PHẢI bắt đầu ở beat đầu; khung hình đầu tiên của cảnh đầu là ẢNH BÌA (mọi phần tử cảnh đầu hiện sẵn) → cảnh đầu phải có linh vật ("pose" hoặc "body") + 1–2 chip gây tò mò.
ẢNH BÌA PHẢI ĐA DẠNG, không tập nào giống tập nào:
- Ưu tiên "pose" đúng hành động của chủ đề (dân văn phòng → desk, ăn uống → eat, mẹ sau sinh → baby, vận động → run/walk/pickleball, ngủ → sleep…). Chỉ dùng "body" đứng thẳng khi chủ đề là chính cơ thể (vòng eo, cân nặng, nhìn xuyên).
- Đổi bố cục so với các tập gần đây: nhân vật trái / phải / giữa to (cận cảnh sc 1.3–1.5) / nhỏ cạnh 1 hình lớn; hình chính có thể là đồ vật (đĩa ăn, cân, đồng hồ, lịch, tủ lạnh…) to giữa khung.
- Đổi màu và vị trí chip (trên, dưới, cạnh nhân vật), đổi biểu cảm (surprised, worried, tired, think, happy).
- Chừa góc dưới phải (x > 600, y > 700) cho nhãn "TẬP N" của ảnh bìa: không đặt chip chữ ở đó.
Ảnh bìa các tập gần đây (KHÔNG lặp lại tổ hợp hình + bố cục này):
- (chưa có tập nào)
Đổi cảnh hoặc thêm phần tử mới mỗi 3–5 giây. Mỗi cảnh 1–5 phần tử.

Ô vẽ mỗi cảnh: rộng 1000, cao 922, tâm (500, 461). Vùng an toàn y 100–880.
- "title": dòng chữ đầu cảnh (y 60), [cụm] = tô nền màu nhấn; "titleColor": màu nền đó (mặc định accent).
- "bottom": chip chốt ý ở đáy (y 860): chuỗi, hoặc {"text", "at", "color", "fx"}.
- "layout": xếp các phần tử KHÔNG ghi x/y lần lượt vào ô:
- one: 1 hình lớn giữa ô
- two: 2 hình trái | phải (so sánh)
- three: 3 hình ngang (3 ý, 3 nguy cơ)
- hero-left: hình chính bên trái + tối đa 4 chip/ô xếp dọc bên phải
- hero-right: hình chính bên phải + tối đa 4 chip/ô xếp dọc bên trái
- grid: 4 hình lưới 2x2
- top-bottom: 2 hình trên | dưới
- stack: tối đa 4 chip/ô xếp dọc giữa
- Hoặc mỗi phần tử ghi "pos": top, center, left, right, top-left, top-right, bottom-left, bottom-right, bottom — hoặc ghi thẳng "x", "y" (toạ độ trong ô 1000x922).

Mốc thời gian ("at" của phần tử, các tham số "…At", "anim", "set", "fx"):
- "+0.4" = đầu cảnh + 0,4 giây · "t1" = đầu beat t1 · "t1+0.5" · "t1.end-0.2" = cuối beat t1 − 0,2
- "cue:chữ|t1+1.2" = lúc phụ đề HIỆN chữ "chữ" (tìm từ beat t1, phân biệt hoa/thường, chữ phải có trong sub/text); không thấy thì dùng t1+1.2.
  Dùng cue để hình bật ĐÚNG lúc giọng nói tới từ khóa — đây là chỗ tạo cảm giác chuyên nghiệp.

Thuộc tính chung của mọi phần tử:
- "t": loại phần tử (bảng dưới) · "at": lúc hiện (mặc định đầu cảnh) · "until": lúc ẩn
- "sc": tỉ lệ (0.6–1.5) · "fx": [[mốc, "bounce"|"shake"|"zoom"], …] nhấn khi giọng nói tới · "bob": true = lơ lửng nhẹ
- "anim": {"tham số~": [mốc đầu, mốc cuối, giá trị đầu, giá trị cuối]} — chạy số (chỉ tham số có dấu ~)
- "set": {"tham số": [[mốc, giá trị], …]} — đổi giá trị theo mốc, vd đổi biểu cảm: "set": {"mood": [["hook2+0.3", "surprised"]]}
- "sfx": "pop" | "ting" | … | false. Mặc định phần tử hiện sau đầu cảnh tự kêu "pop". Tiếng có: pop, ting, whoosh, boom, keng, drum, twang, whistle
- Màu: accent, blue, red, green, teal, purple, cyan, amber, orange, pink, yellow, ink, gray, white (red = nguy hiểm, green = nên làm, blue/accent = thông tin) hoặc mã #hex.

THƯ VIỆN PHẦN TỬ (chỉ dùng các loại này; * = bắt buộc; ~ = dùng được trong anim):

[Nhân vật]
- body: Linh vật (người đứng) — cô gái nơ hồng của series, dùng ở hook và cảnh kết luận; không vẽ chế giễu. Tham số: fat=0…1~, mood=happy|think|sad|surprised|worried, xray=0…1~, gender=f|m, tapeAt=mốc, waist, kg, bellyAt=mốc, shirt=color
- pose: Linh vật làm hành động — cô gái nơ hồng đang làm việc gì đó, có chuyển động: desk = ngồi máy tính văn phòng, run = chạy bộ, walk = đi bộ, pickleball = đánh pickleball, eat = ngồi bàn ăn gắp đồ ăn, pregnant = mang thai, baby = bế con (mẹ sau sinh), sleep = ngủ trên giường, yoga = tập yoga, cook = nấu ăn, water = uống nước, lift = nâng tạ, bike = đạp xe, rope = nhảy dây, phone = lướt điện thoại (thả tim), shop = đi chợ xách giỏ rau củ, stretch = vươn vai giãn người. Tham số: act*=desk|run|walk|pickleball|eat|pregnant|baby|sleep|yoga|cook|water|lift|bike|rope|phone|shop|stretch, mood=happy|think|surprised|worried|tired|sad|calm|sleep, gender=f|m, shirt=color, label, color=color

[Đo lường]
- scale: Cân điện tử — cân, số chạy từ kgFrom → kg. Tham số: kg*, kgFrom, countAt=mốc, dur, unit, color=color, hl=bool
- bmigauge: Đồng hồ BMI — 4 vùng WHO, kim chỉ bmi; asia = vạch 23 châu Á. Tham số: bmi*=14…40, bmiFrom, needleAt=mốc, asia=bool, showValue=bool
- wchart: Biểu đồ cân nặng — đường cân nặng theo thời gian, vẽ dần theo p. Tham số: mode=yoyo|steady|crash|gain, p=0…1~, ghost=yoyo|steady|crash|gain, color=color, xLabel, yLabel
- steps: Điện thoại đếm bước — số bước chạy lên, vòng mục tiêu. Tham số: steps*, stepsFrom, goal, countAt=mốc
- checkup: Phiếu xét nghiệm — danh sách chỉ số ok/warn/bad hiện dần theo p. Tham số: title, items=list, p=0…1~
- curve: Biểu đồ so sánh đường — 1–3 đường vẽ dần theo p: đường huyết tăng vọt vs tăng nhẹ, hai nhóm giảm cân song song…. Tham số: lines=list, p=0…1~, xLabel, yLabel

[Bên trong cơ thể]
- belly: Lát cắt bụng — mỡ dưới da (sub) + mỡ nội tạng (visceral). Tham số: sub=0…1~, visceral=0…1~, subAt=mốc, visAt=mốc
- fatcell: Tế bào mỡ — cụm tế bào mỡ phình/xẹp theo grow. Tham số: grow=0…1~, label
- comp: Thành phần cơ thể — dáng người tô nước / cơ / mỡ / xương (%). Tham số: water, muscle, fat, bone, fill=0…1~, labels=bool
- brain: Não (đói/no) — não với kim đói ↔ no. Tham số: hunger=0…1~, labels=bool
- organs: Nội tạng — tim, gan, tụy; tô sáng hl, gan nhiễm mỡ. Tham số: hl=list, fattyLiver=0…1~, labels=bool
- muscle: Cánh tay cơ bắp — nâng tạ, độ khỏe. Tham số: lift=0…1~, strength=0…1~, label
- gallbladder: Túi mật — sỏi mật xuất hiện (giảm cân cấp tốc). Tham số: stones=0…1~, stonesAt=mốc, label
- glyco: Glycogen giữ nước — hạt glycogen, release 0→1 = nước rời đi. Tham số: release=0…1~, labels=bool

[Ăn uống]
- drink: Ly trà sữa — ly đồ uống + viên đường bật ra. Tham số: sugar~, sugarAt=mốc, label, color=color
- plate: Đĩa ăn cân bằng — 1/2 rau, 1/4 đạm, 1/4 tinh bột. Tham số: fill=0…1~, labels=bool
- oil: Thìa dầu ăn — rót dầu (calo ẩn). Tham số: pour=0…1~, label
- diary: Nhật ký ăn uống — các dòng ghi chép hiện dần theo p. Tham số: title, rows=list, p=0…1~
- seesaw: Cân đòn NẠP vs ĐỐT — tilt -1…1 (dương = nạp nhiều hơn). Tham số: tilt=-1…1~, left, right
- food: Món ăn / đồ uống — 1 món lẻ (20 loại): sữa chua, trứng, bia, nước lọc, rượu vang, đồ chiên, bát cơm, miếng thịt, bánh ngọt, cá, sữa (hộp), gà (đùi), salad, củ cải, cà rốt, súp lơ xanh, táo, chuối, bánh mì, tô mì/phở; off = gạch chéo. Tham số: kind*=yogurt|egg|beer|water|wine|fried|rice|meat|cake|fish|milk|chicken|salad|radish|carrot|broccoli|apple|banana|bread|noodle, label, color=color, off=bool
- hand: Bàn tay — palm = lòng bàn tay đỡ miếng đạm (khẩu phần đạm); pinch = 2 ngón véo lớp mỡ dưới da. Tham số: kind=palm|pinch, label, food=bool, color=color

[Thói quen]
- sleep: Đồng hồ giấc ngủ — số giờ ngủ tô dần, vạch đủ giấc. Tham số: hours*, hoursFrom, good, fillAt=mốc
- icon: Biểu tượng tròn — icon màu + nhãn; off = gạch chéo. Tham số: kind*=sleep|stress|sit|snack|walk|heart|liver|sugar|water|tape, label, color=color, off=bool
- clock: Đồng hồ treo tường — giờ trong ngày (19 = 7 giờ tối); tối thì mặt tối + trăng; spinAt+hourFrom = kim quay tới giờ. Tham số: hour=0…24~, hourFrom, spinAt=mốc, night=bool, label, color=color
- fridge: Tủ lạnh — cửa mở theo open, đèn hắt ra (ăn vặt đêm khuya). Tham số: open=0…1~, label, color=color
- calendar: Lịch tháng có tiệc — tờ lịch tháng, các ngày marks hiện ly rượu dần theo p (lịch tiệc dày đặc). Tham số: month, marks=list, p=0…1~, color=color

[Chữ & nhãn]
- txt: Dòng chữ — chữ thường; [cụm] = tô nền màu nhấn, {cụm} = gạch đỏ (chỉ dùng cho ý SAI). Tham số: text*, size, w, hl=color, color=color
- chip: Nhãn (chip) — nhãn chữ in hoa ngắn ≤ 28 ký tự; dark = nền màu chữ trắng. Tham số: text*, size, dark=bool, color=color
- big: Chữ/số khổng lồ — 1 con số hoặc 1 từ rất to (LEPTIN, 80%, 23). Tham số: text*, size, color=color
- tile: Ô số — ô vuông màu: số thứ tự / chữ ngắn + dòng phụ; size ≥ 190. Tham số: label*, sub, color=color, size, font
- list: Checklist — thẻ có ô vuông; done = mốc tích từng dòng. Tham số: items*=list, done=list, w, size
- bar: Thanh tiến độ — thanh ngang; grow [mốc đầu, mốc cuối] chạy from→to; label có {p} = %. Tham số: to=0…1, from, grow=list, label, caption, color=color, w, h, solid=bool
- blocks: Cột khối màu — các khối chữ xếp dọc: [chữ, màu, cao]. Tham số: items*=list, w, font
- split: Thanh chia phần — thanh ngang chia tỉ lệ có nhãn. Tham số: w*, h, parts*=list

[Đánh dấu & hiệu ứng]
- wire: Dây nối — đường cong nối 2 điểm; from/to = [x,y] | "#chỉ-số phần tử" | tên vị trí. Tham số: from*=point, to*=point, dashed=bool, color=color, bend
- arrow: Mũi tên — mũi tên chỉ sang phải; rot xoay (độ). Tham số: rot, color=color, scale
- cross: Dấu X — đánh dấu SAI / không nên. Tham số: color=color, scale
- tick: Dấu tích — đánh dấu ĐÚNG / nên làm. Tham số: color=color, scale
- inflame: Chấm lan (viêm) — chấm màu lan ra quanh một điểm: chất gây viêm, đường trong máu… đặt cùng x,y với hình nguồn. Tham số: r, n, color=color
- sparkle: Lấp lánh — ngôi sao lấp lánh quanh hình: tốt lên, khỏe, đúng. Tham số: r, color=color
- ring: Vòng khoanh — vòng tròn vẽ dần khoanh vùng cần chú ý + nhãn. Tham số: d, color=color, label

## 4. Phụ đề, âm thanh, nguồn
- "header": {"line1", "line2", "idle"} = tiêu đề cố định trên cùng (≤ 8 chữ, 2 dòng, mỗi dòng ≤ 20 ký tự); "idle" = chữ trên ảnh bìa.
- "capHl": [[cụm từ trong phụ đề, màu], …] tô màu 1–2 từ khóa mỗi câu (red = nguy cơ, green = việc nên làm, blue = thuật ngữ). Cụm phải đúng như trong sub/text (gồm cả dấu câu dính liền nếu có, vd "viêm,").
- "sfx": [[mốc, tên tiếng, âm lượng], …] tiếng thêm: "ting" ở t1/t2/t3, "whoosh" ở hook2, "boom" nhỏ (0.2) ở ý gây sốc.
- "note": {"text": "Nguồn: …. Thông tin tham khảo, không thay thế bác sĩ.", "at": "<beat bằng chứng>"}.

## 5. Thông tin đăng (meta)
"meta": {
 "title": "Tiêu Đề Viết Hoa Chữ Đầu | Quản Lý Cân Nặng #ChuDe #GiamCanKhoaHoc #YTShorts" (≤ 100 ký tự),
 "description": hook + đoạn tóm nội dung (có tên nghiên cứu) + "✅" danh sách việc nên làm + "💬" câu hỏi + dòng cuối:
   "📚 Series "Quản Lý Cân Nặng Khoa Học": hiểu cơ thể để giảm cân an toàn, bền vững.
ℹ️ Thông tin tham khảo, không thay thế tư vấn của bác sĩ." + "Nguồn: …" + 5–6 hashtag không dấu,
 "hashtags": "#chude #… #quanlycannang #giamcankhoahoc #shorts",
 "tags": 8–12 cụm từ khóa CÓ DẤU như người xem gõ tìm, từ chung tới cụ thể (vd "giảm cân khoa học", "mỡ nội tạng", "leptin là gì"), không #,
 "fb_description": DƯỚI 400 ký tự: 1 câu hook, 1 đoạn cô đọng, 1 câu hỏi 💬, dòng "📚 Series "Quản Lý Cân Nặng Khoa Học"", dòng cuối tối đa 3 hashtag,
 "pinned_comment": 1 câu mời bình luận
}

## 6. Định dạng trả về
{"title": "...", "ep": số tập, "header": {...}, "note": {...}, "capHl": [...], "no_break": [...], "beats": [...], "sfx": [...], "scenes": [...], "meta": {...}}

VÍ DỤ ĐẦY ĐỦ (tập 5, đã dựng thành video thật). Học cách đặt mốc cue, nhịp cảnh, cỡ chữ. KHÔNG chép nội dung. Lưu ý: lời đọc của ví dụ này còn nặng nghiên cứu (tên người, năm), tập mới phải viết đời thường hơn theo mục 1:
{"title":"Thừa Cân Có Thực Sự Chỉ Là Vấn Đề Ngoại Hình?","ep":5,"header":{"line1":"Thừa cân chỉ là","line2":"chuyện ngoại hình?","idle":"Mỡ đang nói chuyện với não?"},"note":{"text":"Nguồn: Zhang, Friedman et al., Nature 1994; WHO – Obesity and overweight. Thông tin tham khảo, không thay thế bác sĩ.","at":"study"},"capHl":[["chật?","red"],["viêm","red"],["âm ỉ.","red"],["tiểu đường,","red"],["huyết áp","red"],["tim mạch","red"],["nhiễm mỡ","red"],["mỡ nội tạng,","red"],["não","blue"],["leptin","blue"],["leptin,","blue"],["leptin.","blue"],["vòng eo,","green"],["kiểm tra","green"],["ngủ đủ","green"],["vận động","green"],["chủ động","green"],["bình luận","green"]],"beats":[{"id":"hook","text":"Có phải bạn nghĩ mỡ thừa chỉ làm quần áo chật?","pause":0.2},{"id":"hook2","text":"Thật ra, mỡ đang âm thầm nói chuyện với não bạn.","pause":0.4},{"id":"q","text":"Vì sao lại như vậy?","pause":0.1},{"id":"study","text":"Năm một nghìn chín trăm chín mươi tư, nhà khoa học Giép phri Phrít man ở Mỹ đã tìm ra câu trả lời.","sub":"Năm 1994, nhà khoa học Jeffrey Friedman ở Mỹ đã tìm ra câu trả lời."},{"id":"leptin","text":"Ông phát hiện chính tế bào mỡ tiết ra một hoóc môn, tên là lép tin.","sub":"Ông phát hiện chính tế bào mỡ tiết ra một hormone, tên là leptin.","pause":0.2},{"id":"signal","text":"Lép tin báo cho não biết cơ thể đã đủ mỡ, nên hãy ăn ít lại.","sub":"Leptin báo cho não biết cơ thể đã đủ mỡ, nên hãy ăn ít lại.","pause":0.3},{"id":"organ","text":"Từ đó, mô mỡ được xem như một cơ quan nội tiết thực thụ.","pause":0.4},{"id":"more","text":"Chưa hết, khi mỡ dư thừa, nhất là mỡ nội tạng, nó tiết thêm chất gây viêm âm ỉ.","pause":0.3},{"id":"risk","text":"Kết quả là nguy cơ tiểu đường, tăng huyết áp và tim mạch đều tăng lên."},{"id":"liver","text":"Gan cũng dễ bị nhiễm mỡ hơn.","pause":0.4},{"id":"balance","text":"Nhưng không phải ai thừa cân cũng mắc bệnh. Biết sớm thì mình chủ động được.","pause":0.4},{"id":"todo","text":"Vậy bạn nên làm gì?","pause":0.1},{"id":"t1","text":"Một, theo dõi vòng eo, không chỉ cân nặng."},{"id":"t2","text":"Hai, kiểm tra đường huyết và mỡ máu định kỳ."},{"id":"t3","text":"Ba, ngủ đủ và vận động mỗi ngày.","pause":0.4},{"id":"recap","text":"Tóm lại, mỡ thừa không chỉ là chuyện ngoại hình.","pause":0.3},{"id":"ask","text":"Lần gần nhất bạn xét nghiệm máu là khi nào? Bình luận cho mình biết nhé!"}],"sfx":[["hook2","whoosh",0.3],["leptin+0.6","ting",0.3],["more+1","boom",0.22],["t1","ting",0.3],["t2","ting",0.3],["t3","ting",0.3]],"scenes":[{"at":"hook","items":[{"t":"body","x":280,"y":480,"sc":1.1,"fat":0.6,"bob":true,"bellyAt":"hook2+0.4","mood":"think","set":{"mood":[["hook2+0.3","surprised"]]},"fx":[["hook+0.1","bounce"],["hook2+0.3","shake"]]},{"t":"chip","at":"cue:quần áo|hook+1","x":720,"y":160,"text":"CHỈ LÀ QUẦN ÁO CHẬT?","size":44,"dark":true,"color":"ink","thumb":false},{"t":"brain","at":"cue:não|hook2+1","x":740,"y":400,"sc":0.75,"hunger":0.5,"labels":false,"fx":[["cue:não|hook2+1","zoom"]]},{"t":"wire","at":"cue:nói chuyện|hook2+0.8","from":[360,520],"to":[640,430],"dashed":true,"color":"blue"},{"t":"chip","at":"cue:não|hook2+1.2","x":720,"y":590,"text":"MỠ ĐANG \"NÓI CHUYỆN\"","size":44,"dark":true,"color":"blue"}]},{"at":"q","title":"[Vì sao] lại như vậy?","items":[{"t":"txt","at":"study","x":500,"y":170,"w":960,"size":54,"text":"1994 · [Jeffrey Friedman]"},{"t":"chip","at":"study+0.8","x":500,"y":260,"text":"NGHIÊN CỨU: ĐẠI HỌC ROCKEFELLER, MỸ","size":30,"dark":true,"color":"blue","sfx":false},{"t":"fatcell","at":"+0.3","x":500,"y":600,"sc":1.2,"grow":0.5,"label":"TẾ BÀO MỠ","fx":[["cue:tìm ra|study+2","bounce"]]}]},{"at":"leptin","items":[{"t":"big","at":"cue:tên là|leptin+1.8","x":500,"y":110,"text":"LEPTIN","size":150,"color":"blue","sfx":false,"fx":[["cue:tên là|leptin+1.8","zoom"]]},{"t":"fatcell","at":"+0.1","x":230,"y":560,"sc":0.85,"grow":0.5,"sfx":"pop"},{"t":"wire","at":"signal","from":[360,560],"to":[620,540],"dashed":true,"color":"blue"},{"t":"brain","at":"signal","x":770,"y":540,"sc":0.8,"labels":true,"anim":{"hunger":["signal+0.8","signal+2.6",0.9,0.2]},"sfx":"pop"},{"t":"chip","at":"cue:ăn ít|signal+2.4","x":500,"y":860,"text":"→ ĐỦ RỒI, ĂN ÍT LẠI","size":50,"dark":true,"color":"blue"}]},{"at":"organ","items":[{"t":"fatcell","at":"+0.1","x":500,"y":400,"sc":1.4,"grow":0.5,"label":"MÔ MỠ","sfx":"pop"},{"t":"chip","at":"cue:cơ quan|organ+1.4","x":500,"y":800,"text":"= CƠ QUAN NỘI TIẾT","size":60,"dark":true,"color":"blue","fx":[["cue:cơ quan|organ+1.4","zoom"]]}]},{"at":"more","title":"Mỡ dư thừa [gây viêm]","titleColor":"red","items":[{"t":"fatcell","at":"+0.1","x":500,"y":470,"sc":1.2,"label":"MỠ DƯ THỪA","anim":{"grow":["more+0.3","more+1.8",0.5,1]},"fx":[["more+1.8","shake"]],"sfx":"pop"},{"t":"inflame","at":"cue:viêm|more+2.6","x":500,"y":470,"sfx":false},{"t":"chip","at":"cue:viêm|more+2.6","x":500,"y":860,"text":"CHẤT GÂY VIÊM ÂM Ỉ","size":56,"dark":true,"color":"red","fx":[["cue:viêm|more+2.6","shake"]]}]},{"at":"risk","title":"Nguy cơ [tăng lên]","items":[{"t":"icon","at":"cue:tiểu đường|risk+1","x":190,"y":300,"sc":1.25,"kind":"sugar","label":"TIỂU ĐƯỜNG","fx":[["cue:tiểu đường|risk+1","bounce"]]},{"t":"tile","at":"cue:huyết áp|risk+1.8","x":500,"y":280,"label":"HA","sub":"HUYẾT ÁP","color":"purple","size":170,"font":76,"fx":[["cue:huyết áp|risk+1.8","bounce"]]},{"t":"icon","at":"cue:tim mạch|risk+2.6","x":810,"y":300,"sc":1.25,"kind":"heart","label":"TIM MẠCH","fx":[["cue:tim mạch|risk+2.6","bounce"]]},{"t":"icon","at":"liver","x":500,"y":680,"sc":1.4,"kind":"liver","label":"GAN NHIỄM MỠ","fx":[["liver+0.1","shake"]]}]},{"at":"balance","items":[{"t":"body","at":"+0.1","x":290,"y":470,"sc":1.05,"fat":0.6,"mood":"happy","bob":true,"sfx":"pop"},{"t":"chip","at":"+0.4","x":730,"y":330,"text":"KHÔNG PHẢI AI","size":46,"dark":true,"color":"teal","sfx":false},{"t":"chip","at":"+0.6","x":730,"y":420,"text":"CŨNG MẮC BỆNH","size":46,"dark":true,"color":"teal","sfx":false},{"t":"chip","at":"cue:Biết sớm|balance+2.4","x":730,"y":600,"text":"BIẾT SỚM = CHỦ ĐỘNG","size":46,"dark":true,"color":"green","fx":[["cue:Biết sớm|balance+2.4","zoom"]]}]},{"at":"todo","title":"Bạn nên làm [3 việc]","items":[{"t":"body","at":"+0.2","x":300,"y":500,"sc":1.0,"fat":0.6,"mood":"happy","tapeAt":"t1+0.2","bob":true,"sfx":"pop"},{"t":"tile","at":"t1","x":770,"y":430,"label":"1","sub":"VÒNG EO","color":"green","size":220,"font":116,"sfx":false,"fx":[["t1","zoom"]]}]},{"at":"t2","items":[{"t":"checkup","at":"+0.05","x":290,"y":470,"sc":1.15,"title":"ĐỊNH KỲ","items":[["ĐƯỜNG HUYẾT","warn"],["MỠ MÁU","warn"]],"anim":{"p":["t2+0.3","t2+2",0,1]},"sfx":"pop"},{"t":"tile","at":"+0.2","x":800,"y":380,"label":"2","sub":"XÉT NGHIỆM","color":"green","size":220,"font":116,"fx":[["t2+0.2","zoom"]]}]},{"at":"t3","items":[{"t":"icon","at":"+0.1","x":170,"y":330,"sc":1.3,"kind":"sleep","label":"NGỦ ĐỦ","sfx":"pop","fx":[["t3+0.1","bounce"]]},{"t":"icon","at":"cue:vận động|t3+1","x":470,"y":330,"sc":1.3,"kind":"walk","label":"VẬN ĐỘNG","fx":[["cue:vận động|t3+1","bounce"]]},{"t":"tile","at":"+0.2","x":810,"y":320,"label":"3","sub":"MỖI NGÀY","color":"green","size":220,"font":110,"fx":[["t3+0.2","zoom"]]},{"t":"chip","at":"recap","x":500,"y":760,"text":"KHÔNG CHỈ LÀ NGOẠI HÌNH","size":56,"dark":true,"color":"red","sfx":false,"fx":[["recap","zoom"]]}]},{"at":"ask","title":"Lần gần nhất [xét nghiệm máu]?","titleSize":58,"items":[{"t":"tile","at":"+0.5","x":200,"y":400,"label":"<1","sub":"DƯỚI 1 NĂM","color":"green","size":190,"font":84},{"t":"tile","at":"+0.9","x":500,"y":400,"label":">1","sub":"TRÊN 1 NĂM","color":"amber","size":190,"font":84},{"t":"tile","at":"+1.3","x":800,"y":400,"label":"0","sub":"CHƯA TỪNG","color":"red","size":190,"font":84},{"t":"chip","at":"cue:Bình luận|ask+2.4","x":500,"y":760,"text":"BÌNH LUẬN CHO MÌNH BIẾT 👇","size":52,"dark":true,"color":"blue","sfx":"ting","fx":[["cue:Bình luận|ask+2.4","zoom"]]}]}],"meta":{"title":"Thừa Cân Chỉ Là Chuyện Ngoại Hình? | Sức Khỏe & Cân Nặng #Leptin #GiamCanKhoaHoc #YTShorts","description":"Bạn nghĩ mỡ thừa chỉ làm quần áo chật? Thật ra mỡ đang âm thầm \"nói chuyện\" với não bạn.\n\nNăm 1994, nhà khoa học Jeffrey Friedman (Đại học Rockefeller, Mỹ) phát hiện chính tế bào mỡ tiết ra hormone leptin, báo cho não biết cơ thể đã đủ mỡ để ăn ít lại. Từ đó mô mỡ được xem như một cơ quan nội tiết.\n\nKhi mỡ dư thừa, nhất là mỡ nội tạng, nó tiết thêm chất gây viêm âm ỉ, làm tăng nguy cơ tiểu đường, tăng huyết áp, tim mạch và gan nhiễm mỡ. Không phải ai thừa cân cũng mắc bệnh, nhưng biết sớm thì chủ động được.\n\n✅ 3 việc nên làm:\n1. Theo dõi vòng eo, không chỉ cân nặng\n2. Kiểm tra đường huyết, mỡ máu định kỳ\n3. Ngủ đủ, vận động mỗi ngày\n\n💬 Lần gần nhất bạn xét nghiệm máu là khi nào?\n\n📚 Series \"Sức Khỏe & Cân Nặng\" cùng Hồng Châu\nℹ️ Thông tin tham khảo, không thay thế tư vấn của bác sĩ.\n\nNguồn: Zhang Y., Friedman J.M. et al., Nature 1994; WHO – Obesity and overweight\n\n#leptin #thuacan #monoitang #quanlycannang #giamcankhoahoc #shorts","hashtags":"#leptin #thuacan #monoitang #quanlycannang #giamcankhoahoc #shorts","tags":["giảm cân khoa học","quản lý cân nặng","thừa cân","tác hại của thừa cân","leptin là gì","hormone leptin","mỡ nội tạng","béo phì và bệnh tật","mỡ thừa gây viêm","xét nghiệm máu định kỳ"],"fb_description":"Mỡ thừa không chỉ làm quần áo chật!\n\nNăm 1994, nhà khoa học Jeffrey Friedman phát hiện tế bào mỡ tiết hormone leptin, nói chuyện với não. Mỡ dư thừa còn tiết chất gây viêm âm ỉ, tăng nguy cơ tiểu đường, huyết áp, tim mạch.\n\n💬 Lần gần nhất bạn xét nghiệm máu là khi nào?\n\n📚 Sức Khỏe & Cân Nặng cùng Hồng Châu\n\n#Leptin #ThuaCan #GiamCanKhoaHoc","pinned_comment":"Lần gần nhất bạn xét nghiệm máu là khi nào? Bình luận cho mình biết nhé 👇"}}

## 7. Tập cần viết
(không gắn tập trong kế hoạch)

NỘI DUNG:
<<< DÁN NỘI DUNG / Ý TƯỞNG / KỊCH BẢN CỦA BẠN VÀO ĐÂY >>>
````

