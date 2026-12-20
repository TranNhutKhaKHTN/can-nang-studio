// Màn mở đầu + màn kết thúc theo HỒ SƠ SERIES (lấy từ motion-video/src/lib/hongChau.tsx, thêm tham số).
// Chữ, tên, SĐT, avatar, nhạc đều đến từ props (studio/profiles.json → props.brand), không sửa code khi đổi series.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, Sequence } from "remotion";
import { ANTON, BLUE_THEME, Backdrop, CC, ThemeProvider } from "./canvasCard";
import { SANS } from "./kit";

export type IntroCfg = { line1: string; line2: string; tag: string; music?: string };
export type OutroCfg = { name: string; role: string; phone?: string; cta?: string; follow?: string; avatar?: string; music?: string };

const ACCENT = BLUE_THEME.accent;
const SOFT = "#e8f0ff";

export const INTRO_SEC = 2.0;
const IN_OFF = 0.3,
  IN_K = 1.25;
export const OUTRO_SEC = 2.5;
const OUT_K = 1.7;
const FPS = 30;
export const IN_F = Math.round(INTRO_SEC * FPS);
export const OUT_F = Math.ceil(OUTRO_SEC * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const useSec = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: f / fps, f, fps };
};
const sp = (f: number, fps: number, at: number, damping = 13) => spring({ frame: f - at * fps, fps, config: { damping, mass: 0.8 } });
const fadeUp = (t: number, at: number, d = 0.35) => interpolate(t, [at, at + d], [0, 1], { ...clamp, easing: ease });
const fit = (text: string, base: number, max: number) => Math.min(base, Math.floor((max / Math.max(1, text.length)) * 1.9));

