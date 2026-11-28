import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { QAProbe } from "./QAProbe";
import { FPS, lines, SHORT_FRAMES } from "./data";

// CS2 legendary match: Aurora 3-2 Legacy, PGL Masters Bucharest 2025 final (1 Nov 2025). Nuke decider: 8-11 down, last five rounds, 13-11.
// Esports broadcast package (kurgu_lol.md) with our own drawings only: no match footage, no Valve map art, no splash.
// Map names, score tables and the round bar are drawn here. Round order before 8-11 is not in any source, so the first 19 rounds
// stay one neutral block; only the last five rounds (all Aurora, 8-11 -> 13-11) are drawn one by one.
// Rules kept: mid-tone (not dark, not white), nothing under y 1450, no channel name, logos only from public/logo,
// the losing team = red cross on its logo, text outside the logo (G36).

const HAS_COVER = true; // cover comes with the final
const COVER_FILE = "img/kapak.jpg";

const { fontFamily: SANS } = loadMontserrat("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: COND } = loadBarlow("italic", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });
loadBarlow("normal", { weights: ["700", "800", "900"], subsets: ["latin", "latin-ext"] });

const C = {
  navy: "#0B1F3A", muted: "#4A5A73", gold: "#E2B04A", goldDeep: "#B9852A", goldSoft: "#FFF1CC",
  aur: "#10B8AD", aurDeep: "#0A7F78", leg: "#E8A50C", legDeep: "#A86F00",
  red: "#E0322B", neutral: "#B8C2D0", trRed: "#E30A17",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// real logos: Kanal/varliklar/takim_logolari/KAYNAK.md (Liquipedia commons)
const LOGO: Record<string, string> = { AUR: "aurora.png", LEG: "legacy.png", EF: "ef.png", FUT: "fut.png" };
const TEAMC: Record<string, [string, string]> = { AUR: [C.aur, C.aurDeep], LEG: [C.leg, C.legDeep] };

// ---------- timing helpers (everything follows public/timeline.json, so the final voice re-times itself) ----------
const N = 9;
const sceneStart = (i: number) => (i === 0 ? 0 : Math.round(lines[i - 1].end * FPS) + 6);
const sceneEnd = (i: number) => (i + 1 < N ? sceneStart(i + 1) : SHORT_FRAMES);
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

// ---------- background music (kanal.json recete.muzik) ----------
const MUSIC = { talk: 0.06, gap: 0.11, ramp: 0.35, fade: 1.2 };
const musicVol = (f: number) => {
  const t = f / FPS;
  const talking = Math.max(0, ...lines.map((L) => interpolate(t, [L.start - MUSIC.ramp, L.start, L.end, L.end + MUSIC.ramp], [0, 1, 1, 0], clamp)));
  const edge = interpolate(t, [0, MUSIC.fade, SHORT_FRAMES / FPS - MUSIC.fade, SHORT_FRAMES / FPS], [0, 1, 1, 0], clamp);
  return (MUSIC.gap - (MUSIC.gap - MUSIC.talk) * talking) * edge;
};

// ---------- background: espor yayın paketi layers without a splash: team-colour gradient + our own "radar" drawing
// (rings + crosshair, slowly turning) + accent slab + moving stripes + light leak + ghost word. Mid-tone, white titles read.
const TINT: Record<string, { g: [string, string]; accent: string }> = {
  aur: { g: ["#2EC2B7", "#0E8A83"], accent: "#FFE7A8" },
  leg: { g: ["#E9AE2E", "#B87A0E"], accent: "#FFF3CF" },
  split: { g: ["#22B4AA", "#C98A12"], accent: "#FFE7A8" },
};
const Bg: React.FC<{ mode: "aur" | "leg" | "split"; ghost?: string; ghostAt?: number }> = ({ mode, ghost, ghostAt = 0 }) => {
  const f = useCurrentFrame();
  const { g, accent } = TINT[mode];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(170deg, ${g[0]} 0%, ${g[0]} 30%, ${g[1]} 78%, ${g[1]} 100%)` }}>
      <svg data-qa-ignore width={1600} height={1600} viewBox="-800 -800 1600 1600" style={{ position: "absolute", left: -260, top: 160, rotate: `${f * 0.12}deg`, opacity: 0.22 }}>
        {[180, 320, 460, 600, 740].map((r) => <circle key={r} r={r} fill="none" stroke="#fff" strokeWidth={r === 460 ? 6 : 3} />)}
        <path d="M-780 0H-120M120 0H780M0 -780V-120M0 120V780" stroke="#fff" strokeWidth={5} />
        {Array.from({ length: 24 }, (_, k) => <path key={k} d="M0 -740V-700" stroke="#fff" strokeWidth={4} transform={`rotate(${k * 15})`} />)}
      </svg>
      <div data-qa-ignore style={{ position: "absolute", left: -400, top: 1180, width: 2000, height: 520, rotate: "-9deg", background: `linear-gradient(90deg, ${accent}00, ${accent}33 40%, ${accent}55)`, translate: `${interpolate(f, [0, 160], [-60, 60])}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", inset: -200, backgroundImage: "repeating-linear-gradient(115deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 3px, transparent 3px, transparent 54px)", translate: `${(f * 2.2) % 59}px 0px` }} />
      <div data-qa-ignore style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: interpolate(f, [0, 160], [-380, -200]), top: -260, background: "radial-gradient(circle, rgba(255,230,170,0.5), rgba(255,230,170,0) 70%)", mixBlendMode: "screen" }} />
      {ghost && f >= ghostAt && (
        <div data-qa-ignore style={{ position: "absolute", top: 1195, height: 245, left: ghost === "2-2" ? 72 : 30, display: "flex", alignItems: "center", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 235, lineHeight: 1, whiteSpace: "nowrap", color: "rgba(255,255,255,0.14)", WebkitTextStroke: `4px ${accent}AA`, rotate: "-4deg", translate: `${interpolate(f - ghostAt, [0, 160], [-40, 0], clamp)}px 0px`, opacity: interpolate(f - ghostAt, [0, 10], [0, 1], clamp) }}>{ghost}</div>
      )}
      <div data-qa-ignore style={{ position: "absolute", width: 700, height: 700, borderRadius: 350, left: interpolate(f, [0, 160], [700, 600]), top: 900, background: `radial-gradient(circle, ${accent}44, ${accent}00 70%)` }} />
    </AbsoluteFill>
  );
};

