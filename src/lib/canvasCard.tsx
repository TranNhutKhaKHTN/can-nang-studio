// Phong cách "Canvas Card" (theo reel tham khảo): nền giấy kẻ ô + quầng cam, thẻ trắng bo góc 16:9 ở trên
// là một canvas kiểu Figma (camera lia/zoom, ô số màu, dây nối cong, khung chọn xanh, chữ tô highlight),
// khối chữ dưới: tag đen + "nguồn" xám, tiêu đề Anton đen/cam, vạch cam + phụ đề Anton xám (phụ đề chạy theo giọng).
// Toạ độ trong canvas là toạ độ ảo; khung nhìn mặc định 1600x908, tâm (800,454).
import React from "react";
import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, staticFile } from "remotion";
import { Cue, SANS, kf, useTime } from "./kit";
import { pop } from "./scene";

loadFont({ family: "Anton", url: staticFile("fonts/Anton-Regular.ttf"), weight: "400" });
export const ANTON = "Anton, Impact, sans-serif";

export const CC = {
  paper: "#eeebe6",
  canvas: "#f3f3f1",
  ink: "#151515",
  gray: "#4b4b4b",
  soft: "#8a8a8a",
  orange: "#e3201b",
  blue: "#2f6bff",
  cyan: "#1fb0e6",
  purple: "#6a4cf5",
  teal: "#22b89a",
  red: "#b3121c",
  sel: "#3b82f6",
  wire: "#9aa0a6",
};
export const TILE_COLORS = [CC.blue, CC.purple, CC.teal, CC.cyan];

// ---------- theme màu nhấn (mặc định đỏ cho các series cũ) ----------
export type CTheme = { accent: string; glowA: string; glowB: string; glowC: string; shadow: string };
export const RED_THEME: CTheme = {
  accent: CC.orange,
  glowA: "rgba(240,70,60,0.42)",
  glowB: "rgba(245,85,75,0.42)",
  glowC: "rgba(255,170,160,0.16)",
  shadow: "rgba(120,30,30,0.26)",
};
export const BLUE_THEME: CTheme = {
  accent: "#1565ff",
  glowA: "rgba(40,110,255,0.34)",
  glowB: "rgba(60,130,255,0.36)",
  glowC: "rgba(160,200,255,0.18)",
  shadow: "rgba(20,50,140,0.26)",
};
export const GREEN_THEME: CTheme = {
  accent: "#14a44d",
  glowA: "rgba(30,170,90,0.34)",
  glowB: "rgba(50,190,110,0.36)",
  glowC: "rgba(170,235,190,0.18)",
  shadow: "rgba(15,90,45,0.26)",
};
const ThemeCtx = React.createContext<CTheme>(RED_THEME);
export const ThemeProvider = ThemeCtx.Provider;
export const useTheme = () => React.useContext(ThemeCtx);

// ---------- bố cục khung 1080x1920 ----------
export const CARD = { x: 72, y: 390, w: 936, h: 540, border: 10, r: 40 };
const IN_W = CARD.w - CARD.border * 2;
const IN_H = CARD.h - CARD.border * 2;
export const VW = 1600;
export const VH = Math.round((VW * IN_H) / IN_W);
export type CCam = { x: number; y: number; s: number };
export const HOME: CCam = { x: VW / 2, y: VH / 2, s: 1 };

/** camera theo các mốc [t, cam] (giữ nguyên giữa các mốc trùng nhau) */
export const camAt = (t: number, keys: [number, CCam][]): CCam => {
  const ts: number[] = [];
  for (const k of keys) ts.push(ts.length ? Math.max(k[0], ts[ts.length - 1] + 0.001) : k[0]);
  return {
    x: kf(t, ts, keys.map((k) => k[1].x)),
    y: kf(t, ts, keys.map((k) => k[1].y)),
    s: kf(t, ts, keys.map((k) => k[1].s)),
  };
};

const vis = (t: number, at: number, until?: number) => t >= at && (until === undefined || t < until);
const outK = (t: number, until?: number) => (until === undefined ? 1 : kf(t, [until - 0.2, until], [1, 0]));

