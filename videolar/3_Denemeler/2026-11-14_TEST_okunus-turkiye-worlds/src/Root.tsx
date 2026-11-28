import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, SHORT_FRAMES, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { ShortVideo } from "./Short";
import { MascotSheet } from "./MascotSheet";
import { Avatar, AvatarMood } from "./components/Avatar";
import { BgPreview, BgVariant } from "./BgPreview";
import { FontPreview } from "./FontPreview";

// One avatar on a transparent background, for thumbnails / streaming (render as PNG still).
const AvatarStill: React.FC<{ mood: AvatarMood; talk: number; desk: boolean }> = ({ mood, talk, desk }) => (
  <div style={{ display: "flex", justifyContent: "center" }}>
    <Avatar size={1000} mood={mood} talk={talk} desk={desk} />
  </div>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Short" component={ShortVideo} durationInFrames={SHORT_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Karakter" component={MascotSheet} durationInFrames={150} fps={FPS} width={2300} height={700} />
    <Composition id="AvatarPNG" component={AvatarStill} durationInFrames={1} fps={FPS} width={1000} height={1100}
      defaultProps={{ mood: "normal" as AvatarMood, talk: 0, desk: false }} />
    <Composition id="BgPreview" component={BgPreview} durationInFrames={60} fps={FPS} width={1920} height={1080}
      defaultProps={{ variant: "krem" as BgVariant }} />
    <Composition id="FontPreview" component={FontPreview} durationInFrames={30} fps={FPS} width={1920} height={1080} defaultProps={{ pair: "1" }} />
  </>
);
