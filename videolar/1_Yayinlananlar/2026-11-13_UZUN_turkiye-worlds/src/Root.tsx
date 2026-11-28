import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { KapakVideo, Kapak916 } from "./Kapak";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Kapak916" component={Kapak916} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="Kapak" component={KapakVideo} durationInFrames={1} fps={FPS} width={1920} height={1080} />
  </>
);