// ---------- building blocks ----------
type Tok = { t?: string; w?: number; at?: number; c?: string; hi?: string; br?: boolean; size?: number };
const KHead: React.FC<{ toks: Tok[]; top: number; left?: number; size?: number; center?: boolean }> = ({ toks, top, left = 60, size = 108, center }) => {
  const f = useCurrentFrame();
  const wf = useWF();
  return (
    <div style={{ position: "absolute", left, right: 60, top, display: "flex", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", alignItems: "baseline", columnGap: size * 0.2, rowGap: 14, fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, lineHeight: 1.02, color: "#fff", letterSpacing: 0.5 }}>
      {toks.map((k, j) => {
        if (k.br) return <div key={j} style={{ flexBasis: "100%", height: 0 }} />;
        const at = k.at ?? (k.w !== undefined ? wf(k.w) : 0);
        const s = sp(f, at - 2, { damping: 12, stiffness: 190, mass: 0.6 });
        const bar = interpolate(f - at, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={j} style={{ position: "relative", display: "inline-block", fontSize: k.size ?? size, color: k.c ?? "#fff", padding: k.hi ? "0 16px" : 0, opacity: Math.min(1, s * 1.6), translate: `0px ${(1 - s) * 50}px`, scale: k.hi || k.c ? pulse(f, at + 2, 0.12) : undefined, textShadow: k.hi ? undefined : "0 4px 18px rgba(20,10,30,0.45)" }}>
            {k.hi && <span data-qa-ignore style={{ position: "absolute", left: 0, right: 0, top: "-9%", bottom: "-9%", background: k.hi, borderRadius: 10, transform: `skewX(-10deg) scaleX(${bar})`, transformOrigin: "left", boxShadow: "0 10px 24px rgba(11,31,58,0.3)" }} />}
            <span style={{ position: "relative" }}>{k.t}</span>
          </span>
        );
      })}
    </div>
  );
};

const Tile: React.FC<{ t: string; size: number; shine?: number; dim?: boolean }> = ({ t, size, shine, dim }) => {
  const f = useCurrentFrame();
  const sh = shine === undefined ? 2 : interpolate(f - shine, [0, 18], [-1, 1.6], clamp);
  const k = 0.76;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0, borderRadius: size * 0.2, overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.28)", border: `${Math.max(3, Math.round(size * 0.03))}px solid rgba(255,255,255,0.95)`, filter: dim ? "saturate(0.55)" : undefined }}>
      <Img src={staticFile(`logo/${LOGO[t]}`)} style={{ width: size * k, height: size * k, objectFit: "contain" }} />
      <div data-qa-ignore style={{ position: "absolute", top: -size * 0.3, height: size * 1.6, width: size * 0.3, left: `${sh * 100}%`, rotate: "22deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(255,255,255,0))" }} />
    </div>
  );
};

