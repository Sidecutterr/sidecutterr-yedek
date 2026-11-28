import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { FPS, lineAt, lines } from "./data";
import { C, SANS, Sfx, clamp, useSp } from "./lol";

// Shared TFT pieces, taken from the TFT tek-komp Short of 2026-10-28 (unit hexes, gold/yellow plates, item rows).
// Rules: skill sidecutterr-lol 3e — no top strip, no source/site names on screen, TFT-style unit cards
// (hex portrait, cost-coloured frame, name right under it, stars), carry items under/next to the portrait.
// Data + sources: notlar/kaynaklar.md. Names: Data Dragon 16.22.1 tr_TR. Nothing important below y 1450.

export const { fontFamily: ITALIC } = loadFont("italic", { weights: ["800", "900"], subsets: ["latin", "latin-ext"] });

export const OVER = 8;
export const COST: Record<number, string> = { 1: "#9AA4B2", 2: "#22B35E", 3: "#2F86F0", 4: "#B04BEA", 5: "#F2B526" };
export const GOLD = "linear-gradient(180deg, #FFE9A8 0%, #E9B949 45%, #B7832A 100%)";

export type Item = { icon: string; name: string; word: string };
export type Unit = { id: string; name: string; cost: number; items?: string[] };
export const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");
// absolute frame where a word of a script line is spoken (falls back to the middle of the line)
export const wordFrame = (line: number, word: string) => {
  const w = lines[line].words.find((x) => norm(x.text).startsWith(norm(word)));
  return w ? Math.round(w.start * FPS) : lineAt(line, 0.5);
};

// ---------- background: the unit's art fills the frame, blurred, sliding; mid-tone veil (not dark, not white)
export const Art: React.FC<{ id: string; f: number; dir?: number }> = ({ id, f, dir = 1 }) => (
  <Img src={staticFile(`img/${id}.png`)} style={{ position: "absolute", top: -40, height: 2000, width: 3840, left: dir > 0 ? -900 - f * 1.1 : -1900 + f * 1.1, maxWidth: "none", objectFit: "cover", filter: "blur(5px) brightness(1.15) saturate(1.35)" }} />
);

export const Bg: React.FC<{ ids: string[]; tint?: string }> = ({ ids, tint = "#7A5CFF" }) => {
  const f = useCurrentFrame();
  const step = 40;
  return (
    <AbsoluteFill style={{ background: "#5C6E8C", overflow: "hidden" }}>
      {ids.map((id, i) => {
        const a = i * step;
        const op = ids.length === 1 ? 1 : interpolate(f, [a - 10, a, a + step, a + step + 10], [0, 1, 1, i === ids.length - 1 ? 1 : 0], clamp);
        return op > 0 ? (
          <AbsoluteFill key={id + i} style={{ opacity: op }}>
            <Art id={id} f={f - a + 30} dir={i % 2 ? -1 : 1} />
          </AbsoluteFill>
        ) : null;
      })}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${tint}33 0%, rgba(20,30,60,0.10) 55%, rgba(20,30,60,0.35) 100%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(210,222,240,0.18), rgba(210,222,240,0.05) 50%, rgba(210,222,240,0.22))" }} />
    </AbsoluteFill>
  );
};

// ---------- TFT unit card: gold ring + cost-colour hex frame + art; stars above, gold name plate + cost pip below
export const HEX = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";
// where the face sits in each splash; shared default cut Alune's face and Sentinel's core off (göz kontrolü 2026-11-07)
const PORTRAIT: Record<string, string> = { Alune: "95% 28%", Sentinel: "95% 28%" };

