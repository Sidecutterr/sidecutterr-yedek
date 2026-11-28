import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, CINZEL, SANS } from "./lol";

// Shorts cover from the real Riot splash art (user 2026-10-24: the AI covers looked too "AI").
// Clean title on top, champions in diagonal panels below, thin gold lines between them.
// Render: npx remotion still src/index.ts Kapak 00_SONUC/kapak.png

type Pane = { id: string; x: number; y: number; zoom: number };
export type KapakProps = { patch: string; label: string; color: string; panes: Pane[] };

const W = 1080;
const TOP = 600; // title area height
const ROW = (1920 - TOP) / 2;
const SLANT = 90; // how far the diagonal leans

// polygons for 2 rows x 2 diagonal halves
const polys = (r: number) => {
  const y0 = TOP + r * ROW;
  const y1 = y0 + ROW;
  const mid = W / 2;
  return [
    `0px ${y0}px, ${mid + SLANT}px ${y0}px, ${mid - SLANT}px ${y1}px, 0px ${y1}px`,
    `${mid + SLANT}px ${y0}px, ${W}px ${y0}px, ${W}px ${y1}px, ${mid - SLANT}px ${y1}px`,
  ];
};

export const Kapak: React.FC<KapakProps> = ({ patch, label, color, panes }) => {
  const shapes = [...polys(0), ...polys(1)];
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      {panes.slice(0, 4).map((p, i) => {
        const r = Math.floor(i / 2);
        const left = i % 2 === 0;
        const box = { left: left ? 0 : W / 2 - SLANT, top: TOP + r * ROW, width: W / 2 + SLANT, height: ROW };
        return (
          <div key={p.id} style={{ position: "absolute", inset: 0, clipPath: `polygon(${shapes[i]})` }}>
            <div style={{ position: "absolute", ...box, overflow: "hidden" }}>
              <Img src={staticFile(`img/${p.id}_splash.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${p.x}% ${p.y}%`, scale: p.zoom, transformOrigin: `${p.x}% ${p.y}%`, filter: "brightness(1.12) saturate(1.08)" }} />
            </div>
          </div>
        );
      })}
      {/* gold separators */}
      <svg width={W} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1].map((r) => (
          <line key={r} x1={W / 2 + SLANT} y1={TOP + r * ROW} x2={W / 2 - SLANT} y2={TOP + (r + 1) * ROW} stroke={C.gold} strokeWidth={10} />
        ))}
        <line x1={0} y1={TOP + ROW} x2={W} y2={TOP + ROW} stroke={C.gold} strokeWidth={10} />
        <line x1={0} y1={TOP} x2={W} y2={TOP} stroke={C.gold} strokeWidth={12} />
      </svg>
      {/* title */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: TOP, background: `linear-gradient(180deg, #13305A, ${C.navy})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 52, letterSpacing: "0.24em", color: C.goldSoft }}>YAMA NOTLARI</div>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 250, lineHeight: 1, color: C.gold, textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>{patch}</div>
        <div style={{ marginTop: 16, padding: "14px 44px", borderRadius: 18, background: color, color: "#fff", fontFamily: SANS, fontWeight: 900, fontSize: 60, letterSpacing: "0.02em", border: `4px solid ${C.goldSoft}` }}>{label}</div>
      </div>
    </AbsoluteFill>
  );
};
