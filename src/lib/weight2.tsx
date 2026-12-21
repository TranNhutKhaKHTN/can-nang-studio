// Hình minh họa bổ sung (cùng kiểu weight.tsx): chat, roadmap, nutlabel, bp, adphone.
// Thêm hình mới: vẽ ở đây → đăng ký trong LIB (src/engine.tsx) → thêm vào studio/catalog.json (có "sample").
import React from "react";
import { SANS, kf } from "./kit";
import { ANTON, CC } from "./canvasCard";
import { Frame, WC, nc } from "./weight";

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
type Common = { x: number; y: number; at: number; until?: number; sc?: number };

/** ChatBubbles — khung chat: msgs [["them"|"me", "nội dung"], …], hiện dần theo p 0→1 (khung 480 x tự cao) */
export const ChatBubbles: React.FC<Common & { msgs?: [string, string][]; p?: number; title?: string }> = ({
  x, y, at, until, sc, msgs = [["them", "Em ăn tối muộn có sao không ạ?"], ["me", "Không sao, quan trọng là ăn gì."]], p = 1, title = "TIN NHẮN",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const shown = cl(p) * msgs.length;
      return (
        <div style={{ width: 500, background: "#f4f6fb", borderRadius: 28, border: "6px solid " + CC.ink, padding: "18px 20px 24px", boxShadow: "10px 12px 0 rgba(0,0,0,0.12)" }}>
          <div style={{ fontFamily: ANTON, fontSize: 28, color: CC.ink, marginBottom: 12, paddingBottom: 10, borderBottom: "3px solid #dfe6f2" }}>💬 {title}</div>
          {msgs.map(([who, text], i) => {
            const k = cl(shown - i);
            if (k <= 0) return null;
            const me = who === "me";
            return (
              <div key={i} style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", margin: "10px 0", opacity: k, transform: `translateY(${(1 - k) * 18}px)` }}>
                <div style={{ maxWidth: 380, padding: "14px 22px", borderRadius: me ? "24px 24px 6px 24px" : "24px 24px 24px 6px", background: me ? "#2f6bff" : "#fff", color: me ? "#fff" : CC.ink, border: me ? "none" : "3px solid #e2e2df", fontFamily: SANS, fontWeight: 700, fontSize: 30, lineHeight: 1.3 }}>{text}</div>
              </div>
            );
          })}
        </div>
      );
    }}
  </Frame>
);

/** Roadmap — lộ trình theo mốc (tuần/ngày): steps = ["Tuần 1|Bữa sáng có đạm", …], mốc sáng dần theo p 0→1 (khung 520 x tự cao) */
export const Roadmap: React.FC<Common & { steps?: string[]; p?: number; color?: string; title?: string }> = ({
  x, y, at, until, sc, steps = ["Tuần 1|Bữa sáng có đạm", "Tuần 2|Bớt đồ uống ngọt", "Tuần 3|Thêm 2.000 bước", "Tuần 4|Ngủ trước 23 giờ"], p = 1, color, title,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const col = nc(color, "#2f6bff");
      const shown = cl(p) * steps.length;
      const rowH = 112;
      return (
        <div style={{ position: "relative", width: 540, height: steps.length * rowH + (title ? 70 : 10) }}>
          {title ? <div style={{ fontFamily: ANTON, fontSize: 36, color: CC.ink, marginBottom: 10 }}>{title}</div> : null}
          <div style={{ position: "absolute", left: 38, top: (title ? 70 : 10) + 30, width: 8, height: (steps.length - 1) * rowH, background: "#dfe6f2", borderRadius: 4 }} />
          <div style={{ position: "absolute", left: 38, top: (title ? 70 : 10) + 30, width: 8, height: cl(shown - 1, 0, steps.length - 1) * rowH, background: col, borderRadius: 4 }} />
          {steps.map((s, i) => {
            const [h, b] = s.includes("|") ? s.split("|") : [String(i + 1), s];
            const k = cl(shown - i);
            return (
              <div key={i} style={{ position: "absolute", left: 0, top: (title ? 70 : 10) + i * rowH, height: 90, display: "flex", alignItems: "center", gap: 22, opacity: 0.35 + 0.65 * k }}>
                <div style={{ width: 84, height: 84, borderRadius: 42, background: k > 0.5 ? col : "#fff", border: "6px solid " + (k > 0.5 ? col : "#cfd6e0"), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 30, color: k > 0.5 ? "#fff" : CC.soft, transform: `scale(${0.85 + 0.15 * k})` }}>{i + 1}</div>
                <div>
                  <div style={{ fontFamily: ANTON, fontSize: 30, color: col }}>{h}</div>
                  <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: CC.ink, whiteSpace: "nowrap" }}>{b}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }}
  </Frame>
);

/** NutriLabel — nhãn dinh dưỡng: rows [["Đường", "18 g"], …], hl = chỉ số dòng tô đỏ, hiện dần theo p (khung 440 x tự cao) */
export const NutriLabel: React.FC<Common & { rows?: [string, string][]; hl?: number; p?: number; title?: string; serving?: string }> = ({
  x, y, at, until, sc, rows = [["Năng lượng", "150 kcal"], ["Chất đạm", "5 g"], ["Đường", "18 g"], ["Chất béo", "6 g"]], hl, p = 1, title = "THÀNH PHẦN DINH DƯỠNG", serving = "Mỗi phần ăn",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const shown = cl(p) * rows.length;
      return (
        <div style={{ width: 460, background: "#fff", border: "6px solid " + CC.ink, padding: "16px 22px 18px", boxShadow: "10px 12px 0 rgba(0,0,0,0.12)" }}>
          <div style={{ fontFamily: ANTON, fontSize: 34, color: CC.ink, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, color: CC.soft, borderBottom: "12px solid " + CC.ink, paddingBottom: 8 }}>{serving}</div>
          {rows.map(([k, v], i) => {
            const on = cl(shown - i);
            if (on <= 0) return null;
            const bad = hl === i;
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "10px 10px", borderBottom: "3px solid #dfe6f2", opacity: on, background: bad ? WC.obese : "transparent", color: bad ? "#fff" : CC.ink, borderRadius: bad ? 8 : 0, transform: bad ? `scale(${1 + 0.03 * Math.sin(on * Math.PI)})` : undefined }}>
                <span>{k}</span><span>{v}</span>
              </div>
            );
          })}
        </div>
      );
    }}
  </Frame>
);

