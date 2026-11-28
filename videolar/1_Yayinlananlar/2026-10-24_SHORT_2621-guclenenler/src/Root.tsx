import React from "react";
import { Composition, Still } from "remotion";
import { FPS, HEIGHT, SHORT_FRAMES, WIDTH } from "./data";
import { Kisa } from "./Kisa";
import { Kapak } from "./Kapak";
import { C } from "./lol";

// render.py --dikey renders the composition named "Short"; "Kapak" is the cover still
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Short" component={Kisa} durationInFrames={SHORT_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Still id="Kapak" component={Kapak} width={1080} height={1920} defaultProps={{ patch: "26.21", label: "▲ GÜÇLENEN ŞAMPİYONLAR", color: C.green, panes: [
      { id: "Darius", x: 55, y: 15, zoom: 1.25 },
      { id: "Sion", x: 72, y: 25, zoom: 1.3 },
      { id: "Nunu", x: 68, y: 35, zoom: 1.2 },
      { id: "MissFortune", x: 86, y: 25, zoom: 1.35 },
    ] }} />
  </>
);
