// Bộ dựng video Cân Nặng từ KỊCH BẢN JSON THUẦN (không có code, AI nào cũng viết được).
// Gốc: motion-video/src/lib/cardCfg.tsx (makeCardVideo, bố cục "reels"), đổi:
//   dyn (hàm)      → anim { prop: [từ, đến, v0, v1] }  và  set { prop: [[mốc, giá trị], …] }
//   el (code riêng) → bỏ; hiệu ứng hay thì thành loại phần tử mới trong thư viện (inflame, sparkle, ring…)
//   x/y tay        → có thể bỏ trống: scene.layout xếp phần tử vào khung; hoặc pos: "left" | "right" | …
//   màu hex        → được viết tên màu: "red" "green" "blue" "accent" "amber" "pink" …
// Ô ảo mỗi cảnh: 1000 x 922, tâm (500, 461). Tiêu đề cảnh ở y 60, chip đáy ở y 860.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useVideoConfig } from "remotion";
import { SANS, Timeline, kf, useTime } from "./lib/kit";
import { timing, Sfx, setSoftPop } from "./lib/scene";
import * as K from "./lib/canvasCard";
import * as WG from "./lib/weight";
import * as W2 from "./lib/weight2";

const { CC, ANTON, Pop } = K;

export type At = number | string;
export type Item = { t: string; [k: string]: any };
export type Scene = {
  at: At;
  layout?: string;
  title?: string;
  /** màu nền cho [cụm] trong tiêu đề */
  titleColor?: string;
  titleSize?: number;
  bottom?: string | { text: string; at?: At; color?: string; size?: number; fx?: string };
  items?: Item[];
  pos?: [number, number];
  cam?: { dx?: number; dy?: number; s?: number };
  zoom?: [At, { dx?: number; dy?: number; s?: number }][];
  whoosh?: boolean | number;
};
export type VideoCfg = {
  ep?: number;
  header: { line1: string; line2?: string; idle?: string; size?: number };
  note?: { text: string; at: At };
  capHl?: [string, string][];
  sfx?: [At, string, number?][];
  move?: number;
  scenes: Scene[];
};
export type BrandBody = {
  tag: string;
  mascot?: { bow?: string; shirt?: string; gender?: "f" | "m" };
  music?: { file: string; from?: number; volume?: number } | null;
};

export const COLORS: Record<string, string> = {
  red: CC.red,
  green: "#16a34a",
  blue: CC.blue,
  accent: K.BLUE_THEME.accent,
  teal: CC.teal,
  purple: CC.purple,
  cyan: CC.cyan,
  amber: "#f59e0b",
  orange: "#f97316",
  pink: "#ff4d6d",
  yellow: "#ffd43b",
  ink: CC.ink,
  gray: CC.gray,
  white: "#ffffff",
};
export const col = (c: any) => (typeof c === "string" && COLORS[c] ? COLORS[c] : c);
const COLOR_KEYS = new Set(["color", "shirt", "bow", "hl"]);

/** vị trí đặt tên (toạ độ trong ô 1000x922) */
export const POS: Record<string, [number, number]> = {
  top: [500, 60],
  center: [500, 470],
  left: [270, 480],
  right: [740, 480],
  "top-left": [270, 260],
  "top-right": [740, 260],
  "bottom-left": [270, 700],
  "bottom-right": [740, 700],
  bottom: [500, 860],
};
/** khung bố cục: phần tử KHÔNG có x/y/pos được xếp lần lượt vào các ô [x, y, sc?] */
export const LAYOUTS: Record<string, [number, number, number?][]> = {
  one: [[500, 470, 1.25]],
  two: [[270, 480, 1], [740, 480, 1]],
  three: [[180, 430, 0.85], [500, 430, 0.85], [820, 430, 0.85]],
  "hero-left": [[290, 480, 1.05], [730, 300], [730, 440], [730, 580], [730, 720]],
  "hero-right": [[710, 480, 1.05], [270, 300], [270, 440], [270, 580], [270, 720]],
  grid: [[270, 300, 0.8], [730, 300, 0.8], [270, 640, 0.8], [730, 640, 0.8]],
  "top-bottom": [[500, 330, 1], [500, 700, 1]],
  stack: [[500, 220], [500, 380], [500, 540], [500, 700]],
};
/** loại phần tử không đặt theo x/y (không nhận ô bố cục) */
const NO_SLOT = new Set(["wire"]);
/** phần tử chỉ là chữ: không tự phát tiếng pop */
const QUIET = new Set(["txt", "wire"]);

