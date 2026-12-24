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
            <text x={295} y={384} textAnchor="middle" fontFamily="Anton" fontSize={27} fill="#fff">mmHg</text>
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

/* ───────────── Bộ hình 4 (tập 36–45): tách cơ bụng, bác sĩ, thuốc, trình duyệt tra cứu, bàn tiệc, xây nhà ───────────── */

/** DiastasisAbs — thân bụng nhìn thẳng: 2 bó cơ thẳng bụng, khe giữa rộng ra theo gap 0→1; zip = vẽ khóa kéo bị hở (khung 400 x 520) */
export const DiastasisAbs: React.FC<Common & { gap?: number; zip?: boolean; label?: string }> = ({ x, y, at, until, sc, gap = 0.7, zip = false, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const g = cl(gap);
      const half = 14 + g * 46; // nửa bề rộng khe
      const pulse = 1 + 0.015 * Math.sin(t * 3);
      return (
        <div style={{ position: "relative", width: 400, height: label ? 580 : 520 }}>
          <svg width={400} height={520} viewBox="0 0 400 520">
            <path d="M70,10 C20,60 40,170 60,260 C70,360 50,450 90,510 H310 C350,450 330,360 340,260 C360,170 380,60 330,10 Z" fill={WC.skin} stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
            <ellipse cx={200} cy={410} rx={12} ry={16} fill={WC.skinDark} stroke={CC.ink} strokeWidth={4} />
            <g transform={`translate(200 250) scale(${pulse})`}>
              {[0, 1, 2, 3].map((r) => (
                <g key={r}>
                  <rect x={-half - 92} y={-150 + r * 82} width={92} height={70} rx={22} fill={WC.muscle} stroke={WC.muscleDark} strokeWidth={5} />
                  <rect x={half} y={-150 + r * 82} width={92} height={70} rx={22} fill={WC.muscle} stroke={WC.muscleDark} strokeWidth={5} />
                </g>
              ))}
              {zip ? (
                <g>
                  {[...Array(15)].map((_, i) => (
                    <g key={i}>
                      <rect x={-half - 2} y={-156 + i * 22} width={Math.max(8, half * 0.55)} height={9} rx={3} fill="#9aa4b5" stroke={CC.ink} strokeWidth={2} />
                      <rect x={half - Math.max(8, half * 0.55) + 2} y={-146 + i * 22} width={Math.max(8, half * 0.55)} height={9} rx={3} fill="#cfd6e0" stroke={CC.ink} strokeWidth={2} />
                    </g>
                  ))}
                  <rect x={-16} y={-176} width={32} height={42} rx={10} fill="#ffd84a" stroke={CC.ink} strokeWidth={5} />
                </g>
              ) : (
                <rect x={-half + 4} y={-156} width={half * 2 - 8} height={340} rx={12} fill="#c98f6a" opacity={0.75} />
              )}
            </g>
            <g opacity={g > 0.2 ? 1 : 0}>
              <path d={`M${200 - half - 4},250 H${200 + half + 4}`} stroke={WC.obese} strokeWidth={6} strokeLinecap="round" />
              <path d={`M${200 - half - 4 + 14},238 L${200 - half - 4},250 L${200 - half - 4 + 14},262 M${200 + half + 4 - 14},238 L${200 + half + 4},250 L${200 + half + 4 - 14},262`} fill="none" stroke={WC.obese} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
          {label ? <div style={{ position: "absolute", left: 200, top: 552, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff", background: CC.ink, padding: "8px 20px", borderRadius: 12, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);

/** DoctorFig — bác sĩ áo blouse trắng, ống nghe; fake = huy hiệu "?" đỏ (dùng cho người xưng bác sĩ bán hàng) (khung 340 x 520) */
export const DoctorFig: React.FC<Common & { fake?: boolean; label?: string }> = ({ x, y, at, until, sc, fake = false, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const bob = Math.sin(t * 2.4) * 4;
      return (
        <div style={{ position: "relative", width: 340, height: label ? 580 : 520 }}>
          <svg width={340} height={520} viewBox="0 0 340 520">
            <g transform={`translate(0 ${bob})`}>
              <path d="M70,500 V300 C70,230 110,196 170,196 C230,196 270,230 270,300 V500 Z" fill="#fff" stroke={CC.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d="M170,196 L130,300 L170,330 L210,300 Z" fill="#dbeafe" stroke={CC.ink} strokeWidth={5} strokeLinejoin="round" />
              <path d="M170,330 V500" stroke={CC.ink} strokeWidth={5} />
              <rect x={196} y={380} width={46} height={40} rx={6} fill="#fff" stroke={CC.ink} strokeWidth={4} />
              <path d="M204,392 H234 M204,404 H226" stroke="#9aa4b5" strokeWidth={4} strokeLinecap="round" />
              <path d="M120,214 C100,290 112,340 150,350 C190,360 214,330 200,296" fill="none" stroke="#3a4152" strokeWidth={7} strokeLinecap="round" />
              <circle cx={150} cy={352} r={14} fill="#cfd6e0" stroke={CC.ink} strokeWidth={5} />
              <rect x={150} y={150} width={40} height={52} fill={WC.skinDark} />
              <circle cx={170} cy={110} r={74} fill={WC.skin} stroke={CC.ink} strokeWidth={7} />
              <path d="M96,100 C96,40 140,24 170,24 C206,24 246,46 244,100 C220,70 190,62 170,62 C146,62 118,72 96,100 Z" fill={WC.hair} stroke={CC.ink} strokeWidth={5} strokeLinejoin="round" />
              <circle cx={146} cy={116} r={7} fill={CC.ink} /><circle cx={194} cy={116} r={7} fill={CC.ink} />
              <path d={fake ? "M150,146 Q170,136 190,146" : "M148,140 Q170,160 192,140"} fill="none" stroke={CC.ink} strokeWidth={6} strokeLinecap="round" />
              <rect x={128} y={20} width={84} height={10} rx={5} fill="#fff" stroke={CC.ink} strokeWidth={4} opacity={0} />
              <rect x={156} y={36} width={28} height={22} rx={4} fill="#fff" stroke={CC.ink} strokeWidth={4} />
              <path d="M170,40 V54 M163,47 H177" stroke={WC.obese} strokeWidth={5} strokeLinecap="round" />
            </g>
            {fake ? (
              <g transform={`translate(262 96) scale(${1 + 0.08 * Math.sin(t * 6)})`}>
                <circle r={46} fill={WC.obese} stroke="#fff" strokeWidth={6} />
                <text y={20} textAnchor="middle" fontFamily="Anton" fontSize={62} fill="#fff">?</text>
              </g>
            ) : null}
          </svg>
          {label ? <div style={{ position: "absolute", left: 170, top: 552, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff", background: CC.ink, padding: "8px 20px", borderRadius: 12, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);

/** PillBottle — lọ viên uống + vài viên rơi ra; label in trên nhãn; warn = viền đỏ + dấu ≠ (khung 400 x 420) */
export const PillBottle: React.FC<Common & { label?: string; warn?: boolean }> = ({ x, y, at, until, sc, label = "VIÊN UỐNG", warn = false }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const w = Math.sin(t * 3) * 3;
      return (
        <div style={{ position: "relative", width: 400, height: 420 }}>
          <svg width={400} height={420} viewBox="0 0 400 420">
            <ellipse cx={200} cy={400} rx={170} ry={14} fill="rgba(0,0,0,0.1)" />
            <g transform={`rotate(${w} 140 380)`}>
              <rect x={60} y={20} width={160} height={60} rx={14} fill={warn ? WC.obese : "#2f6bff"} stroke={CC.ink} strokeWidth={6} />
              {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${84 + i * 28},28 V72`} stroke="rgba(255,255,255,0.5)" strokeWidth={5} />)}
              <path d="M70,80 H210 V370 C210,386 196,392 180,392 H100 C84,392 70,386 70,370 Z" fill="#fff3c9" stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" opacity={0.95} />
              <rect x={70} y={150} width={140} height={150} fill="#fff" stroke={CC.ink} strokeWidth={5} />
              <text x={140} y={205} textAnchor="middle" fontFamily="Anton" fontSize={34} fill={CC.ink}>{label}</text>
              <path d="M96,230 H184 M96,256 H164" stroke="#cfd6e0" strokeWidth={8} strokeLinecap="round" />
            </g>
            {[[280, 360, "#ff7a8a", 20], [330, 380, "#ffd84a", -30], [300, 320, "#7bd16b", 60], [250, 392, "#7cc4f5", 0]].map(([cx, cy, c, r], i) => (
              <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
                <rect x={-26} y={-12} width={52} height={24} rx={12} fill={c as string} stroke={CC.ink} strokeWidth={4} />
                <path d="M0,-12 V12" stroke={CC.ink} strokeWidth={3} />
              </g>
            ))}
            {warn ? (
              <g transform="translate(300 120)">
                <circle r={62} fill="#fff" stroke={WC.obese} strokeWidth={10} />
                <path d="M-26,-12 H26 M-26,12 H26" stroke={WC.obese} strokeWidth={10} strokeLinecap="round" />
                <path d="M-18,34 L18,-34" stroke={WC.obese} strokeWidth={10} strokeLinecap="round" />
              </g>
            ) : null}
          </svg>
        </div>
      );
    }}
  </Frame>
);

/** SearchBrowser — cửa sổ trình duyệt tra cứu: url + query gõ dần theo p; found true = thẻ xanh "ĐÃ CÔNG BỐ", false = thẻ đỏ "KHÔNG TÌM THẤY" hiện ở p>0.6 (khung 560 x 520) */
export const SearchBrowser: React.FC<Common & { url?: string; query?: string; found?: boolean; p?: number; okText?: string; badText?: string }> = ({
  x, y, at, until, sc, url = "vfa.gov.vn", query = "tên sản phẩm", found = true, p = 1, okText = "ĐÃ CÔNG BỐ", badText = "KHÔNG TÌM THẤY",
}) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const typed = query.slice(0, Math.ceil(cl(p / 0.6) * query.length));
      const res = cl((p - 0.6) / 0.4);
      const col = found ? WC.green : WC.obese;
      return (
        <div style={{ width: 560, height: 520, background: "#fff", borderRadius: 24, border: "6px solid " + CC.ink, boxShadow: "10px 12px 0 rgba(0,0,0,0.12)", overflow: "hidden" }}>
          <div style={{ background: "#e9edf5", padding: "14px 18px", display: "flex", alignItems: "center", gap: 10, borderBottom: "4px solid " + CC.ink }}>
            {["#ff6b5f", "#ffd84a", "#5cc46b"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
            <div style={{ marginLeft: 10, flex: 1, background: "#fff", borderRadius: 16, padding: "8px 16px", fontFamily: SANS, fontWeight: 700, fontSize: 28, color: CC.ink }}>🔒 {url}</div>
          </div>
          <div style={{ padding: "34px 30px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, border: "5px solid #2f6bff", borderRadius: 40, padding: "12px 22px", fontFamily: SANS, fontWeight: 700, fontSize: 32, color: CC.ink, minHeight: 56 }}>
              <svg width={34} height={34} viewBox="0 0 34 34"><circle cx={14} cy={14} r={10} fill="none" stroke="#2f6bff" strokeWidth={5} /><path d="M22,22 L31,31" stroke="#2f6bff" strokeWidth={6} strokeLinecap="round" /></svg>
              <span>{typed}{p < 0.6 && Math.floor(t * 3) % 2 === 0 ? "|" : ""}</span>
            </div>
            <div style={{ marginTop: 36, opacity: res, transform: `translateY(${(1 - res) * 24}px)` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 24px", borderRadius: 20, background: col, color: "#fff", fontFamily: ANTON, fontSize: 44 }}>
                <svg width={64} height={64} viewBox="0 0 64 64"><circle cx={32} cy={32} r={30} fill="#fff" />{found ? <path d="M16,34 L28,46 L50,20" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M20,20 L44,44 M44,20 L20,44" fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" />}</svg>
                {found ? okText : badText}
              </div>
              <div style={{ margin: "18px 6px 0", height: 16, borderRadius: 8, background: "#e9edf5", width: "80%" }} />
              <div style={{ margin: "12px 6px 0", height: 16, borderRadius: 8, background: "#e9edf5", width: "55%" }} />
            </div>
          </div>
        </div>
      );
    }}
  </Frame>
);

/** BuffetTable — bàn tiệc nhìn ngang: 5 khay (rau, đạm, tinh bột, đồ ngọt, bia); hl = chỉ số khay được khoanh xanh, bad = chỉ số khay khoanh đỏ (khung 760 x 300) */
export const BuffetTable: React.FC<Common & { hl?: number[]; bad?: number[]; p?: number }> = ({ x, y, at, until, sc, hl = [], bad = [], p = 1 }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const dishes = [
        { name: "RAU", c: "#5cc46b", f: "leaf" },
        { name: "ĐẠM", c: "#e8875c", f: "meat" },
        { name: "CƠM/MÌ", c: "#f2c45a", f: "rice" },
        { name: "NGỌT", c: "#ff7a8a", f: "cake" },
        { name: "BIA", c: "#f0b429", f: "beer" },
      ];
      const shown = cl(p) * dishes.length;
      return (
        <div style={{ position: "relative", width: 760, height: 300 }}>
          <svg width={760} height={300} viewBox="0 0 760 300">
            <rect x={10} y={150} width={740} height={26} rx={10} fill="#fff" stroke={CC.ink} strokeWidth={6} />
            <path d="M40,176 V236 M720,176 V236" stroke={CC.ink} strokeWidth={8} strokeLinecap="round" />
            {dishes.map((d, i) => {
              const k = cl(shown - i);
              const cx = 80 + i * 150;
              const isHl = hl.includes(i), isBad = bad.includes(i);
              return (
                <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * -30})`}>
                  {d.f === "beer" ? (
                    <g>
                      <rect x={cx - 26} y={64} width={52} height={86} rx={10} fill="#ffe08a" stroke={CC.ink} strokeWidth={5} />
                      <rect x={cx - 26} y={64} width={52} height={22} rx={10} fill="#fff" stroke={CC.ink} strokeWidth={5} />
                      <path d={`M${cx + 26},84 h14 a10,10 0 0 1 10,10 v28 a10,10 0 0 1 -10,10 h-14`} fill="none" stroke={CC.ink} strokeWidth={5} />
                    </g>
                  ) : (
                    <g>
                      <ellipse cx={cx} cy={148} rx={62} ry={16} fill="#fff" stroke={CC.ink} strokeWidth={5} />
                      {d.f === "leaf" && [[-30, 0], [0, -14], [28, 0], [-8, -2], [14, -8]].map(([dx, dy], j) => <ellipse key={j} cx={cx + dx} cy={128 + dy} rx={22} ry={14} transform={`rotate(${j * 40 - 40} ${cx + dx} ${128 + dy})`} fill={j % 2 ? "#3fa84f" : "#5cc46b"} stroke="#25521c" strokeWidth={3} />)}
                      {d.f === "meat" && [[-24, 0], [10, -8], [30, 4]].map(([dx, dy], j) => <rect key={j} x={cx + dx - 22} y={118 + dy} width={44} height={26} rx={12} fill={j % 2 ? "#e8875c" : "#c9683a"} stroke="#8a4020" strokeWidth={3} />)}
                      {d.f === "rice" && <path d={`M${cx - 48},140 C${cx - 44},90 ${cx + 44},90 ${cx + 48},140 Z`} fill="#fffdf2" stroke="#d6d1c4" strokeWidth={4} />}
                      {d.f === "cake" && [[-28, 0, "#ff7a8a"], [14, -6, "#ffd84a"], [34, 6, "#c07aff"]].map(([dx, dy, c], j) => <g key={j}><rect x={cx + (dx as number) - 20} y={112 + (dy as number)} width={40} height={30} rx={8} fill={c as string} stroke={CC.ink} strokeWidth={3} /><circle cx={cx + (dx as number)} cy={108 + (dy as number)} r={6} fill="#d6324a" /></g>)}
                    </g>
                  )}
                  <text x={cx} y={278} textAnchor="middle" fontFamily="Anton" fontSize={32} fill={CC.ink}>{d.name}</text>
                  {isHl || isBad ? <ellipse cx={cx} cy={118} rx={78} ry={86} fill="none" stroke={isBad ? WC.obese : WC.green} strokeWidth={8} strokeDasharray="18 10" strokeDashoffset={-t * 30} /> : null}
                </g>
              );
            })}
          </svg>
        </div>
      );
    }}
  </Frame>
);

/** BuildHouse — ẩn dụ "xây nhà": bao xi măng (nhiều, p cố định) + chồng gạch; bricks 0→1 = tường gạch cao dần (khung 640 x 480) */
export const BuildHouse: React.FC<Common & { bricks?: number; cement?: string; brick?: string }> = ({ x, y, at, until, sc, bricks = 1, cement = "XI MĂNG", brick = "GẠCH" }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {() => {
      const rows = 6, cols = 4;
      const shown = cl(bricks) * rows * cols;
      return (
        <div style={{ position: "relative", width: 640, height: 520 }}>
          <svg width={640} height={520} viewBox="0 0 640 520">
            <path d="M10,460 H630" stroke={CC.ink} strokeWidth={8} strokeLinecap="round" />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${30 + (i % 2) * 36} ${400 - i * 70})`}>
                <rect width={150} height={64} rx={10} fill="#b8bcc6" stroke={CC.ink} strokeWidth={5} />
                <text x={75} y={42} textAnchor="middle" fontFamily="Anton" fontSize={26} fill={CC.ink}>{cement}</text>
              </g>
            ))}
            {[...Array(rows * cols)].map((_, i) => {
              const r = Math.floor(i / cols), c = i % cols;
              const idx = r * cols + c;
              const k = cl(shown - idx);
              if (k <= 0) return null;
              const off = r % 2 ? 36 : 0;
              return <rect key={i} x={290 + c * 80 + off - 36} y={460 - (r + 1) * 40 + (1 - k) * -20} width={76} height={36} rx={4} fill="#d9694a" stroke="#7a2f1a" strokeWidth={4} opacity={k} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 455, bottom: 10, transform: "translateX(-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 30, color: "#fff", background: "#d9694a", padding: "6px 18px", borderRadius: 10, whiteSpace: "nowrap" }}>{brick}</div>
        </div>
      );
    }}
  </Frame>
);

/* ───────────── Bộ hình 5 (tập 46–60): pháo hoa, xe máy, bàn hẹn hò, máy đo đường huyết ───────────── */

/** Fireworks — pháo hoa nổ 3 điểm + chữ tùy chọn (khung 640 x 520) */
export const Fireworks: React.FC<Common & { text?: string }> = ({ x, y, at, until, sc, text }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const bursts = [{ cx: 170, cy: 170, c: "#ff4d6d", d: 0 }, { cx: 460, cy: 130, c: "#ffd84a", d: 0.5 }, { cx: 320, cy: 300, c: "#4fa8f0", d: 1 }];
      return (
        <div style={{ position: "relative", width: 640, height: 520 }}>
          <svg width={640} height={520} viewBox="0 0 640 520">
            <rect x={0} y={0} width={640} height={520} rx={36} fill="#1d2a52" stroke={CC.ink} strokeWidth={7} />
            {[[60, 60], [580, 50], [100, 360], [560, 340], [300, 60], [250, 420]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={3 + (i % 2)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
            {bursts.map((b, bi) => {
              const k = ((t - b.d) % 1.8 + 1.8) % 1.8 / 1.8;
              const r = 20 + k * 90, o = 1 - k * k;
              return (
                <g key={bi} opacity={o}>
                  {[...Array(14)].map((_, i) => {
                    const a = (i / 14) * Math.PI * 2;
                    return <g key={i}><line x1={b.cx + Math.cos(a) * r * 0.55} y1={b.cy + Math.sin(a) * r * 0.55} x2={b.cx + Math.cos(a) * r} y2={b.cy + Math.sin(a) * r} stroke={b.c} strokeWidth={6} strokeLinecap="round" /><circle cx={b.cx + Math.cos(a) * r * 1.1} cy={b.cy + Math.sin(a) * r * 1.1 + k * 14} r={4} fill="#fff" /></g>;
                  })}
                </g>
              );
            })}
            <path d="M0,470 L40,430 L90,470 L150,410 L210,470 L280,420 L350,470 L430,415 L500,470 L570,430 L640,470 V520 H0 Z" fill="#0f1733" />
          </svg>
          {text ? <div style={{ position: "absolute", left: 320, top: 440, transform: "translate(-50%,-50%)", fontFamily: ANTON, fontSize: 56, color: "#ffd84a", whiteSpace: "nowrap" }}>{text}</div> : null}
        </div>
      );
    }}
  </Frame>
);

/** Moto — xe máy nhìn ngang: load 0→1 = chất hàng quá tải (hộp chồng cao, xe võng), idle = nổ máy đứng yên bốc khói; label (khung 560 x 400) */
export const Moto: React.FC<Common & { load?: number; idle?: boolean; label?: string; color?: string }> = ({ x, y, at, until, sc, load = 0, idle = false, label, color }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const col = nc(color, "#2f6bff");
      const L = cl(load);
      const shake = idle ? Math.sin(t * 40) * 1.5 : 0;
      const sag = L * 10;
      const wheel = (cx: number) => (
        <g transform={`translate(${cx} 300)`}>
          <circle r={52} fill="#2b2f3a" stroke={CC.ink} strokeWidth={6} />
          <circle r={26} fill="#cfd6e0" stroke={CC.ink} strokeWidth={5} />
          <g transform={`rotate(${idle ? 0 : t * 360})`}>{[0, 60, 120].map((a) => <line key={a} x1={0} y1={-22} x2={0} y2={22} transform={`rotate(${a})`} stroke={CC.ink} strokeWidth={4} />)}</g>
        </g>
      );
      return (
        <div style={{ position: "relative", width: 560, height: label ? 460 : 400 }}>
          <svg width={560} height={400} viewBox="0 0 560 400">
            <path d="M20,356 H540" stroke={CC.ink} strokeWidth={6} strokeLinecap="round" />
            <g transform={`translate(${shake} ${sag})`}>
              {wheel(130)}{wheel(430)}
              <path d="M130,300 L200,200 H360 L430,300" fill="none" stroke={CC.ink} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
              <path d="M180,200 C190,150 330,150 360,200 Z" fill={col} stroke={CC.ink} strokeWidth={6} strokeLinejoin="round" />
              <rect x={190} y={168} width={150} height={26} rx={12} fill="#3a4152" stroke={CC.ink} strokeWidth={5} />
              <path d="M410,170 L440,130 H470" fill="none" stroke={CC.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M410,170 L430,300" stroke={CC.ink} strokeWidth={8} strokeLinecap="round" />
              <circle cx={474} cy={136} r={10} fill="#ffd84a" stroke={CC.ink} strokeWidth={4} />
              <path d="M110,262 H70 L40,290" fill="none" stroke="#8a93a6" strokeWidth={9} strokeLinecap="round" />
              {[...Array(Math.round(L * 4))].map((_, i) => (
                <rect key={i} x={150 - 24 + (i % 2) * 16} y={150 - i * 46} width={110} height={44} rx={6} fill={i % 2 ? "#e0a02e" : "#d9694a"} stroke={CC.ink} strokeWidth={5} />
              ))}
            </g>
            {idle ? [0, 1, 2].map((i) => {
              const k = ((t * 0.8 + i / 3) % 1);
              return <circle key={i} cx={30 - k * 20} cy={296 - k * 70} r={10 + k * 22} fill="#9aa4b5" opacity={0.7 * (1 - k)} />;
            }) : null}
          </svg>
          {label ? <div style={{ position: "absolute", left: 280, top: 430, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff", background: CC.ink, padding: "8px 20px", borderRadius: 12, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);

/** DinnerTable — bàn ăn tối 2 người: nến, hoa hồng, 2 đĩa, 2 ly; shared = 1 món tráng miệng chia đôi ở giữa (khung 640 x 420) */
export const DinnerTable: React.FC<Common & { shared?: boolean }> = ({ x, y, at, until, sc, shared = false }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const flame = 1 + 0.12 * Math.sin(t * 9);
      return (
        <div style={{ position: "relative", width: 640, height: 420 }}>
          <svg width={640} height={420} viewBox="0 0 640 420">
            <rect x={20} y={230} width={600} height={30} rx={12} fill="#ffe3e8" stroke={CC.ink} strokeWidth={6} />
            <path d="M80,260 V400 M560,260 V400" stroke={CC.ink} strokeWidth={9} strokeLinecap="round" />
            {[110, 530].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy={222} rx={74} ry={18} fill="#fff" stroke={CC.ink} strokeWidth={5} />
                <ellipse cx={cx} cy={216} rx={44} ry={10} fill="#f4e4c1" />
                <path d={`M${cx - 20},196 C${cx - 20},170 ${cx + 20},170 ${cx + 20},196`} fill="#f2c45a" stroke="#c49a2e" strokeWidth={3} />
              </g>
            ))}
            {[210, 430].map((cx) => (
              <g key={cx}>
                <path d={`M${cx - 20},120 H${cx + 20} L${cx + 12},190 Q${cx},204 ${cx - 12},190 Z`} fill="#ffd1d9" stroke={CC.ink} strokeWidth={5} strokeLinejoin="round" />
                <path d={`M${cx},196 V226`} stroke={CC.ink} strokeWidth={5} />
              </g>
            ))}
            <rect x={300} y={150} width={40} height={78} rx={6} fill="#fff7e0" stroke={CC.ink} strokeWidth={5} />
            <g transform={`translate(320 132) scale(${flame})`}><path d="M0,-30 C16,-10 14,8 0,10 C-14,8 -16,-10 0,-30 Z" fill="#ff9a2a" stroke={CC.ink} strokeWidth={4} /><path d="M0,-12 C6,-2 5,6 0,6 C-5,6 -6,-2 0,-12 Z" fill="#ffe08a" /></g>
            <g transform="translate(250 100)"><circle r={22} fill="#e5484d" stroke={CC.ink} strokeWidth={4} /><path d="M-10,0 Q0,-12 10,0 Q0,10 -10,0" fill="none" stroke="#fff" strokeWidth={3} /><path d="M0,22 V70" stroke="#2f7d32" strokeWidth={6} /></g>
            {shared ? (
              <g>
                <ellipse cx={320} cy={226} rx={0} ry={0} />
                <g transform="translate(386 206)"><rect x={-26} y={-24} width={52} height={32} rx={8} fill="#ff7a8a" stroke={CC.ink} strokeWidth={4} /><circle cy={-28} r={7} fill="#d6324a" /></g>
                <path d="M350,196 L420,196" stroke={CC.ink} strokeWidth={4} strokeDasharray="8 6" />
              </g>
            ) : null}
            <text x={320} y={330} textAnchor="middle" fontFamily="Anton" fontSize={0} />
          </svg>
        </div>
      );
    }}
  </Frame>
);

/** GlucoseMeter — máy đo đường huyết: value (mmol/L) số chạy từ 0, giọt máu; màu theo mức (≥7 đỏ) (khung 360 x 480) */
export const GlucoseMeter: React.FC<Common & { value?: number; countAt?: number; label?: string }> = ({ x, y, at, until, sc, value = 5.4, countAt, label }) => (
  <Frame x={x} y={y} at={at} until={until} sc={sc}>
    {(t) => {
      const c0 = countAt ?? at + 0.3;
      const k = kf(t, [c0, c0 + 1.2], [0, 1]);
      const v = (value * k).toFixed(1);
      const col = value >= 7 ? WC.obese : value >= 6.1 ? "#e0a92a" : WC.green;
      return (
        <div style={{ position: "relative", width: 360, height: label ? 540 : 480 }}>
          <svg width={360} height={480} viewBox="0 0 360 480">
            <rect x={60} y={30} width={240} height={410} rx={40} fill="#f4f6fb" stroke={CC.ink} strokeWidth={8} />
            <rect x={86} y={60} width={188} height={150} rx={16} fill="#1d2433" />
            <text x={254} y={140} textAnchor="end" fontFamily="Anton" fontSize={78} fill={col}>{v}</text>
            <text x={254} y={190} textAnchor="end" fontFamily="Anton" fontSize={28} fill="#8fa0c0">mmol/L</text>
            <circle cx={180} cy={290} r={34} fill={col} stroke={CC.ink} strokeWidth={6} />
            <rect x={150} y={390} width={60} height={70} rx={8} fill="#cfd6e0" stroke={CC.ink} strokeWidth={6} />
            <g transform={`translate(180 ${470 + Math.sin(t * 4) * 3})`}><path d="M0,-24 C14,-4 14,12 0,14 C-14,12 -14,-4 0,-24 Z" fill={WC.obese} stroke={CC.ink} strokeWidth={4} /></g>
          </svg>
          {label ? <div style={{ position: "absolute", left: 180, top: 512, transform: "translate(-50%,-50%)", fontFamily: SANS, fontWeight: 800, fontSize: 32, color: "#fff", background: CC.ink, padding: "8px 20px", borderRadius: 12, whiteSpace: "nowrap" }}>{label}</div> : null}
        </div>
      );
    }}
  </Frame>
);