export const Hex: React.FC<{ id: string; cost: number; w: number; glow?: boolean }> = ({ id, cost, w, glow }) => {
  const f = useCurrentFrame();
  const h = Math.round(w * 1.12);
  const ring = Math.max(5, Math.round(w * 0.035));
  const pulse = glow ? 0.6 + 0.4 * Math.sin(f / 9) : 0;
  return (
    <div style={{ position: "relative", width: w, height: h, filter: `drop-shadow(0 ${w * 0.05}px ${w * 0.08}px rgba(10,20,45,0.55)) drop-shadow(0 0 ${8 + 18 * pulse}px ${COST[cost]})` }}>
      <div style={{ position: "absolute", inset: 0, clipPath: HEX, background: GOLD }} />
      <div style={{ position: "absolute", inset: ring, clipPath: HEX, background: COST[cost] }} />
      <div style={{ position: "absolute", inset: ring * 2.2, clipPath: HEX, overflow: "hidden", background: "#1B2440" }}>
        <Img src={staticFile(`img/${id}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: PORTRAIT[id] ?? "58% 28%", filter: "brightness(1.18) saturate(1.15)" }} />
      </div>
    </div>
  );
};

export const Stars: React.FC<{ n: number; size: number; at?: number }> = ({ n, size, at = 0 }) => {
  const sp = useSp();
  return (
    <div style={{ display: "flex", gap: size * 0.05, height: size * 1.05, alignItems: "center" }}>
      {Array.from({ length: n }).map((_, i) => {
        const t = sp(at + i * 4, { damping: 9, stiffness: 180 });
        return <span key={i} style={{ fontSize: size, lineHeight: 1, color: "#FFD447", WebkitTextStroke: `${Math.max(2, size * 0.06)}px #7A4E00`, scale: t, opacity: Math.min(1, t * 1.5), textShadow: "0 4px 10px rgba(0,0,0,0.35)" }}>★</span>;
      })}
    </div>
  );
};

export const Plate: React.FC<{ text: string; w: number; size: number; cost?: number; navy?: boolean }> = ({ text, w, size, cost, navy }) /* navy = board-unit plate, now bright gold-yellow */ => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
    <div style={{ minWidth: w, maxWidth: w * 1.75, padding: `${size * 0.12}px ${size * 0.45}px`, borderRadius: size * 0.22, background: navy ? "linear-gradient(180deg, #FFDB4D 0%, #F5B800 100%)" : GOLD, border: navy ? "3px solid #5A3A00" : "3px solid #6E4A12", boxShadow: "0 6px 14px rgba(10,20,45,0.45)", fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: navy ? "#0B1F3A" : "#2A1A05", textAlign: "center", whiteSpace: "nowrap" }}>{text}</div>
    {cost !== undefined && (
      <div style={{ width: Math.max(58, size * 1.2), height: Math.max(58, size * 1.2), borderRadius: 999, background: COST[cost], border: "4px solid #FFE9A8", color: cost === 5 ? "#2A1A05" : "#fff", fontFamily: SANS, fontWeight: 900, fontSize: Math.max(38, size * 0.8), display: "flex", alignItems: "center", justifyContent: "center" }}>{cost}</div>
    )}
  </div>
);

export const ItemIcons: React.FC<{ icons: string[]; size: number; at: number }> = ({ icons, size, at }) => {
  const sp = useSp();
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {icons.map((ic, i) => {
        const t = sp(at + i * 3);
        return <Img key={ic + i} src={staticFile(`img/item/${ic}.png`)} style={{ width: size, height: size, borderRadius: 6, border: "2px solid #E9B949", opacity: t, scale: 0.5 + 0.5 * t }} />;
      })}
    </div>
  );
};

