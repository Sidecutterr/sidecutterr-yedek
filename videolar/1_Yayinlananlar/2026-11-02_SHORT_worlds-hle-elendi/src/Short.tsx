import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, lineStart, SHORT_FRAMES } from "./data";

// Sidecutterr Short · Worlds 2026 Swiss round 5: BLG 2-0 HLE, MSI champion HLE is out.
// Design = the "espor yayın paketi" standard (2026-10-29 HLE–G2 Short): kinetic headlines on word timings, team colour
// panels, VS split, counting scores, stamps, whip wipes, Ken Burns splash, mascot poses.
// Rules: mid-tone, nothing under y 1450, no channel name, real logos only (public/logo), every named team on screen,
// eliminated team = red cross drawn over its logo (G36), "ELENDİ" text never touches a logo.
// Facts on screen only: G1 41 min 19-18 (BLG-HLE), G2 32 min 14-3, ~10k gold, HLE 2-3 (TES W, Gen.G L, iG L, G2 W, BLG L),
// MSI final HLE 3-2 BLG, quarterfinal BLG–Dplus KIA.

const HAS_COVER = true; // public/kapak.png on the first 4 frames

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#3E4F69", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  hle: "#F47B20", hleDeep: "#D45A0A", blg: "#2387C0", blgDeep: "#165E8A", dk: "#16A894", dkDeep: "#0D6E62",
  green: "#1F9E55", red: "#E0322B", violet: "#7A4FD0",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const LOGO: Record<string, string | undefined> = { HLE: "hle.svg", BLG: "blg.png", DK: "dk.svg", TES: "tes.png", "Gen.G": "geng.svg", iG: "ig.png", G2: "g2.png" };
const FULL: Record<string, string> = { HLE: "Hanwha Life", BLG: "Bilibili Gaming", DK: "Dplus KIA", TES: "Top Esports", "Gen.G": "Gen.G", iG: "Invictus Gaming", G2: "G2 Esports" };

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

// ---------- background music (kanal.json recete.muzik: 0.06 while talking, 0.11 in gaps) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
// 0..1: is the narration speaking at time t (seconds), with soft ramps
const talkingAt = (t: number) => Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = talkingAt(t);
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

// Team logo tile. `out` = frame where the eliminated-team cross is drawn over the logo (G36): the logo stays readable,
// and no text ever sits on the tile.
const Tile: React.FC<{ t: string; size: number; shine?: number; out?: number }> = ({ t, size, shine, out }) => {
  const f = useCurrentFrame();
  const logo = LOGO[t];
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  const d1 = out === undefined ? 0 : interpolate(f - out, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const d2 = out === undefined ? 0 : interpolate(f - out - 4, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sw = 7.5;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: size * 0.22, overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.25)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)` }}>
        {logo ? (
          <Img src={staticFile(`logo/${logo}`)} style={{ width: size * (t === "HLE" ? 0.9 : 0.74), height: size * (t === "HLE" ? 0.9 : 0.74), objectFit: "contain" }} />
        ) : (
          <div style={{ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size * 0.36, color: C.navy }}>{t}</div>
        )}
        {d1 > 0 && <div data-qa-ignore style={{ position: "absolute", inset: 0, background: `rgba(225,228,234,${0.32 * d1})` }} />}
        <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
      </div>
      {out !== undefined && f >= out && (
        <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {[["M14 14L86 86", d1], ["M86 14L14 86", d2]].map(([d, p], k) => (
            <g key={k}>
              <path d={d as string} stroke="#fff" strokeWidth={sw + 4} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} />
              <path d={d as string} stroke={C.red} strokeWidth={sw} strokeLinecap="round" fill="none" strokeDasharray={102} strokeDashoffset={102 * (1 - (p as number))} opacity={0.93} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.26}px ${size * 0.7}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, boxShadow: "0 8px 20px rgba(11,31,58,0.18)", whiteSpace: "nowrap", ...style }}>{children}</div>
);

const Mark: React.FC<{ win: boolean; size: number; at: number }> = ({ win, size, at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 10, stiffness: 200, mass: 0.5 });
  const draw = interpolate(f - at, [2, 10], [0, 1], clamp);
  if (f < at) return <div style={{ width: size, height: size, flexShrink: 0, borderRadius: size * 0.24, border: "4px dashed rgba(11,31,58,0.25)" }} />;
  return (
    <div style={{ width: size, height: size, flexShrink: 0, borderRadius: size * 0.24, background: win ? C.green : C.red, display: "flex", alignItems: "center", justifyContent: "center", scale: `${s}`, boxShadow: `0 8px 18px ${win ? "rgba(31,158,85,0.4)" : "rgba(224,50,43,0.4)"}` }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
        <path d={win ? "M4 12.5l5 5L20 6.5" : "M6 6l12 12M18 6L6 18"} stroke="#fff" strokeWidth={3.8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={34} strokeDashoffset={34 * (1 - draw)} />
      </svg>
    </div>
  );
};

// stamp drops in from a small overscale (1.35x) so it never sweeps over a nearby logo while landing
const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -7, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [1.35, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.94)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px ${color}66`, ...style }}>{text}</div>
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