// red cross drawn over the losing team's logo; the logo stays readable (G36)
const CrossTile: React.FC<{ t: string; size: number; at: number }> = ({ t, size, at }) => {
  const f = useCurrentFrame();
  const a = interpolate(f - at, [0, 5], [0, 1], clamp);
  const b = interpolate(f - at, [3, 8], [0, 1], clamp);
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <Tile t={t} size={size} dim={f >= at + 8} />
      {f >= at && (
        <svg data-qa-ignore width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}>
          <g strokeLinecap="round" fill="none">
            <path d="M12 12L88 88" stroke="#fff" strokeWidth={8} strokeDasharray={108} strokeDashoffset={108 * (1 - a)} />
            <path d="M88 12L12 88" stroke="#fff" strokeWidth={8} strokeDasharray={108} strokeDashoffset={108 * (1 - b)} />
            <path d="M12 12L88 88" stroke={C.red} strokeWidth={5} strokeDasharray={108} strokeDashoffset={108 * (1 - a)} />
            <path d="M88 12L12 88" stroke={C.red} strokeWidth={5} strokeDasharray={108} strokeDashoffset={108 * (1 - b)} />
          </g>
        </svg>
      )}
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; bg: string; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, bg, color = "#fff", size = 34, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.24}px ${size * 0.66}px`, borderRadius: 60, background: bg, color, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: size, letterSpacing: 1.5, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(11,31,58,0.22)", ...style }}>{children}</div>
);

const Stamp: React.FC<{ text: string; color: string; at: number; rot?: number; size?: number; style?: React.CSSProperties; solid?: boolean }> = ({ text, color, at, rot = -5, size = 60, style, solid }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 11, stiffness: 240, mass: 0.6 });
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: `${interpolate(s, [0, 1], [2.1, 1])}`, opacity: Math.min(1, s * 2.5), padding: `${size * 0.08}px ${size * 0.36}px`, border: `${Math.max(4, size * 0.09)}px solid ${solid ? "#fff" : color}`, borderRadius: size * 0.22, color: solid ? "#fff" : color, background: solid ? color : "rgba(255,255,255,0.95)", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: size, letterSpacing: 2, lineHeight: 1.05, whiteSpace: "nowrap", boxShadow: `0 12px 30px rgba(11,31,58,0.35)`, ...style }}>{text}</div>
  );
};

const Flash: React.FC<{ at: number; max?: number; color?: string }> = ({ at, max = 0.4, color = "#fff" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f - at, [0, 1, 9], [0, max, 0], clamp);
  return o > 0 ? <AbsoluteFill data-qa-ignore style={{ background: color, opacity: o }} /> : null;
};

const Ring: React.FC<{ at: number; x: number; y: number; color?: string; r?: number }> = ({ at, x, y, color = "#fff", r = 460 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f - at, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f <= at || p >= 1) return null;
  const R = r * p;
  return <div data-qa-ignore style={{ position: "absolute", left: x - R, top: y - R, width: R * 2, height: R * 2, borderRadius: R, border: `${14 * (1 - p) + 2}px solid ${color}`, opacity: 1 - p }} />;
};

const glass: React.CSSProperties = { background: "#FFFFFF", border: "3px solid #fff", borderRadius: 32, boxShadow: "0 26px 56px rgba(11,31,58,0.3)" };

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

const Cup: React.FC<{ size: number; color?: string }> = ({ size, color = C.gold }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    <path d="M18 14H8c0 11 4 17 12 18M46 14h10c0 11-4 17-12 18" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M17 7h30v13c0 11-6 19-15 19S17 31 17 20V7z" fill={color} />
    <rect x={28} y={38} width={8} height={11} fill={color} />
    <rect x={19} y={48} width={26} height={8} rx={3} fill={color} />
  </svg>
);

// Turkish flag, our own drawing (crescent + star)
const TrFlag: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * (2 / 3)} viewBox="0 0 30 20" style={{ borderRadius: 3, boxShadow: "0 3px 8px rgba(11,31,58,0.25)", flexShrink: 0 }}>
    <rect width={30} height={20} fill={C.trRed} />
    <circle cx={11.25} cy={10} r={5} fill="#fff" />
    <circle cx={12.5} cy={10} r={4} fill={C.trRed} />
    <polygon fill="#fff" transform="translate(17.6 10) rotate(-90)" points="0,-2.5 0.588,-0.809 2.378,-0.773 0.951,0.309 1.469,2.023 0,1 -1.469,2.023 -0.951,0.309 -2.378,-0.773 -0.588,-0.809" />
  </svg>
);

// PGL official photo (photos.pglesports.com, PGL Masters Bucharest 2025 > Grand Final Day), opaque card, faces kept in frame
const PhotoCard: React.FC<{ src: string; x: number; y: number; w: number; h: number; at: number; pos?: string }> = ({ src, x, y, w, h, at, pos = "50% 40%" }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, { damping: 14, stiffness: 150, mass: 0.7 });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 28, overflow: "hidden", border: "5px solid #fff", background: C.navy, boxShadow: "0 26px 56px rgba(11,31,58,0.4)", opacity: Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.9, 1])}` }}>
      <Img src={staticFile(`img/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: interpolate(f - at, [0, 120], [1, 1.05], clamp) }} />
    </div>
  );
};

// ---------- the score pieces ----------
// series board: 5 maps, Aurora score always first. `shown` = how many maps are revealed (k < shown -> instantly, k === next uses `at`)
const MAPS: { name: string; a: number; l: number; ot?: boolean }[] = [
  { name: "DUST2", a: 13, l: 11 }, { name: "MIRAGE", a: 13, l: 8 }, { name: "TRAIN", a: 17, l: 19, ot: true }, { name: "INFERNO", a: 8, l: 13 }, { name: "NUKE", a: 13, l: 11 },
];
const SeriesBoard: React.FC<{ top: number; reveal: (number | null)[]; otAt?: number }> = ({ top, reveal, otAt }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, display: "flex", flexDirection: "column", gap: 10 }}>
      {MAPS.map((m, k) => {
        const at = reveal[k];
        const on = at !== null && f >= at;
        const s = at === null ? 0 : sp(f, at, { damping: 11, stiffness: 220, mass: 0.5 });
        const win = m.a > m.l ? "AUR" : "LEG";
        return (
          <div key={m.name} style={{ position: "relative", height: 96, borderRadius: 22, background: on ? "#FFFFFF" : "#D6E2EC", border: "3px solid #fff", display: "flex", alignItems: "center", padding: "0 24px", gap: 18, boxShadow: on ? "0 12px 26px rgba(11,31,58,0.25)" : undefined, borderLeft: on ? `16px solid ${TEAMC[win][0]}` : "3px solid #fff", scale: on ? `${interpolate(s, [0, 1], [0.92, 1])}` : undefined }}>
            <div style={condTxt(30, C.muted, { fontWeight: 800, width: 120 })}>{k + 1}. HARİTA</div>
            <div style={condTxt(64, on ? C.navy : C.muted, { width: 260 })}>{on ? m.name : ""}</div>
            {on ? (
              <>
                <div style={{ ...condTxt(72, C.navy, { width: 210, textAlign: "center" }), opacity: Math.min(1, s * 2) }}>
                  <span style={{ color: m.a > m.l ? C.aurDeep : C.navy, opacity: m.a > m.l ? 1 : 0.6 }}>{m.a}</span>
                  <span style={{ color: C.gold }}> - </span>
                  <span style={{ color: m.l > m.a ? C.legDeep : C.navy, opacity: m.l > m.a ? 1 : 0.6 }}>{m.l}</span>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, opacity: Math.min(1, s * 2) }}>
                  {m.ot && otAt !== undefined && f >= otAt && <Pill bg={C.navy} color={C.goldSoft} size={26}>UZATMA</Pill>}
                  <Tile t={win} size={78} shine={at ?? undefined} />
                </div>
              </>
            ) : (
              <div style={{ marginLeft: "auto", ...condTxt(60, C.muted) }}>?</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// series header: two logos + series score (Aurora first); the number lands on `landAt`
const SeriesHead: React.FC<{ top: number; from: [number, number]; to: [number, number]; landAt: number; steps?: [number, [number, number]][] }> = ({ top, from, to, landAt, steps = [] }) => {
  const f = useCurrentFrame();
  let shown = from;
  for (const [at, v] of steps) if (f >= at) shown = v;
  if (f >= landAt) shown = to;
  const s = sp(f, 1, { damping: 14, stiffness: 130, mass: 0.8 });
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: 210, ...glass, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", opacity: Math.min(1, s * 1.5) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Tile t="AUR" size={150} shine={landAt} />
        <div style={condTxt(52, C.aurDeep)}>AURORA</div>
      </div>
      <div style={{ ...condTxt(150, C.navy), scale: `${pulse(f, landAt, 0.18)}`, whiteSpace: "nowrap" }}>
        <span style={{ color: C.aurDeep }}>{shown[0]}</span><span style={{ color: C.gold }}>-</span><span style={{ color: C.legDeep }}>{shown[1]}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={condTxt(52, C.legDeep)}>LEGACY</div>
        <Tile t="LEG" size={150} />
      </div>
    </div>
  );
};

// round bar: first to 13. Each team: a row of 13 slots. `aur` = Aurora's filled count, `leg` = Legacy's.
// Only the slots Aurora takes at the end are drawn one by one (`aurAt`); the 8 and 11 before them are one block (order unknown).
const RoundBar: React.FC<{ top: number; aurAt: number[]; legBlink?: number; showAt?: number; instant?: boolean }> = ({ top, aurAt, legBlink, showAt = 0, instant }) => {
  const f = useCurrentFrame();
  const aurN = 8 + aurAt.filter((a) => f >= a).length;
  const s = instant ? 1 : sp(f, showAt, { damping: 14, stiffness: 150, mass: 0.7 });
  const row = (t: string, filled: number, blinkFrom?: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Tile t={t} size={80} />
      <div style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: 13 }, (_, k) => {
          const on = k < filled;
          const isNew = t === "AUR" && k >= 8 && on;
          const at = isNew ? aurAt[k - 8] : -100;
          const pop = isNew ? interpolate(f - at, [0, 3, 9], [1.35, 1.1, 1], clamp) : 1;
          const blink = !on && blinkFrom !== undefined && f >= blinkFrom ? 0.55 + 0.45 * Math.abs(Math.sin((f - blinkFrom) / 4)) : 1;
          return (
            <div key={k} style={{ width: 56, height: 84, borderRadius: 10, background: on ? TEAMC[t][0] : "#5A7094", border: !on && blinkFrom !== undefined && f >= blinkFrom ? `4px dashed ${C.red}` : "3px solid #fff", scale: `${pop}`, opacity: blink, boxShadow: isNew ? "0 0 22px rgba(255,255,255,0.9)" : undefined }} />
          );
        })}
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: 270, ...glass, background: "#1C3557", border: "3px solid #fff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 22, padding: "0 22px", opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 60}px` }}>
      {row("AUR", aurN)}
      {row("LEG", 11, legBlink)}
    </div>
  );
};