// ---------- nền ngoài ----------
/** drift = lưới trôi từ dưới lên (bố cục "full"/"reels") cho nền có chuyển động nhẹ */
/** tone "cool" = nền xanh nhạt (bố cục reels), mặc định = giấy be */
export const Backdrop: React.FC<{ drift?: boolean; glow?: boolean; tone?: "paper" | "cool" }> = ({ drift, glow = true, tone = "paper" }) => {
  const cool = tone === "cool";
  const t = useTime();
  const th = useTheme();
  const b = 1 + Math.sin(t * 0.8) * 0.04;
  // lưới trôi thẳng từ dưới lên, 24px/giây (trước: chéo xuống 16/10px/giây)
  const gx = 0;
  const gy = drift ? 54 - ((t * 24) % 54) : 0;
  return (
    <AbsoluteFill style={{ background: cool ? "linear-gradient(180deg, #f3f7ff 0%, #e8f0fe 100%)" : CC.paper }}>
      <AbsoluteFill
        style={{
          backgroundImage: cool
            ? "linear-gradient(rgba(40,90,200,0.08) 2px, transparent 2px), linear-gradient(90deg, rgba(40,90,200,0.08) 2px, transparent 2px)"
            : "linear-gradient(rgba(70,60,50,0.09) 2px, transparent 2px), linear-gradient(90deg, rgba(70,60,50,0.09) 2px, transparent 2px)",
          backgroundSize: "54px 54px",
          backgroundPosition: `${gx - 2}px ${gy - 2}px`,
        }}
      />
      {glow ? <AbsoluteFill
        style={{
          transform: `scale(${b})`,
          background:
            `radial-gradient(ellipse 46% 15% at 50% 21%, ${th.glowA}, transparent 75%), radial-gradient(ellipse 62% 34% at 50% 66%, ${th.glowB}, ${th.glowC} 55%, transparent 80%)`,
        }}
      /> : null}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 70% at 50% 50%, transparent 55%, ${cool ? "rgba(60,100,180,0.12)" : "rgba(120,110,100,0.18)"})` }} />
    </AbsoluteFill>
  );
};

// ---------- thẻ canvas ----------
export type Box = { x: number; y: number; w: number; h: number; border?: number; r?: number };
const inner = (b: Box) => {
  const bd = b.border ?? CARD.border;
  return { bd, r: b.r ?? CARD.r, iw: b.w - bd * 2, ih: b.h - bd * 2 };
};
/** toạ độ ảo trong canvas → toạ độ màn hình (để vẽ đè lên thẻ, ví dụ nét bút đỏ) */
export const cardMap = (box: Box, cam: CCam) => {
  const { bd, iw, ih } = inner(box);
  const k = (iw / VW) * cam.s;
  return { k, at: (x: number, y: number): [number, number] => [box.x + bd + iw / 2 + (x - cam.x) * k, box.y + bd + ih / 2 + (y - cam.y) * k] };
};

/** bare = không khung (bố cục "full"): nội dung nằm thẳng trên nền lưới, mờ dần ở mép trên/dưới; vw = bề rộng canvas ảo */
export const CanvasCard: React.FC<{ cam: CCam; children: React.ReactNode; box?: Box; bare?: boolean; vw?: number; fade?: number }> = ({ cam, children, box = CARD, bare, vw = VW, fade: fd = 60 }) => {
  const { bd, r, iw: IN_W, ih: IN_H } = bare ? { bd: 0, r: 0, iw: box.w, ih: box.h } : inner(box);
  const k = (IN_W / vw) * cam.s;
  const th = useTheme();
  if (bare) {
    const fade = `linear-gradient(180deg, transparent 0, #000 ${fd}px, #000 calc(100% - ${fd}px), transparent 100%)`;
    return (
      <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, overflow: "hidden", WebkitMaskImage: fade, maskImage: fade }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "0 0",
            transform: `translate(${IN_W / 2}px, ${IN_H / 2}px) scale(${k}) translate(${-cam.x}px, ${-cam.y}px)`,
          }}
        >
          {children}
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        position: "absolute",
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        borderRadius: r,
        background: "#fff",
        padding: bd,
        boxSizing: "border-box",
        boxShadow: `0 30px 70px ${th.shadow}, 0 4px 14px rgba(0,0,0,0.08)`,
      }}
    >
      <div style={{ position: "relative", width: IN_W, height: IN_H, borderRadius: r - bd, overflow: "hidden", background: CC.canvas }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: VW,
            height: VH,
            transformOrigin: "0 0",
            transform: `translate(${IN_W / 2}px, ${IN_H / 2}px) scale(${k}) translate(${-cam.x}px, ${-cam.y}px)`,
          }}
        >
          {/* lưới canvas trải rộng, đi theo camera */}
          <div
            style={{
              position: "absolute",
              left: -4000,
              top: -4000,
              width: 12000,
              height: 12000,
              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.055) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.055) 2px, transparent 2px)",
              backgroundSize: "100px 100px",
            }}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

// ---------- khối chữ phía dưới ----------
const digitWord = (w: string) => /\d/.test(w);

