"""Kế hoạch tập + đưa video vào series (theo quy tắc startup/CLAUDE.md).

Kế hoạch:  plans/<hồ sơ>.json  {"profile", "episodes": [{ep, title, group, hook, shapes, origin, ending, slug, status, notes}]}
  trạng thái: idea → script → approved → rendered → in_series → posted   (studio tự nâng theo dự án; "posted" bấm tay)
Đưa vào series:
  1. ln -f out/<slug>.mp4  → <uploadRoot>/<dir>/NN-<slug>.mp4  (+ thumbnails/NN-<slug>.png)
     ln -f out/<slug>.mp4  → <motionOut>/<slug>.mp4  (để motion-video/tools/series_check.py soát được bản cũ/mới)
  2. tập NN đã có file khác → chuyển file cũ vào _da-thay-the/
  3. sao lưu videos.json rồi thêm/cập nhật mục (slug, file, thumbnail, title, description, hashtags, tags, fb_description, pinned_comment)
  4. chạy series_check.py <slug>
"""
import json
import os
import re
import shutil
import subprocess
import time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
STATUSES = ["idea", "script", "approved", "rendered", "in_series", "posted"]
STATUS_VI = {"idea": "Ý tưởng", "script": "Có kịch bản", "approved": "Đã duyệt", "rendered": "Đã render", "in_series": "Đã vào series", "posted": "Đã đăng"}


def settings():
    s = json.load(open(os.path.join(HERE, "settings.json"), encoding="utf-8"))
    loc = os.path.join(HERE, "settings.local.json")
    if os.path.exists(loc):
        s.update(json.load(open(loc, encoding="utf-8")))
    return s


def abspath(p):
    return p if os.path.isabs(p) else os.path.normpath(os.path.join(ROOT, p))


# ------------------------------------------------------------------ kế hoạch
def plan_path(prof_id, prof):
    return abspath(prof.get("plan") or f"plans/{prof_id}.json")


def load_plan(prof_id, prof):
    f = plan_path(prof_id, prof)
    if not os.path.exists(f):
        return {"profile": prof_id, "episodes": []}
    return json.load(open(f, encoding="utf-8"))


