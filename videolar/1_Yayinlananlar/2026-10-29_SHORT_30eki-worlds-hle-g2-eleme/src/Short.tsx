import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// DESIGN TEST (3_Denemeler, never published): same text, same Piper test voice as the approved HLE–G2 Short,
// but an esports broadcast package: kinetic headlines synced to the word timings, team colour panels,
// split-screen VS with colliding tiles, counting scores, slot-roll clocks, bracket lines, whip wipes,
// Ken Burns splash + grain + light leak, and the hooded mascot reacting with different poses.
// Rules kept: mid-tone (not dark, not white), nothing under y 1450, no channel name, logos only from public/logo,
// teams without a logo get a name tile, every team named in the narration is on screen at that moment.

const HAS_COVER = true;

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#3E4F69", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  hle: "#F47B20", hleDeep: "#D45A0A", g2: "#E2262E", g2Deep: "#B3161D", tl: "#2160C4", los: "#FF6A13",
  green: "#1F9E55", red: "#E0322B", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const LOGO: Record<string, string | undefined> = { DK: "dk.svg", "Gen.G": "geng.svg", iG: "ig.png", HLE: "hle.svg", TL: "tl.png", LOS: "los.png", G2: "g2.png", TES: "tes.png" };  // TL/LOS/G2/TES: Liquipedia commons (2026-10-29)
const TEAMC: Record<string, [string, string]> = { TL: [C.tl, "#163F86"], LOS: [C.los, "#C94E00"], G2: [C.g2, C.g2Deep], TES: ["#E0582B", "#B23A16"] };
const FULL: Record<string, string> = { TL: "Team Liquid", LOS: "LOS", G2: "G2 Esports", HLE: "Hanwha Life", TES: "Top Esports", "Gen.G": "Gen.G", iG: "Invictus Gaming", DK: "Dplus KIA" };

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 10;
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
type Tok = { t: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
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

const Tile: React.FC<{ t: string; size: number; shine?: number }> = ({ t, size, shine }) => {
  const f = useCurrentFrame();
  const logo = LOGO[t];
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0, borderRadius: size * 0.22, overflow: "hidden", background: logo ? "#fff" : `linear-gradient(145deg, ${TEAMC[t][0]}, ${TEAMC[t][1]})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.25)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)` }}>
      {logo ? (
        <Img src={staticFile(`logo/${logo}`)} style={{ width: size * (t === "HLE" ? 0.9 : 0.72), height: size * (t === "HLE" ? 0.9 : 0.72), objectFit: "contain" }} />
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

const Mark: React.FC<{ win: boolean; size: number; at: number }> = ({ win, size, at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 10, stiffness: 200, mass: 0.5 });
  const draw = interpolate(f - at, [2, 10], [0, 1], clamp);
  return (
    <div style={{ width: size, height: size, flexShrink: 0, borderRadius: size * 0.24, background: win ? C.green : C.red, display: "flex", alignItems: "center", justifyContent: "center", scale: `${s}`, boxShadow: `0 8px 18px ${win ? "rgba(31,158,85,0.4)" : "rgba(224,50,43,0.4)"}` }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
        <path d={win ? "M4 12.5l5 5L20 6.5" : "M6 6l12 12M18 6L6 18"} stroke="#fff" strokeWidth={3.8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={34} strokeDashoffset={34 * (1 - draw)} />
      </svg>
    </div>
  );
};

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

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: MSI champion HLE can go out of Worlds tonight
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(7);
  const shake = useShake([hit]);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Azir" pos="50% 20%" tint={["rgba(255,246,234,0.8)", "rgba(255,184,120,0.4)"]} accent={C.hle} />
      <KHead top={300} size={118} toks={[{ t: "MSI", at: -12, hi: C.goldDeep }, { t: "ŞAMPİYONU", at: -10 }, { br: true }, { t: "HLE", w: 3, hi: C.hle }, { t: "BU GECE", w: 4 }]} />
      {/* hero: rotating rays + logo tile + rings */}
      <div data-qa-ignore style={{ position: "absolute", left: 540 - 380, top: 760 - 380, width: 760, height: 760, borderRadius: 380, rotate: `${f * 0.6}deg`, background: "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.55) 0deg 7deg, rgba(255,255,255,0) 7deg 20deg)", WebkitMaskImage: "radial-gradient(circle, #000 25%, transparent 68%)" }} />
      <div data-qa-ignore style={{ position: "absolute", left: 540 - 250, top: 760 - 250, width: 500, height: 500, borderRadius: 250, background: `radial-gradient(circle, ${C.hle}66, ${C.hle}00 70%)`, scale: `${1 + 0.05 * Math.sin(f / 6)}` }} />
      <div style={{ position: "absolute", left: 540 - 160, top: 600, scale: `${interpolate(sp(f, 0), [0, 1], [1.25, 1]) * pulse(f, wf(3), 0.1)}`, rotate: `${interpolate(f - hit, [0, 8], [0, 5], clamp)}deg`, filter: `grayscale(${interpolate(f - hit, [0, 8], [0, 0.65], clamp)})` }}>
        <Tile t="HLE" size={320} shine={6} />
      </div>
      <Ring at={wf(3)} x={540} y={760} color={C.hle} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 945, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(6), [0, 6], [0, 1], clamp), translate: `0px ${interpolate(f - wf(6), [0, 8], [20, 0], clamp)}px` }}>
        <Pill bg={C.navy} color={C.goldSoft} size={38}>WORLDS'TE 1-2</Pill>
      </div>
      <Stamp text="ELENEBİLİR" color={C.red} at={hit} size={132} rot={-6} solid style={{ left: 64, top: 1000 }} />
      <Ring at={hit} x={360} y={1090} color={C.red} r={560} />
      <Flash at={hit} max={0.35} />
    </AbsoluteFill>
  );
};