// number that counts up from 0 to `to` between frames at and at+dur
const Count: React.FC<{ to: number; at: number; dur?: number; style?: React.CSSProperties }> = ({ to, at, dur = 12, style }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f - at, [0, dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <span style={{ display: "inline-block", fontVariantNumeric: "tabular-nums", scale: `${pulse(f, at + dur, 0.18)}`, ...style }}>{v}</span>;
};

// a score appears with its final value (never counts through wrong intermediate scores); before `at` it only keeps its space
const Score: React.FC<{ v: number; at: number; style?: React.CSSProperties }> = ({ v, at, style }) => {
  const f = useCurrentFrame();
  const s = sp(f, at, { damping: 10, stiffness: 220, mass: 0.5 });
  return <span style={{ display: "inline-block", opacity: f < at ? 0 : Math.min(1, s * 2), scale: `${f < at ? 1 : interpolate(s, [0, 1], [1.6, 1])}`, ...style }}>{v}</span>;
};

const glass: React.CSSProperties = { background: "rgba(255,255,255,0.88)", border: "3px solid rgba(255,255,255,0.98)", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.24)" };
const cond = (size: number, color: string = C.navy, extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...extra });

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

// 0 · hook: "Temmuzda MSI'ı kazanan HLE, Worlds'e veda etti."
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const hit = wf(5);
  const shake = useShake([hit]);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Azir" pos="50% 20%" tint={["rgba(255,246,234,0.8)", "rgba(255,184,120,0.4)"]} accent={C.hle} />
      <KHead top={300} size={118} toks={[{ t: "MSI", at: -12, hi: C.goldDeep }, { t: "ŞAMPİYONU", at: -10 }, { br: true }, { t: "HLE", at: -8, hi: C.hle }, { t: "VEDA ETTİ", w: 5, c: C.red }]} />
      <div data-qa-ignore style={{ position: "absolute", left: 540 - 380, top: 720 - 380, width: 760, height: 760, borderRadius: 380, rotate: `${f * 0.6}deg`, background: "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.55) 0deg 7deg, rgba(255,255,255,0) 7deg 20deg)", WebkitMaskImage: "radial-gradient(circle, #000 25%, transparent 68%)" }} />
      <div data-qa-ignore style={{ position: "absolute", left: 540 - 250, top: 720 - 250, width: 500, height: 500, borderRadius: 250, background: `radial-gradient(circle, ${C.hle}66, ${C.hle}00 70%)`, scale: `${1 + 0.05 * Math.sin(f / 6)}` }} />
      <div style={{ position: "absolute", left: 540 - 160, top: 560, scale: `${interpolate(sp(f, 0), [0, 1], [1.12, 1]) * pulse(f, hit, 0.08)}` }}>
        <Tile t="HLE" size={320} shine={6} out={hit} />
      </div>
      <Ring at={hit} x={540} y={720} color={C.red} r={520} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(4), [0, 6], [0, 1], clamp), translate: `0px ${interpolate(f - wf(4), [0, 8], [20, 0], clamp)}px` }}>
        <Pill bg={C.navy} color={C.goldSoft} size={40}>WORLDS 2026</Pill>
      </div>
      <Stamp text="ELENDİ" color={C.red} at={hit} size={110} rot={-5} solid style={{ left: 330, top: 1035 }} />
      <Flash at={hit} max={0.35} />
    </AbsoluteFill>
  );
};

