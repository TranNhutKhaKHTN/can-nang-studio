# Cân Nặng Studio

Studio riêng cho các series video cân nặng ("Sức Khỏe & Cân Nặng – Hồng Châu", "Quản Lý Cân Nặng Khoa Học").
AI chỉ viết **kịch bản JSON**. Máy tự đọc giọng, căn phụ đề, dựng hình, render video và đưa video vào series.

```
Kế hoạch 60 tập ──► chọn tập ──► Copy prompt ──► ChatGPT / Gemini / Claude web (0 token máy)
                                        │            hoặc "AI trên máy" (claude -p, sonnet)
                                        ▼
                          kịch bản JSON (lời đọc + cảnh + meta đăng)
                                        ▼
            Kiểm tra: lỗi chặn · luật quảng cáo TPCN · gợi ý  ──► "Copy lỗi gửi lại AI"
                                        ▼
                 Xem trước ảnh từng cảnh (vài giây, chưa cần đọc giọng)
                                        ▼
         Hàng đợi: VoiceStudio đọc giọng → Whisper căn phụ đề → Remotion render
                                        ▼
       Output: xem video → "Đưa vào series" (ln + videos.json + series_check) → Kế hoạch tự cập nhật
```

## Mở Studio

```bash
./start.sh        # → http://127.0.0.1:3940
```

Studio cần **Node 18+**, **Python 3.9+** và **ffmpeg**. **VoiceStudio** (`../VoiceStudio`) sẽ tự bật khi tạo video.
Phần căn phụ đề dùng `mlx-whisper` trong venv của VoiceStudio.

## Các trang

| Trang | Dùng để |
|---|---|
| ✍️ **Tạo video** | Chọn series và tập. Copy prompt cho AI ngoài, dán JSON AI trả về, kiểm tra, rồi nhập hoặc tạo video ngay. Có tab "AI trên máy". |
| 📁 **Dự án** | Liệt kê mọi kịch bản. Mở một dự án để sửa lời đọc (text/sub/pause), sửa JSON từng cảnh và xem ảnh trước từng cảnh. Đánh dấu "Đã duyệt". |
| 🎬 **Output** | Xem tất cả mp4 đã render. Sửa title, mô tả, thẻ, mô tả FB, rồi bấm **Đưa vào series**. |
| 🗓️ **Kế hoạch & tiến độ** | Danh sách 60 tập kèm trạng thái: Ý tưởng → Có kịch bản → Đã duyệt → Đã render → Đã vào series → Đã đăng. Bấm "✍️ Viết" để chuyển sang Tạo video với tập đó. |
| 🧩 **Thư viện minh họa** | Xem các nhân vật, cân, mỡ, nội tạng, đồ ăn, chữ và hiệu ứng. Chỉnh thông số, xem ngay, copy đoạn JSON. Có thêm khung bố cục và bảng màu. |
| ⏳ **Hàng đợi** | Các video đang render hoặc chờ render, kèm log. Nút "Render tất cả dự án đã duyệt" để máy chạy qua đêm. |
| ⚙️ **Cài đặt** | Hồ sơ series và cấu hình máy. |

## Dùng bằng dòng lệnh (khi làm cùng Claude Code: Claude chỉ viết JSON)

```bash
python3 studio/server.py prompt --profile hong-chau --ep 6 > /tmp/p.txt   # prompt cho AI
python3 studio/server.py check  ke-hoach/tap-06.json --profile hong-chau   # kiểm lỗi, 0 token
python3 studio/server.py make   ke-hoach/tap-06.json --profile hong-chau --ep 6   # nhập + giọng + render
python3 studio/server.py publish <slug> --ep 6                             # đưa vào series
```

## Kịch bản JSON (tóm tắt)

Ví dụ đầy đủ: [examples/tap-05-thua-can-ngoai-hinh.json](examples/tap-05-thua-can-ngoai-hinh.json).
Đây là tập 05 chuyển sang JSON thuần. Bản render từ JSON trùng từng điểm ảnh với bản dựng bằng code cũ.