const REELS_K = 0.9;
const REELS_VW = 1000;
const REELS_VH = 922;
const REELS_BOX = { x: 0, y: 306, w: 1080, h: 984 };
const THUMB_UNTIL = 1 / 30;
const COL_GAP = 1500;
const ROW_GAP = 1400;

type Ctx = { t: number; thumb: boolean; S: (a: At) => number };

// ------------------------------------------------------------------ chuẩn bị (1 lần)
const prepare = (tl: Timeline, cfg: VideoCfg, brand: BrandBody) => {
  const { T } = timing(tl);
  const M = cfg.move ?? 0.4;
  const CX = REELS_VW / 2;
  const CY = REELS_VH / 2;

  const res = (a: At, base: number): number => {
    if (typeof a === "number") return a;
    const s = String(a).trim();
    if (s.startsWith("cue:")) {
      const [w, fb] = s.slice(4).split("|");
      const from = fb ? res(fb.replace(/[+-][\d.]+$/, ""), base) : base;
      try {
        return T.cue(w.trim(), from);
      } catch {
        return fb ? res(fb, base) : base + 0.3;
      }
    }
    const m = s.match(/^([A-Za-z_][\w-]*?)?(\.end)?\s*([+-]\s*[\d.]+)?$/);
    if (!m) return base;
    const off = m[3] ? parseFloat(m[3].replace(/\s/g, "")) : 0;
    if (!m[1]) return base + off;
    try {
      return (m[2] ? T.end(m[1]) : T.start(m[1])) + off;
    } catch {
      return base + off; // beat không có: không làm hỏng render (trình kiểm tra đã báo)
    }
  };

  // ---- mở rộng cảnh: tiêu đề, chip đáy, ô bố cục, tên màu, linh vật ----
  const scenes = cfg.scenes.map((sc) => {
    const items: Item[] = [];
    if (sc.title) items.push({ t: "txt", at: "+0.05", x: 500, y: 60, w: 960, size: sc.titleSize ?? 64, text: sc.title, ...(sc.titleColor ? { hl: col(sc.titleColor) } : {}), sfx: false });
    const slots = (sc.layout && LAYOUTS[sc.layout]) || LAYOUTS.one;
    let si = 0;
    for (const raw of sc.items ?? []) {
      const it: Item = { ...raw };
      for (const k of Object.keys(it)) if (COLOR_KEYS.has(k)) it[k] = col(it[k]);
      if ((it.t === "body" || it.t === "pose") && it.mascot !== false && brand.mascot) {
        for (const [k, v] of Object.entries(brand.mascot)) if (it[k] === undefined) it[k] = v;
      }
      delete it.mascot;
      if (typeof it.pos === "string" && POS[it.pos]) {
        [it.x, it.y] = POS[it.pos];
      } else if (!NO_SLOT.has(it.t) && (it.x === undefined || it.y === undefined)) {
        const s = slots[Math.min(si, slots.length - 1)];
        si++;
        it.x = it.x ?? s[0];
        it.y = it.y ?? s[1];
        if (s[2] !== undefined && it.sc === undefined) it.sc = s[2];
      }
      delete it.pos;
      items.push(it);
    }
    if (sc.bottom) {
      const b = typeof sc.bottom === "string" ? { text: sc.bottom } : sc.bottom;
      items.push({ t: "chip", at: b.at ?? "+0.8", x: 500, y: 860, text: b.text, size: b.size ?? 52, dark: true, color: col(b.color ?? "accent"), fx: b.fx ? [[b.at ?? "+0.8", b.fx]] : undefined });
    }
    // wire: from/to có thể là "#chỉ-số" (tâm phần tử thứ i trong items) hoặc tên vị trí
    const user = items.filter((x) => !(x.t === "txt" && x.y === 60));
    for (const it of items) {
      if (it.t !== "wire") continue;
      const pt = (v: any): [number, number] => {
        if (Array.isArray(v)) return v as [number, number];
        if (typeof v === "string" && v.startsWith("#")) {
          const o = user[parseInt(v.slice(1), 10)];
          if (o && typeof o.x === "number") return [o.x, o.y];
        }
        if (typeof v === "string" && POS[v]) return POS[v];
        return [CX, CY];
      };
      it.from = pt(it.from);
      it.to = pt(it.to);
      it.color = col(it.color);
    }
    return { ...sc, items };
  });

  // ---- ô + camera ----
  const cells = scenes.map((sc, i) => {
    const [cx, row] = sc.pos ?? [Math.floor(i / 2) % 2 === 0 ? i % 2 : 1 - (i % 2), Math.floor(i / 2)];
    const ox = cx * COL_GAP;
    const oy = row * ROW_GAP;
    const start = res(sc.at, 0);
    const cam = (o?: Scene["cam"]): K.CCam => ({ x: CX + ox + (o?.dx ?? 0), y: CY + oy + (o?.dy ?? 0), s: o?.s ?? 1 });
    return { sc, ox, oy, start, cam, base: cam(sc.cam) };
  });
  const changes: [number, K.CCam][] = [];
  cells.forEach((c, i) => {
    if (i > 0) changes.push([c.start, c.base]);
    for (const [a, o] of c.sc.zoom ?? []) changes.push([res(a, c.start), c.cam({ ...c.sc.cam, ...o })]);
  });
  changes.sort((a, b) => a[0] - b[0]);
  const CAM: [number, K.CCam][] = cells.length ? [[0, cells[0].base]] : [[0, { x: CX, y: CY, s: 1 }]];
  let cur = CAM[0][1];
  for (const [tt, cam] of changes) {
    CAM.push([tt, cur], [tt + M, cam]);
    cur = cam;
  }

  // ---- tiếng ----
  const sounds: [number, string, number][] = [];
  cells.forEach((c, i) => {
    if (i > 0 && c.sc.whoosh !== false) sounds.push([c.start, "whoosh", typeof c.sc.whoosh === "number" ? c.sc.whoosh : 0.3]);
    for (const it of c.sc.items) {
      const at = res(it.at ?? "+0", c.start);
      if (it.sfx === false) continue;
      if (it.sfx === undefined) {
        if (!QUIET.has(it.t) && at > c.start + 0.25) sounds.push([at, "pop", 0.3]);
        continue;
      }
      const [src, vol] = typeof it.sfx === "string" ? [it.sfx, 0.3] : it.sfx;
      sounds.push([at, src, vol]);
    }
  });
  for (const [a, src, vol] of cfg.sfx ?? []) sounds.push([res(a, 0), src, vol ?? 0.3]);
  return { res, cells, CAM, sounds };
};

