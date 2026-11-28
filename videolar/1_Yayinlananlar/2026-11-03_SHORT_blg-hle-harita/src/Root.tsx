import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, SHORT_FRAMES, WIDTH } from "./data";
import { Short } from "./Short";

// render.py --dikey renders the composition named "Short"
export const RemotionRoot: React.FC = () => (
  <Composition id="Short" component={Short} durationInFrames={SHORT_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
