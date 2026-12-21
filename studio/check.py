"""Kiểm tra kịch bản JSON + dựng prompt cho AI + timeline ước lượng (xem trước khi chưa có giọng).

Mọi quy tắc đọc từ catalog.json / profiles.json, nên prompt, trình kiểm tra và trang Thư viện luôn khớp nhau.
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))


def catalog():
    c = json.load(open(os.path.join(HERE, "catalog.json"), encoding="utf-8"))
    c["map"] = {x["t"]: x for x in c["items"]}
    return c


def profiles():
    p = json.load(open(os.path.join(HERE, "profiles.json"), encoding="utf-8"))
    p.pop("_doc", None)
    return p


# ------------------------------------------------------------------ luật nội dung (TPCN / an toàn)
# (mẫu, lý do) — chỉ là CẢNH BÁO: video gỡ lầm tưởng có thể nhắc lại câu sai để bác bỏ.
LAW = [
    (r"giảm\s+(\d+|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)[\w\s]{0,12}(kg|ký|kí|cân)[\w\s]{0,10}(trong|chỉ|sau)\s", "hứa giảm X kg trong Y ngày"),
    (r"\b(thần tốc|thần kỳ|thần kì|siêu tốc)\b", "từ ngữ hứa hẹn quá mức"),
    (r"\b(chữa khỏi|đặc trị|điều trị dứt điểm|trị dứt|chữa dứt|khỏi hẳn)\b", "nói như thuốc chữa bệnh"),
    (r"\bcam kết (giảm|hiệu quả)", "cam kết hiệu quả"),
    (r"\b100\s?%\s*(hiệu quả|an toàn|tự nhiên)", "cam kết 100%"),
    (r"không cần ăn kiêng", "\"không cần ăn kiêng\""),
    (r"\b(đánh tan|tan) mỡ\b|\bđốt mỡ cấp tốc\b", "\"tan mỡ / đốt mỡ cấp tốc\""),
    (r"thuốc giảm cân", "nhắc thuốc giảm cân"),
    (r"\b(tôi|mình) là bác sĩ\b|\bbác sĩ \w+ khuyên\b", "giả danh bác sĩ"),
    (r"\b(béo ú|mập ú|béo như|xấu xí|lười biếng|phát tướng)\b", "chê ngoại hình / kỳ thị"),
    (r"\bdroppii\b", "nhắc tên thương hiệu trong tập kiến thức"),
]

CONNECT = ["thật ra", "nhưng", "vì", "bởi vì", "bởi", "nên", "thế nên", "cho nên", "vậy", "vậy là", "chưa hết", "không chỉ", "ngoài ra",
           "ví dụ", "giống như", "hãy tưởng tượng", "nói cách khác", "tức là", "lúc đó", "khi đó", "kết quả là", "đó là lý do", "chính vì",
           "từ đó", "thêm nữa", "tóm lại", "còn", "mà", "nếu", "rồi", "sau đó", "thế là", "lúc này", "trong khi", "hơn nữa",
           "một,", "hai,", "ba,", "bốn,", "đầu tiên", "tiếp theo", "cuối cùng", "điều này", "chính"]
JARGON = ["chuyển hóa cơ bản", "nội tiết", "insulin", "leptin", "ghrelin", "cortisol", "thâm hụt calo", "thâm hụt năng lượng", "kcal", "glycogen",
          "lipid", "triglyceride", "đề kháng insulin", "trao đổi chất cơ bản", "tdee", "bmr", "macro", "carbohydrate", "protein"]
BEAT_ID = re.compile(r"^[a-z][a-z0-9_]*$")
AT_RE = re.compile(r"^([A-Za-z_][\w-]*?)?(\.end)?\s*([+-]\s*[\d.]+)?$")
HEX = re.compile(r"^#[0-9a-fA-F]{3,8}$")


def syllables(text):
    return len(re.findall(r"[\wÀ-ỹ]+", text or ""))


def est_beat(text, speed):
    """giây đọc ước lượng: ~5,8 âm tiết/giây ở tốc độ 1.0 (đo trên tập 05, giọng VoiceStudio)"""
    return max(0.6, syllables(text) / (5.8 * speed) + 0.1)


def shown(b):
    return b.get("sub") or b.get("text") or ""


class Report:
    def __init__(self):
        self.errors, self.warnings, self.law = [], [], []

    def e(self, where, msg):
        self.errors.append(f"{where}: {msg}" if where else msg)

    def w(self, where, msg):
        self.warnings.append(f"{where}: {msg}" if where else msg)

    def json(self):
        return {"ok": not self.errors, "errors": self.errors, "warnings": self.warnings, "law": self.law}


def parse_json(text):
    """JSON do AI viết (có thể lẫn ```json … ``` hoặc lời dẫn) → dict."""
    if isinstance(text, dict):
        return text
    m = re.search(r"\{.*\}", text or "", re.S)
    if not m:
        raise ValueError("Không thấy JSON trong nội dung dán vào (cần một object { … } có \"beats\" và \"scenes\")")
    try:
        return json.loads(m.group(0))
    except json.JSONDecodeError as ex:
        raise ValueError(f"JSON lỗi ở dòng {ex.lineno}, cột {ex.colno}: {ex.msg}. Bảo AI: 'trả lại JSON hợp lệ, không chú thích'.") from ex


def validate(cfg, profile=None):
    """→ Report. errors = phải sửa mới render được; warnings = nên sửa; law = cảnh báo luật quảng cáo."""
    cat = catalog()
    R = Report()
    prof = profiles().get(profile or "", {})
    speed = float((cfg.get("tts") or {}).get("speed") or prof.get("tts", {}).get("speed", 1.0))

    hd = cfg.get("header") or {}
    if not hd.get("line1"):
        R.e("header", "thiếu header.line1 (tiêu đề cố định trên màn hình, dòng 1)")
    for k in ("line1", "line2"):
        if len(hd.get(k) or "") > 22:
            R.w(f"header.{k}", f"dài {len(hd[k])} ký tự, nên ≤ 22 để không xuống dòng")

    beats = cfg.get("beats")
    if not isinstance(beats, list) or not beats:
        R.e("beats", "thiếu mảng beats (lời đọc)")
        beats = []
    ids, total = [], 0.1
    starts = {}
    for i, b in enumerate(beats):
        where = f"beats[{i}]"
        bid = b.get("id")
        if not bid or not BEAT_ID.match(str(bid)):
            R.e(where, f"id \"{bid}\" không hợp lệ (chữ thường không dấu, số, gạch dưới; vd hook, t1, ask)")
        elif bid in ids:
            R.e(where, f"id \"{bid}\" bị trùng")
        ids.append(bid)
        txt = (b.get("text") or "").strip()
        if not txt:
            R.e(where, "text trống")
            continue
        if re.search(r"\d", txt):
            R.w(f"beat {bid}", "text có chữ số → giọng đọc dễ sai; viết số bằng chữ trong text, để chữ số ở sub")
        if re.search(r"[A-Z]{2,}", txt) and not b.get("sub"):
            R.w(f"beat {bid}", "text có chữ viết tắt (vd BMI) → viết cách đọc trong text (\"bi em ai\"), giữ chữ gốc ở sub")
        if re.match(r"(?i)^(một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)\s*[,.:]", txt):
            R.w(f"beat {bid}", "mở câu bằng 1 chữ số đứng riêng (\"Hai, …\"): giọng hay nuốt mất → viết \"Thói quen thứ hai là…\" / \"Việc thứ hai là…\"")
        n = syllables(txt)
        if n > 26:
            R.w(f"beat {bid}", f"câu dài {n} chữ, nên ≤ 20 (dễ đọc, phụ đề gọn)")
        d = est_beat(txt, speed)
        starts[bid] = total
        total += d + float(b.get("pause", 0.25))
    total += 0.6
    if beats:
        h = (beats[0].get("text") or "").strip()
        if syllables(h) > 14:
            R.w("hook", f"câu mở {syllables(h)} chữ, nên ≤ 12 (đọc xong trong ~2 giây)")
        if re.match(r"(?i)^bạn đang", h):
            R.w("hook", "mở bằng \"Bạn đang…\": giọng hay nuốt 2 chữ đầu → dùng \"Có phải bạn…\"")
        if re.match(r"(?i)^(vì sao|tại sao)", h):
            R.w("hook", "không mở bằng \"Vì sao/Tại sao\": mở bằng câu hỏi chạm nỗi đau hoặc con số")
    # mạch lời: từ nối, lý do, ví dụ
    body = [b for b in beats[1:] if b.get("id") != "ask" and (b.get("text") or "").strip()]
    if len(body) >= 5:
        low = [" " + (b.get("text") or "").lower() + " " for b in body]
        linked = sum(1 for x in low if any(" " + c + " " in x[:40] or x.startswith(" " + c) for c in CONNECT))
        if linked < 0.4 * len(body):
            R.w("mạch lời", f"chỉ {linked}/{len(body)} câu có từ nối (thật ra, nhưng, vì, nên, ví dụ, giống như…): lời dễ bị rời rạc")
        if not any(re.search(r"\b(vì|bởi|do đó|nên|cho nên|thế nên|chính vì)\b", x) for x in low):
            R.w("mạch lời", "không có câu nào giải thích lý do (vì / nên / bởi vì): nêu điều gì phải nói vì sao")
        if not any(re.search(r"(ví dụ|giống như|giống|như là|tưởng tượng|chẳng hạn|cũng như|bằng cỡ|bằng khoảng)", x) for x in low):
            R.w("mạch lời", "không có ví dụ / so sánh đời thường (ví dụ, giống như, hãy tưởng tượng…)")
        jar = sorted({w for w in JARGON for x in low if w in x})
        if jar:
            R.w("dễ hiểu", f"có thuật ngữ khó: {', '.join(jar)} → thay bằng từ đời thường hoặc giải thích ngay bằng ví dụ")
    if beats and not (25 <= total <= 75):
        R.w("độ dài", f"ước lượng {total:.0f} giây (nên 40–60 giây)")

    # ---- mốc thời gian ----
    beat_set = set(ids)
    order = {b: i for i, b in enumerate(ids)}

    def chk_at(where, a, base_beat=None):
        if isinstance(a, (int, float)):
            return
        if not isinstance(a, str):
            R.e(where, f"mốc {a!r} phải là chuỗi hoặc số giây")
            return
        s = a.strip()
        if s.startswith("cue:"):
            w, _, fb = s[4:].partition("|")
            w = w.strip()
            from_beat = None
            if fb:
                m = AT_RE.match(fb.strip())
                if not m or (m.group(1) and m.group(1) not in beat_set):
                    R.e(where, f"mốc dự phòng \"{fb}\" trong \"{a}\" không trỏ tới beat có thật")
                    return
                from_beat = m.group(1)
            from_beat = from_beat or base_beat
            k0 = order.get(from_beat, 0)
            if w and not any(w in shown(b) for b in beats[k0:]):
                R.w(where, f"không thấy chữ \"{w}\" trong phụ đề từ beat {from_beat or ids[0]} trở đi (phân biệt hoa/thường) → sẽ dùng mốc dự phòng")
            return
        m = AT_RE.match(s)
        if not m:
            R.e(where, f"mốc \"{a}\" sai dạng (đúng: \"beat\", \"beat+0.5\", \"beat.end-0.2\", \"+0.4\", \"cue:chữ|beat+1\")")
        elif m.group(1) and m.group(1) not in beat_set:
            R.e(where, f"mốc \"{a}\" trỏ tới beat \"{m.group(1)}\" không có")

    def chk_color(where, v):
        if v is None or (isinstance(v, str) and (v in cat["colors"] or HEX.match(v))):
            return
        R.w(where, f"màu \"{v}\" lạ (dùng: {', '.join(cat['colors'])} hoặc #mã)")

    scenes = cfg.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        R.e("scenes", "thiếu mảng scenes (hình)")
        scenes = []
    prev_t = -1
    scene_t = []
    for si, sc in enumerate(scenes):
        W = f"scenes[{si}]"
        at = sc.get("at")
        if at is None:
            R.e(W, "thiếu at (beat bắt đầu cảnh)")
            continue
        chk_at(W + ".at", at)
        m = AT_RE.match(str(at)) if isinstance(at, str) else None
        sb = m.group(1) if m else None
        t0 = starts.get(sb, prev_t) if sb else prev_t
        if si == 0 and sb and ids and sb != ids[0]:
            R.e(W, f"cảnh đầu phải bắt đầu ở beat đầu \"{ids[0]}\" (khung 0 = ảnh bìa)")
        if sb and t0 < prev_t:
            R.e(W, f"cảnh bắt đầu ở \"{at}\" sớm hơn cảnh trước: cảnh phải theo thứ tự lời đọc")
        prev_t = t0
        scene_t.append(t0)
        if sc.get("layout") and sc["layout"] not in cat["layouts"]:
            R.e(W, f"layout \"{sc['layout']}\" không có (dùng: {', '.join(cat['layouts'])})")
        chk_color(W + ".titleColor", sc.get("titleColor"))
        bt = sc.get("bottom")
        if isinstance(bt, dict):
            chk_color(W + ".bottom.color", bt.get("color"))
            if bt.get("at") is not None:
                chk_at(W + ".bottom.at", bt["at"], sb)
        if isinstance(bt, str) and len(bt) > 30:
            R.w(W + ".bottom", f"chip đáy dài {len(bt)} ký tự, nên ≤ 28")
        items = sc.get("items") or []
        if not items and not sc.get("title"):
            R.w(W, "cảnh không có hình nào")
        if len(items) > 6:
            R.w(W, f"{len(items)} phần tử trong 1 cảnh: rối mắt, nên ≤ 5")
        slots = len(cat_layout_slots(sc.get("layout")))
        n_auto = 0
        for ii, it in enumerate(items):
            Wi = f"{W}.items[{ii}]"
            t = it.get("t")
            spec = cat["map"].get(t)
            if not spec:
                R.e(Wi, f"loại \"{t}\" không có trong thư viện (dùng: {', '.join(cat['map'])})")
                continue
            Wi = f"{Wi}({t})"
            if it.get("pos") is not None and it["pos"] not in cat["positions"]:
                R.e(Wi, f"pos \"{it['pos']}\" không có (dùng: {', '.join(cat['positions'])})")
            if t != "wire" and it.get("pos") is None and (it.get("x") is None or it.get("y") is None):
                n_auto += 1
            for k in ("x", "y"):
                if it.get(k) is not None and not isinstance(it[k], (int, float)):
                    R.e(Wi, f"{k} phải là số")
            if isinstance(it.get("x"), (int, float)) and not (-50 <= it["x"] <= 1050):
                R.w(Wi, f"x = {it['x']} ra ngoài ô (0–1000)")
            if isinstance(it.get("y"), (int, float)) and not (-50 <= it["y"] <= 960):
                R.w(Wi, f"y = {it['y']} ra ngoài ô (0–922)")
            P = spec["params"]
            for k, ps in P.items():
                if ps.get("required") and it.get(k) is None and k not in (it.get("anim") or {}):
                    R.e(Wi, f"thiếu {k} ({ps.get('desc', ps['type'])})")
            base_keys = {"t", "x", "y", "pos", "at", "until", "sfx", "thumb", "times", "anim", "set", "fx", "bob", "mascot"}
            for k, v in it.items():
                if k in base_keys:
                    continue
                ps = P.get(k)
                if not ps:
                    R.w(Wi, f"tham số \"{k}\" không dùng được, sẽ bị bỏ qua")
                    continue
                ty = ps["type"]
                if ty == "enum" and v not in ps["values"]:
                    R.e(Wi, f"{k} = \"{v}\" sai (chọn: {', '.join(ps['values'])})")
                elif ty == "number" and not isinstance(v, (int, float)):
                    R.e(Wi, f"{k} phải là số")
                elif ty == "number" and (("min" in ps and v < ps["min"]) or ("max" in ps and v > ps["max"])):
                    R.w(Wi, f"{k} = {v} ngoài khoảng {ps.get('min')}–{ps.get('max')}")
                elif ty == "color":
                    chk_color(f"{Wi}.{k}", v)
                elif ty == "time":
                    chk_at(f"{Wi}.{k}", v, sb)
            if it.get("at") is not None:
                chk_at(Wi + ".at", it["at"], sb)
            if it.get("until") is not None:
                chk_at(Wi + ".until", it["until"], sb)
            for k, v in (it.get("anim") or {}).items():
                if k not in P or not P[k].get("anim"):
                    R.w(Wi, f"anim.{k}: tham số này không chạy số được")
                if not (isinstance(v, list) and len(v) == 4):
                    R.e(Wi, f"anim.{k} phải là [mốc đầu, mốc cuối, giá trị đầu, giá trị cuối]")
                    continue
                chk_at(f"{Wi}.anim.{k}", v[0], sb)
                chk_at(f"{Wi}.anim.{k}", v[1], sb)
            for k, lst in (it.get("set") or {}).items():
                if not isinstance(lst, list) or not all(isinstance(x, list) and len(x) == 2 for x in lst):
                    R.e(Wi, f"set.{k} phải là [[mốc, giá trị], …]")
                    continue
                for a, val in lst:
                    chk_at(f"{Wi}.set.{k}", a, sb)
                    if k in P and P[k]["type"] == "enum" and val not in P[k]["values"]:
                        R.e(Wi, f"set.{k}: \"{val}\" sai (chọn: {', '.join(P[k]['values'])})")
            for f in it.get("fx") or []:
                if not (isinstance(f, list) and len(f) == 2 and f[1] in cat["fx"]):
                    R.e(Wi, f"fx phải là [[mốc, \"bounce|shake|zoom\"], …], gặp {f!r}")
                else:
                    chk_at(Wi + ".fx", f[0], sb)
            sfx = it.get("sfx")
            if isinstance(sfx, str) and sfx not in cat["sfx"]:
                R.w(Wi, f"sfx \"{sfx}\" lạ (dùng: {', '.join(cat['sfx'])})")
            if t == "chip" and len(str(it.get("text", ""))) > 30:
                R.w(Wi, f"chip dài {len(it['text'])} ký tự, nên ≤ 28")
            if t == "tile" and isinstance(it.get("size"), (int, float)) and it["size"] < 180:
                R.w(Wi, "tile size < 180 nhìn nhỏ trên điện thoại, nên ≥ 190")
        if n_auto > slots:
            R.w(W, f"{n_auto} phần tử không có x/y nhưng layout \"{sc.get('layout') or 'one'}\" chỉ có {slots} ô → các phần tử dư chồng lên ô cuối")
    # đổi hình đủ nhanh
    for i, t0 in enumerate(scene_t):
        t1 = scene_t[i + 1] if i + 1 < len(scene_t) else total
        if t1 - t0 > 9:
            R.w(f"scenes[{i}]", f"cảnh dài ~{t1 - t0:.0f} giây: nên đổi hình hoặc thêm phần tử mỗi 3–5 giây")

    for i, x in enumerate(cfg.get("capHl") or []):
        if not (isinstance(x, list) and len(x) == 2):
            R.e(f"capHl[{i}]", "phải là [cụm từ, màu]")
            continue
        chk_color(f"capHl[{i}]", x[1])
        ph = x[0].lower()
        if not any(ph in shown(b).lower() for b in beats):
            R.w(f"capHl[{i}]", f"không thấy \"{x[0]}\" trong phụ đề")
    note = cfg.get("note")
    if note:
        chk_at("note.at", note.get("at", 0))
    for i, s in enumerate(cfg.get("sfx") or []):
        if not (isinstance(s, list) and len(s) >= 2):
            R.e(f"sfx[{i}]", "phải là [mốc, tên tiếng, âm lượng?]")
            continue
        chk_at(f"sfx[{i}]", s[0])

    check_meta(cfg.get("meta"), R, prof)
    check_law(cfg, R)
    # ảnh bìa đa dạng: không trùng tổ hợp hình + bố cục với các tập gần đây
    parts, side = opening_sig(cfg)
    if parts and not any(p_.startswith("pose") for p_ in parts) and "body" in parts:
        R.w("scenes[0]", "ảnh bìa dùng \"body\" đứng: cân nhắc \"pose\" đúng hành động của chủ đề cho đa dạng")
    for ep_, slug_, parts_, side_ in recent_openings(profile, n=4):
        if ep_ == cfg.get("ep"):
            continue
        if parts_ == parts and side_ == side:
            R.w("scenes[0]", f"ảnh bìa giống hệt tập {ep_} ({' + '.join(parts)}, nhân vật {side or '-'}): đổi hình chính hoặc bố cục")
            break
    return R


def cat_layout_slots(name):
    # phải khớp LAYOUTS trong src/engine.tsx
    L = {"one": 1, "two": 2, "three": 3, "hero-left": 5, "hero-right": 5, "grid": 4, "top-bottom": 2, "stack": 4}
    return range(L.get(name or "one", 1))


def check_meta(meta, R, prof):
    if not meta:
        R.w("meta", "chưa có meta (title, description, tags, fb_description): trang Output sẽ tự soạn bản nháp")
        return
    t = meta.get("title") or ""
    if len(t) > 100:
        R.w("meta.title", f"{len(t)} ký tự, phải ≤ 100")
    suf = (prof.get("upload") or {}).get("titleSuffix")
    if suf and suf not in t:
        R.w("meta.title", f"thiếu \"{suf}\" (dạng: Tiêu Đề Viết Hoa {suf} #ChuDe #GiamCanKhoaHoc #YTShorts)")
    if t and "#YTShorts" not in t:
        R.w("meta.title", "thiếu #YTShorts ở cuối")
    tags = meta.get("tags") or []
    if tags and not (5 <= len(tags) <= 15):
        R.w("meta.tags", f"{len(tags)} thẻ, nên 5–15")
    for x in tags:
        if x.startswith("#") or (" " not in x and not re.search(r"[à-ỹđ]", x)):
            R.w("meta.tags", f"\"{x}\" không giống cụm từ khóa người xem gõ (có dấu, có khoảng trắng, không #)")
            break
    fb = meta.get("fb_description") or ""
    nh = len(re.findall(r"#\w+", fb))
    if fb and (len(fb) >= 400 or nh > 3):
        R.w("meta.fb_description", f"{len(fb)} ký tự, {nh} hashtag (cần < 400, ≤ 3)")


def check_law(cfg, R):
    texts = []
    for b in cfg.get("beats") or []:
        texts.append((f"beat {b.get('id')}", f"{b.get('text', '')} {b.get('sub', '')}"))
    for i, sc in enumerate(cfg.get("scenes") or []):
        bits = [sc.get("title") or "", sc["bottom"] if isinstance(sc.get("bottom"), str) else (sc.get("bottom") or {}).get("text", "")]
        bits += [str(it.get("text") or it.get("label") or "") for it in sc.get("items") or []]
        texts.append((f"scenes[{i}]", " ".join(bits)))
    meta = cfg.get("meta") or {}
    texts.append(("meta", " ".join(str(meta.get(k, "")) for k in ("title", "description", "fb_description"))))
    for where, txt in texts:
        low = txt.lower()
        for pat, why in LAW:
            m = re.search(pat, low)
            if m:
                R.law.append(f"{where}: \"{m.group(0).strip()}\" — {why}")


def fix_prompt(cfg, rep):
    """đoạn văn gửi lại cho AI để sửa"""
    lines = ["Kịch bản JSON bạn vừa viết còn các lỗi sau. Sửa hết rồi trả lại TOÀN BỘ JSON (chỉ JSON, không giải thích):", ""]
    lines += [f"- [LỖI] {x}" for x in rep.errors]
    lines += [f"- [LUẬT QC] {x}" for x in rep.law]
    lines += [f"- [NÊN SỬA] {x}" for x in rep.warnings]
    return "\n".join(lines)


# ------------------------------------------------------------------ timeline ước lượng (xem trước, chưa đọc giọng)
def fake_timeline(cfg, speed=1.0, lead=0.1, gap=0.25, tail=0.6):
    t, beats, cues = lead, [], []
    for b in cfg.get("beats") or []:
        d = est_beat(b.get("text", ""), speed)
        beats.append({"id": b.get("id", "b"), "text": b.get("text", ""), "start": round(t, 3), "dur": round(d, 3)})
        words = shown(b).split()
        chunks = [words[i:i + 5] for i in range(0, len(words), 5)] or [[""]]
        tot = sum(len(" ".join(c)) for c in chunks) or 1
        ct = t
        for c in chunks:
            cd = d * len(" ".join(c)) / tot
            cues.append({"start": round(ct, 3), "end": round(ct + cd, 3), "text": " ".join(c)})
            ct += cd
        t += d + float(b.get("pause", gap))
    return {"duration": round(t + tail, 3), "beats": beats, "cues": cues}


# ------------------------------------------------------------------ prompt cho AI
def items_doc():
    cat = catalog()
    out = []
    for gk, gname in cat["groups"].items():
        out.append(f"\n[{gname}]")
        for it in cat["items"]:
            if it["group"] != gk:
                continue
            ps = []
            for k, p in it["params"].items():
                if k == "sc":
                    continue
                s = k + ("*" if p.get("required") else "")
                if p["type"] == "enum":
                    s += "=" + "|".join(p["values"])
                elif p["type"] == "time":
                    s += "=mốc"
                elif p["type"] in ("bool", "color", "list", "point"):
                    s += f"={p['type']}"
                elif p["type"] == "number" and "min" in p:
                    s += f"={p['min']}…{p['max']}"
                if p.get("anim"):
                    s += "~"
                ps.append(s)
            out.append(f"- {it['t']}: {it['name']} — {it['desc']}. Tham số: {', '.join(ps)}")
    return "\n".join(out)


def episode_doc(ep_row):
    if not ep_row:
        return "(không gắn tập trong kế hoạch)"
    keys = [("ep", "Tập"), ("title", "Chủ đề"), ("hook", "Hook gợi ý"), ("shapes", "Hình chính gợi ý"), ("origin", "Dẫn chứng gợi ý (chỉ dùng nếu kể được bằng 1 câu đời thường; tên/năm chỉ ghi ở note)"), ("ending", "Lời kêu gọi cuối (beat ask)"), ("outline", "Dàn ý chính (bám theo thứ tự này)"), ("audience", "Nhóm khách (nói đúng đời sống của họ)"), ("funnel", "Phễu"), ("leadTo", "Dẫn về"), ("date", "Ngày đăng"), ("next", "Tập sau (beat cuối \"next\": 1 câu nhá hàng bỏ lửng chủ đề này, chip \"TẬP SAU: …\")"), ("notes", "Ghi chú")]
    return "\n".join(f"- {n}: {ep_row[k]}" for k, n in keys if ep_row.get(k) not in (None, ""))



# ------------------------------------------------------------------ ảnh bìa đa dạng
def opening_sig(cfg):
    """chữ ký ảnh bìa: các hình chính (bỏ chip/txt/mũi tên) + vị trí nhân vật"""
    sc = (cfg.get("scenes") or [{}])[0]
    parts, side = [], ""
    for it in sc.get("items", []):
        t = it.get("t")
        if t in ("chip", "txt", "arrow", "wire", "cross", "tick", "sparkle", "ring", "inflame"):
            continue
        name = t + (":" + str(it.get("act") or it.get("kind") or "") if (it.get("act") or it.get("kind")) else "")
        parts.append(name)
        if t in ("body", "pose") and not side:
            x = it.get("x", 500)
            side = "trái" if x < 400 else ("phải" if x > 600 else "giữa")
    return tuple(sorted(parts)), side


def recent_openings(profile_id, exclude_slug=None, n=6):
    """ảnh bìa các tập đã có của hồ sơ (mới nhất trước)"""
    d = os.path.join(ROOT, "projects")
    rows = []
    for s in os.listdir(d) if os.path.isdir(d) else []:
        f = os.path.join(d, s, "project.json")
        if s.startswith("_") or s == exclude_slug or not os.path.exists(f):
            continue
        try:
            p = json.load(open(f, encoding="utf-8"))
        except Exception:  # noqa: BLE001
            continue
        if profile_id and p.get("profile") != profile_id:
            continue
        parts, side = opening_sig(p.get("cfg") or {})
        rows.append((p.get("ep") or 0, s, parts, side))
    rows.sort(key=lambda r: -r[0])
    return rows[:n]


def openings_doc(profile_id):
    rows = recent_openings(profile_id)
    if not rows:
        return "- (chưa có tập nào)"
    return "\n".join(f"- Tập {ep}: {' + '.join(parts) or '(không hình)'}, nhân vật {side or 'không có'}" for ep, _, parts, side in rows)


def build_prompt(profile_id, content, ep_row=None):
    prof = profiles()[profile_id]
    cat = catalog()
    tpl = open(os.path.join(HERE, "prompt.md"), encoding="utf-8").read()
    ex = json.load(open(os.path.join(ROOT, "examples", "tap-05-thua-can-ngoai-hinh.json"), encoding="utf-8"))
    ex.pop("no_break", None)
    example = json.dumps(ex, ensure_ascii=False, separators=(",", ":"))
    up = prof.get("upload") or {}
    rep = {
        "{{SERIES}}": prof["name"],
        "{{PERSONA}}": prof.get("persona", ""),
        "{{TAG}}": prof["tag"],
        "{{TITLE_SUFFIX}}": up.get("titleSuffix", ""),
        "{{FB_SERIES}}": up.get("fbSeries", ""),
        "{{DESC_FOOTER}}": up.get("descFooter", ""),
        "{{ITEMS}}": items_doc(),
        "{{LAYOUTS}}": "\n".join(f"- {k}: {v}" for k, v in cat["layouts"].items()),
        "{{POSITIONS}}": ", ".join(cat["positions"]),
        "{{COLORS}}": ", ".join(cat["colors"]),
        "{{SFX}}": ", ".join(cat["sfx"]),
        "{{EPISODE}}": episode_doc(ep_row),
        "{{EP}}": str(ep_row["ep"]) if ep_row and ep_row.get("ep") is not None else "số tập",
        "{{EXAMPLE}}": example,
        "{{CONTENT}}": content,
        "{{RECENT_OPENINGS}}": openings_doc(profile_id),
    }
    for k, v in rep.items():
        tpl = tpl.replace(k, v)
    return tpl