// big Nuke score: counts Aurora 8 -> 13 with the round bar
const NukeScore: React.FC<{ top: number; aurAt: number[]; titleAt?: number; instant?: boolean; crossAt?: number; count?: [number, number] }> = ({ top, aurAt, titleAt, instant, crossAt, count }) => {
  const f = useCurrentFrame();
  const cp = count ? interpolate(f, count, [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
  const a = count ? Math.round(8 * cp) : 8 + aurAt.filter((x) => f >= x).length;
  const l = count ? Math.round(11 * cp) : 11;
  const last = [...aurAt].reverse().find((x) => f >= x) ?? -100;
  const s = instant ? 1 : sp(f, 1, { damping: 14, stiffness: 130, mass: 0.8 });
  const y0 = titleAt === undefined ? 40 : 96;
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top, height: titleAt === undefined ? 340 : 390, ...glass, opacity: Math.min(1, s * 1.5), scale: `${interpolate(s, [0, 1], [0.92, 1])}` }}>
      {titleAt !== undefined && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, display: "flex", justifyContent: "center", opacity: interpolate(f - titleAt, [-2, 3], [0, 1], clamp) }}>
          <Pill bg={C.navy} color={C.goldSoft} size={34}>5. HARİTA · NUKE</Pill>
        </div>
      )}
      <div style={{ position: "absolute", left: 24, top: y0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Tile t="AUR" size={200} shine={last} />
        <div style={condTxt(50, C.aurDeep)}>AURORA</div>
      </div>
      <div style={{ position: "absolute", right: 24, top: y0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        {crossAt !== undefined && f >= crossAt ? <CrossTile t="LEG" size={200} at={crossAt} /> : <Tile t="LEG" size={200} />}
        <div style={condTxt(50, C.legDeep)}>LEGACY</div>
      </div>
      <div style={{ position: "absolute", left: 240, width: 480, top: y0 + 20, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, ...condTxt(220, C.navy) }}>
        <span style={{ color: C.aurDeep, display: "inline-block", scale: `${pulse(f, last, 0.22)}` }}>{a}</span>
        <span style={{ color: C.gold }}>-</span>
        <span style={{ color: C.legDeep, opacity: a >= 13 ? 0.6 : 1, display: "inline-block", scale: `${count ? pulse(f, count[1], 0.2) : 1}` }}>{l}</span>
      </div>
    </div>
  );
};

// Major card: PGL Major Singapore, 24 November, Aurora goes
const MajorCard: React.FC<{ top: number; at: number; h?: number; w?: number; nameAt?: number }> = ({ top, at, h = 200, w = 960, nameAt = at }) => {
  const f = useCurrentFrame();
  const s = sp(f, at);
  const big = w > 800 ? 64 : 52;
  const nameOn = interpolate(f - nameAt, [-2, 3], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 60, width: w, top, height: h, ...glass, display: "flex", alignItems: "center", gap: 22, padding: "0 28px", opacity: f < at - 1 ? 0 : Math.min(1, s * 1.5), translate: `0px ${(1 - s) * 60}px` }}>
      <Tile t="AUR" size={w > 800 ? 140 : 120} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8, opacity: nameOn }}>
        <div style={condTxt(big, C.navy, { whiteSpace: "nowrap" })}>SİNGAPUR MAJOR</div>
        <div style={condTxt(38, C.muted, { fontWeight: 800 })}>CS2 · PGL</div>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 18px", borderRadius: 20, background: C.navy }}>
        <div style={condTxt(84, C.goldSoft)}>24</div>
        <div style={condTxt(36, C.gold, { fontWeight: 800 })}>KASIM</div>
      </div>
    </div>
  );
};