// ------------------------------------------------------------------ thân video (không gồm màn mở/kết)
export const Body: React.FC<{ slug: string; tl: Timeline; cfg: VideoCfg; brand: BrandBody }> = ({ slug, tl, cfg, brand }) => {
  const P = useMemo(() => prepare(tl, cfg, brand), [tl, cfg, brand]);
  const { res, cells, CAM, sounds } = P;
  const t = useTime();
  const { durationInFrames, fps } = useVideoConfig();
  const thumb = t < THUMB_UNTIL;
  setSoftPop(false);
  const cam = thumb || !cells.length ? CAM[0][1] : K.camAt(t, CAM);

  const nodes: React.ReactNode[] = [];
  cells.forEach((cell, si) => {
    const { ox, oy, start } = cell;
    const C: Ctx = { t, thumb, S: (a) => res(a, start) };
    cell.sc.items.forEach((it, ii) => {
      const first = thumb && si === 0 && it.thumb !== false;
      let at = res(it.at ?? "+0", start);
      let until = it.until !== undefined ? res(it.until, start) : undefined;
      if (first) {
        at = -1;
        until = undefined;
      }
      const key = `${si}-${ii}`;
      const node = renderItem(it, { ox, oy, at, until, key, first }, C);
      if ((it.fx || it.bob) && !thumb && typeof it.x === "number") {
        const px = it.x + ox;
        const py = it.y + oy;
        let ty = it.bob ? 10 * Math.sin(t * 2.2 + si) : 0;
        let rot = 0;
        let scl = 1;
        for (const [a, kind] of it.fx ?? []) {
          const d = t - res(a, start);
          if (d < 0 || d > 0.7) continue;
          const env = 1 - d / 0.7;
          if (kind === "bounce") ty -= 70 * Math.abs(Math.sin(d * Math.PI * 2.8)) * env;
          if (kind === "shake") rot += 7 * Math.sin(d * 42) * env;
          if (kind === "zoom") scl *= 1 + 0.18 * Math.sin(Math.min(1, d / 0.7) * Math.PI);
        }
        nodes.push(
          <div key={`fx-${key}`} style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: `${px}px ${py}px`, transform: `translateY(${ty}px) rotate(${rot}deg) scale(${scl})` }}>
            {node}
          </div>,
        );
      } else nodes.push(node);
    });
  });

  const music = brand.music;
  const endF = durationInFrames;
  return (
    <AbsoluteFill>
      <K.ThemeProvider value={K.BLUE_THEME}>
        {slug ? <Audio src={staticFile(`${slug}/voice.wav`)} /> : null}
        {music ? (
          <Audio
            src={staticFile(music.file)}
            trimBefore={Math.round((music.from ?? 0) * fps)}
            volume={(f) => (music.volume ?? 0.07) * interpolate(f, [0, 0.8 * fps, endF - 1.8 * fps, endF], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        ) : null}
        <K.Backdrop drift glow={false} tone="cool" />
        <K.CanvasCard cam={cam} box={REELS_BOX} bare vw={REELS_BOX.w / REELS_K} fade={26}>
          {nodes}
        </K.CanvasCard>
        <K.HeaderBlock tag={brand.tag} line1={cfg.header.line1} line2={cfg.header.line2} size={cfg.header.size ?? 72} top={80} tagSize={32} />
        <K.ReelsCaption cues={tl.cues} hide={thumb} idleText={thumb ? cfg.header.idle ?? "" : ""} size={70} hl={(cfg.capHl ?? []).map(([w, c]) => [w, col(c)] as [string, string])} top={1300} />
        {thumb && cfg.ep !== undefined ? (
          <div style={{ position: "absolute", left: 660, top: 1000, transform: "rotate(-6deg)", background: CC.red, color: "#fff", fontFamily: ANTON, fontSize: 64, padding: "6px 26px 10px", borderRadius: 14, boxShadow: "0 10px 24px rgba(180,20,30,0.35)", border: "5px solid #fff" }}>
            TẬP {cfg.ep}
          </div>
        ) : null}
        {cfg.note && t >= res(cfg.note.at, 0) ? (
          <div style={{ position: "absolute", top: 1820, left: 96, right: 70, fontFamily: SANS, fontWeight: 600, fontSize: 20, color: CC.soft, opacity: kf(t, [res(cfg.note.at, 0), res(cfg.note.at, 0) + 0.4], [0, 1]) }}>{cfg.note.text}</div>
        ) : null}
        {sounds.map(([a, src, vol], i) => (
          <Sfx key={i} at={a} src={src} volume={vol} />
        ))}
      </K.ThemeProvider>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ vẽ từng phần tử
type Place = { ox: number; oy: number; at: number; until?: number; key: string; first: boolean };
const META = new Set(["t", "x", "y", "at", "until", "sfx", "thumb", "times", "anim", "set", "fx", "bob"]);

/** props động: anim (nội suy số), set (đổi giá trị theo mốc), *At (mốc thời gian) */
const dynProps = (it: Item, p: Place, c: Ctx) => {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(it)) {
    if (META.has(k)) continue;
    if (/^[a-z]\w*At$/.test(k) && (typeof v === "string" || typeof v === "number")) out[k] = p.first ? -1 : c.S(v);
    else out[k] = v;
  }
  for (const [k, v] of Object.entries(it.times ?? {})) out[k] = p.first ? -1 : c.S(v as At);
  for (const [k, v] of Object.entries(it.anim ?? {})) {
    const [a, b, v0, v1] = v as [At, At, number, number];
    const ta = c.S(a), tb = Math.max(c.S(b), ta + 0.05);
    out[k] = c.thumb ? v1 : kf(c.t, [ta, tb], [v0, v1]);
  }
  for (const [k, list] of Object.entries(it.set ?? {})) {
    const arr = list as [At, any][];
    if (!arr.length) continue;
    if (c.thumb) out[k] = col(arr[arr.length - 1][1]);
    else for (const [a, val] of arr) if (c.t >= c.S(a)) out[k] = col(val);
  }
  return out;
};

const LIB: Record<string, React.FC<any>> = {
  txt: K.Txt,
  chip: K.Chip,
  big: K.BigNum,
  tile: K.Tile,
  split: K.SplitBar,
  jar: K.Jar,
  timer: K.Timer,
  body: WG.BodyFig,
  scale: WG.BathScale,
  bmigauge: WG.BmiGauge,
  belly: WG.BellyCross,
  fatcell: WG.FatCell,
  comp: WG.CompBody,
  seesaw: WG.EnergySeesaw,
  wchart: WG.WeightChart,
  drink: WG.Drink,
  plate: WG.Plate,
  glyco: WG.GlycoWater,
  icon: WG.HealthIcon,
  brain: WG.Brain,
  organs: WG.Organs,
  muscle: WG.MuscleArm,
  gallbladder: WG.Gallbladder,
  sleep: WG.SleepClock,
  diary: WG.FoodDiary,
  oil: WG.OilSpoon,
  checkup: WG.Checkup,
  steps: WG.StepsPhone,
  clock: WG.WallClock,
  food: WG.FoodItem,
  fridge: WG.Fridge,
  calendar: WG.PartyCalendar,
  curve: WG.CompareCurve,
  hand: WG.Hand,
  pose: WG.PoseFig,
  chat: W2.ChatBubbles,
  roadmap: W2.Roadmap,
  nutlabel: W2.NutriLabel,
  bp: W2.BpMonitor,
  adphone: W2.AdPhone,
  abs: W2.DiastasisAbs,
  doctor: W2.DoctorFig,
  pills: W2.PillBottle,
  browser: W2.SearchBrowser,
  buffet: W2.BuffetTable,
  house: W2.BuildHouse,
  fireworks: W2.Fireworks,
  moto: W2.Moto,
  dinner: W2.DinnerTable,
  glucose: W2.GlucoseMeter,
};
export const ITEM_TYPES = [...Object.keys(LIB), "wire", "arrow", "cross", "tick", "list", "bar", "blocks", "inflame", "sparkle", "ring"];

function renderItem(it: Item, p: Place, c: Ctx): React.ReactNode {
  const { ox, oy, at, until, key } = p;
  const x = (it.x ?? 500) + ox;
  const y = (it.y ?? 470) + oy;
  const d = dynProps(it, p, c);
  const Lib = LIB[it.t];
  if (Lib) {
    if (it.t === "split" && Array.isArray(d.parts)) d.parts = d.parts.map((q: any) => ({ ...q, color: col(q.color) }));
    return <Lib key={key} {...d} x={x} y={y} at={at} until={until} />;
  }
  const s = it.scale ?? it.sc ?? 1;
  switch (it.t) {
    case "wire":
      return <K.Wire key={key} {...d} at={at} until={until} from={[it.from[0] + ox, it.from[1] + oy]} to={[it.to[0] + ox, it.to[1] + oy]} />;
    case "arrow":
      return (
        <Pop key={key} x={x} y={y} at={at} until={until} rot={it.rot}>
          <svg width={140 * s} height={90 * s} viewBox="0 0 140 90">
            <path d="M10 45 H110 M80 15 L120 45 L80 75" fill="none" stroke={col(it.color) ?? CC.orange} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Pop>
      );
    case "cross":
    case "tick": {
      const path = it.t === "cross" ? "M18 18 L92 92 M92 18 L18 92" : "M16 58 L44 86 L94 24";
      return (
        <Pop key={key} x={x} y={y} at={at} until={until}>
          <svg width={110 * s} height={110 * s} viewBox="0 0 110 110">
            <path d={path} fill="none" stroke={col(it.color) ?? (it.t === "cross" ? CC.orange : CC.teal)} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Pop>
      );
    }
    case "list": {
      const size = it.size ?? 40;
      const doneT = ((it.done ?? []) as At[]).map((a) => c.S(a));
      return (
        <Pop key={key} x={x} y={y} at={at} until={until}>
          <div style={{ width: it.w ?? 520, background: "#fff", borderRadius: 22, border: "3px solid #e2e2df", padding: "26px 34px", boxShadow: "0 12px 26px rgba(0,0,0,0.10)" }}>
            {(it.items as string[]).map((txt, i) => {
              const done = doneT[i] !== undefined && (c.thumb || c.t >= doneT[i]);
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: SANS, fontWeight: 700, fontSize: size, color: done ? CC.soft : CC.ink, lineHeight: 1.9, textDecoration: done ? "line-through" : "none" }}>
                  <span style={{ width: size * 0.85, height: size * 0.85, borderRadius: 8, border: `4px solid ${CC.ink}`, boxSizing: "border-box", background: done ? CC.teal : "transparent", flexShrink: 0 }} />
                  {txt}
                </div>
              );
            })}
          </div>
        </Pop>
      );
    }
    case "bar": {
      const w = it.w ?? 800;
      const h = it.h ?? 150;
      const to = it.to ?? 1;
      const v = it.anim?.p ? d.p : it.grow ? (c.thumb ? to : kf(c.t, [c.S(it.grow[0]), c.S(it.grow[1])], [it.from ?? 0, to])) : to;
      return (
        <Pop key={key} x={x} y={y} at={at} until={until}>
          <div style={{ width: w, height: h, borderRadius: 20, border: it.solid ? "3px solid #e2e2df" : "4px dashed #c9c9c9", background: it.solid ? "#fff" : undefined, position: "relative" }}>
            <div style={{ position: "absolute", left: 10, top: 10, bottom: 10, width: `calc(${v * 100}% - 20px)`, borderRadius: 14, background: col(it.color) ?? K.BLUE_THEME.accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: Math.min(52, h * 0.31), color: "#fff", whiteSpace: "nowrap", overflow: "hidden" }}>
              {String(it.label ?? "").replace("{p}", String(Math.round(v * 100)))}
            </div>
          </div>
          {it.caption ? <div style={{ marginTop: 16, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 34, color: CC.gray }}>{it.caption}</div> : null}
        </Pop>
      );
    }
    case "blocks":
      return (
        <Pop key={key} x={x} y={y} at={at} until={until}>
          <div style={{ width: it.w ?? 460, display: "flex", flexDirection: "column", gap: 14 }}>
            {(it.items as [string, string, number?][]).map(([txt, cc, hh], i) => (
              <div key={i} style={{ height: hh ?? 100, borderRadius: 16, background: col(cc), color: "#fff", fontFamily: ANTON, fontSize: it.font ?? 46, display: "flex", alignItems: "center", paddingLeft: 26 }}>
                {txt}
              </div>
            ))}
          </div>
        </Pop>
      );
    case "inflame":
      return <Inflame key={key} x={x} y={y} at={at} until={until} t={c.thumb ? at + 1.2 : c.t} r={it.r ?? 170} color={col(it.color) ?? CC.red} n={it.n ?? 14} />;
    case "sparkle":
      return <Sparkle key={key} x={x} y={y} at={at} until={until} t={c.thumb ? at + 0.6 : c.t} r={it.r ?? 180} color={col(it.color) ?? "#16a34a"} />;
    case "ring":
      return <Ring key={key} x={x} y={y} at={at} until={until} t={c.thumb ? at + 1 : c.t} d={it.d ?? 360} color={col(it.color) ?? CC.red} label={it.label} />;
  }
  return null;
}