const Tape: React.FC<{ w: number; p: number }> = ({ w, p }) => {
  const shown = w * p;
  const ticks = [];
  for (let x = 0; x <= w; x += 18) {
    const big = Math.round(x / 18) % 5 === 0;
    ticks.push(<line key={x} x1={x} y1={0} x2={x} y2={big ? 26 : 14} stroke={CC.ink} strokeWidth={big ? 3 : 2} opacity={0.7} />);
  }
  return (
    <div style={{ width: w, height: 46, position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, width: shown, overflow: "hidden", borderRadius: 6 }}>
        <div style={{ width: w, height: 46, background: "#ffd84a", borderRadius: 6, boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.08)" }}>
          <svg width={w} height={46}>{ticks}</svg>
        </div>
      </div>
      <div
        style={{
          position: "absolute", left: shown - 30, top: -17, width: 80, height: 80, borderRadius: 18,
          background: ACCENT, boxShadow: "0 6px 0 rgba(10,40,120,0.35)", display: "flex", alignItems: "center", justifyContent: "center",
          transform: `rotate(${p * 360}deg)`,
        }}
      >
        <div style={{ width: 34, height: 34, borderRadius: 17, border: "6px solid #fff" }} />
      </div>
    </div>
  );
};

const HeartPulse: React.FC<{ p: number; beat: number }> = ({ p, beat }) => {
  const len = 420;
  return (
    <svg width={230} height={200} viewBox="0 0 230 200" style={{ transform: `scale(${1 + beat * 0.12})` }}>
      <path d="M115 185 C40 130 10 95 10 58 C10 28 34 8 62 8 C86 8 104 22 115 42 C126 22 144 8 168 8 C196 8 220 28 220 58 C220 95 190 130 115 185 Z" fill={ACCENT} opacity={p} />
      <polyline points="20,100 70,100 88,70 108,140 128,52 146,118 160,100 210,100" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

const Card: React.FC<{ x: number; y: number; w: number; h: number; s: number; o?: number; children: React.ReactNode }> = ({ x, y, w, h, s, o = 1, children }) => (
  <div
    style={{
      position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 44, background: "#fff",
      border: "10px solid #fff", boxShadow: `0 30px 70px ${BLUE_THEME.shadow}, 0 0 0 2px rgba(0,0,0,0.04)`,
      transform: `scale(${s})`, opacity: o, overflow: "hidden",
    }}
  >
    {children}
  </div>
);

// ---------------- màn mở ----------------
export const Intro: React.FC<{ cfg: IntroCfg }> = ({ cfg }) => {
  const raw = useSec();
  const fps = raw.fps;
  const t = IN_OFF + raw.t * IN_K;
  const f = t * fps;
  const HIT = 1.1;
  const card = sp(f, fps, 0.12, 12);
  const beat = Math.max(0, 1 - Math.abs(t - HIT) / 0.18) + 0.5 * Math.max(0, 1 - Math.abs(t - HIT - 0.6) / 0.15);
  const flash = interpolate(t, [HIT, HIT + 0.35], [0.55, 0], clamp);
  const l1 = fadeUp(t, 0.45), amp = sp(f, fps, 0.75, 9), l2 = fadeUp(t, 0.9);
  const hl = interpolate(t, [HIT - 0.05, HIT + 0.35], [0, 1], { ...clamp, easing: ease });
  const tape = interpolate(t, [1.3, 2.1], [0, 1], { ...clamp, easing: ease });
  const tag = sp(f, fps, 1.7, 14);
  return (
    <ThemeProvider value={BLUE_THEME}>
      <AbsoluteFill>
        <Backdrop tone="cool" />
        <Card x={80} y={470} w={920} h={980} s={0.6 + 0.4 * card} o={Math.min(1, card * 1.5)}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70 }}>
            <HeartPulse p={interpolate(t, [0.25, 0.95], [0, 1], { ...clamp, easing: ease })} beat={beat} />
            <div style={{ marginTop: 40, fontFamily: ANTON, fontSize: fit(cfg.line1, 168, 800), lineHeight: 1, color: CC.ink, opacity: l1, transform: `translateY(${(1 - l1) * 40}px)` }}>{cfg.line1}</div>
            <div style={{ fontFamily: ANTON, fontSize: 110, lineHeight: 1.05, color: ACCENT, transform: `scale(${amp})` }}>&amp;</div>
            <div style={{ position: "relative", marginTop: 18, opacity: l2, transform: `translateY(${(1 - l2) * 40}px)` }}>
              <div style={{ position: "absolute", left: -22, right: -22, top: -6, bottom: 4, background: ACCENT, transformOrigin: "left", transform: `scaleX(${hl})`, borderRadius: 10 }} />
              <div style={{ position: "relative", fontFamily: ANTON, fontSize: fit(cfg.line2, 168, 800), lineHeight: 1.08, color: hl > 0.5 ? "#fff" : CC.ink }}>{cfg.line2}</div>
            </div>
            <div style={{ marginTop: 46 }}>
              <Tape w={640} p={tape} />
            </div>
          </div>
        </Card>
        <div style={{ position: "absolute", left: 540, top: 1500, transform: `translateX(-50%) scale(${tag})`, background: CC.ink, color: "#fff", fontFamily: ANTON, fontSize: 46, padding: "8px 26px 10px", whiteSpace: "nowrap" }}>
          {cfg.tag}
        </div>
        <AbsoluteFill style={{ background: "#fff", opacity: flash, pointerEvents: "none" }} />
      </AbsoluteFill>
      {cfg.music ? <Audio src={staticFile(cfg.music)} volume={0.55} /> : null}
    </ThemeProvider>
  );
};

// ---------------- màn kết ----------------
const PhoneIcon: React.FC<{ size: number; ring: number }> = ({ size, ring }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: `rotate(${Math.sin(ring * 40) * 14 * Math.min(1, ring * 4)}deg)` }}>
    <path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
);