// ---------- scenes (one per narration line, metin.txt order) ----------

// 0 · hook: Aurora two rounds from losing the cup: Nuke 8-11, Legacy's last two slots blink. Full from the first frame.
const S0: React.FC = () => {
  const wf = useWF();
  const hit = wf(5);
  const shake = useShake([hit], 14);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg mode="leg" ghost="NUKE" />
      <Ring at={hit} x={540} y={700} r={520} />
      <NukeScore top={320} aurAt={[]} instant />
      <RoundBar top={700} aurAt={[]} legBlink={wf(3)} instant />
      <Stamp text="KAYBETMEYE 2 RAUNT" color={C.legDeep} at={wf(3)} size={76} rot={-3} solid style={{ left: 60, top: 1040 }} />
      <Flash at={hit} max={0.25} />
    </AbsoluteFill>
  );
};

// 1 · 1 Nov 2025, PGL Bucharest final; Aurora takes the first two maps, Dust2 and Mirage (2-0)
const S1: React.FC = () => {
  const wf = useWF();
  return (
    <AbsoluteFill>
      <Bg mode="aur" ghost="FİNAL" />
      <KHead top={296} size={92} toks={[{ t: "1 KASIM 2025", w: 1, hi: C.navy }, { t: "PGL", w: 4 }, { t: "FİNALİ", w: 6, c: C.goldSoft }]} />
      <SeriesHead top={420} from={[0, 0]} to={[2, 0]} landAt={wf(13)} steps={[[wf(11), [1, 0]]]} />
      <SeriesBoard top={650} reveal={[wf(11), wf(13), null, null, null]} />
    </AbsoluteFill>
  );
};

// 2 · Legacy came back: Train in overtime (17-19), Inferno (8-13), the series is level
const S2: React.FC = () => {
  const wf = useWF();
  const land = wf(10);
  const shake = useShake([land], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg mode="leg" ghost="2-2" ghostAt={wf(10)} />
      <KHead top={296} size={92} toks={[{ t: "LEGACY", w: 1, hi: C.legDeep }, { t: "GERİ DÖNDÜ", w: 2 }]} />
      <SeriesHead top={420} from={[2, 0]} to={[2, 2]} landAt={land} steps={[[wf(4), [2, 1]], [wf(6), [2, 2]]]} />
      <SeriesBoard top={650} reveal={[-100, -100, wf(4), wf(6), null]} otAt={wf(5)} />
      <Flash at={land} max={0.2} />
    </AbsoluteFill>
  );
};

// 3 · last map Nuke: Legacy 11-8 up, close to the cup (two rounds)
const S3: React.FC = () => {
  const wf = useWF();
  const hit = wf(4);
  const shake = useShake([hit], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg mode="leg" ghost="8-11" ghostAt={wf(5)} />
      <KHead top={296} size={92} toks={[{ t: "SON HARİTA", w: 0 }, { t: "NUKE", w: 2, hi: C.navy }]} />
      <NukeScore top={420} aurAt={[]} count={[wf(3), wf(5)]} />
      <RoundBar top={785} aurAt={[]} legBlink={wf(8)} showAt={wf(5) - 2} />
      <Stamp text="KUPAYA 2 RAUNT" color={C.legDeep} at={wf(8)} size={64} rot={-3} solid style={{ left: 60, top: 1072 }} />
      <Flash at={hit} max={0.2} />
    </AbsoluteFill>
  );
};