// 1 · first series 23:00: Team Liquid – LOS, North America vs Brazil
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const a = sp(f, wf(4) - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const b = sp(f, wf(7) - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const vs = sp(f, wf(7) + 3, { damping: 9, stiffness: 220, mass: 0.6 });
  const shake = useShake([wf(7) + 3], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ezreal" tint={["rgba(238,244,255,0.8)", "rgba(150,190,240,0.4)"]} accent={C.tl} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 300, height: 100, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Pill bg={C.navy} color={C.goldSoft} size={40} style={{ opacity: sp(f, 2) }}>İLK SERİ</Pill>
        <div style={{ ...glass, borderRadius: 24, padding: "4px 30px", display: "flex", alignItems: "center", gap: 18, opacity: interpolate(f - wf(1), [-2, 2], [0, 1], clamp) }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 40, color: C.muted }}>SAAT</div>
          <Clock text="23:00" at={wf(1)} size={92} color={C.tl} />
        </div>
      </div>
      <KHead top={420} size={112} toks={[{ t: "TEAM LIQUID", w: 4, c: C.tl }, { t: "–", w: 6 }, { t: "LOS", w: 7, c: C.los }]} />
      <div style={{ position: "absolute", left: 60, top: 580, width: 960, height: 420, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 56px rgba(11,31,58,0.28)", background: "rgba(255,255,255,0.5)", opacity: f < wf(4) - 4 ? 0 : 1 }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 55% 0, 45% 100%, 0 100%)", background: `linear-gradient(150deg, ${C.tl}, #1A4795)`, translate: `${(1 - a) * -1000}px 0px`, opacity: f < wf(4) - 4 ? 0 : 1 }}>
          <div style={{ position: "absolute", left: 0, width: 470, top: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Tile t="TL" size={170} shine={wf(4) + 6} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: "#fff" }}>Team Liquid</div>
            <Pill bg="#fff" color={C.tl} size={32} style={{ opacity: interpolate(f - wf(9), [0, 5], [0, 1], clamp), scale: `${pulse(f, wf(9), 0.15)}` }}>KUZEY AMERİKA</Pill>
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)", background: `linear-gradient(150deg, ${C.los}, #0D7A45)`, translate: `${(1 - b) * 1000}px 0px`, opacity: f < wf(7) - 4 ? 0 : 1 }}>
          <div style={{ position: "absolute", left: 490, width: 470, top: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Tile t="LOS" size={170} shine={wf(7) + 6} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: "#fff" }}>LOS</div>
            <Pill bg="#fff" color={C.los} size={32} style={{ opacity: interpolate(f - wf(12), [0, 5], [0, 1], clamp), scale: `${pulse(f, wf(12), 0.15)}` }}>BREZİLYA</Pill>
          </div>
        </div>
        <div style={{ position: "absolute", left: 480 - 78, top: 210 - 78, width: 156, height: 156, borderRadius: 78, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 76, color: "#fff", scale: `${interpolate(vs, [0, 1], [2.4, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>VS</div>
      </div>
      <Ring at={wf(7) + 3} x={540} y={790} color={C.gold} />
      <div style={{ position: "absolute", left: 430, right: 60, top: 1050, display: "flex", justifyContent: "flex-end", opacity: interpolate(f - wf(13), [0, 6], [0, 1], clamp), translate: `${interpolate(f - wf(13), [0, 8], [60, 0], clamp)}px 0px` }}>
        <Pill bg={C.gold} color={C.navy} size={42}>KARŞI KARŞIYA</Pill>
      </div>
    </AbsoluteFill>
  );
};

// 2 · both 1-2, loser goes out
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const band = interpolate(f - wf(6), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([wf(6)], 14);
  const marks: [boolean, number][] = [[true, wf(3)], [false, wf(4)], [false, wf(5) + 3]];
  const wins = f >= wf(3) ? 1 : 0;
  const losses = (f >= wf(4) ? 1 : 0) + (f >= wf(5) + 3 ? 1 : 0);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Gnar" ghost="1-2" tint={["rgba(255,245,238,0.8)", "rgba(245,180,160,0.4)"]} accent={C.red} />
      <KHead top={300} size={120} toks={[{ t: "İKİSİ DE", w: 0 }, { t: "1-2", w: 2, hi: C.navy }]} />
      {["TL", "LOS"].map((t, k) => {
        const s = sp(f, 3 + k * 4);
        return (
          <div key={t} style={{ position: "absolute", top: 470, left: k === 0 ? 60 : 555, width: 465, height: 390, ...glass, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 30, gap: 16, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 80}px`, borderTop: `10px solid ${TEAMC[t][0]}`, scale: `${pulse(f, wf(6), 0.04)}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Tile t={t} size={120} />
              <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 112, color: C.navy, lineHeight: 1 }}>{wins}-{losses}</div>
            </div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 46, color: C.navy }}>{FULL[t]}</div>
            <div style={{ display: "flex", gap: 16 }}>
              {marks.map(([w, at], j) => (f >= at ? <Mark key={j} win={w} size={84} at={at} /> : <div key={j} style={{ width: 84, height: 84, borderRadius: 20, border: "4px dashed rgba(11,31,58,0.25)" }} />))}
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: -40, width: 1160, top: 915, height: 190, rotate: "-3deg", background: `linear-gradient(90deg, ${C.red}, #F0563E)`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: "0 20px 40px rgba(224,50,43,0.35)", display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 110 }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 92, color: "#fff", lineHeight: 0.95, letterSpacing: 2 }}>KAYBEDEN</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 54, color: C.goldSoft, lineHeight: 1.05, opacity: interpolate(f - wf(8), [-4, 2], [0, 1], clamp) }}>TURNUVAYA VEDA EDİYOR</div>
      </div>
      <Flash at={wf(6)} max={0.3} />
    </AbsoluteFill>
  );
};

// 3 · the big one: G2 – HLE at 02:00 (split screen, tiles collide)
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hitAt = 15;
  const slide = sp(f, 2, { damping: 9, stiffness: 90, mass: 0.9 });
  const seam = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vs = sp(f, hitAt, { damping: 8, stiffness: 230, mass: 0.6 });
  const shake = useShake([hitAt], 18);
  const sweep = interpolate(f, [hitAt, hitAt + 24], [-600, 1700], clamp);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Kaisa" tint={["rgba(255,240,236,0.6)", "rgba(255,200,170,0.4)"]} accent={C.hle} />
      <AbsoluteFill style={{ clipPath: `polygon(0 0, ${58 * seam}% 0, ${42 * seam}% 100%, 0 100%)`, background: `linear-gradient(160deg, rgba(232,48,56,0.9), rgba(190,24,32,0.86))` }} />
      <AbsoluteFill style={{ clipPath: `polygon(${100 - 42 * seam}% 0, 100% 0, 100% 100%, ${100 - 58 * seam}% 100%)`, background: `linear-gradient(200deg, rgba(250,140,50,0.92), rgba(222,98,14,0.88))` }} />
      <div data-qa-ignore style={{ position: "absolute", left: sweep, top: -200, width: 160, height: 2400, rotate: "18deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))" }} />
      <KHead top={296} size={100} center light color="#fff" toks={[{ t: "GECENİN", w: 1 }, { br: true }, { t: "BÜYÜK MAÇI", w: 2, c: C.goldSoft }]} />
      <div style={{ position: "absolute", left: 340, width: 400, top: 512, ...glass, borderRadius: 26, display: "flex", justifyContent: "center", padding: "6px 0", opacity: interpolate(f - wf(5), [-2, 2], [0, 1], clamp), scale: `${pulse(f, wf(5) + 14, 0.08)}` }}>
        <Clock text="02:00" at={wf(5)} size={100} color={C.navy} />
      </div>
      <div style={{ position: "absolute", top: 668, left: interpolate(slide, [0, 1], [-420, 110]), scale: `${pulse(f, wf(6), 0.14)}` }}>
        <Tile t="G2" size={270} shine={wf(6)} />
      </div>
      <div style={{ position: "absolute", top: 668, left: interpolate(slide, [0, 1], [1230, 700]), scale: `${pulse(f, wf(8), 0.14)}` }}>
        <Tile t="HLE" size={270} shine={wf(8)} />
      </div>
      <Ring at={hitAt} x={540} y={803} color="#fff" r={560} />
      <div style={{ position: "absolute", left: 540 - 95, top: 803 - 95, width: 190, height: 190, borderRadius: 95, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "7px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 96, color: "#fff", scale: `${interpolate(vs, [0, 1], [2.6, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 12px 34px rgba(0,0,0,0.35)" }}>VS</div>
      {[["G2 Esports", "AVRUPA", 110], ["Hanwha Life", "KORE", 700]].map(([name, reg, x], k) => (
        <div key={k} style={{ position: "absolute", top: 962, left: (x as number) - 60, width: 390, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: interpolate(f, [hitAt, hitAt + 8], [0, 1], clamp) }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 60, color: "#fff", textShadow: "0 4px 16px rgba(60,10,0,0.45)" }}>{name}</div>
          <Pill bg="#fff" color={k === 0 ? C.g2 : C.hleDeep} size={32}>{reg}</Pill>
        </div>
      ))}
      <Flash at={hitAt} max={0.5} />
    </AbsoluteFill>
  );
};

// 4 · HLE: 2nd in the world power ranking, but here beat only TES, lost to Gen.G and iG
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const rows: [boolean, string, number][] = [[true, "TES", wf(8)], [false, "Gen.G", wf(10)], [false, "iG", wf(12)]];
  const two = sp(f, wf(4), { damping: 9, stiffness: 220, mass: 0.6 });
  const shake = useShake([wf(4)], 9);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Leona" ghost="2." tint={["rgba(255,247,236,0.8)", "rgba(250,190,130,0.4)"]} accent={C.hle} />
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", alignItems: "center", gap: 24, opacity: sp(f, 1), translate: `${(1 - sp(f, 1)) * -60}px 0px` }}>
        <Tile t="HLE" size={120} shine={4} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 92, color: C.navy }}>HANWHA LIFE</div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 450, height: 200, ...glass, display: "flex", alignItems: "center", paddingLeft: 44, borderLeft: `14px solid ${C.hle}`, opacity: interpolate(f - wf(1), [-3, 3], [0, 1], clamp) }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 64, lineHeight: 1, color: C.navy }}>
          <div>DÜNYA GÜÇ</div>
          <div style={{ color: C.muted }}>SIRALAMASI</div>
        </div>
        <div style={{ position: "absolute", right: 40, top: -30, width: 250, height: 250, borderRadius: 125, background: `radial-gradient(circle at 35% 30%, #FFD27A, ${C.gold} 55%, ${C.goldDeep})`, border: "8px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(185,133,42,0.45)", scale: `${interpolate(two, [0, 1], [0, 1])}`, rotate: `${interpolate(two, [0, 1], [-40, 0])}deg` }}>
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, color: "#fff", lineHeight: 1, textShadow: "0 6px 14px rgba(120,70,0,0.4)" }}>2.</div>
        </div>
      </div>
      <Ring at={wf(4)} x={895} y={550} color={C.gold} r={320} />
      <KHead top={672} size={66} toks={[{ t: "AMA", w: 5, c: C.red }, { t: "WORLDS'TE", w: 6 }]} />
      {rows.map(([won, t, at], j) => {
        const s = sp(f, at - 2);
        return (
          <div key={t} style={{ position: "absolute", left: 60, width: 960, top: 760 + j * 114, height: 100, ...glass, borderRadius: 26, display: "flex", alignItems: "center", gap: 22, paddingLeft: 18, opacity: f < at - 2 ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * 200}px 0px` }}>
            <Mark win={won} size={70} at={at + 2} />
            <Tile t={t} size={74} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 54, color: C.navy }}>{FULL[t]}</div>
            <Stamp text={won ? "KAZANDI" : "KAYBETTİ"} color={won ? C.green : C.red} at={at + 5} size={42} rot={-5} style={{ right: 26, top: 22 }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 5 · G2: came as European champion, also 1-2 (lost DK, beat LOS, lost TES)
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const ban = sp(f, wf(3) - 2, { damping: 12, stiffness: 150, mass: 0.7 });
  const games: [boolean, string][] = [[false, "DK"], [true, "LOS"], [false, "TES"]];
  return (
    <AbsoluteFill>
      <Bg art="Xayah" ghost="G2" ghostRight tint={["rgba(255,242,240,0.8)", "rgba(240,160,160,0.4)"]} accent={C.g2} />
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", alignItems: "center", gap: 24, opacity: sp(f, 1), translate: `${(1 - sp(f, 1)) * -60}px 0px` }}>
        <Tile t="G2" size={120} shine={wf(1)} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 92, color: C.navy }}>G2 ESPORTS</div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 455, height: 160, borderRadius: 30, overflow: "hidden", background: `linear-gradient(100deg, ${C.g2}, #F04A3A)`, border: `5px solid ${C.gold}`, boxShadow: "0 22px 44px rgba(226,38,46,0.35)", display: "flex", alignItems: "center", justifyContent: "center", clipPath: `inset(0 ${(1 - ban) * 100}% 0 0 round 30px)` }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 104, color: "#fff", letterSpacing: 2, textShadow: "0 4px 12px rgba(100,0,0,0.35)" }}>AVRUPA ŞAMPİYONU</div>
        <div data-qa-ignore style={{ position: "absolute", top: -40, height: 260, width: 120, left: interpolate(f - wf(3), [6, 26], [-200, 1200], clamp), rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,240,200,0.7), rgba(255,255,255,0))" }} />
      </div>
      <KHead top={650} size={112} toks={[{ t: "O DA", w: 7 }, { t: "1-2", w: 9, hi: C.g2 }]} />
      {games.map(([won, t], j) => {
        const at = wf(9) + 4 + j * 5;
        const s = sp(f, at);
        return (
          <div key={t} style={{ position: "absolute", top: 800, left: 60 + j * 330, width: 300, height: 240, ...glass, borderRadius: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, opacity: f < at ? 0 : Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -80}px`, borderBottom: `10px solid ${won ? C.green : C.red}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Mark win={won} size={64} at={at + 3} />
              <Tile t={t} size={96} />
            </div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 40, color: won ? C.green : C.red }}>{won ? "KAZANDI" : "KAYBETTİ"}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 6 · flashback: at MSI HLE beat G2 3-0
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const score = Math.round(interpolate(f - wf(13), [0, 12], [0, 3], clamp));
  const board = sp(f, 3, { damping: 14, stiffness: 130, mass: 0.8 }); // on screen from the first frame ("İşin ilginç yanı şu:")
  const shake = useShake([wf(13) + 12], 10);
  const corner = (k: number): React.CSSProperties => ({ position: "absolute", width: 70, height: 70, borderColor: C.goldDeep, borderStyle: "solid", borderWidth: 0, ...(k < 2 ? { top: 560 } : { top: 1010 }), ...(k % 2 ? { right: 40, borderRightWidth: 8 } : { left: 40, borderLeftWidth: 8 }), ...(k < 2 ? { borderTopWidth: 8 } : { borderBottomWidth: 8 }) });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Sylas" pos="50% 30%" sepia ghost="MSI" tint={["rgba(255,248,232,0.8)", "rgba(232,200,140,0.4)"]} accent={C.gold} />
      <KHead top={300} size={104} toks={[{ t: "BU İKİ TAKIM", w: 4 }, { br: true }, { t: "MSI'DA", w: 7, hi: C.goldDeep }, { t: "KARŞILAŞMIŞTI", w: 9 }]} />
      {[0, 1, 2, 3].map((k) => <div key={k} data-qa-ignore style={{ ...corner(k), opacity: board }} />)}
      <div style={{ position: "absolute", left: 80, width: 920, top: 600, height: 380, ...glass, opacity: Math.min(1, board * 1.5), scale: `${interpolate(board, [0, 1], [0.9, 1])}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center" }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>MSI 2026 · TEMMUZ</Pill>
        </div>
        <div style={{ position: "absolute", left: 40, top: 100, width: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Tile t="HLE" size={180} shine={wf(11)} />
        </div>
        <div style={{ position: "absolute", right: 40, top: 100, width: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Tile t="G2" size={180} shine={wf(12)} />
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 95, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 170, lineHeight: 1, color: C.navy }}>
          <span style={{ color: C.hleDeep, display: "inline-block", scale: `${pulse(f, wf(13) + 12, 0.22)}` }}>{score}</span>
          <span style={{ color: C.gold }}>-</span>
          <span>0</span>
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 290, display: "flex", justifyContent: "center", gap: 18 }}>
          {[0, 1, 2].map((j) => {
            const at = wf(13) + j * 4;
            const s = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
            return <div key={j} style={{ width: 52, height: 52, borderRadius: 14, background: f >= at ? C.hle : "rgba(11,31,58,0.12)", scale: `${f >= at ? s : 1}`, boxShadow: f >= at ? "0 6px 14px rgba(244,123,32,0.45)" : undefined }} />;
          })}
        </div>
      </div>
      <Stamp text="HLE KAZANDI" color={C.green} at={wf(15)} size={56} rot={-6} style={{ left: 80, top: 1020 }} />
      <Ring at={wf(13) + 12} x={540} y={790} color={C.hle} r={480} />
    </AbsoluteFill>
  );
};

// 7 · Bo3: winner goes on, loser goes home (bracket)
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const lineL = interpolate(f - wf(4) + 6, [0, 8], [0, 1], clamp);
  const lineR = interpolate(f - wf(8) + 6, [0, 8], [0, 1], clamp);
  const shake = useShake([wf(8) + 2], 15);
  const node = sp(f, 4);
  const box = (at: number) => sp(f, at, { damping: 10, stiffness: 210, mass: 0.6 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ahri" ghost="BO3" tint={["rgba(242,240,255,0.8)", "rgba(190,180,240,0.4)"]} accent={C.violet} />
      <KHead top={300} size={112} toks={[{ t: "SERİ", w: 0 }, { t: "ÜÇ MAÇ", w: 1, hi: C.navy }, { t: "ÜZERİNDEN", w: 3 }]} />
      {["1. MAÇ", "2. MAÇ", "3. MAÇ"].map((m, j) => {
        const at = wf(1) + 2 + j * 4;
        const s = sp(f, at);
        return (
          <div key={m} style={{ position: "absolute", top: 545, left: 60 + j * 330, width: 300, height: 130, borderRadius: 26, ...(j < 2 ? glass : { background: "rgba(255,255,255,0.55)", border: `5px dashed ${C.goldDeep}` }), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f < at ? 0 : Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.6, 1])}` }}>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 52, color: C.navy, lineHeight: 1 }}>{m}</div>
            {j === 2 && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, color: C.muted }}>gerekirse</div>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 540 - 180, width: 360, top: 705, height: 100, ...glass, borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, opacity: node, scale: `${interpolate(node, [0, 1], [0.7, 1])}` }}>
        <Tile t="G2" size={70} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 50, color: C.navy }}>–</div>
        <Tile t="HLE" size={70} />
      </div>
      <svg data-qa-ignore width={1080} height={200} style={{ position: "absolute", left: 0, top: 800 }}>
        <path d="M540 5 C540 60, 290 40, 290 105" stroke={C.green} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - lineL)} />
        <path d="M540 5 C540 60, 790 40, 790 105" stroke={C.red} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - lineR)} />
      </svg>
      {[[wf(4), C.green, "KAZANAN", "YOLUNA DEVAM", 60], [wf(8), C.red, "KAYBEDEN", "EVİNE DÖNÜYOR", 560]].map(([at, col, a, b, x], k) => {
        const s = box(at as number);
        return (
          <div key={k} style={{ position: "absolute", top: 905, left: x as number, width: 460, height: 150, borderRadius: 28, background: `linear-gradient(140deg, ${col}, ${k ? "#F05A40" : "#2DB86A"})`, border: "4px solid #fff", boxShadow: `0 18px 40px ${col}66`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f < (at as number) ? 0 : Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [1.8, 1])}`, rotate: `${k ? 2 : -2}deg` }}>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 62, color: "#fff", lineHeight: 1 }}>{a}</div>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 44, color: C.goldSoft, lineHeight: 1.1 }}>{b}</div>
          </div>
        );
      })}
      <Flash at={wf(8) + 2} max={0.25} color="#FFD9D2" />
    </AbsoluteFill>
  );
};

// 8 · question: will HLE survive tonight, or will G2 get revenge?
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const a = sp(f, wf(1) - 2);
  const b = sp(f, wf(7) - 2);
  const btn = sp(f, wf(11) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const card = (s: number, dir: number): React.CSSProperties => ({ opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * 500 * dir}px 0px` });
  return (
    <AbsoluteFill>
      <Bg art="Jinx" ghost="?" tint={["rgba(246,240,255,0.8)", "rgba(220,180,235,0.4)"]} accent={C.violet} />
      <KHead top={300} size={130} toks={[{ t: "SİZCE?", w: 0, hi: C.navy }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 470, height: 200, ...glass, borderLeft: `16px solid ${C.hle}`, display: "flex", alignItems: "center", gap: 30, paddingLeft: 30, ...card(a, -1) }}>
        <Tile t="HLE" size={140} shine={wf(1) + 4} />
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, lineHeight: 1, color: C.navy }}>
          <div>HLE BU GECEYİ</div>
          <div style={{ color: C.hleDeep }}>ATLATIR MI?</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 688, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(6), [-2, 3], [0, 1], clamp), scale: `${pulse(f, wf(6), 0.2)}` }}>
        <Pill bg={C.gold} color={C.navy} size={40}>YOKSA</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 770, height: 200, ...glass, borderRight: `16px solid ${C.g2}`, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 30, paddingRight: 30, ...card(b, 1) }}>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, lineHeight: 1, color: C.navy, textAlign: "right" }}>
          <div>G2 RÖVANŞI</div>
          <div style={{ color: C.g2 }}>ALIR MI?</div>
        </div>
        <Tile t="G2" size={140} shine={wf(7) + 4} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 520, top: 1010, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(11) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.04 * Math.sin((f - wf(11)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: C.goldSoft }}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

