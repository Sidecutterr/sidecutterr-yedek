// Sidecutterr görsel kiti (oyun pahalılığı videosu 2026-11-20: platform/şirket logoları eklendi) (Türkiye–Worlds uzun videosundan, 2026-11-14). E-sporcu videosunda (2026-11-17) yol haritası temasıyla kullanılıyor.
import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadCourier } from "@remotion/google-fonts/CourierPrime";
import { loadFont as loadMarker } from "@remotion/google-fonts/CaveatBrush";
import { FPS, lines } from "./data";
import { LOGO_EKSIK } from "./logo_eksik";

export const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: TYPE } = loadCourier("normal", { weights: ["400", "700"], subsets: ["latin", "latin-ext"] });
export const { fontFamily: HAND } = loadMarker("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

export const C = {
  paper: "#F6EEDD",
  paper2: "#EFE3C8",
  ink: "#1B2433",
  muted: "#5E6573",
  red: "#E30A17",
  redDeep: "#A3070F",
  gold: "#E2B44B",
  goldDeep: "#B9862A",
  green: "#2E9E5B",
  blue: "#2F6FD0",
  string: "#C8102E",
  manila: "#E6C98F",
  manilaDeep: "#C9A665",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

// ---- timing: absolute frames from the narration ----
export const LS = (i: number) => Math.round(lines[Math.min(i, lines.length - 1)].start * FPS);
export const LEnd = (i: number) => Math.round(lines[Math.min(i, lines.length - 1)].end * FPS);
const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^0-9a-zçğıöşüâî]/g, "");
// Frame where the first word of line i that contains `w` starts (falls back to line start).
export const WA = (i: number, w: string, nth = 0) => {
  const l = lines[i];
  const key = norm(w);
  let n = 0;
  for (const word of l.words) {
    if (norm(word.text).includes(key)) {
      if (n === nth) return Math.round(word.start * FPS);
      n++;
    }
  }
  return Math.round(l.start * FPS);
};

// spring from a local frame `at`
export const sp = (f: number, at: number, damping = 14, stiffness = 140, mass = 0.8) =>
  spring({ frame: f - at, fps: FPS, config: { damping, stiffness, mass } });
export const fadeIn = (f: number, at: number, len = 8) => interpolate(f, [at, at + len], [0, 1], clamp);
export const pulse = (f: number, at: number, amt = 0.1) => {
  const t = f - at;
  if (t < 0 || t > 14) return 1;
  return 1 + amt * Math.sin((t / 14) * Math.PI);
};

// ---- paper sheet pinned to the board ----
export const Sheet: React.FC<{
  x: number; y: number; w: number; h: number; rot?: number; at?: number; from?: "down" | "left" | "right" | "up";
  color?: string; pin?: string | false; children?: React.ReactNode; style?: React.CSSProperties; tape?: boolean;
}> = ({ x, y, w, h, rot = -1.5, at = 0, from = "down", color = C.paper, pin = C.red, children, style, tape }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 15, 120);
  const off = { down: [0, 900], up: [0, -900], left: [-1400, 0], right: [1400, 0] }[from];
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: w, height: h,
        translate: `${off[0] * (1 - s)}px ${off[1] * (1 - s)}px`,
        rotate: `${rot + (1 - s) * (from === "left" ? -12 : 12)}deg`,
        opacity: f < at ? 0 : 1,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute", inset: 0, background: color, borderRadius: 6,
          boxShadow: "0 18px 40px rgba(40,20,5,0.45), 0 2px 0 rgba(255,255,255,0.6) inset",
          backgroundImage: "repeating-linear-gradient(0deg, rgba(120,90,40,0.035) 0 2px, transparent 2px 6px)",
        }}
      />
      {tape && (
        <div style={{ position: "absolute", left: w / 2 - 70, top: -18, width: 140, height: 36, background: "rgba(240,230,190,0.75)", rotate: "-3deg", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }} />
      )}
      {pin && <Pin x={w / 2} y={16} color={pin} at={at + 6} />}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};

export const Pin: React.FC<{ x: number; y: number; color?: string; at?: number }> = ({ x, y, color = C.red, at = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10, 220);
  return (
    <div data-qa-ignore style={{ position: "absolute", left: x - 15, top: y - 15, width: 30, height: 30, borderRadius: 15, scale: `${interpolate(s, [0, 1], [2.2, 1])}`, opacity: Math.min(1, s * 3),
      background: `radial-gradient(circle at 35% 30%, #fff8 0 18%, ${color} 40%, #0006 100%)`, boxShadow: "3px 6px 6px rgba(0,0,0,0.35)" }} />
  );
};

