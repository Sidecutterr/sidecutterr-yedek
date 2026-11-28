import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { C, clamp } from "./theme";
import { Clip, Photo } from "./components/ui";

// Shortcuts used in Shots.tsx. Files live in public/clips (own footage), public/stock, public/img.
export const clip = (src: string, trim = 0, dim = 0.22, zoom?: [number, number]) => (
  <Clip src={`clips/${src}.mp4`} trim={trim} dim={dim} zoom={zoom} />
);
export const stock = (src: string, trim = 0, dim = 0.25) => <Clip src={`stock/${src}.mp4`} trim={trim} dim={dim} />;
export const img = (name: string, dim = 0.22, from?: [number, number, number], to?: [number, number, number]) => (
  <Photo src={`img/${name}.jpg`} dim={dim} from={from} to={to} />
);

export const XFade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(f, [0, 8], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

// Several clips back to back (seconds each) so a long section never loops one shot. Paths are relative to public/.
export const Montage: React.FC<{ items: [string, number][]; archival?: boolean; dim?: number }> = ({ items, archival, dim = 0.5 }) => {
  let t = 0;
  return (
    <AbsoluteFill>
      {items.map(([src, sec], i) => {
        const from = t;
        t += Math.round(sec * 30);
        const last = i === items.length - 1;
        return (
          <Sequence key={i} from={from} durationInFrames={last ? 100000 : Math.round(sec * 30) + 8} layout="none">
            <XFade>
              <Clip src={`${src}.mp4`} dim={dim} archival={archival} zoom={i % 2 ? [1.08, 1.02] : [1.02, 1.08]} />
            </XFade>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// Plain dark background for infographics.
export const Dark: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${C.ocean} 0%, ${C.deep} 60%, ${C.night} 100%)` }}>{children}</AbsoluteFill>
);