// 1 · rival is BLG; MSI final HLE 3-2 BLG
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const board = sp(f, wf(4) - 4, { damping: 14, stiffness: 130, mass: 0.8 });
  const corner = (k: number): React.CSSProperties => ({ position: "absolute", width: 70, height: 70, borderColor: C.goldDeep, borderStyle: "solid", borderWidth: 0, ...(k < 2 ? { top: 500 } : { top: 930 }), ...(k % 2 ? { right: 40, borderRightWidth: 8 } : { left: 40, borderLeftWidth: 8 }), ...(k < 2 ? { borderTopWidth: 8 } : { borderBottomWidth: 8 }) });
  const shake = useShake([wf(11)], 10);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Sylas" pos="50% 30%" sepia ghost="MSI" tint={["rgba(255,248,232,0.8)", "rgba(232,200,140,0.4)"]} accent={C.gold} />
      <KHead top={300} size={112} toks={[{ t: "RAKİP", w: 0 }, { t: "TANIDIK:", w: 1 }, { t: "BLG", w: 4, hi: C.blg }]} />
      {[0, 1, 2, 3].map((k) => <div key={k} data-qa-ignore style={{ ...corner(k), opacity: board }} />)}
      <div style={{ position: "absolute", left: 80, width: 920, top: 520, height: 390, ...glass, opacity: f < wf(4) - 4 ? 0 : Math.min(1, board * 1.5), scale: `${interpolate(board, [0, 1], [0.9, 1])}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(5), [-2, 4], [0, 1], clamp) }}>
          <Pill bg={C.navy} color={C.goldSoft} size={32}>MSI 2026 FİNALİ · TEMMUZ</Pill>
        </div>
        <div style={{ position: "absolute", left: 40, top: 110, width: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="HLE" size={180} shine={wf(7)} />
          <div style={cond(44, C.hleDeep)}>HLE</div>
        </div>
        <div style={{ position: "absolute", right: 40, top: 110, width: 210, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tile t="BLG" size={180} shine={wf(4) + 2} />
          <div style={cond(44, C.blgDeep)}>BLG</div>
        </div>
        <div style={{ position: "absolute", left: 250, width: 420, top: 130, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...cond(170) }}>
          <Score v={3} at={wf(9)} style={{ color: C.hleDeep }} />
          <span style={{ color: C.gold }}>-</span>
          <Score v={2} at={wf(9)} style={{ color: C.blgDeep }} />
        </div>
      </div>
      <Stamp text="HLE KAZANMIŞTI" color={C.green} at={wf(11)} size={58} rot={-5} style={{ left: 90, top: 975 }} />
    </AbsoluteFill>
  );
};

// 2 · both 2-2: winner to quarterfinal, loser home
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const bandA = interpolate(f - wf(7), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bandB = interpolate(f - wf(10), [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = useShake([wf(10)], 12);
  const band = (p: number, top: number, col: string, col2: string, a: string, b: string, bAt: number): React.ReactNode => (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: 120, borderRadius: 26, background: `linear-gradient(90deg, ${col}, ${col2})`, clipPath: `inset(0 ${(1 - p) * 100}% 0 0 round 26px)`, boxShadow: `0 20px 40px ${col}55`, display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 46 }}>
      <div style={cond(64, "#fff", { letterSpacing: 2 })}>{a}</div>
      <div style={cond(44, "#fff", { marginTop: 4, opacity: interpolate(f - bAt, [-4, 2], [0, 1], clamp) })}>{b}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Gnar" ghost="2-2" tint={["rgba(255,245,238,0.8)", "rgba(245,180,160,0.4)"]} accent={C.red} />
      <KHead top={300} size={116} toks={[{ t: "İKİ TAKIM DA", w: 0 }, { t: "2-2", w: 3, hi: C.navy }]} />
      {["HLE", "BLG"].map((t, k) => {
        const s = sp(f, 3 + k * 4);
        return (
          <div key={t} style={{ position: "absolute", top: 470, left: k === 0 ? 60 : 555, width: 465, height: 320, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 80}px`, borderTop: `10px solid ${t === "HLE" ? C.hle : C.blg}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Tile t={t} size={140} />
              <div style={cond(120, C.navy, { scale: `${pulse(f, wf(3), 0.15)}` })}>2-2</div>
            </div>
            <div style={cond(46)}>{FULL[t]}</div>
          </div>
        );
      })}
      {band(bandA, 815, C.green, "#2DB86A", "KAZANAN", "ÇEYREK FİNALE", wf(8))}
      {band(bandB, 950, C.red, "#F0563E", "KAYBEDEN", "EVİNE", wf(11))}
      <Flash at={wf(10)} max={0.25} color="#FFD9D2" />
    </AbsoluteFill>
  );
};

// 3 · game 1: 41 minutes, HLE close to winning, took Baron, went into BLG's base
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const meter = interpolate(f - wf(8), [0, 20], [0, 0.9], { ...clamp, easing: Easing.out(Easing.cubic) });
  const a = sp(f, wf(11) - 3);
  const b = sp(f, wf(13) - 3);
  const arrow = interpolate(f - wf(14), [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Kaisa" tint={["rgba(255,244,236,0.8)", "rgba(250,196,150,0.4)"]} accent={C.hle} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 300, height: 110, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Pill bg={C.navy} color={C.goldSoft} size={56} style={{ opacity: sp(f, 1), scale: `${pulse(f, wf(1), 0.1)}` }}>1. OYUN</Pill>
        <div style={{ ...glass, borderRadius: 26, padding: "8px 30px", display: "flex", alignItems: "baseline", gap: 14, opacity: interpolate(f - wf(2), [-3, 2], [0, 1], clamp) }}>
          <Count to={41} at={wf(2)} dur={14} style={cond(96, C.navy)} />
          <div style={cond(52, C.muted)}>DK</div>
        </div>
      </div>
      <KHead top={455} size={80} toks={[{ t: "HLE", w: 7, hi: C.hle }, { t: "KAZANMAYA", w: 8 }, { t: "ÇOK YAKIN", w: 9, c: C.hleDeep }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 580, height: 74, ...glass, borderRadius: 40, padding: 10, opacity: interpolate(f - wf(8), [-3, 2], [0, 1], clamp) }}>
        <div style={{ width: `${meter * 100}%`, height: "100%", borderRadius: 30, background: `linear-gradient(90deg, ${C.hleDeep}, ${C.hle}, #FFB070)`, boxShadow: `0 0 20px ${C.hle}88` }} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 690, height: 160, ...glass, display: "flex", alignItems: "center", gap: 28, paddingLeft: 26, borderLeft: `14px solid ${C.violet}`, opacity: f < wf(11) - 3 ? 0 : Math.min(1, a * 1.5), translate: `${(1 - a) * -300}px 0px` }}>
        <Tile t="HLE" size={110} />
        <div style={cond(84, C.violet)}>BARON</div>
        <Pill bg={C.violet} size={44}>ALINDI</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 875, height: 160, ...glass, display: "flex", alignItems: "center", gap: 22, paddingLeft: 26, borderLeft: `14px solid ${C.blg}`, opacity: f < wf(13) - 3 ? 0 : Math.min(1, b * 1.5), translate: `${(1 - b) * 300}px 0px` }}>
        <Tile t="HLE" size={110} />
        <svg width={90} height={50} viewBox="0 0 90 50">
          <path d="M5 25H70M52 8l20 17-20 17" stroke={C.navy} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - arrow)} />
        </svg>
        <Tile t="BLG" size={110} shine={wf(13)} />
        <div style={cond(64)}>ÜSSÜNE GİRDİ</div>
      </div>
    </AbsoluteFill>
  );
};

