import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { AnimTest } from "./AnimTest";
import { Kapak } from "./Kapak";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="AnimTest" component={AnimTest} durationInFrames={360} fps={30} width={1920} height={1080} />
    <Composition id="Kapak" component={Kapak} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ bant: "OYUN PC'Sİ", satirlar: ["NEDEN BU", "KADAR", "PAHALI?"], vurgu: 2 }} />
    <Composition id="KapakA" component={Kapak} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ base: "img/kapak_A.png", bant: "OYUN PC'Sİ", satirlar: ["NEDEN BU", "KADAR", "PAHALI?"], vurgu: 2 }} />
    <Composition id="KapakB" component={Kapak} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ base: "img/kapak_B.png", bant: "RAM VE EKRAN KARTI", bantBoyut: 80, satirlar: ["FİYATLAR", "NEDEN", "PATLADI?"], vurgu: 2 }} />
    <Composition id="KapakC" component={Kapak} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ base: "img/kapak_C.png", bant: "PC NEDEN PAHALI?", bantBoyut: 88, satirlar: ["SUÇLU:", "YAPAY", "ZEKÂ"], vurgu: 1 }} />
  </>
);
