// Món ăn / đồ uống bổ sung cho FoodItem (khung svg -150..150, vẽ trong ±115).
// Thêm kind mới: (1) thêm vào NEW_FOOD_KINDS + case bên dưới, (2) thêm vào studio/catalog.json (food.params.kind.values + desc).
import React from "react";
import { CC } from "./canvasCard";

export const NEW_FOOD_KINDS = [
  "oat", "bean", "tofu", "potato", "sweetpotato", "corn", "tomato", "cucumber", "pumpkin", "mushroom",
  "orange", "grape", "avocado", "watermelon", "shrimp", "nuts", "sausage", "banhchung", "springroll",
  "brownrice", "wholebread", "cereal", "jam", "seeds", "juice", "soda", "coffee", "chocolate", "icecream", "shake", "granola", "soup", "tea", "pickle", "friedbanh", "salt",
] as const;
export type NewFoodKind = (typeof NEW_FOOD_KINDS)[number];

const I = CC.ink;
const shadow = (w = 100, y = 92) => <ellipse cx={0} cy={y} rx={w} ry={12} fill="rgba(0,0,0,0.1)" />;
const steam = (t: number, xs: number[]) => (
  <>
    {xs.map((cx, i) => (
      <path key={i} d={`M${cx},-20 C${cx - 18},-56 ${cx + 18},-76 ${cx},-110`} fill="none" stroke="#cfd6e0" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(t * 4 + i)} />
    ))}
  </>
);
const bowl = (fill: string) => <path d="M-112,-8 H112 C106,62 62,94 0,94 C-62,94 -106,62 -112,-8 Z" fill={fill} stroke={I} strokeWidth={6} />;

