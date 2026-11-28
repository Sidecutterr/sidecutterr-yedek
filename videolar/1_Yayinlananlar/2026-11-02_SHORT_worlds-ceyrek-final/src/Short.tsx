import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Worlds 2026 quarter-final draw + Turkish times. Esports broadcast package (standard since HLE–G2 2026-10-29): kinetic headlines synced to the word timings, team colour panels,
// split-screen VS with colliding tiles, counting scores, slot-roll clocks, bracket lines, whip wipes,
// Ken Burns splash + grain + light leak, and the hooded mascot reacting with different poses.
// Rules kept: mid-tone (not dark, not white), nothing under y 1450, no channel name, logos only from public/logo,
// teams without a logo get a name tile, every team named in the narration is on screen at that moment.

const HAS_COVER = true; // cover = first 4 frames (public/kapak.png)

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#3E4F69", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  hle: "#F47B20", hleDeep: "#D45A0A", los: "#FF6A13",
  tes: "#E0582B", ig: "#5A6577", geng: "#D9A400", lyon: "#4E6A8F", dk: "#1B7FA0", blg: "#2E9BE6", t1: "#E2012D", kc: "#1E5BD8",
  green: "#1F9E55", red: "#E0322B", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// all real logos: Wikimedia Commons / Liquipedia commons, Kanal/varliklar/takim_logolari/KAYNAK.md (LYON added 2026-11-02)
const LOGO: Record<string, string | undefined> = { TES: "tes.png", IG: "ig.png", "Gen.G": "geng.svg", LYON: "lyon.png", LOS: "los.png", DK: "dk.svg", BLG: "blg.png", HLE: "hle.svg", T1: "t1.svg", KC: "kc.svg" };
const TEAMC: Record<string, [string, string]> = {
  TES: [C.tes, "#B23A16"], IG: [C.ig, "#3B4352"], "Gen.G": [C.geng, "#A57C00"], LYON: [C.lyon, "#33496A"], LOS: [C.los, "#C94E00"],
  DK: [C.dk, "#0E5A75"], BLG: [C.blg, "#1A6FB0"], HLE: [C.hle, C.hleDeep], T1: [C.t1, "#A8001F"], KC: [C.kc, "#0E3A99"],
};
const FULL: Record<string, string> = { TES: "Top Esports", IG: "Invictus Gaming", "Gen.G": "Gen.G", LYON: "LYON", LOS: "LOS", DK: "Dplus KIA", BLG: "BLG", HLE: "Hanwha Life", T1: "T1", KC: "Karmine Corp" };
const SHORTN: Record<string, string> = { TES: "TES", IG: "IG", "Gen.G": "GEN.G", LYON: "LYON", DK: "DK", BLG: "BLG", T1: "T1", KC: "KC" };
// the four quarter-finals, Turkish time (official 23:00 CET = next day 01:00 TR), all Bo5
const QF: [string, string, string][] = [["4 KASIM", "TES", "IG"], ["5 KASIM", "Gen.G", "LYON"], ["6 KASIM", "DK", "BLG"], ["7 KASIM", "T1", "KC"]];

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 11;
const sceneStart = (i: number) => lineStart(i);
const sceneEnd = (i: number) => (i + 1 < N ? lineStart(i + 1) : SHORT_FRAMES);
const absWord = (line: number, w: number) => {
  const L = lines[line];
  const word = L.words[Math.min(w, L.words.length - 1)];
  return Math.round(word.start * FPS);
};
const SceneIx = React.createContext(0);
const useWF = () => {
  const i = React.useContext(SceneIx);
  return (w: number) => absWord(i, w) - sceneStart(i);
};
const sp = (f: number, at: number, config = { damping: 13, stiffness: 170, mass: 0.7 }) => spring({ frame: f - at, fps: FPS, config });
const pulse = (f: number, at: number, amp = 0.14) => 1 + amp * interpolate(f - at, [0, 3, 12], [0, 1, 0], clamp);

// ---------- background music (Sidecutterr kuralı 2026-10-29: kendi ChatGPT/Gemini müziklerimiz, Kanal/varliklar/muzik; kanal.json recete.muzik) ----------
// quiet bed under the voice: lower while someone speaks, a little up in the gaps, fade in/out
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};

