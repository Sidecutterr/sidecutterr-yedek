import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";

// Channel background: black with slowly drifting orange glows, soft light streaks and rising embers.
const PARTICLES = Array.from({ length: 46 }, (_, i) => ({
  x: random(`px${i}`),
  y: random(`py${i}`),
  r: 2 + random(`pr${i}`) * 5,
  speed: 0.6 + random(`ps${i}`) * 1.6,
  sway: random(`pw${i}`) * Math.PI * 2,
  a: 0.25 + random(`pa${i}`) * 0.5,
}));

export const BrandBackground: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const blob = (cx: number, cy: number, size: number, color: string, phase: number, amp = 120) => ({
    position: "absolute" as const,
    left: cx * width + Math.sin(f / 70 + phase) * amp - size / 2,
    top: cy * height + Math.cos(f / 85 + phase) * amp - size / 2,
    width: size,
    height: size,
    borderRadius: "50%",
    background: `radial-gradient(circle, ${color} 0%, transparent 65%)`,
  });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(165deg, #140802 0%, #0a0a0a 45%, #170a03 100%)", overflow: "hidden" }}>
      <div style={blob(0.15, 0.12, 1300, "rgba(255,122,26,0.30)", 0)} />
      <div style={blob(0.9, 0.45, 1200, "rgba(255,90,10,0.22)", 2)} />
      <div style={blob(0.3, 0.85, 1400, "rgba(255,150,40,0.18)", 4, 160)} />
      {/* diagonal light streaks */}
      <AbsoluteFill
        style={{
          backgroundImage: "repeating-linear-gradient(115deg, transparent 0px, transparent 140px, rgba(255,122,26,0.045) 140px, rgba(255,122,26,0.045) 150px)",
          backgroundPosition: `${(f * 1.2) % 1000}px 0px`,
        }}
      />
      {/* faint grid */}
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(rgba(255,122,26,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,122,26,0.05) 2px, transparent 2px)",
          backgroundSize: "90px 90px",
          backgroundPosition: `0px ${(f * 0.6) % 90}px`,
          maskImage: "radial-gradient(ellipse at 50% 40%, black 30%, transparent 80%)",
        }}
      />
      {/* rising embers */}
      {PARTICLES.map((p, i) => {
        const y = ((p.y * height - f * p.speed) % height + height) % height;
        const x = p.x * width + Math.sin(f / 40 + p.sway) * 30;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: p.r * 2,
              height: p.r * 2,
              borderRadius: "50%",
              background: "#ffb066",
              opacity: p.a * (0.6 + 0.4 * Math.sin(f / 12 + i)),
              boxShadow: `0 0 ${p.r * 4}px #ff7a1a`,
            }}
          />
        );
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};
