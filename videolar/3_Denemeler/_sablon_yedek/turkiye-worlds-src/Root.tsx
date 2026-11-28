import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { KapakVideo } from "./Kapak";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Kapak" component={KapakVideo} durationInFrames={1} fps={FPS} width={1920} height={1080} />
  </>
);