/** BpMonitor — máy đo huyết áp: sys/dia (số chạy từ sysFrom/diaFrom), màu theo mức, countAt = lúc bắt đầu đếm (khung 460 x 480) */
export const BpMonitor: React.FC<Common & { sys?: number; dia?: number; sysFrom?: number; diaFrom?: number; countAt?: number; label?: string }> = ({
  x, y, at, until, sc, sys = 128, dia = 84, sysFrom = 0, diaFrom = 0, countAt, label,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const c0 = countAt ?? at + 0.3;
      const k = kf(t, [c0, c0 + 1.2], [0, 1]);
      const s = Math.round(sysFrom + (sys - sysFrom) * k), d = Math.round(diaFrom + (dia - diaFrom) * k);
      const level = sys >= 140 || dia >= 90 ? WC.obese : sys >= 130 || dia >= 85 ? "#e0a92a" : WC.green;
      const beat = 1 + 0.08 * Math.max(0, Math.sin(t * 7));
      return (
        <div style={{ position: "relative", width: 460, height: label ? 540 : 480 }}>
          <svg width={460} height={480} viewBox="0 0 460 480">
            <path d="M40,330 C-10,330 -10,230 40,220 H110 V330 Z" fill="#9fb4d6" stroke={CC.ink} strokeWidth={6} />
            <path d="M110,260 H150 V300 H110" fill="#cfd8ea" stroke={CC.ink} strokeWidth={5} />
            <rect x={150} y={40} width={290} height={400} rx={40} fill="#f4f6fb" stroke={CC.ink} strokeWidth={8} />
            <rect x={176} y={70} width={238} height={230} rx={20} fill="#1d2433" />
            <text x={206} y={132} fontFamily="Anton" fontSize={34} fill="#8fa0c0">SYS</text>
            <text x={396} y={140} textAnchor="end" fontFamily="Anton" fontSize={80} fill={level}>{s}</text>
            <text x={206} y={224} fontFamily="Anton" fontSize={34} fill="#8fa0c0">DIA</text>
            <text x={396} y={232} textAnchor="end" fontFamily="Anton" fontSize={80} fill="#fff">{d}</text>
            <g transform={`translate(380 270) scale(${beat})`}><path d="M0,-4 C-12,-22 -30,-6 0,16 C30,-6 12,-22 0,-4 Z" fill={WC.obese} /></g>
            <circle cx={295} cy={370} r={40} fill={level} stroke={CC.ink} strokeWidth={6} />
            <text x={295} y={384} textAnchor="middle" fontFamily="Anton" fontSize={36} fill="#fff">mmHg</text>
          </svg>
          {label ? <div style={{ position: "absolute", left: 230, top: 500, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff", background: CC.ink, padding: "8px 20px", borderRadius: 12, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);

/** AdPhone — điện thoại hiện quảng cáo giả + các dấu hiệu cảnh giác: flags ["Cam kết số kg", …] bật dần theo p (khung 460 x 760) */
export const AdPhone: React.FC<Common & { headline?: string; flags?: string[]; p?: number }> = ({
  x, y, at, until, sc, headline = "GIẢM 10KG / 7 NGÀY!", flags = ["Cam kết số kg", "Không rõ nguồn gốc", "Giả danh bác sĩ"], p = 1,
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const shown = cl(p) * flags.length;
      return (
        <div style={{ position: "relative", width: 460, height: 760 }}>
          <div style={{ position: "absolute", left: 20, top: 0, width: 420, height: 760, borderRadius: 56, background: CC.ink, padding: 18, boxSizing: "border-box" }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 40, background: "#fff", position: "relative", overflow: "hidden" }}>
              <div style={{ margin: "40px 20px 0", padding: "26px 16px", borderRadius: 20, background: "linear-gradient(135deg,#ffd84a,#ff9a2a)", textAlign: "center", fontFamily: ANTON, fontSize: 52, lineHeight: 1.1, color: WC.obese, transform: `rotate(${Math.sin(t * 5) * 1.2}deg)` }}>{headline}</div>
              <div style={{ margin: "16px 20px", height: 18, borderRadius: 9, background: "#e9edf5" }} />
              <div style={{ margin: "10px 20px", height: 18, borderRadius: 9, background: "#e9edf5", width: "70%" }} />
              {flags.map((f, i) => {
                const k = cl(shown - i);
                if (k <= 0) return null;
                return (
                  <div key={i} style={{ margin: "14px 18px", display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 14, background: WC.obese, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 29, opacity: k, transform: `translateX(${(1 - k) * 60}px)` }}>
                    <svg width={30} height={30} viewBox="0 0 30 30"><path d="M15,2 L29,27 H1 Z" fill="#fff" /><rect x={13.5} y={10} width={3} height={9} fill={WC.obese} /><circle cx={15} cy={22.5} r={2} fill={WC.obese} /></svg>
                    {f}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }}
  </Frame>
);
