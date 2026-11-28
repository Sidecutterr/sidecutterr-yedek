import React from "react";
import { Composition } from "remotion";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./data";
import { MainVideo } from "./Video";
import { KapakA, KapakB, KapakC, KapakD, KapakE, HikayeEsporcu, HikayeDemir, HikayePahali } from "./Kapak";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Video" component={MainVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="KapakA" component={KapakA} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="KapakB" component={KapakB} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="KapakC" component={KapakC} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="KapakD" component={KapakD} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="KapakE" component={KapakE} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    <Composition id="HikayeEsporcu" component={HikayeEsporcu} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="HikayeDemir" component={HikayeDemir} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="HikayePahali" component={HikayePahali} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