```jsonc
{
 "title": "…", "ep": 6,
 "header": {"line1": "…", "line2": "…", "idle": "chữ trên ảnh bìa"},
 "note": {"text": "Nguồn: …", "at": "study"},
 "capHl": [["viêm", "red"], ["vòng eo,", "green"]],      // tô màu từ khóa phụ đề
 "beats": [{"id": "hook", "text": "lời đọc (số viết bằng chữ)", "sub": "phụ đề (chữ số)", "pause": 0.2}, …],
 "sfx": [["t1", "ting", 0.3]],
 "scenes": [
  {"at": "hook", "layout": "hero-left", "title": "Bạn nên làm [3 việc]", "bottom": "CHỐT Ý",
   "items": [
    {"t": "body", "fat": 0.6, "mood": "think", "set": {"mood": [["hook2+0.3", "surprised"]]}},
    {"t": "brain", "at": "cue:não|hook2+1", "anim": {"hunger": ["signal+0.8", "signal+2.6", 0.9, 0.2]}, "fx": [["cue:não|hook2+1", "zoom"]]},
    {"t": "chip", "pos": "top-right", "text": "MỠ ĐANG NÓI CHUYỆN", "dark": true, "color": "blue"}
   ]}
 ],
 "meta": {"title", "description", "hashtags", "tags", "fb_description", "pinned_comment"}
}
```

- **Mốc thời gian** có các dạng: `"t1"`, `"t1+0.5"`, `"t1.end-0.2"`, `"+0.4"` (tính từ đầu cảnh), `"cue:chữ|t1+1"` (lúc phụ đề hiện chữ đó; không thấy thì lấy mốc dự phòng).
- **Bỏ code khỏi kịch bản:** trước đây hiệu ứng động viết bằng hàm `dyn`, nay viết `anim` (chạy số) hoặc `set` (đổi giá trị theo mốc). Hình vẽ riêng `el` nay thành loại phần tử trong thư viện (`inflame`, `sparkle`, `ring`).
- **Không cần toạ độ:** `scene.layout` tự xếp phần tử vào khung. Cũng có thể ghi `pos` hoặc ghi thẳng `x`/`y` (ô vẽ 1000×922).

## Thêm hình minh họa mới (việc duy nhất cần Claude viết code)

1. Vẽ component trong `src/lib/weight.tsx`, nhận các props `x, y, at, until, sc` và tham số riêng.
2. Thêm một dòng vào `LIB` trong `src/engine.tsx`.
3. Thêm một mục vào `studio/catalog.json` gồm tên, mô tả, tham số và `sample`.

Prompt, trình kiểm tra và trang Thư viện tự cập nhật theo `catalog.json`.

## Thêm series mới

Thêm một mục vào `studio/profiles.json` gồm giọng, tốc độ, nhãn, linh vật, nhạc, màn mở/kết (tên, SĐT, avatar) và thư mục `upload`.
Kế hoạch tập để ở `plans/<id>.json`. Nhập từ file kế hoạch markdown bằng:
`python3 studio/series.py import-md <KE-HOACH.md> <id>`

## Cấu trúc

```
src/engine.tsx        bộ dựng JSON → hình (gốc: motion-video cardCfg, bố cục reels)
src/Video.tsx         composition "can-nang" (đủ) + "can-nang-body" (ảnh bìa / xem trước), nhận inputProps
src/lib/              weight.tsx (21 hình cân nặng), canvasCard.tsx, kit.tsx, brand.tsx (màn mở/kết theo hồ sơ)
studio/server.py      web + hàng đợi + CLI
studio/check.py       kiểm lỗi, luật TPCN, prompt, timeline ước lượng
studio/series.py      kế hoạch + đưa vào series
studio/catalog.json   thư viện phần tử (nguồn duy nhất)
studio/profiles.json  hồ sơ series
studio/prompt.md      khung prompt cho AI
voice/                đọc giọng VoiceStudio + căn phụ đề Whisper
plans/                kế hoạch tập theo series
projects/<slug>/      project.json (kịch bản + trạng thái), script.json, props.json, preview/
out/                  <slug>.mp4 + <slug>-thumb.png
```