// 4 · last fight: BLG jungler Xun breaks HLE's formation, knight's Orianna ult right in the middle
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const a = sp(f, wf(3) - 3);
  const b = sp(f, wf(6) - 3);
  const c = sp(f, wf(9) - 3);
  const ult = sp(f, wf(12) - 2, { damping: 9, stiffness: 220, mass: 0.6 });
  const shake = useShake([wf(8), wf(14)], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Orianna" pos="50% 20%" tint={["rgba(240,246,255,0.78)", "rgba(160,190,235,0.4)"]} accent={C.blg} />
      <KHead top={300} size={104} toks={[{ t: "AMA", w: 0, c: C.red }, { t: "SON SAVAŞTA", w: 1 }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 430, height: 170, ...glass, display: "flex", alignItems: "center", gap: 26, paddingLeft: 26, borderLeft: `14px solid ${C.blg}`, opacity: f < wf(3) - 3 ? 0 : Math.min(1, a * 1.5), translate: `${(1 - a) * -300}px 0px` }}>
        <Tile t="BLG" size={120} shine={wf(3)} />
        <div style={cond(96, C.blgDeep, { scale: `${pulse(f, wf(5), 0.12)}` })}>Xun</div>
        <Pill bg={C.navy} color={C.goldSoft} size={38} style={{ opacity: interpolate(f - wf(4), [-3, 2], [0, 1], clamp) }}>
          <Img src={staticFile("img/jungle.png")} style={{ width: 46, height: 46 }} />
          ORMANCI
        </Pill>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 620, height: 130, ...glass, display: "flex", alignItems: "center", gap: 24, paddingLeft: 26, borderLeft: `14px solid ${C.hle}`, opacity: f < wf(6) - 3 ? 0 : Math.min(1, b * 1.5), translate: `${(1 - b) * 300}px 0px` }}>
        <Tile t="HLE" size={96} />
        <div style={cond(62)}>DİZİLİŞ</div>
        <Stamp text="DAĞILDI" color={C.red} at={wf(8)} size={56} rot={-4} style={{ position: "relative" }} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 770, height: 280, ...glass, display: "flex", alignItems: "center", gap: 30, paddingLeft: 30, borderLeft: `14px solid ${C.violet}`, opacity: f < wf(9) - 3 ? 0 : Math.min(1, c * 1.5), translate: `0px ${(1 - c) * 80}px` }}>
        <Img src={staticFile("img/Orianna_ikon.png")} style={{ width: 200, height: 200, borderRadius: 24, border: `6px solid ${C.gold}`, boxShadow: "0 12px 26px rgba(11,31,58,0.3)", scale: `${pulse(f, wf(11), 0.1)}` }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Tile t="BLG" size={64} />
            <div style={cond(64, C.blgDeep)}>knight</div>
          </div>
          <div style={cond(76, C.violet, { opacity: interpolate(f - wf(11), [-3, 2], [0, 1], clamp) })}>Orianna</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: f < wf(12) - 2 ? 0 : 1, scale: `${interpolate(ult, [0, 1], [0.6, 1])}`, transformOrigin: "left center" }}>
            <Img src={staticFile("img/Orianna_R.png")} style={{ width: 72, height: 72, borderRadius: 12, border: `4px solid ${C.gold}` }} />
            <Pill bg={C.gold} color={C.navy} size={38}>ULTİ · TAM ORTAYA</Pill>
          </div>
        </div>
      </div>
      <Ring at={wf(14)} x={240} y={910} color={C.violet} r={380} />
      <Flash at={wf(14)} max={0.3} color="#E9DEFF" />
    </AbsoluteFill>
  );
};

