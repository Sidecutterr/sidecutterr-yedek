import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "remotion";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { lineAt } from "./data";

// Sidecutterr LoL kit: light background (user: no dark videos), LoL gold + navy, Riot art from Data Dragon.
// Keep content between y 200 and y 1500: YouTube puts its title and buttons over the bottom of a Short.

export const { fontFamily: CINZEL } = loadCinzel("normal", { weights: ["700", "900"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["500", "600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

export const C = {
  bgTop: "#F7FAFF",
  bgBottom: "#E3EDF9",
  navy: "#0B1F3A",
  muted: "#5B6B82",
  gold: "#C8A04A",
  goldSoft: "#F3E6C4",
  card: "#FFFFFF",
  line: "#D6E0EE",
  red: "#E0464C",
  green: "#21A866",
  blue: "#2F7BE5",
  purple: "#8A4FD8",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

// absolute frame where the current scene starts, so scenes can time things by script line
export const SceneStart = createContext(0);
export const useAt = () => {
  const s = useContext(SceneStart);
  return (line: number, frac = 0) => lineAt(line, frac) - s;
};

export const useSp = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (at: number, cfg: { damping?: number; stiffness?: number } = {}) =>
    spring({ frame: f - at, fps, config: { damping: cfg.damping ?? 14, stiffness: cfg.stiffness ?? 120 } });
};

export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.25 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none">
    <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} />
  </Sequence>
);

// the champion art fills the whole frame, softly blurred and sliding sideways (user 2026-10-24:
// not white, not dark). A light veil on top keeps the white cards readable; the veil is mid-tone, not white.
const Art: React.FC<{ champ: string; f: number; dir?: number }> = ({ champ, f, dir = 1 }) => (
  <Img src={staticFile(`img/${champ}_splash.jpg`)} style={{ position: "absolute", top: 0, height: 1920, width: 1920 * (1215 / 717), left: dir > 0 ? -f * 1.1 : -1300 + f * 1.1, maxWidth: "none", objectFit: "cover", filter: "blur(7px) brightness(1.12) saturate(1.12)", scale: 1.06 }} />
);

export const Bg: React.FC<{ champ?: string; champs?: string[] }> = ({ champ, champs }) => {
  const f = useCurrentFrame();
  const list = champs ?? (champ ? [champ] : []);
  const step = 45; // frames per picture in a montage
  return (
    <AbsoluteFill style={{ background: C.bgBottom, overflow: "hidden" }}>
      {list.length === 1 && <Art champ={list[0]} f={f} />}
      {list.length > 1 &&
        list.map((c, i) => {
          const a = i * step;
          const op = interpolate(f, [a - 10, a, a + step, a + step + 10], [0, 1, 1, i === list.length - 1 ? 1 : 0], clamp);
          return op > 0 ? (
            <AbsoluteFill key={c} style={{ opacity: op }}>
              <Art champ={c} f={f - a + 40} dir={i % 2 ? -1 : 1} />
            </AbsoluteFill>
          ) : null;
        })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(225,234,246,0.42), rgba(225,234,246,0.22) 45%, rgba(225,234,246,0.5))" }} />
    </AbsoluteFill>
  );
};

export const Header: React.FC<{ label?: string; color?: string; sub?: string }> = ({ label = "✦ DÜZENLENENLER", color = C.purple, sub = "YAMA NOTLARI" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 100, padding: "12px 20px", borderRadius: 20, background: "rgba(255,255,255,0.88)", boxShadow: "0 10px 26px rgba(11,31,58,0.15)", display: "flex", alignItems: "center", gap: 16, opacity: interpolate(f, [2, 14], [0, 1], clamp) }}>
      <div style={{ padding: "8px 18px", borderRadius: 10, background: C.navy, color: C.goldSoft, fontFamily: CINZEL, fontWeight: 900, fontSize: 30, letterSpacing: "0.06em" }}>26.21</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: "0.16em", color: C.navy }}>{sub}</div>
      <div style={{ marginLeft: "auto", padding: "6px 18px", borderRadius: 999, background: color, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: "0.1em" }}>{label}</div>
    </div>
  );
};