def save_plan(prof_id, prof, plan):
    f = plan_path(prof_id, prof)
    os.makedirs(os.path.dirname(f), exist_ok=True)
    tmp = f + ".tmp"
    json.dump(plan, open(tmp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    os.replace(tmp, f)


def bump(ep_row, status):
    """chỉ nâng trạng thái, không hạ (trừ khi đặt tay)"""
    cur = ep_row.get("status") or "idea"
    if STATUSES.index(status) > STATUSES.index(cur):
        ep_row["status"] = status


def sync_plan(prof_id, prof, projects):
    """nâng trạng thái tập theo dự án trong studio"""
    plan = load_plan(prof_id, prof)
    by_ep = {e["ep"]: e for e in plan["episodes"]}
    changed = False
    for p in projects:
        if p.get("profile") != prof_id or p.get("ep") is None or p["ep"] not in by_ep:
            continue
        e = by_ep[p["ep"]]
        before = (e.get("status"), e.get("slug"))
        if not e.get("slug") or e.get("status") in (None, "idea", "script"):
            e["slug"] = p["slug"]
        if e.get("slug") != p["slug"]:
            continue
        bump(e, "script")
        if p.get("approved"):
            bump(e, "approved")
        if p.get("output"):
            bump(e, "rendered")
        if p.get("published"):
            bump(e, "in_series")
        changed |= before != (e.get("status"), e.get("slug"))
    if changed:
        save_plan(prof_id, prof, plan)
    return plan


def import_markdown(md_path, upload_dir=None):
    """KE-HOACH-60-*.md (bảng | # | Chủ đề | Nhóm | Hook | Hình chính | Góc nguồn gốc | Kết |) → danh sách tập"""
    txt = open(md_path, encoding="utf-8").read()
    eps = {}
    for line in txt.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 7 and re.match(r"^\d{2}", cells[0]):
            n = int(cells[0][:2])
            eps[n] = {"ep": n, "title": re.sub(r"\s*\(bản .*?\)", "", cells[1]).strip(), "group": cells[2], "hook": cells[3],
                      "shapes": cells[4].replace("`", "").strip(), "origin": cells[5], "ending": cells[6], "status": "idea", "slug": "", "notes": ""}
            if "✅" in cells[0]:
                eps[n]["status"] = "in_series"
    # bảng tiến độ: | 05 | hc-thua-can-ngoai-hinh | ✅ … |
    for line in txt.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 3 and re.fullmatch(r"\d{2}", cells[0]) and cells[1]:
            n = int(cells[0])
            row = eps.setdefault(n, {"ep": n, "title": cells[2], "group": "", "hook": "", "shapes": "", "origin": "", "ending": "", "status": "idea", "slug": "", "notes": ""})
            row["slug"] = cells[1]
            if "✅" in cells[2]:
                row["status"] = "in_series"
            if "(" in cells[2]:
                row["notes"] = cells[2].replace("✅", "").strip()
    return [eps[k] for k in sorted(eps)]


# ------------------------------------------------------------------ đưa vào series
def series_dir(prof):
    return os.path.join(abspath(settings()["uploadRoot"]), prof["upload"]["dir"])


def draft_meta(cfg, prof, ep):
    """bản nháp khi AI chưa viết meta"""
    up = prof.get("upload") or {}
    title = (cfg.get("title") or "").strip()
    t = f"{title} {up.get('titleSuffix', '')} {up.get('chungChung', '#GiamCanKhoaHoc')} #YTShorts".strip()
    if len(t) > 100:
        t = f"{title[:100 - len(up.get('titleSuffix', '')) - 30].rstrip()}… {up.get('titleSuffix', '')} #YTShorts"
    body = " ".join((b.get("sub") or b.get("text", "")) for b in cfg.get("beats") or [])
    ask = next((b.get("sub") or b["text"] for b in reversed(cfg.get("beats") or []) if b.get("id") == "ask"), "")
    src = (cfg.get("note") or {}).get("text", "")
    desc = f"{body}\n\n{up.get('descFooter', '')}\n\n{src}\n\n#quanlycannang #giamcankhoahoc #shorts".strip()
    hook = (cfg.get("beats") or [{}])[0].get("sub") or (cfg.get("beats") or [{}])[0].get("text", "")
    fb = f"{hook}\n\n💬 {ask}\n\n{up.get('fbSeries', '')}\n\n#QuanLyCanNang #GiamCanKhoaHoc"
    return {"title": t, "description": desc, "hashtags": "#quanlycannang #giamcankhoahoc #shorts",
            "tags": ["giảm cân khoa học", "quản lý cân nặng"], "fb_description": fb[:399], "pinned_comment": ask}


def ln_force(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.lexists(dst):
        if os.path.exists(dst) and os.path.samefile(src, dst):
            return
        os.remove(dst)
    os.link(src, dst)


def publish(slug, project, prof, ep, meta, log=print):
    out_mp4 = os.path.join(ROOT, "out", slug + ".mp4")
    out_png = os.path.join(ROOT, "out", slug + "-thumb.png")
    if not os.path.exists(out_mp4):
        raise RuntimeError("Chưa có video out/" + slug + ".mp4: tạo video trước")
    if ep is None or str(ep).strip() == "":
        raise RuntimeError("Chưa có số tập")
    nn = f"{int(ep):02d}"
    d = series_dir(prof)
    if not os.path.isdir(os.path.dirname(d)):
        raise RuntimeError(f"Không thấy thư mục upload {os.path.dirname(d)} (sửa uploadRoot trong studio/settings.json)")
    os.makedirs(d, exist_ok=True)
    name = f"{nn}-{slug}"
    # tập NN đang là video khác → _da-thay-the/
    for f in os.listdir(d):
        if f.startswith(nn + "-") and f.endswith(".mp4") and f != name + ".mp4":
            os.makedirs(os.path.join(d, "_da-thay-the"), exist_ok=True)
            shutil.move(os.path.join(d, f), os.path.join(d, "_da-thay-the", f))
            log(f"↪ tập {nn} cũ {f} → _da-thay-the/")
    ln_force(out_mp4, os.path.join(d, name + ".mp4"))
    log(f"✓ link {prof['upload']['dir']}/{name}.mp4")
    thumb_rel = None
    if os.path.exists(out_png):
        thumb_rel = f"thumbnails/{name}.png"
        ln_force(out_png, os.path.join(d, thumb_rel))
        log(f"✓ link {prof['upload']['dir']}/{thumb_rel}")
    mo = settings().get("motionOut")
    if mo and os.path.isdir(abspath(mo)):
        ln_force(out_mp4, os.path.join(abspath(mo), slug + ".mp4"))

    # videos.json
    jf = os.path.join(d, "videos.json")
    entries = json.load(open(jf, encoding="utf-8")) if os.path.exists(jf) else []
    if os.path.exists(jf):
        bdir = os.path.join(ROOT, "cache", "videos-json-bak")
        os.makedirs(bdir, exist_ok=True)
        shutil.copy2(jf, os.path.join(bdir, f"{prof['upload']['dir']}-{time.strftime('%Y%m%d-%H%M%S')}.json"))
    entry = {"slug": name, "file": name + ".mp4"}
    if thumb_rel:
        entry["thumbnail"] = thumb_rel
    for k in ("title", "description", "hashtags", "tags", "fb_description", "pinned_comment"):
        if meta.get(k):
            entry[k] = meta[k]
    entries = [x for x in entries if x.get("file") != entry["file"] and not str(x.get("file", "")).startswith(nn + "-")] + [entry]
    entries.sort(key=lambda x: (int(m.group(1)) if (m := re.match(r"^(\d+)-", x.get("file", ""))) else 999, x.get("file", "")))
    tmp = jf + ".tmp"
    json.dump(entries, open(tmp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    os.replace(tmp, jf)
    log(f"✓ videos.json: mục {name}")

    # soát
    sc = settings().get("seriesCheck")
    check_out, ok = "(không chạy series_check: thiếu seriesCheck trong settings)", True
    if sc and os.path.exists(abspath(sc)):
        r = subprocess.run(["python3", abspath(sc), slug, name], cwd=os.path.dirname(os.path.dirname(abspath(sc))), capture_output=True, text=True)
        check_out = (r.stdout + r.stderr).strip()
        ok = r.returncode == 0
        log(check_out)
    return {"dir": d, "file": os.path.join(d, name + ".mp4"), "ep": int(ep), "entry": entry, "check": check_out, "ok": ok}


if __name__ == "__main__":
    import sys
    if len(sys.argv) >= 3 and sys.argv[1] == "import-md":
        # python3 studio/series.py import-md <KE-HOACH.md> <hồ sơ> [số tập tối đa]
        sys.path.insert(0, HERE)
        import check
        prof_id = sys.argv[3]
        prof = check.profiles()[prof_id]
        eps = import_markdown(sys.argv[2])
        if len(sys.argv) > 4:
            eps = [e for e in eps if e["ep"] <= int(sys.argv[4])]
        old = load_plan(prof_id, prof)
        keep = {e["ep"]: e for e in old.get("episodes", [])}
        for e in eps:  # giữ trạng thái / ghi chú đã có
            if e["ep"] in keep:
                for k in ("status", "slug", "notes"):
                    if keep[e["ep"]].get(k) and STATUSES.index(keep[e["ep"]].get("status", "idea")) >= STATUSES.index(e["status"]):
                        e[k] = keep[e["ep"]][k]
        save_plan(prof_id, prof, {"profile": prof_id, "source": os.path.relpath(sys.argv[2], ROOT), "episodes": eps})
        print(f"→ {plan_path(prof_id, prof)}: {len(eps)} tập")
    else:
        print(__doc__)