export const InfoBlock: React.FC<{
  tag: string;
  source: string;
  line1: string;
  line2: string;
  size?: number;
  cues: Cue[];
  idleText?: string;
  hideCaption?: boolean;
  /** true = phụ đề nằm trên, tag + tiêu đề nằm dưới */
  capTop?: boolean;
  top?: number;
  capSize?: number;
}> = ({ tag, source, line1, line2, size = 92, cues, idleText = "", hideCaption, capTop, top = 1090, capSize = 44 }) => {
  const t = useTime();
  const A = useTheme().accent;
  const cue = hideCaption ? undefined : cues.find((c) => t >= c.start && t < c.end);
  const text = (cue ? cue.text : idleText).toUpperCase();
  const p = cue ? Math.min(1, (t - cue.start) / 0.15) : 1;
  const tagRow = (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <div style={{ background: CC.ink, color: "#fff", fontFamily: ANTON, fontSize: 40, padding: "6px 18px 8px", lineHeight: 1.1 }}>{tag}</div>
      <div style={{ fontFamily: ANTON, fontSize: 28, color: CC.soft, letterSpacing: 0.5 }}>{source}</div>
    </div>
  );
  const title = (mt: number) => (
    <div style={{ marginTop: mt, fontFamily: ANTON, fontSize: size, lineHeight: 1.12, textTransform: "uppercase" }}>
      <div style={{ color: CC.ink }}>{line1}</div>
      <div style={{ color: A }}>{line2}</div>
    </div>
  );
  const caption = (mt: number) => (
    <div style={{ marginTop: mt, display: "flex", gap: 22, minHeight: capSize * 2.55 }}>
      <div style={{ width: 7, background: A, flexShrink: 0 }} />
      <div style={{ fontFamily: ANTON, fontSize: capSize, lineHeight: 1.22, color: CC.gray, opacity: 0.4 + 0.6 * p, transform: `translateY(${(1 - p) * 8}px)` }}>
        {text.split(" ").map((w, i) => (
          <span key={i} style={{ color: digitWord(w) ? A : CC.gray }}>
            {(i ? " " : "") + w}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 96, right: 70, top }}>
      {capTop ? (
        <>
          {caption(0)}
          <div style={{ height: 34 }} />
          {tagRow}
          {title(26)}
        </>
      ) : (
        <>
          {tagRow}
          {title(40)}
          {caption(38)}
        </>
      )}
    </div>
  );
};

// ---------- bố cục "full": tiêu đề chủ đề ở đầu, phụ đề ở đáy ----------
export const HeaderBlock: React.FC<{ tag: string; source?: string; line1: string; line2?: string; size?: number; top?: number; tagSize?: number }> = ({ tag, line1, line2, size = 76, top = 120, tagSize = 34 }) => {
  const A = useTheme().accent;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div style={{ background: A, color: "#fff", fontFamily: ANTON, fontSize: tagSize, padding: "5px 20px 7px", lineHeight: 1.1, borderRadius: 10, boxShadow: `0 8px 20px ${A}44` }}>{tag}</div>
      <div style={{ marginTop: 16, fontFamily: ANTON, fontSize: size, lineHeight: 1.08, textTransform: "uppercase" }}>
        <div style={{ color: CC.ink }}>{line1}</div>
        {line2 ? <div style={{ color: A }}>{line2}</div> : null}
      </div>
    </div>
  );
};

/** phụ đề Reels: chữ đen đậm to, nằm giữa-dưới (trên vùng đáy 25%), chừa mép phải 15%; tô màu cụm từ khóa */
export const ReelsCaption: React.FC<{ cues: Cue[]; top?: number; size?: number; idleText?: string; hide?: boolean; hl?: [string, string][] }> = ({ cues, top = 1250, size = 78, idleText = "", hide, hl = [] }) => {
  const t = useTime();
  const A = useTheme().accent;
  const cue = hide ? undefined : cues.find((c) => t >= c.start && t < c.end);
  const raw = cue ? cue.text : idleText;
  if (!raw) return null;
  const p = cue ? Math.min(1, (t - cue.start) / 0.12) : 1;
  const words = raw.toUpperCase().split(/\s+/).filter(Boolean);
  const norm = (w: string) => w.toLowerCase().replace(/[.,!?:;"“”()]/g, "");
  const col: (string | undefined)[] = words.map(() => undefined);
  for (const [phrase, c] of hl) {
    const ph = phrase.toLowerCase().split(/\s+/).map(norm);
    for (let i = 0; i + ph.length <= words.length; i++) {
      if (ph.every((w, j) => norm(words[i + j]) === w)) for (let j = 0; j < ph.length; j++) col[i + j] = c;
    }
  }
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          textAlign: "center", fontFamily: ANTON, fontSize: size, lineHeight: 1.15, color: CC.ink,
          background: "rgba(255,255,255,0.88)", borderRadius: 22, padding: "10px 28px 16px", boxShadow: "0 10px 30px rgba(20,40,90,0.12)",
          transform: `scale(${0.92 + 0.08 * p})`, opacity: 0.5 + 0.5 * p,
        }}
      >
        {words.map((w, i) => (
          <span key={i} style={{ color: col[i] ?? (digitWord(w) ? A : CC.ink) }}>
            {(i ? " " : "") + w}
          </span>
        ))}
      </div>
    </div>
  );
};

export const BottomCaption: React.FC<{ cues: Cue[]; top?: number; size?: number; idleText?: string; hide?: boolean }> = ({ cues, top = 1580, size = 58, idleText = "", hide }) => {
  const t = useTime();
  const A = useTheme().accent;
  const cue = hide ? undefined : cues.find((c) => t >= c.start && t < c.end);
  const text = (cue ? cue.text : idleText).toUpperCase();
  if (!text) return null;
  const p = cue ? Math.min(1, (t - cue.start) / 0.15) : 1;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, display: "flex", justifyContent: "center", minHeight: size * 2.5 }}>
      <div style={{ textAlign: "center", fontFamily: ANTON, fontSize: size, lineHeight: 1.2, color: CC.gray, opacity: 0.4 + 0.6 * p, transform: `translateY(${(1 - p) * 8}px)` }}>
        {text.split(" ").map((w, i) => (
          <span key={i} style={{ color: digitWord(w) ? A : CC.gray }}>
            {(i ? " " : "") + w}
          </span>
        ))}
      </div>
    </div>
  );
};

// ---------- phần tử trong canvas (toạ độ ảo) ----------
/** bọc phần tử: đặt tâm ở (x,y), bật lò xo lúc at, mờ đi lúc until */
export const Pop: React.FC<{ x: number; y: number; at: number; until?: number; rot?: number; children: React.ReactNode; origin?: string }> = ({ x, y, at, until, rot = 0, children, origin = "50% 50%" }) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const s = pop(t, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, transformOrigin: origin, opacity: outK(t, until) }}>
      {children}
    </div>
  );
};

