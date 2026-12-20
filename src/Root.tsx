import React from "react";
import { Composition } from "remotion";
import { BodyVideo, FullVideo, bodyMeta, fullMeta, videoDefaults } from "./Video";

// can-nang       : video đầy đủ (màn mở? + nội dung + màn kết?)
// can-nang-body  : chỉ phần nội dung — khung 0 = ảnh bìa; dùng cho xem trước từng cảnh
export const Root: React.FC = () => (
  <>
    <Composition id="can-nang" component={FullVideo} defaultProps={videoDefaults} calculateMetadata={fullMeta} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="can-nang-body" component={BodyVideo} defaultProps={videoDefaults} calculateMetadata={bodyMeta} durationInFrames={90} fps={30} width={1080} height={1920} />
  </>
);