// ------------------------------------------------------------------ hiệu ứng thêm (trước đây viết tay bằng "el")
/** chấm màu lan ra quanh một điểm: "chất gây viêm", "độc tố", "đường trong máu"… */
const Inflame: React.FC<{ x: number; y: number; at: number; until?: number; t: number; r: number; color: string; n: number }> = ({ x, y, at, until, t, r, color, n }) => {
  if (t < at || (until !== undefined && t >= until)) return null;
  const d = t - at;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + i;
        const rr = r + ((d * 90 + i * 37) % 200);
        const o = Math.min(1, d * 2) * (1 - ((d * 90 + i * 37) % 200) / 220);
        return <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * rr - 13, top: y + Math.sin(a) * rr * 0.8 - 13, width: 26, height: 26, borderRadius: 13, background: color, opacity: o, boxShadow: `0 0 14px ${color}99` }} />;
      })}
    </>
  );
};

/** lấp lánh 4 cánh quanh một điểm: "tốt lên", "khỏe", "đúng" */
const Sparkle: React.FC<{ x: number; y: number; at: number; until?: number; t: number; r: number; color: string }> = ({ x, y, at, until, t, r, color }) => {
  if (t < at || (until !== undefined && t >= until)) return null;
  const d = t - at;
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.4;
        const ph = (d * 1.6 + i * 0.37) % 1;
        const s = Math.sin(ph * Math.PI) * (0.7 + 0.3 * ((i * 7) % 3));
        const px = x + Math.cos(a) * r * (0.8 + 0.25 * ((i * 5) % 3) / 2);
        const py = y + Math.sin(a) * r * 0.85;
        return (
          <svg key={i} width={70} height={70} viewBox="-35 -35 70 70" style={{ position: "absolute", left: px - 35, top: py - 35, transform: `scale(${s}) rotate(${d * 60}deg)` }}>
            <path d="M0,-32 C4,-6 6,-4 32,0 C6,4 4,6 0,32 C-4,6 -6,4 -32,0 C-6,-4 -4,-6 0,-32 Z" fill={color} />
          </svg>
        );
      })}
    </>
  );
};