export const NewFoodGlyph: React.FC<{ kind: NewFoodKind; t: number }> = ({ kind, t }) => {
  switch (kind) {
    case "oat":
      return (
        <g>
          {steam(t, [-30, 10, 50])}
          <ellipse cx={0} cy={-8} rx={104} ry={28} fill="#e9d3a4" stroke="#c9ab6e" strokeWidth={5} />
          {[[-50, -12], [-10, -2], [34, -14], [60, -2], [-30, -20], [10, -22]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={11} ry={5} transform={`rotate(${i * 30} ${cx} ${cy})`} fill="#f6e7c4" />)}
          <circle cx={-14} cy={-14} r={11} fill="#d6324a" /><circle cx={20} cy={-8} r={10} fill="#d6324a" />
          {bowl("#7cc4f5")}
          <path d="M-100,40 H100" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
    case "bean":
      return (
        <g>
          {shadow(110)}
          {[[-50, 20, -16], [0, 0, 6], [50, 24, 18]].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
              <path d="M-14,-90 C26,-86 38,-20 20,46 C8,86 -26,84 -34,40 C-42,-20 -34,-86 -14,-90 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={5} />
              {[-46, -8, 30].map((cy2, j) => <circle key={j} cx={-4 + (j % 2) * 4} cy={cy2} r={11} fill="#8fdc78" stroke="#2f7d32" strokeWidth={3} />)}
            </g>
          ))}
        </g>
      );
    case "tofu":
      return (
        <g>
          {shadow(110)}
          <path d="M-90,-20 L-30,-60 L100,-60 L40,-20 Z" fill="#fff9ea" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-90,-20 H40 V70 H-90 Z" fill="#fff3d6" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          <path d="M40,-20 L100,-60 V30 L40,70 Z" fill="#f0e0b8" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          {[[-60, 10], [-20, 40], [-40, 30]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={4} fill="#e4cf9c" />)}
        </g>
      );
    case "potato":
      return (
        <g>
          {shadow(110)}
          <path d="M-100,10 C-110,-50 -40,-78 30,-70 C100,-62 118,-10 104,40 C90,86 20,96 -40,84 C-84,76 -96,50 -100,10 Z" fill="#d9a560" stroke="#9b6a2a" strokeWidth={6} />
          {[[-50, -10], [10, 20], [50, -20], [-10, -36], [40, 46]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={7} ry={4} fill="#9b6a2a" opacity={0.6} />)}
        </g>
      );
    case "sweetpotato":
      return (
        <g>
          {shadow(110)}
          <path d="M-112,20 C-100,-40 -20,-60 50,-36 C100,-18 124,30 100,60 C70,92 -20,90 -80,70 C-104,62 -114,44 -112,20 Z" fill="#a8446a" stroke="#6e2442" strokeWidth={6} />
          <path d="M-30,-48 C10,-20 60,0 112,30" fill="none" stroke="#c76a8c" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          <path d="M-20,-8 L40,10 L80,56 L-40,64 Z" fill="#ffb347" stroke="#d98a1c" strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    case "corn":
      return (
        <g>
          {shadow(80)}
          <path d="M-70,-30 C-110,10 -90,80 -30,100 C-10,60 -20,10 -10,-40 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={5} />
          <path d="M70,-30 C110,10 90,80 30,100 C10,60 20,10 10,-40 Z" fill="#7bd16b" stroke="#2f7d32" strokeWidth={5} />
          <path d="M0,-108 C40,-108 52,-60 48,0 C44,50 28,84 0,84 C-28,84 -44,50 -48,0 C-52,-60 -40,-108 0,-108 Z" fill="#ffd84a" stroke="#c9a21a" strokeWidth={6} />
          {[-70, -40, -10, 20, 50].map((cy) => [-24, 0, 24].map((cx) => <circle key={cx + "-" + cy} cx={cx} cy={cy} r={8} fill="#ffe785" stroke="#e8b923" strokeWidth={2} />))}
        </g>
      );
    case "tomato":
      return (
        <g>
          {shadow(100)}
          <path d="M-96,10 C-96,-60 -40,-76 0,-70 C40,-76 96,-60 96,10 C96,70 40,96 0,96 C-40,96 -96,70 -96,10 Z" fill="#ef3e3e" stroke="#a82222" strokeWidth={6} />
          <path d="M-36,-72 L-14,-52 L0,-84 L14,-52 L36,-72 L26,-44 L0,-38 L-26,-44 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={-52} cy={-6} rx={11} ry={24} transform="rotate(18 -52 -6)" fill="#fff" opacity={0.4} />
        </g>
      );
    case "cucumber":
      return (
        <g>
          {shadow(110)}
          <rect x={-112} y={-38} width={224} height={84} rx={42} transform="rotate(-14)" fill="#4aa84a" stroke="#2f7d32" strokeWidth={6} />
          <g transform="rotate(-14)">
            {[-70, -30, 10, 50, 86].map((cx, i) => <ellipse key={i} cx={cx} cy={-8 + (i % 2) * 22} rx={7} ry={4} fill="#8fdc78" />)}
          </g>
        </g>
      );
    case "pumpkin":
      return (
        <g>
          {shadow(110)}
          <ellipse cx={0} cy={12} rx={108} ry={78} fill="#ff9a2a" stroke="#c9601a" strokeWidth={6} />
          <ellipse cx={-48} cy={12} rx={40} ry={74} fill="#ffb04a" stroke="#c9601a" strokeWidth={4} />
          <ellipse cx={48} cy={12} rx={40} ry={74} fill="#ffb04a" stroke="#c9601a" strokeWidth={4} />
          <path d="M-8,-60 C-8,-92 14,-96 24,-100" fill="none" stroke="#5f7d2a" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    case "mushroom":
      return (
        <g>
          {shadow(90)}
          <path d="M-30,10 H30 L38,92 H-38 Z" fill="#fff" stroke="#d6d1c4" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-110,20 C-110,-70 -40,-100 0,-100 C40,-100 110,-70 110,20 Z" fill="#c47a4a" stroke="#8a4a22" strokeWidth={6} />
          {[[-50, -30, 14], [10, -56, 12], [50, -10, 12], [-10, -10, 9]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#f3d9b8" />)}
        </g>
      );
    case "orange":
      return (
        <g>
          {shadow(100)}
          <circle cx={0} cy={10} r={92} fill="#ff9a1f" stroke="#c9601a" strokeWidth={6} />
          {[[-30, -20], [20, 10], [-10, 40], [44, -34], [-48, 30]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3.5} fill="#e87f10" />)}
          <path d="M0,-80 C20,-104 52,-100 60,-88 C42,-70 16,-68 0,-80 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={5} />
          <ellipse cx={-48} cy={-20} rx={12} ry={26} transform="rotate(20 -48 -20)" fill="#fff" opacity={0.35} />
        </g>
      );
    case "grape":
      return (
        <g>
          <path d="M0,-80 Q4,-112 26,-120" fill="none" stroke="#6b4423" strokeWidth={9} strokeLinecap="round" />
          <path d="M6,-108 C30,-136 64,-120 66,-110 C46,-88 20,-92 6,-108 Z" fill="#5cbd5a" stroke="#2f7d32" strokeWidth={5} />
          {[[-42, -50], [0, -56], [42, -50], [-62, -6], [-20, -10], [22, -10], [62, -6], [-40, 34], [0, 30], [40, 34], [0, 76]].map(([cx, cy], i) => (
            <g key={i}><circle cx={cx} cy={cy} r={24} fill="#7b3fa8" stroke="#4a1f6e" strokeWidth={4} /><ellipse cx={cx - 8} cy={cy - 8} rx={5} ry={8} fill="#fff" opacity={0.4} /></g>
          ))}
        </g>
      );
    case "avocado":
      return (
        <g>
          {shadow(90)}
          <path d="M0,-108 C50,-108 84,-30 92,24 C100,80 56,100 0,100 C-56,100 -100,80 -92,24 C-84,-30 -50,-108 0,-108 Z" fill="#3f7d32" stroke="#25521c" strokeWidth={6} />
          <path d="M0,-90 C40,-90 70,-24 76,26 C82,68 44,84 0,84 C-44,84 -82,68 -76,26 C-70,-24 -40,-90 0,-90 Z" fill="#d9ec8a" />
          <circle cx={0} cy={26} r={36} fill="#8a5a2a" stroke="#5f3a17" strokeWidth={5} />
          <ellipse cx={-10} cy={14} rx={9} ry={12} fill="#b98450" opacity={0.7} />
        </g>
      );
    case "watermelon":
      return (
        <g>
          {shadow(120)}
          <path d="M-118,-20 H118 C118,70 60,108 0,108 C-60,108 -118,70 -118,-20 Z" fill="#3fa24a" stroke="#25521c" strokeWidth={6} />
          <path d="M-104,-20 H104 C102,56 52,92 0,92 C-52,92 -102,56 -104,-20 Z" fill="#ffffff" />
          <path d="M-96,-20 H96 C92,46 48,80 0,80 C-48,80 -92,46 -96,-20 Z" fill="#ff4d5e" />
          {[[-50, 10], [0, 30], [50, 10], [-20, 54], [24, 52]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={6} ry={10} transform={`rotate(${i * 14 - 20} ${cx} ${cy})`} fill={I} />)}
        </g>
      );
    case "shrimp":
      return (
        <g>
          {shadow(100)}
          <path d="M-70,-50 C-20,-110 80,-80 90,-10 C98,50 40,90 -10,70 C20,60 40,30 30,-10 C20,-40 -30,-50 -70,-50 Z" fill="#ff8a6a" stroke="#c94a2a" strokeWidth={6} strokeLinejoin="round" />
          {[[60, -40], [70, 0], [54, 36], [20, 56]].map(([cx, cy], i) => <path key={i} d={`M${cx - 20},${cy - 14} q22,6 24,28`} fill="none" stroke="#c94a2a" strokeWidth={5} strokeLinecap="round" />)}
          <path d="M-70,-50 L-112,-34 L-96,-14 Z" fill="#ff8a6a" stroke="#c94a2a" strokeWidth={5} strokeLinejoin="round" />
          <path d="M-70,-60 Q-96,-100 -120,-96 M-64,-64 Q-70,-104 -48,-120" fill="none" stroke="#c94a2a" strokeWidth={4} strokeLinecap="round" />
          <circle cx={-52} cy={-52} r={6} fill={I} />
        </g>
      );
    case "nuts":
      return (
        <g>
          <path d="M-100,-10 H100 C96,50 56,84 0,84 C-56,84 -96,50 -100,-10 Z" fill="#fff" stroke={I} strokeWidth={6} />
          {[[-60, -24, "#c98a4a"], [-20, -40, "#e8b86a"], [24, -34, "#a8693a"], [62, -20, "#e8b86a"], [-34, -6, "#a8693a"], [14, -10, "#c98a4a"], [50, 4, "#c98a4a"], [-70, 2, "#e8b86a"]].map(([cx, cy, c], i) => (
            <ellipse key={i} cx={cx as number} cy={cy as number} rx={22} ry={15} transform={`rotate(${i * 37} ${cx} ${cy})`} fill={c as string} stroke="#7a4a1f" strokeWidth={3} />
          ))}
        </g>
      );
    case "sausage":
      return (
        <g>
          {shadow(110)}
          <rect x={-104} y={-44} width={208} height={90} rx={44} fill="#e89a8a" stroke="#b25a4a" strokeWidth={6} />
          <rect x={-104} y={-44} width={208} height={90} rx={44} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="1 28" opacity={0.0} />
          {[-60, -20, 20, 60].map((cx) => <path key={cx} d={`M${cx - 10},-40 q14,40 0,82`} fill="none" stroke="#c4705f" strokeWidth={5} strokeLinecap="round" />)}
          <path d="M-104,-10 H-120 M-104,16 H-120 M104,-10 H120 M104,16 H120" stroke="#9b8a6a" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "banhchung":
      return (
        <g>
          {shadow(110)}
          <path d="M-100,-10 L0,-100 L100,-10 L0,90 Z" fill="#3f9a4a" stroke="#25521c" strokeWidth={6} strokeLinejoin="round" />
          <path d="M0,-100 V90 M-100,-10 H100" stroke="#e8d27a" strokeWidth={8} />
          <path d="M-50,-55 L50,35 M50,-55 L-50,35" stroke="#2f7d32" strokeWidth={5} opacity={0.6} />
          <path d="M-8,-16 L8,-16 L8,-4 L-8,-4 Z" fill="#e8d27a" />
        </g>
      );
    case "springroll":
      return (
        <g>
          {shadow(110)}
          {[[-50, 20, -18], [40, 6, 14], [-4, 56, 4]].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
              <rect x={-74} y={-22} width={148} height={44} rx={22} fill="#e0922e" stroke="#a85f1c" strokeWidth={5} />
              <ellipse cx={74} cy={0} rx={10} ry={20} fill="#f4c97a" stroke="#a85f1c" strokeWidth={4} />
              {[-40, -8, 26].map((bx) => <circle key={bx} cx={bx} cy={-6} r={4} fill="#f4c97a" />)}
            </g>
          ))}
        </g>
      );
    case "brownrice":
      return (
        <g>
          <path d="M-96,-10 C-80,-90 80,-90 96,-10 Z" fill="#d9b98a" stroke="#a8814a" strokeWidth={5} />
          {[...Array(14)].map((_, i) => <ellipse key={i} cx={-70 + (i % 7) * 23} cy={-24 - Math.floor(i / 7) * 22 - (i % 7 === 3 ? 10 : 0)} rx={8} ry={4.5} transform={`rotate(${(i * 37) % 60 - 30} ${-70 + (i % 7) * 23} ${-24 - Math.floor(i / 7) * 22})`} fill={i % 2 ? "#c49a63" : "#e6cba0"} />)}
          <path d="M-110,-10 H110 C104,60 60,90 0,90 C-60,90 -104,60 -110,-10 Z" fill="#2f6bff" stroke={I} strokeWidth={6} />
          <path d="M-90,30 H90" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
    case "wholebread":
      return (
        <g>
          {shadow(100)}
          <path d="M-96,-30 C-120,-90 -60,-104 0,-96 C60,-104 120,-90 96,-30 V70 C96,90 80,96 66,96 H-66 C-80,96 -96,90 -96,70 Z" fill="#c98a4a" stroke="#7a4a1f" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-74,-30 C-92,-70 -50,-80 0,-76 C50,-80 92,-70 74,-30 V66 H-74 Z" fill="#e8c28a" />
          {[[-40, -30], [20, -44], [44, 0], [-20, 20], [-52, 50], [14, 56], [48, 40]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={7} ry={3.5} transform={`rotate(${i * 50} ${cx} ${cy})`} fill="#8a5a2a" />)}
        </g>
      );
    case "cereal":
      return (
        <g>
          <ellipse cx={0} cy={-6} rx={104} ry={28} fill="#f4f0e4" stroke="#d6d1c4" strokeWidth={5} />
          {[[-60, -10], [-24, -20], [14, -14], [50, -6], [-40, 4], [0, 2], [30, 6], [66, -16]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={11} fill={i % 2 ? "#e8b050" : "#d9923a"} stroke="#a8691f" strokeWidth={3} /><circle cx={cx} cy={cy} r={4} fill="#f4f0e4" /></g>)}
          {bowl("#ff7a59")}
          <path d="M-98,40 H98" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
    case "tea":
      return (
        <g>
          {shadow(110)}
          {steam(t, [-20, 20])}
          <ellipse cx={0} cy={78} rx={116} ry={20} fill="#fff" stroke={I} strokeWidth={6} />
          <path d="M-76,-30 H76 C72,40 50,80 0,80 C-50,80 -72,40 -76,-30 Z" fill="#fff" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-70,-6 H70 C66,44 46,72 0,72 C-46,72 -66,44 -70,-6 Z" fill="#d9923a" />
          <path d="M76,-6 C124,-10 124,44 66,46" fill="none" stroke={I} strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={0} cy={-6} rx={70} ry={9} fill="#e8b050" />
        </g>
      );
    case "pickle":
      return (
        <g>
          {shadow(110)}
          <path d="M-112,-6 H112 C106,62 62,94 0,94 C-62,94 -106,62 -112,-6 Z" fill="#fff" stroke={I} strokeWidth={6} />
          <ellipse cx={0} cy={-6} rx={104} ry={30} fill="#e8d98a" stroke="#c4b25a" strokeWidth={5} />
          {[[-56, -12], [-18, -22], [26, -14], [58, -4], [-34, 2], [8, 0]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={20} ry={8} transform={`rotate(${i * 35} ${cx} ${cy})`} fill={i % 3 === 0 ? "#f0a050" : i % 3 === 1 ? "#f4ecaa" : "#9ccc65"} stroke="#c4b25a" strokeWidth={3} />)}
          {[[-6, -30], [40, -22]].map(([cx, cy], i) => <path key={i} d={`M${cx - 14},${cy} q14,-22 28,0`} fill="none" stroke="#5aa03a" strokeWidth={5} strokeLinecap="round" />)}
        </g>
      );
    case "friedbanh":
      return (
        <g>
          {shadow(116)}
          <ellipse cx={0} cy={62} rx={122} ry={24} fill="#fff" stroke="#e2e2de" strokeWidth={6} />
          {[[-44, 20, -12], [44, 14, 10], [0, -34, 2]].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
              <path d="M-52,-34 H52 L40,34 H-40 Z" fill="#e0a02e" stroke="#8a5a14" strokeWidth={5} strokeLinejoin="round" />
              <path d="M-36,-18 H36 L28,20 H-28 Z" fill="#6ab04c" opacity={0.55} />
              <path d="M-14,-8 L14,-8 L14,8 L-14,8 Z" fill="#f4d27a" />
              {[[-40, -26], [-10, -28], [26, -26], [38, 24], [-30, 26]].map(([dx, dy], j) => <circle key={j} cx={dx} cy={dy} r={3.5} fill="#fff3b0" />)}
            </g>
          ))}
          <path d="M-70,-82 q10,-20 0,-34 M0,-92 q10,-20 0,-34 M70,-82 q10,-20 0,-34" fill="none" stroke="#cfd6e0" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.3 * Math.sin(t * 4)} />
        </g>
      );
    case "salt":
      return (
        <g>
          {shadow(100)}
          <path d="M-70,-30 H70 L84,84 H-84 Z" fill="#fff" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-62,-30 Q0,-100 62,-30 Z" fill="#cfd6e0" stroke={I} strokeWidth={6} strokeLinejoin="round" />
          {[-24, 0, 24].map((cx) => <circle key={cx} cx={cx} cy={-52} r={5} fill={I} />)}
          <rect x={-56} y={6} width={112} height={50} rx={8} fill="#dbeafe" />
          <text x={0} y={44} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={I}>MUỐI</text>
          {[[-100, 60], [96, 70], [-84, 90], [112, 40]].map(([cx, cy], i) => <rect key={i} x={cx} y={cy} width={9} height={9} fill="#fff" stroke="#9aa4b5" strokeWidth={2} transform={`rotate(${i * 20} ${cx} ${cy})`} />)}
        </g>
      );
    case "jam":
      return (
        <g>
          <ellipse cx={0} cy={70} rx={122} ry={24} fill="#fff" stroke="#e2e2de" strokeWidth={6} />
          {[[-60, 30, "#ff7a8a"], [-10, 20, "#ffd84a"], [40, 30, "#7bd16b"], [-30, 62, "#ff9a4a"], [20, 64, "#c07aff"], [68, 62, "#ff7a8a"]].map(([cx, cy, c], i) => (
            <g key={i}>
              <path d={`M${(cx as number) - 28},${cy} q28,-52 56,0 q-28,22 -56,0 Z`} fill={c as string} stroke="#fff" strokeWidth={5} />
              <circle cx={cx as number} cy={(cy as number) - 12} r={4} fill="#fff" opacity={0.7} />
            </g>
          ))}
        </g>
      );
    case "seeds":
      return (
        <g>
          <path d="M-100,10 C-90,-60 -30,-90 0,-90 C30,-90 90,-60 100,10 Z" fill="#6b3a1f" stroke="#40210f" strokeWidth={6} />
          {[[-46, -28], [-6, -50], [40, -26], [-62, -2], [0, -14], [64, -2]].map(([cx, cy], i) => <path key={i} d={`M${cx - 14},${cy + 6} Q${cx},${cy - 14} ${cx + 14},${cy + 6} Q${cx},${cy + 16} ${cx - 14},${cy + 6} Z`} fill="#2b1810" opacity={0.85} transform={`rotate(${i * 40} ${cx} ${cy})`} />)}
          <path d="M-110,10 H110 C104,60 60,90 0,90 C-60,90 -104,60 -110,10 Z" fill="#fff" stroke={I} strokeWidth={6} />
        </g>
      );
    case "juice":
      return (
        <g>
          <rect x={-26} y={-110} width={52} height={32} rx={8} fill="#2f6bff" stroke={I} strokeWidth={5} />
          <path d="M-40,-80 H40 L64,-52 V96 H-64 V-52 Z" fill="#ffa22a" stroke={I} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-64} y={-14} width={128} height={64} fill="#fff" opacity={0.92} />
          <text x={0} y={34} textAnchor="middle" fontFamily="Anton" fontSize={34} fill={I}>NƯỚC ÉP</text>
          <circle cx={0} cy={-40} r={14} fill="#fff" opacity={0.5} />
        </g>
      );
    case "soda":
      return (
        <g>
          <path d="M-52,-86 H52 L60,-70 V86 C60,100 50,106 40,106 H-40 C-50,106 -60,100 -60,86 V-70 Z" fill="#e5484d" stroke={I} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-60} y={-86} width={120} height={14} fill="#cfd6e0" stroke={I} strokeWidth={5} />
          <path d="M-60,-8 Q0,24 60,-8 V30 Q0,62 -60,30 Z" fill="#fff" />
          {[...Array(4)].map((_, i) => <circle key={i} cx={-30 + i * 20} cy={-120 - ((t * 50 + i * 23) % 40)} r={5} fill="#cfe6f6" opacity={0.7} />)}
        </g>
      );
    case "coffee":
      return (
        <g>
          {steam(t, [-26, 8, 40])}
          <path d="M70,0 H96 A30,30 0 0 1 96,60 H64" fill="none" stroke={I} strokeWidth={14} />
          <path d="M-84,-20 H84 C84,70 50,96 0,96 C-50,96 -84,70 -84,-20 Z" fill="#fff" stroke={I} strokeWidth={7} />
          <ellipse cx={0} cy={-20} rx={84} ry={18} fill="#6b3a1f" stroke={I} strokeWidth={5} />
          <ellipse cx={-10} cy={-20} rx={34} ry={7} fill="#c98a4a" opacity={0.8} />
        </g>
      );
    case "chocolate":
      return (
        <g>
          {shadow(100)}
          <rect x={-80} y={-96} width={160} height={190} rx={12} fill="#5b2f1a" stroke="#341a0d" strokeWidth={6} />
          {[-58, -2, 54].map((cy) => [-36, 26].map((cx) => <rect key={cx + "-" + cy} x={cx - 6} y={cy - 22} width={46} height={44} rx={6} fill="#7a4126" stroke="#341a0d" strokeWidth={3} />))}
          <path d="M-80,-96 L-30,-96 L-80,-48 Z" fill="#ffd84a" opacity={0.0} />
        </g>
      );
    case "icecream":
      return (
        <g>
          <path d="M-50,10 H50 L0,110 Z" fill="#e0a85a" stroke="#a8691f" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-34,20 L16,96 M0,20 L-14,60 M34,20 L-8,92" stroke="#a8691f" strokeWidth={3} />
          <circle cx={0} cy={-6} r={50} fill="#ff9ec0" stroke="#c9507a" strokeWidth={6} />
          <circle cx={-20} cy={-62} r={34} fill="#fff3c9" stroke="#d9b45a" strokeWidth={6} />
          <circle cx={26} cy={-70} r={12} fill="#e5484d" />
        </g>
      );
    case "shake":
      return (
        <g>
          <path d="M-60,-80 H60 L50,100 H-50 Z" fill="#fff" stroke={I} strokeWidth={7} strokeLinejoin="round" />
          <path d="M-56,-30 H56 L50,96 H-50 Z" fill="#f2d4b0" />
          <path d="M30,-80 L52,-124 L66,-116 L50,-80" fill="#ff7a59" stroke={I} strokeWidth={4} />
          <rect x={-72} y={-92} width={144} height={20} rx={8} fill="#2f6bff" stroke={I} strokeWidth={6} />
          <text x={0} y={46} textAnchor="middle" fontFamily="Anton" fontSize={30} fill={I}>SHAKE</text>
        </g>
      );
    case "granola":
      return (
        <g>
          <rect x={-70} y={-96} width={140} height={34} rx={10} fill="#8a5a2a" stroke={I} strokeWidth={6} />
          <path d="M-80,-62 H80 V86 C80,100 70,106 60,106 H-60 C-70,106 -80,100 -80,86 Z" fill="#fff3d6" stroke={I} strokeWidth={7} />
          {[[-40, -20], [10, -34], [44, -6], [-20, 20], [26, 30], [-50, 44], [0, 60], [46, 62]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={13} ry={8} transform={`rotate(${i * 43} ${cx} ${cy})`} fill={i % 3 === 0 ? "#c98a4a" : i % 3 === 1 ? "#e8b86a" : "#a8693a"} />)}
          <rect x={-56} y={-2} width={112} height={32} rx={6} fill="#fff" opacity={0.0} />
        </g>
      );
    case "soup":
      return (
        <g>
          {steam(t, [-36, 4, 44])}
          <ellipse cx={0} cy={-8} rx={108} ry={26} fill="#ffb347" stroke="#c9801a" strokeWidth={5} />
          {[[-50, -10], [-8, 0], [38, -12], [66, -2]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill={i % 2 ? "#5cbd5a" : "#ff6a5a"} />)}
          {bowl("#9b59d0")}
          <path d="M-98,40 H98" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" />
        </g>
      );
  }
};