// 4 · Aurora takes the last five rounds in a row, 13-11; cross on Legacy's logo on "kazandı"; the cup is Aurora's
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  // five rounds spread over "son beş raundu üst üste aldı ve", the fifth lands on "13'e"
  const a0 = wf(2), a4 = wf(9);
  const aurAt = [0, 1, 2, 3, 4].map((k) => Math.round(a0 + ((a4 - a0) * k) / 4));
  const cupAt = wf(12);
  const shake = useShake([a4, cupAt], 14);
  const cup = sp(f, cupAt, { damping: 9, stiffness: 200, mass: 0.6 });
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg mode="aur" ghost="13-11" ghostAt={wf(9)} />
      <Ring at={a4} x={540} y={560} r={560} />
      {f < cupAt + 5 && <NukeScore top={300} aurAt={aurAt} crossAt={wf(11)} />}
      {f < cupAt + 5 && <RoundBar top={670} aurAt={aurAt} instant />}
      <div style={{ position: "absolute", left: 60, top: 952, opacity: interpolate(f - wf(3), [-2, 3], [0, 1], clamp), scale: `${pulse(f, wf(3), 0.12)}`, transformOrigin: "left center" }}>
        <Pill bg={C.navy} color={C.goldSoft} size={50}>5 RAUNT ÜST ÜSTE</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 1040, display: "flex", alignItems: "center", gap: 20, opacity: f < cupAt ? 0 : Math.min(1, cup * 2), scale: `${interpolate(cup, [0, 1], [0.5, 1])}`, transformOrigin: "left center" }}>
        <div style={{ width: 124, height: 124, borderRadius: 62, background: "#fff", border: `6px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 30px rgba(11,31,58,0.3)" }}><Cup size={84} /></div>
        <Pill bg={C.aurDeep} size={56}>KUPA AURORA'NIN</Pill>
      </div>
      <PhotoCard src="pgl_kupa.jpg" x={60} y={300} w={960} h={645} at={cupAt} pos="50% 30%" />
      <Flash at={a4} max={0.3} />
    </AbsoluteFill>
  );
};

// 5 · XANTARES: most kills in the final (103), first LAN MVP of his career
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const killAt = wf(6);
  const kills = Math.round(interpolate(f, [killAt - 4, killAt + 14], [0, 103], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const nameAt = wf(4) - 3;
  const card = sp(f, 0, { damping: 13, stiffness: 150, mass: 0.7 });
  const nameS = sp(f, nameAt, { damping: 13, stiffness: 170, mass: 0.6 });
  const mvpAt = wf(14);
  const shake = useShake([mvpAt], 12);
  return (
    <AbsoluteFill style={{ translate: shake }}>
      <Bg mode="aur" ghost="MVP" ghostAt={wf(14)} />
      <div style={{ position: "absolute", left: 60, top: 300, width: 440, height: 560, borderRadius: 28, overflow: "hidden", background: C.aurDeep, border: "5px solid #fff", boxShadow: "0 26px 56px rgba(11,31,58,0.35)", opacity: Math.min(1, 0.4 + card * 1.5), translate: `${(1 - card) * -120}px 0px` }}>
        {/* player card without a photo (channel rule: no attribution-required / Wikimedia photos): real team logo + name */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 430, height: 550, overflow: "hidden", background: C.navy }}>
          <Img src={staticFile("img/pgl_xantares.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%", transformOrigin: "50% 30%", scale: interpolate(f, [0, 200], [1, 1.05], clamp) }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 112, background: `linear-gradient(120deg, ${C.aur}, ${C.aurDeep})`, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", opacity: f < nameAt ? 0 : Math.min(1, nameS * 2), translate: `0px ${(1 - nameS) * 60}px` }}>
          <TrFlag w={66} />
          <div style={condTxt(70, "#fff")}>XANTARES</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 520, top: 300, width: 500, height: 560, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, opacity: interpolate(f, [0, 3], [0.4, 1], clamp) }}>
        <div style={{ marginBottom: 6 }}>
          <Pill bg={C.navy} color={C.goldSoft} size={34}>FİNALDE EN ÇOK LEŞ</Pill>
        </div>
        {f < killAt - 4 ? (
          <div style={{ width: 300, height: 210, borderRadius: 26, border: `5px dashed ${C.neutral}`, display: "flex", alignItems: "center", justifyContent: "center", ...condTxt(150, C.neutral) }}>?</div>
        ) : (
          <div style={{ ...condTxt(210, C.aurDeep), height: 210, display: "flex", alignItems: "center", scale: `${pulse(f, killAt + 14, 0.12)}` }}>{kills}</div>
        )}
        <div style={condTxt(70, C.navy)}>LEŞ</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 895, opacity: interpolate(f - wf(8), [-2, 3], [0, 1], clamp), translate: `${interpolate(f - wf(8), [-2, 6], [-120, 0], clamp)}px 0px` }}>
        <Pill bg={C.aurDeep} size={50}>KARİYERİNDE İLK LAN MVP'Sİ</Pill>
      </div>
      <Stamp text="MVP" color={C.gold} at={mvpAt} size={112} rot={-6} solid style={{ left: 70, top: 992 }} />
      <div style={{ position: "absolute", left: 400, top: 1030, opacity: interpolate(f - (mvpAt + 4), [-2, 3], [0, 1], clamp) }}>
        <Pill bg={C.navy} color={C.goldSoft} size={40}>EN DEĞERLİ OYUNCU</Pill>
      </div>
      <Flash at={mvpAt} max={0.22} />
    </AbsoluteFill>
  );
};

// 6 · five Turks on the roster; XANTARES, woxic, Wicadia still at Aurora and going to the Singapore Major (24 Nov)
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  // all five pop in during "Kadroda beş Türk vardı"; the three still at Aurora light up when their names are spoken
  const players: [string, number | null][] = [["XANTARES", wf(6)], ["woxic", wf(7)], ["MAJ3R", null], ["Wicadia", wf(9)], ["jottAAA", null]];
  const span = Math.max(4, wf(3) - wf(1));
  const dimAt = wf(4);
  return (
    <AbsoluteFill>
      <Bg mode="aur" />
      <KHead top={296} size={92} toks={[{ t: "KADRODA", at: 0 }, { t: "5 TÜRK", w: 1, hi: C.trRed }]} />
      {players.map(([n, litAt], k) => {
        const at = wf(1) + Math.round((span * k) / 4);
        const s = sp(f, at - 1, { damping: 11, stiffness: 220, mass: 0.5 });
        const lit = litAt !== null && f >= litAt;
        const gone = litAt === null && f >= dimAt;
        const stays = litAt !== null;
        const row = stays ? [0, 1, -1, 2, -1][k] : [-1, -1, 0, -1, 1][k];
        const y = 500 + row * 145;
        return (
          <div key={n} style={{ position: "absolute", left: stays ? 60 : 550, top: y, width: 470, height: 128, ...glass, background: gone ? "#C9D3DE" : "#FFFFFF", display: "flex", alignItems: "center", gap: 18, padding: "0 22px", opacity: f < at - 1 ? 0 : Math.min(1, s * 1.6), scale: `${interpolate(s, [0, 1], [0.7, 1]) * (litAt !== null ? pulse(f, litAt, 0.08) : 1)}`, borderLeft: `14px solid ${lit ? C.aur : C.trRed}` }}>
            <TrFlag w={72} />
            <div style={condTxt(62, gone ? C.muted : C.navy, { whiteSpace: "nowrap" })}>{n}</div>
            {lit && <div style={{ marginLeft: "auto" }}><Tile t="AUR" size={78} shine={litAt ?? undefined} /></div>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 420, width: 470, display: "flex", justifyContent: "center", opacity: interpolate(f - wf(10), [-2, 4], [0, 1], clamp) }}>
        <Pill bg={C.aurDeep} size={42}>HÂLÂ AURORA'DA</Pill>
      </div>
      <div style={{ position: "absolute", left: 550, top: 420, width: 470, display: "flex", justifyContent: "center", opacity: interpolate(f - dimAt, [-2, 4], [0, 1], clamp) }}>
        <Pill bg={C.muted} size={42}>AYRILDI</Pill>
      </div>
      <PhotoCard src="pgl_takim.jpg" x={60} y={935} w={960} h={220} at={wf(1)} pos="50% 50%" />
      <MajorCard top={1170} at={wf(13) - 2} w={720} h={210} nameAt={wf(16) - 2} />
    </AbsoluteFill>
  );
};

// 7 · question: can Aurora do a comeback like this again in Singapore?
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const btn = sp(f, wf(9) - 2, { damping: 10, stiffness: 200, mass: 0.6 });
  const q = sp(f, wf(2) - 2);
  const card = sp(f, 0);
  return (
    <AbsoluteFill>
      <Bg mode="split" />
      <div style={{ position: "absolute", left: 60, top: 300, width: 960, height: 400, ...glass, display: "flex", alignItems: "center", gap: 30, padding: "0 36px", opacity: Math.min(1, card * 1.6), translate: `0px ${(1 - card) * 60}px` }}>
        <Tile t="AUR" size={250} shine={wf(1)} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ ...condTxt(f < wf(2) - 2 ? 130 : 84, C.aurDeep, { whiteSpace: "nowrap" }), opacity: interpolate(f - wf(1), [-2, 2], [0, 1], clamp) }}>AURORA</div>
          {f >= wf(2) - 2 && <div style={{ ...condTxt(72, C.muted), opacity: Math.min(1, q * 1.6) }}>SİNGAPUR'DA</div>}
          {f >= wf(4) - 2 && <div style={{ ...condTxt(96, C.navy, { whiteSpace: "nowrap" }), opacity: interpolate(f - wf(4), [-2, 3], [0, 1], clamp), scale: `${pulse(f, wf(6), 0.1)}`, transformOrigin: "left center" }}>BİR KEZ DAHA?</div>}
        </div>
      </div>
      <div style={{ position: "absolute", left: 200, width: 680, top: 735, height: 110, borderRadius: 55, background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: `4px solid ${C.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: f < wf(9) - 2 ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.4, 1]) * (1 + 0.03 * Math.sin((f - wf(9)) / 3))}`, boxShadow: "0 16px 34px rgba(11,31,58,0.35)" }}>
        <div style={{ position: "relative", width: 54, height: 44, borderRadius: 12, background: C.gold }}>
          <div style={{ position: "absolute", left: 10, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `14px solid ${C.gold}` }} />
        </div>
        <div style={condTxt(60, C.goldSoft)}>YORUMLARA YAZ</div>
      </div>
      <MajorCard top={1000} at={wf(2) - 2} w={720} h={210} />
    </AbsoluteFill>
  );
};

// 8 · follow: the Major card + the three Turkish teams at the Major (Liquipedia PGL/2026/Singapore: Aurora stage 3, FUT stage 2, Eternal Fire stage 1)
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const wf = useWF();
  const tAt = wf(1) - 2;
  const btnAt = wf(5) - 3;
  const btn = sp(f, btnAt, { damping: 9, stiffness: 200, mass: 0.6 });
  const sh = interpolate(f - btnAt, [12, 34], [-300, 1300], clamp);
  const teams: [string, string][] = [["AUR", "AURORA"], ["EF", "ETERNAL FIRE"], ["FUT", "FUT"]];
  return (
    <AbsoluteFill>
      <Bg mode="split" />
      <MajorCard top={310} at={0} h={220} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 560, height: 300, ...glass, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: f < tAt ? 0 : Math.min(1, sp(f, tAt) * 1.6) }}>
        <Pill bg={C.trRed} size={36}>TÜRK TAKIMLARI</Pill>
        <div style={{ display: "flex", gap: 40 }}>
          {teams.map(([t, n], k) => {
            const at = tAt + k * 4;
            const s = sp(f, at, { damping: 11, stiffness: 220, mass: 0.5 });
            return (
              <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: f < at ? 0 : Math.min(1, s * 2), scale: `${interpolate(s, [0, 1], [0.6, 1])}` }}>
                <Tile t={t} size={140} shine={at} />
                <div style={condTxt(36, C.navy, { whiteSpace: "nowrap" })}>{n}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 140, width: 800, top: 900, height: 160, borderRadius: 80, overflow: "hidden", background: `linear-gradient(120deg, ${C.navy}, #22406E)`, border: "6px solid #fff", boxShadow: "0 22px 46px rgba(11,31,58,0.45)", display: "flex", alignItems: "center", justifyContent: "center", gap: 26, opacity: f < btnAt ? 0 : 1, scale: `${interpolate(btn, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(f / 4))}` }}>
        <div style={{ fontFamily: COND, fontWeight: 900, fontSize: 116, color: C.gold, lineHeight: 1, marginTop: -8 }}>+</div>
        <div style={condTxt(108, "#fff")}>TAKİP ET</div>
        <div data-qa-ignore style={{ position: "absolute", top: -60, height: 300, width: 120, left: sh, rotate: "20deg", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))" }} />
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7, S8];
const ACCENT = [C.leg, C.aur, C.leg, C.legDeep, C.aur, C.aurDeep, C.trRed, C.navy, C.navy];