/** chữ kiểu Figma, hiện dần từng chữ; [cụm] được tô nền xanh, {cụm} tô đỏ gạch ngang */
export const Txt: React.FC<{ x: number; y: number; at: number; until?: number; size?: number; w?: number; align?: "left" | "center"; color?: string; text: string; step?: number; weight?: number; hl?: string }> = ({
  x, y, at, until, size = 56, w = 1000, align = "center", color = CC.ink, text, step = 0.05, weight = 700, hl = CC.blue,
}) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const parts: { w: string; kind: "n" | "hl" | "x" }[] = [];
  const re = /\[([^\]]+)\]|\{([^}]+)\}|(\S+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[1]) parts.push({ w: m[1], kind: "hl" });
    else if (m[2]) parts.push({ w: m[2], kind: "x" });
    else parts.push({ w: m[3], kind: "n" });
  }
  return (
    <div
      style={{
        position: "absolute",
        left: align === "center" ? x - w / 2 : x,
        top: y,
        width: w,
        transform: "translateY(-50%)",
        textAlign: align,
        fontFamily: SANS,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.35,
        color,
        opacity: outK(t, until),
      }}
    >
      {parts.map((p, i) => {
        const tw = at + i * step;
        const o = kf(t, [tw, tw + 0.12], [0, 1]);
        const wipe = kf(t, [tw + 0.05, tw + 0.3], [0, 100]);
        const base: React.CSSProperties = { opacity: o, display: "inline-block", transform: `translateY(${(1 - o) * 10}px)` };
        const node =
          p.kind === "hl" ? (
            <span style={{ ...base, color: "#fff", padding: "0 10px", borderRadius: 6, background: `linear-gradient(90deg, ${hl} ${wipe}%, transparent ${wipe}%)` }}>{p.w}</span>
          ) : p.kind === "x" ? (
            <span style={{ ...base, color: CC.red, textDecoration: wipe > 50 ? "line-through" : "none", textDecorationThickness: 5 }}>{p.w}</span>
          ) : (
            <span style={base}>{p.w}</span>
          );
        return (
          <React.Fragment key={i}>
            {i > 0 ? " " : ""}
            {node}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** ô số màu bo góc (như ô 1-2-3-4 trong video gốc) */
export const Tile: React.FC<{ x: number; y: number; at: number; until?: number; label: string; color?: string; size?: number; font?: number; sel?: boolean; sub?: string }> = ({
  x, y, at, until, label, color = CC.blue, size = 150, font, sel, sub,
}) => {
  const t = useTime();
  return (
    <Pop x={x} y={y} at={at} until={until}>
      <div style={{ position: "relative" }}>
        <div
          style={{
            width: size * (label.length > 2 ? 1.25 : 1),
            height: size,
            borderRadius: size * 0.2,
            background: `linear-gradient(160deg, ${color}, ${color}dd)`,
            boxShadow: `0 ${size * 0.08}px ${size * 0.2}px ${color}66, inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -4px 0 rgba(0,0,0,0.12)`,
            border: "4px solid rgba(255,255,255,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontFamily: ANTON,
            fontSize: font ?? size * 0.5,
          }}
        >
          {label}
        </div>
        {sub ? (
          <div style={{ position: "absolute", top: size + 18, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: SANS, fontWeight: 700, fontSize: size * 0.22, color: CC.gray }}>{sub}</div>
        ) : null}
        {sel && t >= at ? <SelBox w={size * (label.length > 2 ? 1.25 : 1) + 24} h={size + 24} /> : null}
      </div>
    </Pop>
  );
};

/** khung chọn xanh + 4 tay nắm (đặt bên trong phần tử có position relative) */
export const SelBox: React.FC<{ w: number; h: number; label?: string }> = ({ w, h, label }) => {
  const hs = 14;
  const handle = (l: number, tp: number) => (
    <div style={{ position: "absolute", left: l - hs / 2, top: tp - hs / 2, width: hs, height: hs, background: "#fff", border: `3px solid ${CC.sel}`, boxSizing: "border-box" }} />
  );
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", width: w, height: h, transform: "translate(-50%,-50%)", pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, border: `3px solid ${CC.sel}` }} />
      {handle(0, 0)}
      {handle(w, 0)}
      {handle(0, h)}
      {handle(w, h)}
      {label ? (
        <div style={{ position: "absolute", left: 0, top: -40, background: CC.sel, color: "#fff", fontFamily: SANS, fontWeight: 700, fontSize: 20, padding: "3px 10px", borderRadius: 5, whiteSpace: "nowrap" }}>{label}</div>
      ) : null}
    </div>
  );
};

/** khung chọn đứng riêng, vẽ quanh vùng (x,y,w,h tâm) */
export const Select: React.FC<{ x: number; y: number; w: number; h: number; at: number; until?: number; label?: string }> = ({ x, y, w, h, at, until, label }) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const g = kf(t, [at, at + 0.25], [1.08, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `scale(${g})`, opacity: kf(t, [at, at + 0.15], [0, 1]) * outK(t, until) }}>
      <SelBox w={w} h={h} label={label} />
    </div>
  );
};

/** dây nối cong (bezier) vẽ dần, có chấm đầu và mũi tên cuối */
export const Wire: React.FC<{ from: [number, number]; to: [number, number]; at: number; until?: number; bend?: number; dur?: number; color?: string; dashed?: boolean; vertical?: boolean }> = ({
  from, to, at, until, bend = 0.5, dur = 0.5, color = CC.wire, dashed, vertical,
}) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const [x1, y1] = from;
  const [x2, y2] = to;
  const d = vertical
    ? `M${x1},${y1} C${x1},${y1 + (y2 - y1) * bend} ${x2},${y2 - (y2 - y1) * bend} ${x2},${y2}`
    : `M${x1},${y1} C${x1 + (x2 - x1) * bend},${y1} ${x2 - (x2 - x1) * bend},${y2} ${x2},${y2}`;
  const p = kf(t, [at, at + dur], [0, 1]);
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.4 + 10;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: outK(t, until) }} width={1} height={1}>
      <path d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeDasharray={dashed ? "10 12" : `${len}`} strokeDashoffset={dashed ? 0 : len * (1 - p)} opacity={dashed ? p : 1} />
      <circle cx={x1} cy={y1} r={7} fill="#fff" stroke={color} strokeWidth={4} />
      {p > 0.98 ? <circle cx={x2} cy={y2} r={7} fill={color} /> : null}
    </svg>
  );
};