// 5 · BLG takes down all five and turns the game (game 1: BLG 19-18, 41 min)
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const board = sp(f, wf(5) - 4);
  return (
    <AbsoluteFill>
      <Bg art="Aatrox" ghost="5/5" tint={["rgba(240,246,255,0.8)", "rgba(150,190,235,0.4)"]} accent={C.blg} />
      <KHead top={300} size={108} toks={[{ t: "BLG", w: 0, hi: C.blg }, { t: "5 OYUNCUYU", w: 1 }, { br: true }, { t: "DA İNDİRDİ", w: 4, c: C.red }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 560, height: 160, ...glass, display: "flex", alignItems: "center", gap: 20, paddingLeft: 24 }}>
        <Tile t="HLE" size={112} />
        {[0, 1, 2, 3, 4].map((k) => <Mark key={k} win={false} size={118} at={wf(1) + k * 3} />)}
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 750, height: 250, ...glass, opacity: f < wf(5) - 4 ? 0 : Math.min(1, board * 1.5), scale: `${interpolate(board, [0, 1], [0.9, 1])}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 16, display: "flex", justifyContent: "center" }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>1. OYUN · 41 DK · ÖLDÜRME</Pill>
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 86, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Tile t="BLG" size={130} />
          <div style={{ display: "flex", alignItems: "center", gap: 22, ...cond(120) }}>
            <Score v={19} at={wf(5)} style={{ color: C.blgDeep }} />
            <span style={{ color: C.gold }}>-</span>
            <Score v={18} at={wf(5)} style={{ color: C.hleDeep }} />
          </div>
          <Tile t="HLE" size={130} />
        </div>
      </div>
      <Stamp text="OYUNU ÇEVİRDİ" color={C.blg} at={wf(6)} size={60} rot={-5} solid style={{ left: 70, top: 1040 }} />
    </AbsoluteFill>
  );
};

// 6 · game 2: BLG 10k gold ahead, 32 min, 14-3
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const gold = sp(f, wf(5) - 3);
  const card = sp(f, wf(11) - 3);
  const shake = useShake([wf(17)], 16);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Xayah" ghost="2-0" tint={["rgba(240,246,255,0.8)", "rgba(150,190,235,0.4)"]} accent={C.blg} />
      <KHead top={300} size={108} toks={[{ t: "2. OYUN", w: 0, hi: C.navy }, { t: "ÇABUK BİTTİ", w: 3 }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 450, height: 170, borderRadius: 30, overflow: "hidden", background: `linear-gradient(100deg, ${C.gold}, #F3C76A)`, border: "5px solid #fff", boxShadow: "0 22px 44px rgba(185,133,42,0.35)", display: "flex", alignItems: "center", gap: 26, paddingLeft: 26, clipPath: `inset(0 ${(1 - gold) * 100}% 0 0 round 30px)` }}>
        <Tile t="BLG" size={116} shine={wf(5)} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <span style={cond(104, C.navy)}>+<Count to={10} at={wf(6)} dur={10} /> BİN</span>
          <span style={cond(58, C.navy, { opacity: interpolate(f - wf(8), [-3, 2], [0, 1], clamp) })}>ALTIN</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 650, height: 300, ...glass, display: "flex", alignItems: "center", opacity: f < wf(11) - 3 ? 0 : Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 70}px` }}>
        <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, borderRight: "3px solid rgba(11,31,58,0.12)" }}>
          <div style={cond(40, C.muted)}>SÜRE</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <Count to={32} at={wf(11)} dur={12} style={cond(120)} />
            <span style={cond(50, C.muted)}>DK</span>
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: interpolate(f - wf(14), [-4, 2], [0, 1], clamp) }}>
          <div style={cond(40, C.muted)}>ÖLDÜRME</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Tile t="BLG" size={92} />
            <Score v={14} at={wf(14)} style={cond(120, C.blgDeep)} />
            <span style={cond(100, C.gold)}>-</span>
            <Score v={3} at={wf(14)} style={cond(120, C.hleDeep)} />
            <Tile t="HLE" size={92} />
          </div>
        </div>
      </div>
      <Stamp text="BLG KAZANDI · 2-0" color={C.green} at={wf(17)} size={64} rot={-5} solid style={{ left: 70, top: 995 }} />
      <Flash at={wf(17)} max={0.35} />
    </AbsoluteFill>
  );
};

// 7 · HLE finishes 2-3; MSI champion leaves before the quarterfinal
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const rows: [boolean, string][] = [[true, "TES"], [false, "Gen.G"], [false, "iG"], [true, "G2"], [false, "BLG"]];
  const out = wf(7);
  const big = sp(f, out - 8);
  const shake = useShake([out + 4], 14);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Leona" sepia ghost="2-3" tint={["rgba(255,247,236,0.8)", "rgba(240,190,150,0.4)"]} accent={C.red} />
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", alignItems: "center", gap: 24, opacity: sp(f, 1), translate: `${(1 - sp(f, 1)) * -60}px 0px` }}>
        <Tile t="HLE" size={110} shine={3} />
        <div style={cond(84)}>HANWHA LIFE</div>
        <div style={{ padding: "4px 26px", borderRadius: 20, background: C.red, ...cond(88, "#fff"), opacity: interpolate(f - wf(2), [-3, 2], [0, 1], clamp), scale: `${pulse(f, wf(2), 0.15)}` }}>2-3</div>
      </div>
      {rows.map(([won, t], j) => {
        const at = wf(1) + j * 5;
        const s = sp(f, at - 2);
        return (
          <div key={t} style={{ position: "absolute", left: 60, width: 570, top: 445 + j * 98, height: 86, ...glass, borderRadius: 22, display: "flex", alignItems: "center", gap: 16, paddingLeft: 14, opacity: f < at - 2 ? 0 : Math.min(1, s * 1.5), translate: `${(1 - s) * -200}px 0px` }}>
            <Mark win={won} size={58} at={at + 2} />
            <Tile t={t} size={64} />
            <div style={cond(42)}>{FULL[t]}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 690, top: 470, opacity: f < out - 8 ? 0 : Math.min(1, big * 1.5), scale: `${interpolate(big, [0, 1], [0.7, 1]) * pulse(f, out + 4, 0.06)}` }}>
        <Tile t="HLE" size={310} out={out} />
      </div>
      <Ring at={out + 4} x={845} y={625} color={C.red} r={420} />
      <div style={{ position: "absolute", left: 690, width: 310, top: 790, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(8), [-3, 2], [0, 1], clamp) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={30}>MSI ŞAMPİYONU</Pill>
      </div>
      <Stamp text="ELENDİ" color={C.red} at={wf(11)} size={72} rot={-5} solid style={{ left: 735, top: 860 }} />
      <KHead top={985} size={74} toks={[{ t: "ÇEYREK FİNALİ", w: 9 }, { t: "GÖREMEDEN", w: 11, c: C.red }]} />
      <Flash at={out + 4} max={0.3} color="#FFD9D2" />
    </AbsoluteFill>
  );
};

// 8 · BLG got revenge; quarterfinal opponent Dplus KIA (split VS)
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const a = sp(f, 0, { damping: 15, stiffness: 120, mass: 0.8 });
  const b = sp(f, wf(7) - 4, { damping: 15, stiffness: 120, mass: 0.8 });
  const vs = sp(f, wf(7) + 3, { damping: 9, stiffness: 220, mass: 0.6 });
  const shake = useShake([wf(7) + 3], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg art="Ezreal" tint={["rgba(238,244,255,0.8)", "rgba(150,190,240,0.4)"]} accent={C.blg} />
      <KHead top={300} size={108} toks={[{ t: "BLG", w: 0, hi: C.blg }, { t: "RÖVANŞI", w: 2 }, { t: "ALDI", w: 3, c: C.green }]} />
      <div style={{ position: "absolute", left: 60, top: 470, width: 960, height: 440, borderRadius: 34, overflow: "hidden", boxShadow: "0 26px 56px rgba(11,31,58,0.28)", background: "rgba(255,255,255,0.5)" }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 55% 0, 45% 100%, 0 100%)", background: `linear-gradient(150deg, ${C.blg}, ${C.blgDeep})`, translate: `${(1 - a) * -1000}px 0px` }}>
          <div style={{ position: "absolute", left: 0, width: 450, top: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <Tile t="BLG" size={200} shine={6} />
            <div style={cond(58, "#fff")}>BLG</div>
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)", background: `linear-gradient(150deg, ${C.dk}, ${C.dkDeep})`, translate: `${(1 - b) * 1000}px 0px`, opacity: f < wf(7) - 4 ? 0 : 1 }}>
          <div style={{ position: "absolute", left: 510, width: 450, top: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <Tile t="DK" size={200} shine={wf(7) + 6} />
            <div style={cond(58, "#fff")}>Dplus KIA</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 480 - 80, top: 220 - 80, width: 160, height: 160, borderRadius: 80, background: `linear-gradient(145deg, ${C.gold}, ${C.goldDeep})`, border: "6px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", ...cond(78, "#fff"), scale: `${interpolate(vs, [0, 1], [2.2, 1])}`, opacity: Math.min(1, vs * 2), boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>VS</div>
      </div>
      <Ring at={wf(7) + 3} x={540} y={690} color={C.gold} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 950, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(4), [-2, 4], [0, 1], clamp), scale: `${pulse(f, wf(4), 0.12)}` }}>
        <Pill bg={C.gold} color={C.navy} size={50}>ÇEYREK FİNAL</Pill>
      </div>
    </AbsoluteFill>
  );
};

// 9 · question: will BLG get past Dplus KIA too?
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const a = sp(f, wf(1) - 2);
  const b = sp(f, wf(4) - 2);
  const btn = sp(f, wf(9) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const card = (s: number, dir: number): React.CSSProperties => ({ opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * 500 * dir}px 0px` });
  return (
    <AbsoluteFill>
      <Bg art="Jinx" ghost="?" tint={["rgba(246,240,255,0.8)", "rgba(220,180,235,0.4)"]} accent={C.violet} />
      <KHead top={300} size={130} toks={[{ t: "SİZCE?", w: 0, hi: C.navy }]} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 470, height: 200, ...glass, borderLeft: `16px solid ${C.blg}`, display: "flex", alignItems: "center", gap: 30, paddingLeft: 30, ...card(a, -1) }}>
        <Tile t="BLG" size={140} shine={wf(1) + 4} />
        <div style={cond(76, C.navy, { lineHeight: 1 })}>
          <div>BLG BU</div>
          <div style={{ color: C.blgDeep }}>FORMLA</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, width: 960, top: 700, height: 200, ...glass, borderRight: `16px solid ${C.dk}`, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 30, paddingRight: 30, ...card(b, 1) }}>
        <div style={cond(70, C.navy, { lineHeight: 1, textAlign: "right" })}>
          <div>DPLUS KIA'YI DA</div>
          <div style={{ color: C.dkDeep }}>GEÇER Mİ?</div>
        </div>
        <Tile t="DK" size={140} shine={wf(4) + 4} />
      </div>
      <div style={{ position: "absolute", left: 60, width: 520, top: 960, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(9) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.04 * Math.sin((f - wf(9)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={cond(56, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
    </AbsoluteFill>
  );
};

// 10 · follow + series result
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const btn = sp(f, 2, { damping: 9, stiffness: 200, mass: 0.6 });
  const card = sp(f, 8);
  const sh = interpolate(f, [12, 34], [-300, 1300], clamp);
  return (
    <AbsoluteFill>
      <Bg art="Yone" tint={["rgba(255,248,236,0.8)", "rgba(240,190,140,0.4)"]} accent={C.red} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 300, height: 170, borderRadius: 85, overflow: "hidden", background: `linear-gradient(120deg, ${C.red}, #F25B3A)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(224,50,43,0.4)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 130, color: "#fff", lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={cond(120, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
      <div style={{ position: "absolute", left: 120, width: 840, top: 510, height: 340, ...glass, padding: "22px 40px", opacity: Math.min(1, card * 1.5), translate: `0px ${(1 - card) * 60}px` }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={30}>İSVİÇRE · 5. TUR</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "0 20px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="BLG" size={150} />
            <Pill bg={C.green} size={26}>ÇEYREK FİNAL</Pill>
          </div>
          <div style={{ ...cond(130), marginTop: 20 }}>2-0</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Tile t="HLE" size={150} out={-20} />
            <Pill bg={C.red} size={26}>ELENDİ</Pill>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
const ACCENT = [C.hle, C.gold, C.red, C.hle, C.violet, C.blg, C.blg, C.red, C.blg, C.violet, C.red];
const BAR = ["BLG – HLE", "MSI FİNALİ", "ELEME MAÇI", "1. OYUN", "1. OYUN", "1. OYUN", "2. OYUN", "HLE · 2-3", "ÇEYREK FİNAL", "ÇEYREK FİNAL", "BLG 2-0 HLE"];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
// every spot sits below the scene's content (y ≥ 1090) or beside it, never on text
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string, number?][] };
const MASCOT: MK[] = [
  { pose: "sc_duruyor", x: 20, y: 1104, size: 300, react: [[5, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 720, y: 1064, size: 340, flip: true },
  { pose: "sc_duruyor", x: 790, y: 1080, size: 290 },
  { pose: "sc_duruyor", x: 740, y: 1054, size: 330, react: [[11, "sc_sasirma"]] },
  { pose: "sc_gosterme", x: 760, y: 1064, size: 320, flip: true, react: [[14, "sc_sasirma"]] },
  { pose: "sc_sasirma", x: 760, y: 1074, size: 310 },
  { pose: "sc_duruyor", x: 760, y: 1074, size: 310, react: [[17, "sc_sasirma"]] },
  { pose: "sc_sirt", x: 790, y: 1114, size: 290 },
  { pose: "sc_gosterme", x: 20, y: 1054, size: 340 },
  { pose: "sc_gosterme", x: 630, y: 1025, size: 385, flip: true },
  { pose: "sc_selam", x: 265, y: 860, size: 550 },
];

const sceneAt = (f: number) => {
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  return i;
};

const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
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
const TopBar: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f);
  let first = i;
  while (first > 0 && BAR[first - 1] === BAR[i]) first--;
  const changeAt = first === 0 ? -12 : sceneStart(first);
  const s = spring({ frame: f - changeAt, fps: FPS, config: { damping: 14, stiffness: 160 } });
  const prog = f / SHORT_FRAMES;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206, height: 58, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2 }}>WORLDS 2026</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "rgba(255,255,255,0.9)", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>İSVİÇRE · 5. TUR</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, whiteSpace: "nowrap", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[i]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(11,31,58,0.14)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${C.gold}, ${C.blg})` }} />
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
// user 2026-11-02: effects cut into the voice → 0.5 when they land on speech, 0.7 only in gaps
const sfxGain = (frame: number) => (talkingAt(frame / FPS) > 0.5 ? 0.5 : 0.7);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - 6, "gecis", 0.45]);
  out.push([absWord(0, 5), "carpi", 0.5], [absWord(0, 5) + 2, "vurgu", 0.4]);
  out.push([absWord(1, 4), "pop", 0.35], [absWord(1, 10) + 8, "ding", 0.4], [absWord(1, 11), "vurgu", 0.35]);
  out.push([absWord(2, 7), "pop", 0.35], [absWord(2, 10), "vurgu", 0.4]);
  out.push([absWord(3, 11) - 3, "pop", 0.35], [absWord(3, 13) - 3, "pop", 0.35]);
  out.push([absWord(4, 3) - 3, "pop", 0.3], [absWord(4, 8), "vurgu", 0.4], [absWord(4, 9) - 3, "pop", 0.3], [absWord(4, 14), "vurgu", 0.45]);
  for (let k = 0; k < 5; k++) out.push([absWord(5, 1) + k * 3, "tik", 0.35]);
  out.push([absWord(5, 6), "vurgu", 0.4]);
  out.push([absWord(6, 5) - 3, "pop", 0.35], [absWord(6, 11) - 3, "pop", 0.3], [absWord(6, 17), "vurgu", 0.45]);
  out.push([absWord(7, 7), "carpi", 0.5], [absWord(7, 11), "vurgu", 0.35]);
  out.push([absWord(8, 7) + 3, "vurgu", 0.45]);
  out.push([absWord(9, 1) - 2, "pop", 0.3], [absWord(9, 4) - 2, "pop", 0.3], [absWord(9, 9), "click", 0.4]);
  out.push([sceneStart(10) + 2, "pop", 0.4]);
  return out;
};