// ---------- background: Ken Burns splash + team tint + moving stripes + light leak ----------
const Bg: React.FC<{ art: string; pos?: string; tint: [string, string]; accent: string; sepia?: boolean; ghost?: string; ghostRight?: boolean }> = ({ art, pos = "50% 25%", tint, accent, sepia, ghost, ghostRight }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img
        src={staticFile(`img/${art}_splash.jpg`)}
        style={{
          position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: pos,
          scale: interpolate(f, [0, 160], [1.08, 1.2], clamp),
          translate: `${interpolate(f, [0, 160], [30, -50], clamp)}px 0px`,
          filter: `blur(7px) brightness(1.06) saturate(${sepia ? 0.55 : 1.15})${sepia ? " sepia(0.35)" : ""}`,
        }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(176deg, ${tint[0]} 0%, ${tint[0]} 34%, ${tint[1]} 72%, ${tint[1]} 100%)` }} />
      {/* diagonal accent slab + stripes drifting faster than the splash: parallax depth */}
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${accent}00, ${accent}33 40%, ${accent}55)`, translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,214,150,0.55), rgba(255,214,150,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && (
        <div data-qa-ignore style={{ position: "absolute", top: 1085, height: 360, ...(ghostRight ? { right: 30 } : { left: 30 }), display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 300, lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.16)", WebkitTextStroke: `4px ${accent}AA`, rotate: "-6deg", translate: `${interpolate(f, [0, 160], [ghostRight ? 40 : -40, 0], clamp)}px 0px`, opacity: interpolate(f, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${accent}44, ${accent}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; size?: number; color?: string; center?: boolean; light?: boolean }> = ({ toks, top, size = 108, color = C.navy, center, light }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.2, rowGap: 4, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: 0.5 }}>
      {toks.map((k, j) => {
        if (k.br) return <div key={j} style={{ flexBasis: "100%", height: 0 }} />;
        const at = k.at ?? (k.w !== undefined ? wf(k.w) : 0);
        const s = sp(f, at - 2, { damping: 12, stiffness: 190, mass: 0.6 });
        const bar = interpolate(f - at, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", fontSize: k.size ?? size, color: k.hi ? "#fff" : k.c ?? color, padding: k.hi ? "0 16px" : 0, opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * 50}px`, scale: k.hi || k.c ? pulse(f, at + 2, 0.12) : undefined, textShadow: light ? "0 4px 18px rgba(60,20,0,0.45)" : k.hi ? undefined : "0 3px 0 rgba(255,255,255,0.55)" }}>
            {k.hi && <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "8%", bottom: "4%", background: k.hi, borderRadius: 10, transform: `skewX(-10deg) scaleX(${bar})`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(11,31,58,0.25)" }} />}
            <span style={{ position: "relative" }}>{k.t}</span>
          </span>
        );
      })}
    </div>
  );
};

const Tile: React.FC<{ t: string; size: number; shine?: number; w?: number }> = ({ t, size, shine, w }) => {
  const W = w ?? size; // wide tile for wide wordmark logos (HLE)
  const f = useCurrentFrame();
  const logo = LOGO[t];
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  return (
    <div style={{ position: "relative", width: W, height: size, flexShrink: 0, borderRadius: size * 0.22, overflow: "hidden", background: logo ? "#fff" : `linear-gradient(145deg, ${TEAMC[t][0]}, ${TEAMC[t][1]})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.25)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)` }}>
      {logo ? (
        <Img src={staticFile(`logo/${logo}`)} style={{ width: w ? W * 0.9 : size * (t === "HLE" ? 0.96 : 0.72), height: size * (w ? 0.9 : t === "HLE" ? 0.96 : 0.72), objectFit: "contain" }} />
      ) : (
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size * (t.length > 2 ? 0.36 : 0.46), color: "#fff", textShadow: "0 3px 10px rgba(0,0,0,0.25)" }}>{t}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.26}px ${size * 0.7}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, boxShadow: "0 8px 20px rgba(11,31,58,0.18)", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -7, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.3, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.94)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px ${color}66`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.45, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color: string; r?: number }> = ({ at, x, y, color, r = 420 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${14 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

// slot-machine roll for clock digits (each digit spins in, staggered)
const Clock: React.FC<{ text: string; at: number; size: number; color: string }> = ({ text, at, size, color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1 }}>
      {text.split("").map((ch, k) => {
        if (ch === ":") return <span key={k} style={{ width: size * 0.24, textAlign: "center", opacity: f < at ? 0 : 1 }}>:</span>;
        const d = Number(ch);
        const p = interpolate(f - at - k * 2, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const span = [3, 4, 1, 6, 10][k] ?? 10; // valid digits per position, so the roll never shows a time like 37:77
        const shown = p >= 1 ? d : (d + 7 - Math.floor(p * 7) + 10 * span) % span;
        return (
          <span key={k} style={{ display: "inline-block", width: size * 0.5, textAlign: "center", opacity: f < at ? 0 : 1, translate: `0px ${p < 1 ? (((p * 7) % 1) - 0.5) * -size * 0.3 : 0}px`, filter: p < 1 ? "blur(1.5px)" : undefined }}>{shown}</span>
        );
      })}
    </div>
  );
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.88)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.24)" };

const useShake = (hits: number[], amp = 16) => {
  const f = useCurrentFrame();
  let x = 0, y = 0;
  for (const h of hits) {
    const t = f - h;
    if (t < 0 || t > 14) continue;
    const e = amp * Math.exp(-t / 3.5);
    x += e * Math.sin(t * 2.4);
    y += e * 0.6 * Math.cos(t * 3.1);
  }
  return `${x}px ${y}px`;
};

// ---------- extra blocks for this video ----------
// eliminated team (rule G36): red cross drawn OVER the logo, logo stays recognisable; any "ELENDİ" text sits outside the tile
const XTile: React.FC<{ t: string; size: number; at: number; shine?: number; w?: number }> = ({ t, size, at, shine, w }) => {
  const f = useCurrentFrame();
  const d = interpolate(f - at, [0, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const W = w ?? size;
  const x0 = size * 0.18, y0 = size * 0.18, x1 = W - size * 0.18, y1 = size * 0.82;
  const L = Math.hypot(x1 - x0, y1 - y0) + 2;
  return (
    <div style={{ position: "relative", width: W, height: size, flexShrink: 0 }}>
      <Tile t={t} size={size} shine={shine} w={w} />
      {f >= at && (
        <svg data-qa-ignore width={W} height={size} style={{ position: "absolute", left: 0, top: 0 }}>
          {[["#fff", 0.09, 0.8], [C.red, 0.055, 0.92]].map(([col, sw, op], k) => (
            <g key={k} stroke={col as string} strokeWidth={size * (sw as number)} strokeLinecap="round" opacity={op as number} fill="none">
              <path d={`M${x0} ${y0}L${x1} ${y1}`} strokeDasharray={L} strokeDashoffset={L * (1 - d)} />
              <path d={`M${x1} ${y0}L${x0} ${y1}`} strokeDasharray={L} strokeDashoffset={L * (1 - Math.max(0, d * 1.3 - 0.3))} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

const condTxt = (size: number, color: string, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, ...extra });

// date + Turkish time + Bo5 row for a match scene
const DateRow: React.FC<{ date: string; clockAt: number; color: string; top?: number }> = ({ date, clockAt, color, top = 300 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, height: 110, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Pill bg={C.navy} color={C.goldSoft} size={44} style={{ opacity: sp(f, 1), translate: `${(1 - sp(f, 1)) * -80}px 0px` }}>{date}</Pill>
      <div style={{ ...glass, borderRadius: 24, padding: "4px 26px", display: "flex", alignItems: "center", gap: 16, opacity: interpolate(f - clockAt, [-2, 2], [0, 1], clamp) }}>
        <div style={{ ...condTxt(34, C.muted), fontWeight: 800, textAlign: "right" }}>TR<br />SAATİ</div>
        <Clock text="01:00" at={clockAt} size={88} color={color} />
      </div>
      <Pill bg={C.gold} color={C.navy} size={40} style={{ opacity: sp(f, 6), scale: `${sp(f, 6)}` }}>BO5</Pill>
    </div>
  );
};

// split panel with two teams sliding in (from the HLE–G2 first-series scene)
const Versus: React.FC<{ a: string; b: string; aAt: number; bAt: number; top: number; h?: number; aPill?: [string, number]; bPill?: [string, number] }> = ({ a, b, aAt, bAt, top, h = 380, aPill, bPill }) => {
  const f = useCurrentFrame();
  const sa = sp(f, aAt - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const sb = sp(f, bAt - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const vs = sp(f, bAt + 3, { damping: 9, stiffness: 220, mass: 0.6 });
  const side = (t: string, s: number, at: number, left: boolean, pill?: [string, number]) => (
    <div style={{ position: "absolute", inset: 0, clipPath: left ? "polygon(0 0, 55% 0, 45% 100%, 0 100%)" : "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)", background: `linear-gradient(150deg, ${TEAMC[t][0]}, ${TEAMC[t][1]})`, translate: `${(1 - s) * (left ? -1000 : 1000)}px 0px`, opacity: f < at - 4 ? 0 : 1 }}>
      <div style={{ position: "absolute", left: left ? 0 : 490, width: 470, top: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Tile t={t} size={170} shine={at + 6} />
        <div style={condTxt(56, "#fff", { textShadow: "0 3px 10px rgba(0,0,0,0.25)" })}>{FULL[t]}</div>
        {pill && <Pill bg="#fff" color={TEAMC[t][1]} size={32} style={{ opacity: interpolate(f - pill[1], [0, 5], [0, 1], clamp), scale: `${pulse(f, pill[1], 0.15)}` }}>{pill[0]}</Pill>}
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 60, top, width: 960, height: h, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 56px rgba(11,31,58,0.28)", background: "rgba(255,255,255,0.5)", opacity: f < aAt - 4 ? 0 : 1 }}>
      {side(a, sa, aAt, true, aPill)}
      {side(b, sb, bAt, false, bPill)}
      <div style={{ position: "absolute", left: 480 - 74, top: h / 2 - 74 - 30, width: 148, height: 148, borderRadius: 74, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(72, "#fff"), scale: `${interpolate(vs, [0, 1], [2.4, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>VS</div>
    </div>
  );
};

// the four quarter-finals in one card (question + end scene: screenshot-able)
const Schedule: React.FC<{ top: number; at: number; title: string }> = ({ top, at, title }) => {
  const f = useCurrentFrame();
  const card = sp(f, at);
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, ...glass, padding: "20px 34px 10px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
        <Pill bg={C.navy} color={C.goldSoft} size={30}>{title}</Pill>
      </div>
      {QF.map(([date, a, b], k) => {
        const s = sp(f, at + 4 + k * 4);
        return (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, height: 104, borderTop: k ? "3px solid rgba(11,31,58,0.1)" : undefined, opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * 120}px 0px` }}>
            <div style={{ width: 196, display: "flex", flexDirection: "column", gap: 2 }}>
              <div style={condTxt(40, C.muted, { fontWeight: 800 })}>{date}</div>
              <div style={condTxt(50, TEAMC[a][1])}>01:00</div>
            </div>
            <Tile t={a} size={80} />
            <div style={condTxt(48, C.navy, { width: 130 })}>{SHORTN[a]}</div>
            <div style={condTxt(48, C.gold, { width: 30, textAlign: "center" })}>–</div>
            <Tile t={b} size={80} />
            <div style={condTxt(48, C.navy, { width: 130 })}>{SHORTN[b]}</div>
            <div style={{ marginLeft: "auto", padding: "4px 14px", borderRadius: 12, background: C.goldSoft, border: `3px solid ${C.gold}`, ...condTxt(32, C.goldDeep, { fontWeight: 800 }) }}>BO5</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: the quarter-final draw is out, first match on the night of 4 November
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(4);
  const shake = useShake([hit], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Azir" pos="50% 20%" tint={["rgba(255,246,234,0.8)", "rgba(255,200,130,0.4)"]} accent={C.gold} />
      <KHead top={300} size={108} toks={[{ t: "ÇEYREK FİNAL", at: -12, hi: C.goldDeep }, { br: true }, { t: "EŞLEŞMELERİ", at: -10 }, { t: "BELLİ", w: 4, c: C.red }]} />
      {QF.map(([, a, b], k) => {
        const at = 2 + k * 4;
        const s = sp(f, at, { damping: 11, stiffness: 190, mass: 0.6 });
        return (
          <div key={k} style={{ position: "absolute", left: k % 2 ? 570 : 60, top: 580 + Math.floor(k / 2) * 200, width: 450, height: 170, ...glass, borderRadius: 28, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, opacity: Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.6, 1]) * pulse(f, hit, 0.05)}` }}>
            <Tile t={a} size={124} shine={at + 4} />
            <div style={condTxt(52, C.goldDeep)}>VS</div>
            <Tile t={b} size={124} shine={at + 6} />
          </div>
        );
      })}
      <Stamp text="İLK MAÇ · 4 KASIM GECESİ" color={C.red} at={wf(7)} size={60} rot={-4} solid style={{ left: 66, top: 1030 }} />
      <Flash at={hit} max={0.3} />
    </AbsoluteFill>
  );
};