export const Outro: React.FC<{ cfg: OutroCfg }> = ({ cfg }) => {
  const raw = useSec();
  const fps = raw.fps;
  const t = raw.t * OUT_K;
  const f = t * fps;
  const card = sp(f, fps, 0.08, 12);
  const av = sp(f, fps, 0.3, 10);
  const name = fadeUp(t, 0.6);
  const role = fadeUp(t, 0.8);
  const pill = sp(f, fps, 1.1, 11);
  const pulse = t > 1.6 ? 1 + 0.035 * Math.sin((t - 1.6) * Math.PI * 2.5) : 1;
  const ring = Math.max(0, (t % 1.6) - 0.9 < 0.5 && t > 1.6 ? ((t % 1.6) - 0.9) / 0.5 : 0);
  const cta = fadeUp(t, 1.5);
  const follow = sp(f, fps, 2.0, 14);
  const AV = 400;
  return (
    <ThemeProvider value={BLUE_THEME}>
      <AbsoluteFill>
        <Backdrop tone="cool" />
        <Card x={80} y={330} w={920} h={1180} s={0.7 + 0.3 * card} o={Math.min(1, card * 1.5)}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: cfg.avatar ? 80 : 260 }}>
            {cfg.avatar ? (
              <div style={{ position: "relative", width: AV + 60, height: AV + 60, transform: `scale(${av})` }}>
                <svg width={AV + 60} height={AV + 60} style={{ position: "absolute", inset: 0, transform: `rotate(${t * 40}deg)` }}>
                  <circle cx={(AV + 60) / 2} cy={(AV + 60) / 2} r={AV / 2 + 22} fill="none" stroke={ACCENT} strokeWidth={8} strokeDasharray="38 20" strokeLinecap="round" />
                </svg>
                <div style={{ position: "absolute", left: 30, top: 30, width: AV, height: AV, borderRadius: "50%", overflow: "hidden", border: "10px solid #fff", boxShadow: `0 14px 40px ${BLUE_THEME.shadow}`, background: SOFT }}>
                  <Img src={staticFile(cfg.avatar)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", transform: "scale(1.35)", transformOrigin: "50% 30%" }} />
                </div>
              </div>
            ) : null}
            <div style={{ marginTop: 34, fontFamily: ANTON, fontSize: fit(cfg.name, 150, 820), lineHeight: 1, color: CC.ink, opacity: name, transform: `translateY(${(1 - name) * 30}px)` }}>{cfg.name}</div>
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 16, opacity: role }}>
              <div style={{ width: 50, height: 6, background: ACCENT, borderRadius: 3 }} />
              <div style={{ fontFamily: ANTON, fontSize: 52, color: ACCENT, letterSpacing: 1 }}>{cfg.role}</div>
              <div style={{ width: 50, height: 6, background: ACCENT, borderRadius: 3 }} />
            </div>
            {cfg.phone ? (
              <div style={{ marginTop: 60, display: "flex", alignItems: "center", gap: 28, background: ACCENT, borderRadius: 999, padding: "26px 56px 28px 34px", boxShadow: "0 10px 0 rgba(10,40,120,0.35), 0 24px 50px rgba(21,101,255,0.35)", transform: `scale(${pill * pulse})` }}>
                <div style={{ width: 96, height: 96, borderRadius: 48, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PhoneIcon size={64} ring={ring} />
                </div>
                <div style={{ fontFamily: ANTON, fontSize: 92, color: "#fff", letterSpacing: 2, lineHeight: 1 }}>{cfg.phone}</div>
              </div>
            ) : null}
            {cfg.cta ? <div style={{ marginTop: 34, fontFamily: SANS, fontWeight: 700, fontSize: 40, color: CC.gray, opacity: cta }}>{cfg.cta}</div> : null}
          </div>
        </Card>
        <div style={{ position: "absolute", left: 540, top: 1580, transform: `translateX(-50%) scale(${follow})`, background: CC.ink, color: "#fff", fontFamily: ANTON, fontSize: 46, padding: "8px 26px 10px", whiteSpace: "nowrap" }}>
          {cfg.follow ?? "THEO DÕI ĐỂ XEM TẬP TIẾP THEO"}
        </div>
      </AbsoluteFill>
      {cfg.music ? <Audio src={staticFile(cfg.music)} volume={0.5} /> : null}
    </ThemeProvider>
  );
};

// màn quét xanh nối các phần
const WIPE = 18;
export const Wipe: React.FC = () => {
  const f = useCurrentFrame();
  const { height: H } = useVideoConfig();
  const panel = (delay: number, color: string, z: number) => {
    const p = interpolate(f - delay, [0, WIPE - 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    return <div key={color} style={{ position: "absolute", left: 0, right: 0, top: H - p * 2.6 * H, height: 1.6 * H, background: color, borderRadius: 60, zIndex: z }} />;
  };
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {panel(0, "#8fb6ff", 1)}
      {panel(3, ACCENT, 2)}
    </AbsoluteFill>
  );
};

export const totalFrames = (bodyFrames: number, intro: boolean, outro: boolean) => (intro ? IN_F : 0) + bodyFrames + (outro ? OUT_F : 0);

export const Wrap: React.FC<{ children: React.ReactNode; bodyFrames: number; intro?: IntroCfg | null; outro?: OutroCfg | null }> = ({ children, bodyFrames, intro, outro }) => {
  const half = Math.round(WIPE / 2);
  const B0 = intro ? IN_F : 0;
  return (
    <AbsoluteFill style={{ background: CC.paper }}>
      {intro ? <Sequence from={0} durationInFrames={IN_F}><Intro cfg={intro} /></Sequence> : null}
      <Sequence from={B0} durationInFrames={bodyFrames}>{children}</Sequence>
      {outro ? <Sequence from={B0 + bodyFrames} durationInFrames={OUT_F}><Outro cfg={outro} /></Sequence> : null}
      {intro ? <Sequence from={IN_F - half} durationInFrames={WIPE + 4}><Wipe /></Sequence> : null}
      {outro ? <Sequence from={B0 + bodyFrames - half} durationInFrames={WIPE + 4}><Wipe /></Sequence> : null}
    </AbsoluteFill>
  );
};