// ---------- mascot: one character across the video, a pose per scene + reactions on spoken words ----------
type MK = { pose: string; x: number; y: number; size: number; flip?: boolean; react?: [number, string][] };
const MASCOT: MK[] = [
  { pose: "sc_sasirma", x: 800, y: 1160, size: 250, flip: true },
  { pose: "sc_gosterme", x: 790, y: 1190, size: 250, flip: true },
  { pose: "sc_duruyor", x: 800, y: 1190, size: 250, flip: true, react: [[10, "sc_sasirma"]] },
  { pose: "sc_sasirma", x: 800, y: 1160, size: 250, flip: true },
  { pose: "sc_duruyor", x: 800, y: 1160, size: 250, flip: true, react: [[9, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true, react: [[14, "sc_gulme"]] },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_gosterme", x: 790, y: 1160, size: 250, flip: true },
  { pose: "sc_selam", x: 780, y: 1110, size: 300, flip: true },
];

const Mascot: React.FC = () => {
  const f = useCurrentFrame();
  let i = 0;
  while (i + 1 < N && f >= sceneStart(i + 1)) i++;
  const m = MASCOT[i];
  const local = f - sceneStart(i);
  let pose = m.pose, since = -100;
  for (const [w, p] of m.react ?? []) {
    const at = absWord(i, w) - sceneStart(i);
    if (local >= at) { pose = p; since = at; }
  }
  const enter = spring({ frame: local - (i === 0 ? -14 : 3), fps: FPS, config: { damping: 12, stiffness: 150, mass: 0.7 } });
  const pop = interpolate(local - since, [0, 3, 10], [0, 1, 0], clamp);
  const bob = Math.sin(f / 9) * 4;
  return (
    <Img
      data-qa-gorsel
      src={staticFile(`maskot/${pose}.png`)}
      style={{
        position: "absolute", left: m.x, top: m.y + (1 - enter) * 320 + bob, width: m.size, height: m.size,
        opacity: Math.min(1, enter * 2), transformOrigin: "50% 100%",
        scale: `${(m.flip ? -1 : 1) * (1 + 0.07 * pop)} ${1 - 0.05 * pop + 0.012 * Math.sin(f / 7)}`,
        rotate: i === N - 1 ? `${Math.sin(f / 5) * 2.5}deg` : undefined,
        filter: "drop-shadow(0 16px 20px rgba(11,31,58,0.38))",
      }}
    />
  );
};

// ---------- whip wipes between scenes ----------
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: N - 1 }, (_, k) => {
        const B = sceneStart(k + 1);
        if (f < B - 5 || f > B + 4) return null;
        const x = interpolate(f, [B - 5, B + 4], [-1300, 1700], clamp); // narrow stripe: never a full flat-colour frame
        const col = ACCENT[k + 1];
        return (
          <div key={k} data-qa-ignore style={{ position: "absolute", inset: 0, overflow: "hidden", scale: k % 2 ? "-1 1" : undefined }}>
            <div style={{ position: "absolute", top: 0, height: 1920, left: x, width: 560, transform: "skewX(-16deg)", background: col }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x + 560, width: 70, transform: "skewX(-16deg)", background: "#fff" }} />
            <div style={{ position: "absolute", top: 0, height: 1920, left: x - 90, width: 40, transform: "skewX(-16deg)", background: k % 2 ? C.aur : C.leg, opacity: 0.9 }} />
          </div>
        );
      })}
    </>
  );
};

