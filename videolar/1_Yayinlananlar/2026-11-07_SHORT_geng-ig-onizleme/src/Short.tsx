import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, SHORT_FRAMES } from "./data";

// Worlds 2026 semi-final preview Gen.G–IG (no prediction). Esports broadcast package (standard since HLE–G2 2026-10-29): kinetic headlines synced to the word timings, team colour panels,
// split-screen VS with colliding tiles, counting scores, slot-roll clocks, whip wipes,
// Ken Burns splash + grain + light leak, and the hooded mascot reacting with different poses.
// Rules kept: mid-tone (not dark, not white), nothing under y 1450, no channel name, logos only from public/logo,
// players without a safe photo get a name card, every team named in the narration is on screen at that moment.
// Eliminated team = red cross on the logo, "ELENDİ" outside the logo (G36).

const HAS_COVER = true; // cover = first 4 frames (public/img/kapak.jpg)

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#3E4F69", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  tes: "#E0582B", ig: "#47525F", geng: "#D9A400", lyon: "#4E6A8F", fpx: "#E0241B",
  green: "#1F9E55", red: "#E0322B", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DARK_TILE = new Set(["LYON"]); // pale logo: dark tile keeps it readable under the cross (G36)
const CROSS_FADE: Record<string, number> = { TES: 0.78 };

// all real logos: Wikimedia Commons / Liquipedia commons, Kanal/varliklar/takim_logolari/KAYNAK.md
const LOGO: Record<string, string | undefined> = { "Gen.G": "geng.svg", IG: "ig.png", LYON: "lyon.png", TES: "tes.png", FPX: "fpx.png" };
const TEAMC: Record<string, [string, string]> = {
  TES: [C.tes, "#B23A16"], IG: [C.ig, "#2B333D"], "Gen.G": ["#A67C00", "#7A5C00"], LYON: [C.lyon, "#33496A"], FPX: [C.fpx, "#A81510"],
};
const FULL: Record<string, string> = { TES: "Top Esports", IG: "Invictus Gaming", "Gen.G": "Gen.G", LYON: "LYON", FPX: "FunPlus Phoenix" };

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 8;
const WIPE = 6; // half of the wipe in frames: it starts on the last word's end, the cut sits in its middle
const sceneStart = (i: number) => (i === 0 ? 0 : Math.round(lines[i - 1].end * FPS) + WIPE);
const sceneEnd = (i: number) => (i + 1 < N ? sceneStart(i + 1) : SHORT_FRAMES);
const absWord = (line: number, w: number) => {
  const L = lines[line];
  const word = L.words[Math.min(w, L.words.length - 1)];
  return Math.round(word.start * FPS);
};
const endWord = (line: number, w: number) => Math.round(lines[line].words[w].end * FPS);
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
const Bg: React.FC<{ art: string; pos?: string; tint: [string, string]; accent: string; ghost?: string; ghostRight?: boolean; ghostInset?: number; ghostStrong?: boolean; ghostAt?: number }> = ({ art, pos = "50% 25%", tint, accent, ghost, ghostRight, ghostInset = 30, ghostStrong, ghostAt = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#DCE4EF" }}>
      <Img
        src={staticFile(`img/${art}_splash.jpg`)}
        style={{
          position: "absolute", top: 0, left: -300, width: 1680, height: 1920, objectFit: "cover", objectPosition: pos,
          scale: interpolate(f, [0, 160], [1.08, 1.2], clamp),
          translate: `${interpolate(f, [0, 160], [30, -50], clamp)}px 0px`,
          filter: "blur(5px)",
          opacity: 0.24,
          mixBlendMode: "soft-light",
        }}
      />
      <AbsoluteFill style={{ background: `linear-gradient(176deg, ${tint[0]} 0%, ${tint[0]} 34%, ${tint[1]} 72%, ${tint[1]} 100%)` }} />
      {/* diagonal accent slab + stripes drifting faster than the splash: parallax depth */}
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${accent}00, ${accent}33 40%, ${accent}55)`, maskImage: "linear-gradient(180deg, transparent, #000 35%, #000 65%, transparent)", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 35%, #000 65%, transparent)", translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.16) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,214,150,0.55), rgba(255,214,150,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && (
        <div data-qa-ignore style={{ position: "absolute", top: 1180, height: 240, ...(ghostRight ? { right: ghostInset } : { left: ghostInset }), display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 230, lineHeight: 1, whiteSpace: "nowrap", color: ghostStrong ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.16)", WebkitTextStroke: ghostStrong ? `6px ${accent}` : `4px ${accent}AA`, rotate: "-6deg", translate: `${interpolate(f, [0, 160], [ghostRight ? 40 : -40, 0], clamp)}px 0px`, opacity: interpolate(f - ghostAt, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${accent}44, ${accent}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; size?: number; color?: string; center?: boolean; light?: boolean; gap?: number }> = ({ toks, top, size = 108, color = C.navy, center, light, gap }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: gap ?? size * 0.2, rowGap: 4, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: 0.5 }}>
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

// red cross drawn over an eliminated team's logo; thin enough that the logo stays recognisable (G36)
const CrossMark: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const d1 = interpolate(f - at, [0, 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const d2 = interpolate(f - at, [4, 9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg data-qa-ignore viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <g fill="none" strokeLinecap="round">
        <path d="M16 16L84 84" pathLength={100} stroke="#fff" strokeWidth={16} strokeDasharray={100} strokeDashoffset={100 * (1 - d1)} />
        <path d="M84 16L16 84" pathLength={100} stroke="#fff" strokeWidth={16} strokeDasharray={100} strokeDashoffset={100 * (1 - d2)} />
        <path d="M16 16L84 84" pathLength={100} stroke="#C8101A" strokeWidth={9} strokeDasharray={100} strokeDashoffset={100 * (1 - d1)} />
        <path d="M84 16L16 84" pathLength={100} stroke="#C8101A" strokeWidth={9} strokeDasharray={100} strokeDashoffset={100 * (1 - d2)} />
      </g>
    </svg>
  );
};

const Tile: React.FC<{ t: string; size: number; shine?: number; w?: number; cross?: number }> = ({ t, size, shine, w, cross }) => {
  const W = w ?? size; // wide tile for wide wordmark logos (FPX)
  const f = useCurrentFrame();
  const logo = LOGO[t];
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  return (
    <div style={{ position: "relative", width: W, height: size, flexShrink: 0, borderRadius: size * 0.22, overflow: "hidden", background: logo ? (DARK_TILE.has(t) ? C.navy : "#fff") : `linear-gradient(145deg, ${TEAMC[t][0]}, ${TEAMC[t][1]})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.25)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)` }}>
      {logo ? (
        <Img src={staticFile(`logo/${logo}`)} style={{ width: w ? W * 0.88 : size * 0.76, height: size * (w ? 0.8 : 0.76), objectFit: "contain", opacity: cross === undefined ? 1 : interpolate(f - cross, [0, 8], [1, CROSS_FADE[t] ?? 1], clamp) }} />
      ) : (
        <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size * (t.length > 2 ? 0.36 : 0.46), color: "#fff", textShadow: "0 3px 10px rgba(0,0,0,0.25)" }}>{t}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
      {cross !== undefined && <CrossMark at={cross} />}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.26}px ${size * 0.7}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(11,31,58,0.18)", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean; from?: number }> = ({ text, color, at, rot = -7, size = 60, style, solid, from = 1.2 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [from, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.94)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px ${color}66`, ...style }}>{text}</div>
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

