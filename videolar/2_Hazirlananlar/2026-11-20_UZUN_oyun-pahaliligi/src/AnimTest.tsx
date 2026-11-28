import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { useCurrentFrame } from "remotion";
import { SvgSahne } from "./SvgSahne";
import { COND } from "./kit2";

// Neon mağaza sahnesi önizlemesi: boş etikete (x1180-1520, y380-560) örnek fiyat
export const AnimTest: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [205, 220], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sc = interpolate(f, [205, 225, 360], [1.25, 1.06, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <SvgSahne src="anim/magaza.svg" />
      <div style={{ position: "absolute", left: 1180, top: 380, width: 340, height: 180, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: o, scale: `${sc}`, fontFamily: COND, fontStyle: "italic", fontWeight: 900, color: "#D7263D" }}>
        <div style={{ fontSize: 30, color: "#333" }}>32 GB DDR5 · ÖRNEK</div>
        <div style={{ fontSize: 76, lineHeight: 1 }}>42.823 TL</div>
      </div>
    </AbsoluteFill>
  );
};