/** thẻ chữ nhỏ (chip trắng viền) */
export const Chip: React.FC<{ x: number; y: number; at: number; until?: number; text: string; color?: string; size?: number; dark?: boolean }> = ({ x, y, at, until, text, color = CC.ink, size = 40, dark }) => (
  <Pop x={x} y={y} at={at} until={until}>
    <div
      style={{
        whiteSpace: "nowrap",
        fontFamily: SANS,
        fontWeight: 700,
        fontSize: size,
        color: dark ? "#fff" : color,
        background: dark ? color : "#fff",
        padding: `${size * 0.32}px ${size * 0.6}px`,
        borderRadius: size * 0.35,
        border: dark ? "none" : "3px solid #e2e2df",
        boxShadow: "0 8px 20px rgba(0,0,0,0.10)",
      }}
    >
      {text}
    </div>
  </Pop>
);

/** ô màu + nhãn (như "Off-white / Dark gray") */
export const Swatch: React.FC<{ x: number; y: number; at: number; until?: number; color: string; label: string; size?: number }> = ({ x, y, at, until, color, label, size = 110 }) => (
  <Pop x={x} y={y} at={at} until={until} origin="0% 50%">
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.2, background: color, boxShadow: "0 10px 24px rgba(0,0,0,0.15)", border: "3px solid rgba(255,255,255,0.8)" }} />
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: size * 0.4, color: CC.gray, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  </Pop>
);

/** thẻ tối dọc (giống khung video 9:16 trong canvas); title có thể [tô đỏ] */
export const Panel: React.FC<{ x: number; y: number; w?: number; h?: number; at: number; until?: number; title?: string; sel?: boolean; children?: React.ReactNode }> = ({
  x, y, w = 420, h = 700, at, until, title, sel, children,
}) => {
  const t = useTime();
  const parts = (title ?? "").split(/(\[[^\]]+\])/).filter(Boolean);
  return (
    <Pop x={x} y={y} at={at} until={until}>
      <div style={{ position: "relative", width: w, height: h }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "radial-gradient(ellipse at 50% 45%, #2a0b0b, #0b0b0b 70%)", boxShadow: "0 24px 50px rgba(0,0,0,0.30)", overflow: "hidden" }}>
          {title ? (
            <div style={{ position: "absolute", top: 34, left: 20, right: 20, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: w * 0.075, lineHeight: 1.25, color: "#fff" }}>
              {parts.map((p, i) =>
                p.startsWith("[") ? (
                  <span key={i} style={{ background: CC.red, padding: "0 8px", borderRadius: 4 }}>{p.slice(1, -1)}</span>
                ) : (
                  <span key={i}>{p}</span>
                ),
              )}
            </div>
          ) : null}
          {children}
        </div>
        {sel && t >= at ? <SelBox w={w + 6} h={h + 6} /> : null}
      </div>
    </Pop>
  );
};

/** số lớn Anton (đếm từ from→to trong [a,b] nếu có) */
export const BigNum: React.FC<{ x: number; y: number; at: number; until?: number; text: string; size?: number; color?: string }> = ({ x, y, at, until, text, size = 160, color = CC.ink }) => (
  <Pop x={x} y={y} at={at} until={until}>
    <div style={{ fontFamily: ANTON, fontSize: size, color, whiteSpace: "nowrap", lineHeight: 1 }}>{text}</div>
  </Pop>
);