const condTxt = (size: number, color: string, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, ...extra });

// split panel with two teams sliding in (from the HLE–G2 first-series scene)
const Versus: React.FC<{ a: string; b: string; aAt: number; bAt: number; top: number; h?: number; aPill?: [string, number] }> = ({ a, b, aAt, bAt, top, h = 340, aPill }) => {
  const f = useCurrentFrame();
  const sa = sp(f, aAt - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const sb = sp(f, bAt - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const vs = sp(f, bAt + 3, { damping: 9, stiffness: 220, mass: 0.6 });
  const side = (t: string, s: number, at: number, left: boolean, pill?: [string, number]) => (
    <div style={{ position: "absolute", inset: 0, clipPath: left ? "polygon(0 0, 55% 0, 45% 100%, 0 100%)" : "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)", background: `linear-gradient(150deg, ${TEAMC[t][0]}, ${TEAMC[t][1]})`, translate: `${(1 - s) * (left ? -1000 : 1000)}px 0px`, opacity: f < at - 4 ? 0 : 1 }}>
      <div style={{ position: "absolute", left: left ? 0 : 490, width: 470, top: 26, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Tile t={t} size={170} shine={at + 6} />
        <Pill bg="#fff" color={TEAMC[t][1]} size={42}>{FULL[t]}</Pill>
        {pill && <Pill bg={C.green} size={32} style={{ opacity: interpolate(f - pill[1], [0, 5], [0, 1], clamp), scale: `${pulse(f, pill[1], 0.15)}` }}>{pill[0]}</Pill>}
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 60, top, width: 960, height: h, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 56px rgba(11,31,58,0.28)", background: "rgba(255,255,255,0.5)", opacity: f < aAt - 4 ? 0 : 1 }}>
      {side(a, sa, aAt, true, aPill)}
      {side(b, sb, bAt, false)}
      <div style={{ position: "absolute", left: 480 - 66, top: h / 2 - 66 - 20, width: 132, height: 132, borderRadius: 66, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(64, "#fff"), scale: `${interpolate(vs, [0, 1], [2.4, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>VS</div>
    </div>
  );
};

// match card (end scene): Gen.G – IG, 8 November, 01:00 Turkish time, Bo5
const MatchCard: React.FC<{ top: number; at: number }> = ({ top, at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: 210, ...glass, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 60}px` }}>
      <Tile t="Gen.G" size={130} />
      <div style={condTxt(46, C.goldDeep, { width: 56, textAlign: "center" })}>VS</div>
      <Tile t="IG" size={130} />
      <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <div style={condTxt(40, C.muted, { fontWeight: 800 })}>8 KASIM · TR SAATİ</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Clock text="01:00" at={at + 4} size={84} color={C.navy} />
          <Pill bg={C.gold} color={C.navy} size={32}>BO5</Pill>
        </div>
      </div>
    </div>
  );
};

// win mark drawn in a circle
const Mark: React.FC<{ at: number; size?: number }> = ({ at, size = 72 }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
  const d = interpolate(f - at, [2, 10], [0, 1], clamp);
  return (
    <div style={{ width: size, height: size, borderRadius: size / 2, background: f >= at ? C.green : "rgba(11,31,58,0.12)", border: "4px solid #fff", boxShadow: "0 6px 14px rgba(11,31,58,0.2)", scale: `${f >= at ? s : 1}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      {f >= at && (
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 40 40">
          <path d="M8 21l8 8 16-17" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - d)} />
        </svg>
      )}
    </div>
  );
};

// player name card: no safe photo in the project, so name + team logo, no invented image
const NameCard: React.FC<{ name: string; x: number; top: number; at: number; fromRight?: boolean }> = ({ name, x, top, at, fromRight }) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  return (
    <div style={{ position: "absolute", left: x, top, width: 340, height: 210, borderRadius: 28, overflow: "hidden", background: `linear-gradient(150deg, #22406E, ${C.navy})`, border: `5px solid ${C.gold}`, boxShadow: "0 20px 44px rgba(11,31,58,0.35)", display: "flex", alignItems: "center", justifyContent: "center", opacity: f < at ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * (fromRight ? 400 : -400)}px 0px`, scale: `${pulse(f, at + 2, 0.08)}` }}>
      <div style={condTxt(92, C.goldSoft, { letterSpacing: 1, whiteSpace: "nowrap" })}>{name}</div>
    </div>
  );
};

// one series result: team A left, score counting up, team B right (cross on the eliminated logo)
const SeriesCard: React.FC<{ top: number; h?: number; title: string; titleAt: number; a: string; b: string; bAt: number; aScore: number; bScore: number; scoreAt: [number, number]; crossAt: number; border: string; elendiAt?: number; bName?: string }> = ({ top, h = 300, title, titleAt, a, b, bAt, aScore, bScore, scoreAt, crossAt, border, elendiAt, bName }) => {
  const f = useCurrentFrame();
  const s = sp(f, titleAt);
  const sb = sp(f, bAt);
  const aNow = Math.round(interpolate(f, scoreAt, [0, aScore], clamp));
  const bNow = Math.round(interpolate(f, scoreAt, [0, bScore], clamp));
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: h, ...glass, borderLeft: `14px solid ${border}`, opacity: f < titleAt ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * -200}px 0px` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 14, display: "flex", justifyContent: "center" }}>
        <Pill bg={C.navy} color={C.goldSoft} size={30}>{title}</Pill>
      </div>
      <div style={{ position: "absolute", left: 26, top: 40, width: 190, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Tile t={a} size={160} />
        <div style={condTxt(42, TEAMC[a][1], { whiteSpace: "nowrap" })}>{a}</div>
      </div>
      <div style={{ position: "absolute", right: 26, top: 40, width: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: f < bAt ? 0 : Math.min(1, sb * 1.5), scale: `${interpolate(sb, [0, 1], [0.7, 1])}` }}>
        <Tile t={b} size={160} cross={crossAt} />
        <div style={condTxt(42, TEAMC[b][1], { whiteSpace: "nowrap" })}>{bName ?? b}</div>
        {elendiAt !== undefined && <Pill bg={C.red} size={30} style={{ opacity: f < elendiAt + 4 ? 0 : 1, scale: `${f < elendiAt + 4 ? 1 : interpolate(sp(f, elendiAt + 4, { damping: 10, stiffness: 220, mass: 0.5 }), [0, 1], [0.5, 1])}` }}>ELENDİ</Pill>}
      </div>
      <div style={{ position: "absolute", left: 230, right: 270, top: 82, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, ...condTxt(150, C.navy), opacity: interpolate(f - scoreAt[0], [-3, 1], [0, 1], clamp), scale: `${pulse(f, scoreAt[1], 0.14)}` }}>
        <span style={{ color: TEAMC[a][1] }}>{aNow}</span>
        <span style={{ color: C.gold }}>-</span>
        <span style={{ color: TEAMC[b][1] }}>{bNow}</span>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: TheShy and Rookie, world champions with IG in 2018; back on the same team, semi-final again (2018 → 2026)
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const rollAt = wf(12);
  const year = Math.round(interpolate(f, [rollAt, wf(13)], [2018, 2026], clamp));
  const landed = f >= wf(13);
  const band = interpolate(f - wf(13), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([wf(4), wf(13)], 12);
  const ig = sp(f, 0);
  const card = sp(f, wf(3) - 6);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Yone" ghost={landed ? "2026" : "2018"} ghostAt={wf(3)} tint={["rgba(176,196,226,0.86)", "rgba(120,146,190,0.9)"]} accent="#2F5FA8" />
      <NameCard name="THESHY" x={40} top={320} at={-6} />
      <NameCard name="ROOKIE" x={700} top={320} at={wf(2) - 2} fromRight />
      <div style={{ position: "absolute", left: 540 - 140, top: 295, opacity: Math.min(1, ig * 1.5), scale: `${interpolate(ig, [0, 1], [0.5, 1]) * pulse(f, wf(4), 0.18)}` }}>
        <Tile t="IG" size={280} shine={wf(4)} />
      </div>
      <Ring at={wf(4)} x={540} y={435} color={C.gold} r={460} />
      <div style={{ position: "absolute", left: 110, width: 860, top: 590, height: 405, ...glass, borderTop: `10px solid ${landed ? C.green : C.gold}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", paddingTop: 14, opacity: Math.min(1, card * 1.5), scale: `${interpolate(card, [0, 1], [0.85, 1])}` }}>
        <div style={condTxt(200, landed ? C.green : C.goldDeep, { letterSpacing: 4, scale: `${pulse(f, wf(3), 0.1) * pulse(f, wf(13), 0.14)}` })}>{year}</div>
      </div>
      {f < wf(9) && <Stamp text="DÜNYA ŞAMPİYONU" color={C.goldDeep} at={wf(7)} size={70} rot={-3} solid style={{ left: 256, top: 866 }} />}
      {f >= wf(9) && <Stamp text="AYNI TAKIMA DÖNDÜLER" color={C.ig} at={wf(9)} size={62} rot={-3} solid style={{ left: 228, top: 872 }} />}
      <div style={{ position: "absolute", left: -40, width: 1160, top: 1032, height: 118, rotate: "-3deg", background: `linear-gradient(90deg, ${C.green}, #2BB86A)`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: "0 20px 40px rgba(31,158,85,0.35)", display: "flex", alignItems: "center", paddingLeft: 110 }}>
        <div style={condTxt(84, "#fff", { letterSpacing: 2 })}>YİNE YARI FİNALDE</div>
      </div>
      <Flash at={wf(13)} max={0.2} />
    </AbsoluteFill>
  );
};

// 1 · rival Gen.G; 8 November 01:00 Turkish time, Bo5, winner goes to the final (split screen + collision)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hitAt = wf(1);
  const dateAt = wf(5) - 2, clockAt = wf(7), boAt = wf(10);
  const shake = useShake([hitAt], 16);
  const slideA = sp(f, hitAt - 10, { damping: 9, stiffness: 110, mass: 0.8 });
  const slideB = sp(f, 0, { damping: 11, stiffness: 110, mass: 0.8 });
  const seamA = interpolate(f, [hitAt - 10, hitAt], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const seamB = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vs = sp(f, hitAt, { damping: 8, stiffness: 230, mass: 0.6 });
  const sweep = interpolate(f, [hitAt, hitAt + 24], [-600, 1700], clamp);
  const band = interpolate(f - wf(13), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const [a0, a1] = TEAMC["Gen.G"];
  const [b0, b1] = TEAMC.IG;
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Azir" pos="50% 20%" tint={["rgba(255,246,234,0.6)", "rgba(255,200,130,0.4)"]} accent={C.gold} />
      <AbsoluteFill style={{ clipPath: `polygon(0 0, ${58 * seamA}% 0, ${42 * seamA}% 100%, 0 100%)`, background: `linear-gradient(160deg, ${a0}F2, ${a1}E8)` }} />
      <AbsoluteFill style={{ clipPath: `polygon(${100 - 42 * seamB}% 0, 100% 0, 100% 100%, ${100 - 58 * seamB}% 100%)`, background: `linear-gradient(200deg, ${b0}F2, ${b1}E8)` }} />
      <div data-qa-ignore style={{ position: "absolute", left: sweep, top: -200, width: 160, height: 2400, rotate: "18deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.5), rgba(255,255,255,0))" }} />
      <KHead top={296} size={104} center light color="#fff" toks={[{ t: "RAKİPLERİ", w: 0, hi: C.navy }, { t: "GEN.G", w: 1, hi: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 130, width: 820, top: 440, height: 130, ...glass, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, opacity: interpolate(f, [dateAt, dateAt + 4], [0, 1], clamp), scale: `${pulse(f, dateAt + 2, 0.06)}` }}>
        <div style={condTxt(62, C.muted, { fontWeight: 800, whiteSpace: "nowrap" })}>8 KASIM</div>
        <Clock text="01:00" at={clockAt} size={104} color={C.navy} />
        <div style={{ ...condTxt(44, C.muted, { fontWeight: 800 }), opacity: f < clockAt ? 0 : 1 }}>TR</div>
        <Pill bg={C.gold} color={C.navy} size={42} style={{ opacity: f < boAt ? 0 : 1, scale: `${f < boAt ? 1 : interpolate(sp(f, boAt, { damping: 10, stiffness: 220, mass: 0.5 }), [0, 1], [1.8, 1])}` }}>BO5</Pill>
      </div>
      <div data-qa-ignore={slideA < 0.98 ? true : undefined} style={{ position: "absolute", top: 620, left: interpolate(slideA, [0, 1], [-420, 110]) }}>
        <Tile t="Gen.G" size={270} shine={hitAt + 2} />
      </div>
      <div data-qa-ignore={slideB < 0.98 ? true : undefined} style={{ position: "absolute", top: 620, left: interpolate(slideB, [0, 1], [1230, 700]) }}>
        <Tile t="IG" size={270} shine={hitAt + 6} />
      </div>
      <Ring at={hitAt} x={540} y={755} color="#fff" r={560} />
      <div style={{ position: "absolute", left: 540 - 95, top: 755 - 95, width: 190, height: 190, borderRadius: 95, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "7px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(96, "#fff"), scale: `${interpolate(vs, [0, 1], [2.6, 1])}`, opacity: f < hitAt ? 0 : Math.min(1, vs * 2), boxShadow: "0 12px 34px rgba(0,0,0,0.35)" }}>VS</div>
      <div style={{ position: "absolute", top: 905, left: 50, width: 390, display: "flex", justifyContent: "center", opacity: interpolate(f, [hitAt, hitAt + 8], [0, 1], clamp) }}>
        <Pill bg="#fff" color={TEAMC["Gen.G"][1]} size={46}>{FULL["Gen.G"]}</Pill>
      </div>
      <div style={{ position: "absolute", top: 905, left: 640, width: 390, display: "flex", justifyContent: "center", opacity: interpolate(f, [hitAt, hitAt + 8], [0, 1], clamp) }}>
        <Pill bg="#fff" color={TEAMC.IG[1]} size={46}>{FULL.IG}</Pill>
      </div>
      <div style={{ position: "absolute", left: -40, width: 1160, top: 1010, height: 124, rotate: "-3deg", background: `linear-gradient(90deg, ${C.green}, #2BB86A)`, clipPath: `inset(0 ${(1 - band) * 100}% 0 0)`, boxShadow: "0 20px 40px rgba(31,158,85,0.35)", display: "flex", alignItems: "center", paddingLeft: 110 }}>
        <div style={condTxt(84, "#fff", { letterSpacing: 2 })}>KAZANAN FİNALE</div>
      </div>
      <Flash at={hitAt} max={0.45} />
      <Flash at={wf(13)} max={0.18} />
    </AbsoluteFill>
  );
};

// 2 · Gen.G's road: Swiss 3-0, quarter-final 3-0 over LYON, no series lost
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const marks = [wf(3) + 2, wf(4) + 2, wf(5)];
  const won = marks.filter((a) => f >= a + 5).length;
  const shake = useShake([wf(14)], 10);
  const a = sp(f, wf(1) - 2);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Kaisa" ghost="3-0" ghostAt={wf(5)} tint={["rgba(240,214,150,0.86)", "rgba(206,166,84,0.9)"]} accent={C.goldDeep} />
      <KHead top={296} size={104} toks={[{ t: "GEN.G'YE", w: 1 }, { t: "BAKIN", w: 2, hi: C.goldDeep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 420, height: 240, ...glass, borderLeft: `14px solid ${C.geng}`, opacity: f < wf(1) - 2 ? 0 : Math.min(1, a * 1.5), translate: `${(1 - a) * -200}px 0px` }}>
        <div style={{ position: "absolute", left: 26, top: 22, width: 170, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Tile t="Gen.G" size={146} shine={wf(1)} />
          <div style={condTxt(38, TEAMC["Gen.G"][1])}>Gen.G</div>
        </div>
        <div style={{ position: "absolute", left: 220, top: 30, display: "flex", flexDirection: "column", gap: 24 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={32} style={{ alignSelf: "flex-start", opacity: f < wf(3) - 2 ? 0 : 1 }}>İSVİÇRE AŞAMASI</Pill>
          <div style={{ display: "flex", gap: 18 }}>
            {marks.map((at, k) => <Mark key={k} at={at} size={92} />)}
          </div>
        </div>
        <div style={{ position: "absolute", right: 36, top: 40, ...condTxt(160, C.goldDeep), scale: `${pulse(f, marks[2] + 5, 0.16)}` }}>{won}-0</div>
      </div>
      <SeriesCard top={680} h={320} title="ÇEYREK FİNAL" titleAt={wf(8) - 2} a="Gen.G" b="LYON" bAt={wf(11) - 2} aScore={3} bScore={0} scoreAt={[wf(12) - 3, wf(13)]} crossAt={wf(14)} elendiAt={wf(14)} border={C.geng} />
      <Stamp text="HİÇ SERİ KAYBETMEDİ" color={C.green} at={wf(17)} size={64} rot={-4} solid from={1.12} style={{ left: 60, top: 1050, transformOrigin: "0% 50%" }} />
      <Ring at={wf(14)} x={850} y={800} color={C.red} r={320} />
    </AbsoluteFill>
  );
};

// 3 · IG's road: 3-1 over Top Esports, first semi-final since 2019, FunPlus Phoenix eliminated them that year
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const yr = sp(f, wf(7) - 2);
  const fp = sp(f, wf(15) - 2);
  const shake = useShake([wf(6)], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ezreal" pos="50% 30%" tint={["rgba(176,196,226,0.86)", "rgba(120,146,190,0.9)"]} accent={C.ig} />
      <KHead top={296} size={104} toks={[{ t: "IG", w: 0, hi: C.ig }, { t: "İSE", w: 1 }]} />
      <SeriesCard top={410} h={320} title="ÇEYREK FİNAL" titleAt={1} a="IG" b="TES" bName="Top Esports" bAt={wf(2) - 2} aScore={3} bScore={1} scoreAt={[wf(4) - 3, wf(5)]} crossAt={wf(6)} elendiAt={wf(6)} border={C.ig} />
      <Ring at={wf(6)} x={850} y={530} color="#fff" r={320} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 745, height: 160, ...glass, borderLeft: `14px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: f < wf(7) - 2 ? 0 : Math.min(1, yr * 1.5), scale: `${interpolate(yr, [0, 1], [0.8, 1])}` }}>
        <div style={condTxt(96, C.navy, { whiteSpace: "nowrap" })}>2019'DAN BERİ</div>
        <div style={{ opacity: f < wf(9) - 2 ? 0 : 1, scale: `${pulse(f, wf(9), 0.12)}` }}>
          <Pill bg={C.goldDeep} size={50} style={{ borderRadius: 16 }}>İLK YARI FİNAL</Pill>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 920, height: 175, ...glass, borderLeft: `14px solid ${C.fpx}`, display: "flex", alignItems: "center", gap: 28, padding: "0 28px", opacity: f < wf(15) - 2 ? 0 : Math.min(1, fp * 1.5), translate: `${(1 - fp) * 300}px 0px` }}>
        <Tile t="FPX" size={120} w={330} shine={wf(15)} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={condTxt(66, C.navy, { whiteSpace: "nowrap" })}>FunPlus Phoenix</div>
          <div style={{ opacity: f < wf(17) - 2 ? 0 : 1, scale: `${pulse(f, wf(17), 0.12)}` }}>
            <Pill bg={C.red} size={40} style={{ alignSelf: "flex-start" }}>2019'DA ELEMİŞTİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 4 · they met in the first Swiss game, Gen.G won; that was one game (Bo1), this time five
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const row = sp(f, wf(3));
  const one = sp(f, wf(13) - 2, { damping: 10, stiffness: 220, mass: 0.5 });
  const shake = useShake([wf(17)], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ahri" tint={["rgba(208,194,240,0.86)", "rgba(158,134,210,0.9)"]} accent={C.violet} />
      <KHead top={296} size={100} toks={[{ t: "İSVİÇRE", w: 3 }, { t: "İLK MAÇ", w: 5, hi: C.violet }]} />
      <Versus a="Gen.G" b="IG" aAt={2} bAt={6} top={420} h={350} aPill={["KAZANDI", wf(9)]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 785, height: 120, display: "flex", alignItems: "center", gap: 20, opacity: f < wf(3) ? 0 : Math.min(1, row * 1.5) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={44}>23 EKİM</Pill>
        <Pill bg={C.gold} color={C.navy} size={44}>BO1</Pill>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 18, opacity: f < wf(13) - 2 ? 0 : Math.min(1, one * 1.5), scale: `${interpolate(one, [0, 1], [1.6, 1])}` }}>
          <div style={{ width: 92, height: 92, borderRadius: 20, background: C.geng, border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(56, "#fff"), boxShadow: "0 8px 20px rgba(11,31,58,0.25)" }}>1</div>
          <Pill bg={C.red} size={50} style={{ borderRadius: 16 }}>TEK OYUN</Pill>
        </div>
      </div>
      <KHead top={925} size={96} gap={46} toks={[{ t: "BU KEZ", w: 15 }, { t: "BEŞ MAÇ", w: 16, hi: C.violet }]} />
      <div style={{ position: "absolute", left: 60, top: 1055, display: "flex", gap: 18 }}>
        {[0, 1, 2, 3, 4].map((k) => {
          const at = wf(15) + k * 2; // all five stand well before the wipe to the next scene
          const s = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
          return <div key={k} style={{ width: 118, height: 118, borderRadius: 24, background: `linear-gradient(145deg, ${C.violet}, #5A36A8)`, border: "5px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(72, "#fff"), opacity: f < at ? 0 : 1, scale: `${f < at ? 1 : interpolate(s, [0, 1], [0.3, 1])}`, boxShadow: "0 12px 26px rgba(90,54,168,0.35)" }}>{k + 1}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// 5 · on paper Gen.G leads; but IG's jungler Wei played Jayce and Naafiri in the last two quarter-final games
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const phaseAt = wf(4) - 2;
  const shake = useShake([phaseAt + 2], 10);
  const g = sp(f, 3);
  const cardEnd = wf(5) + 3; // the Gen.G card fades out until "IG'nin", so the scene never stands empty
  const wei = sp(f, wf(6) - 2);
  const list = sp(f, wf(8) - 2);
  // empty "?" slot while "the last two games" is spoken; the icon and name land on the champion's own word
  const champ = (name: string, label: string, img: string, x: number, at: number, slotAt: number) => {
    const s = sp(f, at, { damping: 11, stiffness: 200, mass: 0.6 });
    const sl = sp(f, slotAt, { damping: 11, stiffness: 200, mass: 0.6 });
    const shown = f >= at;
    return (
      <div style={{ position: "absolute", left: x, top: 90, width: 400, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: f < slotAt ? 0 : Math.min(1, sl * 1.6) }}>
        <div style={{ width: 170, height: 170, borderRadius: 26, border: `6px solid ${C.gold}`, boxShadow: "0 14px 30px rgba(11,31,58,0.3)", overflow: "hidden", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", scale: `${shown ? interpolate(s, [0, 1], [0.6, 1]) : 1}` }}>
          {shown ? <Img src={staticFile(`img/${img}.png`)} style={{ width: "100%", height: "100%" }} /> : <div style={condTxt(110, C.goldSoft)}>?</div>}
        </div>
        <div style={{ ...condTxt(62, C.navy, { whiteSpace: "nowrap" }), height: 62, opacity: shown ? Math.min(1, s * 1.6) : 0 }}>{name}</div>
        <Pill bg={C.ig} size={40}>{label}</Pill>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Naafiri" pos="50% 20%" ghost={f >= wf(7) ? "WEI" : undefined} tint={["rgba(176,196,226,0.86)", "rgba(120,146,190,0.9)"]} accent={C.ig} />
      {f < cardEnd && (
        <div style={{ position: "absolute", left: 200, width: 680, top: 470, height: 500, ...glass, borderTop: `10px solid ${C.geng}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, opacity: Math.min(1, g * 1.5) * interpolate(f, [phaseAt, cardEnd], [1, 0], clamp), scale: `${interpolate(g, [0, 1], [0.8, 1])}` }}>
          <Tile t="Gen.G" size={290} shine={wf(2)} />
          <div style={{ ...condTxt(96, C.goldDeep, { whiteSpace: "nowrap" }), opacity: f < wf(2) ? 0 : 1, scale: `${pulse(f, wf(2), 0.12)}` }}>Gen.G ÖNDE</div>
        </div>
      )}
      {f < phaseAt ? (
        <KHead top={296} size={110} toks={[{ t: "KÂĞIT", w: 0 }, { t: "ÜSTÜNDE", w: 1, hi: C.navy }]} />
      ) : (
        <>
          <KHead top={296} size={92} toks={[{ t: "AMA", w: 4, at: phaseAt, c: C.red }, { t: "IG'NİN", w: 5 }, { t: "ORMANCISI", w: 6, hi: C.ig }]} />
          <div style={{ position: "absolute", left: 60, width: 960, top: 410, height: 170, ...glass, borderLeft: `14px solid ${C.ig}`, display: "flex", alignItems: "center", gap: 26, padding: "0 28px", opacity: f < wf(6) - 2 ? 0 : Math.min(1, wei * 1.5), translate: `${(1 - wei) * -200}px 0px` }}>
            <Tile t="IG" size={128} />
            <div style={{ ...condTxt(128, C.navy), opacity: f < wf(7) - 2 ? 0 : 1, scale: `${pulse(f, wf(7), 0.14)}` }}>WEI</div>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
              <Img src={staticFile("img/jungle.png")} style={{ width: 86, height: 86 }} />
              <Pill bg={C.goldDeep} size={46}>ORMANCI</Pill>
            </div>
          </div>
          <div style={{ position: "absolute", left: 60, width: 960, top: 600, height: 420, ...glass, opacity: f < wf(8) - 2 ? 0 : Math.min(1, list * 1.5), scale: `${interpolate(list, [0, 1], [0.92, 1])}` }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 16, display: "flex", justifyContent: "center" }}>
              <Pill bg={C.navy} color={C.goldSoft} size={34}>ÇEYREK FİNAL · SON İKİ OYUN</Pill>
            </div>
            {champ("JAYCE", "3. OYUN", "Jayce", 60, wf(13) - 2, wf(10))}
            {champ("NAAFIRI", "4. OYUN", "Naafiri", 500, wf(15) - 2, wf(11))}
          </div>
          <Stamp text="RAKİBİ ŞAŞIRTMAYI SEVİYORLAR" color={C.red} at={wf(18)} size={46} rot={-3} solid from={1.12} style={{ left: 56, top: 1065, transformOrigin: "0% 50%" }} />
        </>
      )}
      <Flash at={phaseAt} max={0.2} />
    </AbsoluteFill>
  );
};

// 6 · question: TheShy and Rookie to the final, or Gen.G keeps going? (no prediction from us)
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btnAt = endWord(6, 12) - sceneStart(6);
  const btn = sp(f, btnAt, { damping: 10, stiffness: 200, mass: 0.6 });
  const chip = (t: string, at: number) => {
    const cs = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
    return <div key={t} style={{ padding: "8px 26px", borderRadius: 16, background: "#fff", border: `4px solid ${C.ig}`, ...condTxt(44, TEAMC.IG[1]), whiteSpace: "nowrap", opacity: f < at ? 0 : Math.min(1, cs * 1.5), scale: `${interpolate(cs, [0, 1], [0.5, 1])}` }}>{t}</div>;
  };
  const gIn = sp(f, wf(8) - 6);
  const iIn = sp(f, 2);
  const devam = sp(f, wf(9), { damping: 10, stiffness: 220, mass: 0.5 });
  return (
    <AbsoluteFill>
      <Bg art="Gnar" ghost="?" ghostInset={70} ghostStrong tint={["rgba(208,194,240,0.86)", "rgba(158,134,210,0.9)"]} accent={C.violet} />
      <KHead top={296} size={108} toks={[{ t: "FİNALE", w: 4, hi: C.navy }, { t: "KİM GİDER?", w: 5, c: C.red }]} />
      <div style={{ position: "absolute", left: 60, top: 430, width: 410, height: 470, ...glass, borderTop: `10px solid ${C.geng}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: f < wf(8) - 6 ? 0.45 : Math.min(1, gIn * 1.5), scale: `${f < wf(8) - 6 ? 0.96 : pulse(f, wf(8), 0.06)}` }}>
        <Tile t="Gen.G" size={220} shine={wf(8)} />
        <div style={condTxt(56, TEAMC["Gen.G"][1])}>Gen.G</div>
        <div style={{ height: 76, display: "flex", alignItems: "center" }}>
          <div style={{ padding: "8px 22px", borderRadius: 16, background: "#fff", border: `4px solid ${C.geng}`, ...condTxt(46, TEAMC["Gen.G"][1]), whiteSpace: "nowrap", opacity: f < wf(9) ? 0 : Math.min(1, devam * 1.5), scale: `${interpolate(devam, [0, 1], [0.5, 1])}` }}>SERİYE DEVAM?</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 610, top: 430, width: 410, height: 470, ...glass, borderTop: `10px solid ${C.ig}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: Math.min(1, iIn * 1.5), translate: `${(1 - iIn) * 300}px 0px` }}>
        <Tile t="IG" size={220} shine={8} />
        <div style={condTxt(56, TEAMC.IG[1])}>IG</div>
        <div style={{ height: 76, display: "flex", alignItems: "center", gap: 10 }}>
          {chip("THESHY", wf(1) - 2)}
          {chip("ROOKIE", wf(3) - 2)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 540 - 58, top: 590, width: 116, height: 116, borderRadius: 58, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(56, "#fff"), boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>VS</div>
      <div style={{ position: "absolute", left: 60, width: 560, top: 980, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < btnAt ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.04 * Math.sin((f - btnAt) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={condTxt(56, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

// 7 · follow + the match card again
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Aatrox" tint={["rgba(240,214,150,0.86)", "rgba(206,166,84,0.9)"]} accent={C.red} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 300, height: 160, borderRadius: 80, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 124, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={condTxt(114, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <MatchCard top={540} at={4} />
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7];
const ACCENT = ["#2F5FA8", C.gold, C.geng, C.ig, C.violet, C.ig, C.violet, C.red];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string, number?][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 800, y: 1155, size: 255, react: [[13, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 770, y: 1150, size: 265, flip: true },
  { pose: "sc_gosterme", x: 760, y: 1120, size: 295, flip: true, react: [[17, "sc_sasirma"]] },
  { pose: "sc_duruyor", x: 760, y: 1110, size: 300, flip: true, react: [[15, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 770, y: 1110, size: 300, flip: true, react: [[17, "sc_gulme"]] },
  { pose: "sc_duruyor", x: 770, y: 1110, size: 300, flip: true, react: [[18, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 700, y: 1085, size: 325, flip: true },
  { pose: "sc_selam", x: 310, y: 995, size: 420 },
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
  const enter = spring({ frame: local - (i === 0 ? -14 : WIPE), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const walk = since >= 0 && dx ? interpolate(local - since, [0, 20], [0, dx], clamp) : 0;
  const bob = Math.sin(f / 9) * 5;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x + walk, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: i > 0 && local < WIPE ? 0 : 1, transformOrigin: "50% 100%",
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
        if (f < B - WIPE || f > B + WIPE) return null;
        const x = interpolate(f, [B - WIPE, B + WIPE], [-1995, 1365], clamp); // band 1700 wide: fully covers the frame for about one frame only (G4)
        const col = ACCENT[k + 1];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", scale: k % 2 ? "-1 1" : undefined }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 1700, transform: "skewX(-16deg)", background: `linear-gradient(90deg, ${col}, ${col} 70%, ${C.gold})` }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 1700, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: C.gold, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- persistent broadcast bar (top, inside the safe area) ----------
const BAR: [number, string][] = [[0, "INVICTUS GAMING"], [1, "8 KASIM · 01:00 TR"], [2, "GEN.G'NİN YOLU"], [3, "IG'NİN YOLU"], [4, "23 EKİM · İLK TUR"], [5, "GEN.G – IG"], [6, "8 KASIM · 01:00 TR"]];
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
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>YARI FİNAL</div>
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
// kanal.json recete.sfx: short effects over the voice x0.5 (effects never cover the narration)
const TALK_MUL = 0.5;
const talkingAt = (frame: number) => lines.some((L) => frame / FPS >= L.start - 0.05 && frame / FPS <= L.end);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - WIPE, "gecis", 0.14]); // S9 final 2026-11-05: tight gaps put the swoosh on the first word
  out.push([absWord(0, 4), "pop", 0.25], [absWord(0, 7), "ding", 0.3], [absWord(0, 13), "vurgu", 0.3]);
  out.push([absWord(1, 1), "vurgu", 0.35], [absWord(1, 7) + 16, "ding", 0.3], [absWord(1, 10), "pop", 0.3], [absWord(1, 13), "vurgu", 0.3]);
  out.push([absWord(2, 3) + 2, "pop", 0.25], [absWord(2, 4) + 2, "pop", 0.25], [absWord(2, 5), "pop", 0.25], [absWord(2, 14), "vurgu", 0.35], [absWord(2, 17), "pop", 0.3]);
  out.push([absWord(3, 5), "pop", 0.3], [absWord(3, 6), "vurgu", 0.35], [absWord(3, 7) - 2, "pop", 0.25], [absWord(3, 15), "pop", 0.3]);
  out.push([absWord(4, 9), "pop", 0.3], [absWord(4, 13) - 2, "vurgu", 0.25]);
  for (let k = 0; k < 5; k++) out.push([absWord(4, 15) + k * 2, "pop", 0.2]);
  out.push([absWord(5, 4) - 2, "vurgu", 0.2], [absWord(5, 7) - 2, "pop", 0.3], [absWord(5, 13) - 2, "pop", 0.3], [absWord(5, 15) - 2, "pop", 0.3], [absWord(5, 18), "vurgu", 0.25]);
  out.push([endWord(6, 12), "click", 0.4]);
  out.push([sceneStart(7) + 2, "pop", 0.4]);
  return out.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v]);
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
        <Img src={staticFile("img/kapak.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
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
