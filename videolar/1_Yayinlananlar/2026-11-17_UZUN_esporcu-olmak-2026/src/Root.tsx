import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { Kapak, KapakSahne, KapakV5, KapakV6A, KapakDikey } from "./Kapak";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="KapakA" component={Kapak} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "A", baslik: "E-SPORCU OLUNUR MU?" }} />
    <Composition id="KapakB" component={Kapak} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "B", baslik: "E-SPORCU OLUNUR MU?" }} />
    <Composition id="KapakC" component={Kapak} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "C", baslik: "E-SPORCU OLUNUR MU?" }} />
    <Composition id="KapakYol" component={KapakSahne} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "yol", baslik: "HANGİ YOL?" }} />
    <Composition id="KapakBos" component={KapakSahne} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "bos", baslik: "E-SPORCU OLUNUR MU?" }} />
    <Composition id="BaseA" component={Kapak} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "D", baslik: "", yalin: true }} />
    <Composition id="BaseYol" component={KapakSahne} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "yol", baslik: "", yalin: true }} />
    <Composition id="BaseBos" component={KapakSahne} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ sahne: "bos", baslik: "", yalin: true }} />
    <Composition id="V5A" component={KapakV5} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ base: "img/base_A.png", satirlar: ["E-SPORCU", "OLUNUR", "MU?"], vurgu: 1, genislik: 640, boyut: 172 }} />
    <Composition id="V5B" component={KapakV5} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ base: "img/base_yol.png", satirlar: ["HANGİ", "YOL?"], vurgu: 1, kay: 330 }} />
    <Composition id="V5C" component={KapakV5} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ base: "img/base_bos.png", satirlar: ["E-SPORCU", "OLUNUR", "MU?"], vurgu: 1, kay: 220, genislik: 680, boyut: 176 }} />
    <Composition id="V6A" component={KapakV6A} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="V7A" component={KapakV5} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{ base: "img/base_oda.png", satirlar: ["E-SPORCU", "OLUNUR", "MU?"], vurgu: 1, genislik: 680, boyut: 176 }} />
    <Composition id="KapakDikey" component={KapakDikey} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