// a small unit on the board: hex, name plate, cost pip, optional item icons
export const BoardUnit: React.FC<{ u: Unit; at: number; w: number; itemSize?: number; label?: string; stars?: number }> = ({ u, at, w, itemSize = 44, label, stars }) => {
  const sp = useSp();
  const t = sp(at, { damping: 12, stiffness: 150 });
  return (
    <div style={{ width: w + 16, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: t, translate: `0px ${(1 - t) * -70}px` }}>
      {stars ? <Stars n={stars} size={38} at={at + 4} /> : null}
      <Hex id={u.id} cost={u.cost} w={w} />
      <Plate text={u.name} w={w * 0.8} size={36} navy />
      {u.items && <ItemIcons icons={u.items} size={itemSize} at={at + 10} />}
      {label && <div style={{ padding: "4px 18px", borderRadius: 999, background: C.navy, border: "3px solid #E9B949", color: "#FFE9A8", fontFamily: SANS, fontWeight: 900, fontSize: 32, whiteSpace: "nowrap" }}>{label}</div>}
    </div>
  );
};

// ---------- big italic "chrome" title like TFT thumbnails
export const Chrome: React.FC<{ text: string; size: number; at?: number }> = ({ text, size, at = 0 }) => {
  const sp = useSp();
  const t = sp(at, { damping: 12, stiffness: 160 });
  return (
    <div style={{ fontFamily: ITALIC, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: "-0.01em", color: "#fff", WebkitTextStroke: `${size * 0.06}px #0B1F3A`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.06}px 0 #0B1F3A, 0 ${size * 0.1}px ${size * 0.2}px rgba(0,0,0,0.45)`, scale: 0.6 + 0.4 * t, opacity: Math.min(1, t * 1.6), whiteSpace: "nowrap", paddingTop: size * 0.18 }}>
      {text}
    </div>
  );
};

export const Chip: React.FC<{ text: string; color?: string; size?: number; at?: number }> = ({ text, color = C.navy, size = 34, at = 0 }) => {
  const sp = useSp();
  const t = sp(at);
  return (
    <div style={{ display: "inline-flex", padding: `${size * 0.25}px ${size * 0.7}px`, borderRadius: 999, background: color, border: "3px solid #E9B949", color: "#FFE9A8", fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "0.03em", opacity: t, scale: 0.7 + 0.3 * t, boxShadow: "0 8px 20px rgba(10,20,45,0.35)", whiteSpace: "nowrap" }}>{text}</div>
  );
};

// slotAt: the empty row stands from that frame, the item lands in it when named
export const ItemRow: React.FC<{ it: Item; at: number; slotAt?: number }> = ({ it, at, slotAt }) => {
  const sp = useSp();
  const f = useCurrentFrame();
  const t = sp(at, { damping: 12, stiffness: 170 });
  const flash = interpolate(f, [at, at + 6, at + 20], [0, 1, 0], clamp);
  const slot = slotAt === undefined ? t : Math.max(t, interpolate(f, [slotAt, slotAt + 8], [0, 0.6], clamp));
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28, height: 150, padding: "0 30px 0 16px", borderRadius: 26, background: "rgba(11,31,58,0.9)", border: "4px solid #E9B949", boxShadow: `0 10px 24px rgba(10,20,45,0.4), 0 0 ${30 * flash}px #FFD447`, opacity: slot, translate: slotAt === undefined ? `${(1 - t) * 50}px 0px` : undefined }}>
      <Sfx name="pop" at={at} vol={0.2} />
      <Img src={staticFile(`img/item/${it.icon}.png`)} style={{ width: 120, height: 120, borderRadius: 14, border: "3px solid #FFE9A8", flexShrink: 0, opacity: t, translate: `${(1 - t) * 40}px 0px` }} />
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 54, lineHeight: 1.1, color: "#FFF4D6", opacity: t, translate: `${(1 - t) * 40}px 0px` }}>{it.name}</div>
    </div>
  );
};

export const Wrap: React.FC<{ len: number; first: boolean; children: React.ReactNode }> = ({ len, first, children }) => {
  const f = useCurrentFrame();
  const inT = first ? 1 : interpolate(f, [0, OVER + 4], [0, 1], clamp);
  const outT = interpolate(f, [len, len + OVER], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: inT * (1 - outT) }}>{children}</AbsoluteFill>;
};

