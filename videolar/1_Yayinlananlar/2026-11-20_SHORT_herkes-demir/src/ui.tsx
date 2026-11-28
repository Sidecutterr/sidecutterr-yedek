// Uzun videonun espor paketi (2026-11-17_UZUN_esporcu-olmak-2026/src/ui.tsx), dikey Short için uyarlandı (2026-11-19).
// K-311: Sidecutterr Shorts içi yazılar bir tık büyük.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, COND, SANS, Logo, clamp, fadeIn, pulse, sp } from "./kit2";

export const D = {
  bg: "#1a2547",
  glass: "rgba(12,20,40,0.80)",
  edge: "rgba(226,180,75,0.6)",
  text: "#F4F6FB",
  muted: "#DCE3F0",
  gold: C.gold,
  red: C.red,
  green: "#2FB36B",
  blue: "#4C8DFF",
  purple: "#9B6CFF",
};

// Oyun arenası arka planı (bölüme göre değişir), 24 karelik çapraz solma. Ne karanlık ne bembeyaz: parlaklık görsele göre.
export type BgCue = { at: number; src: string; light?: number };
export const Arena: React.FC<{ bgs: BgCue[] }> = ({ bgs }) => {
  const f = useCurrentFrame();
  let cur = 0;
  for (let i = 0; i < bgs.length; i++) if (f >= bgs[i].at) cur = i;
  const layer = (b: BgCue, op: number, key: string) => (
    <Img key={key} src={staticFile(b.src)} style={{ position: "absolute", left: -80, top: -60, width: 1240, height: 2040, objectFit: "cover", opacity: op,
      filter: `blur(8px) saturate(1.1) brightness(${b.light ?? 1.1})`,
      translate: `${Math.sin(f / 200) * 40}px ${Math.cos(f / 260) * 20}px`, scale: `${1.06 + Math.sin(f / 400) * 0.03}` }} />
  );
  const fade = interpolate(f, [bgs[cur].at, bgs[cur].at + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: D.bg, overflow: "hidden" }}>
      {cur > 0 && fade < 1 && layer(bgs[cur - 1], 1, "prev")}
      {layer(bgs[cur], cur > 0 ? fade : 1, "cur")}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.22) 100%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(115deg, rgba(255,230,180,0) ${25 + Math.sin(f / 150) * 25}%, rgba(255,230,180,0.08) ${40 + Math.sin(f / 150) * 25}%, rgba(255,230,180,0) ${55 + Math.sin(f / 150) * 25}%)` }} />
    </AbsoluteFill>
  );
};

export const Glass: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode; accent?: string; style?: React.CSSProperties; from?: "up" | "down" | "left" | "right" }> = ({ x, y, w, h, at: a = 0, children, accent = D.edge, style, from = "up" }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 15, 130);
  const off = (1 - s) * 140;
  const tr = { up: `0px ${off}px`, down: `0px ${-off}px`, left: `${-off}px 0px`, right: `${off}px 0px` }[from];
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, background: D.glass, border: `4px solid ${accent}`, boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
      opacity: Math.min(1, s * 1.6), translate: tr, overflow: "hidden", boxSizing: "border-box", ...style }}>
      {children}
    </div>
  );
};

// One headline word: drops in on its frame; hi = coloured skewed band.
export const Word: React.FC<{ t: React.ReactNode; a: number; size: number; hi?: string; c?: string; style?: React.CSSProperties }> = ({ t, a, size, hi, c, style }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 12, 170);
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: size * 0.18, opacity: f < a ? 0 : Math.min(1, s * 1.8), translate: `0px ${(1 - s) * 60}px`, scale: hi ? `${pulse(f, a + 3, 0.1)}` : undefined,
      color: hi ? "#fff" : c ?? D.text, padding: hi ? `0 ${size * 0.18}px` : 0, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.05, textShadow: "0 8px 26px rgba(0,0,0,0.6)", whiteSpace: "nowrap", ...style }}>
      {hi && <span style={{ position: "absolute", inset: `${size * 0.08}px 0`, background: hi, transform: "skewX(-10deg)", zIndex: -1, scale: `${interpolate(s, [0, 1], [0, 1])} 1`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }} />}
      {t}
    </span>
  );
};

export const Label: React.FC<{ text: string; a: number; x: number; y: number; size?: number; color?: string; w?: number; center?: boolean; weight?: number }> = ({ text, a, x, y, size = 46, color = D.muted, w, center, weight = 800 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: center ? "center" : "left", fontFamily: SANS, fontWeight: weight, fontSize: size, color, lineHeight: 1.2, textShadow: "0 2px 12px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.8)", WebkitTextStroke: "2px rgba(6,11,24,0.75)", paintOrder: "stroke fill", opacity: f < a ? 0 : fadeIn(f, a, 8), translate: `0px ${(1 - fadeIn(f, a, 8)) * 20}px` }}>{text}</div>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; a: number; x?: number; y?: number; bg?: string; color?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ children, a, x, y, bg = D.red, color = "#fff", size = 50, rot = 0, style }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 10, 220);
  if (f < a) return null;
  return (
    <div style={{ position: x === undefined ? "relative" : "absolute", left: x, top: y, rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [1.8, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.16}px ${size * 0.45}px`,
      background: bg, color, borderRadius: 12, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 1, whiteSpace: "nowrap", boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
      display: "inline-flex", alignItems: "center", gap: size * 0.25, lineHeight: 1.05, ...style }}>{children}</div>
  );
};

// Gerçek logo (kit2 LOGO haritası); plate = açık zemin, "dark" = koyu zemin.
export const LogoPop: React.FC<{ id: string; a: number; x: number; y: number; size: number; h?: number; plate?: boolean | "dark" }> = ({ id, a, x, y, size, h, plate }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 11, 180);
  const H = h ?? size;
  const pad = plate ? Math.round(Math.min(size, H) * 0.1) : 0;
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: H, opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.4, 1])}`, background: plate === "dark" ? "#1b2233" : plate ? "rgba(240,244,252,0.94)" : undefined, border: plate === "dark" ? `3px solid ${D.edge}` : undefined, boxSizing: "border-box", borderRadius: plate ? Math.min(size, H) * 0.16 : undefined, boxShadow: plate ? "0 14px 30px rgba(0,0,0,0.4)" : undefined }}>
      <Logo id={id} size={size - 2 * pad} style={{ position: "absolute", left: pad, top: pad, width: size - 2 * pad, height: H - 2 * pad }} />
    </div>
  );
};

// Pro oyuncu fotoğrafı: çerçeve, yavaş Ken Burns, altta ad.
export const Pro: React.FC<{ id: string; name: string; a: number; x: number; y: number; w: number; h: number; pos?: string; accent?: string }> = ({ id, name, a, x, y, w, h, pos = "50% 30%", accent = D.gold }) => {
  const f = useCurrentFrame();
  const s = sp(f, a, 15, 120);
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, overflow: "hidden", border: `4px solid ${accent}`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)", opacity: Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.9, 1])}`, boxSizing: "border-box" }}>
      <Img src={staticFile(`oyuncu/${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: `${1.04 + (f - a) * 0.0003}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 58, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.9)", opacity: fadeIn(f, a + 6, 8) }}>{name}</div>
    </div>
  );
};
