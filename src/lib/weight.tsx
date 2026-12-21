// Hình minh họa cho series cân nặng ("Sức Khỏe & Cân Nặng" / "Quản Lý Cân Nặng"), cùng kiểu hair.tsx:
// toạ độ ảo trong CanvasCard, mỗi hình nhận x, y (tâm), at, until, sc; giá trị động (0–1) truyền qua dyn.
// Nguyên tắc: không vẽ người thừa cân theo kiểu chế giễu (mặt vui/bình thường, dáng cân đối, màu dịu).
//   BodyFig      người đứng: fat 0→1 (gọn → tròn), thước dây quanh eo, đứng trên cân
//   BathScale    cân điện tử, số chạy từ kgFrom → kg
//   BmiGauge     đồng hồ BMI 4 vùng (WHO), kim chỉ bmi, vạch 23 châu Á
//   BellyCross   lát cắt ổ bụng: mỡ dưới da (sub) + mỡ nội tạng (visceral)
//   FatCell      cụm tế bào mỡ phình/xẹp (grow)
//   CompBody     dáng người tô theo thành phần cơ thể: nước, cơ, mỡ, xương
//   EnergySeesaw cân đòn NẠP vs ĐỐT (tilt -1…1)
//   WeightChart  biểu đồ cân nặng: yoyo / steady / crash, vẽ dần theo p
//   Drink        ly trà sữa + viên đường bật ra (sugar)
//   Plate        đĩa ăn cân bằng: 1/2 rau, 1/4 đạm, 1/4 tinh bột
//   GlycoWater   hạt glycogen giữ nước, release 0→1 nước rời đi
//   HealthIcon   biểu tượng tròn: sleep stress sit snack walk heart liver sugar water tape
import React from "react";
import { SANS, kf, useTime } from "./kit";
import { pop } from "./scene";
import { ANTON, CC } from "./canvasCard";
import { NewFoodGlyph, NEW_FOOD_KINDS, type NewFoodKind } from "./foodGlyphs";

const vis = (t: number, at: number, until?: number) => t >= at && (until === undefined || t < until);
const outK = (t: number, until?: number) => (until === undefined ? 1 : kf(t, [until - 0.2, until], [1, 0]));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const WC = {
  skin: "#f1c6a0",
  skinDark: "#e2b48c",
  hair: "#2b2118",
  fat: "#f7c948",
  fatEdge: "#e0a92a",
  muscle: "#e06a5f",
  muscleDark: "#c24f45",
  water: "#4fa8f0",
  bone: "#e9e4d8",
  organ: "#f2a3a0",
  green: "#22a06b",
  leaf: "#5cc46b",
  protein: "#e8875c",
  carb: "#f2c45a",
  under: "#29b6e6",
  normal: "#22b89a",
  over: "#6a4cf5",
  obese: "#e5484d",
  tape: "#ffd84a",
};

/** khung chung: căn tâm, pop khi xuất hiện, mờ khi until */
export const Frame: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; children: (t: number) => React.ReactNode }> = ({ x, y, at, until, sc = 1, children }) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const s = Math.max(0.85, pop(t, at)) * sc;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: outK(t, until) }}>{children(t)}</div>
  );
};

/** nhãn gạch nối (toạ độ trong svg, px) */
export const Tag: React.FC<{ t: number; at?: number; x: number; y: number; text: string; color?: string; dark?: boolean; size?: number }> = ({ t, at, x, y, text, color = CC.ink, dark, size = 34 }) => {
  if (at !== undefined && t < at) return null;
  const s = at === undefined ? 1 : pop(t, at);
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, whiteSpace: "nowrap",
        fontFamily: SANS, fontWeight: 800, fontSize: size, color: dark ? "#fff" : color, background: dark ? color : "#fff",
        padding: "8px 20px", borderRadius: 12, border: dark ? "none" : "3px solid #e2e2df", boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
      }}
    >
      {text}
    </div>
  );
};

