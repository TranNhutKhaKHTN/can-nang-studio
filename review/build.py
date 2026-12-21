#!/usr/bin/env python3
"""Tạo trang duyệt video tĩnh (review/site/) từ series-suc-khoe-can-nang. Chạy: python3 review/build.py"""
import json, os, shutil, html
R = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(R, '..', '..', 'motion-video', 'upload', 'series-suc-khoe-can-nang')
P = os.path.join(R, '..', 'projects')
OUT = os.path.join(R, 'site'); shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/v')
vids = json.load(open(S + '/videos.json'))
cards = []
for i, v in enumerate(vids):
    f = v['file']; shutil.copy(os.path.join(S, f), OUT + '/v/' + f)
    th = v.get('thumbnail'); thn = ''
    if th and os.path.exists(os.path.join(S, th)):
        thn = 'v/' + os.path.basename(th); shutil.copy(os.path.join(S, th), OUT + '/' + thn)
    slug = v['slug'].split('-', 1)[1] if v['slug'][:2].isdigit() else v['slug']
    sp = os.path.join(P, slug, 'script.json'); script = ''
    if os.path.exists(sp):
        script = ' '.join(b['text'] for b in json.load(open(sp)).get('beats', []))
    title = v['title'].split('|')[0].strip()
    cards.append(f'''<section class="c" data-id="{v['slug']}"><h2>{f[:2]}. {html.escape(title)}</h2>
<video controls preload="none" playsinline {'poster="'+thn+'"' if thn else ''} src="v/{f}"></video>
<div class="t"><h3>Lời đọc</h3><p>{html.escape(script) or '—'}</p>
<h3>Mô tả đăng Facebook</h3><p>{html.escape(v.get('fb_description','')).replace(chr(10),'<br>')}</p>
<select><option value="">Chưa duyệt</option><option>✅ Duyệt</option><option>✏️ Cần sửa</option><option>❌ Bỏ</option></select>
<textarea placeholder="Góp ý (nội dung, số liệu, hình, giọng...)"></textarea></div></section>''')
page = '''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Duyệt video Sức khỏe & Cân nặng</title><style>
body{font:16px/1.5 system-ui;margin:0;background:#f4f6fa;color:#1a2233}header{padding:20px;background:#1e5fd8;color:#fff}
header button{margin-top:8px;padding:10px 16px;border:0;border-radius:8px;font-weight:700;cursor:pointer}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;padding:16px;max-width:1300px;margin:auto}
.c{background:#fff;border-radius:12px;padding:14px;box-shadow:0 1px 4px #0002}.c h2{font-size:17px;margin:0 0 10px}
video{width:100%;max-height:560px;background:#000;border-radius:8px}h3{font-size:13px;margin:12px 0 2px;color:#667}
p{margin:0;font-size:14px}select,textarea{width:100%;margin-top:10px;padding:8px;box-sizing:border-box;font:inherit}textarea{min-height:70px}
</style><header><h1 style="margin:0;font-size:22px">Duyệt video – Sức khỏe & Cân nặng</h1>
Xem video, chọn trạng thái, ghi góp ý (tự lưu trên trình duyệt này). Xong bấm nút để sao chép rồi gửi lại.<br>
<button id="cp">📋 Sao chép toàn bộ góp ý</button></header><main>''' + '\n'.join(cards) + '''</main><script>
const K='review-v1',st=JSON.parse(localStorage.getItem(K)||'{}');
document.querySelectorAll('.c').forEach(c=>{const id=c.dataset.id,s=c.querySelector('select'),t=c.querySelector('textarea'),d=st[id]||{};
s.value=d.s||'';t.value=d.t||'';const sv=()=>{st[id]={s:s.value,t:t.value};localStorage.setItem(K,JSON.stringify(st))};s.onchange=t.oninput=sv});
cp.onclick=()=>{const o=[...document.querySelectorAll('.c')].map(c=>{const d=st[c.dataset.id]||{};return c.querySelector('h2').textContent+'\\n  '+(d.s||'Chưa duyệt')+(d.t?'\\n  '+d.t:'')}).join('\\n\\n');
navigator.clipboard.writeText(o).then(()=>alert('Đã sao chép, dán gửi lại cho người làm.'))};</script></html>'''
open(OUT + '/index.html', 'w').write(page)
print(len(cards), 'video →', OUT)
