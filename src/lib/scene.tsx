// Hàm dùng chung (rút từ motion-video/src/lib/scene.tsx, chỉ giữ phần thư viện hình cân nặng cần).
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Timeline, makeT } from "./kit";

let SOFT_POP = false;
export const setSoftPop = (v: boolean) => {
  SOFT_POP = v;
};
/** lò xo thuần: 0 → ~1 sau mốc `at` */
export const pop = (t: number, at: number) => {
  const k = t - at;
  if (k <= 0) return 0;
  if (SOFT_POP) {
    const u = Math.min(1, k / 0.5);
    return 0.6 + 0.4 * (1 - Math.pow(1 - u, 3));
  }
  return 1 - Math.exp(-k * 9) * Math.cos(k * 14);
};

export const timing = (tl: Timeline) => ({ T: makeT(tl) });

export const Sfx: React.FC<{ at: number; src: string; volume?: number; dur?: number }> = ({ at, src, volume = 0.5, dur = 90 }) => (
  <Sequence from={Math.max(0, Math.round(at * 30))} durationInFrames={dur} layout="none">
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={volume} />
  </Sequence>
);