/** con trỏ Figma có thẻ tên, đi theo các mốc [t, x, y]; click = nhún */
export const Cursor: React.FC<{ keys: [number, number, number][]; name?: string; color?: string; clicks?: number[]; until?: number; size?: number }> = ({ keys, name = "Bạn", color = CC.orange, clicks = [], until, size = 1 }) => {
  const t = useTime();
  if (t < keys[0][0] || (until !== undefined && t > until)) return null;
  const ts = keys.map((k) => k[0]);
  const x = kf(t, ts, keys.map((k) => k[1]));
  const y = kf(t, ts, keys.map((k) => k[2]));
  const c = clicks.reduce((a, ct) => Math.max(a, kf(t, [ct, ct + 0.08, ct + 0.2], [0, 1, 0])), 0);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${size * (1 - 0.15 * c) * kf(t, [ts[0], ts[0] + 0.2], [0, 1])})`, transformOrigin: "0 0", opacity: outK(t, until) }}>
      <svg width={52} height={60} style={{ position: "absolute", left: -6, top: -4, overflow: "visible" }}>
        <path d="M6,4 L6,50 L18,38 L28,58 L36,54 L26,35 L44,35 Z" fill={color} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: 40, top: 48, background: color, color: "#fff", fontFamily: SANS, fontWeight: 700, fontSize: 24, padding: "4px 12px", borderRadius: 8, whiteSpace: "nowrap" }}>{name}</div>
    </div>
  );
};

/** thanh chia phần (mỗi phần mọc lần lượt), trả về toạ độ để nối dây */
export const SplitBar: React.FC<{ x: number; y: number; w: number; h?: number; at: number; until?: number; parts: { v: number; color: string; label: string; at?: number }[]; lift?: { i: number; dx: number; dy: number; a: number; b: number } }> = ({
  x, y, w, h = 130, at, until, parts, lift,
}) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const tot = parts.reduce((a, p) => a + p.v, 0);
  let acc = 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: outK(t, until) }}>
      {parts.map((p, i) => {
        const pw = (p.v / tot) * w;
        const left = acc;
        acc += pw;
        const g = kf(t, [at + i * 0.15, at + i * 0.15 + 0.35], [0, 1]);
        const lp = lift && lift.i === i ? kf(t, [lift.a, lift.b], [0, 1]) : 0;
        const lo = p.at === undefined ? 1 : kf(t, [p.at, p.at + 0.2], [0, 1]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: left + 4,
              top: 0,
              width: pw - 8,
              height: h,
              borderRadius: 16,
              background: p.color,
              transformOrigin: "0 50%",
              transform: `translate(${(lift?.dx ?? 0) * lp}px, ${(lift?.dy ?? 0) * lp}px) scaleX(${g}) rotate(${lp * (1 - lp) * 16}deg)`,
              boxShadow: lp > 0 ? `0 ${20 * lp}px ${40 * lp}px rgba(0,0,0,0.25)` : "inset 0 3px 0 rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontFamily: ANTON,
              fontSize: h * 0.36,
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            <span style={{ opacity: lo, transform: `scale(${0.6 + 0.4 * lo})`, display: "inline-block" }}>{p.label}</span>
          </div>
        );
      })}
    </div>
  );
};

/** hũ thuỷ tinh có nắp, nước màu dâng tới `level` (0..1), nhãn % trên thân; dùng trong canvas */
export const Jar: React.FC<{ x: number; y: number; at: number; until?: number; color: string; level: number; label?: string; w?: number; h?: number; sel?: boolean; coin?: boolean }> = ({
  x, y, at, until, color, level, label, w = 190, h = 290, sel, coin = true,
}) => {
  const t = useTime();
  const id = `jar${Math.round(x)}_${Math.round(y)}`;
  const lidH = h * 0.1;
  const neck = h * 0.06;
  const top = lidH + neck;
  const bh = h - top;
  const lv = Math.max(0, Math.min(1, level));
  const ly = top + 10 + (bh - 20) * (1 - lv);
  const wave = Math.sin(t * 3 + x) * 5;
  return (
    <Pop x={x} y={y} at={at} until={until}>
      <div style={{ position: "relative", width: w, height: h }}>
        <svg width={w} height={h} style={{ overflow: "visible", filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.15))" }}>
          <defs>
            <clipPath id={id}>
              <rect x={8} y={top + 4} width={w - 16} height={bh - 8} rx={w * 0.2} />
            </clipPath>
          </defs>
          <rect x={4} y={top} width={w - 8} height={bh} rx={w * 0.22} fill="rgba(255,255,255,0.75)" stroke="#cfd3d8" strokeWidth={5} />
          <g clipPath={`url(#${id})`}>
            <path d={`M0,${ly + wave} Q${w / 2},${ly - 12 - wave} ${w},${ly + wave} L${w},${h} L0,${h} Z`} fill={color} />
            <path d={`M0,${ly + wave} Q${w / 2},${ly - 12 - wave} ${w},${ly + wave}`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={5} />
            {coin && lv > 0.05
              ? [0.3, 0.62, 0.45].map((c, i) => (
                  <circle key={i} cx={w * c} cy={Math.max(ly + 26 + i * 22, h - 34 - i * 30)} r={13} fill="#ffd34d" stroke="#d99a00" strokeWidth={3} opacity={0.9} />
                ))
              : null}
          </g>
          <rect x={w * 0.2} y={lidH - 2} width={w * 0.6} height={neck + 6} fill="#e8eaed" stroke="#cfd3d8" strokeWidth={4} />
          <rect x={w * 0.12} y={0} width={w * 0.76} height={lidH} rx={8} fill={CC.ink} />
          <rect x={18} y={top + 18} width={10} height={bh * 0.45} rx={5} fill="rgba(255,255,255,0.8)" />
        </svg>
        {label ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: top + bh * 0.3, textAlign: "center", fontFamily: ANTON, fontSize: w * 0.3, color: "#fff", WebkitTextStroke: `8px ${CC.ink}`, paintOrder: "stroke fill" }}>{label}</div>
        ) : null}
        {sel && t >= at ? <SelBox w={w + 30} h={h + 30} /> : null}
      </div>
    </Pop>
  );
};

