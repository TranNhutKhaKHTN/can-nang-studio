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
const Frame: React.FC<{ x: number; y: number; at: number; until?: number; sc?: number; children: (t: number) => React.ReactNode }> = ({ x, y, at, until, sc = 1, children }) => {
  const t = useTime();
  if (!vis(t, at, until)) return null;
  const s = Math.max(0.85, pop(t, at)) * sc;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: outK(t, until) }}>{children(t)}</div>
  );
};

/** nhãn gạch nối (toạ độ trong svg, px) */
const Tag: React.FC<{ t: number; at?: number; x: number; y: number; text: string; color?: string; dark?: boolean; size?: number }> = ({ t, at, x, y, text, color = CC.ink, dark, size = 34 }) => {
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