// 9 · follow + tonight's two series
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, 10);
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Yone" tint={["rgba(255,248,236,0.8)", "rgba(240,190,140,0.4)"]} accent={C.red} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 300, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 120, color: "#fff", lineHeight: 1 }}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: 510, height: 330, ...glass, padding: "22px 40px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>BU GECE · ELEME</Pill>
        </div>
        {[["23:00", "TL", "LOS"], ["02:00", "G2", "HLE"]].map(([time, a, b], k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 22, height: 108, borderTop: k ? "3px solid rgba(11,31,58,0.1)" : undefined }}>
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: k ? C.hleDeep : C.tl, width: 190 }}>{time}</div>
            <Tile t={a} size={80} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 56, color: C.navy }}>–</div>
            <Tile t={b} size={80} />
            <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 40, color: C.muted, marginLeft: 6 }}>{k ? "GECENİN MAÇI" : "İLK SERİ"}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9];
const ACCENT = [C.hle, C.tl, C.red, C.g2, C.hle, C.g2, C.gold, C.violet, C.violet, C.red];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string, number?][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 700, y: 1100, size: 350, react: [[7, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 20, y: 1090, size: 360 },
  { pose: "sc_duruyor", x: 700, y: 1105, size: 345, react: [[6, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 380, y: 1120, size: 330 },
  { pose: "sc_duruyor", x: 735, y: 1135, size: 315, react: [[10, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 20, y: 1095, size: 355, flip: true, react: [[7, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 700, y: 1100, size: 350, flip: true, react: [[13, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 700, y: 1100, size: 350, flip: true, react: [[9, "sc_sirt", 25]] },
  { pose: "sc_gosterme", x: 630, y: 1065, size: 385, flip: true },
  { pose: "sc_selam", x: 255, y: 880, size: 570 },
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
  const bob = Math.sin(f / 9) * 6;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x + walk, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        rotate: i === 9 ? `${Math.sin(f / 5) * 2.5}deg` : undefined,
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
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const series = i >= 1 && i <= 2 ? "TL – LOS · 23:00" : i >= 3 && i <= 8 ? "G2 – HLE · 02:00" : "ELEME GECESİ";
  const key = i >= 1 && i <= 2 ? 1 : i >= 3 && i <= 8 ? 2 : i === 0 ? 0 : 3;
  const changeAt = key === 1 ? sceneStart(1) : key === 2 ? sceneStart(3) : key === 3 ? sceneStart(9) : -12;
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>30 EKİM</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{series}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.gold}, ${C.hle})` }} />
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
  out.push([absWord(0, 7), "vurgu", 0.5]);
  out.push([absWord(1, 4) - 3, "pop", 0.35], [absWord(1, 7) - 3, "pop", 0.35], [absWord(1, 7) + 3, "vurgu", 0.35]);
  out.push([absWord(2, 6), "vurgu", 0.45]);
  out.push([sceneStart(3) + 15, "vurgu", 0.5]);
  out.push([absWord(4, 4), "pop", 0.4], [absWord(4, 8), "pop", 0.3], [absWord(4, 10), "pop", 0.3], [absWord(4, 12), "pop", 0.3]);
  out.push([absWord(5, 3) - 2, "pop", 0.35]);
  out.push([absWord(6, 13) + 12, "ding", 0.45]);
  out.push([absWord(7, 4), "pop", 0.35], [absWord(7, 8) + 2, "vurgu", 0.45]);
  out.push([absWord(8, 1) - 2, "pop", 0.3], [absWord(8, 7) - 2, "pop", 0.3], [absWord(8, 11), "click", 0.4]);
  out.push([sceneStart(9) + 2, "pop", 0.4]);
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