// ElevenLabs arena cheer at the moment HLE is out (BLG wins game 2): 0.15 s in, hold ~2.5 s, 1.6 s fade.
// user 2026-11-02 ("too loud, cuts my voice"): kept at least ~12 dB under the narration
const ARENA_AT = () => absWord(6, 17);
const ARENA = { talk: 0.04, gap: 0.06 }; // measured: ~12.8 dB under the narration in the 3 s after the cheer starts
const arenaVol = (f: number) => {
  const level = ARENA.gap - (ARENA.gap - ARENA.talk) * talkingAt((ARENA_AT() + f) / FPS);
  return level * interpolate(f, [0, 4.5, 4.5 + 75, 4.5 + 75 + 48], [0, 1, 1, 0], clamp);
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
    <Sequence from={ARENA_AT()} durationInFrames={130} layout="none">
      <Audio src={staticFile("sfx/elevenlabs_arena_coskusu_1.mp3")} volume={arenaVol} />
    </Sequence>
    {sfxList().map(([at, name, vol], k) => (
      <Sequence key={`sfx${k}`} from={Math.max(0, at)} durationInFrames={45} layout="none">
        <Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol * sfxGain(at)} />
      </Sequence>
    ))}
    <QAProbe />
  </AbsoluteFill>
);

export const SCENE_COUNT = SCENES.length;
export const LINE_COUNT = lines.length;