// ---------- persistent broadcast bar (top, inside the safe area) ----------
const BAR: [number, string][] = [[0, "5. HARİTA · NUKE"], [1, "PGL MASTERS"], [2, "SERİ"], [3, "5. HARİTA · NUKE"], [5, "FİNALİN OYUNCUSU"], [6, "KADRO"], [7, "SİNGAPUR MAJOR"]];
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
        <div style={{ padding: "6px 20px", borderRadius: 12, background: `linear-gradient(120deg, ${C.aurDeep}, ${C.legDeep})`, color: "#fff", fontFamily: COND, fontStyle: "italic", fontWeight: 900, fontSize: 36, letterSpacing: 2, border: "2px solid #fff" }}>CS2 · BÜKREŞ 2025</div>
        <div style={{ padding: "6px 18px", borderRadius: 12, background: "#fff", color: C.navy, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5 }}>FİNAL</div>
        <div style={{ marginLeft: "auto", padding: "6px 20px", borderRadius: 12, background: C.navy, color: C.goldSoft, fontFamily: COND, fontStyle: "italic", fontWeight: 800, fontSize: 34, letterSpacing: 1.5, opacity: Math.min(1, s * 1.5), translate: `0px ${(1 - s) * -20}px` }}>{BAR[k][1]}</div>
      </div>
      <div data-qa-ignore style={{ position: "absolute", left: 60, right: 60, top: 274, height: 7, borderRadius: 4, background: "rgba(255,255,255,0.4)" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: "#fff" }} />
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

// ---------- sound effects (public/sfx, quiet under the voice; no marker / cross sounds in a match story) ----------
const SFX_GAIN = 0.7;
// kanal.json recete.sfx: short effects over the voice x0.5 (effects never cover the narration)
const TALK_MUL = 0.5;
const talkingAt = (frame: number) => lines.some((L) => frame / FPS >= L.start - 0.05 && frame / FPS <= L.end);
const sfxList = (): [number, string, number][] => {
  const out: [number, string, number][] = [];
  for (let i = 1; i < N; i++) out.push([sceneStart(i) - 6, "gecis", 0.14]);
  out.push([absWord(0, 3), "vurgu", 0.2]);
  out.push([absWord(1, 11), "pop", 0.3], [absWord(1, 13), "pop", 0.3]);
  out.push([absWord(2, 4), "pop", 0.3], [absWord(2, 6), "pop", 0.3], [absWord(2, 10), "vurgu", 0.25]);
  out.push([absWord(3, 4), "vurgu", 0.25]);
  const a0 = absWord(4, 2), a4 = absWord(4, 9);
  for (let k = 0; k < 5; k++) out.push([Math.round(a0 + ((a4 - a0) * k) / 4), "tik", 0.35]);
  out.push([a4, "vurgu", 0.3], [absWord(4, 12), "ding", 0.3]);
  out.push([absWord(5, 6), "pop", 0.25], [absWord(5, 14), "vurgu", 0.25]);
  out.push([absWord(6, 10), "ding", 0.25], [absWord(6, 13), "pop", 0.25]);
  out.push([absWord(7, 9) - 2, "click", 0.4]);
  out.push([sceneStart(8) + 2, "pop", 0.4]);
  return out.map(([at, n, v]) => [at, n, talkingAt(at) ? v * TALK_MUL : v]);
};

export const Short: React.FC = () => (
  <AbsoluteFill style={{ background: C.aurDeep, fontFamily: SANS }}>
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
        <Img src={staticFile(COVER_FILE)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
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
