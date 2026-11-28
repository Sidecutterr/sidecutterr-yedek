import React from "react";
import { Composition } from "remotion";
import { SLIDES } from "./Karusel";

// one 1080x1350 still per carousel slide: node remotion-cli still src/index.ts S1 cikti/1.png
export const RemotionRoot: React.FC = () => (
  <>
    {SLIDES.map((C, i) => (
      <Composition key={i} id={`S${i + 1}`} component={C} durationInFrames={1} fps={30} width={1080} height={1350} />
    ))}
  </>
);