// =====================================================================
// 1. BodyFig — người đứng (khung 420x760)
// =====================================================================
export const BodyFig: React.FC<{
  x: number; y: number; at: number; until?: number; sc?: number;
  /** 0 = gọn, 1 = tròn trịa */
  fat?: number;
  gender?: "f" | "m";
  shirt?: string;
  mood?: "happy" | "think" | "sad" | "surprised" | "worried";
  /** 0→1: nhìn xuyên vào trong thân (tim, gan nhiễm mỡ, mỡ nội tạng) — cảnh "lộ bên trong" */
  xray?: number;
  /** nơ trên tóc (linh vật series), màu nơ */
  bow?: string;
  /** thời điểm thước dây quấn quanh eo */
  tapeAt?: number;
  /** chữ trên thước, vd "90 cm" */
  waist?: string;
  /** đứng trên cân, hiện số kg */
  kg?: number;
  /** tô sáng vùng bụng (mỡ bụng) từ mốc này */
  bellyAt?: number;
}> = ({ x, y, at, until, sc, fat = 0.3, gender = "f", shirt = "#64748b", mood = "happy", xray = 0, bow, tapeAt, waist, kg, bellyAt }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const f = cl(fat);
      const sh = 92 + 18 * f; // vai
      const wa = 62 + 62 * f; // eo
      const hip = 78 + 48 * f;
      const belly = 10 + 46 * f;
      const tp = tapeAt !== undefined ? kf(t, [tapeAt, tapeAt + 0.7], [0, 1]) : 0;
      const bz = bellyAt !== undefined ? 0.35 + 0.25 * Math.sin((t - bellyAt) * 6) : 0;
      const breathe = 1 + 0.012 * Math.sin(t * 2.4);
      const onScale = kg !== undefined;
      const lift = onScale ? -40 : 0;
      return (
        <div style={{ position: "relative", width: 420, height: 760 }}>
          <svg width={420} height={760} viewBox="-210 -340 420 760" style={{ overflow: "visible" }}>
            {onScale ? (
              <g>
                <rect x={-150} y={330} width={300} height={56} rx={22} fill="#f4f4f2" stroke={CC.ink} strokeWidth={6} />
                <rect x={-60} y={340} width={120} height={36} rx={8} fill={CC.ink} />
              </g>
            ) : (
              <ellipse cx={0} cy={372} rx={140} ry={16} fill="rgba(0,0,0,0.12)" />
            )}
            <g transform={`translate(0 ${lift})`}>
              {/* chân */}
              <path d={`M${-hip + 18},150 L${-46 - 6 * f},360 L-8,360 L0,190 L8,360 L${46 + 6 * f},360 L${hip - 18},150 Z`} fill="#33415c" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
              <rect x={-58 - 6 * f} y={352} width={52} height={22} rx={10} fill={CC.ink} />
              <rect x={6} y={352} width={52 + 6 * f} height={22} rx={10} fill={CC.ink} />
              {/* tay */}
              <path d={`M${-sh + 6},-110 Q${-sh - 30 - 10 * f},20 ${-sh - 14},140`} stroke={WC.skin} strokeWidth={34 + 8 * f} fill="none" strokeLinecap="round" />
              <path d={`M${sh - 6},-110 Q${sh + 30 + 10 * f},20 ${sh + 14},140`} stroke={WC.skin} strokeWidth={34 + 8 * f} fill="none" strokeLinecap="round" />
              {/* thân */}
              <g transform={`scale(${breathe} 1)`}>
                <path
                  d={`M${-sh},-120 Q${-sh - 6},-150 ${-40},-150 H40 Q${sh + 6},-150 ${sh},-120
                      C${sh + 4},-40 ${wa + belly * 0.6},0 ${wa + belly},40
                      C${hip + 6},90 ${hip},140 ${hip - 6},170 H${-hip + 6}
                      C${-hip},140 ${-hip - 6},90 ${-wa - belly},40
                      C${-wa - belly * 0.6},0 ${-sh - 4},-40 ${-sh},-120 Z`}
                  fill={shirt} stroke="#fff" strokeWidth={8} strokeLinejoin="round"
                />
                {bz > 0 ? <ellipse cx={0} cy={50} rx={wa + belly - 10} ry={70 + 10 * f} fill={WC.fat} opacity={bz} /> : null}
              </g>
              {xray > 0 ? (
                <g>
                  <defs>
                    <clipPath id="xr-torso">
                      <path d={`M${-sh},-120 Q${-sh - 6},-150 ${-40},-150 H40 Q${sh + 6},-150 ${sh},-120
                        C${sh + 4},-40 ${wa + belly * 0.6},0 ${wa + belly},40
                        C${hip + 6},90 ${hip},140 ${hip - 6},170 H${-hip + 6}
                        C${-hip},140 ${-hip - 6},90 ${-wa - belly},40
                        C${-wa - belly * 0.6},0 ${-sh - 4},-40 ${-sh},-120 Z`} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#xr-torso)">
                    {/* màn hình chụp: lộ dần từ trên xuống theo vạch quét */}
                    <g>
                      <rect x={-200} y={-160} width={400} height={340 * cl(xray * 1.25)} fill="#0b1f4d" opacity={0.92} />
                      <g opacity={cl(xray * 1.6 - 0.3)}>
                        <ellipse cx={-28} cy={-92} rx={56} ry={40} fill="#f7b6b6" opacity={0.35} />
                        <ellipse cx={30} cy={-92} rx={56} ry={40} fill="#f7b6b6" opacity={0.35} />
                        <path d="M14,-100 C14,-124 46,-124 46,-100 C46,-80 14,-64 14,-60 C14,-64 -18,-80 -18,-100 C-18,-124 14,-124 14,-100 Z" fill={CC.red} transform="translate(-6 8)" />
                        {/* gan nhiễm mỡ */}
                        <path d="M-80,-30 Q-60,-58 10,-52 Q56,-48 52,-24 Q30,8 -40,10 Q-84,8 -80,-30 Z" fill="#e0b24a" stroke="#fff3c4" strokeWidth={4} />
                        {[[-50, -26], [-22, -36], [8, -26], [-34, -6], [24, -38]].map(([cx, cy], i) => (
                          <circle key={i} cx={cx} cy={cy} r={8} fill="#fff6d0" opacity={0.95} />
                        ))}
                        {/* mỡ nội tạng quanh ruột */}
                        {[[-50, 60], [-10, 80], [34, 58], [0, 120], [-44, 116], [44, 110]].map(([cx, cy], i) => (
                          <circle key={i} cx={cx} cy={cy} r={24 + (i % 3) * 5} fill="#f2c94c" opacity={0.85} />
                        ))}
                        <path d="M-56,90 Q-20,60 20,90 Q50,112 20,136 Q-20,150 -50,130" stroke="#f08a8a" strokeWidth={14} fill="none" strokeLinecap="round" />
                      </g>
                      {xray < 0.98 ? <rect x={-200} y={-160 + 340 * cl(xray * 1.25) - 4} width={400} height={8} fill="#5ec8ff" opacity={0.9} /> : null}
                    </g>
                  </g>
                </g>
              ) : null}
              {/* cổ + đầu */}
              <rect x={-24} y={-190} width={48} height={50} fill={WC.skinDark} />
              <circle cx={0} cy={-238} r={68 + 6 * f} fill={WC.skin} stroke="#fff" strokeWidth={8} />
              {gender === "f" ? (
                <path d={`M-78,-230 Q-80,-320 0,-322 Q80,-320 78,-230 L84,-150 Q60,-170 56,-240 Q0,-262 -56,-240 Q-60,-170 -84,-150 Z`} fill={WC.hair} />
              ) : (
                <path d="M-72,-240 Q-70,-318 0,-318 Q70,-318 72,-240 Q52,-280 0,-282 Q-52,-280 -72,-240 Z" fill={WC.hair} />
              )}
              {bow ? (
                <g transform="translate(52 -300) rotate(18)">
                  <path d="M0,0 L-34,-22 Q-42,0 -34,22 Z M0,0 L34,-22 Q42,0 34,22 Z" fill={bow} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
                  <circle r={11} fill={bow} stroke="#fff" strokeWidth={4} />
                </g>
              ) : null}
              {mood === "surprised" ? (
                <>
                  <circle cx={-24} cy={-238} r={11} fill={CC.ink} />
                  <circle cx={24} cy={-238} r={11} fill={CC.ink} />
                  <circle cx={-21} cy={-241} r={3.5} fill="#fff" />
                  <circle cx={27} cy={-241} r={3.5} fill="#fff" />
                  <path d="M-36,-262 Q-24,-272 -12,-264 M12,-264 Q24,-272 36,-262" stroke={CC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
                </>
              ) : mood === "worried" ? (
                <>
                  <circle cx={-24} cy={-234} r={7} fill={CC.ink} />
                  <circle cx={24} cy={-234} r={7} fill={CC.ink} />
                  <path d="M-38,-256 L-12,-264 M12,-264 L38,-256" stroke={CC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
                  <path d="M62,-268 Q70,-252 62,-242 Q54,-252 62,-268 Z" fill="#7cc7ff" stroke="#fff" strokeWidth={2} />
                </>
              ) : (
                <>
                  <circle cx={-24} cy={-236} r={7} fill={CC.ink} />
                  <circle cx={24} cy={-236} r={7} fill={CC.ink} />
                </>
              )}
              {f > 0.45 ? (
                <>
                  <circle cx={-44} cy={-212} r={12} fill="#f29b8a" opacity={0.5} />
                  <circle cx={44} cy={-212} r={12} fill="#f29b8a" opacity={0.5} />
                </>
              ) : null}
              {mood === "surprised" ? (
                <ellipse cx={0} cy={-200} rx={11} ry={15} fill={CC.ink} />
              ) : mood === "worried" ? (
                <path d="M-18,-198 Q-9,-206 0,-198 Q9,-190 18,-198" stroke={CC.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
              ) : mood === "happy" ? (
                <path d="M-20,-206 Q0,-190 20,-206" stroke={CC.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
              ) : mood === "sad" ? (
                <path d="M-18,-196 Q0,-210 18,-196" stroke={CC.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
              ) : (
                <path d="M-14,-200 H16" stroke={CC.ink} strokeWidth={6} strokeLinecap="round" />
              )}
              {/* thước dây quanh eo */}
              {tp > 0 ? (
                <g>
                  <path
                    d={`M${-(wa + belly) - 8},40 Q0,${70 + 8 * f} ${wa + belly + 8},40`}
                    stroke={WC.tape} strokeWidth={22} fill="none" strokeLinecap="round"
                    strokeDasharray={600} strokeDashoffset={600 * (1 - tp)}
                  />
                  <path
                    d={`M${-(wa + belly) - 8},40 Q0,${70 + 8 * f} ${wa + belly + 8},40`}
                    stroke={CC.ink} strokeWidth={3} fill="none" strokeDasharray="3 13" opacity={0.6 * tp}
                  />
                </g>
              ) : null}
            </g>
          </svg>
          {tp > 0.6 && waist ? <Tag t={t} at={(tapeAt ?? 0) + 0.5} x={210 + wa + belly + 40} y={340 + 120 + lift} text={waist} dark color={CC.ink} size={38} /> : null}
          {onScale ? (
            <div style={{ position: "absolute", left: 210, top: 340 + 358, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 30, color: "#7CFFB2", letterSpacing: 1 }}>
              {kg!.toFixed(1)}
            </div>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 2. BathScale — cân điện tử nhìn chéo (khung 460x300)
// =====================================================================
export const BathScale: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; kg: number; kgFrom?: number; countAt?: number; dur?: number; unit?: string; color?: string; hl?: boolean }> = ({
  x, y, at, until, sc, kg, kgFrom, countAt, dur = 1.2, unit = "KG", color = "#7CFFB2", hl,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = countAt ?? at + 0.2;
      const v = kgFrom === undefined ? kg : kf(t, [st, st + dur], [kgFrom, kg]);
      const blink = hl ? 0.5 + 0.5 * Math.sin(t * 8) : 0;
      return (
        <div style={{ position: "relative", width: 460, height: 300 }}>
          <svg width={460} height={300} viewBox="0 0 460 300">
            <ellipse cx={230} cy={282} rx={200} ry={16} fill="rgba(0,0,0,0.12)" />
            <path d="M40,110 Q40,60 90,60 H370 Q420,60 420,110 L440,230 Q440,270 400,270 H60 Q20,270 20,230 Z" fill="#f4f4f2" stroke={CC.ink} strokeWidth={7} />
            <path d="M58,120 H402" stroke="#dcdcd8" strokeWidth={4} />
            <rect x={130} y={84} width={200} height={84} rx={14} fill={CC.ink} stroke={hl ? WC.obese : CC.ink} strokeWidth={hl ? 6 : 0} opacity={1} />
            {hl ? <rect x={124} y={78} width={212} height={96} rx={18} fill="none" stroke={WC.obese} strokeWidth={5} opacity={blink} /> : null}
            <ellipse cx={140} cy={214} rx={54} ry={26} fill="#e6e6e2" />
            <ellipse cx={320} cy={214} rx={54} ry={26} fill="#e6e6e2" />
          </svg>
          <div style={{ position: "absolute", left: 230, top: 126, transform: "translate(-50%,-50%)", display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontFamily: ANTON, fontSize: 64, color, letterSpacing: 2, textShadow: `0 0 12px ${color}88` }}>{v.toFixed(1)}</span>
            <span style={{ fontFamily: ANTON, fontSize: 24, color }}>{unit}</span>
          </div>
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 3. BmiGauge — đồng hồ BMI (khung 720x460)
// =====================================================================
const BMI_MIN = 15, BMI_MAX = 40;
const angOf = (b: number) => Math.PI * (1 - (cl(b, BMI_MIN, BMI_MAX) - BMI_MIN) / (BMI_MAX - BMI_MIN));
const arcD = (r: number, b0: number, b1: number) => {
  const a0 = angOf(b0), a1 = angOf(b1);
  return `M${Math.cos(a0) * r},${-Math.sin(a0) * r} A${r},${r} 0 0 1 ${Math.cos(a1) * r},${-Math.sin(a1) * r}`;
};
export const BmiGauge: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; bmi: number; bmiFrom?: number; needleAt?: number; asia?: boolean; showValue?: boolean }> = ({
  x, y, at, until, sc, bmi, bmiFrom = BMI_MIN, needleAt, asia, showValue = true,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = needleAt ?? at + 0.3;
      const v = kf(t, [st, st + 1.1], [bmiFrom, bmi]);
      const a = angOf(v);
      const zones: [number, number, string, string][] = [
        [15, 18.5, WC.under, "THIẾU CÂN"],
        [18.5, 25, WC.normal, "BÌNH THƯỜNG"],
        [25, 30, WC.over, "THỪA CÂN"],
        [30, 40, WC.obese, "BÉO PHÌ"],
      ];
      const cur = zones.find((z) => v >= z[0] && v < z[1]) ?? zones[3];
      const R = 280;
      return (
        <div style={{ position: "relative", width: 720, height: 460 }}>
          <svg width={720} height={460} viewBox="-360 -340 720 460" style={{ overflow: "visible" }}>
            {zones.map((z) => (
              <path key={z[3]} d={arcD(R, z[0], z[1])} stroke={z[2]} strokeWidth={64} fill="none" opacity={cur === z ? 1 : 0.55} />
            ))}
            {[18.5, 25, 30].map((b) => {
              const aa = angOf(b);
              return <line key={b} x1={Math.cos(aa) * (R - 40)} y1={-Math.sin(aa) * (R - 40)} x2={Math.cos(aa) * (R + 40)} y2={-Math.sin(aa) * (R + 40)} stroke="#fff" strokeWidth={8} />;
            })}
            {asia ? (() => {
              const aa = angOf(23);
              return <line x1={Math.cos(aa) * (R - 46)} y1={-Math.sin(aa) * (R - 46)} x2={Math.cos(aa) * (R + 46)} y2={-Math.sin(aa) * (R + 46)} stroke={CC.ink} strokeWidth={6} strokeDasharray="10 8" />;
            })() : null}
            <line x1={0} y1={0} x2={Math.cos(a) * (R - 70)} y2={-Math.sin(a) * (R - 70)} stroke={CC.ink} strokeWidth={14} strokeLinecap="round" />
            <circle cx={0} cy={0} r={26} fill={CC.ink} />
            <circle cx={0} cy={0} r={10} fill="#fff" />
          </svg>
          {[18.5, 25, 30].map((b) => {
            const aa = angOf(b);
            return (
              <div key={b} style={{ position: "absolute", left: 360 + Math.cos(aa) * (R + 74), top: 340 - Math.sin(aa) * (R + 74), transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 34, color: CC.ink }}>
                {String(b).replace(".", ",")}
              </div>
            );
          })}
          {asia ? (
            <div style={{ position: "absolute", left: 360 + Math.cos(angOf(23)) * (R - 100), top: 340 - Math.sin(angOf(23)) * (R - 100), transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 24, color: CC.ink, background: "#fff", padding: "2px 10px", borderRadius: 8 }}>
              23 · CHÂU Á
            </div>
          ) : null}
          {showValue ? (
            <div style={{ position: "absolute", left: 360, top: 410, transform: "translate(-50%,-50%)", display: "flex", gap: 16, alignItems: "center" }}>
              <span style={{ fontFamily: ANTON, fontSize: 62, color: CC.ink }}>{v.toFixed(1).replace(".", ",")}</span>
              <span style={{ fontFamily: ANTON, fontSize: 34, color: "#fff", background: cur[2], padding: "4px 16px", borderRadius: 10 }}>{cur[3]}</span>
            </div>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 4. BellyCross — lát cắt ngang ổ bụng (khung 640x480)
// =====================================================================
export const BellyCross: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; sub?: number; visceral?: number; subAt?: number; visAt?: number }> = ({
  x, y, at, until, sc, sub = 0.4, visceral = 0.3, subAt, visAt,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const s = cl(sub), v = cl(visceral);
      const RX = 250, RY = 180;
      const fatT = 18 + 44 * s;
      const mx = RX - 8 - fatT, my = RY - 8 - fatT; // lớp cơ
      const ix = mx - 22, iy = my - 22; // khoang bụng
      const loops = [[-90, -40], [-20, -60], [60, -30], [-60, 40], [20, 30], [95, 40], [-10, -5]];
      const vf = [[-130, -10], [130, 0], [-40, 85], [60, -85], [0, 60], [-100, 70], [110, -60]];
      const pulseS = subAt !== undefined && t >= subAt ? 0.6 + 0.4 * Math.sin((t - subAt) * 7) : 0;
      const pulseV = visAt !== undefined && t >= visAt ? 0.6 + 0.4 * Math.sin((t - visAt) * 7) : 0;
      return (
        <div style={{ position: "relative", width: 640, height: 480 }}>
          <svg width={640} height={480} viewBox="-320 -240 640 480" style={{ overflow: "visible" }}>
            <ellipse cx={0} cy={0} rx={RX} ry={RY} fill={WC.skin} stroke="#fff" strokeWidth={8} />
            <ellipse cx={0} cy={0} rx={RX - 8} ry={RY - 8} fill={WC.fat} stroke={pulseS ? CC.ink : WC.fatEdge} strokeWidth={pulseS ? 6 : 3} strokeOpacity={pulseS || 1} />
            <ellipse cx={0} cy={0} rx={mx} ry={my} fill={WC.muscle} />
            <ellipse cx={0} cy={0} rx={ix} ry={iy} fill="#fbe3dc" />
            {/* cột sống */}
            <circle cx={0} cy={iy - 26} r={30} fill={WC.bone} stroke="#cfc7b6" strokeWidth={4} />
            {/* ruột */}
            {loops.map(([lx, ly], i) => (
              <ellipse key={i} cx={lx * (ix / 200)} cy={ly * (iy / 130)} rx={34} ry={24} fill={WC.organ} stroke="#d9827e" strokeWidth={4} />
            ))}
            {/* mỡ nội tạng */}
            {vf.map(([fx, fy], i) => {
              const r = 10 + 26 * v * (0.7 + 0.3 * ((i * 37) % 10) / 10);
              return <circle key={i} cx={fx * (ix / 200)} cy={fy * (iy / 130)} r={r} fill={WC.fat} stroke={pulseV ? CC.ink : WC.fatEdge} strokeWidth={pulseV ? 5 : 3} />;
            })}
          </svg>
          <Tag t={t} at={subAt} x={320 - 250} y={240 - 200} text="MỠ DƯỚI DA" />
          <Tag t={t} at={visAt} x={320 + 200} y={240 + 205} text="MỠ NỘI TẠNG" dark color={WC.obese} />
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 5. FatCell — cụm tế bào mỡ (khung 520x400)
// =====================================================================
export const FatCell: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; grow?: number; label?: string }> = ({ x, y, at, until, sc, grow = 0.5, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const g = cl(grow);
      const cells: [number, number][] = [[-140, -40], [-40, -90], [70, -60], [170, 10], [-110, 80], [10, 50], [120, 110], [-10, -10]];
      return (
        <div style={{ position: "relative", width: 520, height: 400 }}>
          <svg width={520} height={400} viewBox="-260 -200 520 400" style={{ overflow: "visible" }}>
            {cells.map(([cx, cy], i) => {
              const r = 34 + 40 * g + 4 * Math.sin(t * 2 + i);
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={r} fill="#fff4cf" stroke={WC.fatEdge} strokeWidth={5} />
                  <circle cx={cx - r * 0.18} cy={cy - r * 0.12} r={r * 0.72} fill={WC.fat} opacity={0.85} />
                  <circle cx={cx + r * 0.62} cy={cy + r * 0.45} r={7} fill="#8a6a2a" />
                </g>
              );
            })}
          </svg>
          {label ? <Tag t={t} x={260} y={380} text={label} dark color={CC.ink} /> : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 6. CompBody — dáng người tô theo thành phần cơ thể (khung 520x720)
// =====================================================================
export const CompBody: React.FC<{
  x: number; y: number; at: number; until?: number; sc?: number;
  /** % mỗi phần, mặc định người trưởng thành tham khảo */
  water?: number; muscle?: number; fat?: number; bone?: number;
  /** 0→1 tô dần từ dưới lên */
  fill?: number;
  labels?: boolean;
}> = ({ x, y, at, until, sc, water = 50, muscle = 25, fat = 20, bone = 5, fill = 1, labels = true }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const parts: [string, number, string][] = [
        ["XƯƠNG", bone, "#cfc7b6"],
        ["MỠ", fat, WC.fat],
        ["CƠ", muscle, WC.muscle],
        ["NƯỚC", water, WC.water],
      ];
      const tot = parts.reduce((s, p) => s + p[1], 0);
      const H = 640, top = -320;
      let acc = 0;
      const id = `cb${Math.round(water)}${Math.round(fat)}`;
      const shape =
        "M0,-320 C46,-320 62,-286 62,-252 C62,-214 44,-190 20,-182 C70,-176 104,-160 112,-110 L124,40 C126,58 100,60 96,42 L86,-60 L80,40 L92,300 C94,322 58,322 54,300 L16,80 H-16 L-54,300 C-58,322 -94,322 -92,300 L-80,40 L-86,-60 L-96,42 C-100,60 -126,58 -124,40 L-112,-110 C-104,-160 -70,-176 -20,-182 C-44,-190 -62,-214 -62,-252 C-62,-286 -46,-320 0,-320 Z";
      return (
        <div style={{ position: "relative", width: 520, height: 720 }}>
          <svg width={520} height={720} viewBox="-260 -350 520 720" style={{ overflow: "visible" }}>
            <defs>
              <clipPath id={id}><path d={shape} /></clipPath>
            </defs>
            <path d={shape} fill="#f1f1ee" />
            <g clipPath={`url(#${id})`}>
              {parts.map(([name, v, col]) => {
                const h = (v / tot) * H;
                const y0 = top + H - acc - h;
                acc += h;
                const shown = cl((fill * H - (H - (y0 - top) - h)) / h);
                return <rect key={name} x={-140} y={y0 + h * (1 - shown)} width={280} height={h * shown} fill={col} />;
              })}
            </g>
            <path d={shape} fill="none" stroke={CC.ink} strokeWidth={6} />
          </svg>
          {labels
            ? (() => {
                let a2 = 0;
                return parts.map(([name, v, col], i) => {
                  const h = (v / tot) * H;
                  const yc = 350 + top + H - a2 - h / 2;
                  a2 += h;
                  const ok = fill >= (a2 - h / 2) / H;
                  return ok ? (
                    <div key={name} style={{ position: "absolute", left: i % 2 ? 40 : 480, top: yc, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 28, color: "#fff", background: col === WC.fat ? "#c99a1c" : col, padding: "4px 12px", borderRadius: 10, whiteSpace: "nowrap" }}>
                      {name} {Math.round(v)}%
                    </div>
                  ) : null;
                });
              })()
            : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 7. EnergySeesaw — cân đòn NẠP vs ĐỐT (khung 760x440)
// =====================================================================
export const EnergySeesaw: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; tilt?: number; left?: string; right?: string }> = ({
  x, y, at, until, sc, tilt = 0, left = "NẠP VÀO", right = "ĐỐT ĐI",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const a = cl(tilt, -1, 1) * 14; // độ; dương = bên trái nặng hơn
      const rad = (a * Math.PI) / 180;
      const L = 300;
      const lx = -Math.cos(rad) * L, ly = Math.sin(rad) * L;
      const rx = Math.cos(rad) * L, ry = -Math.sin(rad) * L;
      return (
        <div style={{ position: "relative", width: 760, height: 440 }}>
          <svg width={760} height={440} viewBox="-380 -200 760 440" style={{ overflow: "visible" }}>
            <path d="M-60,200 L0,40 L60,200 Z" fill={CC.ink} />
            <line x1={lx} y1={40 + ly} x2={rx} y2={40 + ry} stroke={CC.ink} strokeWidth={14} strokeLinecap="round" />
            <circle cx={0} cy={40} r={16} fill="#fff" stroke={CC.ink} strokeWidth={6} />
            {/* đĩa trái: đồ ăn */}
            <g transform={`translate(${lx} ${40 + ly})`}>
              <line x1={0} y1={0} x2={0} y2={-40} stroke={CC.ink} strokeWidth={6} />
              <path d="M-110,-40 H110 Q100,-10 0,-6 Q-100,-10 -110,-40 Z" fill="#fff" stroke={CC.ink} strokeWidth={6} />
              <circle cx={-50} cy={-80} r={36} fill={WC.carb} stroke="#fff" strokeWidth={5} />
              <rect x={-10} y={-130} width={50} height={86} rx={10} fill="#c98b5b" stroke="#fff" strokeWidth={5} />
              <circle cx={70} cy={-74} r={30} fill={WC.protein} stroke="#fff" strokeWidth={5} />
            </g>
            {/* đĩa phải: ngọn lửa */}
            <g transform={`translate(${rx} ${40 + ry})`}>
              <line x1={0} y1={0} x2={0} y2={-40} stroke={CC.ink} strokeWidth={6} />
              <path d="M-110,-40 H110 Q100,-10 0,-6 Q-100,-10 -110,-40 Z" fill="#fff" stroke={CC.ink} strokeWidth={6} />
              <path d={`M0,-46 C-60,-60 -50,-120 -12,-${150 + 6 * Math.sin(t * 9)} C-14,-110 20,-110 18,-140 C60,-100 56,-56 0,-46 Z`} fill="#ff7a2f" stroke="#fff" strokeWidth={5} />
              <path d="M0,-50 C-24,-60 -20,-86 0,-100 C8,-80 26,-76 0,-50 Z" fill="#ffd84a" />
            </g>
          </svg>
          <div style={{ position: "absolute", left: 380 + lx, top: 200 + 40 + ly + 40, transform: "translate(-50%,0)", fontFamily: ANTON, fontSize: 36, color: CC.ink, whiteSpace: "nowrap" }}>{left}</div>
          <div style={{ position: "absolute", left: 380 + rx, top: 200 + 40 + ry + 40, transform: "translate(-50%,0)", fontFamily: ANTON, fontSize: 36, color: CC.ink, whiteSpace: "nowrap" }}>{right}</div>
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 8. WeightChart — biểu đồ cân nặng theo tuần (khung 760x460)
// =====================================================================
const CURVES: Record<string, (u: number) => number> = {
  // 0 = thấp, 1 = cao (kg)
  yoyo: (u) => 0.85 - 0.55 * Math.sin(Math.min(u, 0.45) / 0.45 * Math.PI / 2) + (u > 0.45 ? 0.7 * Math.sin(((u - 0.45) / 0.55) * Math.PI / 2) : 0),
  steady: (u) => 0.85 - 0.45 * u + 0.025 * Math.sin(u * 40),
  crash: (u) => 0.85 - 0.6 * Math.sin(Math.min(u, 0.3) / 0.3 * Math.PI / 2) + (u > 0.3 ? 0.4 * ((u - 0.3) / 0.7) : 0),
  gain: (u) => 0.25 + 0.55 * u + 0.03 * Math.sin(u * 30),
};
export const WeightChart: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; mode?: "yoyo" | "steady" | "crash" | "gain"; p?: number; color?: string; xLabel?: string; yLabel?: string; ghost?: "yoyo" | "steady" | "crash" | "gain" }> = ({
  x, y, at, until, sc, mode = "yoyo", p = 1, color = WC.obese, xLabel = "THỜI GIAN", yLabel = "CÂN NẶNG", ghost,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const W = 620, H = 340, X0 = 80, Y0 = 380;
      const path = (fn: (u: number) => number, pp: number) => {
        const n = 80;
        const pts: string[] = [];
        for (let i = 0; i <= n * cl(pp); i++) {
          const u = i / n;
          pts.push(`${X0 + u * W},${Y0 - fn(u) * H}`);
        }
        return pts.length > 1 ? "M" + pts.join(" L") : "";
      };
      const fn = CURVES[mode];
      const end = cl(p);
      const ex = X0 + end * W, ey = Y0 - fn(end) * H;
      return (
        <div style={{ position: "relative", width: 760, height: 460 }}>
          <svg width={760} height={460} viewBox="0 0 760 460">
            <line x1={X0} y1={Y0} x2={X0 + W + 20} y2={Y0} stroke={CC.ink} strokeWidth={6} />
            <line x1={X0} y1={Y0} x2={X0} y2={20} stroke={CC.ink} strokeWidth={6} />
            <path d={`M${X0 + W + 20},${Y0 - 12} L${X0 + W + 40},${Y0} L${X0 + W + 20},${Y0 + 12} Z`} fill={CC.ink} />
            <path d={`M${X0 - 12},24 L${X0},4 L${X0 + 12},24 Z`} fill={CC.ink} />
            {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={X0} y1={Y0 - g * H} x2={X0 + W} y2={Y0 - g * H} stroke="#e2e2de" strokeWidth={3} />)}
            {ghost ? <path d={path(CURVES[ghost], 1)} stroke="#b9b9b4" strokeWidth={8} fill="none" strokeDasharray="14 12" strokeLinecap="round" /> : null}
            <path d={path(fn, end)} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {end > 0.02 ? <circle cx={ex} cy={ey} r={14} fill="#fff" stroke={color} strokeWidth={7} /> : null}
          </svg>
          <div style={{ position: "absolute", left: X0 + W / 2, top: Y0 + 46, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 30, color: CC.gray }}>{xLabel}</div>
          <div style={{ position: "absolute", left: 30, top: Y0 - H / 2, transform: "translate(-50%,-50%) rotate(-90deg)", fontFamily: ANTON, fontSize: 30, color: CC.gray, whiteSpace: "nowrap" }}>{yLabel}</div>
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 9. Drink — ly trà sữa + viên đường (khung 520x560)
// =====================================================================
export const Drink: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; sugar?: number; sugarAt?: number; label?: string; color?: string }> = ({
  x, y, at, until, sc, sugar = 0, sugarAt, label, color = "#c9a27a",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = sugarAt ?? at + 0.4;
      return (
        <div style={{ position: "relative", width: 520, height: 560 }}>
          <svg width={520} height={560} viewBox="-260 -280 520 560" style={{ overflow: "visible" }}>
            <ellipse cx={-60} cy={262} rx={120} ry={14} fill="rgba(0,0,0,0.12)" />
            <rect x={-48} y={-270} width={26} height={170} rx={10} fill={WC.obese} transform="rotate(12 -35 -180)" />
            <path d="M-170,-120 H50 L22,250 H-142 Z" fill="#fff" stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
            <path d="M-162,-40 H42 L22,244 H-142 Z" fill={color} />
            {[...Array(9)].map((_, i) => (
              <circle key={i} cx={-120 + (i % 5) * 34 + (i > 4 ? 16 : 0)} cy={210 - (i > 4 ? 30 : 0)} r={14} fill="#3b2a20" />
            ))}
            <rect x={-186} y={-140} width={252} height={30} rx={12} fill={CC.ink} />
          </svg>
          {[...Array(Math.max(0, Math.round(sugar)))].map((_, i) => {
            const a = st + i * 0.18;
            if (t < a) return null;
            const s = pop(t, a);
            return (
              <div key={i} style={{ position: "absolute", left: 260 + 120 + (i % 2) * 76, top: 70 + Math.floor(i / 2) * 76, width: 62, height: 62, transform: `scale(${s}) rotate(${(i % 3) * 8 - 8}deg)`, background: "#fff", border: "5px solid #d8d8d4", borderRadius: 10, boxShadow: "0 6px 12px rgba(0,0,0,0.12)" }} />
            );
          })}
          {label ? <Tag t={t} at={st} x={260 + 160} y={40} text={label} dark color={WC.obese} size={30} /> : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 10. Plate — đĩa ăn cân bằng (khung 600x600)
// =====================================================================
export const Plate: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; fill?: number; labels?: boolean }> = ({ x, y, at, until, sc, fill = 1, labels = true }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const R = 230;
      const f = cl(fill) * 3; // 0–3 ngăn
      const wedge = (a0: number, a1: number, k: number) => {
        const a = a0 + (a1 - a0) * cl(k);
        const large = a - a0 > Math.PI ? 1 : 0;
        return `M0,0 L${Math.cos(a0) * R},${Math.sin(a0) * R} A${R},${R} 0 ${large} 1 ${Math.cos(a) * R},${Math.sin(a) * R} Z`;
      };
      const PI = Math.PI;
      return (
        <div style={{ position: "relative", width: 600, height: 600 }}>
          <svg width={600} height={600} viewBox="-300 -300 600 600">
            <circle cx={0} cy={8} r={286} fill="rgba(0,0,0,0.1)" />
            <circle cx={0} cy={0} r={282} fill="#fff" stroke="#e2e2de" strokeWidth={6} />
            <circle cx={0} cy={0} r={R + 6} fill="#f6f6f3" />
            <path d={wedge(PI / 2, PI * 1.5, f)} fill={WC.leaf} />
            <path d={wedge(-PI / 2, 0, f - 1)} fill={WC.protein} />
            <path d={wedge(0, PI / 2, f - 2)} fill={WC.carb} />
            {f > 0.6 ? [[-120, -60], [-150, 40], [-80, 110], [-60, -130]].map(([lx, ly], i) => <ellipse key={i} cx={lx} cy={ly} rx={34} ry={18} fill="#3f9e4f" transform={`rotate(${i * 40} ${lx} ${ly})`} />) : null}
            <line x1={0} y1={-R} x2={0} y2={R} stroke="#fff" strokeWidth={10} />
            <line x1={0} y1={0} x2={R} y2={0} stroke="#fff" strokeWidth={10} />
          </svg>
          {labels ? (
            <>
              {f > 0.8 ? <Tag t={t} x={170} y={300} text="1/2 RAU" dark color={WC.green} size={30} /> : null}
              {f > 1.8 ? <Tag t={t} x={430} y={190} text="1/4 ĐẠM" dark color="#c4612f" size={30} /> : null}
              {f > 2.8 ? <Tag t={t} x={430} y={410} text="1/4 TINH BỘT" dark color="#b88a14" size={30} /> : null}
            </>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 11. GlycoWater — glycogen giữ nước (khung 560x420)
// =====================================================================
export const GlycoWater: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; release?: number; labels?: boolean }> = ({ x, y, at, until, sc, release = 0, labels = true }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const r = cl(release);
      const core: [number, number][] = [[0, 0], [-56, -28], [56, -28], [-56, 40], [56, 40], [0, -70], [0, 76], [-104, 6], [104, 6]];
      const drops = [...Array(12)].map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const d = 170 + r * 150 + (i % 2) * 14;
        return [Math.cos(a) * d, Math.sin(a) * d * 0.8, a] as const;
      });
      return (
        <div style={{ position: "relative", width: 560, height: 420 }}>
          <svg width={560} height={420} viewBox="-280 -210 560 420" style={{ overflow: "visible" }}>
            {drops.map(([dx, dy], i) => (
              <path key={i} transform={`translate(${dx} ${dy + 4 * Math.sin(t * 3 + i)}) scale(${1 - 0.3 * r})`} d="M0,-26 C14,-6 20,4 20,12 A20,20 0 0 1 -20,12 C-20,4 -14,-6 0,-26 Z" fill={WC.water} opacity={1 - 0.75 * r} stroke="#fff" strokeWidth={3} />
            ))}
            {core.map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r={36} fill="#8a6fd6" stroke="#fff" strokeWidth={4} />
            ))}
          </svg>
          {labels ? (
            <>
              <Tag t={t} x={280} y={210} text="GLYCOGEN" dark color={CC.purple} size={26} />
              <Tag t={t} x={280 + 200} y={40} text={r > 0.3 ? "NƯỚC RỜI ĐI" : "NƯỚC"} dark color={WC.water} size={26} />
            </>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 12. HealthIcon — biểu tượng tròn (khung 240x300)
// =====================================================================
type IconKind = "sleep" | "stress" | "sit" | "snack" | "walk" | "heart" | "liver" | "sugar" | "water" | "tape";
const ICON_COL: Record<IconKind, string> = {
  sleep: "#4b5cc4", stress: "#e5484d", sit: "#64748b", snack: "#e8875c", walk: "#22a06b",
  heart: "#e5484d", liver: "#b5563f", sugar: "#6a4cf5", water: "#4fa8f0", tape: "#d9a228",
};
const IconGlyph: React.FC<{ kind: IconKind; t: number }> = ({ kind, t }) => {
  const w = "#fff";
  switch (kind) {
    case "sleep":
      return (
        <g>
          <path d="M20,-40 A50,50 0 1 0 40,30 A40,40 0 1 1 20,-40 Z" fill={w} />
          <text x={22} y={-26} fontFamily="Anton" fontSize={34} fill={w}>z</text>
          <text x={44} y={-48} fontFamily="Anton" fontSize={24} fill={w}>z</text>
        </g>
      );
    case "stress":
      return (
        <g stroke={w} strokeWidth={9} fill="none" strokeLinecap="round">
          <path d={`M-50,0 Q-25,${-30 - 6 * Math.sin(t * 10)} 0,0 T50,0`} />
          <path d="M-36,-44 L-16,-24 M36,-44 L16,-24 M-20,36 H20" />
        </g>
      );
    case "sit":
      return (
        <g fill={w}>
          <circle cx={-10} cy={-48} r={16} />
          <path d="M-24,-28 H6 V14 H40 V56 H24 V30 H-24 Z" />
          <rect x={-50} y={26} width={22} height={34} rx={6} />
          <rect x={-56} y={6} width={78} height={14} rx={6} opacity={0.8} />
        </g>
      );
    case "snack":
      return (
        <g>
          <path d="M-40,-50 H40 L30,50 H-30 Z" fill={w} />
          <rect x={-26} y={-20} width={52} height={36} rx={8} fill={ICON_COL.snack} />
          <path d="M-40,-50 L-30,-64 H30 L40,-50" fill="none" stroke={w} strokeWidth={6} />
        </g>
      );
    case "walk": {
      const k = Math.sin(t * 6) * 16;
      return (
        <g stroke={w} strokeWidth={14} strokeLinecap="round" fill="none">
          <circle cx={4} cy={-52} r={14} fill={w} stroke="none" />
          <path d="M0,-32 L-6,14" />
          <path d={`M-6,14 L${-20 + k},56 M-6,14 L${14 - k},56`} />
          <path d={`M-2,-22 L${-30 - k},${4} M-2,-22 L${26 + k},${-2}`} />
        </g>
      );
    }
    case "heart": {
      const b = 1 + 0.08 * Math.max(0, Math.sin(t * 8));
      return <path transform={`scale(${b})`} d="M0,46 C-50,10 -60,-14 -60,-30 C-60,-52 -42,-62 -28,-62 C-14,-62 -4,-54 0,-44 C4,-54 14,-62 28,-62 C42,-62 60,-52 60,-30 C60,-14 50,10 0,46 Z" fill={w} />;
    }
    case "liver":
      return <path d="M-60,-20 C-60,-50 -10,-56 30,-50 C64,-44 66,-20 50,0 C34,22 0,40 -30,40 C-54,40 -60,10 -60,-20 Z" fill={w} />;
    case "sugar":
      return (
        <g>
          <path d="M0,-58 C24,-24 40,-2 40,18 A40,40 0 0 1 -40,18 C-40,-2 -24,-24 0,-58 Z" fill={w} />
          <text x={0} y={34} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={ICON_COL.sugar}>Đ</text>
        </g>
      );
    case "water":
      return (
        <g>
          <path d="M-34,-56 H34 L26,56 H-26 Z" fill="none" stroke={w} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M-28,${-6 + 3 * Math.sin(t * 4)} H28 L24,52 H-24 Z`} fill={w} />
        </g>
      );
    case "tape":
      return (
        <g>
          <circle cx={-14} cy={0} r={42} fill={w} />
          <circle cx={-14} cy={0} r={14} fill={ICON_COL.tape} />
          <rect x={-14} y={30} width={78} height={22} rx={4} fill={w} />
        </g>
      );
  }
};
export const HealthIcon: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; kind: IconKind; label?: string; color?: string; off?: boolean }> = ({
  x, y, at, until, sc, kind, label, color, off,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const col = color ?? ICON_COL[kind];
      return (
        <div style={{ position: "relative", width: 240, height: label ? 300 : 240 }}>
          <svg width={240} height={240} viewBox="-120 -120 240 240" style={{ overflow: "visible" }}>
            <circle cx={0} cy={6} r={108} fill="rgba(0,0,0,0.1)" />
            <circle cx={0} cy={0} r={108} fill={col} stroke="#fff" strokeWidth={8} />
            <IconGlyph kind={kind} t={t} />
            {off ? <line x1={-78} y1={-78} x2={78} y2={78} stroke={CC.ink} strokeWidth={14} strokeLinecap="round" /> : null}
          </svg>
          {label ? <div style={{ position: "absolute", left: 120, top: 272, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 34, color: CC.ink, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// BỘ 2 (2026-12-19): Brain, Organs, MuscleArm, Gallbladder, SleepClock, FoodDiary, OilSpoon, Checkup, StepsPhone
// =====================================================================

/** 13. Brain — não + tín hiệu ĐÓI / NO (khung 560x460). hunger 0→1: sóng ĐÓI to dần, sóng NO nhỏ dần */
export const Brain: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; hunger?: number; labels?: boolean }> = ({ x, y, at, until, sc, hunger = 0.5, labels = true }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const h = cl(hunger);
      const wave = (k: number, col: string, side: number) =>
        [0, 1, 2].map((i) => {
          const ph = (t * 0.9 + i / 3) % 1;
          const r = 40 + ph * 100;
          const a = (55 * Math.PI) / 180;
          const cx = side * 150;
          const x0 = cx + side * Math.cos(a) * r, y0 = -Math.sin(a) * r, y1 = Math.sin(a) * r;
          return <path key={col + i} d={`M${x0},${y0 - 20} A${r},${r} 0 0 ${side > 0 ? 1 : 0} ${x0},${y1 - 20}`} stroke={col} strokeWidth={6 + 10 * k} fill="none" opacity={(1 - ph) * (0.3 + 0.7 * k)} strokeLinecap="round" />;
        });
      return (
        <div style={{ position: "relative", width: 560, height: 460 }}>
          <svg width={560} height={460} viewBox="-280 -230 560 460" style={{ overflow: "visible" }}>
            {wave(h, WC.obese, -1)}
            {wave(1 - h, WC.normal, 1)}
            <path d="M-150,10 C-170,-80 -100,-150 -20,-140 C30,-170 120,-150 140,-80 C180,-50 170,30 120,50 C110,100 40,110 0,90 C-40,110 -120,100 -130,60 C-160,50 -160,30 -150,10 Z" fill="#f4a6b8" stroke="#fff" strokeWidth={8} />
            <path d="M-100,-80 C-60,-100 -40,-60 -10,-90 M20,-110 C40,-70 80,-100 100,-60 M-120,0 C-80,-20 -60,30 -20,0 C10,-30 50,20 90,-10 M-80,60 C-50,40 -20,70 20,50" stroke="#d97a92" strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M-10,90 C-6,130 6,150 20,170" stroke="#f4a6b8" strokeWidth={30} strokeLinecap="round" fill="none" />
          </svg>
          {labels ? (
            <>
              <Tag t={t} x={70} y={60} text="ĐÓI" dark color={WC.obese} size={26 + 14 * h} />
              <Tag t={t} x={490} y={60} text="NO" dark color={WC.normal} size={26 + 14 * (1 - h)} />
            </>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

/** 14. Organs — thân người nhìn thấy tim, gan, tụy (khung 420x560). hl: cơ quan nhấp nháy; fattyLiver 0→1 gan vàng dần */
export const Organs: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; hl?: ("heart" | "liver" | "pancreas")[]; fattyLiver?: number; labels?: boolean }> = ({
  x, y, at, until, sc, hl = [], fattyLiver = 0, labels = true,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const fl = cl(fattyLiver);
      const blink = (k: string) => (hl.includes(k as any) ? 0.55 + 0.45 * Math.sin(t * 7) : 0);
      const beat = 1 + 0.07 * Math.max(0, Math.sin(t * 8));
      const liverCol = `rgb(${Math.round(181 + (232 - 181) * fl)},${Math.round(86 + (190 - 86) * fl)},${Math.round(63 + (70 - 63) * fl)})`;
      return (
        <div style={{ position: "relative", width: 420, height: 560 }}>
          <svg width={420} height={560} viewBox="-210 -280 420 560" style={{ overflow: "visible" }}>
            <path d="M-150,-220 Q-160,-260 -90,-262 H90 Q160,-260 150,-220 L170,180 Q172,270 90,270 H-90 Q-172,270 -170,180 Z" fill="#f6dccb" stroke="#fff" strokeWidth={8} />
            <ellipse cx={-70} cy={-110} rx={60} ry={90} fill="#f3c2c2" opacity={0.7} />
            <ellipse cx={70} cy={-110} rx={60} ry={90} fill="#f3c2c2" opacity={0.7} />
            {blink("heart") ? <circle cx={20} cy={-90} r={78} fill="none" stroke={CC.ink} strokeWidth={6} opacity={blink("heart")} strokeDasharray="12 10" /> : null}
            <path transform={`translate(20 -90) scale(${beat})`} d="M0,46 C-50,10 -60,-14 -60,-30 C-60,-52 -42,-62 -28,-62 C-14,-62 -4,-54 0,-44 C4,-54 14,-62 28,-62 C42,-62 60,-52 60,-30 C60,-14 50,10 0,46 Z" fill="#e5484d" stroke="#fff" strokeWidth={5} />
            {blink("liver") ? <ellipse cx={-50} cy={40} rx={130} ry={74} fill="none" stroke={CC.ink} strokeWidth={6} opacity={blink("liver")} strokeDasharray="12 10" /> : null}
            <path d="M-160,20 C-160,-20 -40,-30 60,-14 C90,-8 80,30 40,50 C-10,80 -100,96 -140,80 C-162,70 -160,50 -160,20 Z" fill={liverCol} stroke="#fff" strokeWidth={5} />
            {fl > 0.3 ? [[-110, 30], [-60, 50], [-20, 20], [10, 40]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={8 + 8 * fl} fill="#fff3c4" opacity={0.8} />) : null}
            {blink("pancreas") ? <ellipse cx={60} cy={110} rx={100} ry={40} fill="none" stroke={CC.ink} strokeWidth={6} opacity={blink("pancreas")} strokeDasharray="12 10" /> : null}
            <path d="M-20,110 C10,90 80,88 140,100 C150,110 140,128 120,126 C80,122 30,130 -10,132 C-30,130 -30,116 -20,110 Z" fill="#f2b66d" stroke="#fff" strokeWidth={5} />
            <path d="M-60,160 C-90,170 -90,220 -40,220 C0,230 40,210 80,220 C120,226 130,180 100,166" stroke="#efa0a0" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.8} />
          </svg>
          {labels ? (
            <>
              <Tag t={t} x={210 + 150} y={280 - 120} text="TIM" size={26} dark={hl.includes("heart")} color="#e5484d" />
              <Tag t={t} x={210 - 150} y={280 + 130} text={fl > 0.5 ? "GAN NHIỄM MỠ" : "GAN"} size={26} dark={hl.includes("liver")} color="#b5563f" />
              <Tag t={t} x={210 + 150} y={280 + 160} text="TỤY" size={26} dark={hl.includes("pancreas")} color="#d08a2c" />
            </>
          ) : null}
        </div>
      );
    }}
  </Frame>
);

/** 15. MuscleArm — cánh tay nâng tạ (khung 520x460). lift 0→1 gập tay; strength 0→1 bắp tay to */
export const MuscleArm: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; lift?: number; strength?: number; label?: string }> = ({ x, y, at, until, sc, lift = 0.5, strength = 0.5, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const l = cl(lift), s = cl(strength);
      const ang = -10 - 100 * l; // cẳng tay
      const rad = (ang * Math.PI) / 180;
      const ex = 40, ey = 60; // khuỷu
      const hx = ex + Math.cos(rad) * 190, hy = ey + Math.sin(rad) * 190;
      const bulge = 30 + 40 * s * (0.5 + 0.5 * l);
      return (
        <div style={{ position: "relative", width: 520, height: 460 }}>
          <svg width={520} height={460} viewBox="-260 -230 520 460" style={{ overflow: "visible" }}>
            <path d={`M-220,90 L${ex},${ey}`} stroke={WC.skin} strokeWidth={86} strokeLinecap="round" />
            <ellipse cx={-80} cy={70 - bulge * 0.4} rx={90} ry={bulge} fill={WC.skin} />
            <path d={`M-140,${50 - bulge * 0.5} Q-80,${30 - bulge * 1.1} -20,${50 - bulge * 0.5}`} stroke={WC.skinDark} strokeWidth={6} fill="none" />
            <path d={`M${ex},${ey} L${hx},${hy}`} stroke={WC.skin} strokeWidth={70} strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={44} fill={WC.skinDark} />
            <g transform={`translate(${hx} ${hy}) rotate(${ang + 90})`}>
              <rect x={-110} y={-14} width={220} height={28} rx={10} fill="#4b4b4b" />
              <rect x={-150} y={-54} width={44} height={108} rx={12} fill={CC.ink} />
              <rect x={106} y={-54} width={44} height={108} rx={12} fill={CC.ink} />
            </g>
          </svg>
          {label ? <Tag t={t} x={260} y={430} text={label} dark color={WC.muscleDark} size={30} /> : null}
        </div>
      );
    }}
  </Frame>
);

/** 16. Gallbladder — túi mật + sỏi (khung 460x440). stones = số viên, stonesAt mốc bắt đầu hiện */
export const Gallbladder: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; stones?: number; stonesAt?: number; label?: string }> = ({ x, y, at, until, sc, stones = 0, stonesAt, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = stonesAt ?? at + 0.4;
      const pos: [number, number][] = [[-20, 80], [30, 70], [5, 40], [-40, 40], [40, 30], [-10, 0], [25, -10]];
      return (
        <div style={{ position: "relative", width: 460, height: 440 }}>
          <svg width={460} height={440} viewBox="-230 -220 460 440" style={{ overflow: "visible" }}>
            <path d="M-120,-160 C-60,-190 40,-200 120,-150" stroke="#6bb36b" strokeWidth={26} fill="none" strokeLinecap="round" />
            <path d="M0,-150 C-10,-120 -6,-100 0,-90" stroke="#6bb36b" strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d="M0,-100 C90,-90 110,40 70,120 C40,170 -40,170 -70,120 C-110,40 -90,-90 0,-100 Z" fill="#7cc47c" stroke="#fff" strokeWidth={8} />
            <path d="M-30,-60 C-60,0 -50,80 -30,110" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
            {pos.slice(0, Math.round(stones)).map(([sx, sy], i) => {
              const a = st + i * 0.15;
              if (t < a) return null;
              return <path key={i} transform={`translate(${sx} ${sy}) scale(${pop(t, a)}) rotate(${i * 50})`} d="M-16,-10 L4,-18 L18,-4 L12,14 L-8,16 L-18,2 Z" fill="#c9a24a" stroke="#7a5b1c" strokeWidth={4} />;
            })}
          </svg>
          {label ? <Tag t={t} at={st} x={230} y={420} text={label} dark color="#7a5b1c" size={28} /> : null}
        </div>
      );
    }}
  </Frame>
);

/** 17. SleepClock — đồng hồ giờ ngủ (khung 460x500). hours = số giờ ngủ (tô cung), good = mốc khuyến nghị (mặc định 7) */
export const SleepClock: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; hours: number; hoursFrom?: number; good?: number; fillAt?: number }> = ({ x, y, at, until, sc, hours, hoursFrom = 0, good = 7, fillAt }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = fillAt ?? at + 0.3;
      const h = kf(t, [st, st + 1.2], [hoursFrom, hours]);
      const R = 170;
      const arc = (hh: number) => {
        const a = (hh / 12) * Math.PI * 2;
        const large = hh > 6 ? 1 : 0;
        return `M0,${-R} A${R},${R} 0 ${large} 1 ${Math.sin(a) * R},${-Math.cos(a) * R}`;
      };
      const ok = h >= good;
      const col = ok ? WC.normal : WC.obese;
      return (
        <div style={{ position: "relative", width: 460, height: 500 }}>
          <svg width={460} height={460} viewBox="-230 -230 460 460" style={{ overflow: "visible" }}>
            <circle cx={0} cy={0} r={210} fill="#1f2a4d" stroke="#fff" strokeWidth={8} />
            <circle cx={0} cy={0} r={R} fill="none" stroke="#33406b" strokeWidth={34} />
            {h > 0.05 ? <path d={arc(Math.min(h, 11.99))} fill="none" stroke={col} strokeWidth={34} strokeLinecap="round" /> : null}
            {(() => {
              const a = (good / 12) * Math.PI * 2;
              return <line x1={Math.sin(a) * (R - 30)} y1={-Math.cos(a) * (R - 30)} x2={Math.sin(a) * (R + 30)} y2={-Math.cos(a) * (R + 30)} stroke="#fff" strokeWidth={6} strokeDasharray="6 6" />;
            })()}
            <path transform="translate(0 -70) scale(0.7)" d="M-10,-70 A60,60 0 1 0 40,20 A48,48 0 1 1 -10,-70 Z" fill="#ffd84a" />
          </svg>
          <div style={{ position: "absolute", left: 230, top: 270, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 64, color: "#fff", whiteSpace: "nowrap" }}>{h.toFixed(0)} GIỜ</div>
          <div style={{ position: "absolute", left: 230, top: 485, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 30, color: "#fff", background: col, padding: "4px 16px", borderRadius: 10, whiteSpace: "nowrap" }}>{ok ? "NGỦ ĐỦ" : "NGỦ THIẾU"}</div>
        </div>
      );
    }}
  </Frame>
);

/** 18. FoodDiary — sổ ghi chép ăn uống (khung 440x540). rows = dòng chữ, tick từng dòng theo p 0→1 */
export const FoodDiary: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; rows?: string[]; p?: number; title?: string }> = ({
  x, y, at, until, sc, rows = ["Sáng: bánh mì", "Cà phê sữa", "Trưa: cơm gà", "Trà sữa", "Tối: bún"], p = 1, title = "NHẬT KÝ ĂN UỐNG",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const n = rows.length;
      const shown = cl(p) * n;
      return (
        <div style={{ position: "relative", width: 440, height: 540, background: "#fffdf4", borderRadius: 18, border: "6px solid " + CC.ink, boxShadow: "10px 12px 0 rgba(0,0,0,0.12)" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 46, bottom: 0, borderRight: "4px solid #f0a0a0" }} />
          {[...Array(6)].map((_, i) => <div key={i} style={{ position: "absolute", left: -18, top: 60 + i * 76, width: 30, height: 14, borderRadius: 7, background: CC.ink }} />)}
          <div style={{ position: "absolute", left: 66, top: 22, fontFamily: ANTON, fontSize: 32, color: CC.ink }}>{title}</div>
          {rows.map((r, i) => {
            const k = cl(shown - i);
            if (k <= 0) return null;
            return (
              <div key={i} style={{ position: "absolute", left: 66, top: 92 + i * 84, width: 340, height: 70, borderBottom: "3px solid #dfe6f2", display: "flex", alignItems: "center", gap: 14, opacity: k }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, border: "4px solid " + CC.ink, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 26, color: WC.green }}>{k > 0.6 ? <svg width={26} height={26} viewBox="0 0 26 26"><path d="M3,14 L10,21 L23,5" stroke={WC.green} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> : null}</div>
                <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: CC.ink, whiteSpace: "nowrap" }}>{r}</div>
              </div>
            );
          })}
        </div>
      );
    }}
  </Frame>
);

/** 19. OilSpoon — muỗng dầu ăn rót + calo (khung 520x420). pour 0→1; label vd "1 MUỖNG ≈ 120 KCAL" */
export const OilSpoon: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; pour?: number; label?: string }> = ({ x, y, at, until, sc, pour = 1, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const p = cl(pour);
      return (
        <div style={{ position: "relative", width: 520, height: 420 }}>
          <svg width={520} height={420} viewBox="-260 -210 520 420" style={{ overflow: "visible" }}>
            <g transform={`rotate(${-20 + 60 * p} -120 -110)`}>
              <path d="M-170,-190 H-70 V-150 Q-60,-120 -60,-90 V20 Q-60,40 -80,40 H-160 Q-180,40 -180,20 V-90 Q-180,-120 -170,-150 Z" fill="#f7d54a" opacity={0.9} stroke="#fff" strokeWidth={6} />
              <rect x={-150} y={-214} width={60} height={30} rx={6} fill={WC.green} />
              <rect x={-164} y={-70} width={88} height={60} rx={8} fill="#fff" />
            </g>
            {p > 0.6 ? <path d={`M-60,-40 Q-30,${0} 0,${60}`} stroke="#f2c42a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={kf(p, [0.6, 0.8], [0, 1])} /> : null}
            <path d="M-20,80 Q60,40 140,80 Q120,130 60,130 Q0,130 -20,80 Z" fill="#d8d8d4" stroke="#9a9a96" strokeWidth={5} />
            <path d="M140,80 L240,40" stroke="#9a9a96" strokeWidth={16} strokeLinecap="round" />
            <path d={`M0,84 Q60,${84 - 30 * p} 120,84 Q100,${84 + 30 * p} 60,${84 + 34 * p} Q20,${84 + 30 * p} 0,84 Z`} fill="#f2c42a" opacity={p} />
          </svg>
          {label ? <Tag t={t} x={300} y={390} text={label} dark color="#b88a14" size={28} /> : null}
        </div>
      );
    }}
  </Frame>
);

/** 20. Checkup — phiếu khám sức khỏe (khung 460x560). items [tên, trạng thái "ok"|"warn"|"bad"]; p 0→1 hiện dần */
export const Checkup: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; items?: [string, "ok" | "warn" | "bad"][]; p?: number; title?: string }> = ({
  x, y, at, until, sc, items = [["Vòng eo", "warn"], ["Huyết áp", "ok"], ["Đường huyết", "warn"], ["Mỡ máu", "bad"]], p = 1, title = "KIỂM TRA SỨC KHỎE",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const col = { ok: WC.normal, warn: "#f2a23a", bad: WC.obese };
      const txt = { ok: "ỔN", warn: "LƯU Ý", bad: "CAO" };
      const shown = cl(p) * items.length;
      return (
        <div style={{ position: "relative", width: 460, height: 560 }}>
          <div style={{ position: "absolute", left: 0, top: 30, width: 460, height: 530, background: "#fff", borderRadius: 22, border: "6px solid " + CC.ink, boxShadow: "10px 12px 0 rgba(0,0,0,0.12)" }} />
          <div style={{ position: "absolute", left: 150, top: 6, width: 160, height: 56, borderRadius: 14, background: "#9aa0a6", border: "6px solid " + CC.ink }} />
          <div style={{ position: "absolute", left: 40, top: 90, fontFamily: ANTON, fontSize: 34, color: CC.ink }}>{title}</div>
          {items.map(([name, st], i) => {
            const k = cl(shown - i);
            if (k <= 0) return null;
            return (
              <div key={i} style={{ position: "absolute", left: 40, top: 160 + i * 92, width: 380, height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "3px solid #ececea", opacity: k, transform: `translateX(${(1 - k) * 30}px)` }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: CC.ink }}>{name}</div>
                <div style={{ fontFamily: ANTON, fontSize: 26, color: "#fff", background: col[st], padding: "4px 14px", borderRadius: 10 }}>{txt[st]}</div>
              </div>
            );
          })}
        </div>
      );
    }}
  </Frame>
);

/** 21. StepsPhone — điện thoại đếm bước (khung 320x560). steps chạy tới, goal mục tiêu */
export const StepsPhone: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; steps: number; stepsFrom?: number; goal?: number; countAt?: number }> = ({ x, y, at, until, sc, steps, stepsFrom = 0, goal = 7000, countAt }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const st = countAt ?? at + 0.3;
      const v = kf(t, [st, st + 1.5], [stepsFrom, steps]);
      const p = cl(v / goal);
      const R = 100, C = 2 * Math.PI * R;
      return (
        <div style={{ position: "relative", width: 320, height: 560 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 48, background: CC.ink, boxShadow: "10px 12px 0 rgba(0,0,0,0.12)" }} />
          <div style={{ position: "absolute", left: 16, top: 16, right: 16, bottom: 16, borderRadius: 36, background: "#f6f8fc" }} />
          <svg width={320} height={320} viewBox="-160 -160 320 320" style={{ position: "absolute", left: 0, top: 70 }}>
            <circle cx={0} cy={0} r={R} fill="none" stroke="#e3e8f2" strokeWidth={26} />
            <circle cx={0} cy={0} r={R} fill="none" stroke={p >= 1 ? WC.normal : "#1565ff"} strokeWidth={26} strokeDasharray={`${C * p} ${C}`} strokeLinecap="round" transform="rotate(-90)" />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 230, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 52, color: CC.ink }}>{fmtN(v)}</div>
          <div style={{ position: "absolute", left: 160, top: 280, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 22, color: CC.soft }}>BƯỚC</div>
          <div style={{ position: "absolute", left: 160, top: 440, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 24, color: CC.gray, whiteSpace: "nowrap" }}>MỤC TIÊU {fmtN(goal)}</div>
        </div>
      );
    }}
  </Frame>
);
const fmtN = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// =====================================================================
// BỘ 3 (2026-12-21): WallClock, FoodItem, Fridge, PartyCalendar, CompareCurve, Hand
// =====================================================================
const NAMED: Record<string, string> = {
  red: "#e5484d", green: "#22a06b", blue: "#2f6bff", gray: "#9aa0a6", amber: "#e0a92a", purple: "#6a4cf5", teal: "#22b89a", ink: "#151515", orange: "#e8875c",
};
export const nc = (c?: string, d = "#2f6bff") => (c ? NAMED[c] ?? c : d);
const pad2 = (n: number) => (n < 10 ? "0" : "") + n;

/** 22. WallClock — đồng hồ treo tường (khung 440x520). hour 0–24 (19.5 = 19:30); spinAt + hourFrom = kim quay tới hour; night = mặt tối + trăng */
export const WallClock: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; hour?: number; hourFrom?: number; spinAt?: number; night?: boolean; label?: string; color?: string }> = ({
  x, y, at, until, sc, hour = 19, hourFrom, spinAt, night, label, color,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const h = spinAt !== undefined && hourFrom !== undefined ? kf(t, [spinAt, spinAt + 1.4], [hourFrom, hour]) : hour;
      const dark = night ?? (h >= 18 || h < 6);
      const R = 180;
      const ha = ((h % 12) / 12) * 360, ma = ((h % 1) * 360);
      const hh = Math.floor(h + 1e-6) % 24, mm = Math.round(((h % 1) * 60)) % 60;
      const face = dark ? "#1f2a4d" : "#fff", ink = dark ? "#fff" : CC.ink;
      return (
        <div style={{ position: "relative", width: 440, height: 520 }}>
          <svg width={440} height={440} viewBox="-220 -220 440 440" style={{ overflow: "visible" }}>
            <circle cx={6} cy={10} r={R + 22} fill="rgba(0,0,0,0.12)" />
            <circle cx={0} cy={0} r={R + 22} fill={nc(color, dark ? "#4b5cc4" : "#2f6bff")} />
            <circle cx={0} cy={0} r={R} fill={face} />
            {[...Array(12)].map((_, i) => {
              const a = (i / 12) * Math.PI * 2, big = i % 3 === 0;
              return <line key={i} x1={Math.sin(a) * (R - (big ? 34 : 22))} y1={-Math.cos(a) * (R - (big ? 34 : 22))} x2={Math.sin(a) * (R - 10)} y2={-Math.cos(a) * (R - 10)} stroke={ink} strokeWidth={big ? 9 : 5} strokeLinecap="round" />;
            })}
            {dark ? <path transform="translate(-6 -92) scale(0.55)" d="M-10,-70 A60,60 0 1 0 40,20 A48,48 0 1 1 -10,-70 Z" fill="#ffd84a" /> : null}
            <line x1={0} y1={0} x2={Math.sin((ha * Math.PI) / 180) * 96} y2={-Math.cos((ha * Math.PI) / 180) * 96} stroke={ink} strokeWidth={16} strokeLinecap="round" />
            <line x1={0} y1={0} x2={Math.sin((ma * Math.PI) / 180) * 140} y2={-Math.cos((ma * Math.PI) / 180) * 140} stroke={WC.obese} strokeWidth={9} strokeLinecap="round" />
            <circle cx={0} cy={0} r={14} fill={ink} />
          </svg>
          <div style={{ position: "absolute", left: 220, top: 482, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 46, color: "#fff", background: dark ? "#1f2a4d" : CC.ink, padding: "2px 22px 6px", borderRadius: 12, whiteSpace: "nowrap" }}>
            {label ?? `${pad2(hh)}:${pad2(mm)}`}
          </div>
        </div>
      );
    }}
  </Frame>
);

/** 23. FoodItem — món ăn/đồ uống lẻ (khung 300x360). kind: yogurt egg beer water wine fried rice meat cake fish milk chicken salad radish carrot broccoli apple banana bread noodle; off = gạch chéo */
type FoodKind = "yogurt" | "egg" | "beer" | "water" | "wine" | "fried" | "rice" | "meat" | "cake"
  | "fish" | "milk" | "chicken" | "salad" | "radish" | "carrot" | "broccoli" | "apple" | "banana" | "bread" | "noodle" | NewFoodKind;
const FoodGlyph: React.FC<{ kind: FoodKind; t: number }> = ({ kind, t }) => {
  if ((NEW_FOOD_KINDS as readonly string[]).includes(kind)) return <NewFoodGlyph kind={kind as NewFoodKind} t={t} />;
  switch (kind) {
    case "yogurt":
      return (
        <g>
          <path d="M-80,-60 H80 L62,96 H-62 Z" fill="#fff" stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-74,-8 H74 L68,44 H-68 Z" fill="#7cc4f5" />
          <text x={0} y={30} textAnchor="middle" fontFamily="Anton" fontSize={34} fill="#fff">YOGURT</text>
          <rect x={-92} y={-82} width={184} height={26} rx={8} fill="#cfd6e0" stroke={CC.ink} strokeWidth={6} />
        </g>
      );
    case "egg":
      return (
        <g>
          <ellipse cx={0} cy={86} rx={100} ry={16} fill="rgba(0,0,0,0.1)" />
          <path d="M0,-100 C62,-100 92,-10 92,30 C92,80 50,100 0,100 C-50,100 -92,80 -92,30 C-92,-10 -62,-100 0,-100 Z" fill="#fff" stroke="#e2ddd2" strokeWidth={6} />
          <circle cx={0} cy={30} r={46} fill="#ffc531" stroke="#f0a91c" strokeWidth={5} />
          <ellipse cx={-14} cy={16} rx={12} ry={8} fill="#ffe08a" />
        </g>
      );
    case "beer":
      return (
        <g>
          <path d="M60,-40 H96 A26,26 0 0 1 96,40 H60" fill="none" stroke={CC.ink} strokeWidth={14} />
          <rect x={-70} y={-70} width={140} height={170} rx={14} fill="#f6b73c" stroke={CC.ink} strokeWidth={7} />
          {[...Array(5)].map((_, i) => <circle key={i} cx={-40 + (i % 3) * 36} cy={80 - ((t * 60 + i * 37) % 130)} r={6} fill="#fff3c9" opacity={0.8} />)}
          {[-56, -22, 14, 48].map((cx, i) => <circle key={i} cx={cx} cy={-74 - (i % 2) * 8} r={30} fill="#fff" stroke="#e8e3d8" strokeWidth={4} />)}
        </g>
      );
    case "water":
      return (
        <g>
          <path d="M-66,-96 H66 L52,100 H-52 Z" fill="#eaf6ff" stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M-60,${-30 + 4 * Math.sin(t * 4)} Q-20,${-42 + 4 * Math.sin(t * 4)} 20,${-30} T60,-30 L52,96 H-52 Z`} fill="#4fa8f0" opacity={0.85} />
          <rect x={-40} y={-10} width={12} height={70} rx={6} fill="#fff" opacity={0.6} />
        </g>
      );
    case "wine":
      return (
        <g>
          <path d="M-70,-100 H70 C70,-20 40,10 0,10 C-40,10 -70,-20 -70,-100 Z" fill="#fff" stroke={CC.ink} strokeWidth={7} />
          <path d="M-66,-50 H66 C60,-6 34,6 0,6 C-34,6 -60,-6 -66,-50 Z" fill="#b3123a" />
          <rect x={-7} y={8} width={14} height={76} fill={CC.ink} />
          <ellipse cx={0} cy={90} rx={56} ry={12} fill={CC.ink} />
        </g>
      );
    case "fried":
      return (
        <g>
          <ellipse cx={0} cy={50} rx={130} ry={46} fill="#fff" stroke="#e2e2de" strokeWidth={6} />
          {[[-50, 10, -20], [30, 0, 25], [-5, 30, 5]].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
              <rect x={-8} y={-70} width={16} height={46} rx={8} fill="#f4ead8" stroke="#d8c7a8" strokeWidth={3} />
              <ellipse cx={0} cy={0} rx={44} ry={36} fill="#c8792e" stroke="#9b5418" strokeWidth={5} />
              <circle cx={-12} cy={-8} r={5} fill="#e9a65a" /><circle cx={14} cy={6} r={4} fill="#e9a65a" />
            </g>
          ))}
          {[[70, 20], [86, 34], [100, 14]].map(([fx, fy], i) => <rect key={i} x={fx} y={fy - 40} width={12} height={60} rx={4} fill="#f2c45a" stroke="#d9a228" strokeWidth={3} transform={`rotate(${i * 12 - 10} ${fx} ${fy})`} />)}
        </g>
      );
    case "rice":
      return (
        <g>
          <path d="M-96,-10 C-80,-90 80,-90 96,-10 Z" fill="#fff" stroke="#e2ddd2" strokeWidth={5} />
          {[...Array(14)].map((_, i) => <ellipse key={i} cx={-70 + (i % 7) * 23} cy={-24 - Math.floor(i / 7) * 22 - (i % 7 === 3 ? 10 : 0)} rx={7} ry={4} fill="#efe9dc" />)}
          <path d="M-110,-10 H110 C104,60 60,90 0,90 C-60,90 -104,60 -110,-10 Z" fill="#2f6bff" stroke={CC.ink} strokeWidth={6} />
          <path d="M-90,30 H90" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
    case "meat":
      return (
        <g>
          <ellipse cx={0} cy={66} rx={120} ry={20} fill="rgba(0,0,0,0.1)" />
          <path d="M-110,10 C-110,-50 -40,-74 30,-64 C100,-54 120,-10 108,30 C96,70 30,80 -30,74 C-90,68 -110,50 -110,10 Z" fill="#e8875c" stroke="#b9572e" strokeWidth={6} />
          {[-60, -20, 20, 60].map((gx) => <line key={gx} x1={gx - 20} y1={-40} x2={gx + 20} y2={50} stroke="#9b4420" strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}
        </g>
      );
    case "fish":
      return (
        <g>
          <ellipse cx={0} cy={86} rx={110} ry={14} fill="rgba(0,0,0,0.1)" />
          <path d="M-100,10 C-60,-60 40,-60 70,10 C40,80 -60,80 -100,10 Z" fill="#6fb3e8" stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d="M70,10 L116,-34 L116,54 Z" fill="#4a93d1" stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-20,-44 Q0,-76 30,-40 Z" fill="#4a93d1" stroke={CC.ink} strokeWidth={5} strokeLinejoin="round" />
          {[-30, 0, 30].map((fx) => <path key={fx} d={`M${fx},-10 q12,14 0,32`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
          <circle cx={-66} cy={4} r={9} fill="#fff" stroke={CC.ink} strokeWidth={4} /><circle cx={-64} cy={4} r={4} fill={CC.ink} />
        </g>
      );
    case "milk":
      return (
        <g>
          <path d="M-60,-40 L0,-96 L60,-40 V100 H-60 Z" fill="#fff" stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-60,-40 H60" stroke={CC.ink} strokeWidth={7} />
          <rect x={-60} y={10} width={120} height={64} fill="#4fa8f0" />
          <text x={0} y={56} textAnchor="middle" fontFamily="Anton" fontSize={36} fill="#fff">SỮA</text>
          <circle cx={0} cy={-18} r={14} fill="#4fa8f0" opacity={0.35} />
        </g>
      );
    case "chicken":
      return (
        <g>
          <ellipse cx={0} cy={92} rx={100} ry={12} fill="rgba(0,0,0,0.1)" />
          <rect x={52} y={-6} width={22} height={80} rx={10} transform="rotate(-38 52 -6)" fill="#f4ead8" stroke="#d8c7a8" strokeWidth={5} />
          <circle cx={92} cy={74} r={14} fill="#f4ead8" stroke="#d8c7a8" strokeWidth={5} />
          <path d="M-96,0 C-96,-70 20,-84 60,-34 C92,6 40,70 -20,70 C-70,70 -96,44 -96,0 Z" fill="#d98a3a" stroke="#a85f1c" strokeWidth={6} />
          {[[-40, -20], [0, 10], [-50, 30], [20, -30]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#efb868" />)}
        </g>
      );
    case "salad":
      return (
        <g>
          {[[-50, -30, -20, "#5cbd5a"], [0, -50, 0, "#7bd16b"], [50, -30, 22, "#4aa84a"], [-20, -10, 10, "#8fdc78"]].map(([cx, cy, r, c], i) => (
            <path key={i} transform={`translate(${cx} ${cy}) rotate(${r})`} d="M0,-46 C40,-46 52,0 30,28 C10,50 -30,40 -42,10 C-54,-20 -30,-46 0,-46 Z" fill={c as string} stroke="#2f7d32" strokeWidth={5} />
          ))}
          <circle cx={-30} cy={10} r={16} fill="#ff6a5a" stroke="#c63d2d" strokeWidth={4} /><circle cx={36} cy={8} r={14} fill="#ff6a5a" stroke="#c63d2d" strokeWidth={4} />
          <path d="M-110,20 H110 C104,80 60,104 0,104 C-60,104 -104,80 -110,20 Z" fill="#fff" stroke={CC.ink} strokeWidth={6} />
        </g>
      );
    case "radish":
      return (
        <g>
          {[-34, 0, 34].map((a, i) => <path key={i} transform={`rotate(${a} 0 -50)`} d="M0,-50 C-26,-84 -18,-122 0,-130 C18,-122 26,-84 0,-50 Z" fill="#4aa84a" stroke="#2f7d32" strokeWidth={5} />)}
          <path d="M-54,-50 C-60,0 -30,56 0,104 C30,56 60,0 54,-50 Z" fill="#fff" stroke="#d6d9de" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-30,-30 C-34,10 -12,40 0,60" fill="none" stroke="#eceff3" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "carrot":
      return (
        <g>
          {[-28, 0, 28].map((a, i) => <path key={i} transform={`rotate(${a} -70 -60)`} d="M-70,-60 C-90,-96 -76,-124 -64,-130 C-52,-118 -50,-90 -70,-60 Z" fill="#4aa84a" stroke="#2f7d32" strokeWidth={5} />)}
          <path d="M-96,-70 C-60,-100 -24,-60 20,-10 C60,34 100,80 116,104 C70,104 -10,70 -60,10 C-90,-20 -110,-50 -96,-70 Z" fill="#ff8a2a" stroke="#c9601a" strokeWidth={6} strokeLinejoin="round" />
          {[[-50, -40, -20], [-10, -10, -10], [30, 24, 0]].map(([cx, cy, w], i) => <path key={i} d={`M${cx},${cy} l${24 + w},${12}`} stroke="#c9601a" strokeWidth={5} strokeLinecap="round" />)}
        </g>
      );
    case "broccoli":
      return (
        <g>
          <path d="M-26,40 L-18,104 H18 L26,40 Z" fill="#8fdc78" stroke="#2f7d32" strokeWidth={6} strokeLinejoin="round" />
          {[[-56, -10, 46], [0, -44, 56], [56, -10, 46], [-26, 20, 40], [28, 20, 40]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#3fa24a" stroke="#2f7d32" strokeWidth={5} />)}
          {[[-50, -20], [10, -56], [58, -14], [-20, 14], [30, 18]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7} fill="#6fcf68" />)}
        </g>
      );
    case "apple":
      return (
        <g>
          <path d="M0,-60 C-50,-96 -110,-50 -96,20 C-84,80 -40,104 0,90 C40,104 84,80 96,20 C110,-50 50,-96 0,-60 Z" fill="#ef3e3e" stroke="#a82222" strokeWidth={6} />
          <path d="M0,-60 Q4,-100 24,-112" fill="none" stroke="#6b4423" strokeWidth={9} strokeLinecap="round" />
          <path d="M8,-92 C30,-124 64,-110 66,-100 C46,-78 20,-80 8,-92 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={5} />
          <ellipse cx={-48} cy={-14} rx={12} ry={24} transform="rotate(18 -48 -14)" fill="#fff" opacity={0.4} />
        </g>
      );
    case "banana":
      return (
        <g>
          <path d="M-100,-60 C-90,40 0,100 100,60 C92,86 20,130 -60,84 C-110,50 -122,-20 -100,-60 Z" fill="#ffd84a" stroke="#c9a21a" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-100,-60 L-90,-100 L-72,-96 L-76,-54 Z" fill="#8a6a2a" stroke="#5f4817" strokeWidth={4} strokeLinejoin="round" />
          <path d="M-70,-10 C-58,40 -10,70 50,70" fill="none" stroke="#f3bc1c" strokeWidth={6} strokeLinecap="round" />
          <circle cx={100} cy={60} r={7} fill="#5f4817" />
        </g>
      );
    case "bread":
      return (
        <g>
          <ellipse cx={0} cy={80} rx={110} ry={12} fill="rgba(0,0,0,0.1)" />
          <path d="M-96,56 C-120,-10 -90,-70 -20,-70 H20 C90,-70 120,-10 96,56 C92,84 -92,84 -96,56 Z" fill="#e6a65a" stroke="#a8691f" strokeWidth={6} strokeLinejoin="round" />
          {[-44, 0, 44].map((cx) => <path key={cx} d={`M${cx - 14},-30 L${cx + 14},20`} stroke="#fbe0a8" strokeWidth={11} strokeLinecap="round" />)}
        </g>
      );
    case "noodle":
      return (
        <g>
          {[-40, 0, 40].map((cx, i) => <path key={i} d={`M${cx},-20 C${cx - 20},-60 ${cx + 20},-80 ${cx},-110`} fill="none" stroke="#e8c98a" strokeWidth={5} opacity={0.55 + 0.25 * Math.sin(t * 4 + i)} strokeLinecap="round" />)}
          {[-70, -34, 4, 40, 70].map((cx, i) => <path key={i} d={`M${cx},-8 q18,-26 36,0 t-30,22`} fill="none" stroke="#f1d98c" strokeWidth={8} strokeLinecap="round" />)}
          <path d="M-110,-8 H110 C104,60 60,92 0,92 C-60,92 -104,60 -110,-8 Z" fill="#ff7a59" stroke={CC.ink} strokeWidth={6} />
          <circle cx={-20} cy={-14} r={14} fill="#ffc531" stroke="#f0a91c" strokeWidth={4} />
          <path d="M-100,40 H100" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
    case "cake":
      return (
        <g>
          <path d="M-100,90 L-100,-10 L100,-60 L100,90 Z" fill="#f7d9a8" stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-100,-10 L100,-60 L100,-30 L-100,20 Z" fill="#ff8fb1" />
          <path d="M-100,40 H100" stroke="#ff8fb1" strokeWidth={14} />
          <circle cx={40} cy={-74} r={18} fill={WC.obese} />
        </g>
      );
  }
};
export const FoodItem: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; kind: FoodKind; label?: string; color?: string; off?: boolean }> = ({ x, y, at, until, sc, kind, label, color, off }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => (
      <div style={{ position: "relative", width: 300, height: label ? 360 : 300 }}>
        <svg width={300} height={300} viewBox="-150 -150 300 300" style={{ overflow: "visible" }}>
          <FoodGlyph kind={kind} t={t} />
          {off ? <path d="M-110,-110 L110,110 M110,-110 L-110,110" stroke={WC.obese} strokeWidth={20} strokeLinecap="round" /> : null}
        </svg>
        {label ? <Tag t={t} x={150} y={330} text={label} dark color={nc(color, CC.ink)} size={32} /> : null}
      </div>
    )}
  </Frame>
);

/** 24. Fridge — tủ lạnh, cửa mở theo open 0→1, đèn hắt ra (ăn vặt đêm) (khung 460x620) */
export const Fridge: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; open?: number; label?: string; color?: string }> = ({ x, y, at, until, sc, open = 1, label, color }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const o = cl(open);
      return (
        <div style={{ position: "relative", width: 460, height: 620 }}>
          <svg width={460} height={620} viewBox="-230 -300 460 620" style={{ overflow: "visible" }}>
            {o > 0.05 ? <path d={`M-120,-230 L-230,-290 L-230,300 L-120,250 Z M120,-230 L230,-290 L230,300 L120,250 Z`} fill="#fff1a8" opacity={0.45 * o} /> : null}
            <rect x={-140} y={-260} width={280} height={530} rx={26} fill="#dfe6ee" stroke={CC.ink} strokeWidth={8} />
            <rect x={-120} y={-238} width={240} height={488} rx={14} fill={o > 0.05 ? "#fff8d6" : "#cfd8e2"} />
            {[-110, 20, 140].map((sy) => <rect key={sy} x={-118} y={sy} width={236} height={8} fill="#c9d2dc" />)}
            <g opacity={o}>
              <rect x={-90} y={-200} width={40} height={90} rx={10} fill="#4fa8f0" />
              <circle cx={40} cy={-142} r={40} fill="#ff8fb1" /><rect x={10} y={-142} width={60} height={32} fill="#f7d9a8" />
              <rect x={-96} y={-40} width={90} height={60} rx={10} fill="#e8875c" />
              <rect x={20} y={-60} width={70} height={80} rx={8} fill="#fff" stroke="#c9d2dc" strokeWidth={4} />
              <ellipse cx={-30} cy={100} rx={70} ry={34} fill="#5cc46b" />
            </g>
            {/* cửa xoay quanh bản lề trái */}
            <g transform={`translate(-140 0) scale(${1 - 0.92 * o} 1)`}>
              <rect x={0} y={-260} width={280} height={530} rx={26} fill="#eef2f6" stroke={CC.ink} strokeWidth={8} />
              <rect x={236} y={-60} width={16} height={120} rx={8} fill={CC.ink} />
            </g>
          </svg>
          {label ? <Tag t={t} x={230} y={600} text={label} dark color={nc(color, "#1f2a4d")} size={32} /> : null}
        </div>
      );
    }}
  </Frame>
);

/** 25. PartyCalendar — lịch tháng, các ngày có tiệc hiện ly theo p 0→1 (khung 580x600) */
export const PartyCalendar: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; month?: string; marks?: number[]; p?: number; color?: string }> = ({
  x, y, at, until, sc, month = "THÁNG 12", marks = [3, 6, 10, 13, 17, 19, 20, 24, 25, 27, 28, 31], p = 1, color,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const shown = Math.round(cl(p) * marks.length);
      const W = 74, H = 74, X0 = -259, Y0 = -150;
      return (
        <div style={{ position: "relative", width: 580, height: 600 }}>
          <svg width={580} height={600} viewBox="-290 -300 580 600" style={{ overflow: "visible" }}>
            <rect x={-280} y={-282} width={560} height={572} rx={28} fill="rgba(0,0,0,0.1)" transform="translate(8 10)" />
            <rect x={-280} y={-282} width={560} height={572} rx={28} fill="#fff" stroke={CC.ink} strokeWidth={7} />
            <path d="M-280,-200 V-254 A28,28 0 0 1 -252,-282 H252 A28,28 0 0 1 280,-254 V-200 Z" fill={nc(color, "#e5484d")} />
            <text x={0} y={-224} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#fff">{month}</text>
            {[...Array(31)].map((_, i) => {
              const d = i + 1, c = (i + 1) % 7, r = Math.floor((i + 1) / 7);
              const cx = X0 + c * W + W / 2, cy = Y0 + r * H + H / 2;
              const k = marks.indexOf(d);
              const on = k >= 0 && k < shown;
              return (
                <g key={d}>
                  {on ? <circle cx={cx} cy={cy} r={33} fill="#ffe1e3" /> : null}
                  <text x={cx} y={cy + 13} textAnchor="middle" fontFamily="Anton" fontSize={on ? 26 : 34} fill={on ? "#b3123a" : "#6b7280"} dy={on ? -16 : 0}>{d}</text>
                  {on ? (
                    <g transform={`translate(${cx} ${cy + 12}) scale(0.24)`}>
                      <path d="M-70,-100 H70 C70,-20 40,10 0,10 C-40,10 -70,-20 -70,-100 Z" fill="#b3123a" />
                      <rect x={-9} y={8} width={18} height={66} fill="#b3123a" />
                      <ellipse cx={0} cy={80} rx={50} ry={12} fill="#b3123a" />
                    </g>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
      );
    }}
  </Frame>
);

/** 26. CompareCurve — biểu đồ so sánh 1–3 đường, vẽ dần theo p (khung 640x500). lines = [[nhãn, màu, dáng]]; dáng: spike | gentle | down | down2 | up | flat */
const SHAPES: Record<string, (u: number) => number> = {
  spike: (u) => 0.15 + 0.78 * Math.exp(-Math.pow((u - 0.33) / 0.16, 2)) + 0.12 * cl((u - 0.5) * 2),
  gentle: (u) => 0.15 + 0.36 * Math.exp(-Math.pow((u - 0.4) / 0.22, 2)) + 0.08 * cl((u - 0.5) * 2),
  down: (u) => 0.85 - 0.55 * (1 - Math.pow(1 - u, 1.6)),
  down2: (u) => 0.83 - 0.53 * (1 - Math.pow(1 - u, 1.6)) + 0.015 * Math.sin(u * 12),
  up: (u) => 0.2 + 0.6 * u,
  flat: (u) => 0.5 + 0.02 * Math.sin(u * 9),
};
export const CompareCurve: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; lines?: [string, string, string][]; p?: number; xLabel?: string; yLabel?: string }> = ({
  x, y, at, until, sc, lines = [["ĂN TINH BỘT TRƯỚC", "red", "spike"], ["ĂN RAU, ĐẠM TRƯỚC", "green", "gentle"]], p = 1, xLabel = "Sau bữa ăn", yLabel = "Đường huyết",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const W = 520, H = 330, L = -260, T = -190;
      const pp = cl(p);
      const N = 60;
      const pts = (f: (u: number) => number) => [...Array(N + 1)].map((_, i) => i / N).filter((u) => u <= pp + 1e-6).map((u) => [L + u * W, T + H - f(u) * H] as const);
      return (
        <div style={{ position: "relative", width: 640, height: 500 }}>
          <svg width={640} height={500} viewBox="-320 -250 640 500" style={{ overflow: "visible" }}>
            <rect x={-300} y={-232} width={600} height={440} rx={26} fill="#fff" stroke="#e2e2df" strokeWidth={5} />
            <line x1={L} y1={T + H} x2={L + W} y2={T + H} stroke={CC.ink} strokeWidth={6} strokeLinecap="round" />
            <line x1={L} y1={T} x2={L} y2={T + H} stroke={CC.ink} strokeWidth={6} strokeLinecap="round" />
            {lines.map(([lab, c, sh], i) => {
              const ps = pts(SHAPES[sh] ?? SHAPES.flat);
              if (ps.length < 2) return null;
              const d = ps.map(([px, py], j) => `${j ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
              const [ex, ey] = ps[ps.length - 1];
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke={nc(c)} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx={ex} cy={ey} r={13} fill={nc(c)} stroke="#fff" strokeWidth={5} />
                </g>
              );
            })}
            <text x={L + W} y={T + H + 44} textAnchor="end" fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={26} fill={CC.soft}>{xLabel}</text>
            <text x={L + 12} y={T - 6} fontFamily="'Be Vietnam Pro', sans-serif" fontWeight={800} fontSize={26} fill={CC.soft}>{yLabel}</text>
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 14 }}>
            {lines.map(([lab, c], i) => (
              <div key={i} style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: "#fff", background: nc(c), padding: "6px 16px", borderRadius: 10, whiteSpace: "nowrap", opacity: pp > 0.2 ? 1 : 0 }}>{lab}</div>
            ))}
          </div>
        </div>
      );
    }}
  </Frame>
);

/** 27. Hand — bàn tay (khung 420x440). kind palm = lòng bàn tay đỡ miếng đạm; pinch = 2 ngón véo lớp mỡ dưới da */
export const Hand: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; kind?: "palm" | "pinch"; label?: string; color?: string; food?: boolean }> = ({
  x, y, at, until, sc, kind = "palm", label, color, food = true,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const k = kf(t, [at + 0.2, at + 0.8], [0, 1]);
      return (
        <div style={{ position: "relative", width: 420, height: 440 }}>
          <svg width={420} height={400} viewBox="-210 -200 420 400" style={{ overflow: "visible" }}>
            {kind === "palm" ? (
              <g>
                {[[-78, -118, 50, 120], [-24, -146, 50, 150], [30, -140, 50, 144], [84, -106, 46, 112]].map(([fx, fy, w, h], i) => (
                  <rect key={i} x={fx - w / 2} y={fy} width={w} height={h} rx={25} fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} />
                ))}
                <rect x={-150} y={-30} width={150} height={52} rx={26} fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} transform="rotate(-35 -40 0)" />
                <path d="M-110,-40 H120 V90 C120,150 70,180 0,180 C-70,180 -110,150 -110,90 Z" fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} />
                <path d="M-70,40 Q0,70 80,30" stroke={WC.skinDark} strokeWidth={5} fill="none" />
                {food ? (
                  <g transform={`translate(4 ${40 - 30 * (1 - k)})`} opacity={k}>
                    <ellipse cx={0} cy={18} rx={104} ry={22} fill="rgba(0,0,0,0.12)" />
                    <path d="M-104,6 C-104,-40 -40,-62 20,-56 C84,-50 106,-14 98,16 C88,48 30,56 -24,52 C-80,48 -104,34 -104,6 Z" fill="#e8875c" stroke="#b9572e" strokeWidth={6} />
                    {[-50, -10, 30].map((gx) => <line key={gx} x1={gx - 14} y1={-34} x2={gx + 14} y2={36} stroke="#9b4420" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
                  </g>
                ) : null}
              </g>
            ) : (
              <g>
                {/* lớp da + mỡ dưới da, nếp véo nhô lên */}
                <path d={`M-200,120 H-60 C-50,${120 - 110 * k} 50,${120 - 110 * k} 60,120 H200 V200 H-200 Z`} fill={WC.fat} stroke={WC.fatEdge} strokeWidth={5} />
                <path d={`M-200,120 H-60 C-50,${120 - 110 * k} 50,${120 - 110 * k} 60,120 H200`} fill="none" stroke={WC.skin} strokeWidth={16} />
                {/* mu bàn tay + ngón cái, ngón trỏ kẹp vào nếp mỡ */}
                <rect x={-80 + 40 * k} y={-150} width={54} height={200} rx={27} fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} transform={`rotate(${-12 + 8 * k} ${-53 + 40 * k} 50)`} />
                <rect x={26 - 40 * k} y={-150} width={54} height={200} rx={27} fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} transform={`rotate(${12 - 8 * k} ${53 - 40 * k} 50)`} />
                <rect x={-120} y={-200} width={240} height={110} rx={50} fill={WC.skin} stroke={WC.skinDark} strokeWidth={5} />
              </g>
            )}
          </svg>
          {label ? <Tag t={t} x={210} y={418} text={label} dark color={nc(color, kind === "palm" ? "#c4612f" : WC.fatEdge)} size={32} /> : null}
        </div>
      );
    }}
  </Frame>
);

// =====================================================================
// 28. PoseFig — linh vật làm hành động (khung 520x640). act: desk run walk pickleball eat pregnant baby sleep yoga cook water lift
// =====================================================================
type Pt = [number, number];
type PoseAct = "desk" | "run" | "walk" | "pickleball" | "eat" | "pregnant" | "baby" | "sleep" | "yoga" | "cook" | "water" | "lift" | "bike" | "rope" | "phone" | "shop" | "stretch";
const PANTS = "#33415c";
const Limb: React.FC<{ p: Pt[]; c: string; w: number; edge?: boolean }> = ({ p, c, w, edge = true }) => {
  const pts = p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
  return (
    <g>
      {edge ? <polyline points={pts} fill="none" stroke="#fff" strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" /> : null}
      <polyline points={pts} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
const Shoe: React.FC<{ p: Pt; dir?: number }> = ({ p, dir = 1 }) => <ellipse cx={p[0] + 10 * dir} cy={p[1] + 6} rx={28} ry={13} fill={CC.ink} />;
const Torso: React.FC<{ cx: number; top: number; w?: number; h?: number; col: string; rot?: number }> = ({ cx, top, w = 136, h = 200, col, rot = 0 }) => (
  <rect x={cx - w / 2} y={top} width={w} height={h} rx={w * 0.36} fill={col} stroke="#fff" strokeWidth={7} transform={`rotate(${rot} ${cx} ${top + h / 2})`} />
);
const HeadP: React.FC<{ c: Pt; mood?: string; bow?: string; tilt?: number; male?: boolean }> = ({ c, mood = "happy", bow, tilt = 0, male }) => (
  <g transform={`translate(${c[0]} ${c[1]}) rotate(${tilt})`}>
    <rect x={-18} y={40} width={36} height={30} fill={WC.skinDark} />
    <circle r={54} fill={WC.skin} stroke="#fff" strokeWidth={7} />
    {male ? (
      <path d="M-58,-2 Q-56,-64 0,-64 Q56,-64 58,-2 Q42,-34 0,-36 Q-42,-34 -58,-2 Z" fill={WC.hair} />
    ) : (
      <path d="M-62,6 Q-64,-66 0,-67 Q64,-66 62,6 L67,70 Q48,54 45,-2 Q0,-19 -45,-2 Q-48,54 -67,70 Z" fill={WC.hair} />
    )}
    {bow && !male ? (
      <g transform="translate(42 -50) rotate(18) scale(0.8)">
        <path d="M0,0 L-34,-22 Q-42,0 -34,22 Z M0,0 L34,-22 Q42,0 34,22 Z" fill={bow} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
        <circle r={11} fill={bow} stroke="#fff" strokeWidth={4} />
      </g>
    ) : null}
    {mood === "sleep" || mood === "calm" ? (
      <path d="M-27,2 Q-19,9 -11,2 M11,2 Q19,9 27,2" stroke={CC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : mood === "surprised" ? (
      <>
        <circle cx={-19} cy={0} r={9} fill={CC.ink} /><circle cx={19} cy={0} r={9} fill={CC.ink} />
        <circle cx={-16} cy={-3} r={3} fill="#fff" /><circle cx={22} cy={-3} r={3} fill="#fff" />
      </>
    ) : (
      <>
        <circle cx={-19} cy={1} r={5.6} fill={CC.ink} /><circle cx={19} cy={1} r={5.6} fill={CC.ink} />
      </>
    )}
    {mood === "worried" || mood === "tired" ? <path d="M-30,-18 L-10,-24 M10,-24 L30,-18" stroke={CC.ink} strokeWidth={4} strokeLinecap="round" /> : null}
    <circle cx={-35} cy={20} r={9} fill="#f29b8a" opacity={0.45} /><circle cx={35} cy={20} r={9} fill="#f29b8a" opacity={0.45} />
    {mood === "surprised" ? (
      <ellipse cx={0} cy={30} rx={9} ry={12} fill={CC.ink} />
    ) : mood === "worried" || mood === "tired" || mood === "sad" ? (
      <path d="M-14,32 Q0,22 14,32" stroke={CC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : mood === "think" ? (
      <path d="M-11,29 H13" stroke={CC.ink} strokeWidth={5} strokeLinecap="round" />
    ) : mood === "sleep" ? (
      <ellipse cx={0} cy={28} rx={6} ry={5} fill={CC.ink} />
    ) : (
      <path d="M-16,24 Q0,38 16,24" stroke={CC.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    )}
  </g>
);
const add = (a: Pt, l: number, ang: number): Pt => [a[0] + l * Math.sin(ang), a[1] + l * Math.cos(ang)];
const lerpP = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const Heart: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "#ff4d6d", o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0,14 C-16,2 -20,-6 -20,-11 C-20,-18 -14,-21 -9,-21 C-4,-21 -1,-18 0,-15 C1,-18 4,-21 9,-21 C14,-21 20,-18 20,-11 C20,-6 16,2 0,14 Z" fill={c} />
);

export const PoseFig: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; act?: PoseAct; mood?: string; shirt?: string; bow?: string; gender?: "f" | "m"; label?: string; color?: string }> = ({
  x, y, at, until, sc, act = "desk", mood, shirt = "#3b82f6", bow = "#ff4d6d", gender = "f", label, color,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const male = gender === "m";
      const S = WC.skin, SD = WC.skinDark;
      const md = mood ?? (act === "sleep" ? "sleep" : act === "yoga" ? "calm" : act === "desk" ? "think" : "happy");
      const shadow = <ellipse cx={0} cy={278} rx={150} ry={15} fill="rgba(0,0,0,0.12)" />;
      const standLegs = (dx = 0) => (
        <>
          <Limb p={[[-28 + dx, 25], [-32 + dx, 140], [-34 + dx, 255]]} c={PANTS} w={40} />
          <Limb p={[[28 + dx, 25], [32 + dx, 140], [34 + dx, 255]]} c={PANTS} w={40} />
          <Shoe p={[-34 + dx, 255]} dir={-1} /><Shoe p={[34 + dx, 255]} />
        </>
      );
      let g: React.ReactNode = null;
      switch (act) {
        case "run":
        case "walk": {
          const run = act === "run";
          const sp = run ? 9 : 5, amp = run ? 0.65 : 0.38;
          const ph = Math.sin(t * sp);
          const bob = run ? -12 * Math.abs(Math.cos(t * sp)) : -4 * Math.abs(Math.cos(t * sp));
          const hip: Pt = [0, 25];
          const leg = (s: number): Pt[] => {
            const th = amp * s;
            const k = add(hip, 110, th);
            const f = add(k, 115, th - (run ? 0.3 + 0.9 * Math.max(0, -s) : 0.15 + 0.4 * Math.max(0, -s)));
            return [hip, k, f];
          };
          const arm = (s: number): Pt[] => {
            const sh: Pt = [6, -140];
            const ph2 = -0.8 * amp * s / 0.65;
            const e = add(sh, 72, ph2);
            return [sh, e, add(e, 62, ph2 + (run ? 1.5 : 0.5))];
          };
          const A = leg(ph), B = leg(-ph);
          g = (
            <>
              {shadow}
              {run ? [-100, -40, 20].map((ly, i) => <line key={i} x1={-235} y1={ly} x2={-150 + 20 * Math.sin(t * 9 + i)} y2={ly} stroke="#9aa0a6" strokeWidth={8} strokeLinecap="round" opacity={0.5} />) : null}
              <g transform={`translate(0 ${bob}) rotate(${run ? 8 : 2} 0 100)`}>
                <Limb p={arm(-ph)} c={SD} w={28} />
                <Limb p={B} c="#26324a" w={40} /><Shoe p={B[2]} />
                <Torso cx={0} top={-165} col={shirt} />
                <Limb p={A} c={PANTS} w={40} /><Shoe p={A[2]} />
                <Limb p={arm(ph)} c={S} w={30} />
                <HeadP c={[12, -218]} mood={md} bow={bow} male={male} />
              </g>
            </>
          );
          break;
        }
        case "pickleball": {
          const u = 0.5 + 0.5 * Math.sin(t * 4.5);
          const al = -1.5 + 1.1 * u; // góc tay so với trục x
          const sh: Pt = [52, -138];
          const dir: Pt = [Math.cos(al), Math.sin(al)];
          const e: Pt = [sh[0] + 70 * dir[0], sh[1] + 70 * dir[1]];
          const h: Pt = [e[0] + 60 * dir[0], e[1] + 60 * dir[1]];
          const pc: Pt = [h[0] + 78 * dir[0], h[1] + 78 * dir[1]];
          g = (
            <>
              {shadow}
              <g>
                <rect x={160} y={150} width={92} height={120} fill="none" stroke="#9aa0a6" strokeWidth={4} />
                {[0, 1, 2, 3].map((i) => <line key={i} x1={160 + i * 23} y1={150} x2={160 + i * 23} y2={270} stroke="#c3c7cc" strokeWidth={3} />)}
                {[0, 1, 2, 3].map((i) => <line key={i} x1={160} y1={150 + i * 30} x2={252} y2={150 + i * 30} stroke="#c3c7cc" strokeWidth={3} />)}
                <rect x={156} y={140} width={100} height={12} rx={4} fill={CC.ink} />
              </g>
              <Limb p={[[-22, 0], [-75, 115], [-125, 250]]} c="#26324a" w={40} /><Shoe p={[-125, 250]} dir={-1} />
              <Torso cx={0} top={-165} col={shirt} rot={-8} />
              <Limb p={[[24, 0], [82, 108], [92, 252]]} c={PANTS} w={40} /><Shoe p={[92, 252]} />
              <Limb p={[[-52, -138], [-120, -110], [-172, -140]]} c={S} w={30} />
              <HeadP c={[-8, -218]} mood={md} bow={bow} male={male} tilt={-6} />
              <Limb p={[sh, e, h]} c={S} w={30} />
              <line x1={h[0]} y1={h[1]} x2={h[0] + 34 * dir[0]} y2={h[1] + 34 * dir[1]} stroke={CC.ink} strokeWidth={14} strokeLinecap="round" />
              <ellipse cx={pc[0]} cy={pc[1]} rx={42} ry={52} fill="#2f6bff" stroke={CC.ink} strokeWidth={6} transform={`rotate(${(al * 180) / Math.PI + 90} ${pc[0]} ${pc[1]})`} />
              <g transform={`translate(${210 - 50 * u} ${-235 + 25 * Math.sin(t * 9)})`}>
                <circle r={20} fill="#d7f34a" stroke="#9bb51a" strokeWidth={4} />
                {[[-7, -6], [6, -8], [0, 6], [9, 5], [-9, 6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3} fill="#9bb51a" />)}
              </g>
            </>
          );
          break;
        }
        case "desk": {
          const ty = 3 * Math.sin(t * 22);
          g = (
            <>
              <ellipse cx={20} cy={278} rx={230} ry={15} fill="rgba(0,0,0,0.12)" />
              <rect x={-185} y={-95} width={22} height={175} rx={8} fill="#64748b" />
              <rect x={-185} y={60} width={170} height={20} rx={8} fill="#64748b" />
              <rect x={-110} y={80} width={14} height={180} fill="#475569" /><rect x={-150} y={255} width={100} height={12} rx={6} fill="#475569" />
              <Limb p={[[-55, -95], [-5, -15], [60, -8 + ty]]} c={SD} w={28} />
              <Limb p={[[-90, 55], [30, 62], [36, 252]]} c="#26324a" w={40} /><Shoe p={[36, 252]} />
              <Torso cx={-80} top={-120} w={110} h={180} col={shirt} rot={6} />
              <Limb p={[[-70, 60], [45, 70], [52, 252]]} c={PANTS} w={40} /><Shoe p={[52, 252]} />
              <rect x={-5} y={10} width={260} height={22} rx={6} fill="#c8a27a" stroke={CC.ink} strokeWidth={5} />
              <rect x={222} y={32} width={18} height={232} fill="#a9825a" />
              <rect x={60} y={-6} width={140} height={16} rx={4} fill="#cbd5e1" stroke={CC.ink} strokeWidth={4} />
              <path d="M188,-4 L204,-4 L178,-128 L162,-128 Z" fill="#94a3b8" stroke={CC.ink} strokeWidth={4} />
              <path d="M170,-120 L-40,-200 L-40,-150 L182,-20 Z" fill="#9fd3ff" opacity={0.18 + 0.05 * Math.sin(t * 3)} />
              <rect x={216} y={-34} width={30} height={40} rx={6} fill="#fff" stroke={CC.ink} strokeWidth={4} />
              <path d={`M226,-44 q6,-10 0,-20 M236,-44 q6,-10 0,-20`} stroke="#9aa0a6" strokeWidth={3} fill="none" opacity={0.6 + 0.3 * Math.sin(t * 4)} />
              <HeadP c={[-70, -188]} mood={md} bow={bow} male={male} tilt={4} />
              <Limb p={[[-40, -95], [10, -10], [90, -10 - ty]]} c={S} w={30} />
            </>
          );
          break;
        }
        default:
          break;
      }
      if (act === "eat") {
        const k = 0.5 + 0.5 * Math.sin(t * 2.6);
        const hd = lerpP([60, 12], [26, -160], k);
        const el: Pt = [118, -40 - 40 * k];
        g = (
          <>
            <Torso cx={0} top={-150} w={140} h={200} col={shirt} />
            <HeadP c={[0, -205]} mood={k > 0.85 ? "surprised" : md} bow={bow} male={male} />
            <Limb p={[[-62, -125], [-105, -35], [-70, 22]]} c={S} w={30} />
            <rect x={-240} y={36} width={480} height={26} rx={8} fill="#c8a27a" stroke={CC.ink} strokeWidth={5} />
            <rect x={-230} y={62} width={460} height={196} fill="#fff" stroke="#e2e2de" strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-230 + i * 66} y={62} width={33} height={196} fill="#ff8fb1" opacity={0.25} />)}
            <ellipse cx={0} cy={34} rx={100} ry={22} fill="#fff" stroke="#d6d6d2" strokeWidth={4} />
            <ellipse cx={-30} cy={26} rx={34} ry={12} fill={WC.leaf} /><ellipse cx={30} cy={26} rx={30} ry={11} fill={WC.protein} />
            <path d="M-205,30 Q-200,-14 -150,-14 Q-100,-14 -95,30 Z" fill="#2f6bff" stroke={CC.ink} strokeWidth={4} />
            <ellipse cx={-150} cy={-14} rx={52} ry={10} fill="#f4efe4" />
            <rect x={150} y={-40} width={44} height={72} rx={6} fill="#eaf6ff" stroke={CC.ink} strokeWidth={4} /><rect x={154} y={-10} width={36} height={38} fill="#4fa8f0" opacity={0.7} />
            <Limb p={[[62, -125], el, hd]} c={S} w={30} />
            <line x1={hd[0] + 6} y1={hd[1] + 4} x2={hd[0] - 44} y2={hd[1] + 30} stroke="#8b5e3c" strokeWidth={6} strokeLinecap="round" />
            <line x1={hd[0] + 10} y1={hd[1] - 4} x2={hd[0] - 40} y2={hd[1] + 18} stroke="#8b5e3c" strokeWidth={6} strokeLinecap="round" />
            <circle cx={hd[0] - 42} cy={hd[1] + 24} r={9} fill={WC.leaf} />
          </>
        );
      } else if (act === "pregnant" || act === "baby" || act === "water" || act === "lift") {
        const sway = 1.5 * Math.sin(t * 1.8);
        let arms: React.ReactNode = null, front: React.ReactNode = null, back: React.ReactNode = null, extra: React.ReactNode = null;
        let tilt = 0;
        if (act === "pregnant") {
          back = <Limb p={[[-55, -140], [-92, -70], [-62, -18]]} c={SD} w={28} />;
          front = (
            <>
              <ellipse cx={40} cy={-8} rx={76} ry={82} fill={shirt} stroke="#fff" strokeWidth={7} />
              <ellipse cx={58} cy={-30} rx={22} ry={14} fill="#fff" opacity={0.25} />
            </>
          );
          arms = <Limb p={[[52, -140], [100, -70], [84, 2]]} c={S} w={30} />;
          const hb = 1 + 0.15 * Math.max(0, Math.sin(t * 5));
          extra = <Heart x={130} y={-150} s={1.4 * hb} />;
        } else if (act === "baby") {
          const rock = 6 * Math.sin(t * 2.2);
          front = (
            <g transform={`rotate(${rock} 0 -90)`}>
              <Limb p={[[-56, -140], [-92, -64], [20, -50]]} c={S} w={30} />
              <ellipse cx={0} cy={-96} rx={108} ry={52} fill="#ffd1dc" stroke="#fff" strokeWidth={7} transform="rotate(-12 0 -96)" />
              <path d="M-20,-130 Q40,-150 96,-118" stroke="#ffb3c6" strokeWidth={10} fill="none" strokeLinecap="round" />
              <circle cx={-66} cy={-118} r={40} fill={S} stroke="#fff" strokeWidth={6} />
              <path d="M-100,-134 Q-70,-172 -32,-136 Q-66,-150 -100,-134 Z" fill="#ffb3c6" />
              <path d="M-82,-116 q6,6 12,0 M-62,-118 q6,6 12,0" stroke={CC.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
              <circle cx={-88} cy={-104} r={6} fill="#f29b8a" opacity={0.6} /><circle cx={-48} cy={-106} r={6} fill="#f29b8a" opacity={0.6} />
              <path d="M-72,-100 q6,5 12,0" stroke={CC.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
              <Limb p={[[56, -140], [96, -70], [-6, -70]]} c={S} w={30} />
            </g>
          );
          extra = (
            <>
              <Heart x={110} y={-200 - ((t * 30) % 60)} s={1.1} o={1 - ((t * 30) % 60) / 60} />
              <Heart x={-130} y={-230 - ((t * 30 + 30) % 60)} s={0.9} o={1 - ((t * 30 + 30) % 60) / 60} />
            </>
          );
        } else if (act === "water") {
          tilt = -10;
          back = <Limb p={[[-56, -140], [-74, -60], [-70, 18]]} c={SD} w={28} />;
          arms = <Limb p={[[56, -140], [100, -84], [42, -170]]} c={S} w={30} />;
          extra = (
            <g transform="translate(40 -196) rotate(-38)">
              <path d="M-22,-40 H22 L16,40 H-16 Z" fill="#eaf6ff" stroke={CC.ink} strokeWidth={4} strokeLinejoin="round" />
              <path d="M-19,-6 H19 L16,38 H-16 Z" fill="#4fa8f0" opacity={0.8} />
            </g>
          );
          front = (
            <path transform={`translate(150 ${-120 - 10 * Math.sin(t * 3)})`} d="M0,-26 C14,-6 20,4 20,12 A20,20 0 0 1 -20,12 C-20,4 -14,-6 0,-26 Z" fill="#4fa8f0" stroke="#fff" strokeWidth={3} />
          );
        } else {
          const a = 0.5 + 0.5 * Math.sin(t * 3.5);
          const curl = (s: number): Pt[] => {
            const sh: Pt = [56 * s, -140], e: Pt = [78 * s, -62];
            return [sh, e, [e[0] + 14 * a * s, e[1] + 78 - 150 * a]];
          };
          const L = curl(-1), R = curl(1);
          const db = (p: Pt, k: number) => (
            <g key={k} transform={`translate(${p[0]} ${p[1]})`}>
              <rect x={-36} y={-5} width={72} height={10} rx={4} fill="#475569" />
              <rect x={-46} y={-20} width={16} height={40} rx={5} fill={CC.ink} /><rect x={30} y={-20} width={16} height={40} rx={5} fill={CC.ink} />
            </g>
          );
          arms = (
            <>
              <Limb p={L} c={S} w={30} />{db(L[2], 0)}
              <Limb p={R} c={S} w={30} />{db(R[2], 1)}
            </>
          );
          extra = <path transform="translate(-74 -246)" d="M0,-14 C8,-3 11,2 11,7 A11,11 0 0 1 -11,7 C-11,2 -8,-3 0,-14 Z" fill="#7cc7ff" opacity={a} />;
        }
        g = (
          <>
            {shadow}
            <g transform={`rotate(${sway} 0 260)`}>
              {back}
              {standLegs()}
              <Torso cx={0} top={-165} col={shirt} />
              {front && act !== "baby" ? front : null}
              <HeadP c={[0, -218]} mood={md} bow={bow} male={male} tilt={tilt} />
              {act === "baby" ? front : null}
              {act === "water" ? extra : null}
              {arms}
              {act !== "water" ? extra : null}
            </g>
          </>
        );
      } else if (act === "yoga") {
        const sw = 2 * Math.sin(t * 1.4);
        g = (
          <>
            <rect x={-170} y={262} width={340} height={20} rx={8} fill="#a78bfa" />
            <g transform={`rotate(${sw} -18 262)`}>
              <Limb p={[[-16, -5], [-20, 120], [-20, 255]]} c={PANTS} w={40} /><Shoe p={[-20, 255]} />
              <Limb p={[[26, -5], [112, 88], [4, 128]]} c="#26324a" w={40} />
              <Torso cx={0} top={-165} col={shirt} />
              <Limb p={[[-54, -145], [-88, -228], [-8, -305]]} c={S} w={30} />
              <Limb p={[[54, -145], [88, -228], [8, -305]]} c={S} w={30} />
              <HeadP c={[0, -218]} mood={md} bow={bow} male={male} />
            </g>
            {[0, 1, 2].map((i) => <circle key={i} cx={-120 + i * 120} cy={-250 + 8 * Math.sin(t * 2 + i)} r={6} fill="#a78bfa" opacity={0.5} />)}
          </>
        );
      } else if (act === "cook") {
        const sh = 6 * Math.sin(t * 8);
        g = (
          <>
            <ellipse cx={20} cy={278} rx={230} ry={15} fill="rgba(0,0,0,0.12)" />
            <g transform="translate(-90 0)">
              {standLegs()}
              <Torso cx={0} top={-165} col={shirt} />
              <path d="M-42,-120 H42 V10 Q0,30 -42,10 Z" fill="#fff" stroke="#e2e2de" strokeWidth={4} />
              <Limb p={[[-56, -140], [-72, -60], [-62, 16]]} c={SD} w={28} />
              <HeadP c={[0, -218]} mood={md} bow={bow} male={male} tilt={6} />
            </g>
            <rect x={20} y={20} width={232} height={240} rx={10} fill="#e5e7eb" stroke={CC.ink} strokeWidth={5} />
            <rect x={60} y={80} width={150} height={110} rx={8} fill="#cbd5e1" stroke={CC.ink} strokeWidth={4} />
            <rect x={28} y={4} width={216} height={18} rx={6} fill={CC.ink} />
            <g transform={`translate(${sh} 0)`}>
              <line x1={30} y1={-8} x2={-20} y2={-26} stroke={CC.ink} strokeWidth={14} strokeLinecap="round" />
              <ellipse cx={130} cy={-12} rx={84} ry={20} fill="#334155" stroke={CC.ink} strokeWidth={5} />
              {[0, 1, 2, 3].map((i) => <circle key={i} cx={90 + i * 26} cy={-24 - 46 * Math.max(0, Math.sin(t * 4 + i * 1.3))} r={11} fill={i % 2 ? WC.leaf : WC.protein} />)}
            </g>
            {[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 30},-60 q-12,-20 0,-40 q12,-20 0,-40`} stroke="#c3c7cc" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.3 + 0.3 * Math.sin(t * 3 + i)} />)}
            <Limb p={[[-34, -140], [0, -70], [-16 + sh, -26]]} c={S} w={30} />
          </>
        );
      } else if (act === "sleep") {
        const br = 1 + 0.03 * Math.sin(t * 2);
        g = (
          <>
            <rect x={-262} y={10} width={26} height={250} rx={10} fill="#8b5e3c" />
            <rect x={-240} y={150} width={490} height={60} rx={12} fill="#a9825a" />
            <rect x={-236} y={120} width={480} height={40} rx={14} fill="#fff" stroke="#e2e2de" strokeWidth={4} />
            <ellipse cx={-168} cy={110} rx={62} ry={26} fill="#fff" stroke="#e2e2de" strokeWidth={4} />
            <HeadP c={[-160, 62]} mood={md} bow={bow} male={male} tilt={-70} />
            <g transform={`translate(0 150) scale(1 ${br}) translate(0 -150)`}>
              <path d="M-118,150 Q-122,58 -60,52 Q60,34 200,66 Q248,78 248,150 Z" fill="#7fb0ff" stroke="#fff" strokeWidth={7} />
              <path d="M-90,120 Q40,96 220,120" stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} />
            </g>
            {[0, 1, 2].map((i) => {
              const u = ((t * 0.6 + i / 3) % 1);
              return <text key={i} x={-110 + 40 * i + 30 * u} y={-10 - 120 * u} fontFamily="Anton" fontSize={34 + 14 * i} fill="#4b5cc4" opacity={1 - u}>z</text>;
            })}
            <path transform="translate(190 -180) scale(0.6)" d="M-10,-70 A60,60 0 1 0 40,20 A48,48 0 1 1 -10,-70 Z" fill="#ffd84a" />
          </>
        );
      } else if (act === "bike") {
        const a = t * 5;
        const crank: Pt = [0, 195];
        const pedal = (k: number): Pt => [crank[0] + 42 * Math.sin(a + k), crank[1] + 42 * Math.cos(a + k)];
        const hipB: Pt = [-24, 52];
        const legB = (f: Pt): Pt[] => [hipB, lerpP(hipB, f, 0.5).map((v, i) => v + (i === 0 ? 38 : -6)) as Pt, f];
        const wheel = (cx: number) => (
          <g transform={`translate(${cx} 200)`}>
            <circle r={66} fill="none" stroke={CC.ink} strokeWidth={9} />
            <g transform={`rotate(${(a * 180) / Math.PI})`}>
              {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={0} x2={0} y2={-60} stroke="#9aa0a6" strokeWidth={3} transform={`rotate(${i * 60})`} />)}
            </g>
            <circle r={8} fill={CC.ink} />
          </g>
        );
        g = (
          <>
            <ellipse cx={0} cy={272} rx={190} ry={13} fill="rgba(0,0,0,0.12)" />
            {[-100, -40, 20].map((ly, i) => <line key={i} x1={-250} y1={ly + 60} x2={-190 + 16 * Math.sin(t * 9 + i)} y2={ly + 60} stroke="#9aa0a6" strokeWidth={7} strokeLinecap="round" opacity={0.45} />)}
            {wheel(-118)}{wheel(118)}
            <Limb p={[[-118, 200], [-30, 80], [20, 195], [118, 200]]} c="#ef4444" w={10} edge={false} />
            <Limb p={[[-30, 80], [70, 90], [96, 70]]} c="#ef4444" w={10} edge={false} />
            <line x1={72} y1={92} x2={96} y2={60} stroke={CC.ink} strokeWidth={10} strokeLinecap="round" />
            <line x1={86} y1={56} x2={116} y2={60} stroke={CC.ink} strokeWidth={10} strokeLinecap="round" />
            <rect x={-56} y={44} width={54} height={14} rx={7} fill={CC.ink} />
            <Limb p={legB(pedal(Math.PI))} c="#26324a" w={38} /><ellipse cx={pedal(Math.PI)[0] + 8} cy={pedal(Math.PI)[1] + 4} rx={24} ry={11} fill={CC.ink} />
            <g transform="rotate(16 -20 40)">
              <Torso cx={0} top={-150} w={128} h={200} col={shirt} />
            </g>
            <Limb p={legB(pedal(0))} c={PANTS} w={38} /><ellipse cx={pedal(0)[0] + 8} cy={pedal(0)[1] + 4} rx={24} ry={11} fill={CC.ink} />
            <HeadP c={[48, -190]} mood={md} bow={bow} male={male} tilt={8} />
            <Limb p={[[40, -120], [92, -30], [112, 56]]} c={S} w={30} />
          </>
        );
      } else if (act === "rope") {
        const ph = t * 6;
        const j = Math.abs(Math.sin(ph));
        const cy = 560 * Math.cos(ph);
        g = (
          <>
            <ellipse cx={0} cy={278} rx={130 - 40 * j} ry={14 - 4 * j} fill="rgba(0,0,0,0.12)" />
            <path d={`M-92,-6 Q0,${cy} 92,-6`} fill="none" stroke="#ef4444" strokeWidth={8} strokeLinecap="round" />
            <g transform={`translate(0 ${-48 * j})`}>
              <Limb p={[[-28, 25], [-34, 130], [-30, 230 - 20 * j]]} c={PANTS} w={40} /><Shoe p={[-30, 230 - 20 * j]} dir={-1} />
              <Limb p={[[28, 25], [34, 130], [30, 230 - 20 * j]]} c={PANTS} w={40} /><Shoe p={[30, 230 - 20 * j]} />
              <Torso cx={0} top={-165} col={shirt} />
              <HeadP c={[0, -218]} mood={j > 0.6 ? "surprised" : md} bow={bow} male={male} />
              <Limb p={[[-56, -140], [-98, -70], [-92, -6]]} c={SD} w={28} />
              <Limb p={[[56, -140], [98, -70], [92, -6]]} c={S} w={28} />
              <circle cx={-92} cy={-6} r={11} fill={CC.ink} /><circle cx={92} cy={-6} r={11} fill={CC.ink} />
            </g>
          </>
        );
      } else if (act === "phone") {
        const tw = 4 * Math.sin(t * 3);
        g = (
          <>
            {shadow}
            {standLegs()}
            <Torso cx={0} top={-165} col={shirt} rot={2} />
            <Limb p={[[-56, -140], [-72, -60], [-62, 16]]} c={SD} w={28} />
            <HeadP c={[4, -214]} mood={md === "happy" ? "think" : md} bow={bow} male={male} tilt={14} />
            <rect x={36} y={-132} width={64} height={104} rx={12} fill="#1f2937" stroke="#fff" strokeWidth={4} transform="rotate(-12 68 -80)" />
            <rect x={43} y={-124} width={50} height={86} rx={6} fill="#9fd3ff" opacity={0.55 + 0.25 * Math.sin(t * 4)} transform="rotate(-12 68 -80)" />
            <Limb p={[[54, -140], [86, -50], [58 + tw, -60]]} c={S} w={30} />
            {[0, 1, 2].map((i) => {
              const u = (t * 0.7 + i / 3) % 1;
              return <Heart key={i} x={110 + 30 * i + 12 * Math.sin(t * 3 + i)} y={-130 - 130 * u} s={0.9} c={["#ff4d6d", "#ffb020", "#4fa8f0"][i]} o={1 - u} />;
            })}
          </>
        );
      } else if (act === "shop") {
        const sp = 5, ph = Math.sin(t * sp);
        const bob = -4 * Math.abs(Math.cos(t * sp));
        const hip: Pt = [0, 25];
        const leg = (k: number): Pt[] => {
          const th = 0.38 * k;
          const kn = add(hip, 110, th);
          return [hip, kn, add(kn, 115, th - (0.15 + 0.4 * Math.max(0, -k)))];
        };
        const A = leg(ph), B = leg(-ph);
        g = (
          <>
            {shadow}
            <g transform={`translate(0 ${bob})`}>
              <Limb p={B} c="#26324a" w={40} /><Shoe p={B[2]} />
              <Torso cx={0} top={-165} col={shirt} />
              <Limb p={A} c={PANTS} w={40} /><Shoe p={A[2]} />
              <Limb p={[[-52, -140], [-70, -70], [-50 - 14 * ph, -8]]} c={SD} w={28} />
              <HeadP c={[8, -218]} mood={md} bow={bow} male={male} />
              <g transform={`translate(104 ${30 + 6 * Math.sin(t * sp * 2)}) rotate(${6 * ph})`}>
                {[[-30, WC.leaf], [0, "#ff6a5a"], [30, "#ffc531"]].map(([cx, c], i) => <circle key={i} cx={cx as number} cy={-18} r={20} fill={c as string} stroke={CC.ink} strokeWidth={4} />)}
                <path d="M-56,-8 H56 L42,70 H-42 Z" fill="#c8a27a" stroke={CC.ink} strokeWidth={5} strokeLinejoin="round" />
                <path d="M-44,20 H44 M-34,44 H34" stroke="#a9825a" strokeWidth={4} />
                <path d="M-56,-8 Q0,-110 56,-8" fill="none" stroke={CC.ink} strokeWidth={6} />
              </g>
              <Limb p={[[56, -140], [88, -70], [104, -52]]} c={S} w={30} />
            </g>
          </>
        );
      } else if (act === "stretch") {
        const sw = 7 * Math.sin(t * 1.6);
        g = (
          <>
            {shadow}
            {standLegs()}
            <g transform={`rotate(${sw} 0 25)`}>
              <Torso cx={0} top={-165} col={shirt} />
              <Limb p={[[-54, -145], [-70, -235], [-22, -320]]} c={SD} w={30} />
              <Limb p={[[54, -145], [70, -235], [22, -320]]} c={S} w={30} />
              <HeadP c={[0, -218]} mood={md} bow={bow} male={male} tilt={-sw * 0.5} />
            </g>
            {[[-130, -200], [140, -150], [110, -280]].map(([cx, cy], i) => (
              <path key={i} transform={`translate(${cx} ${cy + 6 * Math.sin(t * 3 + i)}) scale(${0.7 + 0.3 * Math.sin(t * 3 + i)})`} d="M0,-22 L6,-6 L22,0 L6,6 L0,22 L-6,6 L-22,0 L-6,-6 Z" fill="#ffd84a" />
            ))}
          </>
        );
      }
      return (
        <div style={{ position: "relative", width: 520, height: label ? 700 : 640 }}>
          <svg width={520} height={640} viewBox="-260 -340 520 640" style={{ overflow: "visible" }}>
            {g}
          </svg>
          {label ? <Tag t={t} x={260} y={668} text={label} dark color={nc(color, CC.ink)} size={34} /> : null}
        </div>
      );
    }}
  </Frame>
);