/** đồng hồ đếm ngược dạng vòng; `p` = phần đã trôi (0..1), hiện mm:ss còn lại của `total` phút; `tomato` = vỏ quả cà chua (Pomodoro) */
export const Timer: React.FC<{ x: number; y: number; at: number; until?: number; size?: number; total: number; p: number; color?: string; tomato?: boolean; label?: string; sel?: boolean; text?: string }> = ({
  x, y, at, until, size = 300, total, p, color = CC.red, tomato, label, sel, text,
}) => {
  const t = useTime();
  const R = size / 2;
  const rr = R * (tomato ? 0.62 : 0.86);
  const C = 2 * Math.PI * rr;
  const left = Math.max(0, total * 60 * (1 - Math.max(0, Math.min(1, p))));
  const mm = Math.floor(left / 60);
  const ss = Math.floor(left % 60);
  const txt = text ?? `${mm}:${ss.toString().padStart(2, "0")}`;
  return (
    <Pop x={x} y={y} at={at} until={until}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ overflow: "visible", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.18))" }}>
          {tomato ? (
            <>
              <ellipse cx={R} cy={R * 1.04} rx={R} ry={R * 0.92} fill="#e8392b" />
              <ellipse cx={R * 0.62} cy={R * 0.62} rx={R * 0.22} ry={R * 0.12} fill="rgba(255,255,255,0.35)" transform={`rotate(-30 ${R * 0.62} ${R * 0.62})`} />
              {[-60, -20, 20, 60, 100].map((a, i) => (
                <ellipse key={i} cx={R} cy={R * 0.06} rx={R * 0.09} ry={R * 0.26} fill="#2f9e44" transform={`rotate(${a} ${R} ${R * 0.14})`} />
              ))}
              <rect x={R - R * 0.05} y={-R * 0.2} width={R * 0.1} height={R * 0.26} rx={R * 0.04} fill="#2b7a37" />
              <circle cx={R} cy={R * 1.04} r={rr + R * 0.1} fill="#fff" />
            </>
          ) : (
            <circle cx={R} cy={R} r={R} fill="#fff" stroke="#e2e2df" strokeWidth={4} />
          )}
          <circle cx={R} cy={tomato ? R * 1.04 : R} r={rr} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth={R * 0.1} />
          <circle
            cx={R}
            cy={tomato ? R * 1.04 : R}
            r={rr}
            fill="none"
            stroke={tomato ? "#e8392b" : color}
            strokeWidth={R * 0.1}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * Math.max(0, Math.min(1, p))}
            transform={`rotate(-90 ${R} ${tomato ? R * 1.04 : R})`}
          />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: tomato ? R * 1.04 : R, transform: "translateY(-50%)", textAlign: "center", fontFamily: ANTON, fontSize: rr * 0.62, color: CC.ink, lineHeight: 1 }}>{txt}</div>
        {label ? (
          <div style={{ position: "absolute", left: "50%", top: size + 22, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: SANS, fontWeight: 700, fontSize: Math.max(28, size * 0.12), color: CC.gray }}>{label}</div>
        ) : null}
        {sel && t >= at ? <SelBox w={size + 30} h={size + 30} /> : null}
      </div>
    </Pop>
  );
};

/** khung trục đồ thị: hộp tâm (x,y) rộng w cao h, nhãn trục x hai đầu */
export const Axis: React.FC<{ x: number; y: number; w: number; h: number; at: number; until?: number; left?: string; right?: string; base?: string }> = ({ x, y, w, h, at, until, left, right, base }) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const p = kf(t, [at, at + 0.4], [0, 1]);
  const L = x - w / 2;
  const B = y + h / 2;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: outK(t, until) }}>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
        <line x1={L} y1={B} x2={L + w * p} y2={B} stroke={CC.ink} strokeWidth={5} strokeLinecap="round" />
        <line x1={L} y1={B} x2={L} y2={B - h * p} stroke={CC.ink} strokeWidth={5} strokeLinecap="round" />
      </svg>
      {left ? <div style={{ position: "absolute", left: L, top: B + 16, transform: "translateX(-50%)", fontFamily: SANS, fontWeight: 700, fontSize: 32, color: CC.gray, whiteSpace: "nowrap", opacity: p }}>{left}</div> : null}
      {right ? <div style={{ position: "absolute", left: L + w, top: B + 16, transform: "translateX(-50%)", fontFamily: SANS, fontWeight: 700, fontSize: 32, color: CC.gray, whiteSpace: "nowrap", opacity: p }}>{right}</div> : null}
      {base ? <div style={{ position: "absolute", left: L - 20, top: B, transform: "translate(-100%,-50%)", fontFamily: SANS, fontWeight: 700, fontSize: 30, color: CC.gray, whiteSpace: "nowrap", opacity: p }}>{base}</div> : null}
    </div>
  );
};