// ---- text ----
export const Typewriter: React.FC<{ text: string; at: number; cps?: number; style?: React.CSSProperties; caret?: boolean }> = ({ text, at, cps = 38, style, caret = true }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor(((f - at) / FPS) * cps));
  const shown = text.slice(0, n);
  const done = n >= text.length;
  return (
    <div style={{ fontFamily: TYPE, fontWeight: 700, color: C.ink, whiteSpace: "pre-wrap", ...style }}>
      {shown}
      {caret && !done && f >= at && <span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1 }}>▌</span>}
    </div>
  );
};

// Kinetic headline: words drop in one by one (word frames are local).
export const Kinetic: React.FC<{ words: { t: string; at: number; hi?: boolean; c?: string }[]; size: number; color?: string; style?: React.CSSProperties; center?: boolean }> = ({ words, size, color = C.ink, style, center }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", columnGap: size * 0.22, rowGap: 0, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color, ...style }}>
      {words.map((k, j) => {
        const s = sp(f, k.at, 12, 170);
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", opacity: Math.min(1, s * 1.8), translate: `0px ${(1 - s) * 60}px`, scale: k.hi ? `${pulse(f, k.at + 3, 0.1)}` : undefined, color: k.hi ? "#fff" : k.c ?? color, padding: k.hi ? `0 ${size * 0.16}px` : 0 }}>
            {k.hi && <span style={{ position: "absolute", inset: `${size * 0.08}px 0`, background: k.c ?? C.red, transform: "skewX(-10deg)", zIndex: -1, scale: `${interpolate(s, [0, 1], [0, 1])} 1`, transformOrigin: "left" }} />}
            {k.t}
          </span>
        );
      })}
    </div>
  );
};