// 1 · every series is best of five, one series a night, 01:00 Turkish time
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const clockAt = wf(9) + 4; // must settle on 01:00 well before the wipe
  const card = sp(f, wf(9) - 3);
  return (
    <AbsoluteFill>
      <Bg art="Ezreal" ghost="BO5" ghostRight tint={["rgba(242,240,255,0.8)", "rgba(190,180,240,0.4)"]} accent={C.violet} />
      <KHead top={300} size={124} toks={[{ t: "HEPSİ", w: 0 }, { t: "5 MAÇ", w: 2, hi: C.violet }]} />
      {[1, 2, 3, 4, 5].map((n, j) => {
        const at = wf(2) + 2 + j * 3;
        const s = sp(f, at);
        return (
          <div key={n} style={{ position: "absolute", top: 470, left: 80 + j * 187, width: 172, height: 150, borderRadius: 24, ...(j < 3 ? glass : { background: "rgba(255,255,255,0.55)", border: `5px dashed ${C.violet}` }), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f < at ? 0 : Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.6, 1])}` }}>
            <div style={condTxt(72, C.navy)}>{n}.</div>
            <div style={condTxt(j < 3 ? 36 : 30, j < 3 ? C.muted : C.violet, { fontWeight: 800 })}>{j < 3 ? "MAÇ" : "GEREKİRSE"}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 660, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(5), [-2, 4], [0, 1], clamp), scale: `${pulse(f, wf(5), 0.15)}` }}>
        <Pill bg={C.gold} color={C.navy} size={46}>HER GECE 1 SERİ</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 780, height: 230, ...glass, borderLeft: `14px solid ${C.red}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", opacity: Math.min(1, card * 1.5), translate: `${(1 - card) * 200}px 0px` }}>
        <div style={condTxt(64, C.navy, { lineHeight: 1.05 })}>
          <div>TÜRKİYE</div>
          <div style={{ color: C.red }}>SAATİYLE</div>
        </div>
        <div style={{ scale: `${pulse(f, clockAt + 14, 0.1)}` }}><Clock text="01:00" at={clockAt} size={170} color={C.navy} /></div>
      </div>
      <Ring at={clockAt + 14} x={780} y={895} color={C.red} r={360} />
    </AbsoluteFill>
  );
};

// 2 · first night, China derby: TES – IG, both LPL, one goes home
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const band = interpolate(f - wf(13), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([wf(7) + 3], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Jinx" tint={["rgba(255,244,236,0.8)", "rgba(245,180,150,0.4)"]} accent={C.tes} />
      <DateRow date="4 KASIM" clockAt={6} color={C.tes} />
      <KHead top={430} size={104} toks={[{ t: "İLK GECE", w: 0 }, { t: "ÇİN DERBİSİ", w: 2, hi: C.red }]} />
      <Versus a="TES" b="IG" aAt={wf(4)} bAt={wf(7)} top={580} h={360} aPill={["LPL · İSVİÇRE 3-1", wf(11)]} bPill={["LPL · İSVİÇRE 3-1", wf(11)]} />
      <Ring at={wf(7) + 3} x={540} y={730} color={C.gold} />
      <div style={{ position: "absolute", left: -40, width: 1160, top: 985, height: 130, rotate: "-3deg", background: `linear-gradient(90deg, ${C.red}, #F0563E)`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: "0 20px 40px rgba(224,50,43,0.35)", display: "flex", alignItems: "center", paddingLeft: 110 }}>
        <div style={condTxt(78, "#fff", { letterSpacing: 2 })}>BİRİ MUTLAKA GİDİYOR</div>
      </div>
      <Flash at={wf(13)} max={0.22} />
    </AbsoluteFill>
  );
};

// big collision layout (G2–HLE "big match" scene) for Gen.G – LYON and T1 – KC
const Clash: React.FC<{ a: string; b: string; head: Tok[]; date: string; aSub?: [string, number]; bSub?: [string, number]; art: string; headTop?: number }> = ({ a, b, head, date, aSub, bSub, art, headTop = 296 }) => {
  const f = useCurrentFrame();
  const hitAt = 15;
  const slide = sp(f, 2, { damping: 9, stiffness: 90, mass: 0.9 });
  const seam = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vs = sp(f, hitAt, { damping: 8, stiffness: 230, mass: 0.6 });
  const sweep = interpolate(f, [hitAt, hitAt + 24], [-600, 1700], clamp);
  const [a0, a1] = TEAMC[a];
  const [b0, b1] = TEAMC[b];
  return (
    <>
      <Bg art={art} tint={["rgba(250,244,240,0.6)", "rgba(220,210,200,0.4)"]} accent={a0} />
      <AbsoluteFill style={{ clipPath: `polygon(0 0, ${58 * seam}% 0, ${42 * seam}% 100%, 0 100%)`, background: `linear-gradient(160deg, ${a0}E6, ${a1}DB)` }} />
      <AbsoluteFill style={{ clipPath: `polygon(${100 - 42 * seam}% 0, 100% 0, 100% 100%, ${100 - 58 * seam}% 100%)`, background: `linear-gradient(200deg, ${b0}E6, ${b1}DB)` }} />
      <div data-qa-ignore style={{ position: "absolute", left: sweep, top: -200, width: 160, height: 2400, rotate: "18deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.5), rgba(255,255,255,0))" }} />
      <KHead top={headTop} size={96} center light color="#fff" toks={head} />
      <div style={{ position: "absolute", left: 230, width: 620, top: 512, ...glass, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, padding: "6px 0", opacity: interpolate(f, [4, 8], [0, 1], clamp) }}>
        <div style={condTxt(46, C.muted, { fontWeight: 800 })}>{date}</div>
        <Clock text="01:00" at={6} size={96} color={C.navy} />
        <div style={condTxt(34, C.muted, { fontWeight: 800 })}>TR</div>
      </div>
      <div style={{ position: "absolute", top: 668, left: interpolate(slide, [0, 1], [-420, 110]) }}>
        <Tile t={a} size={270} shine={hitAt + 2} />
      </div>
      <div style={{ position: "absolute", top: 668, left: interpolate(slide, [0, 1], [1230, 700]) }}>
        <Tile t={b} size={270} shine={hitAt + 6} />
      </div>
      <Ring at={hitAt} x={540} y={803} color="#fff" r={560} />
      <div style={{ position: "absolute", left: 540 - 95, top: 803 - 95, width: 190, height: 190, borderRadius: 95, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "7px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(96, "#fff"), scale: `${interpolate(vs, [0, 1], [2.6, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 12px 34px rgba(0,0,0,0.35)" }}>VS</div>
      {([[a, aSub, 110], [b, bSub, 700]] as [string, [string, number] | undefined, number][]).map(([t, sub, x], k) => (
        <div key={k} style={{ position: "absolute", top: 962, left: x - 60, width: 390, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: interpolate(f, [hitAt, hitAt + 8], [0, 1], clamp) }}>
          <div style={condTxt(60, "#fff", { textShadow: "0 4px 16px rgba(20,10,0,0.45)", whiteSpace: "nowrap" })}>{FULL[t]}</div>
          {sub && <Pill bg="#fff" color={TEAMC[t][1]} size={32} style={{ opacity: interpolate(f - sub[1], [0, 5], [0, 1], clamp), scale: `${pulse(f, sub[1], 0.15)}` }}>{sub[0]}</Pill>}
        </div>
      ))}
      <Flash at={hitAt} max={0.45} />
    </>
  );
};

// 3 · 5 November: Gen.G – LYON; Gen.G went through the Swiss stage without losing a series
const S3: React.FC = () => {
  const wf = useWF();
  const shake = useShake([15], 16);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Clash art="Leona" headTop={375} a="Gen.G" b="LYON" date="5 KASIM" head={[{ t: "GEN.G", w: 3, c: C.goldSoft }, { t: "–", w: 4 }, { t: "LYON", w: 5 }]} aSub={["İSVİÇRE 3-0", wf(9)]} bSub={["İSVİÇRE 3-2", wf(9)]} />
      <Stamp text="SERİ KAYBI YOK" color={C.green} at={wf(10)} size={50} rot={-5} solid style={{ left: 60, top: 1120 }} />
    </AbsoluteFill>
  );
};

// 4 · LYON came from a game down against LOS (2-1) to take the ticket
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const board = sp(f, 3, { damping: 14, stiffness: 130, mass: 0.8 });
  const g1 = wf(6), g2 = wf(8), g3 = wf(9) + 4, out = wf(10);
  const lyon = (f >= g2 ? 1 : 0) + (f >= g3 ? 1 : 0);
  const los = f >= g1 ? 1 : 0;
  const shake = useShake([g3], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Sylas" pos="50% 30%" ghost="2-1" tint={["rgba(240,244,252,0.8)", "rgba(160,180,220,0.4)"]} accent={C.lyon} />
      <KHead top={300} size={108} toks={[{ t: "LYON", w: 0, hi: C.lyon }, { t: "GERİDEN", w: 8 }, { t: "GELDİ", w: 9, c: C.green }]} />
      <div style={{ position: "absolute", left: 80, width: 920, top: 470, height: 420, ...glass, opacity: Math.min(1, board * 1.5), scale: `${interpolate(board, [0, 1], [0.9, 1])}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 20, display: "flex", justifyContent: "center" }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>İSVİÇRE AŞAMASI · SON MAÇ</Pill>
        </div>
        <div style={{ position: "absolute", left: 40, top: 100, width: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Tile t="LYON" size={180} shine={wf(0) + 4} />
          <div style={condTxt(44, C.lyon)}>LYON</div>
        </div>
        <div style={{ position: "absolute", right: 40, top: 100, width: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <XTile t="LOS" size={180} at={out} shine={wf(4)} />
          <div style={condTxt(44, C.los)}>LOS</div>
          <Pill bg={C.red} size={26} style={{ opacity: interpolate(f - out, [0, 5], [0, 1], clamp), scale: `${pulse(f, out, 0.15)}` }}>ELENDİ</Pill>
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 110, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...condTxt(160, C.navy) }}>
          <span style={{ color: C.lyon, display: "inline-block", scale: `${pulse(f, g3, 0.22)}` }}>{lyon}</span>
          <span style={{ color: C.gold }}>-</span>
          <span style={{ color: C.los, display: "inline-block", scale: `${pulse(f, g1, 0.22)}` }}>{los}</span>
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 300, display: "flex", justifyContent: "center", gap: 18 }}>
          {([[g1, C.los], [g2, C.lyon], [g3, C.lyon]] as [number, string][]).map(([at, col], j) => {
            const s = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
            return <div key={j} style={{ width: 56, height: 56, borderRadius: 14, background: f >= at ? col : "rgba(11,31,58,0.12)", scale: `${f >= at ? s : 1}`, display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(30, "#fff") }}>{j + 1}</div>;
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 930, opacity: interpolate(f - out, [-2, 4], [0, 1], clamp), translate: `${interpolate(f - out, [-2, 8], [-80, 0], clamp)}px 0px` }}>
        <Pill bg={C.green} size={50}>BİLETİ ALDI</Pill>
      </div>
      <Ring at={g3} x={540} y={660} color={C.lyon} r={180} />
    </AbsoluteFill>
  );
};

// 5 · 6 November: Dplus KIA – BLG; DK unbeaten in series, BLG knocked out MSI champion HLE
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const row = sp(f, wf(14) - 3);
  const out = wf(17); // cross lands on "şampiyonu HLE'yi", stays visible until the wipe
  const shake = useShake([wf(6) + 3], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Kaisa" tint={["rgba(236,246,252,0.8)", "rgba(150,200,235,0.4)"]} accent={C.blg} />
      <DateRow date="6 KASIM" clockAt={wf(1)} color={C.dk} />
      <Versus a="DK" b="BLG" aAt={wf(3)} bAt={wf(6)} top={440} h={360} aPill={["İSVİÇRE 3-0", wf(10)]} bPill={["İSVİÇRE 3-2", wf(10)]} />
      <Ring at={wf(6) + 3} x={540} y={590} color={C.gold} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 830, height: 200, ...glass, display: "flex", alignItems: "center", gap: 22, paddingLeft: 30, opacity: f < wf(14) - 3 ? 0 : Math.min(1, row * 1.5), translate: `${(1 - row) * 200}px 0px` }}>
        <Tile t="BLG" size={140} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={condTxt(44, C.navy)}>ELEDİ</div>
          <svg width={80} height={30} viewBox="0 0 80 30"><path d="M4 15H66M54 4l14 11-14 11" stroke={C.navy} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <XTile t="HLE" size={140} w={240} at={out} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginLeft: 6 }}>
          <Pill bg={C.gold} color={C.navy} size={30} style={{ opacity: interpolate(f - wf(16), [-2, 3], [0, 1], clamp) }}>MSI ŞAMPİYONU</Pill>
          <div style={condTxt(52, C.red, { opacity: interpolate(f - out, [0, 5], [0, 1], clamp) })}>HLE ELENDİ</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 6 · 7 November: the most talked-about match, T1 – Karmine Corp
const S6: React.FC = () => {
  const shake = useShake([15], 18);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Clash art="Yone" a="T1" b="KC" date="7 KASIM" head={[{ t: "EN ÇOK", w: 5 }, { t: "KONUŞULACAK", w: 7, c: C.goldSoft }, { br: true }, { t: "MAÇ", w: 8 }]} aSub={["İSVİÇRE 3-1", 26]} bSub={["İSVİÇRE 3-2", 26]} />
    </AbsoluteFill>
  );
};

// 7 · flashback: EWC 2026 Paris semi-final in July, KC beat T1 2-1; also KC's first Worlds
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const board = sp(f, 3, { damping: 14, stiffness: 130, mass: 0.8 });
  const kc = Math.round(interpolate(f - wf(10), [0, 10], [0, 2], clamp));
  const t1 = Math.round(interpolate(f - wf(10), [0, 10], [0, 1], clamp));
  const first = sp(f, wf(15) - 3, { damping: 11, stiffness: 180, mass: 0.6 });
  const shake = useShake([wf(10) + 10], 10);
  const corner = (k: number): React.CSSProperties => ({ position: "absolute", width: 70, height: 70, borderColor: C.goldDeep, borderStyle: "solid", borderWidth: 0, ...(k < 2 ? { top: 520 } : { top: 880 }), ...(k % 2 ? { right: 40, borderRightWidth: 8 } : { left: 40, borderLeftWidth: 8 }), ...(k < 2 ? { borderTopWidth: 8 } : { borderBottomWidth: 8 }) });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Xayah" pos="50% 30%" sepia ghost="EWC" tint={["rgba(255,248,232,0.8)", "rgba(232,200,140,0.4)"]} accent={C.gold} />
      <KHead top={300} size={110} toks={[{ t: "TEMMUZ", w: 0, hi: C.goldDeep }, { t: "PARİS", w: 1 }]} />
      {[0, 1, 2, 3].map((k) => <div key={k} data-qa-ignore style={{ ...corner(k), opacity: board }} />)}
      <div style={{ position: "absolute", left: 80, width: 920, top: 560, height: 330, ...glass, opacity: Math.min(1, board * 1.5), scale: `${interpolate(board, [0, 1], [0.9, 1])}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(2), [-2, 3], [0, 1], clamp) }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>ESPORTS WORLD CUP · YARI FİNAL</Pill>
        </div>
        <div style={{ position: "absolute", left: 40, top: 100, width: 210, display: "flex", justifyContent: "center" }}>
          <Tile t="KC" size={180} shine={wf(7)} />
        </div>
        <div style={{ position: "absolute", right: 40, top: 100, width: 210, display: "flex", justifyContent: "center" }}>
          <Tile t="T1" size={180} shine={wf(9)} />
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 105, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...condTxt(170, C.navy) }}>
          <span style={{ color: C.kc, display: "inline-block", scale: `${pulse(f, wf(10) + 10, 0.22)}` }}>{kc}</span>
          <span style={{ color: C.gold }}>-</span>
          <span style={{ color: C.t1 }}>{t1}</span>
        </div>
      </div>
      <Stamp text="KC KAZANDI" color={C.green} at={wf(12)} size={54} rot={-6} style={{ left: 190, top: 948 }} />
      <Ring at={wf(10) + 10} x={540} y={760} color={C.kc} r={480} />
      <div style={{ position: "absolute", left: 60, top: 1060, height: 130, ...glass, borderLeft: `14px solid ${C.kc}`, display: "flex", alignItems: "center", gap: 20, paddingLeft: 22, paddingRight: 34, opacity: f < wf(15) - 3 ? 0 : Math.min(1, first * 1.6), scale: `${interpolate(first, [0, 1], [0.7, 1])}` }}>
        <Tile t="KC" size={90} />
        <div style={condTxt(64, C.navy, { whiteSpace: "nowrap" })}>
          İLK <span style={{ color: C.kc }}>WORLDS'Ü</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 8 · Gen.G and DK are in separate halves: they can only meet in the final
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const lineL = interpolate(f - wf(8), [0, 10], [0, 1], clamp);
  const lineR = interpolate(f - wf(8) - 3, [0, 10], [0, 1], clamp);
  const fin = sp(f, wf(9), { damping: 9, stiffness: 210, mass: 0.6 });
  const shake = useShake([wf(9)], 14);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ahri" ghost="FİNAL" ghostRight tint={["rgba(255,248,236,0.8)", "rgba(240,200,140,0.4)"]} accent={C.gold} />
      <KHead top={300} size={118} toks={[{ t: "AYRI", w: 4, hi: C.violet }, { t: "YARILAR", w: 5 }]} />
      {([["Gen.G", 60, wf(0)], ["DK", 580, wf(2)]] as [string, number, number][]).map(([t, x, at], k) => {
        const s = sp(f, at - 2);
        return (
          <div key={t} style={{ position: "absolute", left: x, top: 460, width: 440, height: 300, ...glass, borderTop: `10px solid ${TEAMC[t][0]}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, opacity: f < at - 2 ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * (k ? 300 : -300)}px 0px` }}>
            <Pill bg={C.navy} color={C.goldSoft} size={28}>{k ? "DİĞER YARI" : "BİR YARI"}</Pill>
            <Tile t={t} size={150} shine={at + 4} />
            <div style={condTxt(46, C.navy)}>{FULL[t]}</div>
          </div>
        );
      })}
      <div data-qa-ignore style={{ position: "absolute", left: 520, top: 470, width: 40, height: 280, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(4), [0, 6], [0, 1], clamp) }}>
        <div style={{ width: 8, height: 280, borderRadius: 4, background: `repeating-linear-gradient(180deg, ${C.violet} 0 18px, transparent 18px 30px)` }} />
      </div>
      <svg data-qa-ignore width={1080} height={200} style={{ position: "absolute", left: 0, top: 760 }}>
        <path d="M280 4 C280 90, 540 60, 540 150" stroke={C.gold} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={360} strokeDashoffset={360 * (1 - lineL)} />
        <path d="M800 4 C800 90, 540 60, 540 150" stroke={C.gold} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={360} strokeDashoffset={360 * (1 - lineR)} />
      </svg>
      <div style={{ position: "absolute", left: 540 - 200, width: 400, top: 915, height: 140, borderRadius: 30, background: `linear-gradient(140deg, ${C.gold}, ${C.goldDeep})`, border: "5px solid #fff", boxShadow: "0 18px 40px rgba(185,133,42,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f < wf(9) ? 0 : Math.min(1, fin * 2), scale: `${interpolate(fin, [0, 1], [1.8, 1])}` }}>
        <div style={condTxt(34, C.navy, { fontWeight: 800 })}>ANCAK</div>
        <div style={condTxt(80, "#fff", { textShadow: "0 4px 12px rgba(120,70,0,0.4)" })}>FİNALDE</div>
      </div>
      <Ring at={wf(9)} x={540} y={985} color={C.gold} r={420} />
    </AbsoluteFill>
  );
};

// 9 · question: which of these four will be the upset? (all four matches on screen)
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btn = sp(f, wf(7) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  return (
    <AbsoluteFill>
      <Bg art="Gnar" ghost="?" tint={["rgba(246,240,255,0.8)", "rgba(220,180,235,0.4)"]} accent={C.violet} />
      <KHead top={300} size={112} toks={[{ t: "HANGİSİ", w: 4, at: 0, hi: C.navy }, { t: "SÜRPRİZ?", w: 5, c: C.red }]} />
      <Schedule top={440} at={2} title="ÇEYREK FİNAL · BO5 · TÜRKİYE SAATİ" />
      <div style={{ position: "absolute", left: 60, width: 540, top: 1000, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(7) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.04 * Math.sin((f - wf(7)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={condTxt(56, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

// 10 · follow + the four matches again
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Aatrox" tint={["rgba(255,248,236,0.8)", "rgba(240,190,140,0.4)"]} accent={C.red} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 300, height: 160, borderRadius: 80, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 124, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={condTxt(114, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <Schedule top={490} at={0} title="ÇEYREK FİNAL · BO5 · TÜRKİYE SAATİ" />
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const ACCENT = [C.gold, C.violet, C.tes, C.geng, C.lyon, C.blg, C.t1, C.gold, C.violet, C.violet, C.red];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string, number?][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 730, y: 1140, size: 300, react: [[9, "sc_gosterme"]] },
  { pose: "sc_gosterme", x: 700, y: 1110, size: 330, flip: true },
  { pose: "sc_duruyor", x: 720, y: 1130, size: 310, react: [[13, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 720, y: 1130, size: 310, flip: true },
  { pose: "sc_duruyor", x: 700, y: 1110, size: 330, react: [[8, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 700, y: 1100, size: 340, react: [[18, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 380, y: 1130, size: 310 },
  { pose: "sc_duruyor", x: 710, y: 1110, size: 330, flip: true, react: [[12, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 20, y: 1110, size: 320, react: [[9, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 690, y: 1110, size: 330, flip: true },
  { pose: "sc_selam", x: 310, y: 1020, size: 420 },
];

const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const m = MASCOT[i];
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100, dx = 0;
  for (const [w, p, d] of m.react ?? []) {
    const at = absWord(i, w) - sceneStart(i);
    if (local >= at) { pose = p; since = at; dx = d ?? 0; }
  }
  const enter = spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const walk = since >= 0 && dx ? interpolate(local - since, [0, 20], [0, dx], clamp) : 0;
  const bob = Math.sin(f / 9) * 5;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x + walk, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        rotate: i === N - 1 ? `${Math.sin(f / 5) * 2.5}deg` : undefined,
        filter: `drop-shadow(0 18px 22px rgba(11,31,58,0.32)) drop-shadow(0 0 16px ${ACCENT[i]}77)`,
      }}
    />
  );
};

// ---------- whip wipes between scenes (big colour band, gold lead, white trail) ----------
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: N - 1 }, (_, k) => {
        const B = sceneStart(k + 1);
        if (f < B - 8 || f > B + 8) return null;
        const x = interpolate(f, [B - 8, B + 8], [-2895, 1365], clamp);
        const col = ACCENT[k + 1];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", scale: k % 2 ? "-1 1" : undefined }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 2600, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}, ${col} 70%, ${C.gold})` }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 2600, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: C.gold, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- persistent broadcast bar (top, inside the safe area) ----------
const BAR: [number, string][] = [[0, "8 TAKIM · 4 SERİ"], [1, "BO5 · 01:00 TR"], [2, "4 KASIM · 01:00"], [3, "5 KASIM · 01:00"], [5, "6 KASIM · 01:00"], [6, "7 KASIM · 01:00"], [8, "FİNAL YOLU"], [9, "TÜM EŞLEŞMELER"]];
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  let k = 0;
  while (k + 1 < BAR.length && i >= BAR[k + 1][0]) k++;
  const changeAt = k === 0 ? -12 : sceneStart(BAR[k][0]);
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>ÇEYREK FİNAL</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[k][1]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.gold}, ${C.red})` }} />
      </div>
    </>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg data-qa-ignore width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 9} stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
};

// ---------- sound effects (Pixabay library in public/sfx, kept quiet under the voice) ----------
const SFX_GAIN = 0.7;
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - 6, "gecis", 0.45]);
  out.push([absWord(0, 4), "vurgu", 0.45], [absWord(0, 7), "pop", 0.35]);
  out.push([absWord(1, 2), "pop", 0.3], [absWord(1, 9) + 18, "ding", 0.4]);
  out.push([absWord(2, 4) - 3, "pop", 0.35], [absWord(2, 7) + 3, "vurgu", 0.4], [absWord(2, 13), "vurgu", 0.35]);
  out.push([sceneStart(3) + 15, "vurgu", 0.5]);
  out.push([absWord(4, 6), "pop", 0.3], [absWord(4, 9) + 4, "vurgu", 0.4], [absWord(4, 10), "carpi", 0.35]);
  out.push([absWord(5, 6) + 3, "vurgu", 0.35], [absWord(5, 17), "carpi", 0.35]);
  out.push([sceneStart(6) + 15, "vurgu", 0.5]);
  out.push([absWord(7, 10) + 10, "ding", 0.4]);
  out.push([absWord(8, 9), "vurgu", 0.4]);
  out.push([absWord(9, 7) - 2, "click", 0.4]);
  out.push([sceneStart(10) + 2, "pop", 0.4]);
  return out;
};

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: "#DCE4EF", fontFamily: SANS }}>
    {SCENES.map((Scene, i) => (
      <Sequence key={i} name={`S${i}`} from={sceneStart(i)} durationInFrames={Math.max(1, sceneEnd(i) - sceneStart(i))}>
        <SceneIx.Provider value={i}>
          <Scene />
        </SceneIx.Provider>
      </Sequence>
    ))}
    <Mascot />
    <Wipes />
    <TopBar />
    <Grain />
    {HAS_COVER && (
      <Sequence from={0} durationInFrames={4}>
        <Img src={staticFile("kapak.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
    )}
    <Audio src={staticFile("voice.mp3")} />
    <Audio src={staticFile("muzik.mp3")} volume={musicVol} />
    {sfxList().map(([at, name, vol], k) => (
      <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
        <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol * SFX_GAIN} />
      </Sequence>
    ))}
    <QAProbe />
  </AbsoluteFill>
);

export const SCENE_COUNT = SCENES.length;
export const LINE_COUNT = lines.length;