/** vòng tròn khoanh vùng (vẽ dần) + nhãn nhỏ */
const Ring: React.FC<{ x: number; y: number; at: number; until?: number; t: number; d: number; color: string; label?: string }> = ({ x, y, at, until, t, d, color, label }) => {
  if (t < at || (until !== undefined && t >= until)) return null;
  const p = kf(t, [at, at + 0.5], [0, 1]);
  const R = d / 2;
  const len = 2 * Math.PI * R;
  const pulse = 1 + 0.03 * Math.sin((t - at) * 6);
  return (
    <div style={{ position: "absolute", left: x - R - 10, top: y - R - 10, width: d + 20, height: d + 20, transform: `scale(${pulse})` }}>
      <svg width={d + 20} height={d + 20}>
        <circle cx={R + 10} cy={R + 10} r={R} fill="none" stroke={color} strokeWidth={10} strokeDasharray={`${len * p} ${len}`} strokeLinecap="round" transform={`rotate(-90 ${R + 10} ${R + 10})`} />
      </svg>
      {label ? (
        <div style={{ position: "absolute", left: "50%", top: -40, transform: "translateX(-50%)", background: color, color: "#fff", fontFamily: ANTON, fontSize: 34, padding: "4px 16px 6px", borderRadius: 10, whiteSpace: "nowrap", opacity: p }}>{label}</div>
      ) : null}
    </div>
  );
};
