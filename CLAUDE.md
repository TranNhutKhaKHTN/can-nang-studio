# Cân Nặng Studio — quy tắc cho Claude

Mục tiêu của repo này là **tiết kiệm token**. Claude chỉ viết kịch bản JSON, còn máy tự đọc giọng, căn phụ đề, render và đưa vào series.

## Làm một tập mới (cách rẻ nhất)

1. Lấy thông tin tập trong `plans/<hồ sơ>.json` (hook, hình gợi ý, góc nguồn gốc, kiểu kết).
   Hồ sơ hiện có: `hong-chau` (giọng 3fd2f9e5, có màn kết Hồng Châu) và `quan-ly-can-nang` (giọng 3aaa336a).
2. Chạy `python3 studio/server.py prompt --profile <hồ sơ> --ep N` để lấy prompt chuẩn: luật nội dung, thư viện hình, định dạng và ví dụ tập 05.
   **Không đọc** `src/` hay `studio/*.py` để viết kịch bản. Prompt đã có đủ thông tin.
3. Viết `projects/_inbox/tap-NN.json` theo prompt. Dùng skill `kich-ban-reels-suc-khoe-can-nang` nếu cần.
3b. **Viết xong config là PHẢI nhập vào UI** (không để nằm trong `_inbox`): `python3 studio/server.py import projects/_inbox/tap-NN.json --profile <hồ sơ> --ep N` (chỉ tạo dự án, không đọc giọng, không render) để người dùng thấy ở mục Dự án và bấm làm hàng loạt. Chạy sau khi `check` hết `✗ LỖI`/`⚠ LUẬT`. Import 1 lần/tập (chạy lại tạo dự án đuôi `-2`).
4. `python3 studio/server.py check projects/_inbox/tap-NN.json --profile <hồ sơ>`: sửa đến khi không còn `✗ LỖI` và `⚠ LUẬT`.
5. `caffeinate -i python3 studio/server.py make projects/_inbox/tap-NN.json --profile <hồ sơ> --ep N`: lệnh này đọc giọng và render ra `out/<slug>.mp4`.
6. `python3 studio/server.py publish <slug> --ep N`: hard link vào `../motion-video/upload/<series>/NN-<slug>.mp4`, ghi `videos.json` (dùng `meta` trong JSON) rồi chạy `series_check`. Lệnh phải ra `✓`.
   Bước này thay cho các bước 2–4 của quy tắc "video vào series" trong `startup/CLAUDE.md`.
7. Báo cáo ngắn: series, tập số, đường dẫn trong `upload/`.

## Khi nào mới cần sửa code

- **Cần hình minh họa chưa có:** vẽ component trong `src/lib/weight.tsx` (hình mới theo nhóm: `src/lib/weight2.tsx`; món ăn lẻ: thêm `case` + tên vào `NEW_FOOD_KINDS` trong `src/lib/foodGlyphs.tsx`), thêm vào `LIB` trong `src/engine.tsx` và thêm mục vào `studio/catalog.json` (nhớ có `sample`).
  Sau đó chạy `npx tsc --noEmit -p .` rồi mở trang Thư viện để xem.
- **Hiệu ứng dùng một lần:** KHÔNG viết code riêng cho từng tập (bỏ `el`/`dyn`). Hiệu ứng hay thì đưa vào thư viện để các tập sau dùng lại.
- **Màn mở/kết, giọng, SĐT, nhạc:** sửa `studio/profiles.json`, không sửa code.

## Lưu ý

- `examples/tap-05-thua-can-ngoai-hinh.json` là mẫu chuẩn. Bản render từ JSON này trùng từng điểm ảnh với bản dựng bằng code của motion-video.
- Render luôn kèm `--gl=angle` (server đã tự thêm). Lệnh dài thì bọc bằng `caffeinate -i`.
- Slug mới tự tránh trùng với `motion-video/public` và `motion-video/out`.
- Muốn thử mà không đụng series thật: tạo `studio/settings.local.json` có `{"uploadRoot": "/tmp/x/upload", "motionOut": "/tmp/x/out", "seriesCheck": null}`.
