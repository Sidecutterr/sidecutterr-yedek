import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { BRAND, HS, INK, body, clamp, headline, pop } from "../theme";
import { Sfx } from "./Chat";

// Real footage and web pages as evidence: playing clip tiles with the creator's handle,
// a 2x2 split screen, and a monitor that shows a page screenshot with a slow scroll.
const O = BRAND.orange;
const Y = BRAND.yellow;

// One playing clip (muted, from public/clips) in a rounded frame with a small credit plate.
export const ClipTile: React.FC<{ src: string; credit: string; title?: string; w?: number; h?: number; at?: number; trim?: number }> = ({
  src,
  credit,
  title,
  w = 1280,
  h = 720,
  at = 0,
  trim = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "relative",
        width: w,
        height: h,
        borderRadius: 26,
        overflow: "hidden",
        border: `4px solid ${O}`,
        boxShadow: `0 0 50px ${O}44, 0 30px 70px rgba(0,0,0,0.7)`,
        scale: interpolate(f, [at, at + 12], [0.85, 1], { ...clamp, easing: pop }),
        opacity: interpolate(f, [at, at + 6], [0, 1], clamp),
        background: "#000",
      }}
    >
      <Video src={staticFile(`clips/${src}.mp4`)} muted loop trimBefore={Math.round(trim * 30)} objectFit="cover" style={{ width: "100%", height: "100%" }} />
      {title && (
        <div style={{ position: "absolute", left: 18, top: 18, fontFamily: headline, fontWeight: 700, fontSize: (Math.max(28, w * 0.035)) * HS, color: "#000", background: Y, borderRadius: 12, padding: "4px 18px" }}>{title}</div>
      )}
      <div style={{ position: "absolute", left: 14, bottom: 14, fontFamily: "monospace", fontWeight: 700, fontSize: Math.max(16, w * 0.018), color: "#fff", background: "rgba(0,0,0,0.72)", borderRadius: 8, padding: "4px 12px" }}>
        {credit}
      </div>
    </div>
  );
};

// 2x2 split screen; tiles pop in one after another.
export const Grid4: React.FC<{ tiles: { src: string; credit: string; title?: string; trim?: number }[]; at?: number; step?: number }> = ({ tiles, at = 0, step = 6 }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
    {tiles.slice(0, 4).map((t, i) => (
      <React.Fragment key={i}>
        <Sfx name="pop" at={at + i * step} vol={0.35} />
        <ClipTile src={t.src} credit={t.credit} title={t.title} trim={t.trim} w={660} h={372} at={at + i * step} />
      </React.Fragment>
    ))}
  </div>
);

// Monitor with a web page screenshot (public/img) that scrolls slowly; optional highlight box.
export const Monitor: React.FC<{ img: string; label?: string; at?: number; scroll?: number; w?: number; mark?: { x: number; y: number; w: number; h: number; at: number } }> = ({
  img,
  label,
  at = 0,
  scroll = 18,
  w = 1180,
  mark,
}) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const h = Math.round(w * 0.58);
  const y = interpolate(f, [at + 10, durationInFrames], [0, scroll], clamp);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", scale: interpolate(f, [at, at + 12], [0.9, 1], { ...clamp, easing: pop }), opacity: interpolate(f, [at, at + 6], [0, 1], clamp) }}>
      <div style={{ position: "relative", width: w + 36, height: h + 36, borderRadius: 30, padding: 18, background: "linear-gradient(145deg, #2c2c2c, #0f0f0f)", boxShadow: `0 0 0 3px ${O}88, 0 0 60px ${O}33, 0 40px 80px rgba(0,0,0,0.7)` }}>
        <div style={{ position: "relative", width: w, height: h, borderRadius: 14, overflow: "hidden", background: "#fff" }}>
          <Img src={staticFile(`img/${img}.png`)} style={{ width: "100%", height: "auto", translate: `0px ${-y}%` }} />
          {mark && f >= mark.at && (
            <div
              style={{
                position: "absolute",
                left: `${mark.x}%`,
                top: `${mark.y}%`,
                width: `${mark.w}%`,
                height: `${mark.h}%`,
                border: `6px solid ${O}`,
                borderRadius: 12,
                boxShadow: `0 0 0 9999px rgba(0,0,0,${interpolate(f, [mark.at, mark.at + 8], [0, 0.45], clamp)})`,
                scale: interpolate(f, [mark.at, mark.at + 8], [1.15, 1], { ...clamp, easing: pop }),
              }}
            />
          )}
        </div>
      </div>
      <div style={{ width: 220, height: 40, background: "linear-gradient(#1c1c1c, #0c0c0c)", clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)" }} />
      {label && <div style={{ marginTop: 14, fontFamily: body, fontWeight: 800, fontSize: 30, color: INK }}>{label}</div>}
    </div>
  );
};

// Small corner badge with a big number, to sit next to evidence.
export const StatBadge: React.FC<{ value: string; label: string; at?: number }> = ({ value, label, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ background: "#121212", border: `4px solid ${O}`, borderRadius: 26, padding: "24px 34px", boxShadow: `0 0 40px ${O}55`, scale: interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: pop }) }}>
      <Sfx name="pop" at={at} vol={0.45} />
      <div style={{ fontFamily: headline, fontWeight: 700, fontSize: (120) * HS, color: Y, lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: body, fontWeight: 800, fontSize: 32, color: "#fff", marginTop: 8, maxWidth: 300 }}>{label}</div>
    </div>
  );
};