/** đường đồ thị vẽ dần: fn(u) với u∈[0,1], chia theo yMax; `p` = phần đã vẽ; nhãn ở đầu bút */
export const Curve: React.FC<{ x: number; y: number; w: number; h: number; at: number; until?: number; fn: (u: number) => number; yMax: number; p: number; color?: string; label?: string; labelDx?: number; labelDy?: number }> = ({
  x, y, w, h, at, until, fn, yMax, p, color = CC.blue, label, labelDx = 24, labelDy = 0,
}) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const L = x - w / 2;
  const B = y + h / 2;
  const N = 120;
  const pt = (u: number): [number, number] => [L + u * w, B - Math.min(1, fn(u) / yMax) * h];
  const pts = Array.from({ length: N + 1 }, (_, i) => pt(i / N));
  const d = "M" + pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" L");
  const pp = Math.max(0, Math.min(1, p));
  const [ex, ey] = pt(pp);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: outK(t, until) }}>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
        <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pp} />
        {pp > 0.01 ? <circle cx={ex} cy={ey} r={14} fill="#fff" stroke={color} strokeWidth={7} /> : null}
      </svg>
      {label && pp > 0.01 ? (
        <div style={{ position: "absolute", left: ex + labelDx, top: ey + labelDy, transform: "translateY(-50%)", background: color, color: "#fff", fontFamily: ANTON, fontSize: 44, padding: "4px 16px 6px", borderRadius: 10, whiteSpace: "nowrap" }}>{label}</div>
      ) : null}
    </div>
  );
};

const GOLD = "#f5b301";
const AMBER = "#f59e0b";

/** người phẳng kiểu sticker; halo = thời điểm vòng hào quang hiện ra */
export const Avatar: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; color?: string; halo?: number; tie?: boolean; bubble?: boolean; hair?: string; mood?: "happy" | "angry" | "think" }> = ({
  x, y, at, until, sc = 1, color = CC.blue, halo, tie, bubble, hair = "#2b2118", mood = "happy",
}) => {
  const t = useTime();
  const h = halo === undefined ? 0 : kf(t, [halo, halo + 0.45], [0, 1]);
  const pulse = 0.75 + 0.25 * Math.sin(t * 4);
  return (
    <Pop x={x} y={y} at={at} until={until}>
      <svg width={320 * sc} height={480 * sc} viewBox="0 0 320 480" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="haloGlow">
            <stop offset="0%" stopColor={GOLD} stopOpacity={0.55} />
            <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
        </defs>
        {h > 0 ? <circle cx={160} cy={170} r={210 * h} fill="url(#haloGlow)" opacity={pulse} /> : null}
        <path d="M40 480 V350 Q40 270 125 270 H195 Q280 270 280 350 V480 Z" fill={color} stroke="#fff" strokeWidth={8} />
        <rect x={138} y={228} width={44} height={50} fill="#e2b48c" />
        {tie ? (
          <>
            <path d="M125 270 L160 330 L195 270 Z" fill="#fff" />
            <path d="M152 282 H168 L174 300 L160 380 L146 300 Z" fill={CC.orange} />
          </>
        ) : null}
        <circle cx={160} cy={165} r={82} fill="#f1c6a0" stroke="#fff" strokeWidth={8} />
        <path d="M80 160 Q82 80 160 80 Q240 80 240 160 Q220 118 160 116 Q102 118 80 160 Z" fill={hair} />
        <circle cx={132} cy={172} r={8} fill={CC.ink} />
        <circle cx={188} cy={172} r={8} fill={CC.ink} />
        {mood === "happy" ? <path d="M136 205 Q160 224 184 205" stroke={CC.ink} strokeWidth={7} fill="none" strokeLinecap="round" /> : mood === "angry" ? (
          <>
            <path d="M138 214 Q160 198 182 214" stroke={CC.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M116 150 L146 162 M204 150 L174 162" stroke={CC.ink} strokeWidth={7} strokeLinecap="round" />
          </>
        ) : <path d="M142 210 H178" stroke={CC.ink} strokeWidth={7} strokeLinecap="round" />}
        {h > 0 ? (
          <ellipse cx={160} cy={58 - 10 * h} rx={92 * h} ry={24 * h} fill="none" stroke={GOLD} strokeWidth={14} style={{ filter: `drop-shadow(0 0 14px ${GOLD})` }} />
        ) : null}
        {bubble ? (
          <g transform="translate(250 40)">
            <rect x={0} y={0} width={150} height={92} rx={30} fill="#fff" stroke={CC.ink} strokeWidth={6} />
            <path d="M24 86 L10 120 L52 90 Z" fill="#fff" stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" />
            <rect x={20} y={80} width={40} height={10} fill="#fff" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={42 + i * 33} cy={46} r={10} fill={i === Math.floor(t * 3) % 3 ? CC.orange : CC.ink} />
            ))}
          </g>
        ) : null}
      </svg>
    </Pop>
  );
};

/** túi hàng có logo */
export const Bag: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; label?: string; color?: string }> = ({ x, y, at, until, sc = 1, label = "TOP", color = AMBER }) => (
  <Pop x={x} y={y} at={at} until={until}>
    <svg width={260 * sc} height={300 * sc} viewBox="0 0 260 300">
      <path d="M85 90 V60 Q85 20 130 20 Q175 20 175 60 V90" fill="none" stroke={CC.ink} strokeWidth={14} strokeLinecap="round" />
      <rect x={20} y={80} width={220} height={210} rx={26} fill={color} stroke="#fff" strokeWidth={8} />
      <circle cx={130} cy={185} r={52} fill="#fff" />
      <text x={130} y={205} textAnchor="middle" fontFamily={ANTON} fontSize={56} fill={color}>
        {label}
      </text>
    </svg>
  </Pop>
);