export const Stamp: React.FC<{ text: string; at: number; color?: string; size?: number; rot?: number; style?: React.CSSProperties }> = ({ text, at, color = C.red, size = 64, rot = -8, style }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 9, 260);
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.6, 1])}`, opacity: Math.min(1, s * 2.5), background: "rgba(6,11,24,0.78)",
      padding: `${size * 0.08}px ${size * 0.32}px`, border: `${Math.max(4, size * 0.08)}px solid ${color}`, borderRadius: size * 0.16, color,
      fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", ...style }}>
      {text}
    </div>
  );
};

export const Hand: React.FC<{ text: string; at: number; size?: number; color?: string; style?: React.CSSProperties; rot?: number }> = ({ text, at, size = 44, color = C.red, style, rot = -3 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + Math.max(10, text.length * 1.4)], [0, 100], clamp);
  return (
    <div style={{ position: "absolute", fontFamily: HAND, fontSize: size, color, rotate: `${rot}deg`, whiteSpace: "nowrap", clipPath: `inset(-20% ${100 - p}% -20% -5%)`, ...style }}>{text}</div>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; bg?: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg = C.ink, color = "#fff", size = 30, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 8, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1, whiteSpace: "nowrap", ...style }}>{children}</div>
);

// Number that counts up/down between values.
export const Count: React.FC<{ from: number; to: number; at: number; len?: number; style?: React.CSSProperties; fmt?: (n: number) => string }> = ({ from, to, at, len = 24, style, fmt }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + len], [from, to], { ...clamp, easing: easeOut });
  const n = Math.round(v);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{fmt ? fmt(n) : n.toLocaleString("tr-TR")}</span>;
};

// ---- assets ----
export const LOGO: Record<string, string> = {
  g2: "logo/g2.png", mkoi: "logo/mkoi.webp", kc: "logo/kc.svg", misa: "logo/misa.png",
  darkpassage: "logo/darkpassage.png", fenerbahce: "logo/fenerbahce.png", supermassive: "logo/supermassive.png",
  royalyouth: "logo/royalyouth.png", galatasaray: "logo/galatasaray.png", wildcats: "logo/wildcats.png",
  madlions: "logo/madlions.png", besiktas: "logo/besiktas.png", ulf: "logo/ulf.png", boostgate: "logo/boostgate.png",
  vitality: "logo/vitality.png", navi: "logo/navi.png", tsw: "logo/tsw.png", mvk: "logo/mvk.png", bushido: "logo/bushido.png",
  blg: "logo/blg.png", geng: "logo/geng.svg", t1: "logo/t1.svg",
  s2g: "logo/s2g.png", aurora: "logo/aurora.png", ef: "logo/ef.png", fut: "logo/fut.png", bbl: "logo/bbl.png", heretics: "logo/heretics.png",
  g_valorant: "logo/g_valorant.png", g_cs2: "logo/g_cs2.png", g_lol: "logo/g_lol.png", g_pubgm: "logo/g_pubgm.png", g_mlbb: "logo/g_mlbb.png", g_fortnite: "logo/g_fortnite.png",
  twitch: "logo/twitch.png", spirit: "logo/spirit.png", furia: "logo/furia.png", schalke: "logo/schalke.png", barca: "logo/barca.png", fnatic: "logo/fnatic.png",
  riot: "logo/riot.png", reddit: "logo/reddit.png", apex: "logo/apex.png", marvelrivals: "logo/marvelrivals.png",
  playstation: "logo/playstation.png", ps5: "logo/ps5.png", xbox: "logo/xbox.png", switch2: "logo/switch2.png", steam: "logo/steam.png", gamepass: "logo/gamepass.png",
  psplus: "logo/psplus.png", nvidia: "logo/nvidia.png", geforcenow: "logo/geforcenow.png", epic: "logo/epic.png", micron: "logo/micron.png", crucial: "logo/crucial.png",
  skhynix: "logo/skhynix.png", samsung: "logo/samsung.png", ubisoft: "logo/ubisoft.png", valve: "logo/valve.png", dota2: "logo/dota2.png", nintendo: "logo/nintendo.png",
};
export const TEAM: Record<string, string> = {
  g_valorant: "Valorant", g_cs2: "Counter-Strike 2", g_lol: "League of Legends", g_pubgm: "PUBG Mobile", g_mlbb: "Mobile Legends", g_fortnite: "Fortnite",
  g2: "G2 Esports", mkoi: "Movistar KOI", kc: "Karmine Corp", misa: "MISA Esports", darkpassage: "Dark Passage", fenerbahce: "Fenerbahçe",
  supermassive: "SuperMassive", royalyouth: "Royal Youth", galatasaray: "Galatasaray", wildcats: "İstanbul Wildcats", madlions: "MAD Lions",
  besiktas: "Beşiktaş", ulf: "ULF Esports", boostgate: "BoostGate", vitality: "Team Vitality", navi: "NAVI", tsw: "Team Secret Whales",
  mvk: "MVK Esports", bushido: "Bushido Wildcats", blg: "Bilibili Gaming", geng: "Gen.G", t1: "T1", riot: "Riot Games", reddit: "Reddit", apex: "Apex Legends", marvelrivals: "Marvel Rivals",
  playstation: "PlayStation", ps5: "PlayStation 5", xbox: "Xbox", switch2: "Nintendo Switch 2", steam: "Steam", gamepass: "Xbox Game Pass", psplus: "PlayStation Plus",
  nvidia: "NVIDIA", geforcenow: "GeForce NOW", epic: "Epic Games", micron: "Micron", crucial: "Crucial", skhynix: "SK hynix", samsung: "Samsung", ubisoft: "Ubisoft", valve: "Valve", dota2: "Dota 2", nintendo: "Nintendo",
};
const SHORTN: Record<string, string> = { s2g: "S2G", aurora: "AURORA", ef: "EF", fut: "FUT", bbl: "BBL", heretics: "TH", spirit: "SPIRIT", furia: "FURIA", schalke: "S04", barca: "BARÇA", fnatic: "FNC", tsw: "TSW", mvk: "MVK", galatasaray: "GS", besiktas: "BJK", ulf: "ULF", boostgate: "BoostGate", bushido: "BUSHIDO" };
// Logos the helper could not find get a name tile instead (filled in after download).
export const MISSING = new Set<string>(LOGO_EKSIK);

export const Logo: React.FC<{ id: string; size: number; style?: React.CSSProperties; gray?: number }> = ({ id, size, style, gray = 0 }) => {
  if (MISSING.has(id) || !LOGO[id]) {
    return (
      <div data-qa-logo-yok="logo bulunamadı (Liquipedia erişimi engelli), ad karosu" style={{ width: size, height: size, borderRadius: size * 0.18, background: C.ink, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: Math.min(size * 0.34, (size * 1.5) / (SHORTN[id] ?? id).length), lineHeight: 1, whiteSpace: "nowrap", filter: `grayscale(${gray})`, ...style }}>
        {SHORTN[id] ?? id}
      </div>
    );
  }
  return (
    <div data-qa-model={TEAM[id] ?? id} style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
      <Img src={staticFile(LOGO[id])} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: `grayscale(${gray}) drop-shadow(0 4px 8px rgba(0,0,0,0.25))` }} />
    </div>
  );
};

export const Flag: React.FC<{ id: "turkey" | "vietnam" | "brazil" | "germany"; w: number; style?: React.CSSProperties; wave?: boolean }> = ({ id, w, style, wave }) => {
  const f = useCurrentFrame();
  return (
    <Img src={staticFile(`bayrak/${id}.svg`)} style={{ width: w, height: w * (2 / 3), objectFit: "cover", borderRadius: 4, boxShadow: "0 6px 14px rgba(0,0,0,0.3)", transform: wave ? `skewY(${Math.sin(f / 9) * 2}deg)` : undefined, ...style }} />
  );
};

export const Role: React.FC<{ r: "top" | "jungle" | "middle" | "bottom" | "utility"; size: number; style?: React.CSSProperties }> = ({ r, size, style }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: C.ink, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
    <Img src={staticFile(`koridor/${r}.png`)} style={{ width: size * 0.66, height: size * 0.66, objectFit: "contain" }} />
  </div>
);

export const Mascot: React.FC<{ pose: "duruyor" | "gosterme" | "gulme" | "sasirma" | "selam" | "sirt"; size: number; style?: React.CSSProperties; at?: number }> = ({ pose, size, style, at = 0 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 12, 140);
  return (
    <Img data-qa-ignore src={staticFile(`maskot/sc_${pose}.png`)} style={{ position: "absolute", width: size, height: size, objectFit: "contain", translate: `0px ${(1 - s) * 400 + Math.sin(f / 20) * 6}px`, opacity: f < at ? 0 : Math.min(1, s * 2), ...style }} />
  );
};

// ---- icons (hand-drawn SVG, ink style) ----
export type IconName = "ticket" | "coin" | "eye" | "plane" | "door" | "trophy" | "glass" | "calendar" | "passport" | "people" | "envelope" | "chart" | "chat" | "like" | "bell" | "briefcase";
export const Icon: React.FC<{ n: IconName; size: number; color?: string; style?: React.CSSProperties }> = ({ n, size, color = C.ink, style }) => {
  const st = { fill: "none", stroke: color, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const p: Record<IconName, React.ReactNode> = {
    ticket: (<><path {...st} d="M10 30h80v14a8 8 0 0 0 0 16v14H10V60a8 8 0 0 0 0-16z" /><path {...st} strokeDasharray="5 6" d="M66 32v42" /><path {...st} d="M22 46h30M22 58h22" /></>),
    coin: (<><circle {...st} cx="50" cy="52" r="34" /><path {...st} d="M62 36a18 18 0 1 0 0 32M32 47h26M32 57h26" /></>),
    eye: (<><path {...st} d="M8 52s16-26 42-26 42 26 42 26-16 26-42 26S8 52 8 52z" /><circle {...st} cx="50" cy="52" r="12" /></>),
    plane: (<path {...st} d="M10 56l80-34-22 62-16-22-16 12 2-20 52-34-58 30z" />),
    door: (<><path {...st} d="M24 90V14h52v76M14 90h72" /><circle cx="64" cy="54" r="4" fill={color} /></>),
    trophy: (<><path {...st} d="M30 16h40v22a20 20 0 0 1-40 0zM30 24H16a14 14 0 0 0 14 18M70 24h14a14 14 0 0 1-14 18M50 58v14M34 86h32M38 86v-14h24v14" /></>),
    glass: (<><circle {...st} cx="42" cy="42" r="26" /><path {...st} strokeWidth={9} d="M62 62l26 26" /></>),
    calendar: (<><rect {...st} x="12" y="20" width="76" height="68" rx="6" /><path {...st} d="M12 40h76M32 12v16M68 12v16" /></>),
    passport: (<><rect {...st} x="20" y="10" width="60" height="80" rx="6" /><circle {...st} cx="50" cy="44" r="14" /><path {...st} d="M36 44h28M50 30c-8 8-8 20 0 28M50 30c8 8 8 20 0 28M34 72h32" /></>),
    people: (<><circle {...st} cx="34" cy="34" r="12" /><circle {...st} cx="68" cy="36" r="10" /><path {...st} d="M12 80c2-18 14-26 22-26s20 8 22 26M56 78c2-14 8-20 14-20s14 6 16 20" /></>),
    envelope: (<><rect {...st} x="10" y="24" width="80" height="54" rx="5" /><path {...st} d="M10 28l40 30 40-30" /></>),
    chart: (<><path {...st} d="M12 86h78M12 86V14" /><path {...st} d="M20 30l18 34 16-10 16 22 14-6" /></>),
    chat: (<><path {...st} d="M14 20h72v46H44L26 82V66H14z" /><path {...st} d="M30 38h40M30 50h26" /></>),
    like: (<><path {...st} d="M30 44l16-30c8 0 12 6 10 14l-4 14h26c6 0 10 6 8 12l-8 26c-2 6-6 8-12 8H30zM12 44h18v44H12z" /></>),
    briefcase: (<><rect {...st} x="12" y="32" width="76" height="52" rx="6" /><path {...st} d="M36 32v-10h28v10M12 54h76M46 54v8h8v-8" /></>),
    bell: (<><path {...st} d="M26 70V46a24 24 0 0 1 48 0v24l8 8H18zM42 86a8 8 0 0 0 16 0" /></>),
  };
  return <svg width={size} height={size} viewBox="0 0 100 100" style={style}>{p[n]}</svg>;
};