// champion art in a gold frame that turns slowly in 3D, the art inside moves the other way (depth)
export const ChampCard: React.FC<{ champ: string; name: string; title: string; at?: number; top?: number; h?: number; pos?: string; roles?: Role[] }> = ({ champ, name, title, at = 0, top = 220, h = 600, pos = "50% 10%", roles = [] }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const t = sp(at, { damping: 15, stiffness: 90 });
  const swing = Math.sin((f - at) / 38) * 6;
  const ry = (1 - t) * 40 + swing;
  const rx = 4 + Math.cos((f - at) / 45) * 2;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, height: h, perspective: 1400, opacity: t }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg) scale(${0.86 + 0.14 * t})` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 30, overflow: "hidden", border: `6px solid ${C.gold}`, boxShadow: "0 40px 80px rgba(11,31,58,0.28)", background: C.card }}>
          <Img src={staticFile(`img/${champ}_splash.jpg`)} style={{ position: "absolute", left: -60, top: -8, width: "calc(100% + 120px)", height: "calc(100% + 40px)", objectFit: "cover", objectPosition: pos, filter: "brightness(1.35) contrast(1.05) saturate(1.15)", translate: `${-swing * 6}px 0px`, scale: 1.04 + (f - at) * 0.0006 }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 230, background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.92))" }} />
        </div>
        <div style={{ position: "absolute", left: 40, bottom: -46, padding: "14px 34px 12px", borderRadius: 18, background: C.card, border: `4px solid ${C.gold}`, boxShadow: "0 16px 30px rgba(11,31,58,0.18)", transform: "translateZ(60px)" }}>
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: name.length > 12 ? 68 : 92, lineHeight: 1, color: C.navy, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>{name}</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 28, color: C.muted, marginTop: 4 }}>{title}</div>
        </div>
        {roles.length > 0 && (
          <div style={{ position: "absolute", right: 26, top: -30, display: "flex", gap: 12, transform: "translateZ(60px)" }}>
            {roles.map((r) => <RoleBadge key={r} role={r} />)}
          </div>
        )}
      </div>
    </div>
  );
};

// LoL position icons (gold, from the game client via Community Dragon): Kanal/varliklar/koridor_ikonlari
export type Role = "top" | "jungle" | "middle" | "bottom" | "utility";
const ROLE_TR: Record<Role, string> = { top: "ÜST", jungle: "ORMAN", middle: "ORTA", bottom: "ALT", utility: "DESTEK" };
export const RoleBadge: React.FC<{ role: Role; size?: number }> = ({ role, size = 56 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 16px 6px 8px", borderRadius: 999, background: C.navy, boxShadow: "0 10px 22px rgba(11,31,58,0.25)" }}>
    <Img src={staticFile(`img/roles/${role}.png`)} style={{ width: size, height: size }} />
    <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: size * 0.45, color: C.goldSoft, letterSpacing: "0.08em" }}>{ROLE_TR[role]}</span>
  </div>
);

type Dir = "up" | "down" | "fix";
const DIR: Record<Dir, { c: string; label: string }> = {
  up: { c: C.green, label: "▲ GÜÇLENDİ" },
  down: { c: C.red, label: "▼ ZAYIFLADI" },
  fix: { c: C.purple, label: "✦ DÜZENLENDİ" },
};

// one change: ability icon + key, name, what changed, old => new, coloured tag
export const ROW_H = 200;
export const ROW_H_COMPACT = 156;
// compact = smaller row so three fit above the YouTube text area
export const Row: React.FC<{ icon: string; k: string; name: string; stat: string; from?: string; to?: string; note?: string; dir: Dir; at: number; top: number; compact?: boolean }> = ({ icon, k, name, stat, from = "", to = "", note, dir, at, top, compact }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const t = sp(at);
  const d = DIR[dir];
  const z = compact ? 0.78 : 1;
  const arrow = interpolate(f, [at + 10, at + 22], [0, 1], { ...clamp, easing: easeOut });
  if (f < at - 1) return null;
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: compact ? ROW_H_COMPACT : ROW_H, borderRadius: 26 * z, background: C.card, border: `2px solid ${C.line}`, borderLeft: `14px solid ${d.c}`, boxShadow: "0 18px 40px rgba(11,31,58,0.12)", display: "flex", alignItems: "center", gap: 28 * z, padding: `0 ${30 * z}px`, opacity: t, translate: `${(1 - t) * 120}px 0px` }}>
      <Sfx name="pop" at={at} vol={0.22} />
      <div style={{ position: "relative", width: 128 * z, height: 128 * z, flexShrink: 0 }}>
        <Img src={staticFile(`img/${icon}`)} style={{ width: 128 * z, height: 128 * z, borderRadius: 18 * z, border: `4px solid ${C.gold}` }} />
        <div style={{ position: "absolute", right: -12 * z, bottom: -12 * z, width: 52 * z, height: 52 * z, borderRadius: 12 * z, background: C.navy, color: C.goldSoft, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 900, fontSize: (k.length > 1 ? 18 : 28) * z }}>{k}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36 * z, color: C.navy, whiteSpace: "nowrap" }}>{name}</div>
          <div style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: d.c, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: 20 * z, whiteSpace: "nowrap" }}>{d.label}</div>
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26 * z, color: C.muted, marginTop: 4 * z }}>{stat}</div>
        {note ? (
          <div style={{ marginTop: 8 * z, fontFamily: SANS, fontWeight: 800, fontSize: 38 * z, color: d.c, opacity: arrow }}>{note}</div>
        ) : (
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 * z, marginTop: 6 * z, fontFamily: SANS, fontWeight: 900, fontSize: 54 * z, color: C.navy }}>
            <span style={{ color: C.muted, textDecoration: arrow > 0.5 ? "line-through" : "none", textDecorationThickness: 4 }}>{from}</span>
            <span style={{ color: d.c, opacity: arrow, translate: `${(1 - arrow) * -30}px 0px` }}>⇒</span>
            <span style={{ color: d.c, opacity: arrow, translate: `${(1 - arrow) * -30}px 0px` }}>{to}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// rotated stamp label
export const Stamp: React.FC<{ text: string; at: number; color?: string; rot?: number; size?: number; style?: React.CSSProperties; sfxVol?: number }> = ({ text, at, color = C.navy, rot = -4, size = 40, style, sfxVol = 0.2 }) => {
  const sp = useSp();
  const t = sp(at, { damping: 10, stiffness: 160 });
  return (
    <div style={{ display: "inline-block", padding: "12px 26px", borderRadius: 16, border: `5px solid ${color}`, color, background: "rgba(255,255,255,0.9)", fontFamily: SANS, fontWeight: 900, fontSize: size, letterSpacing: "0.04em", rotate: `${rot}deg`, scale: 1.6 - 0.6 * t, opacity: Math.min(1, t * 1.4), ...style }}>
      <Sfx name="vurgu" at={at} vol={sfxVol} />
      {text}
    </div>
  );
};

export const Chip: React.FC<{ text: string; at: number; color?: string; size?: number }> = ({ text, at, color = C.navy, size = 34 }) => {
  const sp = useSp();
  const t = sp(at);
  return (
    <div style={{ display: "inline-flex", padding: "10px 24px", borderRadius: 999, background: color, color: "#fff", fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: "0.04em", opacity: t, scale: 0.7 + 0.3 * t }}>
      {text}
    </div>
  );
};

export const fadeUp = (f: number, at: number, dist = 40) => {
  const t = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: easeOut });
  return { opacity: t, translate: `0px ${(1 - t) * dist}px` } as React.CSSProperties;
};
