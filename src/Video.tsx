// Composition duy nhất: mọi nội dung đến qua inputProps (projects/<slug>/props.json) → làm tập mới không sửa code.
import React from "react";
import { CalculateMetadataFunction } from "remotion";
import { Timeline } from "./lib/kit";
import { Body, BrandBody, VideoCfg } from "./engine";
import { IntroCfg, OutroCfg, Wrap, totalFrames } from "./lib/brand";

export type VideoProps = {
  slug: string;
  tl: Timeline;
  cfg: VideoCfg;
  brand: BrandBody & { intro?: IntroCfg | null; outro?: OutroCfg | null };
};

const EMPTY_TL: Timeline = { duration: 3, beats: [{ id: "hook", text: "", start: 0.1, dur: 2.8 }], cues: [] };
export const videoDefaults: VideoProps = {
  slug: "",
  tl: EMPTY_TL,
  cfg: { header: { line1: "Tiêu đề", line2: "dòng hai" }, scenes: [{ at: "hook", title: "Xem thử", items: [{ t: "body", fat: 0.5 }] }] },
  brand: { tag: "SỨC KHỎE & CÂN NẶNG", mascot: { bow: "#ff4d6d", shirt: "#3b82f6" }, intro: null, outro: null, music: null },
};

const bodyFrames = (p: VideoProps) => Math.max(30, Math.ceil(p.tl.duration * 30));

export const fullMeta: CalculateMetadataFunction<VideoProps> = ({ props }) => ({
  durationInFrames: totalFrames(bodyFrames(props), !!props.brand.intro, !!props.brand.outro),
});
export const bodyMeta: CalculateMetadataFunction<VideoProps> = ({ props }) => ({ durationInFrames: bodyFrames(props) });

const BodyOnly: React.FC<VideoProps> = ({ slug, tl, cfg, brand }) => <Body slug={slug} tl={tl} cfg={cfg} brand={brand} />;

export const FullVideo: React.FC<VideoProps> = (p) => (
  <Wrap bodyFrames={bodyFrames(p)} intro={p.brand.intro} outro={p.brand.outro}>
    <BodyOnly {...p} />
  </Wrap>
);
export const BodyVideo = BodyOnly;
